#!/usr/bin/env node
// Release checker for static sites. No npm installs needed.
//
//   node check-release.mjs <site-folder> [--url https://site] [--overflow] [--all]
//
//   <site-folder>  the folder that gets deployed
//   --url          also fetch this URL and check its response security headers
//   --overflow     load each page in Playwright (if installed) at 360 and 1440 px
//                  through a local server that applies the folder's _headers;
//                  reports horizontal overflow and console / CSP errors
//   --all          list every finding instead of the first few per check
//
// Exit code 1 if anything FAILs. Read RELEASE.md for what each finding means.

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const argv = process.argv.slice(2);
const flag = (n) => argv.includes(n);
const opt = (n) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : undefined; };
const root = argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--url');
const url = opt('--url');
const SHOW = flag('--all') ? Infinity : 4;

if (!root || !fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
  console.log('Usage: node check-release.mjs <site-folder> [--url https://site] [--overflow] [--all]');
  process.exit(2);
}
const ROOT = path.resolve(root);

// ---------------------------------------------------------------- reporting
const findings = new Map(); // key -> {level, title, hint, items:Set}
function add(level, title, item, hint) {
  const key = level + '|' + title;
  if (!findings.has(key)) findings.set(key, { level, title, hint, items: new Set() });
  if (item) findings.get(key).items.add(item);
}
const pass = (title, item) => add('PASS', title, item);
const warn = (title, item, hint) => add('WARN', title, item, hint);
const fail = (title, item, hint) => add('FAIL', title, item, hint);
const info = (title, item, hint) => add('INFO', title, item, hint);

// ---------------------------------------------------------------- files
const SKIP_DIRS = new Set(['node_modules', '.git', '.cache', '.next', '.svelte-kit']);
const all = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'node_modules') warn('node_modules inside the deploy folder', rel(p), 'Deploy only the build output.');
      if (e.name === '.git') fail('.git folder inside the deploy folder', rel(p), 'It exposes the whole history. Deploy a clean output folder.');
      if (!SKIP_DIRS.has(e.name)) walk(p);
    } else all.push(p);
  }
})(ROOT);
function rel(p) { return path.relative(ROOT, p) || '.'; }
const read = (p) => fs.readFileSync(p, 'utf8');
const htmlFiles = all.filter((p) => /\.html?$/i.test(p));
const jsFiles = all.filter((p) => /\.(m?js|cjs)$/i.test(p));
const cssFiles = all.filter((p) => /\.css$/i.test(p));
const has = (name) => fs.existsSync(path.join(ROOT, name));

// Files that should never ship
for (const p of all) {
  const b = path.basename(p);
  if (/^\.env(\..*)?$/.test(b) && !/\.example$/.test(b)) fail('Secret file in the deploy folder', rel(p));
  else if (/\.(pem|key|p12|pfx)$|^id_(rsa|ed25519)/.test(b)) fail('Private key file in the deploy folder', rel(p));
  else if (/\.(sql|bak|old|orig|log)$|~$/.test(b)) warn('Leftover/backup file in the deploy folder', rel(p));
  else if (/\.map$/.test(b)) info('Source maps are public', rel(p), 'Fine for open code; remove if the source is private.');
}
if (has('package.json')) {
  if (!['package-lock.json', 'pnpm-lock.yaml', 'yarn.lock', 'bun.lockb'].some(has)) warn('package.json without a lockfile', 'package.json', 'Commit the lockfile so builds are reproducible.');
  info('Build tool detected', 'package.json', 'Run `npm audit` and deploy only the build output folder.');
}

// ---------------------------------------------------------------- tiny HTML helpers
function stripComments(s) { return s.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' ')); }
const blank = (x) => x.replace(/[^\n]/g, ' ');
function lineOf(src, idx) { return src.slice(0, idx).split('\n').length; }
function parseAttrs(s) {
  const a = {};
  for (const m of (s || '').matchAll(/([^\s=\/>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) a[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  return a;
}
// Returns {tags:[{name,attrs,index}], scripts:[{attrs,body,index}], styles:[{body,index}], text}
function parseHtml(src) {
  const scripts = [], styles = [];
  let s = stripComments(src);
  s = s.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi, (m, a, body, i) => {
    scripts.push({ attrs: parseAttrs(a), body, index: i });
    return '<script' + a + '>' + blank(body) + '</script>' + blank(m.slice(m.lastIndexOf('</script') + 9));
  });
  s = s.replace(/<style\b([^>]*)>([\s\S]*?)<\/style\s*>/gi, (m, a, body, i) => {
    styles.push({ attrs: parseAttrs(a), body, index: i });
    return '<style' + a + '>' + blank(body) + '</style>' + blank(m.slice(m.lastIndexOf('</style') + 8));
  });
  const tags = [];
  for (const m of s.matchAll(/<([a-zA-Z][\w:-]*)(\s[^<>]*?)?\/?>/g)) tags.push({ name: m[1].toLowerCase(), attrs: parseAttrs(m[2]), raw: m[0], index: m.index });
  const text = s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
  return { tags, scripts, styles, text, src: s };
}
const sha = (alg, s) => `'${alg}-` + crypto.createHash(alg).update(s, 'utf8').digest('base64') + `'`;
const isExternal = (u) => /^(https?:)?\/\//i.test(u || '');
const hostOf = (u) => { try { return new URL(u, 'https://self.invalid/').host; } catch { return ''; } };

// ---------------------------------------------------------------- CSP from config files
function cspFromConfigs() {
  const found = [];
  if (has('_headers')) {
    const m = read(path.join(ROOT, '_headers')).match(/^\/\*\s*\n((?:[ \t]+.*\n?)*)/m);
    const line = m && m[1].split('\n').find((l) => /^\s*Content-Security-Policy\s*:/i.test(l));
    if (line) found.push(['_headers', line.split(/:\s*/).slice(1).join(':').trim()]);
    else found.push(['_headers', null]);
  }
  if (has('vercel.json')) {
    try {
      const j = JSON.parse(read(path.join(ROOT, 'vercel.json')));
      const h = (j.headers || []).flatMap((r) => r.headers || []).find((x) => /content-security-policy$/i.test(x.key));
      found.push(['vercel.json', h ? h.value : null]);
    } catch { warn('vercel.json is not valid JSON', 'vercel.json'); }
  }
  for (const f of ['.htaccess', 'nginx.conf']) if (has(f)) {
    const m = read(path.join(ROOT, f)).match(/Content-Security-Policy"?\s+"([^"]+)"/i);
    found.push([f, m ? m[1] : null]);
  }
  return found;
}
function parseCsp(v) {
  const d = {};
  for (const part of v.split(';')) { const t = part.trim().split(/\s+/); if (t[0]) d[t[0].toLowerCase()] = t.slice(1); }
  return d;
}
const FALLBACK = {
  'script-src-elem': ['script-src', 'default-src'], 'script-src-attr': ['script-src', 'default-src'],
  'style-src-elem': ['style-src', 'default-src'], 'style-src-attr': ['style-src', 'default-src'],
  'frame-src': ['child-src', 'default-src'], 'img-src': ['default-src'], 'font-src': ['default-src'],
  'connect-src': ['default-src'], 'form-action': [], 'script-src': ['default-src'], 'style-src': ['default-src'],
};
function sources(csp, dir) {
  if (csp[dir]) return csp[dir];
  for (const f of FALLBACK[dir] || []) if (csp[f]) return csp[f];
  return null; // not restricted
}
function hostMatches(pattern, host, scheme) {
  let p = pattern.toLowerCase();
  const sm = p.match(/^([a-z][a-z0-9+.-]*):\/\//);
  if (sm) { if (sm[1] !== scheme && !(sm[1] === 'http' && scheme === 'https')) return false; p = p.slice(sm[0].length); }
  p = p.split('/')[0];
  if (p.startsWith('*.')) return host.endsWith(p.slice(1));
  return host === p;
}
// kind: 'url' (with u), 'inline' (with hash list), 'data'
function allowed(csp, dir, kind, u, hashes = []) {
  const src = sources(csp, dir);
  if (!src) return true;
  if (src.includes("'none'") && src.length === 1) return false;
  if (kind === 'inline') {
    const hasHashOrNonce = src.some((x) => /^'(sha\d+|nonce)-/.test(x));
    if (hashes.some((h) => src.includes(h))) return true;
    if (src.includes("'unsafe-inline'") && !hasHashOrNonce) return true;
    if (dir.endsWith('-attr') || dir === 'style-src' || dir === 'script-src') {
      // attributes can only be allowed by 'unsafe-inline' (or unsafe-hashes)
      return src.includes("'unsafe-inline'") && !hasHashOrNonce || (src.includes("'unsafe-hashes'") && hashes.some((h) => src.includes(h)));
    }
    return false;
  }
  if (kind === 'data') return src.includes('data:');
  const abs = new URL(u, 'https://self.invalid/');
  if (abs.host === 'self.invalid') return src.includes("'self'") || src.includes('*');
  const scheme = abs.protocol.replace(':', '');
  return src.some((x) => x === '*' || x === scheme + ':' || (x === 'https:' && scheme === 'https') || (!x.startsWith("'") && hostMatches(x, abs.host, scheme)));
}

// ---------------------------------------------------------------- patterns
const SECRET_PATTERNS = [
  ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/, 'FAIL'],
  ['Stripe secret key', /\b(sk|rk)_(live|test)_[0-9a-zA-Z]{16,}\b/, 'FAIL'],
  ['GitHub token', /\b(ghp|gho|ghs|ghu)_[0-9A-Za-z]{30,}\b|\bgithub_pat_[0-9A-Za-z_]{40,}/, 'FAIL'],
  ['Slack token', /\bxox[abprs]-[0-9A-Za-z-]{10,}/, 'FAIL'],
  ['Anthropic/OpenAI key', /\bsk-(ant-|proj-)?[A-Za-z0-9_-]{32,}/, 'FAIL'],
  ['SendGrid/Mailgun key', /\bSG\.[\w-]{16,}\.[\w-]{16,}|\bkey-[0-9a-f]{32}\b/, 'FAIL'],
  ['Private key block', /-----BEGIN (RSA |EC |OPENSSH |)PRIVATE KEY-----/, 'FAIL'],
  ['Google API key (public only if restricted to your domain)', /\bAIza[0-9A-Za-z_-]{35}\b/, 'WARN'],
  ['Hard-coded credential', /\b(api[_-]?key|secret|password|passwd|auth[_-]?token|access[_-]?token|client[_-]?secret)\b\s*[:=]\s*["'`][^"'`\s]{12,}["'`]/i, 'WARN'],
];
const PAY_HINTS = /js\.stripe\.com|checkout\.stripe\.com|buy\.stripe\.com|paypal\.com\/sdk|paypalobjects|sdks\.shopifycdn|snipcart|lemonsqueezy|paddle\.com|squareup|braintree|mollie|klarna/i;
const DANGEROUS_SINKS = /\.(innerHTML|outerHTML)\s*[+]?=(?!=)|\binsertAdjacentHTML\s*\(|\bdocument\.write(ln)?\s*\(|\beval\s*\(|\bnew\s+Function\s*\(|\bset(Timeout|Interval)\s*\(\s*["'`]/;

function scanSecrets(text, where) {
  const minified = text.length > 2000 && text.split('\n').length < text.length / 500;
  text.split('\n').forEach((ln, i) => {
    for (const [name, re, level] of SECRET_PATTERNS) {
      if (minified && name === 'Hard-coded credential') continue;
      if (re.test(ln)) add(level, 'Looks like a secret: ' + name, `${where}:${i + 1}`, 'Anything in client code is public. Move it server-side or restrict it.');
    }
  });
}
function scanSinks(text, where) {
  const lines = text.split('\n');
  const minified = text.length > 2000 && lines.length < text.length / 500;
  let count = 0;
  lines.forEach((ln, i) => {
    const m = ln.match(DANGEROUS_SINKS);
    if (!m) return;
    // assigning a plain string literal (no concatenation/template) is harmless
    const rhs = ln.slice(m.index + m[0].length).trim();
    if (/innerHTML|outerHTML/.test(m[0]) && /^(["'])[^"'+]*\1\s*;?\s*$/.test(rhs)) return;
    if (minified) { count++; return; }
    warn('HTML/eval sink in JS (XSS risk if fed dynamic data)', `${where}:${i + 1}  ${ln.trim().slice(0, 70)}`, 'Use textContent / createElement; never eval.');
  });
  if (count) info('HTML/eval sinks in minified/vendor JS (review the source, not this file)', `${where}: ${count}`);
}

// ---------------------------------------------------------------- site-level
const configs = cspFromConfigs();
let siteCsp = null;
if (configs.length) {
  for (const [f, v] of configs) {
    if (v) { info('Headers config found', f); siteCsp = siteCsp || [f, parseCsp(v)]; }
    else warn('Headers config without a Content-Security-Policy', f);
  }
} else warn('No headers config (_headers / vercel.json / .htaccess / nginx.conf)', null, 'Copy one from release/headers/. On GitHub Pages use a meta CSP.');

if (siteCsp) {
  const [f, c] = siteCsp;
  const s = (c['script-src'] || c['default-src'] || []);
  if (s.includes("'unsafe-inline'") && !s.some((x) => /^'(sha|nonce)/.test(x))) warn("CSP allows 'unsafe-inline' scripts", f, 'Move inline JS to files or use hashes.');
  if (s.includes("'unsafe-eval'")) warn("CSP allows 'unsafe-eval'", f);
  if (!c['frame-ancestors']) warn('CSP has no frame-ancestors', f);
  if (!c['object-src'] && !(c['default-src'] || []).includes("'none'")) info('CSP: consider object-src \'none\'', f);
}

const has404 = has('404.html');
has404 ? pass('404 page', '404.html') : warn('Missing 404.html', null, 'Restyle release/templates/404.html.');
if (has('robots.txt')) {
  pass('robots.txt', 'robots.txt');
  const r = read(path.join(ROOT, 'robots.txt'));
  for (const m of r.matchAll(/^\s*Disallow:\s*(\S+)/gim)) if (/admin|private|secret|backup|staging|old|draft|test|internal/i.test(m[1])) warn('robots.txt advertises a private-looking path', m[1], 'robots.txt is public; protect the path instead.');
  if (!/^\s*Sitemap:/im.test(r)) info('robots.txt has no Sitemap line', 'robots.txt');
} else warn('Missing robots.txt');
has('sitemap.xml') ? pass('sitemap.xml', 'sitemap.xml') : warn('Missing sitemap.xml');
const sec = ['.well-known/security.txt', 'security.txt'].find(has);
if (sec) {
  const t = read(path.join(ROOT, sec));
  const ex = t.match(/^Expires:\s*(.+)$/im);
  if (!/^Contact:/im.test(t) || !ex) fail('security.txt missing Contact or Expires', sec);
  else if (new Date(ex[1]) < new Date()) fail('security.txt has expired', sec + ' ' + ex[1].trim());
  else if (new Date(ex[1]) - new Date() > 366 * 864e5) warn('security.txt Expires is more than a year ahead', sec);
  else pass('security.txt', sec);
} else info('No .well-known/security.txt', null, 'Optional but cheap: release/templates/.well-known/security.txt');
if (!all.some((p) => /\.webmanifest$|manifest\.json$/.test(p))) info('No web manifest', null, 'release/templates/site.webmanifest');

// placeholder domain
for (const p of all.filter((p) => /\.(html?|xml|txt|webmanifest|json)$/i.test(p))) {
  if (/https?:\/\/(www\.)?example\.(com|org)/i.test(read(p))) warn('Placeholder domain example.com still in use', rel(p), 'Replace with the final domain before launch.');
}

// ---------------------------------------------------------------- per page
const thirdPartyScripts = new Map(); // page -> [srcs]
const paymentPages = new Set();

for (const file of htmlFiles) {
  const R = rel(file);
  const raw = read(file);
  const H = parseHtml(raw);
  const is404 = /(^|\/)404\.html?$/i.test(R);
  const first = (n) => H.tags.find((t) => t.name === n);
  const metas = H.tags.filter((t) => t.name === 'meta');
  const links = H.tags.filter((t) => t.name === 'link');
  const meta = (k, v) => metas.find((m) => (m.attrs[k] || '').toLowerCase() === v);
  const linkRel = (v) => links.find((l) => (l.attrs.rel || '').toLowerCase().split(/\s+/).includes(v));

  // meta CSP on this page
  const metaCsp = metas.find((m) => (m.attrs['http-equiv'] || '').toLowerCase() === 'content-security-policy');
  const csp = metaCsp ? parseCsp(metaCsp.attrs.content || '') : siteCsp && siteCsp[1];
  const cspName = metaCsp ? 'meta CSP' : siteCsp && siteCsp[0];

  // --- head basics
  const html = first('html');
  if (!html || !html.attrs.lang) fail('Missing <html lang>', R);
  if (!/<meta[^>]+charset/i.test(raw)) warn('Missing <meta charset>', R);
  if (!meta('name', 'viewport')) fail('Missing viewport meta', R);
  if (!/<title>[^<]+<\/title>/i.test(raw)) fail('Missing <title>', R);
  if (!is404) {
    const missing = [];
    if (!meta('name', 'description')) missing.push('description');
    if (!linkRel('canonical')) missing.push('canonical');
    for (const p of ['og:title', 'og:description', 'og:image', 'og:url']) if (!meta('property', p)) missing.push(p);
    if (!meta('name', 'twitter:card')) missing.push('twitter:card');
    if (missing.length) warn('Missing meta / share tags', `${R}: ${missing.join(', ')}`);
    else pass('Meta + share tags', R);
    const og = meta('property', 'og:image');
    if (og && !/^https:\/\//.test(og.attrs.content || '')) warn('og:image must be an absolute https URL', R);
    if (og && /\.svg(\?|$)/i.test(og.attrs.content || '')) warn('og:image is SVG (social sites need PNG/JPG)', R);
  }
  if (!linkRel('icon')) warn('Missing favicon link', R);
  else if (!is404 && !linkRel('apple-touch-icon')) info('No apple-touch-icon (180x180 PNG)', R);

  // --- a11y basics
  const imgs = H.tags.filter((t) => t.name === 'img');
  const noAlt = imgs.filter((t) => !('alt' in t.attrs));
  if (noAlt.length) fail('Images without alt', `${R}: ${noAlt.length} (e.g. ${noAlt[0].attrs.src || '?'})`, 'alt="" for decorative images.');
  if (!first('main')) warn('No <main> landmark', R);
  const firstA = H.tags.find((t) => t.name === 'a');
  if (!H.tags.some((t) => t.name === 'a' && /^#/.test(t.attrs.href || '') && /skip|content|main/i.test(t.attrs.class + ' ' + t.attrs.href) && t.index < (first('main') || { index: Infinity }).index)) info('No skip link before <main>', R);
  if (firstA === undefined) { /* nothing */ }
  const hasAnim = /@keyframes|transition\s*:|animation\s*:/.test(H.styles.map((s) => s.body).join('') + cssFiles.map(read).join(''));
  const hasRM = /prefers-reduced-motion/.test(raw + cssFiles.map(read).join(''));
  if (hasAnim && !hasRM) warn('Animation without prefers-reduced-motion', R);

  // --- links and resources
  const resAttrs = [['script', 'src'], ['link', 'href'], ['img', 'src'], ['iframe', 'src'], ['source', 'src'], ['video', 'src'], ['audio', 'src'], ['embed', 'src'], ['object', 'data']];
  for (const t of H.tags) {
    for (const [n, a] of resAttrs) if (t.name === n && /^http:\/\//i.test(t.attrs[a] || '') && !/^http:\/\/(localhost|127\.)/.test(t.attrs[a])) fail('Mixed content: http:// resource', `${R}: ${t.attrs[a]}`);
    if (/srcset/.test(Object.keys(t.attrs).join()) && /http:\/\//.test(t.attrs.srcset || '')) fail('Mixed content: http:// resource', `${R}: srcset`);
    if (t.name === 'a' && /^http:\/\//i.test(t.attrs.href || '')) warn('Link to http:// page', `${R}: ${t.attrs.href}`);
    if (t.name === 'a' && (t.attrs.target || '').toLowerCase() === '_blank' && !/noopener|noreferrer/i.test(t.attrs.rel || '')) warn('target="_blank" without rel="noopener noreferrer"', `${R}: ${t.attrs.href || ''}`);
    if (t.name === 'a' && /^javascript:/i.test(t.attrs.href || '')) warn('javascript: link (blocked by a strict CSP)', `${R}: ${t.attrs.href.slice(0, 40)}`);
    const handlers = Object.keys(t.attrs).filter((k) => /^on[a-z]+$/.test(k));
    if (handlers.length) {
      warn('Inline event handlers (need \'unsafe-inline\' in CSP)', `${R}:${lineOf(raw, t.index)} <${t.name} ${handlers.join(' ')}>`, 'Use addEventListener in a JS file.');
      if (csp && !allowed(csp, 'script-src-attr', 'inline')) fail(`CSP will block inline event handlers (${cspName})`, `${R}:${lineOf(raw, t.index)}`);
    }
  }
  for (const s of H.styles) for (const m of s.body.matchAll(/url\(\s*["']?(http:\/\/[^"')]+)/g)) if (!/w3\.org/.test(m[1])) fail('Mixed content: http:// in CSS url()', `${R}: ${m[1]}`);

  // --- scripts
  const extScripts = [];
  for (const s of H.scripts) {
    const type = (s.attrs.type || '').toLowerCase();
    if (s.attrs.src !== undefined) {
      const src = s.attrs.src;
      if (isExternal(src)) {
        extScripts.push(src);
        if (!s.attrs.integrity && !PAY_HINTS.test(src)) warn('External script without SRI (integrity=)', `${R}: ${src}`, 'Pin the version and add integrity + crossorigin, or self-host it.');
        if (/@latest|\/latest\//.test(src)) warn('External script with an unpinned version', `${R}: ${src}`);
      }
      if (csp && !allowed(csp, 'script-src-elem', 'url', src)) fail(`CSP will block a script (${cspName})`, `${R}: ${src}`);
      continue;
    }
    if (!s.body.trim()) continue;
    if (/json|template|text\/html|x-shader/.test(type)) { if (type.includes('json')) scanSecrets(s.body, R + ' (JSON)'); continue; }
    const h = sha('sha256', s.body);
    warn('Inline <script> (move to a file, or allow by hash)', `${R}:${lineOf(raw, s.index)} ${h}`);
    if (csp && !allowed(csp, 'script-src-elem', 'inline', null, [h, sha('sha384', s.body), sha('sha512', s.body)])) fail(`CSP will block an inline script (${cspName})`, `${R}:${lineOf(raw, s.index)}`);
    scanSecrets(s.body, `${R} (inline script)`);
    scanSinks(s.body, `${R} (inline script @${lineOf(raw, s.index)})`);
  }
  if (extScripts.length) thirdPartyScripts.set(R, extScripts);
  if (PAY_HINTS.test(raw)) paymentPages.add(R);

  // --- styles
  for (const s of H.styles) {
    if (!s.body.trim()) continue;
    const h = sha('sha256', s.body);
    if (csp && !allowed(csp, 'style-src-elem', 'inline', null, [h])) fail(`CSP will block an inline <style> (${cspName})`, `${R}:${lineOf(raw, s.index)} needs ${h} or 'unsafe-inline'`);
    else info('Inline <style> block', `${R}:${lineOf(raw, s.index)} ${h}`, 'Fine with a hash or \'unsafe-inline\' in style-src; or move to a .css file.');
  }
  const styleAttrs = H.tags.filter((t) => 'style' in t.attrs);
  if (styleAttrs.length) {
    if (csp && !allowed(csp, 'style-src-attr', 'inline')) fail(`CSP will block style="" attributes (${cspName})`, `${R}: ${styleAttrs.length} (first at line ${lineOf(raw, styleAttrs[0].index)})`, 'Move them to classes, or add \'unsafe-inline\' to style-src.');
    else info('style="" attributes (need \'unsafe-inline\' in style-src)', `${R}: ${styleAttrs.length}`);
  }
  for (const l of links.filter((l) => /stylesheet/i.test(l.attrs.rel || ''))) {
    if (csp && !allowed(csp, 'style-src-elem', 'url', l.attrs.href)) fail(`CSP will block a stylesheet (${cspName})`, `${R}: ${l.attrs.href}`);
    if (/fonts\.googleapis\.com/.test(l.attrs.href || '')) {
      info('Google Fonts loaded from Google\'s CDN', R, 'Visitor IPs go to Google. Self-host for EU clients (RELEASE.md section 4).');
      if (csp && !allowed(csp, 'font-src', 'url', 'https://fonts.gstatic.com/x.woff2')) fail(`CSP will block Google font files (${cspName})`, `${R}: add https://fonts.gstatic.com to font-src`);
    }
  }
  if (csp) {
    for (const t of H.tags) {
      if (t.name === 'iframe' && t.attrs.src && !allowed(csp, 'frame-src', 'url', t.attrs.src)) fail(`CSP will block an iframe (${cspName})`, `${R}: ${t.attrs.src}`);
      if (t.name === 'img' && t.attrs.src) {
        const ok = t.attrs.src.startsWith('data:') ? allowed(csp, 'img-src', 'data') : allowed(csp, 'img-src', 'url', t.attrs.src);
        if (!ok) fail(`CSP will block an image (${cspName})`, `${R}: ${t.attrs.src.slice(0, 60)}`);
      }
    }
    const allCss = H.styles.map((s) => s.body).join('\n');
    if (/url\(\s*["']?data:/.test(allCss) && !allowed(csp, 'img-src', 'data')) fail(`CSP will block data: images in CSS (${cspName})`, `${R}: add data: to img-src`);
  }

  // --- forms
  for (const f of H.tags.filter((t) => t.name === 'form')) {
    const action = f.attrs.action || '';
    if (/^http:\/\//i.test(action)) fail('Form posts over http://', `${R}: ${action}`);
    if (/\.php(\?|$)/i.test(action) && !isExternal(action)) warn('Form posts to a PHP script on this site', `${R}: ${action}`, 'Make sure it is not an open mail relay; prefer a hosted form service.');
    if (csp && action && !allowed({ 'form-action': csp['form-action'] || ['*'] }, 'form-action', 'url', action)) fail(`CSP form-action will block a form (${cspName})`, `${R}: ${action}`);
  }
  if (H.tags.some((t) => t.name === 'form') && !/honeypot|bot-field|hp-|_gotcha|botcheck/i.test(raw)) info('Form without an obvious honeypot field', R);
  for (const t of H.tags.filter((t) => t.name === 'input')) {
    const sig = `${t.attrs.name || ''} ${t.attrs.id || ''} ${t.attrs.autocomplete || ''}`;
    if (/cc-number|cc-csc|card.?number|cvc|cvv/i.test(sig)) fail('Card-number field on your own page (PCI scope!)', `${R}: ${sig.trim()}`, 'Use hosted checkout or provider iframe fields (ECOMMERCE.md section 1).');
    if ((t.attrs.type || '').toLowerCase() === 'hidden' && /price|amount|total/i.test(t.attrs.name || '')) warn('Price in a hidden input (never trust prices from the browser)', `${R}: ${t.attrs.name}`);
  }

  // --- privacy reminders (visible text only)
  const phone = H.tags.find((t) => t.name === 'a' && /^tel:/i.test(t.attrs.href || '')) ||
    H.text.match(/(?:\+\d{1,3}[\s.-]?)?\(?\d{2,4}\)?[\s.-]\d{3,4}[\s.-]\d{3,4}\b/);
  if (phone) warn('Phone number on the page (privacy: confirm the client wants it public)', `${R}: ${(phone.attrs ? phone.attrs.href : phone[0]).trim()}`);
  const addr = H.text.match(/\b\d{1,5}[a-z]?\s+(?:[A-Z][\w'.-]+\s){0,3}(?:Street|St\.|Road|Rd\.|Avenue|Ave\.|Boulevard|Blvd|Lane|Drive|Square|Straße|Strasse|Rruga|Rue|Via|Calle)\b|\b(?:Rruga|Rue|Via|Calle|Straße)\s+[A-Z][\w'.-]+(?:\s[\w'.-]+){0,3}\s+\d{1,5}\b/);
  if (addr) warn('Street address on the page (privacy: confirm with the client)', `${R}: ${addr[0]}`);
  const mails = H.tags.filter((t) => t.name === 'a' && /^mailto:/i.test(t.attrs.href || ''));
  if (mails.length) info('Plain mailto: address (scrapers will find it)', `${R}: ${mails[0].attrs.href.slice(7)}`, 'Fine for most portfolios; see RELEASE.md section 5 if the client minds.');

  scanSecrets(H.src, R);
}

// ---------------------------------------------------------------- JS files
for (const f of jsFiles) {
  const t = read(f);
  scanSecrets(t, rel(f));
  scanSinks(t, rel(f));
}
for (const f of cssFiles) {
  for (const m of read(f).matchAll(/url\(\s*["']?(http:\/\/[^"')]+)/g)) if (!/w3\.org/.test(m[1])) fail('Mixed content: http:// in CSS url()', `${rel(f)}: ${m[1]}`);
  for (const m of read(f).matchAll(/@import\s+(?:url\()?["']?(https?:\/\/[^"')\s]+)/g)) info('CSS @import from another origin (render-blocking, needs CSP allowlist)', `${rel(f)}: ${m[1]}`);
}

// ---------------------------------------------------------------- script inventory
if (paymentPages.size) {
  for (const p of paymentPages) warn('Script inventory for payment page (PCI DSS SAQ A: keep this list; nothing else on checkout pages)', `${p}: ${(thirdPartyScripts.get(p) || ['(none external)']).join(', ')}`);
} else if (thirdPartyScripts.size) {
  for (const [p, list] of thirdPartyScripts) info('Third-party scripts', `${p}: ${list.join(', ')}`);
} else if (htmlFiles.length) pass('No third-party scripts');

// ---------------------------------------------------------------- URL headers
async function checkUrl(u) {
  let res;
  try { res = await fetch(u, { redirect: 'follow' }); } catch (e) { fail('Could not fetch URL', `${u}: ${e.cause?.code || e.message}`); return; }
  const h = (n) => res.headers.get(n);
  const tag = 'headers @ ' + u;
  const https = u.startsWith('https://');
  const c = h('content-security-policy');
  if (!c) fail('No Content-Security-Policy header', tag);
  else {
    const d = parseCsp(c); const s = d['script-src'] || d['default-src'] || [];
    if (s.includes("'unsafe-inline'") && !s.some((x) => /^'(sha|nonce)/.test(x))) warn("Live CSP allows 'unsafe-inline' scripts", tag);
    else pass('Content-Security-Policy header', tag);
  }
  const hsts = h('strict-transport-security');
  if (!https) info('HSTS not checked (URL is not https)', tag);
  else if (!hsts) fail('No Strict-Transport-Security header', tag);
  else if ((+((hsts.match(/max-age=(\d+)/) || [])[1] || 0)) < 15552000) warn('HSTS max-age under 6 months', `${tag}: ${hsts}`);
  else pass('Strict-Transport-Security', tag);
  (h('x-content-type-options') || '').toLowerCase() === 'nosniff' ? pass('X-Content-Type-Options', tag) : warn('X-Content-Type-Options: nosniff missing', tag);
  h('referrer-policy') ? pass('Referrer-Policy', tag) : warn('Referrer-Policy missing', tag);
  h('permissions-policy') ? pass('Permissions-Policy', tag) : warn('Permissions-Policy missing', tag);
  (c && /frame-ancestors/i.test(c)) || h('x-frame-options') ? pass('Clickjacking protection', tag) : warn('No frame-ancestors / X-Frame-Options', tag);
  h('cross-origin-opener-policy') ? pass('Cross-Origin-Opener-Policy', tag) : warn('Cross-Origin-Opener-Policy missing', tag);
  for (const n of ['server', 'x-powered-by']) if (/\d/.test(h(n) || '')) info('Server version disclosed', `${n}: ${h(n)}`);
}

// ---------------------------------------------------------------- overflow + console (Playwright)
function headersFromFile() {
  if (!has('_headers')) return {};
  const m = read(path.join(ROOT, '_headers')).match(/^\/\*\s*\n((?:[ \t]+.*\n?)*)/m);
  const out = {};
  if (m) for (const l of m[1].split('\n')) { const i = l.indexOf(':'); if (i > 0 && !l.trim().startsWith('#')) out[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
  return out;
}
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon' };
function serve() {
  const extra = headersFromFile();
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    let f = path.join(ROOT, p);
    let status = 200;
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { f = path.join(ROOT, '404.html'); status = 404; }
    if (!fs.existsSync(f)) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(status, { 'Content-Type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream', ...extra });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((r) => srv.listen(0, '127.0.0.1', () => r(srv)));
}
async function overflow() {
  let chromium;
  try { chromium = createRequire(import.meta.url)('playwright').chromium; } catch { info('Overflow check skipped (Playwright not installed)'); return; }
  const srv = await serve();
  const base = `http://127.0.0.1:${srv.address().port}/`;
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  const browser = await chromium.launch(proxy ? { proxy: { server: proxy, bypass: '127.0.0.1,localhost' } } : {});
  const hdr = headersFromFile();
  if (Object.keys(hdr).length) info('Local server applied _headers', Object.keys(hdr).join(', '));
  try {
    for (const f of htmlFiles.slice(0, 12)) {
      const R = rel(f).split(path.sep).join('/');
      for (const w of [360, 1440]) {
        const page = await browser.newPage({ viewport: { width: w, height: 900 } });
        const errs = [];
        page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
        page.on('pageerror', (e) => errs.push('JS error: ' + e.message));
        await page.goto(base + R, { waitUntil: 'networkidle' }).catch((e) => errs.push('load: ' + e.message));
        const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
        if (sw > cw + 1) fail(`Horizontal overflow at ${w}px`, `${R}: scrollWidth ${sw} > ${cw}`);
        else pass(`No overflow at ${w}px`, R);
        for (const e of errs) (/Content Security Policy|Content-Security-Policy/i.test(e) ? fail : warn)(/Content Security Policy/i.test(e) ? 'CSP violation in browser console' : 'Console error', `${R} @${w}: ${e.slice(0, 160)}`);
        if (!errs.length && w === 1440) pass('No console errors (with headers applied)', R);
        await page.close();
      }
    }
  } finally { await browser.close(); srv.close(); }
}

// ---------------------------------------------------------------- run + print
if (url) await checkUrl(url);
if (flag('--overflow')) await overflow();

const order = { FAIL: 0, WARN: 1, INFO: 2, PASS: 3 };
const color = process.stdout.isTTY ? { FAIL: '\x1b[31m', WARN: '\x1b[33m', INFO: '\x1b[36m', PASS: '\x1b[32m', end: '\x1b[0m' } : { FAIL: '', WARN: '', INFO: '', PASS: '', end: '' };
const list = [...findings.values()].sort((a, b) => order[a.level] - order[b.level]);
console.log(`\nRelease check: ${ROOT}  (${htmlFiles.length} HTML, ${jsFiles.length} JS, ${cssFiles.length} CSS)\n`);
for (const f of list) {
  const items = [...f.items];
  const n = items.length > 1 ? ` (${items.length})` : '';
  console.log(`${color[f.level]}${f.level}${color.end}  ${f.title}${n}`);
  if (f.level !== 'PASS' || items.length <= 2) for (const i of items.slice(0, SHOW)) console.log(`        ${i}`);
  if (items.length > SHOW && f.level !== 'PASS') console.log(`        ... ${items.length - SHOW} more (--all)`);
  if (f.hint && f.level !== 'PASS') console.log(`        -> ${f.hint}`);
}
const count = (l) => list.filter((f) => f.level === l).length;
console.log(`\n${count('FAIL')} FAIL · ${count('WARN')} WARN · ${count('INFO')} INFO · ${count('PASS')} PASS`);
console.log('Static checks only: not a penetration test. See release/RELEASE.md.\n');
process.exit(count('FAIL') ? 1 : 0);
