/* Lecture 21 figures: codon to tRNA, open and closed chromatin, chromatid against chromosome, a karyotype and trisomy,
 * genome sizes, and the cell cycle's logic. BioCartoon icons (D.ico). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const base = (x, y, b) => `<rect class="${{ A: 'k3s', T: 'k2s', U: 'k2s', G: 'k6s', C: 'k1s' }[b]}" x="${x}" y="${y}" width="56" height="56" rx="10"/>` + txt(x + 28, y + 38, b, 'f-tb f-mid', 'font-size:28px');

  /* DNA → mRNA → tRNA, one codon */
  F.codon = () => svg(1480, 520,
    st(0, txt(80, 120, 'DNA', 'f-tb') + 'TAC'.split('').map((b, k) => base(240 + k * 62, 80, b)).join('')) +
    st(1, arrow(330, 150, 330, 210) + txt(80, 270, 'mRNA', 'f-tb') + 'AUG'.split('').map((b, k) => base(240 + k * 62, 230, b)).join('') + txt(460, 270, 'complementary: A–U, C–G', 'f-t2')) +
    st(2, arrow(330, 300, 330, 360) + I('trna', 230, 340, 200, 170) + txt(460, 440, 'the tRNA that pairs with it carries one amino acid', 'f-t2')) +
    st(3, txt(1100, 200, '3 bases ≈ 1 nm', 'f-tb') + txt(1100, 245, '6.3 billion base pairs', 'f-t2') + txt(1100, 285, '≈ 2 m of DNA per cell', 'f-tb', 'fill:var(--accent-ink)')));

  /* open chromatin can be read; closed can't */
  F.chromatin = () => {
    const spool = (x) => `<rect class="k5s" x="${x - 36}" y="200" width="72" height="72" rx="20"/>` + `<path class="f-ink k1l" style="stroke-width:5;fill:none" d="M${x - 46} 220c30-20 62-20 92 0M${x - 46} 252c30-20 62-20 92 0"/>`;
    return svg(1480, 560,
      st(0, I('nucleosome', 60, 120, 180, 200) + txt(150, 360, 'nucleosome', 'f-tb f-mid') + txt(150, 400, 'DNA wound on histones', 'f-t2 f-mid')) +
      st(1, [380, 470, 560, 650].map(spool).join('') + `<path class="f-ink k1l" style="stroke-width:5" d="M330 236H340"/>` + txt(520, 340, 'closed: wound tight', 'f-t f-mid', 'fill:var(--k5)') + txt(520, 380, 'can\'t be read', 'f-t2 f-mid') +
        `<path class="f-ink k1l" style="stroke-width:5;fill:none" d="M700 236C760 180 820 300 880 236S1000 180 1060 236"/>` + txt(880, 340, 'open: unwound', 'f-t f-mid', 'fill:var(--k1)') + txt(880, 380, 'can be read', 'f-t2 f-mid') + spool(1110)) +
      st(2, I('pancreas', 1180, 60, 220, 150) + txt(1290, 240, 'a pancreas cell:', 'f-t2 f-mid') + txt(1290, 275, 'insulin gene open,', 'f-t2 f-mid') + txt(1290, 310, 'most others closed', 'f-t2 f-mid')) +
      st(3, card(200, 440, 1080, 90, 'f-accsoft') + txt(740, 495, 'same DNA in every cell; different parts open: different jobs', 'f-tb f-mid', 'font-size:28px')));
  };

  /* chromatid and chromosome */
  F.chromatid = () => {
    const rod = (x, y, cls) => `<rect class="${cls}" x="${x}" y="${y}" width="34" height="200" rx="17"/>`;
    return svg(1480, 560,
      st(0, rod(160, 140, 'k1s') + rod(240, 140, 'k2s') + txt(220, 380, 'before copying', 'f-tb f-mid') + txt(220, 420, 'one from mom, one from dad', 'f-t2 f-mid') + txt(220, 460, 'each: a chromatid = a chromosome', 'f-t2 f-mid')) +
      st(1, arrow(380, 240, 500, 240) + txt(440, 220, 'S phase', 'f-t2 f-mid') + I('chromosome', 560, 110, 150, 250) + I('chromosome-red', 740, 110, 150, 250) + `<circle class="k4" cx="635" cy="235" r="12"/><circle class="k4" cx="815" cy="235" r="12"/>` +
        txt(725, 400, 'after: a chromosome =', 'f-tb f-mid', 'font-size:28px') + txt(725, 436, '2 sister chromatids', 'f-tb f-mid', 'font-size:28px') + txt(725, 476, 'joined at the centromere', 'f-t2 f-mid', 'fill:var(--k4)')) +
      st(2, card(1000, 140, 440, 300, 'f-accsoft') + txt(1220, 200, 'human', 'f-tb f-mid') + txt(1220, 250, '23 pairs: 46 chromosomes', 'f-t f-mid') + txt(1220, 300, 'after copying: 92 chromatids', 'f-t f-mid') +
        txt(1220, 360, 'chromatin · chromatid · chromosome:', 'f-t2 f-mid') + txt(1220, 395, 'write them out until they separate', 'f-t2 f-mid')));
  };

  /* genome size has little to do with the organism */
  F.genomes = () => {
    const row = (y, i, ic, t, v, lab) => st(i, I(ic, 40, y - 30, 90, 70) + txt(150, y + 18, t, 'f-t') + `<rect class="k1s" x="720" y="${y - 10}" width="${Math.max(6, Math.log10(v) * 80 - 380)}" height="44" rx="8"/>` + txt(740 + Math.max(6, Math.log10(v) * 80 - 380), y + 20, lab, 'f-tb'));
    return svg(1480, 600, txt(720, 50, 'base pairs (log scale)', 'f-t2') +
      row(110, 0, 'e-coli', 'Carsonella (lives inside insect cells)', 1.6e5, '160 thousand') +
      row(200, 1, 'man', 'you', 6.3e9, '6.3 billion') +
      row(290, 2, 'salamander', 'salamanders: 2–3× apart, same body', 4e10, 'tens of billions') +
      row(380, 3, 'onion', 'onions: 7 to 32 pg of DNA, all onions', 3e10, '') +
      row(470, 4, 'flower', 'a plant (Paris japonica)', 1.49e11, '149 billion') +
      st(5, txt(740, 580, 'most DNA codes for nothing: size tracks other things, not complexity', 'f-tb f-mid', 'font-size:28px')));
  };

  /* the cycle, as a cell's to-do list */
  F.cycle = () => {
    const arc = (a0, a1, cls) => { const r = 200, cx = 420, cy = 300, p = (a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
      const [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path class="f-ink ${cls}" style="stroke-width:40;fill:none" d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}"/>`; };
    const lab = (a, t, sub) => { const r = 280, x = 420 + r * Math.cos(a * Math.PI / 180), y = 300 + r * Math.sin(a * Math.PI / 180); return txt(x.toFixed(1), y.toFixed(1), t, 'f-tb f-mid') + (sub ? txt(x.toFixed(1), (y + 34).toFixed(1), sub, 'f-t2 f-mid') : ''); };
    return svg(1480, 620,
      st(0, arc(-90, 40, 'k3l') + lab(-20, 'G1', 'grow') + txt(1000, 160, 'born half-sized: grow', 'f-t')) +
      st(1, arc(42, 150, 'k1l') + lab(100, 'S', 'copy the DNA') + txt(1000, 240, 'only one copy of each: copy it all', 'f-t')) +
      st(2, arc(152, 230, 'k6l') + lab(195, 'G2', 'grow again') + txt(1000, 320, 'copying cost a lot: build back up', 'f-t')) +
      st(3, arc(232, 268, 'k2l') + lab(255, 'M', 'divide') + txt(1000, 400, 'then divide', 'f-t')) +
      st(4, txt(420, 310, 'interphase', 'f-t2 f-mid') + txt(420, 340, 'G1 · S · G2', 'f-t2 f-mid') + card(940, 450, 500, 140, 'f-accsoft') + txt(1190, 500, 'mitosis: split the nucleus', 'f-t f-mid') + txt(1190, 545, 'cytokinesis: split the cell', 'f-t f-mid')));
  };
})();
