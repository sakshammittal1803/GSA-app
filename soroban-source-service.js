const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { pathToFileURL } = require('url');
const mammoth = require('mammoth');
const SorobanShared = require('./soroban-shared');

const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const SOURCE_CONFIG_FILE = path.join(DATA_DIR, 'soroban-source-files.json');
const SOURCE_CACHE_FILE = path.join(DATA_DIR, 'soroban-source-cache.json');

const DEFAULT_SOURCE_FILES = [
    'C:/Users/PC/OneDrive/Desktop/level 5 new abacus book.pdf',
    'C:/Users/PC/OneDrive/Desktop/SR Level 8.docx',
    'C:/Users/PC/OneDrive/Desktop/SR Level 7 New (9 level).docx',
    'C:/Users/PC/OneDrive/Desktop/SR Level 6.docx',
    'C:/Users/PC/OneDrive/Desktop/JR Level 1 A book pdf.pdf',
    'C:/Users/PC/OneDrive/Desktop/JR Level - 2.docx',
    'C:/Users/PC/OneDrive/Desktop/JR Level 3 Book A.pdf',
    'C:/Users/PC/OneDrive/Desktop/Abacus level SR 2.pdf',
    'C:/Users/PC/OneDrive/Desktop/ABACUS BOOK LEVEL- 3.pdf',
    'C:/Users/PC/OneDrive/Desktop/new abacus book level 4.pdf'
];

let cachedPdfjs = null;

function ensureDataDir() {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
}

function ensureSourceConfig() {
    ensureDataDir();
    if (!fs.existsSync(SOURCE_CONFIG_FILE)) {
        fs.writeFileSync(SOURCE_CONFIG_FILE, JSON.stringify({
            schemaVersion: 1,
            files: DEFAULT_SOURCE_FILES
        }, null, 2), 'utf8');
    }
}

function readSourceConfig() {
    ensureSourceConfig();
    try {
        const raw = fs.readFileSync(SOURCE_CONFIG_FILE, 'utf8');
        const parsed = raw.trim() ? JSON.parse(raw) : {};
        if (!Array.isArray(parsed.files)) {
            return DEFAULT_SOURCE_FILES.slice();
        }
        return parsed.files
            .map(filePath => String(filePath || '').trim())
            .filter(Boolean);
    } catch {
        return DEFAULT_SOURCE_FILES.slice();
    }
}

function readSourceCache() {
    ensureDataDir();
    if (!fs.existsSync(SOURCE_CACHE_FILE)) return null;
    try {
        const raw = fs.readFileSync(SOURCE_CACHE_FILE, 'utf8');
        return raw.trim() ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function writeSourceCache(cache) {
    ensureDataDir();
    const tempPath = `${SOURCE_CACHE_FILE}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(cache, null, 2), 'utf8');
    fs.renameSync(tempPath, SOURCE_CACHE_FILE);
}

function buildStandardFontUrl() {
    const standardFontDir = path.join(ROOT_DIR, 'node_modules', 'pdfjs-dist', 'standard_fonts');
    const fileUrl = pathToFileURL(standardFontDir).href.replace(/\/$/, '');
    return `${fileUrl}/`;
}

async function loadPdfjs() {
    if (cachedPdfjs) return cachedPdfjs;
    cachedPdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
    return cachedPdfjs;
}

function hashBuffer(buffer) {
    return crypto.createHash('sha1').update(buffer).digest('hex');
}

function normalizeText(rawText) {
    return String(rawText || '')
        .replace(/\r/g, '\n')
        .replace(/[‐‑‒–—−]/g, '-')
        .replace(/[×xX]/g, 'X')
        .replace(/[÷]/g, '÷')
        .replace(/[ \t]+/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

function groupPdfTextItems(items) {
    const lines = [];
    let currentLine = [];
    let previousY = null;

    for (const item of items) {
        const text = String(item?.str || '').trim();
        if (!text) continue;

        const y = Number(item?.transform?.[5] || 0);
        if (previousY !== null && Math.abs(y - previousY) > 2.4) {
            if (currentLine.length) {
                lines.push(currentLine.join(' ').replace(/\s+/g, ' ').trim());
            }
            currentLine = [];
        }

        currentLine.push(text);
        previousY = y;
    }

    if (currentLine.length) {
        lines.push(currentLine.join(' ').replace(/\s+/g, ' ').trim());
    }

    return lines
        .map(line => normalizeText(line))
        .filter(Boolean);
}

async function extractPdfPages(filePath) {
    const pdfjs = await loadPdfjs();
    const data = new Uint8Array(fs.readFileSync(filePath));
    const document = await pdfjs.getDocument({
        data,
        useWorkerFetch: false,
        isEvalSupported: false,
        standardFontDataUrl: buildStandardFontUrl()
    }).promise;

    const pages = [];
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
        const page = await document.getPage(pageNumber);
        const textContent = await page.getTextContent();
        const lines = groupPdfTextItems(textContent.items || []);
        pages.push({
            page: pageNumber,
            text: normalizeText(lines.join('\n'))
        });
    }

    return pages;
}

async function extractDocxPages(filePath) {
    const result = await mammoth.extractRawText({ path: filePath });
    const normalized = normalizeText(result.value || '');
    const pages = normalized
        .split(/\n\s*DATE:\s*\n/gi)
        .map(part => normalizeText(part))
        .filter(Boolean)
        .map((text, index) => ({
            page: index + 1,
            text
        }));

    return pages.length ? pages : [{ page: 1, text: normalized }];
}

function buildSourceRecord(sourceId, pageNumber, sequence, report, confidence) {
    const question = SorobanShared.createQuestionFromSequence(sequence);
    return {
        sourceId,
        page: pageNumber,
        sequence: question.sequence.slice(),
        nums: question.nums.slice(),
        answer: question.answer,
        expr: question.expr,
        category: report.overallCategory,
        confidence,
        digitCount: SorobanShared.getSequenceDigitCount(question.sequence),
        direction: report.direction
    };
}

function extractExplicitAddSubSeeds(pageText, sourceId, pageNumber, dedupe) {
    const records = [];
    const expressionRegex = /(?<![-\d])(\d{1,7})\s*([+\-])\s*(\d{1,7})(?!\d)/g;
    let match = expressionRegex.exec(pageText);

    while (match) {
        const left = Number(match[1]);
        const operator = match[2];
        const right = Number(match[3]);
        const sequence = operator === '-' ? [left, -right] : [left, right];
        const signature = `${sourceId}:${pageNumber}:${sequence.join(',')}`;

        if (!dedupe.has(signature)) {
            const report = SorobanShared.classifySequence(sequence);
            if (report.valid) {
                dedupe.add(signature);
                records.push(buildSourceRecord(sourceId, pageNumber, sequence, report, 0.99));
            }
        }

        match = expressionRegex.exec(pageText);
    }

    return records;
}

function createEmptyCategoryMap() {
    return SorobanShared.SOURCE_CATEGORY_KEYS.reduce((accumulator, key) => {
        accumulator[key] = [];
        return accumulator;
    }, {});
}

function mergeCategoryRecord(categories, record) {
    if (!record || !record.category || !categories[record.category]) return;
    categories[record.category].push(record);
}

function getFileSnapshot(filePath) {
    if (!fs.existsSync(filePath)) {
        return {
            exists: false,
            mtimeMs: null,
            size: null
        };
    }

    const stats = fs.statSync(filePath);
    return {
        exists: true,
        mtimeMs: stats.mtimeMs,
        size: stats.size
    };
}

function isCacheFresh(cache, configuredFiles) {
    if (!cache || !Array.isArray(cache.files)) return false;
    if (cache.files.length !== configuredFiles.length) return false;

    for (let index = 0; index < configuredFiles.length; index += 1) {
        const configuredPath = configuredFiles[index];
        const cachedMeta = cache.files[index];
        if (!cachedMeta || cachedMeta.path !== configuredPath) return false;

        const snapshot = getFileSnapshot(configuredPath);
        if (snapshot.exists !== Boolean(cachedMeta.exists)) return false;
        if (snapshot.exists) {
            if (Number(snapshot.mtimeMs) !== Number(cachedMeta.mtimeMs)) return false;
            if (Number(snapshot.size) !== Number(cachedMeta.size)) return false;
        }
    }

    return true;
}

async function buildCacheFromConfiguredFiles(configuredFiles) {
    const categories = createEmptyCategoryMap();
    const sources = [];
    const dedupe = new Set();
    const filesMeta = [];

    for (const configuredPath of configuredFiles) {
        const snapshot = getFileSnapshot(configuredPath);
        filesMeta.push({
            path: configuredPath,
            exists: snapshot.exists,
            mtimeMs: snapshot.mtimeMs,
            size: snapshot.size
        });

        if (!snapshot.exists) {
            sources.push({
                sourceId: null,
                kind: path.extname(configuredPath).replace('.', '').toLowerCase() || 'unknown',
                exists: false,
                pageCount: 0,
                extractedCount: 0
            });
            continue;
        }

        const buffer = fs.readFileSync(configuredPath);
        const sourceId = hashBuffer(buffer).slice(0, 16);
        const extension = path.extname(configuredPath).toLowerCase();
        const extractor = extension === '.docx' ? extractDocxPages : extractPdfPages;
        const pages = await extractor(configuredPath);

        let extractedCount = 0;
        for (const page of pages) {
            const pageRecords = extractExplicitAddSubSeeds(page.text, sourceId, page.page, dedupe);
            pageRecords.forEach(record => mergeCategoryRecord(categories, record));
            extractedCount += pageRecords.length;
        }

        sources.push({
            sourceId,
            kind: extension.replace('.', '') || 'unknown',
            exists: true,
            pageCount: pages.length,
            extractedCount
        });
    }

    const totals = SorobanShared.SOURCE_CATEGORY_KEYS.reduce((accumulator, key) => {
        accumulator[key] = categories[key].length;
        return accumulator;
    }, {});

    return {
        schemaVersion: 1,
        generatedAt: new Date().toISOString(),
        files: filesMeta,
        sources,
        categories,
        totals
    };
}

async function loadSorobanSourceCache(options = {}) {
    const force = Boolean(options.force);
    const configuredFiles = readSourceConfig();
    const cached = readSourceCache();

    if (!force && isCacheFresh(cached, configuredFiles)) {
        return cached;
    }

    const rebuilt = await buildCacheFromConfiguredFiles(configuredFiles);
    writeSourceCache(rebuilt);
    return rebuilt;
}

function serializeCacheForClient(cache) {
    return {
        schemaVersion: cache.schemaVersion,
        generatedAt: cache.generatedAt,
        sources: Array.isArray(cache.sources) ? cache.sources.map(source => ({
            sourceId: source.sourceId,
            kind: source.kind,
            exists: Boolean(source.exists),
            pageCount: source.pageCount,
            extractedCount: source.extractedCount
        })) : [],
        categories: cache.categories || createEmptyCategoryMap(),
        totals: cache.totals || {}
    };
}

module.exports = {
    DATA_DIR,
    SOURCE_CONFIG_FILE,
    SOURCE_CACHE_FILE,
    DEFAULT_SOURCE_FILES,
    ensureSourceConfig,
    loadSorobanSourceCache,
    serializeCacheForClient
};
