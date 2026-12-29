/* Lecture 14 figures: electron carriers, the energy hill and what an enzyme does to it, his reusable-tool comparison,
 * the enzyme cycle, specificity, a cofactor plugging in, working conditions, pathways, allosteric control and
 * feedback, the cAMP-dependent kinase, and the three kinds of inhibition. Pictures are BioCartoon icons (D.ico). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;

  /* an enzyme: a rounded body with a notch on top (the active site) and, optionally, a second site on its side.
   * o.closed: the notch pinched shut (allosteric inhibitor bound); o.gap: a missing piece (no cofactor yet) */
  const enzyme = (x, y, o) => {
    o = o || {};
    const notch = o.closed ? 'l56 0l5 34l18 0l5 -34l56 0' : 'l34 0l0 46l72 0l0 -46l34 0';
    let g = `<path class="k1s" style="stroke-width:4" d="M${x - 110} ${y}q0 -40 40 -40${notch}q40 0 40 40v90q0 40 -40 40h-140q-40 0 -40 -40z"/>`;
    if (o.side) g += `<path class="f-board2" style="stroke:var(--k1);stroke-width:4" d="M${x + 110} ${y + 30}h-26v40h26"/>`;
    if (o.gap) g += `<rect x="${x - 34}" y="${y + 60}" width="68" height="40" rx="8" style="fill:var(--board);stroke:var(--k1);stroke-width:3;stroke-dasharray:8 6"/>`;
    return g;
  };
  const substrate = (x, y, cls) => `<rect class="${cls || 'k6s'}" x="${x - 34}" y="${y}" width="68" height="44" rx="6"/>`;

  /* electrons carried: something gives them up (oxidized), NAD+ takes them (reduced) */
  F.carriers = () => svg(1480, 600,
    st(0, I('glucose', 60, 120, 160, 160) + txt(140, 320, 'gives up electrons', 'f-t2 f-mid') + txt(140, 356, 'oxidized: loses energy', 'f-t f-mid', 'fill:var(--k2)')) +
    st(1, arrow(250, 200, 480, 200, 'f-ink k6l') + txt(365, 180, '2 e⁻ + H⁺', 'f-tb f-mid', 'fill:var(--k6)') + txt(560, 215, 'NAD⁺', 'f-tb f-mid', 'font-size:44px') + arrow(650, 200, 760, 200) +
      I('nadh', 780, 140, 260, 120) + txt(910, 320, 'takes them', 'f-t2 f-mid') + txt(910, 356, 'reduced: gains energy', 'f-t f-mid', 'fill:var(--k3)')) +
    st(2, `<path class="f-thin" d="M40 420H1440"/>` + txt(60, 480, 'the other carriers:', 'f-t2') +
      txt(60, 540, 'NADP⁺ / NADPH', 'f-tb') + txt(420, 540, 'FAD / FADH₂', 'f-tb') + txt(740, 540, 'cytochromes', 'f-tb') + txt(960, 540, '(proteins holding iron)', 'f-t2')));

  /* the energy hill: reactants up top, products below, a hump first; an enzyme lowers the hump */
  F.hill = (o) => {
    o = o || {};
    const base = 'M120 220C260 220 300 220 360 220C470 220 520 70 600 70C690 70 720 440 860 440C1000 440 1200 440 1360 440';
    const low = 'M360 220C460 220 520 175 600 175C690 175 720 440 860 440';
    return svg(1480, 560,
      `<path class="f-ink2" d="M100 40V520H1400"/>` + txt(110, 40, 'energy', 'f-t2') + txt(1400, 552, 'reaction goes this way', 'f-t2 f-end') +
      st(0, `<path class="f-ink" style="stroke-width:5;fill:none" d="${base}"/>` + txt(220, 200, 'reactants', 'f-t f-mid') + txt(1180, 420, 'products', 'f-t f-mid') +
        `<path class="f-ink k3l" style="stroke-width:3;stroke-dasharray:8 8" d="M1260 220V440"/>` + arrow(1260, 380, 1260, 434, 'f-ink k3l') + txt(1275, 330, 'energy out', 'f-t2', 'fill:var(--k3)') +
        `<path class="f-thin" d="M360 220H1290"/>`) +
      st(1, `<path class="f-ink k2l" style="stroke-width:4" d="M600 220V78"/>` + arrow(600, 120, 600, 76, 'f-ink k2l') + txt(750, 130, 'activation energy', 'f-tb', 'fill:var(--k2)')) +
      (o.enz ? st(2, `<path class="f-ink k3l" style="stroke-width:6;fill:none;stroke-dasharray:14 10" d="${low}"/>` + txt(830, 268, 'with an enzyme: a lower hump', 'f-t', 'fill:var(--k3)') +
        txt(830, 306, 'same start, same finish', 'f-t2'))
        : st(2, `<circle class="k4s" cx="${380}" cy="${190}" r="28"/>` + arrow(330, 190, 360, 190, 'f-ink2') + txt(250, 140, 'a push to get going', 'f-t2 f-mid'))));
  };

  /* his comparisons: lighter fluid burns up with the log; a tool lowers the work and is still there after */
  F.tools = () => svg(1480, 560,
    st(0, card(40, 60, 660, 440) + I('bottle', 120, 110, 120, 200) + I('candle', 300, 120, 160, 190) + txt(370, 380, 'lighter fluid: helps the log light', 'f-t f-mid') +
      txt(370, 425, 'and burns up with it', 'f-t f-mid', 'fill:var(--k2)')) +
    st(1, card(780, 60, 660, 440, 'k3s') + I('screwdriver', 890, 110, 180, 200) + txt(1110, 380, 'a screwdriver: less work to turn the screw', 'f-t f-mid') +
      txt(1110, 425, 'and it\'s still in your hand after', 'f-t f-mid', 'fill:var(--k3)')) +
    st(2, txt(1110, 470, 'an enzyme is the tool', 'f-tb f-mid')));

  /* the cycle: bind, strain, release, ready again */
  F.cycle = () => {
    const panel = (x, k, inner, lab) => st(k, inner + txt(x, 470, lab, 'f-t f-mid'));
    return svg(1480, 520,
      panel(170, 0, enzyme(170, 300) + substrate(170, 120) + arrow(170, 175, 170, 245, 'f-ink2'), 'substrate, active site') +
      panel(530, 1, arrow(310, 340, 380, 340) + enzyme(530, 300) + `<rect class="k6s" x="496" y="262" width="68" height="44" rx="6"/><path class="f-ink k2l" style="stroke-width:4" d="M530 262v44"/>`, 'bound: the bond strained') +
      panel(890, 2, arrow(670, 340, 740, 340) + enzyme(890, 300) + `<rect class="k6s" x="800" y="150" width="32" height="44" rx="6"/><rect class="k6s" x="950" y="140" width="32" height="44" rx="6"/>`, 'products let go') +
      panel(1250, 3, arrow(1030, 340, 1100, 340) + enzyme(1250, 300) + substrate(1250, 120), 'unchanged: next one') +
      st(3, txt(740, 60, 'catalase: 40 million H₂O₂ a second, one enzyme', 'f-tb f-mid', 'fill:var(--accent-ink)')));
  };

  /* one shape, one substrate */
  F.specific = () => svg(1480, 520,
    enzyme(300, 300) + txt(300, 470, 'one active site', 'f-t f-mid') +
    st(0, substrate(300, 160) + txt(300, 140, 'fits', 'f-t2 f-mid', 'fill:var(--k3)')) +
    st(1, `<circle class="k5s" cx="700" cy="200" r="40"/><path class="k4s" d="M900 240l50 -90l50 90z"/><rect class="k2s" x="1080" y="170" width="130" height="50" rx="8"/>` +
      txt(950, 300, 'don\'t', 'f-t2 f-mid', 'fill:var(--k2)')) +
    st(2, txt(950, 400, 'so: thousands of enzymes', 'f-tb f-mid') + txt(950, 450, '-ase names the job: protease, lipase, kinase', 'f-t2 f-mid')));

  /* a cofactor: the enzyme is incomplete until the piece arrives */
  F.cofactor = () => svg(1480, 520,
    st(0, enzyme(330, 260, { gap: true }) + substrate(330, 100, 'k6s') + txt(330, 450, 'missing a piece: off', 'f-t f-mid', 'fill:var(--k2)')) +
    st(1, arrow(520, 320, 640, 320) + `<circle class="k5" cx="580" cy="250" r="22"/>` + txt(580, 210, 'Mg²⁺, Ca²⁺', 'f-t2 f-mid') +
      enzyme(880, 260) + `<rect class="k5s" x="846" y="320" width="68" height="40" rx="8"/>` + substrate(880, 220) + txt(880, 450, 'piece in: on, at once', 'f-t f-mid', 'fill:var(--k3)')) +
    st(2, txt(1080, 160, 'cofactors: metal ions', 'f-t') + txt(1080, 200, 'coenzymes: NADH, FADH₂', 'f-t') + txt(1080, 234, '(they carry electrons)', 'f-t2') +
      txt(1080, 300, 'stored, then let in fast', 'f-t2')));

  /* working conditions: each enzyme has its own peak */
  F.conditions = () => {
    const curve = (x0, w, peak, cls) => { let d = ''; for (let k = 0; k <= 60; k++) { const t = k / 60, x = x0 + t * w, y = 440 - 300 * Math.exp(-Math.pow((t - peak) / 0.12, 2)); d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } return `<path class="f-ink ${cls}" style="stroke-width:5;fill:none" d="${d}"/>`; };
    return svg(1480, 560,
      `<path class="f-ink2" d="M80 100V440H680M800 100V440H1400"/>` + txt(90, 90, 'rate', 'f-t2') + txt(810, 90, 'rate', 'f-t2') +
      st(0, txt(380, 500, 'temperature (°C) · 0 to 100', 'f-t2 f-mid') + curve(80, 600, 0.37, 'k1l') + txt(302, 120, 'yours: 37', 'f-t2 f-mid', 'fill:var(--k1)') +
        curve(80, 600, 0.75, 'k2l') + txt(530, 120, 'hot-spring bacteria: ~75', 'f-t2 f-mid', 'fill:var(--k2)')) +
      st(1, txt(1100, 500, 'pH · 0 to 14', 'f-t2 f-mid') + curve(800, 600, 2 / 14, 'k4l') + I('stomach', 840, 330, 70, 70) + txt(880, 120, 'pepsin: 2', 'f-t2 f-mid', 'fill:var(--k4)') +
        curve(800, 600, 8 / 14, 'k3l') + txt(1143, 120, 'trypsin: 8', 'f-t2 f-mid', 'fill:var(--k3)')) +
      st(2, card(380, 520 - 10, 720, 46, 'f-accsoft') + txt(740, 543, 'out of range, the shape changes: the enzyme stops', 'f-t f-mid')));
  };

  /* a pathway: each enzyme hands on to the next; the middle stays scarce */
  F.pathway = () => {
    const mol = (x, s) => `<circle class="f-card" cx="${x}" cy="200" r="50" style="stroke:var(--ink-2);stroke-width:3"/>` + txt(x, 214, s, 'f-tb f-mid');
    const step = (x, k) => arrow(x + 60, 200, x + 230, 200) + txt(x + 145, 170, 'enzyme ' + k, 'f-t2 f-mid', 'fill:var(--k1)');
    return svg(1480, 520,
      st(0, mol(130, 'A') + step(130, 1) + mol(420, 'B') + step(420, 2) + mol(710, 'C') + step(710, 3) + mol(1000, 'D')) +
      st(1, txt(420, 340, 'B never piles up', 'f-t2 f-mid') + txt(420, 376, 'used as fast as it\'s made', 'f-t2 f-mid')) +
      st(2, `<rect x="196" y="110" width="728" height="180" rx="40" style="fill:none;stroke:var(--k5);stroke-width:4;stroke-dasharray:14 10"/>` +
        txt(540, 450, 'enzymes in one complex: several steps at once', 'f-t f-mid', 'fill:var(--k5)') + txt(540, 490, 'pyruvate dehydrogenase', 'f-t2 f-mid')));
  };

  /* allosteric control: a second site changes the first; the end product shuts off enzyme 1 */
  F.allo = () => svg(1480, 600,
    st(0, enzyme(260, 220, { side: true }) + substrate(260, 120) + txt(260, 420, 'active site on top', 'f-t2 f-mid') + txt(400, 270, 'second site', 'f-t2')) +
    st(1, arrow(560, 280, 660, 280) + enzyme(820, 220, { side: true, closed: true }) + `<path class="k2s" d="M930 250h40v40h-40z"/>` + txt(820, 420, 'something binds the side: the top closes', 'f-t2 f-mid')) +
    st(2, `<path class="f-thin" d="M40 470H1440"/>` + txt(60, 530, 'A', 'f-tb') + arrow(100, 520, 220, 520) + txt(240, 530, 'B', 'f-tb') + arrow(280, 520, 400, 520) + txt(420, 530, 'C', 'f-tb') +
      arrow(460, 520, 580, 520) + txt(600, 530, 'D', 'f-tb', 'fill:var(--k2)') + txt(155, 505, '1', 'f-t2 f-mid', 'fill:var(--k1)') +
      `<path class="f-ink k2l" style="stroke-width:4;fill:none" d="M620 545C620 590 160 590 160 545"/>` + `<path class="f-ink k2l" style="stroke-width:5" d="M145 548h30"/>` +
      txt(700, 530, 'feedback: plenty of D turns off enzyme 1; D runs low, it turns back on', 'f-t2')));

  /* the cAMP-dependent kinase: regulators hold the working parts until cAMP arrives */
  F.pka = () => {
    const R = (x, y) => `<rect class="k5s" x="${x}" y="${y}" width="120" height="70" rx="14"/>` + txt(x + 60, y + 45, 'R', 'f-tb f-mid');
    const C = (x, y, on) => `<rect class="${on ? 'k3s' : 'f-card'}" x="${x}" y="${y}" width="120" height="70" rx="35" style="stroke:var(--k3);stroke-width:3"/>` + txt(x + 60, y + 45, 'C', 'f-tb f-mid');
    return svg(1480, 520,
      st(0, R(200, 150) + R(200, 220) + C(320, 150) + C(320, 220) + txt(320, 360, 'regulators hold the kinase: off', 'f-t2 f-mid')) +
      st(1, arrow(520, 220, 640, 220) + `<circle class="k6" cx="580" cy="150" r="16"/>` + txt(580, 120, 'cAMP', 'f-t2 f-mid') +
        R(700, 150) + R(700, 220) + `<circle class="k6" cx="720" cy="150" r="12"/><circle class="k6" cx="720" cy="290" r="12"/>` +
        C(980, 100, true) + C(1100, 280, true) + txt(1050, 420, 'kinases free: on', 'f-t2 f-mid', 'fill:var(--k3)')));
  };

  /* three ways to stop an enzyme */
  F.inhibit = () => svg(1480, 560,
    st(0, enzyme(250, 280) + `<rect class="k2s" x="216" y="242" width="68" height="44" rx="6"/>` + substrate(250, 120) + `<path class="f-ink k2l" style="stroke-width:5" d="M200 110l100 60M300 110l-100 60"/>` +
      txt(250, 480, 'competitive: an impostor', 'f-tb f-mid') + txt(250, 515, 'in the active site', 'f-t2 f-mid')) +
    st(1, enzyme(740, 280, { side: true, closed: true }) + `<path class="k2s" d="M850 310h40v40h-40z"/>` + txt(740, 480, 'allosteric (noncompetitive)', 'f-tb f-mid') + txt(740, 515, 'a second site; the shape changes', 'f-t2 f-mid')) +
    st(2, enzyme(1230, 280) + `<path class="f-ink k2l" style="stroke-width:7" d="M1150 230l40 60-30 40 50 70"/>` + txt(1230, 480, 'irreversible: broken', 'f-tb f-mid') + txt(1230, 515, 'cyanide and cytochrome oxidase', 'f-t2 f-mid')) +
    st(1, txt(500, 80, 'reversible', 'f-tb f-mid', 'fill:var(--muted)') + `<path class="f-thin" d="M80 100H920"/>`));
})();
