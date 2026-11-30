/* Lecture 13 figures: the bakery he talks through, the same bakery as a cell, the penguin and the open system, the
 * prefixes with his mnemonics, the ball on the steps, ATP paying for sucrose, and the equilibrium he writes out.
 * Pictures are BioCartoon icons (D.ico; credit added by svg()). Words on a figure are labels, not his sentences. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const hl = (s, col) => `<tspan style="fill:var(--${col || 'accent-ink'})">${s}</tspan>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;

  /* the unit: what work is, then using energy, then storing it */
  F.unit = () => {
    const box = (x, t, sub, ic) => card(x, 130, 400, 300, 'f-card') + (ic ? I(ic, x + 120, 160, 160, 120) : '') + txt(x + 200, 340, t, 'f-tb f-mid') + txt(x + 200, 385, sub, 'f-t2 f-mid');
    return svg(1480, 520,
      box(40, 'How work gets done', 'chapter 6: general rules', 'gear') + arrow(450, 280, 530, 280) +
      box(540, 'Using energy', 'chapter 7: respiration', 'mitochondrion') + arrow(950, 280, 1030, 280) +
      box(1040, 'Storing energy', 'chapter 8: photosynthesis', 'chloroplast'));
  };

  /* the bakery, as the room builds it: where the money goes */
  F.bakery = () => {
    const spend = (y, ic, t, sub) => I(ic, 820, y - 50, 90, 80) + txt(930, y, t, 'f-t') + (sub ? txt(930, y + 34, sub, 'f-t2') : '');
    return svg(1480, 660,
      st(0, I('shopping-cart', 40, 60, 120, 100) + txt(100, 200, 'ingredients', 'f-t2 f-mid') + arrow(170, 110, 240, 110) +
        I('oven', 250, 50, 120, 120) + txt(310, 200, 'bake', 'f-t2 f-mid') + arrow(380, 110, 450, 110) +
        I('cookie', 460, 50, 120, 120) + txt(520, 200, 'sell', 'f-t2 f-mid') + arrow(590, 110, 650, 110) + txt(690, 128, '$', 'f-tb f-mid', 'font-size:72px;fill:var(--k3)') +
        `<path class="f-ink2" style="fill:none" d="M690 160V250H100V170"/>` + arrow(100, 200, 100, 172, 'f-ink2') + txt(400, 238, 'more ingredients', 'f-t2 f-mid')) +
      st(1, spend(150, 'toolbox', 'bills, repairs', 'keep the building running')) +
      st(2, spend(290, 'chef', 'workers')) +
      st(3, spend(410, 'house', 'save, or open a second bakery')) +
      st(4, spend(540, 'trash-can', 'lost', 'card fees, taxes: gone, for this bakery')) +
      st(5, `<path class="f-ink k1l" style="stroke-width:5;fill:none" d="M800 100h-20v240h20"/>` + txt(765, 228, 'maintain', 'f-tb f-end', 'fill:var(--k1);font-size:28px') +
        `<path class="f-ink k3l" style="stroke-width:5;fill:none" d="M800 370h-20v70h20"/>` + txt(765, 414, 'grow', 'f-tb f-end', 'fill:var(--k3);font-size:28px') +
        txt(765, 548, 'entropy', 'f-tb f-end', 'fill:var(--k2);font-size:28px')) +
      st(6, card(40, 300, 560, 160, 'f-accsoft') + txt(320, 365, 'earn exactly what you spend:', 'f-t f-mid') + txt(320, 420, 'out of business', 'f-tb f-mid')));
  };

  /* work stored as cookies; cookies sold for money; money pays the bills */
  F.value = () => svg(1480, 520,
    st(0, I('chef', 40, 120, 160, 220) + txt(120, 400, 'work', 'f-tb f-mid') + arrow(220, 230, 320, 230)) +
    st(1, I('cookie', 340, 130, 200, 200) + txt(440, 400, 'cookies', 'f-tb f-mid') + txt(440, 440, 'value, stored', 'f-t2 f-mid')) +
    st(2, arrow(560, 230, 1180, 230, 'f-ink2') + I('house', 1200, 120, 200, 200) + txt(1300, 400, 'the mortgage', 'f-t2 f-mid') + `<path class="f-ink k2l" style="stroke-width:8" d="M820 170l120 120M940 170l-120 120"/>`, 3) +
    st(3, arrow(560, 230, 680, 230) + txt(620, 210, 'sell', 'f-t2 f-mid') +
      txt(790, 270, '$', 'f-tb f-mid', 'font-size:140px;fill:var(--k3)') + txt(790, 400, 'money', 'f-tb f-mid') + txt(790, 440, 'value you can use', 'f-t2 f-mid') +
      arrow(900, 230, 1020, 230) + I('toolbox', 1040, 140, 160, 150) + I('house', 1240, 130, 170, 170) + txt(1220, 400, 'bills', 'f-tb f-mid')));

  /* the bakery and the cell, side by side */
  F.cellBakery = () => {
    const row = (y, i, a, aic, b, bic, word, cls) => st(i, I(aic, 60, y - 50, 80, 70) + txt(160, y, a, 'f-t') + arrow(560, y - 10, 640, y - 10) +
      (bic ? I(bic, 660, y - 50, 80, 70) : '') + txt(760, y, b, 'f-t') + (word ? txt(1460, y, word, 'f-tb f-end', `fill:var(--${cls})`) : ''));
    return svg(1480, 600,
      txt(160, 50, 'bakery', 'f-t2') + txt(760, 50, 'cell', 'f-t2') + `<path class="f-thin" d="M40 80H1460"/>` +
      row(160, 0, 'buy ingredients', 'shopping-cart', 'eat molecules', 'hamburger') +
      row(290, 1, 'bake cookies: store value', 'oven', 'build big molecules: store energy in bonds', 'glucose', 'endergonic', 'k1') +
      row(420, 2, 'sell cookies', 'cookie', 'break bonds', 'sucrose', 'exergonic', 'k2') +
      row(550, 3, 'money', 'toolbox', 'ATP', 'atp'));
  };

  /* coupling: release more than you store */
  F.couple = () => svg(1480, 520,
    st(0, `<rect class="k2s" x="100" y="100" width="500" height="100" rx="14"/>` + txt(350, 165, 'break: 10 released', 'f-tb f-mid')) +
    st(1, `<rect class="k1s" x="100" y="250" width="400" height="100" rx="14"/>` + txt(300, 315, 'build: 8 stored', 'f-tb f-mid') +
      `<rect class="k3s" x="500" y="250" width="100" height="100" rx="14"/>` + txt(550, 315, '2', 'f-tb f-mid') + txt(650, 315, 'left over: some always lost', 'f-t')) +
    st(2, txt(100, 450, `free energy: ${hl('free')} means available`, 'f-tb') + txt(1000, 160, 'ΔG < 0', 'f-tb', 'font-size:64px;fill:var(--k3)') + txt(1000, 210, 'available: it goes', 'f-t2') +
      txt(1000, 330, 'ΔG > 0', 'f-tb', 'font-size:64px;fill:var(--k2)') + txt(1000, 380, 'it won\'t, on its own', 'f-t2')));

  /* the penguin: some of every push is lost; then the open systems */
  F.openSystem = () => svg(1480, 600,
    st(0, `<path class="f-board2" d="M40 300H700v14H40z"/>` + I('penguin-toboggan', 200, 140, 300, 170) + arrow(520, 230, 650, 230, 'f-ink k3l') + txt(585, 210, 'motion', 'f-t2 f-mid', 'fill:var(--k3)') +
      [120, 170, 220].map((x) => `<path class="f-ink k2l" style="stroke-width:4" d="M${x} 330l-24 22"/>`).join('') + txt(170, 390, 'friction: lost as heat', 'f-t2 f-mid', 'fill:var(--k2)')) +
    st(1, `<path class="f-thin" d="M740 40V580"/>` + I('man', 800, 110, 120, 220) + I('hamburger', 920, 130, 120, 100) + txt(920, 400, 'you: food in', 'f-t f-mid')) +
    st(2, I('sun', 1180, 40, 120, 120) + arrow(1240, 170, 1240, 220, 'f-ink k6l') + I('houseplant', 1170, 220, 140, 150) + txt(1240, 400, 'plants: sunlight in', 'f-t f-mid')) +
    st(3, `<path class="f-ink2" style="fill:none" d="M1170 300C1080 300 1060 220 1010 210"/>` + arrow(1030, 212, 1004, 208, 'f-ink2') + txt(1090, 480, 'animals eat plants: we eat the sun', 'f-tb f-mid', 'font-size:30px')));

  /* the prefixes, with his mnemonics */
  F.prefixes = () => {
    const w = (y, a, b, gloss) => txt(80, y, `${hl(a)}·${b}`, 'f-tb', 'font-size:56px') + txt(80, y + 46, gloss, 'f-t2');
    return svg(1480, 640,
      st(0, w(90, 'meta', 'bolism', 'after · throw: the changed state')) +
      st(1, w(260, 'cata', 'bolism', 'down · throw: tear down. starch → glucose (hydrolysis)') + I('cat', 1060, 180, 150, 140) + txt(1270, 270, 'cats tear things up', 'f-t2')) +
      st(2, w(430, 'ana', 'bolism', 'up · throw: build up. amino acids → protein (dehydration)') + I('weightlifter', 1060, 350, 150, 160) + txt(1270, 440, 'anabolic steroids', 'f-t2') + txt(1270, 474, 'build muscle', 'f-t2')) +
      st(3, txt(80, 600, `metabolism = catabolism + anabolism`, 'f-tb', 'fill:var(--accent-ink)')));
  };

  /* G = H − TS, with the bakery labels */
  F.gibbs = () => svg(1480, 560,
    st(0, txt(740, 140, 'G = H − TS', 'f-tb f-mid', 'font-size:96px')) +
    st(1, txt(560, 250, 'H: enthalpy', 'f-tb f-mid', 'fill:var(--k1)') + txt(560, 295, 'energy stored in bonds', 'f-t2 f-mid') + I('cookie', 500, 320, 120, 110) + txt(560, 470, 'cookies on the shelf', 'f-t2 f-mid')) +
    st(2, txt(980, 250, 'S: entropy', 'f-tb f-mid', 'fill:var(--k2)') + txt(980, 295, 'spread out, unusable', 'f-t2 f-mid') + I('trash-can', 930, 320, 100, 110) + txt(980, 470, 'lost', 'f-t2 f-mid')) +
    st(3, card(400, 490, 680, 64, 'f-accsoft') + txt(740, 534, 'ΔG negative: energy available', 'f-tb f-mid', 'font-size:30px')));

  /* a ball at the top of the steps; carry it back up; a magnet inside makes a little generator */
  F.steps = () => {
    let p = 'M80 520';
    for (let k = 0; k < 6; k++) p += `h110v-60`;
    p += 'h120V560H80z';
    const ball = (x, y, cls) => `<circle class="${cls || 'k4s'}" cx="${x}" cy="${y}" r="34"/>`;
    return svg(1480, 600,
      `<path class="f-board2" d="${p}" style="stroke:var(--ink-2);stroke-width:3"/>` +
      st(0, ball(800, 126) + `<path class="f-ink k3l" style="stroke-width:4;stroke-dasharray:10 10;fill:none" d="M760 140C600 140 300 300 160 480"/>` + arrow(190, 450, 150, 490, 'f-ink k3l') +
        txt(1000, 140, 'exergonic: rolls down on its own', 'f-tb', 'fill:var(--k3);font-size:30px') + txt(1000, 180, 'spontaneous, but maybe slow', 'f-t2')) +
      st(1, ball(130, 486, 'k1s') + `<path class="f-ink k1l" style="stroke-width:4;fill:none" d="M180 470C350 380 560 230 740 170"/>` + arrow(700, 186, 744, 168, 'f-ink k1l') +
        txt(1000, 300, 'endergonic: carry it up', 'f-tb', 'fill:var(--k1);font-size:30px') + txt(1000, 340, 'needs energy in', 'f-t2')) +
      st(2, I('magnet', 1000, 400, 90, 80) + txt(1110, 450, 'a magnet in the ball: a generator', 'f-t2')) +
      st(3, txt(1000, 540, `cells: ${hl('protons')} across a membrane`, 'f-t')));
  };

  /* ATP, the cash: one phosphate off, energy out */
  F.atp = () => svg(1480, 520,
    st(0, I('atp', 60, 60, 420, 260) + txt(270, 360, 'ATP: adenosine triphosphate', 'f-tb f-mid', 'font-size:30px')) +
    st(1, txt(560, 200, '+ H₂O', 'f-tb', 'fill:var(--water)') + arrow(700, 190, 800, 190) + I('adp', 820, 60, 320, 260) + txt(1160, 210, '+', 'f-tb') + I('phosphate', 1200, 140, 110, 110) +
      txt(980, 360, 'ADP', 'f-tb f-mid') + txt(1255, 300, 'Pᵢ', 'f-tb f-mid')) +
    st(2, card(560, 400, 860, 90, 'k3s') + txt(990, 458, 'ΔG = −30.5 kJ/mol: energy available', 'f-tb f-mid')));

  /* glucose + fructose cost 27; ATP pays 30.5; through glucose-phosphate, net −3.5 */
  F.sucrose = () => {
    const G = (x, y) => I('glucose', x, y, 90, 90), Fr = (x, y) => I('fructose', x, y, 90, 90), P = (x, y) => I('phosphate', x, y, 56, 56);
    return svg(1480, 640,
      st(0, G(60, 40) + txt(170, 100, '+', 'f-tb') + Fr(200, 40) + arrow(310, 85, 420, 85) + I('sucrose', 430, 30, 160, 110) + txt(620, 100, '+ H₂O', 'f-t') + txt(800, 100, 'ΔG = +27', 'f-tb', 'fill:var(--k2)') + txt(1010, 100, 'endergonic: won\'t happen', 'f-t2')) +
      st(1, txt(60, 220, 'ATP', 'f-tb') + arrow(150, 210, 260, 210) + txt(280, 220, 'ADP + Pᵢ', 'f-tb') + txt(800, 220, 'ΔG = −30.5', 'f-tb', 'fill:var(--k3)') + txt(1010, 220, 'exergonic', 'f-t2')) +
      st(2, `<path class="f-thin" d="M40 270H1440"/>` + G(60, 300) + txt(170, 360, '+ ATP', 'f-t') + arrow(260, 345, 360, 345) + G(380, 300) + P(470, 290) + txt(550, 360, '+ ADP', 'f-t') + txt(800, 360, 'glucose-phosphate: the go-between', 'f-t2')) +
      st(3, G(380, 430) + P(470, 420) + txt(550, 490, '+', 'f-tb') + Fr(580, 430) + arrow(690, 475, 790, 475) + I('sucrose', 800, 420, 160, 110) + txt(980, 490, '+ Pᵢ', 'f-t')) +
      st(4, card(560, 540, 880, 66, 'f-accsoft') + txt(1000, 585, '−30.5 + 27 = −3.5: net, it goes', 'f-tb f-mid')));
  };

  /* how fast ATP turns over */
  F.flux = () => {
    const stat = (x, big, small) => txt(x, 230, big, 'f-tb f-mid', 'font-size:64px') + txt(x, 290, small, 'f-t2 f-mid');
    return svg(1480, 520,
      st(0, stat(250, '10 : 1', 'ATP to ADP in a cell') + I('atp', 130, 340, 240, 140)) +
      st(1, stat(740, '~45 kg', 'ATP used per day (about 100 lb)')) +
      st(2, stat(1230, '< 0.25 kg', 'ATP in you at any moment')) +
      st(3, card(560, 380, 880, 110, 'f-accsoft') + txt(1000, 448, 'each ATP rebuilt hundreds of times a day', 'f-tb f-mid', 'font-size:32px')));
  };

  /* lime and CO2 back and forth; let the CO2 out and it can't come back */
  F.equil = () => svg(1480, 560,
    st(0, txt(740, 120, 'CaCO₃ ⇌ CaO + CO₂', 'f-tb f-mid', 'font-size:64px') + txt(740, 175, 'limestone · lime · carbon dioxide', 'f-t2 f-mid')) +
    st(1, card(120, 230, 560, 280) + txt(400, 290, 'closed', 'f-tb f-mid') + txt(400, 380, '⇄', 'f-tb f-mid', 'font-size:96px') + txt(400, 470, 'back and forth, always', 'f-t2 f-mid')) +
    st(2, `<rect class="f-card" x="800" y="230" width="560" height="280" rx="18" style="stroke-dasharray:14 10"/>` + txt(1080, 290, 'open', 'f-tb f-mid') +
      txt(1080, 380, '→', 'f-tb f-mid', 'font-size:96px') + arrow(1250, 260, 1340, 170, 'f-ink k5l') + txt(1350, 160, 'CO₂ escapes', 'f-t2', 'fill:var(--k5)')) +
    st(3, txt(740, 545, 'at equilibrium: still moving, just balanced', 'f-tb f-mid', 'font-size:30px')));
})();
