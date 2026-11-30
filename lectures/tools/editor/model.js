/* The deck editor's model of a lecture's content.js: what is on each slide, which strings in the source can be edited
 * in place, and how to write an edit back without touching anything else in the file.
 *
 * content.js is code (helpers like os(), box constants, none(5)), so an edit is a splice into the source text at the
 * exact range of the literal being changed, found with acorn. An edit names a field by segment id and a path inside
 * the segment ("mito/items.0.lines.1.sub"), carries the value the editor last saw (from) and the new value (to).
 * apply() re-reads and re-parses the file, so an edit lands even if something else in the file changed since it was
 * loaded; if the field itself changed, the edit is refused as a conflict. The result is parsed and run again, and
 * every edited field is checked against what was asked for, before anything is written.
 *
 * Kinds of change:
 *   a string literal (or code that makes a string, like os('4.14')) -> replaced with a plain string
 *   a field that is absent, in an object written out in the file      -> inserted as a property
 *   a field set to null                                                -> its property removed
 *   sub on a line written as a bare string                             -> the line becomes { t, sub }
 *   a prompt on a build made in code (builds: none(5))                 -> the builds array written out
 *   a number array (a photo's size)                                    -> replaced
 */
'use strict';
const acorn = require('acorn');
const vm = require('vm');
const crypto = require('crypto');

const parse = (src) => acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'script' });
const hash = (src) => crypto.createHash('sha1').update(src).digest('hex').slice(0, 12);

/* Run content.js the way the page does and return LECTURE as plain data. */
function evaluate(src) {
  const ctx = vm.createContext({});
  vm.runInContext(src, ctx, { filename: 'content.js', timeout: 2000 });
  if (!ctx.LECTURE || !Array.isArray(ctx.LECTURE.segments)) throw new Error('content.js did not set LECTURE.segments');
  return JSON.parse(JSON.stringify(ctx.LECTURE));
}

/* ---------- paths ---------- */
const join = (rel, k) => (rel === '' ? String(k) : rel + '.' + k);
const parentOf = (rel) => { const i = rel.lastIndexOf('.'); return i < 0 ? '' : rel.slice(0, i); };
const lastOf = (rel) => rel.slice(rel.lastIndexOf('.') + 1);
const LINE = /(^|\.)lines\.\d+$/;   /* a points or columns line: a bare string means { t: string } */

function getAt(obj, rel) {
  if (rel === '') return obj;
  let cur = obj;
  for (const k of rel.split('.')) {
    if (cur == null) return undefined;
    if (typeof cur === 'string') return k === 't' ? cur : undefined;
    if (typeof cur !== 'object') return undefined;
    cur = cur[k];
  }
  return cur;
}
function setAt(obj, rel, v) {
  const ks = rel.split('.'), last = ks.pop();
  let cur = obj;
  for (const k of ks) { if (cur[k] == null || typeof cur[k] !== 'object') cur[k] = {}; cur = cur[k]; }
  if (v === null) delete cur[last]; else cur[last] = v;
}
const same = (a, b) => JSON.stringify(a === undefined ? null : a) === JSON.stringify(b === undefined ? null : b);

/* ---------- writing values as source ---------- */
const LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);   /* line breaks JS strings can't hold raw */
const jsStr = (s) => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, '\\n')
  .split(LS).join('\\u2028').split(PS).join('\\u2029') + "'";
const keyStr = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : jsStr(k));
function lit(v) {
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'string') return jsStr(v);
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  if (Array.isArray(v)) return '[' + v.map(lit).join(', ') + ']';
  const ks = Object.keys(v);
  return ks.length ? '{ ' + ks.map((k) => `${keyStr(k)}: ${lit(v[k])}`).join(', ') + ' }' : '{}';
}
const okValue = (v) => v === null || typeof v === 'string' || typeof v === 'boolean' ||
  (Array.isArray(v) && v.length && v.every((x) => typeof x === 'number' && isFinite(x)));

/* ---------- the source index: every value reachable through literal objects and arrays ---------- */
function kindOf(n) {
  if (n.type === 'Literal') {
    if (typeof n.value === 'string') return 'str';
    if (typeof n.value === 'number') return 'num';
    if (typeof n.value === 'boolean') return 'bool';
    return 'expr';
  }
  if (n.type === 'TemplateLiteral') return n.expressions.length ? 'expr' : 'str';
  if (n.type === 'UnaryExpression' && n.operator === '-' && n.argument.type === 'Literal' && typeof n.argument.value === 'number') return 'num';
  if (n.type === 'ObjectExpression') return 'obj';
  if (n.type === 'ArrayExpression') return 'arr';
  return 'expr';
}

function walk(node, rel, idx, src, skip) {
  const info = { node, t: kindOf(node) };
  if (info.t === 'expr') info.code = src.slice(node.start, node.end).replace(/\s+/g, ' ').slice(0, 90);
  idx.set(rel, info);
  if (node.type === 'ObjectExpression') {
    info.props = [];
    for (const p of node.properties) {
      if (p.type !== 'Property' || p.computed || p.kind !== 'init') continue;
      const key = p.key.type === 'Identifier' ? p.key.name : String(p.key.value);
      info.props.push({ key, node: p });
      if (!(skip && skip.has(key))) walk(p.value, join(rel, key), idx, src);
    }
  } else if (node.type === 'ArrayExpression') {
    for (let i = 0; i < node.elements.length; i++) {
      const el = node.elements[i];
      if (!el || el.type === 'SpreadElement') break;   /* later indices no longer line up with the running value */
      walk(el, join(rel, i), idx, src);
    }
  }
  if (info.t === 'str' && LINE.test(rel)) idx.set(join(rel, 't'), { node, t: 'str', bare: true });
}

/* The segments array literal and the object assigned to LECTURE. */
function locate(ast) {
  let segs = null, lecObj = null;
  (function visit(n) {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.id.name === 'segments' && n.init && n.init.type === 'ArrayExpression') segs = segs || n.init;
    if (n.type === 'AssignmentExpression' && n.left.type === 'MemberExpression' && !n.left.computed && n.left.property.name === 'LECTURE' && n.right.type === 'ObjectExpression') lecObj = n.right;
    for (const k in n) {
      if (k === 'type' || k === 'start' || k === 'end') continue;
      const v = n[k];
      if (Array.isArray(v)) v.forEach(visit); else if (v && typeof v.type === 'string') visit(v);
    }
  })(ast);
  if (!segs && lecObj) {
    const p = lecObj.properties.find((q) => q.type === 'Property' && !q.computed && (q.key.name || q.key.value) === 'segments');
    if (p && p.value.type === 'ArrayExpression') segs = p.value;
  }
  return { segs, lecObj };
}

function segKeys(segments) {
  const seen = {};
  return segments.map((s, i) => {
    const id = s.id || '#' + (i + 1);
    seen[id] = (seen[id] || 0) + 1;
    return seen[id] > 1 ? `${id}~${seen[id]}` : id;
  });
}

/* Parse and run the source; index each segment's literal by path. Key '@' is the LECTURE object (title, short). */
function scopes(src) {
  const ast = parse(src), lec = evaluate(src), loc = locate(ast), keys = segKeys(lec.segments), byKey = new Map();
  const els = loc.segs ? loc.segs.elements : [];
  const firstBad = els.findIndex((e) => !e || e.type === 'SpreadElement');
  lec.segments.forEach((seg, i) => {
    const idx = new Map();
    const node = (firstBad < 0 || i < firstBad) ? els[i] : null;
    if (node && node.type === 'ObjectExpression') {
      walk(node, '', idx, src);
      const id = idx.get('id');   /* the literal must be this segment, or nothing in it is editable */
      const idv = id && id.t === 'str' ? (id.node.type === 'Literal' ? id.node.value : id.node.quasis[0].value.cooked) : undefined;
      if (seg.id && idv !== seg.id) idx.clear();
    }
    byKey.set(keys[i], { i, key: keys[i], eval: seg, idx });
  });
  const lidx = new Map();
  if (loc.lecObj) walk(loc.lecObj, '', lidx, src, new Set(['segments']));
  byKey.set('@', { i: -1, key: '@', eval: lec, idx: lidx });
  return { src, lec, byKey, keys };
}

/* ---------- labels, for the change log and flags ---------- */
const KIND = { title: 'title', points: 'points', fig: 'figure', photo: 'image', vote: 'vote', cmp: 'columns', sort: 'sort', quote: 'quote' };
function itemLabel(def, i) {
  const n = `item ${i + 1}`;
  if (!def) return n;
  if (def.kind === 'photo') return `image ${def.img || def.src || ''} (${n})`;
  if (def.kind === 'fig') return `figure "${def.fig}" (${n})`;
  if (KIND[def.kind]) return `${KIND[def.kind]} (${n})`;
  return `${def.kind} demo${def.id ? ' ' + def.id : ''} (${n})`;
}
const FIELD = { sub: 'sub-line', h: 'heading', q: 'question', why: 'answer note', alt: 'description', img: 'file', kick: 'kicker',
  who: 'attribution', diagram: 'line-art setting', size: 'size', credit: 'credit', prompt: 'prompt' };
const LIST = { lines: 'line', cols: 'column', marks: 'label', bins: 'bin', chips: 'chip', opts: 'option' };
function fieldLabel(scope, rel) {
  if (scope.key === '@') return `lecture ${rel}`;
  if (rel === 'title') return 'heading';
  const p = rel.split('.');
  if (p[0] === 'builds') return `build ${+p[1] + 1}${p[2] ? ' ' + (FIELD[p[2]] || p[2]) : ''}`;
  if (p[0] !== 'items') return rel;
  const out = [itemLabel(scope.eval.items[+p[1]], +p[1])];
  for (let j = 2; j < p.length; j++) {
    const k = p[j], nx = p[j + 1];
    if (LIST[k] && /^\d+$/.test(nx || '')) { out.push(`${LIST[k]} ${+nx + 1}`); j++; }
    else if (k === 'opts' && nx != null) { out.push(`label "${nx}"`); j++; }
    else if (k !== 't' && k !== 'text') out.push(FIELD[k] || k);
  }
  return out.join(' › ');
}

/* ---------- the model the browser gets ---------- */
function model(src) {
  const S = scopes(src);
  const slim = (idx) => {
    const o = {};
    for (const [k, v] of idx) o[k] = v.bare ? { t: 'str', bare: 1 } : v.code ? { t: v.t, code: v.code } : { t: v.t };
    return o;
  };
  return {
    id: S.lec.id, short: S.lec.short, title: S.lec.title, hash: hash(src), source: src,
    lecture: { index: slim(S.byKey.get('@').idx) },
    segments: S.lec.segments.map((seg, i) => {
      const sc = S.byKey.get(S.keys[i]);
      return { key: sc.key, seg, index: slim(sc.idx), labels: (seg.items || []).map(itemLabel) };
    })
  };
}

/* ---------- apply edits ---------- */
function apply(src, edits) {
  const S = scopes(src), errors = [], changes = [], groups = new Map();
  const grp = (node, type, make) => {
    let g = groups.get(node);
    if (!g) groups.set(node, (g = Object.assign({ node, type }, make())));
    if (g.type !== type) throw new Error('two kinds of change to the same spot');
    return g;
  };
  const strG = (n, rel) => grp(n, 'str', () => ({ rel, t: undefined, props: new Map() }));
  /* a file that credits OpenStax with os(fig, who) gets os(...) back, not the long string */
  const osFn = /\bconst os = \(fig, who\) =>/.test(src);
  const val = (v, rel) => {
    const m = osFn && typeof v === 'string' && /(^|\.)credit$/.test(rel) && v.match(/^OpenStax Biology 2e, Fig\. ([^\s,()]+)(?: \((.+)\))?, CC BY 4\.0$/);
    return m ? (m[2] ? `os(${jsStr(m[1])}, ${jsStr(m[2])})` : `os(${jsStr(m[1])})`) : lit(v);
  };
  const objG = (info) => grp(info.node, 'obj', () => ({ info, insert: new Map(), remove: new Set() }));

  for (const e of edits || []) {
    let where = e && e.path;
    try {
      if (!e || typeof e.path !== 'string' || e.path.indexOf('/') < 0) throw new Error('bad path');
      const key = e.path.slice(0, e.path.indexOf('/')), rel = e.path.slice(e.path.indexOf('/') + 1), to = e.to;
      const sc = S.byKey.get(key);
      if (!sc) throw new Error(`no segment "${key}" in the file now`);
      where = (key === '@' ? 'Lecture' : sc.eval.title) + ' › ' + fieldLabel(sc, rel);
      if (!okValue(to)) throw new Error('unsupported value');
      const now = getAt(sc.eval, rel);
      if ('from' in e && !same(now, e.from)) { errors.push({ path: e.path, where, conflict: true, now: now === undefined ? null : now, msg: 'changed in the file since the editor loaded it' }); continue; }
      if (same(now, to) || (now === undefined && to === null)) continue;
      const info = sc.idx.get(rel);
      if (info && info.bare) strG(info.node, rel).t = to === null ? '' : to;
      else if (info && to === null) {
        const p = sc.idx.get(parentOf(rel));
        if (!p || p.t !== 'obj' || !p.props.some((q) => q.key === lastOf(rel))) throw new Error("can't remove this one");
        objG(p).remove.add(lastOf(rel));
      } else if (info && info.t === 'str') strG(info.node, rel).t = to;
      else if (info && (info.t === 'arr' ? Array.isArray(to) : ['num', 'bool', 'expr'].includes(info.t))) grp(info.node, 'replace', () => ({ rel })).value = to;
      else if (info) throw new Error(`can't set a ${info.t === 'obj' ? 'group' : info.t} to that`);
      else {
        const pr = parentOf(rel), p = sc.idx.get(pr);
        if (p && p.t === 'obj' && rel !== '') objG(p).insert.set(lastOf(rel), to);
        else if (p && p.t === 'str' && LINE.test(pr)) strG(p.node, pr + '.t').props.set(lastOf(rel), to);
        else {
          let a = pr;
          while (a !== '' && !sc.idx.has(a)) a = parentOf(a);
          const ai = sc.idx.get(a);
          if (a === 'builds' && ai && ai.t === 'expr') {
            const g = grp(ai.node, 'regen', () => ({ base: JSON.parse(JSON.stringify(getAt(sc.eval, 'builds'))), mods: [] }));
            g.mods.push([rel.slice(a.length + 1), to]);
          } else throw new Error('this text is made in code, not written out in content.js: flag it instead');
        }
      }
      changes.push({ path: e.path, seg: key, segId: key === '@' ? '' : sc.eval.id, segTitle: key === '@' ? 'Lecture' : sc.eval.title, rel,
        label: fieldLabel(sc, rel), from: now === undefined ? null : now, to });
    } catch (err) { errors.push({ path: e && e.path, where, msg: err.message }); }
  }

  /* groups -> splices [start, end, text] */
  const splices = [];
  for (const g of groups.values()) {
    const n = g.node;
    if (g.type === 'str') {
      const t = g.t !== undefined ? val(g.t, g.rel) : src.slice(n.start, n.end);
      const extra = [...g.props].filter(([, v]) => v !== null && v !== '').map(([k, v]) => `${keyStr(k)}: ${lit(v)}`);
      splices.push([n.start, n.end, extra.length ? `{ t: ${t}, ${extra.join(', ')} }` : t]);
    } else if (g.type === 'replace') splices.push([n.start, n.end, val(g.value, g.rel)]);
    else if (g.type === 'regen') {
      const v = g.base;
      for (const [r, to] of g.mods) setAt(v, r, to);
      splices.push([n.start, n.end, lit(v)]);
    } else if (g.type === 'obj') {
      const props = g.info.props, gone = props.map((p) => g.remove.has(p.key));
      const ins = [...g.insert].filter(([, v]) => v !== null).map(([k, v]) => `${keyStr(k)}: ${val(v, k)}`);
      if (props.length && gone.every(Boolean)) { splices.push([n.start, n.end, ins.length ? `{ ${ins.join(', ')} }` : '{}']); continue; }
      let k = props.length;
      while (k > 0 && gone[k - 1]) k--;   /* props[k..] are a trailing run of removals */
      for (let j = 0; j < k; j++) if (gone[j]) splices.push([props[j].node.start, props[j + 1].node.start, '']);
      if (k < props.length) splices.push(k > 0 ? [props[k - 1].node.end, props[props.length - 1].node.end, ''] : [props[0].node.start, props[props.length - 1].node.end, '']);
      if (ins.length) {
        if (k > 0) splices.push([props[k - 1].node.end, props[k - 1].node.end, ', ' + ins.join(', ')]);
        else if (props.length) splices.push([props[0].node.start, props[0].node.start, ins.join(', ')]);
        else splices.push([n.start, n.end, `{ ${ins.join(', ')} }`]);
      }
    }
  }
  /* back to front; at the same start, the longer splice first, so an insert lands after a removal */
  splices.sort((a, b) => b[0] - a[0] || (b[1] - b[0]) - (a[1] - a[0]));
  let out = src, lim = Infinity;
  for (const [s, e, t] of splices) {
    if (e > lim) return { source: src, changes: [], errors: errors.concat({ msg: 'two edits overlap in the file; save them one at a time' }) };
    out = out.slice(0, s) + t + out.slice(e);
    lim = s;
  }

  /* check: the file still runs, and every edited field reads back as asked */
  if (changes.length) {
    let S2;
    try { S2 = scopes(out); } catch (err) { return { source: src, changes: [], errors: errors.concat({ msg: 'the edited file would not run: ' + err.message }) }; }
    if (S2.lec.segments.length !== S.lec.segments.length) errors.push({ msg: 'the edit changed the number of segments (a bug in the editor)' });
    for (const c of changes) {
      const sc2 = S2.byKey.get(c.seg), got = sc2 ? getAt(sc2.eval, c.rel) : undefined;
      const want = c.to === null ? undefined : c.to;
      if (!same(got, want) && !(want === undefined && got === '')) errors.push({ path: c.path, where: c.segTitle + ' › ' + c.label, msg: 'did not read back as typed (a bug in the editor)' });
    }
  }
  return { source: out, changes, errors };
}

module.exports = { parse, evaluate, scopes, model, apply, getAt, same, hash, itemLabel, fieldLabel, jsStr };
