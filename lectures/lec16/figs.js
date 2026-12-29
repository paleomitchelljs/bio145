/* Lecture 16 figures: his board recap, the citric acid cycle as a carbon count, where your weight goes, the bucket on a
 * generator, the chain and the proton gradient, the ATP tally, the efficiency, and heat on purpose. BioCartoon icons
 * (D.ico); silhouettes from PhyloPic (CC0) through BioCartoon. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const hl = (s, col) => `<tspan style="fill:var(--${col || 'accent-ink'})">${s}</tspan>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const C = (x, y, gone) => `<circle class="${gone ? 'k2s' : 'k6s'}" cx="${x}" cy="${y}" r="19"/>` + txt(x, y + 8, 'C', 'f-t2 f-mid', 'font-size:20px');
  const row = (x, y, n, goneFrom) => Array.from({ length: n }, (_, k) => C(x + k * 44, y, goneFrom != null && k >= goneFrom)).join('');

  /* the recap he draws: 6 → 3 + 3 → 2 + 2, two carbons gone */
  F.recap = () => svg(1480, 520,
    st(0, row(80, 120, 6) + txt(200, 190, 'glucose', 'f-t2 f-mid')) +
    st(1, arrow(360, 120, 440, 120) + row(470, 80, 3) + row(470, 160, 3) + txt(530, 260, 'glycolysis: cytoplasm', 'f-t2 f-mid')) +
    st(2, arrow(620, 120, 700, 120) + row(730, 80, 2) + row(730, 160, 2) + txt(850, 88, 'CoA', 'f-t2') + txt(850, 168, 'CoA', 'f-t2') + C(960, 80, true) + C(960, 160, true) +
      txt(1000, 88, 'CO₂', 'f-t2', 'fill:var(--k2)') + txt(1000, 168, 'CO₂', 'f-t2', 'fill:var(--k2)') + txt(860, 230, 'acetyl CoA: mitochondrion', 'f-t2 f-mid')) +
    st(3, card(200, 300, 1080, 150, 'f-accsoft') + txt(740, 365, 'the first carbons lost', 'f-tb f-mid') + txt(740, 410, 'CoA only carries the 2 carbons in; it is reused', 'f-t2 f-mid')));

  /* the cycle, counting carbons, with what each step pays */
  F.cycle = () => {
    const node = (x, y, n, lab, cls) => `<circle class="${cls}" cx="${x}" cy="${y}" r="64"/>` + txt(x, y + 14, n, 'f-tb f-mid', 'font-size:44px') + txt(x, lab === 'oxaloacetate' ? y - 78 : y + 100, lab, 'f-t2 f-mid');
    const pay = (x, y, s, cls) => txt(x, y, s, 'f-tb f-mid', `font-size:26px;fill:var(--${cls})`);
    return svg(1480, 640,
      st(0, node(220, 300, '2', 'acetyl (from CoA)', 'k6s') + txt(330, 314, '+', 'f-tb f-mid') + node(450, 300, '4', 'oxaloacetate', 'k1s') + arrow(530, 300, 620, 300) + node(700, 300, '6', 'citrate', 'k3s')) +
      st(1, arrow(780, 260, 900, 160) + node(980, 140, '5', '', 'k3s') + pay(795, 150, 'CO₂', 'k2') + pay(795, 190, 'NADH', 'k5')) +
      st(2, arrow(1060, 140, 1180, 220) + node(1250, 300, '4', '', 'k3s') + pay(1170, 160, 'CO₂', 'k2') + pay(1232, 196, 'NADH', 'k5')) +
      st(3, `<path class="f-ink2" style="fill:none;stroke-width:3" d="M1250 380C1250 600 450 600 450 380"/>` + arrow(456, 410, 450, 376, 'f-ink2') +
        txt(850, 495, 'rearranged back to oxaloacetate', 'f-t f-mid') + pay(850, 595, 'NADH · FADH₂ · ATP', 'k3')) +
      st(4, card(40, 20, 640, 160, 'f-accsoft') + txt(360, 75, 'one turn: 2 CO₂ · 3 NADH · 1 FADH₂ · 1 ATP', 'f-t f-mid') + txt(360, 125, 'two turns per glucose', 'f-tb f-mid')));
  };

  /* where the carbon goes: out on your breath */
  F.breath = () => svg(1480, 520,
    st(0, I('man', 120, 60, 200, 380) + `<path class="f-ink2" style="fill:none;stroke-width:4;stroke-dasharray:10 8" d="M300 140C420 100 520 180 640 140"/>` +
      txt(700, 150, 'CO₂', 'f-tb', 'font-size:56px;fill:var(--k2)') + txt(700, 200, 'all six carbons of each glucose', 'f-t2')) +
    st(1, card(640, 270, 760, 160, 'f-accsoft') + txt(1020, 335, 'losing weight: you breathe it out', 'f-tb f-mid') + txt(1020, 385, 'carbon eaten in, carbon breathed out', 'f-t2 f-mid')));

  /* the electrons have to come down slowly: a bucket on a generator */
  F.bucket = () => svg(1480, 560,
    st(0, `<path class="f-ink2" d="M120 60H460M290 60V120"/>` + `<circle class="f-card" cx="290" cy="80" r="22" style="stroke:var(--ink-2);stroke-width:3"/>` + I('bucket', 230, 120, 120, 120) +
      `<path class="f-ink k2l" style="stroke-width:5" d="M290 250V470"/>` + arrow(290, 420, 290, 476, 'f-ink k2l') + `<path class="f-ink k2l" style="stroke-width:4" d="M240 500l20-20 20 20 20-20 20 20 20-20"/>` +
      txt(290, 540, 'let go: it shatters', 'f-t f-mid', 'fill:var(--k2)')) +
    st(1, `<path class="f-ink2" d="M700 60H1040M870 60V306"/>` + `<circle class="f-card" cx="870" cy="80" r="22" style="stroke:var(--ink-2);stroke-width:3"/>` + I('bucket', 810, 300, 120, 120) +
      I('magnet', 1000, 140, 110, 100) + `<path class="f-ink2" style="stroke-width:3" d="M892 80H1050V150"/>` + txt(1130, 200, 'a generator on the rope', 'f-t2') +
      txt(870, 540, 'lowered slowly: energy caught', 'f-t f-mid', 'fill:var(--k3)')) +
    st(2, txt(1130, 330, 'a dam, a wind turbine', 'f-t2') + txt(1130, 370, 'slowing it down', 'f-t2') + txt(1130, 410, 'is catching the energy', 'f-tb')));

  /* the chain: electrons down to oxygen, protons pumped out, back through ATP synthase */
  F.chain = () => {
    const pump = (x, lab) => `<rect class="k1s" x="${x - 40}" y="206" width="80" height="162" rx="16"/>` + txt(x, 239, lab, 'f-t2 f-mid', 'font-size:22px');
    const hplus = (x, y) => txt(x, y, 'H⁺', 'f-tb f-mid', 'font-size:26px;fill:var(--k2)');
    return svg(1480, 640,
      `<rect x="40" y="250" width="1400" height="80" style="fill:var(--lipid-soft);stroke:var(--lipid);stroke-width:3"/>` + txt(60, 240, 'inner membrane', 'f-t2') +
      txt(60, 130, 'between the membranes', 'f-t2') + txt(60, 430, 'matrix', 'f-t2') +
      st(0, txt(160, 480, 'NADH', 'f-tb', 'fill:var(--k5)') + arrow(250, 470, 334, 372, 'f-ink k5l') + pump(380, 'I') + pump(620, 'III') + pump(860, 'IV') +
        `<path class="f-ink k6l" style="stroke-width:5;fill:none;stroke-dasharray:10 6" d="M380 290H860"/>` + arrow(840, 290, 870, 290, 'f-ink k6l') + txt(600, 398, 'e⁻ down the chain: cytochromes (metal ions)', 'f-t2 f-mid', 'fill:var(--k6)')) +
      st(1, [380, 620, 860].map((x) => arrow(x, 198, x, 136, 'f-ink k2l')).join('') + [[340, 100], [420, 90], [600, 110], [660, 80], [840, 100], [900, 90], [480, 60], [760, 60], [990, 110]].map(([x, y]) => hplus(x, y)).join('') +
        txt(1120, 70, 'pumped out of the matrix', 'f-t2', 'fill:var(--k2)')) +
      st(2, txt(700, 480, '½ O₂ + 2 H⁺ + 2 e⁻ → H₂O', 'f-tb', 'font-size:28px') + arrow(880, 372, 880, 445, 'f-ink k6l') + txt(700, 520, 'oxygen: the last stop', 'f-t2')) +
      st(3, `<rect class="k3s" x="1180" y="200" width="110" height="180" rx="30"/>` + txt(1305, 375, 'ATP synthase', 'f-t2') +
        arrow(1235, 150, 1235, 420, 'f-ink k3l') + txt(1170, 470, 'H⁺ flood back:', 'f-t', 'fill:var(--k3)') + txt(1170, 505, 'ADP + Pᵢ → ATP', 'f-tb', 'fill:var(--k3)')) +
      st(4, card(40, 560, 1400, 70, 'f-accsoft') + txt(740, 606, `${hl('oxidative')} (redox, exergonic) ${hl('phosphorylation')} (ADP → ATP, endergonic): coupled`, 'f-t f-mid')));
  };

  /* the tally: cakes and brownies sold for cash */
  F.tally = () => {
    const line = (y, i, a, b, c, cls) => st(i, txt(120, y, a, 'f-tb') + txt(560, y, b, 'f-t') + txt(1100, y, c, 'f-tb', `fill:var(--${cls || 'ink'})`));
    return svg(1480, 620,
      txt(120, 60, 'made before the chain', 'f-t2') + txt(560, 60, 'worth, at the chain', 'f-t2') + txt(1100, 60, 'ATP', 'f-t2') + `<path class="f-thin" d="M100 80H1380"/>` +
      line(140, 0, '4 ATP', 'cash already', '4') +
      line(220, 1, '10 NADH', 'up to 3 ATP each', '30', 'k5') +
      line(300, 2, '2 FADH₂', 'up to 2 ATP each', '4', 'k5') +
      st(3, `<path class="f-thin" d="M100 340H1380"/>` + txt(120, 400, 'maximum', 'f-tb') + txt(1100, 400, '38', 'f-tb', 'font-size:56px;fill:var(--accent-ink)') +
        txt(120, 450, 'in practice, low 30s: some of the gradient goes to other jobs', 'f-t2')) +
      st(4, card(100, 500, 1280, 90, 'f-accsoft') + txt(740, 555, '2,870 kJ in a mole of glucose; 38 ATP hold ~1,146 kJ: about 40%. The rest is heat.', 'f-t f-mid')));
  };

  /* heat on purpose */
  F.heat = () => svg(1480, 600,
    st(0, I('adipocyte', 60, 80, 200, 200) + txt(160, 320, 'brown fat', 'f-tb f-mid') + txt(160, 360, 'mitochondria burning', 'f-t2 f-mid') + txt(160, 395, 'for heat, not ATP', 'f-t2 f-mid')) +
    st(1, I('flower', 400, 90, 160, 170) + `<path class="wat" d="M360 260c60-30 180-30 240 0v30H360z"/>` + I('snowflake', 600, 60, 70, 70) + txt(480, 320, 'skunk cabbage', 'f-tb f-mid') + txt(480, 360, 'melts the snow over it', 'f-t2 f-mid')) +
    st(2, I('etruscan-shrew', 760, 160, 160, 100) + txt(840, 320, 'Etruscan shrew', 'f-tb f-mid') + txt(840, 360, 'tiny: loads of brown fat', 'f-t2 f-mid')) +
    st(3, I('leatherback', 1040, 74, 380, 200) + txt(1230, 320, 'leatherback turtle', 'f-tb f-mid') + txt(1230, 360, 'huge: warm without trying', 'f-t2 f-mid')) +
    st(4, card(200, 440, 1080, 120, 'f-accsoft') + txt(740, 495, 'small: lots of surface for its volume, heat leaks out', 'f-t f-mid') + txt(740, 535, 'big: little surface for its volume, heat stays in', 'f-t f-mid')));

  /* where the six carbons went, and what they paid */
  F.sofar = () => svg(1480, 330,
    st(0, [0, 1, 2, 3, 4, 5].map((k) => { const x = 160 + k * 110 + (k > 1 ? 60 : 0); return C(x, 90, true) + txt(x, 150, 'CO₂', 'f-t2 f-mid', 'fill:var(--k2)') + arrow(x, 60, x, 20, 'f-ink k2l'); }).join('') +
      txt(215, 200, 'acetyl CoA', 'f-t2 f-mid') + txt(605, 200, 'the cycle', 'f-t2 f-mid')) +
    st(1, [['4', 'ATP', 'k3s'], ['10', 'NADH', 'k5s'], ['2', 'FADH₂', 'k5s']].map(([n, t, c], k) => card(930 + k * 180, 40, 160, 150, c) + txt(1010 + k * 180, 110, n, 'f-tb f-mid', 'font-size:48px') + txt(1010 + k * 180, 160, t, 'f-t f-mid')).join('') +
      txt(1010, 235, 'cash', 'f-t f-mid', 'fill:var(--k3)') + txt(1280, 235, 'cakes, not sold yet', 'f-t f-mid', 'fill:var(--k5)')));

  /* a cake is worth a lot, but the store takes cash */
  F.sell = () => {
    const cake = (x, y, t) => `<rect class="k5s" x="${x}" y="${y}" width="170" height="80" rx="8"/><path style="fill:var(--k5)" d="M${x - 6} ${y + 14}q0 -22 22 -22h138q22 0 22 22q0 16 -14 16t-15 -12q-1 18 -17 18t-17 -18q-1 12 -16 12t-16 -12q-1 22 -17 22t-17 -22q-1 12 -16 12t-16 -14z"/>` + txt(x + 85, y + 66, t, 'f-t f-mid');
    return svg(1480, 330,
      st(0, cake(80, 60, 'NADH') + cake(80, 190, 'FADH₂')) +
      st(1, arrow(300, 165, 500, 165) + txt(400, 145, 'sold', 'f-t2 f-mid') + `<rect class="k3s" x="1060" y="105" width="260" height="110" rx="16"/>` + txt(1190, 175, 'ATP: cash', 'f-tb f-mid', 'fill:var(--k3)') + arrow(900, 165, 1040, 165) +
        `<rect class="k1s" x="520" y="60" width="360" height="200" rx="18"/>` + txt(700, 100, 'the electron transport chain', 'f-t2 f-mid', 'font-size:22px')) +
      st(2, I('mitochondrion', 590, 120, 220, 120)));
  };
})();
