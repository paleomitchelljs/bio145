/* Lecture 15 figures: cyanide, the drugs that block enzymes, the grapefruit arithmetic, respiration as a slow fire,
 * the four stages, glycolysis as he works it on the board, PFK, pyruvate to acetyl CoA, and the cycle's carbon count.
 * Pictures are BioCartoon icons (D.ico). Carbon chains are drawn as letters, the way he writes them. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const hl = (s, col) => `<tspan style="fill:var(--${col || 'accent-ink'})">${s}</tspan>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  /* a carbon chain as he writes it: C–C–C, with an optional phosphate */
  const chain = (x, y, n, o) => {
    o = o || {};
    let g = '';
    for (let k = 0; k < n; k++) g += `<circle class="${o.cls || 'k6s'}" cx="${x + k * 46}" cy="${y}" r="19"/>` + txt(x + k * 46, y + 8, 'C', 'f-t2 f-mid', 'font-size:20px') + (k ? `<path class="ch-bond" d="M${x + k * 46 - 27} ${y}h8"/>` : '');
    if (o.p) g += `<path class="ch-bond" d="M${x + (n - 1) * 46 + 19} ${y}h10"/><circle class="k4" cx="${x + (n - 1) * 46 + 46}" cy="${y}" r="17"/>` + txt(x + (n - 1) * 46 + 46, y + 8, 'P', 'f-t2 f-mid', 'font-size:20px;fill:#fff');
    if (o.coa) g += `<path class="ch-bond" d="M${x + (n - 1) * 46 + 19} ${y}h10"/><rect class="k5s" x="${x + (n - 1) * 46 + 30}" y="${y - 20}" width="70" height="40" rx="10"/>` + txt(x + (n - 1) * 46 + 65, y + 8, 'CoA', 'f-t2 f-mid', 'font-size:20px');
    return g;
  };
  const tally = (x, y, rows) => rows.map(([lab, v, cls], k) => txt(x, y + k * 44, lab, 'f-t2') + txt(x + 220, y + k * 44, v, 'f-tb', `fill:var(--${cls || 'ink'})`)).join('');

  /* cyanide: one small ion, one iron, one enzyme; the mitochondrion stops */
  F.cyanide = () => svg(1480, 520,
    st(0, txt(160, 150, 'CN⁻', 'f-tb f-mid', 'font-size:72px;fill:var(--k2)') + txt(160, 200, 'cyanide: tiny', 'f-t2 f-mid')) +
    st(1, arrow(260, 130, 420, 130) + I('protein', 440, 40, 220, 200) + `<circle class="k4" cx="550" cy="140" r="20"/>` + txt(550, 148, 'Fe', 'f-t2 f-mid', 'font-size:18px;fill:#fff') +
      txt(550, 290, 'cytochrome oxidase: its iron blocked', 'f-t f-mid')) +
    st(2, arrow(700, 130, 860, 130) + I('mitochondrion', 880, 50, 300, 170) + `<path class="f-ink k2l" style="stroke-width:8" d="M940 70l180 140M1120 70l-180 140"/>` + txt(1030, 290, 'no aerobic respiration', 'f-t f-mid', 'fill:var(--k2)')) +
    st(3, card(300, 360, 880, 120, 'f-accsoft') + txt(740, 415, 'irreversible: the enzyme is broken', 'f-tb f-mid') + txt(740, 455, 'reversible: blocked, then let go; usable again', 'f-t2 f-mid')));

  /* the drugs: each one blocks one enzyme */
  F.drugs = () => {
    const c = (x, y, i, ic, drug, enz, eff) => st(i, card(x, y, 460, 300) + I(ic, x + 20, y + 20, 110, 110) + txt(x + 150, y + 64, drug, 'f-tb', 'font-size:30px') +
      txt(x + 150, y + 104, enz, 'f-t2') + eff.map((l, k) => txt(x + 24, y + 180 + k * 36, l, 'f-t2', 'font-size:23px')).join(''));
    return svg(1480, 680,
      c(20, 20, 0, 'e-coli', 'Penicillin', 'blocks ' + 'transpeptidase', ['builds bacterial cell walls', 'you have no cell wall: only bacteria hit']) +
      c(510, 20, 1, 'pill', 'Aspirin, NSAIDs', 'blocks ' + 'COX', ['arachidonic acid → prostaglandin', 'less dilation: less swelling']) +
      c(1000, 20, 2, 'artery', 'ACE inhibitors', 'blocks ' + 'ACE', ['angiotensin I → angiotensin II', 'less angiotensin II: lower pressure']) +
      c(20, 360, 3, 'orange-half', 'Grapefruit juice', 'blocks ' + 'liver enzymes', ['the liver clears less of a drug', 'the same dose acts bigger']) +
      c(510, 360, 4, 'gila-monster', 'Gila monster venom', 'switches on GLP-1 receptors', ['exendin-4: "not hungry"', 'the start of Ozempic-type drugs']) +
      st(5, card(1000, 360, 460, 300, 'f-accsoft') + txt(1230, 470, 'sola dosis', 'f-tb f-mid', 'font-size:40px;font-style:italic') + txt(1230, 520, 'facit venenum', 'f-tb f-mid', 'font-size:40px;font-style:italic') +
        txt(1230, 580, 'the dose makes the poison', 'f-t2 f-mid')));
  };

  /* his grapefruit arithmetic */
  F.grapefruit = () => {
    const bar = (y, kept, lost, lab) => `<rect class="k1s" x="300" y="${y}" width="${kept * 9}" height="70" rx="8"/><rect class="f-card" x="${300 + kept * 9}" y="${y}" width="${lost * 9}" height="70" rx="8" style="stroke:var(--muted);stroke-dasharray:8 6"/>` +
      txt(280, y + 46, lab, 'f-t f-end') + txt(lost > 30 ? 300 + kept * 9 + 12 : 300 + kept * 9 - 16, y + 46, kept + ' reach the blood', lost > 30 ? 'f-t2' : 'f-t2 f-end', 'fill:var(--ink)');
    return svg(1480, 460,
      txt(300, 60, 'a dose of 100', 'f-t2') +
      st(0, bar(100, 30, 70, 'usual: liver clears 70')) +
      st(1, bar(260, 90, 10, 'with grapefruit: clears 10') + I('orange-half', 40, 380, 70, 62) + txt(130, 420, 'three times the dose you meant', 'f-tb', 'fill:var(--k2)')));
  };

  /* a fire and respiration: the same reaction, fast or by steps */
  F.fire = () => svg(1480, 640,
    st(0, I('candle', 40, 30, 130, 140) + txt(200, 80, 'fuel + oxygen + heat', 'f-tb') + txt(200, 125, 'heat starts it; its own heat keeps it going', 'f-t2')) +
    st(1, txt(740, 250, 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energy', 'f-tb f-mid', 'font-size:44px') +
      txt(740, 300, 'carbons 6 → 6 · hydrogens 12 → 12 · oxygens 18 → 18', 'f-t2 f-mid')) +
    st(2, txt(450, 370, `glucose: ${hl('oxidized', 'k2')}`, 'f-t f-mid') + txt(1030, 370, `oxygen: ${hl('reduced', 'k3')}`, 'f-t f-mid') +
      txt(740, 420, 'really: moving glucose\'s 12 hydrogens onto oxygen', 'f-tb f-mid', 'font-size:30px')) +
    st(3, `<path class="f-thin" d="M40 450H1440"/>` + `<path class="f-ink k2l" style="stroke-width:5" d="M180 470V610"/>` + arrow(180, 560, 180, 612, 'f-ink k2l') + txt(220, 540, 'a fire: all at once, all heat', 'f-t', 'fill:var(--k2)') +
      `<path class="f-ink k3l" style="stroke-width:5;fill:none" d="M800 470h80v30h80v30h80v30h80v30h80"/>` + txt(1220, 540, 'a cell: step by step,', 'f-t', 'fill:var(--k3)') + txt(1220, 580, 'catching some at each', 'f-t', 'fill:var(--k3)')));

  /* the four stages, where, and what each pays */
  F.stages = () => {
    const box = (x, i, t, sub, pay, cls) => st(i, card(x, 160, 320, 240, cls) + txt(x + 160, 225, t, 'f-tb f-mid', 'font-size:28px') + sub.map((l, k) => txt(x + 160, 270 + k * 32, l, 'f-t2 f-mid', 'font-size:22px')).join('') +
      txt(x + 160, 380, pay, 'f-tb f-mid', 'font-size:28px;fill:var(--accent-ink)'));
    return svg(1480, 560,
      `<rect x="20" y="100" width="360" height="330" rx="24" style="fill:none;stroke:var(--muted);stroke-dasharray:10 8;stroke-width:3"/>` + txt(200, 90, 'cytoplasm', 'f-t2 f-mid') +
      `<rect x="400" y="100" width="1060" height="330" rx="24" style="fill:none;stroke:var(--k4);stroke-dasharray:10 8;stroke-width:3"/>` + I('mitochondrion', 1340, 30, 110, 66) + txt(930, 90, 'mitochondrion', 'f-t2 f-mid', 'fill:var(--k4)') +
      box(40, 0, 'Glycolysis', ['6 carbons → 3 + 3', 'glyco · lysis: sugar · split'], '2 ATP') +
      box(420, 1, 'Acetyl CoA', ['3 carbons → 2', 'one carbon off as CO₂'], '0 ATP') +
      box(780, 2, 'Citric acid cycle', ['round and round:', 'the last carbons off'], '2 ATP') +
      box(1120, 3, 'Electron transfer', ['the hydrogens\' electrons', 'finally reach oxygen'], 'most of it') +
      st(4, txt(740, 500, 'the first three set it up; the last one pays', 'f-tb f-mid')));
  };

  /* glycolysis, the way he writes it on the board */
  F.glycolysis = () => {
    const ring = (x, y) => { let g = '', pts = []; for (let k = 0; k < 6; k++) { const a = (k * 60 - 90) * Math.PI / 180; pts.push([x + 60 * Math.cos(a), y + 60 * Math.sin(a)]); }
      g += `<polygon class="k6s" points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}"/>` + pts.map(([px, py]) => `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="15" style="fill:var(--board)"/><circle class="k6s" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="15"/>` + txt(px.toFixed(1), (py + 8).toFixed(1), 'C', 'f-t2 f-mid', 'font-size:20px')).join(''); return g; };
    return svg(1480, 680,
      st(0, ring(120, 140) + txt(120, 240, 'glucose: 6 C', 'f-t2 f-mid') + txt(240, 150, '+ 2 ATP', 'f-tb', 'fill:var(--k1)') + arrow(400, 140, 500, 140) +
        chain(540, 100, 3, { p: true }) + chain(540, 180, 3, { p: true }) + txt(760, 150, '2 G3P', 'f-tb') + txt(900, 150, '+ 2 ADP', 'f-t')) +
      st(1, txt(1080, 120, 'made any energy yet?', 'f-t2') + txt(1080, 160, 'no: bought the flour', 'f-tb', 'fill:var(--k2)')) +
      st(2, `<path class="f-thin" d="M40 280H1440"/>` + txt(60, 340, 'strip 2 hydrogens:', 'f-t') + txt(330, 340, '2 NAD⁺ → 2 NADH', 'f-tb', 'fill:var(--k5)') + txt(700, 340, 'the sugars are oxidized', 'f-t2')) +
      st(3, `<path class="f-thin" d="M40 380H1440"/>` + chain(80, 450, 3) + chain(80, 520, 3) + txt(260, 495, '2 pyruvate', 'f-tb') + txt(500, 495, 'phosphates handed to ADP:', 'f-t') + txt(900, 495, '4 ATP', 'f-tb', 'fill:var(--k3)')) +
      st(4, card(40, 580, 1400, 84, 'f-accsoft') + txt(740, 632, 'net: 4 − 2 = 2 ATP, 2 NADH; all 6 carbons still here', 'f-tb f-mid')));
  };

  /* PFK: the valve on glycolysis */
  F.pfk = () => svg(1480, 600,
    st(0, `<rect class="k1s" x="560" y="200" width="360" height="140" rx="40"/>` + txt(740, 280, 'PFK', 'f-tb f-mid', 'font-size:56px') + txt(740, 380, 'phospho · fructo · kinase', 'f-t2 f-mid') +
      txt(740, 420, 'puts the second phosphate on', 'f-t2 f-mid')) +
    st(1, txt(250, 160, 'ATP', 'f-tb f-mid', 'font-size:48px;fill:var(--k2)') + `<path class="f-ink k2l" style="stroke-width:5" d="M320 200L540 250"/><path class="f-ink k2l" style="stroke-width:5" d="M534 228l12 44"/>` + txt(250, 100, 'plenty: slow down', 'f-t2 f-mid') +
      txt(250, 320, 'also: citrate, acid (H⁺)', 'f-t2 f-mid')) +
    st(2, txt(1230, 160, 'AMP', 'f-tb f-mid', 'font-size:48px;fill:var(--k3)') + arrow(1160, 200, 940, 250, 'f-ink k3l') + txt(1230, 100, 'running low: speed up', 'f-t2 f-mid')) +
    st(3, card(200, 480, 1080, 100, 'f-accsoft') + txt(740, 525, 'insulin: cells take in glucose and burn it faster', 'f-t f-mid') + txt(740, 562, 'glucose inside falls, more diffuses in, blood glucose falls', 'f-t2 f-mid')));

  /* pyruvate into the mitochondrion: one carbon off, the rest onto CoA */
  F.pdh = () => svg(1480, 620,
    st(0, txt(740, 80, `${hl('oxidative')} · ${hl('de', 'k2')} · ${hl('carboxyl', 'k4')} · ation`, 'f-tb f-mid', 'font-size:44px') + txt(740, 125, 'redox · remove · the COOH group', 'f-t2 f-mid')) +
    st(1, chain(120, 250, 3) + arrow(280, 250, 380, 250) + `<circle class="f-card" cx="440" cy="250" r="34" style="stroke:var(--ink-2);stroke-width:3"/>` + txt(440, 258, 'CO₂', 'f-t2 f-mid') + txt(440, 320, 'out', 'f-t2 f-mid') +
      chain(560, 250, 2, { coa: true }) + txt(700, 320, 'acetyl CoA', 'f-tb f-mid') + txt(940, 260, '+ NADH', 'f-tb', 'fill:var(--k5)')) +
    st(2, txt(120, 420, '× 2 per glucose', 'f-t2') + tally(120, 480, [['ATP (net)', '2'], ['NADH', '4', 'k5'], ['CO₂ out', '2 of 6 carbons']])) +
    st(3, I('protein', 860, 380, 160, 150) + txt(1040, 430, 'pyruvate dehydrogenase', 'f-tb') + txt(1040, 470, 'dozens of protein chains in one complex', 'f-t2') +
      txt(1040, 540, 'CoA is built from vitamin B5', 'f-t2')));

  /* the citric acid cycle's carbon count */
  F.cac = () => {
    const circ = (x, n, lab, cls) => `<circle class="${cls}" cx="${x}" cy="250" r="70"/>` + txt(x, 262, n, 'f-tb f-mid', 'font-size:44px') + txt(x, 360, lab, 'f-t2 f-mid');
    return svg(1480, 480,
      st(0, circ(180, '2', 'acetyl', 'k6s') + txt(300, 262, '+', 'f-tb f-mid') + circ(420, '4', 'oxaloacetate', 'k1s') + arrow(500, 250, 600, 250) + circ(690, '6', 'citrate', 'k3s')) +
      st(1, arrow(770, 250, 870, 250) + circ(960, '5', '', 'k3s') + txt(820, 200, 'CO₂', 'f-t2 f-mid') + arrow(1040, 250, 1140, 250) + circ(1230, '4', 'back to the start', 'k1s') + txt(1090, 200, 'CO₂', 'f-t2 f-mid')) +
      st(2, txt(740, 440, 'twice per glucose: the last 4 carbons gone', 'f-tb f-mid')));
  };
})();
