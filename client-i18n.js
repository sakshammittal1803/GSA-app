(function initClientI18n(window, document) {
    'use strict';

    const SUPPORTED_LANGS = ['en', 'ro'];
    const STORAGE_KEY = 'gsa_lang';
    const COOKIE_NAME = 'gsa_lang';
    const TRANSLATABLE_SELECTOR = '[data-i18n], [data-i18n-placeholder], [data-i18n-title], [data-i18n-aria-label]';
    const localeCache = Object.create(null);

    function normalizeLang(lang) {
        return String(lang || '').trim().toLowerCase().startsWith('ro') ? 'ro' : 'en';
    }

    function isHttpRuntime() {
        const protocol = window.location ? (window.location.protocol || '') : '';
        return protocol === 'http:' || protocol === 'https:';
    }

    function isFileRuntime() {
        return window.location ? window.location.protocol === 'file:' : false;
    }

    function getCookieValue(name) {
        const cookiePrefix = `${name}=`;
        return String(document.cookie || '')
            .split(';')
            .map(part => part.trim())
            .find(part => part.startsWith(cookiePrefix))
            ?.slice(cookiePrefix.length) || '';
    }

    function getStoredLang() {
        try {
            const local = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : '';
            if (local) {
                return normalizeLang(local);
            }
        } catch (error) {
            console.warn('[GSA i18n] Unable to read localStorage language preference:', error);
        }

        const cookieLang = getCookieValue(COOKIE_NAME);
        if (cookieLang) {
            return normalizeLang(cookieLang);
        }

        if (window.navigator && String(window.navigator.language || '').toLowerCase().startsWith('ro')) {
            return 'ro';
        }

        return 'en';
    }

    function interpolate(template, variables = {}) {
        return String(template || '').replace(/\{\{(\w+)\}\}/g, (_, key) => {
            if (!Object.prototype.hasOwnProperty.call(variables, key)) {
                return '';
            }
            return String(variables[key]);
        });
    }

    function persistLang(lang) {
        const normalizedLang = normalizeLang(lang);

        try {
            if (window.localStorage) {
                window.localStorage.setItem(STORAGE_KEY, normalizedLang);
            }
        } catch (error) {
            console.warn('[GSA i18n] Unable to persist localStorage language preference:', error);
        }

        document.cookie = `${COOKIE_NAME}=${encodeURIComponent(normalizedLang)}; Path=/; Max-Age=31536000; SameSite=Lax`;
    }

    function stripLangPrefix(pathname) {
        const raw = String(pathname || '/');
        return raw.replace(/^\/(en|ro)(?=\/|$)/i, '') || '/';
    }

    function getRouteKind() {
        return window.__APP_ROUTE_KIND__ === 'login' ? 'login' : 'app';
    }

    function getLocalizedPath(lang, routeKindOverride) {
        const normalizedLang = normalizeLang(lang);
        const routeKind = routeKindOverride || getRouteKind();
        const search = window.location ? (window.location.search || '') : '';
        const hash = window.location ? (window.location.hash || '') : '';
        const knownPath = routeKind === 'login' ? `/${normalizedLang}/login` : `/${normalizedLang}/app`;

        if (routeKind === 'login' || routeKind === 'app') {
            return `${knownPath}${search}${hash}`;
        }

        const stripped = stripLangPrefix(window.location ? window.location.pathname : '/');
        return `/${normalizedLang}${stripped}${search}${hash}`;
    }

    async function loadLocale(lang) {
        const normalizedLang = normalizeLang(lang);
        if (localeCache[normalizedLang]) {
            return localeCache[normalizedLang];
        }

        if (isFileRuntime()) {
            localeCache[normalizedLang] = {};
            return localeCache[normalizedLang];
        }

        const response = await fetch(`/locales/${normalizedLang}.json`, {
            cache: 'no-store',
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`Unable to load locale ${normalizedLang} (${response.status})`);
        }

        localeCache[normalizedLang] = await response.json();
        return localeCache[normalizedLang];
    }

    function applyDocumentLanguage(lang) {
        const normalizedLang = normalizeLang(lang);
        document.documentElement.lang = normalizedLang;
        if (document.body) {
            document.body.setAttribute('data-lang', normalizedLang);
        }
        window.currentLang = normalizedLang;
    }

    function translateKey(key, variables = {}, langOverride) {
        if (!key) return '';
        const lang = normalizeLang(langOverride || api.getCurrentLang());
        const dictionary = localeCache[lang] || {};
        let value = Object.prototype.hasOwnProperty.call(dictionary, key)
            ? dictionary[key]
            : key;

        if (lang === 'ro' && value === key && window.__APP_RO_LEGACY_TRANSLATIONS__ && Object.prototype.hasOwnProperty.call(window.__APP_RO_LEGACY_TRANSLATIONS__, key)) {
            value = window.__APP_RO_LEGACY_TRANSLATIONS__[key];
        }

        return interpolate(value, variables);
    }

    function translateElement(el, langOverride) {
        if (!el || el.nodeType !== 1) return;

        if (el.hasAttribute('data-i18n')) {
            el.innerHTML = translateKey(el.getAttribute('data-i18n'), {}, langOverride);
        }

        if (el.hasAttribute('data-i18n-placeholder')) {
            el.setAttribute('placeholder', translateKey(el.getAttribute('data-i18n-placeholder'), {}, langOverride));
        }

        if (el.hasAttribute('data-i18n-title')) {
            el.setAttribute('title', translateKey(el.getAttribute('data-i18n-title'), {}, langOverride));
        }

        if (el.hasAttribute('data-i18n-aria-label')) {
            el.setAttribute('aria-label', translateKey(el.getAttribute('data-i18n-aria-label'), {}, langOverride));
        }
    }

    function translateTree(root, langOverride) {
        if (!root) return;
        if (root.nodeType === 1 && root.matches(TRANSLATABLE_SELECTOR)) {
            translateElement(root, langOverride);
        }
        if (root.querySelectorAll) {
            root.querySelectorAll(TRANSLATABLE_SELECTOR).forEach(node => translateElement(node, langOverride));
        }
    }

    let currentLang = normalizeLang(window.__APP_LANG__ || getStoredLang());

    const ready = Promise.all(SUPPORTED_LANGS.map(loadLocale)).then(() => {
        persistLang(currentLang);
        applyDocumentLanguage(currentLang);

        const translateDocument = () => translateTree(document, currentLang);
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', translateDocument, { once: true });
        } else {
            translateDocument();
        }

        return currentLang;
    });

    const api = {
        ready,
        getCurrentLang() {
            return currentLang;
        },
        getLocalizedPath,
        normalizeLang,
        setLanguage(lang, options = {}) {
            currentLang = normalizeLang(lang);
            const shouldPersist = options.persist !== false;
            const shouldUpdateUrl = options.updateUrl !== false;

            if (shouldPersist) {
                persistLang(currentLang);
            }

            applyDocumentLanguage(currentLang);
            translateTree(document, currentLang);

            if (shouldUpdateUrl && isHttpRuntime() && window.history && typeof window.history.replaceState === 'function') {
                const nextPath = getLocalizedPath(currentLang);
                if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== nextPath) {
                    window.history.replaceState({}, '', nextPath);
                }
            }

            document.dispatchEvent(new CustomEvent('gsa:languagechange', {
                detail: { lang: currentLang }
            }));

            return currentLang;
        },
        translateElement,
        translateKey,
        translateTree
    };

    window.GSAI18n = api;
})(window, document);
