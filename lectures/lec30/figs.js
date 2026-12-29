/* Lecture 30 figures: the RNAs, the transcription bubble, the three RNA polymerases, the promoter as a big target,
 * a bacterial operon, the trade-off, a eukaryotic mRNA's anatomy, splicing, alternative splicing, enhancers.
 * BioCartoon icons (D.ico). DNA k3 (green), RNA k1 (blue). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const line = (d, cls, w) => `<path class="${cls}" style="stroke-width:${w || 8};stroke-linecap:round;fill:none" d="${d}"/>`;
  const seg = (x, y, w, cls, lab, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h || 44}" rx="8" style="fill:var(--board)"/><rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h || 44}" rx="8"/>` + (lab ? txt(x + w / 2, y + (h || 44) / 2 + 8, lab, 'f-tb f-mid', 'font-size:20px') : '');
  const EX = ['k1s', 'k3s', 'k2s', 'k5s', 'k6s'];

  /* RNA does the work */
  F.rnas = () => svg(1480, 560,
    st(0, [['mRNA', 'carries a gene\'s message out', 'mrna-5-cap', 98, 36], ['tRNA', 'brings the amino acids', 'trna', 82, 81], ['rRNA', 'the ribosome\'s core', 'ribosome', 56, 52]].map(([n, t, ic, w, h], k) =>
      card(40 + k * 470, 60, 440, 250, 'k1s') + I(ic, 260 + k * 470 - w * 0.8, 84, w * 1.6, h * 1.6) + txt(260 + k * 470, 250, n, 'f-tb f-mid', 'font-size:32px') + txt(260 + k * 470, 290, t, 'f-t2 f-mid')).join('')) +
    st(1, txt(740, 370, 'plus snRNA, microRNA, long noncoding RNA, and more', 'f-t f-mid')) +
    st(2, card(40, 410, 1400, 130, 'f-accsoft') + txt(740, 460, 'ribozyme: RNA that does a job, like an enzyme', 'f-tb f-mid', 'font-size:28px') +
      txt(740, 505, 'QT45: 45 nucleotides of RNA that can copy itself (Science, 2026); but RNA falls apart fast, so DNA stores', 'f-t2 f-mid')));

  /* transcription: one strand, per gene */
  F.bubble = () => svg(1480, 600,
    st(0, line('M60 200H500Q560 200 600 140H980Q1020 200 1080 200H1420', 'k3l') + line('M60 230H500Q560 230 600 290H980Q1020 230 1080 230H1420', 'k3l') +
      txt(636, 116, 'coding (non-template) strand', 'f-t2 f-mid', 'font-size:20px') + txt(660, 330, 'template strand', 'f-tb f-mid', 'font-size:22px')) +
    st(1, line('M640 265H930', 'k1l') + line('M930 265Q980 330 1100 380H1300', 'k1l') + `<ellipse class="k6s" cx="870" cy="215" rx="140" ry="110" style="opacity:.35"/>` + txt(870, 222, 'RNA polymerase', 'f-tb f-mid', 'font-size:22px') +
      txt(1210, 420, 'mRNA, 5′ → 3′', 'f-t f-mid', 'fill:var(--k1)')) +
    st(2, card(40, 450, 1400, 120, 'f-accsoft') + txt(740, 500, 'only one strand is copied, and which one depends on the gene', 'f-tb f-mid', 'font-size:26px') +
      txt(740, 540, 'RNA nucleotides (ribose, and U for T); no primer needed', 'f-t2 f-mid')));

  /* three polymerases */
  F.pols = () => svg(1480, 460,
    [['I', 'rRNA', 'k5s'], ['II', 'mRNA', 'k1s'], ['III', 'tRNA (and a small rRNA)', 'k3s']].map(([n, r, c], k) => st(k, card(80 + k * 450, 80, 420, 220, c) + txt(290 + k * 450, 160, 'RNA pol ' + n, 'f-tb f-mid', 'font-size:34px') +
      txt(290 + k * 450, 230, 'makes ' + r, 'f-t f-mid'))).join('') +
    st(3, txt(740, 380, 'only mRNA gets translated; rRNA and tRNA are the finished product', 'f-t f-mid')));

  /* a 3-base target is too small */
  F.target = () => svg(1480, 600,
    st(0, line('M60 300H1420', 'k3l', 14) + `<rect x="1020" y="285" width="36" height="30" style="fill:var(--k2)"/>` + txt(1038, 400, 'start codon: 3 bases', 'f-t2 f-mid') +
      I('rna-polymerase', 120, 100, 156, 102) + txt(300, 70, 'no eyes, no plan: it bumps into DNA at random', 'f-t')) +
    st(1, `<rect class="k6s" x="760" y="280" width="200" height="40" rx="8"/>` + txt(860, 355, 'promoter', 'f-tb f-mid')) +
    st(2, [[820, 240, 50], [900, 230, 45], [760, 220, 40], [860, 180, 42], [940, 190, 36], [800, 160, 38], [880, 130, 34]].map(([x, y, r], k) =>
      `<circle class="${['k1s', 'k5s', 'k6s'][k % 3]}" cx="${x}" cy="${y}" r="${r}"/>`).join('') + txt(1100, 170, 'proteins that bind proteins', 'f-t') + txt(1100, 210, 'that bind proteins: a big glob', 'f-t')) +
    st(3, card(60, 440, 1360, 130, 'f-accsoft') + txt(740, 490, 'a bigger target: polymerase bumps into it sooner', 'f-tb f-mid', 'font-size:28px') + txt(740, 535, 'and the proteins in the glob are where regulation happens', 'f-t2 f-mid')));

  /* initiation, elongation, termination */
  F.ietm = () => svg(1480, 420,
    line('M60 220H1420', 'k3l', 12) + seg(140, 198, 220, 'k6s', 'promoter') + seg(420, 198, 160, 'f-card', '5′ UTR') + seg(580, 198, 520, 'k1s', 'start … coding … stop') + seg(1100, 198, 160, 'f-card', '3′ UTR') +
    st(0, txt(470, 140, 'initiation: bind at the promoter', 'f-t2 f-mid', 'font-size:22px') + arrow(470, 150, 470, 190)) +
    st(1, line('M420 300H1100', 'k1l', 10) + arrow(900, 330, 1080, 330, 'f-ink2') + txt(760, 370, 'elongation: no primer; the RNA is the product', 'f-t2 f-mid', 'font-size:22px')) +
    st(2, line('M1100 300H1260', 'k1l', 10) + txt(1200, 120, 'termination:', 'f-t2 f-mid', 'font-size:22px') + txt(1200, 150, 'past the stop codon', 'f-t2 f-mid', 'font-size:22px') + arrow(1200, 160, 1200, 192)));

  /* a bacterial operon */
  F.operon = () => svg(1480, 560,
    st(0, line('M60 160H1420', 'k3l', 12) + seg(120, 138, 180, 'k6s', 'promoter') + seg(340, 138, 280, 'k1s', 'gene 1') + seg(640, 138, 280, 'k3s', 'gene 2') + seg(940, 138, 280, 'k5s', 'gene 3')) +
    st(1, line('M340 240H1220', 'k1l', 10) + txt(780, 306, 'one transcript, three proteins: always made together, in step', 'f-t f-mid')) +
    st(2, [440, 760, 1080].map((x) => I('ribosome', x - 40, 196, 80, 74)).join('') + txt(780, 350, 'no nucleus: ribosomes translate while it\'s still being copied', 'f-t2 f-mid')) +
    st(3, card(60, 390, 660, 150, 'k3s') + txt(390, 450, 'bacteria: fast and good', 'f-tb f-mid') + txt(390, 495, 'can\'t make less of just one', 'f-t2 f-mid') +
      card(760, 390, 660, 150, 'k6s') + txt(1090, 450, 'eukaryotes: cheap and good', 'f-tb f-mid') + txt(1090, 495, 'fine control, at a cost in time and waste', 'f-t2 f-mid')));

  /* a mature eukaryotic mRNA */
  F.mrna = () => svg(1480, 460,
    st(0, `<circle class="k6s" cx="110" cy="200" r="34"/>` + txt(110, 208, 'G', 'f-tb f-mid') + txt(110, 280, '5′ cap', 'f-t2 f-mid') + seg(160, 178, 200, 'f-card', '5′ UTR') +
      seg(360, 178, 520, 'k1s', 'coding: AUG … stop') + seg(880, 178, 320, 'f-card', '3′ UTR') + seg(1200, 178, 220, 'k5s', 'AAAAAAAA') + txt(1310, 280, 'poly-A tail', 'f-t2 f-mid')) +
    st(1, txt(260, 120, 'untranslated', 'f-t2 f-mid', 'font-size:20px') + txt(1040, 120, 'untranslated, and long', 'f-t2 f-mid', 'font-size:20px')) +
    st(2, card(60, 320, 1360, 110, 'f-accsoft') + txt(740, 368, 'tags that track the editing, get it out of the nucleus,', 'f-t f-mid') + txt(740, 405, 'help the ribosome find the start, and make it last longer', 'f-t f-mid')));

  /* splicing */
  F.splice = () => {
    const ex = [[120, 160], [400, 120], [660, 180], [980, 140]];
    return svg(1480, 560,
      st(0, line('M80 120H1240', 'k3l', 12) + ex.map(([x, w], k) => seg(x, 98, w, EX[k], 'exon ' + (k + 1))).join('') + txt(1300, 128, 'DNA', 'f-tb') +
        [[280, 400], [520, 660], [840, 980]].map(([a, b]) => txt((a + b) / 2, 80, 'intron', 'f-t2 f-mid', 'font-size:20px')).join('')) +
      st(1, line('M80 240H1240', 'k1l', 10) + ex.map(([x, w], k) => seg(x, 218, w, EX[k])).join('') + txt(1300, 248, 'pre-mRNA', 'f-tb') +
        [[280, 400], [520, 660], [840, 980]].map(([a, b]) => `<ellipse class="k6s" cx="${(a + b) / 2}" cy="290" rx="${(b - a) / 2}" ry="26" style="opacity:.6"/>`).join('') + txt(660, 340, 'snRNPs cut the introns out and join the exons', 'f-t2 f-mid', 'font-size:20px')) +
      st(2, (() => { let x = 260, g = ''; ex.forEach(([, w], k) => { g += seg(x, 380, w, EX[k], 'exon ' + (k + 1)); x += w; }); return g; })() + txt(1100, 410, 'mature mRNA', 'f-tb')) +
      st(3, card(60, 460, 1360, 80, 'f-accsoft') + txt(740, 510, 'exons are expressed; introns intervene, and usually make up most of the gene', 'f-tb f-mid', 'font-size:24px')));
  };

  /* alternative splicing */
  F.altsplice = () => {
    const ex = [0, 1, 2, 3, 4];
    const mrna = (y, keep, lab) => { let x = 300, g = ''; keep.forEach((k) => { g += seg(x, y, 150, EX[k], String(k + 1)); x += 150; }); return g + txt(260, y + 30, lab, 'f-t2', 'text-anchor:end'); };
    return svg(1480, 520,
      st(0, mrna(60, ex, 'all five') + txt(1100, 90, 'one gene', 'f-t2')) +
      st(1, mrna(160, [0, 1, 3, 4], 'skip 3')) +
      st(2, mrna(260, [0, 1, 2, 4], 'skip 4') + txt(1100, 290, 'different proteins', 'f-tb') + txt(1100, 330, 'from one gene', 'f-tb')) +
      st(3, txt(740, 440, 'more flexibility, bought with more copying than the protein needs', 'f-t f-mid')));
  };

  /* enhancers */
  F.enhancer = () => svg(1480, 520,
    st(0, line('M60 380H1420', 'k3l', 12) + seg(1000, 358, 140, 'k6s', 'promoter') + seg(1140, 358, 240, 'k1s', 'gene A') + seg(200, 358, 600, 'f-card') + txt(300, 345, 'an intron of gene B', 'f-t2 f-mid', 'font-size:20px') +
      `<rect class="k2s" x="420" y="358" width="120" height="44" rx="8"/>` + txt(480, 440, 'enhancer for gene A', 'f-tb f-mid', 'fill:var(--k2)')) +
    st(1, `<path class="k3l" style="stroke-width:10;fill:none" d="M540 360Q760 60 1000 360"/>` + `<circle class="k5s" cx="760" cy="200" r="40"/>` + `<circle class="k6s" cx="820" cy="230" r="34"/>` +
      txt(760, 80, 'proteins bind it and bend the DNA,', 'f-t f-mid') + txt(760, 120, 'carrying polymerase to gene A', 'f-t f-mid')));

  F.toRibosome = () => svg(1480, 300, I('nuclear-pore', 60, 40, 230, 160) + txt(175, 250, 'out the pore', 'f-t f-mid') + arrow(320, 120, 480, 120) + I('ribosome', 520, 30, 210, 190) + txt(625, 260, 'ribosome', 'f-t f-mid') + arrow(930, 120, 770, 120) + I('trna', 970, 20, 210, 200) + txt(1075, 260, 'tRNA brings amino acids', 'f-t f-mid'));
})();
