/**
 * IndexedDB-based Authentication Storage
 * Solves the file:// protocol localStorage clearing issue
 * IndexedDB persists even when browser closes with file:// protocol
 */

const AuthIndexedDB = {
    dbName: 'GSA_Auth_DB',
    version: 1,
    db: null,

    normalizeUserRecord(user) {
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

        return copy;
    },

    /**
     * Initialize IndexedDB
     */
    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);

            request.onerror = () => {
                console.error('IndexedDB failed to open:', request.error);
                reject(request.error);
            };

            request.onsuccess = () => {
                this.db = request.result;
                console.log('IndexedDB initialized successfully');
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;

                // Create object stores if they don't exist
                if (!db.objectStoreNames.contains('sessions')) {
                    db.createObjectStore('sessions', { keyPath: 'id' });
                }

                if (!db.objectStoreNames.contains('users')) {
                    db.createObjectStore('users', { keyPath: 'id' });
                }

                console.log('IndexedDB schema created');
            };
        });
    },

    /**
     * Read session from localStorage fallback keys
     */
    getLocalSessionFallback() {
        try {
            const parseCandidate = (raw) => {
                if (!raw) return null;
                const parsed = JSON.parse(raw);
                if (!parsed || typeof parsed !== 'object') return null;

                // Accept legacy formats if they can still identify a user.
                const hasIdentity = !!(parsed.userId || parsed.email || parsed.id || parsed.user);
                return hasIdentity ? parsed : null;
            };

            const authSession = parseCandidate(localStorage.getItem('auth_session'));
            if (authSession) {
                return authSession;
            }

            const legacySession = parseCandidate(localStorage.getItem('gsaSessions'));
            if (legacySession) {
                return legacySession;
            }
        } catch (error) {
            console.warn('Failed to parse local session fallback:', error);
        }

        return null;
    },

    

    /**
     * Read users from localStorage fallback keys
     */
    getLocalUsersFallback() {
        try {
            const normalizeUsers = (raw) => {
                if (!raw) return [];
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed;
                if (parsed && typeof parsed === 'object') return Object.values(parsed);
                return [];
            };

            const authUsers = normalizeUsers(localStorage.getItem('auth_users')).map(user => this.normalizeUserRecord(user));
            if (authUsers.length > 0) {
                return authUsers;
            }

            const legacyUsers = normalizeUsers(localStorage.getItem('gsaUsers')).map(user => this.normalizeUserRecord(user));
            if (legacyUsers.length > 0) {
                return legacyUsers;
            }
        } catch (error) {
            console.warn('Failed to parse local users fallback:', error);
        }

        return [];
    },

    /**
     * Save session to IndexedDB
     */
    async saveSession(session) {
        try {
            if (!this.db) await this.init();

            return new Promise((resolve, reject) => {
                const transaction = this.db.transaction(['sessions'], 'readwrite');
                const store = transaction.objectStore('sessions');
                
                // Add id field for IndexedDB
                const sessionData = {
                    id: 'current_session',
                    ...session,
                    savedAt: new Date().toISOString()
                };

                const request = store.put(sessionData);

                request.onsuccess = () => {
                    console.log('Session saved to IndexedDB');
                    // Also save to localStorage as backup
                    try {
                        localStorage.setItem('auth_session', JSON.stringify(session));
                        localStorage.setItem('gsaSessions', JSON.stringify(session));
                    } catch (e) {
                        console.warn('localStorage save failed, using IndexedDB only');
                    }
                    resolve(true);
                };

                request.onerror = () => {
                    console.error('Failed to save session to IndexedDB:', request.error);
                    reject(request.error);
                };
            });
        } catch (error) {
            console.error('Error saving session:', error);
            return false;
        }
    },

    /**
     * Get session from IndexedDB
     */
    async getSession() {
        try {
            if (!this.db) await this.init();

            return new Promise((resolve, reject) => {
                const transaction = this.db.transaction(['sessions'], 'readonly');
                const store = transaction.objectStore('sessions');
                const request = store.get('current_session');

                request.onsuccess = () => {
                    const session = request.result;
                    if (session) {
                        console.log('Session loaded from IndexedDB');
                        // Remove the id field before returning
                        const { id, savedAt, ...sessionData } = session;
                        resolve(sessionData);
                    } else {
                        const fallbackSession = this.getLocalSessionFallback();
                        if (fallbackSession) {
                            console.log('Session loaded from localStorage (fallback)');
                        }
                        resolve(fallbackSession);
                    }
                };

                request.onerror = () => {
                    console.error('Failed to load session from IndexedDB:', request.error);
                    const fallbackSession = this.getLocalSessionFallback();
                    if (fallbackSession) {
                        console.log('Session loaded from localStorage (error fallback)');
                    }
                    resolve(fallbackSession);
                };
            });
        } catch (error) {
            console.error('Error getting session:', error);
            return this.getLocalSessionFallback();
        }
    },

    /**
     * Clear session from IndexedDB
     */
    async clearSession() {
        try {
            if (!this.db) await this.init();

            return new Promise((resolve, reject) => {
                const transaction = this.db.transaction(['sessions'], 'readwrite');
                const store = transaction.objectStore('sessions');
                const request = store.delete('current_session');

                request.onsuccess = () => {
                    console.log('Session cleared from IndexedDB');
                    // Also clear from localStorage
                    try {
                        localStorage.removeItem('gsaSessions');
                        localStorage.removeItem('auth_session');
                    } catch (e) {
                        console.warn('localStorage clear failed');
                    }
                    resolve(true);
                };

                request.onerror = () => {
                    console.error('Failed to clear session from IndexedDB:', request.error);
                    reject(request.error);
                };
            });
        } catch (error) {
            console.error('Error clearing session:', error);
            return false;
        }
    },

    /**
     * Save users to IndexedDB
     */
    async saveUsers(users) {
        try {
            if (!this.db) await this.init();

            const normalizedUsers = Array.isArray(users)
                ? users.map(user => this.normalizeUserRecord(user))
                : [];

            return new Promise((resolve, reject) => {
                const transaction = this.db.transaction(['users'], 'readwrite');
                const store = transaction.objectStore('users');
                
                // Clear existing users
                store.clear();

                // Add all users
                normalizedUsers.forEach(user => {
                    store.put(user);
                });

                transaction.oncomplete = () => {
                    console.log('Users saved to IndexedDB');
                    // Also save to localStorage as backup
                    try {
                        localStorage.setItem('auth_users', JSON.stringify(normalizedUsers));
                        localStorage.setItem('gsaUsers', JSON.stringify(normalizedUsers));
                    } catch (e) {
                        console.warn('localStorage save failed, using IndexedDB only');
                    }
                    resolve(true);
                };

                transaction.onerror = () => {
                    console.error('Failed to save users to IndexedDB:', transaction.error);
                    reject(transaction.error);
                };
            });
        } catch (error) {
            console.error('Error saving users:', error);
            return false;
        }
    },

    /**
     * Get all users from IndexedDB
     */
    async getUsers() {
        try {
            if (!this.db) await this.init();

            return new Promise((resolve, reject) => {
                const transaction = this.db.transaction(['users'], 'readonly');
                const store = transaction.objectStore('users');
                const request = store.getAll();

                request.onsuccess = () => {
                    const users = Array.isArray(request.result)
                        ? request.result.map(user => this.normalizeUserRecord(user))
                        : [];
                    if (users && users.length > 0) {
                        console.log('Users loaded from IndexedDB');
                        resolve(users);
                    } else {
                        // Try localStorage as fallback
                        const localUsers = this.getLocalUsersFallback();
                        if (localUsers.length > 0) {
                            console.log('Users loaded from localStorage (fallback)');
                            resolve(localUsers);
                        } else {
                            resolve([]);
                        }
                    }
                };

                request.onerror = () => {
                    console.error('Failed to load users from IndexedDB:', request.error);
                    // Try localStorage as fallback
                    resolve(this.getLocalUsersFallback());
                };
            });
        } catch (error) {
            console.error('Error getting users:', error);
            // Try localStorage as fallback
            return this.getLocalUsersFallback();
        }
    },

    /**
     * Sync localStorage to IndexedDB (migration helper)
     */
    async syncFromLocalStorage() {
        try {
            const parseUsers = (raw) => {
                if (!raw) return [];
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed;
                if (parsed && typeof parsed === 'object') return Object.values(parsed);
                return [];
            };

            // Sync session
            const localSession = localStorage.getItem('auth_session') || localStorage.getItem('gsaSessions');
            if (localSession) {
                const session = JSON.parse(localSession);
                await this.saveSession(session);
                console.log('Session synced from localStorage to IndexedDB');
            }

            // Sync users
            const localUsers = localStorage.getItem('auth_users') || localStorage.getItem('gsaUsers');
            if (localUsers) {
                const users = parseUsers(localUsers).map(user => this.normalizeUserRecord(user));
                await this.saveUsers(users);
                console.log('Users synced from localStorage to IndexedDB');
            }

            return true;
        } catch (error) {
            console.error('Error syncing from localStorage:', error);
            return false;
        }
    }
};

// Initialize on load
(async function initAuthStorage() {
    try {
        await AuthIndexedDB.init();
        console.log('Auth storage initialized');
        
        // Sync existing localStorage data to IndexedDB
        await AuthIndexedDB.syncFromLocalStorage();
    } catch (error) {
        console.error('Failed to initialize auth storage:', error);
    }
})();




