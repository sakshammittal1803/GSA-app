let DOM = null; // Will be initialized in DOMContentLoaded

// Embedded GSA Logo Asset for Taint-Free Canvas/PDF capture
const GSA_LOGO_BASE64 = 'data:image/png;base64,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';
(function () {
    // Prevent right click
    document.addEventListener('contextmenu', e => e.preventDefault());

    // Prevent copy, cut, paste
    document.addEventListener('copy', e => {
        e.preventDefault();
        if (e.clipboardData) e.clipboardData.setData('text/plain', '');
    });
    document.addEventListener('cut', e => e.preventDefault());
    document.addEventListener('paste', e => e.preventDefault());

    // Prevent keyboard shortcuts for copying/saving/printing (Ctrl+C, Ctrl+V, Ctrl+S, Ctrl+P, etc)
    document.addEventListener('keydown', e => {
        // Ctrl/Cmd + C, V, X, S, P, U, A
        if (e.ctrlKey || e.metaKey) {
            const blockedKeys = ['c', 'v', 'x', 's', 'p', 'u', 'a'];
            if (blockedKeys.includes(e.key.toLowerCase())) {
                e.preventDefault();
            }
        }
        // F12 is now ALLOWED for debugging
        // PrintScreen still blocked
        if (e.key === 'PrintScreen') {
            e.preventDefault();
        }
    });

    // Prevent drag and drop
    document.addEventListener('dragstart', e => e.preventDefault());
    document.addEventListener('drop', e => e.preventDefault());
})();
// -----------------------------

let state = {
    isPlaying: false,
    currentQuestion: null,
    history: [],
    timerId: null,
    gapTimerId: null,
    flashIndex: 0,
    displayToggle: false, // For alternating between number and abacus in "both" mode
    practiceSession: {
        active: false,
        totalQuestions: 0,
        currentIndex: 0,
        questions: []
    }
};

// --- Premium UI Sounds ---
const SoundManager = {
    ctx: null,
    masterGain: null,
    noiseBuffer: null,
    volumeBoost: 2.4,

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) {
                return null;
            }

            this.ctx = new AudioCtx();
            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.value = this.volumeBoost;
            this.masterGain.connect(this.ctx.destination);
        }

        return this.ctx;
    },

    play(type) {
        if (!this.ctx) this.init();
        if (this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => { });
        }
        const now = this.ctx.currentTime;

        const createOsc = (type, freq) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, now);
            osc.connect(gain);
            gain.connect(this.masterGain || this.ctx.destination);
            return { osc, gain };
        };

        const ensureNoiseBuffer = () => {
            if (this.noiseBuffer) {
                return this.noiseBuffer;
            }

            const bufferLength = this.ctx.sampleRate;
            const buffer = this.ctx.createBuffer(1, bufferLength, this.ctx.sampleRate);
            const data = buffer.getChannelData(0);

            for (let i = 0; i < bufferLength; i++) {
                const falloff = 1 - (i / bufferLength) * 0.2;
                data[i] = (Math.random() * 2 - 1) * falloff;
            }

            this.noiseBuffer = buffer;
            return buffer;
        };

        const createNoise = ({
            start = now,
            duration = 0.14,
            highpass = 220,
            bandpass = 900,
            lowpass = 2400,
            q = 0.8,
            peak = 0.12
        } = {}) => {
            const source = this.ctx.createBufferSource();
            source.buffer = ensureNoiseBuffer();

            const inputGain = this.ctx.createGain();
            inputGain.gain.setValueAtTime(0.0001, start);
            inputGain.gain.exponentialRampToValueAtTime(peak, start + 0.012);
            inputGain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

            let node = source;

            if (highpass) {
                const filter = this.ctx.createBiquadFilter();
                filter.type = 'highpass';
                filter.frequency.setValueAtTime(highpass, start);
                node.connect(filter);
                node = filter;
            }

            if (bandpass) {
                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(bandpass, start);
                filter.Q.value = q;
                node.connect(filter);
                node = filter;
            }

            if (lowpass) {
                const filter = this.ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(lowpass, start);
                node.connect(filter);
                node = filter;
            }

            node.connect(inputGain);
            inputGain.connect(this.masterGain || this.ctx.destination);

            const maxOffset = Math.max(0, source.buffer.duration - duration - 0.03);
            const offset = maxOffset > 0 ? Math.random() * maxOffset : 0;
            source.start(start, offset);
            source.stop(start + duration + 0.03);
        };

        try {
            switch (type) {
                case 'click': {
                    const { osc, gain } = createOsc('sine', 600);
                    osc.frequency.exponentialRampToValueAtTime(300, now + 0.04);
                    gain.gain.setValueAtTime(0, now);
                    gain.gain.linearRampToValueAtTime(0.1, now + 0.01);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
                    osc.start(now);
                    osc.stop(now + 0.05);
                    break;
                }
                case 'toggle-on': {
                    const { osc, gain } = createOsc('sine', 500);
                    osc.frequency.setTargetAtTime(800, now, 0.05);
                    gain.gain.setValueAtTime(0, now);
                    gain.gain.linearRampToValueAtTime(0.1, now + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
                    osc.start(now);
                    osc.stop(now + 0.2);
                    break;
                }
                case 'toggle-off': {
                    const { osc, gain } = createOsc('sine', 800);
                    osc.frequency.setTargetAtTime(500, now, 0.05);
                    gain.gain.setValueAtTime(0, now);
                    gain.gain.linearRampToValueAtTime(0.1, now + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
                    osc.start(now);
                    osc.stop(now + 0.2);
                    break;
                }
                case 'input': {
                    const { osc, gain } = createOsc('square', 150);
                    gain.gain.setValueAtTime(0, now);
                    gain.gain.linearRampToValueAtTime(0.02, now + 0.005);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
                    osc.start(now);
                    osc.stop(now + 0.02);
                    break;
                }
                case 'abacus-tick': {
                    const primary = createOsc('triangle', 960);
                    primary.osc.frequency.exponentialRampToValueAtTime(540, now + 0.06);
                    primary.gain.gain.setValueAtTime(0.0001, now);
                    primary.gain.gain.exponentialRampToValueAtTime(0.045, now + 0.01);
                    primary.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
                    primary.osc.start(now);
                    primary.osc.stop(now + 0.09);

                    const accent = createOsc('sine', 1480);
                    accent.osc.frequency.exponentialRampToValueAtTime(980, now + 0.035);
                    accent.gain.gain.setValueAtTime(0.0001, now + 0.004);
                    accent.gain.gain.exponentialRampToValueAtTime(0.022, now + 0.012);
                    accent.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
                    accent.osc.start(now + 0.004);
                    accent.osc.stop(now + 0.06);
                    break;
                }
                case 'abacus-tick-soft': {
                    const { osc, gain } = createOsc('triangle', 720);
                    osc.frequency.exponentialRampToValueAtTime(420, now + 0.05);
                    gain.gain.setValueAtTime(0.0001, now);
                    gain.gain.exponentialRampToValueAtTime(0.028, now + 0.01);
                    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
                    osc.start(now);
                    osc.stop(now + 0.08);
                    break;
                }
                case 'shuffle': {
                    createNoise({
                        duration: 0.16,
                        highpass: 260,
                        bandpass: 980,
                        lowpass: 2800,
                        q: 0.9,
                        peak: 0.16
                    });

                    createNoise({
                        start: now + 0.014,
                        duration: 0.13,
                        highpass: 140,
                        bandpass: 420,
                        lowpass: 1200,
                        q: 0.7,
                        peak: 0.095
                    });

                    const tap = createOsc('triangle', 180);
                    tap.osc.frequency.exponentialRampToValueAtTime(120, now + 0.07);
                    tap.gain.gain.setValueAtTime(0.0001, now);
                    tap.gain.gain.exponentialRampToValueAtTime(0.02, now + 0.01);
                    tap.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
                    tap.osc.start(now);
                    tap.osc.stop(now + 0.09);
                    break;
                }
                case 'success': {
                    // Bright ascending "correct" cue
                    [520, 780, 1040, 1320].forEach((freq, idx) => {
                        const time = now + Math.max(0, idx * 0.045);
                        const { osc, gain } = createOsc(idx % 2 === 0 ? 'sine' : 'triangle', freq);
                        gain.gain.setValueAtTime(0, time);
                        gain.gain.linearRampToValueAtTime(0.12, time + 0.02);
                        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.26);
                        osc.start(time);
                        osc.stop(time + 0.3);
                    });
                    break;
                }
                case 'error': {
                    // Distinct descending "wrong" cue
                    [320, 220, 140].forEach((freq, idx) => {
                        const time = now + Math.max(0, idx * 0.06);
                        const { osc, gain } = createOsc(idx % 2 === 0 ? 'sawtooth' : 'square', freq);
                        gain.gain.setValueAtTime(0, time);
                        gain.gain.linearRampToValueAtTime(0.12, time + 0.015);
                        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);
                        osc.start(time);
                        osc.stop(time + 0.22);
                    });
                    break;
                }
            }
        } catch (e) {
            console.warn('Audio playback failed', e);
        }
    }
};

// Global Listeners for Sounds
document.addEventListener('mousedown', (e) => {
    const target = e.target;
    // Don't play default click if it's an input or just clicking blank space
    if (target.closest('button') || target.closest('.nav-item') || target.closest('.game-card') || target.closest('select')) {
        SoundManager.play('click');
    }
});

document.addEventListener('change', (e) => {
    const target = e.target;
    if (target.type === 'checkbox' || target.type === 'radio' || target.classList.contains('toggle')) {
        SoundManager.play(target.checked ? 'toggle-on' : 'toggle-off');
    }
});

document.addEventListener('keydown', (e) => {
    const target = e.target;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        if (!['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Tab', 'Enter', 'Escape', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            SoundManager.play('input');
        } else if (e.key === 'Enter') {
            SoundManager.play('click');
        }
    }
});

let voices = [];
let selectedVoice = null;
const FAST_NUMBER_VOICE_PROFILE = {
    version: 2,
    lang: 'en-US'
};

function getPreferredVoiceLang() {
    if (DOM?.settings?.voiceLang?.value) {
        return DOM.settings.voiceLang.value;
    }
    return FAST_NUMBER_VOICE_PROFILE.lang;
}

function scoreVoiceForFastNumbers(voice, preferredLang = 'en-US') {
    if (!voice) return Number.NEGATIVE_INFINITY;

    const name = String(voice.name || '').toLowerCase();
    const lang = String(voice.lang || '').toLowerCase();
    const targetLang = String(preferredLang || 'en-US').toLowerCase();
    let score = 0;

    if (lang === targetLang) score += 700;
    else if (lang.startsWith(targetLang.split('-')[0])) score += 450;

    if (voice.localService) score += 140;
    if (voice.default) score += 35;

    if (/google us english/.test(name)) score += 900;
    if (/microsoft david/.test(name)) score += 820;
    if (/microsoft mark/.test(name)) score += 760;
    if (/microsoft zira/.test(name)) score += 720;
    if (/microsoft guy/.test(name)) score += 680;
    if (/microsoft aria/.test(name)) score += 640;
    if (/english united states|english \(us\)|english us/.test(name)) score += 240;
    if (/desktop/.test(name)) score += 120;

    // Prefer low-latency local voices over slower cloud/natural voices for rapid number reading.
    if (/natural|online/.test(name)) score -= 90;
    if (/female/.test(name)) score += 20;

    return score;
}

function pickFastNumberVoice(preferredLang = 'en-US') {
    if (!Array.isArray(voices) || !voices.length) return null;

    const sorted = [...voices].sort((left, right) =>
        scoreVoiceForFastNumbers(right, preferredLang) - scoreVoiceForFastNumbers(left, preferredLang)
    );
    return sorted[0] || null;
}

function normalizeSpeechText(text) {
    return String(text ?? '')
        .trim()
        .replace(/\u221B/g, ' cube root of ')
        .replace(/\u221A/g, ' square root of ')
        .replace(/\u00B2/g, ' squared')
        .replace(/\u00B3/g, ' cubed')
        .replace(/\u00D7/g, ' times ')
        .replace(/\u00F7|\?/g, ' divided by ')
        .replace(/\s*\+\s*/g, ' plus ')
        .replace(/\s*-\s*/g, ' minus ')
        .replace(/\s+/g, ' ');
}

function getFastSpeechRate(text, durationMs = 900, mode = 'number') {
    if (mode === 'countdown') return 1.1;

    const digitCount = String(text ?? '').replace(/\D/g, '').length || 1;
    let rate = 1.3;

    if (durationMs <= 250) rate = 1.9;
    else if (durationMs <= 400) rate = 1.75;
    else if (durationMs <= 650) rate = 1.6;
    else if (durationMs <= 900) rate = 1.45;
    else rate = 1.3;

    if (digitCount >= 4) rate += 0.08;
    if (digitCount >= 6) rate += 0.08;

    return Math.max(1.0, Math.min(1.95, rate));
}

function buildFastNumberUtterance(text, durationMs, options = {}) {
    const normalizedText = normalizeSpeechText(text);
    if (!normalizedText) return null;

    const preferredLang = options.lang || getPreferredVoiceLang();
    const voice = selectedVoice || pickFastNumberVoice(preferredLang);
    const utterance = new SpeechSynthesisUtterance(normalizedText);

    utterance.voice = voice || null;
    utterance.lang = voice?.lang || preferredLang || FAST_NUMBER_VOICE_PROFILE.lang;
    utterance.rate = getFastSpeechRate(normalizedText, durationMs, options.mode || 'number');
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    return utterance;
}

function loadVoices() {
    if (!window.speechSynthesis) {
        voices = [];
        selectedVoice = null;
        return voices;
    }

    voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) {
        selectedVoice = null;
        return voices;
    }

    selectedVoice = pickFastNumberVoice(getPreferredVoiceLang());

    return voices;
}

if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
}

window.loadVoices = loadVoices;

function safeLoadVoices() {
    if (typeof window.loadVoices === 'function') {
        return window.loadVoices();
    }
    voices = [];
    selectedVoice = null;
    return voices;
}

function getRuntimeBaseUrl() {
    if (typeof window !== 'undefined' && window.location) {
        const protocol = window.location.protocol || '';
        if (protocol === 'http:' || protocol === 'https:') {
            return window.location.origin || 'http://127.0.0.1:8000';
        }

        if (protocol === 'file:') {
            const href = window.location.href || '';
            const lastSlash = href.lastIndexOf('/');
            if (lastSlash > 0) {
                return href.slice(0, lastSlash);
            }
        }
    }

    return 'http://127.0.0.1:8000';
}

function isLocalFileRuntime() {
    return typeof window !== 'undefined' &&
        window.location &&
        window.location.protocol === 'file:';
}

function canProgrammaticallyNavigateLocalRuntime() {
    if (typeof window === 'undefined') {
        return false;
    }

    try {
        return window.top === window.self;
    } catch (error) {
        return false;
    }
}

function getPreferredServerLang() {
    try {
        const i18nLang = window.GSAI18n && typeof window.GSAI18n.getCurrentLang === 'function'
            ? window.GSAI18n.getCurrentLang()
            : '';
        if (String(i18nLang || '').toLowerCase().startsWith('ro')) {
            return 'ro';
        }

        const storedLang = localStorage.getItem('gsa_lang') || '';
        if (String(storedLang || '').toLowerCase().startsWith('ro')) {
            return 'ro';
        }
    } catch (error) {
        // Ignore storage access issues and continue with document/browser language.
    }

    const htmlLang = document && document.documentElement
        ? String(document.documentElement.lang || '')
        : '';
    if (htmlLang.toLowerCase().startsWith('ro')) {
        return 'ro';
    }

    return String(navigator.language || '').toLowerCase().startsWith('ro') ? 'ro' : 'en';
}

function buildLocalServerRoute(routeKind) {
    const normalizedRoute = routeKind === 'app' ? 'app' : 'login';
    return `http://127.0.0.1:8000/${getPreferredServerLang()}/${normalizedRoute}`;
}

async function canReachLocalServer(timeoutMs = 1500) {
    if (isLocalFileRuntime()) {
        return false;
    }

    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

    try {
        const response = await fetch('/api/health', {
            cache: 'no-store',
            signal: controller ? controller.signal : undefined
        });
        return response.ok;
    } catch (error) {
        return false;
    } finally {
        if (timer) {
            clearTimeout(timer);
        }
    }
}

async function maybeRedirectFileRuntimeToServer(routeKind) {
    if (!isLocalFileRuntime()) {
        return false;
    }

    if (!canProgrammaticallyNavigateLocalRuntime()) {
        return false;
    }

    // File URLs are isolated origins in Chromium, so programmatic redirects from
    // a local file can still trigger unsafe frame navigation warnings. Prefer a
    // user click via the manual navigation screen/link instead.
    return false;
}

function normalizeLocalFileHref(href) {
    return String(href || '').split('#')[0];
}

function resolveRuntimeNavigationHref(target) {
    if (typeof window === 'undefined' || !window.location) {
        return '';
    }

    try {
        return new URL(String(target || ''), window.location.href).href;
    } catch (error) {
        return '';
    }
}

function isUnsafeLocalFileSelfNavigation(target) {
    if (!isLocalFileRuntime()) {
        return false;
    }

    const resolvedHref = resolveRuntimeNavigationHref(target);
    if (!resolvedHref || !resolvedHref.startsWith('file:')) {
        return false;
    }

    return normalizeLocalFileHref(resolvedHref) === normalizeLocalFileHref(window.location.href);
}

function installLocalFileNavigationGuard() {
    if (!isLocalFileRuntime() || window.__GSA_LOCAL_FILE_NAV_GUARD__) {
        return;
    }

    window.__GSA_LOCAL_FILE_NAV_GUARD__ = true;

    document.addEventListener('click', event => {
        const anchor = event.target instanceof Element
            ? event.target.closest('a[href]')
            : null;
        if (!anchor) return;

        const href = anchor.getAttribute('href') || '';
        if (!href || href.startsWith('#') || href.startsWith('javascript:')) {
            return;
        }

        if (!isUnsafeLocalFileSelfNavigation(href)) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();
        console.warn('Blocked unsafe local file self-navigation:', href);
    }, true);

    document.addEventListener('submit', event => {
        const form = event.target instanceof HTMLFormElement ? event.target : null;
        if (!form) return;

        const action = form.getAttribute('action') || window.location.href;
        if (!isUnsafeLocalFileSelfNavigation(action)) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();
        console.warn('Blocked unsafe local file form navigation:', action);
    }, true);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installLocalFileNavigationGuard, { once: true });
} else {
    installLocalFileNavigationGuard();
}

function buildRuntimeUrl(fileName) {
    if (isLocalFileRuntime()) {
        const normalizedName = String(fileName || '').toLowerCase();
        return buildLocalServerRoute(normalizedName.includes('login') ? 'login' : 'app');
    }

    return `${getRuntimeBaseUrl()}/${fileName}`;
}

function buildApiUrl(pathname) {
    const normalized = String(pathname || '').startsWith('/')
        ? String(pathname || '')
        : `/${String(pathname || '')}`;
    if (isLocalFileRuntime()) {
        return `http://127.0.0.1:8000${normalized}`;
    }
    return `${getRuntimeBaseUrl()}${normalized}`;
}

function getApiSessionToken() {
    try {
        const raw = localStorage.getItem('auth_session') || localStorage.getItem('gsaSessions');
        if (!raw) return '';
        const session = JSON.parse(raw);
        return session && session.token ? String(session.token) : '';
    } catch (error) {
        return '';
    }
}

function buildApiRequestHeaders(extraHeaders = {}) {
    const headers = { ...extraHeaders };
    const token = getApiSessionToken();
    if (token && !headers.Authorization) {
        headers.Authorization = `Bearer ${token}`;
    }
    return headers;
}

const sorobanSourceState = {
    loaded: false,
    loadingPromise: null,
    categories: {},
    totals: {},
    sources: [],
    generatedAt: null,
    error: null
};
const sorobanAnswerDiversityState = {
    recentByKey: Object.create(null)
};
const sorobanVariantDiversityState = {
    recentByType: Object.create(null)
};

function getSorobanShared() {
    return typeof window !== 'undefined' ? (window.SorobanShared || null) : null;
}

function getRandomListItem(items) {
    if (!Array.isArray(items) || items.length === 0) return null;
    return items[Math.floor(Math.random() * items.length)] || null;
}

function isSorobanType(type) {
    return typeof type === 'string' && type.startsWith('soroban-');
}

function getSorobanAnswerDiversityKey(type, digits, rows) {
    return `${String(type || 'unknown')}|${Number(digits) || 0}|${Number(rows) || 0}`;
}

function getRecentSorobanAnswers(type, digits, rows) {
    const key = getSorobanAnswerDiversityKey(type, digits, rows);
    return Array.isArray(sorobanAnswerDiversityState.recentByKey[key])
        ? sorobanAnswerDiversityState.recentByKey[key].slice()
        : [];
}

function rememberSorobanAnswer(type, digits, rows, answer) {
    const key = getSorobanAnswerDiversityKey(type, digits, rows);
    const bucket = Array.isArray(sorobanAnswerDiversityState.recentByKey[key])
        ? sorobanAnswerDiversityState.recentByKey[key]
        : [];
    bucket.push(answer);
    while (bucket.length > 8) {
        bucket.shift();
    }
    sorobanAnswerDiversityState.recentByKey[key] = bucket;
}

function shouldAvoidSorobanAnswer(answer, type, digits, rows, options = {}, attempt = 0) {
    if (!isSorobanType(type)) return false;

    const recentAnswers = getRecentSorobanAnswers(type, digits, rows);
    const avoidAnswers = options && options.avoidAnswers instanceof Set
        ? options.avoidAnswers
        : null;

    if (avoidAnswers && avoidAnswers.has(answer) && attempt < 500) {
        return true;
    }

    if (recentAnswers.length && recentAnswers[recentAnswers.length - 1] === answer && attempt < 250) {
        return true;
    }

    if (recentAnswers.includes(answer) && attempt < 120) {
        return true;
    }

    return false;
}

function recordSorobanAnswerUsage(question, type, digits, rows, options = {}) {
    if (!question || !isSorobanType(type)) return;

    rememberSorobanAnswer(type, digits, rows, question.answer);
    if (options && options.avoidAnswers instanceof Set) {
        options.avoidAnswers.add(question.answer);
    }
}

function getSorobanVariantTypes(type) {
    switch (type) {
        case 'soroban-small':
            return ['soroban-small-plus', 'soroban-small-minus'];
        case 'soroban-big':
            return ['soroban-big-plus', 'soroban-big-minus'];
        case 'soroban-combo':
            return ['soroban-combo-plus', 'soroban-combo-minus'];
        case 'soroban-combined-plus':
            return ['soroban-small-plus', 'soroban-big-plus', 'soroban-combo-plus'];
        case 'soroban-combined-minus':
            return ['soroban-small-minus', 'soroban-big-minus', 'soroban-combo-minus'];
        case 'soroban-mixed':
            return [
                'soroban-small-plus',
                'soroban-small-minus',
                'soroban-big-plus',
                'soroban-big-minus',
                'soroban-combo-plus',
                'soroban-combo-minus'
            ];
        default:
            return [type];
    }
}

function getRecentSorobanVariants(type) {
    return Array.isArray(sorobanVariantDiversityState.recentByType[type])
        ? sorobanVariantDiversityState.recentByType[type].slice()
        : [];
}

function rememberSorobanVariantType(type, variantType) {
    if (!isSorobanType(type) || !variantType) return;

    const bucket = Array.isArray(sorobanVariantDiversityState.recentByType[type])
        ? sorobanVariantDiversityState.recentByType[type]
        : [];
    bucket.push(variantType);
    while (bucket.length > 8) {
        bucket.shift();
    }
    sorobanVariantDiversityState.recentByType[type] = bucket;
}

function chooseSorobanVariantType(type) {
    const variants = getSorobanVariantTypes(type);
    if (variants.length <= 1) return type;

    const recent = getRecentSorobanVariants(type);
    const counts = Object.create(null);
    variants.forEach(variant => {
        counts[variant] = 0;
    });
    recent.forEach(variant => {
        if (Object.prototype.hasOwnProperty.call(counts, variant)) {
            counts[variant] += 1;
        }
    });

    const minCount = Math.min(...variants.map(variant => counts[variant] || 0));
    let candidates = variants.filter(variant => (counts[variant] || 0) === minCount);
    const lastUsed = recent.length ? recent[recent.length - 1] : null;

    if (lastUsed && candidates.length > 1 && candidates.includes(lastUsed)) {
        const withoutLast = candidates.filter(variant => variant !== lastUsed);
        if (withoutLast.length) {
            candidates = withoutLast;
        }
    }

    return getRandomListItem(candidates) || variants[0] || type;
}

function buildSorobanFillerCandidates(type, plusMoves, minusMoves, preferredDirection) {
    const weighted = [];
    const pushWeighted = (value, weight) => {
        for (let index = 0; index < weight; index += 1) {
            weighted.push(value);
        }
    };

    const allowPlus = type !== 'soroban-direct-minus';
    const allowMinus = type !== 'soroban-direct-plus';

    if (allowPlus) {
        plusMoves.forEach(value => pushWeighted(value, preferredDirection === 'plus' ? 4 : 2));
    }

    if (allowMinus) {
        minusMoves.forEach(value => pushWeighted(-value, preferredDirection === 'minus' ? 4 : 2));
    }

    return weighted;
}

function buildExactDigitSorobanCandidates(currentTotal, digits, type, preferredDirection, maxValue) {
    const weighted = [];
    const pushWeighted = (value, weight) => {
        for (let index = 0; index < weight; index += 1) {
            weighted.push(value);
        }
    };

    const allowPlus = type !== 'soroban-direct-minus';
    const allowMinus = type !== 'soroban-direct-plus';
    const preferredWeight = 4;
    const baseWeight = 2;

    if (allowPlus) {
        for (let attempt = 0; attempt < 18; attempt += 1) {
            const candidate = buildStrictDirectOperandWithOptions(currentTotal, digits, 'plus', { exactDigits: true });
            if (!candidate) continue;
            const nextTotal = currentTotal + candidate;
            if (nextTotal < 0 || nextTotal > maxValue) continue;
            pushWeighted(candidate, preferredDirection === 'plus' ? preferredWeight : baseWeight);
        }
    }

    if (allowMinus) {
        for (let attempt = 0; attempt < 18; attempt += 1) {
            const candidate = buildStrictDirectOperandWithOptions(currentTotal, digits, 'minus', { exactDigits: true });
            if (!candidate) continue;
            const nextTotal = currentTotal + candidate;
            if (nextTotal < 0 || nextTotal > maxValue) continue;
            pushWeighted(candidate, preferredDirection === 'minus' ? preferredWeight : baseWeight);
        }
    }

    return weighted;
}

function getBidirectionalFamilyVariantTypes(type) {
    switch (type) {
        case 'soroban-small':
            return { plusType: 'soroban-small-plus', minusType: 'soroban-small-minus' };
        case 'soroban-big':
            return { plusType: 'soroban-big-plus', minusType: 'soroban-big-minus' };
        case 'soroban-combo':
            return { plusType: 'soroban-combo-plus', minusType: 'soroban-combo-minus' };
        default:
            return null;
    }
}

function getFormulaStepCandidates(currentTotal, pairPool, maxValue) {
    const onesDigit = Math.abs(currentTotal) % 10;
    return (Array.isArray(pairPool) ? pairPool : []).filter(pair => {
        if (!Array.isArray(pair) || pair.length < 2) return false;
        const [startDigit, delta] = pair;
        const nextTotal = currentTotal + delta;
        return startDigit === onesDigit && nextTotal >= 0 && nextTotal <= maxValue;
    });
}

function getCategoryFormulaDeltas(currentTotal, targetCategory, maxValue, sorobanShared) {
    const deltas = [];
    for (let delta = -9; delta <= 9; delta += 1) {
        if (delta === 0) continue;
        const nextTotal = currentTotal + delta;
        if (nextTotal < 0 || nextTotal > maxValue) continue;
        const report = sorobanShared.classifyStep(currentTotal, delta);
        if (!report.valid) continue;
        if (!Array.isArray(report.categories) || report.categories.length === 0) continue;
        if (report.categories.every(category => category === targetCategory)) {
            deltas.push(delta);
        }
    }
    return deltas;
}

function extendSorobanSequenceWithBalancedMoves(sequence, rows, type, maxValue = 99) {
    const sorobanShared = getSorobanShared();
    if (!sorobanShared) return null;

    const nums = sequence.slice();
    let runningTotal = nums.reduce((total, value) => total + value, 0);

    while (nums.length < rows) {
        const onesDigit = Math.abs(runningTotal) % 10;
        const plusMoves = sorobanShared.getDirectAdditions(onesDigit)
            .filter(value => runningTotal + value <= maxValue)
            .map(value => value);
        const minusMoves = sorobanShared.getDirectSubtractions(onesDigit)
            .filter(value => runningTotal - value >= 0)
            .map(value => value);

        let candidates = buildSorobanFillerCandidates(type, plusMoves, minusMoves, 'both');
        const rowsRemaining = rows - nums.length;
        if (rowsRemaining > 1) {
            const interiorCandidates = candidates.filter(delta => {
                const nextTotal = runningTotal + delta;
                return nextTotal > 0 && nextTotal < maxValue;
            });
            if (interiorCandidates.length) {
                candidates = interiorCandidates;
            }
        }

        if (!candidates.length) {
            return null;
        }

        const nextValue = getRandomListItem(candidates);
        nums.push(nextValue);
        runningTotal += nextValue;
    }

    return nums;
}

function generateBidirectionalFamilySorobanQuestion(type, rows, digits) {
    const variants = getBidirectionalFamilyVariantTypes(type);
    const sorobanShared = getSorobanShared();
    if (!variants || rows < 3 || !sorobanShared) return null;

    const plusCategory = sorobanShared.getSourceCategoriesForType(variants.plusType)[0];
    const minusCategory = sorobanShared.getSourceCategoriesForType(variants.minusType)[0];
    if (!plusCategory || !minusCategory) return null;
    const maxValue = 99;
    const startValueMax = 9;

    for (let attempt = 0; attempt < 320; attempt += 1) {
        const startWithPlus = Math.random() > 0.5;
        const firstCategory = startWithPlus ? plusCategory : minusCategory;
        const secondCategory = startWithPlus ? minusCategory : plusCategory;
        // Keep the base question single-digit and only scale it later via wrapToDigits.
        const startValue = Math.floor(Math.random() * startValueMax) + 1;

        const firstDeltas = getCategoryFormulaDeltas(startValue, firstCategory, maxValue, sorobanShared);
        if (!firstDeltas.length) continue;

        const firstDelta = getRandomListItem(firstDeltas);
        const nums = [startValue, firstDelta];
        let runningTotal = nums[0] + nums[1];
        if (runningTotal < 0 || runningTotal > maxValue) continue;

        const secondDeltas = getCategoryFormulaDeltas(runningTotal, secondCategory, maxValue, sorobanShared);
        if (!secondDeltas.length) continue;

        const secondDelta = getRandomListItem(secondDeltas);
        nums.push(secondDelta);
        runningTotal += secondDelta;
        if (runningTotal < 0 || runningTotal > maxValue) continue;

        const extendedNums = rows > 3
            ? extendSorobanSequenceWithBalancedMoves(nums, rows, type, maxValue)
            : nums.slice();
        if (!Array.isArray(extendedNums) || extendedNums.length !== rows) continue;

        const question = sorobanShared.createQuestionFromSequence(extendedNums);
        if (validateSorobanQuestion(question, type)) {
            return digits > 1 ? wrapToDigits(question, digits) : question;
        }
    }

    return null;
}

function getEmbeddedSorobanSourceCatalog() {
    if (typeof window === 'undefined') return null;
    return window.__EMBEDDED_SOROBAN_SOURCES__ || null;
}

function applySorobanSourcePayload(payload) {
    sorobanSourceState.loaded = true;
    sorobanSourceState.categories = payload?.categories || {};
    sorobanSourceState.totals = payload?.totals || {};
    sorobanSourceState.sources = payload?.sources || [];
    sorobanSourceState.generatedAt = payload?.generatedAt || null;
    sorobanSourceState.error = null;
    return sorobanSourceState;
}

async function loadSorobanSourceCatalog(force = false) {
    if (sorobanSourceState.loaded && !force) {
        return sorobanSourceState;
    }

    if (sorobanSourceState.loadingPromise && !force) {
        return sorobanSourceState.loadingPromise;
    }

    const requestPath = force ? '/api/soroban-sources/refresh' : '/api/soroban-sources';
    const requestInit = force
        ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }
        : { method: 'GET' };

    sorobanSourceState.loadingPromise = (async () => {
        try {
            if (!force) {
                const embeddedPayload = getEmbeddedSorobanSourceCatalog();
                if (embeddedPayload) {
                    return applySorobanSourcePayload(embeddedPayload);
                }
            }

            if (isLocalFileRuntime()) {
                sorobanSourceState.error = 'Embedded soroban sources unavailable in file mode';
                console.warn('Embedded soroban sources unavailable in file mode; using formula engine only.');
                return sorobanSourceState;
            }

            const response = await fetch(buildApiUrl(requestPath), {
                ...requestInit,
                headers: buildApiRequestHeaders(requestInit.headers || {}),
                cache: 'no-store'
            });

            if (!response.ok) {
                throw new Error(`Soroban source request failed (${response.status})`);
            }

            const payload = await response.json();
            applySorobanSourcePayload(payload);
        } catch (error) {
            sorobanSourceState.error = error.message || 'Unable to load soroban sources';
            console.warn('Falling back to formula engine only for soroban sources:', error);
        } finally {
            sorobanSourceState.loadingPromise = null;
        }

        return sorobanSourceState;
    })();

    return sorobanSourceState.loadingPromise;
}

function getSourceRecordsForType(type, digits) {
    const sorobanShared = getSorobanShared();
    if (!sorobanShared || !sorobanSourceState.loaded) return [];

    const categories = sorobanShared.getSourceCategoriesForType(type);
    const candidates = [];
    categories.forEach(category => {
        const records = Array.isArray(sorobanSourceState.categories?.[category])
            ? sorobanSourceState.categories[category]
            : [];
        records.forEach(record => {
            const sequence = Array.isArray(record?.sequence) ? record.sequence : [];
            if (record && record.digitCount === digits && sequenceMatchesSelectedSorobanDigits(sequence, digits)) {
                candidates.push(record);
            }
        });
    });

    return candidates;
}

function getPreferredSorobanDirection(type, report) {
    if (type === 'soroban-direct-plus' || type === 'soroban-small-plus' || type === 'soroban-big-plus' || type === 'soroban-combo-plus' || type === 'soroban-combined-plus') {
        return 'plus';
    }

    if (type === 'soroban-direct-minus' || type === 'soroban-small-minus' || type === 'soroban-big-minus' || type === 'soroban-combo-minus' || type === 'soroban-combined-minus') {
        return 'minus';
    }

    return report?.direction === 'minus' ? 'minus' : 'plus';
}

function extendSorobanSequenceWithDirectMoves(sequence, rows, type, digits) {
    const sorobanShared = getSorobanShared();
    if (!sorobanShared) return null;

    const report = sorobanShared.classifySequence(sequence);
    if (!report.valid) return null;

    const nums = sequence.slice();
    const maxValue = Math.pow(10, digits) - 1;
    const preferredDirection = getPreferredSorobanDirection(type, report);
    let runningTotal = report.answer;

    while (nums.length < rows) {
        let candidates = [];
        if (digits > 1) {
            candidates = buildExactDigitSorobanCandidates(runningTotal, digits, type, preferredDirection, maxValue);
        } else {
            const onesDigit = Math.abs(runningTotal) % 10;
            const plusMoves = sorobanShared.getDirectAdditions(onesDigit)
                .filter(value => runningTotal + value <= maxValue)
                .map(value => value);
            const minusMoves = sorobanShared.getDirectSubtractions(onesDigit)
                .filter(value => runningTotal - value >= 0)
                .map(value => -value);

            candidates = buildSorobanFillerCandidates(type, plusMoves, minusMoves.map(value => Math.abs(value)), preferredDirection);
        }

        const rowsRemaining = rows - nums.length;
        if (rowsRemaining > 1) {
            const interiorCandidates = candidates.filter(delta => {
                const nextTotal = runningTotal + delta;
                return nextTotal > 0 && nextTotal < maxValue;
            });
            if (interiorCandidates.length) {
                candidates = interiorCandidates;
            }
        }

        if (!candidates.length) {
            return null;
        }

        const nextValue = getRandomListItem(candidates);
        nums.push(nextValue);
        runningTotal += nextValue;
    }

    return nums;
}

function buildSourceDrivenSorobanQuestion(type, rows, digits, options = {}) {
    const sorobanShared = getSorobanShared();
    if (!sorobanShared) return null;

    const records = getSourceRecordsForType(type, digits);
    if (!records.length) return null;

    const preferredRecords = records.filter(record => !shouldAvoidSorobanAnswer(record.answer, type, digits, rows, options, 0));
    const candidateRecords = preferredRecords.length ? preferredRecords : records;

    for (let attempt = 0; attempt < 40; attempt += 1) {
        const record = getRandomListItem(candidateRecords);
        if (!record) return null;

        let nums = Array.isArray(record.sequence) ? record.sequence.slice() : [];
        if (nums.length < 2) continue;

        if (nums.length > rows) {
            nums = nums.slice(0, rows);
        } else if (nums.length < rows) {
            nums = extendSorobanSequenceWithDirectMoves(nums, rows, type, digits);
        }

        if (!Array.isArray(nums) || nums.length !== rows) continue;

        const question = sorobanShared.createQuestionFromSequence(nums);
        const validation = sorobanShared.validateQuestionAgainstType(question, type);
        if (validation.valid && sequenceMatchesSelectedSorobanDigits(question.sequence, digits) && !shouldAvoidSorobanAnswer(question.answer, type, digits, rows, options, attempt)) {
            return question;
        }
    }

    return null;
}

function validateSorobanQuestion(question, type) {
    const sorobanShared = getSorobanShared();
    if (!sorobanShared) return true;
    return sorobanShared.validateQuestionAgainstType(question, type).valid;
}

const APP_LOADER_MIN_DURATION = 3000;
let appLoaderStartedAt = 0;
let appLoaderHideTimer = null;
let appLoaderSoundLoopTimer = null;
let appLoaderSoundStepTimers = [];
let appLoaderAudioPrimed = false;

function openPrintWindowWithContent(title, bodyHtml) {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
        throw new Error('Unable to open print window');
    }

    const headMarkup = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
        .map((node) => node.outerHTML)
        .join('\n');

    printWindow.document.open();
    printWindow.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title || 'GSA Sample Paper'}</title>
    ${headMarkup}
    <style>
        html, body {
            margin: 0;
            padding: 0;
            background: #ffffff;
        }
        body.sample-paper-exporting {
            min-height: 100vh;
            background: #ffffff;
        }
        .sample-paper-print-shell {
            padding: 16px;
            background: #ffffff;
        }
        @page {
            size: A4 portrait;
            margin: 10mm;
        }
    </style>
</head>
<body class="sample-paper-exporting">
    <div class="sample-paper-print-shell">${bodyHtml}</div>
    <script>
        window.addEventListener('load', function () {
            setTimeout(function () {
                window.print();
            }, 250);
        });
    <\/script>
</body>
</html>`);
    printWindow.document.close();
}

function createAppLoaderMarkup() {
    const rods = Array.from({ length: 7 }, () => `
        <div class="soroban-rod">
            <span class="soroban-rod-line"></span>
            <span class="soroban-bead soroban-bead-heaven"></span>
            <span class="soroban-bead soroban-bead-earth-1"></span>
            <span class="soroban-bead soroban-bead-earth-2"></span>
            <span class="soroban-bead soroban-bead-earth-3"></span>
            <span class="soroban-bead soroban-bead-earth-4"></span>
        </div>
    `).join('');

    return `
        <div class="app-loader-panel">
            <span class="app-loader-badge">Soroban Loading</span>
            <div class="soroban-loader" aria-hidden="true">
                <div class="soroban-loader-frame">
                    <div class="soroban-loader-beam"></div>
                    <div class="soroban-loader-rods">${rods}</div>
        </div>
            </div>
            <h2 class="app-loader-title">Loading Mastery Platform</h2>
            <p id="app-loader-text">Preparing your Japanese abacus workspace...</p>
        </div>
    `;
}

function ensureAppLoader() {
    if (typeof document === 'undefined' || !document.body) {
        return null;
    }

    let loader = document.getElementById('app-loader');
    if (!loader) {
        loader = document.createElement('div');
        loader.id = 'app-loader';
        loader.className = 'app-loader-screen';
        loader.setAttribute('role', 'status');
        loader.setAttribute('aria-live', 'polite');
        loader.setAttribute('aria-label', 'Loading application');
        loader.innerHTML = createAppLoaderMarkup();
        document.body.insertBefore(loader, document.body.firstChild);
    }

    return loader;
}

function setAppLoaderMessage(message) {
    const label = document.getElementById('app-loader-text');
    if (label && message) {
        label.textContent = message;
    }
}

function isAppLoaderVisible() {
    const loader = document.getElementById('app-loader');
    return !!(loader && !loader.classList.contains('hidden') && !loader.classList.contains('is-hiding'));
}

function clearAppLoaderSoundTimers() {
    if (appLoaderSoundLoopTimer) {
        clearTimeout(appLoaderSoundLoopTimer);
        appLoaderSoundLoopTimer = null;
    }

    appLoaderSoundStepTimers.forEach((timerId) => clearTimeout(timerId));
    appLoaderSoundStepTimers = [];
}

function startAppLoaderSoundLoop() {
    if (!isAppLoaderVisible() || !appLoaderAudioPrimed || !SoundManager.ctx || SoundManager.ctx.state !== 'running') {
        return;
    }
    clearAppLoaderSoundTimers();

    const playCycle = () => {
        if (!isAppLoaderVisible()) {
            clearAppLoaderSoundTimers();
            return;
        }

        SoundManager.play('abacus-tick');
        appLoaderSoundStepTimers.push(window.setTimeout(() => SoundManager.play('abacus-tick-soft'), 180));
        appLoaderSoundStepTimers.push(window.setTimeout(() => SoundManager.play('abacus-tick'), 360));
        appLoaderSoundStepTimers.push(window.setTimeout(() => SoundManager.play('abacus-tick-soft'), 560));

        appLoaderSoundLoopTimer = window.setTimeout(() => {
            appLoaderSoundLoopTimer = null;
            appLoaderSoundStepTimers = [];
            playCycle();
        }, 1080);
    };

    playCycle();
}

function stopAppLoaderSoundLoop() {
    clearAppLoaderSoundTimers();
}

function primeAppLoaderSound() {
    appLoaderAudioPrimed = true;
    SoundManager.init();
    if (SoundManager.ctx && SoundManager.ctx.state === 'suspended') {
        SoundManager.ctx.resume().catch(() => { });
    }

    if (!isAppLoaderVisible()) {
        return;
    }

    stopAppLoaderSoundLoop();
    SoundManager.play('abacus-tick');
    appLoaderSoundStepTimers.push(window.setTimeout(() => SoundManager.play('abacus-tick-soft'), 160));
    appLoaderSoundStepTimers.push(window.setTimeout(() => {
        appLoaderSoundStepTimers = [];
        startAppLoaderSoundLoop();
    }, 340));
}

document.addEventListener('pointerdown', primeAppLoaderSound, { passive: true });
document.addEventListener('keydown', primeAppLoaderSound);

function showAppLoader(message = 'Preparing your Japanese abacus workspace...') {
    const loader = ensureAppLoader();
    if (!loader) {
        return;
    }

    if (appLoaderHideTimer) {
        clearTimeout(appLoaderHideTimer);
        appLoaderHideTimer = null;
    }

    loader.classList.remove('hidden', 'is-hiding');
    document.body.classList.add('loader-active');
    setAppLoaderMessage(message);
    appLoaderStartedAt = Date.now();
    startAppLoaderSoundLoop();
}

function hideAppLoader(minimumDuration = APP_LOADER_MIN_DURATION) {
    const loader = document.getElementById('app-loader');
    if (!loader) {
        return;
    }

    const elapsed = appLoaderStartedAt ? Date.now() - appLoaderStartedAt : minimumDuration;
    const wait = Math.max(0, minimumDuration - elapsed);

    if (appLoaderHideTimer) {
        clearTimeout(appLoaderHideTimer);
    }

    appLoaderHideTimer = window.setTimeout(() => {
        stopAppLoaderSoundLoop();
        loader.classList.add('is-hiding');
        window.setTimeout(() => {
            loader.classList.add('hidden');
            document.body.classList.remove('loader-active');
        }, 450);
    }, wait);
}

window.showAppLoader = showAppLoader;
window.hideAppLoader = hideAppLoader;

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[char]));
}

function normalizeUserRole(role) {
    const value = String(role || 'STUDENT').toUpperCase();
    const retiredRole = ['CO', 'OPERATOR'].join('_');
    if (value === retiredRole) return 'STUDENT';
    return ['OPERATOR', 'TEACHER', 'STUDENT'].includes(value) ? value : 'STUDENT';
}

const PRIMARY_OPERATOR_EMAIL = 'gsaeducationalcouncil@gmail.com';
const LEGACY_PRIMARY_OPERATOR_EMAIL = 'gsaeducationcouncil@gmail.com';

function normalizeKnownAccountIdentifier(value) {
    const rawValue = String(value || '').trim();
    if (!rawValue) return '';

    const lowered = rawValue.toLowerCase();
    if (lowered === LEGACY_PRIMARY_OPERATOR_EMAIL) {
        return PRIMARY_OPERATOR_EMAIL;
    }

    return rawValue;
}

function getKnownAccountIdentifierSet(...values) {
    const set = new Set();
    values.forEach(value => {
        const normalized = normalizeKnownAccountIdentifier(value);
        if (!normalized) return;
        set.add(normalized);
        set.add(normalized.toLowerCase());
    });
    return set;
}

function normalizeStoredUsers() {
    const localUsers = JSON.parse(localStorage.getItem('gsaUsers') || '[]');
    const serverUsers = JSON.parse(localStorage.getItem('auth_users') || '[]');
    const combinedUsers = [];
    const seenIdentifiers = new Set();
    const registerUser = (user) => {
        if (!user || typeof user !== 'object') return;
        const normalizedId = normalizeKnownAccountIdentifier(user.id);
        const normalizedEmail = normalizeKnownAccountIdentifier(user.email);
        const identityKey = normalizedEmail || normalizedId;
        if (!identityKey || seenIdentifiers.has(identityKey)) return;
        seenIdentifiers.add(identityKey);
        combinedUsers.push(user);
    };

    serverUsers.forEach(registerUser);
    localUsers.forEach(registerUser);

    const users = combinedUsers;
    let changed = false;
    let primaryOperatorAssigned = false;
    const normalizedUsers = [];

    users.forEach(user => {
        const safeUser = user && typeof user === 'object' ? user : {};
        const role = normalizeUserRole(safeUser.role);
        const status = safeUser.accountStatus || safeUser.status || 'ACTIVE';
        const normalizedUserId = normalizeKnownAccountIdentifier(safeUser.id);
        const normalizedUserEmail = normalizeKnownAccountIdentifier(safeUser.email);
        const isPrimaryOperator = normalizedUserId === PRIMARY_OPERATOR_EMAIL || normalizedUserEmail === PRIMARY_OPERATOR_EMAIL;
        const mergedPermissions = {
            ...getRoleDefaultPermissions(role),
            ...(safeUser.uiPermissions && typeof safeUser.uiPermissions === 'object' ? safeUser.uiPermissions : {})
        };

        if (
            role !== safeUser.role
            || status !== safeUser.status
            || status !== safeUser.accountStatus
            || JSON.stringify(safeUser.uiPermissions || {}) !== JSON.stringify(mergedPermissions)
        ) {
            changed = true;
        }

        if (isPrimaryOperator) {
            if (!primaryOperatorAssigned) {
                const normalizedOperatorName = sanitizeStudentDisplayName(safeUser.fullName) || PRIMARY_OPERATOR_EMAIL;
                primaryOperatorAssigned = true;
                normalizedUsers.push({
                    ...safeUser,
                    id: PRIMARY_OPERATOR_EMAIL,
                    email: PRIMARY_OPERATOR_EMAIL,
                    fullName: normalizedOperatorName,
                    role: 'OPERATOR',
                    status,
                    accountStatus: status,
                    uiPermissions: {
                        ...getRoleDefaultPermissions('OPERATOR'),
                        ...(safeUser.uiPermissions && typeof safeUser.uiPermissions === 'object' ? safeUser.uiPermissions : {})
                    }
                });

                if (safeUser.id !== PRIMARY_OPERATOR_EMAIL || safeUser.email !== PRIMARY_OPERATOR_EMAIL || safeUser.fullName !== normalizedOperatorName || role !== 'OPERATOR') {
                    changed = true;
                }

                return;
            }

            changed = true;
            return;
        }

        normalizedUsers.push({
            ...safeUser,
            role,
            status,
            accountStatus: status,
            uiPermissions: mergedPermissions
        });
    });

    if (changed) {
        localStorage.setItem('gsaUsers', JSON.stringify(normalizedUsers));
    }

    return normalizedUsers;
}

async function resolveCurrentSession() {
    if (typeof window !== 'undefined' && window.__authInitPromise && typeof window.__authInitPromise.then === 'function') {
        await window.__authInitPromise;
    }

    if (typeof SessionManager === 'undefined') {
        console.error('Auth system is unavailable. Redirecting to login.');
        return null;
    }

    if (typeof SessionManager.validateAndRestoreSessionAsync === 'function') {
        return await SessionManager.validateAndRestoreSessionAsync();
    }

    if (typeof SessionManager.validateAndRestoreSession === 'function') {
        return SessionManager.validateAndRestoreSession();
    }

    if (typeof SessionManager.getActiveSession === 'function') {
        return SessionManager.getActiveSession();
    }

    return null;
}

function renderFileModeNavigationScreen(options = {}) {
    if (typeof document === 'undefined' || !document.body) {
        return;
    }

    const title = options.title || 'Open Login Page';
    const message = options.message || 'Automatic page-to-page redirects are blocked when the app is opened directly from local files.';
    const buttonLabel = options.buttonLabel || 'Open Login';
    const targetUrl = options.targetUrl || buildRuntimeUrl('login.html');

    stopAppLoaderSoundLoop();
    if (appLoaderHideTimer) {
        clearTimeout(appLoaderHideTimer);
        appLoaderHideTimer = null;
    }

    document.body.classList.remove('loader-active');
    document.body.innerHTML = `
        <main style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:linear-gradient(135deg,#eff6ff 0%,#f8fafc 100%);font-family:'Outfit',sans-serif;">
            <section style="width:min(520px,100%);background:#ffffff;border:1px solid rgba(37,99,235,0.12);border-radius:24px;box-shadow:0 24px 60px rgba(15,23,42,0.12);padding:32px;text-align:center;">
                <div style="width:64px;height:64px;border-radius:20px;margin:0 auto 18px;background:linear-gradient(135deg,#2563eb,#14b8a6);display:flex;align-items:center;justify-content:center;color:#ffffff;font-size:30px;font-weight:800;">G</div>
                <h1 style="margin:0 0 12px;color:#0f172a;font-size:28px;font-weight:800;">${escapeHtml(title)}</h1>
                <p style="margin:0 0 20px;color:#475569;font-size:15px;line-height:1.65;">${escapeHtml(message)}</p>
                <a href="${escapeHtml(targetUrl)}" style="display:inline-flex;align-items:center;justify-content:center;padding:14px 24px;border-radius:14px;background:linear-gradient(135deg,#2563eb,#14b8a6);color:#ffffff;text-decoration:none;font-weight:700;letter-spacing:0.01em;">
                    ${escapeHtml(buttonLabel)}
                </a>
                <p style="margin:16px 0 0;color:#64748b;font-size:12px;line-height:1.5;">
                    File mode keeps each local HTML page in its own security origin, so the app now uses a safe click instead of an automatic redirect.
                </p>
            </section>
        </main>
    `;
}

function redirectToLogin() {
    const targetUrl = buildRuntimeUrl('login.html');
    if (isLocalFileRuntime()) {
        void maybeRedirectFileRuntimeToServer('login').then(redirected => {
            if (redirected) {
                return;
            }

            renderFileModeNavigationScreen({
                title: 'Login Required',
                message: 'The app is opened from local files. Click below to open the local server login page. If it does not load, start the app with launch-app.js or start-server.bat.',
                buttonLabel: 'Open Server Login',
                targetUrl
            });
        });
        return;
    }
    window.location.replace(targetUrl);
}

function handleAppLogout() {
    if (!window.confirm('Are you sure you want to logout?')) {
        return;
    }

    if (typeof SessionManager !== 'undefined' && typeof SessionManager.clearSession === 'function') {
        SessionManager.clearSession();
    }

    redirectToLogin();
}

function renderSidebarSession() {
    const footer = document.querySelector('.sidebar-footer');
    if (!footer) return;

    const currentUser = authState && authState.currentUser ? authState.currentUser : null;
    if (!currentUser || !currentUser.id) {
        footer.innerHTML = '';
        return;
    }

    const userLabel = escapeHtml(currentUser.fullName || currentUser.email || currentUser.id);
    const userEmail = escapeHtml(currentUser.email || currentUser.id);
    const normalizedRole = normalizeUserRole(currentUser.role);
    const roleClass = escapeHtml(normalizedRole.toLowerCase());
    const roleLabel = escapeHtml(normalizedRole.replace(/_/g, ' '));

    footer.innerHTML = `
        <div class="user-widget-sidebar">
            <p>Signed In As</p>
            <strong title="${userEmail}">${userLabel}</strong>
            <span class="badge ${roleClass}" style="margin-top:10px; display:inline-flex; width:max-content;">${roleLabel}</span>
        </div>
        <button id="btn-app-logout" class="btn-logout" type="button">Logout</button>
    `;

    const logoutBtn = document.getElementById('btn-app-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleAppLogout);
    }
}

async function ensureAuthenticated() {
    const session = await resolveCurrentSession();
    if (!session) {
        redirectToLogin();
        return false;
    }

    const normalizedRole = normalizeUserRole(session.role);
    session.role = normalizedRole;
    const canonicalUserId = normalizeKnownAccountIdentifier(session.userId || session.email || 'student');
    const canonicalUserEmail = normalizeKnownAccountIdentifier(session.email || session.userId || '');
    const hydratedDisplayName = await hydrateCurrentUserDisplayName(session, canonicalUserId, canonicalUserEmail);
    const normalizedUsers = normalizeStoredUsers();
    const storedUser = normalizedUsers.find(user => {
        const userKeys = getKnownAccountIdentifierSet(user.id, user.email);
        return userKeys.has(canonicalUserId) || userKeys.has(canonicalUserEmail);
    });
    const effectivePermissions = {
        ...getRoleDefaultPermissions(normalizedRole),
        ...(storedUser?.uiPermissions || session.uiPermissions || {})
    };

    authState.currentUser = {
        id: canonicalUserId,
        email: canonicalUserEmail,
        role: normalizedRole,
        fullName: hydratedDisplayName || canonicalUserEmail || canonicalUserId,
        uiPermissions: effectivePermissions
    };

    renderSidebarSession();
    applyRoleBasedInterface();
    return true;
}

function speak(text, durationMs) {
    if (!window.speechSynthesis) return;
    if (DOM?.settings?.voice && !DOM.settings.voice.checked) return;

    if (!voices.length) {
        safeLoadVoices();
    }

    try {
        window.speechSynthesis.cancel();
        const utterance = buildFastNumberUtterance(text, durationMs, { mode: 'number' });
        if (!utterance) return;
        window.speechSynthesis.speak(utterance);
    } catch (error) {
        console.error('Speech synthesis failed:', error);
    }
}
// --- Error Handling ---
window.onerror = function (msg, url, line, col, error) {
    console.error(`GSA Master Error: ${msg}\nAt: ${url}:${line}:${col}`, error);
    // Simple alert for critical failures in production-like feel
    if (msg.toLowerCase().includes('failed to fetch') || msg.toLowerCase().includes('localstorage')) {
        alert("A temporary system error occurred. Please refresh the page.");
    }
    return false;
};

function clearRetiredLibraryData() {
    localStorage.removeItem('gsaQuizzes');
    sessionStorage.removeItem('analyticsQuizId');
}

// App initialization
window.addEventListener('DOMContentLoaded', async () => {
    console.log('App initializing...');
    showAppLoader();

    try {
        if (window.GSAI18n && window.GSAI18n.ready) {
            await window.GSAI18n.ready;
            window.currentLang = getPreferredAppLang(window.currentLang);
        }

        const authenticated = await ensureAuthenticated();
        if (!authenticated) {
            stopAppLoaderSoundLoop();
            return;
        }

        // Initialize DOM references
        DOM = {
            canvas: {
                flashNumber: document.getElementById('flash-number'),
                expressionDisplay: document.getElementById('expression-display'),
                resultMessage: document.getElementById('result-message'),
                practiceCountToday: document.getElementById('practice-count-today'),
                formulaPanel: document.getElementById('formula-practice-panel'),
                formulaFamily: document.getElementById('formula-practice-family'),
                formulaTitle: document.getElementById('formula-practice-title'),
                formulaEquation: document.getElementById('formula-practice-equation'),
            },
            footer: {
                btnPlay: document.getElementById('btn-play-arena'),
                answerInput: document.getElementById('answer-input-arena'),
                btnCheck: document.getElementById('btn-check-arena'),
                btnSettings: document.getElementById('btn-settings-arena'),
                btnFullscreen: document.getElementById('btn-fullscreen-arena')
            },
            modals: {
                settings: document.getElementById('settings-modal'),
                history: document.getElementById('history-modal'),
                closeSettings: document.getElementById('close-settings'),
                closeHistory: document.getElementById('close-history')
            },
            settings: {
                addsubSec: document.getElementById('settings-addsub'),
                multiplySec: document.getElementById('settings-multiply'),
                divideSec: document.getElementById('settings-divide'),
                proPracticeSec: document.getElementById('settings-pro-practice'),
                levelTypeGroup: document.getElementById('level-type-setting-group'),
                digits: document.getElementById('set-digits'),
                digitsGroup: document.getElementById('digits-setting-group'),
                rows: document.getElementById('set-rows'),
                flash: document.getElementById('set-flash'),
                flashQuestions: document.getElementById('set-flash-questions'),
                flashAnswerModes: document.querySelectorAll('input[name="settings-flash-answer-mode"]'),
                mulMode: document.getElementById('set-mul-mode'),
                mulD1Group: document.getElementById('multiply-d1-setting-group'),
                mulD2Group: document.getElementById('multiply-d2-setting-group'),
                mulPowerDigitsGroup: document.getElementById('multiply-power-digits-setting-group'),
                mulD1: document.getElementById('set-mul-d1'),
                mulD2: document.getElementById('set-mul-d2'),
                mulPowerDigits: document.getElementById('set-mul-power-digits'),
                mulPowerDigitsLabel: document.getElementById('set-mul-power-digits-label'),
                divMode: document.getElementById('set-div-mode'),
                divD1Group: document.getElementById('divide-d1-setting-group'),
                divD2Group: document.getElementById('divide-d2-setting-group'),
                divD1: document.getElementById('set-div-d1'),
                divD2: document.getElementById('set-div-d2'),
                divRootDigitsGroup: document.getElementById('divide-root-digits-setting-group'),
                divRootDigits: document.getElementById('set-div-root-digits'),
                divRootDigitsLabel: document.getElementById('set-div-root-digits-label'),
                proMulD1: document.getElementById('set-pro-mul-d1'),
                proMulD2: document.getElementById('set-pro-mul-d2'),
                proDivD1: document.getElementById('set-pro-div-d1'),
                proDivD2: document.getElementById('set-pro-div-d2'),
                decimalMode: document.getElementById('set-decimal-mode'),
                decimalPlaces: document.getElementById('set-decimal-places'),
                voice: document.getElementById('set-voice'),
                voiceLang: document.getElementById('set-voice-lang'),
                appLang: document.getElementById('set-app-lang'),
                levelType: document.getElementById('set-level-type'),
                displayView: document.getElementById('set-display-view')
            },
            historyList: document.getElementById('history-list'),
            games: {
                dashboard: document.getElementById('games-dashboard'),
                playingCanvas: document.getElementById('playing-game-canvas'),
                container: document.getElementById('game-container'),
                scoreTimer: document.getElementById('game-score-timer'),
                btnFullscreen: document.getElementById('btn-fullscreen-brain-game'),
                btnBack: document.getElementById('btn-back-games-shell'),
                cards: document.querySelectorAll('.game-card'),
                mainCanvas: document.getElementById('main-canvas')
            },
            paper: {
                canvas: document.getElementById('sample-paper-canvas'),
                btnGenerate: document.getElementById('btn-generate-paper'),
                btnPractice: document.getElementById('btn-practice-paper'),
                btnSubmit: document.getElementById('btn-submit-paper'),
                btnShowAnswers: document.getElementById('btn-show-answers'),
                btnPrint: document.getElementById('btn-print-paper'),
                configSection: document.getElementById('paper-config-section'),
                content: document.getElementById('paper-content'),
                status: document.getElementById('sample-paper-practice-status')
            },
            testMode: {
                dashboard: document.getElementById('test-dashboard'),
                btnStartTests: document.querySelectorAll('.btn-start-test')
            },
            leaderboard: {
                dashboard: document.getElementById('leaderboard-dashboard'),
                testSelect: document.getElementById('leaderboard-test-select'),
                tableBody: document.getElementById('leaderboard-table-body')
            },
            nav: {
                items: document.querySelectorAll('.nav-item'),
                title: document.getElementById('current-view-title'),
                btnSettings: document.getElementById('btn-settings-sidebar'),
                btnHistory: document.getElementById('btn-history-sidebar')
            },
            auth: {
                forceLangModal: document.getElementById('lang-force-modal'),
                btnForceEn: document.getElementById('btn-force-en'),
                btnForceRo: document.getElementById('btn-force-ro')
            },
            admin: {
                userManagement: document.getElementById('user-management'),
                userTableBody: document.getElementById('user-table-body'),
                btnAddUser: document.getElementById('btn-add-user'),
                modalAdd: document.getElementById('add-user-modal'),
                closeAdd: document.getElementById('close-add-user'),
                newId: document.getElementById('new-user-id'),
                newPass: document.getElementById('new-user-pass'),
                newRole: document.getElementById('new-user-role'),
                btnSave: document.getElementById('btn-save-user')
            }
        };

        // Initialize event listeners
        initEventListeners();
        ensureLanguageObserver();
        renderSidebarSession();

        // Initialize all components
        clearRetiredLibraryData();
        loadSettings();
        safeLoadVoices();
        loadPracticeHistory();
        renderPracticeCount();
        renderTestTable();
        setAppLoaderMessage('Loading soroban source books...');
        await loadSorobanSourceCatalog();
        // Check if language is set, if not show language selection
        const settings = JSON.parse(localStorage.getItem('gsaSettings') || '{}');

        const initialLang = getPreferredAppLang(settings.lang);

        // Persist the resolved route/runtime language if no preference exists yet
        if (!settings.lang) {
            settings.lang = initialLang;
            localStorage.setItem('gsaSettings', JSON.stringify(settings));
        }

        setAppLoaderMessage('Arranging your soroban dashboard...');
        enterApp();

    } catch (e) {
        console.error('CRITICAL ERROR during DOM initialization:', e);
        stopAppLoaderSoundLoop();
        setAppLoaderMessage('Unable to load the platform. Please refresh the page.');
        alert('Failed to initialize app: ' + e.message);
    }
});

function enterApp() {
    // Force voice loading on user interaction
    if (voices.length === 0) {
        safeLoadVoices();
        // Try speaking silence to wake up the speech engine
        if (window.speechSynthesis) {
            const utterance = new SpeechSynthesisUtterance('');
            window.speechSynthesis.speak(utterance);
        }
    }

    // Ensure app is visible
    const appWrapper = document.querySelector('.app-wrapper');

    if (appWrapper) {
        appWrapper.style.display = 'flex';
        appWrapper.classList.remove('hidden');
    }

    // Apply language from settings
    const settings = JSON.parse(localStorage.getItem('gsaSettings') || '{}');
    const savedLang = getPreferredAppLang(settings.lang);
    setAppLanguage(savedLang, { persist: false, skipPaperRefresh: true });

    // Ensure voice is enabled in settings (for practice mode)
    // Voice checkbox in settings modal controls practice mode voice
    if (DOM.settings.voice) {
        // Always enable voice by default
        DOM.settings.voice.checked = true;
    }

    // Check display view and disable voice if abacus or both is selected
    if (DOM.settings.displayView) {
        const viewMode = DOM.settings.displayView.value;
        if (viewMode === 'abacus' || viewMode === 'both') {
            DOM.settings.voice.checked = false;
            DOM.settings.voice.disabled = true;
        }
    }

    enforceBrainGamesCardOrder();

    // Ensure we're on the practice view
    switchView('main-canvas');
    hideAppLoader();
    maybePromptSharedServerAccessAfterWebAppOpen();
}

function enforceBrainGamesCardOrder() {
    const gamesGrid = document.querySelector('#games-dashboard .games-grid');
    if (!gamesGrid) return;

    const desiredOrder = [
        'abacus-counting',
        'abacus-flash',
        'abacus-compare',
        'ball',
        'memory',
        'stroop',
        'odd',
        'matchsticks',
        'riddles'
    ];

    desiredOrder.forEach((gameKey, index) => {
        const card = gamesGrid.querySelector(`.game-card[data-game="${gameKey}"]`);
        if (!card) return;
        card.style.order = String(index + 1);
        gamesGrid.appendChild(card);
    });
}

function switchView(viewId) {
    const permissions = getEffectiveUIPermissions();
    const allowedViews = {
        'main-canvas': permissions.canViewPracticeMaterials || permissions.canViewDashboard,
        'test-dashboard': permissions.canViewTests,
        'leaderboard-dashboard': permissions.canViewLeaderboard,
        'staff-dashboard': permissions.canViewVideoSection,
        'user-management': permissions.canManageUsers,
        'teacher-analytics': permissions.canViewReports,
        'games-dashboard': permissions.canViewBrainGames,
        'sample-paper-canvas': permissions.canViewSamplePapers
    };

    if (allowedViews[viewId] === false) {
        viewId = getPrimaryVisibleViewId();
    }

    const isLeavingPracticeView = window.currentViewId === 'main-canvas' && viewId !== 'main-canvas';
    if (isLeavingPracticeView && state.isPlaying && !testState.isActive) {
        stopPlay();
    }

    // Hide ALL canvases (including any that might have 'active-canvas' class)
    document.querySelectorAll('.canvas').forEach(c => {
        c.classList.add('hidden');
        c.classList.remove('active-canvas');
    });

    // Show target
    const targetEl = document.getElementById(viewId);
    if (!targetEl) {
        console.warn('[GSA] switchView: no element found for id =', viewId);
        return;
    }
    targetEl.classList.remove('hidden');
    window.currentViewId = viewId;

    [targetEl, document.querySelector('.content-container'), document.scrollingElement || document.documentElement].forEach(el => {
        if (!el) return;
        el.scrollTop = 0;
        el.scrollLeft = 0;
    });

    setPracticeFocusMode(false);
    setBrainGameFocusMode(false);

    // ANIMATION: Trigger staggered animations
    // Remove active from any other staggers
    document.querySelectorAll('.stagger-up').forEach(el => el.classList.remove('active'));

    // Add active to current view's staggers with a tiny delay
    setTimeout(() => {
        const staggers = targetEl.querySelectorAll('.stagger-up');
        staggers.forEach(s => s.classList.add('active'));
    }, 50);

    // Update active nav highlight
    document.querySelectorAll('.nav-item').forEach(btn => {
        if (btn.dataset.view === viewId) {
            btn.classList.add('active');
            const span = btn.querySelector('span');
            const titleEl = document.getElementById('current-view-title');
            if (span && titleEl) {
                titleEl.innerText = span.innerText;
                titleEl.style.display = 'block';
            }
        } else {
            btn.classList.remove('active');
        }
    });

    // Per-view initialization hooks
    if (viewId === 'leaderboard-dashboard') {
        renderLeaderboard();
        // Auto-refresh leaderboard every 10 seconds
        if (window.leaderboardRefreshInterval) {
            clearInterval(window.leaderboardRefreshInterval);
        }
        window.leaderboardRefreshInterval = setInterval(() => {
            if (document.getElementById('leaderboard-dashboard').classList.contains('hidden') === false) {
                renderLeaderboard();
            }
        }, 10000); // Refresh every 10 seconds
    } else {
        // Clear interval when leaving leaderboard
        if (window.leaderboardRefreshInterval) {
            clearInterval(window.leaderboardRefreshInterval);
            window.leaderboardRefreshInterval = null;
        }
    }
    if (viewId === 'sample-paper-canvas') generateSamplePaper();
    if (viewId === 'teacher-analytics') renderTeacherAnalytics();
    if (viewId === 'user-management') renderUserTable();
    if (viewId === 'test-dashboard') renderTestTable();

    // Toggle Practice Stats in Header
    const statsEl = document.getElementById('practice-stats');
    if (statsEl) {
        if (viewId === 'main-canvas') {
            statsEl.classList.remove('hidden');
            renderPracticeCount();

            // Always reset to the dashboard selection view when navigating to Practice via sidebar
            const pDashboard = document.getElementById('practice-dashboard');
            const pArena = document.getElementById('practice-arena');
            if (pDashboard) pDashboard.classList.remove('hidden');
            if (pArena) pArena.classList.add('hidden');
            setArenaSessionState('Ready');
            refreshPracticeExperiencePanels();

            if (state.isPlaying && !testState.isActive) {
                stopPlay();
            }
        } else {
            statsEl.classList.add('hidden');
        }
    }
    // When switching to games-dashboard, always show the list, not the playing canvas
    if (viewId === 'games-dashboard') {
        const playingCanvas = document.getElementById('playing-game-canvas');
        if (playingCanvas) playingCanvas.classList.add('hidden');
        const dashEl = document.getElementById('games-dashboard');
        if (dashEl) dashEl.classList.remove('hidden');
        enforceBrainGamesCardOrder();
    }
}

function renderUserTable() {
    let users = normalizeStoredUsers();
    const manageableUsers = getManageableUsers(users);
    const canManagePermissions = canCurrentUserManagePermissions();
    const currentRole = normalizeUserRole(authState.currentUser?.role);
    let html = '';
    let totalUsers = 0;
    let totalTeachers = 0;
    let totalStudents = 0;
    let usersChanged = false;

    manageableUsers.forEach(u => {
        totalUsers++;
        let role = normalizeUserRole(u.role);
        const status = u.accountStatus || u.status || 'ACTIVE';
        const userIdentifier = u.email || u.id;
        const isProtectedOperator = role === 'OPERATOR' && userIdentifier === PRIMARY_OPERATOR_EMAIL;

        if (role !== u.role) {
            u.role = role;
            usersChanged = true;
        }

        if (role === 'TEACHER') totalTeachers++;
        if (role === 'STUDENT') totalStudents++;

        const permissionButton = canManagePermissions && role !== 'OPERATOR'
            ? `<button class="btn-edit-permissions" data-user-id="${u.id}" style="padding: 10px 18px; border: 1px solid #dbeafe; border-radius: 10px; background: #eff6ff; color: #1d4ed8; cursor: pointer; font-size: 0.85rem; font-weight: 700; transition: all 0.2s;">Permissions</button>`
            : '';

        const actionButtons = isProtectedOperator
            ? '<span style="padding: 10px 16px; border-radius: 10px; background: #eff6ff; color: #1d4ed8; font-size: 0.85rem; font-weight: 700; border: 1px solid #bfdbfe;">Protected Operator</span>'
            : `${permissionButton}<button class="btn-toggle-status" data-user-id="${u.id}" style="padding: 10px 18px; border: none; border-radius: 10px; background: ${status === 'ACTIVE' ? '#f1f5f9' : '#198754'}; color: ${status === 'ACTIVE' ? '#475569' : 'white'}; cursor: pointer; font-size: 0.85rem; font-weight: 700; transition: all 0.2s;">${status === 'ACTIVE' ? 'Freeze Access' : 'Restore Access'}</button>
               <button class="btn-delete-user" data-user-id="${u.id}" style="padding: 10px 18px; border: 1px solid #fee2e2; border-radius: 10px; background: #fff; color: #dc2626; cursor: pointer; font-size: 0.85rem; font-weight: 700; transition: all 0.2s;">Remove</button>`;

        // Create rectangular card for each user
        html += `
            <div class="animate-fade-up" style="background: white; border-radius: 16px; padding: 25px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); display: grid; grid-template-columns: 2.5fr 1fr 1fr 1.5fr; gap: 24px; align-items: center; border: 1px solid #e2e8f0; transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);">
                <div>
                    <div style="font-size: 0.7rem; color: #64748b; margin-bottom: 6px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">User Identifier / Email</div>
                    <div style="font-size: 1.1rem; color: #0f172a; font-weight: 700;">${escapeHtml(userIdentifier)}</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 0.7rem; color: #64748b; margin-bottom: 6px; font-weight: 700; text-transform: uppercase;">Role</div>
                    <div style="display: inline-block; padding: 6px 14px; border-radius: 8px; font-size: 0.8rem; font-weight: 800; background: ${role === 'TEACHER' ? 'linear-gradient(135deg, #2d3436 0%, #1a1d1f 100%)' : '#f0f9ff'}; color: ${role === 'TEACHER' ? 'white' : '#0ea5e9'}; border: ${role === 'TEACHER' ? 'none' : '1px solid #bae6fd'};">${role}</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 0.7rem; color: #64748b; margin-bottom: 6px; font-weight: 700; text-transform: uppercase;">Status</div>
                    <div style="display: inline-block; padding: 6px 14px; border-radius: 8px; font-size: 0.8rem; font-weight: 800; background: ${status === 'ACTIVE' ? '#dcfce7' : '#fee2e2'}; color: ${status === 'ACTIVE' ? '#166534' : '#dc2626'}; border: 1px solid ${status === 'ACTIVE' ? '#bbf7d0' : '#fecaca'};">${status}</div>
                </div>
                <div style="text-align: right;">
                    <div style="display: flex; gap: 10px; justify-content: flex-end; align-items: center;">
                        ${actionButtons}
                    </div>
                </div>
            </div>
        `;
    });

    if (usersChanged) {
        localStorage.setItem('gsaUsers', JSON.stringify(users));
    }

    if (DOM.admin.userTableBody) {
        DOM.admin.userTableBody.innerHTML = html;

        // Add event listeners to all buttons
        document.querySelectorAll('.btn-toggle-status').forEach(btn => {
            btn.addEventListener('click', function () {
                const userId = this.getAttribute('data-user-id');
                window.toggleUserStatus(userId);
            });
        });

        document.querySelectorAll('.btn-delete-user').forEach(btn => {
            btn.addEventListener('click', function () {
                const userId = this.getAttribute('data-user-id');
                window.deleteUser(userId);
            });
        });

        document.querySelectorAll('.btn-edit-permissions').forEach(btn => {
            btn.addEventListener('click', function () {
                openPermissionsEditor(this.getAttribute('data-user-id'));
            });
        });
    }

    // Update stats
    const elTotal = document.getElementById('stats-total-users');
    const elTeachers = document.getElementById('stats-active-teachers');
    const elStudents = document.getElementById('stats-active-students');
    if (elTotal) elTotal.innerText = totalUsers;
    if (elTeachers) elTeachers.innerText = totalTeachers;
    if (elStudents) elStudents.innerText = totalStudents;

    const headerText = document.querySelector('#user-management .dashboard-header p');
    if (headerText) {
        headerText.textContent = currentRole === 'TEACHER'
            ? 'Add and manage your student accounts.'
            : 'Create, manage, and configure Teacher and Student accounts.';
    }
}

// Exposed global functions for table actions (simple demo)
window.toggleUserStatus = (userId) => {
    let users = normalizeStoredUsers();
    let user = users.find(u => u.id === userId);
    if (!user) return;
    const userIdentifier = normalizeKnownAccountIdentifier(user.email || user.id);
    const isProtectedOperator = normalizeUserRole(user.role) === 'OPERATOR' && userIdentifier === PRIMARY_OPERATOR_EMAIL;

    if (normalizeUserRole(authState.currentUser?.role) === 'TEACHER' && !isTeacherOwnedLocalStudent(user)) {
        alert('Teachers can manage only their own students.');
        return;
    }

    if (isProtectedOperator) {
        alert('The primary OPERATOR account cannot be frozen.');
        return;
    }

    const currentStatus = user.accountStatus || user.status || 'ACTIVE';
    const nextStatus = currentStatus === 'ACTIVE' ? 'FROZEN' : 'ACTIVE';
    user.status = nextStatus;
    user.accountStatus = nextStatus;
    localStorage.setItem('gsaUsers', JSON.stringify(users));
    renderUserTable();
};

window.deleteUser = (userId) => {
    let users = normalizeStoredUsers();
    const user = users.find(u => u.id === userId);
    if (!user) return;
    const userIdentifier = normalizeKnownAccountIdentifier(user.email || user.id);
    const isProtectedOperator = normalizeUserRole(user.role) === 'OPERATOR' && userIdentifier === PRIMARY_OPERATOR_EMAIL;

    if (normalizeUserRole(authState.currentUser?.role) === 'TEACHER' && !isTeacherOwnedLocalStudent(user)) {
        alert('Teachers can delete only their own students.');
        return;
    }

    if (isProtectedOperator) {
        alert('The primary OPERATOR account cannot be deleted.');
        return;
    }

    if (confirm(`Remove user ${userId}?`)) {
        users = users.filter(u => u.id !== userId);
        localStorage.setItem('gsaUsers', JSON.stringify(users));
        renderUserTable();
    }
};

// --- Utilities ---
function getRandom(digits) {
    const min = Math.pow(10, digits - 1);
    const max = Math.pow(10, digits) - 1;
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function normalizeMultiplyPracticeMode(mode) {
    if (mode === 'square' || mode === 'cube') {
        return mode;
    }
    return 'multiply';
}

function getMultiplyPracticeMode(options = {}) {
    if (options && options.multiplyMode !== undefined) {
        return normalizeMultiplyPracticeMode(options.multiplyMode);
    }
    return normalizeMultiplyPracticeMode(DOM?.settings?.mulMode?.value);
}

function getMultiplyPowerDigits(options = {}) {
    if (options && options.multiplyPowerDigits !== undefined) {
        return clampDigits(options.multiplyPowerDigits, 2);
    }
    return clampDigits(DOM?.settings?.mulPowerDigits?.value, 2);
}

function getMultiplyPracticeMeta(mode = getMultiplyPracticeMode()) {
    const normalizedMode = normalizeMultiplyPracticeMode(mode);
    const meta = {
        multiply: {
            label: 'Multiplication',
            digitsLabel: 'Multiplication Digits',
            focusTip: 'See the factors once, then lock the product before you type.'
        },
        square: {
            label: 'Squares',
            digitsLabel: 'Square Digits',
            focusTip: 'Read the base once, square it mentally, and enter the full result cleanly.'
        },
        cube: {
            label: 'Cubes',
            digitsLabel: 'Cube Digits',
            focusTip: 'Spot the base quickly, cube it mentally, and commit to the exact value.'
        }
    };

    return meta[normalizedMode] || meta.multiply;
}

function normalizeDividePracticeMode(mode) {
    if (mode === 'square-root' || mode === 'cube-root') {
        return mode;
    }
    return 'divide';
}

function getDividePracticeMode(options = {}) {
    if (options && options.divideMode !== undefined) {
        return normalizeDividePracticeMode(options.divideMode);
    }
    return normalizeDividePracticeMode(DOM?.settings?.divMode?.value);
}

function getDivideRootDigits(options = {}) {
    if (options && options.divideRootDigits !== undefined) {
        return clampDigits(options.divideRootDigits, 2);
    }
    return clampDigits(DOM?.settings?.divRootDigits?.value, 2);
}

function getDividePracticeMeta(mode = getDividePracticeMode()) {
    const normalizedMode = normalizeDividePracticeMode(mode);
    const meta = {
        divide: {
            label: 'Division',
            digitsLabel: 'Division Digits',
            focusTip: 'Look for the clean quotient before the prompt clears.'
        },
        'square-root': {
            label: 'Square Root',
            digitsLabel: 'Question Digits',
            focusTip: 'Spot the perfect square fast, then return the exact square root.'
        },
        'cube-root': {
            label: 'Cube Root',
            digitsLabel: 'Question Digits',
            focusTip: 'Lock onto the perfect cube and answer with the exact cube root.'
        }
    };

    return meta[normalizedMode] || meta.divide;
}

function getExactPowerBaseRange(questionDigits, exponent) {
    const normalizedDigits = Math.max(1, Math.min(MAX_DIGITS, parseInt(questionDigits, 10) || 1));
    const minValue = normalizedDigits === 1 ? 1 : Math.pow(10, normalizedDigits - 1);
    const maxValue = Math.pow(10, normalizedDigits) - 1;
    let minBase = Math.max(1, Math.ceil(Math.pow(minValue, 1 / exponent)));
    let maxBase = Math.max(1, Math.floor(Math.pow(maxValue, 1 / exponent)));

    while (Math.pow(minBase, exponent) < minValue) minBase += 1;
    while (minBase > 1 && Math.pow(minBase - 1, exponent) >= minValue) minBase -= 1;
    while (Math.pow(maxBase, exponent) > maxValue) maxBase -= 1;
    while (Math.pow(maxBase + 1, exponent) <= maxValue) maxBase += 1;

    if (maxBase < minBase) {
        return null;
    }

    return { minBase, maxBase };
}

function normalizeExactIntegerAnswer(value) {
    const raw = String(value ?? '').trim();
    if (!raw) return '';

    const normalized = raw.replace(/^\+/, '');
    if (!/^-?\d+$/.test(normalized)) {
        return '';
    }

    const isNegative = normalized.startsWith('-');
    const unsigned = normalized.replace(/^-/, '').replace(/^0+(?=\d)/, '');
    const digits = unsigned || '0';
    return isNegative && digits !== '0' ? `-${digits}` : digits;
}

function generateMultiplyPowerQuestion(mode, digits) {
    const normalizedMode = normalizeMultiplyPracticeMode(mode);
    const base = getRandom(digits);
    const baseBigInt = BigInt(base);
    const exponent = normalizedMode === 'cube' ? 3n : 2n;
    const answer = (baseBigInt ** exponent).toString();
    const symbol = normalizedMode === 'cube' ? '\u00B3' : '\u00B2';

    return {
        kind: 'power-practice',
        powerMode: normalizedMode,
        sequence: [`${base}${symbol}`],
        answer,
        answerKind: 'integer-string',
        expr: `${base}${symbol} = ${answer}`,
        nums: [base]
    };
}

function generateDivideRootQuestion(mode, digits) {
    const normalizedMode = normalizeDividePracticeMode(mode);
    const exponent = normalizedMode === 'cube-root' ? 3n : 2n;
    const numericExponent = Number(exponent);
    const baseRange = getExactPowerBaseRange(digits, numericExponent);
    const base = baseRange
        ? Math.floor(Math.random() * (baseRange.maxBase - baseRange.minBase + 1)) + baseRange.minBase
        : getRandom(digits);
    const baseBigInt = BigInt(base);
    const radicand = (baseBigInt ** exponent).toString();
    const symbol = normalizedMode === 'cube-root' ? '\u221B' : '\u221A';

    return {
        kind: 'root-practice',
        rootMode: normalizedMode,
        sequence: [`${symbol}${radicand}`],
        answer: String(base),
        answerKind: 'integer-string',
        expr: `${symbol}${radicand} = ${base}`,
        nums: [radicand]
    };
}

// ==========================================
// CURATED QUESTION BANK
// Authentic sequences from Soroban curriculum
// (GSA / UCMAS / SIP Abacus style)
// Each entry = array of numbers (first is start, rest are +/- steps)
// ==========================================
const QUESTION_BANK = {
    // ----- DIRECT (DIRECT) -----
    // Only lower-bead pushes and upper-bead pushes - no formula
    'soroban-direct-plus': [
        [3, 2, 1, 2, 1], [5, 1, 2, 1], [6, 1, 2], [1, 2, 3, 2, 1], [8, 1], [7, 1, 1], [2, 3, 1, 2], [1, 5, 2, 1],
        [6, 2, 1], [3, 5, 1], [1, 1, 2, 3, 1], [2, 1, 5, 1], [6, 1, 1, 1], [5, 2, 1, 1], [3, 1, 1, 2, 1],
        [1, 2, 1, 5], [2, 5, 1, 1], [5, 3, 1], [1, 3, 2, 1, 1], [6, 3], [5, 1, 3], [2, 1, 1, 3, 1],
        [1, 1, 6, 1], [3, 2, 3], [5, 2, 2], [1, 7, 1], [7, 2], [8, 1], [6, 2], [5, 4],
        [1, 2, 6], [3, 5], [2, 7], [1, 8], [1, 1, 1, 5, 1], [3, 1, 5], [2, 2, 5]
    ],
    'soroban-direct-minus': [
        [9, -1, -2, -1, -1], [8, -1, -1, -2], [7, -1, -2, -1], [9, -2, -1, -3], [6, -1, -2], [8, -3, -1],
        [9, -4, -1, -1], [7, -2, -1, -1, -1], [6, -1, -3], [8, -2, -1, -2], [9, -3, -2, -1], [5, -1, -2, -1],
        [9, -1, -3, -2], [8, -1, -1, -1, -1], [7, -1, -1, -2], [6, -2, -1, -2], [9, -4, -2],
        [8, -3, -2], [7, -1, -5], [6, -5], [9, -5, -1], [8, -5, -2], [9, -5, -3], [7, -5, -1],
        [6, -5, -1], [9, -5, -4], [8, -5], [7, -5], [9, -2, -5, -1], [8, -1, -5, -1]
    ],
    'soroban-direct': [
        [5, 2, -1, 3, -2], [3, 1, 5, -2, -1], [6, -1, 2, -3, 1], [8, -2, 1, -5, 3], [1, 5, 2, -3, 1],
        [7, -1, -1, 2, -2], [3, 5, -1, -2, 1], [9, -3, 1, -5, 2], [2, 1, 3, -1, 2], [6, 2, -3, 1, -1],
        [5, -1, 3, -2, 1], [8, -5, 2, 1, -2], [1, 2, 5, -3, 1], [7, -2, 1, 1, -3], [3, 2, -1, 5, -2],
        [9, -5, -1, 3, -1], [6, -3, 5, -1, 1], [4, 1, -2, 5, -3], [5, 3, -1, -2, 3], [8, -3, -1, 2, -1]
    ],

    // ----- SMALL FRIENDS -----
    // Uses +4=+5-1, +3=+5-2, +2=+5-3, +1=+5-4 and inverses
    'soroban-small-plus': [
        [1, 4], [2, 3], [3, 2], [4, 1], [1, 4, 3], [2, 3, 1], [3, 2, 2], [4, 1, 3], [1, 4, 1, 3], [2, 3, 2, 2],
        [1, 4, 2, 2], [4, 1, 2, 2], [1, 4, 3, 1], [3, 2, 4], [2, 3, 3], [4, 1, 1, 3], [1, 4, 4],
        [2, 3, 4], [3, 2, 3, 1], [1, 4, 1, 4], [2, 3, 2, 3], [3, 2, 1, 4], [4, 1, 4],
        [1, 4, 3, 2], [2, 3, 1, 4], [1, 4, 2, 3], [3, 2, 2, 2], [4, 1, 1, 4], [2, 3, 3, 1]
    ],
    'soroban-small-minus': [
        [5, -1, -3], [5, -2, -2], [5, -3, -1], [5, -4], [6, -2, -3], [6, -3, -2], [7, -3, -3], [8, -4, -3],
        [9, -4, -4], [6, -1, -4], [7, -4, -2], [8, -4], [9, -4, -4, -1], [5, -1, -3, -1], [5, -2, -2, -1],
        [6, -2, -3, -1], [7, -3, -3, -1], [8, -4, -3, -1], [9, -4, -4], [6, -4, -1], [7, -4, -1, -1],
        [8, -3, -4], [9, -4, -3, -2], [5, -4, -1], [6, -4, -2], [7, -3, -4], [8, -4, -4]
    ],
    'soroban-small': [
        [1, 4, -2, 3, -1], [2, 3, -1, 2, 3], [5, -1, 4, -3, 2], [6, -2, 3, -1, 4], [3, 2, 4, -1, -3],
        [5, -3, 2, 4, -1], [1, 4, 3, -2, 4], [8, -4, 3, -2, 1], [4, 1, -3, 4, -1], [5, -2, 3, 4, -1],
        [1, 4, -1, 3, 2], [2, 3, 4, -1, -3], [5, -1, -3, 4, 2], [6, -2, 4, -1, 3], [3, 4, -2, 1, 3],
        [4, 1, 3, -3, 4], [5, -4, 3, 4, -1], [8, -3, 4, -2, 3], [2, 4, -1, 3, -3], [6, -3, 4, 1, -3]
    ],

    // ----- BIG FRIENDS -----
    // Uses +9=-1+10, +8=-2+10, ... and inverses (carries to tens)
    'soroban-big-plus': [
        [1, 9], [2, 8], [3, 7], [4, 6], [6, 4], [7, 3], [8, 2], [9, 1],
        [1, 9, 1], [2, 8, 1], [3, 7, 2], [4, 6, 1], [6, 4, 2], [7, 3, 1], [8, 2, 1], [9, 1, 1],
        [2, 9, 1], [3, 8, 1], [4, 7, 2], [6, 4, 3], [7, 3, 2], [8, 2, 2], [5, 6, 1], [5, 7, 1],
        [1, 9, 2], [2, 8, 2], [3, 7, 3], [4, 6, 2], [6, 4, 4], [7, 3, 3], [8, 1, 9], [1, 8, 1],
        [2, 9, 2], [3, 8, 2], [4, 6, 3], [5, 9, 1], [3, 9, 1], [2, 9, 3], [1, 9, 3]
    ],
    'soroban-big-minus': [
        [10, -1], [10, -2], [10, -3], [10, -4], [10, -5], [10, -6], [10, -7], [10, -8], [10, -9],
        [11, -2], [12, -3], [13, -4], [14, -5], [15, -6], [16, -7], [17, -8], [18, -9],
        [10, -1, -1], [10, -2, -1], [10, -3, -2], [10, -4, -2], [10, -5, -3],
        [11, -2, -1], [12, -3, -2], [13, -4, -3], [14, -5, -4], [15, -6, -5],
        [10, -1, -2], [10, -2, -2], [10, -3, -3], [10, -4, -3], [10, -5, -4], [10, -6, -2]
    ],
    'soroban-big': [
        [2, 9, -1], [3, 8, -2], [4, 7, -3], [6, 4, -1], [7, 3, -2], [8, 2, -1], [1, 9, 1, -9],
        [5, 6, -1], [5, 7, -2], [5, 8, -3], [10, -1, 9, -2], [8, 3, -1], [7, 4, -2], [6, 5, -1],
        [1, 9, -1, 9], [2, 8, -2, 8], [3, 7, -3, 7], [4, 6, -4, 6], [6, 4, -4, 4],
        [10, -4, 6, -2], [10, -3, 7, -3], [10, -2, 8, -2], [10, -1, 9, -1],
        [8, -2, 4, -1], [7, -3, 3, 9, -1], [6, -4, 2, 8, -2], [5, 7, -2, 6, -1]
    ],

    // ----- COMBINATIONS -----
    // Uses +6=+1-5+10, +7=+2-5+10, etc.
    'soroban-combo-plus': [
        [5, 6], [6, 6], [7, 6], [8, 6], [5, 7], [6, 7], [7, 7], [5, 8], [6, 8], [5, 9],
        [5, 6, 1], [6, 6, 2], [7, 6, 1], [8, 6, 1], [5, 7, 1], [6, 7, 2], [7, 7, 1], [5, 8, 1],
        [4, 6], [3, 7], [2, 8], [1, 9], [4, 7], [3, 8], [2, 9], [4, 8], [3, 9], [4, 9],
        [5, 6, 2], [6, 6, 3], [5, 7, 2], [6, 7, 3], [5, 8, 2], [5, 9, 1], [4, 6, 1], [3, 7, 1],
        [2, 8, 1], [1, 9, 1], [4, 7, 1], [3, 8, 1], [2, 9, 1], [4, 8, 1], [3, 9, 1], [4, 9, 1]
    ],
    'soroban-combo-minus': [
        [11, -6], [12, -6], [13, -6], [14, -6], [12, -7], [13, -7], [14, -7], [13, -8], [14, -8], [14, -9],
        [11, -6, -1], [12, -6, -2], [13, -6, -3], [14, -6, -4], [12, -7, -1], [13, -7, -2],
        [14, -7, -3], [13, -8, -1], [14, -8, -2], [14, -9, -1],
        [11, -6, 1], [12, -7, 1], [13, -8, 1], [14, -9, 1], [12, -6, 2], [13, -7, 2],
        [11, -6, -2], [12, -6, -3], [13, -6, -4], [14, -7, -3], [14, -8, -3]
    ],
    'soroban-combo': [
        [5, 6, -1], [6, 6, -2], [7, 6, -3], [8, 6, -4], [5, 7, -2], [6, 7, -3], [7, 7, -4], [5, 8, -3],
        [11, -6, 7], [12, -6, 6], [13, -7, 5], [14, -8, 4], [5, 6, 5, -6], [6, 7, 4, -7],
        [5, 6, -1, 7], [5, 7, -2, 8], [5, 8, -3, 9], [4, 6, 5, -6],
        [11, -6, 6, -1], [12, -7, 5, -2], [13, -8, 4, -3], [14, -9, 3, -4],
        [5, 6, 6, 6], [5, 7, 7, 7], [5, 8, 8], [14, -9, 5, 6], [13, -8, 6, -6],
        [5, 6, 7, -6, 8], [6, 7, 8, -7, 9], [5, 8, 6, -6, 7], [4, 6, 6, -6, 7]
    ],

    // ----- MIXED ALL FORMULA TYPES -----
    'soroban-mixed': [
        [1, 4, 9, -1], [2, 3, 8, -2], [3, 2, 7, -3], [4, 1, 6, -4], [1, 9, 4, -4],
        [5, 6, -1, 4], [5, 7, -2, 3], [5, 8, -3, 2], [5, 9, -4, 1], [2, 8, 3, -2],
        [1, 4, 1, 9, -1], [2, 3, 2, 8, -2], [3, 2, 3, 7, -3], [11, -6, 4, 1], [12, -7, 3, 2],
        [5, 6, 4, -4], [5, 7, 3, -3], [5, 8, 2, -2], [4, 6, 1, 4], [3, 7, 2, 3],
        [1, 4, 9, 1, -9], [2, 3, 8, 2, -8], [3, 7, -3, 4, 1], [4, 6, -4, 3, 2],
        [5, -1, 9, -1, 4], [6, -2, 8, -2, 3], [7, -3, 7, -3, 2], [8, -4, 6, -4, 1]
    ],

    // ----- COMBINED PLUS (Small + Big + Combo Plus) -----
    'soroban-combined-plus': [
        [1, 4], [2, 3], [3, 2], [4, 1], [1, 9], [2, 8], [3, 7], [4, 6], [5, 6], [6, 6], [7, 6], [5, 7], [6, 7], [5, 8],
        [1, 4, 3], [2, 3, 1], [3, 2, 2], [4, 1, 3], [1, 9, 1], [2, 8, 1], [3, 7, 2], [4, 6, 1], [5, 6, 1], [6, 6, 2],
        [1, 4, 1, 3], [2, 3, 2, 2], [1, 9, 2], [2, 8, 2], [3, 7, 3], [5, 6, 2], [6, 6, 3], [5, 7, 2],
        [1, 4, 9], [2, 3, 8], [3, 2, 7], [4, 1, 6], [1, 9, 4], [2, 8, 3], [3, 7, 2], [4, 6, 1],
        [5, 6, 4], [5, 7, 3], [5, 8, 2], [4, 6, 1, 4], [3, 7, 2, 3], [2, 8, 3, 2], [1, 9, 4, 1]
    ],

    // ----- COMBINED MINUS (Small + Big + Combo Minus) -----
    'soroban-combined-minus': [
        [5, -1, -3], [5, -2, -2], [5, -3, -1], [5, -4], [10, -1], [10, -2], [10, -3], [10, -4], [11, -6], [12, -6], [13, -6], [12, -7], [13, -7], [13, -8],
        [6, -2, -3], [6, -3, -2], [7, -3, -3], [8, -4, -3], [11, -2], [12, -3], [13, -4], [14, -5], [11, -6, -1], [12, -6, -2], [13, -6, -3],
        [5, -1, -3, -1], [5, -2, -2, -1], [10, -1, -1], [10, -2, -1], [10, -3, -2], [11, -6, -2], [12, -6, -3], [12, -7, -1],
        [10, -1, -9], [10, -2, -8], [10, -3, -7], [10, -4, -6], [11, -6, -4], [12, -7, -3], [13, -8, -2], [14, -9, -1],
        [11, -6, -1, -4], [12, -7, -2, -3], [13, -8, -3, -2], [14, -9, -4, -1], [10, -1, -4, -5], [10, -2, -3, -5]
    ]
};

/**
 * Pick a question from the curated bank, trimmed/extended to match 'rows' setting.
 * Returns null if bank is empty for this type.
 */
function pickFromBank(type, rows) {
    const bank = QUESTION_BANK[type];
    if (!bank || bank.length === 0) return null;

    // Pick a random sequence
    const seq = bank[Math.floor(Math.random() * bank.length)];

    // Trim or extend to match desired rows
    let nums;
    if (seq.length >= rows) {
        nums = seq.slice(0, rows);
    } else {
        // If sequence is shorter than requested rows, extend it with safe direct moves
        nums = [...seq];
        let sum = nums.reduce((a, b) => a + b, 0);

        // Add more rows using direct addition/subtraction moves
        while (nums.length < rows) {
            const currentVal = sum % 10; // Work with ones digit for safety
            let adds = getDirectAdditions(currentVal).filter(n => sum + n <= 9999);
            let subs = getDirectSubtractions(currentVal).filter(n => sum - n >= 0);

            let candidates = [];
            adds.forEach(n => candidates.push(n));
            subs.forEach(n => candidates.push(-n));

            if (candidates.length === 0) break; // Can't extend safely

            const nextVal = candidates[Math.floor(Math.random() * candidates.length)];
            nums.push(nextVal);
            sum += nextVal;
        }
    }

    const sum = nums.reduce((a, b) => a + b, 0);
    if (sum <= 0 || nums[0] <= 0) return null;

    const expr = nums.map((n, i) => i === 0 ? n : (n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`)).join(' ') + ` = ${sum}`;
    return { sequence: nums, answer: sum, expr, nums };
}


function getDecimalPracticeConfig() {
    const enabled = !!(DOM && DOM.settings && DOM.settings.decimalMode && DOM.settings.decimalMode.value === 'on');
    const places = Math.max(1, Math.min(3, parseInt(DOM?.settings?.decimalPlaces?.value || 1, 10) || 1));
    return { enabled, places };
}

function isDecimalPracticeActive() {
    return getCurrentPracticeOpValue() === 'addsub';
}

function roundToDecimalPlaces(value, places) {
    const factor = Math.pow(10, places);
    return Math.round(value * factor) / factor;
}

function formatPracticeNumber(value, useDecimal, places) {
    if (!useDecimal) return String(value);
    const rounded = roundToDecimalPlaces(Number(value), places);
    return rounded.toFixed(places).replace(/\.?0+$/, '');
}

function getRandomAddSubValue(digits, useDecimal, places) {
    const base = Math.abs(getRandom(digits));
    if (!useDecimal) return base;

    const scale = Math.pow(10, places);
    const fractionalPart = (Math.floor(Math.random() * (scale - 1)) + 1) / scale;
    return roundToDecimalPlaces(base + fractionalPart, places);
}

const MAX_DIGITS = 9;
const FLASH_INPUT_STEP = 0.05;
const FLASH_MAX_SECONDS = 5.0;
const FLASH_QUESTION_COUNT_DEFAULT = 10;
function clampDigits(value, fallback = 1) {
    const parsed = parseInt(value, 10);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.max(1, Math.min(MAX_DIGITS, parsed));
}

function clampFlashQuestionCount(value, fallback = FLASH_QUESTION_COUNT_DEFAULT) {
    const parsed = parseInt(value, 10);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.max(1, Math.min(100, parsed));
}

function hasExactSorobanDigitCount(value, digits = clampDigits(DOM?.settings?.digits?.value, 1)) {
    const normalizedDigits = clampDigits(digits, 1);
    if (normalizedDigits <= 1) return true;

    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) return false;

    const digitCount = String(Math.abs(Math.trunc(numericValue))).replace(/\D/g, '').length || 1;
    return digitCount === normalizedDigits;
}

function sequenceMatchesSelectedSorobanDigits(sequence, digits = clampDigits(DOM?.settings?.digits?.value, 1)) {
    const normalizedDigits = clampDigits(digits, 1);
    if (normalizedDigits <= 1) return true;
    if (!Array.isArray(sequence) || !sequence.length) return false;

    return sequence.every(value => hasExactSorobanDigitCount(value, normalizedDigits));
}

function getMinimumFlashSeconds(digits = clampDigits(DOM?.settings?.digits?.value, 1)) {
    const normalizedDigits = clampDigits(digits, 1);
    if (normalizedDigits === 1) return 0.55;
    if (normalizedDigits === 2) return 0.95;
    if (normalizedDigits === 3) return 1.65;
    if (normalizedDigits === 4) return 2.3;
    if (normalizedDigits === 5) return 2.7;
    if (normalizedDigits >= 6) return 3.55;
    return 2.3;
}

function formatFlashSecondsValue(value) {
    const parsed = Number.parseFloat(value);
    if (!Number.isFinite(parsed)) return '1.0';

    const rounded = Math.round(parsed * 100) / 100;
    return Number.isInteger(rounded) ? rounded.toFixed(1) : String(rounded);
}

function normalizeFlashSecondsValue(value, digits = clampDigits(DOM?.settings?.digits?.value, 1)) {
    const minFlash = getMinimumFlashSeconds(digits);
    const parsed = Number.parseFloat(value);
    const fallback = Math.max(minFlash, 1);
    const clamped = Number.isFinite(parsed)
        ? Math.min(FLASH_MAX_SECONDS, Math.max(minFlash, parsed))
        : fallback;

    return formatFlashSecondsValue(clamped);
}

function syncFlashInputConstraints(options = {}) {
    if (!DOM?.settings?.flash) return;

    const { clampValue = false } = options;
    const digits = clampDigits(DOM.settings.digits?.value, 1);
    const minFlash = getMinimumFlashSeconds(digits);

    DOM.settings.flash.min = formatFlashSecondsValue(minFlash);
    DOM.settings.flash.max = formatFlashSecondsValue(FLASH_MAX_SECONDS);
    DOM.settings.flash.step = String(FLASH_INPUT_STEP);

    if (clampValue || !DOM.settings.flash.value) {
        DOM.settings.flash.value = normalizeFlashSecondsValue(DOM.settings.flash.value, digits);
    }
}

function sanitizeAnswerInputValue(value, allowDecimal, decimalPlaces) {
    let sanitized = String(value || '').replace(/[^0-9.\-]/g, '');
    sanitized = sanitized.replace(/(?!^)-/g, '');

    if (!allowDecimal) {
        return sanitized.replace(/\./g, '');
    }

    const firstDot = sanitized.indexOf('.');
    if (firstDot !== -1) {
        sanitized = sanitized.slice(0, firstDot + 1) + sanitized.slice(firstDot + 1).replace(/\./g, '');
        const maxDecimalPlaces = Math.max(1, Math.min(3, decimalPlaces || 1));
        sanitized = sanitized.slice(0, firstDot + 1 + maxDecimalPlaces);
    }

    return sanitized;
}

function updateDecimalInputBehavior() {
    if (!DOM || !DOM.footer || !DOM.footer.answerInput) return;

    const decimalConfig = getDecimalPracticeConfig();
    const allowDecimal = decimalConfig.enabled && isDecimalPracticeActive();
    const places = decimalConfig.places;

    if (DOM.settings.decimalPlaces) {
        DOM.settings.decimalPlaces.disabled = !allowDecimal;
    }

    DOM.footer.answerInput.step = allowDecimal ? (1 / Math.pow(10, places)).toString() : '1';
    DOM.footer.answerInput.value = sanitizeAnswerInputValue(DOM.footer.answerInput.value, allowDecimal, places);
}

const PRACTICE_FORMULA_BANK = Object.freeze([
    { family: 'Small Friends', tone: 'small', parts: ['+1', '=', '+5', '-4'] },
    { family: 'Small Friends', tone: 'small', parts: ['+2', '=', '+5', '-3'] },
    { family: 'Small Friends', tone: 'small', parts: ['+3', '=', '+5', '-2'] },
    { family: 'Small Friends', tone: 'small', parts: ['+4', '=', '+5', '-1'] },
    { family: 'Small Friends', tone: 'small', parts: ['-1', '=', '+4', '-5'] },
    { family: 'Small Friends', tone: 'small', parts: ['-2', '=', '+3', '-5'] },
    { family: 'Small Friends', tone: 'small', parts: ['-3', '=', '+2', '-5'] },
    { family: 'Small Friends', tone: 'small', parts: ['-4', '=', '+1', '-5'] },
    { family: 'Big Friends', tone: 'big', parts: ['+1', '=', '-9', '+10'] },
    { family: 'Big Friends', tone: 'big', parts: ['+2', '=', '-8', '+10'] },
    { family: 'Big Friends', tone: 'big', parts: ['+3', '=', '-7', '+10'] },
    { family: 'Big Friends', tone: 'big', parts: ['+4', '=', '-6', '+10'] },
    { family: 'Big Friends', tone: 'big', parts: ['+5', '=', '-5', '+10'] },
    { family: 'Big Friends', tone: 'big', parts: ['+6', '=', '-4', '+10'] },
    { family: 'Big Friends', tone: 'big', parts: ['+7', '=', '-3', '+10'] },
    { family: 'Big Friends', tone: 'big', parts: ['+8', '=', '-2', '+10'] },
    { family: 'Big Friends', tone: 'big', parts: ['+9', '=', '-1', '+10'] },
    { family: 'Big Friends', tone: 'big', parts: ['-1', '=', '-10', '+9'] },
    { family: 'Big Friends', tone: 'big', parts: ['-2', '=', '-10', '+8'] },
    { family: 'Big Friends', tone: 'big', parts: ['-3', '=', '-10', '+7'] },
    { family: 'Big Friends', tone: 'big', parts: ['-4', '=', '-10', '+6'] },
    { family: 'Big Friends', tone: 'big', parts: ['-5', '=', '-10', '+5'] },
    { family: 'Big Friends', tone: 'big', parts: ['-6', '=', '-10', '+4'] },
    { family: 'Big Friends', tone: 'big', parts: ['-7', '=', '-10', '+3'] },
    { family: 'Big Friends', tone: 'big', parts: ['-8', '=', '-10', '+2'] },
    { family: 'Big Friends', tone: 'big', parts: ['-9', '=', '-10', '+1'] },
    { family: 'Combinations', tone: 'combo', parts: ['+6', '=', '+1', '-5', '+10'] },
    { family: 'Combinations', tone: 'combo', parts: ['+7', '=', '+2', '-5', '+10'] },
    { family: 'Combinations', tone: 'combo', parts: ['+8', '=', '+3', '-5', '+10'] },
    { family: 'Combinations', tone: 'combo', parts: ['+9', '=', '+4', '-5', '+10'] },
    { family: 'Combinations', tone: 'combo', parts: ['-6', '=', '-10', '+5', '-1'] },
    { family: 'Combinations', tone: 'combo', parts: ['-7', '=', '-10', '+5', '-2'] },
    { family: 'Combinations', tone: 'combo', parts: ['-8', '=', '-10', '+5', '-3'] },
    { family: 'Combinations', tone: 'combo', parts: ['-9', '=', '-10', '+5', '-4'] }
]);

const FORMULA_PRACTICE_FILTERS = Object.freeze({
    all: { label: 'All Formula' },
    small: { label: 'Small Friends', family: 'Small Friends' },
    big: { label: 'Big Friends', family: 'Big Friends' },
    combo: { label: 'Combination', family: 'Combinations' }
});

let formulaPracticeFilter = 'all';

function sanitizeFormulaBlankValue(value) {
    const raw = String(value || '').replace(/\s+/g, '');
    if (!raw) return '';

    let sign = '';
    let digits = raw;
    if (digits[0] === '+' || digits[0] === '-') {
        sign = digits[0];
        digits = digits.slice(1);
    }

    digits = digits.replace(/[^\d]/g, '').slice(0, 2);
    return `${sign}${digits}`;
}

function normalizeFormulaToken(value) {
    const sanitized = sanitizeFormulaBlankValue(value);
    if (!sanitized) return '';
    const sign = sanitized.startsWith('-') ? '-' : '';
    const unsigned = sanitized.replace(/^[+\-]/, '');
    if (!unsigned) return sign;
    const normalizedDigits = String(parseInt(unsigned, 10));
    return sign ? `${sign}${normalizedDigits}` : normalizedDigits;
}

function getFormulaPracticeFilterMeta(filter = formulaPracticeFilter) {
    return FORMULA_PRACTICE_FILTERS[filter] || FORMULA_PRACTICE_FILTERS.all;
}

function getFormulaPracticeBank(filter = formulaPracticeFilter) {
    const meta = getFormulaPracticeFilterMeta(filter);
    if (!meta.family) return PRACTICE_FORMULA_BANK;
    const filtered = PRACTICE_FORMULA_BANK.filter(item => item.family === meta.family);
    return filtered.length ? filtered : PRACTICE_FORMULA_BANK;
}

function updateFormulaPracticeOptionButtons() {
    document.querySelectorAll('.formula-option-btn').forEach(button => {
        button.classList.toggle('is-active', button.dataset.formulaFilter === formulaPracticeFilter);
    });
}

function generateFormulaBlankQuestion(filter = formulaPracticeFilter) {
    const formula = getRandomListItem(getFormulaPracticeBank(filter)) || PRACTICE_FORMULA_BANK[0];
    const blankableIndices = formula.parts
        .map((part, index) => ({ part, index }))
        .filter(item => item.part !== '=')
        .map(item => item.index);
    const blankIndex = getRandomListItem(blankableIndices) ?? 0;

    return {
        kind: 'formula-blank',
        family: formula.family,
        tone: formula.tone,
        parts: formula.parts.slice(),
        blankIndex,
        answer: formula.parts[blankIndex],
        expr: formula.parts.join(' '),
        selectedFilter: filter
    };
}

function generateQuestion(overrideOp = null, options = {}) {
    // Resolve effective operation: explicit override > effective practice selection > default
    const op = overrideOp || getCurrentPracticeOpValue() || 'addsub';
    const practiceShellOp = getPracticeShellOpValue();
    const multiplySymbol = '\u00D7';
    const divisionSymbol = '\u00F7';

    if (practiceShellOp === 'formula' || op === 'formula') {
        return generateFormulaBlankQuestion();
    }

    // Pro Practice
    if (op === 'pro-practice') {
        const operations = ['addsub', 'multiply', 'divide'];
        const randomOp = operations[Math.floor(Math.random() * operations.length)];
        return generateQuestion(randomOp, options);
    }

    if (op === 'multiply') {
        const usePracticeMultiplyMode = overrideOp === null && practiceShellOp === 'multiply';
        const multiplyMode = usePracticeMultiplyMode
            ? getMultiplyPracticeMode(options)
            : normalizeMultiplyPracticeMode(options.multiplyMode || 'multiply');

        if (multiplyMode === 'square' || multiplyMode === 'cube') {
            const powerDigits = usePracticeMultiplyMode
                ? getMultiplyPowerDigits(options)
                : getMultiplyPowerDigits({ multiplyPowerDigits: options.multiplyPowerDigits });
            return generateMultiplyPowerQuestion(multiplyMode, powerDigits);
        }

        // Use practice-specific settings if in practice mode, otherwise use pro-practice settings
        const d1 = practiceShellOp === 'multiply'
            ? clampDigits(DOM.settings.mulD1?.value, 2)
            : clampDigits(DOM.settings.proMulD1?.value, 2);
        const d2 = practiceShellOp === 'multiply'
            ? clampDigits(DOM.settings.mulD2?.value, 1)
            : clampDigits(DOM.settings.proMulD2?.value, 1);
        const num1 = getRandom(d1);
        const num2 = getRandom(d2);
        const answer = num1 * num2;
        return {
            sequence: [`${num1} ${multiplySymbol} ${num2}`],
            answer: answer,
            expr: `${num1} ${multiplySymbol} ${num2} = ${answer}`,
            nums: [num1, num2]
        };
    } else if (op === 'divide') {
        const usePracticeDivideMode = overrideOp === null && practiceShellOp === 'divide';
        const divideMode = usePracticeDivideMode
            ? getDividePracticeMode(options)
            : normalizeDividePracticeMode(options.divideMode || 'divide');

        if (divideMode === 'square-root' || divideMode === 'cube-root') {
            const rootDigits = usePracticeDivideMode
                ? getDivideRootDigits(options)
                : getDivideRootDigits({ divideRootDigits: options.divideRootDigits });
            return generateDivideRootQuestion(divideMode, rootDigits);
        }

        const dDividendDigits = practiceShellOp === 'divide'
            ? clampDigits(DOM.settings.divD1?.value, 2)
            : clampDigits(DOM.settings.proDivD1?.value, 2);
        const dDivisorDigits = practiceShellOp === 'divide'
            ? clampDigits(DOM.settings.divD2?.value, 1)
            : clampDigits(DOM.settings.proDivD2?.value, 1);

        let divisor = getRandom(dDivisorDigits);
        if (divisor === 0) divisor = 1;

        let minDividend = Math.pow(10, dDividendDigits - 1);
        let maxDividend = Math.pow(10, dDividendDigits) - 1;
        let minQuotient = Math.ceil(minDividend / divisor);
        let maxQuotient = Math.floor(maxDividend / divisor);

        if (minQuotient > maxQuotient) {
            minQuotient = 1;
            maxQuotient = Math.floor(maxDividend / divisor) || 1;
        }

        let quotient = Math.floor(Math.random() * (maxQuotient - minQuotient + 1)) + minQuotient;
        let dividend = quotient * divisor;

        return {
            sequence: [`${dividend} ${divisionSymbol} ${divisor}`],
            answer: quotient,
            expr: `${dividend} ${divisionSymbol} ${divisor} = ${quotient}`,
            nums: [dividend, divisor]
        };
    }

    const digits = clampDigits(DOM.settings.digits.value, 1);
    const rows = Math.max(2, parseInt(DOM.settings.rows.value, 10) || 2);
    const allowSub = practiceTypeAllowsSubtractions(op);
    const decimalConfig = getDecimalPracticeConfig();
    const useDecimals = op === 'addsub' && decimalConfig.enabled;
    const decimalPlaces = useDecimals ? decimalConfig.places : 0;

    if (op.startsWith('soroban-')) {
        return generateSorobanQuestion(op, rows, allowSub, options);
    }


    // Default Add/Sub
    let nums = [];
    let sum = 0;

    for (let i = 0; i < rows; i++) {
        let n = getRandomAddSubValue(digits, useDecimals, decimalPlaces);
        // Mathematically ensure we never drop sum below 0
        if (allowSub && i > 0 && sum >= n && Math.random() > 0.5) {
            n = -n;
        }
        nums.push(n);
        sum = useDecimals ? roundToDecimalPlaces(sum + n, decimalPlaces) : (sum + n);
    }

    // Strict double-check: if somehow the first number is negative or total answer is negative, regenerate
    if (nums[0] < 0 || sum < 0) {
        return generateQuestion(overrideOp, options);
    }

    const formatValue = (value) => formatPracticeNumber(value, useDecimals, decimalPlaces);
    let expr = nums.map((n, i) => {
        if (i === 0) return formatValue(n);
        return n < 0 ? `- ${formatValue(Math.abs(n))}` : `+ ${formatValue(n)}`;
    }).join(' ');
    expr += ` = ${formatValue(sum)}`;

    return {
        sequence: nums,
        answer: sum,
        expr: expr,
        nums: nums,
        decimalPlaces: decimalPlaces,
        usesDecimal: useDecimals
    };
}

// ==========================================
// FORMULA-BASED SOROBAN PAIR TABLES
// Strictly aligned with Standard Abacus Formula Chart
// ==========================================
function getSorobanDigitPairs(type) {
    const sorobanShared = getSorobanShared();
    if (sorobanShared && typeof sorobanShared.getSorobanDigitPairs === 'function') {
        return sorobanShared.getSorobanDigitPairs(type);
    }

    // SMALL FRIENDS PLUS (+1 to +4)
    // Formula: +a = +5 -b (where a+b=5)
    // Use when: current value is 1-4 and we want to add 1-4, but result would be 5-8
    const smallAdd = [
        [1, 4], [2, 4], [3, 4], [4, 4], // +4 when at 1-4 (need +5-1)
        [2, 3], [3, 3], [4, 3],         // +3 when at 2-4 (need +5-2)
        [3, 2], [4, 2],                 // +2 when at 3-4 (need +5-3)
        [4, 1]                          // +1 when at 4 (need +5-4)
    ];

    // SMALL FRIENDS MINUS (-1 to -4)
    // Formula: -a = -5 +b (where a+b=5)
    // Use when: current value is 5-8 and we want to subtract 1-4, but lower beads insufficient
    const smallSub = [
        [5, -4], [6, -4], [7, -4], [8, -4], // -4 when at 5-8 (need -5+1)
        [5, -3], [6, -3], [7, -3],          // -3 when at 5-7 (need -5+2)
        [5, -2], [6, -2],                   // -2 when at 5-6 (need -5+3)
        [5, -1]                             // -1 when at 5 (need -5+4)
    ];

    // BIG FRIENDS PLUS (+1 to +9)
    // Formula: +a = +10 -b (where a+b=10)
    // Use when: adding would exceed 9 (carry to tens)
    const bigAdd = [
        [9, 1],                                     // +1 when at 9 (need +10-9)
        [8, 2], [9, 2],                             // +2 when at 8-9 (need +10-8)
        [7, 3], [8, 3], [9, 3],                     // +3 when at 7-9 (need +10-7)
        [6, 4], [7, 4], [8, 4], [9, 4],             // +4 when at 6-9 (need +10-6)
        [5, 5], [6, 5], [7, 5], [8, 5], [9, 5],     // +5 when at 5-9 (need +10-5)
        [4, 6], [9, 6],                             // +6 when at 4 or 9 (need +10-4)
        [3, 7], [4, 7], [8, 7], [9, 7],             // +7 when at 3-4, 8-9 (need +10-3)
        [2, 8], [3, 8], [4, 8], [7, 8], [8, 8], [9, 8], // +8 when at 2-4, 7-9 (need +10-2)
        [1, 9], [2, 9], [3, 9], [4, 9], [6, 9], [7, 9], [8, 9], [9, 9] // +9 when at 1-4, 6-9 (need +10-1)
    ];

    // BIG FRIENDS MINUS (-1 to -9)
    // Formula: -a = -10 +b (where a+b=10)
    // Use when: subtracting from 10-18 where direct subtraction impossible
    const bigSub = [
        [10, -9], [11, -9], [12, -9], [13, -9], [14, -9], [15, -9], [16, -9], [17, -9], [18, -9], // -9 (need -10+1)
        [10, -8], [11, -8], [12, -8], [15, -8], [16, -8], [17, -8], // -8 (need -10+2)
        [10, -7], [11, -7], [15, -7], [16, -7], // -7 (need -10+3)
        [10, -6], [15, -6], // -6 (need -10+4)
        [10, -5], [11, -5], [12, -5], [13, -5], [14, -5], // -5 (need -10+5)
        [10, -4], [11, -4], [12, -4], [13, -4], // -4 (need -10+6)
        [10, -3], [11, -3], [12, -3], // -3 (need -10+7)
        [10, -2], [11, -2], // -2 (need -10+8)
        [10, -1] // -1 (need -10+9)
    ];

    // COMBINATION PLUS (+6 to +9)
    // Formula: +a = +10 -5 +b (where a+b=10, and 5-bead is active)
    // Use when: 5-bead is set (5-9) and adding 6-9 would exceed 9
    const comboAdd = [
        [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], // +6 when at 5-9 with 5-bead set (need +10-5+1)
        [5, 7], [6, 7], [7, 7], [8, 7],         // +7 when at 5-8 with 5-bead set (need +10-5+2)
        [5, 8], [6, 8], [7, 8],                 // +8 when at 5-7 with 5-bead set (need +10-5+3)
        [5, 9], [6, 9]                          // +9 when at 5-6 with 5-bead set (need +10-5+4)
    ];

    // COMBINATION MINUS (-6 to -9)
    // Formula: -a = -10 +5 -b (where a+b=10, and 5-bead is not active)
    // Use when: 5-bead is not set (10-14) and subtracting 6-9
    const comboSub = [
        [11, -6], [12, -6], [13, -6], [14, -6], // -6 when at 11-14 (need -10+5-1)
        [11, -7], [12, -7], [13, -7],           // -7 when at 11-13 (need -10+5-2)
        [11, -8], [12, -8],                     // -8 when at 11-12 (need -10+5-3)
        [11, -9]                                // -9 when at 11 (need -10+5-4)
    ];

    // Plus-only Types
    if (type === 'soroban-small-plus') return { add: smallAdd, sub: [], formulaBased: true };
    if (type === 'soroban-big-plus') return { add: bigAdd, sub: [], formulaBased: true };
    if (type === 'soroban-combo-plus') return { add: comboAdd, sub: [], formulaBased: true };

    // Minus-only Types
    if (type === 'soroban-small-minus') return { add: smallAdd, sub: smallSub, forceMode: 'sub', formulaBased: true };
    if (type === 'soroban-big-minus') return { add: bigAdd, sub: bigSub, forceMode: 'sub', formulaBased: true };
    if (type === 'soroban-combo-minus') return { add: comboAdd, sub: comboSub, forceMode: 'sub', formulaBased: true };

    // Mixed Types (Both Plus and Minus)
    if (type === 'soroban-small') return { add: smallAdd, sub: smallSub, formulaBased: true };
    if (type === 'soroban-big') return { add: bigAdd, sub: bigSub, formulaBased: true };
    if (type === 'soroban-combo') return { add: comboAdd, sub: comboSub, formulaBased: true };

    // Mixed-all (All Formula)
    if (type === 'soroban-mixed') {
        const allAdd = [...smallAdd, ...bigAdd, ...comboAdd];
        const allSub = [...smallSub, ...bigSub, ...comboSub];
        return { add: allAdd, sub: allSub, formulaBased: true };
    }

    // Combined Plus (Small + Big + Combo Plus)
    if (type === 'soroban-combined-plus') {
        const combinedAdd = [...smallAdd, ...bigAdd, ...comboAdd];
        return { add: combinedAdd, sub: [], formulaBased: true };
    }

    // Combined Minus (Small + Big + Combo Minus)
    if (type === 'soroban-combined-minus') {
        const combinedAdd = [...smallAdd, ...bigAdd, ...comboAdd];
        const combinedSub = [...smallSub, ...bigSub, ...comboSub];
        return { add: combinedAdd, sub: combinedSub, forceMode: 'sub', formulaBased: true };
    }

    return null; // Not a formula-based type
}

/**
 * Scales a single-digit Soroban sequence to multi-digit.
 * Each number in the sequence keeps its ones-digit formula value,
 * and adds random higher-place digits using direct bead moves only.
 * e.g. digits=2, seq=[3, +2, -1] ? [23, +22, -11] or similar
 */
function wrapToDigits(question, digits) {
    if (digits <= 1) return question;
    const baseNums = Array.isArray(question?.nums) ? question.nums.slice() : [];
    if (!baseNums.length) return question;

    function buildDirectSafeColumn(sequence, requireNonZero = false) {
        const columnValues = [];
        let current = Math.floor(Math.random() * 9) + 1;
        columnValues.push(current);

        for (let index = 1; index < sequence.length; index += 1) {
            const sourceStep = Number(sequence[index] || 0);
            if (sourceStep < 0) {
                const candidates = getDirectSubtractions(current);
                if (!candidates.length) return null;
                const next = getRandomListItem(requireNonZero ? candidates : [0, ...candidates]);
                if (next === undefined || next === null) return null;
                columnValues.push(-next);
                current -= next;
            } else {
                const candidates = getDirectAdditions(current);
                if (!candidates.length) return null;
                const next = getRandomListItem(requireNonZero ? candidates : [0, ...candidates]);
                if (next === undefined || next === null) return null;
                columnValues.push(next);
                current += next;
            }
        }

        return columnValues;
    }

    for (let attempt = 0; attempt < 120; attempt += 1) {
        const columns = [];
        let failed = false;

        for (let place = 1; place < digits; place += 1) {
            const column = buildDirectSafeColumn(baseNums, place === digits - 1);
            if (!column) {
                failed = true;
                break;
            }
            columns.push(column);
        }

        if (failed) continue;

        const newNums = baseNums.map((value, index) => {
            let nextValue = Number(value || 0);
            columns.forEach((column, placeIndex) => {
                nextValue += column[index] * Math.pow(10, placeIndex + 1);
            });
            return nextValue;
        });

        const nextQuestion = {
            sequence: newNums.slice(),
            nums: newNums.slice(),
            answer: newNums.reduce((total, value) => total + value, 0),
            expr: `${newNums.map((value, index) => index === 0 ? value : (value < 0 ? `- ${Math.abs(value)}` : `+ ${value}`)).join(' ')} = ${newNums.reduce((total, value) => total + value, 0)}`
        };

        if (sequenceMatchesSelectedSorobanDigits(nextQuestion.sequence, digits)) {
            return nextQuestion;
        }
    }

    return question;
}

function getDirectAdditions(val) {
    let moves = [];
    // Lower beads (1-4)
    for (let i = 1; i <= 4; i++) {
        if ((val % 5) + i <= 4) moves.push(i);
    }
    // Upper bead (5)
    if (val < 5) moves.push(5);
    // Mixed (6-9) -> Needs 5 available AND lower beads available
    for (let i = 6; i <= 9; i++) {
        if (val < 5 && (val % 5) + (i - 5) <= 4) moves.push(i);
    }
    return moves;
}

function getDirectSubtractions(val) {
    let moves = [];
    // Lower beads (1-4)
    for (let i = 1; i <= 4; i++) {
        if ((val % 5) >= i) moves.push(i);
    }
    // Upper bead (5)
    if (val >= 5) moves.push(5);
    // Mixed (6-9) -> Needs 5 active AND lower beads active
    for (let i = 6; i <= 9; i++) {
        if (val >= 5 && (val % 5) >= (i - 5)) moves.push(i);
    }
    return moves;
}

function generateDirectQuestion(rows, forcePlus, forceMinus) {
    let nums = [];
    let sum = 0;

    // First number: Random 1-9
    let n1 = Math.floor(Math.random() * 9) + 1;
    nums.push(n1);
    sum = n1;

    for (let i = 1; i < rows; i++) {
        let adds = getDirectAdditions(sum);
        let subs = getDirectSubtractions(sum);

        let candidates = [];
        if (!forceMinus) adds.forEach(n => candidates.push(n));
        if (!forcePlus) subs.forEach(n => candidates.push(-n));

        if (candidates.length === 0) {
            // Should rarely happen with 1-9 range, but just in case restart
            return generateDirectQuestion(rows, forcePlus, forceMinus);
        }

        let nextVal = candidates[Math.floor(Math.random() * candidates.length)];
        nums.push(nextVal);
        sum += nextVal;
    }

    const expr = nums.map((n, i) => i === 0 ? n : (n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`)).join(' ') + ` = ${sum}`;
    return { sequence: nums, answer: sum, expr, nums };
}

function getRandomSorobanStartValue(digits) {
    if (digits <= 1) {
        return Math.floor(Math.random() * 9) + 1;
    }

    let value = 0;
    for (let place = digits - 1; place >= 0; place -= 1) {
        const minDigit = place === digits - 1 ? 1 : 0;
        const digit = Math.floor(Math.random() * (10 - minDigit)) + minDigit;
        value += digit * Math.pow(10, place);
    }
    return value;
}

function buildStrictDirectOperand(currentTotal, digits, direction) {
    return buildStrictDirectOperandWithOptions(currentTotal, digits, direction);
}

function buildStrictDirectOperandWithOptions(currentTotal, digits, direction, options = {}) {
    const exactDigits = !!options.exactDigits && digits > 1;
    let operand = 0;
    let hasNonZeroDigit = false;

    for (let place = 0; place < digits; place += 1) {
        const placeValue = Math.pow(10, place);
        const currentDigit = Math.floor(currentTotal / placeValue) % 10;
        const digitMoves = direction === 'plus'
            ? getDirectAdditions(currentDigit)
            : getDirectSubtractions(currentDigit);
        const candidates = exactDigits && place === digits - 1 ? digitMoves : [0, ...digitMoves];
        if (!candidates.length) return 0;
        const nextDigit = candidates[Math.floor(Math.random() * candidates.length)] || 0;
        if (nextDigit !== 0) {
            hasNonZeroDigit = true;
            operand += nextDigit * placeValue;
        }
    }

    if (!hasNonZeroDigit) return 0;
    const signedOperand = direction === 'minus' ? -operand : operand;
    if (exactDigits && !hasExactSorobanDigitCount(signedOperand, digits)) return 0;
    return signedOperand;
}

function generateStrictDirectSorobanQuestion(rows, digits, forcePlus, forceMinus) {
    const nums = [getRandomSorobanStartValue(digits)];
    let sum = nums[0];

    for (let index = 1; index < rows; index += 1) {
        let nextValue = 0;

        for (let attempt = 0; attempt < 80; attempt += 1) {
            const directions = [];
            if (!forceMinus) directions.push('plus');
            if (!forcePlus) directions.push('minus');
            if (!directions.length) break;

            const direction = directions[Math.floor(Math.random() * directions.length)];
            const candidate = buildStrictDirectOperandWithOptions(sum, digits, direction, { exactDigits: digits > 1 });
            if (!candidate) continue;
            if (sum + candidate < 0) continue;
            nextValue = candidate;
            break;
        }

        if (!nextValue) {
            return generateStrictDirectSorobanQuestion(rows, digits, forcePlus, forceMinus);
        }

        nums.push(nextValue);
        sum += nextValue;
    }

    const expr = nums.map((n, i) => i === 0 ? n : (n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`)).join(' ') + ` = ${sum}`;
    return { sequence: nums, answer: sum, expr, nums };
}

function generateSorobanQuestion(type, rows, allowSub, options = {}) {
    const digits = clampDigits(DOM.settings.digits.value, 1);
    const bidirectionalQuestion = generateBidirectionalFamilySorobanQuestion(type, rows, digits);
    if (bidirectionalQuestion && sequenceMatchesSelectedSorobanDigits(bidirectionalQuestion.sequence, digits) && !shouldAvoidSorobanAnswer(bidirectionalQuestion.answer, type, digits, rows, options, 0)) {
        rememberSorobanVariantType(type, type);
        recordSorobanAnswerUsage(bidirectionalQuestion, type, digits, rows, options);
        return bidirectionalQuestion;
    }

    const generationType = chooseSorobanVariantType(type);
    const isDirectType = generationType === 'soroban-direct-plus' || generationType === 'soroban-direct-minus' || generationType === 'soroban-direct';
    const sourceQuestion = isDirectType ? null : buildSourceDrivenSorobanQuestion(generationType, rows, digits, options);
    if (sourceQuestion && sequenceMatchesSelectedSorobanDigits(sourceQuestion.sequence, digits) && validateSorobanQuestion(sourceQuestion, generationType) && !shouldAvoidSorobanAnswer(sourceQuestion.answer, type, digits, rows, options, 0)) {
        rememberSorobanVariantType(type, generationType);
        recordSorobanAnswerUsage(sourceQuestion, type, digits, rows, options);
        return sourceQuestion;
    }

    for (let attempt = 0; attempt < 800; attempt += 1) {
        let question = null;

        if (generationType === 'soroban-direct-plus') {
            question = generateStrictDirectSorobanQuestion(rows, digits, true, false);
        } else if (generationType === 'soroban-direct-minus') {
            question = generateStrictDirectSorobanQuestion(rows, digits, false, true);
        } else if (generationType === 'soroban-direct') {
            question = generateStrictDirectSorobanQuestion(rows, digits, false, false);
        } else {
            const pairs = getSorobanDigitPairs(generationType);
            if (!pairs) {
                question = generateStrictDirectSorobanQuestion(rows, digits, false, false);
            } else {
                question = wrapToDigits(generateFormulaQuestion(pairs, rows, allowSub, generationType), digits);
            }
        }

        if (question && sequenceMatchesSelectedSorobanDigits(question.sequence, digits) && validateSorobanQuestion(question, generationType) && !shouldAvoidSorobanAnswer(question.answer, type, digits, rows, options, attempt)) {
            rememberSorobanVariantType(type, generationType);
            recordSorobanAnswerUsage(question, type, digits, rows, options);
            return question;
        }
    }

    if (sourceQuestion && sequenceMatchesSelectedSorobanDigits(sourceQuestion.sequence, digits) && validateSorobanQuestion(sourceQuestion, generationType)) {
        rememberSorobanVariantType(type, generationType);
        recordSorobanAnswerUsage(sourceQuestion, type, digits, rows, options);
        return sourceQuestion;
    }

    let emergencyQuestion = null;
    if (generationType === 'soroban-direct-plus') {
        emergencyQuestion = generateStrictDirectSorobanQuestion(rows, digits, true, false);
    } else if (generationType === 'soroban-direct-minus') {
        emergencyQuestion = generateStrictDirectSorobanQuestion(rows, digits, false, true);
    } else if (generationType === 'soroban-direct') {
        emergencyQuestion = generateStrictDirectSorobanQuestion(rows, digits, false, false);
    } else {
        const pairs = getSorobanDigitPairs(generationType);
        if (pairs) {
            emergencyQuestion = wrapToDigits(generateFormulaQuestion(pairs, rows, allowSub, generationType), digits);
        }
    }

    if (emergencyQuestion && sequenceMatchesSelectedSorobanDigits(emergencyQuestion.sequence, digits) && validateSorobanQuestion(emergencyQuestion, generationType)) {
        rememberSorobanVariantType(type, generationType);
        recordSorobanAnswerUsage(emergencyQuestion, type, digits, rows, options);
        return emergencyQuestion;
    }

    throw new Error(`Unable to generate a validated soroban question for ${type}`);
}


/**
 * Generate a multi-row question using a formula pair table.
 * The first step uses a formula pair (guaranteeing one formula operation),
 * then subsequent steps may chain more valid pairs from the same pool.
 */
function generateFormulaQuestion(pairs, rows, allowSub, type = null) {
    let forceSub = pairs.forceMode === 'sub';
    let useSub = forceSub ? true : (allowSub && pairs.sub.length > 0 && Math.random() > 0.5);
    let pool = useSub ? pairs.sub : pairs.add;
    if (!pool || pool.length === 0) pool = pairs.add;

    // Pick the seed formula pair
    let seed = pool[Math.floor(Math.random() * pool.length)];
    // For big friends the result may be > 9 (tens carry), skip those
    let seedSum = seed[0] + seed[1];
    if (seed[0] < 0 || seedSum < 0 || seedSum > 99) {
        return generateFormulaQuestion(pairs, rows, allowSub, type);
    }

    let nums = [seed[0], seed[1]];
    let sum = seedSum;

    // Build additional rows using direct moves to keep things solvable
    for (let i = 2; i < rows; i++) {
        // Only use single-digit direct moves to chain rows
        let directAdd = getDirectAdditions(sum % 10).filter(n => sum + n <= 99);
        let directSub = getDirectSubtractions(sum % 10).filter(n => sum - n >= 0);
        let candidates = buildSorobanFillerCandidates(
            type || 'soroban-mixed',
            directAdd,
            directSub,
            forceSub ? 'minus' : 'plus'
        );

        const rowsRemaining = rows - i;
        if (rowsRemaining > 1) {
            const interiorCandidates = candidates.filter(op => {
                const nextTotal = sum + op;
                return nextTotal > 0 && nextTotal < 99;
            });
            if (interiorCandidates.length) {
                candidates = interiorCandidates;
            }
        }

        candidates = candidates.filter(op => sum + op > 0);
        if (candidates.length === 0) {
            // If we can't extend safely, regenerate the entire question
            return generateFormulaQuestion(pairs, rows, allowSub, type);
        }
        candidates.sort(() => Math.random() - 0.5);
        const chosen = candidates[0];
        nums.push(chosen);
        sum += chosen;
    }

    // Ensure we have the exact number of rows requested
    if (nums.length < rows || sum <= 0) return generateFormulaQuestion(pairs, rows, allowSub, type);

    const expr = nums.map((n, i) => i === 0 ? n : (n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`)).join(' ') + ` = ${sum}`;
    return { sequence: nums, answer: sum, expr, nums };
}


async function saveNewUser() {
    const id = DOM.admin.newId.value.trim();
    const pass = DOM.admin.newPass.value.trim();

    if (!id || !pass) {
        alert("ID and Password are required.");
        return;
    }

    let users = normalizeStoredUsers();
    if (users.find(u => u.id === id)) {
        alert("User with this ID already exists.");
        return;
    }

    const role = normalizeUserRole(DOM.admin.newRole.value);
    const currentRole = normalizeUserRole(authState.currentUser?.role);

    if (currentRole === 'TEACHER' && role !== 'STUDENT') {
        alert('Teachers can create only student accounts.');
        return;
    }

    if (ServerSync.enabled) {
        try {
            const response = await fetch(buildApiUrl('/api/users'), {
                method: 'POST',
                headers: buildApiRequestHeaders({ 'Content-Type': 'application/json' }),
                body: JSON.stringify({
                    user: {
                        email: id,
                        password: pass,
                        role,
                        assignedTeacherId: currentRole === 'TEACHER' ? authState.currentUser.id : ''
                    }
                })
            });

            const payload = await response.json().catch(() => null);
            if (!response.ok) {
                throw new Error(payload?.error || 'Unable to create account');
            }

            const createdUser = payload?.user || {};
            users = normalizeStoredUsers().filter(user => {
                const existingEmail = normalizeKnownAccountIdentifier(user.email);
                const existingId = normalizeKnownAccountIdentifier(user.id);
                return existingEmail !== normalizeKnownAccountIdentifier(createdUser.email)
                    && existingId !== normalizeKnownAccountIdentifier(createdUser.id);
            });

            users.push({
                ...createdUser,
                id: createdUser.id || id,
                email: createdUser.email || id,
                role: normalizeUserRole(createdUser.role || role),
                status: createdUser.accountStatus || 'ACTIVE',
                accountStatus: createdUser.accountStatus || 'ACTIVE',
                createdBy: createdUser.createdBy || authState.currentUser.id,
                assignedTeacherId: createdUser.assignedTeacherId || (currentRole === 'TEACHER' ? authState.currentUser.id : ''),
                uiPermissions: {
                    ...getRoleDefaultPermissions(role),
                    ...(createdUser.uiPermissions && typeof createdUser.uiPermissions === 'object' ? createdUser.uiPermissions : {})
                }
            });

            localStorage.setItem('gsaUsers', JSON.stringify(users));
        } catch (error) {
            alert(error?.message || 'Unable to create account.');
            return;
        }
    } else {
        users.push({
            id,
            email: id,
            pass,
            password: pass,
            role,
            status: 'ACTIVE',
            accountStatus: 'ACTIVE',
            createdBy: authState.currentUser.id,
            assignedTeacherId: currentRole === 'TEACHER' ? authState.currentUser.id : '',
            uiPermissions: getRoleDefaultPermissions(role)
        });

        localStorage.setItem('gsaUsers', JSON.stringify(users));
    }

    DOM.admin.modalAdd.classList.add('hidden');
    renderUserTable();

    DOM.admin.newId.value = '';
    DOM.admin.newPass.value = '';
}

function handleAddUser() {
    DOM.admin.modalAdd.classList.remove('hidden');
    updateRoleScopedCreateOptions();
    if (DOM.admin.newRole) {
        DOM.admin.newRole.value = normalizeUserRole(authState.currentUser?.role) === 'OPERATOR' ? 'TEACHER' : 'STUDENT';
    }
}

function closePermissionsEditor() {
    const modal = document.getElementById('permissions-modal');
    if (modal) modal.classList.add('hidden');
    activePermissionEditorUserId = null;
}

function openPermissionsEditor(userId) {
    if (!canCurrentUserManagePermissions()) return;

    const users = normalizeStoredUsers();
    const user = users.find(entry => entry.id === userId);
    if (!user || normalizeUserRole(user.role) === 'OPERATOR') return;

    activePermissionEditorUserId = userId;
    const role = normalizeUserRole(user.role);
    const effectivePermissions = {
        ...getRoleDefaultPermissions(role),
        ...(user.uiPermissions || {})
    };

    const title = document.getElementById('permissions-modal-title');
    const subtitle = document.getElementById('permissions-modal-user');
    const grid = document.getElementById('permissions-checkbox-grid');
    const modal = document.getElementById('permissions-modal');

    if (title) title.textContent = `${role} Permissions`;
    if (subtitle) subtitle.textContent = `${user.email || user.id}`;
    if (grid) {
        grid.innerHTML = Object.entries(PERMISSION_FIELD_LABELS).map(([key, label]) => `
            <label style="display:flex; align-items:center; gap:10px; padding:10px 12px; border:1px solid #e2e8f0; border-radius:12px; background:#f8fbff;">
                <input type="checkbox" data-permission-key="${key}" ${effectivePermissions[key] ? 'checked' : ''}>
                <span style="font-weight:700; color:#0f172a;">${label}</span>
            </label>
        `).join('');
    }
    if (modal) modal.classList.remove('hidden');
}

function savePermissionEditorChanges() {
    if (!activePermissionEditorUserId) return;

    const users = normalizeStoredUsers();
    const userIndex = users.findIndex(entry => entry.id === activePermissionEditorUserId);
    if (userIndex === -1) return;

    const user = users[userIndex];
    const role = normalizeUserRole(user.role);
    const nextPermissions = { ...getRoleDefaultPermissions(role), ...(user.uiPermissions || {}) };

    document.querySelectorAll('#permissions-checkbox-grid input[data-permission-key]').forEach(input => {
        const key = input.getAttribute('data-permission-key');
        nextPermissions[key] = !!input.checked;
    });

    users[userIndex] = {
        ...user,
        uiPermissions: nextPermissions
    };
    localStorage.setItem('gsaUsers', JSON.stringify(users));

    if (normalizeKnownAccountIdentifier(authState.currentUser?.id) === normalizeKnownAccountIdentifier(user.id)) {
        authState.currentUser.uiPermissions = nextPermissions;
        applyRoleBasedInterface();
    }

    closePermissionsEditor();
    renderUserTable();
}

// --- Play Flow ---
let testState = {
    isActive: false,
    testId: null,
    testLabel: null,
    totalQuestions: 100,
    currentQIndex: 0,
    correctCount: 0,
    startTime: null,
    endTime: null,
    op: 'addsub',
    dig: 1,
    row: 3,
    timerInterval: null,
    timeLimit: 40 * 60 * 1000, // 40 minutes in milliseconds
    selectedLevel: null,
    questions: [],
    currentPage: 0,
    questionsPerPage: 5,
    totalPages: 0,
    renderQuestionsPage: null,
    refreshSessionHeader: null,
    lastSubmission: null,
    lastResultView: null,
    fullscreenEntered: false,
    fullscreenExitSubmitting: false
};

// Current authentication state
let authState = {
    currentUser: {
        id: '',
        email: '',
        role: 'STUDENT',
        fullName: '',
        uiPermissions: {}
    }
};
let activePermissionEditorUserId = null;
const PERMISSION_FIELD_LABELS = {
    canViewPracticeMaterials: 'Practice Mode',
    canViewTests: 'Test Mode',
    canViewSamplePapers: 'Sample Paper',
    canViewBrainGames: 'Brain Games',
    canViewLeaderboard: 'Leaderboard',
    canViewReports: 'Student Analysis',
    canViewVideoSection: 'Video Section',
    canManageUsers: 'Dashboard / User Management'
};
window.SoundManager = SoundManager;

function getRoleDefaultPermissions(role) {
    if (typeof getDefaultPermissions === 'function') {
        return getDefaultPermissions(role);
    }
    return {};
}

function getEffectiveUIPermissions(role = authState.currentUser?.role, uiPermissions = authState.currentUser?.uiPermissions) {
    return {
        ...getRoleDefaultPermissions(normalizeUserRole(role)),
        ...(uiPermissions && typeof uiPermissions === 'object' ? uiPermissions : {})
    };
}

function canCurrentUserManagePermissions() {
    return !!getEffectiveUIPermissions().canManagePermissions;
}

function isTeacherOwnedLocalStudent(user, teacherId = authState.currentUser?.id) {
    if (!user || normalizeUserRole(user.role) !== 'STUDENT') return false;
    const ownerId = normalizeKnownAccountIdentifier(teacherId);
    const createdBy = normalizeKnownAccountIdentifier(user.createdBy || '');
    const assignedTeacherId = normalizeKnownAccountIdentifier(user.assignedTeacherId || '');
    return !!ownerId && (createdBy === ownerId || assignedTeacherId === ownerId);
}

function getManageableUsers(users = normalizeStoredUsers()) {
    const currentRole = normalizeUserRole(authState.currentUser?.role);
    if (currentRole === 'OPERATOR') {
        return users;
    }
    if (currentRole === 'TEACHER') {
        return users.filter(user => isTeacherOwnedLocalStudent(user));
    }
    return [];
}

function updateRoleScopedCreateOptions() {
    if (!DOM?.admin?.newRole) return;

    const currentRole = normalizeUserRole(authState.currentUser?.role);
    const roleSelect = DOM.admin.newRole;
    const teacherOption = Array.from(roleSelect.options).find(option => option.value === 'TEACHER');
    const operatorOption = Array.from(roleSelect.options).find(option => option.value === 'OPERATOR');

    if (teacherOption) {
        teacherOption.hidden = currentRole !== 'OPERATOR';
        teacherOption.disabled = currentRole !== 'OPERATOR';
    }

    if (operatorOption) {
        operatorOption.hidden = currentRole !== 'OPERATOR';
        operatorOption.disabled = currentRole !== 'OPERATOR';
    }

    if (currentRole === 'TEACHER') {
        roleSelect.value = 'STUDENT';
    }
}

function getPrimaryVisibleViewId() {
    const visibleNav = Array.from(document.querySelectorAll('.nav-item'))
        .find(button => button.style.display !== 'none');
    return visibleNav?.dataset?.view || 'main-canvas';
}

function syncAnalyticsLabels() {
    const currentRole = normalizeUserRole(authState.currentUser?.role);
    const isStudent = currentRole === 'STUDENT';
    const titleText = isStudent ? 'Student Analysis' : 'Progress Dashboard';
    const subtitleText = isStudent
        ? 'Review your detailed progress, tests, and accuracy history.'
        : 'Review test activity and progress records.';

    const navSpan = document.querySelector('.nav-item[data-view="teacher-analytics"] span');
    if (navSpan) {
        navSpan.innerText = titleText;
        navSpan.setAttribute('data-i18n', titleText);
    }

    const headerTitle = document.querySelector('#teacher-analytics .dashboard-header h1');
    if (headerTitle) {
        headerTitle.innerText = titleText;
        headerTitle.setAttribute('data-i18n', titleText);
    }

    const headerSubtitle = document.querySelector('#teacher-analytics .dashboard-header p');
    if (headerSubtitle) {
        headerSubtitle.innerText = subtitleText;
        headerSubtitle.setAttribute('data-i18n', subtitleText);
    }

    const studentHeader = document.querySelector('#teacher-analytics th[data-i18n="Student"]');
    if (studentHeader) {
        const columnText = isStudent ? 'User' : 'Student';
        studentHeader.innerText = columnText;
        studentHeader.setAttribute('data-i18n', columnText);
    }
}

function applyRoleBasedInterface() {
    const currentRole = normalizeUserRole(authState.currentUser?.role);
    const permissions = getEffectiveUIPermissions();
    const viewVisibility = {
        'main-canvas': permissions.canViewPracticeMaterials || permissions.canViewDashboard,
        'test-dashboard': permissions.canViewTests,
        'leaderboard-dashboard': permissions.canViewLeaderboard,
        'staff-dashboard': permissions.canViewVideoSection,
        'user-management': permissions.canManageUsers,
        'teacher-analytics': permissions.canViewReports,
        'games-dashboard': permissions.canViewBrainGames,
        'sample-paper-canvas': permissions.canViewSamplePapers
    };

    document.querySelectorAll('.nav-item').forEach(button => {
        const nextView = button.dataset.view;
        const isVisible = viewVisibility[nextView] !== false;
        button.style.display = isVisible ? '' : 'none';
    });

    const addUserButton = document.getElementById('btn-add-user');
    if (addUserButton) {
        addUserButton.style.display = permissions.canManageUsers ? '' : 'none';
        addUserButton.textContent = currentRole === 'TEACHER' ? '+ Add Student' : '+ Create User';
    }

    syncRoleAwareManagementLabels();
    syncAnalyticsLabels();
    updateRoleScopedCreateOptions();

    if (window.currentViewId && viewVisibility[window.currentViewId] === false) {
        switchView(getPrimaryVisibleViewId());
    }
}

function stopPlay() {
    state.isPlaying = false;
    clearTimeout(state.timerId);
    clearTimeout(state.gapTimerId);
    window.speechSynthesis.cancel();

    if (!testState.isActive) {
        DOM.footer.btnPlay.innerText = t('Play');
    }
    DOM.canvas.flashNumber.innerText = '';

    const hasCurrent = !!state.currentQuestion;
    const useAtEndMode = shouldUsePracticeAtEndMode();
    DOM.footer.answerInput.disabled = useAtEndMode || !hasCurrent;
    DOM.footer.btnCheck.disabled = useAtEndMode || !hasCurrent;
    if (hasCurrent && !useAtEndMode) DOM.footer.answerInput.focus();
    setArenaSessionState(hasCurrent ? 'Awaiting Answer' : 'Ready');
    refreshPracticeExperiencePanels();
}

function resetPracticeSession() {
    state.practiceSession = {
        active: false,
        totalQuestions: 0,
        currentIndex: 0,
        questions: []
    };
}

function shouldUsePracticeAtEndMode() {
    return !testState.isActive
        && !isFormulaPracticeMode()
        && getSettingsFlashAnswerMode() === 'at-end';
}

const PRACTICE_AT_END_QUESTION_PAUSE_MS = 5000;

function startPracticeAtEndSession() {
    resetPracticeSession();
    state.practiceSession.active = true;
    state.practiceSession.totalQuestions = getSettingsFlashQuestionCount();
}

function isPracticeFocusModeActive() {
    return !!document.body && document.body.classList.contains('practice-focus-mode');
}

const PRACTICE_FOCUS_CONTROLS_HIDE_DELAY = 3000;
let practiceFocusControlsHideTimer = null;

function clearPracticeFocusControlsHideTimer() {
    if (practiceFocusControlsHideTimer) {
        window.clearTimeout(practiceFocusControlsHideTimer);
        practiceFocusControlsHideTimer = null;
    }
}

function schedulePracticeFocusControlsHide() {
    clearPracticeFocusControlsHideTimer();

    if (!isPracticeFocusModeActive() || !document.body) return;

    practiceFocusControlsHideTimer = window.setTimeout(() => {
        if (!document.body) return;
        document.body.classList.remove('practice-focus-controls-visible');
    }, PRACTICE_FOCUS_CONTROLS_HIDE_DELAY);
}

function showPracticeFocusControls() {
    if (!isPracticeFocusModeActive() || !document.body) return;

    document.body.classList.add('practice-focus-controls-visible');
    schedulePracticeFocusControlsHide();
}

function handlePracticeFocusPointerActivity() {
    if (!isPracticeFocusModeActive()) return;
    showPracticeFocusControls();
}

function syncPracticeFullscreenButton() {
    if (!DOM?.footer?.btnFullscreen) return;

    const isActive = isPracticeFocusModeActive();
    DOM.footer.btnFullscreen.innerText = t(
        isActive ? 'Exit Fullscreen' : 'Fullscreen'
    );
    DOM.footer.btnFullscreen.classList.toggle('is-active', isActive);
    DOM.footer.btnFullscreen.setAttribute('aria-pressed', isActive ? 'true' : 'false');
}

function setPracticeFocusMode(enabled) {
    if (!document.body) return;

    document.body.classList.toggle('practice-focus-mode', !!enabled);
    document.body.classList.toggle('practice-focus-controls-visible', !!enabled);

    const contentContainer = document.querySelector('.content-container');
    if (contentContainer) {
        contentContainer.scrollTop = 0;
        contentContainer.scrollLeft = 0;
    }

    if (enabled) {
        showPracticeFocusControls();
    } else {
        clearPracticeFocusControlsHideTimer();
        document.body.classList.remove('practice-focus-controls-visible');
    }

    syncPracticeFullscreenButton();
}

function togglePracticeFullscreen() {
    setPracticeFocusMode(!isPracticeFocusModeActive());
}

function isBrainGameFocusModeActive() {
    return !!document.body?.classList.contains('brain-game-focus-mode');
}

function syncBrainGameFullscreenButton() {
    const button = DOM?.games?.btnFullscreen || document.getElementById('btn-fullscreen-brain-game');
    if (!button) return;

    const isActive = isBrainGameFocusModeActive();
    button.innerText = t(isActive ? 'Exit Fullscreen' : 'Fullscreen');
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
}

function setBrainGameFocusMode(enabled) {
    if (!document.body) return;

    document.body.classList.toggle('brain-game-focus-mode', !!enabled);

    const contentContainer = document.querySelector('.content-container');
    if (contentContainer) {
        contentContainer.scrollTop = 0;
        contentContainer.scrollLeft = 0;
    }

    syncBrainGameFullscreenButton();
}

function toggleBrainGameFullscreen() {
    setBrainGameFocusMode(!isBrainGameFocusModeActive());
}

function parsePracticeExpression(expression) {
    const match = String(expression).trim().match(/^(\d+)\s*([xX\u00D7\u00F7?\/])\s*(\d+)$/);
    if (!match) return null;

    const rawOperator = match[2];
    const normalizedOperator = (rawOperator === '/' || rawOperator === '?' || rawOperator === '\u00F7')
        ? '\u00F7'
        : ((rawOperator.toLowerCase() === 'x' || rawOperator === '\u00D7') ? '\u00D7' : rawOperator);

    return {
        left: parseInt(match[1], 10),
        right: parseInt(match[3], 10),
        operator: normalizedOperator
    };
}

function getAbacusRodCountForDigits(digits = 1, decimalPlaces = 0) {
    const normalizedDigits = clampDigits(digits, 1);
    const normalizedDecimalPlaces = Math.max(0, parseInt(decimalPlaces, 10) || 0);
    const sideSpan = Math.max(normalizedDigits - 1, normalizedDecimalPlaces);
    return Math.max(1, (sideSpan * 2) + 1);
}

function getNumberDigitCount(value) {
    const normalized = String(value ?? '').replace(/[^\d]/g, '');
    return Math.max(1, normalized.length || 1);
}

function getPracticeFlashAbacusRodCount() {
    const digits = clampDigits(DOM?.settings?.digits?.value, 1);
    const decimalConfig = getDecimalPracticeConfig();
    const decimalPlaces = decimalConfig.enabled && isDecimalPracticeActive()
        ? decimalConfig.places
        : 0;
    return getAbacusRodCountForDigits(digits, decimalPlaces);
}

function getPracticeOperationAbacusRodCounts(parsed) {
    const practiceShellOp = getPracticeShellOpValue();
    const currentOp = getCurrentPracticeOpValue() || practiceShellOp || 'addsub';

    if (practiceShellOp === 'multiply' || currentOp === 'multiply') {
        return {
            left: getAbacusRodCountForDigits(clampDigits(DOM?.settings?.mulD1?.value, getNumberDigitCount(parsed?.left))),
            right: getAbacusRodCountForDigits(clampDigits(DOM?.settings?.mulD2?.value, getNumberDigitCount(parsed?.right)))
        };
    }

    if (practiceShellOp === 'divide' || currentOp === 'divide') {
        return {
            left: getAbacusRodCountForDigits(clampDigits(DOM?.settings?.divD1?.value, getNumberDigitCount(parsed?.left))),
            right: getAbacusRodCountForDigits(clampDigits(DOM?.settings?.divD2?.value, getNumberDigitCount(parsed?.right)))
        };
    }

    const fallbackDigits = getAbacusRodCountForDigits(clampDigits(DOM?.settings?.digits?.value, getNumberDigitCount(parsed?.left)));
    return {
        left: fallbackDigits,
        right: fallbackDigits
    };
}

function shouldPadPracticeFlashValue(value, digits = clampDigits(DOM?.settings?.digits?.value, 1)) {
    if (digits <= 1) return false;
    if (parsePracticeExpression(value)) return false;

    const normalized = String(value ?? '').trim();
    if (!normalized || normalized.includes('.')) return false;

    return Number.isFinite(Number(normalized));
}

function formatPracticeFlashMagnitude(value, digits = clampDigits(DOM?.settings?.digits?.value, 1)) {
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) return String(value ?? '');

    const magnitude = String(Math.abs(Math.trunc(numericValue)));
    return digits > 1 ? magnitude.padStart(digits, '0') : magnitude;
}

function formatPracticeFlashValue(value, digits = clampDigits(DOM?.settings?.digits?.value, 1)) {
    if (!shouldPadPracticeFlashValue(value, digits)) {
        return String(value);
    }

    const numericValue = Number(value);
    const sign = numericValue < 0 ? '-' : '';
    return `${sign}${formatPracticeFlashMagnitude(numericValue, digits)}`;
}

function formatPracticeReviewExpression(question, digits = clampDigits(DOM?.settings?.digits?.value, 1)) {
    if (!question || question.kind === 'formula-blank') {
        return question?.expr || '';
    }

    const sequence = Array.isArray(question.sequence) ? question.sequence : [];
    if (!sequence.length || !sequence.every(value => shouldPadPracticeFlashValue(value, digits))) {
        return question?.expr || '';
    }

    const formattedSequence = sequence.map((value, index) => {
        const numericValue = Number(value);
        const magnitude = formatPracticeFlashMagnitude(numericValue, digits);

        if (index === 0) {
            return numericValue < 0 ? `-${magnitude}` : magnitude;
        }

        return numericValue < 0 ? `- ${magnitude}` : `+ ${magnitude}`;
    }).join(' ');

    const answerValue = Number(question.answer);
    if (!Number.isFinite(answerValue)) {
        return question?.expr || formattedSequence;
    }

    const answerDisplay = answerValue < 0
        ? `-${formatPracticeFlashMagnitude(answerValue, digits)}`
        : formatPracticeFlashMagnitude(answerValue, digits);

    return `${formattedSequence} = ${answerDisplay}`;
}

function renderPracticeOperationAbacus(expression, container) {
    const parsed = parsePracticeExpression(expression);
    if (!parsed) return false;
    const rodCounts = getPracticeOperationAbacusRodCounts(parsed);

    container.innerHTML = `
        <div class="practice-operation-abacus">
            <div class="practice-abacus-slot" id="practice-abacus-left-slot"></div>
            <div class="practice-operation-sign">${parsed.operator}</div>
            <div class="practice-abacus-slot" id="practice-abacus-right-slot"></div>
        </div>
    `;

    setTimeout(() => {
        const leftSlot = document.getElementById('practice-abacus-left-slot');
        const rightSlot = document.getElementById('practice-abacus-right-slot');
        if (!leftSlot || !rightSlot) return;

        renderDigitalAbacus(rodCounts.left, false, leftSlot);
        renderDigitalAbacus(rodCounts.right, false, rightSlot);

        const leftAbacus = leftSlot.querySelector('.abacus-component');
        const rightAbacus = rightSlot.querySelector('.abacus-component');
        if (!leftAbacus || !rightAbacus) return;

        leftAbacus.id = 'practice-abacus-left';
        rightAbacus.id = 'practice-abacus-right';

        setAbacusValue('practice-abacus-left', parsed.left);
        setAbacusValue('practice-abacus-right', parsed.right);
    }, 10);

    return true;
}
// Helper function to display number based on view setting
function displayNumberWithView(num, container) {
    console.log('displayNumberWithView called:', num, 'viewMode:', DOM.settings.displayView ? DOM.settings.displayView.value : 'number');

    const viewMode = DOM.settings.displayView ? DOM.settings.displayView.value : 'number';
    const isPowerExpression = String(num ?? '').includes('\u00B2') || String(num ?? '').includes('\u00B3');
    const isRootExpression = String(num ?? '').includes('\u221A') || String(num ?? '').includes('\u221B');
    const isOperationExpression = !!parsePracticeExpression(num) || isPowerExpression || isRootExpression;
    const renderedNum = formatPracticeFlashValue(num);

    if (viewMode === 'number') {
        container.innerHTML = `<div style="font-size: inherit;">${renderedNum}</div>`;
    } else if (viewMode === 'abacus') {
        if (isPowerExpression || isRootExpression) {
            container.innerHTML = `<div style="font-size: inherit;">${renderedNum}</div>`;
            return;
        }

        if (isOperationExpression && renderPracticeOperationAbacus(num, container)) {
            return;
        }

        const columns = getPracticeFlashAbacusRodCount();

        console.log('Rendering abacus with', columns, 'columns');
        container.innerHTML = '<div class="practice-flash-abacus-wrap"><div id="flash-abacus-display"></div></div>';
        setTimeout(() => {
            const abacusContainer = document.getElementById('flash-abacus-display');
            console.log('Abacus container found:', !!abacusContainer);
            if (abacusContainer) {
                renderDigitalAbacus(columns, false, abacusContainer);
                console.log('Abacus rendered, setting value:', num);
                setAbacusValue('digital-abacus', num);
            } else {
                console.error('flash-abacus-display not found!');
            }
        }, 10);
    } else if (viewMode === 'both') {
        state.displayToggle = !state.displayToggle;

        if (state.displayToggle) {
            if (isPowerExpression || isRootExpression) {
                container.innerHTML = `<div style="font-size: inherit;">${renderedNum}</div>`;
                return;
            }

            if (isOperationExpression && renderPracticeOperationAbacus(num, container)) {
                return;
            }

            const columns = getPracticeFlashAbacusRodCount();
            container.innerHTML = '<div class="practice-flash-abacus-wrap"><div id="flash-abacus-display"></div></div>';
            setTimeout(() => {
                const abacusContainer = document.getElementById('flash-abacus-display');
                if (abacusContainer) {
                    renderDigitalAbacus(columns, false, abacusContainer);
                    setAbacusValue('digital-abacus', num);
                }
            }, 10);
        } else {
            container.innerHTML = `<div style="font-size: inherit;">${renderedNum}</div>`;
        }
    }
}

function updateArenaConfigBadge() {
    const configLabel = document.getElementById('arena-config-label');
    if (!configLabel) return;
    configLabel.textContent = '';
    configLabel.style.display = 'none';
    refreshPracticeExperiencePanels();
}

function getPracticeShellOpValue() {
    try {
        return currentPracticeOp || null;
    } catch (e) {
        return null;
    }
}

function isFormulaPracticeMode() {
    return getPracticeShellOpValue() === 'formula';
}

const DEFAULT_PRACTICE_LEVEL_TYPE = 'soroban-direct';

function normalizePracticeLevelType(levelType) {
    return levelType || DEFAULT_PRACTICE_LEVEL_TYPE;
}

function getCurrentPracticeOpValue() {
    const shellOp = getPracticeShellOpValue();
    const levelType = normalizePracticeLevelType(
        DOM.settings && DOM.settings.levelType ? DOM.settings.levelType.value : ''
    );

    if (shellOp === 'multiply' || shellOp === 'divide' || shellOp === 'pro-practice' || shellOp === 'formula') {
        return shellOp;
    }

    return levelType || shellOp || DEFAULT_PRACTICE_LEVEL_TYPE;
}

function practiceTypeAllowsSubtractions(type = getCurrentPracticeOpValue()) {
    const normalizedType = normalizePracticeLevelType(type);

    if (normalizedType === 'formula' || normalizedType === 'multiply' || normalizedType === 'divide' || normalizedType === 'pro-practice') {
        return false;
    }

    if (normalizedType === 'addsub') {
        return true;
    }

    if (normalizedType.startsWith('soroban-')) {
        if (normalizedType.endsWith('-plus')) {
            return false;
        }
        return true;
    }

    return true;
}

function getPracticeTypeLabel(levelType) {
    if (levelType === 'multiply') {
        return t(getMultiplyPracticeMeta().label);
    }

    if (levelType === 'divide') {
        return t(getDividePracticeMeta().label);
    }

    const typeNames = {
        'addsub': 'Addition & Subtraction',
        'formula': 'Practice Formula',
        'divide': 'Division',
        'pro-practice': 'Pro Practice',
        'soroban-direct-plus': 'Without Formula (+)',
        'soroban-direct-minus': 'Without Formula (-)',
        'soroban-direct': 'Without Formula',
        'soroban-small-plus': 'Small Friends (+)',
        'soroban-small-minus': 'Small Friends (-)',
        'soroban-small': 'Small Friends (+ & -)',
        'soroban-big-plus': 'Big Friends (+)',
        'soroban-big-minus': 'Big Friends (-)',
        'soroban-big': 'Big Friends (+ & -)',
        'soroban-combo-plus': 'Combination (+)',
        'soroban-combo-minus': 'Combination (-)',
        'soroban-combo': 'Combination (+ & -)',
        'soroban-mixed': 'All Formulas (+ & -)',
        'soroban-combined-plus': 'Small + Big + Combination (Plus Combined)',
        'soroban-combined-minus': 'Small + Big + Combination (Minus Combined)'
    };

    return t(typeNames[levelType] || 'Practice');
}

function getPracticeDisplayLabel(viewMode) {
    const labels = {
        'number': 'Number View',
        'abacus': 'Abacus View',
        'both': 'Number + Abacus'
    };

    return t(labels[viewMode] || 'Number View');
}

function getPracticeFocusTip(levelType) {
    if (levelType === 'formula') {
        return t('Read the formula family, fill one missing part, and learn the pattern step by step.');
    }
    if (levelType === 'multiply') {
        return t(getMultiplyPracticeMeta().focusTip);
    }
    if (levelType === 'divide') {
        return t(getDividePracticeMeta().focusTip);
    }
    if (levelType === 'pro-practice') {
        return t('Stay calm when the operation changes and solve step by step.');
    }
    if (levelType === 'soroban-big-minus') {
        return t('Big Friends (-) borrows from 10, so 10 to 18 can appear even in 1-digit practice.');
    }
    if (levelType === 'soroban-big') {
        return t('Big Friends (+ & -) can show 10 to 18 on minus steps because the minus formula borrows from 10.');
    }
    if (levelType === 'soroban-combo-minus') {
        return t('Combination (-) uses 10-borrow with 5-bead support, so 11 to 14 can appear even in 1-digit practice.');
    }
    if (levelType === 'soroban-combo') {
        return t('Combination (+ & -) can show 10+ on minus steps because the minus formula uses 10-borrow.');
    }
    if (levelType === 'soroban-combined-minus') {
        return t('This minus-combined mode includes borrow formulas, so 10+ starting numbers are normal in 1-digit practice.');
    }
    if (levelType === 'soroban-mixed') {
        return t('Mixed formulas can include borrow-based minus steps, so 10+ starting numbers may appear in 1-digit practice.');
    }
    return t('Track the running total after every flash.');
}

function setFormulaPracticeTone(tone) {
    if (!DOM?.canvas?.formulaPanel) return;
    DOM.canvas.formulaPanel.classList.remove('is-small', 'is-big', 'is-combo', 'is-idle');
    DOM.canvas.formulaPanel.classList.add(tone ? `is-${tone}` : 'is-idle');
}

function getFormulaPracticeInput() {
    return document.getElementById('formula-blank-input');
}

function renderFormulaPracticeIdleCard() {
    if (!DOM?.canvas?.formulaPanel || !DOM.canvas.formulaEquation) return;

    const filterMeta = getFormulaPracticeFilterMeta();
    setFormulaPracticeTone('');
    DOM.canvas.formulaFamily.textContent = t(filterMeta.label);
    DOM.canvas.formulaTitle.textContent = t('Tap Play to reveal a random formula');
    DOM.canvas.formulaEquation.innerHTML = '';
    updateFormulaPracticeOptionButtons();
}

function renderFormulaPracticeQuestion(question, options = {}) {
    if (!question || question.kind !== 'formula-blank' || !DOM?.canvas?.formulaPanel || !DOM.canvas.formulaEquation) return;

    const review = !!options.review;
    const isCorrect = !!options.isCorrect;
    setFormulaPracticeTone(question.tone);
    DOM.canvas.formulaFamily.textContent = t(question.family);
    DOM.canvas.formulaTitle.textContent = t('Complete the missing formula part');
    updateFormulaPracticeOptionButtons();

    const answerWidth = Math.max(4, String(question.answer || '').length + 2);
    const equationMarkup = question.parts.map((part, index) => {
        if (index === question.blankIndex) {
            if (review) {
                return `<span class="formula-token formula-token-answer ${isCorrect ? 'is-correct' : 'is-reveal'}">${question.answer}</span>`;
            }

            return `<input id="formula-blank-input" class="formula-blank-input" type="text" inputmode="text" autocomplete="off" spellcheck="false" maxlength="3" style="width:${answerWidth}ch" placeholder="?">`;
        }

        if (part === '=') {
            return '<span class="formula-token formula-token-equals">=</span>';
        }

        return `<span class="formula-token">${part}</span>`;
    }).join('');

    DOM.canvas.formulaEquation.innerHTML = equationMarkup;
    DOM.canvas.formulaPanel.classList.remove('hidden');

    if (!review) {
        const formulaInput = getFormulaPracticeInput();
        if (formulaInput) {
            formulaInput.addEventListener('input', () => {
                formulaInput.value = sanitizeFormulaBlankValue(formulaInput.value);
            });
            formulaInput.addEventListener('keydown', (event) => {
                if (event.key === 'Enter') {
                    event.preventDefault();
                    checkAnswer();
                }
            });
            window.setTimeout(() => formulaInput.focus(), 30);
        }
    }
}

function launchFormulaPracticeQuestion(forceNew = true) {
    if (forceNew || !state.currentQuestion || state.currentQuestion.kind !== 'formula-blank') {
        state.currentQuestion = generateFormulaBlankQuestion();
    }

    state.currentQuestion.reviewed = false;
    state.currentQuestion.wasCorrect = false;

    state.isPlaying = false;
    DOM.footer.btnPlay.innerText = t('Play');
    DOM.footer.answerInput.value = '';
    DOM.footer.answerInput.disabled = true;
    DOM.footer.btnCheck.disabled = false;

    const dashboard = document.getElementById('practice-dashboard');
    const arena = document.getElementById('practice-arena');
    if (dashboard) dashboard.classList.add('hidden');
    if (arena) arena.classList.remove('hidden');

    updateArenaConfigBadge();

    const arenaMain = DOM.canvas.flashNumber ? DOM.canvas.flashNumber.parentElement : null;
    if (arenaMain) arenaMain.classList.remove('is-answer-review');

    DOM.canvas.flashNumber.classList.add('hidden');
    DOM.canvas.flashNumber.innerText = '';
    DOM.canvas.expressionDisplay.classList.add('hidden');
    DOM.canvas.resultMessage.classList.add('hidden');
    renderFormulaPracticeQuestion(state.currentQuestion, { review: false });
    setArenaSessionState('Awaiting Answer');
    refreshPracticeExperiencePanels();
}

function setArenaSessionState(labelKey) {
    const stateEl = document.getElementById('arena-session-state');
    if (!stateEl) return;
    const practiceArena = document.getElementById('practice-arena');

    const stateMap = {
        'Ready': 'ready',
        'Flashing': 'flashing',
        'Awaiting Answer': 'awaiting-answer',
        'Answer Reviewed': 'answer-reviewed'
    };

    stateEl.dataset.state = stateMap[labelKey] || 'ready';
    stateEl.textContent = t(labelKey);
    if (practiceArena) {
        practiceArena.classList.toggle('is-idle', labelKey === 'Ready');
    }
}

function syncPracticeSelectionCards() {
    const shellOp = getPracticeShellOpValue() || 'addsub';
    const activeOp = shellOp === 'formula' ? 'multiply' : shellOp;
    document.querySelectorAll('.practice-card').forEach(card => {
        card.classList.toggle('is-selected', card.dataset.op === activeOp);
    });
}

function refreshPracticeExperiencePanels() {
    const activeOp = getCurrentPracticeOpValue() || normalizePracticeLevelType(DOM.settings.levelType ? DOM.settings.levelType.value : '');
    const shellOp = getPracticeShellOpValue() || '';
    const viewMode = DOM.settings.displayView ? DOM.settings.displayView.value : 'number';
    const formulaMode = shellOp === 'formula';
    const canCheckFormula = !!(state.currentQuestion?.kind === 'formula-blank' && !state.currentQuestion.reviewed);
    let displayLabel = getPracticeDisplayLabel(viewMode);
    const dailyCount = DOM.canvas.practiceCountToday ? (DOM.canvas.practiceCountToday.innerText || '0') : '0';
    const digitsValue = DOM.settings.digits ? clampDigits(DOM.settings.digits.value, 1) : 1;
    const rowsValue = DOM.settings.rows ? Math.max(1, parseInt(DOM.settings.rows.value, 10) || 1) : 1;
    let rowsLabel = String(rowsValue);
    let speedValue = DOM.settings.flash ? `${formatFlashSecondsValue(DOM.settings.flash.value || '1')}s` : '1.0s';

    if (formulaMode) {
        displayLabel = t('Formula Card');
        rowsLabel = '1';
        speedValue = t('Self paced');
    }

    const setText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };

    setText('practice-overview-count', dailyCount);
    setText('practice-overview-focus', getPracticeTypeLabel(activeOp));
    setText('practice-overview-display', displayLabel);
    setText('arena-stat-operation', getPracticeTypeLabel(activeOp));
    setText('arena-stat-digits', String(digitsValue));
    setText('arena-stat-rows', rowsLabel);
    setText('arena-stat-speed', speedValue);
    setText('arena-stat-view', displayLabel);
    setText('arena-focus-tip', getPracticeFocusTip(activeOp));

    const stateEl = document.getElementById('arena-session-state');
    if (stateEl) {
        const labelByState = {
            'ready': 'Ready',
            'flashing': 'Flashing',
            'awaiting-answer': 'Awaiting Answer',
            'answer-reviewed': 'Answer Reviewed'
        };
        stateEl.textContent = t(labelByState[stateEl.dataset.state] || 'Ready');
    }

    const practiceArena = document.getElementById('practice-arena');
    if (practiceArena) {
        practiceArena.classList.toggle('is-formula-mode', formulaMode);
    }

    if (DOM.footer?.btnSettings) {
        DOM.footer.btnSettings.classList.toggle('hidden', formulaMode);
    }

    const footerAnswerRegion = document.querySelector('.practice-footer-bar .footer-right');
    if (footerAnswerRegion) {
        footerAnswerRegion.classList.toggle('hidden', shouldUsePracticeAtEndMode());
    }

    if (formulaMode) {
        if (DOM.footer?.btnPlay) {
            DOM.footer.btnPlay.innerText = t(canCheckFormula ? 'Check' : 'Play');
        }
        if (DOM.footer?.answerInput) {
            DOM.footer.answerInput.disabled = true;
        }
        if (DOM.footer?.btnCheck) {
            DOM.footer.btnCheck.disabled = !canCheckFormula;
        }
    } else if (shouldUsePracticeAtEndMode()) {
        if (DOM.footer?.answerInput) {
            DOM.footer.answerInput.disabled = true;
            DOM.footer.answerInput.value = '';
        }
        if (DOM.footer?.btnCheck) {
            DOM.footer.btnCheck.disabled = true;
        }
    }

    if (DOM.canvas?.formulaPanel) {
        if (formulaMode) {
            DOM.canvas.formulaPanel.classList.remove('hidden');
            if (state.currentQuestion?.kind === 'formula-blank') {
                renderFormulaPracticeQuestion(state.currentQuestion, {
                    review: !!state.currentQuestion.reviewed,
                    isCorrect: !!state.currentQuestion.wasCorrect
                });
            } else {
                renderFormulaPracticeIdleCard();
            }
        } else {
            DOM.canvas.formulaPanel.classList.add('hidden');
        }
    }

    syncPracticeSelectionCards();
}

function startPlay(isReplay = false) {
    if (isFormulaPracticeMode()) {
        if (state.currentQuestion?.kind === 'formula-blank' && !state.currentQuestion.reviewed) {
            checkAnswer();
            return;
        }
        launchFormulaPracticeQuestion(!isReplay || !state.currentQuestion || state.currentQuestion.kind !== 'formula-blank');
        return;
    }

    if (state.isPlaying) {
        if (testState.isActive) return; // Prevent stopping official test midway
        stopPlay();
        return;
    }

    const useAtEndMode = shouldUsePracticeAtEndMode();
    if (useAtEndMode && (!state.practiceSession.active || !isReplay)) {
        startPracticeAtEndSession();
    }
    if (useAtEndMode && state.practiceSession.currentIndex >= state.practiceSession.totalQuestions) {
        showPracticeAtEndAnswerForm();
        return;
    }

    // Force voice loading on play button click (user interaction)
    if (voices.length === 0) {
        console.log('No voices loaded, forcing load on Play click...');
        safeLoadVoices();
        // Try multiple times to ensure voices load
        setTimeout(() => safeLoadVoices(), 100);
        setTimeout(() => safeLoadVoices(), 500);
        setTimeout(() => safeLoadVoices(), 1000);
    }

    // Wake up speech synthesis with user interaction
    try {
        window.speechSynthesis.cancel();
        const wakeUp = new SpeechSynthesisUtterance('');
        window.speechSynthesis.speak(wakeUp);
        console.log('Speech synthesis woken up on Play click');
    } catch (e) {
        console.error('Failed to wake up speech synthesis:', e);
    }

    if (!isReplay || !state.currentQuestion) {
        if (testState.isActive) {
            // Force strict mode settings for the duration of the test
            DOM.settings.digits.value = clampDigits(testState.dig, 4);
            DOM.settings.rows.value = testState.row;
        }
        state.currentQuestion = generateQuestion();
        if (useAtEndMode) {
            state.practiceSession.questions.push(state.currentQuestion);
            state.practiceSession.currentIndex += 1;
        }
    }

    state.isPlaying = true;
    setArenaSessionState('Flashing');

    // UI Reset
    DOM.footer.btnPlay.innerText = t('Stop');
    if (testState.isActive) {
        DOM.footer.btnPlay.innerText = `Test: Q${testState.currentQIndex + 1}/${testState.totalQuestions}`;
    }


    DOM.footer.answerInput.value = '';
    DOM.footer.answerInput.disabled = true;
    DOM.footer.btnCheck.disabled = true;

    // Clear Canvas & Show Arena
    const dashboard = document.getElementById('practice-dashboard');
    const arena = document.getElementById('practice-arena');
    if (dashboard) dashboard.classList.add('hidden');
    if (arena) arena.classList.remove('hidden');

    updateArenaConfigBadge();

    const arenaMain = DOM.canvas.flashNumber ? DOM.canvas.flashNumber.parentElement : null;
    if (arenaMain) arenaMain.classList.remove('is-answer-review');
    DOM.canvas.flashNumber.classList.remove('hidden');
    DOM.canvas.expressionDisplay.classList.add('hidden');
    DOM.canvas.resultMessage.classList.add('hidden');
    DOM.canvas.flashNumber.innerText = '';
    DOM.footer.answerInput.blur(); // Remove focus so typing doesn't accidentally happen

    const timeout = 1000;
    const flashMs = Math.round(parseFloat(DOM.settings.flash.value) * 1000);

    state.flashIndex = 0;

    // Initial delay before starting
    state.timerId = setTimeout(() => flashNext(flashMs), timeout);
}

function flashNext(flashMs) {
    if (state.flashIndex < state.currentQuestion.sequence.length) {
        let num = state.currentQuestion.sequence[state.flashIndex];
        const renderedNum = formatPracticeFlashValue(num);

        // Check if we should use abacus display
        const viewMode = DOM.settings.displayView ? DOM.settings.displayView.value : 'number';

        if (viewMode === 'abacus' || viewMode === 'both') {
            // Use displayNumberWithView for abacus display
            displayNumberWithView(num, DOM.canvas.flashNumber);
        } else {
            // Default number display
            DOM.canvas.flashNumber.innerText = renderedNum;

            // Add responsive class based on digit count
            // For multiplication/division, count all digits in the expression
            const numStr = renderedNum.toString().replace(/[^0-9]/g, ''); // Remove non-digits
            const digitCount = numStr.length;

            // Remove all digit classes
            DOM.canvas.flashNumber.className = 'flash-number';

            // Add appropriate digit class
            // For expressions with operators, use a slightly smaller size
            if (
                renderedNum.toString().includes('x') ||
                renderedNum.toString().includes('\u00D7') ||
                renderedNum.toString().includes('\u00F7') ||
                renderedNum.toString().includes('?') ||
                renderedNum.toString().includes('\u00B2') ||
                renderedNum.toString().includes('\u00B3') ||
                renderedNum.toString().includes('\u221A') ||
                renderedNum.toString().includes('\u221B')
            ) {
                // Multiplication/Division expressions - use digit count of longest number
                const numbers = renderedNum.toString().match(/\d+/g) || [];
                const maxDigits = Math.max(...numbers.map(n => n.length));
                DOM.canvas.flashNumber.classList.add(`digits-${Math.min(maxDigits + 1, 9)}`);
            } else if (digitCount > 0) {
                DOM.canvas.flashNumber.classList.add(`digits-${Math.min(digitCount, 9)}`);
            }
        }

        // Flashing duration logic: mostly visible, micro gap to separate repeated numbers
        const visibleTime = Math.max(10, flashMs * 0.9);
        const gapTime = flashMs - visibleTime;

        speak(num, visibleTime);
        console.log('DEBUG: speak() was called with num=' + num);
        state.flashIndex++;

        state.timerId = setTimeout(() => {
            DOM.canvas.flashNumber.innerText = '';

            // Check if this was the last number
            const isLastNumber = state.flashIndex >= state.currentQuestion.sequence.length;

            // Gap before next
            state.gapTimerId = setTimeout(() => {
                if (isLastNumber) {
                    // Add extra delay after last number to let voice finish
                    setTimeout(() => flashNext(flashMs), 300);
                } else {
                    flashNext(flashMs);
                }
            }, gapTime);
        }, visibleTime);

    } else {
        // Finished sequence
        state.isPlaying = false;
        DOM.footer.btnPlay.innerText = t('Play');
        if (shouldUsePracticeAtEndMode()) {
            DOM.canvas.flashNumber.innerText = '?';
            DOM.canvas.flashNumber.className = 'flash-number question-symbol';
            DOM.canvas.flashNumber.classList.remove('hidden');
            DOM.canvas.expressionDisplay.classList.add('hidden');
            DOM.canvas.resultMessage.classList.add('hidden');
            window.speechSynthesis.cancel();
            setArenaSessionState('Awaiting Answer');

            state.timerId = setTimeout(() => {
                DOM.canvas.flashNumber.innerText = '';
                DOM.canvas.flashNumber.classList.add('hidden');

                if (state.practiceSession.currentIndex >= state.practiceSession.totalQuestions) {
                    showPracticeAtEndAnswerForm();
                } else {
                    setArenaSessionState('Flashing');
                    state.currentQuestion = null;
                    startPlay(true);
                }
            }, PRACTICE_AT_END_QUESTION_PAUSE_MS);
            refreshPracticeExperiencePanels();
            return;
        }

        DOM.canvas.flashNumber.innerText = '?'; // Signal time to answer

        // Reset to default size for question mark
        DOM.canvas.flashNumber.className = 'flash-number question-symbol';

        // Stop any ongoing speech immediately when input becomes active
        window.speechSynthesis.cancel();

        // Re-enable input
        DOM.footer.answerInput.disabled = false;
        DOM.footer.btnCheck.disabled = false;
        DOM.footer.answerInput.focus();
        setArenaSessionState('Awaiting Answer');
        refreshPracticeExperiencePanels();
    }
}

// --- Check Flow ---
function checkAnswer() {
    if (!state.currentQuestion) return;

    if (state.currentQuestion.kind === 'formula-blank') {
        const formulaInput = getFormulaPracticeInput();
        const userAns = sanitizeFormulaBlankValue(formulaInput ? formulaInput.value : '');
        if (!userAns) return;

        const expectedAnswer = state.currentQuestion.answer;
        const isCorrect = normalizeFormulaToken(userAns) === normalizeFormulaToken(expectedAnswer);

        state.currentQuestion.userAnswer = userAns;
        state.currentQuestion.reviewed = true;
        state.currentQuestion.wasCorrect = isCorrect;

        DOM.canvas.flashNumber.innerText = '';
        DOM.canvas.flashNumber.classList.add('hidden');
        const arenaMain = DOM.canvas.flashNumber ? DOM.canvas.flashNumber.parentElement : null;
        if (arenaMain) arenaMain.classList.add('is-answer-review');

        renderFormulaPracticeQuestion(state.currentQuestion, { review: true, isCorrect });
        DOM.canvas.expressionDisplay.innerText = state.currentQuestion.expr;
        DOM.canvas.expressionDisplay.classList.remove('hidden');

        DOM.canvas.resultMessage.innerText = isCorrect
            ? t('Correct')
            : `${t('Incorrect')} | ${t('Correct answer')}: ${expectedAnswer}`;
        DOM.canvas.resultMessage.className = `result-message ${isCorrect ? 'correct' : 'incorrect'}`;
        DOM.canvas.resultMessage.classList.remove('hidden');
        setArenaSessionState('Answer Reviewed');
        refreshPracticeExperiencePanels();

        if (window.SoundManager) {
            SoundManager.play(isCorrect ? 'success' : 'error');
        }

        state.history.push({
            expr: state.currentQuestion.expr,
            userAns: userAns,
            isCorrect: isCorrect
        });
        renderHistory();
        savePracticeHistory();

        DOM.footer.answerInput.disabled = true;
        DOM.footer.btnCheck.disabled = true;

        updateDailyPractice(isCorrect);
        DOM.footer.btnPlay.focus();
        return;
    }

    const userAnsStr = DOM.footer.answerInput.value.trim();
    if (userAnsStr === '') return;
    const expectsExactInteger = state.currentQuestion.answerKind === 'integer-string';
    let userAns = userAnsStr;
    let isCorrect = false;

    if (expectsExactInteger) {
        const normalizedUserAnswer = normalizeExactIntegerAnswer(userAnsStr);
        if (!normalizedUserAnswer) return;

        userAns = normalizedUserAnswer;
        isCorrect = normalizedUserAnswer === normalizeExactIntegerAnswer(state.currentQuestion.answer);
    } else {
        userAns = parseFloat(userAnsStr);
        if (!Number.isFinite(userAns)) return;

        const questionDecimalPlaces = Math.max(0, parseInt(state.currentQuestion.decimalPlaces, 10) || 0);
        const tolerance = questionDecimalPlaces > 0 ? (0.5 / Math.pow(10, questionDecimalPlaces)) : 0;
        isCorrect = questionDecimalPlaces > 0
            ? (Math.abs(userAns - state.currentQuestion.answer) <= tolerance)
            : (userAns === state.currentQuestion.answer);
    }

    // Feedback View
    DOM.canvas.flashNumber.innerText = ''; // Clear the '?'
    DOM.canvas.flashNumber.classList.add('hidden');
    const arenaMain = DOM.canvas.flashNumber ? DOM.canvas.flashNumber.parentElement : null;
    if (arenaMain) arenaMain.classList.add('is-answer-review');

    const formattedExpression = formatPracticeReviewExpression(state.currentQuestion);
    DOM.canvas.expressionDisplay.innerText = formattedExpression;
    DOM.canvas.expressionDisplay.classList.remove('hidden');

    DOM.canvas.resultMessage.innerText = isCorrect ? t('Correct') : t('Incorrect');
    DOM.canvas.resultMessage.className = `result-message ${isCorrect ? 'correct' : 'incorrect'}`;
    DOM.canvas.resultMessage.classList.remove('hidden');
    setArenaSessionState('Answer Reviewed');
    refreshPracticeExperiencePanels();

    if (window.SoundManager) {
        SoundManager.play(isCorrect ? 'success' : 'error');
    }

    // Append to History
    state.history.push({
        expr: formattedExpression,
        userAns: userAns,
        isCorrect: isCorrect
    });
    renderHistory();
    savePracticeHistory();

    // Lock inputs to force new play
    DOM.footer.answerInput.disabled = true;
    DOM.footer.btnCheck.disabled = true;

    if (testState.isActive) {
        if (isCorrect) testState.correctCount++;
        testState.currentQIndex++;

        if (testState.currentQIndex >= testState.totalQuestions) {
            setTimeout(endTest, 1500);
        } else {
            setTimeout(() => startPlay(false), 1500);
        }
    } else {
        updateDailyPractice(isCorrect);
        DOM.footer.btnPlay.focus();
    }
}

function evaluatePracticeQuestionAnswer(question, rawValue) {
    const userAnsStr = String(rawValue ?? '').trim();
    if (!userAnsStr) {
        return { isAnswered: false, isCorrect: false, userAns: '', displayAnswer: '' };
    }

    const expectsExactInteger = question?.answerKind === 'integer-string';
    if (expectsExactInteger) {
        const normalizedUserAnswer = normalizeExactIntegerAnswer(userAnsStr);
        if (!normalizedUserAnswer) {
            return { isAnswered: false, isCorrect: false, userAns: '', displayAnswer: '' };
        }

        const normalizedCorrectAnswer = normalizeExactIntegerAnswer(question?.answer);
        return {
            isAnswered: true,
            isCorrect: normalizedUserAnswer === normalizedCorrectAnswer,
            userAns: normalizedUserAnswer,
            displayAnswer: normalizedUserAnswer
        };
    }

    const numericAnswer = parseFloat(userAnsStr);
    if (!Number.isFinite(numericAnswer)) {
        return { isAnswered: false, isCorrect: false, userAns: '', displayAnswer: '' };
    }

    const questionDecimalPlaces = Math.max(0, parseInt(question?.decimalPlaces, 10) || 0);
    const tolerance = questionDecimalPlaces > 0 ? (0.5 / Math.pow(10, questionDecimalPlaces)) : 0;
    const isCorrect = questionDecimalPlaces > 0
        ? (Math.abs(numericAnswer - question.answer) <= tolerance)
        : (numericAnswer === question.answer);

    return {
        isAnswered: true,
        isCorrect,
        userAns: numericAnswer,
        displayAnswer: userAnsStr
    };
}

function showPracticeAtEndAnswerForm() {
    const questions = Array.isArray(state.practiceSession.questions) ? state.practiceSession.questions : [];
    const desktopColumnCount = Math.min(3, Math.max(1, questions.length));

    DOM.canvas.flashNumber.classList.add('hidden');
    DOM.canvas.flashNumber.innerText = '';
    DOM.canvas.expressionDisplay.classList.remove('hidden');
    DOM.canvas.resultMessage.classList.add('hidden');
    setArenaSessionState('Awaiting Answer');

    DOM.canvas.expressionDisplay.innerHTML = `
        <section class="flash-answer-shell">
            <div class="flash-answer-header">
                <h2>${t('Enter Your Answers')}</h2>
            </div>
            <div class="flash-answer-grid" style="--flash-answer-columns: ${desktopColumnCount};">
                ${questions.map((question, index) => `
                    <label class="flash-answer-card" for="practice-answer-${index}">
                        <span class="flash-answer-label">${getTestQuestionText(index + 1)}:</span>
                        <input
                            type="number"
                            id="practice-answer-${index}"
                            class="modern-input flash-answer-input"
                            inputmode="numeric"
                            autocomplete="off"
                        >
                    </label>
                `).join('')}
            </div>
            <button id="btn-submit-practice-answers" class="btn-green flash-answer-submit">
                ${t('Submit All Answers')}
            </button>
        </section>
    `;

    const firstInput = document.getElementById('practice-answer-0');
    if (firstInput) {
        firstInput.focus();
    }

    const submitButton = document.getElementById('btn-submit-practice-answers');
    if (!submitButton) return;

    submitButton.onclick = () => {
        let correctCount = 0;
        const totalQuestions = questions.length;

        questions.forEach((question, index) => {
            const input = document.getElementById(`practice-answer-${index}`);
            const evaluation = evaluatePracticeQuestionAnswer(question, input ? input.value : '');
            const formattedExpression = formatPracticeReviewExpression(question);

            if (evaluation.isCorrect) {
                correctCount += 1;
            }

            state.history.push({
                expr: formattedExpression,
                userAns: evaluation.displayAnswer || t('Not Answered'),
                isCorrect: evaluation.isCorrect
            });

            updateDailyPractice(evaluation.isCorrect);
        });

        renderHistory();
        savePracticeHistory();

        DOM.canvas.expressionDisplay.innerHTML = `
            <div class="flash-results-shell">
                <div class="flash-results-summary">
                    <h2>${t('Practice Complete!')}</h2>
                    <div class="flash-results-score" style="color: ${correctCount >= Math.ceil(totalQuestions / 2) ? '#16a34a' : '#dc3545'};">
                        ${correctCount} / ${totalQuestions}
                    </div>
                    <p class="flash-results-percent">${Math.round((correctCount / Math.max(1, totalQuestions)) * 100)}% ${t('Correct')}</p>
                </div>
            </div>
        `;
        DOM.canvas.resultMessage.innerText = t('Press Play to start a new round.');
        DOM.canvas.resultMessage.className = 'result-message correct';
        DOM.canvas.resultMessage.classList.remove('hidden');
        setArenaSessionState('Answer Reviewed');
        resetPracticeSession();
        state.currentQuestion = null;
        DOM.footer.btnPlay.focus();
        refreshPracticeExperiencePanels();
    };
}

function getDailyPracticeDateKey(date = new Date()) {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function getDailyPracticeStudentIdentity() {
    const studentId = authState.currentUser?.id || 'Guest';
    const studentName = authState.currentUser?.fullName || authState.currentUser?.email || studentId;
    return { studentId, studentName };
}

function normalizeDailyPracticeStudentEntry(entry, studentId, fallbackName = '') {
    if (typeof entry === 'number') {
        const correctCount = Math.max(0, Number(entry) || 0);
        return {
            studentName: resolveStudentDisplayName(studentId, fallbackName || studentId),
            attempts: correctCount,
            correctCount,
            count: correctCount,
            score: correctCount * 10,
            time: 0
        };
    }

    const correctCount = Math.max(
        0,
        Number(entry?.correctCount ?? entry?.count ?? 0) || 0
    );
    const attempts = Math.max(correctCount, Number(entry?.attempts ?? correctCount) || 0);
    const score = Math.max(0, Number(entry?.score)) || (correctCount * 10);
    const time = Math.max(0, Number(entry?.time) || 0);

    return {
        studentName: resolveStudentDisplayName(studentId, entry?.studentName || fallbackName || studentId),
        attempts,
        correctCount,
        count: correctCount,
        score,
        time
    };
}

function isLegacyDailyPracticeDayEntry(dayEntry) {
    return !!dayEntry
        && typeof dayEntry === 'object'
        && !Array.isArray(dayEntry)
        && (
            Object.prototype.hasOwnProperty.call(dayEntry, 'count')
            || Object.prototype.hasOwnProperty.call(dayEntry, 'score')
            || Object.prototype.hasOwnProperty.call(dayEntry, 'correctCount')
            || Object.prototype.hasOwnProperty.call(dayEntry, 'attempts')
            || Object.prototype.hasOwnProperty.call(dayEntry, 'time')
        );
}

function getNormalizedDailyPracticeDayEntries(rawDayEntry, fallbackStudentId, fallbackStudentName = '') {
    if (!rawDayEntry) return {};

    if (typeof rawDayEntry === 'number' || isLegacyDailyPracticeDayEntry(rawDayEntry)) {
        return {
            [fallbackStudentId]: normalizeDailyPracticeStudentEntry(rawDayEntry, fallbackStudentId, fallbackStudentName)
        };
    }

    if (typeof rawDayEntry !== 'object' || Array.isArray(rawDayEntry)) {
        return {};
    }

    const normalized = {};
    Object.keys(rawDayEntry).forEach(studentId => {
        normalized[studentId] = normalizeDailyPracticeStudentEntry(
            rawDayEntry[studentId],
            studentId,
            rawDayEntry[studentId]?.studentName || studentId
        );
    });

    return normalized;
}

function updateDailyPractice(isCorrect = true) {
    const today = getDailyPracticeDateKey();
    const data = JSON.parse(localStorage.getItem('gsaDailyPractice') || '{}');
    const { studentId, studentName } = getDailyPracticeStudentIdentity();
    const todayEntries = getNormalizedDailyPracticeDayEntries(data[today], studentId, studentName);
    const currentEntry = normalizeDailyPracticeStudentEntry(todayEntries[studentId] || {}, studentId, studentName);

    const nextCorrectCount = currentEntry.correctCount + (isCorrect ? 1 : 0);
    todayEntries[studentId] = {
        studentName,
        attempts: currentEntry.attempts + 1,
        correctCount: nextCorrectCount,
        count: nextCorrectCount,
        score: nextCorrectCount * 10,
        time: currentEntry.time
    };

    data[today] = todayEntries;
    localStorage.setItem('gsaDailyPractice', JSON.stringify(data));
    renderPracticeCount();
}

function renderPracticeCount() {
    const today = getDailyPracticeDateKey();
    const data = JSON.parse(localStorage.getItem('gsaDailyPractice') || '{}');
    const { studentId, studentName } = getDailyPracticeStudentIdentity();
    const todayEntries = getNormalizedDailyPracticeDayEntries(data[today], studentId, studentName);
    const userData = normalizeDailyPracticeStudentEntry(todayEntries[studentId] || {}, studentId, studentName);

    const myCount = userData.correctCount || 0;
    const myScore = userData.score || 0;

    if (DOM.canvas.practiceCountToday) DOM.canvas.practiceCountToday.innerText = myCount;
    refreshPracticeExperiencePanels();

    // Add pulse animation
    const statsEl = document.getElementById('practice-stats');
    if (statsEl) {
        statsEl.classList.remove('pulse');
        void statsEl.offsetWidth; // Trigger reflow
        statsEl.classList.add('pulse');
    }
}

function endTest() {
    testState.endTime = Date.now();
    let timeTaken = Math.floor((testState.endTime - testState.startTime) / 1000);
    let score = testState.correctCount * 10;
    let accuracy = Math.floor((testState.correctCount / testState.totalQuestions) * 100);

    let result = {
        testId: testState.testId,
        student: 'Guest',
        score: score,
        accuracy: accuracy,
        time: timeTaken,
        date: new Date().toISOString(),
        practiceCorrect: state.history.length
    };

    let allResults = JSON.parse(localStorage.getItem('gsaTestResults') || '[]');
    allResults.push(result);
    localStorage.setItem('gsaTestResults', JSON.stringify(allResults));

    testState.isActive = false;

    // Navigate to leaderboard and prefill the shared filter
    openLeaderboardForTest(testState.testId);
}

// Save brain game score to leaderboard
function saveBrainGameScore(gameName, score, level) {
    if (!isScoredBrainGameType(gameName)) return;

    const correctCount = Math.max(0, Number(score) || 0);
    if (correctCount <= 0) return;

    const sessionId = gameState?.sessionResultId || createBrainGameSessionId(gameName);
    if (gameState) gameState.sessionResultId = sessionId;
    const sessionStartedAt = Number(gameState?.sessionStartedAt) || Date.now();
    const timeTaken = Math.max(0, Math.round((Date.now() - sessionStartedAt) / 1000));
    const results = JSON.parse(localStorage.getItem('gsaTestResults') || '[]');
    const newResult = {
        sessionId: sessionId,
        testId: `game-${gameName}`,
        student: authState.currentUser?.id || 'Guest',
        studentName: authState.currentUser?.fullName || authState.currentUser?.email || 'Guest',
        score: correctCount,
        accuracy: 100,
        correctCount: correctCount,
        answeredCount: correctCount,
        qCount: correctCount,
        time: timeTaken,
        level: level,
        date: new Date().toISOString(),
        type: 'brain-game',
        gameName: gameName
    };
    const existingIndex = results.findIndex(result => String(result?.sessionId || '') === sessionId);
    if (existingIndex >= 0) {
        results[existingIndex] = { ...results[existingIndex], ...newResult };
    } else {
        results.push(newResult);
    }
    localStorage.setItem('gsaTestResults', JSON.stringify(results));
    if (window.currentViewId === 'leaderboard-dashboard') {
        renderLeaderboard();
    }
    console.log('Brain game score saved:', newResult);
}

function renderHistory() {
    if (!DOM.historyList) return;

    DOM.historyList.innerHTML = '';
    const reversed = [...state.history].reverse();

    if (!reversed.length) {
        const emptyItem = document.createElement('li');
        emptyItem.className = 'history-empty';
        emptyItem.innerHTML = `
            <div class="history-empty-title">No history yet</div>
            <div class="history-empty-copy">Start a practice round and your answers will appear here.</div>
        `;
        DOM.historyList.appendChild(emptyItem);
        return;
    }

    reversed.forEach(item => {
        const li = document.createElement('li');
        li.className = item.isCorrect ? 'history-correct' : 'history-incorrect';

        const mark = item.isCorrect ? 'OK' : 'X';
        li.innerHTML = `
            <div class="history-expr">${mark} ${item.expr}</div>
            <div class="history-answer">${t('Your answer')}: <strong>${item.userAns}</strong></div>
        `;
        DOM.historyList.appendChild(li);
    });
}

function savePracticeHistory() {
    try {
        // Save practice history without user authentication
        localStorage.setItem('gsaPracticeHistory', JSON.stringify(state.history.slice(-100)));
    } catch (e) {
        console.error('Failed to save practice history', e);
    }
}

function loadPracticeHistory() {
    try {
        // Load practice history without user authentication
        const historyData = JSON.parse(localStorage.getItem('gsaPracticeHistory') || '[]');
        state.history = Array.isArray(historyData) ? historyData : [];
        renderHistory();
    } catch (e) {
        console.error('Failed to load practice history', e);
        state.history = [];
    }
}

// Initialize event listeners after DOM is ready
function initEventListeners() {
    console.log('initEventListeners called');
    console.log('Practice cards found:', document.querySelectorAll('.practice-card').length);

    // File upload handlers removed

    // --- Event Listeners ---
    DOM.footer.btnPlay.addEventListener('click', () => startPlay(false));
    DOM.footer.btnCheck.addEventListener('click', checkAnswer);

    if (DOM.footer.btnSettings) {
        DOM.footer.btnSettings.addEventListener('click', () => {
            DOM.modals.settings.classList.remove('hidden');
            updateRowsVisibility();
            updateOperationSettings();
            updateDecimalInputBehavior();
            syncFlashInputConstraints({ clampValue: true });
        });
    }

    const btnHistoryArena = document.getElementById('btn-history-arena');
    if (btnHistoryArena) {
        btnHistoryArena.addEventListener('click', () => {
            renderHistory();
            DOM.modals.history.classList.remove('hidden');
        });
    }

    if (DOM.footer.btnFullscreen) {
        DOM.footer.btnFullscreen.addEventListener('click', () => {
            togglePracticeFullscreen();
        });
    }

    document.querySelectorAll('.formula-option-btn').forEach(button => {
        button.addEventListener('click', () => {
            const nextFilter = button.dataset.formulaFilter || 'all';
            formulaPracticeFilter = FORMULA_PRACTICE_FILTERS[nextFilter] ? nextFilter : 'all';
            updateFormulaPracticeOptionButtons();

            const dropdown = button.closest('.formula-practice-dropdown');
            if (dropdown) dropdown.open = false;

            if (isFormulaPracticeMode()) {
                launchFormulaPracticeQuestion(true);
            } else {
                renderFormulaPracticeIdleCard();
                refreshPracticeExperiencePanels();
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isPracticeFocusModeActive()) {
            setPracticeFocusMode(false);
        }
    });

    document.addEventListener('mousemove', handlePracticeFocusPointerActivity);
    document.addEventListener('mousedown', handlePracticeFocusPointerActivity);
    document.addEventListener('touchstart', handlePracticeFocusPointerActivity, { passive: true });

    syncPracticeFullscreenButton();

    DOM.footer.answerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });

    // Keypad Listeners
    document.querySelectorAll('.key-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (DOM.footer.answerInput.disabled) return;
            const val = btn.dataset.val;
            const current = DOM.footer.answerInput.value;

            if (val === 'clear') {
                DOM.footer.answerInput.value = '';
            } else if (val === 'back') {
                DOM.footer.answerInput.value = current.slice(0, -1);
            } else {
                if (current.length < 12) {
                    DOM.footer.answerInput.value = current + val;
                }
            }
            DOM.footer.answerInput.focus();
        });
    });

    // Settings listeners
    if (DOM.settings.levelType) {
        DOM.settings.levelType.addEventListener('change', () => {
            updateOperationSettings();
            updateRowsVisibility();
            updateSharedSettingsVisibility();
            updateDecimalInputBehavior();
        });
    }

    if (DOM.modals.closeSettings) DOM.modals.closeSettings.addEventListener('click', () => {
        DOM.modals.settings.classList.add('hidden');
        saveSettings();
    });
    if (DOM.modals.closeHistory) DOM.modals.closeHistory.addEventListener('click', () => {
        DOM.modals.history.classList.add('hidden');
    });

    if (DOM.settings.rows) {
        DOM.settings.rows.addEventListener('change', () => {
            saveSettings();
            updateArenaConfigBadge();
        });
    }
    if (DOM.settings.digits) {
        DOM.settings.digits.addEventListener('change', () => {
            syncFlashInputConstraints({ clampValue: true });
            saveSettings();
            updateArenaConfigBadge();
        });
    }
    if (DOM.settings.mulMode) {
        DOM.settings.mulMode.addEventListener('change', () => {
            updateMultiplySettingsVisibility();
            saveSettings();
            updateArenaConfigBadge();
        });
    }
    [DOM.settings.mulD1, DOM.settings.mulD2, DOM.settings.mulPowerDigits].forEach(input => {
        if (!input) return;
        input.addEventListener('change', () => {
            saveSettings();
            updateArenaConfigBadge();
        });
    });
    if (DOM.settings.divMode) {
        DOM.settings.divMode.addEventListener('change', () => {
            updateDivideSettingsVisibility();
            saveSettings();
            updateArenaConfigBadge();
        });
    }
    [DOM.settings.divD1, DOM.settings.divD2, DOM.settings.divRootDigits].forEach(input => {
        if (!input) return;
        input.addEventListener('change', () => {
            saveSettings();
            updateArenaConfigBadge();
        });
    });
    if (DOM.settings.flash) {
        DOM.settings.flash.addEventListener('change', () => {
            DOM.settings.flash.value = normalizeFlashSecondsValue(DOM.settings.flash.value);
            saveSettings();
            updateArenaConfigBadge();
        });
    }
    if (DOM.settings.flashQuestions) {
        DOM.settings.flashQuestions.addEventListener('change', () => {
            setSettingsFlashQuestionCount(DOM.settings.flashQuestions.value);
            saveSettings();
        });
    }
    Array.from(DOM.settings.flashAnswerModes || []).forEach(input => {
        input.addEventListener('change', () => {
            setSettingsFlashAnswerMode(input.value);
            saveSettings();
        });
    });
    if (DOM.settings.decimalMode) {
        DOM.settings.decimalMode.addEventListener('change', () => {
            updateDecimalInputBehavior();
            saveSettings();
            updateArenaConfigBadge();
        });
    }
    if (DOM.settings.decimalPlaces) {
        DOM.settings.decimalPlaces.addEventListener('change', () => {
            updateDecimalInputBehavior();
            saveSettings();
            updateArenaConfigBadge();
        });
    }
    if (DOM.settings.levelType) {
        DOM.settings.levelType.addEventListener('change', () => {
            saveSettings();
            updateArenaConfigBadge();
        });
    }
    if (DOM.settings.displayView) {
        DOM.settings.displayView.addEventListener('change', () => {
            const viewMode = DOM.settings.displayView.value;
            // Disable voice when abacus or both is selected
            if (viewMode === 'abacus' || viewMode === 'both') {
                DOM.settings.voice.checked = false;
                DOM.settings.voice.disabled = true;
            } else {
                DOM.settings.voice.disabled = false;
                DOM.settings.voice.checked = true;
            }
            saveSettings();
            refreshPracticeExperiencePanels();
        });
    }

    DOM.footer.answerInput.addEventListener('input', (e) => {
        const decimalConfig = getDecimalPracticeConfig();
        const allowDecimal = decimalConfig.enabled && isDecimalPracticeActive();
        e.target.value = sanitizeAnswerInputValue(e.target.value, allowDecimal, decimalConfig.places);
    });

    DOM.nav.items.forEach(item => {
        item.addEventListener('click', () => {
            const targetView = item.dataset.view;
            if (targetView) switchView(targetView);
        });
    });

    if (DOM.nav.btnSettings) {
        DOM.nav.btnSettings.addEventListener('click', () => {
            DOM.modals.settings.classList.remove('hidden');
            updateRowsVisibility();
            updateOperationSettings();
            updateSharedSettingsVisibility();
            updateDecimalInputBehavior();
            syncFlashInputConstraints({ clampValue: true });
        });
    }

    if (DOM.nav.btnHistory) {
        DOM.nav.btnHistory.addEventListener('click', () => {
            renderHistory();
            DOM.modals.history.classList.remove('hidden');
        });
    }
    const backToPracticeBtn = document.getElementById('btn-back-leaderboard');
    if (backToPracticeBtn) {
        backToPracticeBtn.addEventListener('click', () => switchView('main-canvas'));
    }

    const backGamesBtn = document.getElementById('btn-back-games-shell');
    if (backGamesBtn) {
        backGamesBtn.addEventListener('click', () => {
            endGame();
            switchView('games-dashboard');
        });
    }

    if (DOM.games.btnFullscreen) {
        DOM.games.btnFullscreen.addEventListener('click', () => {
            toggleBrainGameFullscreen();
        });
    }

    document.addEventListener('click', (e) => {
        if (e.target.closest && e.target.closest('.back-to-dash')) {
            switchView('staff-dashboard');
        }
    });

    DOM.games.cards.forEach(card => {
        if (card.classList.contains('practice-card')) return;
        card.querySelector('button').addEventListener('click', () => {
            const gameType = card.dataset.game;
            startGame(gameType);
        });
    });

    const buildPracticeLaunchConfig = (card, triggerButton = null) => {
        const launchTarget = triggerButton || card;
        const op = launchTarget?.dataset?.practiceOp || card?.dataset?.op || 'addsub';
        const levelType = launchTarget?.dataset?.levelType || '';
        const digits = launchTarget?.dataset?.digits || '';
        const rows = launchTarget?.dataset?.rows || '';

        return {
            op,
            levelType,
            digits,
            rows
        };
    };

    const applyPracticeLaunchConfig = (config) => {
        if (!config) return;

        currentPracticeOp = config.op || 'addsub';

        if (config.levelType && DOM.settings.levelType) {
            DOM.settings.levelType.value = normalizePracticeLevelType(config.levelType);
        }

        if (config.digits && DOM.settings.digits) {
            DOM.settings.digits.value = clampDigits(config.digits, 1);
        }

        if (config.rows && DOM.settings.rows) {
            const nextRows = Math.max(2, Math.min(100, parseInt(config.rows, 10) || 5));
            DOM.settings.rows.value = nextRows;
        }

        updateRowsVisibility();
        updateOperationSettings();
        updateSharedSettingsVisibility();
        updateDecimalInputBehavior();
        saveSettings();
    };

    const openPracticeArena = (card = null, triggerButton = null) => {
        if (!card && !triggerButton) return;

        const targetView = triggerButton?.dataset?.view || card?.dataset?.view;
        if (targetView) {
            switchView(targetView);
            return;
        }

        applyPracticeLaunchConfig(buildPracticeLaunchConfig(card, triggerButton));

        const dashboard = document.getElementById('practice-dashboard');
        const arena = document.getElementById('practice-arena');
        if (dashboard) dashboard.classList.add('hidden');
        if (arena) arena.classList.remove('hidden');

        updateArenaConfigBadge();
        DOM.canvas.flashNumber.innerText = '?';
        DOM.canvas.flashNumber.className = 'flash-number question-symbol';
        stopPlay();
        setArenaSessionState('Ready');
        refreshPracticeExperiencePanels();
    };

    document.querySelectorAll('.practice-card').forEach(card => {
        card.querySelectorAll('button').forEach(button => {
            button.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                openPracticeArena(card, button);
            });
        });
    });

    document.querySelectorAll('.practice-launch-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            openPracticeArena(null, button);
        });
    });

    document.addEventListener('click', (e) => {
        const button = e.target.closest && e.target.closest('.practice-card button, .practice-launch-btn');
        if (!button) return;

        const card = button.closest('.practice-card');
        openPracticeArena(card, button);
    });

    if (DOM.leaderboard.testSelect) {
        DOM.leaderboard.testSelect.addEventListener('change', renderLeaderboard);
    }

    if (DOM.paper.btnGenerate) DOM.paper.btnGenerate.addEventListener('click', generateSamplePaper);
    if (DOM.paper.btnPractice) DOM.paper.btnPractice.addEventListener('click', () => {
        setSamplePaperPracticeMode(!samplePaperPracticeState.enabled);
    });
    if (DOM.paper.btnSubmit) DOM.paper.btnSubmit.addEventListener('click', submitSamplePaperPractice);
    if (DOM.paper.btnShowAnswers) DOM.paper.btnShowAnswers.addEventListener('click', toggleAnswers);
    window.addEventListener('resize', () => {
        if (!DOM.paper?.canvas?.classList.contains('hidden')) {
            fitSamplePaperPreview();
        }
    });

    // Simple print button
    const btnPrintSimple = document.getElementById('btn-print-simple');
    if (btnPrintSimple) {
        btnPrintSimple.addEventListener('click', () => {
            window.print();
        });
    }

    if (DOM.paper.btnPrint) DOM.paper.btnPrint.addEventListener('click', async () => {
        // Show loading state
        const btn = DOM.paper.btnPrint;
        const originalText = btn.textContent;
        btn.textContent = t('Preparing PDF...');
        btn.disabled = true;

        const configSection = document.getElementById('paper-config-section');
        const practiceStatus = document.getElementById('sample-paper-practice-status');
        const headerButtons = document.querySelector('#sample-paper-canvas .dashboard-header');
        const exportShell = document.getElementById('paper-export-shell');

        try {
            if (!exportShell || !samplePaperViewerState.exportHtml) {
                throw new Error('Sample paper is not ready yet');
            }

            exportShell.innerHTML = samplePaperViewerState.exportHtml;
            exportShell.classList.add('is-export-ready');
            if (configSection) configSection.style.display = 'none';
            if (practiceStatus) practiceStatus.style.display = 'none';
            if (headerButtons) headerButtons.style.display = 'none';
            document.body.classList.add('sample-paper-exporting');

            if (isLocalFileRuntime()) {
                openPrintWindowWithContent('GSA Sample Paper', samplePaperViewerState.exportHtml);
                return;
            }

            // Wait a moment for UI to update
            await new Promise(resolve => setTimeout(resolve, 100));

            // Check if libraries are loaded
            if (typeof html2canvas === 'undefined' || typeof window.jspdf === 'undefined') {
                throw new Error('PDF libraries not loaded');
            }
            await new Promise(resolve => setTimeout(resolve, 200));

            // Capture multiple pages
            const pageIds = ['paper-page-1', 'paper-page-2', 'paper-page-3', 'paper-page-4'];
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
                compress: true
            });

            const pageWidth = 210;
            const pageHeight = 297;
            const imgWidth = 194; // Consistent 8mm margins
            const xOffset = (pageWidth - imgWidth) / 2;

            for (let i = 0; i < pageIds.length; i++) {
                const pageEl = exportShell.querySelector(`#${pageIds[i]}`);
                if (!pageEl) continue;

                await waitForImagesInElement(pageEl);

                const canvas = await html2canvas(pageEl, {
                    scale: 1.5,
                    useCORS: true,
                    logging: false,
                    backgroundColor: '#ffffff',
                    windowWidth: 750
                });

                const imgData = canvas.toDataURL('image/png', 1.0);
                let imgHeight = (canvas.height * imgWidth) / canvas.width;

                // Scale check for safety
                const maxHeight = pageHeight - 24;
                if (imgHeight > maxHeight) {
                    imgHeight = maxHeight;
                }

                if (i > 0) pdf.addPage();

                // Add page content
                pdf.addImage(imgData, 'PNG', xOffset, 12, imgWidth, imgHeight, undefined, 'FAST');

                // Watermarks
                pdf.saveGraphicsState();
                pdf.setGState(new pdf.GState({ opacity: 0.10 }));
                pdf.setFontSize(32);
                pdf.setTextColor(0, 0, 0);

                const horizontalSpacing = 105;
                const verticalSpacing = 55;

                for (let x = horizontalSpacing / 2; x <= pageWidth; x += horizontalSpacing) {
                    for (let y = 30; y <= pageHeight - 30; y += verticalSpacing) {
                        pdf.text('GSA EDUCATIONAL', x, y, { angle: 45, align: 'center' });
                        pdf.text('COUNCIL', x, y + 8, { angle: 45, align: 'center' });
                    }
                }
                pdf.restoreGraphicsState();
            }

            const date = new Date().toISOString().split('T')[0];
            pdf.save(`GSA_Sample_Paper_${date}.pdf`);

            cleanupPDF();
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert(t('Failed to generate PDF: {{message}} Please refresh and try again.', {
                message: error.message || t('Unknown error')
            }));
            cleanupPDF();
        } finally {
            btn.textContent = originalText;
            btn.disabled = false;
        }

        function cleanupPDF() {
            if (exportShell) {
                exportShell.classList.remove('is-export-ready');
                exportShell.innerHTML = '';
            }
            if (configSection) configSection.style.display = '';
            if (practiceStatus) practiceStatus.style.display = '';
            if (headerButtons) headerButtons.style.display = '';
            document.body.classList.remove('sample-paper-exporting');
        }
    });

    // Handle formula type change to disable/enable operation dropdown
    const paperFormulaType = document.getElementById('paper-formula-type');
    const paperFormulaOperation = document.getElementById('paper-formula-operation');
    if (paperFormulaType && paperFormulaOperation) {
        paperFormulaType.addEventListener('change', () => {
            const type = paperFormulaType.value;
            // Disable operation for "Without Formula" (direct), "All Formulas" (mixed), and combined types
            if (type === 'direct' || type === 'mixed' || type === 'combined-plus' || type === 'combined-minus') {
                paperFormulaOperation.disabled = true;
                paperFormulaOperation.style.opacity = '0.5';
                paperFormulaOperation.style.cursor = 'not-allowed';
            } else {
                paperFormulaOperation.disabled = false;
                paperFormulaOperation.style.opacity = '1';
                paperFormulaOperation.style.cursor = 'pointer';
            }
        });
        // Trigger on load
        paperFormulaType.dispatchEvent(new Event('change'));
    }

    // Test voice button
    const btnTestVoice = document.getElementById('btn-test-voice');
        if (btnTestVoice) {
        btnTestVoice.addEventListener('click', () => {
            console.log('Test voice button clicked');
            console.log('Voice checkbox checked:', DOM.settings.voice.checked);
            console.log('Available voices:', voices.length);
            if (voices.length > 0) {
                console.log('Voice list:', voices.map(v => `${v.name} (${v.lang})`));
            }

            // Force enable voice for test
            const wasEnabled = DOM.settings.voice.checked;
            DOM.settings.voice.checked = true;
            selectedVoice = pickFastNumberVoice(getPreferredVoiceLang());

            const testNumber = '5 8 3 1';
            speak(testNumber, 900);

            // Restore original state
            setTimeout(() => {
                DOM.settings.voice.checked = wasEnabled;
            }, 100);
        });
    }

    if (DOM.settings.appLang) {
        DOM.settings.appLang.addEventListener('change', (e) => {
            setAppLanguage(e.target.value);
        });
    }

    document.getElementById('btn-lang-en').addEventListener('click', () => {
        setAppLanguage('en');
    });

    document.getElementById('btn-lang-ro').addEventListener('click', () => {
        setAppLanguage('ro');
    });

    if (DOM.auth.btnForceEn) DOM.auth.btnForceEn.addEventListener('click', () => {
        setAppLanguage('en', { skipPaperRefresh: true });
        DOM.auth.forceLangModal.classList.add('hidden');
        enterApp();
    });

    if (DOM.auth.btnForceRo) DOM.auth.btnForceRo.addEventListener('click', () => {
        setAppLanguage('ro', { skipPaperRefresh: true });
        DOM.auth.forceLangModal.classList.add('hidden');
        enterApp();
    });

    if (DOM.admin.btnAddUser) DOM.admin.btnAddUser.addEventListener('click', handleAddUser);
    if (DOM.admin.closeAdd) DOM.admin.closeAdd.addEventListener('click', () => DOM.admin.modalAdd.classList.add('hidden'));
    if (DOM.admin.btnSave) DOM.admin.btnSave.addEventListener('click', saveNewUser);

    const closePermissionsBtn = document.getElementById('close-permissions-modal');
    const savePermissionsBtn = document.getElementById('btn-save-permissions');
    if (closePermissionsBtn) closePermissionsBtn.addEventListener('click', closePermissionsEditor);
    if (savePermissionsBtn) savePermissionsBtn.addEventListener('click', savePermissionEditorChanges);

    const resetBtn = document.getElementById('btn-factory-reset');
    if (resetBtn) {
        resetBtn.onclick = (e) => {
            e.preventDefault();
            if (confirm(t('This will clear all local data including users and settings. Continue?'))) {
                localStorage.clear();
                location.reload();
            }
        };
    }
}

// Settings & History Modal Toggles
// Helper function to update rows visibility
function updateRowsVisibility() {
    const rowsGroup = document.getElementById('rows-setting-group');
    if (!rowsGroup) return;

    const val = getCurrentPracticeOpValue();
    const practiceOp = getPracticeShellOpValue() || 'addsub';

    // Hide rows for multiplication and division practice modes
    if (practiceOp === 'multiply' || practiceOp === 'divide') {
        rowsGroup.style.display = 'none';
    }
    // Show rows only for addition/subtraction and Soroban modes
    // Hide rows for Pro Practice (includes multiplication and division)
    else if (val === 'addsub' || val.startsWith('soroban-')) {
        rowsGroup.style.display = 'flex';
    } else {
        rowsGroup.style.display = 'none';
    }
}

function updateSharedSettingsVisibility() {
    const practiceOp = getPracticeShellOpValue() || 'addsub';
    const shouldHideFormulaControls = practiceOp === 'multiply' || practiceOp === 'divide';

    if (DOM?.settings?.levelTypeGroup) {
        DOM.settings.levelTypeGroup.classList.toggle('hidden', shouldHideFormulaControls);
    }

    if (DOM?.settings?.digitsGroup) {
        DOM.settings.digitsGroup.classList.toggle('hidden', shouldHideFormulaControls);
    }
}

function updateMultiplySettingsVisibility() {
    const multiplyMode = getMultiplyPracticeMode();
    const usesSingleDigits = multiplyMode === 'square' || multiplyMode === 'cube';
    const digitsLabel = t(getMultiplyPracticeMeta(multiplyMode).digitsLabel);

    if (DOM?.settings?.mulD1Group) {
        DOM.settings.mulD1Group.classList.toggle('hidden', usesSingleDigits);
    }

    if (DOM?.settings?.mulD2Group) {
        DOM.settings.mulD2Group.classList.toggle('hidden', usesSingleDigits);
    }

    if (DOM?.settings?.mulPowerDigitsGroup) {
        DOM.settings.mulPowerDigitsGroup.classList.toggle('hidden', !usesSingleDigits);
    }

    if (DOM?.settings?.mulPowerDigitsLabel) {
        DOM.settings.mulPowerDigitsLabel.dataset.i18n = getMultiplyPracticeMeta(multiplyMode).digitsLabel;
        DOM.settings.mulPowerDigitsLabel.textContent = digitsLabel;
    }
}

function updateDivideSettingsVisibility() {
    const divideMode = getDividePracticeMode();
    const usesSingleDigits = divideMode === 'square-root' || divideMode === 'cube-root';
    const digitsLabel = t(getDividePracticeMeta(divideMode).digitsLabel);

    if (DOM?.settings?.divD1Group) {
        DOM.settings.divD1Group.classList.toggle('hidden', usesSingleDigits);
    }

    if (DOM?.settings?.divD2Group) {
        DOM.settings.divD2Group.classList.toggle('hidden', usesSingleDigits);
    }

    if (DOM?.settings?.divRootDigitsGroup) {
        DOM.settings.divRootDigitsGroup.classList.toggle('hidden', !usesSingleDigits);
    }

    if (DOM?.settings?.divRootDigitsLabel) {
        DOM.settings.divRootDigitsLabel.dataset.i18n = getDividePracticeMeta(divideMode).digitsLabel;
        DOM.settings.divRootDigitsLabel.textContent = digitsLabel;
    }
}

// Helper function to update operation-specific settings visibility
function updateOperationSettings() {
    // Hide all operation settings
    if (DOM.settings.addsubSec) DOM.settings.addsubSec.classList.add('hidden');
    if (DOM.settings.multiplySec) DOM.settings.multiplySec.classList.add('hidden');
    if (DOM.settings.divideSec) DOM.settings.divideSec.classList.add('hidden');
    if (DOM.settings.proPracticeSec) DOM.settings.proPracticeSec.classList.add('hidden');

    // Check if we're in practice mode with a specific operation
    const practiceOp = getPracticeShellOpValue();
    const val = normalizePracticeLevelType(DOM.settings.levelType ? DOM.settings.levelType.value : '');

    if (practiceOp === 'multiply') {
        if (DOM.settings.multiplySec) DOM.settings.multiplySec.classList.remove('hidden');
    } else if (practiceOp === 'divide') {
        if (DOM.settings.divideSec) DOM.settings.divideSec.classList.remove('hidden');
    } else if (val === 'addsub') {
        if (DOM.settings.addsubSec) DOM.settings.addsubSec.classList.remove('hidden');
    } else if (val === 'pro-practice') {
        if (DOM.settings.proPracticeSec) DOM.settings.proPracticeSec.classList.remove('hidden');
    }

    updateMultiplySettingsVisibility();
    updateDivideSettingsVisibility();
}

// Store current practice operation
let currentPracticeOp = 'addsub';
let samplePaperPracticeState = {
    enabled: false,
    submitted: false,
    totalQuestions: 0,
    correctCount: 0,
    startTime: null,
    elapsedMs: 0,
    timerId: null,
    answers: {}
};
let samplePaperViewerState = {
    questions: [],
    batchStart: 0,
    exportHtml: '',
    answersVisible: false
};

const TEST_LEVEL_DESCRIPTIONS = {
    1: 'Build clean one-digit direct soroban speed before moving into formula work.',
    2: 'Train plus-side friend formulas with compact, repeatable official sets.',
    3: 'Sharpen minus-side control with subtraction-focused formula practice.',
    4: 'Switch into multiplication and division sprint tracks.',
    5: 'Blend core operations to improve switching speed and accuracy.',
    6: 'Push into larger multiplication and division layouts with tighter control.',
    7: 'Mix advanced division with three-digit addition and subtraction pressure.',
    8: 'Enter pro mixed sessions with longer sequences and broader number ranges.',
    9: 'Advance to deeper pro pacing with larger digit spans and more mental load.',
    10: 'Master-level mixed work designed for the most demanding official runs.'
};

function setTestDashboardMode({ focused = false, live = false } = {}) {
    const testDashboard = document.getElementById('test-dashboard');
    if (!testDashboard) return;

    testDashboard.classList.toggle('is-focused-layout', focused);
    testDashboard.classList.toggle('is-session-live', live);
}

function resetTestDashboardLayout() {
    const sidebar = document.getElementById('test-levels-sidebar');
    const cardsContainer = document.getElementById('test-cards-container');
    const mainSidebar = document.querySelector('.sidebar');

    if (sidebar) {
        sidebar.style.display = '';
        sidebar.style.width = '';
        sidebar.style.opacity = '';
        sidebar.style.padding = '';
        sidebar.style.margin = '';
        sidebar.style.border = '';
    }

    if (cardsContainer) {
        cardsContainer.style.flex = '';
        cardsContainer.style.width = '';
        cardsContainer.style.padding = '';
        cardsContainer.style.background = '';
    }

    if (mainSidebar) {
        mainSidebar.style.display = '';
    }
}

function resetTestViewport(options = {}) {
    const { resetSidebar = false } = options;
    const testDashboard = document.getElementById('test-dashboard');
    const cardsContainer = document.getElementById('test-cards-container');
    const sidebar = document.getElementById('test-levels-sidebar');
    const sidebarList = sidebar?.querySelector('.test-sidebar-list');
    const scrollingRoot = document.scrollingElement || document.documentElement;

    const applyReset = () => {
        [testDashboard, cardsContainer, scrollingRoot].forEach(el => {
            if (!el) return;
            el.scrollTop = 0;
            el.scrollLeft = 0;
        });

        if (resetSidebar) {
            [sidebar, sidebarList].forEach(el => {
                if (!el) return;
                el.scrollTop = 0;
                el.scrollLeft = 0;
            });
        }
    };

    applyReset();

    if (typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(() => {
            applyReset();
            window.requestAnimationFrame(applyReset);
        });
    } else {
        setTimeout(applyReset, 0);
    }

    setTimeout(applyReset, 60);
    setTimeout(applyReset, 180);
}

function getTestLevelDescription(level) {
    return t(TEST_LEVEL_DESCRIPTIONS[level] || 'Official ranked practice tuned for steady progression.');
}

function formatTestLevelName(name) {
    return t(name)
        .replace(/\//g, '/<wbr>')
        .replace(/\s*&\s*/g, ' <wbr>&<wbr> ')
        .replace(/\s*\(\+\)/g, ' <wbr>(+)')
        .replace(/\s*\(-\)/g, ' <wbr>(-)');
}

function getTestTrackMeta(op) {
    if (op === 'multiply') {
        return { label: 'Multiplication', shortLabel: 'Multiplication', tone: 'is-multiply' };
    }

    if (op === 'divide') {
        return { label: 'Division', shortLabel: 'Division', tone: 'is-divide' };
    }

    if (op === 'pro-practice') {
        return { label: 'Pro Practice', shortLabel: 'Pro Practice', tone: 'is-pro' };
    }

    if (op === 'addsub') {
        return { label: 'Addition & Subtraction', shortLabel: 'Addition / Subtraction', tone: 'is-addsub' };
    }

    if (op === 'soroban-direct') {
        return { label: 'Direct Soroban', shortLabel: 'Direct Soroban', tone: 'is-soroban' };
    }

    if (op === 'soroban-small-plus') {
        return { label: 'Small Friends (+)', shortLabel: 'Small Friends', tone: 'is-soroban' };
    }

    if (op === 'soroban-big-plus') {
        return { label: 'Big Friends (+)', shortLabel: 'Big Friends', tone: 'is-soroban' };
    }

    if (op === 'soroban-combo-plus') {
        return { label: 'Combination (+)', shortLabel: 'Combination', tone: 'is-soroban' };
    }

    if (op === 'soroban-small-minus') {
        return { label: 'Small Friends (-)', shortLabel: 'Small Friends', tone: 'is-soroban' };
    }

    if (op === 'soroban-big-minus') {
        return { label: 'Big Friends (-)', shortLabel: 'Big Friends', tone: 'is-soroban' };
    }

    if (op === 'soroban-combo-minus') {
        return { label: 'Combination (-)', shortLabel: 'Combination', tone: 'is-soroban' };
    }

    return { label: 'Official Set', shortLabel: 'Official Set', tone: 'is-neutral' };
}

function getTestQuestionCount(test) {
    return Number.parseInt(test.qCount, 10) || 100;
}

function getOfficialTestRow(op, row) {
    if (op === 'multiply' || op === 'divide') {
        return 1;
    }

    return 6;
}

function getTestDurationMinutes(qCount) {
    return Math.max(4, Math.round((qCount / 10) * 4));
}

function getTestQuestionRangeText(start, end, total) {
    return `${t('Questions')} ${start}-${end} ${t('of')} ${total}`;
}

function getTestPageText(page, totalPages) {
    return `${t('Page')} ${page} / ${totalPages}`;
}

function getTestQuestionText(index) {
    return `${t('Question')} ${index}`;
}

function describeTestCard(op, dig, row, qCount) {
    const track = getTestTrackMeta(op);
    const rowLabel = row === 1 || row === '1' ? t('single-step format') : `${row} ${t('rows')}`;
    const duration = getTestDurationMinutes(qCount);
    return `${dig}-${t('Digits').toLowerCase()} ${t(track.shortLabel).toLowerCase()} ${t('Official Set').toLowerCase()} ${rowLabel}, ${duration} min.`;
}

function getTestEmptyState(levelConfigs) {
    const totalLevels = Object.keys(levelConfigs).length;
    const totalTests = Object.values(levelConfigs).reduce((sum, levelConfig) => sum + levelConfig.tests.length, 0);

    return `
        <div class="test-empty-state animate-fade-up">
            <div class="test-empty-visual" aria-hidden="true">
                <div class="test-empty-orbit test-empty-orbit-one"></div>
                <div class="test-empty-orbit test-empty-orbit-two"></div>
                <div class="test-empty-core">T</div>
            </div>
            <div class="test-empty-copy">
                <span class="test-section-kicker">${t('Official Track')}</span>
                <h3>${t('Select a level')}</h3>
            </div>
            <div class="test-empty-stat-grid">
                <article class="test-empty-stat">
                    <strong>${totalLevels}</strong>
                    <span>${t('Levels')}</span>
                    <p>${t('Move from direct soroban foundations into full pro mixed sessions.')}</p>
                </article>
                <article class="test-empty-stat">
                    <strong>${totalTests}</strong>
                    <span>${t('Official Tests')}</span>
                    <p>${t('Every level contains a complete bank of ranked runs ready to launch.')}</p>
                </article>
                <article class="test-empty-stat">
                    <strong>${t('Timed')}</strong>
                    <span>${t('Leaderboard Scoring')}</span>
                    <p>${t('Your score, time, and completion history combine into the official record.')}</p>
                </article>
            </div>
        </div>
    `;
}

function renderTestTable() {
    const sidebar = document.getElementById('test-levels-sidebar');
    const cardsContainer = document.getElementById('test-cards-container');
    if (!sidebar || !cardsContainer) return;
    setTestDashboardMode({ focused: false, live: false });
    if (!testState.isActive) {
        testState.lastSubmission = null;
        testState.lastResultView = null;
    }

    resetTestDashboardLayout();
    resetTestViewport({ resetSidebar: true });

    // Load custom configurations
    const customConfigs = loadTestConfigs();

    // Level configurations
    const levelConfigs = {
        1: { name: 'Without Formula', tests: [] },
        2: { name: 'Small/Big/Combination (+)', tests: [] },
        3: { name: 'Small/Big/Combination (-)', tests: [] },
        4: { name: 'Multiplication & Division', tests: [] },
        5: { name: 'Mixed Operations', tests: [] },
        6: { name: '2x2 Multiply, 4x1 Divide', tests: [] },
        7: { name: '4x2 Divide, 3-digit Add/Sub', tests: [] },
        8: { name: 'Pro Practice', tests: [] },
        9: { name: 'Advanced Pro', tests: [] },
        10: { name: 'Master Pro', tests: [] }
    };

    // Level 1: Direct
    for (let test = 1; test <= 10; test++) {
        levelConfigs[1].tests.push({
            id: `L1-T${test}`,
            name: `${t('Test')} ${test}`,
            op: 'soroban-direct',
            dig: 1,
            row: getOfficialTestRow('soroban-direct')
        });
    }

    // Level 2: Small Friend (+), Big Friend (+), Combination (+)
    const level2Types = [
        { op: 'soroban-small-plus' },
        { op: 'soroban-big-plus' },
        { op: 'soroban-combo-plus' }
    ];
    for (let test = 1; test <= 10; test++) {
        const typeIndex = Math.floor((test - 1) / 3) % 3;
        levelConfigs[2].tests.push({
            id: `L2-T${test}`,
            name: `${t('Test')} ${test}`,
            op: level2Types[typeIndex].op,
            dig: 1,
            row: getOfficialTestRow(level2Types[typeIndex].op)
        });
    }

    // Level 3: Small Friend (-), Big Friend (-), Combination (-)
    const level3Types = [
        { op: 'soroban-small-minus' },
        { op: 'soroban-big-minus' },
        { op: 'soroban-combo-minus' }
    ];
    for (let test = 1; test <= 10; test++) {
        const typeIndex = Math.floor((test - 1) / 3) % 3;
        levelConfigs[3].tests.push({
            id: `L3-T${test}`,
            name: `${t('Test')} ${test}`,
            op: level3Types[typeIndex].op,
            dig: 1,
            row: getOfficialTestRow(level3Types[typeIndex].op)
        });
    }

    // Level 4: Multiplication and Division
    for (let test = 1; test <= 10; test++) {
        levelConfigs[4].tests.push({
            id: `L4-T${test}`,
            name: `${t('Test')} ${test}`,
            op: test <= 5 ? 'multiply' : 'divide',
            dig: 2,
            row: getOfficialTestRow(test <= 5 ? 'multiply' : 'divide')
        });
    }

    // Level 5: Mixed operations
    const level5Types = [
        { op: 'addsub', dig: 2, row: getOfficialTestRow('addsub') },
        { op: 'addsub', dig: 2, row: getOfficialTestRow('addsub') },
        { op: 'addsub', dig: 2, row: getOfficialTestRow('addsub') },
        { op: 'addsub', dig: 2, row: getOfficialTestRow('addsub') },
        { op: 'multiply', dig: 3, row: getOfficialTestRow('multiply') },
        { op: 'multiply', dig: 3, row: getOfficialTestRow('multiply') },
        { op: 'multiply', dig: 3, row: getOfficialTestRow('multiply') },
        { op: 'divide', dig: 3, row: getOfficialTestRow('divide') },
        { op: 'divide', dig: 3, row: getOfficialTestRow('divide') },
        { op: 'divide', dig: 3, row: getOfficialTestRow('divide') }
    ];
    for (let test = 1; test <= 10; test++) {
        const type = level5Types[test - 1];
        levelConfigs[5].tests.push({
            id: `L5-T${test}`,
            name: `${t('Test')} ${test}`,
            op: type.op,
            dig: type.dig,
            row: type.row
        });
    }

    // Level 6-10
    for (let level = 6; level <= 10; level++) {
        for (let test = 1; test <= 10; test++) {
            let config = {};
            if (level === 6) {
                config = {
                    id: `L6-T${test}`,
                    name: `${t('Test')} ${test}`,
                    op: test <= 5 ? 'multiply' : 'divide',
                    dig: test <= 5 ? 2 : 4,
                    row: getOfficialTestRow(test <= 5 ? 'multiply' : 'divide')
                };
            } else if (level === 7) {
                const level7Types = [
                    { op: 'divide', dig: 4, row: getOfficialTestRow('divide') },
                    { op: 'divide', dig: 4, row: getOfficialTestRow('divide') },
                    { op: 'divide', dig: 4, row: getOfficialTestRow('divide') },
                    { op: 'divide', dig: 4, row: getOfficialTestRow('divide') },
                    { op: 'addsub', dig: 3, row: getOfficialTestRow('addsub') },
                    { op: 'addsub', dig: 3, row: getOfficialTestRow('addsub') },
                    { op: 'addsub', dig: 3, row: getOfficialTestRow('addsub') },
                    { op: 'multiply', dig: 2, row: getOfficialTestRow('multiply') },
                    { op: 'multiply', dig: 2, row: getOfficialTestRow('multiply') },
                    { op: 'multiply', dig: 2, row: getOfficialTestRow('multiply') }
                ];
                const type = level7Types[test - 1];
                config = {
                    id: `L7-T${test}`,
                    name: `${t('Test')} ${test}`,
                    op: type.op,
                    dig: type.dig,
                    row: type.row
                };
            } else {
                const digits = 4;
                config = {
                    id: `L${level}-T${test}`,
                    name: `${t('Test')} ${test}`,
                    op: 'pro-practice',
                    dig: digits,
                    row: getOfficialTestRow('pro-practice')
                };
            }
            levelConfigs[level].tests.push(config);
        }
    }

    cardsContainer.innerHTML = getTestEmptyState(levelConfigs);

    let sidebarHtml = `
        <div class="test-sidebar-header">
            <span class="test-sidebar-kicker">${t('Official Levels')}</span>
            <h3>${t('Select a level')}</h3>
        </div>
        <div class="test-sidebar-list">
    `;

    for (let level = 1; level <= 10; level++) {
        const config = levelConfigs[level];
        sidebarHtml += `
            <button type="button" class="level-folder-item" data-level="${level}">
                <span class="level-index">${String(level).padStart(2, '0')}</span>
                <span class="level-copy">
                    <span class="level-title">${t('Level')} ${level}</span>
                    <span class="level-desc">${formatTestLevelName(config.name)}</span>
                </span>
                <span class="level-count">${config.tests.length}</span>
            </button>
        `;
    }

    sidebarHtml += `</div>`;
    sidebar.innerHTML = sidebarHtml;

    // Add scroll indicator helper
    const scrollIndicator = document.createElement('div');
    scrollIndicator.className = 'scroll-down-indicator visible';
    scrollIndicator.innerHTML = '&#8595;'; // Down arrow
    // Append outside the main content but inside sidebar so it stays at the bottom using sticky
    sidebar.appendChild(scrollIndicator);

    // Toggle scroll indicator based on scroll position
    const checkScroll = () => {
        // If content is larger than container and not scrolled to the very bottom
        if (sidebar.scrollHeight > sidebar.clientHeight &&
            sidebar.scrollTop + sidebar.clientHeight < sidebar.scrollHeight - 20) {
            scrollIndicator.classList.add('visible');
        } else {
            scrollIndicator.classList.remove('visible');
        }
    };

    // Initial check and set event listener
    sidebar.addEventListener('scroll', checkScroll);
    setTimeout(checkScroll, 100);

    // Add click handlers for folder items
    document.querySelectorAll('.level-folder-item').forEach(item => {
        item.addEventListener('click', () => {
            const level = parseInt(item.dataset.level);
            testState.selectedLevel = level;

            // Update active state
            document.querySelectorAll('.level-folder-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Render tests for this level
            renderTestCards(level, levelConfigs[level], customConfigs);
        });
    });

    const requestedLevel = Number.parseInt(testState.selectedLevel, 10);
    const initialLevel = levelConfigs[requestedLevel] ? requestedLevel : 1;
    const initialLevelButton = sidebar.querySelector(`.level-folder-item[data-level="${initialLevel}"]`);

    if (initialLevelButton) {
        testState.selectedLevel = initialLevel;
        initialLevelButton.classList.add('active');
        renderTestCards(initialLevel, levelConfigs[initialLevel], customConfigs);
    }
}

// Check if student has already attempted a test
function checkTestAttempt(testId) {
    const results = JSON.parse(localStorage.getItem('gsaTestResults') || '[]');
    const student = authState.currentUser?.id || 'Guest';
    return results.some(r => r.testId === testId && r.student === student);
}

function renderTestCards(level, config, customConfigs) {
    const cardsContainer = document.getElementById('test-cards-container');
    if (!cardsContainer) return;

    const completedCount = config.tests.filter(test => checkTestAttempt(test.id)).length;
    let html = `
        <div class="test-library-shell animate-fade-up">
            <div class="test-library-hero">
                <div class="test-library-copy">
                    <span class="test-section-kicker">${t('Level')} ${level}</span>
                    <h2>${formatTestLevelName(config.name)}</h2>
                </div>
                <div class="test-library-summary">
                    <article class="test-library-stat test-library-stat-joined">
                        <div class="test-library-stat-group">
                            <strong>${config.tests.length}</strong>
                            <span>${t('Tests')}</span>
                        </div>
                        <span class="test-library-stat-divider" aria-hidden="true"></span>
                        <div class="test-library-stat-group">
                            <strong>${completedCount}/${config.tests.length}</strong>
                            <span>${t('Completed')}</span>
                        </div>
                    </article>
                </div>
            </div>
            <div class="test-cards-grid stagger-up active">
    `;

    config.tests.forEach((test, idx) => {
        const customConfig = customConfigs[test.id];
        const finalOp = customConfig ? customConfig.op : test.op;
        const finalDig = clampDigits(customConfig ? customConfig.dig : test.dig, 1);
        const finalRow = getOfficialTestRow(finalOp, customConfig ? customConfig.row : test.row);
        const questionCount = getTestQuestionCount(test);
        const trackMeta = getTestTrackMeta(finalOp);

        const hasAttempted = checkTestAttempt(test.id);
        const isDisabled = hasAttempted ? 'disabled' : '';

        html += `
            <div class="test-card-premium animate-fade-up ${hasAttempted ? 'is-complete' : ''}">
                <div class="test-card-top">
                    <div class="test-card-heading">
                        <h4>${test.name}</h4>
                    </div>
                </div>
                <div class="test-meta">
                    <div class="test-meta-item">
                        <span class="test-meta-label">${t('Digits')}</span>
                        <strong class="test-digits" data-test="${test.id}">${finalDig}</strong>
                    </div>
                    <div class="test-meta-item">
                        <span class="test-meta-label">${t('Rows')}</span>
                        <strong class="test-rows" data-test="${test.id}">${finalRow === 1 || finalRow === '1' ? '-' : finalRow}</strong>
                    </div>
                    <div class="test-meta-item">
                        <span class="test-meta-label">${t('Questions')}</span>
                        <strong>${questionCount}</strong>
                    </div>
                </div>
                <div class="test-card-actions">
                    <button class="btn-green btn-start-test"
                            data-test="${test.id}"
                            data-label="${t(test.name)}"
                            data-op="${finalOp}"
                            data-dig="${finalDig}"
                            data-row="${finalRow}"
                            data-qcount="${questionCount}"
                            data-flash="${test.flash || ''}"
                            data-gap="${test.gap || ''}"
                            ${isDisabled}>
                        ${hasAttempted ? t('Completed') : t('Start Test')}
                    </button>
                </div>
            </div>
        `;
    });

    html += `</div></div>`;
    cardsContainer.innerHTML = html;

    // Attach event listeners
    document.querySelectorAll('.btn-start-test').forEach(btn => {
        btn.addEventListener('click', () => {
            const testId = btn.dataset.test;
            const testLabel = btn.dataset.label;
            const op = btn.dataset.op;
            const dig = parseInt(btn.dataset.dig);
            const row = parseInt(btn.dataset.row);
            const qCount = parseInt(btn.dataset.qcount) || 100;
            const flash = btn.dataset.flash ? parseInt(btn.dataset.flash) : null;
            const gap = btn.dataset.gap ? parseInt(btn.dataset.gap) : null;

            startOfficialTest(testId, testLabel, op, dig, row, qCount, flash, gap);
        });
    });

    resetTestViewport();
}
// Start official test session
function startOfficialTest(testId, testLabel, op, dig, row, qCount, flash, gap) {
    if (testState.isActive) return;

    // Initialize test state
    testState.isActive = true;
    testState.testId = testId;
    testState.testLabel = testLabel || t('Official Test');
    testState.op = op;
    testState.dig = clampDigits(dig, 4);
    testState.row = getOfficialTestRow(op, row);
    testState.qCount = qCount || 100;
    testState.flash = flash;
    testState.gap = gap;
    testState.answers = {};

    showFullTestPage();
}



// Load custom test configurations from localStorage
function loadTestConfigs() {
    const saved = localStorage.getItem('gsaTestConfigs');
    return saved ? JSON.parse(saved) : {};
}

// Save custom test configurations to localStorage
function saveTestConfigs(configs) {
    localStorage.setItem('gsaTestConfigs', JSON.stringify(configs));
}

// Show full test page with all questions at once
function showFullTestPage() {
    const cardsContainer = document.getElementById('test-cards-container');
    const sidebar = document.getElementById('test-levels-sidebar');
    const mainSidebar = document.querySelector('.sidebar');

    if (!cardsContainer) return;
    setTestDashboardMode({ focused: true, live: true });

    // Hide the test level sidebar
    if (sidebar) {
        sidebar.style.display = 'none';
    }

    // Hide the main navigation sidebar
    if (mainSidebar) {
        mainSidebar.style.display = 'none';
    }

    // Make cards container full width
    cardsContainer.style.flex = '1';
    cardsContainer.style.width = '100%';
    resetTestViewport();

    // Show countdown before starting test
    showCountdown(() => {
        startTestWithQuestions();
    });
}

// Show countdown before test starts
function showCountdown(callback) {
    const cardsContainer = document.getElementById('test-cards-container');
    if (!cardsContainer) return;

    let countdown = 3;
    testState.lastSubmission = null;
    testState.lastResultView = null;

    const updateCountdown = () => {
        if (countdown > 0) {
            cardsContainer.innerHTML = `
                <div class="test-countdown-screen animate-fade-up">
                    <div class="test-countdown-center">
                        <div class="test-countdown-card">
                            <span class="test-countdown-kicker">${t('Official Test Mode')}</span>
                            <div class="test-countdown-number">${countdown}</div>
                            <div class="test-countdown-title">${t('Get Ready')}</div>
                            <p class="test-countdown-copy">${t('Lock in your focus. The ranked timer starts as soon as the session opens.')}</p>
                        </div>
                    </div>
                </div>
            `;
            countdown--;
            setTimeout(updateCountdown, 1000);
        } else {
            cardsContainer.innerHTML = `
                <div class="test-countdown-screen is-go animate-fade-up">
                    <div class="test-countdown-center">
                        <div class="test-countdown-card">
                            <span class="test-countdown-kicker">${t('Official Test Mode')}</span>
                            <div class="test-countdown-number">GO</div>
                            <div class="test-countdown-title">${t('Test Started')}</div>
                            <p class="test-countdown-copy">${t('Stay in rhythm, keep moving, and submit only when every page is complete.')}</p>
                        </div>
                    </div>
                </div>
            `;
            setTimeout(() => {
                enterFullscreen();
                callback();
            }, 800);
        }
    };

    updateCountdown();
}

// Start test with questions
function startTestWithQuestions() {
    const cardsContainer = document.getElementById('test-cards-container');
    if (!cardsContainer) return;

    // Set up settings for question generation
    const originalDigits = DOM.settings.digits ? DOM.settings.digits.value : null;
    const originalRows = DOM.settings.rows ? DOM.settings.rows.value : null;

    if (DOM.settings.digits) DOM.settings.digits.value = clampDigits(testState.dig, 4);
    if (DOM.settings.rows) DOM.settings.rows.value = testState.row;

    const questionCount = testState.qCount || 100;
    const questions = [];
    const generationOptions = isSorobanType(testState.op)
        ? { avoidAnswers: new Set() }
        : {};
    for (let i = 0; i < questionCount; i++) {
        const question = generateQuestion(testState.op, generationOptions);
        questions.push(question);
    }

    if (DOM.settings.digits && originalDigits) DOM.settings.digits.value = originalDigits;
    if (DOM.settings.rows && originalRows) DOM.settings.rows.value = originalRows;

    let currentPage = 0;
    const questionsPerPage = 5;
    const totalPages = Math.ceil(questionCount / questionsPerPage);
    const timeLimitMinutes = getTestDurationMinutes(questionCount);
    testState.questions = questions;
    testState.currentPage = 0;
    testState.questionsPerPage = questionsPerPage;
    testState.totalPages = totalPages;

    const updateSessionHeader = () => {
        const rangeElement = document.getElementById('question-range');
        if (rangeElement) {
            const startIndex = (testState.currentPage * testState.questionsPerPage) + 1;
            const endIndex = Math.min(startIndex + testState.questionsPerPage - 1, questionCount);
            rangeElement.textContent = getTestQuestionRangeText(startIndex, endIndex, questionCount);
        }

        const progressLabel = document.querySelector('.test-progress-meta span');
        if (progressLabel) progressLabel.textContent = t('Progress');

        const timerLabel = document.querySelector('.test-timer-label');
        if (timerLabel) timerLabel.textContent = t('Time Left');

        const submitBtn = document.getElementById('btn-submit-test');
        if (submitBtn) submitBtn.textContent = t('Submit Test');
    };

    // Set start time BEFORE rendering
    testState.startTime = Date.now();
    testState.timeLimit = timeLimitMinutes * 60 * 1000;
    const headerHtml = `
        <div class="test-active-header test-session-header">
            <div class="test-session-ident">
                <div class="test-session-icon test-session-logo">
                    <img src="assets/logo.png" alt="GSA Educational Council logo">
                </div>
                <div>
                    <h2 class="test-session-title">${testState.testLabel || t('Official Test')}</h2>
                    <p id="question-range" class="test-session-range">${getTestQuestionRangeText(1, Math.min(questionsPerPage, questionCount), questionCount)}</p>
                </div>
            </div>

            <div class="test-session-progress">
                <div class="test-progress-meta">
                    <span>${t('Progress')}</span>
                    <strong id="test-progress-text">5 / ${questionCount}</strong>
                </div>
                <div class="test-progress-track">
                    <div id="test-progress-bar" class="test-progress-bar" style="width: ${Math.max((questionsPerPage / questionCount) * 100, 0.5)}%;"></div>
                </div>
            </div>

            <div class="test-session-actions">
                <div class="test-timer-stack">
                    <span class="test-timer-label">${t('Time Left')}</span>
                    <div id="test-timer" class="test-timer-glow">${String(timeLimitMinutes).padStart(2, '0')}:00</div>
                </div>
                <button id="btn-submit-test" class="btn-green test-submit-btn">${t('Submit Test')}</button>
            </div>
        </div>
        <div id="test-content-area" class="test-content-area"></div>
    `;

    cardsContainer.style.background = 'transparent';
    cardsContainer.innerHTML = `<div class="animate-fade-up test-session-shell">${headerHtml}</div>`;

    setTimeout(() => startTestTimer(), 100);

    const btnSubmit = document.getElementById('btn-submit-test');
    if (btnSubmit) {
        btnSubmit.addEventListener('click', () => {
            submitFullTest();
        });
    }

    function renderQuestionsPage(page) {
        testState.currentPage = page;
        const startIndex = page * questionsPerPage;
        const endIndex = Math.min(startIndex + questionsPerPage, questionCount);
        updateSessionHeader();

        // Update Progress Bar
        const progressBar = document.getElementById('test-progress-bar');
        if (progressBar) {
            const progress = (endIndex / questionCount) * 100;
            progressBar.style.width = `${progress}%`;
        }

        const progressText = document.getElementById('test-progress-text');
        if (progressText) {
            progressText.textContent = `${endIndex} / ${questionCount}`;
        }

        const rangeElement = document.getElementById('question-range');
        if (rangeElement) {
            rangeElement.textContent = getTestQuestionRangeText(startIndex + 1, endIndex, questionCount);
        }

        let pageHtml = `
            <div class="stagger-up active test-page-row">
                <button id="btn-prev-page" class="test-nav-btn" ${page === 0 ? 'disabled' : ''}>
                    &larr;
                </button>

                <div id="cards-grid" class="test-cards-grid-active">
        `;

        for (let i = startIndex; i < endIndex; i++) {
            const q = questions[i];
            const savedAnswer = testState.answers?.[String(i)]
                ?? document.querySelector(`.test-ans-input[data-question-index="${i}"]`)?.value
                ?? '';

            pageHtml += `
                <div class="question-card-premium animate-fade-up test-question-card">
                    <div class="question-number">${getTestQuestionText(i + 1)}</div>
                    <div class="question-display test-question-display">
                        ${formatQuestionDisplay(q, i, savedAnswer)}
                    </div>
                </div>
            `;
        }

        pageHtml += `
                </div>
                
                <button id="btn-next-page" class="test-nav-btn" ${page === totalPages - 1 ? 'disabled' : ''}>
                    &rarr;
                </button>
            </div>
            
            <div class="test-page-footer">
                <div class="test-page-dots">
                    ${Array.from({ length: Math.min(totalPages, 20) }).map((_, i) => `
                        <div class="test-page-dot ${i === page ? 'active' : ''}"></div>
                    `).join('')}
                </div>
                <div class="test-page-label">
                    ${getTestPageText(page + 1, totalPages)}
                </div>
            </div>
        `;

        const contentArea = document.getElementById('test-content-area');
        if (contentArea) {
            contentArea.innerHTML = pageHtml;
        }

        resetTestViewport();

        const btnPrev = document.getElementById('btn-prev-page');
        const btnNext = document.getElementById('btn-next-page');

        if (btnPrev && !btnPrev.disabled) {
            btnPrev.onclick = () => {
                currentPage--;
                renderQuestionsPage(currentPage);
            };
        }

        if (btnNext && !btnNext.disabled) {
            btnNext.onclick = () => {
                currentPage++;
                renderQuestionsPage(currentPage);
            };
        }

        // Setup inputs
        document.querySelectorAll('.test-ans-input').forEach((input, idx) => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const allInputs = document.querySelectorAll('.test-ans-input');
                    if (idx < allInputs.length - 1) {
                        allInputs[idx + 1].focus();
                    } else if (currentPage < totalPages - 1) {
                        currentPage++;
                        renderQuestionsPage(currentPage);
                        setTimeout(() => {
                            const firstInput = document.querySelector('.test-ans-input');
                            if (firstInput) firstInput.focus();
                        }, 100);
                    }
                }
            });
            input.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/[^0-9-]/g, '');
                testState.answers[String(e.target.dataset.questionIndex)] = e.target.value;
            });
        });

        // Focus first
        if (page === 0) {
            const firstInput = document.querySelector('.test-ans-input');
            if (firstInput) setTimeout(() => firstInput.focus(), 200);
        }
    }

    testState.refreshSessionHeader = updateSessionHeader;
    testState.renderQuestionsPage = renderQuestionsPage;
    renderQuestionsPage(0);
}

// Start test timer interval
function startTestTimer() {
    if (testState.timerInterval) clearInterval(testState.timerInterval);

    const timerElement = document.getElementById('test-timer');
    const questionCount = testState.qCount || 100;

    // Default time limit: 4 min for 10 questions, 40 min for 100
    const timeLimitMs = (questionCount / 10) * 4 * 60 * 1000;

    // If we're resuming, we need to adjust startTime
    if (!testState.startTime) {
        testState.startTime = Date.now();
    }
    testState.timeLimit = timeLimitMs;

    testState.timerInterval = setInterval(() => {
        if (!testState.isActive) {
            clearInterval(testState.timerInterval);
            return;
        }

        const now = Date.now();
        const elapsed = now - testState.startTime;
        const remaining = testState.timeLimit - elapsed;

        if (remaining <= 0) {
            clearInterval(testState.timerInterval);
            if (timerElement) timerElement.textContent = "00:00";
            alert(t('Time is up!'));
            submitFullTest();
            return;
        }

        const mins = Math.floor(remaining / 60000);
        const secs = Math.floor((remaining % 60000) / 1000);

        if (timerElement) {
            timerElement.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

            // Pulse red if less than 1 minute
            if (remaining < 60000) {
                timerElement.style.color = '#ef4444';
                timerElement.classList.add('animate-pulse');
            }
        }
    }, 1000);
}


// Enter fullscreen mode
function enterFullscreen() {
    const elem = document.documentElement;

    // Add class to body to hide separator
    document.body.classList.add('test-active');
    testState.fullscreenEntered = false;
    testState.fullscreenExitSubmitting = false;

    if (elem.requestFullscreen) {
        elem.requestFullscreen().catch(err => {
            console.log('Fullscreen request failed:', err);
        });
    } else if (elem.webkitRequestFullscreen) { // Safari
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) { // IE11
        elem.msRequestFullscreen();
    }

    // Listen for fullscreen exit
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('msfullscreenchange', handleFullscreenChange);
}

// Handle fullscreen exit
function handleFullscreenChange() {
    const isFullscreen = document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.msFullscreenElement;
    const warningModal = document.getElementById('fullscreen-warning-modal');
    if (warningModal) {
        warningModal.remove();
    }

    if (isFullscreen) {
        testState.fullscreenEntered = true;
        testState.fullscreenExitSubmitting = false;
        return;
    }

    if (!testState.isActive || !testState.startTime || !testState.fullscreenEntered || testState.fullscreenExitSubmitting) return;

    testState.fullscreenEntered = false;
    testState.fullscreenExitSubmitting = true;
    document.removeEventListener('fullscreenchange', handleFullscreenChange);
    document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.removeEventListener('msfullscreenchange', handleFullscreenChange);
    console.log('Fullscreen exited during test; submitting automatically.');
    submitFullTest(true);
}

// Start test timer
function startTestTimer() {
    const timerDisplay = document.getElementById('test-timer');
    if (!timerDisplay) return;

    // Clear any existing timer
    if (testState.timerInterval) {
        clearInterval(testState.timerInterval);
    }

    testState.timerInterval = setInterval(() => {
        const elapsed = Date.now() - testState.startTime;
        const remaining = testState.timeLimit - elapsed;

        if (remaining <= 0) {
            // Time's up - auto submit
            clearInterval(testState.timerInterval);
            timerDisplay.textContent = '00:00';
            timerDisplay.style.background = '#d63031';
            autoSubmitTest();
        } else {
            const mins = Math.floor(remaining / 60000);
            const secs = Math.floor((remaining % 60000) / 1000);
            timerDisplay.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;

            // Voice countdown for last 3 seconds
            if (remaining <= 3000 && remaining > 2000 && secs === 3) {
                speakCountdown('3');
            } else if (remaining <= 2000 && remaining > 1000 && secs === 2) {
                speakCountdown('2');
            } else if (remaining <= 1000 && remaining > 0 && secs === 1) {
                speakCountdown('1');
            }

            // Change color when less than 5 minutes
            if (remaining < 5 * 60 * 1000) {
                timerDisplay.style.background = '#d63031';
                timerDisplay.style.color = '#ffffff';
            } else if (remaining < 10 * 60 * 1000) {
                timerDisplay.style.background = '#fdcb6e';
                timerDisplay.style.color = '#17253a';
            } else {
                timerDisplay.style.color = '#ffffff';
            }
        }
    }, 1000);
}

// Speak countdown number
function speakCountdown(number) {
    if (!window.speechSynthesis) return;

    if (!voices.length) {
        safeLoadVoices();
    }

    try {
        window.speechSynthesis.cancel();
        const utterance = buildFastNumberUtterance(number, 1000, { mode: 'countdown' });
        if (!utterance) return;
        window.speechSynthesis.speak(utterance);
    } catch (error) {
        console.error('Countdown speech failed:', error);
    }
}

// Auto submit when time runs out
function autoSubmitTest() {
    alert(`${t('Time is up!')} ${t('Your test has been automatically submitted.')}`);
    submitFullTest(true);
}

// Format question display based on operation type
function formatQuestionDisplay(question, questionIndex, savedAnswer = '') {
    // Multiplication or Division
    if (question.nums && question.nums.length === 2) {
        const op = question.expr.includes('x') || question.expr.includes('×') ? '×' : '÷';
        return `
            <div class="test-problem test-problem-binary">
                <div class="test-problem-equation">
                    <span class="test-problem-number">${question.nums[0]}</span>
                    <span class="test-problem-operator">${op}</span>
                    <span class="test-problem-number">${question.nums[1]}</span>
                </div>
                <label class="test-answer-field">
                    <span class="test-answer-label">${t('Answer')}</span>
                    <input type="text" 
                           class="test-ans-input" 
                           data-question-index="${questionIndex}"
                           data-correct-answer="${question.answer}"
                           value="${savedAnswer}"
                           placeholder="${t('Answer')}"
                           autocomplete="off">
                </label>
            </div>
        `;
    }

    // Addition or Subtraction (Sequence)
    if (question.sequence && question.sequence.length > 0) {
        return `
            <div class="test-problem test-problem-sequence">
                <div class="test-sequence-stack">
                    ${question.sequence.map((num, idx) => {
            const operator = num < 0 ? '-' : (idx === 0 ? '' : '+');
            const absNum = Math.abs(num);
            const isLast = idx === question.sequence.length - 1;
            return `
                            <div class="test-sequence-line ${isLast ? 'is-total-line' : ''}">
                                <span class="test-sequence-operator ${operator ? '' : 'is-empty'}">${operator || '&nbsp;'}</span>
                                <span class="test-sequence-value">${absNum}</span>
                            </div>
                        `;
        }).join('')}
                </div>
                <label class="test-answer-field">
                    <span class="test-answer-label">${t('Answer')}</span>
                    <input type="text" 
                           class="test-ans-input" 
                           data-question-index="${questionIndex}"
                           data-correct-answer="${question.answer}"
                           value="${savedAnswer}"
                           placeholder="${t('Answer')}"
                           autocomplete="off">
                </label>
            </div>
        `;
    }

    // Fallback
    return `
        <div class="test-problem test-problem-fallback">
            <div class="test-problem-fallback-copy">${question.expr || 'Error'}</div>
            <label class="test-answer-field">
                <span class="test-answer-label">${t('Answer')}</span>
                <input type="text" 
                       class="test-ans-input" 
                       data-question-index="${questionIndex}"
                       data-correct-answer="${question.answer}"
                       value="${savedAnswer}"
                       placeholder="${t('Answer')}"
                       autocomplete="off">
            </label>
        </div>
    `;
}

function getTestReviewPrompt(question) {
    if (!question) return '';
    if (Array.isArray(question.nums) && question.nums.length === 2) {
        const op = String(question.expr || '').includes('x') || String(question.expr || '').includes('×') ? '×' : '÷';
        return `${question.nums[0]} ${op} ${question.nums[1]}`;
    }
    if (Array.isArray(question.sequence) && question.sequence.length > 0) {
        return question.sequence.map((num, index) => {
            const value = Number(num) || 0;
            const operator = value < 0 ? '-' : (index === 0 ? '' : '+');
            return `${operator}${Math.abs(value)}`;
        }).join(' ');
    }
    return String(question.expr || '');
}

function getTestReviewSolution(question) {
    if (!question) return '';
    const answer = question.answer;
    if (Array.isArray(question.nums) && question.nums.length === 2) {
        return `${getTestReviewPrompt(question)} = ${answer}`;
    }
    if (Array.isArray(question.sequence) && question.sequence.length > 0) {
        const total = question.sequence.reduce((sum, num) => sum + (Number(num) || 0), 0);
        return `${getTestReviewPrompt(question)} = ${Number.isFinite(Number(answer)) ? answer : total}`;
    }
    return `${getTestReviewPrompt(question)} = ${answer}`;
}

// Submit full test and show results
function submitFullTest(autoSubmit = false) {
    testState.fullscreenEntered = false;
    testState.fullscreenExitSubmitting = false;

    // Clear timer
    if (testState.timerInterval) {
        clearInterval(testState.timerInterval);
        testState.timerInterval = null;
    }

    // Remove fullscreen listeners
    document.removeEventListener('fullscreenchange', handleFullscreenChange);
    document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.removeEventListener('msfullscreenchange', handleFullscreenChange);

    // Remove test-active class from body
    document.body.classList.remove('test-active');

    // Exit fullscreen
    if (document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement) {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
    }

    const mainSidebar = document.querySelector('.sidebar');
    if (mainSidebar) {
        mainSidebar.style.display = '';
    }

    testState.isActive = false;

    let correctCount = 0;
    let answeredCount = 0;
    const results = [];

    (testState.questions || []).forEach((question, index) => {
        const rawAnswer = String(testState.answers?.[String(index)] ?? '').trim();
        const userAnswer = rawAnswer !== '' ? parseInt(rawAnswer, 10) : null;
        const correctAnswer = parseInt(question.answer, 10);
        const isCorrect = userAnswer === correctAnswer;

        if (userAnswer !== null) answeredCount++;
        if (isCorrect) correctCount++;

        results.push({
            questionIndex: index,
            questionNumber: index + 1,
            prompt: getTestReviewPrompt(question),
            solution: getTestReviewSolution(question),
            userAnswer,
            correctAnswer,
            isCorrect,
            answered: userAnswer !== null
        });
    });

    testState.lastReviewItems = results;

    testState.endTime = Date.now();
    testState.correctCount = correctCount;

    const timeTaken = Math.floor((testState.endTime - testState.startTime) / 1000);
    const qCount = testState.qCount || 100;
    const score = Math.round((correctCount / qCount) * 100);

    // Save result first
    saveTestResult(score, correctCount, timeTaken, answeredCount, results);

    // Show submission confirmation
    showSubmissionConfirmation(score, correctCount, timeTaken, answeredCount, autoSubmit);
}

// Show submission confirmation before results
function showSubmissionConfirmation(score, correctCount, timeTaken, answeredCount, autoSubmit) {
    const cardsContainer = document.getElementById('test-cards-container');
    if (!cardsContainer) return;
    setTestDashboardMode({ focused: true, live: false });

    const mins = Math.floor(timeTaken / 60);
    const secs = timeTaken % 60;
    const timeDisplay = `${mins}:${secs.toString().padStart(2, '0')}`;
    const questionCount = testState.qCount || 100;
    const completionRate = questionCount > 0 ? Math.round((answeredCount / questionCount) * 100) : 0;
    const statusTitle = autoSubmit ? t('Time is up!') : t('Test Submitted');
    const statusCopy = autoSubmit
        ? t('Your test has been automatically submitted.')
        : t('Your answers have been recorded successfully.');

    testState.lastSubmission = { score, correctCount, timeTaken, answeredCount, autoSubmit };
    testState.lastResultView = 'confirmation';
    testState.renderQuestionsPage = null;
    testState.refreshSessionHeader = null;
    testState.questions = [];
    document.body.classList.add('test-submit-active');

    cardsContainer.style.padding = '0';
    cardsContainer.style.background = 'transparent';
    cardsContainer.innerHTML = `
        <div class="test-submit-screen test-submit-screen--reassembled">
            <div class="test-submit-layout animate-fade-up">
                <section class="test-submit-hero-panel">
                    <div class="test-submit-hero-top">
                        <span class="test-submit-status-badge ${score >= 80 ? 'is-success' : 'is-review'}">${statusTitle}</span>
                        <span class="test-submit-session-name">${testState.testLabel || t('Official Test Mode')}</span>
                    </div>

                    <div class="test-submit-headline">
                        <h1>${statusTitle}</h1>
                        <p>${statusCopy}</p>
                    </div>

                    <div class="test-submit-highlight-panel">
                        <span class="test-submit-highlight-label">${t('Score')}</span>
                        <strong class="test-submit-highlight-value">${score}%</strong>
                        <p class="test-submit-highlight-copy">${t('Correct')}: ${correctCount} / ${questionCount}</p>
                    </div>

                    <div class="test-submit-chip-row" aria-label="${t('Official Track')}">
                        <span class="test-submit-chip">${t('Official Track')}</span>
                        <span class="test-submit-chip">${t('Ranked')}</span>
                        <span class="test-submit-chip">${t('Timed')}</span>
                    </div>

                    <div class="test-submit-action-row">
                        <button id="btn-return-tests" class="btn-green test-results-cta">
                            ${t('Done')}
                        </button>
                    </div>
                </section>

                <aside class="test-submit-summary-panel">
                    <div class="test-submit-summary-header">
                        <span class="test-submit-summary-kicker">${t('Completed')}</span>
                        <h2>${t('Test Results')}</h2>
                    </div>

                    <div class="test-submit-stat-grid">
                        <article class="test-submit-stat-card">
                            <span>${t('Score')}</span>
                            <strong>${score}%</strong>
                        </article>
                        <article class="test-submit-stat-card">
                            <span>${t('Correct')}</span>
                            <strong>${correctCount}/${questionCount}</strong>
                        </article>
                        <article class="test-submit-stat-card">
                            <span>${t('Time')}</span>
                            <strong>${timeDisplay}</strong>
                        </article>
                        <article class="test-submit-stat-card">
                            <span>${t('Questions')}</span>
                            <strong>${answeredCount}/${questionCount}</strong>
                        </article>
                    </div>

                    <div class="test-submit-progress-block">
                        <div class="test-submit-progress-copy">
                            <span>${t('Progress')}</span>
                            <strong>${completionRate}%</strong>
                        </div>
                        <div class="test-submit-progress-track">
                            <div class="test-submit-progress-bar" style="width: ${completionRate}%;"></div>
                        </div>
                        <p>${t('Questions')} ${answeredCount}/${questionCount}</p>
                    </div>
                </aside>
            </div>
        </div>
    `;

    const returnToTestsBtn = document.getElementById('btn-return-tests');
    if (returnToTestsBtn) {
        returnToTestsBtn.onclick = () => {
            document.body.classList.remove('test-submit-active');
            testState.lastSubmission = null;
            testState.lastResultView = null;
            switchView('test-dashboard');
        };
    }

    resetTestViewport();
}

function getLeaderboardFilterForTest(testId) {
    if (!testId) return null;

    const testSelect = DOM?.leaderboard?.testSelect;
    if (testSelect && Array.from(testSelect.options).some(option => option.value === testId)) {
        return testId;
    }

    const levelMatch = /^L(\d+)-/i.exec(testId);
    if (levelMatch) {
        return `Level-${levelMatch[1]}`;
    }

    return null;
}

function openLeaderboardForTest(testId) {
    switchView('leaderboard-dashboard');
    renderLeaderboard();
}

// Route detailed results into the main leaderboard dashboard
function showDetailedResults(score, correctCount, timeTaken, answeredCount) {
    document.body.classList.remove('test-submit-active');
    testState.lastSubmission = null;
    testState.lastResultView = null;
    switchView('test-dashboard');
}

function isEmailStyleValue(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());
}

function sanitizeStudentDisplayName(value) {
    return String(value || '').trim().replace(/\s+/g, ' ');
}

function fallbackStudentDisplayName(identifier) {
    const raw = sanitizeStudentDisplayName(identifier);
    if (!raw) return t('Student');
    if (!isEmailStyleValue(raw)) return raw;

    const localPart = raw.split('@')[0].replace(/[._-]+/g, ' ').trim();
    return localPart || t('Student');
}

function hasMeaningfulStudentDisplayName(value, identifier = '') {
    const normalizedValue = sanitizeStudentDisplayName(value);
    if (!normalizedValue || isEmailStyleValue(normalizedValue)) return false;

    const loweredValue = normalizedValue.toLowerCase();
    const fallbackId = normalizeKnownAccountIdentifier(identifier);
    const localPart = String(fallbackId || '').split('@')[0].trim().toLowerCase();
    const reservedFallbacks = new Set([
        String(PRIMARY_OPERATOR_EMAIL).split('@')[0].toLowerCase(),
        String(LEGACY_PRIMARY_OPERATOR_EMAIL).split('@')[0].toLowerCase(),
        localPart
    ].filter(Boolean));

    return !reservedFallbacks.has(loweredValue);
}

function getSavedUserDisplayName(identifier) {
    const key = normalizeKnownAccountIdentifier(identifier);
    if (!key) return '';
    const lookupKeys = [...getKnownAccountIdentifierSet(key)];

    try {
        if (typeof UserDB !== 'undefined') {
            for (const lookupKey of lookupKeys) {
                const matchedUser = UserDB.getById(lookupKey) || UserDB.getByEmail(lookupKey);
                const matchedName = sanitizeStudentDisplayName(matchedUser?.fullName);
                if (hasMeaningfulStudentDisplayName(matchedName, key)) return matchedName;
            }
        }
    } catch (error) {
        console.warn('Failed to resolve leaderboard display name from UserDB:', error);
    }

    try {
        const rawSession = localStorage.getItem('auth_session') || localStorage.getItem('gsaSessions');
        if (rawSession) {
            const session = JSON.parse(rawSession);
            const sessionIdentifiers = getKnownAccountIdentifierSet(session?.userId, session?.email);
            const sessionMatchesKey = lookupKeys.some(lookupKey => sessionIdentifiers.has(String(lookupKey || '').toLowerCase()));
            const sessionName = sanitizeStudentDisplayName(session?.fullName);
            if (sessionMatchesKey && hasMeaningfulStudentDisplayName(sessionName, key)) {
                return sessionName;
            }
        }
    } catch (error) {
        console.warn('Failed to resolve leaderboard display name from session:', error);
    }

    return '';
}

async function hydrateCurrentUserDisplayName(session, canonicalUserId, canonicalUserEmail) {
    const preferredLocalName = getSavedUserDisplayName(canonicalUserId)
        || getSavedUserDisplayName(canonicalUserEmail)
        || (hasMeaningfulStudentDisplayName(session?.fullName, canonicalUserEmail) ? sanitizeStudentDisplayName(session.fullName) : '');
    if (preferredLocalName) {
        return preferredLocalName;
    }

    const identifiers = [...getKnownAccountIdentifierSet(canonicalUserId, canonicalUserEmail, session?.userId, session?.email)];
    if (!identifiers.length) {
        return '';
    }

    try {
        const response = await fetch(buildApiUrl('/api/bootstrap'), {
            cache: 'no-store',
            headers: buildApiRequestHeaders()
        });
        if (!response.ok) {
            return '';
        }

        const payload = await response.json().catch(() => null);
        const users = Array.isArray(payload?.store?.auth_users) ? payload.store.auth_users : [];
        const matchedUser = users.find(user => {
            const userIdentifiers = getKnownAccountIdentifierSet(user?.id, user?.email);
            return identifiers.some(identifier => userIdentifiers.has(String(identifier || '').toLowerCase()));
        });

        const matchedName = sanitizeStudentDisplayName(matchedUser?.fullName);
        if (!hasMeaningfulStudentDisplayName(matchedName, canonicalUserEmail || canonicalUserId)) {
            return '';
        }

        try {
            const rawSession = localStorage.getItem('auth_session') || localStorage.getItem('gsaSessions');
            if (rawSession) {
                const nextSession = { ...JSON.parse(rawSession), fullName: matchedName };
                localStorage.setItem('auth_session', JSON.stringify(nextSession));
                localStorage.setItem('gsaSessions', JSON.stringify(nextSession));
            }
        } catch (error) {
            console.warn('Failed to persist hydrated display name to local session:', error);
        }

        try {
            if (typeof UserDB !== 'undefined' && typeof UserDB.getAll === 'function') {
                const matchedLocalUser = identifiers
                    .map(identifier => UserDB.getById(identifier) || UserDB.getByEmail(identifier))
                    .find(Boolean);
                if (matchedLocalUser && typeof UserDB.updateLocal === 'function') {
                    UserDB.updateLocal(matchedLocalUser.id, { fullName: matchedName });
                }
            }
        } catch (error) {
            console.warn('Failed to persist hydrated display name to local users:', error);
        }

        return matchedName;
    } catch (error) {
        return '';
    }
}

function resolveStudentDisplayName(identifier, preferredName = '') {
    const storedName = getSavedUserDisplayName(identifier);
    if (storedName) return storedName;

    const preferred = sanitizeStudentDisplayName(preferredName);
    if (hasMeaningfulStudentDisplayName(preferred, identifier)) return preferred;

    return fallbackStudentDisplayName(normalizeKnownAccountIdentifier(identifier || preferred));
}

function getLeaderboardResultLevelValue(result) {
    if (!result) return 0;

    if (Number.isFinite(Number(result.level))) {
        return Number(result.level);
    }

    const testId = String(result.testId || '');
    const levelMatch = /^L(\d+)-/i.exec(testId);
    return levelMatch ? Number(levelMatch[1]) : 0;
}

function compareLeaderboardEntries(a, b) {
    const scoreA = Number(a?.score) || 0;
    const scoreB = Number(b?.score) || 0;
    if (scoreB !== scoreA) return scoreB - scoreA;

    const timeA = Number.isFinite(Number(a?.time)) ? Number(a.time) : Number.POSITIVE_INFINITY;
    const timeB = Number.isFinite(Number(b?.time)) ? Number(b.time) : Number.POSITIVE_INFINITY;
    if (timeA !== timeB) return timeA - timeB;

    const levelA = getLeaderboardResultLevelValue(a);
    const levelB = getLeaderboardResultLevelValue(b);
    if (levelB !== levelA) return levelB - levelA;

    return new Date(b?.date || 0) - new Date(a?.date || 0);
}

function getBestResultsByStudent(results) {
    const bestResultsByStudent = {};

    results.forEach(result => {
        const student = result.student;
        if (!student) return;

        if (!bestResultsByStudent[student] || compareLeaderboardEntries(result, bestResultsByStudent[student]) < 0) {
            bestResultsByStudent[student] = result;
        }
    });

    return Object.values(bestResultsByStudent)
        .map(result => ({
            ...result,
            studentName: resolveStudentDisplayName(result.student, result.studentName || result.student)
        }))
        .sort(compareLeaderboardEntries);
}

function getLeaderboardResultsForFilter(testId, allResults) {
    if (!testId || testId === 'daily-practice') return [];

    if (testId.startsWith('Level-')) {
        const levelNum = testId.split('-')[1];
        const levelResults = allResults.filter(r => typeof r.testId === 'string' && r.testId.startsWith(`L${levelNum}-`));
        return getBestResultsByStudent(levelResults);
    }

    if (testId.startsWith('game-')) {
        const gameResults = allResults.filter(r => r.testId === testId);
        return getBestResultsByStudent(gameResults);
    }

    return getTestLeaderboard(testId);
}

function getUserResultsForLeaderboardFilter(testId, allResults, studentId) {
    if (!testId || testId === 'daily-practice' || !studentId) return [];

    if (testId.startsWith('Level-')) {
        const levelNum = testId.split('-')[1];
        return allResults.filter(r => r.student === studentId && typeof r.testId === 'string' && r.testId.startsWith(`L${levelNum}-`));
    }

    return allResults.filter(r => r.student === studentId && r.testId === testId);
}

function getLeaderboardResultLevelLabel(result) {
    const levelValue = getLeaderboardResultLevelValue(result);
    return levelValue > 0 ? `${t('Level')} ${levelValue}` : '';
}

function getLeaderboardResultTestLabel(result) {
    const testId = String(result?.testId || '');
    const testMatch = /-T(\d+)$/i.exec(testId);
    return testMatch ? `${t('Test')} ${testMatch[1]}` : '';
}

function formatLeaderboardTime(value) {
    const totalSeconds = Math.max(0, Number(value) || 0);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function getLeaderboardDistinctTestCount(results) {
    return new Set(
        (results || [])
            .map(result => String(result?.testId || '').trim())
            .filter(Boolean)
    ).size;
}

function getLeaderboardRankBadgeMarkup(index) {
    const variantClass = index < 3 ? ` leaderboard-rank-badge--${index + 1}` : '';
    return `<div class="leaderboard-rank-badge${variantClass}">${index + 1}</div>`;
}

function getLeaderboardScoreToneClass(score) {
    const numericScore = Number(score) || 0;
    if (numericScore >= 90) return ' leaderboard-score-pill--great';
    if (numericScore >= 70) return ' leaderboard-score-pill--good';
    return ' leaderboard-score-pill--growing';
}

function getLeaderboardRowMeta(result, fallbackLabel = '') {
    const infoParts = [];
    const levelLabel = getLeaderboardResultLevelLabel(result);
    const testLabel = getLeaderboardResultTestLabel(result);

    if (levelLabel) infoParts.push(levelLabel);
    if (testLabel) infoParts.push(testLabel);

    return infoParts.length ? infoParts.join(' | ') : fallbackLabel;
}

function getResultMonthKey(dateValue) {
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return null;
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function formatResultMonthLabel(monthKey) {
    if (!monthKey) return '';
    const [year, month] = String(monthKey).split('-').map(Number);
    const date = new Date(year, (month || 1) - 1, 1);
    return date.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

function isOfficialTestResult(result) {
    return /^L\d+-T\d+$/i.test(String(result?.testId || ''));
}

const SCORED_BRAIN_GAME_TYPES = new Set(['abacus-counting', 'abacus-flash', 'abacus-compare']);

function normalizeBrainGameType(value) {
    const rawValue = String(value || '').trim();
    return rawValue.startsWith('game-') ? rawValue.slice(5) : rawValue;
}

function isScoredBrainGameType(value) {
    return SCORED_BRAIN_GAME_TYPES.has(normalizeBrainGameType(value));
}

function isScoredBrainGameResult(result) {
    if (String(result?.type || '') !== 'brain-game') return false;
    return isScoredBrainGameType(result?.gameName || result?.testId);
}

function getScoredResultPointValue(result) {
    return Math.max(0, Number(result?.correctCount ?? result?.score) || 0);
}

function getScoredResultQuestionCount(result) {
    const questionCount = Number(result?.qCount ?? result?.answeredCount ?? result?.correctCount ?? result?.score);
    return Math.max(0, questionCount || 0);
}

function getNormalizedLeaderboardTimeValue(value) {
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue) || numericValue < 0) {
        return null;
    }
    return numericValue;
}

function isRankedLeaderboardResult(result) {
    return isOfficialTestResult(result) || isScoredBrainGameResult(result);
}

const LEADERBOARD_MAX_ROWS = 1000;
const LEADERBOARD_DUMMY_STUDENT_COUNT = 200;
const LEADERBOARD_INITIAL_RENDER_COUNT = 24;
const LEADERBOARD_RENDER_BATCH_SIZE = 40;
const LEADERBOARD_DUMMY_FIRST_NAMES = [
    'Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Reyansh', 'Krish', 'Ishaan',
    'Atharv', 'Sai', 'Anaya', 'Aadhya', 'Diya', 'Myra', 'Sara', 'Navya'
];
const LEADERBOARD_DUMMY_LAST_NAMES = [
    'Sharma', 'Patel', 'Singh', 'Gupta', 'Reddy', 'Verma', 'Joshi', 'Nair',
    'Iyer', 'Kapoor', 'Mishra', 'Agarwal', 'Yadav', 'Mehta', 'Das', 'Kumar'
];
let leaderboardDummyStudentCache = null;
let leaderboardDummyStudentCacheKey = '';
const leaderboardTableRenderState = {
    rows: [],
    renderedCount: 0,
    shell: null,
    onScroll: null,
    fillTimer: null,
    windowBound: false
};
const leaderboardComputationCache = {
    rawResults: null,
    currentUserId: null,
    payload: null
};

function buildDummyLeaderboardStudentName(index) {
    const safeIndex = Math.max(0, Number(index) || 0);
    const firstName = LEADERBOARD_DUMMY_FIRST_NAMES[safeIndex % LEADERBOARD_DUMMY_FIRST_NAMES.length];
    const lastName = LEADERBOARD_DUMMY_LAST_NAMES[Math.floor(safeIndex / LEADERBOARD_DUMMY_FIRST_NAMES.length) % LEADERBOARD_DUMMY_LAST_NAMES.length];
    const serial = String(safeIndex + 1);
    return `${firstName} ${lastName} ${serial}`;
}

function getLeaderboardDummyPointCeiling(realResults) {
    const realPoints = Array.isArray(realResults)
        ? realResults
            .map(result => Math.max(0, Number(result?.totalPoints ?? result?.score) || 0))
            .filter(value => Number.isFinite(value))
        : [];

    if (!realPoints.length) {
        return 24;
    }

    const minRealPoints = Math.min(...realPoints);
    return Math.max(0, Math.min(24, minRealPoints - 1));
}

function buildDummyLeaderboardEntry(index, pointCeiling, totalDummyCount = LEADERBOARD_DUMMY_STUDENT_COUNT) {
    const safeIndex = Math.max(0, Number(index) || 0);
    const safePointCeiling = Math.max(0, Number(pointCeiling) || 0);
    const bandCount = Math.max(1, safePointCeiling + 1);
    const bandSize = Math.max(1, Math.ceil(Math.max(1, totalDummyCount) / bandCount));
    const basePenalty = Math.min(safePointCeiling, Math.floor(safeIndex / bandSize));
    const microPenalty = safePointCeiling > 0 ? Math.min(2, safeIndex % 3) : 0;
    const points = Math.max(0, safePointCeiling - basePenalty - microPenalty);
    const officialTestsCompleted = points > 0 ? 1 + (safeIndex % 2) : (safeIndex % 2);
    const brainGameSessions = 1 + (safeIndex % 3);
    const totalActivities = Math.max(1, officialTestsCompleted + brainGameSessions);
    const averageTime = 55 + (safeIndex % 185);

    return {
        student: `dummy-student-${String(safeIndex + 1)}`,
        studentName: buildDummyLeaderboardStudentName(safeIndex),
        totalPoints: points,
        score: points,
        correctCount: points,
        qCount: points,
        time: averageTime,
        totalTime: averageTime * totalActivities,
        averageTime,
        displayTime: averageTime,
        sortTime: averageTime,
        officialTestsCompleted,
        brainGameSessions,
        highestLevel: 1 + (safeIndex % 8),
        totalActivities,
        lastDate: null,
        isDummy: true
    };
}

// Synthetic leaderboard students are display-only and never touch saved real results.
function getDummyLeaderboardEntries(realResults = [], requestedCount = LEADERBOARD_DUMMY_STUDENT_COUNT) {
    const safeRequestedCount = Math.max(0, Math.min(LEADERBOARD_DUMMY_STUDENT_COUNT, Number(requestedCount) || 0));

    if (safeRequestedCount <= 0) {
        leaderboardDummyStudentCache = [];
        leaderboardDummyStudentCacheKey = '';
        return [];
    }

    const pointCeiling = getLeaderboardDummyPointCeiling(realResults);
    const cacheKey = `ceiling:${pointCeiling}:count:${safeRequestedCount}`;
    if (
        Array.isArray(leaderboardDummyStudentCache)
        && leaderboardDummyStudentCache.length === safeRequestedCount
        && leaderboardDummyStudentCacheKey === cacheKey
    ) {
        return leaderboardDummyStudentCache;
    }

    leaderboardDummyStudentCache = Array.from(
        { length: safeRequestedCount },
        (_, index) => buildDummyLeaderboardEntry(index, pointCeiling, safeRequestedCount)
    );
    leaderboardDummyStudentCacheKey = cacheKey;

    return leaderboardDummyStudentCache;
}

function getLeaderboardDisplayRows(realResults) {
    const realRows = Array.isArray(realResults) ? [...realResults].slice(0, LEADERBOARD_MAX_ROWS) : [];
    const remainingSlots = Math.max(0, LEADERBOARD_MAX_ROWS - realRows.length);
    return [...realRows, ...getDummyLeaderboardEntries(realRows, remainingSlots)];
}

function getLeaderboardRenderPayload() {
    const rawResults = localStorage.getItem('gsaTestResults') || '[]';
    const currentUserId = authState.currentUser?.id || '';

    if (
        leaderboardComputationCache.payload
        && leaderboardComputationCache.rawResults === rawResults
        && leaderboardComputationCache.currentUserId === currentUserId
    ) {
        return leaderboardComputationCache.payload;
    }

    const allResults = JSON.parse(rawResults);
    const leaderboardResults = getOverallLeaderboardResults(allResults);
    const displayRows = getLeaderboardDisplayRows(leaderboardResults);
    const currentUserStanding = currentUserId
        ? leaderboardResults.find(result => result.student === currentUserId) || null
        : null;
    const currentUserRank = currentUserStanding
        ? leaderboardResults.findIndex(result => result.student === currentUserId) + 1
        : 0;

    const payload = {
        rawResults,
        allResults,
        leaderboardResults,
        displayRows,
        currentUserStanding,
        currentUserRank
    };

    leaderboardComputationCache.rawResults = rawResults;
    leaderboardComputationCache.currentUserId = currentUserId;
    leaderboardComputationCache.payload = payload;

    return payload;
}

function getLeaderboardTableShell() {
    return DOM?.leaderboard?.tableBody?.closest('.leaderboard-table-shell')
        || document.querySelector('#leaderboard-table-card .leaderboard-table-shell');
}

function teardownLeaderboardTableScrollBinding() {
    if (leaderboardTableRenderState.shell && leaderboardTableRenderState.onScroll) {
        leaderboardTableRenderState.shell.removeEventListener('scroll', leaderboardTableRenderState.onScroll);
    }
    if (leaderboardTableRenderState.windowBound && leaderboardTableRenderState.onScroll) {
        window.removeEventListener('scroll', leaderboardTableRenderState.onScroll);
    }
    leaderboardTableRenderState.shell = null;
    leaderboardTableRenderState.windowBound = false;
}

function clearLeaderboardBackgroundFill() {
    if (leaderboardTableRenderState.fillTimer) {
        window.clearTimeout(leaderboardTableRenderState.fillTimer);
        leaderboardTableRenderState.fillTimer = null;
    }
}

function scheduleLeaderboardBackgroundFill() {
    clearLeaderboardBackgroundFill();

    if (leaderboardTableRenderState.renderedCount >= leaderboardTableRenderState.rows.length) {
        return;
    }

    leaderboardTableRenderState.fillTimer = window.setTimeout(() => {
        appendLeaderboardTableRows();
        scheduleLeaderboardBackgroundFill();
    }, 48);
}

function buildLeaderboardTableRowMarkup(tr, index) {
    const timeStr = formatLeaderboardTime(tr.displayTime ?? tr.averageTime ?? tr.time);
    const isMe = !tr.isDummy && tr.student === authState.currentUser?.id;
    const score = Number(tr.totalPoints ?? tr.score) || 0;
    const noteParts = [];

    if (!tr.isDummy && tr.officialTestsCompleted > 0) {
        noteParts.push(`${tr.officialTestsCompleted} ${t('Tests Completed')}`);
    }
    if (!tr.isDummy && tr.brainGameSessions > 0) {
        noteParts.push(`${tr.brainGameSessions} ${t('Brain Games')}`);
    }

    const note = noteParts.join(' | ') || (!tr.isDummy ? t('Official Record') : '');

    return `
        <tr class="leaderboard-row${isMe ? ' leaderboard-row--me' : ''}">
            <td class="leaderboard-cell leaderboard-cell--rank">${getLeaderboardRankBadgeMarkup(index)}</td>
            <td class="leaderboard-cell">
                <div class="leaderboard-student-block">
                    <div class="leaderboard-student-top">
                        <span class="leaderboard-student-name">${escapeHtml(tr.studentName || tr.student)}</span>
                        ${isMe ? `<span class="leaderboard-you-badge">${t('YOU')}</span>` : ''}
                    </div>
                    ${note ? `<span class="leaderboard-student-note">${escapeHtml(note)}</span>` : ''}
                </div>
            </td>
            <td class="leaderboard-cell leaderboard-cell--center">
                <span class="leaderboard-score-pill${getLeaderboardScoreToneClass(score)}">${score}</span>
            </td>
            <td class="leaderboard-cell leaderboard-cell--center">
                <span class="leaderboard-correct-pill">${tr.correctCount}</span>
            </td>
            <td class="leaderboard-cell leaderboard-cell--center">
                <span class="leaderboard-time-pill">${timeStr}</span>
            </td>
        </tr>
    `;
}

function appendLeaderboardTableRows(batchSize = LEADERBOARD_RENDER_BATCH_SIZE, reset = false) {
    const tableBody = DOM?.leaderboard?.tableBody;
    if (!tableBody) return;

    const startIndex = reset ? 0 : leaderboardTableRenderState.renderedCount;
    const nextRows = leaderboardTableRenderState.rows.slice(startIndex, startIndex + batchSize);
    if (!nextRows.length) return;

    const html = nextRows
        .map((row, offset) => buildLeaderboardTableRowMarkup(row, startIndex + offset))
        .join('');

    if (reset) {
        tableBody.innerHTML = html;
    } else {
        tableBody.insertAdjacentHTML('beforeend', html);
    }

    leaderboardTableRenderState.renderedCount = startIndex + nextRows.length;
}

function ensureLeaderboardTableScrollBinding() {
    const shell = getLeaderboardTableShell();

    if (!leaderboardTableRenderState.onScroll) {
        leaderboardTableRenderState.onScroll = () => {
            const activeShell = leaderboardTableRenderState.shell;
            const scrollingRoot = document.scrollingElement || document.documentElement;
            const isShellScrollable = !!activeShell && activeShell.scrollHeight > activeShell.clientHeight + 8;
            const isNearBottom = isShellScrollable
                ? ((activeShell.scrollTop + activeShell.clientHeight) >= (activeShell.scrollHeight - 240))
                : ((scrollingRoot.scrollTop + window.innerHeight) >= (scrollingRoot.scrollHeight - 320));

            if (isNearBottom) {
                appendLeaderboardTableRows();
            }
        };
    }

    if (leaderboardTableRenderState.shell !== shell && leaderboardTableRenderState.shell && leaderboardTableRenderState.onScroll) {
        teardownLeaderboardTableScrollBinding();
    }

    if (leaderboardTableRenderState.shell === shell && leaderboardTableRenderState.windowBound) {
        return;
    }

    leaderboardTableRenderState.shell = shell || null;

    if (shell) {
        shell.addEventListener('scroll', leaderboardTableRenderState.onScroll, { passive: true });
    }

    if (!leaderboardTableRenderState.windowBound) {
        window.addEventListener('scroll', leaderboardTableRenderState.onScroll, { passive: true });
        leaderboardTableRenderState.windowBound = true;
    }
}

function renderLeaderboardTableRows(rows) {
    const tableBody = DOM?.leaderboard?.tableBody;
    if (!tableBody) return;
    const shell = getLeaderboardTableShell();
    const previousScrollTop = shell ? shell.scrollTop : 0;

    clearLeaderboardBackgroundFill();
    leaderboardTableRenderState.rows = Array.isArray(rows) ? rows : [];
    leaderboardTableRenderState.renderedCount = 0;

    ensureLeaderboardTableScrollBinding();
    appendLeaderboardTableRows(LEADERBOARD_INITIAL_RENDER_COUNT, true);
    scheduleLeaderboardBackgroundFill();

    if (shell) {
        shell.scrollTop = previousScrollTop;
    }
}

function compareOverallLeaderboardEntries(a, b) {
    const pointsA = Number(a?.totalPoints ?? a?.score) || 0;
    const pointsB = Number(b?.totalPoints ?? b?.score) || 0;
    if (pointsB !== pointsA) return pointsB - pointsA;

    const correctA = Number(a?.correctCount) || 0;
    const correctB = Number(b?.correctCount) || 0;
    if (correctB !== correctA) return correctB - correctA;

    const timeA = getNormalizedLeaderboardTimeValue(a?.sortTime ?? a?.averageTime ?? a?.time);
    const timeB = getNormalizedLeaderboardTimeValue(b?.sortTime ?? b?.averageTime ?? b?.time);
    const safeTimeA = timeA === null ? Number.POSITIVE_INFINITY : timeA;
    const safeTimeB = timeB === null ? Number.POSITIVE_INFINITY : timeB;
    if (safeTimeA !== safeTimeB) return safeTimeA - safeTimeB;

    return new Date(b?.lastDate || b?.date || 0) - new Date(a?.lastDate || a?.date || 0);
}

function buildRankedResultPool(allResults) {
    const rankedResults = Array.isArray(allResults)
        ? allResults
            .filter(result => isRankedLeaderboardResult(result) && result?.student)
            .map(result => ({
                ...result,
                student: normalizeKnownAccountIdentifier(result.student)
            }))
        : [];
    const bestOfficialByStudentAndTest = {};
    const countedResults = [];

    rankedResults.forEach(result => {
        if (isOfficialTestResult(result)) {
            const key = `${result.student}::${result.testId}`;
            if (!bestOfficialByStudentAndTest[key] || compareLeaderboardEntries(result, bestOfficialByStudentAndTest[key]) < 0) {
                bestOfficialByStudentAndTest[key] = result;
            }
            return;
        }

        if (isScoredBrainGameResult(result)) {
            countedResults.push(result);
        }
    });

    return [...Object.values(bestOfficialByStudentAndTest), ...countedResults];
}

function getOverallLeaderboardResults(allResults) {
    const aggregates = {};

    buildRankedResultPool(allResults).forEach(result => {
        const studentId = result.student;
        if (!studentId) return;

        if (!aggregates[studentId]) {
            aggregates[studentId] = {
                student: studentId,
                studentName: resolveStudentDisplayName(studentId, result.studentName || studentId),
                totalPoints: 0,
                score: 0,
                correctCount: 0,
                qCount: 0,
                time: 0,
                totalTime: 0,
                averageTime: 0,
                latestTime: null,
                latestOfficialTime: null,
                latestTimeStamp: 0,
                latestOfficialTimeStamp: 0,
                sortTime: null,
                officialTestsCompleted: 0,
                brainGameSessions: 0,
                highestLevel: 0,
                lastDate: result.date || null
            };
        }

        const aggregate = aggregates[studentId];
        const points = getScoredResultPointValue(result);
        const questionCount = getScoredResultQuestionCount(result);
        const resultTime = getNormalizedLeaderboardTimeValue(result?.time);
        const resultTimeStamp = new Date(result?.date || 0).getTime();

        aggregate.totalPoints += points;
        aggregate.score = aggregate.totalPoints;
        aggregate.correctCount += points;
        aggregate.qCount += questionCount;
        if (resultTime !== null) {
            aggregate.totalTime += resultTime;
            if (aggregate.totalActivities === undefined) {
                aggregate.totalActivities = 0;
            }
            if (Number.isFinite(resultTimeStamp) && resultTimeStamp >= aggregate.latestTimeStamp) {
                aggregate.latestTime = resultTime;
                aggregate.latestTimeStamp = resultTimeStamp;
            }
        }
        aggregate.highestLevel = Math.max(aggregate.highestLevel, getLeaderboardResultLevelValue(result));

        if (!aggregate.lastDate || new Date(result.date || 0) > new Date(aggregate.lastDate || 0)) {
            aggregate.lastDate = result.date || aggregate.lastDate;
        }

        if (isOfficialTestResult(result)) {
            aggregate.officialTestsCompleted += 1;
            if (resultTime !== null && Number.isFinite(resultTimeStamp) && resultTimeStamp >= aggregate.latestOfficialTimeStamp) {
                aggregate.latestOfficialTime = resultTime;
                aggregate.latestOfficialTimeStamp = resultTimeStamp;
            }
        } else if (isScoredBrainGameResult(result)) {
            aggregate.brainGameSessions += 1;
        }
    });

    return Object.values(aggregates)
        .map(result => {
            const totalActivities = result.officialTestsCompleted + result.brainGameSessions;
            const averageTime = totalActivities > 0
                ? Math.round((Number(result.totalTime) || 0) / totalActivities)
                : 0;
            const displayTime = getNormalizedLeaderboardTimeValue(result.latestOfficialTime)
                ?? getNormalizedLeaderboardTimeValue(result.latestTime)
                ?? averageTime;

            return {
                ...result,
                time: averageTime,
                averageTime,
                displayTime,
                sortTime: averageTime,
                totalActivities
            };
        })
        .sort(compareOverallLeaderboardEntries);
}

function getMonthlyLeaderboardKey(results) {
    const currentMonthKey = getResultMonthKey(new Date().toISOString());
    if (!currentMonthKey) return getLatestMonthlyWinnerKey(results);
    if (results.some(result => getResultMonthKey(result.date) === currentMonthKey)) {
        return currentMonthKey;
    }
    return getLatestMonthlyWinnerKey(results);
}

function getLatestMonthlyWinnerKey(results) {
    const monthKeys = [...new Set(results.map(result => getResultMonthKey(result.date)).filter(Boolean))].sort().reverse();
    if (!monthKeys.length) return null;

    const currentMonthKey = getResultMonthKey(new Date().toISOString());
    const latestCompletedMonth = monthKeys.find(key => key !== currentMonthKey);
    return latestCompletedMonth || monthKeys[0];
}

function calculateMonthlyAttemptPoints(result) {
    return getScoredResultPointValue(result);
}

function getMonthlyWinnerStandings(allResults) {
    const rankedResults = (allResults || []).filter(result => isRankedLeaderboardResult(result) && getResultMonthKey(result.date));
    const winnerMonthKey = getMonthlyLeaderboardKey(rankedResults);
    if (!winnerMonthKey) {
        return { monthKey: null, winners: [] };
    }

    const monthlyResults = rankedResults.filter(result => getResultMonthKey(result.date) === winnerMonthKey);
    const countedResults = buildRankedResultPool(monthlyResults);

    const aggregates = {};
    countedResults.forEach(result => {
        if (!result.student) return;

        if (!aggregates[result.student]) {
            aggregates[result.student] = {
                student: result.student,
                studentName: resolveStudentDisplayName(result.student, result.studentName || result.student),
                monthlyPoints: 0,
                testsCompleted: 0,
                brainGameSessions: 0,
                totalScore: 0,
                totalTime: 0,
                highestLevel: 0
            };
        }

        const aggregate = aggregates[result.student];
        aggregate.monthlyPoints += calculateMonthlyAttemptPoints(result);
        aggregate.totalScore += getScoredResultPointValue(result);
        aggregate.totalTime += Math.max(0, Number(result.time) || 0);
        aggregate.highestLevel = Math.max(aggregate.highestLevel, getLeaderboardResultLevelValue(result));

        if (isOfficialTestResult(result)) {
            aggregate.testsCompleted += 1;
        } else if (isScoredBrainGameResult(result)) {
            aggregate.brainGameSessions += 1;
        }
    });

    const winners = Object.values(aggregates)
        .map(aggregate => ({
            ...aggregate,
            monthlyPoints: Math.round(aggregate.monthlyPoints),
            totalActivities: aggregate.testsCompleted + aggregate.brainGameSessions,
            averageScore: (aggregate.testsCompleted + aggregate.brainGameSessions)
                ? Math.round(aggregate.totalScore / (aggregate.testsCompleted + aggregate.brainGameSessions))
                : 0
        }))
        .sort((a, b) => {
            if (b.monthlyPoints !== a.monthlyPoints) return b.monthlyPoints - a.monthlyPoints;
            if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
            if (b.totalActivities !== a.totalActivities) return b.totalActivities - a.totalActivities;
            if (b.averageScore !== a.averageScore) return b.averageScore - a.averageScore;
            if (b.highestLevel !== a.highestLevel) return b.highestLevel - a.highestLevel;
            return a.totalTime - b.totalTime;
        })
        .slice(0, 3);

    return { monthKey: winnerMonthKey, winners };
}

function renderMonthlyWinnersCard(allResults) {
    const card = document.getElementById('monthly-winners-card');
    const topNames = document.getElementById('leaderboard-top-winner-names');
    if (!card) return;

    const { monthKey, winners } = getMonthlyWinnerStandings(allResults);
    if (!monthKey || !winners.length) {
        card.style.display = 'none';
        card.innerHTML = '';
        if (topNames) {
            topNames.innerHTML = '';
            topNames.classList.add('hidden');
        }
        return;
    }

    if (topNames) {
        topNames.innerHTML = winners.map((winner, index) => `
            <span class="leaderboard-top-winner-name leaderboard-top-winner-name--${index + 1}">
                ${escapeHtml(winner.studentName || winner.student)}
            </span>
        `).join('');
        topNames.classList.remove('hidden');
    }

    card.style.display = 'none';
    card.innerHTML = '';
}

// Get leaderboard for specific test
function getTestLeaderboard(testId) {
    const results = JSON.parse(localStorage.getItem('gsaTestResults') || '[]');
    const testResults = results.filter(r => r.testId === testId);
    return getBestResultsByStudent(testResults);
}

// Save test result
function saveTestResult(score, correctCount, timeTaken, answeredCount, reviewItems = []) {
    const results = JSON.parse(localStorage.getItem('gsaTestResults') || '[]');
    const derivedLevel = getLeaderboardResultLevelValue({ testId: testState.testId }) || Number(testState.selectedLevel) || null;
    const resultId = `test_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const newResult = {
        resultId,
        testId: testState.testId,
        student: authState.currentUser?.id || 'Guest',
        studentName: authState.currentUser?.fullName || 'Guest',
        score: score,
        accuracy: score,
        correctCount: correctCount,
        answeredCount: answeredCount,
        time: timeTaken,
        practiceCorrect: correctCount,
        qCount: testState.qCount || 100,
        level: derivedLevel,
        date: new Date().toISOString(),
        reviewItems: Array.isArray(reviewItems) ? reviewItems : []
    };

    results.push(newResult);
    localStorage.setItem('gsaTestResults', JSON.stringify(results));
    console.log('Test result saved:', newResult);
}

function renderLeaderboard() {
    const tableBody = DOM?.leaderboard?.tableBody;

    if (!tableBody) return;

    const {
        allResults,
        displayRows,
        currentUserStanding,
        currentUserRank
    } = getLeaderboardRenderPayload();

    renderMonthlyWinnersCard(allResults);
    const card = document.getElementById('last-test-rank-card');
    const titleEl = document.getElementById('last-test-title');

    if (titleEl) {
        titleEl.textContent = t('Your Overall Standing');
    }

    if (card && currentUserStanding) {
        const infoParts = [];
        if (currentUserStanding.officialTestsCompleted > 0) {
            infoParts.push(`${currentUserStanding.officialTestsCompleted} ${t('Tests Completed')}`);
        }
        if (currentUserStanding.brainGameSessions > 0) {
            infoParts.push(`${currentUserStanding.brainGameSessions} ${t('Brain Games')}`);
        }
        if (currentUserStanding.lastDate) {
            infoParts.push(new Date(currentUserStanding.lastDate).toLocaleDateString());
        }

        card.style.display = 'block';
        document.getElementById('last-test-rank').textContent = currentUserRank > 0 ? `#${currentUserRank}` : '-';
        document.getElementById('last-test-score').textContent = `${Number(currentUserStanding.totalPoints) || 0}`;
        document.getElementById('last-test-time').textContent = formatLeaderboardTime(
            currentUserStanding.displayTime ?? currentUserStanding.averageTime ?? currentUserStanding.time
        );
        document.getElementById('last-test-info').textContent = infoParts.join(' | ');
        document.getElementById('last-test-attempted').textContent = currentUserStanding.totalActivities;
    } else if (card) {
        card.style.display = 'none';
        const attemptsEl = document.getElementById('last-test-attempted');
        if (attemptsEl) attemptsEl.textContent = '-';
    }

    if (displayRows.length === 0) {
        tableBody.innerHTML = `<tr class="leaderboard-empty-row"><td colspan="5" class="leaderboard-empty-cell">${t('No ranked results available yet. Complete a test or play an abacus brain game to see standings!')}</td></tr>`;
        return;
    }

    renderLeaderboardTableRows(displayRows);
}

// ==========================================
// BRAIN GAMES LOGIC
// ==========================================

let gameState = {
    activeGame: null,
    score: 0,
    level: 1,
    timer: null,
    timeLeft: 30,
    sessionStartedAt: null,
    sessionResultId: null,
    flashConfig: null,
    resultSaved: false
};

function createBrainGameSessionId(gameType) {
    const normalizedType = normalizeBrainGameType(gameType) || 'brain-game';
    return `${normalizedType}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function syncBrainGameSessionScore() {
    if (!isScoredBrainGameType(gameState.activeGame)) return;
    const earnedPoints = Math.max(0, Number(gameState.score) || 0);
    if (earnedPoints <= 0) return;
    saveBrainGameScore(gameState.activeGame, earnedPoints, gameState.level);
    gameState.resultSaved = true;
}

function startGame(type) {
    const normalizedType = (type === 'number-riddle' || type === 'riddle') ? 'riddles' : type;
    // Show playing canvas WITHIN games-dashboard context
    const dashEl = document.getElementById('games-dashboard');
    const playingEl = document.getElementById('playing-game-canvas');
    if (dashEl) dashEl.classList.add('hidden');
    if (playingEl) {
        playingEl.className = 'canvas'; // Reset classes
        playingEl.classList.add(`game-type-${normalizedType}`);
    }

    gameState.activeGame = normalizedType;
    gameState.score = 0;
    gameState.level = 1;
    gameState.timeLeft = 30;
    gameState.sessionStartedAt = Date.now();
    gameState.sessionResultId = isScoredBrainGameType(normalizedType) ? createBrainGameSessionId(normalizedType) : null;
    gameState.resultSaved = false;
    gameState.flashConfig = null;
    DOM.games.container.innerHTML = '';
    setBrainGameFocusMode(false);
    syncBrainGameFullscreenButton();

    if (normalizedType === 'stroop') startTimer();
    else updateScoreTimer();

    routeGame();
}

function endGame() {
    clearInterval(gameState.timer);
    finalizeBrainGameSession();
    gameState.activeGame = null;
    gameState.flashConfig = null;
    gameState.sessionResultId = null;
    DOM.games.container.innerHTML = '';
    setBrainGameFocusMode(false);
}

function finalizeBrainGameSession() {
    if (!isScoredBrainGameType(gameState.activeGame)) return;
    const earnedPoints = Math.max(0, Number(gameState.score) || 0);
    if (earnedPoints > 0) {
        saveBrainGameScore(gameState.activeGame, earnedPoints, gameState.level);
    }
    gameState.resultSaved = earnedPoints > 0;
}

function startTimer() {
    clearInterval(gameState.timer);
    updateScoreTimer();
    gameState.timer = setInterval(() => {
        gameState.timeLeft--;
        updateScoreTimer();
        if (gameState.timeLeft <= 0) {
            clearInterval(gameState.timer);
            let timeTxt = t('Time is up!');
            let scoreTxt = t('Final Score:');
            DOM.games.container.innerHTML = `<h2>${timeTxt}</h2><p style="font-size:1.5rem">${scoreTxt} ${gameState.score}</p>`;
        }
    }, 1000);
}

function updateScoreTimer() {
    if (!DOM.games.scoreTimer) return;
    let scr = isScoredBrainGameType(gameState.activeGame) ? t('Points') : t('Score');
    let lvl = t('Level');
    let tim = t('Time');
    if (gameState.activeGame === 'stroop') {
        DOM.games.scoreTimer.innerText = `${scr}: ${gameState.score} | ${tim}: ${gameState.timeLeft}s`;
    } else if (isScoredBrainGameType(gameState.activeGame)) {
        DOM.games.scoreTimer.innerText = `${scr}: ${gameState.score}`;
    } else {
        DOM.games.scoreTimer.innerText = `${scr}: ${gameState.score}`;
    }
}

function routeGame() {
    updateScoreTimer();
    if (gameState.activeGame === 'memory') playMemory();
    else if (gameState.activeGame === 'stroop') playStroop();
    else if (gameState.activeGame === 'odd') playOdd();
    else if (gameState.activeGame === 'ball') playBall();
    else if (gameState.activeGame === 'abacus-counting') playAbacusCounting();
    else if (gameState.activeGame === 'abacus-flash') playAbacusFlash();
    else if (gameState.activeGame === 'abacus-compare') playAbacusCompare();
    else if (gameState.activeGame === 'matchsticks') playMatchsticks();
    else if (gameState.activeGame === 'riddles' || gameState.activeGame === 'number-riddle' || gameState.activeGame === 'riddle') playRiddles();
}

// --- 1. Memory Matrix ---
function playMemory() {
    const size = gameState.level < 3 ? 3 : (gameState.level < 6 ? 4 : 5);
    const flashCount = Math.min(3 + Math.floor(gameState.level / 2), size * size - 2);

    let html = `<div class="memory-grid" style="grid-template-columns: repeat(${size}, 1fr);">`;
    for (let i = 0; i < size * size; i++) html += `<div class="memory-cell" data-idx="${i}"></div>`;
    html += `</div><p class="mt-3" style="font-size:1.2rem; font-weight:bold" id="memory-msg">${t('Watch carefully...')}</p>`;

    DOM.games.container.innerHTML = html;

    let cells = Array.from(document.querySelectorAll('.memory-cell'));
    let sequence = [];
    while (sequence.length < flashCount) {
        let r = Math.floor(Math.random() * cells.length);
        if (!sequence.includes(r)) sequence.push(r);
    }

    // Flash Phase
    setTimeout(() => {
        sequence.forEach(idx => cells[idx].classList.add('flash'));
        setTimeout(() => {
            sequence.forEach(idx => cells[idx].classList.remove('flash'));
            document.getElementById('memory-msg').innerText = t('Click the squares you remember!');
            enableMemoryInput(cells, sequence);
        }, 1000);
    }, 500);
}

function enableMemoryInput(cells, sequence) {
    let clicks = [];
    cells.forEach(cell => {
        cell.addEventListener('click', function () {
            if (clicks.includes(this) || this.classList.contains('clicked')) return;
            this.classList.add('clicked');
            let idx = parseInt(this.dataset.idx);

            if (!sequence.includes(idx)) {
                // Wrong
                if (window.SoundManager) {
                    SoundManager.play('error');
                }
                document.getElementById('memory-msg').innerText = t('Wrong tile! Game Over.');
                this.style.background = '#dc3545';
                setTimeout(() => { gameState.level = 1; gameState.score = 0; routeGame(); }, 1500);
                return;
            }

            clicks.push(this);
            if (clicks.length === sequence.length) {
                if (window.SoundManager) {
                    SoundManager.play('success');
                }
                document.getElementById('memory-msg').innerText = t('Correct! Get ready...');
                gameState.score += 10;
                gameState.level++;
                setTimeout(routeGame, 1000);
            } else if (window.SoundManager) {
                SoundManager.play('click');
            }
        });
    });
}

// Helper function to show game feedback with color inline
function showGameFeedback(message, isCorrect = true) {
    const color = isCorrect ? '#90ee90' : '#dc3545';
    if (window.SoundManager) {
        SoundManager.play(isCorrect ? 'success' : 'error');
    }

    // Remove any existing feedback
    const existingFeedback = document.getElementById('game-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }

    // Create feedback element
    const feedbackDiv = document.createElement('div');
    feedbackDiv.id = 'game-feedback';
    feedbackDiv.style.cssText = `
        margin-top: 20px;
        padding: 20px 40px;
        border-radius: 12px;
        font-size: 1.5rem;
        font-weight: bold;
        color: ${color};
        background: ${isCorrect ? 'rgba(144, 238, 144, 0.1)' : 'rgba(220, 53, 69, 0.1)'};
        border: 2px solid ${color};
        text-align: center;
        animation: fadeIn 0.3s ease-in;
    `;
    feedbackDiv.textContent = message;

    // Add to games container
    DOM.games.container.appendChild(feedbackDiv);

    // Auto-remove after 2 seconds
    setTimeout(() => {
        if (document.getElementById('game-feedback')) {
            feedbackDiv.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => feedbackDiv.remove(), 300);
        }
    }, 2000);
}

// --- 2. Stroop Color Match ---
function playStroop() {
    const colors = [{ name: 'RED', hex: '#dc3545' }, { name: 'BLUE', hex: '#0d6efd' }, { name: 'GREEN', hex: '#198754' }, { name: 'YELLOW', hex: '#f1c40f' }];

    let wordOpt = colors[Math.floor(Math.random() * colors.length)];
    let colorOpt = colors[Math.floor(Math.random() * colors.length)];

    // 50% chance they don't match
    if (Math.random() > 0.5 && wordOpt.name === colorOpt.name) {
        colorOpt = colors[(colors.indexOf(colorOpt) + 1) % colors.length];
    }

    let btnOpt1 = colorOpt;
    let btnOpt2 = colors[Math.floor(Math.random() * colors.length)];
    while (btnOpt2.name === btnOpt1.name) btnOpt2 = colors[Math.floor(Math.random() * colors.length)];

    let btns = [btnOpt1, btnOpt2].sort(() => Math.random() - 0.5);

    DOM.games.container.innerHTML = `
        <div class="stroop-word" style="color: ${colorOpt.hex}">${wordOpt.name}</div>
        <div class="stroop-buttons">
            <button class="stroop-btn" style="background: ${btns[0].hex}" data-ans="${btns[0].name}">${btns[0].name}</button>
            <button class="stroop-btn" style="background: ${btns[1].hex}" data-ans="${btns[1].name}">${btns[1].name}</button>
        </div>
    `;

    document.querySelectorAll('.stroop-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            if (this.dataset.ans === colorOpt.name) {
                gameState.score += 5;
            } else {
                gameState.score -= 2; // Penalty
            }
            routeGame();
        });
    });
}

// --- 3. Odd One Out ---
function playOdd() {
    let size = gameState.level < 3 ? 3 : (gameState.level < 6 ? 4 : 5);
    let total = size * size;

    let baseDigits = gameState.level < 4 ? 2 : 3;
    let min = Math.pow(10, baseDigits - 1);
    let baseNum = Math.floor(Math.random() * 9 * min) + min;

    // Create odd number via simple swap or off by 1
    let oddNumStr = baseNum.toString().split('').reverse().join('');
    if (oddNumStr === baseNum.toString()) oddNumStr = (baseNum + 1).toString();

    let html = `<div class="odd-grid" style="grid-template-columns: repeat(${size}, 1fr);">`;
    let oddIndex = Math.floor(Math.random() * total);

    for (let i = 0; i < total; i++) {
        let isOdd = i === oddIndex;
        html += `<div class="odd-item" data-odd="${isOdd}">${isOdd ? oddNumStr : baseNum}</div>`;
    }
    html += `</div>`;
    DOM.games.container.innerHTML = html;

    document.querySelectorAll('.odd-item').forEach(item => {
        item.addEventListener('click', function () {
            if (this.dataset.odd === 'true') {
                gameState.score += 10;
                gameState.level++;
                this.style.background = '#198754';
                this.style.color = 'white';
                setTimeout(routeGame, 300);
            } else {
                this.style.background = '#dc3545';
                this.style.color = 'white';
                setTimeout(() => { gameState.level = Math.max(1, gameState.level - 1); routeGame(); }, 500);
            }
        });
    });
}

// --- 4. Track the Ball ---
function playBall() {
    let cupCount = gameState.level < 3 ? 3 : (gameState.level < 6 ? 4 : 5);
    let html = `<p id="ball-msg" style="font-size:1.5rem; margin-bottom:40px; font-weight:bold;">${t('Watch the ball!')}</p>
                <div class="ball-cups" id="cup-container">`;

    for (let i = 0; i < cupCount; i++) {
        html += `<div class="cup" id="cup-${i}" style="order: ${i};">
                    <div class="cup-body"></div>
                 </div>`;
    }
    html += `<div class="ball-game-surface"></div></div>`;
    DOM.games.container.innerHTML = html;

    let cups = Array.from(document.querySelectorAll('.cup'));
    let ballIndex = Math.floor(Math.random() * cupCount);

    // Insert ball in chosen cup (but it stays on 'ground' inside the cup container)
    const ball = document.createElement('div');
    ball.className = 'ball';
    cups[ballIndex].appendChild(ball);
    cups[ballIndex].classList.add('has-ball');

    const cupBodies = cups.map(c => c.querySelector('.cup-body'));

    // Sequence: Lift -> Drop -> Shuffle -> Guess
    setTimeout(() => {
        cupBodies[ballIndex].classList.add('lift');
        setTimeout(() => {
            cupBodies[ballIndex].classList.remove('lift');
            document.getElementById('ball-msg').innerText = t('Shuffling...');

            // Perform Traceable shuffles
            let shuffles = 3 + gameState.level;
            let currentShuffle = 0;
            // Variable interval based on level, but capped for traceablility
            let interval = Math.max(300, 700 - (gameState.level * 30));

            let shuffleInt = setInterval(() => {
                let aIdx = Math.floor(Math.random() * cupCount);
                let bIdx = Math.floor(Math.random() * cupCount);
                while (aIdx === bIdx) bIdx = Math.floor(Math.random() * cupCount);

                const cupA = cups[aIdx];
                const cupB = cups[bIdx];

                // Get current positions to calculate swap delta
                const rectA = cupA.getBoundingClientRect();
                const rectB = cupB.getBoundingClientRect();
                const deltaX = rectB.left - rectA.left;

                // Visual Swap via CSS Transform
                cupA.style.transition = `transform ${interval}ms ease-in-out`;
                cupB.style.transition = `transform ${interval}ms ease-in-out`;
                cupA.style.transform = `translateX(${deltaX}px)`;
                cupB.style.transform = `translateX(${-deltaX}px)`;
                if (window.SoundManager) {
                    SoundManager.play('shuffle');
                }

                setTimeout(() => {
                    // Permanently swap order and reset transforms
                    const tempOrder = cupA.style.order;
                    cupA.style.order = cupB.style.order;
                    cupB.style.order = tempOrder;

                    cupA.style.transition = 'none';
                    cupB.style.transition = 'none';
                    cupA.style.transform = 'none';
                    cupB.style.transform = 'none';
                }, interval);

                currentShuffle++;
                if (currentShuffle >= shuffles) {
                    clearInterval(shuffleInt);
                    // Short wait after final shuffle before asking for guess
                    setTimeout(() => {
                        document.getElementById('ball-msg').innerText = t('Which cup has the ball?');

                        // Attach click handlers
                        cups.forEach(c => {
                            const body = c.querySelector('.cup-body');
                            c.addEventListener('click', function () {
                                body.classList.add('lift');
                                if (this.classList.contains('has-ball')) {
                                    gameState.score += 15;
                                    gameState.level++;
                                    document.getElementById('ball-msg').innerText = t('Correct');
                                    setTimeout(routeGame, 1500);
                                } else {
                                    document.getElementById('ball-msg').innerText = t('Missed!');
                                    // Removed auto-reveal as per: "no do not show ball at h end"
                                    setTimeout(() => { gameState.level = 1; gameState.score = 0; routeGame(); }, 2000);
                                }
                            }, { once: true });
                        });
                    }, interval + 200);
                }
            }, interval + 100);
        }, 1000); // drop delay
    }, 500); // initial reveal delay
}

// --- 5. Matchstick Puzzles ---
function playMatchsticks() {
    const puzzles = [
        { q: "6 + 4 = 4", a: ["0 + 4 = 4", "8 - 4 = 4", "5 + 4 = 9"], msg: "Try changing the 6 to 0, or changing the + to - and the 6 to 8." },
        { q: "5 + 7 = 2", a: ["9 - 7 = 2"], msg: "Move the vertical stick from the + to the 5." },
        { q: "0 + 0 = 8", a: ["0 + 8 = 8", "8 + 0 = 8", "9 + 0 = 9"], msg: "Move a stick from one zero to make it an eight or nine." },
        { q: "6 - 6 = 3", a: ["9 - 6 = 3"], msg: "Move a stick on the first 6 to make it a 9." },
        { q: "8 - 3 = 3", a: ["9 - 6 = 3", "8 - 5 = 3"], msg: "Try changing the 8 or the 3." },
        { q: "5 + 4 = 5", a: ["5 + 0 = 5", "6 + 4 = 10"], msg: "Try changing the 4 to a 0." }
    ];

    const puzzle = puzzles[Math.floor(Math.random() * puzzles.length)];

    const createMSChar = (char) => {
        if (/\d/.test(char)) {
            const digitMap = {
                '0': ['a', 'b', 'c', 'd', 'e', 'f'],
                '1': ['b', 'c'],
                '2': ['a', 'b', 'g', 'e', 'd'],
                '3': ['a', 'b', 'g', 'c', 'd'],
                '4': ['f', 'g', 'b', 'c'],
                '5': ['a', 'f', 'g', 'c', 'd'],
                '6': ['a', 'f', 'g', 'e', 'c', 'd'],
                '7': ['a', 'b', 'c'],
                '8': ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
                '9': ['a', 'b', 'c', 'd', 'f', 'g']
            };
            const active = digitMap[char];
            return `
                <div class="matchstick-digit">
                    <div class="ms-seg ms-h ms-a ${active.includes('a') ? '' : 'ms-hidden'}"></div>
                    <div class="ms-seg ms-v ms-b ${active.includes('b') ? '' : 'ms-hidden'}"></div>
                    <div class="ms-seg ms-v ms-c ${active.includes('c') ? '' : 'ms-hidden'}"></div>
                    <div class="ms-seg ms-h ms-d ${active.includes('d') ? '' : 'ms-hidden'}"></div>
                    <div class="ms-seg ms-v ms-e ${active.includes('e') ? '' : 'ms-hidden'}"></div>
                    <div class="ms-seg ms-v ms-f ${active.includes('f') ? '' : 'ms-hidden'}"></div>
                    <div class="ms-seg ms-h ms-g ${active.includes('g') ? '' : 'ms-hidden'}"></div>
                </div>
            `;
        } else if (char === '-') {
            return `<div class="matchstick-symbol"><div class="ms-seg ms-h ms-minus"></div></div>`;
        } else if (char === '+') {
            return `<div class="matchstick-symbol"><div class="ms-seg ms-h ms-minus"></div><div class="ms-seg ms-v ms-plus-v"></div></div>`;
        } else if (char === '=') {
            return `<div class="matchstick-symbol"><div class="ms-seg ms-h ms-equal-1"></div><div class="ms-seg ms-h ms-equal-2"></div></div>`;
        }
        return `<div style="width: 20px;"></div>`;
    };

    const equationHTML = puzzle.q.split('').map(c => createMSChar(c)).join('');

    DOM.games.container.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h2 style="margin-bottom: 20px;" data-i18n="Matchstick Puzzle">Matchstick Puzzle</h2>
            <p style="font-size: 1.2rem; margin-bottom: 30px;" data-i18n="Move exactly one matchstick to correct the equation.">Move exactly one matchstick to correct the equation.</p>
            
            <div id="matchstick-equation">
                ${equationHTML}
            </div>
            
            <div style="display: flex; flex-direction: column; gap: 15px; align-items: center;">
                <input type="text" id="matchstick-ans" class="modern-input" placeholder="${t('Enter correct equation (e.g. 9-6=3)')}" style="width: 350px; font-size: 1.2rem; text-align: center; border: 2px solid #2d3436;">
                <div style="display: flex; gap: 10px;">
                    <button id="btn-matchstick-check" class="btn-green" style="width: 140px;">${t('Check')}</button>
                    <button id="btn-matchstick-hint" class="btn-secondary" style="width: 140px; background: #fdcb6e; color: #2d3436; border: none;">${t('Hint')}</button>
                    <button id="btn-matchstick-solution" class="btn-grey" style="width: 140px; background: #6c5ce7; color: white; border: none;">${t('Solution')}</button>
                    <button id="btn-matchstick-reset" class="btn-grey" style="width: 100px; background: #dfe6e9; color: #2d3436; border: none;">${t('Clear')}</button>
                </div>
            </div>
        </div>
    `;

    const input = document.getElementById('matchstick-ans');
    const checkBtn = document.getElementById('btn-matchstick-check');
    const hintBtn = document.getElementById('btn-matchstick-hint');
    const resetBtn = document.getElementById('btn-matchstick-reset');
    const solutionBtn = document.getElementById('btn-matchstick-solution');

    resetBtn.onclick = () => { input.value = ''; input.focus(); };

    solutionBtn.onclick = () => {
        if (confirm(t('Want to see the solution? (It will reset your level score)'))) {
            input.value = puzzle.a[0];
            input.style.borderColor = "#6c5ce7";
            gameState.score = Math.max(0, gameState.score - 5);
            updateScoreTimer();
        }
    };

    checkBtn.onclick = () => {
        const val = input.value.replace(/\s+/g, '');
        const original = puzzle.q.replace(/\s+/g, '');

        // Check if answer is different from original
        if (val === original) {
            alert(t('You must move one matchstick!'));
            return;
        }

        // Count character changes (positions where digits/symbols differ)
        const changes = countCharacterChanges(original, val);

        if (changes > 2) {
            alert(t('Too many changes! Move only ONE matchstick (change max 2 characters).'));
            return;
        }

        const isCorrect = puzzle.a.some(ans => val === ans.replace(/\s+/g, ''));

        if (isCorrect) {
            gameState.score += 20;
            gameState.level++;
            showGameFeedback(t('Excellent! You found a correct solution.'), true);
            routeGame();
        } else {
            showGameFeedback(t('Incorrect, try again! Check if you moved only one matchstick.'), false);
        }
    };

    // Helper function to count character changes
    function countCharacterChanges(str1, str2) {
        // Pad strings to same length
        const maxLen = Math.max(str1.length, str2.length);
        str1 = str1.padEnd(maxLen, ' ');
        str2 = str2.padEnd(maxLen, ' ');

        let changes = 0;
        for (let i = 0; i < maxLen; i++) {
            if (str1[i] !== str2[i]) changes++;
        }

        return changes;
    }

    hintBtn.onclick = () => {
        alert(t(puzzle.msg));
    };

    input.focus();
    input.onkeypress = (e) => { if (e.key === 'Enter') checkBtn.click(); };
}

// --- 6. Number Riddles (Crack the Code) ---
function playRiddles() {
    // Procedural Sequence Generator for Infinite Riddles
    function generateRiddle() {
        // 1. Generate a random 3-digit secret code (no duplicate digits for clearer logic)
        let allDigits = "0123456789".split("");
        let secretArr = [];
        let availableDigits = [...allDigits];

        for (let i = 0; i < 3; i++) {
            let idx = Math.floor(Math.random() * availableDigits.length);
            secretArr.push(availableDigits[idx]);
            availableDigits.splice(idx, 1);
        }
        const secret = secretArr.join("");

        // 2. Generate hints
        let hints = [];

        // Hint: One number is correct and in the right place
        let pos = Math.floor(Math.random() * 3);
        let val = secretArr[pos];
        let code1 = [
            availableDigits[0],
            availableDigits[1],
            availableDigits[2]
        ];
        code1[pos] = val;
        hints.push({ code: code1.join(" "), textKey: "One number is correct and in the right place" });

        // Hint: One number is correct but in the wrong place
        let pos2 = Math.floor(Math.random() * 3);
        let val2 = secretArr[pos2];
        let newPos = (pos2 + 1 + Math.floor(Math.random() * 2)) % 3;
        let code2 = [
            availableDigits[3],
            availableDigits[4],
            availableDigits[5]
        ];
        code2[newPos] = val2;
        hints.push({ code: code2.join(" "), textKey: "One number is correct but in the wrong place" });

        // Hint: Two numbers are correct but in the wrong place
        let p3a = 0, p3b = 1;
        let v3a = secretArr[p3a], v3b = secretArr[p3b];
        let code3 = [v3b, availableDigits[6], v3a];
        hints.push({ code: code3.join(" "), textKey: "Two numbers are correct but in the wrong place" });

        // Hint: Nothing is correct
        let code4 = [availableDigits[0], availableDigits[1], availableDigits[2]];
        hints.push({ code: code4.join(" "), textKey: "Nothing is correct" });

        // Hint: One number is correct but in the wrong place (another one)
        let pos5 = 2;
        let val5 = secretArr[pos5];
        let code5 = [val5, availableDigits[3], availableDigits[4]];
        hints.push({ code: code5.join(" "), textKey: "One number is correct but in the wrong place" });

        return { hints, answer: secret };
    }

    const riddle = generateRiddle();

    let hintsHtml = riddle.hints.map((h, idx) => `
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; background: rgba(255,255,255,0.94); padding: 5px 8px; border-radius: 10px; border: 1px solid #dfe6e9; width: 100%; box-sizing: border-box; box-shadow: 0 2px 4px rgba(0,0,0,0.02); min-height: 36px;">
            <div style="display: flex; gap: 4px; flex-shrink: 0;">
                ${h.code.split(' ').map(n => `<span style="width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; background: #2d3436; color: white; border-radius: 6px; font-weight: 800; font-size: 0.86rem; box-shadow: inset 0 -2px 0 rgba(255,255,255,0.18);">${n}</span>`).join('')}
            </div>
            <div style="font-size: 0.68rem; color: #2d3436; text-align: left; flex: 1; font-weight: 600; line-height: 1.12;">${t(h.textKey)}</div>
        </div>
    `).join('');

    DOM.games.container.innerHTML = `
        <div style="width: 100%; height: 100%; box-sizing: border-box; padding: 8px 16px 10px; display: flex; justify-content: center; align-items: flex-start; overflow: hidden;">
            <div style="display: flex; flex-direction: column; align-items: center; gap: 10px; min-width: 0; width: min(100%, 980px); max-height: 100%; overflow: hidden;">
                <h2 style="margin: 0; color: #2d3436; font-size: 1.32rem; line-height: 1.1;" data-i18n="Crack the Code">Crack the Code</h2>

                <div style="width: min(100%, 760px); display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; align-items: stretch; padding: 10px 12px; border-radius: 14px; background: rgba(0,0,0,0.03); border: 1px solid rgba(0,0,0,0.05); box-sizing: border-box;">
                    ${hintsHtml}
                </div>

                <div style="display: flex; gap: 8px; justify-content: center; margin-top: 2px;">
                    <input type="text" maxlength="1" class="riddle-input" id="ri-0" style="width: 58px; height: 62px; font-size: 2rem; text-align: center; border: 2px solid #2d3436; border-radius: 10px; font-weight: 900; background: #fff; box-shadow: 0 3px 0 #2d3436; transition: transform 0.1s;">
                    <input type="text" maxlength="1" class="riddle-input" id="ri-1" style="width: 58px; height: 62px; font-size: 2rem; text-align: center; border: 2px solid #2d3436; border-radius: 10px; font-weight: 900; background: #fff; box-shadow: 0 3px 0 #2d3436; transition: transform 0.1s;">
                    <input type="text" maxlength="1" class="riddle-input" id="ri-2" style="width: 58px; height: 62px; font-size: 2rem; text-align: center; border: 2px solid #2d3436; border-radius: 10px; font-weight: 900; background: #fff; box-shadow: 0 3px 0 #2d3436; transition: transform 0.1s;">
                </div>

                <div id="riddle-result" style="min-height: 20px; font-size: 0.92rem; font-weight: 600; display: flex; align-items: center; justify-content: center; text-align: center;"></div>

                <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; width: min(100%, 420px);">
                    <button id="btn-riddle-check" class="btn-green" style="width: 100%; height: 40px; font-size: 0.92rem; border-radius: 22px; box-shadow: 0 4px 12px rgba(25, 135, 84, 0.25);">${t('Check')}</button>
                    <button id="btn-riddle-show-answer" class="btn-grey" style="width: 100%; height: 40px; font-size: 0.92rem; border-radius: 22px; background: #6c757d; color: white; border: none; box-shadow: 0 4px 12px rgba(108, 117, 125, 0.25);">${t('Show Answer')}</button>
                    <button id="btn-riddle-unlock" class="btn-green" style="grid-column: 1 / -1; width: 100%; height: 40px; font-size: 0.92rem; border-radius: 22px; box-shadow: 0 4px 12px rgba(25, 135, 84, 0.25); display: none;">${t('Unlock Padlock')}</button>
                </div>
            </div>
        </div>
    `;

    const inputs = [document.getElementById('ri-0'), document.getElementById('ri-1'), document.getElementById('ri-2')];
    const btnCheck = document.getElementById('btn-riddle-check');
    const btnShowAnswer = document.getElementById('btn-riddle-show-answer');
    const btnUnlock = document.getElementById('btn-riddle-unlock');
    const resultDiv = document.getElementById('riddle-result');

    inputs.forEach((input, idx) => {
        input.oninput = () => {
            if (input.value && idx < 2) inputs[idx + 1].focus();
        };
        input.onkeydown = (e) => {
            if (e.key === 'Backspace' && !input.value && idx > 0) inputs[idx - 1].focus();
        };
        input.onfocus = () => { input.style.transform = "scale(1.05)"; };
        input.onblur = () => { input.style.transform = "scale(1)"; };
    });

    btnCheck.onclick = () => {
        const guess = inputs.map(i => i.value).join('');
        console.log('Checking guess:', guess, 'vs answer:', riddle.answer);

        if (guess.length !== 3) {
            resultDiv.innerHTML = `<span style="color: #dc3545; font-size: 1.3rem;">${t('Enter 3 digits!')}</span>`;
            return;
        }

        if (guess === riddle.answer) {
            resultDiv.innerHTML = `<span style="color: #198754; font-size: 1.3rem;">${t('Correct code!')}</span>`;
            btnCheck.style.display = 'none';
            btnShowAnswer.style.display = 'none';
            btnUnlock.style.display = 'block';
        } else {
            resultDiv.innerHTML = `<span style="color: #dc3545; font-size: 1.3rem;">${t('Incorrect code!')}</span>`;
            setTimeout(() => {
                inputs.forEach(i => i.value = '');
                inputs[0].focus();
                resultDiv.innerHTML = '';
            }, 1500);
        }
    };

    btnShowAnswer.onclick = () => {
        // Fill in the answer
        const answerDigits = riddle.answer.split('');
        inputs[0].value = answerDigits[0];
        inputs[1].value = answerDigits[1];
        inputs[2].value = answerDigits[2];

        // Show answer message
        resultDiv.innerHTML = `<span style="color: #3b82f6; font-size: 1.3rem;">${t('Answer:')} ${riddle.answer}</span>`;

        // Hide show answer button, show check button
        btnShowAnswer.style.display = 'none';

        // Auto-check after showing answer
        setTimeout(() => {
            btnCheck.click();
        }, 1000);
    };

    btnUnlock.onclick = () => {
        gameState.score += 50;
        gameState.level++;

        // Show success message
        DOM.games.container.innerHTML = `
            <div style="text-align: center; padding: 60px 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%;">
                <h2 style="color: #198754; margin-bottom: 15px;">${t('Padlock unlocked!')}</h2>
                <p style="font-size: 1.2rem; color: #2d3436; margin-bottom: 30px;">${t('Score')}: ${gameState.score} | ${t('Level')}: ${gameState.level}</p>
                <button id="btn-next-riddle" class="btn-green" style="width: 220px; height: 55px; font-size: 1.2rem; border-radius: 30px; box-shadow: 0 6px 15px rgba(25, 135, 84, 0.3);">${t('Next Code')}</button>
            </div>
        `;

        // Attach event listener to the new button
        document.getElementById('btn-next-riddle').onclick = () => {
            playRiddles();
        };
    };

    inputs[0].focus();
}

// ==========================================
// SAMPLE PAPER GENERATION LOGIC
// ==========================================

// Sample paper is opened via sidebar nav-item[data-view=sample-paper-canvas]
// switchView('sample-paper-canvas') automatically calls generateSamplePaper()

function fitSamplePaperPreview() {
    const samplePaperCanvas = document.getElementById('sample-paper-canvas');
    const paperContent = document.getElementById('paper-content');

    if (!samplePaperCanvas || !paperContent || samplePaperCanvas.classList.contains('hidden') || document.body.classList.contains('sample-paper-exporting')) {
        return;
    }

    const paperPages = Array.from(paperContent.querySelectorAll('.paper-page-container'));
    if (paperPages.length === 0) {
        return;
    }

    const columns = paperPages.length === 1 ? 1 : 2;
    const rows = Math.ceil(paperPages.length / columns);
    const columnGap = 22;
    const rowGap = 18;
    const basePageWidth = 794;
    const basePageHeight = 1123;
    const contentRect = paperContent.getBoundingClientRect();
    const availableWidth = Math.max(360, contentRect.width - 12);
    const availableHeight = Math.max(260, window.innerHeight - contentRect.top - 18);
    const scaleByWidth = (availableWidth - columnGap * (columns - 1)) / (columns * basePageWidth);
    const scaleByHeight = (availableHeight - rowGap * (rows - 1)) / (rows * basePageHeight);
    const previewZoom = Math.max(0.16, Math.min(1, scaleByWidth, scaleByHeight));

    paperContent.style.gridTemplateColumns = columns === 1 ? 'minmax(0, auto)' : 'repeat(2, minmax(0, auto))';
    paperContent.style.setProperty('--sample-paper-preview-zoom', previewZoom.toFixed(4));
}

function renderSamplePaperStandardView() {
    if (!DOM.paper?.content) return;

    const paperHtml = samplePaperViewerState.exportHtml || '';
    DOM.paper.content.innerHTML = `${paperHtml}<div id="paper-export-shell" class="paper-export-shell" aria-hidden="true"></div>`;

    const showAnswers = samplePaperViewerState.answersVisible;

    DOM.paper.content.querySelectorAll('.paper-col-addsub[data-answer]').forEach((column) => {
        const answerBox = column.querySelector('.paper-answer-box');
        if (!answerBox) return;

        const answer = column.dataset.answer || '';
        answerBox.textContent = showAnswers ? answer : '';
        answerBox.classList.toggle('is-revealed', showAnswers);
    });

    DOM.paper.content.querySelectorAll('.paper-item-muldiv[data-answer]').forEach((item) => {
        const answerBox = item.querySelector('.answer-box');
        if (!answerBox) return;

        const answer = item.dataset.answer || '';
        answerBox.textContent = showAnswers ? answer : '_________';
        answerBox.classList.toggle('is-revealed', showAnswers);
    });
}

function renderSamplePaperViewer() {
    if (!DOM.paper?.content) return;

    if (!samplePaperPracticeState.enabled) {
        renderSamplePaperStandardView();
        return;
    }

    const questions = samplePaperViewerState.questions || [];
    if (questions.length === 0) {
        DOM.paper.content.innerHTML = '';
        return;
    }

    const start = samplePaperViewerState.batchStart;
    const end = Math.min(start + 5, questions.length);
    const batch = questions.slice(start, end);
    const showAnswers = samplePaperViewerState.answersVisible && !samplePaperPracticeState.enabled;
    const sectionLabel = batch[0]?.section || 'Sample Paper';
    const escapeHtml = (value) => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const cardsHtml = batch.map((question) => {
        const savedAnswer = samplePaperPracticeState.answers[String(question.number)] || '';
        const escapedAnswer = escapeHtml(savedAnswer);
        const isCorrect = samplePaperPracticeState.submitted
            ? samplePaperAnswersMatch(savedAnswer, question.answer)
            : null;
        const answerInputClass = isCorrect === null ? '' : (isCorrect ? ' is-correct' : ' is-incorrect');
        const answerBoxContent = samplePaperPracticeState.enabled
            ? `<input
                    type="text"
                    class="sample-paper-viewer-input${answerInputClass}"
                    data-question-number="${question.number}"
                    value="${escapedAnswer}"
                    inputmode="decimal"
                    autocomplete="off"
                    ${samplePaperPracticeState.submitted ? 'disabled' : ''}
                />`
            : `<div class="sample-paper-viewer-answer${showAnswers ? ' is-visible' : ''}">${showAnswers ? escapeHtml(question.answer) : '&nbsp;'}</div>`;

        const bodyHtml = question.kind === 'stack'
            ? `
                <div class="sample-paper-viewer-stack">
                    ${question.nums.map((num) => `<div class="sample-paper-viewer-stack-row">${escapeHtml(num < 0 ? `-${Math.abs(num)}` : num)}</div>`).join('')}
                </div>
                <div class="sample-paper-viewer-answer-wrap">${answerBoxContent}</div>
            `
            : `
                <div class="sample-paper-viewer-expression">${escapeHtml(question.prompt)} =</div>
                <div class="sample-paper-viewer-answer-wrap">${answerBoxContent}</div>
            `;

        return `
            <article class="sample-paper-viewer-card sample-paper-viewer-card--${question.kind}">
                <div class="sample-paper-viewer-card-top">Q${question.number}</div>
                ${bodyHtml}
            </article>
        `;
    }).join('');

    DOM.paper.content.innerHTML = `
        <div class="sample-paper-viewer">
            <div class="sample-paper-viewer-section">SECTION: ${escapeHtml(String(sectionLabel).toUpperCase())}</div>
            <div class="sample-paper-viewer-grid">${cardsHtml}</div>
            <div class="sample-paper-viewer-nav">
                <button id="btn-paper-prev-set" class="sample-paper-viewer-arrow" ${start === 0 ? 'disabled' : ''} aria-label="Previous 5 questions">&larr;</button>
                <div class="sample-paper-viewer-meta">
                    <div class="sample-paper-viewer-title">Questions ${start + 1}-${end} of ${questions.length}</div>
                    <div class="sample-paper-viewer-subtitle">Use the arrows to move through the next 5 questions.</div>
                </div>
                <button id="btn-paper-next-set" class="sample-paper-viewer-arrow" ${end >= questions.length ? 'disabled' : ''} aria-label="Next 5 questions">&rarr;</button>
            </div>
        </div>
        <div id="paper-export-shell" class="paper-export-shell" aria-hidden="true"></div>
    `;

    const prevBtn = document.getElementById('btn-paper-prev-set');
    const nextBtn = document.getElementById('btn-paper-next-set');
    const inputs = Array.from(DOM.paper.content.querySelectorAll('.sample-paper-viewer-input'));

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            samplePaperViewerState.batchStart = Math.max(0, samplePaperViewerState.batchStart - 5);
            renderSamplePaperViewer();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            samplePaperViewerState.batchStart = Math.min(
                Math.max(0, questions.length - 5),
                samplePaperViewerState.batchStart + 5
            );
            renderSamplePaperViewer();
        });
    }

    inputs.forEach((input) => {
        input.addEventListener('input', (event) => {
            samplePaperPracticeState.answers[event.target.dataset.questionNumber] = event.target.value;
        });
    });
}

function resetSamplePaperViewport() {
    const samplePaperCanvas = document.getElementById('sample-paper-canvas');
    const samplePaperPage = samplePaperCanvas?.querySelector('.dashboard-page');
    const paperContent = document.getElementById('paper-content');
    const scrollingRoot = document.scrollingElement || document.documentElement;

    const applyReset = () => {
        [samplePaperCanvas, samplePaperPage, paperContent, scrollingRoot].forEach(el => {
            if (!el) return;
            el.scrollTop = 0;
            el.scrollLeft = 0;
        });
        fitSamplePaperPreview();
    };

    if (typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(() => window.requestAnimationFrame(applyReset));
    } else {
        setTimeout(applyReset, 0);
    }
}

async function waitForImagesInElement(rootEl) {
    if (!rootEl) return;

    const images = Array.from(rootEl.querySelectorAll('img'));
    if (images.length === 0) return;

    await Promise.all(images.map((img) => {
        if (img.complete && img.naturalWidth > 0) {
            return Promise.resolve();
        }

        return new Promise((resolve) => {
            const finish = () => resolve();
            img.addEventListener('load', finish, { once: true });
            img.addEventListener('error', finish, { once: true });
        });
    }));
}

function resetSamplePaperAnswerToggle() {
    const btn = DOM.paper?.btnShowAnswers;
    if (!btn) return;

    samplePaperViewerState.answersVisible = false;
    btn.textContent = t('Show Answers');
    btn.dataset.i18n = 'Show Answers';
    btn.classList.remove('answers-visible');
    btn.removeAttribute('style');
}

function clearSamplePaperPracticeTimer() {
    if (samplePaperPracticeState.timerId) {
        clearInterval(samplePaperPracticeState.timerId);
        samplePaperPracticeState.timerId = null;
    }
}

function formatSamplePaperDuration(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');
    return `${minutes}:${seconds}`;
}

function startSamplePaperPracticeTimer() {
    clearSamplePaperPracticeTimer();
    samplePaperPracticeState.startTime = Date.now();
    samplePaperPracticeState.elapsedMs = 0;
    samplePaperPracticeState.timerId = setInterval(() => {
        if (!samplePaperPracticeState.enabled || samplePaperPracticeState.submitted) {
            clearSamplePaperPracticeTimer();
            return;
        }
        samplePaperPracticeState.elapsedMs = Date.now() - samplePaperPracticeState.startTime;
        updateSamplePaperPracticeStatus();
    }, 1000);
}

function updateSamplePaperPracticeStatus() {
    const statusEl = DOM.paper?.status;
    if (!statusEl) return;

    statusEl.classList.remove('active', 'submitted');

    if (!samplePaperPracticeState.enabled) {
        statusEl.textContent = '';
        statusEl.classList.add('hidden');
        return;
    }

    statusEl.classList.remove('hidden');

    const activeElapsedMs = samplePaperPracticeState.submitted
        ? samplePaperPracticeState.elapsedMs
        : (samplePaperPracticeState.startTime ? Date.now() - samplePaperPracticeState.startTime : samplePaperPracticeState.elapsedMs);
    const formattedTime = formatSamplePaperDuration(activeElapsedMs);

    if (samplePaperPracticeState.submitted) {
        statusEl.classList.add('submitted');
        statusEl.textContent = `${t('Sample paper submitted.')} ${samplePaperPracticeState.correctCount}/${samplePaperPracticeState.totalQuestions} ${t('Correct answers')}. ${t('Time')}: ${formattedTime}`;
    } else {
        statusEl.classList.add('active');
        statusEl.textContent = `${t('Practice mode enabled. Type your answers in the paper and submit when finished.')} ${t('Time')}: ${formattedTime}`;
    }
}

function syncSamplePaperPracticeControls() {
    const practiceLocked = samplePaperPracticeState.enabled && !samplePaperPracticeState.submitted;

    resetSamplePaperAnswerToggle();

    if (DOM.paper?.btnShowAnswers) {
        DOM.paper.btnShowAnswers.disabled = samplePaperPracticeState.enabled;
    }

    if (DOM.paper?.btnGenerate) {
        DOM.paper.btnGenerate.disabled = practiceLocked;
    }

    if (DOM.paper?.btnPrint) {
        DOM.paper.btnPrint.disabled = practiceLocked;
    }

    if (DOM.paper?.btnPractice) {
        const practiceLabelKey = samplePaperPracticeState.enabled ? 'Exit Practice Mode' : 'Practice Sample Paper';
        DOM.paper.btnPractice.textContent = t(practiceLabelKey);
        DOM.paper.btnPractice.dataset.i18n = practiceLabelKey;
        DOM.paper.btnPractice.classList.toggle('active', samplePaperPracticeState.enabled);
    }

    if (DOM.paper?.btnSubmit) {
        DOM.paper.btnSubmit.textContent = t('Submit Sample Paper');
        DOM.paper.btnSubmit.dataset.i18n = 'Submit Sample Paper';
        DOM.paper.btnSubmit.classList.toggle('hidden', !samplePaperPracticeState.enabled);
        DOM.paper.btnSubmit.disabled = !samplePaperPracticeState.enabled || samplePaperPracticeState.submitted;
    }

    if (DOM.paper?.configSection) {
        DOM.paper.configSection.classList.toggle('practice-hidden', practiceLocked);
        DOM.paper.configSection.querySelectorAll('input, select, textarea, button').forEach((field) => {
            field.disabled = practiceLocked;
        });
    }

    updateSamplePaperPracticeStatus();
}

function setSamplePaperPracticeMode(enabled) {
    samplePaperPracticeState.enabled = Boolean(enabled);
    samplePaperPracticeState.submitted = false;
    samplePaperPracticeState.totalQuestions = 0;
    samplePaperPracticeState.correctCount = 0;
    samplePaperPracticeState.startTime = null;
    samplePaperPracticeState.elapsedMs = 0;
    samplePaperPracticeState.answers = {};
    clearSamplePaperPracticeTimer();
    samplePaperViewerState.batchStart = 0;
    samplePaperViewerState.answersVisible = false;
    syncSamplePaperPracticeControls();
    generateSamplePaper();
}

function normalizeSamplePaperAnswer(value) {
    return String(value ?? '').trim().replace(/\s+/g, '').replace(/,/g, '.');
}

function samplePaperAnswersMatch(inputValue, expectedValue) {
    const normalizedInput = normalizeSamplePaperAnswer(inputValue);
    const normalizedExpected = normalizeSamplePaperAnswer(expectedValue);

    if (!normalizedInput || !normalizedExpected) {
        return false;
    }

    const exactIntegerInput = normalizeExactIntegerAnswer(normalizedInput);
    const exactIntegerExpected = normalizeExactIntegerAnswer(normalizedExpected);
    if (exactIntegerInput && exactIntegerExpected) {
        return exactIntegerInput === exactIntegerExpected;
    }

    const numericInput = Number(normalizedInput);
    const numericExpected = Number(normalizedExpected);

    if (Number.isFinite(numericInput) && Number.isFinite(numericExpected)) {
        return Math.abs(numericInput - numericExpected) < 0.0000001;
    }

    return normalizedInput === normalizedExpected;
}

function submitSamplePaperPractice() {
    if (!samplePaperPracticeState.enabled || samplePaperPracticeState.submitted || !samplePaperViewerState.questions.length) {
        return;
    }

    let correctCount = 0;

    samplePaperViewerState.questions.forEach((question) => {
        const submittedAnswer = samplePaperPracticeState.answers[String(question.number)] || '';
        const isCorrect = samplePaperAnswersMatch(submittedAnswer, question.answer);
        if (isCorrect) {
            correctCount++;
        }
    });

    samplePaperPracticeState.submitted = true;
    samplePaperPracticeState.correctCount = correctCount;
    samplePaperPracticeState.totalQuestions = samplePaperViewerState.questions.length;
    samplePaperPracticeState.elapsedMs = samplePaperPracticeState.startTime ? Date.now() - samplePaperPracticeState.startTime : samplePaperPracticeState.elapsedMs;
    clearSamplePaperPracticeTimer();
    syncSamplePaperPracticeControls();
    renderSamplePaperViewer();
}

function generateSamplePaper() {
    const isPracticeMode = samplePaperPracticeState.enabled;
    clearSamplePaperPracticeTimer();
    if (isPracticeMode) {
        samplePaperPracticeState.startTime = Date.now();
        samplePaperPracticeState.elapsedMs = 0;
        startSamplePaperPracticeTimer();
    } else {
        samplePaperPracticeState.startTime = null;
        samplePaperPracticeState.elapsedMs = 0;
    }
    samplePaperPracticeState.submitted = false;
    samplePaperPracticeState.totalQuestions = 0;
    samplePaperPracticeState.correctCount = 0;
    samplePaperViewerState.questions = [];
    samplePaperViewerState.batchStart = 0;
    samplePaperViewerState.exportHtml = '';
    samplePaperViewerState.answersVisible = false;
    if (!isPracticeMode) {
        samplePaperPracticeState.answers = {};
    }

    // Advanced CSS styles for the sample paper
    const paperStyles = `
        <style>
            .paper-page-container {
                width: 794px; /* A4 width in pixels */
                min-height: 1123px; /* A4 height in pixels */
                background: white;
                padding: 50px;
                margin: 0 auto 30px auto;
                box-sizing: border-box;
                font-family: 'Outfit', sans-serif;
                position: relative;
                color: #0f172a;
                border: 1px solid #e2e8f0;
                box-shadow: 0 10px 40px rgba(0,0,0,0.08);
                overflow: hidden;
            }
            .paper-header {
                text-align: center;
                margin-bottom: 45px;
                width: 100%;
                padding: 40px;
                background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0d5c2e 100%);
                border-radius: 24px;
                color: white;
                display: block;
                box-sizing: border-box;
                box-shadow: 0 8px 25px rgba(0,0,0,0.15);
                position: relative;
                overflow: hidden;
            }
            body.sample-paper-exporting .paper-brand-mark {
                width: 84px !important;
                height: 84px !important;
                border-radius: 24px !important;
                padding: 10px !important;
            }
            .paper-header::before {
                content: '';
                position: absolute;
                top: -50%;
                left: -50%;
                width: 200%;
                height: 200%;
                background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%);
                pointer-events: none;
            }
            .paper-section {
                width: 100%;
                margin-bottom: 45px;
                position: relative;
                z-index: 1;
            }
            .paper-section h2 {
                color: #0f172a;
                font-size: 1.4rem;
                font-weight: 800;
                border-bottom: 4px solid #0d5c2e;
                display: flex;
                align-items: center;
                padding-bottom: 12px;
                padding-left: 10px;
                border-left: 8px solid #0d5c2e;
                margin: 20px 0 25px 0;
                letter-spacing: -0.5px;
                text-transform: uppercase;
                background: #f8fafc;
                border-radius: 0 8px 8px 0;
            }
            .paper-grid-addsub {
                display: grid;
                grid-template-columns: repeat(10, 1fr);
                gap: 12px;
                width: 100%;
            }
            .paper-col-addsub {
                display: flex;
                flex-direction: column;
                border: 2px solid #1e293b;
                border-radius: 12px;
                overflow: hidden;
                background: white;
                box-shadow: 0 4px 6px rgba(0,0,0,0.03);
            }
            .paper-col-header {
                background: #0f172a;
                border-bottom: 2px solid #0f172a;
                text-align: center;
                font-weight: 800;
                padding: 8px;
                font-size: 0.85rem;
                color: #f1f5f9;
                letter-spacing: 0.5px;
            }
            .paper-cell {
                height: 32px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.1rem;
                font-weight: 700;
                border-bottom: 1px solid #f1f5f9;
                color: #334155;
            }
            .paper-cell:last-child {
                border-bottom: none;
            }
            .paper-answer-box {
                height: 44px;
                background: #f8fafc;
                border-top: 2px solid #0f172a;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.2rem;
                font-weight: 800;
                color: #0d5c2e;
            }
            .paper-answer-box.paper-answer-box-input {
                padding: 5px 8px;
                box-sizing: border-box;
                background: #eef6ff;
            }
            .paper-answer-box.is-revealed {
                color: #166534;
            }
            .paper-grid-muldiv {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 20px;
                width: 100%;
            }
            .paper-item-muldiv {
                padding: 18px 25px;
                border: 2px solid #e2e8f0;
                border-radius: 16px;
                font-size: 1.25rem;
                font-weight: 700;
                color: #0f172a;
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: #fff;
                box-shadow: 0 4px 6px rgba(0,0,0,0.02);
                transition: border-color 0.2s;
            }
            .paper-item-muldiv:hover {
                border-color: #0d5c2e;
            }
            .answer-box {
                color: #94a3b8;
                font-weight: 400;
                letter-spacing: 1px;
                font-family: monospace;
            }
            .answer-box.answer-box-input {
                display: inline-flex;
                justify-content: center;
                min-width: 146px;
                letter-spacing: normal;
                font-family: inherit;
            }
            .answer-box.is-revealed {
                display: inline-flex;
                justify-content: center;
                min-width: 146px;
                color: #166534;
                font-weight: 800;
                letter-spacing: normal;
                font-family: inherit;
            }
            .paper-answer-input {
                width: 100%;
                height: 100%;
                min-height: 30px;
                border: 1.5px solid #bfd5ee;
                border-radius: 10px;
                background: rgba(255,255,255,0.98);
                color: #0f172a;
                font-size: 1rem;
                font-weight: 800;
                text-align: center;
                outline: none;
                padding: 4px 8px;
                box-sizing: border-box;
                transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
            }
            .paper-answer-input-inline {
                width: 132px;
            }
            .paper-answer-input:focus {
                border-color: #0f67c6;
                box-shadow: 0 0 0 3px rgba(15, 103, 198, 0.16);
            }
            .paper-answer-input:disabled {
                cursor: not-allowed;
                opacity: 1;
            }
            .paper-answer-input.is-correct {
                border-color: #15803d;
                background: #ecfdf3;
                color: #166534;
            }
            .paper-answer-input.is-incorrect {
                border-color: #dc2626;
                background: #fff1f2;
                color: #991b1b;
            }
            .paper-watermark {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%) rotate(-45deg);
                pointer-events: none;
                z-index: 0;
                opacity: 0.05;
                white-space: nowrap;
            }
            .paper-watermark span {
                font-size: 3rem;
                font-weight: 900;
                letter-spacing: 20px;
                color: #0f172a;
            }
            .paper-footer {
                position: absolute;
                bottom: 30px;
                left: 50px;
                right: 50px;
                border-top: 2px solid #f1f5f9;
                padding-top: 15px;
                display: flex;
                justify-content: space-between;
                font-size: 0.85rem;
                color: #94a3b8;
                font-weight: 600;
                position: relative;
                z-index: 1;
            }
            @media print {
                .paper-page-container {
                    border: none;
                    box-shadow: none;
                    margin: 0 !important;
                    page-break-after: always;
                }
                body { background: white; }
            }
        </style>
    `;

    const watermarkHtml = `
        <div class="paper-watermark">
            <span>GSA EDUCATIONAL COUNCIL</span>
        </div>
    `;

        const brandMarkHtml = `
        <div class="paper-brand-mark" style="width: 104px; height: 104px; border-radius: 28px; background: linear-gradient(145deg, rgba(255,255,255,0.98) 0%, rgba(232,244,255,0.96) 100%); border: 1px solid rgba(255,255,255,0.55); display: flex; align-items: center; justify-content: center; box-shadow: 0 12px 24px rgba(0,0,0,0.16); flex-shrink: 0; padding: 12px; box-sizing: border-box;">
            <img src="${GSA_LOGO_BASE64}" alt="GSA Educational Council Logo" style="width: 100%; height: 100%; object-fit: contain; display: block;" />
        </div>
    `;
    const headerHtml = `
        <div class="paper-header">
            <div style="display: flex; align-items: center; justify-content: center; gap: 24px; flex-wrap: wrap; margin-bottom: 18px; position: relative; z-index: 1;">
                ${brandMarkHtml}
                <div style="text-align: left;">
                    <h1 style="margin: 0; font-size: 2.35rem; font-weight: 900; letter-spacing: 1.3px; line-height: 1.1;">GSA EDUCATIONAL COUNCIL</h1>
                    <p style="margin: 8px 0 0 0; font-size: 1.1rem; opacity: 0.95; font-weight: 600;">Standardized Abacus Mental Arithmetic Assessment</p>
                </div>
            </div>
            <div style="display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-top: 24px; padding-top: 18px; border-top: 2px solid rgba(255,255,255,0.35); font-size: 0.95rem; position: relative; z-index: 1;">
                <div style="flex: 1 1 220px; text-align: left;"><strong>Name:</strong> <span style="border-bottom: 1.5px solid white; display: inline-block; width: 180px; margin-left: 5px;">&nbsp;</span></div>
                <div style="flex: 1 1 180px; text-align: center;"><strong>Date:</strong> <span style="border-bottom: 1.5px solid white; display: inline-block; width: 120px; margin-left: 5px;">&nbsp;</span></div>
                <div style="flex: 1 1 220px; text-align: right;"><strong>Time:</strong> 50 Min | <strong>Questions:</strong> 100</div>
            </div>
        </div>
    `;

    let allQuestions = [];
    let qIndex = 1;

    // Get configs
    const formulaType = document.getElementById('paper-formula-type')?.value || 'direct';
    const formulaOperation = document.getElementById('paper-formula-operation')?.value || 'both';
    const formulaDigits = clampDigits(document.getElementById('paper-formula-digits')?.value, 1);

    const configs = {
        multiply: {
            digits1: clampDigits(document.getElementById('paper-multiply-digits1')?.value, 2),
            digits2: clampDigits(document.getElementById('paper-multiply-digits2')?.value, 1),
            questions: 20
        },
        divide: {
            digits1: clampDigits(document.getElementById('paper-divide-digits1')?.value, 2),
            digits2: clampDigits(document.getElementById('paper-divide-digits2')?.value, 1),
            questions: 20
        }
    };

    const formulaTitles = {
        'direct': 'Without Formula',
        'small': 'Small Friends',
        'big': 'Big Friends',
        'combo': 'Combination',
        'mixed': 'All Formulas',
        'combined-plus': 'Small + Big + Combination (Plus Combined)',
        'combined-minus': 'Small + Big + Combination (Minus Combined)'
    };

    const operationLabels = { 'plus': ' (+)', 'minus': ' (-)', 'both': ' (?)' };

    // Handle combined types
    let fullType, sectionTitle;
    if (formulaType === 'combined-plus') {
        fullType = 'soroban-combined-plus';
        sectionTitle = formulaTitles[formulaType];
    } else if (formulaType === 'combined-minus') {
        fullType = 'soroban-combined-minus';
        sectionTitle = formulaTitles[formulaType];
    } else {
        fullType = 'soroban-' + formulaType + (formulaType !== 'direct' && formulaType !== 'mixed' ? (formulaOperation === 'plus' ? '-plus' : (formulaOperation === 'minus' ? '-minus' : '')) : '');
        sectionTitle = formulaTitles[formulaType] + (formulaType !== 'direct' && formulaType !== 'mixed' ? operationLabels[formulaOperation] : '');
    }

    const sections = [
        { title: sectionTitle, type: fullType, config: { digits: formulaDigits, questions: 30, rows: 5 }, pageNum: 1 },
        { title: '[CONTINUATION]', type: fullType, config: { digits: formulaDigits, questions: 30, rows: 5 }, pageNum: 2 },
        { title: 'Multiplication', type: 'multiply', config: configs.multiply, pageNum: 3 },
        { title: 'Division', type: 'divide', config: configs.divide, pageNum: 4 }
    ];

    let secNumber = 1;
    let currentHtmlGroup = paperStyles + '<div id="paper-page-1" class="paper-page-container">' + watermarkHtml + headerHtml;
    let currentPageNum = 1;

    sections.forEach((sec, idx) => {
        if (sec.config.questions === 0) return;

        const isMul = sec.type === 'multiply';
        const isDiv = sec.type === 'divide';
        const isContinuation = sec.title === '[CONTINUATION]';

        if (sec.pageNum > currentPageNum) {
            currentHtmlGroup += `
                <div class="paper-footer">
                    <span>GSA EDUCATIONAL COUNCIL Assessment System</span>
                    <span>Page ${currentPageNum} of ${sections.length}</span>
                </div>
            </div>
            <div id="paper-page-${sec.pageNum}" class="paper-page-container">${watermarkHtml}`;
            currentPageNum = sec.pageNum;
        }

        const sectionStyle = isContinuation ? 'margin-top: 5px; padding-top: 0; margin-bottom: 30px;' : 'margin-bottom: 30px;';

        currentHtmlGroup += `<div class="paper-section ${isDiv ? 'division-section' : ''}" style="${sectionStyle}">
            ${isContinuation ? '' : `<h2>SECTION ${secNumber}: ${sec.title}</h2>`}
            <div class="${(isMul || isDiv) ? 'paper-grid-muldiv' : 'paper-grid-addsub'}">`;

        if (!isContinuation) secNumber++;

        // State Capture
        const originalDigits = DOM.settings.digits ? DOM.settings.digits.value : null;
        const originalRows = DOM.settings.rows ? DOM.settings.rows.value : null;
        const originalMulD1 = DOM.settings.mulD1 ? DOM.settings.mulD1.value : null;
        const originalMulD2 = DOM.settings.mulD2 ? DOM.settings.mulD2.value : null;
        const originalDivD1 = DOM.settings.divD1 ? DOM.settings.divD1.value : null;
        const originalDivD2 = DOM.settings.divD2 ? DOM.settings.divD2.value : null;
        const originalPracticeOp = typeof currentPracticeOp !== 'undefined' ? currentPracticeOp : null;

        if (isMul) {
            if (DOM.settings.mulD1) DOM.settings.mulD1.value = clampDigits(sec.config.digits1, 2);
            if (DOM.settings.mulD2) DOM.settings.mulD2.value = clampDigits(sec.config.digits2, 1);
            currentPracticeOp = 'multiply';
        } else if (isDiv) {
            if (DOM.settings.divD1) DOM.settings.divD1.value = clampDigits(sec.config.digits1, 2);
            if (DOM.settings.divD2) DOM.settings.divD2.value = clampDigits(sec.config.digits2, 1);
            currentPracticeOp = 'divide';
        } else {
            if (DOM.settings.digits) DOM.settings.digits.value = clampDigits(sec.config.digits, 1);
            if (DOM.settings.rows) DOM.settings.rows.value = sec.config.rows;
        }

        const sectionGenerationOptions = isSorobanType(sec.type)
            ? { avoidAnswers: new Set() }
            : {};
        for (let i = 0; i < sec.config.questions; i++) {
            let q = generateQuestion(sec.type, sectionGenerationOptions);
            allQuestions.push(q);
            const viewerSection = isMul ? 'Multiplication' : (isDiv ? 'Division' : sectionTitle);
            samplePaperViewerState.questions.push({
                number: qIndex,
                section: viewerSection,
                kind: isMul || isDiv ? 'expression' : 'stack',
                prompt: (isMul || isDiv) ? q.sequence[0] : '',
                nums: Array.isArray(q.nums) ? q.nums : [],
                answer: String(q.answer)
            });

            if (isMul || isDiv) {
                currentHtmlGroup += `<div class="paper-item-muldiv" data-answer="${q.answer}">
                    <span><strong>Q${qIndex}.</strong>&nbsp;&nbsp;${q.sequence[0]} =</span>
                    <span class="answer-box">_________</span>
                </div>`;
            } else {
                currentHtmlGroup += `<div class="paper-col-addsub" data-answer="${q.answer}">
                    <div class="paper-col-header">Q${qIndex}</div>`;
                q.nums.forEach(n => {
                    currentHtmlGroup += `<div class="paper-cell">${n < 0 ? `-${Math.abs(n)}` : n}</div>`;
                });
                currentHtmlGroup += `<div class="paper-answer-box"></div></div>`;
            }
            qIndex++;
        }
        currentHtmlGroup += `</div></div>`;

        // Restore State
        if (DOM.settings.digits && originalDigits) DOM.settings.digits.value = originalDigits;
        if (DOM.settings.rows && originalRows) DOM.settings.rows.value = originalRows;
        if (DOM.settings.mulD1 && originalMulD1) DOM.settings.mulD1.value = originalMulD1;
        if (DOM.settings.mulD2 && originalMulD2) DOM.settings.mulD2.value = originalMulD2;
        if (DOM.settings.divD1 && originalDivD1) DOM.settings.divD1.value = originalDivD1;
        if (DOM.settings.divD2 && originalDivD2) DOM.settings.divD2.value = originalDivD2;
        if (originalPracticeOp !== null) currentPracticeOp = originalPracticeOp;
    });

    currentHtmlGroup += `
        <div class="paper-footer">
            <span>GSA EDUCATIONAL COUNCIL Assessment System</span>
            <span>Page ${currentPageNum} of ${sections.length}</span>
        </div>
    </div>`;
    samplePaperViewerState.exportHtml = currentHtmlGroup;
    samplePaperPracticeState.totalQuestions = allQuestions.length;
    renderSamplePaperViewer();
    syncSamplePaperPracticeControls();
    resetSamplePaperViewport();
}

function toggleAnswers() {
    const btn = DOM.paper.btnShowAnswers;
    if (!btn || btn.disabled) return;

    samplePaperViewerState.answersVisible = !samplePaperViewerState.answersVisible;

    if (samplePaperViewerState.answersVisible) {
        btn.textContent = t('Hide Answers');
        btn.dataset.i18n = 'Hide Answers';
        btn.classList.add('answers-visible');
    } else {
        resetSamplePaperAnswerToggle();
    }

    renderSamplePaperViewer();
}

function renderTeacherAnalytics() {
    const results = JSON.parse(localStorage.getItem('gsaTestResults') || '[]');
    const currentRole = normalizeUserRole(authState.currentUser?.role);
    let displayResults = results;
    if (currentRole === 'STUDENT') {
        displayResults = results.filter(r => r.student === authState.currentUser.id);
    } else if (currentRole === 'TEACHER') {
        const ownStudents = new Set(
            normalizeStoredUsers()
                .filter(user => isTeacherOwnedLocalStudent(user))
                .map(user => normalizeKnownAccountIdentifier(user.id))
        );
        displayResults = results.filter(r => ownStudents.has(normalizeKnownAccountIdentifier(r.student)));
    }

    let totalAccuracy = 0;
    displayResults.forEach(r => totalAccuracy += Number(r.accuracy) || 0);
    const avgAccuracy = displayResults.length ? Math.round(totalAccuracy / displayResults.length) : 0;
    const recordedTests = new Set(displayResults.map(r => {
        const label = String(r.testId || '').trim();
        return label || 'Practice';
    }));

    const testCountEl = document.getElementById('stats-teacher-tests');
    const accuracyEl = document.getElementById('stats-teacher-accuracy');
    if (testCountEl) {
        testCountEl.innerText = String(recordedTests.size);
    }
    if (accuracyEl) {
        accuracyEl.innerText = `${avgAccuracy}%`;
    }

    let html = '';
    const sortedResults = displayResults.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)).slice(0, 10);

    const tableBody = document.getElementById('teacher-analytics-body');
    if (!tableBody) return;

    if (sortedResults.length === 0) {
        html = `<tr><td colspan="7" style="text-align:center; padding: 20px;">${currentRole === 'STUDENT' ? 'No personal activity recorded yet.' : 'No student activity recorded yet.'}</td></tr>`;
    } else {
        sortedResults.forEach((r, index) => {
            const reviewId = r.resultId || `${r.testId || 'Practice'}::${r.student || 'Guest'}::${r.date || index}`;
            const hasReviewDetails = Array.isArray(r.reviewItems) && r.reviewItems.length > 0;
            const studentCellValue = currentRole === 'STUDENT'
                ? (authState.currentUser?.fullName || authState.currentUser?.email || authState.currentUser?.id || r.student)
                : (resolveStudentDisplayName(r.student, r.studentName || r.student));
            html += `
                <tr class="analytics-result-row" data-review-id="${escapeHtml(reviewId)}">
                    <td style="font-weight: 500;">${escapeHtml(studentCellValue)}</td>
                    <td>${r.testId || 'Practice'}</td>
                    <td>${r.score}</td>
                    <td><span class="badge ${r.accuracy >= 80 ? 'active' : 'frozen'}">${r.accuracy}%</span></td>
                    <td>${r.time}s</td>
                    <td>${r.date ? new Date(r.date).toLocaleDateString() : 'N/A'}</td>
                    <td><button type="button" class="btn-test-secondary test-review-open ${hasReviewDetails ? '' : 'is-unavailable'}" data-review-id="${escapeHtml(reviewId)}">${hasReviewDetails ? t('Review') : t('No Details')}</button></td>
                </tr>
            `;
        });
    }
    tableBody.innerHTML = html;
    tableBody.querySelectorAll('.analytics-result-row, .test-review-open').forEach(element => {
        element.addEventListener('click', event => {
            const reviewId = event.currentTarget.dataset.reviewId || event.target.closest('[data-review-id]')?.dataset.reviewId;
            const selected = sortedResults.find((result, index) => {
                const candidateId = result.resultId || `${result.testId || 'Practice'}::${result.student || 'Guest'}::${result.date || index}`;
                return candidateId === reviewId;
            });
            if (selected) renderTestAttemptReview(selected);
        });
    });
}

function renderTestAttemptReview(result) {
    let panel = document.getElementById('test-review-panel');
    const table = document.querySelector('#teacher-analytics .modern-table');
    if (!panel && table?.parentElement) {
        panel = document.createElement('div');
        panel.id = 'test-review-panel';
        panel.className = 'test-review-panel';
        table.insertAdjacentElement('afterend', panel);
    }
    if (!panel) return;

    const reviewItems = Array.isArray(result?.reviewItems) ? result.reviewItems : [];
    const missed = reviewItems.filter(item => !item.isCorrect);
    const title = `${result?.testId || t('Test')} ${t('Review')}`;
    const summary = `${Number(result?.correctCount) || 0}/${Number(result?.qCount) || reviewItems.length || 0} ${t('Correct')}`;

    if (!reviewItems.length) {
        panel.classList.remove('hidden');
        panel.innerHTML = `
            <section class="test-review-shell">
            <div class="test-review-header">
                <div>
                    <span class="test-review-kicker">${escapeHtml(title)}</span>
                    <h3>${t('No Question Details Saved')}</h3>
                    <p>${t('This older attempt only saved score, time, and accuracy. Submit a new test to see every wrong question with its solution.')}</p>
                </div>
                <button type="button" class="btn-test-secondary" id="btn-close-test-review">${t('Close')}</button>
            </div>
            </section>
        `;
        document.getElementById('btn-close-test-review')?.addEventListener('click', () => panel.classList.add('hidden'));
        panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
    }

    const rows = (missed.length ? missed : reviewItems).map(item => `
        <article class="test-review-card ${item.isCorrect ? 'is-correct' : 'is-wrong'}">
            <div class="test-review-card-top">
                <strong>${getTestQuestionText(Number(item.questionNumber) || (Number(item.questionIndex) + 1) || 1)}</strong>
                <span>${item.isCorrect ? t('Correct') : t('Needs Review')}</span>
            </div>
            <div class="test-review-prompt">${escapeHtml(item.prompt || '')}</div>
            <div class="test-review-answers">
                <div><span>${t('Your answer')}</span><strong>${item.answered ? escapeHtml(item.userAnswer) : t('Blank')}</strong></div>
                <div><span>${t('Correct answer')}</span><strong>${escapeHtml(item.correctAnswer)}</strong></div>
            </div>
            <div class="test-review-solution">
                <span>${t('Solution')}</span>
                <strong>${escapeHtml(item.solution || `${item.prompt || ''} = ${item.correctAnswer}`)}</strong>
            </div>
        </article>
    `).join('');

    panel.classList.remove('hidden');
    panel.innerHTML = `
        <section class="test-review-shell">
        <div class="test-review-header">
            <div>
                <span class="test-review-kicker">${escapeHtml(title)}</span>
                <h3>${missed.length ? t('Missed Questions') : t('All Questions Correct')}</h3>
                <p>${escapeHtml(summary)} · ${t('Showing')} ${missed.length ? t('missed and wrong answers') : t('all answers')}</p>
            </div>
            <button type="button" class="btn-test-secondary" id="btn-close-test-review">${t('Close')}</button>
        </div>
        <div class="test-review-grid">${rows}</div>
        </section>
    `;
    document.getElementById('btn-close-test-review')?.addEventListener('click', () => panel.classList.add('hidden'));
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ==========================================
// ABACUS GAMES LOGIC
// ==========================================

function renderDigitalAbacus(rodsCount = 4, interactive = false, container = null) {
    const centerIndex = Math.floor(rodsCount / 2); // Center rod is units place
    let html = `<div class="abacus-component" id="digital-abacus">`;
    for (let i = 0; i < rodsCount; i++) {
        // Add gap class after every 2 rods (except the last one)
        const gapClass = (i > 0 && i % 2 === 0 && i < rodsCount - 1) ? ' rod-gap' : '';
        // Add center marker class to the center rod
        const centerClass = (i === centerIndex) ? ' center-rod' : '';
        // Add marker class to every 3rd rod from center (for place value dots)
        const distanceFromCenter = Math.abs(i - centerIndex);
        const markerClass = (distanceFromCenter > 0 && distanceFromCenter % 3 === 0) ? ' marker-rod' : '';
        html += `
            <div class="abacus-rod${gapClass}${centerClass}${markerClass}" data-rod="${i}" data-upper="0" data-lower="0">
                <div class="abacus-beam"></div>
                <div class="bead upper" data-type="upper"></div>
                <div class="bead lower" data-type="lower" data-idx="1"></div>
                <div class="bead lower" data-type="lower" data-idx="2"></div>
                <div class="bead lower" data-type="lower" data-idx="3"></div>
                <div class="bead lower" data-type="lower" data-idx="4"></div>
            </div>`;
    }
    html += `</div>`;
    if (container) container.innerHTML = html;

    if (interactive) {
        document.querySelectorAll('.bead').forEach(bead => {
            bead.onclick = () => {
                const rodEl = bead.closest('.abacus-rod');
                const type = bead.dataset.type;
                if (type === 'upper') {
                    const current = parseInt(rodEl.dataset.upper);
                    rodEl.dataset.upper = current === 1 ? '0' : '1';
                } else {
                    const idx = parseInt(bead.dataset.idx);
                    const current = parseInt(rodEl.dataset.lower);
                    // Toggle: if this bead is active, move all down; otherwise set to this bead
                    rodEl.dataset.lower = (current >= idx) ? '0' : idx.toString();
                }
                const resultDisplay = document.getElementById('abacus-value-current');
                if (resultDisplay) resultDisplay.innerText = getAbacusValue('digital-abacus');
            };
        });
    }
}

function getAbacusValue(id) {
    const rods = Array.from(document.querySelectorAll(`#${id} .abacus-rod`));
    const centerIndex = Math.floor(rods.length / 2); // Center rod is units place

    let total = 0;

    rods.forEach((rod, idx) => {
        const upper = parseInt(rod.dataset.upper || '0');
        const lower = parseInt(rod.dataset.lower || '0');
        const val = (upper * 5) + lower;

        if (idx < centerIndex) {
            // Left of center: tens, hundreds, thousands, etc.
            const integerPosition = centerIndex - idx;
            const power = Math.pow(10, integerPosition);
            total += val * power;
        } else if (idx === centerIndex) {
            // Center: units place (10^0 = 1)
            total += val;
        } else {
            // Right of center: decimal places (0.1, 0.01, 0.001, etc.)
            const decimalPosition = idx - centerIndex;
            const power = Math.pow(10, -decimalPosition);
            total += val * power;
        }
    });

    // Return the total, preserving decimals if present
    return parseFloat(total.toFixed(8));
}

function setAbacusValue(id, value) {
    const rods = document.querySelectorAll(`#${id} .abacus-rod`);
    const centerIndex = Math.floor(rods.length / 2); // Center rod is units place

    // Clear ALL rods first
    rods.forEach(rod => {
        rod.dataset.upper = '0';
        rod.dataset.lower = '0';
    });

    // Split into integer and decimal parts
    const valueStr = Math.abs(value).toString();
    const parts = valueStr.split('.');
    const integerPart = parts[0] || '0';
    const decimalPart = parts[1] || '';

    // Set integer part (center and left of center)
    const intDigits = integerPart.split('').reverse(); // Reverse to start from units
    intDigits.forEach((char, idx) => {
        const dig = parseInt(char);
        const rodIndex = centerIndex - idx; // Start from center, go left
        if (rodIndex >= 0) {
            const rod = rods[rodIndex];
            rod.dataset.upper = dig >= 5 ? '1' : '0';
            rod.dataset.lower = (dig % 5).toString();
        }
    });

    // Set decimal part (right of center)
    const decDigits = decimalPart.split('');
    decDigits.forEach((char, idx) => {
        const dig = parseInt(char);
        const rodIndex = centerIndex + 1 + idx; // Start from right of center, go right
        if (rodIndex < rods.length) {
            const rod = rods[rodIndex];
            rod.dataset.upper = dig >= 5 ? '1' : '0';
            rod.dataset.lower = (dig % 5).toString();
        }
    });
}

function playAbacusCounting() {
    const target = Math.floor(Math.random() * 9999);
    DOM.games.container.innerHTML = `
        <section class="brain-game-shell">
            <div class="brain-game-toolbar">
                <div class="brain-game-target-card">
                    <span class="brain-game-target-label">${t('Target')}</span>
                    <strong id="abacus-target">${target}</strong>
                </div>
            </div>
            <div class="brain-game-stage">
                <div id="abacus-game-area" class="brain-game-abacus"></div>
            </div>
            <div class="brain-game-actions">
                <button id="btn-abacus-reset" class="btn-blue brain-game-action">${t('Reset')}</button>
                <button id="btn-abacus-check" class="btn-green brain-game-action">${t('Check')}</button>
            </div>
        </section>
    `;

    renderDigitalAbacus(17, true, document.getElementById('abacus-game-area'));

    document.getElementById('btn-abacus-reset').onclick = () => {
        setAbacusValue('digital-abacus', 0);
    };

    document.getElementById('btn-abacus-check').onclick = () => {
        const current = getAbacusValue('digital-abacus');
        if (current === target) {
            showGameFeedback(t('Correct'), true);
            gameState.score += 1;
            updateScoreTimer();
            syncBrainGameSessionScore();
            gameState.level++;
            setTimeout(() => playAbacusCounting(), 1500);
        } else {
            showGameFeedback(t('Try again!'), false);
        }
    };
}

function playAbacusFlash() {
    // Check if configuration is already set
    if (!gameState.flashConfig) {
        showAbacusFlashConfig();
        return;
    }

    // Check if we've completed all questions
    if (gameState.flashConfig.currentQuestion >= gameState.flashConfig.numQuestions) {
        showFlashResults();
        return;
    }

    const maxVal = Math.pow(10, gameState.flashConfig.digits) - 1;
    const val = Math.floor(Math.random() * maxVal);

    DOM.games.container.innerHTML = `
        <div style="margin-bottom: 20px;">
            <h3 style="color: #64748b;">${getTestQuestionRangeText(gameState.flashConfig.currentQuestion + 1, gameState.flashConfig.currentQuestion + 1, gameState.flashConfig.numQuestions)}</h3>
        </div>
        <div id="abacus-flash-area"></div>
    `;
    renderDigitalAbacus(17, false, document.getElementById('abacus-flash-area'));
    setAbacusValue('digital-abacus', val);

    setTimeout(() => {
        DOM.games.container.innerHTML = `
            <div style="margin-bottom: 20px;">
                <h3 style="color: #64748b;">${getTestQuestionRangeText(gameState.flashConfig.currentQuestion + 1, gameState.flashConfig.currentQuestion + 1, gameState.flashConfig.numQuestions)}</h3>
            </div>
            <h2>${t('Enter the number you saw:')}</h2>
            <input type="number" id="abacus-guess" class="modern-input" style="font-size: 2rem; width: 200px; text-align: center; margin: 20px 0;">
            <button id="btn-abacus-guess-check" class="btn-green" style="width: 200px;">${t('Submit')}</button>
        `;
        document.getElementById('abacus-guess').focus();
        document.getElementById('btn-abacus-guess-check').onclick = () => {
            const { guess, guessText, hasGuess } = normalizeFlashGuess(document.getElementById('abacus-guess').value);
            const isCorrect = hasGuess && guess === val;

            // Store the question and answer
            gameState.flashConfig.questions.push(val);
            gameState.flashConfig.answers.push({ guess: guess, guessText: guessText, correct: val, isCorrect: isCorrect });
            gameState.flashConfig.currentQuestion++;

            if (isCorrect) {
                showGameFeedback(t('Correct'), true);
                gameState.score += 1;
                updateScoreTimer();
                syncBrainGameSessionScore();
                setTimeout(() => playAbacusFlash(), 1500);
            } else {
                showGameFeedback(`${t('Wrong! Correct was')} ${val}`, false);
                setTimeout(() => playAbacusFlash(), 2000);
            }
        };
    }, gameState.flashConfig.displayTime * 1000);
}

// Function for "Answer All At End" mode
function startFlashAtEndMode() {
    gameState.flashConfig.currentQuestion = 0;
    showNextFlashQuestion();
}

function showNextFlashQuestion() {
    if (gameState.flashConfig.currentQuestion >= gameState.flashConfig.numQuestions) {
        showFlashAnswerForm();
        return;
    }

    const maxVal = Math.pow(10, gameState.flashConfig.digits) - 1;
    const val = Math.floor(Math.random() * maxVal);
    gameState.flashConfig.questions.push(val);

    DOM.games.container.innerHTML = `
        <div style="margin-bottom: 20px;">
            <h3 style="color: #64748b;">Question ${gameState.flashConfig.currentQuestion + 1} of ${gameState.flashConfig.numQuestions}</h3>
        </div>
        <div id="abacus-flash-area"></div>
    `;
    renderDigitalAbacus(17, false, document.getElementById('abacus-flash-area'));
    setAbacusValue('digital-abacus', val);

    gameState.flashConfig.currentQuestion++;

    setTimeout(() => {
        showNextFlashQuestion();
    }, gameState.flashConfig.displayTime * 1000);
}

function normalizeFlashGuess(value) {
    const guessText = String(value ?? '').trim();
    if (!guessText) {
        return { guess: null, guessText: '', hasGuess: false };
    }

    const numericGuess = Number(guessText);
    if (!Number.isFinite(numericGuess)) {
        return { guess: null, guessText, hasGuess: false };
    }

    return { guess: numericGuess, guessText, hasGuess: true };
}

function showFlashAnswerForm() {
    const desktopColumnCount = Math.min(5, Math.max(1, gameState.flashConfig.questions.length));
    let html = `
        <section class="flash-answer-shell">
            <div class="flash-answer-header">
                <h2>${t('Enter Your Answers')}</h2>
            </div>
            <div class="flash-answer-grid" style="--flash-answer-columns: ${desktopColumnCount};">
    `;

    for (let i = 0; i < gameState.flashConfig.questions.length; i++) {
        html += `
            <label class="flash-answer-card" for="flash-answer-${i}">
                <span class="flash-answer-label">${getTestQuestionText(i + 1)}:</span>
                <input type="number" id="flash-answer-${i}" class="modern-input flash-answer-input" inputmode="numeric">
            </label>
        `;
    }

    html += `
            </div>
            <button id="btn-submit-flash-answers" class="btn-green flash-answer-submit">
                ${t('Submit All Answers')}
            </button>
        </section>
    `;

    DOM.games.container.innerHTML = html;

    const firstAnswerInput = document.getElementById('flash-answer-0');
    if (firstAnswerInput) {
        firstAnswerInput.focus();
    }

    document.getElementById('btn-submit-flash-answers').onclick = () => {
        let correctCount = 0;
        gameState.flashConfig.answers = [];

        for (let i = 0; i < gameState.flashConfig.questions.length; i++) {
            const { guess, guessText, hasGuess } = normalizeFlashGuess(document.getElementById(`flash-answer-${i}`).value);
            const correct = gameState.flashConfig.questions[i];
            const isCorrect = hasGuess && guess === correct;

            if (isCorrect) correctCount++;

            gameState.flashConfig.answers.push({
                guess: guess,
                guessText: guessText,
                correct: correct,
                isCorrect: isCorrect
            });
        }

        gameState.score += correctCount;
        updateScoreTimer();
        syncBrainGameSessionScore();
        showFlashResults();
    };
}

function showFlashResults() {
    const correctCount = gameState.flashConfig.answers.filter(a => a.isCorrect).length;
    const totalQuestions = gameState.flashConfig.numQuestions;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    finalizeBrainGameSession();
    const reviewCards = gameState.flashConfig.answers.map((answer, index) => {
        const answerStateClass = answer.isCorrect ? 'is-correct' : 'is-incorrect';
        const statusLabel = answer.isCorrect ? t('Correct') : t('Incorrect');
        const guessDisplay = (typeof answer.guessText === 'string' && answer.guessText !== '')
            ? answer.guessText
            : (answer.guess !== null && answer.guess !== undefined && !Number.isNaN(answer.guess) ? String(answer.guess) : '');
        const userAnswer = guessDisplay
            ? escapeHtml(guessDisplay)
            : escapeHtml(t('Not Answered'));

        return `
            <article class="flash-results-card ${answerStateClass}">
                <div class="flash-results-card-top">
                    <span class="flash-results-question">${getTestQuestionText(index + 1)}</span>
                    <span class="flash-results-chip ${answerStateClass}">${statusLabel}</span>
                </div>
                <div class="flash-results-values">
                    <div class="flash-results-value">
                        <span class="flash-results-value-label">${t('Your Answer')}</span>
                        <strong>${userAnswer}</strong>
                    </div>
                    <div class="flash-results-value">
                        <span class="flash-results-value-label">${t('Correct Answer')}</span>
                        <strong>${escapeHtml(String(answer.correct))}</strong>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    let html = `
        <section class="flash-results-shell">
            <div class="flash-results-summary">
                <h2>${t('Game Complete!')}</h2>
                <div class="flash-results-score" style="color: ${percentage >= 70 ? '#16a34a' : '#dc3545'};">
                    ${correctCount} / ${totalQuestions}
                </div>
                <p class="flash-results-percent">${percentage}% ${t('Correct')}</p>
                <p class="flash-results-percent">${t('Points')}: ${gameState.score}</p>
                <div class="flash-results-actions">
                    <button id="btn-play-again" class="btn-green flash-results-action">
                        ${t('Play Again')}
                    </button>
                    <button id="btn-back-games" class="btn-grey flash-results-action">
                        ${t('Back to Games')}
                    </button>
                </div>
            </div>
            <div class="flash-results-review">
                <div class="flash-results-review-header">
                    <h3>${t('Correct answers')}</h3>
                </div>
                <div class="flash-results-grid">
                    ${reviewCards}
                </div>
            </div>
        </section>
    `;

    DOM.games.container.innerHTML = html;

    document.getElementById('btn-play-again').onclick = () => {
        finalizeBrainGameSession();
        startGame('abacus-flash');
    };

    document.getElementById('btn-back-games').onclick = () => {
        endGame();
        switchView('games-dashboard');
    };
}

// Configuration modal for Abacus Flash
function showAbacusFlashConfig() {
    const defaultAnswerMode = getSettingsFlashAnswerMode();
    const defaultQuestionCount = getSettingsFlashQuestionCount();
    const defaultDigits = clampDigits(DOM?.settings?.digits?.value, 4);
    const defaultDisplayTime = DOM?.settings?.flash
        ? normalizeFlashSecondsValue(DOM.settings.flash.value, defaultDigits)
        : formatFlashSecondsValue(2);
    const isAtEndMode = defaultAnswerMode === 'at-end';
    const modal = document.createElement('div');
    modal.className = 'experience-overlay';

    const modalContent = document.createElement('div');
    modalContent.className = 'experience-modal is-square';

    modalContent.innerHTML = `
        <div class="experience-modal-head">
            <h2>${t('Abacus Flash Configuration')}</h2>
            <p>${t('Configure your game settings')}</p>
        </div>

        <div class="experience-modal-grid">
            <div class="experience-modal-field">
                <label>${t('Answer Mode:')}</label>
                <div class="experience-modal-options">
                    <label class="experience-modal-option ${isAtEndMode ? '' : 'is-active'}">
                        <input type="radio" name="flash-answer-mode" value="after-each" ${isAtEndMode ? '' : 'checked'}>
                        <span>${t('Answer After Each Question')}</span>
                    </label>
                    <label class="experience-modal-option ${isAtEndMode ? 'is-active' : ''}">
                        <input type="radio" name="flash-answer-mode" value="at-end" ${isAtEndMode ? 'checked' : ''}>
                        <span>${t('Answer All At End')}</span>
                    </label>
                </div>
            </div>

            <div class="experience-modal-field">
                <label for="flash-num-questions">${t('Number of Questions:')}</label>
                <input type="number" id="flash-num-questions" value="${defaultQuestionCount}" min="1" max="100">
                <p class="experience-modal-help">${t('Set how many questions you want to answer')}</p>
            </div>

            <div class="experience-modal-field">
                <label for="flash-digits">${t('Number of Digits:')}</label>
                <input type="number" id="flash-digits" value="${defaultDigits}" min="1" max="10">
                <p class="experience-modal-help">${t('Set how many digits the number will have')}</p>
            </div>

            <div class="experience-modal-field">
                <label for="flash-display-time">${t('Display Time (seconds):')}</label>
                <input type="number" id="flash-display-time" value="${defaultDisplayTime}" min="0.55" max="10" step="0.05">
                <p class="experience-modal-help">${t('Set how long the abacus will be displayed')}</p>
            </div>
        </div>

        <div class="experience-modal-actions">
            <button id="start-flash-btn" class="btn-green">${t('Start Game')}</button>
            <button id="cancel-flash" class="btn-grey">${t('Back')}</button>
        </div>
    `;

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    const radioLabels = modalContent.querySelectorAll('.experience-modal-option');
    radioLabels.forEach(label => {
        const radio = label.querySelector('input[type="radio"]');
        if (radio) {
            radio.addEventListener('change', () => {
                radioLabels.forEach(l => {
                    l.classList.remove('is-active');
                });
                if (radio.checked) {
                    label.classList.add('is-active');
                }
            });
        }
    });

    // Handle start game
    document.getElementById('start-flash-btn').onclick = () => {
        const answerMode = document.querySelector('input[name="flash-answer-mode"]:checked').value;
        const numQuestions = clampFlashQuestionCount(document.getElementById('flash-num-questions').value);
        const digits = clampDigits(document.getElementById('flash-digits').value, defaultDigits);
        const displayTime = Number(normalizeFlashSecondsValue(document.getElementById('flash-display-time').value, digits));

        setSettingsFlashAnswerMode(answerMode);
        setSettingsFlashQuestionCount(numQuestions);
        if (DOM?.settings?.digits) {
            DOM.settings.digits.value = digits;
        }
        if (DOM?.settings?.flash) {
            DOM.settings.flash.value = normalizeFlashSecondsValue(displayTime, digits);
        }
        saveSettings();

        gameState.flashConfig = {
            answerMode: answerMode,
            numQuestions: numQuestions,
            digits: digits,
            displayTime: displayTime,
            currentQuestion: 0,
            questions: [],
            answers: []
        };

        document.body.removeChild(modal);

        if (answerMode === 'at-end') {
            startFlashAtEndMode();
        } else {
            playAbacusFlash();
        }
    };

    // Handle cancel
    document.getElementById('cancel-flash').onclick = () => {
        document.body.removeChild(modal);
        gameState.activeGame = null;
        switchView('games-dashboard');
    };
}

function playAbacusCompare() {
    const valA = Math.floor(Math.random() * 999);
    const valB = Math.floor(Math.random() * 999);

    DOM.games.container.innerHTML = `
        <div class="compare-grid">
            <div id="ab-a-cont"></div>
            <div class="compare-operator-select">
                <button class="btn-compare-op" data-op=">">></button>
                <button class="btn-compare-op" data-op="=">=</button>
                <button class="btn-compare-op" data-op="<"><</button>
            </div>
            <div id="ab-b-cont"></div>
        </div>
    `;

    renderDigitalAbacus(7, false, document.getElementById('ab-a-cont'));
    renderDigitalAbacus(7, false, document.getElementById('ab-b-cont'));

    // Assign IDs to internal abacuses
    document.getElementById('ab-a-cont').querySelector('.abacus-component').id = 'abacus-a';
    document.getElementById('ab-b-cont').querySelector('.abacus-component').id = 'abacus-b';

    setAbacusValue('abacus-a', valA);
    setAbacusValue('abacus-b', valB);

    document.querySelectorAll('.btn-compare-op').forEach(btn => {
        btn.onclick = () => {
            const op = btn.dataset.op;
            let correct = false;
            if (op === '>') correct = valA > valB;
            if (op === '=') correct = valA === valB;
            if (op === '<') correct = valA < valB;

            if (correct) {
                showGameFeedback(t('Correct'), true);
                gameState.score += 1;
                updateScoreTimer();
                syncBrainGameSessionScore();
                gameState.level++;
                setTimeout(() => playAbacusCompare(), 1500);
            } else {
                showGameFeedback(t('Incorrect'), false);
                setTimeout(() => playAbacusCompare(), 1500);
            }
        };
    });
}

// ==========================================
// LANGUAGE SWITCHER LOGIC
// ==========================================

window.currentLang = (typeof window !== 'undefined' && window.__APP_LANG__ === 'ro') ? 'ro' : 'en';
const TRANSLATABLE_SELECTOR = '[data-i18n], [data-i18n-placeholder], [data-i18n-title], [data-i18n-aria-label]';
let languageObserver = null;

function normalizeAppLang(lang) {
    if (window.GSAI18n && typeof window.GSAI18n.normalizeLang === 'function') {
        return window.GSAI18n.normalizeLang(lang);
    }
    return lang === 'ro' ? 'ro' : 'en';
}

function getPreferredAppLang(candidate) {
    const runtimeLang = window.GSAI18n && typeof window.GSAI18n.getCurrentLang === 'function'
        ? window.GSAI18n.getCurrentLang()
        : (window.__APP_LANG__ || '');
    return normalizeAppLang(runtimeLang || candidate || window.currentLang || 'en');
}

function getTranslationValue(key, lang = window.currentLang) {
    if (!key) return "";
    const normalizedLang = normalizeAppLang(lang);
    if (normalizedLang === 'ro' && translations[key]) {
        return translations[key];
    }
    return key;
}

/**
 * Translation helper for dynamic content
 * @param {string} key - The text to translate
 * @returns {string} - Translated text or original key
 */
function t(key) {
    return getTranslationValue(key, window.currentLang);
}

const legacyTranslations = {
    "Play": "Joacă", "Practice": "Practică", "Test Mode": "Mod test", "Leaderboard": "Clasament", "Select a level": "Selectează un nivel",
    "Stop": "Oprește", "Settings": "Setări", "History": "Istoric", "Brain Games": "Jocuri pentru creier",
    "Fullscreen": "Ecran complet", "Exit Fullscreen": "Ieșire ecran complet",
    "Sample Paper": "Lucrare model", "Operator's Dashboard": "Tabloul de bord al operatorului", "Teacher's Dashboard": "Tabloul de bord al profesorului", "Video Section": "Secțiune video", "Manage video lectures and language uploads": "Gestionează prelegerile video și încărcările pe limbi", "Your answer": "Răspunsul tău", "Check": "Verifică", "Number of digits": "Număr de cifre",
    "Number of rows": "Număr de rânduri", "Flash (ms)": "Flash (ms)", "Timeout (ms)": "Timp mort (ms)", "Subtractions": "Scăderi",
    "Operation": "Operație", "Addition / Subtraction": "Adunare / Scădere", "Multiplication": "Înmulțire", "Division": "Împărțire",
    "Addition & Subtraction": "Adunare și scădere",
    "Soroban: Direct": "Soroban: Direct", "Soroban: Small Friends": "Soroban: Prieteni Mici", "Soroban: Big Friends": "Soroban: Prieteni Mari",
    "Soroban: Combination": "Soroban: Combinație", "Digits (1st number)": "Cifre (primul număr)", "Digits (2nd number)": "Cifre (al 2-lea număr)",
    "Answer Digits": "Cifre răspuns", "Divisor Digits": "Cifre împărțitor", "Memory Matrix": "Matricea memoriei",
    "Remember and repeat the flashing pattern.": "Memorează și repetă modelul intermitent.", "Start": "Începe", "Stroop Match": "Potrivire Stroop",
    "Click the color of the ink, not the word.": "Apasă culoarea cernelii, nu cuvântul.", "Odd One Out": "Elementul diferit",
    "Find the number that doesn't belong.": "Găsește numărul care nu se potrivește.", "Track the Ball": "Urmărește mingea",
    "Follow the cup hiding the ball.": "Urmărește cupa care ascunde mingea.", "Back": "&larr; Înapoi", "Back to Calculator": "&larr; Înapoi la calculator",
    "Generate New": "Generează o nouă lucrare", "Show Answers": "Arată răspunsurile", "Hide Answers": "Ascunde răspunsurile", "Practice Sample Paper": "Exersează lucrarea model", "Exit Practice Mode": "Ieși din modul de practică", "Submit Sample Paper": "Trimite lucrarea model", "Practice mode enabled. Type your answers in the paper and submit when finished.": "Modul de practică este activ. Introdu răspunsurile în lucrare și trimite când ai terminat.", "Sample paper submitted.": "Lucrarea model a fost trimisă.", "Correct answers": "Răspunsuri corecte", "Print": "Tipărește", "Soroban Sample Paper": "Lucrare model Soroban",
    "SECTION A: Addition & Subtraction (1-60)": "SECȚIUNEA A: Adunare și scădere (1-60)",
    "SECTION B: Multiplication (61-80)": "SECȚIUNEA B: Înmulțire (61-80)", "SECTION C: Division (81-100)": "SECȚIUNEA C: Împărțire (81-100)",
    "Official Test Mode": "Mod Test Oficial", "Official Tests affect your Leaderboard Ranking. You will be timed and scored on 10 randomly generated questions.": "Testele oficiale afecteaza clasamentul dvs. Vei fi cronometrat si notat pe 10 intrebari aleatorii.",
    "Test T-101: Basic Addition": "Test T-101: Adunare de bază", "10 Questions. 1 Digit.": "10 întrebări. 1 cifră.", "Start Test": "Începe testul",
    "Test T-201: Soroban Small Friends": "Test T-201: Soroban Prieteni Mici", "10 Questions. Small Friends.": "10 întrebări. Prieteni mici.",
    "Test T-301: Mixed Mastery": "Test T-301: Măiestrie mixtă", "10 Questions. Multiplication.": "10 întrebări. Înmulțire.",
    "Matchstick Puzzles": "Puzzle-uri cu Chibrituri", "Number Riddles": "Enigme cu Numere",
    "Crack the Code": "Sparge codul", "Move exactly one matchstick to correct the equation.": "Mută exact un chibrit pentru a corecta ecuația.",
    "Matchstick Puzzle": "Puzzle cu Chibrituri", "Unlock Padlock": "Deschide Lacatul",
    "Ranking for Test:": "Clasament pentru test:", "Rank": "Rang", "Student": "Student", "Score": "Scor", "Accuracy": "Acuratețe", "Time": "Timp", "Practice Correct": "Corecte exersate",
    "Questions Practice Today:": "Exersat Azi:", "Daily Practice Rank": "Clasament Exersare Zilnica",
    "Tests Available": "Teste Disponibile", "Complete all to level up": "Finalizeaza-le pe toate pentru a trece la nivelul urmator",
    "Test ID": "ID Test", "Test Results": "Rezultate Test", "Back to Tests": "Înapoi la teste",
    "Get Ready": "Pregătește-te", "Test Started": "Testul a început",
    "Time is up!": "Timpul a expirat!", "Test Submitted": "Test Trimis",
    "Your answers have been recorded successfully.": "Răspunsurile tale au fost înregistrate cu succes.",
    "Your test has been automatically submitted.": "Testul tau a fost trimis automat.",
    "View Detailed Results": "Vezi Rezultate Detaliate", "Answer": "Raspuns",
    "Digits": "Cifre", "Rows": "Rânduri", "Completed": "Finalizat",
    "Available": "Disponibil", "Done": "Gata", "Correct": "Corect",
    "Welcome Back": "Bine ai revenit", "Master Your Mental Math": "Stăpânește calculul mental",
    "Choose your settings and click Practice to begin your daily brain training session.": "Alege setările și apasă Practică pentru a începe sesiunea ta zilnică de antrenament mental.",
    "Advanced Edition": "Ediție avansată", "Focus Goal": "Obiectiv concentrare", "Practice Arena": "Arenă de practică",
    "Level": "Nivel", "Digits": "Cifre", "Rows": "Rânduri", "Already Attempted": "Deja încercat", "Test": "Test",
    "Small/Big/Combination (+)": "Prieteni mici/mari/combinație (+)",
    "Small/Big/Combination (-)": "Prieteni mici/mari/combinație (-)",
    "Multiplication & Division": "Înmulțire și împărțire",
    "Mixed Operations": "Operații mixte",
    "2x2 Multiply, 4?1 Divide": "2x2 înmulțire, 4÷1 împărțire",
    "4?2 Divide, 3-digit Add/Sub": "4÷2 împărțire, 3-cifre adunare/scădere",
    "Pro Practice": "Practica Pro",
    "Advanced Pro": "Pro Avansat",
    "Master Pro": "Pro Maestru",
    "Voice": "Voce", "Voice Language": "Limba Vocii", "English (US)": "Engleza (US)", "English": "Engleza", "Romanian": "Romana", "Japanese": "Japoneza",
    "Today's Practice": "Practica de Azi",
    "Questions completed today.": "Intrebari finalizate astazi.",
    "Current Focus": "Focus Curent",
    "Your active practice track.": "Traseul tau activ de practica.",
    "Star Club Rankings": "Clasamentul Clubului de Stele",
    "Best Run": "Cea mai buna rulare",
    "Overall": "General",
    "Hall of Fame": "Galeria Campionilor",
    "Current Standings": "Clasamentul curent",
    "Display Style": "Stil Afisare",
    "How numbers appear in the arena.": "Cum apar numerele in arena.",
    "Practice Session": "Sesiune de Practica",
    "Stay focused and solve each flash with confidence.": "Ramai concentrat si rezolva fiecare flash cu incredere.",
    "Ready": "Pregatit",
    "Flashing": "Ruleaza",
    "Awaiting Answer": "Asteapta Raspuns",
    "Answer Reviewed": "Raspuns Verificat",
    "Speed": "Viteza",
    "View": "Vizualizare",
    "Session Setup": "Configurare Sesiune",
    "Focus Tip": "Sfat de Focus",
    "Press Enter to submit your answer.": "Apasa Enter pentru a trimite raspunsul.",
    "Number View": "Afisare Numar",
    "Abacus View": "Afisare Abac",
    "Number + Abacus": "Numar + Abac",
    "Track the running total after every flash.": "Urmareste totalul dupa fiecare flash.",
    "See the factors once, then lock the product before you type.": "Vezi factorii o data, apoi fixeaza produsul inainte sa tastezi.",
    "Look for the clean quotient before the prompt clears.": "Cauta catul corect inainte sa dispara promptul.",
    "Stay calm when the operation changes and solve step by step.": "Ramai calm cand se schimba operatia si rezolva pas cu pas.",
    "Incorrect": "Incorect",
    "Level": "Nivel",
    "Page": "Pagina",
    "Question": "Intrebarea",
    "Questions": "Intrebari",
    "Questions / Test": "Intrebari / Test",
    "of": "din",
    "Progress": "Progres",
    "Time Left": "Timp ramas",
    "Submit Test": "Trimite Testul",
    "Official Ranked Session": "Sesiune Oficiala Clasata",
    "Ranked Official Track": "Traseu Oficial Clasat",
    "Ranked": "Clasat",
    "Scoring": "Scor",
    "Sessions": "Sesiuni",
    "Official Track": "Traseu Oficial",
    "Official Levels": "Niveluri Oficiale",
    "Levels": "Niveluri",
    "Official Tests": "Teste Oficiale",
    "Leaderboard Scoring": "Scor Clasament",
    "Timed": "Cronometrat",
    "Tests": "Teste",
    "1 point per correct answer": "1 punct pentru fiecare raspuns corect",
    "Your Best Attempt": "Cea mai buna incercare",
    "Your Overall Standing": "Pozitia ta generala",
    "Points": "Puncte",
    "Activities": "Activitati",
    "Monthly Winners": "Castigatorii lunii",
    "Monthly Points": "Puncte lunare",
    "Tests Completed": "Teste finalizate",
    "Demo Student": "Student demonstrativ",
    "Highest Level": "Nivel maxim",
    "Points combine test count, score, speed, and a light level bonus so every level can compete.": "Punctele combina numarul de teste, scorul, viteza si un bonus mic de nivel, astfel incat fiecare nivel sa poata concura.",
    "No practice data available for today": "Nu exista date de practica pentru astazi",
    "No test results available yet. Complete a test to see rankings!": "Nu exista inca rezultate la teste. Finalizeaza un test pentru a vedea clasamentul!",
    "Track official test results and abacus brain game points in one place.": "Urmareste intr-un singur loc rezultatele testelor oficiale si punctele din jocurile cu abac.",
    "No ranked results available yet. Complete a test or play an abacus brain game to see standings!": "Nu exista inca rezultate clasate. Finalizeaza un test sau joaca un joc cu abac pentru a vedea clasamentul!",
    "1 Attempt": "1 Incercare",
    "Official Record": "Rezultat Oficial",
    "Progressive": "Progresiv",
    "Difficulty": "Dificultate",
    "Ranked scoring": "Scor clasat",
    "Single official attempt": "O singura incercare oficiala",
    "Timed sessions": "Sesiuni cronometrate",
    "Choose a level from the left to explore available tests.": "Alege un nivel din stanga pentru a explora testele disponibile.",
    "Each ranked test is built for sustained focus and clean scoring.": "Fiecare test clasat este construit pentru concentrare sustinuta si scor clar.",
    "Completed tests lock so the leaderboard reflects your best official run.": "Testele finalizate se blocheaza pentru ca clasamentul sa reflecte cea mai buna rulare oficiala.",
    "Move from direct practice to mixed pro sessions as you level up.": "Treci de la practica directa la sesiuni pro mixte pe masura ce avansezi.",
    "Lock in your focus. The ranked timer starts as soon as the session opens.": "Concentreaza-te. Cronometrul clasat porneste imediat ce sesiunea incepe.",
    "Stay in rhythm, keep moving, and submit only when every page is complete.": "Pastreaza ritmul, continua si trimite doar cand fiecare pagina este completata.",
    "Are you sure you want to finalize and submit your test?": "Sigur vrei sa finalizezi si sa trimiti testul?",
    "Watch carefully...": "Priveste cu atentie...",
    "Click the squares you remember!": "Apasa patratelele pe care ti le amintesti!",
    "Wrong tile! Game Over.": "Patrat gresit! Joc terminat.",
    "Correct! Get ready...": "Corect! Pregateste-te...",
    "Watch the ball!": "Urmareste mingea!",
    "Shuffling...": "Se amesteca...",
    "Which cup has the ball?": "Care ceasca are mingea?",
    "Missed!": "Ai ratat!",
    "Final Score:": "Scor Final:",
    "Enter correct equation (e.g. 9-6=3)": "Introdu ecuatia corecta (ex. 9-6=3)",
    "Hint": "Indiciu",
    "Solution": "Solutie",
    "Clear": "Sterge",
    "Want to see the solution? (It will reset your level score)": "Vrei sa vezi solutia? Iti va reseta scorul nivelului.",
    "You must move one matchstick!": "Trebuie sa muti un chibrit!",
    "Too many changes! Move only ONE matchstick (change max 2 characters).": "Prea multe schimbari! Muta doar UN chibrit (maxim 2 caractere).",
    "Excellent! You found a correct solution.": "Excelent! Ai gasit o solutie corecta.",
    "Incorrect, try again! Check if you moved only one matchstick.": "Incorect, incearca din nou! Verifica daca ai mutat doar un chibrit.",
    "One number is correct and in the right place": "Un numar este corect si este la locul potrivit",
    "One number is correct but in the wrong place": "Un numar este corect dar este la locul gresit",
    "Two numbers are correct but in the wrong place": "Doua numere sunt corecte dar sunt la locul gresit",
    "Nothing is correct": "Nimic nu este corect",
    "Show Answer": "Arata raspunsul",
    "Enter 3 digits!": "Introdu 3 cifre!",
    "Correct code!": "Cod corect!",
    "Incorrect code!": "Cod incorect!",
    "Padlock unlocked!": "Lacat deblocat!",
    "Next Code": "Codul urmator",
    "Answer:": "Raspuns:",
    "Your Answer": "Raspunsul tau",
    "Correct Answer": "Raspuns corect",
    "Not Answered": "Fara raspuns",
    "Move from direct soroban foundations into full pro mixed sessions.": "Avanseaza de la bazele sorobanului direct la sesiuni mixte pro complete.",
    "Every level contains a complete bank of ranked runs ready to launch.": "Fiecare nivel contine un set complet de rulari clasate gata de pornire.",
    "Your score, time, and completion history combine into the official record.": "Scorul, timpul si istoricul completarilor tale formeaza rezultatul oficial.",
    "Custom Setup": "Configurare personalizata",
    "Official Set": "Set Oficial",
    "Direct Soroban": "Soroban Direct",
    "Small Friends (+)": "Prieteni Mici (+)",
    "Big Friends (+)": "Prieteni Mari (+)",
    "Combination (+)": "Combinatie (+)",
    "Small Friends (-)": "Prieteni Mici (-)",
    "Big Friends (-)": "Prieteni Mari (-)",
    "Combination (-)": "Combinatie (-)",
    "Small Friends": "Prieteni Mici",
    "Big Friends": "Prieteni Mari",
    "Combination": "Combinatie",
    "single-step format": "format cu un singur pas",
    "rows": "randuri",
    "Questions / Test": "Intrebari / Test",
    "Locked": "Blocat",
    "This test is not assigned to your account.": "Acest test nu este atribuit contului tau.",
    "Top ranked attempts for this official test.": "Cele mai bune incercari clasate pentru acest test oficial.",
    "YOU": "TU",
    "Official ranked practice tuned for steady progression.": "Practica oficiala clasata adaptata pentru progres constant.",
    "Build clean one-digit direct soroban speed before moving into formula work.": "Construieste viteza curata la soroban direct cu o cifra inainte de formule.",
    "Train plus-side friend formulas with compact, repeatable official sets.": "Antreneaza formulele de plus cu seturi oficiale compacte si repetabile.",
    "Sharpen minus-side control with subtraction-focused formula practice.": "Imbunatateste controlul pe minus cu practica axata pe scaderi.",
    "Switch into multiplication and division sprint tracks.": "Treci la trasee rapide de inmultire si impartire.",
    "Blend core operations to improve switching speed and accuracy.": "Combina operatiile de baza pentru viteza si precizie mai bune.",
    "Push into larger multiplication and division layouts with tighter control.": "Avanseaza la configuratii mai mari de inmultire si impartire cu control mai strict.",
    "Mix advanced division with three-digit addition and subtraction pressure.": "Combina impartirea avansata cu presiunea adunarii si scaderii pe trei cifre.",
    "Enter pro mixed sessions with longer sequences and broader number ranges.": "Intra in sesiuni pro mixte cu secvente mai lungi si game mai largi de numere.",
    "Advance to deeper pro pacing with larger digit spans and more mental load.": "Avanseaza spre ritm pro mai intens cu mai multe cifre si efort mental mai mare.",
    "Master-level mixed work designed for the most demanding official runs.": "Munca mixta de nivel maestru pentru cele mai solicitante sesiuni oficiale.",
    "Try changing the 6 to 0, or changing the + to - and the 6 to 8.": "Incearca sa schimbi 6 in 0 sau + in - si 6 in 8.",
    "Move the vertical stick from the + to the 5.": "Muta betisorul vertical din + la 5.",
    "Move a stick from one zero to make it an eight or nine.": "Muta un betisor dintr-un zero ca sa il transformi in opt sau noua.",
    "Move a stick on the first 6 to make it a 9.": "Muta un betisor din primul 6 ca sa devina 9.",
    "Try changing the 8 or the 3.": "Incearca sa schimbi 8 sau 3.",
    "Try changing the 4 to a 0.": "Incearca sa schimbi 4 in 0.",
    "Target": "Tinta",
    "Reset": "Reseteaza",
    "Try again!": "Incearca din nou!",
    "Enter the number you saw:": "Introdu numarul pe care l-ai vazut:",
    "Submit": "Trimite",
    "Enter Your Answers": "Introdu raspunsurile tale",
    "Submit All Answers": "Trimite toate raspunsurile",
    "Game Complete!": "Joc terminat!",
    "Play Again": "Joaca din nou",
    "Back to Games": "Inapoi la jocuri",
    "Wrong! Correct was": "Gresit! Corect era",
    "Abacus Flash Configuration": "Configurare Flash Abac",
    "Configure your game settings": "Configureaza setarile jocului",
    "Answer Mode:": "Mod de raspuns:",
    "Answer After Each Question": "Raspunde dupa fiecare intrebare",
    "Answer All At End": "Raspunde la final",
    "Number of Questions:": "Numar de intrebari:",
    "Set how many questions you want to answer": "Alege cate intrebari vrei sa rezolvi",
    "Number of Digits:": "Numar de cifre:",
    "Set how many digits the number will have": "Alege cate cifre va avea numarul",
    "Display Time (seconds):": "Timp de afisare (secunde):",
    "Set how long the abacus will be displayed": "Alege cat timp va fi afisat abacul",
    "Start Game": "Porneste jocul",
    "Video Lectures (Multi-Language)": "Prelegeri Video (Multi-Limba)",
    "Upload video lectures in multiple languages for better accessibility": "Incarca prelegeri video in mai multe limbi pentru o accesibilitate mai buna",
    "Videos are automatically saved to permanent storage and protected from deletion. Export Backup for external safety.": "Videoclipurile sunt salvate automat in stocare permanenta si protejate impotriva stergerii. Exporta o copie de siguranta pentru protectie externa.",
    "Video Storage Overview": "Prezentare stocare video",
    "Checking video storage...": "Se verifica stocarea video...",
    "Checking": "Se verifica",
    "Local Disk": "Disc local",
    "Shared Server": "Server partajat",
    "Local Only": "Doar local",
    "100 GB Setup": "Configurare 100 GB",
    "Local Folder": "Folder local",
    "Browser Fallback": "Rezerva browser",
    "Browser Quota": "Cota browser",
    "Total Space": "Spatiu total",
    "Target Space": "Spatiu tinta",
    "Used Space": "Spatiu folosit",
    "Free Space": "Spatiu liber",
    "Current Quota": "Cota curenta",
    "Usage": "Utilizare",
    "Local disk video storage is active.": "Stocarea video pe discul local este activa.",
    "Shared server video storage is active. Videos uploaded here are visible to everyone using this server.": "Stocarea video a serverului partajat este activa. Videoclipurile incarcate aici sunt vizibile pentru toti utilizatorii care folosesc acest server.",
    "Browser fallback storage is active. This browser currently allows about {{browserLimit}} in file mode. Start the local Node server to use the full {{serverLimit}} video storage mode.": "Stocarea de rezerva din browser este activa. Acest browser permite in prezent aproximativ {{browserLimit}} in modul fisier. Porneste serverul Node local pentru a folosi modul complet de stocare video de {{serverLimit}}.",
    "Local folder video storage is active. File mode is now using the full 100 GB target.": "Stocarea video din folderul local este activa. Modul fisier foloseste acum tinta completa de 100 GB.",
    "Local folder video storage is active on this device only. Videos saved here are not shared with other users.": "Stocarea video din folderul local este activa doar pe acest dispozitiv. Videoclipurile salvate aici nu sunt partajate cu alti utilizatori.",
    "Browser quota is active on this device only. Videos saved here are not shared with other users. Open the local server to use the shared {{serverLimit}} library for all users, or click the button to keep a local {{serverLimit}} folder on this device.": "Cota browserului este activa doar pe acest dispozitiv. Videoclipurile salvate aici nu sunt partajate cu alti utilizatori. Deschide serverul local pentru a folosi biblioteca partajata de {{serverLimit}} pentru toti utilizatorii sau apasa butonul pentru a pastra un folder local de {{serverLimit}} pe acest dispozitiv.",
    "Browser quota is active right now. This browser currently allows about {{browserLimit}} in file mode. Click the button to enable the full {{serverLimit}} local folder mode for this file-opened app, or start the local Node server.": "Cota browserului este activa acum. Acest browser permite in prezent aproximativ {{browserLimit}} in modul fisier. Apasa butonul pentru a activa modul complet de folder local de {{serverLimit}} pentru aceasta aplicatie deschisa ca fisier sau porneste serverul Node local.",
    "Open Shared 100 GB Video Server": "Deschide serverul video partajat de 100 GB",
    "Shared uploads only work from the server version of this app.": "Incarcarile partajate functioneaza doar din versiunea pe server a acestei aplicatii.",
    "This file-opened page cannot share videos with other users. Start or open the shared server, then use that server URL on every device.": "Aceasta pagina deschisa ca fisier nu poate partaja videoclipuri cu alti utilizatori. Porneste sau deschide serverul partajat, apoi foloseste acel URL pe fiecare dispozitiv.",
    "Open the shared server so all users see the same uploaded videos and the same 100 GB library.": "Deschide serverul partajat pentru ca toti utilizatorii sa vada aceleasi videoclipuri incarcate si aceeasi biblioteca de 100 GB.",
    "Shared server mode is saved for this device. Start the local server and this page will reopen there automatically.": "Modul serverului partajat este salvat pe acest dispozitiv. Porneste serverul local, iar aceasta pagina se va redeschide automat acolo.",
    "Server URL": "URL server",
    "Enable 100 GB on This Device": "Activeaza 100 GB pe acest dispozitiv",
    "Choose one folder once. Videos stay on this computer, and the app can use the full {{serverLimit}} target.": "Alege o singura data un folder. Videoclipurile raman pe acest calculator, iar aplicatia poate folosi tinta completa de {{serverLimit}}.",
    "Open Shared Server": "Deschide serverul partajat",
    "Use the local Node server when you want uploaded videos to be visible to everyone using the same server.": "Foloseste serverul Node local cand vrei ca videoclipurile incarcate sa fie vizibile tuturor utilizatorilor aceluiasi server.",
    "Continue with Current Quota": "Continua cu cota actuala",
    "Keep using the temporary browser quota just for this tab.": "Continua sa folosesti cota temporara a browserului doar in acest tab.",
    "Enable 100 GB Now": "Activeaza 100 GB acum",
    "Opening local folder...": "Se deschide folderul local...",
    "Opening shared server...": "Se deschide serverul partajat...",
    "Local server is not running yet. Start the app with launch-app.js or start-server.bat, then try again.": "Serverul local nu ruleaza inca. Porneste aplicatia cu launch-app.js sau start-server.bat, apoi incearca din nou.",
    "Shared server mode is required for video uploads in this file-opened page.": "Modul server partajat este necesar pentru incarcarea videoclipurilor in aceasta pagina deschisa ca fisier.",
    "Shared server is unavailable right now. Restart the local Node server to restore shared video uploads.": "Serverul partajat nu este disponibil acum. Reporneste serverul Node local pentru a restabili incarcarea video partajata.",
    "Export Backup": "Exporta Backup",
    "Import Backup": "Importa Backup",
    "Original": "Original",
    "Upload": "Incarca",
    "Hinglish": "Hinglish",
    "Hinglish (Original)": "Hinglish (Original)",
    "English (Dubbed)": "Engleza (Dublata)",
    "Romanian (Dubbed)": "Romana (Dublata)",
    "Japanese (Dubbed)": "Japoneza (Dublata)",
    "No dubbed videos uploaded yet": "Niciun videoclip dublat incarcat inca"
};

const embeddedRoTranslations =
    typeof window !== 'undefined' &&
    window.__EMBEDDED_RO_TRANSLATIONS__ &&
    typeof window.__EMBEDDED_RO_TRANSLATIONS__ === 'object'
        ? window.__EMBEDDED_RO_TRANSLATIONS__
        : null;

const translations = embeddedRoTranslations
    ? { ...legacyTranslations, ...embeddedRoTranslations }
    : legacyTranslations;

if (typeof window !== 'undefined') {
    window.__APP_RO_LEGACY_TRANSLATIONS__ = translations;
}

function interpolateTranslation(template, variables = {}) {
    return String(template || '').replace(/\{\{(\w+)\}\}/g, (_, variableName) => {
        if (!Object.prototype.hasOwnProperty.call(variables, variableName)) {
            return '';
        }
        return String(variables[variableName]);
    });
}

function getTranslationValue(key, lang = window.currentLang, variables = {}) {
    if (!key) return "";
    const normalizedLang = normalizeAppLang(lang);
    if (window.GSAI18n && typeof window.GSAI18n.translateKey === 'function') {
        const translated = window.GSAI18n.translateKey(key, variables, normalizedLang);
        if (normalizedLang !== 'ro' || translated !== key || !translations[key]) {
            return translated;
        }
    }
    if (normalizedLang === 'ro' && translations[key]) {
        return interpolateTranslation(translations[key], variables);
    }
    return interpolateTranslation(key, variables);
}

function t(key, variables = {}) {
    return getTranslationValue(key, window.currentLang, variables);
}

function applyTranslationToElement(el, lang) {
    if (!el || el.nodeType !== 1) return;

    if (el.hasAttribute('data-i18n')) {
        const key = el.getAttribute('data-i18n');
        el.innerHTML = getTranslationValue(key, lang);
    }
    if (el.hasAttribute('data-i18n-placeholder')) {
        el.setAttribute('placeholder', getTranslationValue(el.getAttribute('data-i18n-placeholder'), lang));
    }
    if (el.hasAttribute('data-i18n-title')) {
        el.setAttribute('title', getTranslationValue(el.getAttribute('data-i18n-title'), lang));
    }
    if (el.hasAttribute('data-i18n-aria-label')) {
        el.setAttribute('aria-label', getTranslationValue(el.getAttribute('data-i18n-aria-label'), lang));
    }
}

function translateNodeTree(root, lang = window.currentLang) {
    if (!root) return;
    if (root.nodeType === 1 && root.matches(TRANSLATABLE_SELECTOR)) {
        applyTranslationToElement(root, lang);
    }
    if (root.querySelectorAll) {
        root.querySelectorAll(TRANSLATABLE_SELECTOR).forEach(el => applyTranslationToElement(el, lang));
    }
}

function syncLanguageControls(lang) {
    const normalizedLang = normalizeAppLang(lang);
    document.documentElement.lang = normalizedLang;
    if (document.body) document.body.setAttribute('data-lang', normalizedLang);

    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.getElementById(normalizedLang === 'ro' ? 'btn-lang-ro' : 'btn-lang-en');
    if (activeBtn) activeBtn.classList.add('active');

    if (DOM.settings.appLang) {
        DOM.settings.appLang.value = normalizedLang;
    }
}

function getRoleAwareManagementLabelKey() {
    return normalizeUserRole(authState.currentUser?.role) === 'TEACHER'
        ? "Teacher's Dashboard"
        : "Operator's Dashboard";
}

function syncRoleAwareManagementLabels() {
    const labelKey = getRoleAwareManagementLabelKey();
    const labelText = getTranslationValue(labelKey, window.currentLang);

    const navSpan = document.querySelector('.nav-item[data-view="user-management"] span');
    if (navSpan) {
        navSpan.setAttribute('data-i18n', labelKey);
        navSpan.innerText = labelText;
    }

    const headerTitle = document.querySelector('#user-management .dashboard-header h1');
    if (headerTitle) {
        headerTitle.setAttribute('data-i18n', labelKey);
        headerTitle.innerText = labelText;
    }

    return { labelKey, labelText };
}

function syncCurrentViewTitle() {
    const titleEl = document.getElementById('current-view-title');
    const activeNav = document.querySelector('.nav-item.active');
    if (!titleEl || !activeNav) return;

    if (activeNav.dataset.view === 'user-management') {
        const { labelKey, labelText } = syncRoleAwareManagementLabels();
        titleEl.setAttribute('data-i18n', labelKey);
        titleEl.innerText = labelText;
        titleEl.style.display = 'block';
        return;
    }

    const span = activeNav.querySelector('span');
    if (span) {
        titleEl.setAttribute('data-i18n', span.getAttribute('data-i18n') || span.innerText);
        titleEl.innerText = span.innerText;
    }

    titleEl.style.display = 'block';
}

function refreshTestLanguageSurface() {
    const testDashboard = document.getElementById('test-dashboard');
    if (!testDashboard || testDashboard.classList.contains('hidden')) return;

    if (testState.lastSubmission) {
        if (testState.lastResultView === 'confirmation') {
            showSubmissionConfirmation(
                testState.lastSubmission.score,
                testState.lastSubmission.correctCount,
                testState.lastSubmission.timeTaken,
                testState.lastSubmission.answeredCount,
                testState.lastSubmission.autoSubmit
            );
        }
        return;
    }

    if (testState.isActive) {
        if (typeof testState.refreshSessionHeader === 'function') {
            testState.refreshSessionHeader();
        }
        if (typeof testState.renderQuestionsPage === 'function') {
            testState.renderQuestionsPage(testState.currentPage || 0);
        }
        return;
    }

    const selectedLevel = testState.selectedLevel;
    renderTestTable();
    if (selectedLevel) {
        const levelBtn = document.querySelector(`.level-folder-item[data-level="${selectedLevel}"]`);
        if (levelBtn) levelBtn.click();
    }
}

function refreshDynamicLanguageSurfaces() {
    syncCurrentViewTitle();
    updateArenaConfigBadge();
    refreshPracticeExperiencePanels();
    syncPracticeFullscreenButton();
    syncBrainGameFullscreenButton();
    void loadDubbedVideos();
    void renderVideoStorageStatus();

    if (DOM.historyList && DOM.modals.history && !DOM.modals.history.classList.contains('hidden')) {
        renderHistory();
    }

    if (window.currentViewId === 'leaderboard-dashboard') {
        renderLeaderboard();
    }

    refreshTestLanguageSurface();

    const playingCanvas = document.getElementById('playing-game-canvas');
    if (gameState.activeGame && playingCanvas && !playingCanvas.classList.contains('hidden')) {
        routeGame();
    }
}

function ensureLanguageObserver() {
    if (languageObserver || typeof MutationObserver === 'undefined' || !document.body) return;

    languageObserver = new MutationObserver(mutations => {
        const activeLang = window.currentLang || 'en';
        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                if (node.nodeType === 1) {
                    translateNodeTree(node, activeLang);
                }
            });

            if (mutation.type === 'attributes' && mutation.target?.nodeType === 1) {
                applyTranslationToElement(mutation.target, activeLang);
            }
        });
    });

    languageObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-i18n', 'data-i18n-placeholder', 'data-i18n-title', 'data-i18n-aria-label']
    });
}

function translateApp(lang, options = {}) {
    const normalizedLang = normalizeAppLang(lang);
    window.currentLang = normalizedLang;
    syncLanguageControls(normalizedLang);
    translateNodeTree(document.body, normalizedLang);

    if (DOM.footer?.btnPlay && !testState.isActive) {
        DOM.footer.btnPlay.innerText = state.isPlaying ? t('Stop') : t('Play');
    }

    if (options.refreshDynamic !== false) {
        refreshDynamicLanguageSurfaces();
    }
}

function setAppLanguage(lang, options = {}) {
    const normalizedLang = normalizeAppLang(lang);
    if (window.GSAI18n && typeof window.GSAI18n.setLanguage === 'function') {
        window.GSAI18n.setLanguage(normalizedLang, {
            persist: options.persist !== false,
            updateUrl: options.updateUrl !== false
        });
    }
    translateApp(normalizedLang, { refreshDynamic: options.refreshDynamic });

    if (options.persist !== false) {
        saveSettings();
    }

    if (!options.skipPaperRefresh && DOM.paper?.canvas && !DOM.paper.canvas.classList.contains('hidden')) {
        generateSamplePaper();
    }
}

// ==========================================
// LOCAL STORAGE LOGIC
// ==========================================
function normalizeFlashAnswerMode(value) {
    return value === 'at-end' ? 'at-end' : 'after-each';
}

function setSettingsFlashAnswerMode(value) {
    const normalizedValue = normalizeFlashAnswerMode(value);
    const answerModeInputs = Array.from(DOM?.settings?.flashAnswerModes || []);

    answerModeInputs.forEach(input => {
        const isActive = input.value === normalizedValue;
        input.checked = isActive;
        input.closest('.settings-answer-mode-option')?.classList.toggle('is-active', isActive);
    });

    return normalizedValue;
}

function getSettingsFlashAnswerMode() {
    const answerModeInputs = Array.from(DOM?.settings?.flashAnswerModes || []);
    const checkedInput = answerModeInputs.find(input => input.checked);
    if (checkedInput) {
        return normalizeFlashAnswerMode(checkedInput.value);
    }

    try {
        const savedSettings = JSON.parse(localStorage.getItem('gsaSettings') || '{}');
        return normalizeFlashAnswerMode(savedSettings.flashAnswerMode);
    } catch (error) {
        return 'after-each';
    }
}

function setSettingsFlashQuestionCount(value) {
    const normalizedValue = clampFlashQuestionCount(value);
    if (DOM?.settings?.flashQuestions) {
        DOM.settings.flashQuestions.value = normalizedValue;
    }
    return normalizedValue;
}

function getSettingsFlashQuestionCount() {
    if (DOM?.settings?.flashQuestions) {
        return clampFlashQuestionCount(DOM.settings.flashQuestions.value);
    }

    try {
        const savedSettings = JSON.parse(localStorage.getItem('gsaSettings') || '{}');
        return clampFlashQuestionCount(savedSettings.flashQuestionCount);
    } catch (error) {
        return FLASH_QUESTION_COUNT_DEFAULT;
    }
}

function saveSettings() {
    try {
        const digits = clampDigits(DOM.settings.digits?.value, 1);
        if (DOM.settings.flash) {
            DOM.settings.flash.value = normalizeFlashSecondsValue(DOM.settings.flash.value, digits);
        }
        const settings = {
            digits,
            rows: DOM.settings.rows.value,
            flash: DOM.settings.flash ? DOM.settings.flash.value : formatFlashSecondsValue(1),
            flashQuestionCount: getSettingsFlashQuestionCount(),
            flashAnswerMode: getSettingsFlashAnswerMode(),
            mulMode: getMultiplyPracticeMode(),
            mulD1: clampDigits(DOM.settings.mulD1?.value, 2),
            mulD2: clampDigits(DOM.settings.mulD2?.value, 1),
            mulPowerDigits: getMultiplyPowerDigits(),
            divMode: getDividePracticeMode(),
            divD1: clampDigits(DOM.settings.divD1?.value, 2),
            divD2: clampDigits(DOM.settings.divD2?.value, 1),
            divRootDigits: getDivideRootDigits(),
            proMulD1: clampDigits(DOM.settings.proMulD1?.value, 2),
            proMulD2: clampDigits(DOM.settings.proMulD2?.value, 1),
            proDivD1: clampDigits(DOM.settings.proDivD1?.value, 2),
            proDivD2: clampDigits(DOM.settings.proDivD2?.value, 1),
            decimalMode: DOM.settings.decimalMode?.value || 'off',
            decimalPlaces: DOM.settings.decimalPlaces?.value || '1',
            voice: true, // Always save as true
            voiceLang: FAST_NUMBER_VOICE_PROFILE.lang,
            voiceProfileVersion: FAST_NUMBER_VOICE_PROFILE.version,
            levelType: normalizePracticeLevelType(DOM.settings.levelType ? DOM.settings.levelType.value : ''),
            lang: window.currentLang
        };
        localStorage.setItem('gsaSettings', JSON.stringify(settings));
    } catch (e) {
        console.error("Save settings failed", e);
    }
}

function loadSettings() {
    try {
        const savedStr = localStorage.getItem('gsaSettings');
        if (savedStr) {
            const saved = JSON.parse(savedStr);
            const savedDigits = clampDigits(saved.digits, 1);
            if (DOM.settings.digits) DOM.settings.digits.value = savedDigits;
            if (saved.rows) DOM.settings.rows.value = saved.rows;
            if (DOM.settings.flash) {
                DOM.settings.flash.value = normalizeFlashSecondsValue(saved.flash || DOM.settings.flash.value, savedDigits);
            }
            setSettingsFlashQuestionCount(saved.flashQuestionCount);
            setSettingsFlashAnswerMode(saved.flashAnswerMode);
            if (DOM.settings.mulMode) DOM.settings.mulMode.value = normalizeMultiplyPracticeMode(saved.mulMode);
            if (saved.mulD1 && DOM.settings.mulD1) DOM.settings.mulD1.value = clampDigits(saved.mulD1, 2);
            if (saved.mulD2 && DOM.settings.mulD2) DOM.settings.mulD2.value = clampDigits(saved.mulD2, 1);
            if (saved.mulPowerDigits && DOM.settings.mulPowerDigits) DOM.settings.mulPowerDigits.value = clampDigits(saved.mulPowerDigits, 2);
            if (DOM.settings.divMode) DOM.settings.divMode.value = normalizeDividePracticeMode(saved.divMode);
            if (saved.divD1 && DOM.settings.divD1) DOM.settings.divD1.value = clampDigits(saved.divD1, 2);
            if (saved.divD2 && DOM.settings.divD2) DOM.settings.divD2.value = clampDigits(saved.divD2, 1);
            if (saved.divRootDigits && DOM.settings.divRootDigits) DOM.settings.divRootDigits.value = clampDigits(saved.divRootDigits, 2);
            if (saved.proMulD1 && DOM.settings.proMulD1) DOM.settings.proMulD1.value = clampDigits(saved.proMulD1, 2);
            if (saved.proMulD2 && DOM.settings.proMulD2) DOM.settings.proMulD2.value = clampDigits(saved.proMulD2, 1);
            if (saved.proDivD1 && DOM.settings.proDivD1) DOM.settings.proDivD1.value = clampDigits(saved.proDivD1, 2);
            if (saved.proDivD2 && DOM.settings.proDivD2) DOM.settings.proDivD2.value = clampDigits(saved.proDivD2, 1);
            if (saved.decimalMode && DOM.settings.decimalMode) DOM.settings.decimalMode.value = saved.decimalMode;
            if (saved.decimalPlaces && DOM.settings.decimalPlaces) DOM.settings.decimalPlaces.value = saved.decimalPlaces;
            updateMultiplySettingsVisibility();
            updateDivideSettingsVisibility();
            updateDecimalInputBehavior();
            // Always enable voice - ignore saved value
            DOM.settings.voice.checked = true;
            if (DOM.settings.voiceLang) DOM.settings.voiceLang.value = FAST_NUMBER_VOICE_PROFILE.lang;
            if (DOM.settings.levelType) DOM.settings.levelType.value = normalizePracticeLevelType(saved.levelType);
            setAppLanguage(getPreferredAppLang(saved.lang), { persist: false, skipPaperRefresh: true });
        } else {
            // No saved settings - enable voice by default
            DOM.settings.voice.checked = true;
            if (DOM.settings.voiceLang) DOM.settings.voiceLang.value = FAST_NUMBER_VOICE_PROFILE.lang;
            setSettingsFlashAnswerMode('after-each');
            syncFlashInputConstraints({ clampValue: true });
            updateMultiplySettingsVisibility();
            updateDivideSettingsVisibility();
            updateDecimalInputBehavior();
            setAppLanguage(getPreferredAppLang('en'), { persist: false, skipPaperRefresh: true });
        }
    } catch (e) {
        console.error("Failed to load settings from LocalStorage", e);
        // On error, enable voice by default
        DOM.settings.voice.checked = true;
        if (DOM.settings.voiceLang) DOM.settings.voiceLang.value = FAST_NUMBER_VOICE_PROFILE.lang;
        setSettingsFlashAnswerMode('after-each');
        syncFlashInputConstraints({ clampValue: true });
        updateMultiplySettingsVisibility();
        updateDivideSettingsVisibility();
        updateDecimalInputBehavior();
        setAppLanguage(getPreferredAppLang('en'), { persist: false, skipPaperRefresh: true });
    }
    syncFlashInputConstraints({ clampValue: true });
    updateMultiplySettingsVisibility();
    updateDivideSettingsVisibility();
    selectedVoice = pickFastNumberVoice(getPreferredVoiceLang());
    refreshPracticeExperiencePanels();
}

// All event listeners are now in initEventListeners() function
// which is called from DOMContentLoaded


// ==========================================
// FILE UPLOAD FUNCTIONALITY
// ==========================================


// ==========================================
// FILE AND VIDEO UPLOAD FUNCTIONS
// ==========================================

// Initialize upload handlers
function initializeUploads() {
    const videoInput = document.getElementById('upload-video-input');

    if (videoInput) {
        videoInput.addEventListener('change', handleVideoUpload);
    }

    // Load existing videos
    loadUploadedVideos();
}


// Handle video upload
function handleVideoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const statusDiv = document.getElementById('video-upload-status');
    statusDiv.textContent = 'Uploading...';

    const reader = new FileReader();
    reader.onload = function (e) {
        const videoData = {
            name: file.name,
            type: file.type,
            size: file.size,
            data: e.target.result,
            uploadDate: new Date().toISOString()
        };

        // Get existing videos
        let uploadedVideos = JSON.parse(localStorage.getItem('uploadedVideos') || '[]');
        uploadedVideos.push(videoData);
        localStorage.setItem('uploadedVideos', JSON.stringify(uploadedVideos));

        statusDiv.textContent = `${file.name} uploaded successfully`;
        setTimeout(() => { statusDiv.textContent = ''; }, 3000);

        loadUploadedVideos();
        event.target.value = '';
    };

    reader.onerror = function () {
        statusDiv.textContent = 'Upload failed';
        setTimeout(() => { statusDiv.textContent = ''; }, 3000);
    };

    reader.readAsDataURL(file);
}


// Load and display uploaded videos
function loadUploadedVideos() {
    const container = document.getElementById('videos-container');
    if (!container) return;

    const uploadedVideos = JSON.parse(localStorage.getItem('uploadedVideos') || '[]');

    if (uploadedVideos.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: #94a3b8;">
                <div style="font-size: 1.5rem; margin-bottom: 10px; font-weight: 800; letter-spacing: 0.08em;">VID</div>
                <p style="font-size: 0.95rem;">No videos uploaded yet</p>
            </div>`;
        return;
    }

    let html = '';
    uploadedVideos.forEach((video, index) => {
        const sizeMB = (video.size / (1024 * 1024)).toFixed(2);
        html += `
             <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: white; border-radius: 12px; margin-bottom: 10px; border: 1px solid #e2e8f0; transition: all 0.2s hover; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
                <div style="flex: 1; display: flex; align-items: center; gap: 12px;">
                    <div style="width: 40px; height: 40px; background: #fef2f2; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #ef4444; font-weight: bold;">MP4</div>
                    <div>
                        <div style="font-weight: 600; color: #1e293b; font-size: 0.95rem;">${video.name}</div>
                        <div style="font-size: 0.8rem; color: #64748b;">${sizeMB} MB | ${new Date(video.uploadDate).toLocaleDateString()}</div>
                    </div>
                </div>
                <div style="display: flex; gap: 8px;">
                    <button onclick="viewVideo(${index})" class="btn-anzan-primary" style="padding: 0 15px; height: 36px; font-size: 0.85rem;">Play</button>
                    <button onclick="viewVideoWithDubEN(${index})" class="btn-anzan-secondary" style="padding: 0 15px; height: 36px; font-size: 0.85rem;">Dub EN</button>
                    <button onclick="viewVideoWithDubRO(${index})" class="btn-anzan-secondary" style="padding: 0 15px; height: 36px; font-size: 0.85rem;">Dub RO</button>
                    <button onclick="viewVideoWithDubJA(${index})" class="btn-anzan-secondary" style="padding: 0 15px; height: 36px; font-size: 0.85rem;">Dub JA</button>
                    <button onclick="deleteVideo(${index})" class="btn-anzan-secondary" style="padding: 0 15px; height: 36px; font-size: 0.85rem; border-color: #fee2e2; color: #ef4444 !important;">Delete</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}


// View video using an in-page modal
function viewVideo(index, initialLanguage = 'original') {
    const uploadedVideos = JSON.parse(localStorage.getItem('uploadedVideos') || '[]');
    const video = uploadedVideos[index];
    if (!video) return;

    const modal = document.createElement('div');
    modal.id = 'video-modal';
    modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.95); z-index: 10000; display: flex; flex-direction: column; font-family: "Outfit", sans-serif;';

    const header = document.createElement('div');
    header.style.cssText = 'padding: 15px 25px; background: rgba(0,0,0,0.7); display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1);';
    header.innerHTML = `
        <h2 style="margin: 0; font-size: 1.2rem; color: #fff; max-width: 50%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-shadow: 0 1px 3px rgba(0,0,0,0.5);">${video.name}</h2>
        <div style="display: flex; gap: 15px; align-items: center;">
            <div style="display: flex; align-items: center; gap: 8px;">
                <label style="color: #fff; font-size: 0.9rem;">Speed:</label>
                <select id="video-speed" style="padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); color: #fff; cursor: pointer; font-size: 0.9rem;">
                    <option value="0.5">0.5x</option>
                    <option value="0.75">0.75x</option>
                    <option value="1" selected>1x</option>
                    <option value="1.25">1.25x</option>
                    <option value="1.5">1.5x</option>
                    <option value="1.75">1.75x</option>
                    <option value="2">2x</option>
                </select>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
                <label style="color: #fff; font-size: 0.9rem;">Voice:</label>
                <select id="video-language" style="padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); color: #fff; cursor: pointer; font-size: 0.9rem;">
                    <option value="original">Original Audio</option>
                    <option value="en-US">English</option>
                    <option value="ro-RO">Romanian</option>
                    <option value="ja-JP">Japanese</option>
                </select>
            </div>
            <button id="btn-fullscreen-video" class="btn-anzan-secondary" style="background: transparent; border: 1px solid rgba(255,255,255,0.3); color: white; padding: 8px 15px; border-radius: 8px; cursor: pointer;">Fullscreen</button>
            <button id="btn-close-video" class="btn-anzan-secondary" style="background: transparent; border: 1px solid rgba(255,255,255,0.3); color: white; padding: 8px 15px; border-radius: 8px; cursor: pointer;">Close</button>
        </div>
    `;

    const content = document.createElement('div');
    content.id = 'video-content';
    content.style.cssText = 'flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 20px; position: relative;';
    content.innerHTML = `
        <div style="position: relative; max-width: 100%; max-height: 100%;">
            <video id="main-video-player" controls autoplay controlsList="nodownload" disablePictureInPicture style="max-width: 100%; max-height: calc(100vh - 200px); box-shadow: 0 10px 30px rgba(0,0,0,0.5); background: #000; outline: none; border-radius: 8px;">
                <source src="${video.data}" type="${video.type}">
                Your browser does not support the video tag.
            </video>
            <div id="subtitle-display" style="position: absolute; bottom: 60px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.8); color: white; padding: 12px 24px; border-radius: 8px; font-size: 1.1rem; text-align: center; max-width: 80%; display: none; backdrop-filter: blur(10px);"></div>
        </div>
    `;

    modal.appendChild(header);
    modal.appendChild(content);
    document.body.appendChild(modal);

    // Get video element
    const videoEl = content.querySelector('video');
    const subtitleDisplay = document.getElementById('subtitle-display');

    // Voice dubbing state
    let currentLanguage = 'original';
    let originalVolume = 1.0;
    let speechUtterance = null;
    let subtitleInterval = null;
    let videoAudioCtx = null;
    let videoAudioSource = null;
    let videoAudioGain = null;
    const videoBoostInVoiceMode = 2.3;

    function ensureVideoAudioBoost() {
        if (videoAudioCtx || !videoEl) return;
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        try {
            videoAudioCtx = new Ctx();
            videoAudioSource = videoAudioCtx.createMediaElementSource(videoEl);
            videoAudioGain = videoAudioCtx.createGain();
            videoAudioGain.gain.value = 1.0;
            videoAudioSource.connect(videoAudioGain);
            videoAudioGain.connect(videoAudioCtx.destination);
        } catch (err) {
            console.warn('Video boost unavailable:', err);
            videoAudioCtx = null;
            videoAudioSource = null;
            videoAudioGain = null;
        }
    }

    function setVideoAudioBoost(level) {
        ensureVideoAudioBoost();
        if (!videoAudioGain || !videoAudioCtx) return;
        const target = Math.min(3.0, Math.max(0.1, Number(level) || 1.0));
        try {
            if (videoAudioCtx.state === 'suspended') {
                videoAudioCtx.resume();
            }
            videoAudioGain.gain.setTargetAtTime(target, videoAudioCtx.currentTime, 0.03);
        } catch (err) {
            console.warn('Video boost update failed:', err);
        }
    }

    // Sample educational phrases for demonstration
    const educationalPhrases = [
        "Welcome to this educational video",
        "Let's learn about mental math",
        "Practice makes perfect",
        "Focus on the numbers",
        "Calculate step by step",
        "Great job learning",
        "Keep practicing daily",
        "Mathematics is fun"
    ];

    // Disable right click on the video content
    if (videoEl) {
        videoEl.oncontextmenu = (e) => e.preventDefault();
    }

    // Speed control
    document.getElementById('video-speed').addEventListener('change', function () {
        if (videoEl) {
            videoEl.playbackRate = parseFloat(this.value);
        }
    });

    // Language/Voice control - Subtitles with TTS
    const languageSelect = document.getElementById('video-language');

    languageSelect.addEventListener('change', function () {
        const selectedLang = this.value;
        currentLanguage = selectedLang;

        // Stop any ongoing speech
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }

        // Clear subtitle interval
        if (subtitleInterval) {
            clearInterval(subtitleInterval);
            subtitleInterval = null;
        }

        if (selectedLang === 'original') {
            // Hide subtitles and restore audio
            videoEl.volume = originalVolume;
            setVideoAudioBoost(1.0);
            subtitleDisplay.style.display = 'none';
        } else {
            // Show translated subtitles with voice
            originalVolume = videoEl.volume;
            videoEl.volume = 1.0; // Match pronunciation volume
            setVideoAudioBoost(videoBoostInVoiceMode);
            subtitleDisplay.style.display = 'block';

            // Translated educational phrases
            const translations = {
                'en-US': [
                    "Welcome to this educational video",
                    "Let's learn about mental math",
                    "Practice makes perfect",
                    "Focus on the numbers",
                    "Calculate step by step",
                    "Great job learning",
                    "Keep practicing daily",
                    "Mathematics is fun"
                ],
                'ro-RO': [
                    "Bine ati venit la acest videoclip educational",
                    "Sa invatam matematica mentala",
                    "Exersarea aduce rezultate",
                    "Concentreaza-te pe numere",
                    "Calculeaza pas cu pas",
                    "Inveti foarte bine",
                    "Continua sa exersezi zilnic",
                    "Matematica este distractiva"
                ],
                'ja-JP': [
                    "Kono kyoiku bideo e yokoso",
                    "Anzan o issho ni manabimasho",
                    "Keizoku wa chikara nari",
                    "Suuji ni shuuchuu shimasho",
                    "Ippo zutsu keisan shimasho",
                    "Yoku manande imasu",
                    "Mainichi renshuu wo tsuzukemasho",
                    "Suugaku wa tanoshii desu"
                ],
            };

            const phrases = translations[selectedLang] || translations['en-US'];

            // Show info message
            subtitleDisplay.textContent = 'Voice enabled in ' + this.options[this.selectedIndex].text;

            // Display subtitles
            let phraseIndex = 0;

            const showAndSpeakSubtitle = () => {
                if (phraseIndex >= phrases.length) phraseIndex = 0;
                subtitleDisplay.textContent = phrases[phraseIndex];

                if (window.SoundManager && SoundManager.play) {
                    SoundManager.play('click');
                }
                phraseIndex++;
            };

            // Show subtitles every 8 seconds
            showAndSpeakSubtitle(); // Show first subtitle immediately
            subtitleInterval = setInterval(showAndSpeakSubtitle, 8000);
        }
    });

    if (initialLanguage !== 'original' && languageSelect.querySelector(`option[value="${initialLanguage}"]`)) {
        languageSelect.value = initialLanguage;
        languageSelect.dispatchEvent(new Event('change'));
    }

    // Keep boosted audio active while the video is playing in voice mode
    videoEl.addEventListener('play', () => {
        if (currentLanguage !== 'original') {
            setVideoAudioBoost(videoBoostInVoiceMode);
        }
    });

    // Stop speech when video pauses (cleanup)
    videoEl.addEventListener('pause', () => {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
    });

    // Fullscreen control
    document.getElementById('btn-fullscreen-video').addEventListener('click', function () {
        const videoContainer = document.getElementById('video-content');
        if (videoContainer.requestFullscreen) {
            videoContainer.requestFullscreen();
        } else if (videoContainer.webkitRequestFullscreen) {
            videoContainer.webkitRequestFullscreen();
        } else if (videoContainer.msRequestFullscreen) {
            videoContainer.msRequestFullscreen();
        }
    });

        // Close button
    document.getElementById('btn-close-video').onclick = () => {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
        if (subtitleInterval) {
            clearInterval(subtitleInterval);
            subtitleInterval = null;
        }
        if (videoAudioCtx) {
            videoAudioCtx.close().catch(() => { });
            videoAudioCtx = null;
            videoAudioSource = null;
            videoAudioGain = null;
        }
        modal.remove();
    };

    // Close on ESC key
    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
            if (subtitleInterval) {
                clearInterval(subtitleInterval);
                subtitleInterval = null;
            }
            if (videoAudioCtx) {
                videoAudioCtx.close().catch(() => { });
                videoAudioCtx = null;
                videoAudioSource = null;
                videoAudioGain = null;
            }
            modal.remove();
            document.removeEventListener('keydown', escHandler);
        }
    });
}


// Delete video
function deleteVideo(index) {
    if (!confirm('Are you sure you want to delete this video?')) return;

    let uploadedVideos = JSON.parse(localStorage.getItem('uploadedVideos') || '[]');
    uploadedVideos.splice(index, 1);
    localStorage.setItem('uploadedVideos', JSON.stringify(uploadedVideos));
    loadUploadedVideos();
}

// Call this when the app initializes
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { void initializeUploads(); });
    document.addEventListener('DOMContentLoaded', () => { void initializeDubbedVideoUploads(); });
} else {
    setTimeout(() => {
        void initializeUploads();
        void initializeDubbedVideoUploads();
    }, 0);
}

// New helper to open video modal with dubbing preset (English)
function viewVideoWithDubEN(index) {
    viewVideo(index, 'en-US');
}

function viewVideoWithDubRO(index) {
    viewVideo(index, 'ro-RO');
}

function viewVideoWithDubJA(index) {
    viewVideo(index, 'ja-JP');
}

function ensureVideoStorageCardStyles() {
    if (document.getElementById('video-storage-card-styles')) return;

    const style = document.createElement('style');
    style.id = 'video-storage-card-styles';
    style.textContent = `
        .video-storage-card {
            --video-storage-accent: #0f67c6;
            --video-storage-accent-soft: rgba(15, 103, 198, 0.12);
            --video-storage-bg: linear-gradient(135deg, rgba(239, 246, 255, 0.94), rgba(255, 255, 255, 0.96));
            --video-storage-text: #12395f;
            --video-storage-muted: #5d7288;
            margin: 0 0 22px;
            padding: 18px 18px 16px;
            border-radius: 20px;
            border: 1px solid rgba(148, 163, 184, 0.18);
            background: var(--video-storage-bg);
            box-shadow: 0 18px 30px rgba(15, 42, 78, 0.08);
        }

        .video-storage-card__header {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 14px;
            margin-bottom: 14px;
        }

        .video-storage-card__eyebrow {
            margin: 0 0 6px;
            color: var(--video-storage-accent);
            font-size: 0.74rem;
            font-weight: 800;
            letter-spacing: 0.12em;
            text-transform: uppercase;
        }

        .video-storage-card__title {
            margin: 0;
            color: var(--video-storage-text);
            font-size: 1rem;
            line-height: 1.35;
        }

        .video-storage-card__badge {
            flex-shrink: 0;
            min-height: 32px;
            padding: 0 12px;
            border-radius: 999px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 255, 255, 0.72);
            border: 1px solid var(--video-storage-accent-soft);
            color: var(--video-storage-accent);
            font-size: 0.76rem;
            font-weight: 800;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            white-space: nowrap;
        }

        .video-storage-card__stats {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 12px;
            margin-bottom: 14px;
        }

        .video-storage-card__stat {
            padding: 14px 14px 12px;
            border-radius: 16px;
            background: rgba(255, 255, 255, 0.74);
            border: 1px solid rgba(255, 255, 255, 0.78);
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
        }

        .video-storage-card__stat-label {
            display: block;
            margin-bottom: 6px;
            color: var(--video-storage-muted);
            font-size: 0.74rem;
            font-weight: 700;
            letter-spacing: 0.04em;
            text-transform: uppercase;
        }

        .video-storage-card__stat-value {
            display: block;
            color: var(--video-storage-text);
            font-size: 1.05rem;
            font-weight: 800;
            letter-spacing: -0.01em;
        }

        .video-storage-card__meter {
            height: 12px;
            margin-bottom: 12px;
            border-radius: 999px;
            overflow: hidden;
            background: rgba(148, 163, 184, 0.16);
        }

        .video-storage-card__meter-fill {
            width: 0;
            height: 100%;
            border-radius: inherit;
            background: linear-gradient(90deg, var(--video-storage-accent) 0%, #14b8a6 100%);
            box-shadow: 0 10px 20px rgba(15, 103, 198, 0.18);
            transition: width 0.25s ease;
        }

        .video-storage-card__message {
            margin: 0;
            color: var(--video-storage-muted);
            font-size: 0.84rem;
            line-height: 1.6;
        }

        .video-storage-card__action {
            width: 100%;
            margin: 0 0 14px;
            min-height: 42px;
            padding: 0 16px;
            border: 0;
            border-radius: 999px;
            display: none;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, var(--video-storage-accent) 0%, #14b8a6 100%);
            color: #ffffff;
            font-size: 0.82rem;
            font-weight: 800;
            letter-spacing: 0.03em;
            cursor: pointer;
            box-shadow: 0 14px 24px rgba(15, 103, 198, 0.18);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .video-storage-card__action:hover {
            transform: translateY(-1px);
            box-shadow: 0 16px 26px rgba(15, 103, 198, 0.22);
        }

        body.video-storage-setup-lock {
            overflow: hidden !important;
        }

        .video-storage-setup {
            position: fixed;
            inset: 0;
            z-index: 2147483646;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
            background:
                radial-gradient(circle at top, rgba(20, 184, 166, 0.16), transparent 42%),
                linear-gradient(160deg, rgba(7, 23, 46, 0.82), rgba(15, 23, 42, 0.92));
            backdrop-filter: blur(18px);
        }

        .video-storage-setup[hidden] {
            display: none !important;
        }

        .video-storage-setup__panel {
            width: min(960px, 100%);
            max-height: min(88vh, 940px);
            overflow: auto;
            padding: clamp(24px, 4vw, 38px);
            border-radius: 32px;
            background: linear-gradient(145deg, rgba(252, 252, 255, 0.98), rgba(239, 246, 255, 0.94));
            border: 1px solid rgba(255, 255, 255, 0.74);
            box-shadow: 0 38px 90px rgba(15, 23, 42, 0.34);
            color: #0f2a4e;
        }

        .video-storage-setup__hero {
            display: grid;
            grid-template-columns: minmax(0, 1.2fr) minmax(260px, 0.8fr);
            gap: 22px;
            align-items: start;
            margin-bottom: 24px;
        }

        .video-storage-setup__eyebrow {
            margin: 0 0 10px;
            color: #0f67c6;
            font-size: 0.78rem;
            font-weight: 800;
            letter-spacing: 0.16em;
            text-transform: uppercase;
        }

        .video-storage-setup__title {
            margin: 0 0 12px;
            color: #102a43;
            font-size: clamp(1.9rem, 4vw, 2.7rem);
            line-height: 1.05;
            letter-spacing: -0.03em;
        }

        .video-storage-setup__lead,
        .video-storage-setup__copy,
        .video-storage-setup__note,
        .video-storage-setup__continue-copy {
            margin: 0;
            color: #4f647d;
            font-size: 0.96rem;
            line-height: 1.7;
        }

        .video-storage-setup__copy {
            margin-top: 12px;
        }

        .video-storage-setup__stats {
            display: grid;
            gap: 12px;
        }

        .video-storage-setup__stat {
            padding: 16px 18px;
            border-radius: 22px;
            background: rgba(255, 255, 255, 0.8);
            border: 1px solid rgba(148, 163, 184, 0.18);
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.82);
        }

        .video-storage-setup__stat-label {
            display: block;
            margin-bottom: 8px;
            color: #5d7288;
            font-size: 0.74rem;
            font-weight: 800;
            letter-spacing: 0.12em;
            text-transform: uppercase;
        }

        .video-storage-setup__stat-value {
            display: block;
            color: #102a43;
            font-size: 1.25rem;
            font-weight: 800;
            letter-spacing: -0.02em;
        }

        .video-storage-setup__actions {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
        }

        .video-storage-setup__actions--single {
            grid-template-columns: minmax(0, 1fr);
        }

        .video-storage-setup__choice {
            min-height: 220px;
            padding: 22px;
            border: 1px solid rgba(148, 163, 184, 0.2);
            border-radius: 26px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            text-align: left;
            cursor: pointer;
            background: rgba(255, 255, 255, 0.8);
            color: #102a43;
            box-shadow: 0 18px 34px rgba(15, 23, 42, 0.08);
            transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }

        .video-storage-setup__choice:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 24px 40px rgba(15, 23, 42, 0.14);
            border-color: rgba(15, 103, 198, 0.24);
        }

        .video-storage-setup__choice:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
        }

        .video-storage-setup__choice--primary {
            background: linear-gradient(135deg, #0f67c6 0%, #14b8a6 100%);
            color: #ffffff;
            border-color: rgba(15, 103, 198, 0.18);
        }

        .video-storage-setup__choice--secondary {
            background: linear-gradient(145deg, rgba(15, 23, 42, 0.04), rgba(255, 255, 255, 0.88));
        }

        .video-storage-setup__choice-label {
            display: inline-flex;
            width: fit-content;
            padding: 7px 12px;
            border-radius: 999px;
            background: rgba(15, 103, 198, 0.08);
            color: inherit;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.12em;
            text-transform: uppercase;
        }

        .video-storage-setup__choice--primary .video-storage-setup__choice-label {
            background: rgba(255, 255, 255, 0.18);
        }

        .video-storage-setup__choice-title {
            display: block;
            margin-top: auto;
            font-size: 1.16rem;
            font-weight: 800;
            letter-spacing: -0.02em;
        }

        .video-storage-setup__choice-copy {
            display: block;
            color: inherit;
            font-size: 0.94rem;
            line-height: 1.65;
            opacity: 0.92;
        }

        .video-storage-setup__footer {
            margin-top: 18px;
            padding-top: 18px;
            border-top: 1px solid rgba(148, 163, 184, 0.18);
        }

        .video-storage-setup__note {
            min-height: 26px;
        }

        .video-storage-setup__continue {
            margin-top: 18px;
            min-height: 48px;
            padding: 0 18px;
            border: 1px solid rgba(148, 163, 184, 0.24);
            border-radius: 999px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 255, 255, 0.88);
            color: #0f2a4e;
            font-size: 0.9rem;
            font-weight: 800;
            letter-spacing: 0.01em;
            cursor: pointer;
        }

        .video-storage-setup__continue-copy {
            margin-top: 10px;
            font-size: 0.86rem;
        }

        @media (max-width: 900px) {
            .video-storage-card__stats {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }

            .video-storage-setup__hero,
            .video-storage-setup__actions {
                grid-template-columns: 1fr;
            }
        }

        @media (max-width: 640px) {
            .video-storage-card {
                padding: 16px;
            }

            .video-storage-card__header {
                flex-direction: column;
                align-items: stretch;
            }

            .video-storage-card__badge {
                width: fit-content;
            }

            .video-storage-setup {
                padding: 14px;
            }

            .video-storage-setup__panel {
                border-radius: 24px;
                padding: 20px;
            }

            .video-storage-setup__choice {
                min-height: 0;
            }
        }
    `;

    document.head.appendChild(style);
}

function upgradeDubbedLecturePanel() {
    const dubbedList = document.getElementById('dubbed-videos-list');
    const panel = dubbedList?.parentElement;
    if (!panel || panel.dataset.upgradedDubbedPanel === 'true') return;

    panel.dataset.upgradedDubbedPanel = 'true';
    ensureVideoStorageCardStyles();
    panel.removeAttribute('style');
    panel.className = 'dubbed-lecture-panel';
    panel.innerHTML = `
        <div class="dubbed-lecture-header">
            <div class="dubbed-lecture-heading">
                <span class="dubbed-lecture-icon">ML</span>
                <div class="dubbed-lecture-copy">
                    <h3 data-i18n="Video Lectures (Multi-Language)">Video Lectures (Multi-Language)</h3>
                    <p data-i18n="Upload video lectures in multiple languages for better accessibility">Upload video lectures in multiple languages for better accessibility</p>
                </div>
            </div>
            <div class="dubbed-lecture-actions">
                <button type="button" class="dubbed-lecture-action dubbed-lecture-action--secondary" data-action="export-dubbed" data-i18n="Export Backup">Export Backup</button>
                <label for="import-dubbed-videos" class="dubbed-lecture-action dubbed-lecture-action--primary" data-i18n="Import Backup">Import Backup</label>
                <input type="file" id="import-dubbed-videos" class="hidden" accept=".json">
            </div>
        </div>
        <p class="dubbed-lecture-note" data-i18n="Videos are automatically saved to permanent storage and protected from deletion. Export Backup for external safety.">Videos are automatically saved to permanent storage and protected from deletion. Export Backup for external safety.</p>
        <div id="video-storage-status" class="video-storage-card" role="status" aria-live="polite">
            <div class="video-storage-card__header">
                <div class="video-storage-card__copy">
                    <p class="video-storage-card__eyebrow" data-i18n="Video Storage Overview">Video Storage Overview</p>
                    <h4 id="video-storage-heading" class="video-storage-card__title" data-i18n="Checking video storage...">Checking video storage...</h4>
                </div>
                <span id="video-storage-badge" class="video-storage-card__badge" data-i18n="Checking">Checking</span>
            </div>
            <button id="video-storage-action" class="video-storage-card__action" type="button"></button>
            <div class="video-storage-card__stats">
                <div class="video-storage-card__stat">
                    <span id="video-storage-total-label" class="video-storage-card__stat-label" data-i18n="Total Space">Total Space</span>
                    <strong id="video-storage-total" class="video-storage-card__stat-value">--</strong>
                </div>
                <div class="video-storage-card__stat">
                    <span id="video-storage-used-label" class="video-storage-card__stat-label" data-i18n="Used Space">Used Space</span>
                    <strong id="video-storage-used" class="video-storage-card__stat-value">--</strong>
                </div>
                <div class="video-storage-card__stat">
                    <span id="video-storage-free-label" class="video-storage-card__stat-label" data-i18n="Free Space">Free Space</span>
                    <strong id="video-storage-free" class="video-storage-card__stat-value">--</strong>
                </div>
                <div class="video-storage-card__stat">
                    <span id="video-storage-percent-label" class="video-storage-card__stat-label" data-i18n="Usage">Usage</span>
                    <strong id="video-storage-percent" class="video-storage-card__stat-value">--</strong>
                </div>
            </div>
            <div class="video-storage-card__meter" aria-hidden="true">
                <div id="video-storage-progress" class="video-storage-card__meter-fill"></div>
            </div>
            <p id="video-storage-message" class="video-storage-card__message" data-i18n="Checking video storage...">Checking video storage...</p>
        </div>
        <div class="dubbed-language-grid">
            <div class="dubbed-language-card dubbed-language-card--original">
                <span class="dubbed-language-chip" data-i18n="Original">Original</span>
                <div class="dubbed-language-token">HI</div>
                <h4 data-i18n="Hinglish">Hinglish</h4>
                <label for="upload-dubbed-hinglish" class="dubbed-upload-btn" data-i18n="Upload">Upload</label>
                <input type="file" id="upload-dubbed-hinglish" class="hidden" accept="video/*" data-lang="hinglish">
                <div id="dubbed-hinglish-status" class="dubbed-status"></div>
            </div>
            <div class="dubbed-language-card">
                <div class="dubbed-language-token">EN</div>
                <h4 data-i18n="English">English</h4>
                <label for="upload-dubbed-en" class="dubbed-upload-btn" data-i18n="Upload">Upload</label>
                <input type="file" id="upload-dubbed-en" class="hidden" accept="video/*" data-lang="en">
                <div id="dubbed-en-status" class="dubbed-status"></div>
            </div>
            <div class="dubbed-language-card">
                <div class="dubbed-language-token">RO</div>
                <h4 data-i18n="Romanian">Romanian</h4>
                <label for="upload-dubbed-ro" class="dubbed-upload-btn" data-i18n="Upload">Upload</label>
                <input type="file" id="upload-dubbed-ro" class="hidden" accept="video/*" data-lang="ro">
                <div id="dubbed-ro-status" class="dubbed-status"></div>
            </div>
            <div class="dubbed-language-card">
                <div class="dubbed-language-token">JA</div>
                <h4 data-i18n="Japanese">Japanese</h4>
                <label for="upload-dubbed-ja" class="dubbed-upload-btn" data-i18n="Upload">Upload</label>
                <input type="file" id="upload-dubbed-ja" class="hidden" accept="video/*" data-lang="ja">
                <div id="dubbed-ja-status" class="dubbed-status"></div>
            </div>
        </div>
        <div id="dubbed-videos-list" class="dubbed-videos-list"></div>
    `;

    const exportBtn = panel.querySelector('[data-action="export-dubbed"]');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportDubbedVideos);
    }

    const importInput = panel.querySelector('#import-dubbed-videos');
    if (importInput) {
        importInput.addEventListener('change', importDubbedVideos);
    }

    translateNodeTree(panel, window.currentLang || 'en');
}


// Initialize dubbed video upload handlers
function initializeDubbedVideoUploads() {
    const languages = ['hinglish', 'en', 'ro', 'ja'];
    upgradeDubbedLecturePanel();

    languages.forEach(lang => {
        const input = document.getElementById(`upload-dubbed-${lang}`);
        if (input) {
            input.addEventListener('change', (e) => handleDubbedVideoUpload(e, lang));
        }
    });

    loadDubbedVideos();
}

// Handle dubbed video upload
function handleDubbedVideoUpload(event, language) {
    const file = event.target.files[0];
    if (!file) return;

    const statusDiv = document.getElementById(`dubbed-${language}-status`);
    statusDiv.textContent = 'Uploading...';
    statusDiv.style.color = '#0f67c6';

    const reader = new FileReader();
    reader.onload = function (e) {
        const videoData = {
            name: file.name,
            type: file.type,
            size: file.size,
            data: e.target.result,
            language: language,
            uploadDate: new Date().toISOString()
        };

        // Get existing dubbed videos
        let dubbedVideos = JSON.parse(localStorage.getItem('dubbedVideos') || '[]');
        dubbedVideos.push(videoData);
        localStorage.setItem('dubbedVideos', JSON.stringify(dubbedVideos));

        statusDiv.textContent = 'Uploaded successfully';
        statusDiv.style.color = '#0f8a86';
        setTimeout(() => { statusDiv.textContent = ''; }, 3000);

        loadDubbedVideos();
        event.target.value = '';
    };

    reader.onerror = function () {
        statusDiv.textContent = 'Upload failed';
        statusDiv.style.color = '#ef4444';
        setTimeout(() => { statusDiv.textContent = ''; }, 3000);
    };

    reader.readAsDataURL(file);
}

// Load and display dubbed videos
function loadDubbedVideos() {
    const container = document.getElementById('dubbed-videos-list');
    if (!container) return;

    const dubbedVideos = JSON.parse(localStorage.getItem('dubbedVideos') || '[]');

    if (dubbedVideos.length === 0) {
        container.innerHTML = `
            <div class="dubbed-videos-empty">
                <div class="dubbed-videos-empty-mark">DUB</div>
                <p>${t('No dubbed videos uploaded yet')}</p>
            </div>`;
        return;
    }

    const langNames = {
        'hinglish': { name: t('Hinglish (Original)'), flag: 'HI', color: '#153d6d' },
        'en': { name: t('English (Dubbed)'), flag: 'EN', color: '#0f67c6' },
        'ro': { name: t('Romanian (Dubbed)'), flag: 'RO', color: '#0f8a86' },
        'ja': { name: t('Japanese (Dubbed)'), flag: 'JP', color: '#164e63' }
    };

    let html = '';

    dubbedVideos.forEach((video, index) => {
        const sizeMB = (video.size / (1024 * 1024)).toFixed(2);
        const lang = langNames[video.language] || { name: video.language, flag: 'VD', color: '#64748b' };

        html += `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px; background: linear-gradient(180deg, #ffffff 0%, #f7fbff 100%); border-radius: 16px; margin-bottom: 12px; border: 1px solid #d7e4f1; transition: all 0.2s; box-shadow: 0 10px 24px rgba(15,42,78,0.05);">
                <div style="flex: 1; display: flex; align-items: center; gap: 12px;">
                    <div style="width: 45px; height: 45px; background: ${lang.color}12; color: ${lang.color}; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 0.95rem; font-weight: 800; letter-spacing: 0.06em; border: 1px solid ${lang.color}26;">${lang.flag}</div>
                    <div>
                        <div style="font-weight: 600; color: #1e293b; font-size: 0.95rem;">${video.name}</div>
                        <div style="font-size: 0.8rem; color: #64748b; display: flex; align-items: center; gap: 8px; margin-top: 2px;">
                            <span style="background: ${lang.color}12; color: ${lang.color}; border: 1px solid ${lang.color}26; padding: 3px 9px; border-radius: 999px; font-size: 0.74rem; font-weight: 700;">${lang.name}</span>
                            <span>${sizeMB} MB</span>
                            <span>|</span>
                            <span>${new Date(video.uploadDate).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
                <div style="display: flex; gap: 8px;">
                    <button onclick="playDubbedVideo(${index})" class="btn-anzan-primary" style="padding: 8px 16px; font-size: 0.85rem; border-radius: 10px; background: linear-gradient(145deg, #0f67c6 0%, #0f8a86 100%); border: none; box-shadow: 0 10px 20px rgba(15, 103, 198, 0.16);">Play</button>
                    <button onclick="deleteDubbedVideo(${index})" class="btn-anzan-secondary" style="padding: 8px 16px; font-size: 0.85rem; border-radius: 10px; background: #fff7f7; color: #dc2626; border: 1px solid #fecaca;">Delete</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

// Play dubbed video
function playDubbedVideo(index) {
    const dubbedVideos = JSON.parse(localStorage.getItem('dubbedVideos') || '[]');
    const video = dubbedVideos[index];
    if (!video) return;

    const modal = document.createElement('div');
    modal.id = 'dubbed-video-modal';
    modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.95); z-index: 10000; display: flex; flex-direction: column;';

    const langNames = {
        'hinglish': t('Hinglish (Original)'),
        'en': t('English (Dubbed)'),
        'ro': t('Romanian (Dubbed)'),
        'ja': t('Japanese (Dubbed)')
    };

    const header = document.createElement('div');
    header.style.cssText = 'padding: 15px 25px; background: rgba(0,0,0,0.7); display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1);';
    header.innerHTML = `
        <h2 style="margin: 0; font-size: 1.2rem; color: #fff;">${video.name} (${langNames[video.language]})</h2>
        <div style="display: flex; gap: 15px; align-items: center;">
            <div style="display: flex; align-items: center; gap: 8px;">
                <label style="color: #fff; font-size: 0.9rem;">Speed:</label>
                <select id="dubbed-video-speed" style="padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); color: #fff; cursor: pointer; font-size: 0.9rem;">
                    <option value="0.25">0.25x</option>
                    <option value="0.5">0.5x</option>
                    <option value="0.75">0.75x</option>
                    <option value="1" selected>1x</option>
                    <option value="1.25">1.25x</option>
                    <option value="1.5">1.5x</option>
                    <option value="1.75">1.75x</option>
                    <option value="2">2x</option>
                    <option value="2.5">2.5x</option>
                    <option value="3">3x</option>
                </select>
            </div>
            <button id="dubbed-fullscreen-btn" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.3); color: #fff; padding: 8px 16px; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.2s; display: flex; align-items: center; gap: 6px;">Fullscreen</button>
            <button onclick="this.closest('#dubbed-video-modal').remove()" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.3); color: #fff; padding: 8px 16px; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.2s;">Close</button>
        </div>
    `;

    const videoContainer = document.createElement('div');
    videoContainer.style.cssText = 'flex: 1; display: flex; align-items: center; justify-content: center; padding: 20px;';
    videoContainer.innerHTML = `
        <video id="dubbed-video-player" controls autoplay style="max-width: 100%; max-height: 100%; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.5);">
            <source src="${video.data}" type="${video.type}">
            Your browser does not support the video tag.
        </video>
    `;

    modal.appendChild(header);
    modal.appendChild(videoContainer);
    document.body.appendChild(modal);

    // Get video element
    const videoElement = document.getElementById('dubbed-video-player');
    const speedSelect = document.getElementById('dubbed-video-speed');
    const fullscreenBtn = document.getElementById('dubbed-fullscreen-btn');

    // Speed control
    speedSelect.addEventListener('change', function () {
        videoElement.playbackRate = parseFloat(this.value);
    });

    // Fullscreen control
    fullscreenBtn.addEventListener('click', function () {
        if (videoElement.requestFullscreen) {
            videoElement.requestFullscreen();
        } else if (videoElement.webkitRequestFullscreen) {
            videoElement.webkitRequestFullscreen();
        } else if (videoElement.msRequestFullscreen) {
            videoElement.msRequestFullscreen();
        }
    });

    // Update fullscreen button text when entering/exiting fullscreen
    document.addEventListener('fullscreenchange', updateFullscreenButton);
    document.addEventListener('webkitfullscreenchange', updateFullscreenButton);

    function updateFullscreenButton() {
        const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement;
        if (fullscreenBtn) {
            fullscreenBtn.innerHTML = isFullscreen
                ? 'Exit Fullscreen'
                : 'Fullscreen';
        }
    }
}

// Delete dubbed video
function deleteDubbedVideo(index) {
    // Add extra confirmation to prevent accidental deletion
    const dubbedVideos = JSON.parse(localStorage.getItem('dubbedVideos') || '[]');
    const video = dubbedVideos[index];

    if (!confirm(`Are you sure you want to delete "${video.name}" (${video.language})?\n\nThis action cannot be undone!`)) return;

    // Second confirmation for safety
    if (!confirm('FINAL WARNING: This will permanently delete the video. Continue?')) return;

    dubbedVideos.splice(index, 1);
    localStorage.setItem('dubbedVideos', JSON.stringify(dubbedVideos));

    // Create backup in a separate storage key
    const backup = JSON.parse(localStorage.getItem('dubbedVideosBackup') || '[]');
    backup.push({
        ...video,
        deletedAt: new Date().toISOString()
    });
    localStorage.setItem('dubbedVideosBackup', JSON.stringify(backup));

    loadDubbedVideos();
    alert('Video deleted. A backup has been saved.');
}

// Prevent accidental clearing of localStorage
(function protectDubbedVideos() {
    if (typeof Storage === 'undefined' || !Storage.prototype || typeof Storage.prototype.clear !== 'function') {
        return;
    }

    if (Storage.prototype.__gsaDubbedVideoGuardInstalled) {
        return;
    }

    // Store original clear function
    const originalClear = Storage.prototype.clear;
    Storage.prototype.__gsaDubbedVideoGuardInstalled = true;

    // Override clear to preserve dubbed videos
    Storage.prototype.clear = function () {
        const dubbedVideos = localStorage.getItem('dubbedVideos');
        const dubbedVideosBackup = localStorage.getItem('dubbedVideosBackup');

        // Call original clear
        originalClear.call(this);

        // Restore dubbed videos
        if (dubbedVideos) {
            localStorage.setItem('dubbedVideos', dubbedVideos);
        }
        if (dubbedVideosBackup) {
            localStorage.setItem('dubbedVideosBackup', dubbedVideosBackup);
        }
    };
})();

// Export dubbed videos to file
function exportDubbedVideos() {
    const dubbedVideos = JSON.parse(localStorage.getItem('dubbedVideos') || '[]');

    if (dubbedVideos.length === 0) {
        alert('No dubbed videos to export.');
        return;
    }

    const dataStr = JSON.stringify(dubbedVideos, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `dubbed-videos-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();

    URL.revokeObjectURL(url);
    alert('Dubbed videos exported successfully!');
}

// Import dubbed videos from file
function importDubbedVideos(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const importedVideos = JSON.parse(e.target.result);

            if (!Array.isArray(importedVideos)) {
                alert('Invalid backup file format.');
                return;
            }

            const existingVideos = JSON.parse(localStorage.getItem('dubbedVideos') || '[]');
            const mergedVideos = [...existingVideos, ...importedVideos];

            localStorage.setItem('dubbedVideos', JSON.stringify(mergedVideos));
            loadDubbedVideos();

            alert(`Successfully imported ${importedVideos.length} videos!`);
        } catch (error) {
            alert('Error importing videos: ' + error.message);
        }
    };

    reader.readAsText(file);
    event.target.value = '';
}

// Automatic persistent storage using IndexedDB
const DubbedVideoDB = {
    dbName: 'GSADubbedVideos',
    storeName: 'videos',
    version: 1,

    // Initialize IndexedDB
    init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(this.storeName)) {
                    db.createObjectStore(this.storeName, { keyPath: 'id', autoIncrement: true });
                }
            };
        });
    },

    // Save all videos to IndexedDB automatically
    async saveAll(videos) {
        try {
            const db = await this.init();
            const transaction = db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);

            // Clear existing and save new
            store.clear();
            videos.forEach(video => {
                store.add({
                    ...video,
                    savedAt: new Date().toISOString()
                });
            });

            return new Promise((resolve, reject) => {
                transaction.oncomplete = () => resolve();
                transaction.onerror = () => reject(transaction.error);
            });
        } catch (error) {
            console.error('IndexedDB save error:', error);
        }
    },

    // Load all videos from IndexedDB
    async loadAll() {
        try {
            const db = await this.init();
            const transaction = db.transaction([this.storeName], 'readonly');
            const store = transaction.objectStore(this.storeName);
            const request = store.getAll();

            return new Promise((resolve, reject) => {
                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            });
        } catch (error) {
            console.error('IndexedDB load error:', error);
            return [];
        }
    },

    // Restore from IndexedDB if localStorage is empty
    async restoreIfNeeded() {
        const localVideos = JSON.parse(localStorage.getItem('dubbedVideos') || '[]');

        if (localVideos.length === 0) {
            const dbVideos = await this.loadAll();
            if (dbVideos.length > 0) {
                localStorage.setItem('dubbedVideos', JSON.stringify(dbVideos));
                console.log(`Restored ${dbVideos.length} videos from IndexedDB`);
                return true;
            }
        }
        return false;
    }
};

// Legacy auto-save hooks retired: IndexedDB is now the primary video store.

function createVideoRecordId(prefix = 'video') {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        return `${prefix}_${window.crypto.randomUUID()}`;
    }
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error || new Error('Failed to read blob.'));
        reader.readAsDataURL(blob);
    });
}

function dataUrlToBlob(dataUrl, fallbackType = 'video/mp4') {
    const value = String(dataUrl || '');
    const parts = value.split(',');
    if (parts.length < 2) return null;

    const mimeMatch = /^data:([^;]+);base64$/i.exec(parts[0]);
    const mimeType = mimeMatch?.[1] || fallbackType;
    const binary = atob(parts[1]);
    const bytes = new Uint8Array(binary.length);

    for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
    }

    return new Blob([bytes], { type: mimeType });
}

function normalizeVideoRecord(record, { prefix = 'video', forceNewId = false } = {}) {
    if (!record || typeof record !== 'object') return null;

    const normalized = { ...record };
    normalized.id = forceNewId ? createVideoRecordId(prefix) : (normalized.id || createVideoRecordId(prefix));
    normalized.name = String(normalized.name || 'Untitled video');
    normalized.uploadDate = normalized.uploadDate || new Date().toISOString();

    if (!(normalized.blob instanceof Blob) && typeof normalized.data === 'string' && normalized.data.startsWith('data:')) {
        try {
            normalized.blob = dataUrlToBlob(normalized.data, normalized.type || 'video/mp4');
        } catch (error) {
            console.warn('Failed to convert legacy video data to Blob:', error);
        }
    }

    if (normalized.blob instanceof Blob) {
        normalized.type = normalized.type || normalized.blob.type || 'video/mp4';
        normalized.size = Number(normalized.size) || normalized.blob.size || 0;
        delete normalized.data;
    } else {
        normalized.type = normalized.type || 'video/mp4';
        normalized.size = Number(normalized.size) || 0;
    }

    return normalized;
}

async function getVideoPlaybackSource(video) {
    if (video?.blob instanceof Blob) {
        const src = URL.createObjectURL(video.blob);
        return {
            src,
            cleanup() {
                URL.revokeObjectURL(src);
            }
        };
    }

    if (typeof video?.data === 'string' && video.data) {
        return { src: video.data, cleanup() { } };
    }

    if (video?.fileHandle && typeof video.fileHandle.getFile === 'function') {
        try {
            const file = await video.fileHandle.getFile();
            const src = URL.createObjectURL(file);
            return {
                src,
                cleanup() {
                    URL.revokeObjectURL(src);
                }
            };
        } catch (error) {
            console.warn('Unable to read stored video file handle:', error);
        }
    }

    return { src: '', cleanup() { } };
}

function isStorageQuotaError(error) {
    if (!error) return false;
    return error.name === 'QuotaExceededError' || /quota|storage|space/i.test(String(error.message || ''));
}

const IndexedVideoLibrary = {
    dbName: 'GSADubbedVideos',
    version: 3,
    stores: {
        dubbed: 'videos',
        uploaded: 'uploadedVideos',
        dubbedBackup: 'dubbedVideoBackups',
        config: 'videoStorageConfig'
    },
    legacyKeys: {
        dubbed: 'dubbedVideos',
        uploaded: 'uploadedVideos',
        dubbedBackup: 'dubbedVideosBackup'
    },
    dbPromise: null,
    migrationPromise: null,

    init() {
        if (this.dbPromise) return this.dbPromise;
        if (typeof indexedDB === 'undefined') {
            return Promise.reject(new Error('IndexedDB is not available in this browser.'));
        }

        this.dbPromise = new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);

            request.onerror = () => reject(request.error || new Error('IndexedDB unavailable.'));
            request.onsuccess = () => resolve(request.result);
            request.onupgradeneeded = (event) => {
                const db = event.target.result;

                if (!db.objectStoreNames.contains(this.stores.dubbed)) {
                    db.createObjectStore(this.stores.dubbed, { keyPath: 'id', autoIncrement: true });
                }
                if (!db.objectStoreNames.contains(this.stores.uploaded)) {
                    db.createObjectStore(this.stores.uploaded, { keyPath: 'id', autoIncrement: true });
                }
                if (!db.objectStoreNames.contains(this.stores.dubbedBackup)) {
                    db.createObjectStore(this.stores.dubbedBackup, { keyPath: 'id', autoIncrement: true });
                }
                if (!db.objectStoreNames.contains(this.stores.config)) {
                    db.createObjectStore(this.stores.config, { keyPath: 'id' });
                }
            };
        });

        return this.dbPromise;
    },

    async get(storeName, id) {
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([storeName], 'readonly');
            const request = transaction.objectStore(storeName).get(id);
            request.onsuccess = () => resolve(request.result ? { ...request.result } : null);
            request.onerror = () => reject(request.error || new Error('Failed to read video store record.'));
        });
    },

    async getAll(storeName) {
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([storeName], 'readonly');
            const request = transaction.objectStore(storeName).getAll();
            request.onsuccess = () => resolve((request.result || []).map(item => ({ ...item })));
            request.onerror = () => reject(request.error || new Error('Failed to read video store.'));
        });
    },

    async putMany(storeName, records) {
        if (!records.length) return;
        const db = await this.init();
        await new Promise((resolve, reject) => {
            const transaction = db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            records.forEach(record => store.put(record));
            transaction.oncomplete = () => resolve();
            transaction.onerror = () => reject(transaction.error || new Error('Failed to write video store.'));
            transaction.onabort = () => reject(transaction.error || new Error('Video store write aborted.'));
        });
    },

    async put(storeName, record) {
        await this.putMany(storeName, [record]);
    },

    async remove(storeName, id) {
        const db = await this.init();
        await new Promise((resolve, reject) => {
            const transaction = db.transaction([storeName], 'readwrite');
            transaction.objectStore(storeName).delete(id);
            transaction.oncomplete = () => resolve();
            transaction.onerror = () => reject(transaction.error || new Error('Failed to delete video.'));
            transaction.onabort = () => reject(transaction.error || new Error('Video delete aborted.'));
        });
    },

    async migrateLegacyLocalStorage() {
        if (this.migrationPromise) return this.migrationPromise;

        this.migrationPromise = (async () => {
        const migrations = [
            { key: this.legacyKeys.uploaded, store: this.stores.uploaded, prefix: 'uploaded' },
            { key: this.legacyKeys.dubbed, store: this.stores.dubbed, prefix: 'dubbed' },
            { key: this.legacyKeys.dubbedBackup, store: this.stores.dubbedBackup, prefix: 'dubbed_backup' }
        ];

        for (const migration of migrations) {
            const raw = localStorage.getItem(migration.key);
            if (!raw) continue;

            try {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length) {
                    const normalized = parsed
                        .map(item => normalizeVideoRecord(item, { prefix: migration.prefix }))
                        .filter(Boolean);

                    if (normalized.length) {
                        await this.putMany(migration.store, normalized);
                    }
                }
            } catch (error) {
                console.warn(`Legacy video migration failed for ${migration.key}:`, error);
            }

            localStorage.removeItem(migration.key);
        }
        })();

        return this.migrationPromise;
    },

    async listUploadedVideos() {
        return this.getAll(this.stores.uploaded);
    },

    async listDubbedVideos() {
        return this.getAll(this.stores.dubbed);
    },

    async addUploadedVideo(record) {
        await this.put(this.stores.uploaded, record);
    },

    async addDubbedVideo(record) {
        await this.put(this.stores.dubbed, record);
    },

    async addDubbedBackup(record) {
        await this.put(this.stores.dubbedBackup, record);
    },

    async deleteUploadedVideo(id) {
        await this.remove(this.stores.uploaded, id);
    },

    async deleteDubbedVideo(id) {
        await this.remove(this.stores.dubbed, id);
    },

    async estimate() {
        if (navigator.storage && typeof navigator.storage.estimate === 'function') {
            return navigator.storage.estimate();
        }
        return null;
    },

    async persist() {
        if (navigator.storage && typeof navigator.storage.persist === 'function') {
            try {
                return await navigator.storage.persist();
            } catch (error) {
                return false;
            }
        }
        return false;
    }
};

async function initializeUploads() {
    const videoInput = document.getElementById('upload-video-input');

    if (videoInput && !videoInput.dataset.videoBound) {
        videoInput.dataset.videoBound = 'true';
        videoInput.addEventListener('change', handleVideoUpload);
    }

    try {
        await IndexedVideoLibrary.migrateLegacyLocalStorage();
        await loadUploadedVideos();
    } catch (error) {
        console.error('Failed to initialize uploaded video storage:', error);
    }
}

async function handleVideoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const statusDiv = document.getElementById('video-upload-status');
    if (statusDiv) statusDiv.textContent = 'Uploading...';

    try {
        const videoData = normalizeVideoRecord({
            id: createVideoRecordId('uploaded'),
            name: file.name,
            type: file.type || 'video/mp4',
            size: file.size,
            blob: file,
            uploadDate: new Date().toISOString()
        }, { prefix: 'uploaded' });

        await IndexedVideoLibrary.addUploadedVideo(videoData);

        if (statusDiv) {
            statusDiv.textContent = `${file.name} uploaded successfully`;
            setTimeout(() => { statusDiv.textContent = ''; }, 3000);
        }

        await loadUploadedVideos();
    } catch (error) {
        console.error('Video upload failed:', error);
        if (statusDiv) {
            statusDiv.textContent = isStorageQuotaError(error)
                ? 'Upload failed: browser storage is full'
                : 'Upload failed';
            setTimeout(() => { statusDiv.textContent = ''; }, 4000);
        }
    } finally {
        event.target.value = '';
    }
}

async function loadUploadedVideos() {
    const container = document.getElementById('videos-container');
    if (!container) return;

    const uploadedVideos = await IndexedVideoLibrary.listUploadedVideos();

    if (uploadedVideos.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: #94a3b8;">
                <div style="font-size: 1.5rem; margin-bottom: 10px; font-weight: 800; letter-spacing: 0.08em;">VID</div>
                <p style="font-size: 0.95rem;">No videos uploaded yet</p>
            </div>`;
        return;
    }

    let html = '';
    uploadedVideos.forEach((video, index) => {
        const sizeMB = (Number(video.size || 0) / (1024 * 1024)).toFixed(2);
        html += `
             <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: white; border-radius: 12px; margin-bottom: 10px; border: 1px solid #e2e8f0; transition: all 0.2s hover; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
                <div style="flex: 1; display: flex; align-items: center; gap: 12px;">
                    <div style="width: 40px; height: 40px; background: #fef2f2; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #ef4444; font-weight: bold;">MP4</div>
                    <div>
                        <div style="font-weight: 600; color: #1e293b; font-size: 0.95rem;">${video.name}</div>
                        <div style="font-size: 0.8rem; color: #64748b;">${sizeMB} MB | ${new Date(video.uploadDate).toLocaleDateString()}</div>
                    </div>
                </div>
                <div style="display: flex; gap: 8px;">
                    <button onclick="viewVideo(${index})" class="btn-anzan-primary" style="padding: 0 15px; height: 36px; font-size: 0.85rem;">Play</button>
                    <button onclick="viewVideoWithDubEN(${index})" class="btn-anzan-secondary" style="padding: 0 15px; height: 36px; font-size: 0.85rem;">Dub EN</button>
                    <button onclick="viewVideoWithDubRO(${index})" class="btn-anzan-secondary" style="padding: 0 15px; height: 36px; font-size: 0.85rem;">Dub RO</button>
                    <button onclick="viewVideoWithDubJA(${index})" class="btn-anzan-secondary" style="padding: 0 15px; height: 36px; font-size: 0.85rem;">Dub JA</button>
                    <button onclick="deleteVideo(${index})" class="btn-anzan-secondary" style="padding: 0 15px; height: 36px; font-size: 0.85rem; border-color: #fee2e2; color: #ef4444 !important;">Delete</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

async function deleteVideo(index) {
    if (!confirm('Are you sure you want to delete this video?')) return;

    const uploadedVideos = await IndexedVideoLibrary.listUploadedVideos();
    const video = uploadedVideos[index];
    if (!video) return;

    await IndexedVideoLibrary.deleteUploadedVideo(video.id);
    await loadUploadedVideos();
}

async function viewVideo(index, initialLanguage = 'original') {
    const uploadedVideos = await IndexedVideoLibrary.listUploadedVideos();
    const video = uploadedVideos[index];
    if (!video) return;

    const playback = await getVideoPlaybackSource(video);
    if (!playback.src) {
        alert('Unable to open this video.');
        return;
    }

    const modal = document.createElement('div');
    modal.id = 'video-modal';
    modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.95); z-index: 10000; display: flex; flex-direction: column; font-family: "Outfit", sans-serif;';

    const header = document.createElement('div');
    header.style.cssText = 'padding: 15px 25px; background: rgba(0,0,0,0.7); display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1);';
    header.innerHTML = `
        <h2 style="margin: 0; font-size: 1.2rem; color: #fff; max-width: 50%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-shadow: 0 1px 3px rgba(0,0,0,0.5);">${video.name}</h2>
        <div style="display: flex; gap: 15px; align-items: center;">
            <div style="display: flex; align-items: center; gap: 8px;">
                <label style="color: #fff; font-size: 0.9rem;">Speed:</label>
                <select id="video-speed" style="padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); color: #fff; cursor: pointer; font-size: 0.9rem;">
                    <option value="0.5">0.5x</option>
                    <option value="0.75">0.75x</option>
                    <option value="1" selected>1x</option>
                    <option value="1.25">1.25x</option>
                    <option value="1.5">1.5x</option>
                    <option value="1.75">1.75x</option>
                    <option value="2">2x</option>
                </select>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
                <label style="color: #fff; font-size: 0.9rem;">Voice:</label>
                <select id="video-language" style="padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); color: #fff; cursor: pointer; font-size: 0.9rem;">
                    <option value="original">Original Audio</option>
                    <option value="en-US">English</option>
                    <option value="ro-RO">Romanian</option>
                    <option value="ja-JP">Japanese</option>
                </select>
            </div>
            <button id="btn-fullscreen-video" class="btn-anzan-secondary" style="background: transparent; border: 1px solid rgba(255,255,255,0.3); color: white; padding: 8px 15px; border-radius: 8px; cursor: pointer;">Fullscreen</button>
            <button id="btn-close-video" class="btn-anzan-secondary" style="background: transparent; border: 1px solid rgba(255,255,255,0.3); color: white; padding: 8px 15px; border-radius: 8px; cursor: pointer;">Close</button>
        </div>
    `;

    const content = document.createElement('div');
    content.id = 'video-content';
    content.style.cssText = 'flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 20px; position: relative;';
    content.innerHTML = `
        <div style="position: relative; max-width: 100%; max-height: 100%;">
            <video id="main-video-player" controls autoplay controlsList="nodownload" disablePictureInPicture style="max-width: 100%; max-height: calc(100vh - 200px); box-shadow: 0 10px 30px rgba(0,0,0,0.5); background: #000; outline: none; border-radius: 8px;">
                <source src="${playback.src}" type="${video.type}">
                Your browser does not support the video tag.
            </video>
            <div id="subtitle-display" style="position: absolute; bottom: 60px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.8); color: white; padding: 12px 24px; border-radius: 8px; font-size: 1.1rem; text-align: center; max-width: 80%; display: none; backdrop-filter: blur(10px);"></div>
        </div>
    `;

    modal.appendChild(header);
    modal.appendChild(content);
    document.body.appendChild(modal);

    const videoEl = content.querySelector('video');
    const subtitleDisplay = document.getElementById('subtitle-display');
    let currentLanguage = 'original';
    let originalVolume = 1.0;
    let subtitleInterval = null;
    let videoAudioCtx = null;
    let videoAudioSource = null;
    let videoAudioGain = null;
    const videoBoostInVoiceMode = 2.3;

    function ensureVideoAudioBoost() {
        if (videoAudioCtx || !videoEl) return;
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        try {
            videoAudioCtx = new Ctx();
            videoAudioSource = videoAudioCtx.createMediaElementSource(videoEl);
            videoAudioGain = videoAudioCtx.createGain();
            videoAudioGain.gain.value = 1.0;
            videoAudioSource.connect(videoAudioGain);
            videoAudioGain.connect(videoAudioCtx.destination);
        } catch (err) {
            console.warn('Video boost unavailable:', err);
            videoAudioCtx = null;
            videoAudioSource = null;
            videoAudioGain = null;
        }
    }

    function setVideoAudioBoost(level) {
        ensureVideoAudioBoost();
        if (!videoAudioGain || !videoAudioCtx) return;
        const target = Math.min(3.0, Math.max(0.1, Number(level) || 1.0));
        try {
            if (videoAudioCtx.state === 'suspended') {
                videoAudioCtx.resume();
            }
            videoAudioGain.gain.setTargetAtTime(target, videoAudioCtx.currentTime, 0.03);
        } catch (err) {
            console.warn('Video boost update failed:', err);
        }
    }

    if (videoEl) {
        videoEl.oncontextmenu = (e) => e.preventDefault();
    }

    document.getElementById('video-speed').addEventListener('change', function () {
        if (videoEl) {
            videoEl.playbackRate = parseFloat(this.value);
        }
    });

    const languageSelect = document.getElementById('video-language');
    languageSelect.addEventListener('change', function () {
        const selectedLang = this.value;
        currentLanguage = selectedLang;

        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }

        if (subtitleInterval) {
            clearInterval(subtitleInterval);
            subtitleInterval = null;
        }

        if (selectedLang === 'original') {
            videoEl.volume = originalVolume;
            setVideoAudioBoost(1.0);
            subtitleDisplay.style.display = 'none';
        } else {
            originalVolume = videoEl.volume;
            videoEl.volume = 1.0;
            setVideoAudioBoost(videoBoostInVoiceMode);
            subtitleDisplay.style.display = 'block';

            const translations = {
                'en-US': [
                    "Welcome to this educational video",
                    "Let's learn about mental math",
                    "Practice makes perfect",
                    "Focus on the numbers",
                    "Calculate step by step",
                    "Great job learning",
                    "Keep practicing daily",
                    "Mathematics is fun"
                ],
                'ro-RO': [
                    "Bine ati venit la acest videoclip educational",
                    "Sa invatam matematica mentala",
                    "Exersarea aduce rezultate",
                    "Concentreaza-te pe numere",
                    "Calculeaza pas cu pas",
                    "Inveti foarte bine",
                    "Continua sa exersezi zilnic",
                    "Matematica este distractiva"
                ],
                'ja-JP': [
                    "Kono kyoiku bideo e yokoso",
                    "Anzan o issho ni manabimasho",
                    "Keizoku wa chikara nari",
                    "Suuji ni shuuchuu shimasho",
                    "Ippo zutsu keisan shimasho",
                    "Yoku manande imasu",
                    "Mainichi renshuu wo tsuzukemasho",
                    "Suugaku wa tanoshii desu"
                ]
            };

            const phrases = translations[selectedLang] || translations['en-US'];
            subtitleDisplay.textContent = 'Voice enabled in ' + this.options[this.selectedIndex].text;
            let phraseIndex = 0;

            const showAndSpeakSubtitle = () => {
                if (phraseIndex >= phrases.length) phraseIndex = 0;
                subtitleDisplay.textContent = phrases[phraseIndex];

                if (window.SoundManager && SoundManager.play) {
                    SoundManager.play('click');
                }
                phraseIndex += 1;
            };

            showAndSpeakSubtitle();
            subtitleInterval = setInterval(showAndSpeakSubtitle, 8000);
        }
    });

    if (initialLanguage !== 'original' && languageSelect.querySelector(`option[value="${initialLanguage}"]`)) {
        languageSelect.value = initialLanguage;
        languageSelect.dispatchEvent(new Event('change'));
    }

    videoEl.addEventListener('play', () => {
        if (currentLanguage !== 'original') {
            setVideoAudioBoost(videoBoostInVoiceMode);
        }
    });

    videoEl.addEventListener('pause', () => {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
    });

    document.getElementById('btn-fullscreen-video').addEventListener('click', function () {
        const videoContainer = document.getElementById('video-content');
        if (videoContainer.requestFullscreen) {
            videoContainer.requestFullscreen();
        } else if (videoContainer.webkitRequestFullscreen) {
            videoContainer.webkitRequestFullscreen();
        } else if (videoContainer.msRequestFullscreen) {
            videoContainer.msRequestFullscreen();
        }
    });

    const closeVideoModal = () => {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
        if (subtitleInterval) {
            clearInterval(subtitleInterval);
            subtitleInterval = null;
        }
        if (videoAudioCtx) {
            videoAudioCtx.close().catch(() => { });
            videoAudioCtx = null;
            videoAudioSource = null;
            videoAudioGain = null;
        }
        playback.cleanup();
        modal.remove();
    };

    document.getElementById('btn-close-video').onclick = closeVideoModal;

    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            closeVideoModal();
            document.removeEventListener('keydown', escHandler);
        }
    });
}

async function initializeDubbedVideoUploads() {
    const languages = ['hinglish', 'en', 'ro', 'ja'];
    upgradeDubbedLecturePanel();

    languages.forEach(lang => {
        const input = document.getElementById(`upload-dubbed-${lang}`);
        if (input && !input.dataset.videoBound) {
            input.dataset.videoBound = 'true';
            input.addEventListener('change', (e) => handleDubbedVideoUpload(e, lang));
        }
    });

    try {
        await IndexedVideoLibrary.migrateLegacyLocalStorage();
        await loadDubbedVideos();
    } catch (error) {
        console.error('Failed to initialize dubbed video storage:', error);
    }
}

async function handleDubbedVideoUpload(event, language) {
    const file = event.target.files[0];
    if (!file) return;

    const statusDiv = document.getElementById(`dubbed-${language}-status`);
    if (statusDiv) {
        statusDiv.textContent = 'Uploading...';
        statusDiv.style.color = '#0f67c6';
    }

    try {
        const videoData = normalizeVideoRecord({
            id: createVideoRecordId(`dubbed_${language}`),
            name: file.name,
            type: file.type || 'video/mp4',
            size: file.size,
            blob: file,
            language,
            uploadDate: new Date().toISOString()
        }, { prefix: `dubbed_${language}` });

        await IndexedVideoLibrary.addDubbedVideo(videoData);

        if (statusDiv) {
            statusDiv.textContent = 'Uploaded successfully';
            statusDiv.style.color = '#0f8a86';
            setTimeout(() => { statusDiv.textContent = ''; }, 3000);
        }

        await loadDubbedVideos();
    } catch (error) {
        console.error('Dubbed video upload failed:', error);
        if (statusDiv) {
            statusDiv.textContent = isStorageQuotaError(error)
                ? 'Upload failed: browser storage is full'
                : 'Upload failed';
            statusDiv.style.color = '#ef4444';
            setTimeout(() => { statusDiv.textContent = ''; }, 4000);
        }
    } finally {
        event.target.value = '';
    }
}

async function loadDubbedVideos() {
    const container = document.getElementById('dubbed-videos-list');
    if (!container) return;

    const dubbedVideos = await IndexedVideoLibrary.listDubbedVideos();

    if (dubbedVideos.length === 0) {
        container.innerHTML = `
            <div class="dubbed-videos-empty">
                <div class="dubbed-videos-empty-mark">DUB</div>
                <p>${t('No dubbed videos uploaded yet')}</p>
            </div>`;
        return;
    }

    const langNames = {
        'hinglish': { name: t('Hinglish (Original)'), flag: 'HI', color: '#153d6d' },
        'en': { name: t('English (Dubbed)'), flag: 'EN', color: '#0f67c6' },
        'ro': { name: t('Romanian (Dubbed)'), flag: 'RO', color: '#0f8a86' },
        'ja': { name: t('Japanese (Dubbed)'), flag: 'JP', color: '#164e63' }
    };

    let html = '';

    dubbedVideos.forEach((video, index) => {
        const sizeMB = (Number(video.size || 0) / (1024 * 1024)).toFixed(2);
        const lang = langNames[video.language] || { name: video.language, flag: 'VD', color: '#64748b' };

        html += `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px; background: linear-gradient(180deg, #ffffff 0%, #f7fbff 100%); border-radius: 16px; margin-bottom: 12px; border: 1px solid #d7e4f1; transition: all 0.2s; box-shadow: 0 10px 24px rgba(15,42,78,0.05);">
                <div style="flex: 1; display: flex; align-items: center; gap: 12px;">
                    <div style="width: 45px; height: 45px; background: ${lang.color}12; color: ${lang.color}; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 0.95rem; font-weight: 800; letter-spacing: 0.06em; border: 1px solid ${lang.color}26;">${lang.flag}</div>
                    <div>
                        <div style="font-weight: 600; color: #1e293b; font-size: 0.95rem;">${video.name}</div>
                        <div style="font-size: 0.8rem; color: #64748b; display: flex; align-items: center; gap: 8px; margin-top: 2px;">
                            <span style="background: ${lang.color}12; color: ${lang.color}; border: 1px solid ${lang.color}26; padding: 3px 9px; border-radius: 999px; font-size: 0.74rem; font-weight: 700;">${lang.name}</span>
                            <span>${sizeMB} MB</span>
                            <span>|</span>
                            <span>${new Date(video.uploadDate).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
                <div style="display: flex; gap: 8px;">
                    <button onclick="playDubbedVideo(${index})" class="btn-anzan-primary" style="padding: 8px 16px; font-size: 0.85rem; border-radius: 10px; background: linear-gradient(145deg, #0f67c6 0%, #0f8a86 100%); border: none; box-shadow: 0 10px 20px rgba(15, 103, 198, 0.16);">Play</button>
                    <button onclick="deleteDubbedVideo(${index})" class="btn-anzan-secondary" style="padding: 8px 16px; font-size: 0.85rem; border-radius: 10px; background: #fff7f7; color: #dc2626; border: 1px solid #fecaca;">Delete</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

async function playDubbedVideo(index) {
    const dubbedVideos = await IndexedVideoLibrary.listDubbedVideos();
    const video = dubbedVideos[index];
    if (!video) return;

    const playback = await getVideoPlaybackSource(video);
    if (!playback.src) {
        alert('Unable to open this video.');
        return;
    }

    const modal = document.createElement('div');
    modal.id = 'dubbed-video-modal';
    modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.95); z-index: 10000; display: flex; flex-direction: column;';

    const langNames = {
        'hinglish': t('Hinglish (Original)'),
        'en': t('English (Dubbed)'),
        'ro': t('Romanian (Dubbed)'),
        'ja': t('Japanese (Dubbed)')
    };

    const header = document.createElement('div');
    header.style.cssText = 'padding: 15px 25px; background: rgba(0,0,0,0.7); display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1);';
    header.innerHTML = `
        <h2 style="margin: 0; font-size: 1.2rem; color: #fff;">${video.name} (${langNames[video.language]})</h2>
        <div style="display: flex; gap: 15px; align-items: center;">
            <div style="display: flex; align-items: center; gap: 8px;">
                <label style="color: #fff; font-size: 0.9rem;">Speed:</label>
                <select id="dubbed-video-speed" style="padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); color: #fff; cursor: pointer; font-size: 0.9rem;">
                    <option value="0.25">0.25x</option>
                    <option value="0.5">0.5x</option>
                    <option value="0.75">0.75x</option>
                    <option value="1" selected>1x</option>
                    <option value="1.25">1.25x</option>
                    <option value="1.5">1.5x</option>
                    <option value="1.75">1.75x</option>
                    <option value="2">2x</option>
                    <option value="2.5">2.5x</option>
                    <option value="3">3x</option>
                </select>
            </div>
            <button id="dubbed-fullscreen-btn" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.3); color: #fff; padding: 8px 16px; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.2s; display: flex; align-items: center; gap: 6px;">Fullscreen</button>
            <button id="btn-close-dubbed-video" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.3); color: #fff; padding: 8px 16px; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.2s;">Close</button>
        </div>
    `;

    const videoContainer = document.createElement('div');
    videoContainer.style.cssText = 'flex: 1; display: flex; align-items: center; justify-content: center; padding: 20px;';
    videoContainer.innerHTML = `
        <video id="dubbed-video-player" controls autoplay style="max-width: 100%; max-height: 100%; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.5);">
            <source src="${playback.src}" type="${video.type}">
            Your browser does not support the video tag.
        </video>
    `;

    modal.appendChild(header);
    modal.appendChild(videoContainer);
    document.body.appendChild(modal);

    const videoElement = document.getElementById('dubbed-video-player');
    const speedSelect = document.getElementById('dubbed-video-speed');
    const fullscreenBtn = document.getElementById('dubbed-fullscreen-btn');

    speedSelect.addEventListener('change', function () {
        videoElement.playbackRate = parseFloat(this.value);
    });

    fullscreenBtn.addEventListener('click', function () {
        if (videoElement.requestFullscreen) {
            videoElement.requestFullscreen();
        } else if (videoElement.webkitRequestFullscreen) {
            videoElement.webkitRequestFullscreen();
        } else if (videoElement.msRequestFullscreen) {
            videoElement.msRequestFullscreen();
        }
    });

    document.addEventListener('fullscreenchange', updateFullscreenButton);
    document.addEventListener('webkitfullscreenchange', updateFullscreenButton);

    function updateFullscreenButton() {
        const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement;
        if (fullscreenBtn) {
            fullscreenBtn.innerHTML = isFullscreen ? 'Exit Fullscreen' : 'Fullscreen';
        }
    }

    const closeDubbedModal = () => {
        playback.cleanup();
        modal.remove();
    };

    document.getElementById('btn-close-dubbed-video').onclick = closeDubbedModal;
}

async function deleteDubbedVideo(index) {
    const dubbedVideos = await IndexedVideoLibrary.listDubbedVideos();
    const video = dubbedVideos[index];
    if (!video) return;

    if (!confirm(`Are you sure you want to delete "${video.name}" (${video.language})?\n\nThis action cannot be undone!`)) return;
    if (!confirm('FINAL WARNING: This will permanently delete the video. Continue?')) return;

    await IndexedVideoLibrary.addDubbedBackup(normalizeVideoRecord({
        ...video,
        deletedAt: new Date().toISOString()
    }, { prefix: 'dubbed_backup', forceNewId: true }));

    await IndexedVideoLibrary.deleteDubbedVideo(video.id);
    await loadDubbedVideos();
    alert('Video deleted. A backup has been saved.');
}

async function exportDubbedVideos() {
    const dubbedVideos = await IndexedVideoLibrary.listDubbedVideos();

    if (dubbedVideos.length === 0) {
        alert('No dubbed videos to export.');
        return;
    }

    const exportableVideos = await Promise.all(dubbedVideos.map(async video => {
        const exportVideo = { ...video };
        delete exportVideo.savedAt;
        if (exportVideo.blob instanceof Blob) {
            exportVideo.data = await blobToDataUrl(exportVideo.blob);
            delete exportVideo.blob;
        }
        return exportVideo;
    }));

    const dataStr = JSON.stringify(exportableVideos, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `dubbed-videos-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();

    URL.revokeObjectURL(url);
    alert('Dubbed videos exported successfully!');
}

async function importDubbedVideos(event) {
    const file = event.target.files[0];
    if (!file) return;

    try {
        const importedRaw = await file.text();
        const importedVideos = JSON.parse(importedRaw);

        if (!Array.isArray(importedVideos)) {
            alert('Invalid backup file format.');
            return;
        }

        const normalizedVideos = importedVideos
            .map(video => normalizeVideoRecord(video, { prefix: 'dubbed_import', forceNewId: true }))
            .filter(Boolean);

        await IndexedVideoLibrary.putMany(IndexedVideoLibrary.stores.dubbed, normalizedVideos);
        await loadDubbedVideos();

        alert(`Successfully imported ${normalizedVideos.length} videos!`);
    } catch (error) {
        alert('Error importing videos: ' + error.message);
    } finally {
        event.target.value = '';
    }
}

const DISK_VIDEO_STORAGE_LIMIT_BYTES = 100 * 1024 * 1024 * 1024;
const BROWSER_DISK_VIDEO_FILE_EXTENSIONS = {
    'video/mp4': '.mp4',
    'video/webm': '.webm',
    'video/ogg': '.ogv',
    'video/quicktime': '.mov',
    'video/x-matroska': '.mkv'
};

function resolveVideoStorageFileExtension(type, name = '') {
    const normalizedType = String(type || '').toLowerCase();
    if (BROWSER_DISK_VIDEO_FILE_EXTENSIONS[normalizedType]) {
        return BROWSER_DISK_VIDEO_FILE_EXTENSIONS[normalizedType];
    }

    const nameMatch = String(name || '').match(/(\.[a-z0-9]{2,8})$/i);
    if (nameMatch) {
        return nameMatch[1].toLowerCase();
    }

    return '.mp4';
}

const BrowserDiskVideoLibrary = {
    configKey: 'browserDiskRootDirectory',
    collections: {
        uploaded: { store: IndexedVideoLibrary.stores.uploaded, dir: 'uploaded' },
        dubbed: { store: IndexedVideoLibrary.stores.dubbed, dir: 'dubbed' },
        dubbedBackup: { store: IndexedVideoLibrary.stores.dubbedBackup, dir: 'dubbed-backup' }
    },

    supports() {
        return typeof window !== 'undefined' && typeof window.showDirectoryPicker === 'function';
    },

    async verifyPermission(handle, interactive = false) {
        if (!handle) return false;
        if (typeof handle.queryPermission !== 'function') return true;

        const options = { mode: 'readwrite' };
        let permissionState = await handle.queryPermission(options);
        if (permissionState === 'granted') {
            return true;
        }

        if (!interactive || typeof handle.requestPermission !== 'function') {
            return false;
        }

        permissionState = await handle.requestPermission(options);
        return permissionState === 'granted';
    },

    async getSavedRootHandle() {
        const record = await IndexedVideoLibrary.get(IndexedVideoLibrary.stores.config, this.configKey).catch(() => null);
        return record?.handle || null;
    },

    async saveRootHandle(handle) {
        await IndexedVideoLibrary.put(IndexedVideoLibrary.stores.config, {
            id: this.configKey,
            handle,
            updatedAt: new Date().toISOString()
        });
        return handle;
    },

    async getRootHandle({ interactive = false } = {}) {
        let handle = await this.getSavedRootHandle();
        if (handle) {
            const granted = await this.verifyPermission(handle, interactive);
            if (granted) {
                return handle;
            }
        }

        if (!interactive || !this.supports()) {
            return null;
        }

        handle = await window.showDirectoryPicker({ id: 'gsa-video-storage', mode: 'readwrite' });
        const granted = await this.verifyPermission(handle, true);
        if (!granted) {
            throw new Error('Folder access was not granted.');
        }

        await this.saveRootHandle(handle);
        return handle;
    },

    async isConfigured() {
        const handle = await this.getRootHandle({ interactive: false }).catch(() => null);
        return Boolean(handle);
    },

    async getCollectionDirectory(collectionKey, { interactive = false } = {}) {
        const config = this.collections[collectionKey];
        if (!config) {
            throw new Error(`Unknown video collection "${collectionKey}".`);
        }

        const rootHandle = await this.getRootHandle({ interactive });
        if (!rootHandle) return null;
        return rootHandle.getDirectoryHandle(config.dir, { create: true });
    },

    async writeRecord(collectionKey, record, { interactive = false } = {}) {
        const config = this.collections[collectionKey];
        if (!config) {
            throw new Error(`Unknown video collection "${collectionKey}".`);
        }

        const file = await videoRecordToFile(record);
        if (!file) {
            throw new Error('Unable to prepare the video file for local folder storage.');
        }

        const directoryHandle = await this.getCollectionDirectory(collectionKey, { interactive });
        if (!directoryHandle) {
            throw new Error('Select a local folder to enable 100 GB video storage.');
        }

        const storageFileName = `${record.id}${resolveVideoStorageFileExtension(record.type || file.type, record.name)}`;
        const fileHandle = await directoryHandle.getFileHandle(storageFileName, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write(file);
        await writable.close();

        const savedRecord = normalizeVideoRecord({
            ...record,
            type: record.type || file.type || 'video/mp4',
            size: file.size,
            fileHandle,
            storageBackend: 'browser-disk',
            storageFileName,
            savedAt: new Date().toISOString()
        });

        delete savedRecord.blob;
        delete savedRecord.data;

        await IndexedVideoLibrary.put(config.store, savedRecord);
        return savedRecord;
    },

    async removeRecord(collectionKey, id) {
        const config = this.collections[collectionKey];
        if (!config) {
            throw new Error(`Unknown video collection "${collectionKey}".`);
        }

        const record = await IndexedVideoLibrary.get(config.store, id).catch(() => null);
        if (record?.storageFileName) {
            try {
                const directoryHandle = await this.getCollectionDirectory(collectionKey, { interactive: false });
                if (directoryHandle) {
                    await directoryHandle.removeEntry(record.storageFileName);
                }
            } catch (error) {
                if (error?.name !== 'NotFoundError') {
                    console.warn('Unable to remove stored browser-disk video file:', error);
                }
            }
        }

        await IndexedVideoLibrary.remove(config.store, id);
    },

    async migrateCollection(collectionKey) {
        const config = this.collections[collectionKey];
        const records = await IndexedVideoLibrary.getAll(config.store).catch(() => []);

        for (const record of records) {
            if (record?.streamUrl || record?.fileHandle) {
                continue;
            }

            await this.writeRecord(collectionKey, record, { interactive: false });
        }
    },

    async enable() {
        if (!this.supports()) {
            throw new Error('This browser does not support local folder video storage.');
        }

        await IndexedVideoLibrary.persist().catch(() => false);
        await this.getRootHandle({ interactive: true });
        await this.migrateCollection('uploaded');
        await this.migrateCollection('dubbed');
        await this.migrateCollection('dubbedBackup');
    },

    async listUploadedVideos() {
        return IndexedVideoLibrary.getAll(this.collections.uploaded.store);
    },

    async listDubbedVideos() {
        return IndexedVideoLibrary.getAll(this.collections.dubbed.store);
    },

    async addUploadedVideo(record) {
        return this.writeRecord('uploaded', record, { interactive: true });
    },

    async addDubbedVideo(record) {
        return this.writeRecord('dubbed', record, { interactive: true });
    },

    async addDubbedBackup(record) {
        return this.writeRecord('dubbedBackup', record, { interactive: true });
    },

    async deleteUploadedVideo(id) {
        return this.removeRecord('uploaded', id);
    },

    async deleteDubbedVideo(id) {
        return this.removeRecord('dubbed', id);
    },

    async estimate() {
        const [uploaded, dubbed, dubbedBackup] = await Promise.all([
            this.listUploadedVideos().catch(() => []),
            this.listDubbedVideos().catch(() => []),
            IndexedVideoLibrary.getAll(this.collections.dubbedBackup.store).catch(() => [])
        ]);

        const usedBytes = [...uploaded, ...dubbed, ...dubbedBackup]
            .reduce((sum, record) => sum + Math.max(0, Number(record?.size) || 0), 0);

        return {
            usage: usedBytes,
            quota: DISK_VIDEO_STORAGE_LIMIT_BYTES
        };
    }
};

const nativeVideoLibrary = {
    migrateLegacyLocalStorage: IndexedVideoLibrary.migrateLegacyLocalStorage.bind(IndexedVideoLibrary),
    listUploadedVideos: IndexedVideoLibrary.listUploadedVideos.bind(IndexedVideoLibrary),
    listDubbedVideos: IndexedVideoLibrary.listDubbedVideos.bind(IndexedVideoLibrary),
    addUploadedVideo: IndexedVideoLibrary.addUploadedVideo.bind(IndexedVideoLibrary),
    addDubbedVideo: IndexedVideoLibrary.addDubbedVideo.bind(IndexedVideoLibrary),
    addDubbedBackup: IndexedVideoLibrary.addDubbedBackup.bind(IndexedVideoLibrary),
    deleteUploadedVideo: IndexedVideoLibrary.deleteUploadedVideo.bind(IndexedVideoLibrary),
    deleteDubbedVideo: IndexedVideoLibrary.deleteDubbedVideo.bind(IndexedVideoLibrary),
    putMany: IndexedVideoLibrary.putMany.bind(IndexedVideoLibrary),
    estimate: IndexedVideoLibrary.estimate.bind(IndexedVideoLibrary),
    persist: IndexedVideoLibrary.persist.bind(IndexedVideoLibrary)
};

const nativeGetVideoPlaybackSource = getVideoPlaybackSource;

function formatVideoStorageBytes(bytes) {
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

function formatVideoStoragePercent(value) {
    const safeValue = Math.max(0, Math.min(100, Number(value) || 0));
    if (safeValue === 0 || safeValue >= 10) {
        return `${Math.round(safeValue)}%`;
    }
    return `${safeValue.toFixed(1)}%`;
}

function setVideoStorageStatus(details, tone = 'info') {
    const element = document.getElementById('video-storage-status');
    if (!element) return;
    ensureVideoStorageCardStyles();

    const tones = {
        info: {
            accent: '#0f67c6',
            accentSoft: 'rgba(15, 103, 198, 0.16)',
            background: 'linear-gradient(135deg, rgba(239, 246, 255, 0.94), rgba(255, 255, 255, 0.96))',
            text: '#12395f',
            muted: '#5d7288'
        },
        success: {
            accent: '#0f8a86',
            accentSoft: 'rgba(15, 138, 134, 0.18)',
            background: 'linear-gradient(135deg, rgba(236, 254, 255, 0.96), rgba(255, 255, 255, 0.96))',
            text: '#0f4f5a',
            muted: '#54727a'
        },
        warning: {
            accent: '#c97a00',
            accentSoft: 'rgba(245, 158, 11, 0.2)',
            background: 'linear-gradient(135deg, rgba(255, 247, 237, 0.96), rgba(255, 255, 255, 0.96))',
            text: '#7a4a00',
            muted: '#7d6644'
        },
        error: {
            accent: '#dc2626',
            accentSoft: 'rgba(239, 68, 68, 0.18)',
            background: 'linear-gradient(135deg, rgba(254, 242, 242, 0.96), rgba(255, 255, 255, 0.96))',
            text: '#7f1d1d',
            muted: '#8a5a5a'
        }
    };

    const palette = tones[tone] || tones.info;
    const normalizedDetails = typeof details === 'string'
        ? { message: details }
        : (details || {});

    const limitBytes = Math.max(0, Number(normalizedDetails.limitBytes) || 0);
    const usedBytes = Math.max(0, Number(normalizedDetails.usedBytes) || 0);
    const fallbackAvailable = limitBytes > 0 ? Math.max(0, limitBytes - usedBytes) : 0;
    const availableBytes = Math.max(0, Number(
        normalizedDetails.availableBytes != null ? normalizedDetails.availableBytes : fallbackAvailable
    ) || 0);
    const usagePercent = normalizedDetails.percentage != null
        ? Math.max(0, Math.min(100, Number(normalizedDetails.percentage) || 0))
        : (limitBytes > 0 ? (usedBytes / limitBytes) * 100 : 0);

    const headingElement = document.getElementById('video-storage-heading');
    const badgeElement = document.getElementById('video-storage-badge');
    const totalElement = document.getElementById('video-storage-total');
    const usedElement = document.getElementById('video-storage-used');
    const freeElement = document.getElementById('video-storage-free');
    const percentElement = document.getElementById('video-storage-percent');
    const totalLabelElement = document.getElementById('video-storage-total-label');
    const usedLabelElement = document.getElementById('video-storage-used-label');
    const freeLabelElement = document.getElementById('video-storage-free-label');
    const percentLabelElement = document.getElementById('video-storage-percent-label');
    const progressElement = document.getElementById('video-storage-progress');
    const messageElement = document.getElementById('video-storage-message');
    const actionElement = document.getElementById('video-storage-action');

    if (!headingElement && !messageElement) {
        element.textContent = normalizedDetails.message || normalizedDetails.title || '';
        element.style.color = palette.text;
        element.style.background = palette.background;
        element.style.borderLeftColor = palette.accent;
        return;
    }

    element.style.setProperty('--video-storage-accent', palette.accent);
    element.style.setProperty('--video-storage-accent-soft', palette.accentSoft);
    element.style.setProperty('--video-storage-bg', palette.background);
    element.style.setProperty('--video-storage-text', palette.text);
    element.style.setProperty('--video-storage-muted', palette.muted);

    if (headingElement) {
        headingElement.textContent = normalizedDetails.title || t('Video Storage Overview');
    }
    if (badgeElement) {
        badgeElement.textContent = normalizedDetails.badge || t('Checking');
    }
    if (totalLabelElement) {
        totalLabelElement.textContent = normalizedDetails.totalLabel || t('Total Space');
    }
    if (usedLabelElement) {
        usedLabelElement.textContent = normalizedDetails.usedStatLabel || t('Used Space');
    }
    if (freeLabelElement) {
        freeLabelElement.textContent = normalizedDetails.freeLabel || t('Free Space');
    }
    if (percentLabelElement) {
        percentLabelElement.textContent = normalizedDetails.percentLabel || t('Usage');
    }
    if (totalElement) {
        totalElement.textContent = normalizedDetails.limitLabel || (limitBytes ? formatVideoStorageBytes(limitBytes) : '--');
    }
    if (usedElement) {
        usedElement.textContent = normalizedDetails.usedLabel || (usedBytes ? formatVideoStorageBytes(usedBytes) : '0 B');
    }
    if (freeElement) {
        freeElement.textContent = normalizedDetails.availableLabel || (limitBytes || availableBytes ? formatVideoStorageBytes(availableBytes) : '--');
    }
    if (percentElement) {
        percentElement.textContent = formatVideoStoragePercent(usagePercent);
    }
    if (progressElement) {
        progressElement.style.width = `${Math.max(0, Math.min(100, usagePercent))}%`;
    }
    if (messageElement) {
        messageElement.textContent = normalizedDetails.message || '';
    }
    if (actionElement) {
        const hasAction = typeof normalizedDetails.onAction === 'function' && normalizedDetails.actionLabel;
        if (!hasAction) {
            actionElement.style.display = 'none';
            actionElement.textContent = '';
            actionElement.onclick = null;
        } else {
            actionElement.style.display = 'inline-flex';
            actionElement.textContent = normalizedDetails.actionLabel;
            actionElement.disabled = false;
            actionElement.onclick = async () => {
                const originalLabel = normalizedDetails.actionLabel;
                actionElement.disabled = true;
                actionElement.textContent = normalizedDetails.actionBusyLabel || originalLabel;
                try {
                    await normalizedDetails.onAction();
                } catch (error) {
                    alert(error?.message || 'Unable to open the shared server right now.');
                } finally {
                    actionElement.disabled = false;
                    actionElement.textContent = originalLabel;
                }
            };
        }
    }
}

async function videoRecordToFile(record) {
    if (!record) return null;

    let blob = null;
    if (record.blob instanceof Blob) {
        blob = record.blob;
    } else if (record.fileHandle && typeof record.fileHandle.getFile === 'function') {
        blob = await record.fileHandle.getFile();
    } else if (typeof record.data === 'string' && record.data.startsWith('data:')) {
        blob = dataUrlToBlob(record.data, record.type || 'video/mp4');
    } else if (typeof record.streamUrl === 'string' && record.streamUrl) {
        const response = await fetch(buildApiUrl(record.streamUrl), {
            cache: 'no-store',
            headers: buildApiRequestHeaders()
        });
        if (!response.ok) {
            throw new Error(`Failed to read "${record.name || 'video'}" for export.`);
        }
        blob = await response.blob();
    }

    if (!(blob instanceof Blob)) return null;

    const fileName = String(record.name || 'Untitled video');
    const mimeType = record.type || blob.type || 'video/mp4';

    if (typeof File === 'function') {
        return new File([blob], fileName, { type: mimeType });
    }

    blob.name = fileName;
    blob.lastModified = Date.now();
    return blob;
}

const SHARED_SERVER_ACCESS_PREFERENCE_KEY = 'gsa_shared_server_access_preference_v1';
const SHARED_SERVER_PROMPT_QUERY_PARAM = 'prompt_shared_server_access';
const VIDEO_STORAGE_MODE_PREFERENCE_KEY = 'gsa_video_storage_mode_preference_v1';
const SHARED_SERVER_ACCESS_CONFIG_RECORD_ID = 'sharedServerAccessPreference';
const VIDEO_STORAGE_MODE_CONFIG_RECORD_ID = 'preferredVideoStorageMode';
const VIDEO_STORAGE_PREFERENCE_MODES = new Set(['browser', 'browser-disk', 'server']);
const videoStoragePreferenceCache = {
    sharedServerAccess: '',
    preferredMode: '',
    hydrated: false,
    hydratePromise: null
};

function normalizeSharedServerAccessPreference(value) {
    const normalized = String(value || '').trim().toLowerCase();
    return normalized === 'allow' || normalized === 'decline' ? normalized : '';
}

function normalizeVideoStorageModePreference(value) {
    const normalized = String(value || '').trim().toLowerCase();
    return VIDEO_STORAGE_PREFERENCE_MODES.has(normalized) ? normalized : '';
}

async function persistVideoStoragePreferenceRecord(id, value) {
    if (!IndexedVideoLibrary || typeof IndexedVideoLibrary.put !== 'function' || typeof IndexedVideoLibrary.remove !== 'function') {
        return;
    }

    if (!value) {
        await IndexedVideoLibrary.remove(IndexedVideoLibrary.stores.config, id).catch(() => { });
        return;
    }

    await IndexedVideoLibrary.put(IndexedVideoLibrary.stores.config, {
        id,
        value,
        updatedAt: new Date().toISOString()
    }).catch(() => { });
}

async function hydrateVideoStoragePreferences() {
    if (videoStoragePreferenceCache.hydrated) {
        return videoStoragePreferenceCache;
    }

    if (videoStoragePreferenceCache.hydratePromise) {
        return videoStoragePreferenceCache.hydratePromise;
    }

    videoStoragePreferenceCache.hydratePromise = (async () => {
        try {
            videoStoragePreferenceCache.sharedServerAccess = normalizeSharedServerAccessPreference(
                localStorage.getItem(SHARED_SERVER_ACCESS_PREFERENCE_KEY)
            );
            videoStoragePreferenceCache.preferredMode = normalizeVideoStorageModePreference(
                localStorage.getItem(VIDEO_STORAGE_MODE_PREFERENCE_KEY)
            );
        } catch (error) {
            videoStoragePreferenceCache.sharedServerAccess = '';
            videoStoragePreferenceCache.preferredMode = '';
        }

        const [sharedAccessRecord, preferredModeRecord] = await Promise.all([
            IndexedVideoLibrary.get(IndexedVideoLibrary.stores.config, SHARED_SERVER_ACCESS_CONFIG_RECORD_ID).catch(() => null),
            IndexedVideoLibrary.get(IndexedVideoLibrary.stores.config, VIDEO_STORAGE_MODE_CONFIG_RECORD_ID).catch(() => null)
        ]);

        const hydratedSharedAccess = normalizeSharedServerAccessPreference(sharedAccessRecord?.value);
        const hydratedPreferredMode = normalizeVideoStorageModePreference(preferredModeRecord?.value);

        if (hydratedSharedAccess) {
            videoStoragePreferenceCache.sharedServerAccess = hydratedSharedAccess;
        }
        if (hydratedPreferredMode) {
            videoStoragePreferenceCache.preferredMode = hydratedPreferredMode;
        }

        try {
            if (videoStoragePreferenceCache.sharedServerAccess) {
                localStorage.setItem(SHARED_SERVER_ACCESS_PREFERENCE_KEY, videoStoragePreferenceCache.sharedServerAccess);
            }
            if (videoStoragePreferenceCache.preferredMode) {
                localStorage.setItem(VIDEO_STORAGE_MODE_PREFERENCE_KEY, videoStoragePreferenceCache.preferredMode);
            }
        } catch (error) {
            // Ignore localStorage sync issues and keep the in-memory cache.
        }

        videoStoragePreferenceCache.hydrated = true;
        return videoStoragePreferenceCache;
    })().finally(() => {
        videoStoragePreferenceCache.hydratePromise = null;
    });

    return videoStoragePreferenceCache.hydratePromise;
}

function getSavedSharedServerAccessPreference() {
    if (videoStoragePreferenceCache.sharedServerAccess) {
        return videoStoragePreferenceCache.sharedServerAccess;
    }

    try {
        return normalizeSharedServerAccessPreference(localStorage.getItem(SHARED_SERVER_ACCESS_PREFERENCE_KEY));
    } catch (error) {
        return '';
    }
}

function getSavedVideoStorageModePreference() {
    if (videoStoragePreferenceCache.preferredMode) {
        return videoStoragePreferenceCache.preferredMode;
    }

    try {
        return normalizeVideoStorageModePreference(localStorage.getItem(VIDEO_STORAGE_MODE_PREFERENCE_KEY));
    } catch (error) {
        return '';
    }
}

function hasSavedSharedServerAccessPreference() {
    return getSavedSharedServerAccessPreference() === 'allow';
}

function hasRecordedSharedServerAccessPreference() {
    const savedPreference = getSavedSharedServerAccessPreference();
    return savedPreference === 'allow' || savedPreference === 'decline';
}

function setSavedSharedServerAccessPreference(allowed) {
    const value = allowed ? 'allow' : 'decline';
    videoStoragePreferenceCache.sharedServerAccess = value;
    try {
        localStorage.setItem(SHARED_SERVER_ACCESS_PREFERENCE_KEY, value);
    } catch (error) {
        // Ignore local persistence issues and continue with the current session only.
    }
    void persistVideoStoragePreferenceRecord(SHARED_SERVER_ACCESS_CONFIG_RECORD_ID, value);
}

function setSavedVideoStorageModePreference(mode) {
    const normalized = normalizeVideoStorageModePreference(mode);
    videoStoragePreferenceCache.preferredMode = normalized;
    try {
        if (normalized) {
            localStorage.setItem(VIDEO_STORAGE_MODE_PREFERENCE_KEY, normalized);
        } else {
            localStorage.removeItem(VIDEO_STORAGE_MODE_PREFERENCE_KEY);
        }
    } catch (error) {
        // Ignore local persistence issues and continue with the current session only.
    }
    void persistVideoStoragePreferenceRecord(VIDEO_STORAGE_MODE_CONFIG_RECORD_ID, normalized);
}

function buildSharedServerAppLaunchUrl() {
    const url = new URL(buildLocalServerRoute('app'));
    if (!hasRecordedSharedServerAccessPreference()) {
        url.searchParams.set(SHARED_SERVER_PROMPT_QUERY_PARAM, '1');
    }
    return url.toString();
}

function openUrlViaUserNavigation(targetUrl) {
    if (typeof document === 'undefined' || typeof targetUrl !== 'string' || !targetUrl.trim()) {
        return false;
    }

    if (isUnsafeLocalFileSelfNavigation(targetUrl)) {
        console.warn('Blocked unsafe local file self-navigation:', targetUrl);
        return false;
    }

    const link = document.createElement('a');
    link.href = targetUrl;
    link.target = '_self';
    link.rel = 'noopener';
    link.style.display = 'none';
    (document.body || document.documentElement).appendChild(link);
    link.click();
    link.remove();
    return true;
}

function navigateToRuntimeTarget(targetUrl) {
    if (typeof targetUrl !== 'string' || !targetUrl.trim()) {
        return false;
    }

    if (isUnsafeLocalFileSelfNavigation(targetUrl)) {
        console.warn('Blocked unsafe local file self-navigation:', targetUrl);
        return false;
    }

    if (openUrlViaUserNavigation(targetUrl)) {
        return true;
    }

    if (typeof window === 'undefined' || !window.location) {
        return false;
    }

    if (isLocalFileRuntime() && !canProgrammaticallyNavigateLocalRuntime()) {
        return false;
    }

    window.location.assign(targetUrl);
    return true;
}

function probeSharedServerOnDemand(timeoutMs = 1200) {
    return new Promise(resolve => {
        if (typeof XMLHttpRequest !== 'function') {
            resolve(false);
            return;
        }

        let settled = false;
        const finish = value => {
            if (settled) return;
            settled = true;
            resolve(Boolean(value));
        };

        try {
            const xhr = new XMLHttpRequest();
            xhr.open('GET', 'http://127.0.0.1:8000/api/health', true);
            xhr.timeout = timeoutMs;
            xhr.onreadystatechange = () => {
                if (xhr.readyState === 4) {
                    finish(xhr.status >= 200 && xhr.status < 400);
                }
            };
            xhr.onerror = () => finish(false);
            xhr.ontimeout = () => finish(false);
            xhr.onabort = () => finish(false);
            xhr.send();
        } catch (error) {
            finish(false);
        }
    });
}

async function waitForSharedServerOnDemand(maxWaitMs = 6500, probeTimeoutMs = 900, retryDelayMs = 350) {
    const startedAt = Date.now();

    while ((Date.now() - startedAt) < maxWaitMs) {
        const remainingMs = Math.max(300, maxWaitMs - (Date.now() - startedAt));
        const reachable = await probeSharedServerOnDemand(Math.min(probeTimeoutMs, remainingMs));
        if (reachable) {
            return true;
        }

        if ((Date.now() - startedAt) >= maxWaitMs) {
            break;
        }

        await new Promise(resolve => setTimeout(resolve, retryDelayMs));
    }

    return false;
}

function shouldPromptSharedServerAccessAfterOpen() {
    if (isLocalFileRuntime() || typeof window === 'undefined' || !window.location) {
        return false;
    }

    try {
        const url = new URL(window.location.href);
        return url.searchParams.get(SHARED_SERVER_PROMPT_QUERY_PARAM) === '1' &&
            !hasRecordedSharedServerAccessPreference();
    } catch (error) {
        return false;
    }
}

function clearSharedServerAccessPromptParam() {
    if (typeof window === 'undefined' || !window.location || typeof history === 'undefined' || typeof history.replaceState !== 'function') {
        return;
    }

    try {
        const url = new URL(window.location.href);
        if (url.searchParams.get(SHARED_SERVER_PROMPT_QUERY_PARAM) !== '1') {
            return;
        }

        url.searchParams.delete(SHARED_SERVER_PROMPT_QUERY_PARAM);
        history.replaceState(null, '', url.toString());
    } catch (error) {
        // Ignore URL cleanup issues.
    }
}

function maybePromptSharedServerAccessAfterWebAppOpen() {
    if (!shouldPromptSharedServerAccessAfterOpen() || typeof window.confirm !== 'function') {
        return;
    }

    clearSharedServerAccessPromptParam();
    window.setTimeout(() => {
        const allowed = window.confirm('Allow this device to remember shared server access in the web app? This will be saved like your login.');
        setSavedSharedServerAccessPreference(allowed);
        if (allowed) {
            setSavedVideoStorageModePreference('server');
        }
    }, 300);
}

const FileVideoStorageSetupPrompt = {
    element: null,
    dismissed: false,
    busyAction: '',
    note: '',
    serverReachable: false,
    serverProbeTimer: null,
    rememberedChoice: false,
    autoRedirectInFlight: false,
    listenersBound: false,

    bindListeners() {
        if (this.listenersBound || typeof document === 'undefined') return;
        this.listenersBound = true;

        document.addEventListener('click', event => {
            const actionTarget = event.target instanceof Element
                ? event.target.closest('[data-video-storage-setup-action]')
                : null;
            if (!actionTarget || !this.element || !this.element.contains(actionTarget)) {
                return;
            }

            const action = actionTarget.getAttribute('data-video-storage-setup-action');
            if (action === 'server') {
                void this.allowAndOpenSharedServer();
            }
        });

        document.addEventListener('gsa:languagechange', () => {
            if (!this.element || this.element.hidden) return;
            this.render(VideoStorageBridge.mode, VideoStorageBridge.status);
        });
    },

    getElement() {
        if (this.element && this.element.isConnected) {
            return this.element;
        }

        const overlay = document.createElement('div');
        overlay.className = 'video-storage-setup';
        overlay.hidden = true;
        overlay.setAttribute('aria-hidden', 'true');
        overlay.innerHTML = '<div class="video-storage-setup__panel" role="dialog" aria-modal="true" aria-labelledby="video-storage-setup-title"></div>';
        (document.body || document.documentElement).appendChild(overlay);
        this.element = overlay;
        return overlay;
    },

    shouldShow(mode, status) {
        return false;
    },

    refreshSavedChoice() {
        this.rememberedChoice = hasSavedSharedServerAccessPreference();
    },

    maybeAutoRedirect() {
        return;
    },

    startServerProbe() {
        return;
    },

    stopServerProbe() {
        if (!this.serverProbeTimer) {
            return;
        }

        window.clearInterval(this.serverProbeTimer);
        this.serverProbeTimer = null;
    },

    hide(resetState = false) {
        if (resetState) {
            this.dismissed = false;
            this.busyAction = '';
            this.note = '';
            this.autoRedirectInFlight = false;
        }

        const overlay = this.element;
        if (overlay) {
            overlay.hidden = true;
            overlay.setAttribute('aria-hidden', 'true');
        }

        this.stopServerProbe();
        document.body?.classList.remove('video-storage-setup-lock');
    },

    sync(mode, status) {
        this.hide(true);
    },

    render(mode, status) {
        if (!this.shouldShow(mode, status)) {
            this.hide(mode !== 'indexeddb');
            return;
        }

        const overlay = this.getElement();
        const panel = overlay.querySelector('.video-storage-setup__panel');
        if (!panel) return;

        const targetLimitLabel = formatVideoStorageBytes(DISK_VIDEO_STORAGE_LIMIT_BYTES);
        const quotaLabel = status?.limitLabel || formatVideoStorageBytes(status?.limitBytes || 0);
        const usedLabel = status?.usedLabel || formatVideoStorageBytes(status?.usedBytes || 0);
        const sharedServerUrl = buildLocalServerRoute('app');
        const promptNote = this.note || t('This file-opened page cannot share videos with other users. Use Open Shared Server to continue in the server version.');
        const primaryTitle = this.busyAction === 'server'
            ? t('Opening shared server...')
            : t('Open Shared Server');
        const primaryCopy = this.rememberedChoice
            ? t('This device already remembers the shared server, like your saved login.')
            : t('Open the web app first. It can ask for allow after the app loads.');

        panel.innerHTML = `
            <div class="video-storage-setup__hero">
                <div>
                    <p class="video-storage-setup__eyebrow">${t('100 GB Setup')}</p>
                    <h2 id="video-storage-setup-title" class="video-storage-setup__title">${this.rememberedChoice ? t('Open Shared 100 GB Video Server') : t('Allow Shared 100 GB Video Server')}</h2>
                    <p class="video-storage-setup__lead">${t('Shared uploads only work from the server version of this app.')}</p>
                    <p class="video-storage-setup__copy">${promptNote}</p>
                </div>
                <div class="video-storage-setup__stats">
                    <div class="video-storage-setup__stat">
                        <span class="video-storage-setup__stat-label">${t('Target Space')}</span>
                        <span class="video-storage-setup__stat-value">${targetLimitLabel}</span>
                    </div>
                    <div class="video-storage-setup__stat">
                        <span class="video-storage-setup__stat-label">${t('Current Quota')}</span>
                        <span class="video-storage-setup__stat-value">${quotaLabel}</span>
                    </div>
                    <div class="video-storage-setup__stat">
                        <span class="video-storage-setup__stat-label">${t('Used Space')}</span>
                        <span class="video-storage-setup__stat-value">${usedLabel}</span>
                    </div>
                </div>
            </div>
            <div class="video-storage-setup__actions video-storage-setup__actions--single">
                <button
                    type="button"
                    class="video-storage-setup__choice video-storage-setup__choice--primary"
                    data-video-storage-setup-action="server"
                    ${this.busyAction === 'server' ? 'disabled' : ''}
                >
                    <span class="video-storage-setup__choice-label">${t('Shared Server')}</span>
                    <strong class="video-storage-setup__choice-title">${primaryTitle}</strong>
                    <span class="video-storage-setup__choice-copy">${primaryCopy}</span>
                </button>
            </div>
            <div class="video-storage-setup__footer">
                <p class="video-storage-setup__note">${t('Server URL')}: ${sharedServerUrl}</p>
                <p class="video-storage-setup__continue-copy">${t('Use the local Node server when you want uploaded videos to be visible to everyone using the same server.')}</p>
            </div>
        `;

        overlay.hidden = false;
        overlay.setAttribute('aria-hidden', 'false');
        document.body?.classList.add('video-storage-setup-lock');
    },

    async allowAndOpenSharedServer() {
        return this.openSharedServer();
    },

    async openSharedServer() {
        if (this.busyAction) return;

        this.busyAction = 'server';
        this.note = '';

        try {
            const reachable = await waitForSharedServerOnDemand(7000, 1000);
            if (!reachable) {
                throw new Error(t('Local server is not running yet. Start the app with launch-app.js or start-server.bat, then try again.'));
            }

            setSavedSharedServerAccessPreference(true);
            setSavedVideoStorageModePreference('server');
            const targetUrl = buildSharedServerAppLaunchUrl();
            navigateToRuntimeTarget(targetUrl);
        } finally {
            this.busyAction = '';
            this.sync(VideoStorageBridge.mode, VideoStorageBridge.status);
        }
    }
};

async function renderVideoStorageStatus() {
    const status = VideoStorageBridge.status;
    if (!status) {
        setVideoStorageStatus({
            title: t('Video Storage Overview'),
            badge: t('Checking'),
            message: t('Checking video storage...')
        }, 'info');
        FileVideoStorageSetupPrompt.sync(VideoStorageBridge.mode, status);
        return;
    }

    if (VideoStorageBridge.mode === 'server') {
        setVideoStorageStatus({
            title: t('Video Storage Overview'),
            badge: t('Shared Server'),
            limitBytes: status.limitBytes,
            usedBytes: status.usedBytes,
            availableBytes: status.availableBytes,
            limitLabel: status.limitLabel || formatVideoStorageBytes(DISK_VIDEO_STORAGE_LIMIT_BYTES),
            usedLabel: status.usedLabel || formatVideoStorageBytes(status.usedBytes),
            availableLabel: status.availableLabel || formatVideoStorageBytes(status.availableBytes),
            message: t('Shared server video storage is active. Videos uploaded here are visible to everyone using this server.')
        }, 'success');
        FileVideoStorageSetupPrompt.sync(VideoStorageBridge.mode, status);
        return;
    }

    if (VideoStorageBridge.mode === 'browser-disk') {
        setVideoStorageStatus({
            title: t('Video Storage Overview'),
            badge: t('Local Only'),
            limitBytes: status.limitBytes,
            usedBytes: status.usedBytes,
            availableBytes: status.availableBytes,
            limitLabel: status.limitLabel || formatVideoStorageBytes(DISK_VIDEO_STORAGE_LIMIT_BYTES),
            usedLabel: status.usedLabel || formatVideoStorageBytes(status.usedBytes),
            availableLabel: status.availableLabel || formatVideoStorageBytes(status.availableBytes),
            message: t('Local folder video storage is active on this device only. Videos saved here are not shared with other users.'),
        }, 'success');
        FileVideoStorageSetupPrompt.sync(VideoStorageBridge.mode, status);
        return;
    }

    const browserQuotaLabel = status.limitLabel || formatVideoStorageBytes(status.limitBytes);
    const targetLimitLabel = formatVideoStorageBytes(DISK_VIDEO_STORAGE_LIMIT_BYTES);
    const preferredMode = getSavedVideoStorageModePreference();
    const savedServerMode = isLocalFileRuntime() && preferredMode === 'server';

    setVideoStorageStatus({
        title: t('Video Storage Overview'),
        badge: t('100 GB Setup'),
        limitBytes: DISK_VIDEO_STORAGE_LIMIT_BYTES,
        usedBytes: status.usedBytes,
        availableBytes: status.limitBytes,
        percentage: DISK_VIDEO_STORAGE_LIMIT_BYTES > 0
            ? (status.usedBytes / DISK_VIDEO_STORAGE_LIMIT_BYTES) * 100
            : 0,
        totalLabel: t('Target Space'),
        freeLabel: t('Current Quota'),
        limitLabel: targetLimitLabel,
        usedLabel: status.usedLabel || formatVideoStorageBytes(status.usedBytes),
        availableLabel: browserQuotaLabel,
        message: savedServerMode
            ? t('Shared server mode is saved for this device. Start the local server and this page will reopen there automatically.')
            : t('Shared server mode is required for video uploads in this file-opened page.'),
        actionLabel: isLocalFileRuntime()
            ? t('Open Shared Server')
            : '',
        actionBusyLabel: t('Opening shared server...'),
        onAction: isLocalFileRuntime()
            ? () => FileVideoStorageSetupPrompt.openSharedServer()
            : null
    }, 'warning');
    FileVideoStorageSetupPrompt.sync(VideoStorageBridge.mode, status);
}

const VideoStorageBridge = {
    mode: 'unknown',
    status: null,
    initPromise: null,
    migrationPromise: null,
    serverRetryTimer: null,

    stopSavedServerRetry() {
        if (this.serverRetryTimer) {
            clearInterval(this.serverRetryTimer);
            this.serverRetryTimer = null;
        }
    },

    startSavedServerRetry() {
        if (!isLocalFileRuntime() || this.serverRetryTimer || getSavedVideoStorageModePreference() !== 'server') {
            return;
        }

        this.serverRetryTimer = window.setInterval(async () => {
            if (getSavedVideoStorageModePreference() !== 'server') {
                this.stopSavedServerRetry();
                return;
            }

            const reachable = await probeSharedServerOnDemand(900).catch(() => false);
            if (!reachable) {
                return;
            }

            this.stopSavedServerRetry();
            const targetUrl = buildSharedServerAppLaunchUrl();
            navigateToRuntimeTarget(targetUrl);
        }, 2500);
    },

    async fetchJson(path, options = {}) {
        const response = await fetch(buildApiUrl(path), {
            cache: 'no-store',
            headers: buildApiRequestHeaders(options.headers || {}),
            ...options
        });

        const text = await response.text();
        let payload = {};
        if (text) {
            try {
                payload = JSON.parse(text);
            } catch (error) {
                payload = {};
            }
        }

        if (!response.ok) {
            const requestError = new Error(payload.error || `Request failed (${response.status})`);
            requestError.status = response.status;
            throw requestError;
        }

        return payload;
    },

    async buildBrowserStatus() {
        let estimate = null;
        try {
            await nativeVideoLibrary.persist?.();
            estimate = await nativeVideoLibrary.estimate();
        } catch (error) {
            estimate = null;
        }

        const usedBytes = Number(estimate?.usage) || 0;
        const limitBytes = Number(estimate?.quota) || DISK_VIDEO_STORAGE_LIMIT_BYTES;
        const availableBytes = Math.max(0, limitBytes - usedBytes);

        return {
            backend: 'browser',
            limitBytes,
            usedBytes,
            availableBytes,
            limitLabel: formatVideoStorageBytes(limitBytes),
            usedLabel: formatVideoStorageBytes(usedBytes),
            availableLabel: formatVideoStorageBytes(availableBytes)
        };
    },

    async buildBrowserDiskStatus() {
        const estimate = await BrowserDiskVideoLibrary.estimate().catch(() => null);
        const usedBytes = Number(estimate?.usage) || 0;
        const limitBytes = Number(estimate?.quota) || DISK_VIDEO_STORAGE_LIMIT_BYTES;
        const availableBytes = Math.max(0, limitBytes - usedBytes);

        return {
            backend: 'browser-disk',
            limitBytes,
            usedBytes,
            availableBytes,
            limitLabel: formatVideoStorageBytes(limitBytes),
            usedLabel: formatVideoStorageBytes(usedBytes),
            availableLabel: formatVideoStorageBytes(availableBytes)
        };
    },

    async uploadFileDirect(kind, file, extra = {}) {
        const params = new URLSearchParams();
        params.set('name', extra.name || file.name || 'Untitled video');
        params.set('type', extra.type || file.type || 'video/mp4');
        if (extra.language) {
            params.set('language', extra.language);
        }

        const response = await fetch(buildApiUrl(`/api/videos/${kind}/upload?${params.toString()}`), {
            method: 'POST',
            headers: buildApiRequestHeaders({
                'Content-Type': extra.type || file.type || 'application/octet-stream'
            }),
            body: file
        });

        const text = await response.text();
        let payload = {};
        if (text) {
            try {
                payload = JSON.parse(text);
            } catch (error) {
                payload = {};
            }
        }

        if (!response.ok) {
            const uploadError = new Error(payload.error || `Upload failed (${response.status})`);
            uploadError.status = response.status;
            throw uploadError;
        }

        return payload.video || null;
    },

    async migrateLocalFallbackToServer() {
        if (this.mode !== 'server') return;
        if (this.migrationPromise) return this.migrationPromise;

        this.migrationPromise = (async () => {
            await nativeVideoLibrary.migrateLegacyLocalStorage().catch(() => { });

            const [serverUploaded, serverDubbed] = await Promise.all([
                this.fetchJson('/api/videos/uploaded'),
                this.fetchJson('/api/videos/dubbed')
            ]);

            if ((serverUploaded.videos || []).length || (serverDubbed.videos || []).length) {
                return;
            }

            const [localUploaded, localDubbed] = await Promise.all([
                nativeVideoLibrary.listUploadedVideos().catch(() => []),
                nativeVideoLibrary.listDubbedVideos().catch(() => [])
            ]);

            for (const record of localUploaded) {
                const file = await videoRecordToFile(record);
                if (file) {
                    await this.uploadFileDirect('uploaded', file, {
                        name: record.name,
                        type: record.type
                    });
                }
            }

            for (const record of localDubbed) {
                const file = await videoRecordToFile(record);
                if (file) {
                    await this.uploadFileDirect('dubbed', file, {
                        name: record.name,
                        type: record.type,
                        language: record.language || ''
                    });
                }
            }
        })().catch(error => {
            console.warn('Video migration to disk storage was skipped:', error);
        });

        return this.migrationPromise;
    },

    async ensureReady(force = false) {
        if (this.initPromise && !force) return this.initPromise;

        this.initPromise = (async () => {
            await hydrateVideoStoragePreferences().catch(() => null);

            if (isLocalFileRuntime()) {
                const preferredMode = getSavedVideoStorageModePreference();
                const browserDiskConfigured = await BrowserDiskVideoLibrary.isConfigured().catch(() => false);

                if (preferredMode === 'server' && typeof window !== 'undefined' && window.top === window) {
                    const reachable = await waitForSharedServerOnDemand(7000, 1000).catch(() => false);
                    if (reachable) {
                        const targetUrl = buildSharedServerAppLaunchUrl();
                        navigateToRuntimeTarget(targetUrl);

                        this.mode = 'indexeddb';
                        this.status = {
                            limitBytes: DISK_VIDEO_STORAGE_LIMIT_BYTES,
                            usedBytes: 0,
                            availableBytes: DISK_VIDEO_STORAGE_LIMIT_BYTES,
                            limitLabel: formatVideoStorageBytes(DISK_VIDEO_STORAGE_LIMIT_BYTES),
                            usedLabel: '0 B',
                            availableLabel: formatVideoStorageBytes(DISK_VIDEO_STORAGE_LIMIT_BYTES)
                        };
                        await renderVideoStorageStatus();
                        return this.mode;
                    }
                }

                if (preferredMode === 'browser-disk' || (browserDiskConfigured && !preferredMode)) {
                    this.stopSavedServerRetry();
                    this.mode = 'browser-disk';
                    this.status = await this.buildBrowserDiskStatus();
                    setSavedVideoStorageModePreference('browser-disk');
                    await renderVideoStorageStatus();
                    return this.mode;
                }

                if (preferredMode === 'server') {
                    this.startSavedServerRetry();
                } else {
                    this.stopSavedServerRetry();
                }
                this.mode = 'indexeddb';
                this.status = await this.buildBrowserStatus();
                await renderVideoStorageStatus();
                return this.mode;
            }

            try {
                this.stopSavedServerRetry();
                this.status = await this.fetchJson('/api/video-storage/status');
                this.mode = 'server';
                setSavedVideoStorageModePreference('server');
                await this.migrateLocalFallbackToServer();
                this.status = await this.fetchJson('/api/video-storage/status');
            } catch (error) {
                this.stopSavedServerRetry();
                this.mode = 'indexeddb';
                this.status = await this.buildBrowserStatus();
            }

            await renderVideoStorageStatus();
            return this.mode;
        })();

        return this.initPromise;
    },

    async refreshStatus() {
        await this.ensureReady();
        if (this.mode === 'server') {
            this.stopSavedServerRetry();
            try {
                this.status = await this.fetchJson('/api/video-storage/status');
            } catch (error) {
                console.warn('Unable to refresh disk video storage status:', error);
            }
        } else if (this.mode === 'browser-disk') {
            this.stopSavedServerRetry();
            this.status = await this.buildBrowserDiskStatus();
        } else {
            if (isLocalFileRuntime() && getSavedVideoStorageModePreference() === 'server') {
                this.startSavedServerRetry();
            } else {
                this.stopSavedServerRetry();
            }
            this.status = await this.buildBrowserStatus();
        }

        await renderVideoStorageStatus();
        return this.status;
    },

    async listUploadedVideos() {
        await this.ensureReady();
        if (this.mode !== 'server') {
            return [];
        }
        await this.migrateLocalFallbackToServer();
        const payload = await this.fetchJson('/api/videos/uploaded');
        return Array.isArray(payload.videos) ? payload.videos : [];
    },

    async listDubbedVideos() {
        await this.ensureReady();
        if (this.mode !== 'server') {
            return [];
        }
        await this.migrateLocalFallbackToServer();
        const payload = await this.fetchJson('/api/videos/dubbed');
        return Array.isArray(payload.videos) ? payload.videos : [];
    },

    async addUploadedVideo(record) {
        await this.ensureReady();
        if (this.mode !== 'server') {
            throw new Error(isLocalFileRuntime()
                ? t('Shared server mode is required for video uploads in this file-opened page.')
                : t('Shared server is unavailable right now. Restart the local Node server to restore shared video uploads.'));
        }
        const file = await videoRecordToFile(record);
        if (!file) {
            throw new Error('Unable to prepare the video file for upload.');
        }
        const saved = await this.uploadFileDirect('uploaded', file, {
            name: record.name,
            type: record.type
        });
        await this.refreshStatus();
        return saved;
    },

    async addDubbedVideo(record) {
        await this.ensureReady();
        if (this.mode !== 'server') {
            throw new Error(isLocalFileRuntime()
                ? t('Shared server mode is required for video uploads in this file-opened page.')
                : t('Shared server is unavailable right now. Restart the local Node server to restore shared video uploads.'));
        }
        const file = await videoRecordToFile(record);
        if (!file) {
            throw new Error('Unable to prepare the video file for upload.');
        }
        const saved = await this.uploadFileDirect('dubbed', file, {
            name: record.name,
            type: record.type,
            language: record.language || ''
        });
        await this.refreshStatus();
        return saved;
    },

    async addDubbedBackup(record) {
        await this.ensureReady();
        if (this.mode !== 'server') {
            throw new Error(isLocalFileRuntime()
                ? t('Shared server mode is required for video uploads in this file-opened page.')
                : t('Shared server is unavailable right now. Restart the local Node server to restore shared video uploads.'));
        }
        return record;
    },

    async deleteUploadedVideo(id) {
        await this.ensureReady();
        if (this.mode !== 'server') {
            throw new Error(isLocalFileRuntime()
                ? t('Shared server mode is required for video uploads in this file-opened page.')
                : t('Shared server is unavailable right now. Restart the local Node server to restore shared video uploads.'));
        }
        await this.fetchJson(`/api/videos/uploaded/${encodeURIComponent(id)}`, { method: 'DELETE' });
        await this.refreshStatus();
    },

    async deleteDubbedVideo(id) {
        await this.ensureReady();
        if (this.mode !== 'server') {
            throw new Error(isLocalFileRuntime()
                ? t('Shared server mode is required for video uploads in this file-opened page.')
                : t('Shared server is unavailable right now. Restart the local Node server to restore shared video uploads.'));
        }
        await this.fetchJson(`/api/videos/dubbed/${encodeURIComponent(id)}`, { method: 'DELETE' });
        await this.refreshStatus();
    },

    async enableBrowserDiskMode() {
        await BrowserDiskVideoLibrary.enable();
        this.mode = 'browser-disk';
        this.status = await this.buildBrowserDiskStatus();
        this.initPromise = Promise.resolve(this.mode);
        setSavedVideoStorageModePreference('browser-disk');
        await renderVideoStorageStatus();
        await Promise.allSettled([
            loadUploadedVideos(),
            loadDubbedVideos()
        ]);
    }
};

const SharedVideoLibrarySync = {
    intervalMs: 15000,
    timerId: null,
    inFlight: null,
    lastRevision: '',
    listenersBound: false,

    captureStatus(status) {
        const revision = String(status?.revision || '').trim();
        if (revision) {
            this.lastRevision = revision;
        }
    },

    start() {
        if (this.listenersBound) {
            this.captureStatus(VideoStorageBridge.status);
        }

        if (VideoStorageBridge.mode !== 'server') {
            this.stop();
            return;
        }

        this.captureStatus(VideoStorageBridge.status);

        if (!this.listenersBound && typeof document !== 'undefined') {
            this.listenersBound = true;
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden) {
                    void this.poll(true);
                }
            });
            window.addEventListener('focus', () => {
                void this.poll(true);
            });
        }

        if (!this.timerId) {
            this.timerId = window.setInterval(() => {
                void this.poll(false);
            }, this.intervalMs);
        }
    },

    stop() {
        if (this.timerId) {
            clearInterval(this.timerId);
            this.timerId = null;
        }
    },

    async poll(force) {
        if (VideoStorageBridge.mode !== 'server') {
            this.stop();
            return;
        }

        if (!force && typeof document !== 'undefined' && document.hidden) {
            return;
        }

        if (this.inFlight) {
            return this.inFlight;
        }

        const previousRevision = this.lastRevision || String(VideoStorageBridge.status?.revision || '').trim();

        this.inFlight = (async () => {
            const status = await VideoStorageBridge.refreshStatus();
            const nextRevision = String(status?.revision || '').trim();
            this.captureStatus(status);

            if (force || (previousRevision && nextRevision && previousRevision !== nextRevision)) {
                await Promise.allSettled([
                    loadUploadedVideos(),
                    loadDubbedVideos()
                ]);
            }
        })().catch(error => {
            console.warn('Shared video library sync failed:', error);
        }).finally(() => {
            this.inFlight = null;
        });

        return this.inFlight;
    }
};

getVideoPlaybackSource = async function (video) {
    if (video && typeof video.streamUrl === 'string' && video.streamUrl) {
        return {
            src: buildApiUrl(video.streamUrl),
            cleanup() { }
        };
    }

    return nativeGetVideoPlaybackSource(video);
};

IndexedVideoLibrary.listUploadedVideos = function () {
    return VideoStorageBridge.listUploadedVideos();
};

IndexedVideoLibrary.listDubbedVideos = function () {
    return VideoStorageBridge.listDubbedVideos();
};

IndexedVideoLibrary.addUploadedVideo = function (record) {
    return VideoStorageBridge.addUploadedVideo(record);
};

IndexedVideoLibrary.addDubbedVideo = function (record) {
    return VideoStorageBridge.addDubbedVideo(record);
};

IndexedVideoLibrary.addDubbedBackup = function (record) {
    return VideoStorageBridge.addDubbedBackup(record);
};

IndexedVideoLibrary.deleteUploadedVideo = function (id) {
    return VideoStorageBridge.deleteUploadedVideo(id);
};

IndexedVideoLibrary.deleteDubbedVideo = function (id) {
    return VideoStorageBridge.deleteDubbedVideo(id);
};

async function initializeUploads() {
    const videoInput = document.getElementById('upload-video-input');

    if (videoInput && !videoInput.dataset.videoBound) {
        videoInput.dataset.videoBound = 'true';
        videoInput.addEventListener('change', handleVideoUpload);
    }

    try {
        await VideoStorageBridge.ensureReady();
        SharedVideoLibrarySync.start();
        await loadUploadedVideos();
    } catch (error) {
        console.error('Failed to initialize uploaded video storage:', error);
    }
}

async function handleVideoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const statusDiv = document.getElementById('video-upload-status');
    if (statusDiv) statusDiv.textContent = 'Uploading...';

    try {
        const videoData = normalizeVideoRecord({
            id: createVideoRecordId('uploaded'),
            name: file.name,
            type: file.type || 'video/mp4',
            size: file.size,
            blob: file,
            uploadDate: new Date().toISOString()
        }, { prefix: 'uploaded' });

        await IndexedVideoLibrary.addUploadedVideo(videoData);

        if (statusDiv) {
            statusDiv.textContent = `${file.name} uploaded successfully`;
            setTimeout(() => { statusDiv.textContent = ''; }, 3000);
        }

        await loadUploadedVideos();
    } catch (error) {
        console.error('Video upload failed:', error);
        if (statusDiv) {
            statusDiv.textContent = Number(error?.status) === 413
                ? `Upload failed: ${formatVideoStorageBytes(DISK_VIDEO_STORAGE_LIMIT_BYTES)} storage limit reached`
                : (error?.message || 'Upload failed');
            setTimeout(() => { statusDiv.textContent = ''; }, 4000);
        }
    } finally {
        event.target.value = '';
    }
}

async function initializeDubbedVideoUploads() {
    const languages = ['hinglish', 'en', 'ro', 'ja'];
    upgradeDubbedLecturePanel();

    languages.forEach(lang => {
        const input = document.getElementById(`upload-dubbed-${lang}`);
        if (input && !input.dataset.videoBound) {
            input.dataset.videoBound = 'true';
            input.addEventListener('change', (e) => handleDubbedVideoUpload(e, lang));
        }
    });

    try {
        await VideoStorageBridge.ensureReady();
        SharedVideoLibrarySync.start();
        await loadDubbedVideos();
    } catch (error) {
        console.error('Failed to initialize dubbed video storage:', error);
    }
}

async function handleDubbedVideoUpload(event, language) {
    const file = event.target.files[0];
    if (!file) return;

    const statusDiv = document.getElementById(`dubbed-${language}-status`);
    if (statusDiv) {
        statusDiv.textContent = 'Uploading...';
        statusDiv.style.color = '#0f67c6';
    }

    try {
        const videoData = normalizeVideoRecord({
            id: createVideoRecordId(`dubbed_${language}`),
            name: file.name,
            type: file.type || 'video/mp4',
            size: file.size,
            blob: file,
            language,
            uploadDate: new Date().toISOString()
        }, { prefix: `dubbed_${language}` });

        await IndexedVideoLibrary.addDubbedVideo(videoData);

        if (statusDiv) {
            statusDiv.textContent = 'Uploaded successfully';
            statusDiv.style.color = '#0f8a86';
            setTimeout(() => { statusDiv.textContent = ''; }, 3000);
        }

        await loadDubbedVideos();
    } catch (error) {
        console.error('Dubbed video upload failed:', error);
        if (statusDiv) {
            statusDiv.textContent = Number(error?.status) === 413
                ? `Upload failed: ${formatVideoStorageBytes(DISK_VIDEO_STORAGE_LIMIT_BYTES)} storage limit reached`
                : (error?.message || 'Upload failed');
            statusDiv.style.color = '#ef4444';
            setTimeout(() => { statusDiv.textContent = ''; }, 4000);
        }
    } finally {
        event.target.value = '';
    }
}

async function deleteDubbedVideo(index) {
    const dubbedVideos = await IndexedVideoLibrary.listDubbedVideos();
    const video = dubbedVideos[index];
    if (!video) return;

    if (!confirm(`Are you sure you want to delete "${video.name}" (${video.language})?\n\nThis action cannot be undone!`)) return;
    if (!confirm('FINAL WARNING: This will permanently delete the video. Continue?')) return;

    await IndexedVideoLibrary.deleteDubbedVideo(video.id);
    await loadDubbedVideos();
    alert('Video deleted.');
}

async function exportDubbedVideos() {
    const dubbedVideos = await IndexedVideoLibrary.listDubbedVideos();

    if (dubbedVideos.length === 0) {
        alert('No dubbed videos to export.');
        return;
    }

    const exportableVideos = await Promise.all(dubbedVideos.map(async video => {
        const exportVideo = { ...video };
        delete exportVideo.streamUrl;
        delete exportVideo.savedAt;
        delete exportVideo.fileHandle;
        delete exportVideo.storageFileName;
        delete exportVideo.storageBackend;

        const file = await videoRecordToFile(video);
        if (file instanceof Blob) {
            exportVideo.data = await blobToDataUrl(file);
            delete exportVideo.blob;
        }

        return exportVideo;
    }));

    const dataStr = JSON.stringify(exportableVideos, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `dubbed-videos-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();

    URL.revokeObjectURL(url);
    alert('Dubbed videos exported successfully!');
}

async function importDubbedVideos(event) {
    const file = event.target.files[0];
    if (!file) return;

    try {
        const importedRaw = await file.text();
        const importedVideos = JSON.parse(importedRaw);

        if (!Array.isArray(importedVideos)) {
            alert('Invalid backup file format.');
            return;
        }

        const normalizedVideos = importedVideos
            .map(video => normalizeVideoRecord(video, { prefix: 'dubbed_import', forceNewId: true }))
            .filter(Boolean);

        await VideoStorageBridge.ensureReady();

        if (VideoStorageBridge.mode === 'server') {
            for (const video of normalizedVideos) {
                const uploadFile = await videoRecordToFile(video);
                if (!uploadFile) continue;
                await VideoStorageBridge.uploadFileDirect('dubbed', uploadFile, {
                    name: video.name,
                    type: video.type,
                    language: video.language || ''
                });
            }
            await VideoStorageBridge.refreshStatus();
        } else {
            for (const video of normalizedVideos) {
                await IndexedVideoLibrary.addDubbedVideo(video);
            }
        }

        await loadDubbedVideos();
        alert(`Successfully imported ${normalizedVideos.length} videos!`);
    } catch (error) {
        alert('Error importing videos: ' + error.message);
    } finally {
        event.target.value = '';
    }
}









