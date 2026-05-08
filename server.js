#!/usr/bin/env node
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const os = require('os');
const {
  buildLanguageCookie,
  normalizeLang,
  resolvePreferredLanguage,
  translate,
  validateLocaleCatalog
} = require('./i18n');
const { loadSorobanSourceCache, serializeCacheForClient } = require('./soroban-source-service');

const ROOT_DIR = __dirname;
const ROOT_DIR_RESOLVED = path.resolve(ROOT_DIR);
const DATA_DIR = path.resolve(process.env.GSA_DATA_DIR || path.join(ROOT_DIR, 'data'));
const STORE_FILE = path.join(DATA_DIR, 'store.json');
const VIDEO_LIBRARY_FILE = path.join(DATA_DIR, 'video-library.json');
const VIDEO_LIBRARY_DIR = path.join(DATA_DIR, 'video-library');
const VIDEO_STORAGE_LIMIT_BYTES = 100 * 1024 * 1024 * 1024;
const VIDEO_COLLECTIONS = {
  uploaded: { key: 'uploaded', dir: 'uploaded' },
  dubbed: { key: 'dubbed', dir: 'dubbed' },
  dubbedBackup: { key: 'dubbedBackup', dir: 'dubbed-backup' }
};

const PORT = Number.parseInt(process.env.PORT || '8000', 10);
const HOST = process.env.HOST || '127.0.0.1';

const STORE_KEYS = new Set([
  'auth_users',
  'auth_session',
  'auth_login_attempts',
  'auth_notifications',
  'auth_brain_game_counters'
]);

const STORE_KEY_ALIASES = new Map([
  ['gsaSessions', 'auth_session']
]);

const INTERNAL_STORE_KEYS = new Set([
  ...STORE_KEYS,
  'auth_sessions'
]);

const DEFAULT_OPERATOR_ACCOUNT = {
  email: 'gsaeducationalcouncil@gmail.com',
  password: '9818012958aRch@'
};

const PASSWORD_PREFIX = 'pbkdf2$';
const PBKDF2_ITERATIONS = 150000;
const PBKDF2_KEYLEN = 32;
const PBKDF2_DIGEST = 'sha256';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8'
};

const VIDEO_MIME_EXTENSIONS = {
  'video/mp4': '.mp4',
  'video/webm': '.webm',
  'video/ogg': '.ogv',
  'video/quicktime': '.mov',
  'video/x-matroska': '.mkv'
};

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Max-Age': '86400'
};

const STATIC_CACHE_CONTROL = 'public, max-age=300, stale-while-revalidate=60';

validateLocaleCatalog();

function withCorsHeaders(headers = {}) {
  return { ...headers, ...CORS_HEADERS };
}

function createWeakEtag(...parts) {
  const digest = crypto.createHash('sha1')
    .update(parts.map(part => String(part ?? '')).join('|'))
    .digest('hex');
  return `W/"${digest}"`;
}

function requestMatchesEtag(req, etag) {
  const header = String(req.headers['if-none-match'] || '').trim();
  if (!header || !etag) return false;
  return header.split(',').map(part => part.trim()).includes(etag);
}

function getStaticCacheControl(ext) {
  if (ext === '.html') {
    return 'no-store';
  }

  return STATIC_CACHE_CONTROL;
}

function getAccessibleServerUrls(host, port) {
  const urls = [];
  const normalizedHost = String(host || '').trim();
  const wildcardHost = !normalizedHost || normalizedHost === '0.0.0.0' || normalizedHost === '::';

  if (!wildcardHost) {
    urls.push(`http://${normalizedHost}:${port}/`);
    return urls;
  }

  urls.push(`http://127.0.0.1:${port}/`);
  urls.push(`http://localhost:${port}/`);

  const interfaces = os.networkInterfaces ? os.networkInterfaces() : {};
  Object.values(interfaces).forEach(entries => {
    (entries || []).forEach(entry => {
      if (!entry || entry.internal || entry.family !== 'IPv4') {
        return;
      }
      urls.push(`http://${entry.address}:${port}/`);
    });
  });

  return Array.from(new Set(urls));
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function ensureVideoLibraryDir() {
  ensureDataDir();

  if (!fs.existsSync(VIDEO_LIBRARY_DIR)) {
    fs.mkdirSync(VIDEO_LIBRARY_DIR, { recursive: true });
  }

  Object.values(VIDEO_COLLECTIONS).forEach(collection => {
    const dirPath = path.join(VIDEO_LIBRARY_DIR, collection.dir);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  });
}

let storeCache = null;
let videoLibraryCache = null;
const localizedHtmlCache = new Map();

function createAtomicJsonWriteScheduler(filePath, ensureDir) {
  let activePromise = null;
  let pendingSerialized = null;

  function flushNext() {
    if (pendingSerialized === null) {
      activePromise = null;
      return Promise.resolve();
    }

    const serialized = pendingSerialized;
    pendingSerialized = null;

    activePromise = Promise.resolve()
      .then(async () => {
        ensureDir();
        const tempPath = `${filePath}.tmp`;
        await fs.promises.writeFile(tempPath, serialized, 'utf8');
        await fs.promises.rename(tempPath, filePath);
      })
      .catch(error => {
        console.error(`Failed to persist ${path.basename(filePath)}:`, error);
      })
      .then(() => flushNext());

    return activePromise;
  }

  return function scheduleWrite(payload) {
    pendingSerialized = JSON.stringify(payload, null, 2);
    if (!activePromise) {
      return flushNext();
    }
    return activePromise;
  };
}

const scheduleStoreWrite = createAtomicJsonWriteScheduler(STORE_FILE, ensureDataDir);
const scheduleVideoLibraryWrite = createAtomicJsonWriteScheduler(VIDEO_LIBRARY_FILE, ensureVideoLibraryDir);

function createEmptyVideoLibrary() {
  return {
    uploaded: [],
    dubbed: [],
    dubbedBackup: []
  };
}

function normalizeVideoLibrary(library) {
  const normalized = library && typeof library === 'object'
    ? { ...library }
    : createEmptyVideoLibrary();

  Object.keys(createEmptyVideoLibrary()).forEach(key => {
    if (!Array.isArray(normalized[key])) {
      normalized[key] = [];
    }
  });

  return normalized;
}

function writeVideoLibrary(library, options = {}) {
  ensureVideoLibraryDir();
  const normalized = normalizeVideoLibrary(library);
  videoLibraryCache = normalized;

  if (options.flush === 'sync') {
    const tempPath = `${VIDEO_LIBRARY_FILE}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(normalized, null, 2), 'utf8');
    fs.renameSync(tempPath, VIDEO_LIBRARY_FILE);
  } else {
    void scheduleVideoLibraryWrite(normalized);
  }

  return normalized;
}

function readVideoLibrary() {
  if (videoLibraryCache) {
    return videoLibraryCache;
  }

  ensureVideoLibraryDir();

  if (!fs.existsSync(VIDEO_LIBRARY_FILE)) {
    return writeVideoLibrary(createEmptyVideoLibrary(), { flush: 'sync' });
  }

  try {
    const raw = fs.readFileSync(VIDEO_LIBRARY_FILE, 'utf8');
    const normalized = normalizeVideoLibrary(raw.trim() ? JSON.parse(raw) : createEmptyVideoLibrary());
    videoLibraryCache = normalized;
    return normalized;
  } catch (error) {
    return writeVideoLibrary(createEmptyVideoLibrary(), { flush: 'sync' });
  }
}

function formatBytes(bytes) {
  const size = Math.max(0, Number(bytes) || 0);
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let value = size;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  const digits = unitIndex === 0 ? 0 : value >= 100 ? 0 : value >= 10 ? 1 : 2;
  return `${value.toFixed(digits)} ${units[unitIndex]}`;
}

function sanitizeVideoName(name) {
  const cleaned = String(name || 'Untitled video')
    .replace(/[\\/:*?"<>|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned || 'Untitled video';
}

function normalizeVideoMimeType(value) {
  const normalized = String(value || '').split(';')[0].trim().toLowerCase();
  if (normalized && normalized.startsWith('video/')) {
    return normalized;
  }
  return 'video/mp4';
}

function inferVideoExtension(name, mimeType) {
  const extFromName = path.extname(String(name || '')).toLowerCase();
  if (extFromName && MIME_TYPES[extFromName] && MIME_TYPES[extFromName].startsWith('video/')) {
    return extFromName;
  }
  return VIDEO_MIME_EXTENSIONS[normalizeVideoMimeType(mimeType)] || '.mp4';
}

function createVideoStorageId(prefix = 'video') {
  if (typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${crypto.randomBytes(6).toString('hex')}`;
}

function getVideoCollection(kind) {
  return VIDEO_COLLECTIONS[kind] || null;
}

function getVideoStorageUsedBytes(library = readVideoLibrary()) {
  return Object.keys(createEmptyVideoLibrary()).reduce((total, key) => {
    const records = Array.isArray(library[key]) ? library[key] : [];
    return total + records.reduce((sum, record) => sum + Math.max(0, Number(record?.size) || 0), 0);
  }, 0);
}

function getVideoLibraryRevision(library = readVideoLibrary()) {
  const digest = crypto.createHash('sha1');
  const normalized = normalizeVideoLibrary(library);

  Object.keys(VIDEO_COLLECTIONS).forEach(key => {
    const records = Array.isArray(normalized[key]) ? normalized[key] : [];
    digest.update(`${key}:${records.length}|`);
    records
      .slice()
      .sort((left, right) => String(left?.id || '').localeCompare(String(right?.id || '')))
      .forEach(record => {
        digest.update([
          record?.id || '',
          record?.name || '',
          record?.language || '',
          record?.size || 0,
          record?.uploadDate || '',
          record?.relativePath || ''
        ].join('::'));
        digest.update('|');
      });
  });

  return digest.digest('hex');
}

function buildVideoLibraryStatusPayload(library = readVideoLibrary()) {
  const normalized = normalizeVideoLibrary(library);
  const usedBytes = getVideoStorageUsedBytes(normalized);
  const availableBytes = Math.max(0, VIDEO_STORAGE_LIMIT_BYTES - usedBytes);
  const uploadedCount = Array.isArray(normalized.uploaded) ? normalized.uploaded.length : 0;
  const dubbedCount = Array.isArray(normalized.dubbed) ? normalized.dubbed.length : 0;

  return {
    ok: true,
    backend: 'disk',
    scope: 'shared-server',
    limitBytes: VIDEO_STORAGE_LIMIT_BYTES,
    usedBytes,
    availableBytes,
    limitLabel: formatBytes(VIDEO_STORAGE_LIMIT_BYTES),
    usedLabel: formatBytes(usedBytes),
    availableLabel: formatBytes(availableBytes),
    uploadedCount,
    dubbedCount,
    revision: getVideoLibraryRevision(normalized)
  };
}

function resolveVideoFilePath(relativePath) {
  const resolved = path.resolve(VIDEO_LIBRARY_DIR, String(relativePath || ''));
  if (!resolved.startsWith(VIDEO_LIBRARY_DIR + path.sep) && resolved !== VIDEO_LIBRARY_DIR) {
    return null;
  }
  return resolved;
}

function toPublicVideoRecord(kind, record) {
  const publicRecord = { ...record };
  delete publicRecord.relativePath;
  publicRecord.streamUrl = `/api/videos/${kind}/${encodeURIComponent(record.id)}/file`;
  return publicRecord;
}

function listPublicVideoRecords(kind) {
  const library = readVideoLibrary();
  const records = Array.isArray(library[kind]) ? library[kind] : [];
  return records
    .slice()
    .sort((left, right) => new Date(right.uploadDate || 0).getTime() - new Date(left.uploadDate || 0).getTime())
    .map(record => toPublicVideoRecord(kind, record));
}

function getVideoRecord(kind, id) {
  const library = readVideoLibrary();
  const records = Array.isArray(library[kind]) ? library[kind] : [];
  const record = records.find(item => String(item.id) === String(id)) || null;
  return { library, records, record };
}

function removeFileIfPresent(filePath) {
  if (!filePath) return;
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (error) {
    console.warn('Failed to remove video file:', error);
  }
}

function parseRangeHeader(rangeHeader, totalSize) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(String(rangeHeader || '').trim());
  if (!match) return null;

  let start = match[1] === '' ? null : Number.parseInt(match[1], 10);
  let end = match[2] === '' ? null : Number.parseInt(match[2], 10);

  if (start === null && end === null) return null;

  if (start === null) {
    const suffixLength = Number.isFinite(end) ? end : 0;
    if (suffixLength <= 0) return null;
    start = Math.max(0, totalSize - suffixLength);
    end = totalSize - 1;
  } else {
    if (!Number.isFinite(start) || start < 0) return null;
    if (end === null || !Number.isFinite(end) || end >= totalSize) {
      end = totalSize - 1;
    }
  }

  if (start > end || start >= totalSize) return null;
  return { start, end };
}

function sendVideoFile(req, res, filePath, contentType, extraHeaders = {}) {
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      return sendText(res, 404, req.t('Not found'), extraHeaders);
    }

    const baseHeaders = {
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders
    };

    const range = parseRangeHeader(req.headers.range, stat.size);
    if (req.headers.range && !range) {
      res.writeHead(416, withCorsHeaders({
        ...baseHeaders,
        'Content-Range': `bytes */${stat.size}`
      }));
      return res.end();
    }

    if (range) {
      const { start, end } = range;
      res.writeHead(206, withCorsHeaders({
        ...baseHeaders,
        'Content-Length': end - start + 1,
        'Content-Range': `bytes ${start}-${end}/${stat.size}`
      }));
      const stream = fs.createReadStream(filePath, { start, end });
      stream.on('error', () => sendText(res, 500, req.t('Server error'), extraHeaders));
      return stream.pipe(res);
    }

    res.writeHead(200, withCorsHeaders({
      ...baseHeaders,
      'Content-Length': stat.size
    }));

    const stream = fs.createReadStream(filePath);
    stream.on('error', () => sendText(res, 500, req.t('Server error'), extraHeaders));
    stream.pipe(res);
  });
}

function parseVideoUploadMetadata(req, urlObj) {
  return {
    name: sanitizeVideoName(urlObj.searchParams.get('name') || req.headers['x-video-name'] || 'Untitled video'),
    type: normalizeVideoMimeType(urlObj.searchParams.get('type') || req.headers['x-video-type'] || req.headers['content-type']),
    language: String(urlObj.searchParams.get('language') || req.headers['x-video-language'] || '').trim() || null
  };
}

function storeVideoUpload(req, kind, metadata) {
  return new Promise((resolve, reject) => {
    const collection = getVideoCollection(kind);
    if (!collection) {
      reject(Object.assign(new Error('Unknown video collection'), { statusCode: 400 }));
      return;
    }

    ensureVideoLibraryDir();

    const library = readVideoLibrary();
    const usedBefore = getVideoStorageUsedBytes(library);
    const contentLength = Number.parseInt(req.headers['content-length'] || '', 10);

    if (Number.isFinite(contentLength) && usedBefore + contentLength > VIDEO_STORAGE_LIMIT_BYTES) {
      reject(Object.assign(new Error('Video storage limit reached'), { statusCode: 413 }));
      return;
    }

    const id = createVideoStorageId(kind);
    const extension = inferVideoExtension(metadata.name, metadata.type);
    const relativePath = path.join(collection.dir, `${id}${extension}`).replace(/\\/g, '/');
    const targetPath = resolveVideoFilePath(relativePath);
    const tempPath = targetPath ? `${targetPath}.uploading` : null;

    if (!targetPath || !tempPath) {
      reject(Object.assign(new Error('Unable to prepare video storage path'), { statusCode: 500 }));
      return;
    }

    let bytesWritten = 0;
    let settled = false;
    let requestEnded = false;
    let writeFinished = false;

    const fail = error => {
      if (settled) return;
      settled = true;
      try { req.unpipe(writeStream); } catch {}
      try { req.resume(); } catch {}
      try { writeStream.destroy(); } catch {}
      removeFileIfPresent(tempPath);
      reject(error);
    };

    const maybeFinalize = () => {
      if (settled || !requestEnded || !writeFinished) return;

      try {
        fs.renameSync(tempPath, targetPath);
        const record = {
          id,
          name: metadata.name,
          type: metadata.type,
          language: metadata.language,
          size: bytesWritten,
          uploadDate: new Date().toISOString(),
          relativePath
        };

        library[kind] = Array.isArray(library[kind]) ? library[kind] : [];
        library[kind].push(record);
        writeVideoLibrary(library);
        settled = true;
        resolve(toPublicVideoRecord(kind, record));
      } catch (error) {
        removeFileIfPresent(tempPath);
        reject(Object.assign(error, { statusCode: 500 }));
      }
    };

    const writeStream = fs.createWriteStream(tempPath, { flags: 'wx' });

    req.on('data', chunk => {
      bytesWritten += chunk.length;
      if (usedBefore + bytesWritten > VIDEO_STORAGE_LIMIT_BYTES) {
        fail(Object.assign(new Error('Video storage limit reached'), { statusCode: 413 }));
      }
    });

    req.on('error', error => fail(Object.assign(error, { statusCode: 500 })));
    req.on('aborted', () => fail(Object.assign(new Error('Upload aborted'), { statusCode: 400 })));
    req.on('end', () => {
      requestEnded = true;
      maybeFinalize();
    });

    writeStream.on('error', error => fail(Object.assign(error, { statusCode: 500 })));
    writeStream.on('finish', () => {
      writeFinished = true;
      maybeFinalize();
    });

    req.pipe(writeStream);
  });
}

function deleteVideoRecord(kind, id) {
  const { library, records, record } = getVideoRecord(kind, id);
  if (!record) return null;

  const nextRecords = records.filter(item => String(item.id) !== String(id));
  library[kind] = nextRecords;

  const filePath = resolveVideoFilePath(record.relativePath);
  removeFileIfPresent(filePath);
  writeVideoLibrary(library);

  return toPublicVideoRecord(kind, record);
}

function requireVideoManager(session, res) {
  if (!requireStaffSession(session, res)) {
    return false;
  }

  if (session?.uiPermissions && session.uiPermissions.canUploadVideos === false) {
    sendJson(res, 403, { error: res.t ? res.t('Forbidden') : 'Forbidden' }, {
      'Content-Language': res.lang || DEFAULT_LANG,
      'Set-Cookie': buildLanguageCookie(res.lang || DEFAULT_LANG)
    });
    return false;
  }

  return true;
}

function isHashedPassword(value) {
  return typeof value === 'string' && value.startsWith(PASSWORD_PREFIX);
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('base64');
  const hash = crypto.pbkdf2Sync(password, salt, PBKDF2_ITERATIONS, PBKDF2_KEYLEN, PBKDF2_DIGEST).toString('base64');
  return `${PASSWORD_PREFIX}${PBKDF2_ITERATIONS}$${salt}$${hash}`;
}

function verifyPassword(password, stored) {
  if (!isHashedPassword(stored)) {
    return password === stored;
  }

  const parts = stored.split('$');
  if (parts.length !== 4) return false;
  const iterations = Number.parseInt(parts[1], 10);
  const salt = parts[2];
  const hash = parts[3];
  if (!iterations || !salt || !hash) return false;

  const derived = crypto.pbkdf2Sync(password, salt, iterations, PBKDF2_KEYLEN, PBKDF2_DIGEST).toString('base64');
  const left = Buffer.from(derived, 'utf8');
  const right = Buffer.from(hash, 'utf8');
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}

function upgradeUserPassword(user) {
  if (!user || typeof user !== 'object') return user;
  if (!user.password) return user;
  if (isHashedPassword(user.password)) return user;
  return { ...user, password: hashPassword(user.password) };
}

function restoreKnownUserPassword(user) {
  if (!user || typeof user !== 'object' || user.password) return user;

  const normalizedEmail = String(user.email || '').trim().toLowerCase();
  if (normalizedEmail === DEFAULT_OPERATOR_ACCOUNT.email.toLowerCase()) {
    return { ...user, password: hashPassword(DEFAULT_OPERATOR_ACCOUNT.password) };
  }

  return user;
}

function preserveExistingUserSecrets(currentUsers, nextUsers) {
  if (!Array.isArray(nextUsers)) return nextUsers;

  const byId = new Map();
  const byEmail = new Map();

  for (const user of Array.isArray(currentUsers) ? currentUsers : []) {
    if (!user || typeof user !== 'object') continue;

    const userId = String(user.id || '').trim();
    const email = String(user.email || '').trim().toLowerCase();

    if (userId) {
      byId.set(userId, user);
    }
    if (email) {
      byEmail.set(email, user);
    }
  }

  return nextUsers.map(user => {
    if (!user || typeof user !== 'object') return user;

    const copy = { ...user };
    const userId = String(copy.id || '').trim();
    const email = String(copy.email || '').trim().toLowerCase();
    const currentUser = (userId && byId.get(userId)) || (email && byEmail.get(email)) || null;

    if (!copy.password && currentUser?.password) {
      copy.password = currentUser.password;
    }

    return copy;
  });
}

function sanitizeUser(user) {
  if (!user || typeof user !== 'object') return user;
  const copy = { ...user };
  if ('password' in copy) delete copy.password;
  return copy;
}

function sanitizeUsers(users) {
  if (!Array.isArray(users)) return users;
  return users.map(sanitizeUser);
}

function getDefaultPermissions(role) {
  const basePermissions = {
    canViewDashboard: true,
    canViewTests: true,
    canViewQuizzes: true,
    canViewSamplePapers: true,
    canViewPracticeMaterials: true,
    canViewBrainGames: true,
    canViewLeaderboard: true,
    canViewReports: true,
    canViewSettings: true,
    canViewTeacherDashboard: true,
    canViewVideoSection: true,
    canManageUsers: true,
    canManagePermissions: true,
    canEditTests: true,
    canDeleteTests: true,
    canRenameTests: true,
    canDeleteQuizzes: true,
    canRenameQuizzes: true,
    canUploadVideos: true,
    canDownloadVideos: true,
    canViewStudentMistakes: true,
    canAssignStudents: true,
    canAppearOnLeaderboard: false
  };

  if (role === 'OPERATOR') {
    return basePermissions;
  }

  if (role === 'TEACHER') {
    return {
      canViewDashboard: true,
      canViewTests: true,
      canViewQuizzes: true,
      canViewSamplePapers: true,
      canViewPracticeMaterials: true,
      canViewBrainGames: true,
      canViewLeaderboard: true,
      canViewReports: false,
      canViewSettings: false,
      canViewTeacherDashboard: false,
      canViewVideoSection: false,
      canManageUsers: true,
      canManagePermissions: false,
      canEditTests: false,
      canDeleteTests: false,
      canRenameTests: false,
      canDeleteQuizzes: false,
      canRenameQuizzes: false,
      canUploadVideos: true,
      canDownloadVideos: false,
      canViewStudentMistakes: true,
      canAssignStudents: true,
      canAppearOnLeaderboard: false
    };
  }

  if (role === 'STUDENT') {
    return {
      canViewDashboard: true,
      canViewTests: true,
      canViewQuizzes: true,
      canViewSamplePapers: true,
      canViewPracticeMaterials: true,
      canViewBrainGames: true,
      canViewLeaderboard: true,
      canViewReports: true,
      canViewSettings: false,
      canViewTeacherDashboard: false,
      canViewVideoSection: false,
      canManageUsers: false,
      canManagePermissions: false,
      canEditTests: false,
      canDeleteTests: false,
      canRenameTests: false,
      canDeleteQuizzes: false,
      canRenameQuizzes: false,
      canUploadVideos: false,
      canDownloadVideos: false,
      canViewStudentMistakes: false,
      canAssignStudents: false,
      canAppearOnLeaderboard: true
    };
  }

  return basePermissions;
}

function mergePermissionsWithDefaults(role, permissions) {
  const defaults = getDefaultPermissions(role);
  if (!permissions || typeof permissions !== 'object') {
    return defaults;
  }

  return {
    ...defaults,
    ...permissions
  };
}

function buildDefaultStore() {
  const now = new Date().toISOString();
  const operator = {
    id: `op_${crypto.randomUUID()}`,
    email: DEFAULT_OPERATOR_ACCOUNT.email,
    password: hashPassword(DEFAULT_OPERATOR_ACCOUNT.password),
    role: 'OPERATOR',
    accountStatus: 'ACTIVE',
    createdBy: 'system',
    createdAt: now,
    multiDevicePermission: true,
    uiPermissions: getDefaultPermissions('OPERATOR'),
    playLimitOverrides: {}
  };

  return {
    auth_users: [operator],
    auth_session: null,
    auth_sessions: [],
    auth_login_attempts: [],
    auth_notifications: [],
    auth_brain_game_counters: []
  };
}

function normalizeSessionRecord(session) {
  if (!session || typeof session !== 'object') return null;

  const normalized = { ...session };
  normalized.userId = normalized.userId == null ? '' : String(normalized.userId);
  normalized.email = normalized.email == null ? '' : String(normalized.email).trim().toLowerCase();
  normalized.fullName = normalized.fullName == null ? '' : String(normalized.fullName);
  normalized.role = normalizeRole(normalized.role || 'STUDENT');
  normalized.deviceId = normalized.deviceId == null ? null : String(normalized.deviceId);
  normalized.token = normalized.token == null ? '' : String(normalized.token);
  normalized.createdAt = normalized.createdAt || new Date().toISOString();
  normalized.lastActivity = normalized.lastActivity || normalized.createdAt;
  normalized.expiresAt = normalized.expiresAt || normalized.createdAt;
  normalized.uiPermissions = mergePermissionsWithDefaults(normalized.role, normalized.uiPermissions);

  return normalized.token ? normalized : null;
}

function normalizeSessionCollection(value) {
  const tokens = new Set();
  const sessions = [];
  const items = Array.isArray(value)
    ? value
    : (value && typeof value === 'object' ? [value] : []);

  for (const item of items) {
    const normalized = normalizeSessionRecord(item);
    if (!normalized || tokens.has(normalized.token)) continue;
    tokens.add(normalized.token);
    sessions.push(normalized);
  }

  return sessions;
}

function getStoredSessions(store) {
  return Array.isArray(store?.auth_sessions) ? store.auth_sessions : [];
}

function upsertSessionRecord(store, session) {
  const normalized = normalizeSessionRecord(session);
  if (!normalized) return null;

  const sessions = getStoredSessions(store).filter(item => item.token !== normalized.token);
  sessions.push(normalized);
  store.auth_sessions = sessions;
  store.auth_session = null;
  return normalized;
}

function removeSessionByToken(store, token) {
  const normalizedToken = String(token || '').trim();
  if (!normalizedToken) return false;

  const sessions = getStoredSessions(store);
  const nextSessions = sessions.filter(item => item.token !== normalizedToken);
  const changed = nextSessions.length !== sessions.length;
  if (changed) {
    store.auth_sessions = nextSessions;
    store.auth_session = null;
  }
  return changed;
}

function pruneExpiredSessions(store) {
  const sessions = getStoredSessions(store);
  const nextSessions = sessions.filter(item => isSessionValid(item));
  if (nextSessions.length !== sessions.length) {
    store.auth_sessions = nextSessions;
    store.auth_session = null;
    return true;
  }
  return false;
}

function findSessionByToken(store, token) {
  const normalizedToken = String(token || '').trim();
  if (!normalizedToken) return null;
  return getStoredSessions(store).find(item => item.token === normalizedToken) || null;
}

function normalizeStore(store) {
  const normalized = { ...buildDefaultStore(), ...(store || {}) };
  for (const key of INTERNAL_STORE_KEYS) {
    if (!(key in normalized)) {
      if (key === 'auth_session') {
        normalized[key] = null;
      } else if (key === 'auth_sessions') {
        normalized[key] = [];
      } else {
        normalized[key] = [];
      }
    }
  }

  const legacySession = normalizeSessionRecord(normalized.auth_session);
  const mergedSessions = normalizeSessionCollection([
    ...(Array.isArray(normalized.auth_sessions) ? normalized.auth_sessions : []),
    ...(legacySession ? [legacySession] : [])
  ]);

  normalized.auth_sessions = mergedSessions;
  normalized.auth_session = null;

  if (Array.isArray(normalized.auth_users)) {
    normalized.auth_users = normalized.auth_users
      .map(restoreKnownUserPassword)
      .map(upgradeUserPassword)
      .map(user => ({
        ...user,
        uiPermissions: mergePermissionsWithDefaults(user.role, user.uiPermissions)
      }));
  }

  pruneExpiredSessions(normalized);

  return normalized;
}

function writeStore(store, options = {}) {
  ensureDataDir();
  const normalized = normalizeStore(store);
  storeCache = normalized;

  if (options.flush === 'sync') {
    const tempPath = `${STORE_FILE}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(normalized, null, 2), 'utf8');
    fs.renameSync(tempPath, STORE_FILE);
  } else {
    void scheduleStoreWrite(normalized);
  }

  return normalized;
}

function readStore() {
  if (storeCache) {
    return storeCache;
  }

  ensureDataDir();

  if (!fs.existsSync(STORE_FILE)) {
    const store = buildDefaultStore();
    writeStore(store, { flush: 'sync' });
    return store;
  }

  try {
    const raw = fs.readFileSync(STORE_FILE, 'utf8');
    const store = raw.trim() ? JSON.parse(raw) : buildDefaultStore();
    const normalized = normalizeStore(store);
    writeStore(normalized, { flush: 'sync' });
    return normalized;
  } catch (error) {
    const store = buildDefaultStore();
    writeStore(store, { flush: 'sync' });
    return store;
  }
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, withCorsHeaders({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders
  }));
  res.end(body);
}

function sendText(res, statusCode, text, extraHeaders = {}) {
  res.writeHead(statusCode, withCorsHeaders({
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders
  }));
  res.end(text);
}

function sendRedirect(res, location, statusCode = 302, extraHeaders = {}) {
  res.writeHead(statusCode, withCorsHeaders({
    Location: location,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders
  }));
  res.end();
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => {
      data += chunk;
      if (data.length > 1_000_000) {
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!data) return resolve(null);
      try {
        resolve(JSON.parse(data));
      } catch (error) {
        reject(error);
      }
    });
  });
}

function getUrlLangPrefix(urlPathname) {
  const match = String(urlPathname || '').match(/^\/(en|ro)(?=\/|$)/i);
  return match ? normalizeLang(match[1]) : null;
}

function stripLangPrefix(urlPathname) {
  const stripped = String(urlPathname || '/').replace(/^\/(en|ro)(?=\/|$)/i, '');
  return stripped || '/';
}

function getLocalizedEntryPath(urlPathname) {
  const stripped = stripLangPrefix(urlPathname);

  if (stripped === '/' || stripped === '/login' || stripped === '/login.html') {
    return { routePath: '/login', fileName: 'login.html', routeKind: 'login' };
  }

  if (stripped === '/app' || stripped === '/app/' || stripped === '/index.html' || stripped === '/gsamaster.html') {
    return { routePath: '/app', fileName: 'index.html', routeKind: 'app' };
  }

  return null;
}

function createHtmlRuntimeBootstrap(lang, routeKind) {
  return [
    `<script>window.__APP_LANG__=${JSON.stringify(normalizeLang(lang))};window.__APP_ROUTE_KIND__=${JSON.stringify(routeKind)};</script>`,
    '<script src="/client-i18n.js"></script>'
  ].join('\n');
}

function injectHtmlRuntime(html, lang, routeKind) {
  const bootstrap = createHtmlRuntimeBootstrap(lang, routeKind);
  const withLang = String(html || '').replace(/<html(\s+[^>]*)?lang="[^"]*"/i, (match, attrs = '') => `<html${attrs} lang="${normalizeLang(lang)}"`);
  return withLang.includes('</head>')
    ? withLang.replace('</head>', `${bootstrap}\n</head>`)
    : `${bootstrap}\n${withLang}`;
}

function readLocalizedHtmlResponse(filePath, lang, routeKind) {
  const cacheKey = `${path.resolve(filePath)}::${normalizeLang(lang)}::${routeKind}`;
  if (localizedHtmlCache.has(cacheKey)) {
    return localizedHtmlCache.get(cacheKey);
  }

  const loadPromise = fs.promises.readFile(filePath, 'utf8')
    .then(html => {
      const payload = Buffer.from(injectHtmlRuntime(html, lang, routeKind), 'utf8');
      return {
        payload,
        contentLength: payload.length
      };
    })
    .catch(error => {
      localizedHtmlCache.delete(cacheKey);
      throw error;
    });

  localizedHtmlCache.set(cacheKey, loadPromise);
  return loadPromise;
}

function sendLocalizedHtml(res, filePath, req, lang, routeKind) {
  readLocalizedHtmlResponse(filePath, lang, routeKind)
    .then(({ payload, contentLength }) => {
      res.writeHead(200, withCorsHeaders({
        'Content-Type': MIME_TYPES['.html'],
        'Cache-Control': 'no-store',
        'Content-Length': contentLength,
        'Content-Language': lang,
        'Set-Cookie': buildLanguageCookie(lang),
        'X-Content-Type-Options': 'nosniff'
      }));

      if (req.method === 'HEAD') {
        return res.end();
      }

      res.end(payload);
    })
    .catch(() => {
      sendText(res, 404, req.t('Not found'), {
        'Content-Language': lang,
        'Set-Cookie': buildLanguageCookie(lang)
      });
    });
}

function urlPathToSafeFilePath(urlPathname) {
  let pathname = urlPathname || '/';
  try {
    pathname = decodeURIComponent(pathname);
  } catch {
    return null;
  }

  pathname = pathname.replace(/\0/g, '');

  if (pathname === '/' || pathname === '') {
    pathname = '/index.html';
  }

  const normalizedPosix = path.posix.normalize(pathname);
  if (normalizedPosix.includes('..')) return null;

  const parts = normalizedPosix.split('/').filter(Boolean);
  const resolved = path.resolve(ROOT_DIR, ...parts);

  if (!resolved.startsWith(ROOT_DIR_RESOLVED + path.sep) && resolved !== ROOT_DIR_RESOLVED) {
    return null;
  }

  return resolved;
}

function shouldSpaFallback(urlPathname) {
  if (!urlPathname || urlPathname === '/') return false;
  const ext = path.posix.extname(urlPathname);
  return ext === '';
}

function getLoginAttempt(store, email) {
  const attempts = store.auth_login_attempts || [];
  return attempts.find(item => item.email === email) || null;
}

function recordFailedAttempt(store, email) {
  const now = Date.now();
  const attempts = store.auth_login_attempts || [];
  const maxAttempts = 5;
  const lockoutDuration = 15 * 60 * 1000;
  let record = attempts.find(item => item.email === email);

  if (!record) {
    record = {
      email,
      failedAttempts: 0,
      lockedUntil: null,
      lastAttemptAt: new Date().toISOString()
    };
    attempts.push(record);
  }

  if (record.lockedUntil && new Date(record.lockedUntil).getTime() > now) {
    store.auth_login_attempts = attempts;
    return record;
  }

  record.failedAttempts = (record.failedAttempts || 0) + 1;
  record.lastAttemptAt = new Date().toISOString();

  if (record.failedAttempts >= maxAttempts) {
    record.lockedUntil = new Date(now + lockoutDuration).toISOString();
  }

  store.auth_login_attempts = attempts;
  return record;
}

function resetAttempts(store, email) {
  const attempts = store.auth_login_attempts || [];
  const next = attempts.filter(item => item.email !== email);
  store.auth_login_attempts = next;
}

function getRequestAuthToken(req) {
  const authHeader = req.headers['authorization'] || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice('Bearer '.length).trim();
  }
  return '';
}

function getSessionFromRequest(req, store) {
  const token = getRequestAuthToken(req);
  if (!token) {
    return null;
  }

  const session = findSessionByToken(store, token);
  if (!session) {
    return null;
  }

  if (!isSessionValid(session)) {
    if (removeSessionByToken(store, token)) {
      writeStore(store);
    }
    return null;
  }

  return session;
}

function isSessionValid(session) {
  if (!session) return false;
  if (session.expiresAt) {
    const expiry = new Date(session.expiresAt).getTime();
    if (Number.isFinite(expiry) && expiry < Date.now()) {
      return false;
    }
  }
  return true;
}

function requireRole(role, session, res) {
  if (!session || !isSessionValid(session)) {
    sendJson(res, 401, { error: res.t ? res.t('Unauthorized') : 'Unauthorized' }, {
      'Content-Language': res.lang || DEFAULT_LANG,
      'Set-Cookie': buildLanguageCookie(res.lang || DEFAULT_LANG)
    });
    return false;
  }

  if (session.role !== role) {
    sendJson(res, 403, { error: res.t ? res.t('Forbidden') : 'Forbidden' }, {
      'Content-Language': res.lang || DEFAULT_LANG,
      'Set-Cookie': buildLanguageCookie(res.lang || DEFAULT_LANG)
    });
    return false;
  }

  return true;
}

function requireAuthenticatedSession(session, res) {
  if (!session || !isSessionValid(session)) {
    sendJson(res, 401, { error: res.t ? res.t('Unauthorized') : 'Unauthorized' }, {
      'Content-Language': res.lang || DEFAULT_LANG,
      'Set-Cookie': buildLanguageCookie(res.lang || DEFAULT_LANG)
    });
    return false;
  }

  return true;
}

function requireOperator(session, res) {
  return requireRole('OPERATOR', session, res);
}

function requireStaffSession(session, res) {
  if (!requireAuthenticatedSession(session, res)) {
    return false;
  }

  const role = normalizeRole(session?.role);
  if (role !== 'OPERATOR' && role !== 'TEACHER' && role !== 'CO_OPERATOR') {
    sendJson(res, 403, { error: res.t ? res.t('Forbidden') : 'Forbidden' }, {
      'Content-Language': res.lang || DEFAULT_LANG,
      'Set-Cookie': buildLanguageCookie(res.lang || DEFAULT_LANG)
    });
    return false;
  }

  return true;
}

function normalizeRole(role) {
  return String(role || '').trim().toUpperCase();
}

function normalizeUserSnapshot(user) {
  if (!user || typeof user !== 'object') return null;

  const copy = { ...user };
  copy.id = String(copy.id || copy.email || '').trim();
  copy.email = String(copy.email || copy.id || '').trim().toLowerCase();
  copy.role = normalizeRole(copy.role);
  copy.createdBy = copy.createdBy == null ? '' : String(copy.createdBy);
  copy.assignedTeacherId = copy.assignedTeacherId == null ? '' : String(copy.assignedTeacherId);
  copy.createdAt = copy.createdAt == null ? '' : String(copy.createdAt);
  return copy;
}

function isTeacherOwnedStudent(user, teacherId) {
  if (!user || normalizeRole(user.role) !== 'STUDENT') {
    return false;
  }

  const ownerId = String(teacherId || '').trim();
  if (!ownerId) return false;

  return String(user.createdBy || '') === ownerId || String(user.assignedTeacherId || '') === ownerId;
}

function userPersistenceSignature(user) {
  const snapshot = normalizeUserSnapshot(user);
  if (!snapshot) return '';

  return JSON.stringify({
    id: snapshot.id,
    email: snapshot.email,
    role: snapshot.role,
    accountStatus: snapshot.accountStatus,
    createdBy: snapshot.createdBy,
    createdAt: snapshot.createdAt,
    multiDevicePermission: Boolean(snapshot.multiDevicePermission),
    uiPermissions: snapshot.uiPermissions || null,
    playLimitOverrides: snapshot.playLimitOverrides || null,
    assignedTeacherId: snapshot.assignedTeacherId
  });
}

function canPersistUserChanges(session, currentUsers, nextUsers) {
  const role = normalizeRole(session?.role);
  if (role === 'OPERATOR' || role === 'CO_OPERATOR') {
    return { allowed: true };
  }

  if (role !== 'TEACHER') {
    return { allowed: false, error: 'Forbidden' };
  }

  const teacherId = String(session?.userId || session?.email || '').trim();
  if (!teacherId) {
    return { allowed: false, error: 'Forbidden' };
  }

  const currentMap = new Map((Array.isArray(currentUsers) ? currentUsers : []).map(user => [String(user?.id || ''), normalizeUserSnapshot(user)]));
  const nextMap = new Map((Array.isArray(nextUsers) ? nextUsers : []).map(user => [String(user?.id || ''), normalizeUserSnapshot(user)]));

  for (const [userId, nextUser] of nextMap.entries()) {
    if (!userId || !nextUser) continue;

    const currentUser = currentMap.get(userId) || null;

    if (!currentUser) {
      if (normalizeRole(nextUser.role) !== 'STUDENT') {
        return { allowed: false, error: 'Teachers can create only student accounts' };
      }

      const ownsNextUser = String(nextUser.createdBy || '') === teacherId || String(nextUser.assignedTeacherId || '') === teacherId;
      if (!ownsNextUser) {
        return { allowed: false, error: 'Teachers can create only their own student accounts' };
      }
      continue;
    }

    if (userPersistenceSignature(currentUser) === userPersistenceSignature(nextUser)) {
      continue;
    }

    if (!isTeacherOwnedStudent(currentUser, teacherId)) {
      return { allowed: false, error: 'Teachers can manage only their own students' };
    }

    if (normalizeRole(nextUser.role) !== 'STUDENT') {
      return { allowed: false, error: 'Teachers can manage only student accounts' };
    }

    const immutableFields = ['id', 'email', 'password', 'pass', 'role', 'createdBy', 'createdAt', 'multiDevicePermission', 'uiPermissions', 'playLimitOverrides'];
    for (const field of immutableFields) {
      if (String(nextUser[field] ?? '') !== String(currentUser[field] ?? '')) {
        return { allowed: false, error: 'Teachers can only freeze, unfreeze, or assign their own students' };
      }
    }

    const nextAssignedTeacherId = String(nextUser.assignedTeacherId || '');
    if (nextAssignedTeacherId && nextAssignedTeacherId !== teacherId) {
      return { allowed: false, error: 'Teachers can assign only their own students' };
    }
  }

  for (const [userId, currentUser] of currentMap.entries()) {
    if (!userId || !currentUser) continue;
    if (!nextMap.has(userId) && !isTeacherOwnedStudent(currentUser, teacherId)) {
      return { allowed: false, error: 'Teachers can delete only their own students' };
    }
  }

  return { allowed: true };
}

const server = http.createServer(async (req, res) => {
  if (!req.url) return sendText(res, 400, 'Bad request');

  const hostHeader = req.headers.host || `${HOST}:${PORT}`;
  let urlObj;
  try {
    urlObj = new URL(req.url, `http://${hostHeader}`);
  } catch {
    return sendText(res, 400, 'Bad request');
  }

  const pathname = urlObj.pathname || '/';
  const urlLang = getUrlLangPrefix(pathname);
  const requestPath = stripLangPrefix(pathname);
  const requestLang = resolvePreferredLanguage({
    urlLang,
    cookieHeader: req.headers.cookie,
    acceptLanguageHeader: req.headers['accept-language']
  });

  req.lang = requestLang;
  req.t = (key, variables) => translate(requestLang, key, variables);
  res.lang = requestLang;
  res.t = req.t;
  const responseHeaders = {
    'Content-Language': requestLang,
    'Set-Cookie': buildLanguageCookie(requestLang)
  };

  if ((pathname === '/' || pathname === '') && (req.method === 'GET' || req.method === 'HEAD')) {
    return sendRedirect(res, `/${requestLang}/login`, 302, {
      'Content-Language': requestLang,
      'Set-Cookie': buildLanguageCookie(requestLang)
    });
  }

  const localizedEntry = getLocalizedEntryPath(pathname);
  if ((req.method === 'GET' || req.method === 'HEAD') && localizedEntry) {
    if (!urlLang) {
      return sendRedirect(res, `/${requestLang}${localizedEntry.routePath}`, 302, {
        'Content-Language': requestLang,
        'Set-Cookie': buildLanguageCookie(requestLang)
      });
    }

    const localizedFilePath = path.join(ROOT_DIR, localizedEntry.fileName);
    return sendLocalizedHtml(res, localizedFilePath, req, requestLang, localizedEntry.routeKind);
  }

  if (requestPath.startsWith('/api/')) {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, withCorsHeaders({
        'Cache-Control': 'no-store',
        'Content-Language': requestLang,
        'Set-Cookie': buildLanguageCookie(requestLang),
        'X-Content-Type-Options': 'nosniff'
      }));
      return res.end();
    }

    if (req.method !== 'GET' && req.method !== 'POST' && req.method !== 'PUT' && req.method !== 'PATCH' && req.method !== 'DELETE') {
      return sendJson(res, 405, { error: req.t('Method not allowed') }, {
        'Content-Language': requestLang,
        'Set-Cookie': buildLanguageCookie(requestLang)
      });
    }

    const store = readStore();
    const session = getSessionFromRequest(req, store);

    if (req.method === 'GET' && requestPath === '/api/health') {
      return sendJson(res, 200, { ok: true, time: new Date().toISOString() }, {
        'Content-Language': requestLang,
        'Set-Cookie': buildLanguageCookie(requestLang)
      });
    }

    if (req.method === 'GET' && requestPath === '/api/video-storage/status') {
      return sendJson(res, 200, buildVideoLibraryStatusPayload(), {
        'Content-Language': requestLang,
        'Set-Cookie': buildLanguageCookie(requestLang)
      });
    }

    if (req.method === 'GET' && requestPath === '/api/videos/uploaded') {
      return sendJson(res, 200, {
        videos: listPublicVideoRecords('uploaded'),
        revision: getVideoLibraryRevision(),
        scope: 'shared-server'
      }, responseHeaders);
    }

    if (req.method === 'GET' && requestPath === '/api/videos/dubbed') {
      return sendJson(res, 200, {
        videos: listPublicVideoRecords('dubbed'),
        revision: getVideoLibraryRevision(),
        scope: 'shared-server'
      }, responseHeaders);
    }

    if (req.method === 'POST' && requestPath === '/api/videos/uploaded/upload') {
      if (!requireVideoManager(session, res)) return;
      try {
        const metadata = parseVideoUploadMetadata(req, urlObj);
        const record = await storeVideoUpload(req, 'uploaded', metadata);
        return sendJson(res, 201, { video: record }, responseHeaders);
      } catch (error) {
        const statusCode = Number(error?.statusCode) || 500;
        return sendJson(res, statusCode, { error: error.message || req.t('Server error') }, responseHeaders);
      }
    }

    if (req.method === 'POST' && requestPath === '/api/videos/dubbed/upload') {
      if (!requireVideoManager(session, res)) return;
      try {
        const metadata = parseVideoUploadMetadata(req, urlObj);
        const record = await storeVideoUpload(req, 'dubbed', metadata);
        return sendJson(res, 201, { video: record }, responseHeaders);
      } catch (error) {
        const statusCode = Number(error?.statusCode) || 500;
        return sendJson(res, statusCode, { error: error.message || req.t('Server error') }, responseHeaders);
      }
    }

    const uploadedFileMatch = /^\/api\/videos\/uploaded\/([^/]+)\/file$/.exec(requestPath);
    if (req.method === 'GET' && uploadedFileMatch) {
      const videoId = decodeURIComponent(uploadedFileMatch[1]);
      const { record } = getVideoRecord('uploaded', videoId);
      if (!record) {
        return sendText(res, 404, req.t('Not found'), responseHeaders);
      }
      const filePath = resolveVideoFilePath(record.relativePath);
      if (!filePath) {
        return sendText(res, 404, req.t('Not found'), responseHeaders);
      }
      return sendVideoFile(req, res, filePath, record.type || 'application/octet-stream', responseHeaders);
    }

    const dubbedFileMatch = /^\/api\/videos\/dubbed\/([^/]+)\/file$/.exec(requestPath);
    if (req.method === 'GET' && dubbedFileMatch) {
      const videoId = decodeURIComponent(dubbedFileMatch[1]);
      const { record } = getVideoRecord('dubbed', videoId);
      if (!record) {
        return sendText(res, 404, req.t('Not found'), responseHeaders);
      }
      const filePath = resolveVideoFilePath(record.relativePath);
      if (!filePath) {
        return sendText(res, 404, req.t('Not found'), responseHeaders);
      }
      return sendVideoFile(req, res, filePath, record.type || 'application/octet-stream', responseHeaders);
    }

    const uploadedDeleteMatch = /^\/api\/videos\/uploaded\/([^/]+)$/.exec(requestPath);
    if (req.method === 'DELETE' && uploadedDeleteMatch) {
      if (!requireVideoManager(session, res)) return;
      const videoId = decodeURIComponent(uploadedDeleteMatch[1]);
      const deleted = deleteVideoRecord('uploaded', videoId);
      if (!deleted) {
        return sendJson(res, 404, { error: req.t('Not found') }, responseHeaders);
      }
      return sendJson(res, 200, { ok: true, video: deleted }, responseHeaders);
    }

    const dubbedDeleteMatch = /^\/api\/videos\/dubbed\/([^/]+)$/.exec(requestPath);
    if (req.method === 'DELETE' && dubbedDeleteMatch) {
      if (!requireVideoManager(session, res)) return;
      const videoId = decodeURIComponent(dubbedDeleteMatch[1]);
      const deleted = deleteVideoRecord('dubbed', videoId);
      if (!deleted) {
        return sendJson(res, 404, { error: req.t('Not found') }, responseHeaders);
      }
      return sendJson(res, 200, { ok: true, video: deleted }, responseHeaders);
    }

    if (req.method === 'GET' && requestPath === '/api/bootstrap') {
      const currentSession = session && isSessionValid(session) ? session : null;
      const response = { store: {} };
      for (const key of STORE_KEYS) {
        if (key === 'auth_users') {
          response.store[key] = sanitizeUsers(store[key]);
        } else if (key === 'auth_session') {
          response.store[key] = currentSession;
        } else {
          response.store[key] = store[key];
        }
      }
      return sendJson(res, 200, response, {
        'Content-Language': requestLang,
        'Set-Cookie': buildLanguageCookie(requestLang)
      });
    }

    if (req.method === 'GET' && requestPath === '/api/soroban-sources') {
      if (!requireAuthenticatedSession(session, res)) return;
      try {
        const cache = await loadSorobanSourceCache();
        return sendJson(res, 200, serializeCacheForClient(cache), {
          'Content-Language': requestLang,
          'Set-Cookie': buildLanguageCookie(requestLang)
        });
      } catch (error) {
        return sendJson(res, 500, { error: req.t('Failed to load soroban sources') }, {
          'Content-Language': requestLang,
          'Set-Cookie': buildLanguageCookie(requestLang)
        });
      }
    }

    if (req.method === 'POST' && requestPath === '/api/soroban-sources/refresh') {
      if (!requireStaffSession(session, res)) return;
      try {
        const cache = await loadSorobanSourceCache({ force: true });
        return sendJson(res, 200, serializeCacheForClient(cache), {
          'Content-Language': requestLang,
          'Set-Cookie': buildLanguageCookie(requestLang)
        });
      } catch (error) {
        return sendJson(res, 500, { error: req.t('Failed to refresh soroban sources') }, {
          'Content-Language': requestLang,
          'Set-Cookie': buildLanguageCookie(requestLang)
        });
      }
    }

    if (req.method === 'POST' && requestPath === '/api/auth/login') {
      let body = null;
      try {
        body = await parseJsonBody(req);
      } catch (error) {
        return sendJson(res, 400, {
          success: false,
          error: req.t('Invalid JSON'),
          errorCode: 'INVALID_JSON'
        }, responseHeaders);
      }

      const email = String(body?.email || '').trim().toLowerCase();
      const password = String(body?.password || '');

      if (!email || !password) {
        return sendJson(res, 400, {
          success: false,
          error: req.t('Email and password are required'),
          errorCode: 'MISSING_CREDENTIALS'
        }, responseHeaders);
      }

      const attempt = getLoginAttempt(store, email);
      if (attempt && attempt.lockedUntil && new Date(attempt.lockedUntil).getTime() > Date.now()) {
        const remaining = Math.ceil((new Date(attempt.lockedUntil).getTime() - Date.now()) / 60000);
        return sendJson(res, 403, {
          success: false,
          error: req.t('Account temporarily locked. Please try again in {{remaining}} minutes.', { remaining }),
          errorCode: 'ACCOUNT_LOCKED'
        }, responseHeaders);
      }

      const users = Array.isArray(store.auth_users) ? store.auth_users : [];
      const userIndex = users.findIndex(item => String(item.email || '').toLowerCase() === email);
      const user = userIndex >= 0 ? users[userIndex] : null;

      if (!user || !verifyPassword(password, user.password)) {
        recordFailedAttempt(store, email);
        writeStore(store);
        return sendJson(res, 401, {
          success: false,
          error: req.t('Invalid email or password'),
          errorCode: 'INVALID_CREDENTIALS'
        }, responseHeaders);
      }

      if (!isHashedPassword(user.password)) {
        users[userIndex] = upgradeUserPassword(user);
      }

      if (user.accountStatus === 'FROZEN') {
        return sendJson(res, 403, {
          success: false,
          error: req.t('Your account has been frozen. Please contact an administrator.'),
          errorCode: 'ACCOUNT_FROZEN'
        }, responseHeaders);
      }

      resetAttempts(store, email);

      const sessionToken = crypto.randomBytes(24).toString('hex');
      const sessionPayload = {
        userId: user.id,
        email: user.email,
        fullName: user.fullName || user.email || user.id || '',
        role: user.role,
        uiPermissions: mergePermissionsWithDefaults(user.role, user.uiPermissions),
        deviceId: body?.deviceId || null,
        token: sessionToken,
        createdAt: new Date().toISOString(),
        lastActivity: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      };

      upsertSessionRecord(store, sessionPayload);
      writeStore(store);

      return sendJson(res, 200, {
        success: true,
        user: sanitizeUser(user),
        session: sessionPayload,
        error: null,
        errorCode: null
      }, responseHeaders);
    }

    if (req.method === 'POST' && requestPath === '/api/auth/logout') {
      const token = getRequestAuthToken(req);
      if (token) {
        removeSessionByToken(store, token);
      }
      store.auth_session = null;
      writeStore(store);
      return sendJson(res, 200, { success: true }, responseHeaders);
    }

    if (requestPath.startsWith('/api/store/')) {
      const requestedKey = decodeURIComponent(requestPath.replace('/api/store/', ''));
      const key = STORE_KEY_ALIASES.get(requestedKey) || requestedKey;
      if (!STORE_KEYS.has(key)) {
        return sendJson(res, 404, { error: req.t('Unknown store key') }, responseHeaders);
      }

      if (req.method === 'GET') {
        if (key === 'auth_session') {
          return sendJson(res, 200, { key: requestedKey, value: session || null }, responseHeaders);
        }

        if (!requireOperator(session, res)) return;
        const value = key === 'auth_users' ? sanitizeUsers(store[key]) : store[key];
        return sendJson(res, 200, { key: requestedKey, value }, responseHeaders);
      }

      if (req.method === 'PUT') {
        let body = null;
        try {
          body = await parseJsonBody(req);
        } catch (error) {
          return sendJson(res, 400, { error: req.t('Invalid JSON') }, responseHeaders);
        }

        let value = body?.value ?? null;
        if (key === 'auth_session') {
          if (!requireAuthenticatedSession(session, res)) return;

          const nextSession = value && typeof value === 'object'
            ? normalizeSessionRecord(value)
            : null;

          if (nextSession) {
            upsertSessionRecord(store, nextSession);
          } else if (session?.token) {
            removeSessionByToken(store, session.token);
          }

          store.auth_session = null;
          writeStore(store);
          return sendJson(res, 200, { ok: true }, responseHeaders);
        }

        if (key === 'auth_users' && Array.isArray(value)) {
          value = preserveExistingUserSecrets(store.auth_users || [], value)
            .map(restoreKnownUserPassword)
            .map(upgradeUserPassword);
        }

        if (key === 'auth_users') {
          const decision = canPersistUserChanges(session, store.auth_users || [], value);
          if (!decision.allowed) {
            return sendJson(res, 403, { error: req.t(decision.error || 'Forbidden') }, responseHeaders);
          }
        } else if (!requireOperator(session, res)) {
          return;
        }

        store[key] = value;
        writeStore(store);
        return sendJson(res, 200, { ok: true }, responseHeaders);
      }

      if (req.method === 'DELETE') {
        if (key === 'auth_session') {
          if (!requireAuthenticatedSession(session, res)) return;

          if (session?.token) {
            removeSessionByToken(store, session.token);
          }
          store.auth_session = null;
          writeStore(store);
          return sendJson(res, 200, { ok: true }, responseHeaders);
        }

        if (!requireOperator(session, res)) return;
        store[key] = [];
        writeStore(store);
        return sendJson(res, 200, { ok: true }, responseHeaders);
      }
    }

    if (requestPath === '/api/users' && req.method === 'GET') {
      if (!requireOperator(session, res)) return;
      return sendJson(res, 200, { users: sanitizeUsers(store.auth_users || []) }, responseHeaders);
    }

    if (requestPath === '/api/users' && req.method === 'POST') {
      let body = null;
      try {
        body = await parseJsonBody(req);
      } catch (error) {
        return sendJson(res, 400, { error: req.t('Invalid JSON') }, responseHeaders);
      }

      const user = body?.user;
      if (!user || !user.email || !user.password || !user.role) {
        return sendJson(res, 400, { error: req.t('Invalid user payload') }, responseHeaders);
      }

      const users = Array.isArray(store.auth_users) ? store.auth_users : [];
      const normalizedEmail = String(user.email).toLowerCase();
      if (users.some(item => String(item.email || '').toLowerCase() === normalizedEmail)) {
        return sendJson(res, 409, { error: req.t('Email already exists') }, responseHeaders);
      }

      const actorRole = normalizeRole(session?.role);
      if (actorRole !== 'OPERATOR' && actorRole !== 'CO_OPERATOR' && actorRole !== 'TEACHER') {
        return sendJson(res, 403, { error: req.t('Forbidden') }, responseHeaders);
      }

      const requestedRole = normalizeRole(user.role);
      if (actorRole === 'TEACHER' && requestedRole !== 'STUDENT') {
        return sendJson(res, 403, { error: req.t('Teachers can create only student accounts') }, responseHeaders);
      }

      if (requestedRole === 'OPERATOR' && actorRole !== 'OPERATOR' && actorRole !== 'CO_OPERATOR') {
        return sendJson(res, 403, { error: req.t('Only operators can create operator accounts') }, responseHeaders);
      }

      const now = new Date().toISOString();
      const creatorId = session?.userId || user.createdBy || 'system';
      const newUser = {
        id: user.id || `user_${crypto.randomUUID()}`,
        email: normalizedEmail,
        password: user.password,
        role: requestedRole,
        accountStatus: user.accountStatus || 'ACTIVE',
        createdBy: creatorId,
        createdAt: user.createdAt || now,
        multiDevicePermission: user.multiDevicePermission ?? false,
        uiPermissions: mergePermissionsWithDefaults(requestedRole, user.uiPermissions),
        playLimitOverrides: user.playLimitOverrides || {}
      };

      if (actorRole === 'TEACHER') {
        newUser.assignedTeacherId = creatorId;
      } else if (user.assignedTeacherId) {
        newUser.assignedTeacherId = user.assignedTeacherId;
      }

      const decision = canPersistUserChanges(session, users, [...users, newUser]);
      if (!decision.allowed) {
        return sendJson(res, 403, { error: req.t(decision.error || 'Forbidden') }, responseHeaders);
      }

      const storedUser = upgradeUserPassword(newUser);
      users.push(storedUser);
      store.auth_users = users;
      writeStore(store);
      return sendJson(res, 201, { user: sanitizeUser(storedUser) }, responseHeaders);
    }

    if (requestPath.startsWith('/api/users/') && req.method === 'PATCH') {
      if (!requireOperator(session, res)) return;
      const userId = decodeURIComponent(requestPath.replace('/api/users/', ''));
      let body = null;
      try {
        body = await parseJsonBody(req);
      } catch (error) {
        return sendJson(res, 400, { error: req.t('Invalid JSON') }, responseHeaders);
      }

      const users = Array.isArray(store.auth_users) ? store.auth_users : [];
      const index = users.findIndex(item => item.id === userId);
      if (index === -1) {
        return sendJson(res, 404, { error: req.t('User not found') }, responseHeaders);
      }

      const updates = body?.updates || {};
      if (updates.password) {
        updates.password = hashPassword(updates.password);
      }

      const next = { ...users[index], ...updates };
      const decision = canPersistUserChanges(session, users, users.map((item, itemIndex) => itemIndex === index ? next : item));
      if (!decision.allowed) {
        return sendJson(res, 403, { error: req.t(decision.error || 'Forbidden') }, responseHeaders);
      }

      users[index] = next;
      store.auth_users = users;
      writeStore(store);
      return sendJson(res, 200, { user: sanitizeUser(next) }, responseHeaders);
    }

    if (requestPath.startsWith('/api/users/') && req.method === 'DELETE') {
      if (!requireOperator(session, res)) return;
      const userId = decodeURIComponent(requestPath.replace('/api/users/', ''));
      const users = Array.isArray(store.auth_users) ? store.auth_users : [];
      const filtered = users.filter(item => item.id !== userId);
      if (filtered.length === users.length) {
        return sendJson(res, 404, { error: req.t('User not found') }, responseHeaders);
      }

      const decision = canPersistUserChanges(session, users, filtered);
      if (!decision.allowed) {
        return sendJson(res, 403, { error: req.t(decision.error || 'Forbidden') }, responseHeaders);
      }

      store.auth_users = filtered;
      writeStore(store);
      return sendJson(res, 200, { ok: true }, responseHeaders);
    }

    return sendJson(res, 404, { error: req.t('Not found') }, responseHeaders);
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendText(res, 405, req.t('Method not allowed'), responseHeaders);
  }

  const filePath = requestPath === '/favicon.ico'
    ? path.join(ROOT_DIR, 'logo.png')
    : urlPathToSafeFilePath(requestPath);
  if (!filePath) return sendText(res, 400, req.t('Bad request'), responseHeaders);

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      if (shouldSpaFallback(requestPath)) {
        const fallbackEntry = getLocalizedEntryPath(`/${requestLang}/app`);
        if (fallbackEntry) {
          const indexPath = path.join(ROOT_DIR, fallbackEntry.fileName);
          return sendLocalizedHtml(res, indexPath, req, requestLang, fallbackEntry.routeKind);
        }
        return;
      }

      return sendText(res, 404, req.t('Not found'), responseHeaders);
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const etag = createWeakEtag(filePath, stat.size, stat.mtimeMs);
    const cacheControl = getStaticCacheControl(ext);

    if (requestMatchesEtag(req, etag)) {
      res.writeHead(304, withCorsHeaders({
        'Content-Type': contentType,
        'Cache-Control': cacheControl,
        ETag: etag,
        'Content-Language': requestLang,
        'Set-Cookie': buildLanguageCookie(requestLang),
        'X-Content-Type-Options': 'nosniff'
      }));
      return res.end();
    }

    res.writeHead(200, withCorsHeaders({
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      ETag: etag,
      'Content-Language': requestLang,
      'Set-Cookie': buildLanguageCookie(requestLang),
      'X-Content-Type-Options': 'nosniff'
    }));

    if (req.method === 'HEAD') return res.end();

    const stream = fs.createReadStream(filePath);
    stream.on('error', () => sendText(res, 500, req.t('Server error'), responseHeaders));
    stream.pipe(res);
  });
});

server.keepAliveTimeout = 60_000;
server.headersTimeout = 65_000;
server.requestTimeout = 30_000;
server.maxRequestsPerSocket = 1_000;

server.on('clientError', (error, socket) => {
  if (!socket.writable) {
    return;
  }

  socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
  if (error && error.code !== 'ECONNRESET') {
    console.warn('Client connection error:', error.message);
  }
});

function startServer(host, allowLoopbackFallback = true) {
  const normalizedHost = String(host || '').trim() || '127.0.0.1';

  const handleListening = () => {
    server.removeListener('error', handleError);

    const urls = getAccessibleServerUrls(normalizedHost, PORT);
    console.log(`Shared server listening on ${normalizedHost}:${PORT}`);
    if (urls.length) {
      console.log(`Open on this PC: ${urls[0]}login.html`);
    }
    if (urls.length > 1) {
      console.log('Open on other devices using one of these URLs:');
      urls.slice(1).forEach(url => {
        console.log(`  ${url}login.html`);
      });
    }
    console.log('Press Ctrl+C to stop.');
  };

  const handleError = error => {
    server.removeListener('listening', handleListening);

    if (
      allowLoopbackFallback &&
      normalizedHost !== '127.0.0.1' &&
      ['EACCES', 'EADDRNOTAVAIL', 'EPERM'].includes(error?.code)
    ) {
      console.warn(`Unable to listen on ${normalizedHost}:${PORT} (${error.code}). Falling back to 127.0.0.1:${PORT}.`);
      startServer('127.0.0.1', false);
      return;
    }

    throw error;
  };

  server.once('listening', handleListening);
  server.once('error', handleError);
  server.listen(PORT, normalizedHost);
}

startServer(HOST, true);
