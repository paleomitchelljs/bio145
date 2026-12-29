/* Lecture 18 figures: light exciting an electron and an acceptor stealing it, what chlorophyll absorbs, the leaf, his
 * nested hierarchy, chlorophyll's shape, the two stages, Engelmann's prism, and the electron's path through the two
 * photosystems. BioCartoon icons (D.ico). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const RAINBOW = ['#7b3fbf', '#3a5fd1', '#2a9bd1', '#2f9e4a', '#c9b52a', '#e8892a', '#d43a2a'];

  /* the paddle ball: light swings the electron out; something nearby grabs it */
  F.excite = () => svg(1480, 560,
    st(0, `<circle class="k2" cx="300" cy="280" r="40"/>` + txt(300, 290, '+', 'f-tb f-mid', 'fill:#fff') + `<circle cx="300" cy="280" r="110" style="fill:none;stroke:var(--muted);stroke-width:3"/>` +
      `<circle class="k1" cx="410" cy="280" r="16"/>` + txt(300, 424, 'held by the', 'f-t2 f-mid') + txt(300, 454, 'nucleus\'s pull', 'f-t2 f-mid')) +
    st(1, `<path class="f-ink k6l" style="stroke-width:5;stroke-dasharray:14 8" d="M60 80L220 200"/>` + arrow(200, 186, 228, 206, 'f-ink k6l') + txt(60, 70, 'light', 'f-t2', 'fill:var(--k6)') +
      `<circle cx="300" cy="280" r="210" style="fill:none;stroke:var(--k1);stroke-width:3;stroke-dasharray:10 8"/>` + `<circle class="k1" cx="510" cy="280" r="16"/>` + txt(560, 200, 'excited: farther out, held weakly', 'f-t2')) +
    st(2, `<path class="f-ink2" style="fill:none" d="M530 300C600 360 700 360 760 320"/>` + arrow(740, 330, 770, 316, 'f-ink2') + `<rect class="k3s" x="780" y="250" width="200" height="100" rx="20"/>` + txt(880, 310, 'acceptor', 'f-tb f-mid') +
      txt(880, 400, 'grabs it: reduced', 'f-t f-mid', 'fill:var(--k3)') + txt(300, 520, 'gave it up: oxidized', 'f-t f-mid', 'fill:var(--k2)')) +
    st(3, card(1020, 120, 420, 240, 'f-accsoft') + txt(1230, 180, 'otherwise it drops back', 'f-t f-mid') + txt(1230, 225, 'and the energy leaves as light:', 'f-t2 f-mid') + txt(1230, 265, 'a flash, or slowly', 'f-t2 f-mid') + txt(1230, 305, '(glow in the dark)', 'f-t2 f-mid')));

  /* what chlorophyll takes: blue and red, not green */
  F.absorb = (o) => {
    o = o || {};
    const X = (nm) => 100 + (nm - 400) / 300 * 1200, curve = (pts, cls) => `<path class="f-ink ${cls}" style="stroke-width:5;fill:none" d="${pts.map(([nm, v], k) => (k ? 'L' : 'M') + X(nm).toFixed(1) + ' ' + (440 - v * 300).toFixed(1)).join('')}"/>`;
    const a = [[400, 0.35], [430, 0.95], [450, 0.6], [480, 0.15], [550, 0.05], [600, 0.12], [640, 0.35], [662, 0.85], [680, 0.25], [700, 0.02]];
    const b = [[400, 0.2], [440, 0.6], [455, 1.0], [480, 0.45], [520, 0.08], [580, 0.05], [620, 0.15], [642, 0.55], [660, 0.15], [700, 0.01]];
    return svg(1480, 560,
      RAINBOW.map((c, k) => `<rect x="${100 + k * 1200 / 7}" y="460" width="${1200 / 7 + 0.5}" height="30" style="fill:${c}"/>`).join('') + `<path class="f-ink2" d="M100 120V460"/>` + txt(110, 110, 'absorbed', 'f-t2') +
      txt(100, 530, '400 nm', 'f-t2') + txt(1300, 530, '700 nm', 'f-t2 f-end') +
      st(0, curve(a, 'k3l') + txt(X(662), 165, 'chlorophyll a', 'f-t2 f-mid', 'fill:var(--k3)')) +
      st(1, curve(b, 'k1l') + txt(X(470), 120, 'chlorophyll b', 'f-t2', 'fill:var(--k1)')) +
      st(2, txt(X(550), 300, 'green: bounced off', 'f-tb f-mid') + txt(X(550), 340, 'so leaves look green', 'f-t2 f-mid')) +
      (o.purple ? st(3, txt(1330, 250, 'they absorb', 'f-t2') + txt(1330, 290, '"purple"', 'f-tb', 'fill:#7b3fbf')) : ''));
  };

  /* the leaf: a sandwich */
  F.leaf = () => {
    let pal = '', spg = '';
    for (let k = 0; k < 13; k++) pal += `<rect class="k3s" x="${150 + k * 80}" y="120" width="62" height="150" rx="20"/>` + [0, 1, 2].map((j) => `<circle class="k3" cx="${181 + k * 80}" cy="${150 + j * 45}" r="9"/>`).join('');
    [[180, 340], [300, 380], [420, 330], [535, 400], [735, 350], [860, 380], [1000, 335], [1120, 385]].forEach(([x, y]) => { spg += `<ellipse class="k3s" cx="${x}" cy="${y}" rx="55" ry="34"/><circle class="k3" cx="${x}" cy="${y}" r="8"/>`; });
    return svg(1480, 600,
      `<rect x="130" y="90" width="1060" height="24" style="fill:var(--k6-soft);stroke:var(--k6);stroke-width:2"/><rect x="130" y="440" width="1060" height="24" style="fill:var(--k6-soft);stroke:var(--k6);stroke-width:2"/>` +
      `<rect x="720" y="438" width="60" height="28" style="fill:var(--board)"/>` +
      st(0, pal + txt(1210, 200, 'palisade mesophyll', 'f-tb', 'font-size:28px') + txt(1210, 240, 'packed: catch light', 'f-t2')) +
      st(1, spg + txt(1210, 450, 'spongy mesophyll', 'f-tb', 'font-size:28px') + txt(1210, 490, 'loose: gas moves', 'f-t2')) +
      st(2, txt(1210, 108, 'cuticle', 'f-t2') + `<path class="f-ink k2l" style="stroke-width:3" d="M750 520V470"/>` + txt(750, 550, 'stoma: CO₂ in, O₂ and water out', 'f-t f-mid', 'fill:var(--k2)') +
        `<circle class="wat" cx="635" cy="395" r="32"/>` + txt(635, 401, 'vein', 'f-t2 f-mid', 'font-size:18px') + txt(1210, 345, 'meso: middle', 'f-t2')));
  };

  /* his nesting: leaf down to magnesium */
  F.nest = () => {
    const step = (x, i, ic, t, sub) => st(i, (ic ? I(ic, x, 120, 160, 160) : '') + txt(x + 80, 330, t, 'f-tb f-mid', 'font-size:26px') + txt(x + 80, 365, sub, 'f-t2 f-mid', 'font-size:20px') + (i ? arrow(x - 40, 200, x - 4, 200, 'f-ink2') : ''));
    return svg(1480, 460,
      step(20, 0, 'leaf', 'leaf', 'organ') + step(220, 1, 'simple-columnar-epithelium', 'mesophyll', 'tissue') + step(420, 2, 'plant-cell', 'cell', '') +
      step(620, 3, 'chloroplast', 'chloroplast', 'organelle') + st(4, `<rect class="k3s" x="840" y="140" width="120" height="120" rx="30"/>` + txt(900, 330, 'thylakoid', 'f-tb f-mid', 'font-size:26px') + txt(900, 365, 'membrane', 'f-t2 f-mid', 'font-size:20px') + arrow(780, 200, 816, 200, 'f-ink2')) +
      st(5, `<circle class="k3" cx="1100" cy="200" r="50"/>` + txt(1100, 210, 'Chl', 'f-t f-mid', 'fill:#fff') + txt(1100, 330, 'chlorophyll', 'f-tb f-mid', 'font-size:26px') + txt(1100, 365, 'pigment', 'f-t2 f-mid', 'font-size:20px') + arrow(1000, 200, 1040, 200, 'f-ink2')) +
      st(6, `<circle class="k5" cx="1320" cy="200" r="30"/>` + txt(1320, 210, 'Mg', 'f-t2 f-mid', 'fill:#fff') + txt(1320, 330, 'magnesium', 'f-tb f-mid', 'font-size:26px') + txt(1320, 365, 'atom', 'f-t2 f-mid', 'font-size:20px') + arrow(1160, 200, 1280, 200, 'f-ink2')) +
      st(6, txt(740, 440, 'chloroplast and chlorophyll, mesophyll: write them out until they stop blurring', 'f-t2 f-mid')));
  };

  /* chlorophyll: a ring around magnesium, a long oily tail */
  F.chlorophyll = () => {
    const ring = [[0, -90], [85, -40], [85, 50], [0, 100], [-85, 50], [-85, -40]].map(([x, y]) => [400 + x * 1.4, 220 + y * 1.4]);
    return svg(1480, 560,
      st(0, `<polygon class="k3s" points="${ring.map((p) => p.join(',')).join(' ')}"/>` + [[-50, -30], [50, -30], [50, 40], [-50, 40]].map(([x, y]) => txt(400 + x, 230 + y, 'N', 'f-tb f-mid', 'fill:var(--c-n)')).join('') +
        `<circle class="k5" cx="400" cy="225" r="34"/>` + txt(400, 236, 'Mg', 'f-tb f-mid', 'fill:#fff') + txt(400, 410, 'the head: nitrogens around magnesium', 'f-t f-mid')) +
      st(1, `<path class="f-ink k4l" style="stroke-width:8;fill:none" d="M520 330C620 360 700 300 800 340S1000 380 1100 340S1260 300 1340 340"/>` + txt(940, 470, 'a long hydrophobic tail: anchors in the thylakoid membrane', 'f-t f-mid', 'fill:var(--k4)')) +
      st(2, txt(940, 120, 'like heme in your hemoglobin,', 'f-t2') + txt(940, 160, 'which holds iron instead', 'f-t2') + I('red-blood-cell', 1240, 70, 120, 120)));
  };

  /* burning, backwards; then the two stages */
  F.overview = () => svg(1480, 600,
    st(0, txt(740, 90, '6 CO₂ + 6 H₂O + light → C₆H₁₂O₆ + 6 O₂', 'f-tb f-mid', 'font-size:44px') + txt(740, 140, 'a redox reaction: respiration run backwards, powered by the sun', 'f-t2 f-mid')) +
    st(1, card(60, 200, 570, 340, 'k6s') + I('sun', 80, 210, 90, 90) + txt(345, 260, 'light-dependent', 'f-tb f-mid') + txt(345, 300, 'in the thylakoids', 'f-t2 f-mid') +
      txt(345, 370, 'light splits water', 'f-t f-mid') + txt(345, 420, 'in: H₂O · out: O₂, ATP, NADPH', 'f-t2 f-mid')) +
    st(2, arrow(645, 370, 835, 370) + txt(740, 350, 'ATP, NADPH', 'f-t2 f-mid') + card(850, 200, 570, 340, 'k3s') + txt(1135, 260, 'light-independent', 'f-tb f-mid') + txt(1135, 300, 'Calvin cycle · carbon fixation · in the stroma', 'f-t2 f-mid', 'font-size:20px') +
      txt(1135, 370, 'ATP builds sugar from CO₂', 'f-t f-mid') + txt(1135, 420, 'in: CO₂ · out: glucose', 'f-t2 f-mid')) +
    st(3, txt(740, 580, 'two stages: they can run at different times, in different cells', 'f-tb f-mid', 'font-size:28px')));

  /* Engelmann: an alga, a prism, and bacteria that want oxygen */
  F.engelmann = () => {
    const xs = [], n = 7, x0 = 180, w = 1100;
    const crowd = [5, 7, 2, 1, 1, 3, 8];
    let dots = '';
    crowd.forEach((c, k) => { for (let j = 0; j < c * 3; j++) { const x = x0 + (k + 0.15 + ((j * 37) % 70) / 100) * w / n, y = 250 + ((j * 53) % 2 ? -1 : 1) * (40 + (j * 29) % 60); dots += `<ellipse class="k5" cx="${x.toFixed(1)}" cy="${y}" rx="8" ry="4"/>`; } });
    return svg(1480, 560,
      st(0, `<rect class="k3s" x="${x0}" y="230" width="${w}" height="40" rx="20"/>` + Array.from({ length: 10 }, (_, k) => `<path class="f-ink k3l" d="M${x0 + (k + 1) * w / 11} 232v36"/>`).join('') + txt(x0, 40, 'Cladophora: one long string of cells', 'f-t2')) +
      st(1, RAINBOW.map((c, k) => `<rect x="${x0 + k * w / n}" y="420" width="${w / n + 0.5}" height="40" style="fill:${c}"/>`).join('') + txt(x0, 500, 'light through a prism: each color on its own stretch', 'f-t2') +
        RAINBOW.map((c, k) => `<path d="M${x0 + (k + 0.5) * w / n} 415V280" style="stroke:${c};stroke-width:3;stroke-dasharray:6 6"/>`).join('')) +
      st(2, dots + txt(x0, 120, 'oxygen-loving bacteria gather where the oxygen is made', 'f-t')) +
      st(3, txt(x0 + 0.8 * w / n, 80, 'blue', 'f-tb f-mid', 'fill:#3a5fd1') + txt(x0 + 6.5 * w / n, 80, 'red', 'f-tb f-mid', 'fill:#d43a2a')));
  };

  /* the light reactions: what goes in and comes out */
  F.lightRx = () => svg(1480, 560,
    st(0, I('sun', 60, 60, 120, 120) + arrow(190, 130, 300, 180, 'f-ink k6l') + `<circle class="k3s" cx="380" cy="220" r="70"/>` + txt(380, 230, 'Chl', 'f-tb f-mid') + txt(345, 330, 'electron excited', 'f-t2')) +
    st(1, arrow(460, 220, 600, 220) + `<rect class="k3s" x="610" y="180" width="180" height="80" rx="16"/>` + txt(700, 230, 'acceptor', 'f-t f-mid') + arrow(800, 220, 940, 220) + txt(960, 210, 'its energy makes ATP', 'f-t', 'fill:var(--k3)') + txt(960, 250, 'and NADPH', 'f-t', 'fill:var(--k3)')) +
    st(2, txt(200, 460, 'H₂O', 'f-tb', 'font-size:48px;fill:var(--k1)') + arrow(300, 445, 320, 300, 'f-ink k1l') + txt(420, 420, 'replaces the electron', 'f-t2') + txt(420, 460, 'H⁺ → NADPH', 'f-t2') + txt(420, 500, 'O₂ out: the bubbles', 'f-tb', 'fill:var(--k3)')) +
    st(3, card(900, 330, 540, 200, 'f-accsoft') + txt(1170, 390, 'in: 12 H₂O, light', 'f-t f-mid') + txt(1170, 440, 'out: 6 O₂, 18 ATP, 12 NADPH', 'f-tb f-mid') + txt(1170, 485, 'enough to fix 6 CO₂', 'f-t2 f-mid')));

  /* two photosystems: the electron's path (the Z) */
  F.photosystems = () => {
    const ps = (x, y, t, nm, cls) => `<rect class="${cls}" x="${x - 90}" y="${y}" width="180" height="90" rx="18"/>` + txt(x, y + 40, t, 'f-tb f-mid', 'font-size:26px') + txt(x, y + 72, nm, 'f-t2 f-mid', 'font-size:20px');
    return svg(1480, 620,
      `<path class="f-ink2" d="M60 60V580"/>` + txt(70, 50, 'electron energy', 'f-t2') +
      st(0, ps(260, 440, 'Photosystem II', 'P680', 'k3s') + txt(110, 600, 'H₂O → 2 H⁺ + ½ O₂ + 2 e⁻', 'f-t2') + arrow(170, 560, 220, 535, 'f-ink k1l') +
        `<path class="f-ink k6l" style="stroke-width:5" d="M260 440V140"/>` + arrow(260, 180, 260, 136, 'f-ink k6l') + txt(280, 300, 'light', 'f-t2', 'fill:var(--k6)')) +
      st(1, [[380, 180, 'plastoquinone'], [540, 260, 'cytochrome complex'], [720, 340, 'plastocyanin']].map(([x, y, t]) => `<circle class="f-card" cx="${x}" cy="${y}" r="16" style="stroke:var(--ink-2);stroke-width:3"/>` + txt(x + 24, y - 20, t, 'f-t2', 'font-size:22px')).join('') +
        `<path class="f-ink2" style="fill:none;stroke-width:4" d="M270 140L380 180L540 260L720 340L860 400"/>` + txt(375, 440, 'downhill: H⁺ pumped into the thylakoid', 'f-t2', 'fill:var(--k2)')) +
      st(2, ps(940, 400, 'Photosystem I', 'P700', 'k1s') + `<path class="f-ink k6l" style="stroke-width:5" d="M940 400V120"/>` + arrow(940, 160, 940, 116, 'f-ink k6l') + txt(960, 280, 'light again', 'f-t2', 'fill:var(--k6)') +
        `<path class="f-ink2" style="fill:none;stroke-width:4" d="M950 110L1120 170"/>` + txt(1130, 180, 'NADP⁺ → NADPH', 'f-tb', 'fill:var(--k5)')) +
      st(3, card(1060, 420, 380, 160, 'f-accsoft') + txt(1250, 470, 'II loses 2, gets 2 from water', 'f-t2 f-mid') + txt(1250, 510, 'I loses 2, gets 2 from II', 'f-t2 f-mid') + txt(1250, 555, 'no water: it stops', 'f-tb f-mid', 'font-size:26px')));
  };

  /* a UV photon snaps a bond; a visible one only lifts an electron */
  F.uv = () => {
    const wave = (x, y, n, w, col) => { let d = `M${x} ${y}`; for (let k = 0; k < n; k++) d += `q${w / 4} -28 ${w / 2} 0t${w / 2} 0`; return `<path style="fill:none;stroke:${col};stroke-width:5" d="${d}"/>`; };
    const at = (x, y) => `<circle class="k1s" cx="${x}" cy="${y}" r="34"/>`;
    return svg(1480, 340,
      st(0, txt(60, 60, 'X-ray, UV', 'f-tb', 'fill:#7b3fbf') + wave(60, 140, 8, 26, '#7b3fbf') + arrow(275, 140, 330, 140) + at(410, 140) + at(600, 140) + `<path class="f-ink" style="stroke-width:6" d="M444 140h40M526 140h40"/><path class="f-ink k2l" style="stroke-width:6" d="M495 105l20 24l-20 20l20 26"/>` +
        txt(505, 230, 'the bond breaks', 'f-t f-mid', 'fill:var(--k2)')) +
      st(1, txt(800, 60, 'visible', 'f-tb', 'fill:var(--k3)') + wave(800, 140, 4, 54, 'var(--k3)') + arrow(1022, 140, 1080, 140) + `<circle class="k2" cx="1240" cy="160" r="22"/><circle cx="1240" cy="160" r="62" style="fill:none;stroke:var(--muted);stroke-width:3"/><circle cx="1240" cy="160" r="112" style="fill:none;stroke:var(--k1);stroke-width:3;stroke-dasharray:9 8"/>` +
        `<circle class="k1s" cx="1302" cy="160" r="12"/>` + `<circle class="k1" cx="1352" cy="160" r="13"/>` + arrow(1314, 130, 1346, 130, 'f-ink k1l') + txt(1240, 310, 'the electron moves out', 'f-t f-mid', 'fill:var(--k1)')));
  };

  /* spend the ATP here; save the glucose for later and elsewhere */
  F.storage = () => svg(1480, 330,
    I('leaf', 60, 60, 200, 190) + arrow(290, 110, 430, 80) + txt(460, 90, 'ATP: spent here, now', 'f-tb', 'fill:var(--k2)') +
    arrow(290, 190, 430, 220) + I('glucose', 460, 175, 90, 90) + txt(505, 300, 'glucose', 'f-t2 f-mid') + arrow(580, 220, 720, 220) +
    [0, 1, 2, 3, 4].map((k) => I('glucose', 750 + k * 62, 185, 66, 66)).join('') + txt(905, 300, 'starch', 'f-t2 f-mid') + arrow(1090, 220, 1220, 220) + I('potato', 1240, 160, 150, 120) + txt(1315, 310, 'saved: roots, seeds, tonight', 'f-t2 f-mid'));
})();
