#!/usr/bin/env node
/* Build a truly standalone Olympic Gym Projects HTML file.
 *
 *   node tools/build-standalone.js [outfile]
 *
 * Everything local (CSS, JS, vendor libraries, images, fonts) is inlined.
 * The two apps are embedded as escaped HTML strings and written into an
 * about:blank iframe (same-origin on file://), which works with no server.
 * Chart.js and Mammoth are inlined from vendor/; only the Tesseract OCR engine
 * is fetched on demand, because its model data is too large to embed.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = process.argv[2] || path.join(require('os').homedir(), 'Desktop', 'Olympic_Gym_Projects.html');

const MIME = {
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.ttf': 'font/ttf', '.otf': 'font/otf', '.json': 'application/json'
};

function dataUri(file) {
  const ext = path.extname(file).toLowerCase();
  return 'data:' + (MIME[ext] || 'application/octet-stream') + ';base64,' +
    fs.readFileSync(file).toString('base64');
}

function isRemote(v) {
  return /^(?:[a-z]+:)?\/\//i.test(v) || /^(?:data|blob|mailto|tel|javascript):/i.test(v) || v.startsWith('#');
}

/* Escape the sequence that would close the surrounding <script>/<style> tag.
   In JS strings \/ is just /, so runtime behaviour is unchanged. */
function guardClose(code, tag) {
  return code.replace(new RegExp('</' + tag, 'gi'), '<\\/' + tag);
}

function inlineCss(file, seen) {
  seen = seen || new Set();
  const abs = path.resolve(file);
  if (seen.has(abs)) return '';
  seen.add(abs);
  let css = fs.readFileSync(abs, 'utf8');
  const dir = path.dirname(abs);

  css = css.replace(/@import\s+(?:url\(\s*)?(["']?)([^"')\s;]+)\1\s*\)?\s*;/gi,
    function (m, q, href) {
      if (isRemote(href)) return m;
      const f = path.resolve(dir, href.split(/[?#]/)[0]);
      if (!fs.existsSync(f)) return m;
      return inlineCss(f, seen);
    });

  css = css.replace(/url\(\s*(["']?)([^)'"]+)\1\s*\)/gi, function (m, q, url) {
    if (isRemote(url)) return m;
    const f = path.resolve(dir, url.split(/[?#]/)[0]);
    if (!fs.existsSync(f) || !fs.statSync(f).isFile()) return m;
    return 'url("' + dataUri(f) + '")';
  });

  return guardClose(css, 'style');
}

function inlineJs(file) {
  const code = fs.readFileSync(file, 'utf8');
  return guardClose(code, 'script');
}

/* Latin-only Google Fonts, inlined as data URIs. Keeps the bundle working
   offline and inside srcdoc iframes (font faces do not cross documents). */
const FONT_URL = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@400;600;700;800&family=Barlow:wght@400;500;600&display=swap';

async function buildFontCss() {
  try {
    const res = await fetch(FONT_URL, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const css = await res.text();
    const blocks = (css.match(/@font-face\s*\{[^}]*\}/g) || [])
      .filter(function (b) { return /unicode-range:[^;]*U\+0000-00FF/i.test(b); });
    if (!blocks.length) throw new Error('no latin blocks');

    const out = [];
    for (const block of blocks) {
      let replaced = block;
      const urls = [...block.matchAll(/url\(\s*(['"]?)(https:[^)'"]+)\1\s*\)/gi)];
      for (const u of urls) {
        const r = await fetch(u[2]);
        if (!r.ok) throw new Error('font HTTP ' + r.status);
        const buf = Buffer.from(await r.arrayBuffer());
        replaced = replaced.split(u[2]).join('data:font/woff2;base64,' + buf.toString('base64'));
      }
      out.push(replaced);
    }
    console.log('fonts: inlined ' + out.length + ' latin faces');
    return out.join('\n');
  } catch (e) {
    console.warn('fonts: could not inline (' + e.message + '), keeping Google Fonts link');
    return null;
  }
}

function transformHtml(htmlFile, opts) {
  return transformHtmlFromString(fs.readFileSync(htmlFile, 'utf8'), htmlFile, opts);
}

function attr(tag, name) {
  const m = tag.match(new RegExp('\\b' + name + '=["\']([^"\']*)["\']', 'i'));
  return m ? m[1] : null;
}

function jsStringSafe(value) {
  /* \u003C keeps any </script> or <!-- inside the embedded document from
     confusing the HTML parser; JSON.parse on the other side is identical. */
  return JSON.stringify(value)
    .replace(/</g, '\\u003C')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

(async function main() {
  const t0 = Date.now();
  const fontCss = await buildFontCss();

  console.log('bundling programs…');
  const programs = transformHtml(path.join(ROOT, 'programs', 'index.html'), { fontCss });

  console.log('bundling nutrition…');
  const nutrition = transformHtml(path.join(ROOT, 'nutrition', 'index.html'), { fontCss });

  console.log('bundling shell…');
  let shellSrc = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const embed = '<script id="og-embed-data">window.OG_EMBED={programs:' +
    jsStringSafe(programs) + ',nutrition:' + jsStringSafe(nutrition) + '};<\/script>\n' +
    '  <script src="js/shell.js"><\/script>';
  shellSrc = shellSrc.replace(/<script src="js\/shell\.js"><\/script>/, function () { return embed; });
  const shell = transformHtmlFromString(shellSrc, path.join(ROOT, 'index.html'), { shell: true, fontCss });

  const banner = '<!-- Olympic Gym — standalone build. All local assets inlined. -->\n';
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, banner + shell, 'utf8');
  const mb = (fs.statSync(OUT).size / 1048576).toFixed(2);
  console.log('wrote ' + OUT + ' (' + mb + ' MB) in ' + ((Date.now() - t0) / 1000).toFixed(1) + 's');
})().catch(function (e) {
  console.error(e);
  process.exit(1);
});

/* Same pipeline as transformHtml but starting from a string, so the shell can
   receive the embedded apps before its script is inlined. */
function transformHtmlFromString(html, htmlFile, opts) {
  opts = opts || {};
  const dir = path.dirname(htmlFile);

  if (opts.shell) html = html.replace(/<link\b[^>]*\brel=["']manifest["'][^>]*>\s*/gi, '');

  html = html.replace(/<link\b[^>]*\brel=["']stylesheet["'][^>]*>/gi, function (tag) {
    if (/fonts\.googleapis\.com/i.test(tag) && opts.fontCss) {
      return '<style>\n' + opts.fontCss + '\n</style>';
    }
    const href = attr(tag, 'href');
    if (!href || isRemote(href)) return tag;
    const f = path.resolve(dir, href);
    if (!fs.existsSync(f)) return tag;
    return '<style>\n' + inlineCss(f) + '\n</style>';
  });

  html = html.replace(/<script\b([^>]*)\bsrc=["']([^"']+)["']([^>]*)>\s*<\/script>/gi,
    function (tag, pre, src, post) {
      if (isRemote(src)) return tag;
      const f = path.resolve(dir, src);
      if (!fs.existsSync(f)) return tag;
      const attrs = (pre + post).replace(/\s*src=["'][^"']*["']/i, '').trim();
      return '<script' + (attrs ? ' ' + attrs : '') + '>\n' + inlineJs(f) + '\n</script>';
    });

  html = html.replace(/\b(href|src|poster)=(["'])([^"']+)\2/gi, function (m, name, q, v) {
    if (isRemote(v)) return m;
    const f = path.resolve(dir, v.split(/[?#]/)[0]);
    if (!fs.existsSync(f) || !fs.statSync(f).isFile()) return m;
    return name + '=' + q + dataUri(f) + q;
  });

  return html;
}
