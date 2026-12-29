/* Lecture 27 figures: what Morgan found, naming mutants, X-linked white eye both ways, the test cross, the dihybrid
 * square, Morgan's linked counts, and map distances. BioCartoon icons (D.ico). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const eye = (x, y, c) => `<circle cx="${x}" cy="${y}" r="22" style="fill:${c === 'r' ? '#c83a2a' : '#f4f2ee'};stroke:var(--ink-2);stroke-width:2.5"/>`;
  const mono = (x, y, s, cls) => txt(x, y, s, cls || 'f-tb f-mid', 'font-family:var(--mono)');

  /* what he found */
  F.morgan = () => svg(1480, 560,
    st(0, I('fruit-fly-drosophila', 60, 80, 260, 260) + txt(190, 390, 'Drosophila melanogaster', 'f-t2 f-mid', 'font-style:italic')) +
    st(1, [['genes sit on chromosomes', 'k1s'], ['sex chromosomes', 'k6s'], ['recombination', 'k3s'], ['maps of where genes are', 'k5s']].map(([t, c], k) =>
      card(420, 60 + k * 100, 620, 80, c) + txt(730, 110 + k * 100, t, 'f-tb f-mid')).join('') + txt(730, 500, 'all before anyone knew genes were DNA', 'f-t f-mid')) +
    st(2, card(1090, 60, 360, 380, 'f-accsoft') + txt(1270, 120, 'his students', 'f-tb f-mid') + txt(1270, 160, 'trained students,', 'f-t2 f-mid') + txt(1270, 195, 'who trained students', 'f-t2 f-mid') +
      [0, 1, 2].map((r) => Array.from({ length: r + 1 }, (_, k) => `<circle cx="${1270 + (k - r / 2) * 70}" cy="${250 + r * 60}" r="14" style="fill:var(--accent-ink)"/>`).join('')).join('') +
      txt(1270, 430, 'most geneticists trace back to him', 'f-t2 f-mid', 'font-size:20px')));

  /* name it for what's wrong */
  F.naming = () => svg(1480, 560,
    st(0, I('upright-microscope', 60, 60, 140, 190) + txt(240, 100, 'knock them out with CO₂, look closely,', 'f-t') + txt(240, 140, 'find the one that\'s different', 'f-t')) +
    st(1, card(60, 290, 640, 230, 'k2s') + eye(130, 360, 'w') + txt(180, 370, 'a white-eyed fly', 'f-tb') + txt(100, 430, 'mutant allele: white', 'f-t') + txt(100, 475, 'working gene: makes red eyes', 'f-t2')) +
    st(2, card(760, 290, 640, 230, 'k3s') + eye(830, 360, 'r') + txt(880, 370, 'the usual red-eyed fly', 'f-tb') + txt(800, 430, 'wild type (WT)', 'f-t') + txt(800, 475, 'the version most flies carry', 'f-t2')) +
    st(3, txt(1000, 100, 'the gene is named for the mutant:', 'f-t f-mid') + txt(1000, 145, 'for what it does when it\'s broken', 'f-tb f-mid', 'fill:var(--accent-ink)') + txt(1000, 200, 'wingless, white, two-bristle…', 'f-t2 f-mid')));

  /* white eye: depends which parent */
  F.xlinked = () => {
    const fly = (x, y, sex, e) => eye(x, y, e) + txt(x, y + 58, sex, 'f-t2 f-mid', 'font-size:22px');
    return svg(1480, 640,
      st(0, card(60, 30, 1360, 120, 'f-accsoft') + txt(740, 80, 'females XX · males XY, and the Y carries almost nothing', 'f-tb f-mid', 'font-size:28px') + txt(740, 125, 'a male has one copy of every X gene: hemizygous', 'f-t f-mid')) +
      st(1, txt(370, 210, 'white-eyed father × red mother', 'f-tb f-mid') + fly(250, 260, 'XʷY', 'w') + fly(490, 260, 'XᴿXᴿ', 'r') + arrow(370, 330, 370, 380) +
        fly(250, 440, 'daughters', 'r') + fly(490, 440, 'sons', 'r') + txt(370, 560, 'F1 all red; F2 3 : 1 (whites all male)', 'f-t f-mid')) +
      st(2, `<path class="f-thin" d="M740 190V600"/>` + txt(1110, 210, 'white-eyed mother × red father', 'f-tb f-mid') + fly(990, 260, 'XʷXʷ', 'w') + fly(1230, 260, 'XᴿY', 'r') + arrow(1110, 330, 1110, 380) +
        fly(990, 440, 'daughters', 'r') + fly(1230, 440, 'sons', 'w') + txt(1110, 560, 'every son white, every daughter red', 'f-tb f-mid', 'fill:var(--k2)')));
  };

  /* one-trait cross, the math */
  F.mono = () => svg(1480, 520,
    st(0, mono(300, 80, 'Rr × Rr') + txt(300, 130, 'each parent: ½ R, ½ r', 'f-t2 f-mid')) +
    st(1, [['R', 'R', '¼'], ['R', 'r', '¼'], ['r', 'R', '¼'], ['r', 'r', '¼']].map(([a, b, p], k) => card(80 + (k % 2) * 220, 180 + Math.floor(k / 2) * 130, 200, 110, a === 'r' && b === 'r' ? 'k2s' : 'k3s') +
      mono(180 + (k % 2) * 220, 240 + Math.floor(k / 2) * 130, a + b) + txt(180 + (k % 2) * 220, 275 + Math.floor(k / 2) * 130, p, 'f-t2 f-mid')).join('')) +
    st(2, txt(860, 220, 'RR ¼ · Rr ½ · rr ¼', 'f-tb f-mid', 'font-family:var(--mono)') + txt(860, 290, 'red 3 : white 1', 'f-tb f-mid', 'font-size:40px') + txt(860, 350, 'the hardest math: ½ × ½', 'f-t2 f-mid')));

  /* test cross */
  F.testcross = () => svg(1480, 520,
    st(0, eye(140, 110, 'r') + txt(200, 120, 'a red-eyed fly: RR or Rr? You can\'t see it.', 'f-t')) +
    st(1, eye(140, 230, 'r') + txt(190, 240, '×', 'f-tb') + eye(240, 230, 'w') + txt(300, 240, 'cross it with a white-eyed (rr) fly', 'f-t')) +
    st(2, card(80, 300, 640, 180, 'k3s') + txt(400, 360, 'RR: every kid red', 'f-tb f-mid') + txt(400, 410, '(many kids, to be confident)', 'f-t2 f-mid') +
      card(760, 300, 640, 180, 'k6s') + txt(1080, 360, 'Rr: about half the kids white', 'f-tb f-mid') + txt(1080, 410, 'one white kid settles it', 'f-t2 f-mid')) +
    st(3, txt(1100, 120, 'of the red F2, expect ⅔ to be Rr', 'f-t f-mid') + txt(1100, 165, 'the only way to see genotype', 'f-t2 f-mid')));

  /* the dihybrid square */
  F.dihybrid = () => {
    const g = ['BV', 'Bv', 'bV', 'bv'];
    const ph = (a, b) => { const s = a + b, B = /B/.test(s), V = /V/.test(s); return B && V ? 'k3s' : B ? 'k1s' : V ? 'k6s' : 'k2s'; };
    let cells = '';
    g.forEach((r, i) => g.forEach((c, j) => { const geno = r[0] < c[0] ? r[0] + c[0] : c[0] + r[0]; const gv = r[1] < c[1] ? r[1] + c[1] : c[1] + r[1];
      cells += `<rect class="${ph(r, c)}" x="${180 + j * 110}" y="${120 + i * 100}" width="104" height="94" rx="10"/>` + mono(232 + j * 110, 175 + i * 100, (geno + gv).replace(/(..)(..)/, '$1 $2'), 'f-t f-mid'); }));
    return svg(1480, 560,
      st(0, txt(400, 50, 'BbVv × BbVv: four kinds of gamete each, ¼ apiece', 'f-t f-mid') + g.map((x, k) => mono(232 + k * 110, 100, x) + mono(130, 175 + k * 100, x)).join('')) +
      st(1, cells + txt(400, 540, 'each square: ¼ × ¼ = 1/16', 'f-t2 f-mid')) +
      st(2, [['k3s', '9', 'gray body, normal wings'], ['k1s', '3', 'gray, vestigial'], ['k6s', '3', 'black, normal'], ['k2s', '1', 'black, vestigial']].map(([c, n, t], k) =>
        `<rect class="${c}" x="760" y="${130 + k * 90}" width="60" height="60" rx="10"/>` + txt(850, 175 + k * 90, n, 'f-tb', 'font-size:40px') + txt(910, 172 + k * 90, t, 'f-t')).join('') +
        txt(1080, 520, 'B: gray · b: black · V: normal · v: vestigial', 'f-t2 f-mid', 'font-size:20px')));
  };

  /* Morgan's counts: linked */
  F.linked = () => {
    const rows = [['gray, normal', 965, 'parental'], ['black, vestigial', 944, 'parental'], ['gray, vestigial', 206, 'recombinant'], ['black, normal', 185, 'recombinant']];
    return svg(1480, 600,
      st(0, txt(740, 50, 'F1 (BbVv) × black vestigial (bbvv): expect 1 : 1 : 1 : 1', 'f-t f-mid') +
        rows.map(([t, n, k2], k) => txt(120, 130 + k * 70, t, 'f-t') + `<rect class="${k2 === 'parental' ? 'k3s' : 'k6s'}" x="420" y="${100 + k * 70}" width="${n * 0.45}" height="44" rx="8"/>` + txt(440 + n * 0.45, 132 + k * 70, n, 'f-tb')).join('') +
        `<path class="f-ink2" style="stroke-dasharray:8 6" d="M${420 + 575 * 0.45} 90V390"/>` + txt(420 + 575 * 0.45, 415, 'even: 575 each', 'f-t2 f-mid', 'font-size:20px')) +
      st(1, card(1000, 250, 440, 140, 'k3s') + txt(1220, 310, 'parental combinations', 'f-tb f-mid') + txt(1220, 355, 'far too many: genes travel together', 'f-t2 f-mid', 'font-size:20px')) +
      st(2, card(40, 450, 1400, 130, 'f-accsoft') + txt(740, 500, 'recombinants: 391 of 2,300 = 17%', 'f-tb f-mid', 'font-size:30px') + txt(740, 545, 'only a crossover in prophase I between them can make a gray vestigial fly', 'f-t f-mid')));
  };

  /* map: distances to a line */
  F.map = () => svg(1480, 560,
    st(0, `<path class="f-ink" style="stroke-width:10;stroke-linecap:round" d="M140 200H1340"/>` + txt(740, 120, 'the farther apart, the more often a crossover falls between', 'f-t f-mid')) +
    st(1, [[260, 'b'], [560, 'cn'], [940, 'vg']].map(([x, n]) => `<path class="f-ink" style="stroke-width:4" d="M${x} 180V220"/>` + mono(x, 260, n)).join('') +
      `<path class="k3l" style="stroke-width:3" d="M260 300H940"/>` + txt(600, 330, '17 map units', 'f-t f-mid') + `<path class="k1l" style="stroke-width:3" d="M260 370H560"/>` + txt(410, 400, '9', 'f-t f-mid') +
      `<path class="k6l" style="stroke-width:3" d="M560 370H940"/>` + txt(750, 400, '9.5', 'f-t f-mid') + txt(1160, 360, '9 + 9.5 > 17:', 'f-t2 f-mid') + txt(1160, 395, 'double crossovers hide', 'f-t2 f-mid')) +
    st(2, card(40, 440, 1400, 100, 'f-accsoft') + txt(740, 485, '1% recombination = 1 map unit, a centimorgan (cM)', 'f-tb f-mid', 'font-size:28px') +
      txt(740, 525, 'three pairwise distances fix the order: geometry, done before anyone knew genes were DNA', 'f-t2 f-mid')));

  /* checkpoints, from the Q&A */
  F.cdk = () => svg(1480, 520,
    st(0, `<circle class="k6s" cx="240" cy="160" r="70"/>` + txt(240, 170, 'cyclin', 'f-tb f-mid') + txt(330, 170, '+', 'f-tb f-mid', 'font-size:40px') + `<rect class="k1s" x="380" y="100" width="200" height="120" rx="20"/>` +
      txt(480, 170, 'CDK', 'f-tb f-mid') + arrow(620, 160, 760, 160) + txt(1000, 150, 'phosphorylates its targets:', 'f-t f-mid') + txt(1000, 190, 'past the checkpoint', 'f-tb f-mid')) +
    st(1, txt(740, 300, 'cyclin rises and falls; signals from outside push it up, neighbors hold it down', 'f-t f-mid')) +
    st(2, card(80, 360, 640, 130, 'k2s') + txt(400, 410, 'jam the gas', 'f-tb f-mid') + txt(400, 450, 'oncogene: always-on signal', 'f-t2 f-mid') +
      card(760, 360, 640, 130, 'k2s') + txt(1080, 410, 'cut the brake', 'f-tb f-mid') + txt(1080, 450, 'tumor suppressor, broken', 'f-t2 f-mid')));

  F.breeding = () => {
    const fl = (x, y, c) => I('fruit-fly-drosophila', x, y, 110, 110) + eye(x + 55, y + 140, c);
    return svg(1480, 330,
      fl(60, 40, 'w') + txt(210, 110, '×', 'f-tb f-mid', 'font-size:44px') + fl(250, 40, 'r') + txt(210, 250, 'the odd one × an unrelated fly', 'f-t2 f-mid') + arrow(400, 105, 520, 105) +
      fl(560, 40, 'r') + txt(710, 110, '×', 'f-tb f-mid', 'font-size:44px') + fl(750, 40, 'r') + txt(710, 250, 'cross the hybrids', 'f-t2 f-mid') + arrow(900, 105, 1020, 105) +
      Array.from({ length: 12 }, (_, k) => eye(1090 + (k % 6) * 58, 70 + Math.floor(k / 6) * 62, k === 3 || k === 7 || k === 10 ? 'w' : 'r')).join('') + txt(1235, 250, 'count', 'f-t f-mid'));
  };

  /* the same five genes on two maps */
  F.cm = () => {
    const bp = [120, 520, 600, 1100, 1180, 1360], g = [120, 230, 640, 760, 1240, 1360], n = ['a', 'b', 'c', 'd', 'e', 'f'];
    const bar = (y, xs) => `<rect class="k1s" x="120" y="${y}" width="1240" height="26" rx="13"/>` + xs.map((x) => `<path class="f-ink" style="stroke-width:5" d="M${x} ${y - 6}v38"/>`).join('');
    return svg(1480, 330, txt(120, 30, 'by base pairs', 'f-t') + bar(80, bp) + bp.map((x, k) => txt(x, 68, n[k], 'f-t f-mid', k ? '' : 'opacity:0')).join('') +
      bp.map((x, k) => `<path class="f-dash" d="M${x} 116L${g[k]} 210"/>`).join('') + bar(220, g) + txt(120, 300, 'by how often they are split up (cM)', 'f-t') +
      txt(560, 34, 'hot spot', 'f-t2 f-mid', 'fill:var(--k2)') + txt(330, 68, 'cold spot', 'f-t2 f-mid', 'fill:var(--k1)'));
  };
})();
