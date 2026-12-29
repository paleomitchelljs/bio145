/* Lecture 23 figures: regrowing a flatworm, the cost of sex, the lizard's fourth clutch, gametes and zygotes,
 * isogamy and anisogamy, a fern's two generations, meiosis by count (his fly), crossing over. BioCartoon icons;
 * PhyloPic silhouettes (CC0 / public domain) through BioCartoon. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const dot = (x, y, cls) => `<circle class="${cls}" cx="${x}" cy="${y}" r="18"/>`;

  /* cut a flatworm in three: each piece's cells must know what, where, and when to stop */
  F.regrow = () => svg(1480, 520,
    st(0, I('planarian', 60, 80, 600, 180) + [260, 460].map((x) => `<path class="f-ink k2l" style="stroke-width:5;stroke-dasharray:10 8" d="M${x} 60V280"/>`).join('') + txt(360, 320, 'cut in three', 'f-t f-mid')) +
    st(1, txt(800, 120, 'each piece has to know:', 'f-tb') + txt(800, 180, 'what to build (a head, a tail)', 'f-t') + txt(800, 225, 'where', 'f-t') + txt(800, 270, 'and when to stop, so it fits', 'f-t')) +
    st(2, I('axolotl', 760, 320, 260, 160) + txt(1040, 400, 'axolotls regrow legs:', 'f-t2') + txt(1040, 440, 'fingers come out the right length', 'f-t2')));

  /* one asexual, three generations: 8. Sexual: 2, and only after finding a mate */
  F.cost = () => {
    const tree = (x0, sex) => { let g = '', lv = [[x0]]; for (let d = 1; d <= 3; d++) lv.push(lv[d - 1].flatMap((x) => [x - 160 / d, x + 160 / d]));
      lv.forEach((row, d) => row.forEach((x, k) => { g += dot(x, 100 + d * 110, sex && d > 0 && k % 2 ? 'k2s' : 'k1s'); if (d) { const px = lv[d - 1][Math.floor(k / 2)]; g += `<path class="f-thin" d="M${px} ${100 + (d - 1) * 110 + 18}L${x} ${100 + d * 110 - 18}"/>`; } })); return g; };
    return svg(1480, 600,
      st(0, tree(360) + txt(360, 560, 'asexual: 2³ = 8 after three generations', 'f-tb f-mid', 'font-size:28px')) +
      st(1, `<path class="f-thin" d="M740 40V580"/>` + txt(1100, 120, 'sexual: half the offspring', 'f-tb f-mid', 'font-size:28px') + txt(1100, 160, 'make no offspring themselves', 'f-t2 f-mid') +
        txt(1100, 240, 'and first you spend', 'f-t f-mid') + txt(1100, 280, 'finding a mate', 'f-t f-mid')) +
      st(2, txt(1100, 380, 'and you gamble:', 'f-tb f-mid') + txt(1100, 420, 'a new mix that may work worse than you', 'f-t2 f-mid') + txt(1100, 500, 'most life reproduces asexually', 'f-tb f-mid', 'fill:var(--accent-ink)')));
  };

  /* the fourth clutch: who should risk it? */
  F.clutch = () => svg(1480, 480,
    I('gecko', 80, 80, 220, 180) + txt(190, 300, 'three clutches a summer;', 'f-t2 f-mid') + txt(190, 335, 'a fourth costs the winter', 'f-t2 f-mid') +
    st(1, card(420, 60, 480, 340, 'k3s') + txt(660, 130, 'healthy', 'f-tb f-mid') + txt(660, 200, 'likely to see next year', 'f-t f-mid') + txt(660, 250, 'skip it: three clutches later', 'f-t f-mid')) +
    st(2, card(940, 60, 480, 340, 'k2s') + txt(1180, 130, 'unhealthy', 'f-tb f-mid') + txt(1180, 200, 'probably done anyway', 'f-t f-mid') + txt(1180, 250, 'squeeze in the fourth', 'f-t f-mid')) +
    st(3, txt(740, 450, 'no reasoning: a checkpoint reading the body and the season', 'f-tb f-mid', 'font-size:28px')));

  /* why sex can pay */
  F.why = () => svg(1480, 520,
    st(0, I('man', 120, 60, 120, 240) + txt(180, 340, 'you: a generation ~20 years', 'f-t f-mid') + I('e-coli', 520, 120, 220, 80) + txt(630, 340, 'bacteria: ~20 minutes', 'f-t f-mid')) +
    st(1, txt(1100, 120, 'by the time your kids grow up,', 'f-t f-mid') + txt(1100, 160, 'the germs have moved on', 'f-t f-mid') + txt(1100, 240, 'copies of you: one target', 'f-tb f-mid', 'fill:var(--k2)') + txt(1100, 290, 'shuffled kids: many targets', 'f-tb f-mid', 'fill:var(--k3)')) +
    st(2, I('rotifer', 120, 380, 120, 120) + txt(280, 440, 'rotifers: good year, clone; bad year, sex', 'f-t') + txt(280, 480, 'when your genes aren\'t working here, shuffle them', 'f-t2')));

  /* gametes: haploid; two make a zygote */
  F.gametes = () => {
    const rods = (x, y, n, cls) => Array.from({ length: n }, (_, k) => `<rect class="${cls}" x="${x + k * 26}" y="${y}" width="14" height="${[60, 48, 36, 18][k % 4]}" rx="7"/>`).join('');
    return svg(1480, 520,
      st(0, `<circle class="f-card" cx="200" cy="200" r="120" style="stroke:var(--ink-2);stroke-width:3"/>` + rods(150, 150, 4, 'k1s') + rods(150, 220, 4, 'k2s') + txt(200, 370, 'diploid: two of each', 'f-t f-mid')) +
      st(1, arrow(340, 200, 440, 200) + I('sperm', 460, 120, 200, 50) + txt(560, 200, 'haploid: one of each', 'f-t2 f-mid') + I('oocyte', 480, 220, 140, 140) + txt(560, 390, 'gametes', 'f-tb f-mid')) +
      st(2, arrow(680, 200, 800, 200) + I('zygote', 820, 110, 200, 200) + txt(920, 370, 'zygote: zyg = paired', 'f-tb f-mid')) +
      st(3, card(1080, 100, 380, 280, 'f-accsoft') + txt(1270, 160, 'mitosis:', 'f-t f-mid') + txt(1270, 200, '1 cell → 2, same', 'f-t2 f-mid') + txt(1270, 270, 'sex:', 'f-t f-mid') + txt(1270, 310, '2 half-cells → 1, new', 'f-t2 f-mid')));
  };

  /* same gametes, different gametes, both in one body */
  F.gamy = () => svg(1480, 520,
    st(0, card(40, 60, 440, 400) + dot(190, 200, 'k1s') + dot(290, 200, 'k1s') + txt(260, 320, 'isogamy', 'f-tb f-mid') + txt(260, 360, 'same-sized gametes:', 'f-t2 f-mid') + txt(260, 395, 'sex without sexes', 'f-t2 f-mid')) +
    st(1, card(520, 60, 440, 400, 'k6s') + I('oocyte', 600, 130, 140, 140) + I('sperm', 760, 180, 160, 40) + txt(740, 320, 'anisogamy', 'f-tb f-mid') + txt(740, 360, 'big and small:', 'f-t2 f-mid') + txt(740, 395, 'that size gap is what "a sex" means', 'f-t2 f-mid')) +
    st(2, card(1000, 60, 440, 400, 'k3s') + I('snail', 1060, 120, 140, 140) + I('flower', 1240, 110, 130, 150) + txt(1220, 320, 'hermaphrodites', 'f-tb f-mid') + txt(1220, 360, 'one body makes both:', 'f-t2 f-mid') + txt(1220, 395, 'sea slugs, most flowers', 'f-t2 f-mid')));

  /* a fern: two bodies, one haploid */
  F.fern = () => svg(1480, 560,
    st(0, I('leaf', 160, 60, 260, 300) + txt(290, 400, 'the fern you see: diploid', 'f-tb f-mid', 'font-size:28px') + txt(290, 440, 'the sporophyte', 'f-t2 f-mid')) +
    st(1, arrow(450, 200, 620, 200) + txt(535, 180, 'meiosis: spores', 'f-t2 f-mid') + `<path class="k3s" d="M660 260c40-80 160-80 200 0-60 30-140 30-200 0z"/>` + txt(760, 330, 'a tiny plant: haploid', 'f-tb f-mid', 'font-size:28px') + txt(760, 370, 'the gametophyte, on its own', 'f-t2 f-mid')) +
    st(2, arrow(880, 260, 1040, 260) + txt(960, 240, 'gametes fuse', 'f-t2 f-mid') + txt(1200, 270, 'a new diploid fern', 'f-tb f-mid', 'font-size:28px')) +
    st(3, txt(740, 520, 'our body and our genome are one; for a fern, a gamete grows into its own plant', 'f-t f-mid')));

  /* meiosis by count, his fly */
  F.count = () => {
    const box = (x, i, n, lab, sub) => st(i, `<circle class="f-card" cx="${x}" cy="220" r="${n > 8 ? 100 : n > 4 ? 80 : 60}" style="stroke:var(--ink-2);stroke-width:3"/>` + txt(x, 236, n, 'f-tb f-mid', 'font-size:48px') +
      txt(x, 370, lab, 'f-tb f-mid', 'font-size:26px') + txt(x, 405, sub, 'f-t2 f-mid', 'font-size:20px'));
    return svg(1480, 520,
      box(130, 0, 8, 'a fly cell', '4 pairs: 8 chromatids') + st(1, arrow(250, 220, 300, 220)) + box(420, 1, 16, 'after S', 'every one copied') +
      st(2, arrow(530, 220, 590, 220) + txt(560, 200, 'I', 'f-tb f-mid')) + box(680, 2, 8, 'meiosis I: 2 cells', 'shuffled, then split') + st(2, `<circle class="f-card" cx="680" cy="220" r="80" style="opacity:0"/>`) +
      st(3, arrow(770, 220, 840, 220) + txt(805, 200, 'II', 'f-tb f-mid') + txt(810, 140, 'no S!', 'f-tb f-mid', 'fill:var(--k2)')) + box(960, 3, 4, 'meiosis II: 4 cells', 'one of each: haploid') +
      st(4, card(1120, 120, 340, 220, 'f-accsoft') + txt(1290, 180, 'human', 'f-tb f-mid') + txt(1290, 230, '46 → 92', 'f-t f-mid') + txt(1290, 270, '→ 2 × 46', 'f-t f-mid') + txt(1290, 310, '→ 4 × 23', 'f-t f-mid')));
  };

  /* crossing over */
  F.cross = () => {
    const bar = (x, y, cls) => `<rect class="${cls}" x="${x}" y="${y}" width="420" height="24" rx="12"/>`;
    return svg(1480, 520,
      st(0, bar(100, 120, 'k1s') + bar(100, 160, 'k1s') + bar(100, 260, 'k2s') + bar(100, 300, 'k2s') + txt(100, 100, 'mom\'s chromosome 1, copied', 'f-t2') + txt(100, 360, 'dad\'s chromosome 1, copied', 'f-t2')) +
      st(1, `<path class="f-ink2" style="stroke-width:4" d="M330 184L330 256"/>` + txt(110, 228, 'chiasma: χ, a cross', 'f-tb', 'font-size:24px')) +
      st(2, arrow(560, 220, 680, 220) + bar(720, 100, 'k1s') + `<rect class="k1s" x="720" y="150" width="230" height="24" rx="12"/><rect class="k2s" x="950" y="150" width="190" height="24" rx="12"/>` +
        `<rect class="k2s" x="720" y="250" width="230" height="24" rx="12"/><rect class="k1s" x="950" y="250" width="190" height="24" rx="12"/>` + bar(720, 300, 'k2s') +
        txt(1160, 120, 'mom\'s', 'f-t2') + txt(1160, 170, 'new: part mom, part dad', 'f-t2') + txt(1160, 270, 'new: part dad, part mom', 'f-t2') + txt(1160, 320, 'dad\'s', 'f-t2')) +
      st(3, txt(740, 440, 'prophase I: one to a few crossovers per chromosome', 'f-tb f-mid', 'font-size:28px') + txt(740, 480, 'a chromosome that never existed before, made before any mate is found', 'f-t2 f-mid')));
  };

  /* cell from cell from cell */
  F.chain = () => svg(1480, 330,
    Array.from({ length: 7 }, (_, k) => { const x = 170 + k * 130, r = 26 + k * 4; return `<circle class="${['k6s', 'k3s', 'k1s'][k % 3]}" cx="${x}" cy="130" r="${r}"/><circle class="k4" cx="${x}" cy="130" r="7"/>` + arrow(x + r + 6, 130, x + 130 - r - 12, 130, 'f-ink2'); }).join('') +
    I('zygote', 1090, 70, 120, 120) + arrow(1225, 130, 1290, 130, 'f-ink2') + I('man', 1310, 20, 110, 220) +
    txt(170, 250, 'the first cells', 'f-t f-mid') + txt(620, 250, 'every one of them alive', 'f-t f-mid') + txt(1150, 250, 'sperm + egg', 'f-t f-mid') + txt(1365, 285, 'you', 'f-t f-mid'));
})();
