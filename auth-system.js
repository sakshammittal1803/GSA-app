/**
 * Authentication and Authorization System
 * Manages user authentication, sessions, roles, and permissions
 */

// ============================================================================
// DATA MODELS
// ============================================================================

/**
 * User data model
 * @typedef {Object} User
 * @property {string} id - Unique user identifier
 * @property {string} email - User email (normalized to lowercase)
 * @property {string} password - User password (stored as plain text for now)
 * @property {string} role - One of: OPERATOR, TEACHER, STUDENT
 * @property {string} accountStatus - One of: ACTIVE, FROZEN
 * @property {string} createdBy - User ID of account creator
 * @property {Date} createdAt - Account creation timestamp
 * @property {boolean} multiDevicePermission - Multi-device access flag
 * @property {PermissionConfiguration} uiPermissions - Custom UI permissions
 * @property {Object} playLimitOverrides - Brain game overrides (STUDENT only)
 */

/**
 * Session data model
 * @typedef {Object} Session
 * @property {string} userId - User ID
 * @property {string} email - User email
 * @property {string} fullName - User display name
 * @property {string} role - User role
 * @property {PermissionConfiguration} uiPermissions - User's UI permissions
 * @property {string} deviceId - Device identifier
 * @property {Date} createdAt - Session creation timestamp
 */

/**
 * Permission Configuration data model
 * @typedef {Object} PermissionConfiguration
 * @property {boolean} canViewDashboard
 * @property {boolean} canViewTests
 * @property {boolean} canViewSamplePapers
 * @property {boolean} canViewPracticeMaterials
 * @property {boolean} canViewBrainGames
 * @property {boolean} canViewLeaderboard
 * @property {boolean} canViewReports
 * @property {boolean} canViewSettings
 * @property {boolean} canViewTeacherDashboard
 * @property {boolean} canViewVideoSection
 * @property {boolean} canManageUsers
 * @property {boolean} canManagePermissions
 * @property {boolean} canEditTests
 * @property {boolean} canDeleteTests
 * @property {boolean} canRenameTests
 * @property {boolean} canUploadVideos
 * @property {boolean} canDownloadVideos
 * @property {boolean} canViewStudentMistakes
 * @property {boolean} canAssignStudents
 * @property {boolean} canAppearOnLeaderboard
 */

/**
 * Login Attempt data model
 * @typedef {Object} LoginAttempt
 * @property {string} email - Email address
 * @property {number} failedAttempts - Count of failed attempts
 * @property {Date|null} lockedUntil - Lockout expiration time
 * @property {Date} lastAttemptAt - Timestamp of last attempt
 */

/**
 * Notification data model
 * @typedef {Object} Notification
 * @property {string} id - Unique notification ID
 * @property {string} createdAccountEmail - Email of created account
 * @property {string} createdAccountRole - Role of created account
 * @property {string} creatorEmail - Email of creator
 * @property {Date} timestamp - Creation timestamp
 * @property {boolean} isRead - Read status
 */

/**
 * Brain Game Play Counter data model
 * @typedef {Object} BrainGamePlayCounter
 * @property {string} studentId - Student user ID
 * @property {string} gameId - Brain game identifier
 * @property {number} playCount - Plays today
 * @property {string} date - Current date (YYYY-MM-DD format)
 */

// ============================================================================
// STORAGE KEYS
// ============================================================================

const STORAGE_KEYS = {
  USERS: 'auth_users',
  SESSION: 'auth_session',
  LOGIN_ATTEMPTS: 'auth_login_attempts',
  NOTIFICATIONS: 'auth_notifications',
  BRAIN_GAME_COUNTERS: 'auth_brain_game_counters'
};

const SERVER_SYNC_KEYS = new Set(Object.values(STORAGE_KEYS));

const LEGACY_STORAGE_KEYS = {
  USERS: 'gsaUsers'
};

const DEFAULT_SERVER_BASE_URL = 'http://127.0.0.1:8000';

function resolveServerBaseUrl() {
  if (typeof window === 'undefined' || !window.location) {
    return DEFAULT_SERVER_BASE_URL;
  }

  const protocol = window.location.protocol || '';
  if (protocol === 'http:' || protocol === 'https:') {
    return window.location.origin || DEFAULT_SERVER_BASE_URL;
  }

  if (protocol === 'file:') {
    return DEFAULT_SERVER_BASE_URL;
  }

  return window.location.origin || DEFAULT_SERVER_BASE_URL;
}

const SERVER_CONFIG = {
  enabled: typeof window !== 'undefined' &&
    window.location &&
    window.location.protocol &&
    window.location.protocol.startsWith('http') &&
    window.GSA_FORCE_LOCAL_AUTH !== true
};

function isFileProtocolRuntime() {
  return typeof window !== 'undefined' &&
    window.location &&
    window.location.protocol === 'file:';
}

function shouldPreserveLocalAuthSecrets() {
  return isFileProtocolRuntime() ||
    (typeof window !== 'undefined' && window.GSA_FORCE_LOCAL_AUTH === true);
}

const ServerSync = {
  enabled: SERVER_CONFIG.enabled,
  baseUrl: resolveServerBaseUrl(),
  suppress: false,
  bootstrapped: false,

  async request(path, options = {}) {
    if (!this.enabled) {
      throw new Error('Server sync disabled');
    }

    const method = options.method || 'GET';
    const body = options.body ?? null;
    const timeout = options.timeout || 5000;
    const baseUrl = this.baseUrl || resolveServerBaseUrl();

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);

    const headers = { Accept: 'application/json' };
    if (body !== null) {
      headers['Content-Type'] = 'application/json';
    }

    const token = this.getSessionToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    try {
      const res = await fetch(baseUrl + path, {
        method,
        mode: 'cors',
        headers,
        body: body !== null ? JSON.stringify(body) : undefined,
        signal: controller.signal
      });

      const text = await res.text();
      let payload = null;
      if (text) {
        try {
          payload = JSON.parse(text);
        } catch (error) {
          payload = { raw: text };
        }
      }

      if (!res.ok) {
        const err = new Error(payload?.error || payload?.message || 'Request failed');
        err.status = res.status;
        err.payload = payload;
        throw err;
      }

      return payload;
    } finally {
      clearTimeout(timer);
    }
  },

  writeLocal(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn('Failed to apply server bootstrap to localStorage:', error);
    }
  },

  getSessionToken() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (!raw) return null;
      const session = JSON.parse(raw);
      return session && session.token ? session.token : null;
    } catch (error) {
      return null;
    }
  },

  getSessionRecord() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (error) {
      return null;
    }
  },

  getSessionRole() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (!raw) return null;
      const session = JSON.parse(raw);
      return session && session.role ? session.role : null;
    } catch (error) {
      return null;
    }
  },

  canQueueSet(key, value, previousValue = null) {
    if (!this.enabled || this.suppress) {
      return false;
    }

    const session = this.getSessionRecord();
    const role = normalizeAuthRole(session?.role);

    if (key === STORAGE_KEYS.SESSION) {
      return Boolean(session?.token);
    }

    if (key === STORAGE_KEYS.USERS) {
      return canSessionPersistAuthUsers(session, previousValue, value);
    }

    return role === 'OPERATOR';
  },

  canQueueRemove(key) {
    if (!this.enabled || this.suppress) {
      return false;
    }

    if (key === STORAGE_KEYS.SESSION) {
      return Boolean(this.getSessionToken());
    }

    const role = String(this.getSessionRole() || '').trim().toUpperCase();
    return role === 'OPERATOR';
  },

  sanitizeUsers(value) {
    if (!Array.isArray(value)) return value;
    return value.map(user => {
      if (!user || typeof user !== 'object') return user;
      const copy = { ...user };
      if ('password' in copy) {
        delete copy.password;
      }
      return copy;
    });
  },

  async init() {
    if (!this.enabled) return false;

    try {
      const payload = await this.request('/api/bootstrap');
      if (!payload || !payload.store) return false;

      this.suppress = true;
      Object.keys(payload.store).forEach(key => {
        let value = payload.store[key];
        if (key === STORAGE_KEYS.USERS) {
          value = this.sanitizeUsers(value);
        }
        this.writeLocal(key, value);
      });
      this.suppress = false;
      this.bootstrapped = true;

      return true;
    } catch (error) {
      this.suppress = false;
      this.bootstrapped = false;
      if (shouldPreserveLocalAuthSecrets()) {
        this.enabled = false;
      }
      console.warn('Server bootstrap failed, continuing with local data:', error);
      return false;
    }
  },

  queueSet(key, value, previousValue = null) {
    if (!this.canQueueSet(key, value, previousValue)) return;
    this.request(`/api/store/${encodeURIComponent(key)}`, { method: 'PUT', body: { value } })
      .catch(() => {});
  },

  queueRemove(key) {
    if (!this.canQueueRemove(key)) return;
    this.request(`/api/store/${encodeURIComponent(key)}`, { method: 'DELETE' })
      .catch(() => {});
  },

  async authenticate(email, password) {
    if (!this.enabled) return null;

    try {
      const payload = await this.request('/api/auth/login', {
        method: 'POST',
        body: { email, password }
      });

      if (payload && payload.success) {
        return {
          success: true,
          user: payload.user,
          session: payload.session || null,
          error: null,
          errorCode: null
        };
      }

      if (payload) {
        return {
          success: false,
          user: null,
          session: null,
          error: payload.error || 'Authentication failed',
          errorCode: payload.errorCode || 'AUTH_FAILED'
        };
      }
    } catch (error) {
      if (error && error.payload) {
        return {
          success: false,
          user: null,
          session: null,
          error: error.payload.error || 'Authentication failed',
          errorCode: error.payload.errorCode || 'AUTH_FAILED'
        };
      }
      const fileModeMessage = typeof window !== 'undefined' && window.location && window.location.protocol === 'file:'
        ? 'Node server is not running. Start the app with launch-app.js or start-server.bat.'
        : 'Server unavailable. Please try again.';
      return {
        success: false,
        user: null,
        session: null,
        error: fileModeMessage,
        errorCode: 'SERVER_UNAVAILABLE'
      };
    }

    return {
      success: false,
      user: null,
      session: null,
      error: typeof window !== 'undefined' && window.location && window.location.protocol === 'file:'
        ? 'Node server is not running. Start the app with launch-app.js or start-server.bat.'
        : 'Server unavailable. Please try again.',
      errorCode: 'SERVER_UNAVAILABLE'
    };
  }
};
const DEFAULT_OPERATOR_ACCOUNT = {
  email: 'gsaeducationalcouncil@gmail.com',
  password: '9818012958aRch@'
};

const LEGACY_DEFAULT_OPERATOR_ACCOUNT = {
  email: 'operator@gsa.com',
  password: 'operator123'
};

function normalizeAuthUserRecord(user) {
  if (!user || typeof user !== 'object') return user;

  const copy = { ...user };
  const emailSource = copy.email || copy.id || copy.userId || '';
  const email = String(emailSource).trim().toLowerCase();

  if (email) {
    copy.email = email;
    if (!copy.id) {
      copy.id = email;
    }
  }

  if (!copy.password && copy.pass) {
    copy.password = copy.pass;
  }

  if (!copy.pass && copy.password) {
    copy.pass = copy.password;
  }

  if (typeof copy.fullName === 'string') {
    copy.fullName = copy.fullName.trim().replace(/\s+/g, ' ');
  }

  return copy;
}

function normalizeAuthUsers(value) {
  if (Array.isArray(value)) return value;
  if (value && typeof value === 'object') return Object.values(value);
  return [];
}

function normalizeAuthRole(role) {
  return String(role || '').trim().toUpperCase();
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

function normalizeAuthUserSnapshot(user) {
  const normalized = normalizeAuthUserRecord(user);
  if (!normalized || typeof normalized !== 'object') return null;

  return {
    ...normalized,
    id: String(normalized.id || normalized.email || '').trim(),
    email: String(normalized.email || normalized.id || '').trim().toLowerCase(),
    role: normalizeAuthRole(normalized.role),
    accountStatus: normalized.accountStatus == null ? '' : String(normalized.accountStatus),
    createdBy: normalized.createdBy == null ? '' : String(normalized.createdBy),
    assignedTeacherId: normalized.assignedTeacherId == null ? '' : String(normalized.assignedTeacherId),
    createdAt: normalized.createdAt == null ? '' : String(normalized.createdAt),
    uiPermissions: mergePermissionsWithDefaults(normalized.role, normalized.uiPermissions)
  };
}

function isTeacherOwnedAuthStudent(user, teacherId) {
  if (!user || normalizeAuthRole(user.role) !== 'STUDENT') {
    return false;
  }

  const ownerId = String(teacherId || '').trim();
  if (!ownerId) return false;

  return String(user.createdBy || '') === ownerId || String(user.assignedTeacherId || '') === ownerId;
}

function getAuthUserPersistenceSignature(user) {
  const snapshot = normalizeAuthUserSnapshot(user);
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

function canSessionPersistAuthUsers(session, currentUsers, nextUsers) {
  const role = normalizeAuthRole(session?.role);
  if (role === 'OPERATOR' || role === 'CO_OPERATOR') {
    return true;
  }

  if (role !== 'TEACHER' || !Array.isArray(nextUsers)) {
    return false;
  }

  const teacherId = String(session?.userId || session?.email || '').trim();
  if (!teacherId) {
    return false;
  }

  const currentMap = new Map(
    normalizeAuthUsers(currentUsers).map(user => {
      const normalized = normalizeAuthUserSnapshot(user);
      return [String(normalized?.id || ''), normalized];
    })
  );
  const nextMap = new Map(
    normalizeAuthUsers(nextUsers).map(user => {
      const normalized = normalizeAuthUserSnapshot(user);
      return [String(normalized?.id || ''), normalized];
    })
  );

  for (const [userId, nextUser] of nextMap.entries()) {
    if (!userId || !nextUser) continue;

    const currentUser = currentMap.get(userId) || null;

    if (!currentUser) {
      if (normalizeAuthRole(nextUser.role) !== 'STUDENT') {
        return false;
      }

      const ownsNextUser = String(nextUser.createdBy || '') === teacherId || String(nextUser.assignedTeacherId || '') === teacherId;
      if (!ownsNextUser) {
        return false;
      }
      continue;
    }

    if (getAuthUserPersistenceSignature(currentUser) === getAuthUserPersistenceSignature(nextUser)) {
      continue;
    }

    if (!isTeacherOwnedAuthStudent(currentUser, teacherId)) {
      return false;
    }

    if (normalizeAuthRole(nextUser.role) !== 'STUDENT') {
      return false;
    }

    const immutableFields = ['id', 'email', 'password', 'pass', 'role', 'createdBy', 'createdAt', 'multiDevicePermission', 'uiPermissions', 'playLimitOverrides'];
    for (const field of immutableFields) {
      if (String(nextUser[field] ?? '') !== String(currentUser[field] ?? '')) {
        return false;
      }
    }

    const nextAssignedTeacherId = String(nextUser.assignedTeacherId || '');
    if (nextAssignedTeacherId && nextAssignedTeacherId !== teacherId) {
      return false;
    }
  }

  for (const [userId, currentUser] of currentMap.entries()) {
    if (!userId || !currentUser) continue;
    if (!nextMap.has(userId) && !isTeacherOwnedAuthStudent(currentUser, teacherId)) {
      return false;
    }
  }

  return true;
}

// ============================================================================
// UTILITY FUNCTIONS FOR DATA PERSISTENCE
// ============================================================================

/**
 * Storage utility for localStorage operations
 */
const Storage = {
  /**
   * Get data from localStorage
   * @param {string} key - Storage key
   * @returns {any} Parsed data or null
   */
  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error(`Error reading from localStorage (${key}):`, error);
      return null;
    }
  },

  /**
   * Set data in localStorage
   * @param {string} key - Storage key
   * @param {any} value - Data to store
   * @returns {boolean} Success status
   */
  set(key, value, options = {}) {
    try {
      const previousValue = SERVER_SYNC_KEYS.has(key) ? this.get(key) : null;
      let localValue = value;
      if (ServerSync.enabled && key === STORAGE_KEYS.USERS && !shouldPreserveLocalAuthSecrets()) {
        localValue = ServerSync.sanitizeUsers(value);
      }
      localStorage.setItem(key, JSON.stringify(localValue));
      if (!options.skipServerSync && SERVER_SYNC_KEYS.has(key)) {
        ServerSync.queueSet(key, value, previousValue);
      }
      return true;
    } catch (error) {
      console.error(`Error writing to localStorage (${key}):`, error);
      return false;
    }
  },

  /**
   * Remove data from localStorage
   * @param {string} key - Storage key
   * @returns {boolean} Success status
   */
  remove(key, options = {}) {
    try {
      localStorage.removeItem(key);
      if (!options.skipServerSync && SERVER_SYNC_KEYS.has(key)) {
        ServerSync.queueRemove(key);
      }
      return true;
    } catch (error) {
      console.error(`Error removing from localStorage (${key}):`, error);
      return false;
    }
  },

  /**
   * Clear all auth-related data from localStorage
   * @returns {boolean} Success status
   */
  clearAll() {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
        if (ServerSync.canQueueRemove(key)) {
          ServerSync.queueRemove(key);
        }
      });
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }
};

// ============================================================================
// USER DATABASE FUNCTIONS
// ============================================================================

/**
 * User database operations
 * Uses IndexedDB for persistence across browser sessions (even with file:// protocol)
 */
const UserDB = {
  persistUsers(users, options = {}) {
    Storage.set(STORAGE_KEYS.USERS, users, { skipServerSync: options.skipServerSync === true });

    if (typeof AuthIndexedDB !== 'undefined') {
      AuthIndexedDB.saveUsers(users).catch(err => {
        console.error('Failed to save users to IndexedDB:', err);
      });
    }

    return users;
  },

  /**
   * Get all users
   * @returns {User[]} Array of users
   */
  getAll() {
    const users = normalizeAuthUsers(Storage.get(STORAGE_KEYS.USERS)).map(normalizeAuthUserRecord);
    if (users.length > 0) {
      Storage.set(STORAGE_KEYS.USERS, users, { skipServerSync: true });
      return users;
    }

    const legacyUsers = normalizeAuthUsers(Storage.get(LEGACY_STORAGE_KEYS.USERS)).map(normalizeAuthUserRecord);
    if (legacyUsers.length > 0) {
      // Rehydrate canonical key so sync reads keep working.
      Storage.set(STORAGE_KEYS.USERS, legacyUsers, { skipServerSync: true });
      return legacyUsers;
    }

    return users;
  },

  /**
   * Get user by ID
   * @param {string} userId - User ID
   * @returns {User|null} User object or null
   */
  getById(userId) {
    const users = this.getAll();
    return users.find(user => user.id === userId) || null;
  },

  /**
   * Get user by email (case-insensitive)
   * @param {string} email - User email
   * @returns {User|null} User object or null
   */
  getByEmail(email) {
    const normalizedEmail = String(email || '').toLowerCase();
    if (!normalizedEmail) return null;
    const users = this.getAll();
    return users.find(user => String(user?.email || '').toLowerCase() === normalizedEmail) || null;
  },

  /**
   * Create a new user
   * @param {User} user - User object
   * @returns {User} Created user
   */
  create(user) {
    const users = this.getAll();
    users.push(user);
    this.persistUsers(users);
    
    return user;
  },

  /**
   * Update existing user
   * @param {string} userId - User ID
   * @param {Partial<User>} updates - Fields to update
   * @returns {User|null} Updated user or null
   */
  update(userId, updates, options = {}) {
    const users = this.getAll();
    const index = users.findIndex(user => user.id === userId);
    
    if (index === -1) return null;
    
    users[index] = { ...users[index], ...updates };
    this.persistUsers(users, options);
    
    return users[index];
  },

  /**
   * Update user locally without syncing protected server auth state
   * @param {string} userId - User ID
   * @param {Partial<User>} updates - Fields to update
   * @returns {User|null} Updated user or null
   */
  updateLocal(userId, updates) {
    return this.update(userId, updates, { skipServerSync: true });
  },

  /**
   * Delete user
   * @param {string} userId - User ID
   * @returns {boolean} Success status
   */
  delete(userId) {
    const users = this.getAll();
    const filtered = users.filter(user => user.id !== userId);
    
    if (filtered.length === users.length) return false;
    
    this.persistUsers(filtered);
    
    return true;
  },

  /**
   * Check if email exists (case-insensitive)
   * @param {string} email - Email to check
   * @returns {boolean} True if email exists
   */
  emailExists(email) {
    return this.getByEmail(email) !== null;
  },

  /**
   * Restore users from IndexedDB (called on page load)
   * @returns {Promise<User[]>} Restored users array
   */
  async restore(options = {}) {
    if (typeof AuthIndexedDB === 'undefined') {
      return [];
    }

    try {
      const users = await AuthIndexedDB.getUsers();
      if (users && users.length > 0) {
        // Restore to localStorage for synchronous access
        this.persistUsers(users, { skipServerSync: options.skipServerSync !== false });
        console.log('Users restored from IndexedDB');
        return users;
      }
      return [];
    } catch (error) {
      console.error('Failed to restore users from IndexedDB:', error);
      return [];
    }
  }
};

// ============================================================================
// SESSION STORAGE FUNCTIONS
// ============================================================================

/**
 * Session storage operations
 * Uses IndexedDB for persistence across browser sessions (even with file:// protocol)
 */
const SessionStore = {
  persistSession(session, options = {}) {
    const success = Storage.set(STORAGE_KEYS.SESSION, session, { skipServerSync: options.skipServerSync === true });
    Storage.set('gsaSessions', session);

    if (typeof AuthIndexedDB !== 'undefined') {
      AuthIndexedDB.saveSession(session).catch(err => {
        console.error('Failed to save session to IndexedDB:', err);
      });
    }

    return success;
  },

  /**
   * Get active session
   * @returns {Session|null} Active session or null
   */
  get() {
    // Try IndexedDB first (async, but we'll use sync fallback)
    if (typeof AuthIndexedDB !== 'undefined') {
      // For synchronous access, try localStorage first
      const localSession = Storage.get(STORAGE_KEYS.SESSION) || Storage.get('gsaSessions');
      if (localSession) {
        return localSession;
      }
    }
    return Storage.get(STORAGE_KEYS.SESSION) || Storage.get('gsaSessions');
  },

  /**
   * Set active session
   * @param {Session} session - Session object
   * @returns {boolean} Success status
   */
  set(session, options = {}) {
    return this.persistSession(session, options);
  },

  /**
   * Clear active session
   * @returns {boolean} Success status
   */
  clear(options = {}) {
    const skipServerSync = options.skipServerSync === true;

    if (!skipServerSync && ServerSync.enabled && typeof ServerSync.getSessionToken === 'function' && ServerSync.getSessionToken()) {
      ServerSync.request('/api/auth/logout', { method: 'POST' }).catch(() => {});
    }

    // Clear from localStorage
    const success = Storage.remove(STORAGE_KEYS.SESSION, { skipServerSync });
    Storage.remove('gsaSessions');
    
    // Also clear from IndexedDB
    if (typeof AuthIndexedDB !== 'undefined') {
      AuthIndexedDB.clearSession().catch(err => {
        console.error('Failed to clear session from IndexedDB:', err);
      });
    }
    
    return success;
  },

  /**
   * Restore session from IndexedDB (called on page load)
   * @returns {Promise<Session|null>} Restored session or null
   */
  async restore(options = {}) {
    if (typeof AuthIndexedDB === 'undefined') {
      return null;
    }

    try {
      const session = await AuthIndexedDB.getSession();
      if (session) {
        // Restore to localStorage for synchronous access
        this.set(session, { skipServerSync: options.skipServerSync !== false });
        console.log('Session restored from IndexedDB');
        return session;
      }
      return null;
    } catch (error) {
      console.error('Failed to restore session from IndexedDB:', error);
      return null;
    }
  }
};

// ============================================================================
// LOGIN ATTEMPT TRACKING FUNCTIONS
// ============================================================================

/**
 * Login attempt tracking operations
 */
const LoginAttemptStore = {
  /**
   * Get all login attempts
   * @returns {Object} Map of email to LoginAttempt
   */
  getAll() {
    return Storage.get(STORAGE_KEYS.LOGIN_ATTEMPTS) || {};
  },

  /**
   * Get login attempt for email
   * @param {string} email - Email address
   * @returns {LoginAttempt|null} Login attempt or null
   */
  get(email) {
    const attempts = this.getAll();
    return attempts[email.toLowerCase()] || null;
  },

  /**
   * Set login attempt for email
   * @param {string} email - Email address
   * @param {LoginAttempt} attempt - Login attempt object
   * @returns {boolean} Success status
   */
  set(email, attempt) {
    const attempts = this.getAll();
    attempts[email.toLowerCase()] = attempt;
    return Storage.set(STORAGE_KEYS.LOGIN_ATTEMPTS, attempts);
  },

  /**
   * Remove login attempt for email
   * @param {string} email - Email address
   * @returns {boolean} Success status
   */
  remove(email) {
    const attempts = this.getAll();
    delete attempts[email.toLowerCase()];
    return Storage.set(STORAGE_KEYS.LOGIN_ATTEMPTS, attempts);
  }
};

// ============================================================================
// NOTIFICATION STORAGE FUNCTIONS
// ============================================================================

/**
 * Notification storage operations
 */
const NotificationStore = {
  /**
   * Get all notifications
   * @returns {Notification[]} Array of notifications
   */
  getAll() {
    return Storage.get(STORAGE_KEYS.NOTIFICATIONS) || [];
  },

  /**
   * Create a new notification
   * @param {Notification} notification - Notification object
   * @returns {Notification} Created notification
   */
  create(notification) {
    const notifications = this.getAll();
    notifications.push(notification);
    Storage.set(STORAGE_KEYS.NOTIFICATIONS, notifications);
    return notification;
  },

  /**
   * Update notification
   * @param {string} notificationId - Notification ID
   * @param {Partial<Notification>} updates - Fields to update
   * @returns {Notification|null} Updated notification or null
   */
  update(notificationId, updates) {
    const notifications = this.getAll();
    const index = notifications.findIndex(n => n.id === notificationId);
    
    if (index === -1) return null;
    
    notifications[index] = { ...notifications[index], ...updates };
    Storage.set(STORAGE_KEYS.NOTIFICATIONS, notifications);
    return notifications[index];
  }
};

// ============================================================================
// BRAIN GAME COUNTER STORAGE FUNCTIONS
// ============================================================================

/**
 * Brain game play counter operations
 */
const BrainGameCounterStore = {
  /**
   * Get all counters
   * @returns {BrainGamePlayCounter[]} Array of counters
   */
  getAll() {
    return Storage.get(STORAGE_KEYS.BRAIN_GAME_COUNTERS) || [];
  },

  /**
   * Get counter for student and game
   * @param {string} studentId - Student ID
   * @param {string} gameId - Game ID
   * @returns {BrainGamePlayCounter|null} Counter or null
   */
  get(studentId, gameId) {
    const counters = this.getAll();
    const today = new Date().toISOString().split('T')[0];
    return counters.find(c => 
      c.studentId === studentId && 
      c.gameId === gameId && 
      c.date === today
    ) || null;
  },

  /**
   * Set counter for student and game
   * @param {BrainGamePlayCounter} counter - Counter object
   * @returns {boolean} Success status
   */
  set(counter) {
    const counters = this.getAll();
    const today = new Date().toISOString().split('T')[0];
    const index = counters.findIndex(c => 
      c.studentId === counter.studentId && 
      c.gameId === counter.gameId && 
      c.date === today
    );
    
    if (index === -1) {
      counters.push(counter);
    } else {
      counters[index] = counter;
    }
    
    return Storage.set(STORAGE_KEYS.BRAIN_GAME_COUNTERS, counters);
  },

  /**
   * Reset all counters (for daily reset)
   * @returns {boolean} Success status
   */
  resetAll() {
    return Storage.set(STORAGE_KEYS.BRAIN_GAME_COUNTERS, []);
  }
};

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * Initialize the authentication system
 * Creates default OPERATOR account if none exists
 */
function initializeAuthSystem(options = {}) {
  if (options.serverBacked === true) {
    return;
  }

  const users = UserDB.getAll();
  const defaultOperatorEmail = DEFAULT_OPERATOR_ACCOUNT.email.toLowerCase();

  const currentDefaultOperator = users.find(user =>
    user.email.toLowerCase() === defaultOperatorEmail
  );

  if (currentDefaultOperator) {
    UserDB.update(currentDefaultOperator.id, {
      role: 'OPERATOR',
      accountStatus: 'ACTIVE',
      multiDevicePermission: true,
      uiPermissions: getDefaultPermissions('OPERATOR')
    });

    users
      .filter(user => user.role === 'OPERATOR' && user.id !== currentDefaultOperator.id)
      .forEach(user => {
        UserDB.update(user.id, {
          role: 'CO_OPERATOR',
          uiPermissions: getDefaultPermissions('CO_OPERATOR')
        });
      });

    return;
  }

  const legacyDefaultOperator = users.find(user =>
    user.role === 'OPERATOR' &&
    user.email.toLowerCase() === LEGACY_DEFAULT_OPERATOR_ACCOUNT.email &&
    user.password === LEGACY_DEFAULT_OPERATOR_ACCOUNT.password &&
    user.createdBy === 'system'
  );

  if (legacyDefaultOperator) {
    UserDB.update(legacyDefaultOperator.id, {
      email: DEFAULT_OPERATOR_ACCOUNT.email,
      password: DEFAULT_OPERATOR_ACCOUNT.password,
      role: 'OPERATOR',
      accountStatus: 'ACTIVE',
      multiDevicePermission: true,
      uiPermissions: getDefaultPermissions('OPERATOR')
    });

    users
      .filter(user => user.role === 'OPERATOR' && user.id !== legacyDefaultOperator.id)
      .forEach(user => {
        UserDB.update(user.id, {
          role: 'TEACHER',
          uiPermissions: getDefaultPermissions('TEACHER')
        });
      });

    console.log('Legacy OPERATOR account migrated:', DEFAULT_OPERATOR_ACCOUNT.email);
    return;
  }

  users
    .filter(user => user.role === 'OPERATOR')
    .forEach(user => {
      UserDB.update(user.id, {
        role: 'TEACHER',
        uiPermissions: getDefaultPermissions('TEACHER')
      });
    });

  const defaultOperator = {
    id: generateId(),
    email: DEFAULT_OPERATOR_ACCOUNT.email,
    password: DEFAULT_OPERATOR_ACCOUNT.password,
    role: 'OPERATOR',
    accountStatus: 'ACTIVE',
    createdBy: 'system',
    createdAt: new Date().toISOString(),
    multiDevicePermission: true,
    uiPermissions: getDefaultPermissions('OPERATOR'),
    playLimitOverrides: {}
  };

  UserDB.create(defaultOperator);
  console.log('Default OPERATOR account created:', defaultOperator.email);
}

/**
 * Generate unique ID
 * @returns {string} Unique identifier
 */
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Get default permissions for a role
 * @param {string} role - User role
 * @returns {PermissionConfiguration} Default permissions
 */
function getDefaultPermissions(role) {
  const basePermissions = {
    canViewDashboard: true,
    canViewTests: false,
    canViewQuizzes: false,
    canViewSamplePapers: false,
    canViewPracticeMaterials: false,
    canViewBrainGames: false,
    canViewLeaderboard: false,
    canViewReports: false,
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
    canAppearOnLeaderboard: false
  };
  
  switch (role) {
    case 'OPERATOR':
      return {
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
    
    case 'TEACHER':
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
    
    case 'STUDENT':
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
    
    default:
      return basePermissions;
  }
}

// Initialize on load
if (typeof window !== 'undefined') {
  window.__authInitPromise = (async () => {
    let bootstrappedFromServer = false;

    try {
      if (ServerSync.enabled) {
        bootstrappedFromServer = await ServerSync.init();
      }

      // Restore users locally only when server bootstrap is unavailable.
      if (!bootstrappedFromServer && typeof UserDB.restore === 'function') {
        await UserDB.restore({ skipServerSync: true });
      }
    } catch (error) {
      console.warn('Auth initialization restore failed, continuing with local data:', error);
    }

    initializeAuthSystem({ serverBacked: bootstrappedFromServer });
    return true;
  })();
}

// ============================================================================
// EXPORTS (for module usage)
// ============================================================================

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    Storage,
    UserDB,
    SessionStore,
    LoginAttemptStore,
    NotificationStore,
    BrainGameCounterStore,
    initializeAuthSystem,
    generateId,
    getDefaultPermissions,
    STORAGE_KEYS
  };
}

// ============================================================================
// AUTHENTICATION MODULE
// ============================================================================

/**
 * Authentication Module
 * Handles user authentication, credential validation, and account status checks
 */
const AuthenticationModule = {
  /**
   * Validates email format
   * @param {string} email - Email to validate
   * @returns {boolean} True if valid email format
   */
  validateEmailFormat(email) {
    if (!email || typeof email !== 'string') {
      return false;
    }
    
    // Basic email regex pattern
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Normalizes email to lowercase
   * @param {string} email - Email to normalize
   * @returns {string} Lowercase email
   */
  normalizeEmail(email) {
    return email.toLowerCase().trim();
  },

  /**
   * Authenticates user with provided credentials
   * @param {string} email - User email address
   * @param {string} password - User password
   * @returns {Promise<Object>} Authentication result with user data or error
   */
  async authenticate(email, password) {
    // Validate inputs
    if (!email || !password) {
      return {
        success: false,
        user: null,
        session: null,
        error: 'Email and password are required',
        errorCode: 'MISSING_CREDENTIALS'
      };
    }

    // Validate email format
    if (!this.validateEmailFormat(email)) {
      return {
        success: false,
        user: null,
        session: null,
        error: 'Invalid email format',
        errorCode: 'INVALID_EMAIL_FORMAT'
      };
    }

    // Normalize email
    const normalizedEmail = this.normalizeEmail(email);

    if (ServerSync.enabled) {
      const serverResult = await ServerSync.authenticate(normalizedEmail, password);
      if (serverResult) {
        const canFallbackToLocal =
          serverResult.errorCode === 'SERVER_UNAVAILABLE' &&
          shouldPreserveLocalAuthSecrets();

        if (!canFallbackToLocal) {
          return serverResult;
        }

        ServerSync.enabled = false;
        console.warn('Server unavailable, falling back to local authentication.');
      }
    }

    // Check if account is temporarily locked
    if (LoginAttemptTracker.isLocked(normalizedEmail)) {
      const remainingTime = LoginAttemptTracker.getRemainingLockoutTime(normalizedEmail);
      return {
        success: false,
        user: null,
        session: null,
        error: `Account temporarily locked. Please try again in ${remainingTime} minutes.`,
        errorCode: 'ACCOUNT_LOCKED'
      };
    }

    // Find user by email
    const user = UserDB.getByEmail(normalizedEmail);

    if (!user) {
      // Record failed attempt
      LoginAttemptTracker.recordFailedAttempt(normalizedEmail);
      
      return {
        success: false,
        user: null,
        session: null,
        error: 'Invalid email or password',
        errorCode: 'INVALID_CREDENTIALS'
      };
    }

    // Validate password
    if (user.password !== password) {
      // Record failed attempt
      LoginAttemptTracker.recordFailedAttempt(normalizedEmail);
      
      return {
        success: false,
        user: null,
        session: null,
        error: 'Invalid email or password',
        errorCode: 'INVALID_CREDENTIALS'
      };
    }

    // Check account status
    if (user.accountStatus === 'FROZEN') {
      return {
        success: false,
        user: null,
        session: null,
        error: 'Your account has been frozen. Please contact an administrator.',
        errorCode: 'ACCOUNT_FROZEN'
      };
    }

    // Authentication successful - reset failed attempts
    LoginAttemptTracker.resetAttempts(normalizedEmail);

    return {
      success: true,
      user: user,
      session: null,
      error: null,
      errorCode: null
    };
  }
};

// ============================================================================
// LOGIN ATTEMPT TRACKER
// ============================================================================

/**
 * Login Attempt Tracker
 * Tracks failed login attempts and implements temporary lockouts
 */
const LoginAttemptTracker = {
  /**
   * Maximum failed attempts before lockout
   */
  MAX_ATTEMPTS: 5,

  /**
   * Lockout duration in milliseconds (15 minutes)
   */
  LOCKOUT_DURATION: 15 * 60 * 1000,

  /**
   * Records a failed login attempt
   * @param {string} email - Email address
   * @returns {number} Current failed attempt count
   */
  recordFailedAttempt(email) {
    const normalizedEmail = email.toLowerCase();
    let attempt = LoginAttemptStore.get(normalizedEmail);

    if (!attempt) {
      attempt = {
        email: normalizedEmail,
        failedAttempts: 0,
        lockedUntil: null,
        lastAttemptAt: new Date().toISOString()
      };
    }

    // Increment failed attempts
    attempt.failedAttempts += 1;
    attempt.lastAttemptAt = new Date().toISOString();

    // Check if lockout should be triggered
    if (attempt.failedAttempts >= this.MAX_ATTEMPTS) {
      attempt.lockedUntil = new Date(Date.now() + this.LOCKOUT_DURATION).toISOString();
    }

    LoginAttemptStore.set(normalizedEmail, attempt);
    return attempt.failedAttempts;
  },

  /**
   * Resets failed attempt counter
   * @param {string} email - Email address
   */
  resetAttempts(email) {
    const normalizedEmail = email.toLowerCase();
    LoginAttemptStore.remove(normalizedEmail);
  },

  /**
   * Checks if account is temporarily locked
   * @param {string} email - Email address
   * @returns {boolean} True if locked
   */
  isLocked(email) {
    const normalizedEmail = email.toLowerCase();
    const attempt = LoginAttemptStore.get(normalizedEmail);

    if (!attempt || !attempt.lockedUntil) {
      return false;
    }

    const lockoutTime = new Date(attempt.lockedUntil).getTime();
    const now = Date.now();

    // Check if lockout has expired
    if (now >= lockoutTime) {
      // Lockout expired - reset attempts
      this.resetAttempts(normalizedEmail);
      return false;
    }

    return true;
  },

  /**
   * Gets remaining lockout time in minutes
   * @param {string} email - Email address
   * @returns {number} Minutes remaining or 0 if not locked
   */
  getRemainingLockoutTime(email) {
    const normalizedEmail = email.toLowerCase();
    const attempt = LoginAttemptStore.get(normalizedEmail);

    if (!attempt || !attempt.lockedUntil) {
      return 0;
    }

    const lockoutTime = new Date(attempt.lockedUntil).getTime();
    const now = Date.now();
    const remaining = lockoutTime - now;

    if (remaining <= 0) {
      return 0;
    }

    return Math.ceil(remaining / (60 * 1000));
  }
};

// ============================================================================
// SESSION MANAGER
// ============================================================================

/**
 * Session Manager
 * Manages user sessions, storage, and validation
 */
const SessionManager = {
  /**
   * Generates a unique device identifier
   * @returns {string} Device identifier
   */
  generateDeviceId() {
    // Try to get existing device ID from localStorage
    const existingId = localStorage.getItem('device_id');
    if (existingId) {
      return existingId;
    }

    // Generate new device ID
    const deviceId = 'device_' + generateId();
    localStorage.setItem('device_id', deviceId);
    return deviceId;
  },

  /**
   * Creates a new session for authenticated user
   * @param {User} user - Authenticated user object
   * @returns {Session} Created session object
   */
  createSession(user, seedSession = null) {
    const deviceId = this.generateDeviceId();
    const nowIso = new Date().toISOString();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);

    const session = {
      userId: seedSession?.userId || user.id || user.email,
      email: seedSession?.email || user.email || user.id || "",
      fullName: user.fullName || seedSession?.fullName || user.email || user.id || "",
      role: seedSession?.role || user.role || 'STUDENT',
      uiPermissions: mergePermissionsWithDefaults(
        seedSession?.role || user.role || 'STUDENT',
        user.uiPermissions || seedSession?.uiPermissions
      ),
      deviceId: seedSession?.deviceId || deviceId,
      token: seedSession?.token || null,
      createdAt: seedSession?.createdAt || nowIso,
      expiresAt: seedSession?.expiresAt || expiresAt.toISOString(),
      lastActivity: seedSession?.lastActivity || nowIso
    };

    // Store session in localStorage
    SessionStore.set(session);

    return session;
  },

  /**
   * Updates last activity timestamp and extends expiration
   * @param {Session} session - Current session
   */
  updateActivity(session) {
    if (!session) return;
    
    // Update last activity
    session.lastActivity = new Date().toISOString();
    
    // Extend expiration by 30 days from now
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);
    session.expiresAt = expiresAt.toISOString();
    
    // Save updated session
    SessionStore.set(session);
  },

  /**
   * Validates a session against integrity, expiry, and account status
   * @param {Session|null} session - Session object to validate
   * @param {Object} [options] - Validation options
   * @param {boolean} [options.updateActivity=true] - Whether to refresh activity and expiry
   * @returns {Session|null} Valid session or null
   */
  validateSession(session, options = {}) {
    const { updateActivity = true } = options;

    if (!session) {
      return null;
    }

    // Check if session has expired (30 days of inactivity)
    if (session.expiresAt) {
      const expirationDate = new Date(session.expiresAt);
      const now = new Date();

      if (now > expirationDate) {
        console.warn('Session expired due to inactivity');
        this.clearSession();
        return null;
      }
    }

    // Migrate legacy session shape when possible.
    let user = null;

    if (session.userId) {
      user = UserDB.getById(session.userId);
    }

    if (!user && session.email) {
      user = UserDB.getByEmail(session.email);
    }

    if (!user && session.userId && String(session.userId).includes('@')) {
      user = UserDB.getByEmail(session.userId);
    }

    if (!session.userId && user && user.id) {
      session.userId = user.id;
    }

    if (!session.email && user && user.email) {
      session.email = user.email;
    }

    const sessionFullName = typeof session.fullName === 'string'
      ? session.fullName.trim().replace(/\s+/g, ' ')
      : '';
    const userFullName = typeof user?.fullName === 'string'
      ? user.fullName.trim().replace(/\s+/g, ' ')
      : '';

    if ((!sessionFullName || sessionFullName.includes('@')) && userFullName) {
      session.fullName = userFullName;
    } else if (!session.fullName && user) {
      session.fullName = user.fullName || user.email || user.id || '';
    }

    if (!session.role && user && user.role) {
      session.role = user.role;
    }

    if (!session.role) {
      session.role = 'STUDENT';
    }

    // Validate session data integrity after migration attempt
    if (!session.userId || !session.email || !session.role) {
      console.warn('Invalid session data detected');
      this.clearSession();
      return null;
    }

    // Validate that user still exists and is active
    if (!user) {
      user = UserDB.getById(session.userId) || UserDB.getByEmail(session.email);
    }

    if (!user) {
      console.warn('Session user no longer exists');
      this.clearSession();
      return null;
    }

    if (user.accountStatus === 'FROZEN') {
      console.warn('Session user account is frozen');
      this.clearSession();
      return null;
    }

    if (updateActivity) {
      // Extend session only after successful validation
      this.updateActivity(session);
    } else {
      // Persist migrated shape even without activity refresh.
      SessionStore.set(session);
    }

    return session;
  },

  /**
   * Retrieves active session from storage
   * @returns {Session|null} Active session or null
   */
  getActiveSession() {
    const session = SessionStore.get();
    return this.validateSession(session, { updateActivity: true });
  },

  /**
   * Retrieves active session and attempts IndexedDB restore when local cache is empty
   * @returns {Promise<Session|null>} Active session or null
   */
  async getActiveSessionAsync() {
    let session = SessionStore.get();

    if (!session && typeof SessionStore.restore === 'function') {
      try {
        session = await SessionStore.restore();
      } catch (error) {
        console.warn('Failed to restore session before validation:', error);
      }
    }

    if (session && (session.userId || session.email)) {
      const cachedUser = session.userId
        ? UserDB.getById(session.userId)
        : UserDB.getByEmail(session.email);
      if (!cachedUser && typeof UserDB.restore === 'function') {
        try {
          await UserDB.restore();
        } catch (error) {
          console.warn('Failed to restore users before session validation:', error);
        }
      }
    }

    return this.validateSession(session, { updateActivity: true });
  },

  /**
   * Clears session from storage
   */
  clearSession() {
    SessionStore.clear();
  },

  /**
   * Validates and restores session on application load
   * @returns {Session|null} Valid session or null
   */
  validateAndRestoreSession() {
    return this.getActiveSession();
  },

  /**
   * Validates and restores session on application load using async restore flow
   * @returns {Promise<Session|null>} Valid session or null
   */
  async validateAndRestoreSessionAsync() {
    return this.getActiveSessionAsync();
  }
};

// ============================================================================
// EXPORTS (for module usage)
// ============================================================================

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ...module.exports,
    AuthenticationModule,
    LoginAttemptTracker,
    SessionManager
  };
}

// ============================================================================
// MULTI-DEVICE CONTROLLER
// ============================================================================

/**
 * Multi-Device Controller
 * Manages multi-device access permissions and session handling
 */
const MultiDeviceController = {
  /**
   * Checks if user has multi-device permission
   * @param {string} userId - User ID
   * @returns {boolean} True if multi-device access allowed
   */
  hasMultiDevicePermission(userId) {
    const user = UserDB.getById(userId);
    
    if (!user) {
      return false;
    }

    // OPERATOR always has multi-device permission
    if (user.role === 'OPERATOR') {
      return true;
    }

    // Check user's multi-device permission flag
    return user.multiDevicePermission === true;
  },

  /**
   * Grants multi-device permission to user (OPERATOR only)
   * @param {string} userId - User ID
   * @returns {Promise<boolean>} Success status
   */
  async grantMultiDevicePermission(userId) {
    const user = UserDB.getById(userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    // Update user's multi-device permission
    const updated = UserDB.update(userId, { multiDevicePermission: true });
    
    return updated !== null;
  },

  /**
   * Revokes multi-device permission from user (OPERATOR only)
   * @param {string} userId - User ID
   * @returns {Promise<boolean>} Success status
   */
  async revokeMultiDevicePermission(userId) {
    const user = UserDB.getById(userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    // OPERATOR cannot have multi-device permission revoked
    if (user.role === 'OPERATOR') {
      throw new Error('Cannot revoke multi-device permission from OPERATOR');
    }

    // Update user's multi-device permission
    const updated = UserDB.update(userId, { multiDevicePermission: false });
    
    return updated !== null;
  },

  /**
   * Handles session creation with device management
   * @param {string} userId - User ID
   * @param {string} deviceId - Device identifier
   * @param {boolean} hasMultiDevicePermission - Multi-device permission status
   * @returns {Promise<void>}
   */
  async handleDeviceLogin(userId, deviceId, hasMultiDevicePermission) {
    // If user doesn't have multi-device permission, invalidate other sessions
    // Note: In a single-device localStorage implementation, this is handled
    // by the fact that localStorage is shared across tabs but not devices.
    // For true multi-device support, this would need a server-side session store.
    
    // For now, we just log the device login
    console.log(`Device login: userId=${userId}, deviceId=${deviceId}, multiDevice=${hasMultiDevicePermission}`);
    
    // In a full implementation, this would:
    // 1. Check all active sessions for this user
    // 2. If !hasMultiDevicePermission, invalidate all other sessions
    // 3. Create new session for current device
  }
};

// ============================================================================
// ROLE-BASED ACCESS CONTROLLER
// ============================================================================

/**
 * Role-Based Access Controller
 * Manages role-based permissions and UI access control
 */
const RoleBasedAccessController = {
  /**
   * Role hierarchy for account creation
   * Each role can create roles at their level or below
   */
  ROLE_HIERARCHY: {
    'OPERATOR': ['OPERATOR', 'TEACHER', 'STUDENT'],
    'TEACHER': ['STUDENT'],
    'STUDENT': []
  },

  /**
   * Checks if user can create accounts of specified role
   * @param {string} userRole - Current user's role
   * @param {string} targetRole - Role to create
   * @returns {boolean} True if creation is allowed
   */
  canCreateRole(userRole, targetRole) {
    const allowedRoles = this.ROLE_HIERARCHY[userRole];
    
    if (!allowedRoles) {
      return false;
    }

    return allowedRoles.includes(targetRole);
  },

  /**
   * Gets current user role from active session
   * @returns {string|null} User role or null if no session
   */
  getCurrentUserRole() {
    const session = SessionManager.getActiveSession();
    
    if (!session) {
      return null;
    }

    return session.role;
  },

  /**
   * Checks if UI element should be visible to user
   * @param {string} elementId - UI element identifier
   * @param {PermissionConfiguration} permissions - User's permission config
   * @returns {boolean} True if element should be visible
   */
  isUIElementVisible(elementId, permissions) {
    if (!permissions) {
      return false;
    }

    // Map element IDs to permission properties
    const elementPermissionMap = {
      'dashboard': 'canViewDashboard',
      'tests': 'canViewTests',
      'samplePapers': 'canViewSamplePapers',
      'practiceMaterials': 'canViewPracticeMaterials',
      'brainGames': 'canViewBrainGames',
      'leaderboard': 'canViewLeaderboard',
      'reports': 'canViewReports',
      'settings': 'canViewSettings'
    };

    const permissionKey = elementPermissionMap[elementId];
    
    if (!permissionKey) {
      // Unknown element - default to not visible
      return false;
    }

    return permissions[permissionKey] === true;
  },

  /**
   * Gets default permissions for a role
   * @param {string} role - User role
   * @returns {PermissionConfiguration} Default permission configuration
   */
  getDefaultPermissions(role) {
    return getDefaultPermissions(role);
  }
};

// ============================================================================
// ACCOUNT MANAGER
// ============================================================================

/**
 * Account Manager
 * Handles account creation, editing, deletion, and status management
 */
const AccountManager = {
  /**
   * Creates a new user account
   * @param {string} email - User email
   * @param {string} password - User password
   * @param {string} role - User role
   * @param {string} creatorId - ID of user creating the account
   * @returns {Promise<User>} Created user object
   * @throws {Error} If validation fails or permissions insufficient
   */
  async createAccount(email, password, role, creatorId) {
    // Validate inputs
    if (!email || !password || !role) {
      throw new Error('Email, password, and role are required');

    }
    // Validate email format
    if (!AuthenticationModule.validateEmailFormat(email)) {
      throw new Error('Invalid email format');
    }

    // Normalize email
    const normalizedEmail = AuthenticationModule.normalizeEmail(email);

    // Check if email already exists
    if (UserDB.emailExists(normalizedEmail)) {
      throw new Error('Email already exists');
    }

    // Get creator's role to validate permissions
    const creator = UserDB.getById(creatorId);
    
    if (!creator) {
      throw new Error('Creator not found');
    }

    // Validate hierarchical permissions
    if (!RoleBasedAccessController.canCreateRole(creator.role, role)) {
      throw new Error(`${creator.role} cannot create ${role} accounts`);
    }

    // Create new user
    const newUser = {
      id: generateId(),
      email: normalizedEmail,
      password: password,
      role: role,
      accountStatus: 'ACTIVE',
      createdBy: creatorId,
      createdAt: new Date().toISOString(),
      multiDevicePermission: false,
      uiPermissions: getDefaultPermissions(role),
      playLimitOverrides: {}
    };

    if (creator.role === 'TEACHER') {
      newUser.assignedTeacherId = creator.id;
    }

    // Save user to database
    const createdUser = UserDB.create(newUser);

    // Create notification if creator is TEACHER
    if (creator.role === 'TEACHER') {
      await NotificationSystem.createAccountNotification(
        createdUser.email,
        createdUser.role,
        creator.email,
        new Date(createdUser.createdAt)
      );
    }

    return createdUser;
  },

  /**
   * Updates existing user account (OPERATOR only)
   * @param {string} userId - User ID to update
   * @param {Object} updates - Fields to update
   * @returns {Promise<User>} Updated user object
   * @throws {Error} If not OPERATOR or validation fails
   */
  async updateAccount(userId, updates) {
    // Validate user exists
    const user = UserDB.getById(userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    // If updating email, validate format and check for duplicates
    if (updates.email) {
      if (!AuthenticationModule.validateEmailFormat(updates.email)) {
        throw new Error('Invalid email format');
      }

      const normalizedEmail = AuthenticationModule.normalizeEmail(updates.email);
      
      // Check if email exists for a different user
      const existingUser = UserDB.getByEmail(normalizedEmail);
      if (existingUser && existingUser.id !== userId) {
        throw new Error('Email already exists');
      }

      updates.email = normalizedEmail;
    }


    if (user.role === 'OPERATOR' && updates.role && updates.role !== user.role) {
      throw new Error('The primary OPERATOR role cannot be changed');
    }

    if (updates.role === 'OPERATOR') {
      throw new Error('Creating additional OPERATOR accounts is not allowed');
    }

    if (user.role === 'OPERATOR' && updates.accountStatus && updates.accountStatus !== 'ACTIVE') {
      throw new Error('The primary OPERATOR account must remain active');
    }

    // Update user
    const updatedUser = UserDB.update(userId, updates);

    return updatedUser;
  },

  /**
   * Deletes user account (OPERATOR only)
   * @param {string} userId - User ID to delete
   * @returns {Promise<boolean>} True if deleted successfully
   * @throws {Error} If attempting to delete OPERATOR account
   */
  async deleteAccount(userId) {
    // Validate user exists
    const user = UserDB.getById(userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    // Prevent deletion of OPERATOR account
    if (user.role === 'OPERATOR') {
      throw new Error('Cannot delete OPERATOR account');
    }

    // Delete user
    const deleted = UserDB.delete(userId);

    // Invalidate sessions for deleted user
    // Note: In localStorage implementation, sessions are device-specific
    // In a full implementation, this would invalidate all sessions for the user
    const currentSession = SessionManager.getActiveSession();
    if (currentSession && currentSession.userId === userId) {
      SessionManager.clearSession();
    }

    return deleted;
  },

  /**
   * Changes account status
   * @param {string} userId - User ID
   * @param {string} status - New status (ACTIVE or FROZEN)
   * @returns {Promise<User>} Updated user object
   */
  async setAccountStatus(userId, status) {
    // Validate status
    if (status !== 'ACTIVE' && status !== 'FROZEN') {
      throw new Error('Status must be ACTIVE or FROZEN');
    }

    // Validate user exists
    const user = UserDB.getById(userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    if (user.role === 'OPERATOR') {
      throw new Error('Cannot freeze or deactivate the primary OPERATOR account');
    }

    // Update status
    const updatedUser = UserDB.update(userId, { accountStatus: status });

    // If freezing account, invalidate sessions
    if (status === 'FROZEN') {
      const currentSession = SessionManager.getActiveSession();
      if (currentSession && currentSession.userId === userId) {
        SessionManager.clearSession();
      }
    }

    return updatedUser;
  },

  /**
   * Checks if email already exists
   * @param {string} email - Email to check
   * @returns {Promise<boolean>} True if email exists
   */
  async emailExists(email) {
    const normalizedEmail = AuthenticationModule.normalizeEmail(email);
    return UserDB.emailExists(normalizedEmail);
  }
};

// ============================================================================
// EXPORTS (for module usage)
// ============================================================================

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ...module.exports,
    MultiDeviceController,
    RoleBasedAccessController,
    AccountManager
  };
}

// ============================================================================
// NOTIFICATION SYSTEM
// ============================================================================

/**
 * Notification System
 * Manages account creation notifications for OPERATOR
 */
const NotificationSystem = {
  /**
   * Creates account creation notification
   * @param {string} createdEmail - Email of created account
   * @param {string} createdRole - Role of created account
   * @param {string} creatorEmail - Email of creator
   * @param {Date} timestamp - Creation timestamp
   * @returns {Promise<Notification>} Created notification
   */
  async createAccountNotification(createdEmail, createdRole, creatorEmail, timestamp) {
    const notification = {
      id: generateId(),
      createdAccountEmail: createdEmail,
      createdAccountRole: createdRole,
      creatorEmail: creatorEmail,
      timestamp: timestamp || new Date().toISOString(),
      isRead: false
    };

    // Store notification
    const created = NotificationStore.create(notification);

    return created;
  },

  /**
   * Gets all notifications for OPERATOR
   * @param {boolean} unreadOnly - Filter for unread notifications
   * @returns {Promise<Notification[]>} Array of notifications
   */
  async getNotifications(unreadOnly = false) {
    const notifications = NotificationStore.getAll();

    if (unreadOnly) {
      return notifications.filter(n => !n.isRead);
    }

    return notifications;
  },

  /**
   * Marks notification as read
   * @param {string} notificationId - Notification ID
   * @returns {Promise<void>}
   */
  async markAsRead(notificationId) {
    NotificationStore.update(notificationId, { isRead: true });
  }
};

// ============================================================================
// CONTENT ACCESS CONTROLLER
// ============================================================================

/**
 * Content Access Controller
 * Manages content access permissions and brain game play limits
 */
const ContentAccessController = {
  /**
   * List of abacus games with unlimited plays
   */
  UNLIMITED_GAMES: ['Abacus_Comparison', 'Abacus_Flashcards', 'Abacus_Counting'],

  /**
   * Play limit for non-abacus games
   */
  PLAY_LIMIT: 2,

  /**
   * Checks if user can access content management
   * @param {string} role - User role
   * @returns {boolean} True if OPERATOR
   */
  canManageContent(role) {
    return role === 'OPERATOR';
  },

  /**
   * Checks if user has read-only access to educational materials
   * @param {string} role - User role
   * @returns {boolean} True if STUDENT
   */
  hasReadOnlyAccess(role) {
    return role === 'STUDENT';
  },

  /**
   * Checks if student can play brain game
   * @param {string} studentId - Student ID
   * @param {string} gameId - Brain game ID
   * @returns {Promise<boolean>} True if play allowed
   */
  async canPlayGame(studentId, gameId) {
    // Check if game has unlimited plays
    if (this.UNLIMITED_GAMES.includes(gameId)) {
      return true;
    }

    // Check if student has play limit override
    const student = UserDB.getById(studentId);
    if (student && student.playLimitOverrides && student.playLimitOverrides[gameId]) {
      return true;
    }

    // Check daily play counter
    const counter = BrainGameCounterStore.get(studentId, gameId);
    
    if (!counter) {
      // No plays yet today
      return true;
    }

    // Check if under limit
    return counter.playCount < this.PLAY_LIMIT;
  },

  /**
   * Records a brain game play
   * @param {string} studentId - Student ID
   * @param {string} gameId - Brain game ID
   * @returns {Promise<number>} Remaining plays for the day
   */
  async recordGamePlay(studentId, gameId) {
    // Don't record plays for unlimited games
    if (this.UNLIMITED_GAMES.includes(gameId)) {
      return Infinity;
    }

    // Check if student has play limit override
    const student = UserDB.getById(studentId);
    if (student && student.playLimitOverrides && student.playLimitOverrides[gameId]) {
      return Infinity;
    }

    // Get or create counter
    let counter = BrainGameCounterStore.get(studentId, gameId);
    const today = new Date().toISOString().split('T')[0];

    if (!counter) {
      counter = {
        studentId: studentId,
        gameId: gameId,
        playCount: 0,
        date: today
      };
    }

    // Increment play count
    counter.playCount += 1;

    // Save counter
    BrainGameCounterStore.set(counter);

    // Return remaining plays
    return Math.max(0, this.PLAY_LIMIT - counter.playCount);
  },

  /**
   * Gets remaining plays for a game
   * @param {string} studentId - Student ID
   * @param {string} gameId - Brain game ID
   * @returns {Promise<number>} Remaining plays
   */
  async getRemainingPlays(studentId, gameId) {
    // Unlimited games
    if (this.UNLIMITED_GAMES.includes(gameId)) {
      return Infinity;
    }

    // Check if student has play limit override
    const student = UserDB.getById(studentId);
    if (student && student.playLimitOverrides && student.playLimitOverrides[gameId]) {
      return Infinity;
    }

    // Get counter
    const counter = BrainGameCounterStore.get(studentId, gameId);

    if (!counter) {
      return this.PLAY_LIMIT;
    }

    return Math.max(0, this.PLAY_LIMIT - counter.playCount);
  },

  /**
   * Grants play limit override for specific game (OPERATOR only)
   * @param {string} studentId - Student ID
   * @param {string} gameId - Brain game ID
   * @returns {Promise<void>}
   */
  async grantPlayLimitOverride(studentId, gameId) {
    const student = UserDB.getById(studentId);

    if (!student) {
      throw new Error('Student not found');
    }

    if (student.role !== 'STUDENT') {
      throw new Error('Play limit overrides can only be granted to STUDENT accounts');
    }

    // Initialize playLimitOverrides if not exists
    if (!student.playLimitOverrides) {
      student.playLimitOverrides = {};
    }

    // Grant override
    student.playLimitOverrides[gameId] = true;

    // Update user
    UserDB.update(studentId, { playLimitOverrides: student.playLimitOverrides });
  },

  /**
   * Revokes play limit override for specific game (OPERATOR only)
   * @param {string} studentId - Student ID
   * @param {string} gameId - Brain game ID
   * @returns {Promise<void>}
   */
  async revokePlayLimitOverride(studentId, gameId) {
    const student = UserDB.getById(studentId);

    if (!student) {
      throw new Error('Student not found');
    }

    // Remove override
    if (student.playLimitOverrides && student.playLimitOverrides[gameId]) {
      delete student.playLimitOverrides[gameId];

      // Update user
      UserDB.update(studentId, { playLimitOverrides: student.playLimitOverrides });
    }
  },

  /**
   * Resets daily play counters for all students
   * @returns {Promise<void>}
   */
  async resetDailyCounters() {
    BrainGameCounterStore.resetAll();
  }
};

// ============================================================================
// EXPORTS (for module usage)
// ============================================================================

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ...module.exports,
    NotificationSystem,
    ContentAccessController
  };
}





