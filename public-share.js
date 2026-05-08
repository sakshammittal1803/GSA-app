#!/usr/bin/env node
'use strict';

const fs = require('fs');
const { spawn } = require('child_process');
const os = require('os');
const path = require('path');
const localtunnel = require('localtunnel');

const ROOT_DIR = __dirname;
const SERVER_HOST = process.env.GSA_SERVER_HOST || '127.0.0.1';
const SERVER_PORT = Number.parseInt(process.env.GSA_SERVER_PORT || '8000', 10);
const HEALTH_URL = `http://${SERVER_HOST}:${SERVER_PORT}/api/health`;
const LOGIN_PATH = '/login.html';

let serverProcess = null;
let tunnel = null;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getLanLoginUrls(port) {
  const urls = [];
  const interfaces = os.networkInterfaces ? os.networkInterfaces() : {};

  Object.values(interfaces).forEach(entries => {
    (entries || []).forEach(entry => {
      if (!entry || entry.internal || entry.family !== 'IPv4') {
        return;
      }
      urls.push(`http://${entry.address}:${port}${LOGIN_PATH}`);
    });
  });

  return Array.from(new Set(urls));
}

async function isServerHealthy() {
  try {
    const response = await fetch(HEALTH_URL, { cache: 'no-store' });
    return response.ok;
  } catch {
    return false;
  }
}

async function waitForServer(timeoutMs = 15000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    if (await isServerHealthy()) {
      return true;
    }
    await sleep(400);
  }
  return false;
}

async function ensureLocalServer() {
  if (await isServerHealthy()) {
    console.log(`Shared server already running at http://${SERVER_HOST}:${SERVER_PORT}${LOGIN_PATH}`);
    return;
  }

  const serverPath = path.join(ROOT_DIR, 'server.js');
  console.log('Starting local shared server...');
  serverProcess = spawn(process.execPath, [serverPath], {
    cwd: ROOT_DIR,
    env: {
      ...process.env,
      HOST: process.env.HOST || SERVER_HOST,
      PORT: process.env.PORT || String(SERVER_PORT)
    },
    stdio: 'inherit',
    windowsHide: false
  });

  const ready = await waitForServer();
  if (!ready) {
    throw new Error(`Shared server did not become ready at ${HEALTH_URL}.`);
  }
}

function getPublicLoginUrl(baseUrl) {
  return `${String(baseUrl || '').replace(/\/$/, '')}${LOGIN_PATH}`;
}

async function openTunnel() {
  const localCloudflared = path.join(ROOT_DIR, 'cloudflared.exe');
  if (fs.existsSync(localCloudflared)) {
    console.log('Creating public tunnel with Cloudflare Quick Tunnel...');
    return openCloudflareTunnel(localCloudflared);
  }

  console.log('Creating public tunnel with localtunnel...');
  tunnel = await localtunnel({ port: SERVER_PORT });
  tunnel.on('close', () => {
    console.log('Public tunnel closed.');
  });

  return tunnel;
}

function openCloudflareTunnel(cloudflaredPath) {
  return new Promise((resolve, reject) => {
    const args = ['tunnel', '--url', `http://${SERVER_HOST}:${SERVER_PORT}`, '--no-autoupdate'];
    const child = spawn(cloudflaredPath, args, {
      cwd: ROOT_DIR,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true
    });

    tunnel = {
      close: () => {
        if (!child.killed) {
          child.kill();
        }
      }
    };

    let resolved = false;
    let stdoutBuffer = '';
    let stderrBuffer = '';
    const startupTimer = setTimeout(() => {
      if (resolved) return;
      reject(new Error('Cloudflare tunnel did not return a public URL in time.'));
      tunnel.close();
    }, 30000);

    const handleChunk = chunk => {
      const text = String(chunk || '');
      const combined = `${stdoutBuffer}${stderrBuffer}${text}`;
      const match = combined.match(/https:\/\/[-a-z0-9]+\.trycloudflare\.com/i);
      if (match && !resolved) {
        resolved = true;
        clearTimeout(startupTimer);
        resolve({
          url: match[0],
          close: tunnel.close
        });
      }
    };

    child.stdout.on('data', chunk => {
      stdoutBuffer += String(chunk || '');
      handleChunk(chunk);
    });

    child.stderr.on('data', chunk => {
      stderrBuffer += String(chunk || '');
      handleChunk(chunk);
    });

    child.on('exit', code => {
      if (!resolved) {
        clearTimeout(startupTimer);
        reject(new Error(`Cloudflare tunnel exited before publishing a URL (code ${code ?? 'unknown'}).`));
        return;
      }
      console.log('Public tunnel closed.');
    });

    child.on('error', error => {
      clearTimeout(startupTimer);
      reject(error);
    });
  });
}

async function shutdown(code = 0) {
  try {
    if (tunnel) {
      await tunnel.close();
    }
  } catch {
    // Ignore tunnel shutdown errors.
  }

  if (serverProcess && !serverProcess.killed) {
    serverProcess.kill();
  }

  process.exit(code);
}

async function main() {
  console.log('GSA Master public sharing launcher');
  console.log(`Local login URL: http://${SERVER_HOST}:${SERVER_PORT}${LOGIN_PATH}`);

  const lanUrls = getLanLoginUrls(SERVER_PORT);
  lanUrls.forEach(url => {
    console.log(`LAN login URL: ${url}`);
  });

  await ensureLocalServer();
  const publicTunnel = await openTunnel();
  const publicLoginUrl = getPublicLoginUrl(publicTunnel.url);

  console.log('');
  console.log('Public login URL:');
  console.log(publicLoginUrl);
  console.log('');
  console.log('Keep this window open while remote users are watching videos.');
  console.log('Press Ctrl+C to stop public sharing.');
}

process.on('SIGINT', () => {
  void shutdown(0);
});

process.on('SIGTERM', () => {
  void shutdown(0);
});

main().catch(error => {
  console.error('Public sharing failed:', error.message || error);
  void shutdown(1);
});
