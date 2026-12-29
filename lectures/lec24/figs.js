/* Lecture 24 figures: meiosis I and II outcomes, the egg's two pauses, oogenesis against spermatogenesis, provisions
 * for offspring, meiotic drive, bee relatedness, and Mendel's setting. BioCartoon icons (D.ico). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  /* a chromatid as two colored halves: m = mom part (0-1), from left */
  const tid = (x, y, m, L) => { L = L || 120; const a = Math.round(L * m); return (a ? `<rect class="k3s" x="${x}" y="${y}" width="${a}" height="18" rx="9"/>` : '') + (L - a ? `<rect class="f-card" x="${x + a}" y="${y}" width="${L - a}" height="18" rx="9" style="stroke:var(--ink);stroke-width:2.5"/>` : ''); };
  const cell = (x, y, r, inner) => `<circle class="f-card" cx="${x}" cy="${y}" r="${r}" style="stroke:var(--ink-2);stroke-width:3"/>` + inner;

  /* one chromosome pair through meiosis */
  F.meiosis = () => svg(1480, 600,
    st(0, cell(150, 300, 110, tid(90, 250, 1) + tid(90, 275, 1) + tid(90, 320, 0) + tid(90, 345, 0)) + txt(150, 460, 'copied: 2 mom (green), 2 dad', 'f-t2 f-mid')) +
    st(1, txt(150, 150, 'cross over at random', 'f-t2 f-mid') + `<path class="f-ink k2l" style="stroke-width:4" d="M150 290V320"/>`) +
    st(2, arrow(270, 300, 360, 200) + arrow(270, 300, 360, 400) + cell(470, 180, 90, tid(410, 160, 1) + tid(410, 190, 0.5)) + cell(470, 420, 90, tid(410, 400, 0) + tid(410, 430, 0.5, 120)) +
      txt(470, 560, 'meiosis I: two cells, already different', 'f-t f-mid')) +
    st(3, [[180, 1], [180, 0.5], [420, 0.5], [420, 0]].map(([y, m], k) => arrow(570, y, 660, 100 + k * 120) + cell(740, 100 + k * 120, 50, tid(690, 91 + k * 120, k === 2 ? 0.5 : m, 100))).join('') +
      txt(1060, 260, 'meiosis II: four haploid cells', 'f-tb', 'font-size:30px') + txt(1060, 305, 'all four different', 'f-t2') + txt(1060, 345, 'and different from the parent', 'f-t2')) +
    st(4, card(860, 410, 580, 160, 'f-accsoft') + txt(1150, 470, 'every chromosome does this,', 'f-t f-mid') + txt(1150, 515, 'each at its own random spot', 'f-t f-mid')));

  /* the egg's long pause */
  F.pause = () => {
    const step = (x, i, t, sub, cls) => st(i, `<rect class="${cls}" x="${x}" y="180" width="260" height="140" rx="18"/>` + txt(x + 130, 240, t, 'f-tb f-mid', 'font-size:28px') + txt(x + 130, 285, sub, 'f-t2 f-mid', 'font-size:22px') + (i ? arrow(x - 60, 250, x - 8, 250, 'f-ink2') : ''));
    return svg(1480, 520,
      step(40, 0, 'embryo', 'enters meiosis', 'f-card') + step(380, 1, 'prophase I', 'paused for years', 'k6s') + step(720, 2, 'each cycle', 'one resumes, ovulates', 'k1s') +
      step(1060, 3, 'fertilization', 'meiosis II finishes', 'k3s') + st(1, I('oocyte', 450, 340, 120, 120)) +
      st(4, txt(740, 120, 'the eggs you\'ll ever have were set aside before you were born', 'f-tb f-mid', 'font-size:28px')));
  };

  /* four small, or one big */
  F.genesis = () => svg(1480, 600,
    st(0, txt(300, 60, 'spermatogenesis', 'f-tb f-mid') + `<circle class="k1s" cx="300" cy="200" r="70"/>` + [0, 1, 2, 3].map((k) => arrow(300, 270, 120 + k * 120, 380) + I('sperm', 70 + k * 120, 390, 100, 30)).join('') +
      txt(300, 480, 'four equal, small cells', 'f-t f-mid') + txt(300, 520, 'each gets a quarter of everything', 'f-t2 f-mid')) +
    st(1, `<path class="f-thin" d="M620 40V580"/>` + txt(1040, 60, 'oogenesis', 'f-tb f-mid') + `<circle class="k6s" cx="1040" cy="200" r="90"/>` + txt(1040, 210, 'loaded up', 'f-t2 f-mid') +
      arrow(1040, 290, 900, 380) + I('oocyte', 820, 380, 170, 170) + [0, 1, 2].map((k) => `<circle class="f-card" cx="${1120 + k * 70}" cy="420" r="18" style="stroke:var(--ink-2);stroke-width:2"/>`).join('') + arrow(1060, 290, 1180, 395, 'f-ink2') +
      txt(905, 575, 'one egg: everything', 'f-t f-mid') + txt(1190, 470, 'three polar bodies:', 'f-t2 f-mid') + txt(1190, 505, 'next to nothing', 'f-t2 f-mid')));

  /* what we eat: provisions for offspring */
  F.provisions = () => svg(1480, 480,
    st(0, I('egg', 80, 80, 180, 200) + txt(170, 330, 'eggs', 'f-tb f-mid') + I('corn', 360, 80, 180, 200) + txt(450, 330, 'grains, beans, nuts: seeds', 'f-tb f-mid', 'font-size:26px') +
      I('milk-carton', 700, 80, 160, 200) + txt(780, 330, 'milk', 'f-tb f-mid')) +
    st(1, txt(1180, 160, 'the food a parent packed', 'f-t f-mid') + txt(1180, 200, 'for its offspring', 'f-t f-mid') + txt(1180, 280, 'plus leaves, roots,', 'f-t2 f-mid') + txt(1180, 315, 'and muscle', 'f-t2 f-mid')) +
    st(2, txt(740, 430, 'an ostrich egg\'s yolk, a chicken\'s: one cell each', 'f-t2 f-mid')));

  /* meiotic drive: three-quarters doom, unless you cheat */
  F.drive = () => svg(1480, 560,
    st(0, I('oocyte', 80, 120, 200, 200) + [0, 1, 2].map((k) => `<circle class="f-card" cx="${360 + k * 70}" cy="220" r="22" style="stroke:var(--ink-2);stroke-width:2"/>`).join('') +
      txt(330, 380, 'a gene\'s view of oogenesis:', 'f-t f-mid') + txt(330, 420, 'three chances in four of a polar body', 'f-tb f-mid', 'font-size:28px')) +
    st(1, txt(1000, 140, 'proteins run meiosis; genes make the proteins', 'f-t f-mid') + txt(1000, 190, 'evenly matched: it comes out random', 'f-t2 f-mid')) +
    st(2, card(700, 240, 600, 120, 'k2s') + txt(1000, 290, 'one that cheats always wins:', 'f-tb f-mid', 'font-size:28px') + txt(1000, 330, 'meiotic drive', 'f-tb f-mid', 'fill:var(--k2)')) +
    st(3, I('sperm', 760, 400, 160, 40) + txt(950, 430, 'or a sperm that kills its three siblings', 'f-t2') + txt(760, 500, 'mitochondria, transposons: anything that copies can play', 'f-t2')));

  /* bees: haploid males */
  F.bees = () => svg(1480, 560,
    I('honeybee', 40, 60, 200, 180) + txt(140, 280, 'males: haploid', 'f-tb f-mid') + txt(140, 315, 'a male is basically a sperm', 'f-t2 f-mid') + txt(140, 350, 'no father', 'f-t2 f-mid') +
    st(1, txt(520, 100, 'sisters share all of dad\'s half', 'f-t') + `<rect class="k1s" x="520" y="130" width="300" height="50"/>` + txt(670, 165, 'dad: 100%', 'f-t f-mid') + txt(520, 230, 'and on average half of mom\'s', 'f-t') +
      `<rect class="k6s" x="520" y="260" width="150" height="50"/><rect class="f-card" x="670" y="260" width="150" height="50" style="stroke:var(--rule)"/>` + txt(595, 295, 'mom: 50%', 'f-t f-mid')) +
    st(2, card(900, 80, 540, 260, 'f-accsoft') + txt(1170, 140, 'related to a sister: 75%', 'f-tb f-mid') + txt(1170, 190, 'to her own daughter: 50%', 'f-tb f-mid') + txt(1170, 260, 'so: raise sisters', 'f-t f-mid') + txt(1170, 300, 'workers feed the queen', 'f-t2 f-mid')) +
    st(3, txt(740, 450, 'the same logic as your own body: every cell 100% related, and most never reproduce', 'f-t f-mid')));

  /* Mendel's setting */
  F.mendel = () => svg(1480, 600,
    st(0, card(40, 40, 680, 250) + txt(380, 100, 'a monastery run as a research center', 'f-tb f-mid', 'font-size:28px') + txt(380, 150, 'the abbot sent Mendel to university for physics,', 'f-t2 f-mid') +
      txt(380, 185, 'then set him on inheritance', 'f-t2 f-mid') + txt(380, 240, 'Brno, 1850s–60s', 'f-t2 f-mid')) +
    st(1, card(760, 40, 680, 250, 'k2s') + txt(1100, 100, 'Thomas Andrew Knight, England', 'f-tb f-mid', 'font-size:28px') + txt(1100, 150, 'crossed peas carefully', 'f-t2 f-mid') + txt(1100, 185, 'found no pattern', 'f-t2 f-mid') +
      txt(1100, 240, 'good science, unlucky traits', 'f-t f-mid')) +
    st(2, card(40, 330, 1400, 230, 'k3s') + txt(740, 390, 'Mendel: same plant, different traits, and they sorted cleanly', 'f-tb f-mid', 'font-size:28px') +
      txt(740, 440, 'he didn\'t know about nuclei, chromosomes, or meiosis', 'f-t f-mid') + txt(740, 490, 'his rules work for alleles; for traits, only sometimes', 'f-t f-mid')));

  F.weird = () => svg(1480, 300, I('frog', 120, 40, 260, 170) + txt(250, 270, 'frogs', 'f-t f-mid') + I('salamander', 600, 40, 300, 170) + txt(750, 270, 'salamanders', 'f-t f-mid') + I('zebrafish', 1090, 60, 300, 130) + txt(1240, 270, 'fish', 'f-t f-mid'));
})();
