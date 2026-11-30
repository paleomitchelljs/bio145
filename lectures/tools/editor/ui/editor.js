/* The deck editor, browser half (server.js and model.js are the other half).
 *
 * Holds a draft: edits (path -> { from, to }) and the lecture's flags. The preview is the deck's own page running the
 * draft of content.js, in two stacked frames: the hidden one loads the new draft and swaps in when it's ready, so
 * typing doesn't flash. The panel shows the fields of the segment on screen. Save sends the draft to the server,
 * which writes content.js and the change log. Unsaved drafts are kept in localStorage per lecture.
 */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k === 'html') e.innerHTML = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat(Infinity)) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
    return e;
  }
  const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICON = {
    flag: svg('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    undo: svg('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
    img: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/>')
  };

  /* ---------- paths and values (same rules as model.js) ---------- */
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
  const same = (a, b) => JSON.stringify(a === undefined ? null : a) === JSON.stringify(b === undefined ? null : b);
  const parentOf = (rel) => { const i = rel.lastIndexOf('.'); return i < 0 ? '' : rel.slice(0, i); };
  const lastOf = (rel) => rel.slice(rel.lastIndexOf('.') + 1);
  const rid = () => Math.random().toString(36).slice(2, 8);
  const nowIso = () => new Date().toISOString();
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  async function api(url, body, raw) {
    const opt = body === undefined ? {} : raw ? { method: 'POST', body } : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) };
    const r = await fetch(url, opt);
    let j = null;
    try { j = await r.json(); } catch (e) { /* not json */ }
    if (!r.ok) { const err = new Error((j && j.error) || `${r.status} ${r.statusText}`); err.data = j; throw err; }
    return j;
  }

  /* ---------- state ---------- */
  const E = {
    lectures: [], lec: null, M: null, LSEG: null,
    edits: new Map(), flags: [], savedFlags: '[]', needs: new Set(),
    pos: { s: 0, b: 0 }, frames: [], active: 0, ver: 0, sources: {}, srcVer: 0,
    images: null, saving: false, pvTimer: 0
  };
  const segAt = (s) => E.M.segments[s];
  const curSeg = () => segAt(E.pos.s);
  const segByKey = (k) => (k === '@' ? E.LSEG : E.M.segments.find((s) => s.key === k));
  const full = (seg, rel) => seg.key + '/' + rel;
  const orig = (seg, rel) => getAt(seg.seg, rel);
  function draft(seg, rel) { const e = E.edits.get(full(seg, rel)); return e ? (e.to === null ? undefined : e.to) : orig(seg, rel); }
  const flagsDirty = () => JSON.stringify(E.flags) !== E.savedFlags;
  const isDirty = () => E.edits.size > 0 || flagsDirty();

  function setEdit(seg, rel, to) {
    const p = full(seg, rel), from = orig(seg, rel);
    if (same(from, to) || (from === undefined && (to === null || to === ''))) E.edits.delete(p);
    else E.edits.set(p, { path: p, from: from === undefined ? null : from, to });
    E.needs.delete(p);
    changed();
  }
  function changed() { updateStatus(); renderSegList(); persistDraft(); schedulePreview(); }

  /* Can a field that isn't there yet be added? (mirrors model.js apply) */
  function canAdd(seg, rel) {
    const p = parentOf(rel), pi = seg.index[p];
    if (pi && pi.t === 'obj') return true;
    if (pi && pi.t === 'str' && /(^|\.)lines\.\d+$/.test(p)) return true;
    return /^builds\.\d+\.prompt$/.test(rel) && !!seg.index.builds && seg.index.builds.t === 'expr';
  }

  /* ---------- field widgets ---------- */
  function grow(t) { if (t.tagName === 'TEXTAREA') { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 2) + 'px'; } }

  function textField(seg, rel, o = {}) {
    const info = seg.index[rel], ov = orig(seg, rel), p = full(seg, rel);
    const editable = info && (info.t === 'str' || info.t === 'expr');
    const generated = !info && ov !== undefined;
    if (!editable && !generated && !canAdd(seg, rel)) return null;
    const wrap = h('div', { class: 'fld' + (o.cls ? ' ' + o.cls : ''), 'data-path': rel });
    const label = h('label', { class: 'fld-l' }, o.label || lastOf(rel));
    if (generated) {
      wrap.classList.add('ro');
      wrap.append(h('div', { class: 'fld-h' }, label), h('div', { class: 'ro-v' }, String(ov)),
        h('div', { class: 'note' }, 'Made in code, not written out in content.js: flag it to have it changed.'));
      return wrap;
    }
    const input = h(o.single ? 'input' : 'textarea', { class: 'in', rows: o.single ? null : 1, spellcheck: 'true', placeholder: o.placeholder || null });
    if (o.single) input.type = 'text';
    const id = 'f' + rid(); input.id = id; label.htmlFor = id;
    const val = draft(seg, rel);
    input.value = val == null ? '' : String(val);
    const rev = h('button', { class: 'rev', type: 'button', title: 'Undo this change', html: ICON.undo });
    const sync = () => {
      const e = E.edits.get(p);
      wrap.classList.toggle('changed', !!e);
      wrap.classList.toggle('needs', E.needs.has(p));
      input.title = e ? 'Was: ' + (e.from == null ? '(nothing)' : e.from) : '';
    };
    rev.addEventListener('click', () => { setEdit(seg, rel, ov === undefined ? null : ov); input.value = ov == null ? '' : String(ov); grow(input); sync(); });
    input.addEventListener('input', () => { setEdit(seg, rel, input.value === '' && o.optional ? null : input.value); grow(input); sync(); });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); });   /* slide text is one line; the box only wraps */
    input.addEventListener('focus', () => highlightItem(o.item));
    const tags = [];
    if (info && info.t === 'expr') tags.push(h('span', { class: 'tag code', title: 'Written as code in content.js. Typing here replaces the code with plain text.' }, info.code));
    if (o.tag) tags.push(h('span', { class: 'tag' }, o.tag));
    wrap.append(h('div', { class: 'fld-h' }, label, tags, rev), input);
    if (o.optional && val == null) {
      wrap.classList.add('absent');
      wrap.append(h('button', { class: 'add', type: 'button', onclick: () => { wrap.classList.remove('absent'); input.focus(); } }, '+ ' + (o.addLabel || o.label)));
    }
    sync();
    requestAnimationFrame(() => grow(input));
    return wrap;
  }

  function boolField(seg, rel, label) {
    const info = seg.index[rel], ov = orig(seg, rel);
    if (info ? info.t !== 'bool' : !canAdd(seg, rel)) return null;
    const p = full(seg, rel), cb = h('input', { type: 'checkbox' });
    cb.checked = !!draft(seg, rel);
    const wrap = h('label', { class: 'chk', 'data-path': rel }, cb, ' ', label);
    const sync = () => wrap.classList.toggle('changed', E.edits.has(p));
    cb.addEventListener('change', () => { setEdit(seg, rel, cb.checked ? true : (ov === undefined ? null : false)); sync(); });
    sync();
    return wrap;
  }

  /* ---------- the panel: the segment on screen ---------- */
  function visible(def, b) {
    if (def.builds) return def.builds.includes(b);
    return b >= (def.at || 0) && b < (def.until == null ? Infinity : def.until);
  }
  function visText(def, nb) {
    const n = (x) => x + 1;
    if (def.builds) return def.builds.length === nb && def.builds.every((x, i) => x === i) ? 'all builds' : (def.builds.length > 1 ? 'builds ' : 'build ') + def.builds.map(n).join(', ');
    const a = def.at || 0, u = def.until == null ? nb : def.until;
    if (a === 0 && u >= nb) return 'all builds';
    return u - a === 1 ? `build ${n(a)}` : `builds ${n(a)}–${u}`;
  }
  const KIND = { title: 'Title', points: 'Points', fig: 'Figure', photo: 'Image', vote: 'Vote', cmp: 'Columns', sort: 'Sort activity', quote: 'Quote' };

  function linesEditor(seg, base, lines, atOf, item) {
    const box = h('div', { class: 'lines' });
    (lines || []).forEach((l, i) => {
      const o = typeof l === 'string' ? { t: l } : (l || {});
      const at = atOf(o, i);
      const row = h('div', { class: 'line', 'data-at': at == null ? '' : at });
      const t = textField(seg, `${base}.${i}.t`, { label: `Line ${i + 1}`, tag: at == null ? null : `build ${at + 1}`, item });
      const sub = textField(seg, `${base}.${i}.sub`, { label: 'Smaller line under it', addLabel: 'sub-line', optional: true, cls: 'subfld', item });
      row.append(t, sub);
      box.append(row);
    });
    return box;
  }

  const KINDS = {
    title: (seg, def, b, i) => [
      textField(seg, b + '.kick', { label: 'Small line above', addLabel: 'small line above', optional: true, single: true, item: i }),
      textField(seg, b + '.text', { label: 'Title', item: i }),
      textField(seg, b + '.sub', { label: 'Line below', addLabel: 'line below', optional: true, item: i })],
    points: (seg, def, b, i) => linesEditor(seg, b + '.lines', def.lines, (o, j) => (o.at != null ? o.at : (def.at || 0) + j), i),
    cmp: (seg, def, b, i) => {
      let k = def.at || 0;
      return (def.cols || []).map((c, ci) => h('div', { class: 'col' },
        textField(seg, `${b}.cols.${ci}.h`, { label: `Column ${ci + 1} heading`, single: true, item: i }),
        linesEditor(seg, `${b}.cols.${ci}.lines`, c.lines, (o) => (o.at != null ? o.at : (def.together ? def.at || 0 : k++)), i)));
    },
    photo: imageEditor,
    vote: (seg, def, b, i) => [textField(seg, b + '.q', { label: 'Question', item: i }),
      (def.opts || []).map((o, j) => textField(seg, `${b}.opts.${j}`, { label: `Option ${j + 1}`, single: true, tag: def.ans === j ? 'right answer' : null, item: i })),
      textField(seg, b + '.why', { label: 'Shown with the answer', addLabel: 'note shown with the answer', optional: true, item: i })],
    sort: (seg, def, b, i) => [h('div', { class: 'sublabel' }, 'Bins'),
      (def.bins || []).map((x, j) => textField(seg, `${b}.bins.${j}.t`, { label: `Bin ${j + 1}`, single: true, item: i })),
      h('div', { class: 'sublabel' }, 'Chips'),
      (def.chips || []).map((c, j) => textField(seg, `${b}.chips.${j}.t`, { label: `Chip ${j + 1}`, tag: `goes in bin ${c.bin + 1}`, single: true, item: i }))],
    quote: (seg, def, b, i) => [textField(seg, b + '.t', { label: 'Quote', item: i }), textField(seg, b + '.who', { label: 'Who', addLabel: 'who said it', optional: true, item: i })],
    fig: (seg, def, b, i) => {
      const out = [h('p', { class: 'note' }, `Drawn in code: the figure "${def.fig}" in figs.js. Its labels can't be edited here; flag it and say what to change.`)];
      for (const k in def.opts || {}) if (typeof def.opts[k] === 'string' && /\s/.test(def.opts[k])) out.push(textField(seg, `${b}.opts.${k}`, { label: `Label "${k}"`, item: i }));
      return out;
    }
  };

  function imageEditor(seg, def, b, i) {
    const rel = b + '.img', name = draft(seg, rel) || '', info = seg.index[rel];
    const swapped = E.edits.has(full(seg, rel));
    const thumb = h('img', { class: 'thumb', alt: '', src: def.img ? '/lectures/img/' + encodeURIComponent(name) : '/lectures/media/' + encodeURIComponent(def.src || '') });
    thumb.addEventListener('error', () => thumb.classList.add('miss'));
    const actions = h('div', { class: 'imgact' });
    if (info && info.t === 'str') actions.append(h('button', { class: 'btn small', type: 'button', onclick: () => openPicker(name, (rec) => applyImage(seg, def, b, i, rec)), html: ICON.img + ' Swap image…' }));
    else actions.append(h('span', { class: 'note' }, def.src ? 'A local media file: not swappable here.' : 'The file name is made in code.'));
    if (swapped) actions.append(h('button', { class: 'btn small ghost', type: 'button', onclick: () => undoImage(seg, b, i) }, 'Undo swap'));
    const out = [h('div', { class: 'imgrow' + (swapped ? ' changed' : '') }, thumb,
      h('div', { class: 'imgmeta' }, h('code', {}, name || def.src || ''), swapped ? h('div', { class: 'note' }, 'was ' + orig(seg, rel)) : null, actions))];
    out.push(textField(seg, b + '.alt', { label: 'Description (alt text)', item: i }));
    out.push(textField(seg, b + '.credit', { label: 'Credit, shown under it', item: i }));
    out.push(boolField(seg, b + '.diagram', 'Line art on white: invert it on the chalkboard'));
    if (def.marks && def.marks.length) {
      out.push(h('div', { class: 'sublabel' }, 'Labels on the image'));
      def.marks.forEach((m, j) => out.push(textField(seg, `${b}.marks.${j}.t`, { label: `Label ${j + 1}`, single: true, tag: m.at ? `build ${m.at + 1}` : null, item: i })));
      if (swapped) out.push(h('div', { class: 'warn' }, `These labels were placed on the old image (their positions are fractions of the picture), so they will probably sit in the wrong places. `,
        h('button', { class: 'linkbtn', type: 'button', onclick: () => addFlag(seg, { target: 'item', item: i }, `Image swapped to ${name}: move the labels to the right spots.`) }, 'Flag it')));
    }
    return out;
  }

  function applyImage(seg, def, b, i, rec) {
    const filled = [];
    setEdit(seg, b + '.img', rec.name);
    if (rec.credit) { setEdit(seg, b + '.credit', rec.credit); filled.push('credit'); } else E.needs.add(full(seg, b + '.credit'));
    if (rec.alt) { setEdit(seg, b + '.alt', rec.alt); filled.push('description'); } else E.needs.add(full(seg, b + '.alt'));
    if (rec.diagram != null && (seg.index[b + '.diagram'] || canAdd(seg, b + '.diagram'))) setEdit(seg, b + '.diagram', rec.diagram ? true : (orig(seg, b + '.diagram') === undefined ? null : false));
    if (def.size) {
      const im = new Image();
      im.onload = () => setEdit(seg, b + '.size', [im.naturalWidth, im.naturalHeight]);
      im.src = '/lectures/img/' + encodeURIComponent(rec.name);
    }
    rerenderCard(i);
    toast(filled.length ? `Swapped. The ${filled.join(' and ')} came from where ${rec.name} is already used (${rec.uses[0]}); check them.`
      : 'Swapped. Write a description and a credit for it (marked in yellow).');
  }
  function undoImage(seg, b, i) {
    for (const k of ['img', 'credit', 'alt', 'diagram', 'size']) { const p = full(seg, `${b}.${k}`); E.edits.delete(p); E.needs.delete(p); }
    changed();
    rerenderCard(i);
  }

  /* ---------- flags ---------- */
  const flagFor = (seg, t) => E.flags.find((f) => f.status === 'open' && f.seg === seg.seg.id && f.target === t.target && (t.target === 'slide' || f.item === t.item));
  function addFlag(seg, t, comment) {
    let f = flagFor(seg, t);
    if (!f) {
      const s = E.M.segments.indexOf(seg);
      f = { id: rid(), seg: seg.seg.id, segTitle: draft(seg, 'title') || seg.seg.title, target: t.target, item: t.target === 'item' ? t.item : null,
        label: t.target === 'item' ? seg.labels[t.item] : 'the whole slide', build: s === E.pos.s ? E.pos.b : 0,
        comment: '', status: 'open', created: nowIso(), updated: nowIso() };
      E.flags.push(f);
    }
    if (comment && !f.comment.includes(comment)) f.comment = f.comment ? f.comment + '\n' + comment : comment;
    flagsChanged(true);
    const box = t.target === 'slide' ? $('#panel .p-head + .flagbox textarea, #panel .slideflag textarea') : $(`#panel .card[data-item="${t.item}"] .flagbox textarea`);
    if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
  }
  function flagButton(seg, t) {
    const f = flagFor(seg, t);
    return h('button', { class: 'flagbtn' + (f ? ' on' : ''), type: 'button', title: f ? 'Flagged: edit the comment below' : 'Flag it and say what should change',
      onclick: () => addFlag(seg, t), html: ICON.flag + (f ? ' Flagged' : ' Flag') });
  }
  function flagBox(seg, t) {
    const f = flagFor(seg, t);
    if (!f) return null;
    const ta = h('textarea', { class: 'in', rows: 2, placeholder: 'What should change? e.g. "the dimers should come off the minus end faster"' });
    ta.value = f.comment;
    ta.addEventListener('input', () => { f.comment = ta.value; f.updated = nowIso(); flagsChanged(false); grow(ta); });
    requestAnimationFrame(() => grow(ta));
    return h('div', { class: 'flagbox' + (t.target === 'slide' ? ' slideflag' : '') },
      h('div', { class: 'fb-h' }, h('span', { html: ICON.flag }), `Flag · seen at build ${(f.build || 0) + 1}`),
      ta,
      h('div', { class: 'fb-a' },
        h('button', { class: 'btn small', type: 'button', onclick: () => { f.status = 'resolved'; f.resolved = nowIso(); f.updated = nowIso(); flagsChanged(true); toast('Flag resolved. It leaves FLAGS.md on the next save.'); } }, 'Resolve'),
        h('button', { class: 'btn small ghost', type: 'button', onclick: () => { E.flags = E.flags.filter((x) => x !== f); flagsChanged(true); } }, 'Delete')));
  }
  function flagsChanged(rerender) {
    updateStatus(); renderSegList(); persistDraft();
    if (rerender) renderPanel();
    if (!$('#flagsPop').hidden) renderFlagsPop();
  }

  /* ---------- the panel ---------- */
  function itemCard(seg, def, i) {
    const nb = seg.seg.builds.length;
    const kind = KIND[def.kind] || 'Interactive';
    const name = def.kind === 'fig' ? def.fig : def.kind === 'photo' ? '' : KIND[def.kind] ? '' : def.kind + (def.id ? ' · ' + def.id : '');
    const card = h('div', { class: 'card k-' + def.kind + (KIND[def.kind] ? '' : ' k-interactive'), 'data-item': i },
      h('div', { class: 'card-h' },
        h('span', { class: 'kind' }, kind), name ? h('span', { class: 'kname' }, name) : null,
        h('span', { class: 'vis' }, visText(def, nb)), def.extra ? h('span', { class: 'tag' }, 'extra') : null, def.ans ? h('span', { class: 'tag' }, 'answer') : null,
        h('span', { class: 'sp' }), flagButton(seg, { target: 'item', item: i })));
    const body = h('div', { class: 'card-b' });
    const make = KINDS[def.kind];
    if (make) body.append(...[make(seg, def, `items.${i}`, i)].flat(Infinity).filter(Boolean));
    else body.append(h('p', { class: 'note' }, `An interactive demo, built in figs.js (Deck.parts.${def.kind}). Flag it and describe what you want changed.`));
    if (!seg.index[`items.${i}`]) body.prepend(h('div', { class: 'warn' }, 'This item is made in code, so nothing in it can be edited here. Flag it instead.'));
    card.append(body);
    const fb = flagBox(seg, { target: 'item', item: i });
    if (fb) card.append(fb);
    card.addEventListener('mouseenter', () => highlightItem(i));
    card.addEventListener('mouseleave', () => highlightItem(null));
    return card;
  }
  function rerenderCard(i) {
    const old = $(`#panel .card[data-item="${i}"]`);
    if (old) { old.replaceWith(itemCard(curSeg(), curSeg().seg.items[i], i)); updateBuildMarks(); }
  }

  function renderPanel() {
    const P = $('#panel'), seg = curSeg(), sc = P.scrollTop, sameSeg = P.dataset.seg === seg.key;
    P.innerHTML = '';
    P.dataset.seg = seg.key;
    const n = E.M.segments.length, s = seg.seg;
    P.append(h('div', { class: 'p-head' },
      h('div', { class: 'p-kick' }, `Segment ${E.pos.s + 1} of ${n}`, h('code', {}, s.id), s.extra ? h('span', { class: 'tag' }, 'extra (X)') : null,
        s.mins ? h('span', { class: 'muted' }, `${s.mins[0]}–${s.mins[1]} min`) : null),
      flagButton(seg, { target: 'slide' })));
    const sf = flagBox(seg, { target: 'slide' });
    if (sf) P.append(sf);
    P.append(textField(seg, 'title', { label: s.noHead ? 'Heading (hidden on this slide)' : 'Heading', single: true }) || '');

    const builds = h('div', { class: 'builds' });
    s.builds.forEach((bd, b) => {
      const f = textField(seg, `builds.${b}.prompt`, { label: 'Question to the room', addLabel: 'question to the room', optional: true, single: true });
      builds.append(h('div', { class: 'build', 'data-b': b },
        h('button', { class: 'bnum', type: 'button', title: 'Show this build', onclick: () => navigate({ s: E.pos.s, b }) }, b + 1),
        h('div', { class: 'bbody' }, f || h('span', { class: 'note' }, bd.prompt ? bd.prompt : '(made in code)'), bd.extra ? h('span', { class: 'tag' }, 'extra') : null)));
    });
    P.append(h('section', { class: 'sec' }, h('h3', {}, `Builds `, h('span', { class: 'muted' }, '(one press each)')), builds));

    const items = h('section', { class: 'sec' }, h('h3', {}, 'On this slide'));
    (s.items || []).forEach((def, i) => items.append(itemCard(seg, def, i)));
    P.append(items);
    P.append(h('p', { class: 'fmt' }, 'Formatting in slide text: ', h('code', {}, '_italic_'), ' ', h('code', {}, '*stress*'), ' ', h('code', {}, 'H~2~O'), ' ', h('code', {}, 'Ca^2+^'),
      '. In a question: ', h('code', {}, '*stress*'), ' ', h('code', {}, '~~struck~~'), '.'));
    if (sameSeg) P.scrollTop = sc; else P.scrollTop = 0;
    updateBuildMarks();
  }

  function updateBuildMarks() {
    const seg = curSeg(), b = E.pos.b;
    $$('#panel .build').forEach((r) => r.classList.toggle('here', +r.dataset.b === b));
    $$('#panel .card').forEach((c) => {
      const def = seg.seg.items[+c.dataset.item];
      if (def) c.classList.toggle('live', visible(def, b));
    });
    $$('#panel .line').forEach((l) => l.classList.toggle('later', l.dataset.at !== '' && +l.dataset.at > b));
  }

  /* ---------- segment list, lecture fields, status ---------- */
  function renderSegList() {
    const L = $('#segList');
    L.innerHTML = '';
    E.M.segments.forEach((seg, s) => {
      const pre = seg.key + '/', nEd = [...E.edits.keys()].filter((k) => k.startsWith(pre)).length;
      const nFl = E.flags.filter((f) => f.status === 'open' && f.seg === seg.seg.id).length;
      L.append(h('button', { class: 'sl-row' + (s === E.pos.s ? ' here' : '') + (seg.seg.extra ? ' extra' : ''), type: 'button', onclick: () => navigate({ s, b: 0 }), title: seg.seg.id },
        h('span', { class: 'sl-n' }, seg.seg.extra ? 'X' : s + 1), h('span', { class: 'sl-t' }, draft(seg, 'title') || seg.seg.id),
        nEd ? h('span', { class: 'dot', title: plural(nEd, 'unsaved edit') }) : null,
        nFl ? h('span', { class: 'fl', title: plural(nFl, 'open flag'), html: ICON.flag + nFl }) : null));
    });
  }
  function renderLecFields() {
    const box = $('#lecFields > div');
    box.innerHTML = '';
    box.append(textField(E.LSEG, 'short', { label: 'Short name (in every heading)', single: true }) || '',
      textField(E.LSEG, 'title', { label: 'Title', single: true }) || '',
      h('p', { class: 'note' }, 'The browser-tab title is in lec' + E.lec.slice(3) + '/index.html, not here.'));
  }
  function updateStatus(msg) {
    const nE = E.edits.size, fd = flagsDirty();
    const parts = [];
    if (nE) parts.push(plural(nE, 'unsaved edit'));
    if (fd) parts.push('flags changed');
    $('#status').textContent = msg || (parts.length ? parts.join(' · ') : E.lastSaved ? `All saved · ${E.lastSaved.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : 'No changes');
    $('#status').classList.toggle('dirty', !!parts.length);
    $('#saveBtn').disabled = !isDirty() || E.saving;
    $('#revertBtn').disabled = !isDirty() || E.saving;
    const open = E.flags.filter((f) => f.status === 'open').length;
    const fb = $('#flagsBtn');
    fb.hidden = !open;
    fb.innerHTML = ICON.flag + ' ' + plural(open, 'flag');
    const opt = $(`#lecSel option[value="${E.lec}"]`);
    if (opt) opt.textContent = lecLabel(E.lectures.find((l) => l.id === E.lec)) + (isDirty() ? ' •' : '');
  }
  const lecLabel = (l) => (l ? `${l.short || l.id}: ${l.title || ''}` : '');

  function renderFlagsPop() {
    const pop = $('#flagsPop');
    pop.innerHTML = '';
    const open = E.flags.filter((f) => f.status === 'open');
    pop.append(h('div', { class: 'pop-h' }, `Open flags in ${E.M.short}`));
    if (!open.length) pop.append(h('p', { class: 'note' }, 'None.'));
    for (const f of open) {
      const s = E.M.segments.findIndex((x) => x.seg.id === f.seg);
      pop.append(h('button', { class: 'pop-row', type: 'button', onclick: () => { pop.hidden = true; $('#flagsBtn').setAttribute('aria-expanded', 'false'); if (s >= 0) navigate({ s, b: f.build || 0 }); } },
        h('strong', {}, f.segTitle), h('span', { class: 'muted' }, ' › ' + f.label), h('div', { class: 'pop-c' }, f.comment || '(no comment yet)')));
    }
  }

  /* ---------- preview ---------- */
  const activeFrame = () => E.frames[E.active];
  const activeWin = () => { try { const w = activeFrame().contentWindow; return w && w.Deck ? w : null; } catch (e) { return null; } };

  function schedulePreview() { clearTimeout(E.pvTimer); E.pvTimer = setTimeout(refreshPreview, 300); }
  async function refreshPreview(pos) {
    clearTimeout(E.pvTimer);
    const ticket = ++E.srcVer;
    let source = E.M.source, errors = [];
    if (E.edits.size) {
      try { const r = await api(`/editor/api/preview/${E.lec}`, { edits: [...E.edits.values()] }); source = r.source; errors = r.errors || []; }
      catch (e) { showPvErr('Preview failed: ' + e.message); return; }
    }
    if (ticket !== E.srcVer) return;   /* a newer draft is on its way */
    showPvErr(errors.length ? errors : null);
    load(source, pos || E.pos);
  }
  function load(source, pos) {
    const ver = ++E.ver, f = E.frames[1 - E.active];
    E.sources[ver] = source;
    try {   /* the deck reads its saved state from sessionStorage, which the frames share with this page: show extras */
      const key = 'bio145-' + (E.M.id || E.lec);
      const S = JSON.parse(sessionStorage.getItem(key) || '{}');
      S.pos = pos; S.extras = true;
      sessionStorage.setItem(key, JSON.stringify(S));
    } catch (e) { /* no storage */ }
    f.dataset.ver = ver;
    f.src = `/editor/preview/${E.lec}?v=${ver}#${pos.s}.${pos.b}`;
  }
  function navigate(pos) {
    pos = { s: Math.max(0, Math.min(E.M.segments.length - 1, pos.s)), b: pos.b || 0 };
    pos.b = Math.min(pos.b, segAt(pos.s).seg.builds.length - 1);
    const segChanged = pos.s !== E.pos.s;
    E.pos = pos;
    if (segChanged) renderPanel(); else updateBuildMarks();
    renderSegList(); updateWhere();
    load(E.sources[E.ver] != null ? E.sources[E.ver] : E.M.source, pos);
  }
  function showPvErr(err) {
    const box = $('#pvErr');
    if (!err) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    box.innerHTML = '';
    if (Array.isArray(err)) {
      box.append(h('strong', {}, 'These edits can\'t be written back (the preview leaves them out):'),
        h('ul', {}, err.map((x) => h('li', {}, (x.where ? x.where + ': ' : '') + x.msg))));
    } else box.append(String(err));
  }
  function updateWhere() {
    const seg = curSeg();
    $('#pvWhere').textContent = `Segment ${E.pos.s + 1}/${E.M.segments.length} · build ${E.pos.b + 1}/${seg.seg.builds.length}`;
    try { history.replaceState(null, '', `#${E.lec}/${E.pos.s}.${E.pos.b}`); } catch (e) { /* ignore */ }
  }
  function syncDeckButtons() {
    const w = activeWin();
    if (!w) return;
    $('#pvAnswers').setAttribute('aria-pressed', String(!!w.Deck.flags.answers));
    $('#pvTheme').setAttribute('aria-pressed', String(!!w.Deck.isDark()));
  }
  function deckKey(key) {
    const w = activeWin();
    if (!w) return;
    w.document.dispatchEvent(new w.KeyboardEvent('keydown', { key, bubbles: true }));
    setTimeout(syncDeckButtons, 30);
  }
  function highlightItem(i) {
    const w = activeWin();
    if (!w) return;
    const items = w.document.querySelectorAll('#stage .seg:not(.off) > .item');
    items.forEach((el, k) => el.classList.toggle('ed-hl', k === i));
  }

  /* called from the frames */
  const Editor = window.Editor = {
    sourceFor: (ver) => (E.sources[ver] != null ? E.sources[ver] : E.M.source),
    previewError(e) { showPvErr('The draft would not run in the deck: ' + (e && e.message ? e.message : e)); },
    frameReady(win, frame) {
      if (+frame.dataset.ver !== E.ver) return;
      const old = activeFrame(), hadFocus = document.activeElement === old;
      E.active = E.frames.indexOf(frame);
      frame.classList.add('on');
      if (old !== frame) {
        old.classList.remove('on');
        const v = old.dataset.ver;   /* blank it (stops its animations) unless a newer load has taken it over */
        setTimeout(() => { if (old !== activeFrame() && old.dataset.ver === v) old.src = 'about:blank'; }, 60);
      }
      if (hadFocus) frame.focus();
      for (const k of Object.keys(E.sources)) if (+k < E.ver - 2) delete E.sources[k];
      Editor.deckGo(win.Deck.where(), frame);
      syncDeckButtons();
    },
    deckGo(pos, frame) {
      if (frame !== activeFrame()) return;
      const segChanged = pos.s !== E.pos.s;
      E.pos = { s: pos.s, b: pos.b };
      if (segChanged) { renderPanel(); renderSegList(); const r = $('#segList .here'); if (r) r.scrollIntoView({ block: 'nearest' }); } else updateBuildMarks();
      updateWhere();
    },
    pick(sel) {
      window.focus();
      let el = null;
      if (sel.title) el = $('#panel [data-path="title"]');
      else if (sel.prompt) el = $(`#panel [data-path="builds.${E.pos.b}.prompt"]`);
      else if (sel.item != null) {
        const card = $(`#panel .card[data-item="${sel.item}"]`);
        if (card) { el = (sel.sub && card.querySelector(`[data-path="${sel.sub}"]`)) || card; card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash'); }
      }
      if (!el) return;
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      const inp = el.matches('.fld') ? el.querySelector('.in') : null;
      if (inp) { el.classList.remove('absent'); setTimeout(() => inp.focus({ preventScroll: true }), 50); }
    },
    save: () => save()
  };

  /* ---------- image picker ---------- */
  let pick = { cb: null, sel: null, group: 'All', current: '' };
  async function loadImages() { E.images = await api('/editor/api/images'); }
  async function openPicker(current, cb) {
    pick = { cb, sel: null, group: pick.group || 'All', current };
    $('#pkSearch').value = '';
    $('#pkUse').disabled = true;
    $('#picker').showModal();
    try { await loadImages(); } catch (e) { $('#pkGrid').textContent = 'Could not list the images: ' + e.message; return; }
    renderPicker();
    $('#pkSearch').focus();
  }
  function renderPicker() {
    const groups = ['All', ...new Set(E.images.map((x) => x.group))];
    const G = $('#pkGroups');
    G.innerHTML = '';
    groups.forEach((g) => G.append(h('button', { type: 'button', class: 'chip' + (pick.group === g ? ' on' : ''), onclick: () => { pick.group = g; renderPicker(); } }, g)));
    const qs = $('#pkSearch').value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const list = E.images.filter((x) => (pick.group === 'All' || x.group === pick.group) &&
      qs.every((w) => (x.name + ' ' + (x.credit || '') + ' ' + (x.row || '') + ' ' + x.uses.join(' ') + ' ' + (x.alt || '')).toLowerCase().includes(w)));
    const grid = $('#pkGrid');
    grid.innerHTML = '';
    if (!list.length) grid.append(h('p', { class: 'note' }, 'No images match.'));
    for (const x of list) {
      const tile = h('button', { type: 'button', class: 'tile' + (x.name === pick.current ? ' cur' : '') + (pick.sel === x ? ' sel' : ''), title: x.name },
        h('img', { src: '/lectures/img/' + encodeURIComponent(x.name), loading: 'lazy', alt: '' }),
        h('span', { class: 'tile-n' }, x.name),
        h('span', { class: 'tile-u' }, x.name === pick.current ? 'on this slide now' : x.uses.length ? 'used: ' + x.uses.join(', ') : 'not used yet'));
      tile.addEventListener('click', () => { pick.sel = x; $$('#pkGrid .tile.sel').forEach((t) => t.classList.remove('sel')); tile.classList.add('sel'); pickInfo(x); });
      tile.addEventListener('dblclick', () => { pick.sel = x; usePick(); });
      grid.append(tile);
    }
  }
  function pickInfo(x) {
    const info = $('#pkInfo');
    info.innerHTML = '';
    info.append(h('strong', {}, x.name), h('div', {}, x.credit ? 'Credit: ' + x.credit : x.row ? 'CREDITS.md: ' + x.row : h('span', { class: 'warnt' }, 'No credit known: not in img/CREDITS.md')),
      x.alt ? h('div', { class: 'muted' }, 'Description used before: ' + x.alt) : null);
    $('#pkUse').disabled = false;
  }
  function usePick() {
    if (!pick.sel) return;
    $('#picker').close();
    const cb = pick.cb;
    pick.cb = null;
    if (cb) cb(pick.sel);
  }
  async function upload(file) {
    if (!file) return;
    $('#pkInfo').textContent = `Uploading ${file.name}…`;
    try {
      const r = await api('/editor/api/upload?name=' + encodeURIComponent(file.name), file, true);
      await loadImages();
      pick.group = 'All';
      $('#pkSearch').value = '';
      renderPicker();
      const x = E.images.find((y) => y.name === r.name);
      if (x) { pick.sel = x; pickInfo(x); const t = $$('#pkGrid .tile').find((el) => el.title === x.name); if (t) { t.classList.add('sel'); t.scrollIntoView({ block: 'nearest' }); } }
      toast(`Uploaded to lectures/img/${r.name}. It needs a credit, and a row in img/CREDITS.md.`);
    } catch (e) { $('#pkInfo').textContent = 'Upload failed: ' + e.message; }
  }

  /* ---------- drafts in localStorage ---------- */
  const DKEY = (lec) => 'deck-editor-draft:' + lec;
  let persistTimer = 0;
  function persistDraft() { clearTimeout(persistTimer); persistTimer = setTimeout(persistDraftNow, 250); }
  function persistDraftNow() {
    clearTimeout(persistTimer);
    try {
      if (!E.lec) return;
      if (!isDirty()) localStorage.removeItem(DKEY(E.lec));
      else localStorage.setItem(DKEY(E.lec), JSON.stringify({ edits: [...E.edits.values()], flags: E.flags, at: nowIso() }));
    } catch (e) { /* no storage */ }
  }
  function restoreDraft() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem(DKEY(E.lec)) || 'null'); } catch (e) { /* none */ }
    if (!d) return;
    let kept = 0, dropped = 0;
    for (const e of d.edits || []) {
      const i = e.path.indexOf('/'), seg = segByKey(e.path.slice(0, i));
      if (seg && same(orig(seg, e.path.slice(i + 1)), e.from)) { E.edits.set(e.path, e); kept++; } else dropped++;
    }
    if (Array.isArray(d.flags)) E.flags = d.flags;
    if (kept || dropped || flagsDirty()) toast(`Picked up your unsaved work from ${new Date(d.at).toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' })}` +
      (kept ? `: ${plural(kept, 'edit')}` : '') + (flagsDirty() ? (kept ? ' and flags' : ': flags') : '') +
      (dropped ? `. ${plural(dropped, 'edit')} no longer matched the file and ${dropped === 1 ? 'was' : 'were'} dropped.` : '.'));
  }

  /* ---------- open, save, revert ---------- */
  async function openLecture(id, pos) {
    if (E.lec) persistDraftNow();
    let r;
    try { r = await api(`/editor/api/lecture/${id}`); }
    catch (e) { $('#panel').innerHTML = ''; $('#panel').append(h('div', { class: 'warn' }, e.message)); $('#lecSel').value = id; return; }
    E.lec = id; E.M = r.model; E.edits = new Map(); E.flags = r.flags || []; E.savedFlags = JSON.stringify(E.flags); E.needs = new Set();
    E.LSEG = { key: '@', seg: { title: E.M.title, short: E.M.short }, index: E.M.lecture.index };
    E.sources = {};
    E.lastSaved = null;
    try { localStorage.setItem('deck-editor-last', id); } catch (e) { /* ignore */ }
    restoreDraft();
    E.pos = { s: 0, b: 0 };
    if (pos && segAt(pos.s)) E.pos = { s: pos.s, b: Math.min(pos.b || 0, segAt(pos.s).seg.builds.length - 1) };
    $('#lecSel').value = id;
    $('#panel').dataset.seg = '';
    renderAll();
    refreshPreview();
  }
  function renderAll() { renderSegList(); renderLecFields(); renderPanel(); updateStatus(); updateWhere(); }

  async function save() {
    if (E.saving || !isDirty()) return;
    E.saving = true;
    updateStatus('Saving…');
    try {
      const r = await api(`/editor/api/save/${E.lec}`, { base: E.M.hash, edits: [...E.edits.values()], flags: E.flags });
      E.M = r.model;
      E.LSEG = { key: '@', seg: { title: E.M.title, short: E.M.short }, index: E.M.lecture.index };
      E.edits.clear(); E.needs.clear();
      E.flags = r.flags || []; E.savedFlags = JSON.stringify(E.flags);
      E.lastSaved = new Date();
      E.saving = false;
      persistDraftNow();
      const l = E.lectures.find((x) => x.id === E.lec);
      if (l) { l.short = E.M.short; l.title = E.M.title; }
      renderAll();
      refreshPreview();
      showPvErr(null);
      toast(r.nothing ? 'Nothing to save.' : r.summary + (r.merged ? ' (content.js had changed on disk; your edits went in on top of it.)' : ''));
    } catch (e) {
      E.saving = false;
      updateStatus();
      if (e.data && e.data.errors) showPvErr(e.data.errors);
      toast(e.message, true);
    }
    updateStatus();
  }

  let revertArmed = 0;
  function revert() {
    const btn = $('#revertBtn');
    if (Date.now() - revertArmed > 3000) {
      revertArmed = Date.now();
      btn.textContent = 'Discard all?';
      btn.classList.add('armed');
      setTimeout(() => { btn.textContent = 'Revert'; btn.classList.remove('armed'); }, 3000);
      return;
    }
    revertArmed = 0;
    btn.textContent = 'Revert'; btn.classList.remove('armed');
    E.edits.clear(); E.needs.clear();
    E.flags = JSON.parse(E.savedFlags);
    persistDraftNow();
    renderAll();
    refreshPreview();
    toast('Unsaved changes discarded.');
  }

  /* someone else (Claude, git) changed content.js: reload it, keep the draft */
  async function pollDisk() {
    if (!E.lec || !E.M || E.saving || document.hidden) return;
    try {
      const r = await api(`/editor/api/stat/${E.lec}`);
      if (r.hash === E.M.hash || E.saving) return;
      const m = await api(`/editor/api/lecture/${E.lec}`);
      if (E.saving) return;
      E.M = m.model;
      E.LSEG = { key: '@', seg: { title: E.M.title, short: E.M.short }, index: E.M.lecture.index };
      if (E.pos.s >= E.M.segments.length) E.pos = { s: 0, b: 0 };
      $('#panel').dataset.seg = '';
      renderAll();
      refreshPreview();
      toast('content.js changed on disk, so the editor reloaded it.' + (E.edits.size ? ' Your unsaved edits are kept; Save checks each one against the new file.' : ''));
    } catch (e) { /* server gone: try again next time */ }
  }

  /* ---------- toast ---------- */
  let toastTimer = 0;
  function toast(msg, bad) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.toggle('bad', !!bad);
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, bad ? 9000 : 5500);
  }

  /* ---------- start ---------- */
  async function init() {
    E.frames = $$('#pv iframe');
    try { E.lectures = await api('/editor/api/lectures'); }
    catch (e) { document.body.innerHTML = '<p style="padding:2rem">Can\'t reach the editor server. Start it with <code>npm run edit</code>.</p>'; return; }
    const sel = $('#lecSel');
    E.lectures.forEach((l) => sel.append(h('option', { value: l.id }, lecLabel(l))));
    sel.addEventListener('change', () => openLecture(sel.value));

    $('#saveBtn').addEventListener('click', save);
    $('#revertBtn').addEventListener('click', revert);
    $('#pvPrev').addEventListener('click', () => { const w = activeWin(); if (w) w.Deck.prev(); });
    $('#pvNext').addEventListener('click', () => { const w = activeWin(); if (w) w.Deck.next(); });
    $('#pvAnswers').addEventListener('click', () => deckKey('p'));
    $('#pvTheme').addEventListener('click', () => deckKey('t'));
    $('#flagsBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const pop = $('#flagsPop');
      pop.hidden = !pop.hidden;
      $('#flagsBtn').setAttribute('aria-expanded', String(!pop.hidden));
      if (!pop.hidden) renderFlagsPop();
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('#flagsPop, #flagsBtn')) { $('#flagsPop').hidden = true; $('#flagsBtn').setAttribute('aria-expanded', 'false'); } });

    $('#pkClose').addEventListener('click', () => $('#picker').close());
    $('#pkUse').addEventListener('click', usePick);
    $('#pkSearch').addEventListener('input', renderPicker);
    $('#pkFile').addEventListener('change', (e) => { upload(e.target.files[0]); e.target.value = ''; });
    const dlg = $('#picker');
    dlg.addEventListener('dragover', (e) => { e.preventDefault(); dlg.classList.add('drop'); });
    dlg.addEventListener('dragleave', (e) => { if (e.target === dlg) dlg.classList.remove('drop'); });
    dlg.addEventListener('drop', (e) => { e.preventDefault(); dlg.classList.remove('drop'); upload(e.dataTransfer.files[0]); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') { e.preventDefault(); save(); return; }
      if (e.target.closest && e.target.closest('input, textarea, select, dialog')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const w = activeWin();
      if (!w) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); w.Deck.next(); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); w.Deck.prev(); }
      else if (e.key === '[') navigate({ s: E.pos.s - 1, b: 0 });
      else if (e.key === ']') navigate({ s: E.pos.s + 1, b: 0 });
    });
    window.addEventListener('beforeunload', (e) => { persistDraftNow(); if (isDirty()) { e.preventDefault(); e.returnValue = ''; } });

    const m = location.hash.match(/^#(lec\d\d)(?:\/(\d+)(?:\.(\d+))?)?/);
    let first = m && E.lectures.some((l) => l.id === m[1]) ? m[1] : null;
    if (!first) { try { first = localStorage.getItem('deck-editor-last'); } catch (e) { /* ignore */ } }
    if (!first || !E.lectures.some((l) => l.id === first)) first = E.lectures[0] && E.lectures[0].id;
    if (!first) { $('#panel').textContent = 'No lectures found.'; return; }
    await openLecture(first, m && m[1] === first && m[2] ? { s: +m[2], b: +(m[3] || 0) } : null);
    setInterval(pollDisk, 3000);
  }
  init();
})();
