#!/usr/bin/env node
/**
 * Build one offline HTML file of the whole project.
 *
 *   node tools/build-offline.js
 *   → Olympic-Gym-Offline.html  (in the project root)
 *
 * It inlines every stylesheet, script and image from the repo, embeds the
 * Programs and Nutrition apps as srcdoc iframes, and embeds the Google web
 * fonts as base64 so the design still looks right without a network.
 *
 * Not inlined (they need internet and are optional):
 *   Chart.js, mammoth, Tesseract (CDN) and the PDF export (jsPDF/html2canvas).
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'Olympic-Gym-Offline.html');
const FONT_CSS_URL =
  'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@400;600;700;800&family=Barlow:wght@400;500;600&display=swap';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36';

const MIME = {
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf'
};

const read = p => fs.readFileSync(p, 'utf8');
const exists = p => fs.existsSync(p);

function dataUri(abs) {
  const mime = MIME[path.extname(abs).toLowerCase()] || 'application/octet-stream';
  return `data:${mime};base64,${fs.readFileSync(abs).toString('base64')}`;
}

/* ── CSS: inline @import, url() images and fonts ─────────────── */
function inlineCss(cssText, cssDir, seen = new Set()) {
  cssText = cssText.replace(/@import\s+(?:url\()?\s*(['"]?)([^'")\s]+)\1\s*\)?\s*;/gi,
    (m, q, href) => {
      if (/^https?:/i.test(href)) return m;
      const abs = path.resolve(cssDir, href.split('?')[0]);
      if (!exists(abs) || seen.has(abs)) return '';
      seen.add(abs);
      return inlineCss(read(abs), path.dirname(abs), seen);
    });

  return cssText.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (m, q, ref) => {
    if (/^(data:|https?:|#)/i.test(ref)) return m;
    const abs = path.resolve(cssDir, ref.split('?')[0]);
    return exists(abs) ? `url("${dataUri(abs)}")` : m;
  });
}

/* ── Fonts: keep the latin subset only, embed as base64 ──────── */
async function buildFontCss() {
  try {
    const css = await fetch(FONT_CSS_URL, { headers: { 'User-Agent': UA } }).then(r => r.text());
    const blocks = [...css.matchAll(/\/\*\s*([a-z-]+)\s*\*\/\s*(@font-face\s*\{[^}]*\})/g)]
      .filter(b => b[1] === 'latin')
      .map(b => b[2]);

    const cache = new Map();
    const out = [];
    for (const block of blocks) {
      const url = (block.match(/url\((https:[^)]+\.woff2)\)/) || [])[1];
      if (!url) { out.push(block); continue; }
      if (!cache.has(url)) {
        const buf = Buffer.from(await fetch(url, { headers: { 'User-Agent': UA } }).then(r => r.arrayBuffer()));
        cache.set(url, `data:font/woff2;base64,${buf.toString('base64')}`);
      }
      out.push(block.replace(/url\(https:[^)]+\)/, `url(${cache.get(url)})`));
    }
    console.log(`  fonts: ${out.length} latin faces, ${(cache.size)} files`);
    return out.join('\n');
  } catch (e) {
    console.warn('  fonts: download failed, the file will use system fonts —', e.message);
    return '';
  }
}

/* ── One app page → fully self-contained HTML string ─────────── */
function buildPage(relPath, fontCss) {
  const abs = path.join(ROOT, relPath);
  const dir = path.dirname(abs);
  let html = read(abs);

  // stylesheets (local only; Google font links are dropped and rebuilt below)
  html = html.replace(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi, tag => {
    const href = (tag.match(/href=["']([^"']+)["']/i) || [])[1];
    if (!href || /^https?:/i.test(href)) return '';
    const file = path.resolve(dir, href);
    return exists(file) ? `<style>\n${inlineCss(read(file), path.dirname(file))}\n</style>` : tag;
  });
  html = html.replace(/<link\b[^>]*(preconnect|fonts\.googleapis)[^>]*>/gi, '');

  // local scripts (CDN scripts stay as tags; they are guarded and optional)
  html = html.replace(/<script\b([^>]*?)\ssrc=["']([^"']+)["']([^>]*)><\/script>/gi, (tag, pre, src, post) => {
    if (/^https?:/i.test(src)) return tag;
    const file = path.resolve(dir, src);
    if (!exists(file)) return tag;
    const js = read(file).replace(/<\/script/gi, '<\\/script');
    return `<script${pre}${post}>\n${js}\n</script>`;
  });

  // local images
  html = html.replace(/<img\b([^>]*?)\ssrc=["']([^"']+)["']/gi, (tag, pre, src) => {
    if (/^(data:|https?:)/i.test(src)) return tag;
    const file = path.resolve(dir, src);
    return exists(file) ? `<img${pre} src="${dataUri(file)}"` : tag;
  });

  // local icon links (apple-touch-icon, favicon)
  html = html.replace(/<link\b([^>]*)>/gi, tag => {
    if (!/rel=["'](icon|apple-touch-icon)["']/i.test(tag)) return tag;
    const href = (tag.match(/href=["']([^"']+)["']/i) || [])[1];
    if (!href || /^(data:|https?:)/i.test(href)) return tag;
    const file = path.resolve(dir, href);
    return exists(file) ? tag.replace(href, dataUri(file)) : tag;
  });

  if (fontCss) {
    html = html.replace(/<\/head>/i, `<style>\n${fontCss}\n</style>\n</head>`);
  }
  return html;
}

/* UTF-8 safe base64 ↔ HTML */
const encode = s => Buffer.from(s, 'utf8').toString('base64');

const LOADER = `
<script id="offline-programs" type="text/plain">__PROGRAMS__</script>
<script id="offline-nutrition" type="text/plain">__NUTRITION__</script>
<script>
function ogOfflinePage(id){
  var raw = atob(document.getElementById(id).textContent.trim());
  var bytes = new Uint8Array(raw.length);
  for (var i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return new TextDecoder('utf-8').decode(bytes);
}
</script>`;

(async () => {
  console.log('Building the offline file…');
  const fontCss = await buildFontCss();

  const programs = buildPage('programs/index.html', fontCss);
  const nutrition = buildPage('nutrition/index.html', fontCss);

  // Shell: keep a marker where the app data must be inserted before shell.js runs
  const shellSrc = read(path.join(ROOT, 'index.html'))
    .replace('<script src="assets/js/shield-b64.js"></script>', '<!--OFFLINE-DATA-->\n  <script src="assets/js/shield-b64.js"></script>');
  fs.writeFileSync(path.join(ROOT, '.offline-shell.html'), shellSrc);
  let shell = buildPage('.offline-shell.html', fontCss);
  fs.unlinkSync(path.join(ROOT, '.offline-shell.html'));

  // Point the two iframes at the embedded pages instead of files
  shell = shell
    .replace("EL.programs.src = 'programs/index.html';", "EL.programs.srcdoc = ogOfflinePage('offline-programs');")
    .replace("EL.nutrition.src = 'nutrition/index.html';", "EL.nutrition.srcdoc = ogOfflinePage('offline-nutrition');");

  if (!shell.includes('ogOfflinePage')) throw new Error('iframe patch did not apply');

  shell = shell.replace('<!--OFFLINE-DATA-->', LOADER
    .replace('__PROGRAMS__', encode(programs))
    .replace('__NUTRITION__', encode(nutrition)));

  fs.writeFileSync(OUT, shell, 'utf8');
  console.log(`Done: ${path.relative(ROOT, OUT)}  ${(fs.statSync(OUT).size / 1048576).toFixed(2)} MB`);
})().catch(e => { console.error('Build failed:', e); process.exit(1); });
