'use strict';

const fs = require('fs');
const path = require('path');

const SUPPORTED_LANGS = ['en', 'ro'];
const DEFAULT_LANG = 'en';
const LOCALES_DIR = path.join(__dirname, 'locales');
const COOKIE_NAME = 'gsa_lang';

let localeCache = null;

function normalizeLang(lang) {
  return String(lang || '').trim().toLowerCase().startsWith('ro') ? 'ro' : DEFAULT_LANG;
}

function parseCookies(cookieHeader = '') {
  const cookies = {};
  String(cookieHeader || '')
    .split(';')
    .map(part => part.trim())
    .filter(Boolean)
    .forEach(part => {
      const eqIndex = part.indexOf('=');
      if (eqIndex === -1) return;
      const key = part.slice(0, eqIndex).trim();
      const value = part.slice(eqIndex + 1).trim();
      cookies[key] = decodeURIComponent(value);
    });
  return cookies;
}

function detectBrowserLanguage(acceptLanguageHeader = '') {
  const normalized = String(acceptLanguageHeader || '').toLowerCase();
  return normalized.split(',').some(token => token.trim().startsWith('ro')) ? 'ro' : DEFAULT_LANG;
}

function loadLocaleFile(lang) {
  const filePath = path.join(LOCALES_DIR, `${normalizeLang(lang)}.json`);
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

function loadLocales() {
  if (localeCache) {
    return localeCache;
  }

  localeCache = {};
  SUPPORTED_LANGS.forEach(lang => {
    localeCache[lang] = loadLocaleFile(lang);
  });
  return localeCache;
}

function validateLocaleCatalog() {
  const locales = loadLocales();
  const baselineKeys = Object.keys(locales[DEFAULT_LANG] || {});

  SUPPORTED_LANGS.forEach(lang => {
    const locale = locales[lang] || {};
    const missing = baselineKeys.filter(key => !Object.prototype.hasOwnProperty.call(locale, key));
    if (missing.length > 0) {
      throw new Error(`Locale "${lang}" is missing ${missing.length} keys. First missing key: ${missing[0]}`);
    }
  });

  return locales;
}

function interpolate(template, variables = {}) {
  return String(template || '').replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!Object.prototype.hasOwnProperty.call(variables, key)) {
      return '';
    }
    return String(variables[key]);
  });
}

function translate(lang, key, variables = {}) {
  const locales = loadLocales();
  const normalizedLang = normalizeLang(lang);
  const locale = locales[normalizedLang] || {};
  const fallback = locales[DEFAULT_LANG] || {};
  const value = Object.prototype.hasOwnProperty.call(locale, key)
    ? locale[key]
    : (Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : key);
  return interpolate(value, variables);
}

function resolvePreferredLanguage({ urlLang, cookieHeader, acceptLanguageHeader } = {}) {
  if (urlLang) {
    return normalizeLang(urlLang);
  }

  const cookies = parseCookies(cookieHeader);
  if (cookies[COOKIE_NAME]) {
    return normalizeLang(cookies[COOKIE_NAME]);
  }

  return detectBrowserLanguage(acceptLanguageHeader);
}

function buildLanguageCookie(lang) {
  return `${COOKIE_NAME}=${encodeURIComponent(normalizeLang(lang))}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

module.exports = {
  COOKIE_NAME,
  DEFAULT_LANG,
  SUPPORTED_LANGS,
  buildLanguageCookie,
  detectBrowserLanguage,
  loadLocales,
  normalizeLang,
  parseCookies,
  resolvePreferredLanguage,
  translate,
  validateLocaleCatalog
};
