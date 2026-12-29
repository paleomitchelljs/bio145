/* Lecture 19 figures: his electron-lifting cartoon, cyclic and noncyclic flow, the thylakoid's proton gradient, the
 * Calvin cycle's cost and carbon count, why Earth has free oxygen, angiosperms and veins, photorespiration, C4 and CAM.
 * BioCartoon icons (D.ico). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;

  /* lift the electron with light, let it work its way down, lift it again; water keeps the supply coming */
  F.lift = () => {
    const stairs = (x0, y0, n) => { let d = `M${x0} ${y0}`; for (let k = 0; k < n; k++) d += `h70v40`; return `<path class="f-ink2" style="fill:none;stroke-width:4" d="${d}"/>`; };
    return svg(1480, 600,
      st(0, `<path class="f-ink k6l" style="stroke-width:6" d="M200 480V140"/>` + arrow(200, 190, 200, 134, 'f-ink k6l') + txt(180, 320, 'light', 'f-t2 f-end', 'fill:var(--k6)') +
        `<circle class="k1" cx="200" cy="120" r="16"/>` + txt(200, 530, 'Photosystem II', 'f-tb f-mid', 'font-size:28px')) +
      st(1, stairs(220, 120, 4) + txt(370, 330, 'down step by step:', 'f-t2 f-mid') + txt(370, 365, 'energy caught', 'f-t2 f-mid') + txt(370, 400, '(cytochrome complex)', 'f-t2 f-mid', 'fill:var(--k3)')) +
      st(2, `<path class="f-ink k6l" style="stroke-width:6" d="M520 480V120"/>` + arrow(520, 170, 520, 114, 'f-ink k6l') + txt(540, 320, 'light again', 'f-t2', 'fill:var(--k6)') +
        `<circle class="k1" cx="520" cy="100" r="16"/>` + stairs(540, 100, 4) + txt(520, 530, 'Photosystem I', 'f-tb f-mid', 'font-size:28px') + txt(840, 270, 'ferredoxin → NADPH', 'f-t', 'fill:var(--k5)')) +
      st(3, txt(980, 440, 'H₂O', 'f-tb', 'font-size:48px;fill:var(--k1)') + `<path class="f-ink k1l" style="stroke-width:3;fill:none" d="M970 430C700 500 300 520 215 490"/>` + arrow(240, 496, 210, 488, 'f-ink k1l') +
        txt(1100, 440, 'refills Photosystem II;', 'f-t2') + txt(1100, 475, 'O₂ is the leftover', 'f-t2')));
  };

  /* noncyclic and cyclic */
  F.cyclic = () => svg(1480, 560,
    st(0, card(40, 60, 680, 440) + txt(380, 120, 'noncyclic', 'f-tb f-mid') + txt(380, 160, 'II and I together', 'f-t2 f-mid') +
      txt(380, 240, 'electrons leave: onto NADPH', 'f-t f-mid') + txt(380, 290, 'water split to replace them', 'f-t f-mid') + txt(380, 380, 'makes: ATP, NADPH, O₂', 'f-tb f-mid', 'fill:var(--k3)')) +
    st(1, card(760, 60, 680, 440, 'k1s') + txt(1100, 120, 'cyclic', 'f-tb f-mid') + txt(1100, 160, 'Photosystem I alone', 'f-t2 f-mid') +
      `<circle cx="1100" cy="270" r="70" style="fill:none;stroke:var(--k1);stroke-width:5;stroke-dasharray:14 8"/>` + arrow(1160, 230, 1168, 250, 'f-ink k1l') + txt(1100, 280, 'e⁻', 'f-tb f-mid') +
      txt(1100, 380, 'makes: ATP only', 'f-tb f-mid', 'fill:var(--k1)') + txt(1100, 420, 'no water split, no O₂, no NADPH', 'f-t2 f-mid')));

  /* the thylakoid: protons packed inside, out through ATP synthase */
  F.thylakoid = () => {
    const h = (x, y) => txt(x, y, 'H⁺', 'f-tb f-mid', 'font-size:24px;fill:var(--k2)');
    return svg(1480, 560,
      `<rect x="200" y="140" width="900" height="300" rx="150" style="fill:var(--k3-soft);stroke:var(--k3);stroke-width:8"/>` + txt(650, 470, 'thylakoid membrane', 'f-t2 f-mid', 'fill:var(--k3)') +
      txt(1180, 100, 'stroma', 'f-tb') + txt(650, 210, 'lumen (inside)', 'f-tb f-mid') +
      st(0, [[380, 270], [460, 330], [540, 280], [620, 350], [700, 280], [780, 330], [860, 270], [940, 340], [420, 380], [740, 390]].map(([x, y]) => h(x, y)).join('') + txt(650, 420, 'packed in: low pH', 'f-t2 f-mid')) +
      st(1, txt(260, 100, 'from water splitting and the pumping chain', 'f-t2')) +
      st(2, `<rect class="k3s" x="1040" y="230" width="120" height="120" rx="30"/>` + txt(1180, 235, 'ATP synthase', 'f-t2') + arrow(1080, 290, 1260, 290, 'f-ink k3l') +
        txt(1280, 280, 'ADP + Pᵢ', 'f-t2') + txt(1280, 320, '→ ATP', 'f-tb', 'fill:var(--k3)')) +
      st(3, card(200, 490, 1080, 60, 'f-accsoft') + txt(740, 530, 'the same trick as the mitochondrion: a gradient running down pays for ATP', 'f-t f-mid')));
  };

  /* what it costs */
  F.cost = () => svg(1480, 520,
    st(0, txt(740, 100, '6 CO₂ + 18 ATP + 12 NADPH → C₆H₁₂O₆', 'f-tb f-mid', 'font-size:44px') + txt(740, 150, 'NADPH worth ~3 ATP: about 54 ATP to make one glucose', 'f-t2 f-mid')) +
    st(1, txt(740, 250, 'burning one back gives ~34', 'f-t f-mid')) +
    st(2, I('sun', 260, 300, 140, 140) + txt(440, 370, 'the plant doesn\'t care: the sun paid', 'f-tb')) +
    st(3, txt(440, 430, 'storing it as sugar keeps ATP low, so making ATP stays easy', 'f-t2')));

  /* the Calvin cycle, by carbons */
  F.calvin = () => {
    const box = (x, y, t, sub, cls) => `<rect class="${cls}" x="${x}" y="${y}" width="250" height="110" rx="18"/>` + txt(x + 125, y + 48, t, 'f-tb f-mid', 'font-size:28px') + txt(x + 125, y + 85, sub, 'f-t2 f-mid', 'font-size:22px');
    return svg(1480, 640,
      st(0, box(60, 60, '6 CO₂', '6 carbons, from the air', 'f-card') + txt(330, 125, '+', 'f-tb') + box(370, 60, '6 RuBP', '6 × 5 = 30 carbons', 'k1s') +
        arrow(640, 115, 760, 115) + txt(700, 95, 'RuBisCO', 'f-tb f-mid', 'font-size:24px;fill:var(--accent-ink)') + txt(1040, 100, '1 · fix', 'f-tb', 'fill:var(--k1)')) +
      st(1, box(770, 60, '12 G3P', '12 × 3 = 36 carbons', 'k6s') + txt(1040, 140, '2 · reduce: 12 ATP, 12 NADPH', 'f-t2', 'fill:var(--k6)')) +
      st(2, arrow(895, 170, 895, 250) + box(770, 260, '1 glucose', '2 G3P: 6 carbons out', 'k3s')) +
      st(3, arrow(770, 140, 500, 330, 'f-ink2') + box(250, 320, '10 G3P', '30 carbons left', 'k6s') + arrow(375, 430, 375, 470) + txt(420, 470, '6 ATP', 'f-t2') +
        box(250, 480, '6 RuBP', 'back where we started', 'k1s') + txt(560, 545, '3 · regenerate', 'f-tb', 'fill:var(--k1)')) +
      st(4, card(1060, 420, 380, 160, 'f-accsoft') + txt(1250, 475, 'G3P: the same molecule', 'f-t f-mid') + txt(1250, 515, 'as in glycolysis,', 'f-t f-mid') + txt(1250, 555, 'run the other way', 'f-t f-mid')));
  };

  /* why there is O2 in the air at all */
  F.oxygen = () => svg(1480, 520,
    st(0, txt(740, 90, 'oxygen reacts with almost everything', 'f-tb f-mid') + txt(740, 140, 'iron → rust · carbon → CO₂ · silicon → quartz · hydrogen → water', 'f-t2 f-mid')) +
    st(1, `<circle cx="300" cy="320" r="100" style="fill:#c25a3a"/>` + txt(300, 470, 'Mars: its oxygen is in the rust', 'f-t f-mid') +
      `<circle cx="740" cy="320" r="100" style="fill:#d9b26a"/>` + txt(740, 470, 'Venus: CO₂, no free O₂', 'f-t f-mid')) +
    st(2, `<circle cx="1180" cy="320" r="100" style="fill:#3a7bd5"/><path d="M1120 280c30-30 70-10 90 20s-10 60-50 50-60-40-40-70z" style="fill:#4a9a4a"/>` + txt(1180, 470, 'Earth: plants keep pulling it out of CO₂', 'f-t f-mid')));

  /* 100 million years ago: flowering plants, and veins */
  F.angio = () => svg(1480, 600,
    st(0, I('flower', 60, 60, 140, 150) + I('corn', 210, 70, 120, 140) + I('tree', 340, 60, 150, 150) + txt(280, 260, 'angiosperms: ~100 million years ago', 'f-tb f-mid', 'font-size:28px') +
      txt(280, 300, 'flowers, fruits, grasses: 90% of plant species', 'f-t2 f-mid')) +
    st(1, txt(280, 400, 'more species on land than', 'f-t f-mid') + txt(280, 438, 'in the sea, for the first time', 'f-t f-mid')) +
    st(2, `<path class="f-thin" d="M560 40V560"/>` + txt(1000, 80, 'the stoma trade-off', 'f-tb f-mid') + I('leaf', 640, 110, 160, 150) + txt(880, 160, 'open: CO₂ in', 'f-t', 'fill:var(--k1)') + txt(880, 200, 'and water out', 'f-t', 'fill:var(--k2)') +
      txt(880, 260, 'water is for the light reactions; CO₂ is for the Calvin cycle', 'f-t2', 'font-size:20px')) +
    st(3, card(600, 320, 840, 230, 'k3s') + txt(1020, 370, 'angiosperms: far more veins per leaf', 'f-tb f-mid') + txt(1020, 415, 'more water in → stomata open more → more water out', 'f-t2 f-mid') +
      txt(1020, 455, 'more water in the air → rain', 'f-t2 f-mid') + txt(1020, 510, 'rainforests, savannas, prairies: none before them', 'f-tb f-mid', 'font-size:26px')));

  /* photorespiration: RuBisCO grabs O2 */
  F.photoresp = () => svg(1480, 560,
    st(0, I('leaf', 60, 80, 160, 150) + txt(140, 270, 'stomata shut: dry day', 'f-t2 f-mid') + txt(140, 310, 'CO₂ runs out, O₂ builds up', 'f-t2 f-mid')) +
    st(1, arrow(250, 160, 380, 160) + `<rect class="k1s" x="390" y="110" width="220" height="100" rx="20"/>` + txt(500, 170, 'RuBisCO', 'f-tb f-mid') + txt(500, 250, 'binds O₂ instead of CO₂', 'f-t f-mid', 'fill:var(--k2)')) +
    st(2, arrow(620, 160, 760, 160) + txt(780, 140, 'glycolate, sent off to be fixed', 'f-t') + txt(780, 185, 'through two more organelles', 'f-t2')) +
    st(3, card(700, 260, 740, 220, 'k2s') + txt(1070, 320, 'wasted: carbon (CO₂ released)', 'f-t f-mid') + txt(1070, 365, 'wasted: ATP', 'f-t f-mid') +
      txt(1070, 410, 'and ammonia to recapture: nitrogen,', 'f-t f-mid') + txt(1070, 450, 'the thing plants work hardest for', 'f-t f-mid')) +
    st(4, txt(140, 450, 'not a choice:', 'f-tb f-mid') + txt(140, 490, 'it just happens with O₂ around', 'f-t2 f-mid')));

  /* two fixes: different cells, different times */
  F.c4cam = () => svg(1480, 600,
    st(0, card(40, 40, 680, 520, 'k6s') + I('corn', 300, 60, 160, 170) + txt(380, 270, 'C4', 'f-tb f-mid', 'font-size:48px') +
      txt(380, 330, 'grab CO₂ into a 4-carbon acid (oxaloacetate)', 'f-t2 f-mid') + txt(380, 370, 'pass it to other cells for the Calvin cycle', 'f-t2 f-mid') +
      txt(380, 440, 'different cells', 'f-tb f-mid', 'fill:var(--k6)') + txt(380, 490, 'corn, sugarcane, tropical grasses', 'f-t2 f-mid')) +
    st(1, card(760, 40, 680, 520, 'k5s') + I('cactus', 1030, 60, 140, 170) + txt(1100, 270, 'CAM', 'f-tb f-mid', 'font-size:48px') +
      txt(1100, 330, 'stomata open at night: store CO₂ as acid', 'f-t2 f-mid') + txt(1100, 370, 'closed all day: run the Calvin cycle on it', 'f-t2 f-mid') +
      txt(1100, 440, 'different times', 'f-tb f-mid', 'fill:var(--k5)') + txt(1100, 490, 'cacti, pineapple, agave', 'f-t2 f-mid')));

  /* the three phases as a loop, before the carbons are counted */
  F.phases = () => {
    const b = (x, n, t, cls) => `<rect class="${cls}" x="${x}" y="70" width="300" height="110" rx="20"/>` + txt(x + 150, 118, n, 'f-tb f-mid') + txt(x + 150, 156, t, 'f-t2 f-mid');
    return svg(1480, 340,
      txt(190, 55, 'CO₂ in', 'f-t f-mid', 'fill:var(--k1)') + b(140, 'fix', 'RuBisCO', 'k1s') + arrow(450, 125, 570, 125) +
      txt(740, 55, 'ATP, NADPH in', 'f-t f-mid', 'fill:var(--k2)') + b(590, 'reduce', 'makes G3P', 'k6s') + arrow(900, 125, 1020, 125) +
      txt(1190, 55, 'ATP in', 'f-t f-mid', 'fill:var(--k2)') + b(1040, 'regenerate', 'RuBP again', 'k3s') +
      `<path class="f-ink2" style="fill:none;stroke-width:4" d="M1190 185V290H290V196"/>` + arrow(290, 220, 290, 192, 'f-ink2') + arrow(740, 185, 740, 240, 'f-ink k3l') + txt(770, 232, 'sugar out', 'f-t', 'fill:var(--k3)'));
  };

  /* one water out for every link */
  F.starch = () => svg(1480, 300,
    [0, 1, 2, 3, 4, 5].map((k) => { const x = 160 + k * 200; return `<polygon class="k6s" points="${[0, 1, 2, 3, 4, 5].map((j) => (x + 58 * Math.cos(j * Math.PI / 3)).toFixed(1) + ',' + (110 + 58 * Math.sin(j * Math.PI / 3)).toFixed(1)).join(' ')}"/>` + txt(x, 119, 'glucose', 'f-t2 f-mid', 'font-size:20px') +
      (k ? `<path class="f-ink" style="stroke-width:5" d="M${x - 142} 110h84"/><circle cx="${x - 100}" cy="110" r="17" style="fill:var(--board)"/>` + txt(x - 100, 119, 'O', 'f-t f-mid', 'fill:var(--c-o)') + arrow(x - 100, 150, x - 100, 205, 'f-ink k1l') + txt(x - 100, 238, 'H₂O', 'f-t2 f-mid', 'fill:var(--k1)') : ''); }).join(''));
})();
