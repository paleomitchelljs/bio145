/* Lecture 33 figures: the lac operon in three conditions, histone tails, the transcription set-up, the layers of
 * regulation, the RNA zoo, nested replicators, where introns came from, the intron's motif, and why DNA uses T.
 * BioCartoon icons (D.ico). DNA k3, RNA k1. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const line = (d, cls, w) => `<path class="${cls}" style="stroke-width:${w || 8};stroke-linecap:round;fill:none" d="${d}"/>`;
  const seg = (x, y, w, cls, lab, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h || 44}" rx="8" style="fill:var(--board)"/><rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h || 44}" rx="8"/>` + (lab ? txt(x + w / 2, y + (h || 44) / 2 + 8, lab, 'f-tb f-mid', 'font-size:20px') : '');
  const mono = (x, y, s, cls) => txt(x, y, s, cls || 'f-tb f-mid', 'font-family:var(--mono)');

  /* the operon, in a row */
  const operon = (y) => line(`M60 ${y + 22}H1420`, 'k3l', 12) + seg(100, y, 150, 'k6s', 'CAP site') + seg(250, y, 170, 'k5s', 'promoter') + seg(420, y, 150, 'k2s', 'operator') +
    seg(600, y, 260, 'k1s', 'lacZ') + seg(860, y, 260, 'k1s', 'lacY') + seg(1120, y, 260, 'k1s', 'lacA');
  F.lac = () => svg(1480, 640,
    st(0, operon(120) + txt(990, 100, 'three genes, one transcript: lacZ is β-galactosidase (lactase)', 'f-t2 f-mid', 'font-size:20px')) +
    st(1, `<ellipse class="k5s" cx="335" cy="78" rx="70" ry="36"/>` + txt(335, 85, 'pol', 'f-tb f-mid', 'font-size:20px') + `<rect class="k2s" x="440" y="48" width="110" height="70" rx="20"/>` +
      txt(495, 90, 'repressor', 'f-tb f-mid', 'font-size:18px') + txt(740, 220, 'no lactose: the repressor sits on the operator; polymerase can\'t get past', 'f-t f-mid')) +
    st(2, card(40, 270, 680, 170, 'k3s') + txt(380, 320, 'lactose arrives', 'f-tb f-mid') + txt(380, 360, 'allolactose binds the repressor (allosteric):', 'f-t2 f-mid', 'font-size:20px') +
      txt(380, 390, 'it lets go; transcription runs', 'f-t2 f-mid', 'font-size:20px') + txt(380, 420, 'lactose used up → repressor back on', 'f-t2 f-mid', 'font-size:20px')) +
    st(3, card(760, 270, 680, 170, 'k6s') + txt(1100, 320, 'glucose runs low', 'f-tb f-mid') + txt(1100, 360, 'cAMP rises; cAMP + CAP binds the CAP site', 'f-t2 f-mid', 'font-size:20px') +
      txt(1100, 390, 'and pulls polymerase in: a lot more made', 'f-t2 f-mid', 'font-size:20px')) +
    st(4, [['no lactose', 'none'], ['lactose + glucose', 'a little'], ['lactose, no glucose', 'a lot']].map(([a, b], k) => card(60 + k * 460, 480, 440, 130, k === 2 ? 'f-accsoft' : 'f-card') +
      txt(280 + k * 460, 530, a, 'f-t f-mid') + txt(280 + k * 460, 580, b, 'f-tb f-mid', 'font-size:30px')).join('')));

  /* histone tails */
  F.histone = () => svg(1480, 560,
    st(0, I('nucleosome', 80, 60, 260, 309) + txt(210, 410, 'eight histone proteins,', 'f-t2 f-mid') + txt(210, 440, 'DNA wrapped around', 'f-t2 f-mid') +
      line('M330 160Q420 120 520 160', 'f-ink2', 4) + txt(540, 170, 'tails stick out: change their charge,', 'f-t') + txt(540, 210, 'change how tight the DNA wraps', 'f-t')) +
    st(1, card(500, 260, 440, 160, 'k3s') + txt(720, 310, 'acetylation', 'f-tb f-mid') + txt(720, 355, 'opens it', 'f-t f-mid') + txt(720, 390, 'remove the acetyl: closes', 'f-t2 f-mid', 'font-size:20px')) +
    st(2, card(980, 260, 460, 160, 'k5s') + txt(1210, 310, 'methylation', 'f-tb f-mid') + txt(1210, 355, 'opens or closes,', 'f-t f-mid') + txt(1210, 390, 'depending on which spot', 'f-t2 f-mid', 'font-size:20px')) +
    st(3, mono(860, 480, 'H3K4me3: open', 'f-t f-mid') + mono(1240, 480, 'H3K9me3: closed', 'f-t f-mid') + txt(1050, 530, 'histone 3 · lysine (K) 4 or 9 · three methyls', 'f-t2 f-mid', 'font-size:20px')));

  /* transcription set-up */
  F.setup = () => svg(1480, 560,
    st(0, line('M60 360H1420', 'k3l', 12) + seg(700, 338, 200, 'k6s', 'TATA box') + seg(900, 338, 80, 'k3s', 'start') + seg(980, 338, 400, 'k1s', 'gene') + txt(800, 430, 'promoter: where polymerase binds', 'f-t2 f-mid', 'font-size:20px')) +
    st(1, seg(140, 338, 140, 'k2s', 'enh') + seg(360, 338, 140, 'k2s', 'enh') + txt(320, 430, 'enhancers: any number, upstream', 'f-t2 f-mid', 'font-size:20px')) +
    st(2, `<circle class="k5s" cx="210" cy="300" r="34"/><circle class="k5s" cx="430" cy="300" r="34"/>` + txt(320, 240, 'transcription factors', 'f-tb f-mid') +
      `<path class="k3l" style="stroke-width:6;fill:none;stroke-dasharray:10 8" d="M430 300Q600 120 760 300"/>` + `<ellipse class="k5s" cx="800" cy="300" rx="80" ry="34"/>` + txt(800, 306, 'RNA pol', 'f-tb f-mid', 'font-size:20px')) +
    st(3, card(60, 40, 1360, 130, 'f-accsoft') + txt(740, 90, 'transcription factors are other genes\' proteins, often switched on by a signal from another cell:', 'f-t f-mid') +
      txt(740, 135, 'cell communication and gene regulation are one story', 'f-tb f-mid', 'font-size:28px')));

  /* the layers */
  F.layers = () => {
    const L = [['chromatin', 'open or closed: any transcripts at all?', 'k3s'], ['transcription', 'promoters, enhancers, TFs (operators, CAP): how many transcripts?', 'k1s'],
      ['processing', 'cap, splicing, tail: which protein?', 'k5s'], ['stability', '3′ UTR, tail length, microRNAs: how long it lasts', 'k6s'], ['translation', '5′ UTR: how fast it\'s read', 'k2s']];
    return svg(1480, 600, L.map(([a, b, c], k) => st(k, card(80 + k * 40, 30 + k * 96, 1320 - k * 80, 80, c) + txt(120 + k * 40, 80 + k * 96, a, 'f-tb') + txt(470, 80 + k * 96, b, 'f-t'))).join('') +
      st(5, txt(740, 545, '5 transcripts × 5 proteins = 25 · 5 × 3 = 15 · 15 × 1 = 15: different steps, same result', 'f-t2 f-mid')));
  };

  /* the RNA zoo */
  F.zoo = () => {
    const G = [['make proteins', 'mRNA · tRNA · rRNA', 'k1s'], ['tune ribosomes', 'snoRNA', 'k5s'], ['splice', 'snRNA (the spliceosome)', 'k3s'], ['regulate', 'microRNA (3′ UTR) · lncRNA (e.g., silencing one X)', 'k6s'],
      ['fight transposons', 'siRNA (body) · piRNA (germline)', 'k2s'], ['bacteria', 'sRNA', 'f-card']];
    return svg(1480, 560, G.map(([a, b, c], k) => st(k < 3 ? 0 : 1, card(40 + (k % 2) * 720, 40 + Math.floor(k / 2) * 150, 680, 130, c) + txt(380 + (k % 2) * 720, 95 + Math.floor(k / 2) * 150, a, 'f-tb f-mid') +
      txt(380 + (k % 2) * 720, 140 + Math.floor(k / 2) * 150, b, 'f-t2 f-mid'))).join(''));
  };

  /* nested replicators */
  F.nested = () => {
    const ring = (r, lab, k) => `<circle cx="560" cy="300" r="${r}" class="${['k6s', 'k3s', 'k1s', 'k5s'][k]}" style="opacity:.55"/>` + txt(560, 300 - r + 36, lab, 'f-tb f-mid', 'font-size:22px');
    return svg(1480, 600,
      st(0, ring(270, 'organism', 0) + ring(200, 'cells', 1) + ring(130, 'genes', 2) + ring(64, 'RNAs', 3)) +
      st(1, txt(1140, 140, 'whatever gets copied more', 'f-t f-mid') + txt(1140, 180, 'becomes more common, at every level', 'f-t f-mid')) +
      st(2, card(880, 240, 540, 130, 'k2s') + txt(1150, 290, 'cells: cancer, held back', 'f-tb f-mid') + txt(1150, 330, 'by neighbors suppressing each other', 'f-t2 f-mid')) +
      st(3, card(880, 400, 540, 130, 'k1s') + txt(1150, 450, 'DNA: transposons, held back', 'f-tb f-mid') + txt(1150, 490, 'by RNAs that silence them', 'f-t2 f-mid')));
  };

  /* where introns came from */
  F.origin = () => svg(1480, 600,
    st(0, card(440, 30, 600, 120, 'f-card') + txt(740, 80, 'self-splicing invaders (group II)', 'f-tb f-mid') + txt(740, 120, 'arriving around the time of the mitochondrion', 'f-t2 f-mid', 'font-size:20px')) +
    st(1, arrow(600, 160, 260, 260) + arrow(740, 160, 740, 260) + arrow(880, 160, 1220, 260) +
      card(60, 270, 400, 200, 'k2s') + txt(260, 320, 'broke a gene: bad', 'f-tb f-mid') + txt(260, 365, 'carriers didn\'t leave copies', 'f-t2 f-mid', 'font-size:20px') + txt(260, 400, 'mostly gone', 'f-t2 f-mid', 'font-size:20px')) +
    st(2, card(540, 270, 400, 200, 'k3s') + txt(740, 320, 'inside a gene, harmless:', 'f-tb f-mid') + txt(740, 365, 'introns', 'f-tb f-mid', 'font-size:32px') + txt(740, 410, 'now useful for splicing', 'f-t2 f-mid', 'font-size:20px')) +
    st(3, card(1020, 270, 400, 200, 'k5s') + txt(1220, 320, 'between genes: neutral', 'f-tb f-mid') + txt(1220, 365, 'LINEs', 'f-tb f-mid', 'font-size:32px') + txt(1220, 410, 'about a sixth of our DNA', 'f-t2 f-mid', 'font-size:20px') +
      txt(1220, 440, 'still copying: their own reverse transcriptase', 'f-t2 f-mid', 'font-size:18px')) +
    st(4, txt(740, 540, 'the leading hypothesis: introns share one motif because they share one ancestor', 'f-t f-mid')));

  /* the intron's motif */
  F.motif = () => svg(1480, 520,
    st(0, seg(60, 140, 260, 'k1s', 'exon') + line('M320 162H1160', 'f-ink2', 6) + seg(1160, 140, 260, 'k1s', 'exon') +
      mono(360, 120, 'GU', 'f-tb f-mid') + mono(760, 120, 'A', 'f-tb f-mid') + mono(960, 120, 'YYYYYY', 'f-t f-mid') + mono(1120, 120, 'AG', 'f-tb f-mid') +
      txt(960, 230, 'pyrimidines', 'f-t2 f-mid', 'font-size:20px') + txt(760, 82, 'branch point', 'f-t2 f-mid', 'font-size:20px')) +
    st(1, `<path class="f-ink2" style="stroke-width:5;fill:none" d="M360 180Q560 420 760 180"/>` + txt(560, 360, 'the spliceosome loops the intron into a lasso', 'f-t f-mid') + txt(560, 395, '(a lariat) and joins the exons', 'f-t f-mid')) +
    st(2, card(940, 300, 480, 170, 'f-accsoft') + txt(1180, 350, 'cut a different way:', 'f-t f-mid') + txt(1180, 390, 'take an exon with it', 'f-tb f-mid') + txt(1180, 430, 'alternative splicing', 'f-t2 f-mid')));

  /* why DNA uses T */
  F.thymine = () => svg(1480, 480,
    st(0, card(60, 60, 640, 200, 'k1s') + txt(380, 120, 'cytosine slowly decays into uracil', 'f-tb f-mid') + mono(380, 190, 'C → U', 'f-tb f-mid') + txt(380, 235, 'a C–G pair becomes U–G', 'f-t2 f-mid', 'font-size:20px')) +
    st(1, card(780, 60, 640, 200, 'k3s') + txt(1100, 120, 'DNA uses T, never U', 'f-tb f-mid') + txt(1100, 170, 'so any U in DNA is damage:', 'f-t f-mid') + txt(1100, 210, 'easy to spot and fix', 'f-t f-mid')) +
    st(2, card(60, 300, 1360, 130, 'f-accsoft') + txt(740, 350, 'RNA doesn\'t last long enough for it to matter; and yes, that tRNA loop has a T', 'f-t f-mid') +
      txt(740, 395, '(a U the cell modified after copying)', 'f-t2 f-mid')));

  /* what it should make, and when */
  F.lacNeeds = () => svg(1480, 340, [['no lactose', 0, 'none'], ['lactose + glucose', 50, 'a little'], ['lactose, no glucose', 210, 'a lot']].map(([a, h, b], k) => { const x = 160 + k * 440; return `<path class="f-ink" style="stroke-width:4" d="M${x} 250h300"/>` + (h ? `<rect class="k3s" x="${x + 90}" y="${250 - h}" width="120" height="${h}" rx="6"/>` : '') + txt(x + 150, 300, a, 'f-t f-mid') + txt(x + 230, 235, b, 'f-tb', 'fill:var(--k3)'); }).join('') + txt(60, 40, 'lactase made', 'f-t2'));
})();
