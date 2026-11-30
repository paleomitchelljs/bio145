#!/usr/bin/env node
/* The deck editor: edit the lecture decks' words and pictures in a browser, and flag what needs more than that.
 *
 *   npm run edit                     (from the repo root)
 *   node lectures/tools/editor/server.js [--port 4145] [--no-open]
 *
 * A local server (127.0.0.1 only). It serves the repo, so the decks run as usual, plus the editor at /editor/.
 * Save writes lectures/lecNN/content.js in place (only the strings that changed; see model.js), keeps flags in
 * lectures/edits/flags.json, rewrites lectures/edits/FLAGS.md (every open flag, all lectures) and adds an entry to the
 * top of lectures/edits/CHANGELOG.md.
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const M = require('./model');

const ROOT = path.resolve(__dirname, '../../..');
const LECT = path.join(ROOT, 'lectures');
const UI = path.join(__dirname, 'ui');
const IMG = path.join(LECT, 'img');
const EDITS = path.join(LECT, 'edits');
const FLAGS_JSON = path.join(EDITS, 'flags.json');
const FLAGS_MD = path.join(EDITS, 'FLAGS.md');
const LOG_MD = path.join(EDITS, 'CHANGELOG.md');

const argv = process.argv.slice(2);
const argPort = argv.indexOf('--port') >= 0 ? +argv[argv.indexOf('--port') + 1] : 0;
const PORT = argPort || +process.env.PORT || 4145;
const OPEN = !argv.includes('--no-open');

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.md': 'text/plain; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp4': 'video/mp4', '.pdf': 'application/pdf' };
const IMG_EXT = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];

/* ---------- files ---------- */
const read = (f) => fs.readFileSync(f, 'utf8');
const lecIds = () => fs.readdirSync(LECT).filter((d) => /^lec\d\d$/.test(d) && fs.existsSync(path.join(LECT, d, 'content.js'))).sort();
const lecFile = (id) => (/^lec\d\d$/.test(id) && fs.existsSync(path.join(LECT, id, 'content.js')) ? path.join(LECT, id, 'content.js') : null);
const ensureEdits = () => fs.mkdirSync(EDITS, { recursive: true });
const pad = (n) => String(n).padStart(2, '0');
const stamp = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
const q = (s) => '"' + String(s).replace(/\s*\n\s*/g, ' / ') + '"';

/* ---------- flags ---------- */
function readFlags() {
  try { const j = JSON.parse(read(FLAGS_JSON)); return Array.isArray(j.flags) ? j.flags : []; } catch (e) { return []; }
}
function cleanFlag(f, lec) {
  const str = (v, n) => String(v == null ? '' : v).slice(0, n);
  const item = f.target === 'item' && Number.isInteger(f.item) ? f.item : null;
  return { id: str(f.id, 40) || Math.random().toString(36).slice(2, 8), lec, seg: str(f.seg, 80), segTitle: str(f.segTitle, 200),
    target: item == null ? 'slide' : 'item', item, label: str(f.label, 200), build: Number.isInteger(f.build) ? f.build : null,
    comment: str(f.comment, 5000), status: f.status === 'resolved' ? 'resolved' : 'open',
    created: str(f.created, 40), updated: str(f.updated, 40), resolved: f.status === 'resolved' ? str(f.resolved, 40) : undefined };
}
function mergeFlags(lec, incoming) {
  const all = readFlags(), before = all.filter((f) => f.lec === lec), others = all.filter((f) => f.lec !== lec);
  const now = (incoming || []).map((f) => cleanFlag(f, lec));
  const old = new Map(before.map((f) => [f.id, f]));
  const diff = { added: [], changed: [], resolved: [], reopened: [], removed: [] };
  for (const f of now) {
    const o = old.get(f.id);
    if (!o) (f.status === 'open' ? diff.added : diff.resolved).push(f);
    else {
      if (o.status !== f.status) (f.status === 'resolved' ? diff.resolved : diff.reopened).push(f);
      else if (o.comment !== f.comment) diff.changed.push(f);
      old.delete(f.id);
    }
  }
  diff.removed = [...old.values()];
  return { all: others.concat(now), mine: now, diff, any: Object.values(diff).some((a) => a.length) };
}
const flagWhat = (f) => `**${f.segTitle}** (\`${f.seg}\`) › ${f.target === 'slide' ? 'the whole slide' : f.label}${f.build != null ? `, at build ${f.build + 1}` : ''}`;
const flagSay = (f) => (f.comment.trim() ? q(f.comment.trim()) : '(no comment)');

function writeFlagsMd(all) {
  const open = all.filter((f) => f.status === 'open'), shorts = {};
  for (const id of lecIds()) { try { shorts[id] = M.evaluate(read(path.join(LECT, id, 'content.js'))).short; } catch (e) { shorts[id] = id; } }
  let md = '# Open flags\n\nRewritten by the deck editor (`npm run edit`) on every save: what was flagged while looking at a deck and still\n' +
    'needs doing. Resolve a flag in the editor once it is done. Every flag, resolved ones too, is in `flags.json`; the\n' +
    'history is in `CHANGELOG.md`.\n\n';
  if (!open.length) md += 'None.\n';
  for (const lec of [...new Set(open.map((f) => f.lec))].sort()) {
    md += `## ${shorts[lec] || lec} (${lec})\n\n`;
    for (const f of open.filter((x) => x.lec === lec)) md += `- ${flagWhat(f)}: ${flagSay(f)} _(flagged ${String(f.created).slice(0, 10)}, id ${f.id})_\n`;
    md += '\n';
  }
  fs.writeFileSync(FLAGS_MD, md.replace(/\n+$/, '\n'));
}

/* ---------- the change log ---------- */
function logEntry(lec, short, changes, fl, notes) {
  let md = `## ${stamp()} · ${short || lec} (${lec})\n\n`;
  const swapped = new Set(changes.filter((c) => /^items\.\d+\.img$/.test(c.rel)).map((c) => c.seg + '/' + c.rel.split('.').slice(0, 2).join('.')));
  const ofSwap = (c) => { const m = c.rel.match(/^(items\.\d+)\.(img|credit|alt|size|diagram)$/); return m && swapped.has(c.seg + '/' + m[1]); };
  const show = (v) => (v === null ? '(nothing)' : Array.isArray(v) ? `[${v.join(', ')}]` : typeof v === 'boolean' ? String(v) : q(v));
  const line = (c) => {
    const where = c.seg === '@' ? `Lecture › ${c.rel}` : `**${c.segTitle}** (\`${c.segId}\`) › ${c.label}`;
    if (c.from === null) return `- ${where}: added ${show(c.to)}`;
    if (c.to === null) return `- ${where}: removed ${show(c.from)}`;
    return `- ${where}: ${show(c.from)} → ${show(c.to)}`;
  };
  const text = changes.filter((c) => !ofSwap(c)), imgs = changes.filter(ofSwap);
  if (text.length) md += '### Text\n\n' + text.map(line).join('\n') + '\n\n';
  if (imgs.length) {
    md += '### Images\n\n';
    for (const c of imgs.filter((x) => x.rel.endsWith('.img'))) {
      md += `- **${c.segTitle}** (\`${c.segId}\`) › ${c.label.replace(/ › file$/, '')}: \`${c.from}\` → \`${c.to}\`\n`;
      const base = c.rel.replace(/\.img$/, '');
      for (const d of imgs.filter((x) => x.seg === c.seg && x.rel.startsWith(base + '.') && x !== c)) {
        const k = d.rel.slice(base.length + 1);
        md += `  - ${{ credit: 'credit', alt: 'description', size: 'size', diagram: 'line art' }[k] || k}: ${show(d.from)} → ${show(d.to)}\n`;
      }
    }
    md += '\n';
  }
  if (fl) {
    const d = fl.diff, open = fl.mine.filter((f) => f.status === 'open');
    const tag = (f) => (d.added.includes(f) ? 'new' : d.changed.includes(f) ? 'comment edited' : d.reopened.includes(f) ? 'reopened' : 'still open');
    if (open.length || d.resolved.length || d.removed.length) {
      md += `### Flags\n\n`;
      for (const f of open) md += `- ${tag(f)} · ${flagWhat(f)}: ${flagSay(f)}\n`;
      for (const f of d.resolved) md += `- resolved · ${flagWhat(f)}: ${flagSay(f)}\n`;
      for (const f of d.removed) md += `- deleted · ${flagWhat(f)}: ${flagSay(f)}\n`;
      md += '\n';
    }
  }
  if (notes.length) md += '### Needs attention\n\n' + notes.map((n) => `- ${n}`).join('\n') + '\n\n';
  return md;
}
function prependLog(entry) {
  const head = '# Deck edits\n\nOne entry per save in the deck editor (`npm run edit`), newest first. Every open flag, all lectures:\n[FLAGS.md](FLAGS.md).\n\n';
  let old = '';
  try { old = read(LOG_MD); } catch (e) { /* first entry */ }
  const body = old.startsWith('# Deck edits') ? old.slice(old.indexOf('\n## ') >= 0 ? old.indexOf('\n## ') + 1 : old.length) : old;
  fs.writeFileSync(LOG_MD, head + entry + body);
}

/* ---------- images ---------- */
function creditRows() {
  const rows = new Map();
  try {
    for (const l of read(path.join(IMG, 'CREDITS.md')).split('\n')) {
      if (!/^\|/.test(l) || /^\|\s*-/.test(l)) continue;
      const cells = l.split('|').slice(1, -1).map((c) => c.trim());
      const f = cells[0] && cells[0].replace(/`/g, '');
      if (f && /\.\w+$/.test(f)) rows.set(f, cells);
    }
  } catch (e) { /* no credits file */ }
  return rows;
}
/* What a credit line looks like in content.js for an OpenStax figure, from its CREDITS.md row. */
function osCredit(cells) {
  if (!cells || cells.length < 3) return null;
  const fig = cells[1].replace(/,\s*panel\s+(\w).*$/i, '$1').trim();
  let who = cells[2].replace(/^modification of work by\s*/i, '').replace(/;.*$/, '').trim();
  if (/^openstax$/i.test(who)) who = '';
  return `OpenStax Biology 2e, Fig. ${fig}${who ? ` (${who})` : ''}, CC BY 4.0`;
}
function images() {
  const uses = new Map();
  for (const id of lecIds()) {
    let lec;
    try { lec = M.evaluate(read(path.join(LECT, id, 'content.js'))); } catch (e) { continue; }
    lec.segments.forEach((s) => (s.items || []).forEach((it) => {
      if (it.kind !== 'photo' || !it.img) return;
      if (!uses.has(it.img)) uses.set(it.img, []);
      uses.get(it.img).push({ where: `${id}/${s.id}`, credit: it.credit, alt: it.alt, diagram: !!it.diagram });
    }));
  }
  const rows = creditRows();
  return fs.readdirSync(IMG).filter((f) => IMG_EXT.includes(path.extname(f).toLowerCase())).sort().map((name) => {
    const u = uses.get(name) || [], row = rows.get(name);
    const group = /^os/.test(name) ? 'OpenStax' : /^(gs|motm)-/.test(name) ? 'PDB-101' : /^wm-/.test(name) ? 'Commons' : 'Other';
    const credit = (u.find((x) => x.credit) || {}).credit || (group === 'OpenStax' ? osCredit(row) : null);
    return { name, group, uses: u.map((x) => x.where), credit: credit || null, alt: (u.find((x) => x.alt) || {}).alt || null,
      diagram: u.length ? u.some((x) => x.diagram) : null, row: row ? row.slice(1).join(' · ') : null, inCredits: !!row };
  });
}
function saveUpload(name, buf) {
  const ext = path.extname(name || '').toLowerCase();
  if (!IMG_EXT.includes(ext)) throw new Error('only .jpg, .png, .gif, .webp or .svg');
  const head = buf.slice(0, 16).toString('latin1');
  const ok = { '.jpg': head.startsWith('\xff\xd8'), '.jpeg': head.startsWith('\xff\xd8'), '.png': head.startsWith('\x89PNG'), '.gif': head.startsWith('GIF8'),
    '.webp': head.startsWith('RIFF') && head.slice(8, 12) === 'WEBP', '.svg': /<svg[\s>]/i.test(buf.slice(0, 4096).toString('utf8')) }[ext];
  if (!ok) throw new Error(`that file isn't a ${ext} image`);
  const base = path.basename(name, path.extname(name)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'image';
  const e = ext === '.jpeg' ? '.jpg' : ext;
  let out = base + e;
  for (let n = 2; fs.existsSync(path.join(IMG, out)); n++) out = `${base}-${n}${e}`;
  fs.writeFileSync(path.join(IMG, out), buf);
  return out;
}

/* ---------- the preview page: the deck's own page, running the editor's draft of content.js ---------- */
function previewHtml(id) {
  let html = read(path.join(LECT, id, 'index.html'));
  html = html.replace(/<script src="[^"]*lock\.js"><\/script>\s*/, '');
  html = html.replace(/<head>/i, `<head>\n<base href="/lectures/${id}/">`);
  html = html.replace('<script src="content.js"></script>',
    '<script>(function () { var E = parent && parent !== window && parent.Editor; if (!E) { document.write(\'<script src="content.js"><\\/script>\'); return; }\n' +
    '  try { (0, eval)(E.sourceFor(frameElement.dataset.ver) + "\\n//# sourceURL=content.js"); } catch (e) { E.previewError(e); } })();</script>');
  html = html.replace(/<script>\s*Deck\.start\(window\.LECTURE\);?\s*<\/script>/,
    '<script>try { Deck.start(window.LECTURE); } catch (e) { if (parent.Editor) parent.Editor.previewError(e); else throw e; }</script>\n' +
    '<script src="/editor/ui/preview-hook.js"></script>');
  return html;
}

/* ---------- save ---------- */
function save(id, body) {
  const file = lecFile(id);
  const src = read(file);
  const edits = Array.isArray(body.edits) ? body.edits : [];
  let out = src, changes = [];
  if (edits.length) {
    const r = M.apply(src, edits);
    if (r.errors.length) return { status: 409, json: { error: 'Nothing was saved: ' + r.errors.length + ' edit(s) could not be applied.', errors: r.errors } };
    out = r.source; changes = r.changes;
  }
  const fl = Array.isArray(body.flags) ? mergeFlags(id, body.flags) : null;
  const notes = [];
  const known = creditRows();
  for (const c of changes) if (/^items\.\d+\.img$/.test(c.rel) && !known.has(c.to)) notes.push(`\`img/${c.to}\` has no row in \`img/CREDITS.md\` yet: add its source and license.`);
  const merged = body.base && body.base !== M.hash(src);
  if (!changes.length && !(fl && fl.any)) return { status: 200, json: { nothing: true, model: M.model(src), flags: fl ? fl.mine : readFlags().filter((f) => f.lec === id) } };

  if (out !== src) fs.writeFileSync(file, out);
  ensureEdits();
  if (fl) { fs.writeFileSync(FLAGS_JSON, JSON.stringify({ version: 1, flags: fl.all }, null, 1) + '\n'); writeFlagsMd(fl.all); }
  const m = M.model(out);
  const entry = logEntry(id, m.short, changes, fl, notes);
  prependLog(entry);
  const nf = fl ? fl.diff.added.length + fl.diff.changed.length + fl.diff.resolved.length + fl.diff.reopened.length + fl.diff.removed.length : 0;
  const parts = [];
  if (changes.length) parts.push(`${changes.length} edit${changes.length > 1 ? 's' : ''} written to ${id}/content.js`);
  if (nf) parts.push(`${nf} flag change${nf > 1 ? 's' : ''}`);
  return { status: 200, json: { model: m, flags: fl ? fl.mine : readFlags().filter((f) => f.lec === id), entry, merged: !!merged,
    summary: `Saved: ${parts.join(', ')}. Logged in lectures/edits/CHANGELOG.md.` } };
}

/* ---------- http ---------- */
function send(res, status, body, type) {
  res.writeHead(status, { 'content-type': type || 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}
function body(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = []; let n = 0;
    req.on('data', (c) => { n += c.length; if (n > limit) { reject(new Error('too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
const json = async (req) => { const b = await body(req, 4e6); return b.length ? JSON.parse(b.toString('utf8')) : {}; };

function serveFile(res, file) {
  fs.stat(file, (err, st) => {
    if (err) return send(res, 404, 'Not found', 'text/plain');
    if (st.isDirectory()) return serveFile(res, path.join(file, 'index.html'));
    res.writeHead(200, { 'content-type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'content-length': st.size, 'cache-control': 'no-store' });
    fs.createReadStream(file).pipe(res);
  });
}

async function handle(req, res) {
  const u = new URL(req.url, 'http://x'), p = decodeURIComponent(u.pathname);
  let m;
  try {
    if (p === '/' || p === '/editor') { res.writeHead(302, { location: '/editor/' }); return res.end(); }
    if (p === '/editor/') return serveFile(res, path.join(UI, 'index.html'));
    if ((m = p.match(/^\/editor\/ui\/([\w.-]+)$/))) return serveFile(res, path.join(UI, m[1]));
    if ((m = p.match(/^\/editor\/preview\/(lec\d\d)$/)) && lecFile(m[1])) return send(res, 200, previewHtml(m[1]), TYPES['.html']);

    if (p === '/editor/api/lectures') {
      const flags = readFlags();
      return send(res, 200, lecIds().map((id) => {
        try { const l = M.evaluate(read(lecFile(id))); return { id, short: l.short, title: l.title, segments: l.segments.length, flags: flags.filter((f) => f.lec === id && f.status === 'open').length }; }
        catch (e) { return { id, short: id, title: '', error: e.message }; }
      }));
    }
    if ((m = p.match(/^\/editor\/api\/lecture\/(lec\d\d)$/)) && lecFile(m[1])) {
      try { return send(res, 200, { model: M.model(read(lecFile(m[1]))), flags: readFlags().filter((f) => f.lec === m[1]) }); }
      catch (e) { return send(res, 422, { error: `${m[1]}/content.js has an error, so it can't be edited here until it's fixed: ${e.message}` }); }
    }
    if ((m = p.match(/^\/editor\/api\/stat\/(lec\d\d)$/)) && lecFile(m[1])) return send(res, 200, { hash: M.hash(read(lecFile(m[1]))) });
    if ((m = p.match(/^\/editor\/api\/preview\/(lec\d\d)$/)) && lecFile(m[1]) && req.method === 'POST') {
      const b = await json(req), r = M.apply(read(lecFile(m[1])), b.edits || []);
      return send(res, 200, { source: r.source, errors: r.errors });
    }
    if ((m = p.match(/^\/editor\/api\/save\/(lec\d\d)$/)) && lecFile(m[1]) && req.method === 'POST') {
      const r = save(m[1], await json(req));
      return send(res, r.status, r.json);
    }
    if (p === '/editor/api/images') return send(res, 200, images());
    if (p === '/editor/api/upload' && req.method === 'POST') {
      const buf = await body(req, 30e6);
      try { return send(res, 200, { name: saveUpload(u.searchParams.get('name'), buf) }); } catch (e) { return send(res, 400, { error: e.message }); }
    }
    if (p.startsWith('/editor/api/')) return send(res, 404, { error: 'no such thing' });
    if (p === '/lectures/edits/CHANGELOG.md' && !fs.existsSync(LOG_MD)) return send(res, 200, 'No saves yet: the first Save starts this file.', TYPES['.txt']);

    /* everything else: a file in the repo */
    const file = path.resolve(ROOT, '.' + p);
    if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return send(res, 403, 'Forbidden', 'text/plain');
    return serveFile(res, file);
  } catch (e) {
    return send(res, 500, { error: e.message });
  }
}

function start(port, tries) {
  const server = http.createServer((req, res) => { handle(req, res); });
  server.on('error', (e) => {
    if (e.code === 'EADDRINUSE' && tries > 0) return start(port + 1, tries - 1);
    console.error(e.code === 'EPERM' ? `Not allowed to open a port here (${e.message}).` : e.message);
    process.exit(1);
  });
  server.listen(port, '127.0.0.1', () => {
    const url = `http://localhost:${port}/editor/`;
    console.log(`Deck editor: ${url}\nSaves write lectures/lecNN/content.js and log to lectures/edits/CHANGELOG.md. Ctrl-C to stop.`);
    if (OPEN && process.platform === 'darwin') execFile('open', [url], () => {});
  });
}

if (require.main === module) start(PORT, 10);
module.exports = { handle, save, images, previewHtml, mergeFlags, logEntry };
