/* Lecture 17 figures: enzymes and body temperature, the other fuels, nitrogen, fat's density, other final acceptors,
 * banded iron, fermentation, plants turning air into sugar, productivity, and the spectrum. BioCartoon icons (D.ico). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const box = (x, y, w, t, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="64" rx="14"/>` + txt(x + w / 2, y + 42, t, 'f-t f-mid');

  /* each body has its own best temperature */
  F.temps = () => {
    const curve = (x0, w, peak, wid, cls) => { let d = ''; for (let k = 0; k <= 60; k++) { const t = k / 60, x = x0 + t * w, y = 420 - 260 * Math.exp(-Math.pow((t - peak) / wid, 2)); d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } return `<path class="f-ink ${cls}" style="stroke-width:5;fill:none" d="${d}"/>`; };
    return svg(1480, 560,
      `<path class="f-ink2" d="M100 120V420H900"/>` + txt(110, 110, 'how fast', 'f-t2') + txt(900, 460, 'body temperature →', 'f-t2 f-end') +
      st(0, curve(100, 800, 0.78, 0.06, 'k2l') + I('man', 680, 160, 60, 110) + txt(720, 150, 'you: fast, narrow', 'f-t2 f-mid', 'fill:var(--k2)')) +
      st(1, curve(100, 800, 0.35, 0.18, 'k3l') + I('salamander', 270, 300, 120, 80) + txt(330, 150, 'a salamander: best near 15 °C', 'f-t2 f-mid', 'fill:var(--k3)')) +
      st(2, I('gecko', 1000, 100, 160, 120) + I('sun', 1250, 60, 100, 100) + txt(1150, 260, 'basking: warming up to its best', 'f-t2 f-mid') +
        I('frog', 990, 330, 120, 80) + txt(1180, 360, 'cold morning: easy to catch', 'f-t2') + txt(1180, 400, 'warm afternoon: gone', 'f-t2')) +
      st(3, txt(500, 520, 'hotter is not always faster', 'f-tb f-mid')));
  };

  /* where the other fuels join */
  F.fuels = () => svg(1480, 640,
    box(560, 40, 300, 'glycolysis') + arrow(710, 104, 710, 160) + box(560, 160, 300, 'pyruvate') + arrow(710, 224, 710, 280) + box(560, 280, 300, 'acetyl CoA') + arrow(710, 344, 710, 400) +
      box(560, 400, 300, 'citric acid cycle') + arrow(710, 464, 710, 520) + box(560, 520, 300, 'electron chain') +
    st(0, I('bread-loaf', 220, 20, 120, 100) + txt(280, 150, 'carbohydrates', 'f-t f-mid') + arrow(360, 72, 550, 72, 'f-ink k6l')) +
    st(1, I('protein', 70, 230, 120, 120) + txt(130, 380, 'proteins', 'f-t f-mid') + txt(250, 215, '− NH₂', 'f-tb', 'fill:var(--k2)') +
      arrow(240, 270, 550, 192, 'f-ink k3l') + arrow(240, 290, 550, 312, 'f-ink k3l') + arrow(240, 310, 550, 432, 'f-ink k3l') + txt(130, 420, 'skip glycolysis', 'f-t2 f-mid')) +
    st(2, I('adipocyte', 1170, 200, 120, 120) + txt(1230, 350, 'fats', 'f-t f-mid') + arrow(1150, 230, 870, 72, 'f-ink k4l') + txt(1010, 120, 'glycerol → G3P', 'f-t2', 'fill:var(--k4)') +
      arrow(1150, 280, 870, 312, 'f-ink k4l') + txt(915, 350, 'fatty acids → acetyl', 'f-t2', 'fill:var(--k4)')) +
    st(3, card(40, 470, 480, 140, 'k2s') + txt(280, 525, 'the price of protein: NH₃', 'f-tb f-mid', 'fill:var(--k2)') + txt(280, 570, 'toxic → urea (mammals), uric acid (birds, reptiles)', 'f-t2 f-mid', 'font-size:20px')));

  /* nitrogen: everywhere, and hard to get */
  F.nitrogen = () => svg(1480, 560,
    st(0, txt(200, 160, 'N≡N', 'f-tb f-mid', 'font-size:88px') + txt(200, 220, '78% of the air', 'f-t2 f-mid') + txt(200, 255, 'a triple bond: hard to break', 'f-t2 f-mid')) +
    st(1, arrow(330, 140, 450, 140) + I('e-coli', 460, 90, 180, 70) + txt(550, 210, 'some bacteria fix it', 'f-t2 f-mid') + arrow(650, 140, 770, 140) + I('tree', 780, 60, 160, 160) + txt(860, 250, 'plants take it up', 'f-t2 f-mid') +
      arrow(950, 140, 1070, 140) + I('man', 1080, 50, 100, 190) + txt(1130, 270, 'animals: nitrogen thieves', 'f-t2 f-mid', 'fill:var(--k2)')) +
    st(2, card(200, 340, 1080, 150, 'f-accsoft') + txt(740, 400, 'Haber–Bosch (1910s): fertilizer from the air', 'f-tb f-mid') + txt(740, 445, 'about half the nitrogen in people today came through it', 'f-t2 f-mid')));

  /* fat packs more */
  F.density = () => {
    const bar = (y, v, t, cls) => `<rect class="${cls}" x="420" y="${y}" width="${v * 16}" height="70" rx="10"/>` + txt(400, y + 46, t, 'f-t f-end') + txt(440 + v * 16, y + 46, `up to ${v} ATP`, 'f-tb');
    return svg(1480, 420, st(0, bar(80, 38, 'glucose (6 C)', 'k6s')) + st(1, bar(200, 44, 'a 6-carbon fatty acid', 'k4s') + txt(420, 340, 'lots of H, little O: more to burn', 'f-t2')) +
      st(2, txt(420, 390, 'so: store energy as fat', 'f-tb')));
  };

  /* the last stop doesn't have to be oxygen */
  F.acceptors = () => {
    const r = (y, i, a, b, cls) => st(i, txt(200, y, a, 'f-tb', `fill:var(--${cls})`) + arrow(460, y - 12, 600, y - 12) + txt(640, y, b, 'f-tb', `fill:var(--${cls})`));
    return svg(1480, 560,
      txt(200, 60, 'the chain\'s last acceptor', 'f-t2') + `<path class="f-thin" d="M180 80H1300"/>` +
      r(150, 0, 'O₂', 'H₂O', 'k1') + st(0, txt(900, 150, 'aerobic', 'f-t')) +
      r(250, 1, 'NO₃⁻ (nitrate)', 'N₂', 'k3') + r(330, 1, 'SO₄²⁻ (sulfate)', 'H₂S', 'k5') + st(1, txt(900, 290, 'anaerobic respiration', 'f-t')) +
      st(2, card(180, 400, 1120, 120, 'k2s') + txt(740, 450, 'with O₂ around, oxygen takes the electrons first', 'f-tb f-mid') + txt(740, 495, 'for an organism that can only do this, oxygen is poison', 'f-t2 f-mid')));
  };

  /* banded iron: rust when there is oxygen */
  F.bif = () => {
    let bands = '';
    const pat = [0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1];
    pat.forEach((b, k) => { bands += `<rect x="80" y="${80 + k * 22}" width="520" height="22" style="fill:${b ? '#a33b2a' : '#2d2d2f'}"/>`; });
    return svg(1480, 560,
      st(0, `<g transform="rotate(-4 340 280)">${bands}</g>` + txt(340, 520, 'banded iron (drawn)', 'f-t2 f-mid')) +
      st(1, txt(700, 150, 'red: iron rusted by oxygen', 'f-tb', 'fill:#c0503a') + txt(700, 200, 'dark: iron with no oxygen to rust it', 'f-tb')) +
      st(2, txt(700, 290, 'early photosynthesis: oxygen as a waste product', 'f-t') + txt(700, 335, 'early life ran without it; oxygen poisoned it', 'f-t')) +
      st(3, card(680, 390, 760, 130, 'f-accsoft') + txt(1060, 445, 'aerobic respiration: the poison', 'f-tb f-mid') + txt(1060, 490, 'becomes the last acceptor', 'f-tb f-mid')));
  };

  /* fermentation: keep glycolysis going, throw away the NADH */
  F.ferment = () => svg(1480, 640,
    st(0, I('glucose', 60, 60, 120, 120) + arrow(200, 120, 330, 120) + txt(350, 135, '2 pyruvate', 'f-tb') + txt(350, 180, '+ 2 ATP, 2 NADH', 'f-t2')) +
    st(1, arrow(580, 110, 760, 60, 'f-ink k3l') + txt(780, 70, 'with O₂: cycle and chain, up to 38 ATP', 'f-t', 'fill:var(--k3)')) +
    st(2, arrow(580, 140, 760, 220, 'f-ink k2l') + txt(780, 230, 'without O₂: pyruvate has to go', 'f-t', 'fill:var(--k2)') +
      I('skeletal-muscle-fiber', 780, 270, 160, 90) + txt(960, 320, 'us: → lactate', 'f-tb') + I('budding-yeast', 780, 380, 120, 100) + txt(960, 440, 'yeast: → ethanol + CO₂', 'f-tb')) +
    st(3, txt(80, 300, 'why bother?', 'f-tb') + txt(80, 345, 'pyruvate piling up stalls glycolysis', 'f-t2') + txt(80, 385, 'NADH → NAD⁺ keeps it running', 'f-t2')) +
    st(4, card(80, 520, 1320, 90, 'f-accsoft') + txt(740, 575, 'an NADH worth 3 ATP, pawned for nothing, to make rent: 2 ATP instead of up to 38', 'f-t f-mid')));

  /* plants: air into sugar with star energy; animals: sugar back into air */
  F.airSugar = () => svg(1480, 560,
    st(0, I('sun', 60, 40, 140, 140) + arrow(200, 150, 300, 220, 'f-ink k6l') + I('tree', 300, 160, 260, 280) + txt(135, 300, 'CO₂ + H₂O', 'f-tb', 'fill:var(--k1)') + arrow(200, 322, 320, 322, 'f-ink k1l') +
      txt(430, 480, 'air into sugar, with star energy', 'f-tb f-mid') + txt(620, 260, 'O₂ out', 'f-t2', 'fill:var(--k3)')) +
    st(1, `<path class="f-thin" d="M760 40V520"/>` + I('man', 860, 120, 140, 300) + txt(1060, 230, 'sugar back into air', 'f-tb') + txt(1060, 275, 'every breath out: CO₂', 'f-t2') +
      txt(1060, 315, 'that was you', 'f-t2')) +
    st(2, txt(1060, 420, 'your carbon was CO₂', 'f-tb', 'fill:var(--accent-ink)') + txt(1060, 460, 'until a plant caught it', 'f-tb', 'fill:var(--accent-ink)')));

  /* productivity: where the energy comes in */
  F.npp = () => {
    const bar = (y, v, t, ic) => I(ic, 40, y - 10, 80, 80) + `<rect class="k3s" x="400" y="${y}" width="${v * 0.42}" height="60" rx="10"/>` + txt(380, y + 40, t, 'f-t f-end') + txt(420 + v * 0.42, y + 40, `~${v.toLocaleString()}`, 'f-tb');
    return svg(1480, 520, txt(400, 60, 'net primary productivity, g of plant per m² per year (rough averages)', 'f-t2') +
      st(0, bar(100, 2200, 'tropical rainforest', 'tree')) + st(1, bar(220, 1200, 'temperate forest', 'evergreen-tree')) + st(2, bar(340, 90, 'desert', 'cactus')) +
      st(3, txt(400, 480, 'more plants caught more sun: more animals, more kinds', 'f-tb')));
  };

  /* the spectrum: what reaches the ground is what eyes and leaves use */
  F.spectrum = () => {
    const names = ['gamma', 'X-ray', 'UV', '', 'infrared', 'microwave', 'radio'];
    let vis = ''; ['#7b3fbf', '#3a5fd1', '#2a9bd1', '#2f9e4a', '#e0c22a', '#e8892a', '#d43a2a'].forEach((c, k) => { vis += `<rect x="${(680 + k * 200 / 7).toFixed(1)}" y="200" width="${(200 / 7 + 0.5).toFixed(1)}" height="90" style="fill:${c}"/>`; });
    return svg(1480, 560,
      st(0, names.map((n, k) => (n ? `<rect x="${80 + k * 200}" y="200" width="200" height="90" style="fill:var(--board-2);stroke:var(--rule)"/>` + txt(180 + k * 200, 255, n, 'f-t2 f-mid') : '')).join('') + vis +
        txt(780, 330, 'visible', 'f-tb f-mid') + arrow(1380, 150, 100, 150, 'f-ink2') + txt(100, 130, 'more energy', 'f-t2') + txt(1380, 130, 'longer waves', 'f-t2 f-end')) +
      st(1, txt(740, 420, 'the light that gets through the air in abundance', 'f-t f-mid') + txt(740, 465, 'is what eyes evolved to see, and leaves to catch', 'f-t f-mid')) +
      st(2, txt(740, 520, 'all of it does some damage: why skin is covered in dead keratin', 'f-t2 f-mid')));
  };
})();
