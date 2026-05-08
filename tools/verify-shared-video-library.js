#!/usr/bin/env node
'use strict';

const http = require('http');
const os = require('os');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const HOST = '127.0.0.1';
const PORT = Number.parseInt(process.env.GSA_VERIFY_PORT || '8137', 10);
const BASE_URL = `http://${HOST}:${PORT}`;
const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'gsa-shared-video-'));
const TEST_EMAIL = process.env.GSA_VERIFY_EMAIL || 'gsaeducationalcouncil@gmail.com';
const TEST_PASSWORD = process.env.GSA_VERIFY_PASSWORD || '9818012958aRch@';

function request(options = {}) {
  const method = options.method || 'GET';
  const requestPath = options.path || '/';
  const headers = { ...(options.headers || {}) };
  const body = options.body == null
    ? null
    : (Buffer.isBuffer(options.body) ? options.body : Buffer.from(String(options.body)));

  if (body && !headers['Content-Length']) {
    headers['Content-Length'] = String(body.length);
  }

  return new Promise((resolve, reject) => {
    const req = http.request({
      hostname: HOST,
      port: PORT,
      method,
      path: requestPath,
      headers
    }, res => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => {
        const responseBody = Buffer.concat(chunks);
        const bodyText = responseBody.toString('utf8');
        let json = null;

        try {
          json = bodyText ? JSON.parse(bodyText) : null;
        } catch (error) {
          json = null;
        }

        resolve({
          status: res.statusCode || 0,
          headers: res.headers,
          body: responseBody,
          bodyText,
          json
        });
      });
    });

    req.on('error', reject);

    if (body) {
      req.write(body);
    }

    req.end();
  });
}

async function waitForServer() {
  const startedAt = Date.now();
  while (Date.now() - startedAt < 15000) {
    try {
      const response = await request({ path: '/api/health' });
      if (response.status === 200) {
        return;
      }
    } catch (error) {
      // Keep polling until the timeout expires.
    }

    await new Promise(resolve => setTimeout(resolve, 250));
  }

  throw new Error('Timed out waiting for the local server to start.');
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

async function login() {
  const response = await request({
    method: 'POST',
    path: '/api/auth/login',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: TEST_EMAIL,
      password: TEST_PASSWORD
    })
  });

  assert(response.status === 200, `Login failed: ${response.status} ${response.bodyText}`);
  assert(response.json && response.json.session && response.json.session.token, 'Login response did not include a session token.');
  return response.json.session.token;
}

async function main() {
  const serverProcess = spawn(process.execPath, ['server.js'], {
    cwd: ROOT_DIR,
    env: {
      ...process.env,
      HOST,
      PORT: String(PORT),
      GSA_DATA_DIR: DATA_DIR
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  let stdout = '';
  let stderr = '';
  serverProcess.stdout.on('data', chunk => {
    stdout += chunk.toString('utf8');
  });
  serverProcess.stderr.on('data', chunk => {
    stderr += chunk.toString('utf8');
  });

  try {
    await waitForServer();

    const unauthenticatedUpload = await request({
      method: 'POST',
      path: '/api/videos/uploaded/upload?name=denied.mp4&type=video/mp4',
      headers: {
        'Content-Type': 'video/mp4'
      },
      body: Buffer.from('denied')
    });
    assert(unauthenticatedUpload.status === 401, `Unauthenticated upload should be rejected with 401, got ${unauthenticatedUpload.status}.`);

    const token = await login();
    const authHeaders = {
      Authorization: `Bearer ${token}`
    };

    const initialStatus = await request({ path: '/api/video-storage/status', headers: authHeaders });
    assert(initialStatus.status === 200, `Initial status failed: ${initialStatus.status}`);
    assert(initialStatus.json && initialStatus.json.revision, 'Initial status did not include a revision.');

    const uploadedBody = Buffer.from('shared-uploaded-video');
    const uploadedResponse = await request({
      method: 'POST',
      path: '/api/videos/uploaded/upload?name=shared-upload.mp4&type=video/mp4',
      headers: {
        ...authHeaders,
        'Content-Type': 'video/mp4'
      },
      body: uploadedBody
    });
    assert(uploadedResponse.status === 201, `Uploaded video save failed: ${uploadedResponse.status} ${uploadedResponse.bodyText}`);

    const dubbedBody = Buffer.from('shared-dubbed-video');
    const dubbedResponse = await request({
      method: 'POST',
      path: '/api/videos/dubbed/upload?name=shared-dubbed.mp4&type=video/mp4&language=en',
      headers: {
        ...authHeaders,
        'Content-Type': 'video/mp4'
      },
      body: dubbedBody
    });
    assert(dubbedResponse.status === 201, `Dubbed video save failed: ${dubbedResponse.status} ${dubbedResponse.bodyText}`);

    const afterUploadStatus = await request({ path: '/api/video-storage/status', headers: authHeaders });
    assert(afterUploadStatus.status === 200, `Status after upload failed: ${afterUploadStatus.status}`);
    assert(afterUploadStatus.json.uploadedCount === 1, `Expected uploadedCount=1, got ${afterUploadStatus.json.uploadedCount}`);
    assert(afterUploadStatus.json.dubbedCount === 1, `Expected dubbedCount=1, got ${afterUploadStatus.json.dubbedCount}`);
    assert(afterUploadStatus.json.revision !== initialStatus.json.revision, 'Revision did not change after uploads.');

    const uploadedList = await request({ path: '/api/videos/uploaded', headers: authHeaders });
    assert(uploadedList.status === 200, `Uploaded list failed: ${uploadedList.status}`);
    assert(Array.isArray(uploadedList.json?.videos) && uploadedList.json.videos.length === 1, 'Uploaded list did not return the shared video.');

    const dubbedList = await request({ path: '/api/videos/dubbed', headers: authHeaders });
    assert(dubbedList.status === 200, `Dubbed list failed: ${dubbedList.status}`);
    assert(Array.isArray(dubbedList.json?.videos) && dubbedList.json.videos.length === 1, 'Dubbed list did not return the shared video.');

    const uploadedStreamPath = uploadedList.json.videos[0].streamUrl;
    const uploadedStream = await request({ path: uploadedStreamPath });
    assert(uploadedStream.status === 200, `Uploaded stream failed: ${uploadedStream.status}`);
    assert(Buffer.compare(uploadedStream.body, uploadedBody) === 0, 'Uploaded stream content did not match the stored video.');

    const deleteWithoutAuth = await request({
      method: 'DELETE',
      path: `/api/videos/uploaded/${encodeURIComponent(uploadedList.json.videos[0].id)}`
    });
    assert(deleteWithoutAuth.status === 401, `Unauthenticated delete should be rejected with 401, got ${deleteWithoutAuth.status}.`);

    const deleteUploaded = await request({
      method: 'DELETE',
      path: `/api/videos/uploaded/${encodeURIComponent(uploadedList.json.videos[0].id)}`,
      headers: authHeaders
    });
    assert(deleteUploaded.status === 200, `Uploaded delete failed: ${deleteUploaded.status} ${deleteUploaded.bodyText}`);

    const deleteDubbed = await request({
      method: 'DELETE',
      path: `/api/videos/dubbed/${encodeURIComponent(dubbedList.json.videos[0].id)}`,
      headers: authHeaders
    });
    assert(deleteDubbed.status === 200, `Dubbed delete failed: ${deleteDubbed.status} ${deleteDubbed.bodyText}`);

    const finalStatus = await request({ path: '/api/video-storage/status', headers: authHeaders });
    assert(finalStatus.status === 200, `Final status failed: ${finalStatus.status}`);
    assert(finalStatus.json.uploadedCount === 0, `Expected uploadedCount=0 after cleanup, got ${finalStatus.json.uploadedCount}`);
    assert(finalStatus.json.dubbedCount === 0, `Expected dubbedCount=0 after cleanup, got ${finalStatus.json.dubbedCount}`);
    assert(finalStatus.json.revision !== afterUploadStatus.json.revision, 'Revision did not change after cleanup.');

    console.log(`Shared video library verification passed against ${BASE_URL}`);
  } catch (error) {
    console.error('Shared video library verification failed.');
    console.error(error && error.stack ? error.stack : String(error));
    if (stdout.trim()) {
      console.error('\n[server stdout]');
      console.error(stdout.trim());
    }
    if (stderr.trim()) {
      console.error('\n[server stderr]');
      console.error(stderr.trim());
    }
    process.exitCode = 1;
  } finally {
    serverProcess.kill('SIGTERM');
    await new Promise(resolve => serverProcess.once('exit', resolve)).catch(() => {});
    fs.rmSync(DATA_DIR, { recursive: true, force: true });
  }
}

main();
