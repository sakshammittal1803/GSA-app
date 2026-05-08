#!/usr/bin/env node
'use strict';

const http = require('http');
const https = require('https');
const { URL } = require('url');
const { performance } = require('perf_hooks');

const DEFAULT_CONFIG = {
  baseUrl: process.env.GSA_BASE_URL || 'http://127.0.0.1:8000',
  requestsPerScenario: Number.parseInt(process.env.GSA_LOADTEST_REQUESTS || '4000', 10),
  concurrency: Number.parseInt(process.env.GSA_LOADTEST_CONCURRENCY || '150', 10),
  loginCount: Number.parseInt(process.env.GSA_LOADTEST_LOGIN_COUNT || '80', 10),
  loginConcurrency: Number.parseInt(process.env.GSA_LOADTEST_LOGIN_CONCURRENCY || '20', 10),
  timeoutMs: Number.parseInt(process.env.GSA_LOADTEST_TIMEOUT_MS || '15000', 10),
  email: process.env.GSA_LOADTEST_EMAIL || 'gsaeducationalcouncil@gmail.com',
  password: process.env.GSA_LOADTEST_PASSWORD || '9818012958aRch@'
};

function getArgValue(flag, fallback) {
  const index = process.argv.indexOf(flag);
  if (index >= 0 && index + 1 < process.argv.length) {
    return process.argv[index + 1];
  }
  return fallback;
}

function getNumericArg(flag, fallback) {
  const raw = getArgValue(flag, '');
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

const config = {
  baseUrl: getArgValue('--base-url', DEFAULT_CONFIG.baseUrl),
  requestsPerScenario: getNumericArg('--requests', DEFAULT_CONFIG.requestsPerScenario),
  concurrency: getNumericArg('--concurrency', DEFAULT_CONFIG.concurrency),
  loginCount: getNumericArg('--login-count', DEFAULT_CONFIG.loginCount),
  loginConcurrency: getNumericArg('--login-concurrency', DEFAULT_CONFIG.loginConcurrency),
  timeoutMs: getNumericArg('--timeout', DEFAULT_CONFIG.timeoutMs),
  email: getArgValue('--email', DEFAULT_CONFIG.email),
  password: getArgValue('--password', DEFAULT_CONFIG.password)
};

const baseUrl = new URL(config.baseUrl);
const transport = baseUrl.protocol === 'https:' ? https : http;
const agent = new transport.Agent({
  keepAlive: true,
  maxSockets: Math.max(config.concurrency, config.loginConcurrency, 20),
  maxFreeSockets: Math.max(Math.ceil(config.concurrency / 4), 10)
});

function request(options) {
  const method = options.method || 'GET';
  const path = options.path || '/';
  const headers = { Accept: 'application/json, text/html, */*', ...(options.headers || {}) };
  const parseJson = options.parseJson === true;
  const captureBody = options.captureBody === true || parseJson;
  const captureLimit = Number.isFinite(options.captureLimit) ? Math.max(0, options.captureLimit) : (parseJson ? 256 * 1024 : 8 * 1024);
  const bodyString = options.body == null
    ? null
    : (typeof options.body === 'string' ? options.body : JSON.stringify(options.body));

  if (bodyString !== null && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  if (bodyString !== null && !headers['Content-Length']) {
    headers['Content-Length'] = Buffer.byteLength(bodyString);
  }

  return new Promise((resolve, reject) => {
    const startedAt = performance.now();
    const req = transport.request({
      protocol: baseUrl.protocol,
      hostname: baseUrl.hostname,
      port: baseUrl.port,
      method,
      path,
      headers,
      agent
    }, res => {
      const chunks = [];
      let capturedBytes = 0;
      let totalBytes = 0;
      res.on('data', chunk => {
        totalBytes += chunk.length;
        if (!captureBody || capturedBytes >= captureLimit) {
          return;
        }

        const remaining = captureLimit - capturedBytes;
        const fragment = chunk.length > remaining ? chunk.subarray(0, remaining) : chunk;
        chunks.push(fragment);
        capturedBytes += fragment.length;
      });
      res.on('end', () => {
        const durationMs = performance.now() - startedAt;
        const bodyText = captureBody && chunks.length > 0
          ? Buffer.concat(chunks).toString('utf8')
          : '';
        let json = null;

        if (parseJson && bodyText) {
          try {
            json = JSON.parse(bodyText);
          } catch {
            json = null;
          }
        }

        resolve({
          ok: res.statusCode >= 200 && res.statusCode < 300,
          status: res.statusCode || 0,
          headers: res.headers,
          bodyText,
          totalBytes,
          json,
          durationMs
        });
      });
    });

    req.setTimeout(config.timeoutMs, () => {
      req.destroy(new Error(`Request timed out after ${config.timeoutMs}ms`));
    });

    req.on('error', error => {
      reject(error);
    });

    if (bodyString !== null) {
      req.write(bodyString);
    }

    req.end();
  });
}

async function runPool(total, concurrency, worker) {
  const results = new Array(total);
  let cursor = 0;

  async function runWorker() {
    while (true) {
      const current = cursor;
      cursor += 1;
      if (current >= total) {
        return;
      }

      try {
        results[current] = await worker(current);
      } catch (error) {
        results[current] = {
          ok: false,
          status: 0,
          error: error && error.message ? error.message : String(error),
          durationMs: 0
        };
      }
    }
  }

  const workers = Array.from({ length: Math.max(1, Math.min(concurrency, total || 1)) }, () => runWorker());
  await Promise.all(workers);
  return results;
}

function percentile(sortedValues, ratio) {
  if (!sortedValues.length) return 0;
  const index = Math.min(sortedValues.length - 1, Math.max(0, Math.ceil(sortedValues.length * ratio) - 1));
  return sortedValues[index];
}

function summarizeResults(name, results, startedAtMs) {
  const successes = results.filter(item => item && item.ok).length;
  const failures = results.length - successes;
  const durations = results
    .map(item => Number(item?.durationMs) || 0)
    .filter(value => value > 0)
    .sort((left, right) => left - right);
  const statusCounts = new Map();

  for (const result of results) {
    const status = String(result?.status || 'ERR');
    statusCounts.set(status, (statusCounts.get(status) || 0) + 1);
  }

  const elapsedMs = Math.max(1, performance.now() - startedAtMs);
  const throughput = (results.length / (elapsedMs / 1000)).toFixed(1);
  const avgMs = durations.length
    ? (durations.reduce((sum, value) => sum + value, 0) / durations.length).toFixed(1)
    : '0.0';
  const p50Ms = percentile(durations, 0.50).toFixed(1);
  const p95Ms = percentile(durations, 0.95).toFixed(1);
  const maxMs = (durations[durations.length - 1] || 0).toFixed(1);
  const statusSummary = Array.from(statusCounts.entries())
    .sort((left, right) => left[0].localeCompare(right[0]))
    .map(([status, count]) => `${status}:${count}`)
    .join(', ');

  return {
    name,
    total: results.length,
    successes,
    failures,
    throughput,
    avgMs,
    p50Ms,
    p95Ms,
    maxMs,
    statusSummary
  };
}

function printSummary(summary) {
  console.log(
    [
      `[${summary.name}]`,
      `total=${summary.total}`,
      `ok=${summary.successes}`,
      `fail=${summary.failures}`,
      `rps=${summary.throughput}`,
      `avg=${summary.avgMs}ms`,
      `p50=${summary.p50Ms}ms`,
      `p95=${summary.p95Ms}ms`,
      `max=${summary.maxMs}ms`,
      `status=${summary.statusSummary}`
    ].join(' ')
  );
}

async function runScenario(definition) {
  const startedAtMs = performance.now();
  const results = await runPool(definition.total, definition.concurrency, async index => {
    const response = await request(definition.buildRequest(index));
    if (typeof definition.validate === 'function') {
      const validationError = definition.validate(response, index);
      if (validationError) {
        return {
          ...response,
          ok: false,
          error: validationError
        };
      }
    }
    return response;
  });

  const summary = summarizeResults(definition.name, results, startedAtMs);
  printSummary(summary);
  return { results, summary };
}

async function verifyServerReachable() {
  const response = await request({ path: '/api/health', parseJson: true });
  if (!response.ok || !response.json || response.json.ok !== true) {
    throw new Error(`Health check failed with status ${response.status}`);
  }
  console.log(`[health-check] status=${response.status} time=${response.durationMs.toFixed(1)}ms`);
}

async function runSessionIsolationTest() {
  if (config.loginCount <= 0) {
    return { token: null, ok: true };
  }

  const loginStartedAt = performance.now();
  const loginResults = await runPool(config.loginCount, config.loginConcurrency, async index => {
    const response = await request({
      method: 'POST',
      path: '/api/auth/login',
      parseJson: true,
      body: {
        email: config.email,
        password: config.password,
        deviceId: `loadtest-device-${index}`
      }
    });

    if (!response.ok) {
      return { ...response, error: response.json?.error || response.bodyText || 'Login failed' };
    }

    const token = response.json?.session?.token || null;
    if (!token) {
      return { ...response, ok: false, error: 'Missing session token in login response' };
    }

    return {
      ...response,
      token
    };
  });

  const loginSummary = summarizeResults('auth-login-burst', loginResults, loginStartedAt);
  printSummary(loginSummary);

  const tokens = loginResults.map(item => item?.token).filter(Boolean);
  const loginErrors = loginResults.filter(item => !item?.ok);

  const bootstrapStartedAt = performance.now();
  const bootstrapResults = await runPool(tokens.length, config.loginConcurrency, async index => {
    const token = tokens[index];
    const response = await request({
      path: '/api/bootstrap',
      parseJson: true,
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const returnedToken = response.json?.store?.auth_session?.token || null;
    if (!response.ok) {
      return { ...response, ok: false, error: response.json?.error || response.bodyText || 'Bootstrap failed' };
    }

    if (returnedToken !== token) {
      return {
        ...response,
        ok: false,
        error: `Session mismatch for token ${token.slice(0, 8)}`
      };
    }

    return response;
  });

  const bootstrapSummary = summarizeResults('bootstrap-session-isolation', bootstrapResults, bootstrapStartedAt);
  printSummary(bootstrapSummary);

  const retainedToken = tokens[0] || null;
  const cleanupTokens = retainedToken ? tokens.slice(1) : tokens;
  const cleanupStartedAt = performance.now();
  const cleanupResults = await runPool(cleanupTokens.length, config.loginConcurrency, async index => {
    const token = cleanupTokens[index];
    return request({
      method: 'POST',
      path: '/api/auth/logout',
      parseJson: true,
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  });

  if (cleanupResults.length) {
    const cleanupSummary = summarizeResults('auth-logout-cleanup', cleanupResults, cleanupStartedAt);
    printSummary(cleanupSummary);
  }

  const mismatches = bootstrapResults.filter(item => !item?.ok).length;
  const ok = loginErrors.length === 0 && mismatches === 0;

  console.log(`[session-isolation] logins=${tokens.length}/${config.loginCount} verified=${tokens.length - mismatches} mismatches=${mismatches}`);
  return { token: retainedToken, ok };
}

async function runThroughputTests(authToken) {
  const scenarios = [
    {
      name: 'page-login',
      total: config.requestsPerScenario,
      concurrency: config.concurrency,
      buildRequest: () => ({ path: '/en/login', headers: { Accept: 'text/html,*/*' } })
    },
    {
      name: 'page-app',
      total: config.requestsPerScenario,
      concurrency: config.concurrency,
      buildRequest: () => ({ path: '/en/app', headers: { Accept: 'text/html,*/*' } })
    },
    {
      name: 'asset-app-js',
      total: config.requestsPerScenario,
      concurrency: config.concurrency,
      buildRequest: () => ({ path: '/app.js' })
    },
    {
      name: 'api-health',
      total: config.requestsPerScenario,
      concurrency: config.concurrency,
      buildRequest: () => ({ path: '/api/health', parseJson: true })
    },
    {
      name: 'api-video-storage-status',
      total: config.requestsPerScenario,
      concurrency: config.concurrency,
      buildRequest: () => ({ path: '/api/video-storage/status', parseJson: true })
    }
  ];

  if (authToken) {
    scenarios.push({
      name: 'api-bootstrap-auth',
      total: config.requestsPerScenario,
      concurrency: config.concurrency,
      buildRequest: () => ({
        path: '/api/bootstrap',
        parseJson: true,
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      }),
      validate: response => {
        const returnedToken = response.json?.store?.auth_session?.token || null;
        return returnedToken === authToken ? null : 'Authenticated bootstrap returned the wrong session token';
      }
    });
  }

  let allOk = true;
  for (const scenario of scenarios) {
    const { summary } = await runScenario(scenario);
    if (summary.failures > 0) {
      allOk = false;
    }
  }

  return allOk;
}

async function cleanupRetainedToken(token) {
  if (!token) return;
  const response = await request({
    method: 'POST',
    path: '/api/auth/logout',
    parseJson: true,
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  console.log(`[retained-token-cleanup] status=${response.status}`);
}

async function main() {
  console.log(
    `[config] baseUrl=${config.baseUrl} requests=${config.requestsPerScenario} concurrency=${config.concurrency} ` +
    `loginCount=${config.loginCount} loginConcurrency=${config.loginConcurrency} timeoutMs=${config.timeoutMs}`
  );

  await verifyServerReachable();
  const isolation = await runSessionIsolationTest();
  const throughputOk = await runThroughputTests(isolation.token);
  await cleanupRetainedToken(isolation.token);
  agent.destroy();

  if (!isolation.ok || !throughputOk) {
    process.exitCode = 1;
    return;
  }

  console.log('[result] all configured load scenarios completed without detected session leaks or HTTP failures');
}

main().catch(error => {
  agent.destroy();
  console.error('[fatal]', error && error.stack ? error.stack : error);
  process.exitCode = 1;
});
