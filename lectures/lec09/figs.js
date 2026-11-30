/* Lecture 9 figures and demos. Most pictures are OpenStax figures and open micrographs (photo items in content.js);
 * these are the simple diagrams the PowerPoint draws or JM acts out, redrawn in the token colors. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const hl = (s) => `<tspan style="fill:var(--accent-ink)">${s}</tspan>`;

  /* slide 25: the two organelles feed each other; light keeps the loop going */
  F.loop = () => {
    const mol = (x, y, t, cls) => `<circle class="${cls}" cx="${x}" cy="${y}" r="36"/>` + txt(x, y + 9, t, 'f-t f-mid');
    const glu = (x, y) => `<rect class="k6s" x="${x - 70}" y="${y - 30}" width="140" height="60" rx="12"/>` + txt(x, y + 9, 'glucose', 'f-t f-mid');
    const atp = (x, y) => `<polygon class="f-acc" points="${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((k) => { const a = k * Math.PI / 7, r = k % 2 ? 34 : 54; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(' ')}"/>` + txt(x, y + 9, 'ATP', 'f-t f-mid');
    return svg(1480, 640,
      `<rect class="k5s" x="30" y="40" width="680" height="380" rx="24"/><rect class="k3s" x="770" y="40" width="680" height="380" rx="24"/>` +
      D.ico('mitochondrion', 50, 52, 100, 60) + txt(370, 100, 'Aerobic respiration', 'f-tb f-mid') + txt(370, 140, 'mitochondria', 'f-t2 f-mid') +
      D.ico('chloroplast', 1330, 52, 100, 60) + D.ico('sun', 790, 52, 70, 70) + txt(1110, 100, 'Photosynthesis', 'f-tb f-mid') + txt(1110, 140, 'chloroplasts', 'f-t2 f-mid') +
      glu(130, 290) + txt(225, 300, '+', 'f-tb f-mid') + mol(280, 290, 'O₂', 'k2s') + arrow(325, 290, 375, 290) + atp(430, 290) + arrow(490, 290, 540, 290) +
      mol(600, 250, 'CO₂', 'f-card') + mol(600, 330, 'H₂O', 'wat') +
      arrow(640, 250, 830, 250, 'f-ink2') + arrow(640, 330, 830, 330, 'f-ink2') +
      mol(870, 250, 'CO₂', 'f-card') + mol(870, 330, 'H₂O', 'wat') + arrow(915, 290, 965, 290) + atp(1020, 290) + arrow(1080, 290, 1130, 290) +
      `<rect class="f-accsoft" x="965" y="194" width="110" height="40" rx="10"/>` + txt(1020, 223, 'light', 'f-t f-mid') +
      mol(1180, 290, 'O₂', 'k2s') + txt(1235, 300, '+', 'f-tb f-mid') + glu(1330, 290) +
      `<path class="f-ink k2l" style="stroke-width:5;fill:none" d="M1180 326V500H280V326"/>` + `<path class="f-ink k6l" style="stroke-width:5;fill:none" d="M1330 320V560H130V320"/>` +
      arrow(280, 345, 280, 330, 'f-ink k2l') + arrow(130, 340, 130, 322, 'f-ink k6l') +
      st(2, txt(1110, 176, '(plant and algal cells)', 'f-t2 f-mid', 'fill:var(--accent-ink)')) +
      st(4, txt(370, 176, '(nearly all eukaryotic cells)', 'f-t2 f-mid', 'fill:var(--accent-ink)')));
  };

  /* slide 27, his question: what bounces off chlorophyll, and what does it absorb */
  F.chlLight = () => {
    const bands = ['k2', 'k4', 'k6', 'k3', 'k1', 'k5'];
    return svg(840, 640,
      `<ellipse class="k3s" cx="560" cy="420" rx="230" ry="130"/>` + txt(560, 430, 'chlorophyll', 'f-tb f-mid') +
      bands.map((c, k) => `<path class="f-ink ${c}l" style="stroke-width:7" d="M${60 + k * 12} ${60 + k * 4}L${420 + k * 12} ${300 + k * 4}"/>`).join('') + txt(40, 40, 'light: every color', 'f-t2') +
      st(1, `<path class="f-ink k3l" style="stroke-width:9" d="M600 290L760 110"/>` + arrow(740, 132, 772, 96, 'f-ink k3l') + txt(780, 80, 'green bounces off', 'f-t f-end', 'fill:var(--k3)')) +
      st(2, `<circle cx="520" cy="420" r="70" style="fill:var(--k2-soft);stroke:var(--k2);stroke-width:4;stroke-dasharray:8 8"/>` + txt(560, 600, 'red (anything not green): absorbed', 'f-t f-mid', 'fill:var(--k2)')));
  };

  /* slide 28: the three fibers in cross section, to scale (7, ~10, 25 nm) */
  F.fiberSizes = () => {
    const k = 9;
    return svg(1480, 520,
      `<circle class="k2s" cx="230" cy="230" r="${3.5 * k}"/>` + txt(230, 400, 'microfilament', 'f-tb f-mid') + txt(230, 440, '7 nm · solid · actin', 'f-t2 f-mid') +
      `<circle class="k4s" cx="620" cy="230" r="${5 * k}"/>` + txt(620, 400, 'intermediate filament', 'f-tb f-mid') + txt(620, 440, '8–10 nm · rope', 'f-t2 f-mid') +
      `<circle class="k1s" cx="1120" cy="230" r="${12.5 * k}" style="stroke-width:${3 * k}"/>` + txt(1120, 400, 'microtubule', 'f-tb f-mid') + txt(1120, 440, '25 nm · hollow · tubulin', 'f-t2 f-mid') +
      txt(230, 120, 'little', 'f-t2 f-mid') + txt(620, 120, 'middle', 'f-t2 f-mid') + txt(1120, 70, 'big', 'f-t2 f-mid') +
      D.ico('actin-filament', 110, 450, 240, 60) + D.ico('intermediate-filament', 500, 450, 240, 60) + D.ico('microtubule', 980, 450, 280, 66));
  };

  /* slide 31, his two microtubules: dynein pushes one up, then the other; joined at the base, they bend */
  F.slideBend = () => {
    const pair = (x0, bend, upL, upR, lab) => {
      const p = (dx, up) => `M${x0 + dx} 520C${x0 + dx} 380 ${x0 + dx + bend * 0.5} 260 ${x0 + dx + bend} ${140 - up}`;
      return `<path class="f-ink" style="stroke-width:14;fill:none" d="${p(-18, upL)}"/><path class="f-ink k3l" style="stroke-width:14;fill:none" d="${p(18, upR)}"/>` +
        `<rect class="f-card" x="${x0 - 60}" y="520" width="120" height="40" rx="10" style="stroke:var(--ink-2);stroke-width:3"/>` + txt(x0, 610, lab, 'f-t2 f-mid');
    };
    return svg(1100, 640,
      st(0, pair(180, 0, 0, 0, 'at rest: even')) +
      st(1, pair(550, -90, 0, 40, 'ATP: dynein slides green up') + `<circle class="f-acc" cx="570" cy="330" r="16"/>`) +
      st(2, pair(920, 90, 40, 0, 'then black up') + `<circle class="f-acc" cx="900" cy="330" r="16"/>`) +
      txt(550, 60, 'base holds them together, so sliding becomes bending', 'f-tm f-mid'));
  };

  /* slide 35b, his amoeboid steps: take apart the actin ring on one side, squeeze, it gooshes that way */
  F.ring = () => {
    const cell = (cx, d) => `<path class="k5s" d="${d}" transform="translate(${cx} 0)"/>`;
    const round = 'M-150 300a150 150 0 1 0 300 0a150 150 0 1 0 -300 0z';
    return svg(1480, 600,
      st(0, cell(260, round) + `<circle cx="260" cy="300" r="150" style="fill:none;stroke:var(--k2);stroke-width:12"/>` + txt(260, 520, 'a hard ring of actin', 'f-t2 f-mid')) +
      st(1, arrow(450, 300, 520, 300, 'f-ink2') + cell(740, round) + `<path d="M740 150a150 150 0 0 0 0 300" style="fill:none;stroke:var(--k2);stroke-width:12"/><path d="M740 150a150 150 0 0 1 0 300" style="fill:none;stroke:var(--k2);stroke-width:4;stroke-dasharray:10 12"/>` +
        arrow(560, 220, 610, 250, 'f-ink k2l') + arrow(560, 380, 610, 350, 'f-ink k2l') + txt(740, 520, 'take one side apart; squeeze', 'f-t2 f-mid')) +
      st(2, arrow(930, 300, 1000, 300, 'f-ink2') + cell(1180, 'M-130 300c0-110 70-150 150-150 120 0 170 70 260 110 40 20 40 60 0 80-90 40-140 110-260 110-80 0-150-40-150-150z') +
        `<path d="M1180 150c-80 0-150 40-150 150s70 150 150 150" style="fill:none;stroke:var(--k2);stroke-width:12"/>` + txt(1240, 520, 'it gooshes that way; build a new ring', 'f-t2 f-mid')));
  };

  /* slide 35c: cytoplasmic streaming, chloroplasts carried around the central vacuole */
  F.stream = () => {
    let cp = ''; for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * Math.PI, x = 740 + 420 * Math.cos(a), y = 300 + 200 * Math.sin(a); cp += `<ellipse class="k3s" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="30" ry="18" transform="rotate(${(a * 180 / Math.PI + 90).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`; }
    return svg(1480, 600,
      `<rect x="250" y="50" width="980" height="500" rx="40" style="fill:var(--board-2);stroke:var(--k3);stroke-width:12"/><rect class="wat" x="400" y="160" width="680" height="280" rx="120"/>` + txt(740, 310, 'central vacuole', 'f-t f-mid') + cp +
      `<path class="f-ink2" style="stroke-width:4;fill:none" d="M1210 300a470 230 0 0 1 -470 230"/>` + arrow(780, 532, 740, 534, 'f-ink2') + `<path class="f-ink2" style="stroke-width:4;fill:none" d="M270 300a470 230 0 0 1 470 -230"/>` + arrow(700, 68, 740, 66, 'f-ink2') +
      txt(740, 590, 'actin carries the chloroplasts around', 'f-t2 f-mid'));
  };

  /* slide 36, his question: salt on a slug, a salamander, a lizard */
  F.salt = () => {
    const col = (x, name, i, res, cls) => txt(x, 140, name, 'f-tb f-mid') + st(i, `<rect class="${cls}" x="${x - 190}" y="200" width="380" height="140" rx="20"/>` + txt(x, 282, res, 'f-t f-mid'));
    return svg(1480, 520,
      txt(740, 60, 'salt on its skin', 'f-t2 f-mid') + D.ico('snail', 60, 80, 90, 80) + D.ico('salamander', 525, 80, 100, 80, { flip: true }) + D.ico('gecko-side', 1010, 80, 100, 80) + col(260, 'slug', 1, 'shrivels and dies', 'k2s') + col(740, 'salamander', 2, 'shrivels and dies', 'k2s') + col(1220, 'lizard', 3, 'nothing much', 'k3s') +
      st(3, txt(1220, 400, 'keratin on the outside', 'f-t f-mid', 'fill:var(--k3)') + txt(740, 480, 'water leaves the slug and the salamander through their skin', 'f-tm f-mid')));
  };

  /* slide 38: where two plant cells meet. opts.quiz: no labels at first; a pointer, then the name */
  F.walls = (o) => {
    const Y0 = 70, H = 400;
    const L = [['cytoplasm', 40, 230, 'f-board2'], ['secondary wall', 270, 150, 'k6s'], ['primary wall', 420, 70, 'k3s'], ['middle lamella', 490, 50, 'k4s'],
      ['primary wall', 540, 70, 'k3s'], ['secondary wall', 610, 150, 'k6s'], ['cytoplasm', 760, 230, 'f-board2']];
    let g = L.map(([, x, w, cls]) => `<rect class="${cls}" x="${x}" y="${Y0}" width="${w}" height="${H}"/>`).join('');
    g += `<rect x="270" y="${Y0 + 170}" width="490" height="56" style="fill:var(--board)"/><path class="f-ink2" d="M270 ${Y0 + 170}H760M270 ${Y0 + 226}H760"/>`;
    g += txt(155, Y0 - 20, 'cell 1', 'f-t2 f-mid') + txt(875, Y0 - 20, 'cell 2', 'f-t2 f-mid');
    const POS = [[155, 160, 0], [345, 520, 1], [455, 575, 1], [515, 34, -1]];   /* label x, y, and which way its leader runs */
    const lab = (i) => { const [x, y, dir] = POS[i], t = L[i][0]; return (dir > 0 ? `<path class="f-ink2" d="M${x} ${Y0 + H + 4}V${y - 30}"/>` : dir < 0 ? `<path class="f-ink2" d="M${x} ${Y0 - 4}V${y + 10}"/>` : '') + txt(x, y, t, 'f-t f-mid'); };
    const pointer = (i) => { const [, x, w] = L[i]; const cx = x + w / 2; return arrow(cx, 620, cx, Y0 + H + 8, 'f-ink k2l'); };
    if (o.quiz) {
      [0, 1, 2, 3].forEach((i, k) => { g += st(2 * k, i === 0 ? arrow(155, 330, 155, 250, 'f-ink k2l') : pointer(i), 2 * k + 1) + st(2 * k + 1, lab(i)); });
      g += st(8, txt(515, Y0 + 205, 'plasmodesma', 'f-t2 f-mid', 'fill:var(--accent-ink)'));
    } else {
      g += st(0, lab(2)) + st(1, lab(1)) + st(2, lab(3));
    }
    return svg(1030, 640, g);
  };

  /* ---------------- his markers: a microtubule moves by losing dimers at − and adding them at + ---------------- */
  D.parts.treadmill = function (def, host) {
    const box = D.el('div', 'dm', host), pic = D.svg('svg', { viewBox: '0 0 1500 420', width: 1500, height: 420 }, box);
    pic.style.position = 'absolute'; pic.style.left = '0'; pic.style.top = '0';
    const ctl = D.el('div', 'dm-ctl', box); D.place(ctl, [60, 450, 1400]);
    const s = () => D.get('tread-' + def.id, () => ({ n: 0 }));
    const row = D.el('div', 'dm-row', ctl), bS = D.el('button', 'dm-btn', row, 'Take one off −, add one on +'), bR = D.el('button', 'dm-btn', row, 'Back to start');
    const out = D.el('div', 'dm-read', ctl);
    bS.onclick = () => { if (s().n >= 8) return; s().n++; D.save(); paint(); };
    bR.onclick = () => { s().n = 0; D.save(); paint(); };
    function paint() {
      const n = s().n, w = 70, x0 = 160 + n * w;
      let g = `<path class="f-dash" d="M160 90V330"/>` + txt(160, 70, 'start', 'f-tm f-mid') + `<rect class="f-board2" x="40" y="300" width="1420" height="20" rx="6"/>` + txt(60, 360, 'the table: nothing to push against', 'f-tm');
      for (let i = 0; i < 10; i++) g += `<rect class="${(i + n) % 2 ? 'k1' : 'k5'}" x="${x0 + i * w}" y="200" width="${w - 3}" height="70" rx="12"/>`;
      g += txt(x0 - 16, 248, '−', 'f-tb f-end') + txt(x0 + 10 * w + 14, 248, '+', 'f-tb');
      if (n) g += arrow(170, 150, x0 - 10, 150, 'f-ink k2l') + txt((170 + x0) / 2, 130, `moved ${n * 8} nm`, 'f-t f-mid', 'fill:var(--k2)');
      pic.innerHTML = g;
      out.innerHTML = n ? `<b>${n}</b> off the − end, <b>${n}</b> on the + end: the tube has moved` : 'α and β tubulin dimers, end to end';
    }
    return { show() { paint(); }, reset() { paint(); } };
  };

  /* ---------------- kinesin walks: one ATP a step (slide 30) ---------------- */
  D.parts.kinesin = function (def, host) {
    const box = D.el('div', 'dm', host), pic = D.svg('svg', { viewBox: '0 0 1500 460', width: 1500, height: 460 }, box);
    pic.style.position = 'absolute'; pic.style.left = '0'; pic.style.top = '0';
    const ctl = D.el('div', 'dm-ctl', box); D.place(ctl, [60, 480, 1400]);
    const s = () => D.get('kin-' + def.id, () => ({ steps: 0 }));
    const row = D.el('div', 'dm-row', ctl), bS = D.el('button', 'dm-btn', row, 'One ATP: step'), bR = D.el('button', 'dm-btn', row, 'Back to start');
    const out = D.el('div', 'dm-read', ctl);
    let k = 1, stop = () => {};
    bS.onclick = () => { if (s().steps >= 12) return; s().steps++; D.save(); stop(); k = 0; stop = D.tween(600, (t) => { k = t; paint(); }); };
    bR.onclick = () => { s().steps = 0; D.save(); k = 1; paint(); };
    function paint() {
      const n = s().steps, step = 92, base = 160;
      let g = '';
      for (let i = 0; i < 15; i++) g += `<rect class="${i % 2 ? 'k1' : 'k5'}" x="${60 + i * 92}" y="330" width="90" height="50" rx="10"/>`;
      g += `<text class="f-tm" x="60" y="420">− end</text><text class="f-tm f-end" x="1440" y="420">+ end</text><text class="f-t2" x="560" y="420">microtubule does not move</text>`;
      const front = base + n * step, back = front - step, swing = Math.sin(Math.PI * Math.min(1, k)) * 80;
      const moving = n % 2 ? 'a' : 'b';
      const feet = { a: n % 2 ? front - step * (1 - k) : back, b: n % 2 ? back : front - step * (1 - k) };
      const hipX = (feet.a + feet.b) / 2 + 45, hipY = 170;
      ['a', 'b'].forEach((f) => { const x = feet[f] + 45, lift = f === moving && k < 1 ? swing : 0; g += `<path class="f-ink" style="stroke-width:10" d="M${hipX} ${hipY}L${x} ${300 - lift}"/><ellipse class="k4s" cx="${x}" cy="${310 - lift}" rx="40" ry="22"/>`; });
      g += `<path class="f-ink" style="stroke-width:8" d="M${hipX} ${hipY}V90"/><circle class="k6s" cx="${hipX}" cy="52" r="44"/><text class="f-tm f-mid" x="${hipX}" y="58">vesicle</text>` +
        `<text class="f-tm" x="${hipX + 60}" y="${hipY + 40}">kinesin</text>`;
      pic.innerHTML = g;
      out.innerHTML = `<b>${n}</b> steps, <b>${n}</b> ATP, about <b>${n * 8}</b> nm toward the + end` + (n >= 12 ? ' · end of the track' : '');
    }
    return { show() { paint(); }, hide() { stop(); }, reset() { k = 1; paint(); } };
  };
})();
