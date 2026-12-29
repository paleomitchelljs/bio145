/* Lecture 36 figures: the omics ladder, why proteins are hard to count, dimension reduction and clustering, a CRISPR
 * array, how bacteria use it, Cas9 as a tool, the two repairs, and the sickle-cell treatment. BioCartoon icons. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const line = (d, cls, w) => `<path class="${cls}" style="stroke-width:${w || 8};stroke-linecap:round;fill:none" d="${d}"/>`;
  const seg = (x, y, w, cls, lab, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h || 44}" rx="8" style="fill:var(--board)"/><rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h || 44}" rx="8"/>` + (lab ? txt(x + w / 2, y + (h || 44) / 2 + 8, lab, 'f-tb f-mid', 'font-size:20px') : '');

  /* the ladder */
  F.omics = () => {
    const L = [['genomics', 'the sequence: fixed, the same in every cell', 'k3s'], ['epigenomics', 'histone marks: which DNA is open', 'k5s'], ['transcriptomics', 'which mRNAs are being made', 'k1s'],
      ['proteomics', 'which proteins are there', 'k6s'], ['metabolomics', 'what they are doing: lipids, sugars', 'k2s']];
    return svg(1480, 600, L.map(([a, b, c], k) => st(k, card(80 + k * 50, 470 - k * 100, 860 - k * 50, 80, c) + txt(110 + k * 50, 520 - k * 100, a, 'f-tb') + txt(380 + k * 50, 520 - k * 100, b, 'f-t2', 'font-size:20px'))).join('') +
      st(5, arrow(1100, 520, 1100, 80) + txt(1130, 120, 'closer to what', 'f-t') + txt(1130, 155, 'a cell is doing,', 'f-t') + txt(1130, 220, 'harder to measure', 'f-tb') + txt(1130, 470, 'changes moment', 'f-t2') + txt(1130, 500, 'to moment above here', 'f-t2')));
  };

  /* why proteins are hard */
  F.hard = () => svg(1480, 480,
    st(0, card(60, 60, 640, 300, 'k1s') + txt(380, 120, 'RNA', 'f-tb f-mid', 'font-size:34px') + txt(380, 175, 'every piece pairs with a complement', 'f-t f-mid') + txt(380, 215, 'mature mRNAs all end in A\'s:', 'f-t2 f-mid') +
      txt(380, 250, 'one TTTT primer catches them all', 'f-t2 f-mid')) +
    st(1, card(780, 60, 640, 300, 'k6s') + txt(1100, 120, 'protein', 'f-tb f-mid', 'font-size:34px') + txt(1100, 175, 'no pairing rule, no shared tag', 'f-t f-mid') + txt(1100, 215, 'one antibody per protein;', 'f-t2 f-mid') +
      txt(1100, 250, 'and they fold, change, and get modified', 'f-t2 f-mid') + I('mass-spectrometer', 980, 280, 240, 90)));

  /* dimension reduction and clustering */
  F.reduce = () => {
    let seed = 5; const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const cl = [[360, 240, 'k1'], [560, 380, 'k3'], [760, 200, 'k6']];
    const dots = cl.map(([cx, cy, c]) => Array.from({ length: 18 }, () => `<circle cx="${(cx + (r() - 0.5) * 140).toFixed(0)}" cy="${(cy + (r() - 0.5) * 110).toFixed(0)}" r="9" style="fill:var(--${c})"/>`).join('')).join('');
    return svg(1480, 600,
      st(0, card(960, 40, 480, 110, 'f-card') + txt(1200, 88, '~20,000 genes:', 'f-tb f-mid') + txt(1200, 128, '20,000 ways to differ', 'f-t f-mid')) +
      st(1, `<path class="f-ink" style="stroke-width:3" d="M240 470V120M240 470H900"/>` + txt(570, 510, 'principal component 1', 'f-t2 f-mid') + `<text class="f-t2" transform="translate(205 300) rotate(-90)" text-anchor="middle">PC 2</text>` + dots) +
      st(2, cl.map(([cx, cy, c]) => `<ellipse cx="${cx}" cy="${cy}" rx="95" ry="75" style="fill:none;stroke:var(--${c});stroke-width:3;stroke-dasharray:8 6"/>`).join('') +
        txt(1190, 210, 'differences that travel together', 'f-t f-mid') + txt(1190, 250, 'collapse onto a few axes', 'f-t f-mid') + txt(1190, 310, 'clusters: liver vs pancreas cells,', 'f-t2 f-mid') + txt(1190, 345, 'or shared ancestry', 'f-t2 f-mid')) +
      st(3, card(940, 400, 500, 160, 'f-accsoft') + txt(1190, 450, 'every summary loses information', 'f-tb f-mid', 'font-size:24px') + txt(1190, 490, 'a small share of differences can look', 'f-t2 f-mid', 'font-size:20px') +
        txt(1190, 520, 'big once it\'s the axis you plot', 'f-t2 f-mid', 'font-size:20px')));
  };

  /* a CRISPR array */
  F.array = () => {
    const sp = ['k1s', 'k6s', 'k5s', 'k3s'];
    let x = 120, g = '';
    for (let k = 0; k < 4; k++) { g += `<path d="M${x} 210l25 -40l25 40z" style="fill:var(--k2)"/><path d="M${x + 50} 210l25 -40l25 40z" style="fill:var(--k2)"/>`; x += 100; if (k < 3) { g += seg(x, 188, 160, sp[k], 'spacer'); x += 160; } }
    return svg(1480, 600,
      st(0, line('M80 210H1240', 'k3l', 12) + g + txt(660, 120, 'repeats (palindromes, red) with spacers between: a CRISPR array', 'f-t f-mid') + txt(1240, 248, 'in the bacterial chromosome', 'f-t2 f-end', 'font-size:20px')) +
      st(1, txt(660, 290, 'clustered regularly interspaced short palindromic repeats', 'f-tb f-mid', 'font-size:28px') + txt(660, 330, 'and the proteins found next to them: CRISPR-associated, Cas1 … Cas9', 'f-t2 f-mid')) +
      st(2, card(80, 380, 1320, 180, 'f-accsoft') + txt(740, 430, 'the spacers match viruses (phages) that attacked this bacterium\'s ancestors', 'f-tb f-mid', 'font-size:26px') +
        txt(740, 480, 'named by people studying microbes for their own sake, not for a biotech future', 'f-t2 f-mid')));
  };

  /* bacterial immunity */
  F.immune = () => svg(1480, 620,
    st(0, I('bacteriophage-t4', 60, 40, 120, 171) + line('M200 120H420', 'k2l', 8) + txt(310, 100, 'phage DNA', 'f-t2 f-mid', 'font-size:20px') + arrow(440, 120, 540, 120) +
      card(560, 50, 420, 150, 'k5s') + txt(770, 105, 'Cas1 and Cas2', 'f-tb f-mid') + txt(770, 145, 'grab a piece before it takes over;', 'f-t2 f-mid', 'font-size:20px') + txt(770, 175, 'paste it into the array', 'f-t2 f-mid', 'font-size:20px') +
      arrow(990, 120, 1090, 120) + txt(1260, 110, 'a heritable memory', 'f-tb f-mid') + txt(1260, 150, 'of that virus', 'f-t2 f-mid')) +
    st(1, line('M120 300H500', 'k1l', 10) + `<path d="M500 300l25 -40l25 40z" style="fill:var(--k2)"/>` + txt(310, 280, 'spacer RNA', 'f-t2 f-mid', 'font-size:20px') + `<ellipse class="k6s" cx="330" cy="320" rx="240" ry="70" style="opacity:.4"/>` +
      txt(330, 420, 'Cas9 carries the spacer\'s RNA as a guide', 'f-t f-mid')) +
    st(2, line('M700 300H1400', 'k3l', 12) + seg(940, 278, 200, 'k1s') + txt(988, 307, 'match', 'f-tb f-mid', 'font-size:22px') + `<path class="k2l" style="stroke-width:6" d="M1040 240V360"/>` + txt(1050, 420, 'same virus again: Cas9 finds the match and cuts', 'f-t f-mid')) +
    st(3, card(60, 470, 1360, 120, 'f-accsoft') + txt(740, 520, 'an arms race older than photosynthesis: phages evolve to dodge it', 'f-tb f-mid', 'font-size:26px') +
      txt(740, 560, 'too late if the virus DNA gets in unseen: then it\'s just DNA', 'f-t2 f-mid')));

  /* the tool, and the two repairs */
  F.tool = () => svg(1480, 620,
    st(0, card(60, 40, 1360, 150, 'k6s') + txt(740, 95, 'write any guide you like: Cas9 cuts DNA wherever it matches, in any genome', 'f-tb f-mid', 'font-size:26px') +
      txt(740, 145, 'Jennifer Doudna and Emmanuelle Charpentier: Nobel Prize in Chemistry, 2020', 'f-t2 f-mid')) +
    st(1, line('M120 260H560M640 260H1080', 'k3l', 12) + `<path class="k2l" style="stroke-width:6" d="M600 220V300"/>` + txt(600, 340, 'a clean break in both strands', 'f-t f-mid')) +
    st(2, card(60, 380, 660, 210, 'k2s') + txt(390, 430, 'no template: the cell just rejoins it', 'f-tb f-mid', 'font-size:24px') + txt(390, 475, 'often losing or adding a few bases', 'f-t2 f-mid', 'font-size:20px') +
      txt(390, 520, 'not a multiple of 3: frameshift,', 'f-t2 f-mid', 'font-size:20px') + txt(390, 555, 'the gene is knocked out', 'f-tb f-mid', 'font-size:22px')) +
    st(3, card(760, 380, 660, 210, 'k3s') + txt(1090, 430, 'give it a template you designed', 'f-tb f-mid', 'font-size:24px') + txt(1090, 475, 'the cell\'s own repair copies it in', 'f-t2 f-mid', 'font-size:20px') +
      txt(1090, 520, '(template repair, as in replication)', 'f-t2 f-mid', 'font-size:20px') + txt(1090, 555, 'cut out, and replace', 'f-tb f-mid', 'font-size:22px')));

  /* sickle cell */
  F.casgevy = () => svg(1480, 520,
    st(0, I('bone-marrow', 80, 80, 90, 200) + txt(125, 330, 'take out', 'f-t2 f-mid') + txt(125, 360, 'marrow stem cells', 'f-t2 f-mid')) +
    st(1, arrow(220, 180, 340, 180) + card(360, 90, 420, 180, 'k6s') + txt(570, 150, 'CRISPR the switch', 'f-tb f-mid') + txt(570, 190, 'that shuts off fetal hemoglobin', 'f-t2 f-mid', 'font-size:20px') +
      txt(570, 225, 'so fetal hemoglobin comes back on', 'f-t2 f-mid', 'font-size:20px')) +
    st(2, arrow(800, 180, 920, 180) + card(940, 90, 260, 180, 'k2s') + txt(1070, 150, 'chemotherapy', 'f-tb f-mid', 'font-size:22px') + txt(1070, 190, 'clears the old', 'f-t2 f-mid', 'font-size:20px') + txt(1070, 220, 'marrow', 'f-t2 f-mid', 'font-size:20px') +
      arrow(1220, 180, 1300, 180) + I('red-blood-cell', 1320, 120, 120, 120) + txt(1380, 290, 'edited cells back in', 'f-t2 f-mid', 'font-size:20px')) +
    st(3, card(60, 390, 1360, 120, 'f-accsoft') + txt(740, 437, 'approved in 2023 for sickle-cell disease: a genetic disease, treated by editing', 'f-tb f-mid', 'font-size:26px') +
      txt(740, 482, 'very expensive; more in trials', 'f-t2 f-mid')));

  /* one genome; different genes on, minute to minute */
  F.dynamic = () => {
    const g = (x, on) => ['k1s', 'k3s', 'k6s', 'k5s', 'k2s'].map((c, k) => seg(x + k * 118, 60, 104, c) + (on[k] ? Array.from({ length: on[k] }, (_, j) => `<circle class="${c}" cx="${x + 52 + k * 118 + (j % 2 ? 16 : -16)}" cy="${140 + Math.floor(j / 2) * 34}" r="14"/>`).join('') : '')).join('');
    return svg(1480, 330, txt(350, 35, 'an hour after lunch', 'f-t f-mid') + g(60, [4, 1, 0, 2, 0]) + `<path class="f-thin" d="M740 10V300"/>` + txt(1120, 35, 'hungry', 'f-t f-mid') + g(830, [0, 1, 5, 2, 3]) + txt(350, 290, 'same five genes', 'f-t2 f-mid') + txt(1120, 290, 'different proteins', 'f-t2 f-mid'));
  };
})();
