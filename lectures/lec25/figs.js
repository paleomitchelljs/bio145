/* Lecture 25 figures: the crosses, Mendel's numbers, dominance as paint, dose and pink flowers, a dominant poison,
 * one gene in two bodies (MC1R), many ways to break a protein, homozygous and heterozygous. Flowers drawn so they can
 * be colored (icons can't be recolored). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const COL = { P: '#8a4fc8', W: '#f4f2ee', K: '#e88fb3', R: '#d43a3a' };
  const flower = (x, y, c, s) => { s = s || 1; let g = ''; for (let k = 0; k < 5; k++) { const a = k * 72 * Math.PI / 180; g += `<circle cx="${(x + 22 * s * Math.cos(a)).toFixed(1)}" cy="${(y + 22 * s * Math.sin(a)).toFixed(1)}" r="${18 * s}" style="fill:${COL[c]};stroke:var(--ink-2);stroke-width:2"/>`; }
    return `<path style="stroke:var(--k3);stroke-width:5" d="M${x} ${y + 20 * s}V${y + 70 * s}"/>` + g + `<circle class="k6" cx="${x}" cy="${y}" r="${10 * s}"/>`; };

  /* P → F1 → F2 */
  F.crosses = () => svg(1480, 640,
    st(0, txt(60, 120, 'P', 'f-tb', 'font-size:44px') + flower(300, 90, 'P') + txt(380, 110, '×', 'f-tb f-mid', 'font-size:44px') + flower(460, 90, 'W') + txt(600, 110, 'true-breeding purple × true-breeding white', 'f-t2')) +
    st(1, txt(60, 300, 'F1', 'f-tb', 'font-size:44px') + [0, 1, 2, 3].map((k) => flower(240 + k * 90, 270, 'P', 0.8)).join('') + txt(640, 290, 'all purple: purple "dominates"', 'f-t')) +
    st(2, txt(60, 500, 'F2', 'f-tb', 'font-size:44px') + ['P', 'P', 'P', 'W'].map((c, k) => flower(240 + k * 90, 470, c, 0.8)).join('') + txt(640, 490, 'F1 × F1: white is back, a quarter of the time', 'f-t')) +
    st(3, card(1100, 540, 340, 90, 'f-accsoft') + txt(1200, 600, '3 : 1', 'f-tb f-mid', 'font-size:48px') + txt(1340, 595, 'no idea why', 'f-t2 f-mid')));

  /* his numbers */
  F.data = () => {
    const rows = [['seed shape', 'round 5,474', 'wrinkled 1,850', '2.96'], ['seed color', 'yellow 6,022', 'green 2,001', '3.01'], ['flower color', 'purple 705', 'white 224', '3.15'],
      ['pod shape', 'inflated 882', 'constricted 299', '2.95'], ['pod color', 'green 428', 'yellow 152', '2.82'], ['flower position', 'axial 651', 'terminal 207', '3.14'], ['stem length', 'tall 787', 'short 277', '2.84']];
    return svg(1480, 620, txt(80, 50, 'trait', 'f-t2') + txt(480, 50, 'dominant (F2)', 'f-t2') + txt(860, 50, 'recessive (F2)', 'f-t2') + txt(1260, 50, 'ratio', 'f-t2') + `<path class="f-thin" d="M60 70H1420"/>` +
      rows.map((r, k) => st(k < 3 ? 0 : 1, txt(80, 120 + k * 64, r[0], 'f-t') + txt(480, 120 + k * 64, r[1], 'f-t') + txt(860, 120 + k * 64, r[2], 'f-t') + txt(1260, 120 + k * 64, r[3] + ' : 1', 'f-tb'))).join('') +
      st(2, txt(740, 600, 'hundreds to thousands each: all round to 3', 'f-tb f-mid', 'fill:var(--accent-ink)')));
  };

  /* the back crosses */
  F.back = () => svg(1480, 480,
    st(0, flower(160, 140, 'P') + txt(260, 160, 'F1 × purple parent', 'f-t') + arrow(560, 150, 660, 150) + [0, 1, 2, 3].map((k) => flower(720 + k * 90, 130, 'P', 0.8)).join('') + txt(1100, 160, 'all purple', 'f-tb')) +
    st(1, flower(160, 330, 'P') + txt(260, 350, 'F1 × white parent', 'f-t') + arrow(560, 340, 660, 340) + ['P', 'W', 'P', 'W'].map((c, k) => flower(720 + k * 90, 320, c, 0.8)).join('') + txt(1100, 350, '1 : 1', 'f-tb')));

  /* dominance is paint on a blank flower */
  F.paint = () => svg(1480, 560,
    st(0, txt(740, 60, 'one gene makes a purple pigment; a broken copy makes nothing', 'f-t f-mid')) +
    st(1, flower(200, 200, 'P') + txt(200, 320, 'pigment + pigment', 'f-t2 f-mid') + txt(200, 355, 'purple', 'f-tb f-mid')) +
    st(2, flower(740, 200, 'P') + txt(740, 320, 'pigment + nothing', 'f-t2 f-mid') + txt(740, 355, 'purple', 'f-tb f-mid')) +
    st(3, flower(1280, 200, 'W') + txt(1280, 320, 'nothing + nothing', 'f-t2 f-mid') + txt(1280, 355, 'white', 'f-tb f-mid')) +
    st(4, card(200, 420, 1080, 110, 'f-accsoft') + txt(740, 470, 'dominant and recessive describe the phenotype,', 'f-tb f-mid', 'font-size:28px') + txt(740, 510, 'not the allele', 'f-tb f-mid', 'font-size:28px')));

  /* when dose matters: pink; when the protein is a poison: dominant */
  F.dose = () => svg(1480, 560,
    st(0, flower(160, 160, 'R') + flower(360, 160, 'K') + flower(560, 160, 'W') + txt(160, 280, '2 copies', 'f-t2 f-mid') + txt(360, 280, '1 copy', 'f-t2 f-mid') + txt(560, 280, 'none', 'f-t2 f-mid') +
      txt(360, 340, 'dose-dependent: in between', 'f-tb f-mid', 'font-size:28px')) +
    st(1, `<path class="f-thin" d="M740 40V370"/>` + I('human-brain', 820, 80, 180, 160) + txt(1160, 120, 'Huntington\'s', 'f-tb') + txt(1160, 170, 'one allele makes a poison', 'f-t2') +
      txt(1160, 210, 'one copy is enough: dominant', 'f-t2') + txt(1160, 280, 'acts around 40,', 'f-t2') + txt(1160, 315, 'after most people have had kids', 'f-t2')) +
    st(2, card(40, 400, 1400, 120, 'f-accsoft') + txt(740, 450, 'a bad allele lasts if it\'s harmless in heterozygotes, mild, or late', 'f-t f-mid') + txt(740, 490, 'a carrier: one working copy, one broken', 'f-t2 f-mid')));

  /* one gene, two bodies */
  F.mc1r = () => svg(1480, 510,
    st(0, `<rect class="k1s" x="560" y="60" width="360" height="80" rx="16"/>` + txt(740, 112, 'MC1R, one sequence', 'f-tb f-mid') + txt(740, 40, 'in a test tube: no hair, no color', 'f-t2 f-mid')) +
    st(1, arrow(640, 150, 400, 250) + I('man', 250, 240, 120, 200) + txt(380, 340, 'a man: reddish hair', 'f-t')) +
    st(2, arrow(840, 150, 1080, 250) + I('gecko', 1060, 250, 180, 150) + txt(1080, 430, 'a lizard: white scales', 'f-t')) +
    st(3, txt(740, 495, 'a gene makes a protein; the body around it decides what that does', 'f-tb f-mid', 'font-size:28px')));

  /* many alleles: many ways to break one protein */
  F.alleles = () => svg(1480, 520,
    st(0, `<rect class="k5s" x="200" y="100" width="1080" height="60" rx="12"/>` + txt(740, 140, 'the pigment protein, working', 'f-t f-mid') + flower(120, 120, 'P', 0.7)) +
    st(1, [300, 500, 720, 880, 1100].map((x, k) => `<rect class="k5s" x="200" y="${210 + k * 0}" width="0" height="0"/>` + `<path class="f-ink k2l" style="stroke-width:5" d="M${x - 16} ${230}l32 32M${x + 16} ${230}l-32 32"/>`).join('') +
      `<rect class="f-card" x="200" y="220" width="1080" height="54" rx="12" style="fill:none;stroke:var(--ink-2);stroke-dasharray:10 8"/>` + flower(120, 245, 'W', 0.7) + txt(740, 320, 'broken anywhere: white, every time', 'f-t f-mid')) +
    st(2, txt(740, 400, 'and different codons can make the same working protein', 'f-t2 f-mid') + txt(740, 450, 'two phenotypes; many alleles behind each', 'f-tb f-mid', 'fill:var(--accent-ink)')));

  /* homozygous, heterozygous: per locus */
  F.zygous = () => svg(1480, 520,
    st(0, I('zygote', 80, 120, 200, 200) + txt(180, 360, 'zyg: paired', 'f-t2 f-mid')) +
    st(1, card(360, 100, 500, 240, 'k3s') + txt(610, 160, 'homozygous', 'f-tb f-mid') + txt(610, 210, 'the same allele from each parent', 'f-t2 f-mid') + `<rect class="k5s" x="470" y="250" width="280" height="22" rx="11"/><rect class="k5s" x="470" y="284" width="280" height="22" rx="11"/>`) +
    st(2, card(900, 100, 500, 240, 'k6s') + txt(1150, 160, 'heterozygous', 'f-tb f-mid') + txt(1150, 210, 'two different alleles', 'f-t2 f-mid') + `<rect class="k5s" x="1010" y="250" width="280" height="22" rx="11"/><rect class="f-card" x="1010" y="284" width="280" height="22" rx="11" style="stroke:var(--ink-2)"/>`) +
    st(3, txt(740, 420, 'not a kind of person: you are both, at different loci', 'f-tb f-mid', 'font-size:28px') + txt(740, 465, 'a person has at most two alleles at a locus; a population can have hundreds', 'f-t2 f-mid')));

  /* the guess, and what he saw */
  F.luck = () => svg(1480, 340,
    st(0, txt(60, 50, 'the guess: blending', 'f-tb') + flower(120, 140, 'P') + txt(210, 160, '×', 'f-tb f-mid') + flower(300, 140, 'W') + arrow(370, 150, 450, 150) + `<g style="opacity:.55">` + flower(520, 140, 'P') + `</g>` + txt(350, 280, 'every trait would average out', 'f-t2 f-mid')) +
    st(1, `<path class="f-thin" d="M700 20V320"/>` + txt(760, 50, 'his peas', 'f-tb') + [['P', 'W', 'flower color'], ['P', 'W', '']].slice(0, 1).map(() => flower(820, 140, 'P') + flower(920, 140, 'W')).join('') + txt(870, 280, 'one or the other,', 'f-t2 f-mid') + txt(870, 312, 'nothing in between', 'f-t2 f-mid') +
      `<circle cx="1140" cy="160" r="40" style="fill:#e8c27a;stroke:var(--ink-2);stroke-width:2"/><circle cx="1240" cy="160" r="40" style="fill:#7fae5a;stroke:var(--ink-2);stroke-width:2"/>` + txt(1190, 280, 'yellow or green seeds,', 'f-t2 f-mid') + txt(1190, 312, 'on another chromosome', 'f-t2 f-mid')));

  F.truebreed = () => svg(1480, 330,
    txt(60, 60, 'true-breeding', 'f-tb') + flower(140, 150, 'P') + arrow(210, 160, 310, 160) + txt(260, 140, 'self', 'f-t2 f-mid') + [0, 1, 2, 3].map((k) => flower(380 + k * 80, 150, 'P', 0.8)).join('') + txt(480, 280, 'always purple', 'f-t2 f-mid') +
    `<path class="f-thin" d="M740 20V310"/>` + txt(800, 60, 'not', 'f-tb') + flower(880, 150, 'P') + arrow(950, 160, 1050, 160) + txt(1000, 140, 'self', 'f-t2 f-mid') + ['P', 'P', 'W', 'P'].map((c, k) => flower(1120 + k * 80, 150, c, 0.8)).join('') + txt(1240, 280, 'a white one turns up', 'f-t2 f-mid'));

  /* two factors, one passed on */
  F.factors = () => {
    const f = (x, y, c, r) => `<circle cx="${x}" cy="${y}" r="${r || 22}" style="fill:${COL[c]};stroke:var(--ink-2);stroke-width:3"/>`;
    return svg(1480, 340,
      st(0, flower(120, 90, 'P', 1.3) + `<rect class="f-card" x="200" y="60" width="150" height="80" rx="40"/>` + f(245, 100, 'P', 24) + f(305, 100, 'W', 24) + txt(240, 220, 'two factors', 'f-t f-mid')) +
      st(1, txt(560, 70, 'P + W', 'f-tb f-mid') + txt(560, 115, 'looks purple', 'f-t f-mid', 'fill:#8a4fc8') + txt(560, 220, 'one counts more', 'f-t f-mid')) +
      st(2, arrow(760, 80, 900, 50) + arrow(760, 120, 900, 150) + f(950, 45, 'P', 26) + f(950, 155, 'W', 26) + txt(1000, 55, 'half the time', 'f-t') + txt(1000, 165, 'half the time', 'f-t') + txt(1010, 240, 'one goes into each pollen grain or egg', 'f-t f-mid')));
  };
})();
