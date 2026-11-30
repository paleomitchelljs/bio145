/* Lecture 7 figures, diffusion, and the cube. Each figure is what JM draws or points at; the words on a figure are
 * labels, not his sentences. The tent and the house come from shared/figs-common.js. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const hl = (s, col) => `<tspan style="fill:var(--${col || 'accent-ink'})">${s}</tspan>`;
  const n1 = (v) => Math.round(v * 10) / 10;

  /* the units ahead */
  F.roadmap = () => {
    const U = [[['Chemistry'], 'chapters 1–3', 'f-card'], [['Cells'], 'chapters 4, 5, 9', 'f-accsoft'], [['Energy and', 'metabolism'], '', 'f-card'], [['Cell', 'division'], '', 'f-card'], [['Genetics'], '', 'f-card'], [['Biotechnology'], '', 'f-card']];
    return svg(1480, 400, U.map(([t, sub, cls], i) => { const x = 20 + i * 245; return `<rect class="${cls}" x="${x}" y="120" width="225" height="150" rx="18"/>` + t.map((l, k) => txt(x + 112, 205 + (k - (t.length - 1) / 2) * 36, l, 'f-t f-mid')).join('') + txt(x + 112, 310, sub, 'f-t2 f-mid') + (i ? arrow(x - 18, 195, x - 4, 195, 'f-ink2') : ''); }).join('') + txt(132, 90, 'done', 'f-tm f-mid'));
  };

  /* small is not one thing */
  const person = (x, y, h) => I('man', x - h * 0.3, y - h, h * 0.6, h, { align: 'bottom' });
  const ship = (x, y, w) => I('ship', x, y - w * 0.45, w, w * 0.45, { align: 'bottom' });
  const semi = (x, y, w) => I('truck', x, y - w * 0.5, w, w * 0.5, { align: 'bottom' });
  const virus = (x, y) => I('virus', x - 20, y - 20, 40, 40);
  const cell = (x, y, r) => I('stem-cell', x - r, y - r, 2 * r, 2 * r);
  const mito = (x, y, w) => I('mitochondrion', x - w / 2, y - w / 3, w, w * 0.66);
  const bact = (x, y, w, cls) => `<rect class="${cls || 'k1s'}" x="${x - w / 2}" y="${y - w / 4}" width="${w}" height="${w / 2}" rx="${w / 4}"/>`;
  F.scale = () => {
    const row = (y, small, sLab, big, bLab, them, i) => st(i, small + txt(150, y + 70, sLab, 'f-t2 f-mid') + big + txt(400, y + 70, bLab, 'f-t2 f-mid') + txt(580, y + 8, 'is to', 'f-tm f-mid') + them);
    const p = (y) => person(720, y + 40, 96) + txt(720, y + 70, 'person · 1.7 m', 'f-t2 f-mid');
    const sh = (y) => ship(860, y + 20, 400) + txt(1060, y + 70, 'cruise ship · 300 m', 'f-t2 f-mid');
    return svg(1480, 680,
      row(140, virus(150, 130), 'virus · 100 nm', cell(400, 120, 46), 'animal cell · 20 µm', p(120) + sh(120), 0) +
      row(360, I('protein', 143, 343, 14, 14), 'protein · 10 nm', mito(400, 350, 110), 'mitochondrion · 2 µm', p(340) + sh(340), 1) +
      row(580, I('e-coli', 110, 556, 80, 26), 'bacterium · 2 µm', cell(400, 550, 46), 'animal cell · 20 µm', p(560) + semi(900, 580, 300) + txt(1050, 630, 'semi truck · 20 m', 'f-t2 f-mid'), 2));
  };

  /* a ruler, each tick ten times the last */
  F.ruler = () => {
    const x = (lg) => 100 + (lg + 9) * 210; /* lg = log10(meters), 1 nm to 1 mm */
    const ticks = ['1 nm', '10 nm', '100 nm', '1 µm', '10 µm', '100 µm', '1 mm'];
    const mark = (lgA, lgB, y, t, cls) => `<rect class="${cls}" x="${n1(x(lgA))}" y="${y}" width="${n1(Math.max(14, x(lgB) - x(lgA)))}" height="34" rx="17"/>` + txt(n1((x(lgA) + x(lgB)) / 2), y - 12, t, 'f-t2 f-mid');
    return svg(1480, 520, `<path class="f-ink" style="stroke-width:5" d="M100 420H1360"/>` + ticks.map((t, i) => `<path class="f-ink" d="M${100 + i * 210} 405v30"/>` + txt(100 + i * 210, 475, t, 'f-t f-mid')).join('') +
      mark(-8.3, -7.7, 340, 'protein', 'k5s') + mark(-7.3, -6.8, 260, 'virus', 'k2s') + mark(-6.3, -5.7, 340, 'bacterium, mitochondrion', 'k1s') + mark(-5.3, -4, 260, 'animal and plant cells', 'k3s') +
      I('protein', 285, 245, 50, 50) + I('virus', 482, 165, 56, 56) + I('e-coli', 630, 262, 100, 32) + I('mitochondrion', 740, 248, 80, 54) + I('stem-cell', 920, 152, 76, 76) + I('plant-cell', 1010, 160, 96, 70) +
      txt(730, 80, 'each tick: ten times the one before', 'f-tm f-mid'));
  };

  /* water on a table spreads; in a bowl it stays */
  F.tableBowl = () => svg(1480, 460,
    `<rect class="f-board2" x="80" y="300" width="560" height="24" rx="6"/><path class="wat" d="M140 300c40-14 400-14 440 0z" style="fill:var(--water)"/><path class="f-ink2" d="M120 290h-40M600 290h40"/>` + arrow(160, 270, 100, 270, 'f-ink2') + arrow(560, 270, 620, 270, 'f-ink2') + txt(360, 380, 'on a table: it spreads', 'f-t f-mid') +
    `<rect class="f-board2" x="840" y="300" width="560" height="24" rx="6"/><path class="f-ink" style="stroke-width:5;fill:var(--card)" d="M980 160h280c0 110-60 140-140 140s-140-30-140-140z"/><path d="M992 190h256c-6 70-60 96-128 96s-122-26-128-96z" style="fill:var(--water)"/>` + txt(1120, 380, 'in a bowl: it stays', 'f-t f-mid'));

  /* a candle at the front of the room */
  F.candle = () => {
    const room = (x, r, t) => {
      let seats = ''; for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) seats += `<rect class="f-board2" x="${x + 40 + j * 70}" y="${150 + i * 50}" width="50" height="22" rx="4" style="stroke:var(--rule);stroke-width:2"/>`;
      return `<rect class="f-card" x="${x}" y="60" width="430" height="440" rx="14"/><clipPath id="cr${x}"><rect x="${x}" y="60" width="430" height="440" rx="14"/></clipPath>` + seats +
        `<circle cx="${x + 215}" cy="100" r="${r}" clip-path="url(#cr${x})" style="fill:var(--k5-soft);stroke:var(--k5);stroke-width:2;stroke-dasharray:6 6"/>` + I('candle', x + 195, 72, 40, 44) + txt(x + 215, 540, t, 'f-t2 f-mid');
    };
    return svg(1480, 560, room(20, 70, 'at first') + room(525, 230, 'then the first rows') + room(1030, 520, 'then the whole room'));
  };

  /* random, clumped, even; life keeps things clumped */
  F.patterns = () => {
    const rnd = (k) => { const v = Math.sin(k * 12.9898) * 43758.5453; return v - Math.floor(v); };
    const panel = (x, pts, t, under) => `<rect class="f-card" x="${x}" y="40" width="420" height="380" rx="16"/>` + (under || '') + pts.map(([a, b]) => `<circle class="k2" cx="${n1(x + a)}" cy="${n1(40 + b)}" r="8"/>`).join('') + txt(x + 210, 470, t, 'f-tb f-mid');
    const R = Array.from({ length: 30 }, (_, k) => [30 + rnd(k) * 360, 30 + rnd(k + 99) * 320]);
    const C = Array.from({ length: 30 }, (_, k) => { const t = rnd(k + 7); return [40 + t * 340, 190 + 140 * Math.sin(t * 3) * 0.5 + (rnd(k + 50) - 0.5) * 50]; });
    const E = Array.from({ length: 30 }, (_, k) => [45 + (k % 6) * 66, 50 + Math.floor(k / 6) * 70]);
    const river = (x) => { let d = ''; for (let i = 0; i <= 40; i++) { const t = i / 40; d += (i ? 'L' : 'M') + n1(x + 40 + t * 340) + ' ' + n1(40 + 190 + 70 * Math.sin(t * 3)); } return `<path class="f-ink k1l" style="stroke-width:14;opacity:.35" d="${d}"/>`; };
    return svg(1480, 560,
      panel(20, R, 'random') + panel(530, C, 'clumped', river(530)) + panel(1040, E, 'even') +
      st(1, `<rect class="f-accsoft" x="520" y="30" width="440" height="460" rx="20" style="fill:none"/>` + txt(740, 530, 'homeostasis: keeping it non-random', 'f-tacc f-mid')));
  };

  /* slow over distance: oxygen through water, t ≈ x² / 2D */
  F.slow = () => {
    const rows = [['1 µm', 'a quarter of a millisecond'], ['100 µm', 'about 2 seconds'], ['1 mm', 'about 4 minutes'], ['1 cm', 'about 7 hours'], ['1 m', 'about 8 years']];
    return svg(1400, 560, txt(80, 60, 'oxygen spreading through water', 'f-tm') + rows.map(([d, t], i) => `<rect class="${i < 2 ? 'k3s' : i < 4 ? 'k4s' : 'k2s'}" x="80" y="${90 + i * 90}" width="1240" height="72" rx="14"/>` + txt(120, 138 + i * 90, d, 'f-tb') + txt(420, 138 + i * 90, t, 'f-t')).join('') +
      st(1, txt(80, 548, `10× the distance: ${hl('100×')} the time`, 'f-tacc')));
  };

  /* the cube table */
  F.cubeTable = () => {
    const R = [[1, 0], [2, 0], [3, 0], [7, 1], [10, 1]];
    const row = (i, x) => { const sa = 6 * x * x, v = x * x * x, y = 130 + i * 74; return `<rect class="${v > sa ? 'k2s' : 'f-card'}" x="100" y="${y - 50}" width="1000" height="66" rx="12"/>` + txt(200, y, `${x} × ${x} × ${x}`, 'f-t f-mid') + txt(560, y, sa.toLocaleString(), 'f-tb f-mid') + txt(900, y, v.toLocaleString(), 'f-tb f-mid'); };
    return svg(1400, 600, txt(200, 50, 'cube', 'f-tm f-mid') + txt(560, 50, 'surface area: 6x²', 'f-tm f-mid') + txt(900, 50, 'volume: x³', 'f-tm f-mid') +
      R.map(([x, s], i) => st(s, row(i, x))).join('') + st(2, txt(600, 540, `x³ > 6x² once ${hl('x > 6')}`, 'f-tb f-mid')));
  };

  /* two cells, food outside: food comes in through the surface, every bit of volume needs it */
  F.feed = () => {
    const dots = (cx, cy, R) => Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return `<circle class="k6" cx="${n1(cx + (R + 40) * Math.cos(a))}" cy="${n1(cy + (R + 40) * Math.sin(a))}" r="8"/>`; }).join('') +
      [0, 2, 4].map((k) => { const a = k * Math.PI / 3 + 0.3; return arrow(n1(cx + (R + 20) * Math.cos(a)), n1(cy + (R + 20) * Math.sin(a)), n1(cx + 20 * Math.cos(a)), n1(cy + 20 * Math.sin(a)), 'f-ink2'); }).join('');
    return svg(1480, 560, `<circle class="k3s" cx="320" cy="270" r="80"/>` + dots(320, 270, 80) + `<circle class="k3s" cx="980" cy="260" r="180"/>` + dots(980, 260, 180) +
      txt(320, 545, 'small: food reaches the middle fast', 'f-t2 f-mid') + txt(980, 545, 'big: a long way in', 'f-t2 f-mid') +
      st(1, txt(1300, 120, 'food in:', 'f-t') + txt(1300, 156, 'the surface', 'f-tb') + txt(1300, 230, 'food needed:', 'f-t') + txt(1300, 266, 'the volume', 'f-tb')));
  };

  /* you and a blue whale: the same cells, more of them; an ostrich egg's yolk: one cell, food packed in */
  F.whale = () => {
    const cells = (cx, cy) => { let g = `<circle class="f-card" cx="${cx}" cy="${cy}" r="90" style="stroke:var(--ink-2);stroke-width:3"/>`; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (i * i + j * j <= 9) g += `<rect class="k3s" x="${cx + i * 24 - 10}" y="${cy + j * 24 - 10}" width="20" height="20" rx="4" style="stroke-width:2"/>`; return g; };
    return svg(1480, 560,
      person(220, 400, 240) + `<path class="f-dash" d="M240 260L340 160"/>` + cells(420, 150) + txt(260, 470, 'you', 'f-tb f-mid') +
      st(1, I('humpback-whale', 600, 230, 820, 220) + `<path class="f-dash" d="M900 300L960 180"/>` + cells(1040, 130) + txt(1000, 470, 'blue whale', 'f-tb f-mid') + txt(740, 530, 'the same size cells: more of them', 'f-t f-mid')));
  };
  F.egg = () => svg(1480, 560,
    I('ostrich', 60, 120, 220, 400, { align: 'bottom' }) + `<ellipse class="f-card" cx="480" cy="290" rx="170" ry="220" style="stroke:var(--ink-2);stroke-width:4"/><circle class="k6s" cx="480" cy="320" r="90"/>` +
    st(1, txt(760, 250, 'an ostrich egg', 'f-tb') + txt(760, 300, 'the yolk: one cell', 'f-t') + txt(760, 345, 'its food packed in', 'f-t2') + `<path class="f-ink" d="M680 520H780M680 505v30M780 505v30"/>` + txt(730, 560, '~15 cm egg', 'f-tm f-mid')));

  /* ice: one cube against the same ice in small pieces */
  F.iceCompare = () => {
    let crushed = '';
    const pts = [[880, 220], [960, 180], [1040, 230], [920, 300], [1010, 320], [1100, 270], [860, 360], [970, 400], [1080, 380], [1160, 330], [900, 440], [1030, 460], [1150, 430], [1200, 380], [1120, 190]];
    pts.forEach(([x, y], i) => { const s = 34 + (i % 3) * 8; crushed += `<rect class="k1s" x="${x}" y="${y}" width="${s}" height="${s}" rx="5" transform="rotate(${(i * 23) % 40 - 20} ${x + s / 2} ${y + s / 2})"/>`; });
    return svg(1400, 560, `<rect class="k1s" x="180" y="160" width="300" height="300" rx="10"/>` + txt(330, 520, 'one big cube', 'f-t f-mid') + crushed + txt(1030, 540, 'the same ice in small pieces: melts fast', 'f-t f-mid'));
  };

  /* a squid and its giant axon */
  F.squidAxon = () => svg(1480, 640,
    I('squid', 120, 30, 520, 580) + txt(660, 200, 'the giant axon: one cell', 'f-tacc') +
    `<circle class="f-card" cx="1000" cy="420" r="110" style="stroke:var(--ink-2);stroke-width:3"/><circle class="k6s" cx="1000" cy="420" r="80"/>` + txt(1000, 428, '~1 mm across', 'f-t2 f-mid') + txt(1000, 580, 'action potentials were worked out on it', 'f-t2 f-mid'));

  /* the recurrent laryngeal nerve: down past the heart and back up */
  F.nerveLoop = () => svg(1480, 660,
    `<path class="k3s" d="M520 620V200c0-60 20-120 60-150l40 30c-30 30-40 70-40 120v420z"/><ellipse class="k3s" cx="610" cy="60" rx="80" ry="34"/>` + txt(700, 40, 'brain', 'f-t2') +
    `<path class="k2s" d="M500 600c-20-50 30-70 50-34 20-36 70-16 50 34l-50 50z"/>` + txt(620, 630, 'heart', 'f-t2') + `<rect class="k1s" x="530" y="200" width="40" height="34" rx="8"/>` + txt(590, 226, 'larynx', 'f-t2') +
    `<path class="f-ink k6l" style="stroke-width:6;fill:none" d="M560 90V570c0 34 30 34 30 0V240"/>` + arrow(590, 300, 590, 250, 'f-ink k6l') +
    I('giraffe', 1040, 380, 300, 280, { align: 'bottom' }) +
    txt(820, 300, 'giraffe: one cell, meters long', 'f-t') + txt(820, 344, 'down the neck, around, and back up', 'f-t2'));

  /* the same volume, three shapes */
  F.shapes = () => {
    const box3 = (x, y, w, h, dpt, cls) => { const d = dpt * 0.5; return `<polygon class="${cls}" points="${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h}"/><polygon class="${cls}" points="${x},${y} ${x + d},${y - d * 0.6} ${x + w + d},${y - d * 0.6} ${x + w},${y}"/><polygon class="${cls}" points="${x + w},${y} ${x + w + d},${y - d * 0.6} ${x + w + d},${y + h - d * 0.6} ${x + w},${y + h}"/>`; };
    return svg(1480, 560,
      box3(140, 200, 160, 160, 160, 'k3s') + txt(260, 440, 'cube 4 × 4 × 4', 'f-t2 f-mid') + txt(260, 480, 'surface 96', 'f-tb f-mid') +
      box3(500, 300, 520, 26, 26, 'k3s') + txt(770, 440, 'rod 1 × 1 × 64', 'f-t2 f-mid') + txt(770, 480, 'surface 258', 'f-tb f-mid') +
      box3(1100, 280, 260, 30, 260, 'k3s') + txt(1240, 440, 'sheet 8 × 8 × 1', 'f-t2 f-mid') + txt(1240, 480, 'surface 160', 'f-tb f-mid') +
      txt(740, 60, 'each volume 64', 'f-tm f-mid'));
  };

  /* the biggest free-living cells: flat */
  F.flatCell = () => svg(1480, 520,
    `<path class="f-board2" d="M100 380h1280v60H100z"/><path class="k3s" d="M380 380c0-40 120-60 360-60s360 20 360 60z"/>` + [480, 560, 640, 720, 800, 880, 960].map((x) => `<circle class="k3" cx="${x}" cy="${362}" r="7"/>`).join('') +
    `<path class="f-ink" d="M380 470H1100M380 455v30M1100 455v30"/>` + txt(740, 510, 'about an inch: one cell, spread flat', 'f-t f-mid') + txt(740, 260, 'seawater', 'f-t2 f-mid'));

  /* color in a cell means something */
  F.color = () => svg(1480, 520,
    `<rect class="k3s" x="140" y="80" width="420" height="300" rx="20"/>` + [[220, 150], [320, 170], [430, 140], [250, 280], [380, 300], [480, 260]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="36" ry="18" style="fill:var(--k3)"/>`).join('') + txt(350, 450, 'chloroplasts: green', 'f-t f-mid') +
    `<circle class="f-card" cx="1060" cy="230" r="160" style="stroke:var(--ink-2);stroke-width:3"/>` + Array.from({ length: 26 }, (_, k) => { const a = k * 2.4, r = 30 + (k * 37) % 110; return `<circle cx="${n1(1060 + r * Math.cos(a))}" cy="${n1(230 + r * Math.sin(a))}" r="7" style="fill:var(--melanin)"/>`; }).join('') + txt(1060, 450, 'melanin: brown', 'f-t f-mid'));

  /* a stain: a color end and a sticky end */
  F.stains = () => {
    const dye = (x, y, col, sign, name) => `<circle cx="${x}" cy="${y}" r="34" style="fill:${col}"/><path class="ch-bond" d="M${x + 34} ${y}h50"/><circle class="f-card" cx="${x + 110}" cy="${y}" r="26" style="stroke:var(--ink-2);stroke-width:3"/>` + txt(x + 110, y + 10, sign, 'f-tb f-mid') + txt(x - 40, y + 80, name, 'f-tb');
    return svg(1480, 600,
      st(0, dye(120, 150, 'var(--stain-h)', '+', 'hematoxylin') + txt(120, 270, 'color end, sticky end (basic)', 'f-t2') + arrow(380, 150, 520, 150) + txt(560, 140, 'sticks to acids: DNA, RNA', 'f-t') + txt(560, 180, 'the nucleus turns purple', 'f-t2')) +
      st(1, dye(120, 400, 'var(--stain-e)', '−', 'eosin') + txt(120, 520, 'sticky end (acidic)', 'f-t2') + arrow(380, 400, 520, 400) + txt(560, 390, 'sticks to bases: many proteins', 'f-t') + txt(560, 430, 'the rest turns pink', 'f-t2')) +
      st(1, `<circle class="f-card" cx="1250" cy="290" r="150" style="fill:var(--stain-e-soft);stroke:var(--ink-2);stroke-width:3"/><circle cx="1230" cy="280" r="60" style="fill:var(--stain-h)"/>`));
  };

  /* electrons: through a thin slice, or off the surface */
  F.beam = () => svg(1480, 600,
    st(0, `<path class="f-ink k1l" style="stroke-width:4" d="M330 40V220M330 260V420"/>` + arrow(330, 120, 330, 210, 'f-ink k1l') + `<rect class="k5s" x="200" y="220" width="260" height="40" rx="6"/>` + txt(480, 248, 'a thin slice', 'f-t2') +
      `<rect class="f-ink2" x="200" y="430" width="260" height="20" style="fill:var(--ink-2)"/>` + txt(480, 448, 'detector', 'f-t2') + txt(330, 540, 'TEM: through it', 'f-tb f-mid') + txt(330, 580, 'the parts inside', 'f-t2 f-mid')) +
    st(1, `<path class="f-ink k1l" style="stroke-width:4" d="M1050 40V330"/>` + arrow(1050, 120, 1050, 320, 'f-ink k1l') + `<path class="k6s" d="M900 400c40-80 260-80 300 0z"/>` + txt(1220, 390, 'gold-coated', 'f-t2') +
      `<path class="f-ink2" d="M1050 330L930 250M1050 330L1170 240M1050 330L1200 300"/>` + `<rect class="f-ink2" x="880" y="200" width="30" height="80" style="fill:var(--ink-2)"/><rect class="f-ink2" x="1180" y="200" width="30" height="80" style="fill:var(--ink-2)"/>` +
      txt(1050, 540, 'SEM: off the surface', 'f-tb f-mid') + txt(1050, 580, 'the shape outside', 'f-t2 f-mid')));

  /* light against electrons */
  F.formFunction = () => {
    const col = (x, h, lines, cls) => `<rect class="${cls}" x="${x}" y="60" width="560" height="400" rx="20"/>` + txt(x + 280, 130, h, 'f-tb f-mid') + lines.map((l, i) => txt(x + 280, 210 + i * 60, l, 'f-t f-mid')).join('');
    return svg(1400, 520, col(80, 'Light microscope', ['alive', 'less detail', 'what a cell does: function'], 'k6s') + col(760, 'Electron microscope', ['dead, in a vacuum', 'far more detail', 'what a cell is built like: form'], 'k1s'));
  };

  /* pro, eu, karyon */
  F.karyon = () => {
    const word = (y, w, gloss) => txt(160, y, w, 'f-tb', 'font-size:56px') + txt(760, y - 8, gloss, 'f-t');
    return svg(1480, 460, word(130, `pro·${hl('karyo')}te`, 'before · nucleus') + word(260, `eu·${hl('karyo')}te`, 'true · nucleus') + word(390, `${hl('karyo')}type`, 'the chromosomes in a nucleus'));
  };

  /* by mass: bacteria against all animals */
  F.biomass = () => {
    const bar = (y, v, t, cls) => `<rect class="${cls}" x="420" y="${y}" width="${n1(v * 13)}" height="70" rx="10"/>` + txt(400, y + 46, t, 'f-t f-end') + txt(n1(440 + v * 13), y + 46, `~${v}`, 'f-tb');
    return svg(1480, 460, txt(420, 60, 'living mass, billions of tonnes of carbon', 'f-tm') + bar(100, 70, 'bacteria', 'k1s') + bar(200, 7, 'archaea', 'k5s') + bar(300, 2, 'all animals', 'k4s') + txt(420, 430, 'estimates from Bar-On, Phillips and Milo (2018)', 'f-tm'));
  };

  /* inside a prokaryote */
  F.prokParts = () => svg(1480, 520,
    I('prokaryote', 330, 60, 760, 400) +
    txt(480, 80, 'membrane (often a wall outside it)', 'f-t2') + txt(710, 500, 'nucleoid: DNA, no membrane around it', 'f-t2 f-mid') + txt(970, 130, 'flagellum', 'f-t2') + txt(455, 300, 'ribosomes', 'f-t2 f-end', 'fill:var(--k2)'));

  /* the same code: a bacterial gene in your cell makes the same protein */
  F.sameCode = () => {
    const beads = (x, y) => [0, 1, 2, 3, 4, 5].map((k) => `<circle class="${['k1', 'k2', 'k3', 'k4', 'k5', 'k6'][k]}" cx="${x + k * 30}" cy="${y}" r="12"/>`).join('');
    return svg(1480, 480,
      I('e-coli', 40, 150, 360, 90) + `<path class="f-ink k6l" style="stroke-width:8" d="M305 195h60"/>` + txt(230, 320, 'a bacterium\'s gene', 'f-t2 f-mid') + beads(155, 380) +
      arrow(420, 195, 560, 195) + I('stem-cell', 610, 50, 300, 300) + `<path class="f-ink k6l" style="stroke-width:8" d="M762 160h50"/>` + txt(760, 390, 'in your cell', 'f-t2 f-mid') +
      arrow(940, 200, 1060, 200) + beads(1090, 200) + txt(1165, 260, 'the same protein', 'f-t f-mid'));
  };

  /* where eukaryotes came from, in his order */
  F.endo = () => {
    const host = (cx, cy) => `<ellipse class="k5s" cx="${cx}" cy="${cy}" rx="200" ry="150"/>`;
    const nuc = (cx, cy) => `<circle class="f-card" cx="${cx}" cy="${cy}" r="56" style="stroke:var(--k5);stroke-width:3"/><path class="f-ink k5l" style="stroke-width:3;fill:none" d="M${cx - 30} ${cy}c15-20 30 20 45 0s20 15 15 20"/>`;
    return svg(1480, 600,
      st(0, host(260, 260) + `<path class="f-ink k5l" style="stroke-width:3;fill:none" d="M200 260c15-30 40 30 60 0s40 20 30 30"/>` + `<path class="f-ink2" d="M110 200c40 20 50 60 40 100"/>` + txt(260, 470, 'membrane folds in', 'f-t2 f-mid')) +
      st(1, arrow(480, 260, 540, 260) + host(760, 260) + nuc(720, 250) + `<path class="f-ink2" style="stroke-width:3;fill:none" d="M820 180c40 10 50 40 30 70M640 330c40 10 80 0 100-20"/>` + txt(760, 470, 'a nucleus, inner membranes', 'f-t2 f-mid')) +
      st(2, arrow(980, 260, 1040, 260) + host(1250, 260) + nuc(1180, 230) + `<ellipse class="f-thin" cx="1340" cy="300" rx="66" ry="42"/>` + I('mitochondrion', 1285, 268, 110, 64) + txt(1250, 470, 'a bacterium kept: a mitochondrion', 'f-t2 f-mid')) +
      st(3, I('chloroplast', 1165, 310, 110, 64) + txt(1250, 510, 'again: a chloroplast', 'f-t2 f-mid', 'fill:var(--k3)')) +
      st(4, txt(740, 580, `a plant cell: ${hl('three')} ancestors`, 'f-tb f-mid')));
  };

  /* bacteria living inside cells today (the micrograph beside it is a photo item) */
  F.wolbachia = () => svg(1480, 520,
    txt(820, 200, 'Wolbachia: a cousin of mitochondria', 'f-t') + txt(820, 240, 'changes the sex of its host\'s offspring', 'f-t2') +
    st(1, txt(820, 380, 'Lynn Margulis, 1967', 'f-tb') + txt(820, 420, 'mitochondria and chloroplasts were bacteria', 'f-t2')));

  /* ---------------- diffusion: dots in two chambers ---------------- */
  D.parts.diffuse = function (def, host) {
    const W = 1000, H = 520, box = D.el('div', 'dm', host), pic = D.svg('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H }, box);
    pic.style.position = 'absolute'; pic.style.left = '0'; pic.style.top = '0';
    const ctl = D.el('div', 'dm-ctl', box); D.place(ctl, [1040, 40, 480]);
    const s = () => D.get('dif-' + def.id, () => ({ wall: 1 }));
    const row = D.el('div', 'dm-row', ctl), bR = D.el('button', 'dm-btn', row, 'Start over'), bW = D.el('button', 'dm-btn', row, 'Membrane');
    const out = D.el('div', 'dm-read', ctl);
    let dots = [], raf = 0, on = false;
    const seed = () => { dots = Array.from({ length: 160 }, () => ({ x: 20 + Math.random() * 300, y: 20 + Math.random() * (H - 40) })); };
    seed();
    bR.onclick = seed; bW.onclick = () => { s().wall = s().wall ? 0 : 1; D.save(); };
    const mid = W / 2;
    function stepDraw() {
      const wall = s().wall;
      bW.classList.toggle('on', !!wall); bW.textContent = wall ? 'Membrane: closed' : 'Membrane: open';
      for (const d of dots) {
        const nx = d.x + (Math.random() - 0.5) * 14, ny = d.y + (Math.random() - 0.5) * 14;
        const cross = (d.x < mid) !== (nx < mid);
        if (!(wall && cross)) d.x = D.clamp(nx, 8, W - 8);
        d.y = D.clamp(ny, 8, H - 8);
      }
      const left = dots.filter((d) => d.x < mid).length;
      pic.innerHTML = `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="20" style="fill:var(--card);stroke:var(--rule);stroke-width:3"/>` +
        `<path d="M${mid} 0V${H}" style="stroke:${wall ? 'var(--ink)' : 'var(--rule)'};stroke-width:${wall ? 8 : 3};stroke-dasharray:${wall ? 'none' : '10 10'}"/>` +
        dots.map((d) => `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="7" style="fill:var(--k2)"/>`).join('');
      out.innerHTML = `left <b>${left}</b> · right <b>${dots.length - left}</b>`;
      if (on && !D.reduced) raf = requestAnimationFrame(stepDraw);
    }
    return {
      show() { if (!on) { on = true; stepDraw(); } },
      hide() { on = false; cancelAnimationFrame(raf); },
      reset() { seed(); }
    };
  };

  /* ---------------- surface area and volume: one big cube or many small ones ---------------- */
  D.parts.cube = function (def, host) {
    const box = D.el('div', 'dm', host), pic = D.svg('svg', { viewBox: '0 0 820 560', width: 820, height: 560 }, box);
    pic.style.position = 'absolute'; pic.style.left = '0'; pic.style.top = '0';
    const ctl = D.el('div', 'dm-ctl', box); D.place(ctl, [860, 60, 660]);
    const s = () => D.get('cube-' + def.id, () => ({ side: def.side || 1, cut: 1 }));
    const sideS = D.slider(ctl, { label: 'Side', lo: 1, hi: 10, step: 1, value: s().side, width: 320, fmt: (v) => v + ' units', change: (v) => { s().side = v; if (s().cut > v) s().cut = v; D.save(); paint(); } });
    const cutS = D.slider(ctl, { label: 'Cut into', lo: 1, hi: 10, step: 1, value: s().cut, width: 320, fmt: (v) => v === 1 ? 'one cube' : `${v * v * v} cubes`, change: (v) => { s().cut = Math.min(v, s().side); D.save(); paint(); } });
    const out = D.el('div', 'dm-read', ctl);
    function paint() {
      const { side, cut } = s(), a = side / cut, n = cut * cut * cut, sa = 6 * a * a * n, vol = side * side * side, px = 36;
      const L = side * px, ox = 380 - L / 2, oy = 330 + L / 2, d = L * 0.45;
      let g = '';
      const face = (pts, cls) => `<polygon class="${cls}" points="${pts.map((p) => p.join(',')).join(' ')}" style="stroke-width:2"/>`;
      g += face([[ox, oy], [ox + L, oy], [ox + L, oy - L], [ox, oy - L]], 'k3s') + face([[ox, oy - L], [ox + L, oy - L], [ox + L + d, oy - L - d * 0.6], [ox + d, oy - L - d * 0.6]], 'k3s') + face([[ox + L, oy], [ox + L + d, oy - d * 0.6], [ox + L + d, oy - L - d * 0.6], [ox + L, oy - L]], 'k3s');
      if (cut > 1) for (let i = 1; i < cut; i++) { const f = i / cut; g += `<path class="f-thin" d="M${ox + L * f} ${oy}V${oy - L}L${ox + L * f + d} ${oy - L - d * 0.6}M${ox} ${oy - L * f}H${ox + L}L${ox + L + d} ${oy - L * f - d * 0.6}"/>`; }
      pic.innerHTML = g;
      out.innerHTML = `surface <b>${sa.toLocaleString()}</b> · volume <b>${vol.toLocaleString()}</b><br>surface per volume <b>${(sa / vol).toFixed(2)}</b>`;
    }
    return { show() { sideS.set(s().side); cutS.set(s().cut); paint(); }, reset() { sideS.set(s().side); cutS.set(s().cut); paint(); } };
  };
})();
