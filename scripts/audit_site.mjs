#!/usr/bin/env node
/**
 * Zero-dependency release-gate audit script for neymarjerry666-ux.github.io
 *
 * Static Checks [1/6 - 5/6]:
 *   1. Relative resource references across .html, .js/.mjs, and .css files
 *      (repo-root fallback allowed only for root-level JS; subdirectory JS checked strictly relative).
 *   2. Absolute forbidden-term denylist (29 rules) across .html, .js/.mjs, .css, and .md files
 *      (excluding AGENTS.md policy definitions and scripts/audit_site.mjs itself).
 *   3. Zero external CDN check (blocks external script/link/img/iframe/CSS resource URLs).
 *   4. Privacy link check (no tel: links; plaintext phone patterns also enforced in denylist).
 *   5. Performance, CLS, SEO/OG, favicon, and .nojekyll checks.
 *
 * End-to-End Headless Browser Smoke Check [6/6] (uses Node 22 built-in HTTP + WebSocket CDP):
 *   - Spins up an ephemeral local static server on 127.0.0.1:0.
 *   - Drives Headless Chrome/Chromium across Desktop (1440px) & Mobile Portrait (375/390/430px)
 *     for /, /?lang=zh, /demos/ai-bim-checker/?demo, /lab/, /lab/claw-machine/, /lab/pelican-bicycle/.
 *   - Verifies console error = 0, pageerror = 0, HTTP >= 400 = 0, horizontal overflow = 0,
 *     EN/ZH toggle & persistence (including inline SVG and footer), mobile touch targets >= 44px,
 *     single-row mobile nav, Table 4-1/4-2 scroll cue visibility, one-handed lightbox close,
 *     lazy image loading, ?demo Harbour Tower 3F gate & state preservation across language switches,
 *     and Interactive Lab toy interactions.
 *
 * Usage:
 *   node scripts/audit_site.mjs                # Run full static + E2E release gate
 *   node scripts/audit_site.mjs --static-only  # Run static checks only
 */

import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

const STATIC_ONLY = process.argv.includes('--static-only');
const IGNORED_DIRS = new Set(['.git', 'node_modules']);
const DENYLIST_SELF_EXCLUSIONS = new Set(['AGENTS.md', 'scripts/audit_site.mjs']);
const RESOURCE_SELF_EXCLUSIONS = new Set(['scripts/audit_site.mjs']);

const FORBIDDEN_RULES = [
  { name: 'RECOxxxx', pattern: /\bRECO\d{4}\b/gi },
  { name: 'RECO7613', pattern: /RECO7613/gi },
  { name: '7613', pattern: /(?<!\d)7613(?!\d)/g },
  { name: 'RECO7609', pattern: /RECO7609/gi },
  { name: '7609', pattern: /(?<!\d)7609(?!\d)/g },
  { name: 'AI-BEANiE', pattern: /AI[\s-]?BEANiE/gi },
  { name: 'Dundee', pattern: /\bDundee\b/gi },
  { name: '邓迪', pattern: /邓迪/g },
  { name: '邓迪国际学院', pattern: /邓迪国际学院/g },
  { name: '新田', pattern: /新田/g },
  { name: 'Xintian', pattern: /\bXintian\b/gi },
  { name: '闰悦', pattern: /闰悦/g },
  { name: 'Runyue', pattern: /\bRunyue\b/gi },
  { name: 'blind', pattern: /\bblind(?:ed)?\b/gi },
  { name: '盲测', pattern: /盲测/g },
  { name: 'beat raw AI', pattern: /\bbeat\s+raw\s+AI\b/gi },
  { name: 'open 3d', pattern: /\bopen[\s-]*3d\b/gi },
  { name: '4/4 vs 1/1', pattern: /4\s*\/\s*4\s+vs\.?\s+1\s*\/\s*1/gi },
  { name: 'BIM/IFC', pattern: /\bBIM\s*\/\s*IFC\b/gi },
  { name: 'BIM (IFC)', pattern: /\bBIM\s*\(\s*IFC\s*\)/gi },
  { name: 'currently learning', pattern: /\bcurrently\s+learning\b/gi },
  { name: '学习中', pattern: /学习中/g },
  { name: '法定电子签章', pattern: /法定电子签章/g },
  { name: '生产 API', pattern: /生产\s*API/gi },
  { name: '在线大模型', pattern: /在线大模型/g },
  { name: 'phone +852', pattern: /\+852/g },
  { name: 'phone +86', pattern: /\+86/g },
  { name: 'phone 6949 2881', pattern: /6949\s*2881/g },
  { name: 'phone 135 3816', pattern: /135\s*3816/g },
];

const EXTERNAL_OR_SPECIAL_RE = /^(?:https?:\/\/|\/\/|mailto:|data:|javascript:|blob:|about:)/i;
const WEB_ASSET_EXT_RE =
  /\.(?:png|jpe?g|webp|svg|gif|ico|pdf|css|mjs|js|html?|json|woff2?|ttf|otf|avif|mp4|webm)$/i;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
};

function toPosix(p) {
  return p.split(path.sep).join('/');
}

function walkFiles(dir, out = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, out);
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

function lineNumberAt(text, index) {
  let line = 1;
  for (let i = 0; i < index; i += 1) {
    if (text.charCodeAt(i) === 10) line += 1;
  }
  return line;
}

function cleanRefPath(rawRef) {
  const trimmed = rawRef.trim();
  const withoutHash = trimmed.split('#')[0];
  const withoutQuery = withoutHash.split('?')[0];
  try {
    return decodeURIComponent(withoutQuery);
  } catch {
    return withoutQuery;
  }
}

function resolveAndCheckTarget(sourceFile, rawRef, allowRepoRootFallback = false) {
  const cleaned = cleanRefPath(rawRef);
  if (!cleaned) return { ok: true, resolved: null };

  const candidates = [];
  if (cleaned.startsWith('/')) {
    candidates.push(path.join(REPO_ROOT, cleaned.slice(1)));
  } else {
    candidates.push(path.resolve(path.dirname(sourceFile), cleaned));
    if (allowRepoRootFallback) {
      const rootCandidate = path.resolve(REPO_ROOT, cleaned);
      if (rootCandidate !== candidates[0]) candidates.push(rootCandidate);
    }
  }

  for (const candidate of candidates) {
    if (!fs.existsSync(candidate)) continue;
    const stat = fs.statSync(candidate);
    if (stat.isFile()) {
      return { ok: true, resolved: toPosix(path.relative(REPO_ROOT, candidate)) };
    }
    if (stat.isDirectory()) {
      const idx = path.join(candidate, 'index.html');
      if (fs.existsSync(idx) && fs.statSync(idx).isFile()) {
        return { ok: true, resolved: toPosix(path.relative(REPO_ROOT, idx)) };
      }
    }
  }

  return {
    ok: false,
    resolved: toPosix(path.relative(REPO_ROOT, candidates[0])),
  };
}

function parseAttributes(attrText) {
  const attrs = [];
  const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match;
  while ((match = attrRe.exec(attrText)) !== null) {
    const name = match[1].toLowerCase();
    const value = match[2] ?? match[3] ?? match[4] ?? '';
    attrs.push({ name, value, offset: match.index });
  }
  return attrs;
}

function auditHtmlResources(filePath, relPath, content, report) {
  const stripped = content.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '));
  const tagRe = /<(img|source|a|link|script|iframe)\b([^>]*?)>/gi;
  let match;

  while ((match = tagRe.exec(stripped)) !== null) {
    const tag = match[1].toLowerCase();
    const attrText = match[2];
    const tagStart = match.index;
    const attrs = parseAttributes(attrText);
    const attrMap = new Map(attrs.map((a) => [a.name, a]));

    const checkAttr = (attrName) => {
      const attr = attrMap.get(attrName);
      if (!attr) return;
      const raw = attr.value.trim();
      const line = lineNumberAt(content, tagStart);
      if (!raw || raw.startsWith('#')) return;

      if (/^tel:/i.test(raw)) {
        report.privacyViolations.push({
          file: relPath,
          line,
          detail: `Disallowed phone link <${tag} ${attrName}="${raw}">`,
        });
        return;
      }

      if (/^(?:https?:\/\/|\/\/)/i.test(raw)) {
        if (tag === 'script' && attrName === 'src') {
          report.cdnViolations.push({
            file: relPath,
            line,
            detail: `External script CDN not allowed: <script src="${raw}">`,
          });
        } else if (tag === 'img' && attrName === 'src') {
          report.cdnViolations.push({
            file: relPath,
            line,
            detail: `External image CDN not allowed: <img src="${raw}">`,
          });
        } else if (tag === 'iframe' && attrName === 'src') {
          report.cdnViolations.push({
            file: relPath,
            line,
            detail: `External iframe not allowed: <iframe src="${raw}">`,
          });
        } else if (tag === 'link' && attrName === 'href') {
          const relVal = (attrMap.get('rel')?.value || '').toLowerCase();
          if (/\b(?:stylesheet|preload|modulepreload|preconnect|dns-prefetch)\b/.test(relVal)) {
            report.cdnViolations.push({
              file: relPath,
              line,
              detail: `External <link rel="${relVal}" href="${raw}"> not allowed`,
            });
          }
        }
        return;
      }

      if (EXTERNAL_OR_SPECIAL_RE.test(raw)) return;

      report.checkedRefs += 1;
      const result = resolveAndCheckTarget(filePath, raw, false);
      if (result.ok) {
        if (result.resolved) report.resolvedTargets.add(result.resolved);
      } else {
        report.missingRefs.push({
          file: relPath,
          line,
          kind: `<${tag} ${attrName}>`,
          raw,
          expected: result.resolved,
        });
      }
    };

    if (tag === 'img' || tag === 'source') {
      checkAttr('src');
      const srcsetAttr = attrMap.get('srcset');
      if (srcsetAttr && srcsetAttr.value.trim()) {
        const line = lineNumberAt(content, tagStart);
        for (const item of srcsetAttr.value.split(',')) {
          const urlPart = item.trim().split(/\s+/)[0];
          if (!urlPart || urlPart.startsWith('#')) continue;
          if (/^(?:https?:\/\/|\/\/)/i.test(urlPart)) {
            report.cdnViolations.push({
              file: relPath,
              line,
              detail: `External image srcset not allowed: <${tag} srcset="${urlPart}">`,
            });
            continue;
          }
          if (EXTERNAL_OR_SPECIAL_RE.test(urlPart)) continue;
          report.checkedRefs += 1;
          const result = resolveAndCheckTarget(filePath, urlPart, false);
          if (result.ok) {
            if (result.resolved) report.resolvedTargets.add(result.resolved);
          } else {
            report.missingRefs.push({
              file: relPath,
              line,
              kind: `<${tag} srcset>`,
              raw: urlPart,
              expected: result.resolved,
            });
          }
        }
      }
    } else if (tag === 'a' || tag === 'link') {
      checkAttr('href');
    } else if (tag === 'script' || tag === 'iframe') {
      checkAttr('src');
    }
  }
}

function auditHtmlPerfAndSeo(relPath, content, report) {
  const stripped = content.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '));

  if (!/<link\b[^>]*rel=["']icon["']/i.test(stripped)) {
    report.seoPerfIssues.push({ file: relPath, detail: 'Missing favicon <link rel="icon">' });
  }
  if (!/<meta\b[^>]*name=["']description["'][^>]*content=["'][^"']+["']/i.test(stripped)) {
    report.seoPerfIssues.push({ file: relPath, detail: 'Missing <meta name="description">' });
  }

  if (relPath === 'index.html') {
    const requiredTags = [
      { label: 'canonical', re: /<link\b[^>]*rel=["']canonical["'][^>]*href=["']https:\/\//i },
      { label: 'og:type', re: /<meta\b[^>]*property=["']og:type["']/i },
      { label: 'og:title', re: /<meta\b[^>]*property=["']og:title["']/i },
      { label: 'og:description', re: /<meta\b[^>]*property=["']og:description["']/i },
      { label: 'og:url', re: /<meta\b[^>]*property=["']og:url["']/i },
      { label: 'og:image', re: /<meta\b[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i },
      { label: 'twitter:card', re: /<meta\b[^>]*name=["']twitter:card["']/i },
    ];
    for (const req of requiredTags) {
      const m = stripped.match(req.re);
      if (!m) {
        report.seoPerfIssues.push({ file: relPath, detail: `Missing SEO/OG tag: ${req.label}` });
      } else if (req.label === 'og:image') {
        const ogUrl = m[1];
        const localMatch = ogUrl.match(/github\.io\/(.+)$/);
        if (localMatch) {
          const localAsset = path.join(REPO_ROOT, localMatch[1]);
          if (!fs.existsSync(localAsset)) {
            report.seoPerfIssues.push({
              file: relPath,
              detail: `og:image points to missing local asset: ${localMatch[1]}`,
            });
          } else {
            report.resolvedTargets.add(localMatch[1]);
          }
        }
      }
    }

    // Check explicit width/height and lazy loading for below-the-fold images in index.html
    const imgRe = /<img\b([^>]*?)>/gi;
    let imgMatch;
    while ((imgMatch = imgRe.exec(stripped)) !== null) {
      const attrs = new Map(parseAttributes(imgMatch[1]).map((a) => [a.name, a.value]));
      const id = attrs.get('id') || '';
      const src = attrs.get('src') || '';
      if (id === 'full-image') continue; // Dynamic lightbox image

      const line = lineNumberAt(content, imgMatch.index);
      if (!attrs.get('width') || !attrs.get('height')) {
        report.seoPerfIssues.push({
          file: relPath,
          detail: `Line ${line}: <img src="${src}"> missing explicit width/height attributes (CLS risk)`,
        });
      }
      const isAboveFoldLcp = src === 'assets/dwss-powerbi.png';
      if (!isAboveFoldLcp && (attrs.get('loading') || '').toLowerCase() !== 'lazy') {
        report.seoPerfIssues.push({
          file: relPath,
          detail: `Line ${line}: below-the-fold <img src="${src}"> missing loading="lazy"`,
        });
      }
    }
  }
}

function auditCssResources(filePath, relPath, content, report) {
  const stripped = content.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
  const patterns = [
    { kind: 'CSS url()', re: /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s"']+))\s*\)/gi },
    { kind: 'CSS @import', re: /@import\s+(?:"([^"]*)"|'([^']*)')/gi },
  ];

  for (const { kind, re } of patterns) {
    let match;
    while ((match = re.exec(stripped)) !== null) {
      const raw = (match[1] ?? match[2] ?? match[3] ?? '').trim();
      const line = lineNumberAt(content, match.index);
      if (!raw || raw.startsWith('#')) continue;

      if (/^(?:https?:\/\/|\/\/)/i.test(raw)) {
        report.cdnViolations.push({
          file: relPath,
          line,
          detail: `External resource in ${kind}: ${raw}`,
        });
        continue;
      }

      if (EXTERNAL_OR_SPECIAL_RE.test(raw)) continue;

      report.checkedRefs += 1;
      const result = resolveAndCheckTarget(filePath, raw, false);
      if (result.ok) {
        if (result.resolved) report.resolvedTargets.add(result.resolved);
      } else {
        report.missingRefs.push({
          file: relPath,
          line,
          kind,
          raw,
          expected: result.resolved,
        });
      }
    }
  }
}

function auditJsResources(filePath, relPath, content, report) {
  const strRe = /'([^'\\\n\r]+)'|"([^"\\\n\r]+)"|`([^`\\\n\r$]+)`/g;
  let match;

  while ((match = strRe.exec(content)) !== null) {
    const raw = (match[1] ?? match[2] ?? match[3] ?? '').trim();
    if (!raw || raw.startsWith('#') || /\s/.test(raw)) continue;

    if (/^tel:/i.test(raw)) {
      report.privacyViolations.push({
        file: relPath,
        line: lineNumberAt(content, match.index),
        detail: `Disallowed phone link in JS literal: "${raw}"`,
      });
      continue;
    }

    if (EXTERNAL_OR_SPECIAL_RE.test(raw)) continue;

    const clean = cleanRefPath(raw);
    const looksLikeAssetRef =
      clean.startsWith('assets/') ||
      ((clean.startsWith('./') || clean.startsWith('../')) && WEB_ASSET_EXT_RE.test(clean)) ||
      (clean.includes('/') && WEB_ASSET_EXT_RE.test(clean));

    if (!looksLikeAssetRef) continue;

    report.checkedRefs += 1;
    const isRootJs = !relPath.includes('/');
    const result = resolveAndCheckTarget(filePath, raw, isRootJs);
    if (result.ok) {
      if (result.resolved) report.resolvedTargets.add(result.resolved);
    } else {
      report.missingRefs.push({
        file: relPath,
        line: lineNumberAt(content, match.index),
        kind: 'JS string literal',
        raw,
        expected: result.resolved,
      });
    }
  }
}

function auditForbiddenTerms(relPath, ext, content, report) {
  const lines = content.split(/\r?\n/);
  const matchedRulesInFile = new Set();

  for (let i = 0; i < lines.length; i += 1) {
    const lineText = lines[i];
    for (const rule of FORBIDDEN_RULES) {
      rule.pattern.lastIndex = 0;
      let match;
      while ((match = rule.pattern.exec(lineText)) !== null) {
        matchedRulesInFile.add(rule.name);
        const start = Math.max(0, match.index - 24);
        const end = Math.min(lineText.length, match.index + match[0].length + 24);
        const snippet = lineText.slice(start, end).trim();
        report.forbiddenHits.push({
          file: relPath,
          line: i + 1,
          rule: rule.name,
          match: match[0],
          snippet,
        });
      }
    }
  }

  if (ext === '.html') {
    const textOnly = content
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ');

    for (const rule of FORBIDDEN_RULES) {
      if (matchedRulesInFile.has(rule.name)) continue;
      rule.pattern.lastIndex = 0;
      const match = rule.pattern.exec(textOnly);
      if (match) {
        const start = Math.max(0, match.index - 24);
        const end = Math.min(textOnly.length, match.index + match[0].length + 24);
        report.forbiddenHits.push({
          file: relPath,
          line: 0,
          rule: rule.name,
          match: match[0],
          snippet: `[tag-stripped HTML text] ${textOnly.slice(start, end).trim()}`,
        });
      }
    }
  }
}

function findChromeBinary() {
  const localAppData = process.env.LOCALAPPDATA;
  const programFiles = process.env.PROGRAMFILES || 'C:\\Program Files';
  const programFilesX86 = process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)';

  const candidates = [
    process.env.CHROME_BIN,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    path.win32.join(programFiles, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    path.win32.join(programFilesX86, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    localAppData ? path.win32.join(localAppData, 'Google', 'Chrome', 'Application', 'chrome.exe') : null,
    path.win32.join(programFiles, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    path.win32.join(programFilesX86, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    localAppData ? path.win32.join(localAppData, 'Microsoft', 'Edge', 'Application', 'msedge.exe') : null,
  ].filter(Boolean);

  for (const bin of candidates) {
    if (fs.existsSync(bin)) return bin;
  }

  // Fallback to preinstalled Playwright chromium binaries if present
  const pwRoot = '/opt/ms-playwright';
  if (fs.existsSync(pwRoot)) {
    for (const entry of fs.readdirSync(pwRoot)) {
      const p1 = path.join(pwRoot, entry, 'chrome-linux', 'chrome');
      const p2 = path.join(pwRoot, entry, 'chrome-linux64', 'chrome');
      if (fs.existsSync(p1)) return p1;
      if (fs.existsSync(p2)) return p2;
    }
  }
  return null;
}

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlObj = new URL(req.url || '/', 'http://127.0.0.1');
      let pathname = decodeURIComponent(urlObj.pathname);
      if (pathname.endsWith('/')) pathname += 'index.html';
      const rel = pathname.replace(/^\/+/, '');
      const fullPath = path.resolve(REPO_ROOT, rel);
      if (!fullPath.startsWith(REPO_ROOT)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      let target = fullPath;
      if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
        target = path.join(target, 'index.html');
      }
      if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      const ext = path.extname(target).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(target).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

class CdpClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
    this.ws = null;
  }

  connect() {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;
      ws.addEventListener('open', () => resolve());
      ws.addEventListener('error', (err) => reject(err));
      ws.addEventListener('message', (event) => {
        const msg = JSON.parse(String(event.data));
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message || JSON.stringify(msg.error)));
          else res(msg.result);
        } else if (msg.method) {
          const handlers = this.listeners.get(msg.method) || [];
          for (const fn of [...handlers]) fn(msg.params || {});
        }
      });
    });
  }

  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }

  off(method, fn) {
    const handlers = this.listeners.get(method);
    if (!handlers) return;
    const idx = handlers.indexOf(fn);
    if (idx !== -1) handlers.splice(idx, 1);
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.nextId++;
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(
        res.exceptionDetails.exception?.description ||
          res.exceptionDetails.text ||
          'Runtime evaluation error',
      );
    }
    return res.result?.value;
  }

  close() {
    try {
      this.ws?.close();
    } catch {
      // Ignore
    }
  }
}

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

async function runHeadlessE2E(report) {
  const chromeBin = findChromeBinary();
  if (!chromeBin) {
    report.e2eIssues.push('No Chrome/Chromium binary found for headless E2E check.');
    return;
  }

  const { server, baseUrl } = await startStaticServer();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'site-audit-chrome-'));
  const chromeArgs = [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`,
    'about:blank',
  ];

  const proc = spawn(chromeBin, chromeArgs, { stdio: ['ignore', 'pipe', 'pipe'] });
  let stderrBuf = '';
  let debugPort = null;

  const portPromise = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Timed out waiting for Chrome DevTools port')), 15000);
    proc.stderr.on('data', (chunk) => {
      stderrBuf += chunk.toString();
      const m = stderrBuf.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//);
      if (m) {
        clearTimeout(timer);
        resolve(Number(m[1]));
      }
    });
    proc.once('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited prematurely (${code}): ${stderrBuf.slice(-300)}`));
    });
  });

  let client = null;
  try {
    debugPort = await portPromise;
    const targetsRes = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
    const targets = await targetsRes.json();
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    if (!pageTarget?.webSocketDebuggerUrl) {
      throw new Error('Could not obtain Chrome page WebSocket URL');
    }

    client = new CdpClient(pageTarget.webSocketDebuggerUrl);
    await client.connect();
    await client.send('Page.enable');
    await client.send('Runtime.enable');
    await client.send('Network.enable');

    let consoleErrors = [];
    let pageErrors = [];
    let failedResponses = [];

    client.on('Runtime.consoleAPICalled', (ev) => {
      if (ev.type === 'error') {
        const text = (ev.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
        consoleErrors.push(text);
      }
    });
    client.on('Runtime.exceptionThrown', (ev) => {
      pageErrors.push(ev.exceptionDetails?.exception?.description || ev.exceptionDetails?.text || 'Uncaught exception');
    });
    client.on('Network.responseReceived', (ev) => {
      const status = ev.response?.status || 0;
      const url = ev.response?.url || '';
      if (status >= 400 && url.startsWith(baseUrl)) {
        failedResponses.push(`${status} ${url}`);
      }
    });

    const navigateAndWait = async (relUrl, width, height, mobile = false) => {
      consoleErrors = [];
      pageErrors = [];
      failedResponses = [];
      await client.send('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: mobile ? 2 : 1,
        mobile,
      });

      let loadHandler;
      const loadDone = new Promise((resolve) => {
        loadHandler = () => resolve();
        client.on('Page.loadEventFired', loadHandler);
      });
      try {
        await client.send('Page.navigate', { url: `${baseUrl}${relUrl}` });
        await Promise.race([loadDone, delay(6000)]);
      } finally {
        client.off('Page.loadEventFired', loadHandler);
      }
      await delay(300);
    };

    const assertCleanPage = async (label, checkTouch44 = false) => {
      report.e2eScenarios += 1;
      if (consoleErrors.length) {
        report.e2eIssues.push(`${label}: console.error (${consoleErrors.length}): ${consoleErrors.join(' | ')}`);
      }
      if (pageErrors.length) {
        report.e2eIssues.push(`${label}: pageerror (${pageErrors.length}): ${pageErrors.join(' | ')}`);
      }
      if (failedResponses.length) {
        report.e2eIssues.push(`${label}: HTTP >= 400 (${failedResponses.length}): ${failedResponses.join(' | ')}`);
      }

      const layout = await client.eval(`(() => {
        const sw = document.documentElement.scrollWidth;
        const iw = window.innerWidth;
        const smallButtons = [];
        for (const el of document.querySelectorAll('button')) {
          const style = getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden' || el.closest('[hidden]') || el.closest('dialog:not([open])')) continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) continue;
          if (r.width < 43.5 || r.height < 43.5) {
            smallButtons.push({ text: (el.textContent || el.id || el.className).trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) });
          }
        }
        return { sw, iw, smallButtons };
      })()`);

      if (layout.sw > layout.iw) {
        report.e2eIssues.push(`${label}: horizontal overflow (scrollWidth=${layout.sw} > innerWidth=${layout.iw})`);
      }
      if (checkTouch44 && layout.smallButtons.length > 0) {
        report.e2eIssues.push(
          `${label}: buttons below 44x44 touch target: ${layout.smallButtons.map((b) => `"${b.text}" (${b.w}x${b.h})`).join(', ')}`,
        );
      }
    };

    // 1. Desktop 1440px EN + dynamic EN/ZH switch + inline SVG/footer sync + lazy images load check
    await navigateAndWait('/', 1440, 900, false);
    const desktopCheck = await client.eval(`(async () => {
      const initialLang = document.documentElement.lang;
      const initialTitle = document.title;
      const initialFirstDossier = document.querySelector('#dossier-list li')?.dataset?.dossier;
      const enSvgParam = document.querySelector('[data-i18n="aibim.svg.s1.l3"]')?.textContent?.trim();
      const hasStagingTag = Boolean(document.querySelector('.staging-tag'));

      // Switch to ZH via masthead button
      document.querySelector('.lang-btn[data-lang="zh"]').click();
      await new Promise(r => setTimeout(r, 80));
      const zhLang = document.documentElement.lang;
      const zhTitle = document.title;
      const zhStored = localStorage.getItem('portfolio_lang');
      const zhFirstDossier = document.querySelector('#dossier-list li')?.dataset?.dossier;
      const zhSvgParam = document.querySelector('[data-i18n="aibim.svg.s1.l3"]')?.textContent?.trim();
      const zhFooterLab = document.querySelector('.footer-lab')?.textContent?.trim();

      // Switch back to EN via masthead button
      document.querySelector('.lang-btn[data-lang="en"]').click();
      await new Promise(r => setTimeout(r, 80));
      const enAgainLang = document.documentElement.lang;

      // Scroll each visible image into view instantly (bypassing smooth-scroll CSS) to verify lazy loading
      const visibleImgs = [...document.querySelectorAll('img')].filter(
        (img) => img.id !== 'full-image' && !img.closest('[hidden]'),
      );
      for (const img of visibleImgs) {
        img.scrollIntoView({ behavior: 'instant', block: 'center' });
        await new Promise((r) => setTimeout(r, 80));
      }
      await Promise.all(
        visibleImgs.map(
          (img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((resolve) => {
                  const done = () => resolve();
                  img.addEventListener('load', done, { once: true });
                  img.addEventListener('error', done, { once: true });
                  setTimeout(done, 3000);
                }),
        ),
      );
      window.scrollTo({ top: 0, behavior: 'instant' });

      const brokenImgs = [];
      for (const img of visibleImgs) {
        if (!img.complete || img.naturalWidth === 0) {
          brokenImgs.push(img.getAttribute('src'));
        }
      }
      return {
        initialLang,
        initialTitle,
        initialFirstDossier,
        enSvgParam,
        hasStagingTag,
        zhLang,
        zhTitle,
        zhStored,
        zhFirstDossier,
        zhSvgParam,
        zhFooterLab,
        enAgainLang,
        brokenImgs,
      };
    })()`);

    if (desktopCheck.initialLang !== 'en' || desktopCheck.initialFirstDossier !== 'en-combined') {
      report.e2eIssues.push(`Desktop EN default mismatch: ${JSON.stringify(desktopCheck)}`);
    }
    if (desktopCheck.hasStagingTag) {
      report.e2eIssues.push('Main page still renders forbidden .staging-tag placeholder');
    }
    if (
      desktopCheck.zhLang !== 'zh-Hans' ||
      desktopCheck.zhStored !== 'zh' ||
      desktopCheck.zhFirstDossier !== 'zh-combined' ||
      desktopCheck.enAgainLang !== 'en' ||
      desktopCheck.enSvgParam !== 'Corridor, door, window, room' ||
      desktopCheck.zhSvgParam !== '走廊、门、窗与房间' ||
      !desktopCheck.zhFooterLab?.includes('交互实验小馆')
    ) {
      report.e2eIssues.push(`EN/ZH toggle or SVG/footer sync failed: ${JSON.stringify(desktopCheck)}`);
    }
    if (desktopCheck.brokenImgs.length > 0) {
      report.e2eIssues.push(`Desktop lazy image load failed: ${desktopCheck.brokenImgs.join(', ')}`);
    }
    await assertCleanPage('Desktop 1440px / (EN & ZH toggle)', false);

    // 2. Mobile 375px, 390px, 430px across EN and ?lang=zh
    for (const [w, h] of [
      [375, 812],
      [390, 844],
      [430, 932],
    ]) {
      for (const query of ['/?lang=en', '/?lang=zh']) {
        await navigateAndWait(query, w, h, true);
        await assertCleanPage(`Mobile ${w}px ${query}`, true);

        const mobileUx = await client.eval(`(() => {
          const navLinks = [...document.querySelectorAll('header nav a')].map(a => {
            const r = a.getBoundingClientRect();
            return { text: a.textContent.trim(), top: Math.round(r.top), h: Math.round(r.height) };
          });
          const tops = new Set(navLinks.map(l => l.top));
          const navMinH = Math.min(...navLinks.map(l => l.h));
          const hints = [...document.querySelectorAll('.table-scroll-hint')].map(el => getComputedStyle(el).display);
          return { navRows: tops.size, navMinH, hints };
        })()`);

        if (mobileUx.navRows > 1) {
          report.e2eIssues.push(`Mobile ${w}px ${query}: top nav wrapped into ${mobileUx.navRows} rows`);
        }
        if (mobileUx.navMinH < 44) {
          report.e2eIssues.push(`Mobile ${w}px ${query}: nav link height ${mobileUx.navMinH}px < 44px`);
        }
        if (mobileUx.hints.some((d) => d === 'none')) {
          report.e2eIssues.push(`Mobile ${w}px ${query}: Table 4-1/4-2 scroll hint not visible`);
        }
      }
    }

    // 3. Mobile 390px one-handed lightbox close verification
    await navigateAndWait('/?lang=zh', 390, 844, true);
    const lbResult = await client.eval(`(async () => {
      document.getElementById('zoom-generated').click();
      await new Promise(r => setTimeout(r, 120));
      const dialog = document.getElementById('viewer');
      const isOpen = dialog.open;
      const bottomBtn = dialog.querySelector('.viewer-close-bottom');
      const r = bottomBtn.getBoundingClientRect();
      const visible = getComputedStyle(bottomBtn.parentElement).display !== 'none';
      bottomBtn.click();
      await new Promise(r => setTimeout(r, 80));
      return { isOpen, closedAfter: !dialog.open, visible, btnH: Math.round(r.height), btnBottom: Math.round(r.bottom) };
    })()`);
    if (!lbResult.isOpen || !lbResult.closedAfter || !lbResult.visible || lbResult.btnH < 44) {
      report.e2eIssues.push(`Mobile 390px one-handed lightbox failed: ${JSON.stringify(lbResult)}`);
    }

    // 4. Visitor demo subpath (/demos/ai-bim-checker/?demo) at 375px & 390px
    for (const [w, h] of [
      [375, 812],
      [390, 844],
    ]) {
      await navigateAndWait('/demos/ai-bim-checker/?demo', w, h, true);
      await assertCleanPage(`Mobile ${w}px /demos/ai-bim-checker/?demo`, true);
    }
    const demoGate = await client.eval(`(async () => {
      const hasMigrationBox = Boolean(document.querySelector('.migration-box'));
      const ack = document.getElementById('gate-ack');
      const btn = document.getElementById('gate-confirm-btn');
      const note = document.getElementById('reviewer-note');
      const chip = document.getElementById('gate-status-chip');

      // Verify Harbour Tower 3F scenario tabs (C-03, R-08, D-07)
      const f1Label = document.getElementById('svg-detail-label').textContent;
      document.querySelector('[data-finding="f2"]').click();
      const f2Label = document.getElementById('svg-detail-label').textContent;
      const f2CapVisible = getComputedStyle(document.getElementById('svg-cap-group')).display !== 'none';
      document.querySelector('[data-finding="f3"]').click();
      const f3Label = document.getElementById('svg-detail-label').textContent;
      document.querySelector('[data-finding="f1"]').click();

      // Confirm gate, then toggle EN/ZH and verify confirmed state persists
      ack.click();
      btn.click();
      const confirmed = chip.classList.contains('is-confirmed');
      const customMarker = 'Custom reviewer check #42';
      note.value = customMarker;
      note.dispatchEvent(new Event('input', { bubbles: true }));
      const resetOk = !chip.classList.contains('is-confirmed') && !ack.checked;

      // Re-check ack and switch language EN -> ZH -> EN; verify custom note + ack + edited state survive
      ack.click();
      document.querySelector('.lang-btn[data-lang="zh"]').click();
      const noteInZh = note.value;
      const ackInZh = ack.checked;
      const chipInZh = chip.textContent;
      document.querySelector('.lang-btn[data-lang="en"]').click();
      const noteBackEn = note.value;
      const ackBackEn = ack.checked;

      return {
        hasMigrationBox,
        f1Label,
        f2Label,
        f2CapVisible,
        f3Label,
        confirmed,
        resetOk,
        preservedNote: noteInZh === customMarker && noteBackEn === customMarker,
        preservedAck: ackInZh && ackBackEn,
        chipInZh,
      };
    })()`);
    if (
      demoGate.hasMigrationBox ||
      !demoGate.f1Label.includes('C-03') ||
      !demoGate.f2Label.includes('R-08') ||
      !demoGate.f2CapVisible ||
      !demoGate.f3Label.includes('D-07') ||
      !demoGate.confirmed ||
      !demoGate.resetOk ||
      !demoGate.preservedNote ||
      !demoGate.preservedAck
    ) {
      report.e2eIssues.push(`Visitor demo Harbour Tower 3F / gate check failed: ${JSON.stringify(demoGate)}`);
    }

    // 5. Interactive Lab (/lab/, claw-machine, pelican-bicycle) at 375px & 390px
    for (const [w, h] of [
      [375, 812],
      [390, 844],
    ]) {
      await navigateAndWait('/lab/', w, h, true);
      await assertCleanPage(`Mobile ${w}px /lab/`, true);

      await navigateAndWait('/lab/claw-machine/index.html', w, h, true);
      await assertCleanPage(`Mobile ${w}px /lab/claw-machine/`, true);

      await navigateAndWait('/lab/pelican-bicycle/index.html', w, h, true);
      await assertCleanPage(`Mobile ${w}px /lab/pelican-bicycle/`, true);
    }

    // Verify Claw Machine ZH aria-label sync & Pelican Bicycle control
    await navigateAndWait('/lab/claw-machine/index.html?lang=zh', 390, 844, true);
    const clawCheck = await client.eval(`(() => {
      const leftAria = document.getElementById('btn-left').getAttribute('aria-label') || '';
      const canvasAria = document.getElementById('claw-canvas').getAttribute('aria-label') || '';
      return { leftAria, canvasAria };
    })()`);
    if (!clawCheck.leftAria.includes('向左') || !clawCheck.canvasAria.includes('画布')) {
      report.e2eIssues.push(`Claw Machine ZH accessibility labels failed: ${JSON.stringify(clawCheck)}`);
    }

    await navigateAndWait('/lab/pelican-bicycle/index.html', 390, 844, true);
    const labInteractive = await client.eval(`(() => {
      document.getElementById('btn-honk').click();
      const gearBefore = document.getElementById('btn-gear').textContent;
      document.getElementById('btn-gear').click();
      const gearAfter = document.getElementById('btn-gear').textContent;
      return { gearChanged: gearBefore !== gearAfter };
    })()`);
    if (!labInteractive.gearChanged) {
      report.e2eIssues.push('Interactive Lab Pelican Bicycle control check failed');
    }
  } finally {
    client?.close();
    proc.kill('SIGTERM');
    server.close();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // Ignore cleanup race
    }
  }
}

async function main() {
  const allFiles = walkFiles(REPO_ROOT).sort();

  const report = {
    scannedResourceFiles: [],
    scannedTextFiles: [],
    excludedSelfFiles: [],
    checkedRefs: 0,
    resolvedTargets: new Set(),
    missingRefs: [],
    cdnViolations: [],
    privacyViolations: [],
    forbiddenHits: [],
    seoPerfIssues: [],
    e2eScenarios: 0,
    e2eIssues: [],
  };

  if (!fs.existsSync(path.join(REPO_ROOT, '.nojekyll'))) {
    report.seoPerfIssues.push({ file: '.nojekyll', detail: 'Missing .nojekyll at repository root' });
  }

  for (const absPath of allFiles) {
    const relPath = toPosix(path.relative(REPO_ROOT, absPath));
    const ext = path.extname(absPath).toLowerCase();

    const isResourceScannable = ext === '.html' || ext === '.css' || ext === '.js' || ext === '.mjs';
    const isTextScannable = isResourceScannable || ext === '.md';

    if (!isResourceScannable && !isTextScannable) continue;

    const content = fs.readFileSync(absPath, 'utf8');

    if (isResourceScannable) {
      if (RESOURCE_SELF_EXCLUSIONS.has(relPath)) {
        report.excludedSelfFiles.push(`${relPath} (resource & denylist self-reference)`);
      } else {
        report.scannedResourceFiles.push(relPath);
        if (ext === '.html') {
          auditHtmlResources(absPath, relPath, content, report);
          auditHtmlPerfAndSeo(relPath, content, report);
        } else if (ext === '.css') {
          auditCssResources(absPath, relPath, content, report);
        } else if (ext === '.js' || ext === '.mjs') {
          auditJsResources(absPath, relPath, content, report);
        }
      }
    }

    if (isTextScannable) {
      if (DENYLIST_SELF_EXCLUSIONS.has(relPath)) {
        if (!RESOURCE_SELF_EXCLUSIONS.has(relPath)) {
          report.excludedSelfFiles.push(`${relPath} (denylist policy file)`);
        }
      } else {
        report.scannedTextFiles.push(relPath);
        auditForbiddenTerms(relPath, ext, content, report);
      }
    }
  }

  if (!STATIC_ONLY) {
    await runHeadlessE2E(report);
  }

  console.log('=== Static & E2E Release Gate Audit Summary ===');
  console.log(`Repository root        : ${REPO_ROOT}`);
  console.log(
    `Resource files scanned : ${report.scannedResourceFiles.length} (${report.scannedResourceFiles.join(', ') || 'none'})`,
  );
  console.log(
    `Text files scanned     : ${report.scannedTextFiles.length} (${report.scannedTextFiles.join(', ') || 'none'})`,
  );
  if (report.excludedSelfFiles.length > 0) {
    console.log(`Policy/tool exclusions : ${report.excludedSelfFiles.join(', ')}`);
  }
  console.log(
    `Relative refs checked  : ${report.checkedRefs} (${report.resolvedTargets.size} unique local files verified)`,
  );
  console.log(`Forbidden term rules   : ${FORBIDDEN_RULES.length}`);
  console.log('');

  console.log(
    `[1/6] Relative Resource References : ${report.missingRefs.length === 0 ? 'PASS' : `FAIL (${report.missingRefs.length} missing)`}`,
  );
  for (const item of report.missingRefs) {
    console.log(`  - ${item.file}:${item.line} ${item.kind} -> "${item.raw}" (missing: ${item.expected})`);
  }

  console.log(
    `[2/6] Forbidden Terms Scan         : ${report.forbiddenHits.length === 0 ? 'PASS' : `FAIL (${report.forbiddenHits.length} hits)`}`,
  );
  for (const hit of report.forbiddenHits) {
    const loc = hit.line > 0 ? `${hit.file}:${hit.line}` : hit.file;
    console.log(`  - ${loc} [${hit.rule}] matched "${hit.match}" in: ${hit.snippet}`);
  }

  console.log(
    `[3/6] Zero External CDN Check      : ${report.cdnViolations.length === 0 ? 'PASS' : `FAIL (${report.cdnViolations.length} violations)`}`,
  );
  for (const v of report.cdnViolations) {
    console.log(`  - ${v.file}:${v.line} ${v.detail}`);
  }

  console.log(
    `[4/6] Privacy Link Check (no tel:) : ${report.privacyViolations.length === 0 ? 'PASS' : `FAIL (${report.privacyViolations.length} violations)`}`,
  );
  for (const v of report.privacyViolations) {
    console.log(`  - ${v.file}:${v.line} ${v.detail}`);
  }

  console.log(
    `[5/6] Performance, CLS & SEO/OG    : ${report.seoPerfIssues.length === 0 ? 'PASS' : `FAIL (${report.seoPerfIssues.length} issues)`}`,
  );
  for (const s of report.seoPerfIssues) {
    console.log(`  - ${s.file}: ${s.detail}`);
  }

  if (STATIC_ONLY) {
    console.log('[6/6] Headless E2E Smoke Suite     : SKIPPED (--static-only)');
  } else {
    console.log(
      `[6/6] Headless E2E Smoke Suite     : ${report.e2eIssues.length === 0 ? `PASS (${report.e2eScenarios} viewport/route passes)` : `FAIL (${report.e2eIssues.length} issues)`}`,
    );
    for (const issue of report.e2eIssues) {
      console.log(`  - ${issue}`);
    }
  }

  const totalIssues =
    report.missingRefs.length +
    report.forbiddenHits.length +
    report.cdnViolations.length +
    report.privacyViolations.length +
    report.seoPerfIssues.length +
    report.e2eIssues.length;

  console.log('');
  if (totalIssues === 0) {
    console.log('RESULT: PASS (all release gates green, 0 issues found)');
    process.exit(0);
  } else {
    console.error(`RESULT: FAIL (${totalIssues} issue(s) found)`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Audit script crashed:', err);
  process.exit(1);
});
