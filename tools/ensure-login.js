const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TARGETS = ['gsamaster.html', 'index.html']
  .map((name) => path.join(ROOT, name))
  .filter((p) => fs.existsSync(p));

const AUTH_BLOCK = `// [AUTH-GATE-BEGIN]
function getRuntimeBaseUrl() {
    if (typeof window !== 'undefined' && window.location) {
        const protocol = window.location.protocol || '';
        if (protocol === 'http:' || protocol === 'https:') {
            return window.location.origin || 'http://127.0.0.1:8000';
        }
    }

    return 'http://127.0.0.1:8000';
}

function getLoginUrl() {
    return \`\${getRuntimeBaseUrl()}/login.html\`;
}

async function ensureAuthenticated() {
    if (typeof SessionManager === 'undefined') {
        console.warn('Auth system not loaded, redirecting to login.');
        window.location.replace(getLoginUrl());
        return false;
    }

    let session = null;
    if (typeof SessionManager.validateAndRestoreSessionAsync === 'function') {
        session = await SessionManager.validateAndRestoreSessionAsync();
    } else if (typeof SessionManager.validateAndRestoreSession === 'function') {
        session = SessionManager.validateAndRestoreSession();
    } else if (typeof SessionManager.getActiveSession === 'function') {
        session = SessionManager.getActiveSession();
    }

    if (!session) {
        window.location.href = getLoginUrl();
        return false;
    }

    authState.currentUser = {
        id: session.userId || session.email || 'student',
        email: session.email || session.userId || '',
        role: session.role || 'STUDENT',
        fullName: session.email || session.userId || '',
        uiPermissions: session.uiPermissions || {}
    };

    return true;
}
// [AUTH-GATE-END]`;

function escapeRegExp(input) {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function upsertAuthBlock(html) {
  const start = '// [AUTH-GATE-BEGIN]';
  const end = '// [AUTH-GATE-END]';
  if (html.includes(start) && html.includes(end)) {
    const re = new RegExp(`${escapeRegExp(start)}[\s\S]*?${escapeRegExp(end)}`);
    return html.replace(re, AUTH_BLOCK);
  }

  const authStateRe = /let authState = \{[\s\S]*?\};/;
  if (authStateRe.test(html)) {
    return html.replace(authStateRe, (m) => `${m}\n\n${AUTH_BLOCK}`);
  }

  return `${html}\n\n${AUTH_BLOCK}\n`;
}

function ensureLoginGuard(html) {
  const domRe = /window\.addEventListener\(['"]DOMContentLoaded['"],\s*\(\)\s*=>\s*\{/;
  if (domRe.test(html)) {
    html = html.replace(domRe, "window.addEventListener('DOMContentLoaded', async () => {");
  }

  const domIdx = html.indexOf("window.addEventListener('DOMContentLoaded'");
  if (domIdx === -1) return html;

  const tryToken = 'try {';
  const tryIdx = html.indexOf(tryToken, domIdx);
  if (tryIdx === -1) return html;

  const nearby = html.slice(tryIdx, tryIdx + 400);
  if (nearby.includes('ensureAuthenticated')) {
    return html;
  }

  const injection = `\n        const authReady = await ensureAuthenticated();\n        if (!authReady) {\n            return;\n        }\n`;
  return html.slice(0, tryIdx + tryToken.length) + injection + html.slice(tryIdx + tryToken.length);
}

function updateInitComment(html) {
  return html.replace(
    /\/\/ App initialization - start directly without login/,
    '// App initialization - require login'
  );
}

let touched = 0;

for (const filePath of TARGETS) {
  const before = fs.readFileSync(filePath, 'utf8');
  let after = before;
  after = updateInitComment(after);
  after = upsertAuthBlock(after);
  after = ensureLoginGuard(after);

  if (after !== before) {
    fs.writeFileSync(filePath, after, 'utf8');
    touched += 1;
    console.log(`Updated ${path.basename(filePath)}`);
  } else {
    console.log(`No changes needed for ${path.basename(filePath)}`);
  }
}

if (touched === 0) {
  console.log('Login gate already present.');
}
