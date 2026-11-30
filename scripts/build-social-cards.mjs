#!/usr/bin/env node
// Generates deterministic 1200x630 per-page social share cards in the warm
// archival light theme for every HTML page built into dist/ and injects
// complete Open Graph and X (Twitter) summary_large_image PNG metadata into
// each page head (replacing the unsupported SVG og:image).
//
// Usage:
//   node scripts/build-social-cards.mjs
//   node scripts/build-social-cards.mjs --write-public
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const PUBLIC_DIR = path.join(ROOT, 'public');

const SITE_URL = (process.env.SITE_URL ?? 'https://bitcoinuniverseio.github.io').replace(/\/+$/, '');
const RAW_BASE = (process.env.BASE_PATH ?? '/docs-wallet').replace(/\/+$/, '');
const BASE_PATH = RAW_BASE && !RAW_BASE.startsWith('/') ? `/${RAW_BASE}` : RAW_BASE;
const SITE_ORIGIN_PREFIX = `${SITE_URL}${BASE_PATH}`;

const RENDERER_VERSION = 'bu-docs-wallet-v1';
const SITE_NAME = 'Universe Wallet Docs - Bitcoin Universe';
const DEFAULT_DESCRIPTION =
  'How to hold, receive, send, and protect Bitcoin digital artifacts in Universe Wallet, the self-custody browser and web wallet.';
const SANS =
  'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Liberation Sans, DejaVu Sans, Noto Sans, sans-serif';
const MONO =
  'JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Liberation Mono, DejaVu Sans Mono, monospace';

const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_PNG_BYTES = 195 * 1024;

function escXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function decodeHtml(str) {
  return String(str ?? '')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#([0-9]+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\u2014/g, ' - ')
    .replace(/\s+/g, ' ')
    .trim();
}

function charUnits(ch) {
  if ('WM@#%&'.includes(ch)) return 1.25;
  if ('ilIjtfr1.,:;!| '.includes(ch)) return 0.55;
  if (ch >= 'A' && ch <= 'Z') return 1.1;
  return 0.92;
}

function measureUnits(str) {
  let w = 0;
  for (const ch of str) w += charUnits(ch);
  return w;
}

function wrapLines(text, maxUnits, maxLines) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const words = clean.split(' ');
  const lines = [];
  let cur = '';
  let truncated = false;
  for (const word of words) {
    const candidate = cur ? `${cur} ${word}` : word;
    if (measureUnits(candidate) <= maxUnits || !cur) {
      cur = candidate;
    } else {
      if (lines.length === maxLines - 1) {
        truncated = true;
        break;
      }
      lines.push(cur);
      cur = word;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  if (truncated && lines.length > 0) {
    let last = lines[lines.length - 1];
    while (last.length > 3 && measureUnits(`${last}...`) > maxUnits) {
      last = last.slice(0, -1).trimEnd();
    }
    lines[lines.length - 1] = `${last}...`;
  }
  return lines.slice(0, maxLines);
}

function renderUniverseMark(x, y, size, cellFill, litFill) {
  const gap = Math.round(size * 0.14);
  const cell = (size - gap * 2) / 3;
  const r = Math.max(1.5, cell * 0.22);
  let out = `<g transform="translate(${x} ${y})">`;
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      const lit = row === 1 && col === 1;
      const cx = (col * (cell + gap)).toFixed(1);
      const cy = (row * (cell + gap)).toFixed(1);
      out += `<rect x="${cx}" y="${cy}" width="${cell.toFixed(1)}" height="${cell.toFixed(1)}" rx="${r.toFixed(1)}" fill="${lit ? litFill : cellFill}"/>`;
    }
  }
  out += '</g>';
  return out;
}

function classifyRoute(route, title, description) {
  const cleanRoute = route === '' ? '/' : route;
  const host = SITE_URL.replace(/^https?:\/\//, '') + BASE_PATH;

  if (cleanRoute === '/') {
    return {
      eyebrow: 'Wallet Documentation',
      headline: 'Universe Wallet Field Guide',
      description: description || DEFAULT_DESCRIPTION,
      accent: '#D97706',
      accentSoft: '#FEF3E2',
      accentBorder: '#F2C585',
      panelHeader: 'Self-Custody Spec',
      rows: [
        { label: 'Custody', value: 'Keys encrypted on your device' },
        { label: 'Protection', value: 'Artifact-aware UTXO guard' },
        { label: 'Signing', value: 'Human-readable PSBT review' },
        { label: 'Surfaces', value: 'Web & Browser Extension', highlight: true },
      ],
      footerHost: host,
      footerPath: '/',
    };
  }

  if (cleanRoute.startsWith('/safety/') || cleanRoute.startsWith('/emergency') || cleanRoute.startsWith('/safety-lab')) {
    return {
      eyebrow: 'Safety & Recovery',
      headline: title,
      description,
      accent: '#059669',
      accentSoft: '#ECFDF5',
      accentBorder: '#A7F3D0',
      panelHeader: 'Security Model',
      rows: [
        { label: 'Custody', value: 'Zero server-side key access' },
        { label: 'Recovery', value: 'Verified seed & backup guides' },
        { label: 'Privacy', value: 'No wallet data in URLs' },
        { label: 'Reference', value: 'Universe Wallet Safety', highlight: true },
      ],
      footerHost: host,
      footerPath: cleanRoute,
    };
  }

  if (cleanRoute.startsWith('/developers/')) {
    return {
      eyebrow: 'Provider API',
      headline: title,
      description,
      accent: '#0284C7',
      accentSoft: '#F0F9FF',
      accentBorder: '#BAE6FD',
      panelHeader: 'Developer Spec',
      rows: [
        { label: 'Interface', value: 'Browser & Web Provider API' },
        { label: 'Signing', value: 'PSBT & message verification' },
        { label: 'Permissions', value: 'Origin-scoped approvals' },
        { label: 'Reference', value: 'Machine-Readable Contract', highlight: true },
      ],
      footerHost: host,
      footerPath: cleanRoute,
    };
  }

  if (cleanRoute.startsWith('/simulator') || cleanRoute.startsWith('/studio') || cleanRoute.startsWith('/atlas')) {
    return {
      eyebrow: 'Interactive Lab',
      headline: title,
      description,
      accent: '#0284C7',
      accentSoft: '#F0F9FF',
      accentBorder: '#BAE6FD',
      panelHeader: 'Safe Practice',
      rows: [
        { label: 'Environment', value: 'Practice without real funds' },
        { label: 'Inspection', value: 'Fee, UTXO & PSBT review' },
        { label: 'Custody', value: 'Local browser execution' },
        { label: 'Surface', value: 'Universe Wallet Docs Lab', highlight: true },
      ],
      footerHost: host,
      footerPath: cleanRoute,
    };
  }

  return {
    eyebrow: cleanRoute.startsWith('/concepts/')
      ? 'Core Concepts'
      : cleanRoute.startsWith('/tasks/')
        ? 'Task Guide'
        : cleanRoute.startsWith('/assets/')
          ? 'Assets & Protocols'
          : 'Wallet Guide',
    headline: title,
    description,
    accent: '#D97706',
    accentSoft: '#FEF3E2',
    accentBorder: '#F2C585',
    panelHeader: 'Wallet Security',
    rows: [
      { label: 'Custody', value: 'Self-custody keys on device' },
      { label: 'Protection', value: 'Artifact-aware UTXO guard' },
      { label: 'Signing', value: 'Clear human-readable PSBT' },
      { label: 'Surfaces', value: 'Web & Browser Extension', highlight: true },
    ],
    footerHost: host,
    footerPath: cleanRoute,
  };
}

function buildCardSvg(spec) {
  const bg = '#F7F4EC';
  const surface = '#FFFFFF';
  const surfaceAlt = '#EFECE3';
  const border = '#DDD6C6';
  const gridColor = '#E7E1D3';
  const ink = '#131722';
  const muted = '#555E6E';
  const subtle = '#778091';
  const cellFill = '#262C38';
  const { accent, accentSoft, accentBorder } = spec;

  const titleLen = measureUnits(spec.headline);
  const titleSize = titleLen > 36 ? 40 : titleLen > 24 ? 46 : 54;
  const titleMaxUnits = titleLen > 36 ? 25 : titleLen > 24 ? 21.5 : 18.5;
  const titleLines = wrapLines(spec.headline, titleMaxUnits, 3);
  const titleLineHeight = Math.round(titleSize * 1.18);
  const descLines = wrapLines(spec.description, 44, 3);

  const eyebrowText = String(spec.eyebrow || 'WALLET DOCS').toUpperCase();
  const pillW = Math.min(340, Math.max(136, Math.round(measureUnits(eyebrowText) * 9.8 + 44)));

  const panelX = 768;
  const panelY = 128;
  const panelW = 368;
  const panelH = 384;
  const titleStartY = 236;
  const descStartY = titleStartY + titleLines.length * titleLineHeight + 22;

  let gridLines = '';
  for (let gx = 720; gx <= 1200; gx += 48) {
    gridLines += `<line x1="${gx}" y1="0" x2="${gx}" y2="630" stroke="${gridColor}" stroke-width="1"/>`;
  }
  for (let gy = 0; gy <= 630; gy += 48) {
    gridLines += `<line x1="720" y1="${gy}" x2="1200" y2="${gy}" stroke="${gridColor}" stroke-width="1"/>`;
  }

  const rowsSvg = spec.rows
    .slice(0, 4)
    .map((row, idx) => {
      const ry = panelY + 96 + idx * 68;
      const valLines = wrapLines(row.value, 30, 1);
      return `
      <text x="${panelX + 28}" y="${ry}" fill="${subtle}" font-family="${MONO}" font-size="13" font-weight="600" letter-spacing="1.4">${escXml(row.label.toUpperCase())}</text>
      <text x="${panelX + 28}" y="${ry + 25}" fill="${row.highlight ? accent : ink}" font-family="${SANS}" font-size="17.5" font-weight="600">${escXml(valLines[0] ?? row.value)}</text>
      ${idx < spec.rows.length - 1 ? `<line x1="${panelX + 28}" y1="${ry + 43}" x2="${panelX + panelW - 28}" y2="${ry + 43}" stroke="${border}" stroke-width="1"/>` : ''}`;
    })
    .join('');

  const footerPathDisplay =
    spec.footerPath.length > 34 ? `${spec.footerPath.slice(0, 31)}...` : spec.footerPath;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${bg}"/>
  <g opacity="0.65">${gridLines}</g>
  <rect x="0" y="0" width="1200" height="6" fill="${accent}"/>
  <rect x="28" y="28" width="1144" height="574" rx="18" fill="none" stroke="${border}" stroke-width="1.2"/>

  ${renderUniverseMark(64, 62, 38, cellFill, '#F7931A')}
  <text x="118" y="80" fill="${ink}" font-family="${SANS}" font-size="21" font-weight="700" letter-spacing="-0.2">Universe Wallet</text>
  <text x="118" y="102" fill="${muted}" font-family="${MONO}" font-size="13" font-weight="500" letter-spacing="1.2">BITCOIN UNIVERSE DOCS</text>

  <rect x="64" y="142" width="${pillW}" height="34" rx="17" fill="${accentSoft}" stroke="${accentBorder}" stroke-width="1.2"/>
  <circle cx="84" cy="159" r="4.5" fill="${accent}"/>
  <text x="98" y="164" fill="${accent}" font-family="${MONO}" font-size="13" font-weight="700" letter-spacing="1.3">${escXml(eyebrowText)}</text>

  ${titleLines.map((line, i) => `<text x="64" y="${titleStartY + i * titleLineHeight}" fill="${ink}" font-family="${SANS}" font-size="${titleSize}" font-weight="800" letter-spacing="-1.2">${escXml(line)}</text>`).join('\n  ')}
  ${descLines.map((line, i) => `<text x="64" y="${descStartY + i * 31}" fill="${muted}" font-family="${SANS}" font-size="20.5" font-weight="400">${escXml(line)}</text>`).join('\n  ')}

  <rect x="${panelX}" y="${panelY}" width="${panelW}" height="${panelH}" rx="16" fill="${surface}" stroke="${border}" stroke-width="1.5"/>
  <path d="M ${panelX + 16} ${panelY} H ${panelX + panelW - 16} Q ${panelX + panelW} ${panelY} ${panelX + panelW} ${panelY + 16} V ${panelY + 58} H ${panelX} V ${panelY + 16} Q ${panelX} ${panelY} ${panelX + 16} ${panelY} Z" fill="${surfaceAlt}"/>
  <line x1="${panelX}" y1="${panelY + 58}" x2="${panelX + panelW}" y2="${panelY + 58}" stroke="${border}" stroke-width="1.2"/>
  <circle cx="${panelX + 26}" cy="${panelY + 29}" r="5" fill="${accent}"/>
  <text x="${panelX + 42}" y="${panelY + 34}" fill="${ink}" font-family="${MONO}" font-size="14" font-weight="700" letter-spacing="1.4">${escXml(spec.panelHeader.toUpperCase())}</text>
  ${rowsSvg}

  <line x1="64" y1="540" x2="1136" y2="540" stroke="${border}" stroke-width="1.2"/>
  <text x="64" y="574" fill="${ink}" font-family="${MONO}" font-size="15.5" font-weight="600">${escXml(spec.footerHost)}</text>
  <text x="1136" y="574" text-anchor="end" fill="${subtle}" font-family="${MONO}" font-size="15" font-weight="500">${escXml(footerPathDisplay)}</text>
</svg>`;
}

function walkHtml(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (name === 'pagefind' || name === 'social-cards' || name === '_astro') continue;
      walkHtml(full, out);
    } else if (name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

function routeFromHtmlFile(file) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'/index.html'.length)}/`;
  return `/${rel}`;
}

function slugFromRoute(route) {
  if (route === '/' || route === '') return 'home';
  const cleaned = route
    .replace(/^\/+|\/+$/g, '')
    .replace(/\.html$/i, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
  return (cleaned || 'page').slice(0, 64);
}

function extractMeta(html, route) {
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const rawTitle = titleMatch ? decodeHtml(titleMatch[1]) : 'Universe Wallet';
  const pageTitle =
    rawTitle
      .replace(/\s*\|\s*Universe Wallet\s*$/i, '')
      .trim() || 'Universe Wallet';

  const descMatch =
    html.match(/<meta\s+[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) ??
    html.match(/<meta\s+[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i);
  const description = (descMatch ? decodeHtml(descMatch[1]) : '') || DEFAULT_DESCRIPTION;

  const linkMatch = html.match(/<link\s+[^>]*rel=["']canon[a-z]+["'][^>]*href=["']([^"']+)["']/i);
  const pageUrl = linkMatch ? linkMatch[1] : `${SITE_ORIGIN_PREFIX}${route === '/404.html' ? '/' : route}`;

  return { rawTitle, pageTitle, description, pageUrl };
}

function injectSocialMeta(html, meta) {
  const stripped = html
    .replace(/<meta\s+[^>]*(?:property=["']og:[^"']*["']|name=["']twitter:[^"']*["'])[^>]*>\s*/gi, '');

  const block = [
    `<meta property="og:site_name" content="${escXml(SITE_NAME)}">`,
    `<meta property="og:type" content="${meta.isHome ? 'website' : 'article'}">`,
    `<meta property="og:url" content="${escXml(meta.pageUrl)}">`,
    `<meta property="og:title" content="${escXml(meta.ogTitle)}">`,
    `<meta property="og:description" content="${escXml(meta.description)}">`,
    `<meta property="og:image" content="${escXml(meta.imageUrl)}">`,
    `<meta property="og:image:secure_url" content="${escXml(meta.imageUrl)}">`,
    '<meta property="og:image:type" content="image/png">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${escXml(meta.imageAlt)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:site" content="@bitcoinunified">',
    `<meta name="twitter:title" content="${escXml(meta.ogTitle)}">`,
    `<meta name="twitter:description" content="${escXml(meta.description)}">`,
    `<meta name="twitter:image" content="${escXml(meta.imageUrl)}">`,
    `<meta name="twitter:image:alt" content="${escXml(meta.imageAlt)}">`,
  ].join('\n');

  if (!/<\/head>/i.test(stripped)) {
    throw new Error(`Missing </head> closing tag in ${meta.file}`);
  }
  return stripped.replace(/<\/head>/i, `${block}\n</head>`);
}

function verifyPngBuffer(buf, label) {
  if (buf.length < 24 || !buf.subarray(0, 8).equals(PNG_SIG)) {
    throw new Error(`Invalid PNG signature for ${label}`);
  }
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (width !== 1200 || height !== 630) {
    throw new Error(`Expected 1200x630 PNG for ${label}, got ${width}x${height}`);
  }
  if (buf.length > MAX_PNG_BYTES) {
    throw new Error(`PNG ${label} is ${(buf.length / 1024).toFixed(1)} KB, exceeding 195 KB limit`);
  }
}

async function renderSpec(spec) {
  const svg = buildCardSvg(spec);
  const buf = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  verifyPngBuffer(buf, spec.footerPath);
  return buf;
}

if (process.argv.includes('--write-public')) {
  const homeSpec = classifyRoute('/', 'Universe Wallet', DEFAULT_DESCRIPTION);
  const buf = await renderSpec(homeSpec);
  mkdirSync(PUBLIC_DIR, { recursive: true });
  const out = path.join(PUBLIC_DIR, 'social-card.png');
  writeFileSync(out, buf);
  console.log(`Wrote ${out} (1200x630, ${(buf.length / 1024).toFixed(1)} KB)`);
  process.exit(0);
}

const outCardsDir = path.join(DIST_DIR, 'social-cards');
mkdirSync(outCardsDir, { recursive: true });

const htmlFiles = walkHtml(DIST_DIR);
const renderedCache = new Map();
let processed = 0;
let skippedRedirects = 0;
let homeBuffer = null;

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  if (/<meta\s+http-equiv=["']refresh["']/i.test(html)) {
    skippedRedirects += 1;
    continue;
  }

  const route = routeFromHtmlFile(file);
  const { rawTitle, pageTitle, description, pageUrl } = extractMeta(html, route);
  const is404 = route === '/404.html';
  const spec = classifyRoute(is404 ? '/' : route, is404 ? 'Universe Wallet' : pageTitle, description);
  const hash = createHash('sha256')
    .update(RENDERER_VERSION)
    .update(JSON.stringify(spec))
    .digest('hex')
    .slice(0, 12);

  const slug = slugFromRoute(is404 ? '/' : route);
  const filename = `${slug}.${hash}.png`;
  const diskPath = path.join(outCardsDir, filename);

  let buf = renderedCache.get(filename);
  if (!buf) {
    buf = await renderSpec(spec);
    writeFileSync(diskPath, buf);
    renderedCache.set(filename, buf);
  }
  if (route === '/') homeBuffer = buf;

  const imageUrl = `${SITE_ORIGIN_PREFIX}/social-cards/${filename}`;
  const ogTitle = route === '/' ? SITE_NAME : rawTitle;
  const imageAlt = `${spec.headline} - ${SITE_NAME}`;

  const updated = injectSocialMeta(html, {
    file,
    isHome: route === '/',
    pageUrl,
    ogTitle,
    description,
    imageUrl,
    imageAlt,
  });

  const ogImages = updated.match(/property="og:image"/g) ?? [];
  if (ogImages.length !== 1) {
    throw new Error(`Expected 1 og:image in ${file}, found ${ogImages.length}`);
  }
  if (/property="og:image"[^>]*\.svg"/i.test(updated)) {
    throw new Error(`SVG og:image detected in ${file}`);
  }
  if (!updated.includes('name="twitter:card" content="summary_large_image"')) {
    throw new Error(`Missing twitter:card summary_large_image in ${file}`);
  }
  writeFileSync(file, updated, 'utf8');
  processed += 1;
}

if (homeBuffer) {
  writeFileSync(path.join(DIST_DIR, 'social-card.png'), homeBuffer);
}

console.log(
  `docs-wallet social cards: generated ${renderedCache.size} PNGs for ${processed} pages (skipped ${skippedRedirects} redirects).`,
);
