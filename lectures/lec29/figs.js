/* Lecture 29 figures: the replication fork and its five enzymes, why the lagging strand comes in pieces, telomeres,
 * circle vs line, what a substitution or a frameshift does to the codons, the recipe, the central dogma, and reading
 * DNA to mRNA to anticodon to amino acid. BioCartoon icons (D.ico). Old strands k3 (green), new k1 (blue). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const mono = (x, y, s, cls, extra) => txt(x, y, s, cls || 'f-tb f-mid', 'font-family:var(--mono)' + (extra ? ';' + extra : ''));
  const line = (d, cls, w) => `<path class="${cls}" style="stroke-width:${w || 8};stroke-linecap:round;fill:none" d="${d}"/>`;

  /* the fork */
  F.fork = () => svg(1480, 620,
    st(0, line('M80 300H520', 'k3l') + line('M80 330H520', 'k3l') + line('M520 300Q600 300 700 160L1400 160', 'k3l') + line('M520 330Q600 330 700 470L1400 470', 'k3l') +
      txt(1420, 165, '3′', 'f-t2') + txt(1420, 475, '5′', 'f-t2') + txt(40, 305, '5′', 'f-t2') + txt(40, 335, '3′', 'f-t2')) +
    st(1, `<circle class="k6s" cx="560" cy="315" r="44"/>` + txt(560, 323, 'helicase', 'f-tb f-mid', 'font-size:20px') + `<rect class="k5s" x="380" y="270" width="80" height="90" rx="14"/>` +
      txt(420, 395, 'topoisomerase', 'f-t2 f-mid', 'font-size:20px') + txt(420, 420, 'eases the twist ahead', 'f-t2 f-mid', 'font-size:18px')) +
    st(2, line('M1360 200H760', 'k1l') + arrow(1000, 230, 780, 230, 'f-ink2') + txt(1060, 255, 'leading strand: one smooth run, toward the fork', 'f-t2', 'font-size:20px') + `<rect class="k1s" x="690" y="180" width="80" height="44" rx="12"/>` + txt(730, 210, 'pol', 'f-tb f-mid', 'font-size:20px')) +
    st(3, [[760, 980], [1010, 1230], [1260, 1380]].map(([a, b], k) => line(`M${a} 430H${b}`, 'k1l') + `<rect x="${a}" y="420" width="40" height="20" rx="4" style="fill:var(--k6)"/>`).join('') +
      arrow(800, 400, 980, 400, 'f-ink2') + txt(760, 540, 'lagging strand: built backward, in pieces (Okazaki fragments)', 'f-t2', 'font-size:20px') + txt(1280, 470, 'primer', 'f-t2 f-mid', 'font-size:18px')) +
    st(4, `<circle class="k2s" cx="995" cy="430" r="22"/><circle class="k2s" cx="1245" cy="430" r="22"/>` + txt(1120, 500, 'ligase stitches the pieces', 'f-t2 f-mid', 'font-size:20px') +
      card(40, 470, 600, 130, 'f-accsoft') + txt(340, 515, 'helicase · topoisomerase · primase', 'f-t f-mid') + txt(340, 560, 'polymerase · ligase', 'f-t f-mid')));

  /* telomeres */
  F.telomere = () => {
    const chrom = (y, n, lab) => `<rect class="k1s" x="${200 + (5 - n) * 40}" y="${y}" width="${880 - (5 - n) * 80}" height="40" rx="20"/>` +
      `<rect class="k6s" x="${200 + (5 - n) * 40}" y="${y}" width="${n * 40}" height="40" rx="20"/><rect class="k6s" x="${1080 - (5 - n) * 40 - n * 40}" y="${y}" width="${n * 40}" height="40" rx="20"/>` + txt(1180, y + 28, lab, 'f-t2');
    return svg(1480, 560,
      st(0, chrom(60, 5, 'young') + txt(240, 140, 'telomere: padding at each end', 'f-t2', 'font-size:20px')) +
      st(1, chrom(180, 3, 'many divisions on') + chrom(280, 1, 'more') + txt(640, 380, 'the very end of a line can\'t be copied: a little lost every division', 'f-t f-mid')) +
      st(2, card(80, 420, 640, 120, 'k3s') + txt(400, 470, 'easier to pad the ends', 'f-tb f-mid') + txt(400, 510, 'than reinvent copying', 'f-t2 f-mid') +
        card(760, 420, 640, 120, 'k5s') + txt(1080, 470, 'telomerase adds padding back', 'f-tb f-mid') + txt(1080, 510, 'in germ cells and some stem cells', 'f-t2 f-mid')));
  };

  /* circle vs line */
  F.circleline = () => svg(1480, 520,
    st(0, I('e-coli', 60, 30, 360, 92) + `<circle cx="240" cy="300" r="140" style="fill:none;stroke:var(--k3);stroke-width:10"/>` + `<circle cx="240" cy="160" r="14" style="fill:var(--accent-ink)"/>` +
      `<path class="k1l" style="stroke-width:10;fill:none" d="M200 166A140 140 0 0 0 103 270M280 166A140 140 0 0 1 377 270"/>` + txt(240, 480, 'one origin, two forks, meet around the back', 'f-t2 f-mid', 'font-size:22px')) +
    st(1, `<path class="f-thin" d="M520 40V500"/>` + line('M620 300H1400', 'k3l', 10) + [700, 860, 1030, 1200, 1340].map((x) => `<circle cx="${x}" cy="300" r="12" style="fill:var(--accent-ink)"/>` +
      line(`M${x - 40} 300H${x + 40}`, 'k1l', 10)).join('') + txt(1010, 220, 'a linear chromosome: many origins at once', 'f-t f-mid') + txt(1010, 380, 'eukaryotes copy 10–20× slower, so they need many', 'f-t2 f-mid')) +
    st(2, card(560, 410, 880, 90, 'f-accsoft') + txt(1000, 465, 'one uncaught error per 1–10 billion bases', 'f-tb f-mid')));

  /* what a mutation does to the codons */
  const CODONS = ['AAC', 'TTG', 'CCA', 'TGT', 'TCA', 'GCC', 'TAG'];
  const codrow = (y, cods, hl, lab, colors) => cods.map((c, k) => `<rect x="${330 + k * 130}" y="${y}" width="120" height="56" rx="10" class="${colors ? colors[k] : (k === cods.length - 1 && c === 'TAG' ? 'k2s' : 'f-card')}"` +
    `${hl && hl.includes(k) ? ' style="stroke:var(--accent-ink);stroke-width:4"' : ''}/>` + mono(390 + k * 130, y + 38, c, 'f-t f-mid')).join('') + txt(310, y + 36, lab, 'f-tb', 'text-anchor:end');
  F.effects = () => svg(1480, 620,
    st(0, codrow(40, CODONS, null, 'gene') + txt(400, 130, 'read in threes, start to stop', 'f-t2', 'font-size:22px')) +
    st(1, codrow(160, ['AAC', 'TTG', 'CCG', 'TGT', 'TCA', 'GCC', 'TAG'], [2], 'silent') + txt(1260, 195, 'CCA, CCG: both proline', 'f-t2', 'font-size:20px')) +
    st(2, codrow(260, ['AAC', 'TTG', 'ACA', 'TGT', 'TCA', 'GCC', 'TAG'], [2], 'missense') + txt(1260, 295, 'a new amino acid', 'f-t2', 'font-size:20px')) +
    st(3, codrow(360, ['AAC', 'TTG', 'CCA', 'TAG', '', '', ''], [3], 'nonsense').replace(/<rect[^>]*>\s*<text[^>]*><\/text>/g, '') + txt(1260, 395, 'early stop: cut short', 'f-t2', 'font-size:20px')) +
    st(4, card(40, 460, 1400, 130, 'f-accsoft') + txt(740, 510, 'a substitution changes one codon, at most', 'f-tb f-mid', 'font-size:28px') + txt(740, 555, 'silent · missense · nonsense', 'f-t f-mid')));

  /* frameshift */
  F.frameshift = () => {
    const seq = CODONS.join(''), ins = seq.slice(0, 1) + 'C' + seq.slice(1);
    const cut = (s) => Array.from({ length: Math.floor(s.length / 3) }, (_, k) => s.slice(k * 3, k * 3 + 3));
    const shifted = cut(ins).slice(0, 7);
    return svg(1480, 520,
      st(0, codrow(40, CODONS, null, 'gene')) +
      st(1, codrow(180, shifted, [0, 1, 2, 3, 4, 5, 6], 'insert a C', shifted.map(() => 'k6s')) + txt(330, 280, 'second base: a C slipped in', 'f-t2', 'font-size:20px')) +
      st(2, txt(1150, 300, 'every codon after it changes;', 'f-t f-mid') + txt(1150, 340, 'the stop is gone', 'f-tb f-mid', 'fill:var(--k2)')) +
      st(3, card(40, 390, 1400, 110, 'f-accsoft') + txt(740, 440, 'insertions and deletions: frameshifts', 'f-tb f-mid', 'font-size:28px') + txt(740, 480, 'they change how it\'s read from there on, not just one letter', 'f-t2 f-mid')));
  };

  /* the recipe */
  F.recipe = () => svg(1480, 520,
    st(0, I('laptop', 60, 80, 220, 150) + txt(170, 280, 'recipe: DNA', 'f-tb f-mid') + arrow(300, 160, 420, 160) + I('chef', 460, 40, 100, 248) + txt(510, 320, 'cooking:', 'f-tb f-mid') +
      txt(510, 355, 'gene expression', 'f-t2 f-mid') + arrow(600, 160, 720, 160) + I('bread-loaf', 760, 70, 220, 180) + txt(870, 280, 'the dish: protein', 'f-tb f-mid')) +
    st(1, card(1040, 60, 400, 260, 'f-accsoft') + txt(1240, 110, 'same recipe, different results:', 'f-t f-mid') + txt(1240, 160, 'a hot tent, warm butter,', 'f-t2 f-mid') + txt(1240, 195, 'hard water, other flour', 'f-t2 f-mid') +
      txt(1240, 260, 'you eat the dish', 'f-tb f-mid')) +
    st(2, txt(740, 440, 'DNA does nothing on its own; proteins do the work', 'f-tb f-mid', 'font-size:28px')));

  /* central dogma */
  F.dogma = () => svg(1480, 560,
    st(0, card(60, 80, 300, 120, 'k3s') + txt(210, 150, 'DNA', 'f-tb f-mid', 'font-size:40px') + arrow(370, 140, 520, 140) + txt(445, 120, 'transcription', 'f-t2 f-mid', 'font-size:18px') +
      card(530, 80, 300, 120, 'k1s') + txt(680, 150, 'mRNA', 'f-tb f-mid', 'font-size:40px') + arrow(840, 140, 990, 140) + txt(915, 120, 'translation', 'f-t2 f-mid', 'font-size:18px') +
      card(1000, 80, 400, 120, 'k6s') + txt(1200, 150, 'protein', 'f-tb f-mid', 'font-size:40px') + txt(210, 240, 'stores', 'f-t2 f-mid') + txt(680, 240, 'carries', 'f-t2 f-mid') + txt(1200, 240, 'works', 'f-t2 f-mid')) +
    st(1, I('trna', 520, 300, 160, 158) + txt(700, 360, 'tRNA: anticodon at one end,', 'f-t2') + txt(700, 395, 'amino acid at the other', 'f-t2') + I('ribosome', 300, 320, 130, 120) + txt(365, 470, 'rRNA builds the chain', 'f-t2 f-mid', 'font-size:20px')) +
    st(2, card(1090, 300, 360, 200, 'f-accsoft') + txt(1270, 350, 'which amino acid goes', 'f-t f-mid') + txt(1270, 385, 'with which anticodon:', 'f-t f-mid') + txt(1270, 430, 'arbitrary, and the same', 'f-tb f-mid') + txt(1270, 465, 'in nearly all life', 'f-tb f-mid')));

  /* reading it */
  F.readcode = () => {
    const dna = ['AAT', 'CGG', 'CAC'], mrna = ['UUA', 'GCC', 'GUG'], anti = ['AAU', 'CGG', 'CAC'], aa = ['Leu', 'Ala', 'Val'];
    const row = (y, lab, arr, cls) => txt(300, y + 38, lab, 'f-tb', 'text-anchor:end') + arr.map((c, k) => `<rect class="${cls}" x="${340 + k * 220}" y="${y}" width="200" height="56" rx="10"/>` + mono(440 + k * 220, y + 38, c, 'f-t f-mid')).join('');
    return svg(1480, 560,
      st(0, row(40, 'DNA (template)', dna, 'k3s')) +
      st(1, row(140, 'mRNA', mrna, 'k1s') + txt(1060, 178, 'pair it: A→U, T→A, C→G, G→C', 'f-t2', 'font-size:20px')) +
      st(2, row(240, 'tRNA anticodon', anti, 'k5s') + txt(1060, 278, 'pair it back: matches the DNA, with U for T', 'f-t2', 'font-size:20px')) +
      st(3, row(340, 'amino acid', aa, 'k6s') + txt(1060, 378, 'from the codon chart, using mRNA', 'f-t2', 'font-size:20px')) +
      st(4, card(40, 440, 1400, 100, 'f-accsoft') + txt(740, 485, '64 codons, 20 amino acids: lots of redundancy', 'f-tb f-mid') + txt(740, 525, 'AUG starts (methionine); UAA, UAG, UGA stop', 'f-t2 f-mid')));
  };

  /* fix it before the copy, or it stops being a mismatch */
  F.mismatch = () => {
    const p = (x, y, a, b, cls) => card(x, y, 170, 80, cls || 'f-card') + mono(x + 85, y + 53, a + '–' + b, 'f-tb f-mid');
    return svg(1480, 360, p(60, 130, 'G', 'T', 'k2s') + txt(145, 250, 'a mismatch', 'f-t f-mid') + arrow(250, 150, 420, 80) + txt(300, 85, 'repaired', 'f-t2 f-mid', 'fill:var(--k3)') + p(440, 30, 'G', 'C', 'k3s') + txt(640, 82, 'back to normal', 'f-t') +
      arrow(250, 190, 420, 260) + txt(300, 262, 'copied', 'f-t2 f-mid', 'fill:var(--k2)') + p(440, 220, 'G', 'C', 'k3s') + p(640, 220, 'A', 'T', 'k6s') + txt(840, 255, 'both pair perfectly:', 'f-t') + txt(840, 292, 'nothing left to spot. A mutation.', 'f-t', 'fill:var(--k2)'));
  };

  F.universal = () => svg(1480, 300, card(60, 60, 330, 120, 'k3s') + txt(225, 112, 'jellyfish gene', 'f-tb f-mid', 'font-size:28px') + txt(225, 150, 'for a glowing protein', 'f-t2 f-mid') + arrow(410, 120, 540, 120) + I('e-coli', 560, 50, 340, 130) + txt(730, 230, 'E. coli reads it', 'f-t f-mid') + arrow(920, 120, 1050, 120) +
    `<ellipse cx="1240" cy="115" rx="160" ry="58" style="fill:#7be07b;stroke:var(--k3);stroke-width:4"/>` + txt(1240, 230, 'and glows green', 'f-t f-mid'));
})();
