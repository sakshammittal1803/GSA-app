#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const net = require('net');
const { spawn } = require('child_process');
const { EventEmitter } = require('events');

const ROOT = path.resolve(__dirname, '..');
const SERVER_ENTRY = path.join(ROOT, 'server.js');
const LOCALES_DIR = path.join(ROOT, 'locales');
const PROFILE_ROOT = path.join(ROOT, '.tmpchrome-bilingual-verify');
const PROFILE_DIR = path.join(PROFILE_ROOT, `${Date.now()}-${process.pid}`);

const VALID_EMAIL = 'gsaeducationalcouncil@gmail.com';
const VALID_PASSWORD = '9818012958aRch@';
const INVALID_PASSWORD = 'not-the-right-password';
const ACCEPT_LANGUAGE = 'ro-RO,ro;q=0.9,en-US;q=0.8,en;q=0.7';

const en = JSON.parse(fs.readFileSync(path.join(LOCALES_DIR, 'en.json'), 'utf8'));
const ro = JSON.parse(fs.readFileSync(path.join(LOCALES_DIR, 'ro.json'), 'utf8'));

function enText(key) {
  return en[key] || key;
}

function roText(key) {
  return ro[key] || key;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function logStep(message) {
  console.log(`STEP ${message}`);
}

function pass(message, detail) {
  console.log(`PASS ${message}${detail ? ` :: ${detail}` : ''}`);
}

function fail(message, detail) {
  const error = new Error(detail ? `${message} :: ${detail}` : message);
  error.isAssertionFailure = true;
  throw error;
}

function assert(condition, message, detail) {
  if (!condition) {
    fail(message, detail);
  }
  pass(message, detail);
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    fail(message, `expected "${expected}" but found "${actual}"`);
  }
  pass(message, actual);
}

function pickChromeBinary() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error('Unable to find a Chrome/Edge binary for headless verification.');
}

function getFreePort(host = '127.0.0.1') {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, host, () => {
      const address = server.address();
      const port = typeof address === 'object' && address ? address.port : 0;
      server.close((closeError) => {
        if (closeError) {
          reject(closeError);
          return;
        }
        resolve(port);
      });
    });
  });
}

async function waitFor(check, timeoutMs, label) {
  const startedAt = Date.now();
  let lastError = null;

  while (Date.now() - startedAt < timeoutMs) {
    try {
      const result = await check();
      if (result) {
        return result;
      }
    } catch (error) {
      lastError = error;
    }
    await sleep(150);
  }

  if (lastError) {
    throw new Error(`${label} timed out after ${timeoutMs}ms. Last error: ${lastError.message}`);
  }

  throw new Error(`${label} timed out after ${timeoutMs}ms.`);
}

async function fetchJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) {
    throw new Error(`Request failed for ${url}: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

async function startServer(port) {
  const child = spawn(process.execPath, [SERVER_ENTRY], {
    cwd: ROOT,
    env: { ...process.env, PORT: String(port), HOST: '127.0.0.1' },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  const stdout = [];
  const stderr = [];

  child.stdout.on('data', (chunk) => {
    stdout.push(String(chunk));
  });

  child.stderr.on('data', (chunk) => {
    stderr.push(String(chunk));
  });

  child.on('exit', (code) => {
    if (child.__expectedShutdown) {
      return;
    }

    if (code !== 0) {
      const details = `${stdout.join('').trim()}\n${stderr.join('').trim()}`.trim();
      console.error(`Server exited early with code ${code}${details ? `\n${details}` : ''}`);
    }
  });

  await waitFor(async () => {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/en/login`, {
        signal: AbortSignal.timeout(1500)
      });
      return response.ok;
    } catch {
      return false;
    }
  }, 10000, 'HTTP server startup');

  pass('Local server started', `http://127.0.0.1:${port}`);

  return child;
}

async function resetServerSession(baseUrl) {
  const response = await fetch(`${baseUrl}/api/auth/logout`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept-Language': ACCEPT_LANGUAGE
    },
    signal: AbortSignal.timeout(5000)
  });

  if (!response.ok) {
    throw new Error(`Unable to reset server auth session: ${response.status} ${response.statusText}`);
  }

  pass('Server auth session reset');
}

async function startBrowser(debugPort) {
  const chromeBinary = pickChromeBinary();
  fs.mkdirSync(PROFILE_DIR, { recursive: true });

  const args = [
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${PROFILE_DIR}`,
    '--headless=new',
    '--disable-gpu',
    '--disable-background-networking',
    '--disable-default-apps',
    '--disable-sync',
    '--disable-extensions',
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=1440,960',
    'about:blank'
  ];

  const child = spawn(chromeBinary, args, {
    cwd: ROOT,
    stdio: ['ignore', 'pipe', 'pipe']
  });

  const stderr = [];
  child.stderr.on('data', (chunk) => {
    stderr.push(String(chunk));
  });

  await waitFor(async () => {
    try {
      const version = await fetchJson(`http://127.0.0.1:${debugPort}/json/version`);
      return Boolean(version.Browser);
    } catch {
      return false;
    }
  }, 10000, 'headless browser startup');

  pass('Headless browser started', chromeBinary);

  child.__stderr = stderr;
  return child;
}

async function stopChild(child) {
  if (!child || child.exitCode !== null) {
    return;
  }

  child.__expectedShutdown = true;

  if (process.platform === 'win32') {
    await new Promise((resolve) => {
      const killer = spawn('taskkill', ['/PID', String(child.pid), '/T', '/F'], {
        stdio: 'ignore'
      });

      killer.on('exit', () => resolve());
      killer.on('error', () => {
        try {
          child.kill();
        } catch {
          // Ignore cleanup failures.
        }
        resolve();
      });
    });
    return;
  }

  await new Promise((resolve) => {
    child.once('exit', () => resolve());
    try {
      child.kill('SIGKILL');
    } catch {
      resolve();
    }
  });
}

class CDPSession extends EventEmitter {
  constructor(wsUrl) {
    super();
    this.wsUrl = wsUrl;
    this.ws = null;
    this.nextId = 0;
    this.pending = new Map();
  }

  async connect() {
    await new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;

      ws.addEventListener('open', () => resolve());

      ws.addEventListener('message', (event) => {
        const payload = JSON.parse(String(event.data));
        if (payload.id) {
          const pending = this.pending.get(payload.id);
          if (!pending) return;
          this.pending.delete(payload.id);
          if (payload.error) {
            pending.reject(new Error(payload.error.message || JSON.stringify(payload.error)));
            return;
          }
          pending.resolve(payload.result || {});
          return;
        }

        if (payload.method) {
          this.emit(payload.method, payload.params || {});
        }
      });

      ws.addEventListener('error', (error) => reject(error.error || error));

      ws.addEventListener('close', () => {
        for (const pending of this.pending.values()) {
          pending.reject(new Error('CDP socket closed.'));
        }
        this.pending.clear();
      });
    });
  }

  async send(method, params = {}) {
    const id = ++this.nextId;
    const payload = JSON.stringify({ id, method, params });

    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(payload);
    });
  }

  async close() {
    if (!this.ws) return;
    await new Promise((resolve) => {
      this.ws.addEventListener('close', () => resolve(), { once: true });
      this.ws.close();
    });
  }
}

async function connectToPage(debugPort) {
  const targets = await fetchJson(`http://127.0.0.1:${debugPort}/json/list`);
  const pageTarget = targets.find((target) => target.type === 'page' && target.webSocketDebuggerUrl);
  if (!pageTarget) {
    throw new Error('Unable to find a debuggable page target.');
  }

  const session = new CDPSession(pageTarget.webSocketDebuggerUrl);
  await session.connect();
  await session.send('Page.enable');
  await session.send('Runtime.enable');
  await session.send('Network.enable');
  await session.send('Network.setExtraHTTPHeaders', {
    headers: {
      'Accept-Language': ACCEPT_LANGUAGE
    }
  });

  session.on('Page.javascriptDialogOpening', async () => {
    try {
      await session.send('Page.handleJavaScriptDialog', { accept: true });
    } catch {
      // Ignore cleanup-level dialog handling issues.
    }
  });

  return session;
}

async function evaluate(session, fn, ...args) {
  const expression =
    typeof fn === 'function'
      ? `(${fn.toString()}).apply(null, ${JSON.stringify(args)})`
      : String(fn);

  const result = await session.send('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true
  });

  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.text || 'Runtime evaluation failed.');
  }

  return result.result ? result.result.value : undefined;
}

async function waitForReadyState(session) {
  await waitFor(
    async () => (await evaluate(session, () => document.readyState)) === 'complete',
    10000,
    'document ready state'
  );
}

async function navigate(session, url) {
  await session.send('Page.navigate', { url });
  await waitForReadyState(session);
}

async function textContent(session, selector) {
  return evaluate(
    session,
    (sel) => {
      const element = document.querySelector(sel);
      return element ? element.textContent.trim().replace(/\s+/g, ' ') : null;
    },
    selector
  );
}

async function innerText(session, selector) {
  return evaluate(
    session,
    (sel) => {
      const element = document.querySelector(sel);
      return element ? element.innerText.trim().replace(/\s+/g, ' ') : null;
    },
    selector
  );
}

async function click(session, selector) {
  const target = await evaluate(
    session,
    (sel) => {
      const element = document.querySelector(sel);
      if (!element) {
        throw new Error(`Missing element for selector: ${sel}`);
      }
      element.scrollIntoView({ block: 'center', inline: 'center' });
      const rect = element.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        width: rect.width,
        height: rect.height
      };
    },
    selector
  );

  if (!target || !target.width || !target.height) {
    return evaluate(
      session,
      (sel) => {
        const element = document.querySelector(sel);
        if (!element) {
          throw new Error(`Missing element for selector: ${sel}`);
        }
        element.click();
        return true;
      },
      selector
    );
  }

  await session.send('Input.dispatchMouseEvent', {
    type: 'mouseMoved',
    x: target.x,
    y: target.y,
    button: 'left',
    clickCount: 1
  });
  await session.send('Input.dispatchMouseEvent', {
    type: 'mousePressed',
    x: target.x,
    y: target.y,
    button: 'left',
    clickCount: 1
  });
  await session.send('Input.dispatchMouseEvent', {
    type: 'mouseReleased',
    x: target.x,
    y: target.y,
    button: 'left',
    clickCount: 1
  });

  return true;
}

async function domClick(session, selector) {
  return evaluate(
    session,
    (sel) => {
      const element = document.querySelector(sel);
      if (!element) {
        throw new Error(`Missing element for selector: ${sel}`);
      }
      element.scrollIntoView({ block: 'center', inline: 'center' });
      element.click();
      return true;
    },
    selector
  );
}

async function setValue(session, selector, value) {
  return evaluate(
    session,
    (sel, val) => {
      const element = document.querySelector(sel);
      if (!element) {
        throw new Error(`Missing input for selector: ${sel}`);
      }
      element.focus();
      element.value = '';
      element.dispatchEvent(new Event('input', { bubbles: true }));
      element.value = val;
      element.dispatchEvent(new Event('input', { bubbles: true }));
      element.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    },
    selector,
    value
  );
}

async function waitForSelector(session, selector, label) {
  return waitFor(
    async () =>
      Boolean(
        await evaluate(
          session,
          (sel) => {
            const element = document.querySelector(sel);
            if (!element) return false;
            const style = window.getComputedStyle(element);
            const rect = element.getBoundingClientRect();
            return (
              !element.classList.contains('hidden') &&
              style.visibility !== 'hidden' &&
              style.display !== 'none' &&
              rect.width > 0 &&
              rect.height > 0
            );
          },
          selector
        )
      ),
    10000,
    label || `selector ${selector}`
  );
}

async function waitForPath(session, matcher, label) {
  let lastPathname = null;
  try {
    return await waitFor(
      async () => {
        const pathname = await evaluate(session, () => window.location.pathname);
        lastPathname = pathname;
        if (typeof matcher === 'function') {
          return matcher(pathname) ? pathname : false;
        }
        return pathname === matcher ? pathname : false;
      },
      10000,
      label || 'pathname update'
    );
  } catch (error) {
    const suffix = lastPathname ? ` Last pathname: ${lastPathname}` : '';
    throw new Error(`${error.message}${suffix}`);
  }
}

async function waitForText(session, selector, expected, label) {
  return waitFor(
    async () => (await innerText(session, selector)) === expected,
    10000,
    label || `text ${selector}`
  );
}

async function waitForAnyText(session, selector, candidates, label) {
  return waitFor(
    async () => {
      const current = await innerText(session, selector);
      return candidates.includes(current) ? current : false;
    },
    10000,
    label || `one of texts for ${selector}`
  );
}

async function waitForTitle(session, expected, label) {
  return waitFor(
    async () => {
      const current = await evaluate(session, () => document.title);
      return current === expected ? current : false;
    },
    10000,
    label || 'document title'
  );
}

async function checkNoBrokenChars(session, lang, label) {
  const bodyText = await evaluate(
    session,
    () => (document.body ? document.body.innerText : '').replace(/\s+/g, ' ').trim()
  );

  assert(!bodyText.includes('\uFFFD'), `${label} has no replacement characters`);

  if (lang === 'ro') {
    assert(!/\p{L}\?\p{L}/u.test(bodyText), `${label} has no question-mark encoding breaks`);
  }
}

async function readCookieState(session) {
  return evaluate(
    session,
    () => ({
      cookie: document.cookie || '',
      localLang: window.localStorage ? window.localStorage.getItem('gsa_lang') : null
    })
  );
}

async function verifyLoginInRomanian(session, baseUrl) {
  logStep('Validating Romanian first-visit redirect and login flow');
  const invalidEmail = `nobody+${Date.now()}@example.com`;

  await resetServerSession(baseUrl);
  await navigate(session, `${baseUrl}/`);
  const rootPath = await waitForPath(
    session,
    (pathname) => pathname === '/ro/login',
    'Romanian first-visit redirect'
  );
  assertEqual(rootPath, '/ro/login', 'Root redirects first Romanian visit to /ro/login');

  const cookieState = await readCookieState(session);
  assert(
    cookieState.cookie.includes('gsa_lang=ro'),
    'Romanian preference cookie saved on first visit',
    cookieState.cookie
  );
  assertEqual(cookieState.localLang, 'ro', 'Romanian localStorage preference saved');

  assertEqual(await evaluate(session, () => document.title), roText('Login | GSA Master'), 'Romanian login title');
  assertEqual(await innerText(session, '.login-header h1'), roText('Welcome Back'), 'Romanian login heading');
  assertEqual(await innerText(session, '#loginButton .button-text'), roText('Sign In'), 'Romanian login button');
  await checkNoBrokenChars(session, 'ro', 'Romanian login page');

  await setValue(session, '#email', invalidEmail);
  pass('Typed Romanian invalid login email', invalidEmail);
  await setValue(session, '#password', INVALID_PASSWORD);
  pass('Typed Romanian invalid password');
  await click(session, '#loginButton');
  pass('Submitted invalid Romanian login');

  await waitForText(
    session,
    '#passwordError',
    roText('Invalid email or password'),
    'Romanian invalid-login error'
  );
  assertEqual(await innerText(session, '#passwordError'), roText('Invalid email or password'), 'Romanian invalid login message');

  await setValue(session, '#email', VALID_EMAIL);
  pass('Typed Romanian valid login email', VALID_EMAIL);
  await setValue(session, '#password', VALID_PASSWORD);
  pass('Typed valid Romanian password');
  await click(session, '#loginButton');
  pass('Submitted valid Romanian login');

  const appPath = await waitForPath(
    session,
    (pathname) => pathname === '/ro/app',
    'Successful Romanian app redirect'
  );
  assertEqual(appPath, '/ro/app', 'Successful login redirects to /ro/app');
}

async function verifyRomanianApp(session) {
  logStep('Walking the Romanian app UI');

  await waitForSelector(session, '#main-canvas', 'Romanian app shell');
  await waitForSelector(session, '.nav-item[data-view="quiz-library"]', 'Romanian sidebar');

  await waitForTitle(session, roText('Abacus Mastery | GSA'), 'Romanian app title');
  assertEqual(await evaluate(session, () => document.title), roText('Abacus Mastery | GSA'), 'Romanian app title');
  assertEqual(await innerText(session, '.nav-item[data-view="main-canvas"] span'), roText('Practice'), 'Romanian Practice nav');
  assertEqual(await innerText(session, '.nav-item[data-view="quiz-library"] span'), roText('My Library'), 'Romanian My Library nav');

  const expectedRoleLabel = ro["Operator's Dashboard"] || 'Tabloul de bord al operatorului';
  await waitForAnyText(
    session,
    '.nav-item[data-view="user-management"] span',
    [expectedRoleLabel, roText('User Management')],
    'Romanian role-aware nav label'
  );
  const userManagementNav = await innerText(session, '.nav-item[data-view="user-management"] span');
  assert(
    [expectedRoleLabel, roText('User Management')].includes(userManagementNav),
    'Romanian User Management nav',
    userManagementNav
  );
  await checkNoBrokenChars(session, 'ro', 'Romanian app shell');

  await click(session, '.nav-item[data-view="user-management"]');
  await waitForAnyText(
    session,
    '#user-management .dashboard-header h1',
    [expectedRoleLabel, roText('User Management')],
    'Romanian management header'
  );
  const managementHeader = await innerText(session, '#user-management .dashboard-header h1');
  assert(
    [expectedRoleLabel, roText('User Management')].includes(managementHeader),
    'Romanian management header label',
    managementHeader
  );

  assertEqual(await innerText(session, '#btn-add-user'), roText('+ Create User'), 'Romanian create-user trigger');
  await click(session, '#btn-add-user');
  await waitForSelector(session, '#add-user-modal', 'Romanian add-user modal');
  assertEqual(await innerText(session, '#add-user-modal .modal-header h3'), roText('Create New User'), 'Romanian create-user modal heading');
  await click(session, '#close-add-user');

  await click(session, '.nav-item[data-view="quiz-library"]');
  await waitForText(session, '#quiz-library .dashboard-header h1', roText('My Library'), 'Romanian library header');
  assertEqual(await innerText(session, '#btn-library-new-quiz'), roText('+ Create Quiz'), 'Romanian create-quiz trigger');
  await click(session, '#btn-library-new-quiz');
  await waitForSelector(session, '#modal-create-test', 'Romanian create-quiz modal');
  assertEqual(await innerText(session, '#modal-create-test .modal-header h2'), roText('Create New Quiz'), 'Romanian create-quiz modal heading');
  await click(session, '#close-create-test');

  await click(session, '.nav-item[data-view="sample-paper-canvas"]');
  await waitForText(
    session,
    '#sample-paper-canvas .dashboard-header h1',
    roText('Sample Paper'),
    'Romanian sample-paper heading'
  );
  assertEqual(await innerText(session, '#sample-paper-canvas .dashboard-header h1'), roText('Sample Paper'), 'Romanian sample-paper heading');
  assertEqual(await innerText(session, '#paper-config-section h3'), roText('Formula Configuration'), 'Romanian formula configuration heading');

  const operationLabel = await evaluate(
    session,
    () => {
      const select = document.getElementById('paper-formula-operation');
      const wrapper = select ? select.closest('div') : null;
      const label = wrapper ? wrapper.querySelector('label') : null;
      return label ? label.textContent.trim().replace(/\s+/g, ' ') : null;
    }
  );
  assertEqual(operationLabel, roText('Operation'), 'Romanian sample-paper operation label');
  const operationOptions = await evaluate(
    session,
    () => Array.from(document.querySelectorAll('#paper-formula-operation option')).map((option) => option.textContent.trim())
  );
  assert(operationOptions.includes(roText('Plus (+)')), 'Romanian sample-paper plus option', operationOptions.join(' | '));
  assert(operationOptions.includes(roText('Minus (-)')), 'Romanian sample-paper minus option', operationOptions.join(' | '));
  assert(
    !operationOptions.some((option) => option.includes('Â')),
    'Romanian sample-paper options have no mojibake',
    operationOptions.join(' | ')
  );
  assert(
    operationOptions.some((option) => option.includes('&') || option.includes('±') || option === roText('Both (+ & -)')),
    'Romanian sample-paper combined option present',
    operationOptions.join(' | ')
  );

  await click(session, '.nav-item[data-view="main-canvas"]');
  await waitForSelector(session, '#practice-selection', 'Romanian practice dashboard');
  await domClick(session, '.practice-card[data-op="addsub"] .btn-green');
  const practiceStateAfterStart = await evaluate(
    session,
    () => ({
      dashboardClass: document.getElementById('practice-dashboard')?.className || null,
      selectionClass: document.getElementById('practice-selection')?.className || null,
      arenaClass: document.getElementById('practice-arena')?.className || null,
      mainCanvasClass: document.getElementById('main-canvas')?.className || null
    })
  );
  pass('Romanian practice start state', JSON.stringify(practiceStateAfterStart));
  await waitForSelector(session, '#practice-arena', 'Romanian practice arena');
  await domClick(session, '#btn-settings-arena');
  await waitForSelector(session, '#settings-modal', 'Romanian settings modal');
  assertEqual(await innerText(session, '#settings-modal .modal-header h3'), roText('Settings'), 'Romanian settings heading');
  assertEqual(await innerText(session, 'label[for="set-voice-lang"]'), roText('Voice Language'), 'Romanian settings voice-language label');
  assertEqual(
    await textContent(session, '#set-level-type option[value="soroban-direct"]'),
    roText('Without Formula'),
    'Romanian settings first level option'
  );
  await domClick(session, '#close-settings');
}

async function verifyEnglishSwitch(session, baseUrl) {
  logStep('Switching the live app from Romanian to English');

  await domClick(session, '#btn-lang-en');
  const englishPath = await waitForPath(
    session,
    (pathname) => pathname === '/en/app',
    'English app redirect'
  );
  assertEqual(englishPath, '/en/app', 'Language switch redirects to /en/app');

  await waitForTitle(session, enText('Abacus Mastery | GSA'), 'English app title');
  assertEqual(await evaluate(session, () => document.title), enText('Abacus Mastery | GSA'), 'English app title');
  assertEqual(await innerText(session, '.nav-item[data-view="main-canvas"] span'), enText('Practice'), 'English Practice nav');
  assertEqual(await innerText(session, '.nav-item[data-view="quiz-library"] span'), enText('My Library'), 'English My Library nav');

  const englishRoleLabel = en["Operator's Dashboard"] || "Operator's Dashboard";
  await waitForAnyText(
    session,
    '.nav-item[data-view="user-management"] span',
    [englishRoleLabel, enText('User Management')],
    'English role-aware nav label'
  );
  const englishCookieState = await readCookieState(session);
  assert(
    englishCookieState.cookie.includes('gsa_lang=en'),
    'English cookie preference saved after switch',
    englishCookieState.cookie
  );
  assertEqual(englishCookieState.localLang, 'en', 'English localStorage preference saved');
  await checkNoBrokenChars(session, 'en', 'English app shell');

  await navigate(session, `${baseUrl}/`);
  const persistedPath = await waitForPath(
    session,
    (pathname) => pathname.startsWith('/en/'),
    'Persisted English root redirect'
  );
  assert(
    persistedPath.startsWith('/en/'),
    'Saved English preference overrides Romanian browser language on revisit',
    persistedPath
  );
}

async function main() {
  let serverChild = null;
  let browserChild = null;
  let session = null;

  try {
    const serverPort = await getFreePort();
    const debugPort = await getFreePort();
    const baseUrl = `http://127.0.0.1:${serverPort}`;

    serverChild = await startServer(serverPort);
    browserChild = await startBrowser(debugPort);
    session = await connectToPage(debugPort);

    await verifyLoginInRomanian(session, baseUrl);
    await verifyRomanianApp(session);
    await verifyEnglishSwitch(session, baseUrl);

    pass('Full bilingual click-through verification completed');
  } finally {
    if (session) {
      try {
        await session.close();
      } catch {
        // Ignore cleanup failures.
      }
    }

    if (browserChild && !browserChild.killed) {
      await stopChild(browserChild);
    }

    if (serverChild && !serverChild.killed) {
      await stopChild(serverChild);
    }

    try {
      fs.rmSync(PROFILE_DIR, { recursive: true, force: true });
    } catch {
      // Ignore temp profile cleanup failures.
    }
  }
}

main().catch((error) => {
  console.error(`FAIL ${error.message}`);
  process.exitCode = 1;
});
