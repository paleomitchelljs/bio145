/* Lecture 31 figures: tRNA's two ends, the ribosome's A/P/E sites, where proteins are made, polysomes, ribose vs
 * deoxyribose, how one small RNA turns down many mRNAs, mRNA half-lives, and the mature mRNA's control knobs.
 * BioCartoon icons (D.ico). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const mono = (x, y, s, cls) => txt(x, y, s, cls || 'f-tb f-mid', 'font-family:var(--mono)');
  const line = (d, cls, w) => `<path class="${cls}" style="stroke-width:${w || 8};stroke-linecap:round;fill:none" d="${d}"/>`;
  const seg = (x, y, w, cls, lab, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h || 44}" rx="8" style="fill:var(--board)"/><rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h || 44}" rx="8"/>` + (lab ? txt(x + w / 2, y + (h || 44) / 2 + 8, lab, 'f-tb f-mid', 'font-size:20px') : '');
  /* a T-shaped tRNA: anticodon at the bottom, amino acid on top */
  const trna = (x, y, anti, aa, s) => { s = s || 1;
    return `<g transform="translate(${x} ${y}) scale(${s})">` + `<rect class="k5s" x="-70" y="0" width="140" height="44" rx="14"/>` + `<rect class="k5s" x="-22" y="44" width="44" height="120" rx="10"/>` +
      `<rect class="k5s" x="-50" y="164" width="100" height="44" rx="10"/>` + mono(0, 196, anti, 'f-tb f-mid') + `<circle class="k6s" cx="0" cy="-34" r="30"/>` + txt(0, -26, aa, 'f-tb f-mid', 'font-size:20px') + '</g>'; };

  /* the two ends that matter */
  F.trna = () => svg(1480, 560,
    st(0, trna(300, 120, 'AAG', 'Phe', 1.4) + txt(500, 110, 'amino acid end', 'f-tb') + txt(500, 420, 'anticodon', 'f-tb')) +
    st(1, line('M120 470H480', 'k1l', 10) + mono(300, 510, '5′ UUC 3′', 'f-t f-mid') + txt(500, 510, 'mRNA codon', 'f-t2')) +
    st(2, card(760, 60, 680, 180, 'f-accsoft') + txt(1100, 120, 'anticodon AAG always carries Phe,', 'f-tb f-mid', 'font-size:26px') + txt(1100, 160, 'in a bacterium and in you', 'f-tb f-mid', 'font-size:26px') +
      txt(1100, 210, 'that link is the genetic code', 'f-t f-mid')) +
    st(3, card(760, 280, 680, 220, 'k5s') + txt(1100, 330, 'the rest of the T: loops that grip the ribosome', 'f-t f-mid') + txt(1100, 380, 'change them, and that tRNA binds and lets go', 'f-t2 f-mid') +
      txt(1100, 415, 'faster or slower', 'f-t2 f-mid') + txt(1100, 465, '"silent" codons aren\'t always quite silent', 'f-tb f-mid', 'font-size:24px')));

  /* A, P, E */
  F.ape = () => {
    const site = (x, l) => `<rect class="f-card" x="${x}" y="150" width="150" height="190" rx="16" style="stroke:var(--ink-2);stroke-dasharray:8 6"/>` + txt(x + 75, 140, l, 'f-tb f-mid', 'font-size:34px');
    return svg(1480, 620,
      st(0, `<ellipse class="k6s" cx="740" cy="200" rx="360" ry="140" style="opacity:.45"/>` + txt(740, 90, 'large subunit', 'f-t2 f-mid') + `<ellipse class="k6s" cx="740" cy="420" rx="330" ry="70" style="opacity:.45"/>` +
        txt(740, 520, 'small subunit', 'f-t2 f-mid') + line('M200 400H1300', 'k1l', 10) + txt(180, 408, '5′', 'f-t2', 'text-anchor:end') + txt(1320, 408, '3′', 'f-t2') + txt(1360, 450, 'mRNA', 'f-tb', 'fill:var(--k1)')) +
      st(1, site(495, 'E') + site(665, 'P') + site(835, 'A') + txt(570, 590, 'exit', 'f-t2 f-mid') + txt(740, 590, 'chain', 'f-t2 f-mid') + txt(910, 590, 'incoming', 'f-t2 f-mid')) +
      st(2, [[740, 'P'], [910, 'A']].map(([x]) => `<rect class="k5s" x="${x - 20}" y="230" width="40" height="160" rx="10"/>`).join('') +
        [700, 735, 770].map((x, k) => `<circle class="k6s" cx="${x}" cy="200" r="18"/>`).join('') + `<circle class="k6s" cx="910" cy="200" r="18"/>` + arrow(890, 170, 790, 170, 'f-ink2')) +
      st(3, arrow(1080, 520, 1280, 520) + txt(1180, 560, 'ratchet one codon along', 'f-t2 f-mid', 'font-size:20px') + txt(240, 250, 'chain of amino acids:', 'f-t2 f-mid', 'font-size:20px') + txt(240, 280, 'the protein\'s primary structure', 'f-t2 f-mid', 'font-size:20px')));
  };

  /* where */
  F.where = () => svg(1480, 460,
    st(0, `<circle class="k1s" cx="160" cy="220" r="120" style="opacity:.6"/>` + txt(160, 228, 'nucleus', 'f-tb f-mid') + arrow(290, 220, 400, 220) + txt(345, 190, 'mRNA out', 'f-t2 f-mid', 'font-size:18px')) +
    st(1, I('ribosome', 420, 160, 120, 112) + txt(480, 320, 'free ribosome:', 'f-t2 f-mid') + txt(480, 350, 'proteins for the cytosol', 'f-t2 f-mid')) +
    st(2, arrow(560, 220, 680, 220) + I('rough-er', 700, 120, 240, 200) + txt(820, 360, 'rough ER: proteins', 'f-t2 f-mid') + txt(820, 390, 'to ship or put in membranes', 'f-t2 f-mid') + arrow(960, 220, 1080, 220) +
      I('golgi-apparatus', 1100, 130, 230, 185) + txt(1215, 360, 'Golgi: tag and send', 'f-t2 f-mid')));

  /* polysomes */
  F.polysome = () => svg(1480, 560,
    st(0, line('M60 90H1420', 'k3l', 12) + txt(1420, 70, 'bacterial DNA', 'f-tb', 'text-anchor:end') + [260, 680, 1100].map((x) => `<circle class="k6s" cx="${x}" cy="90" r="30"/>` +
      line(`M${x} 120Q${x + 40} 260 ${x + 20} 420`, 'k1l', 6) + [0, 1, 2, 3, 4].map((k) => I('ribosome', x + 8 + (k % 2) * 30, 150 + k * 55, 50, 46)).join('')).join('') +
      txt(740, 480, 'three polymerases on one gene; ribosomes on each mRNA before it\'s finished', 'f-t f-mid')) +
    st(1, txt(740, 525, 'eukaryotes put many ribosomes on an mRNA too, but only after it leaves the nucleus', 'f-t2 f-mid')));

  /* ribose vs deoxyribose */
  F.sugar = () => {
    const ring = (x, lab, oh) => `<path class="f-ink" style="stroke-width:4;fill:none" d="M${x - 60} 220L${x} 170L${x + 60} 220L${x + 40} 290H${x - 40}Z"/>` + txt(x, 165, 'O', 'f-tb f-mid') +
      `<path class="f-ink" style="stroke-width:4" d="M${x + 40} 290V340"/>` + txt(x + 40, 370, oh ? 'OH' : 'H', 'f-tb f-mid', oh ? 'fill:var(--k2);font-size:30px' : 'font-size:30px') + txt(x, 440, lab, 'f-tb f-mid', 'font-size:30px');
    return svg(1480, 560,
      st(0, ring(300, 'DNA: deoxyribose', false) + ring(800, 'RNA: ribose', true)) +
      st(1, `<circle cx="840" cy="358" r="40" style="fill:none;stroke:var(--k2);stroke-width:4"/>` + txt(1080, 260, 'an extra oxygen, sticking out:', 'f-t') + txt(1080, 300, 'it reacts with whatever comes by', 'f-t')) +
      st(2, card(1000, 380, 450, 150, 'f-accsoft') + txt(1225, 430, 'RNA: reactive, does things,', 'f-t f-mid') + txt(1225, 470, 'falls apart fast', 'f-t f-mid') + txt(1225, 510, 'DNA: stable, stores', 'f-tb f-mid')));
  };

  /* one small RNA, many mRNAs */
  F.rnai = () => svg(1480, 560,
    st(0, line('M100 120H1000', 'k1l', 10) + mono(550, 100, '…AAUCGGUCACCGAUU…', 'f-t f-mid') + txt(1040, 128, 'a finished mRNA', 'f-t2')) +
    st(1, line('M380 160H660', 'k2l', 10) + mono(520, 200, 'UUAGCCAGU', 'f-t f-mid') + txt(700, 168, 'a short RNA pairs with it', 'f-t2')) +
    st(2, txt(550, 260, 'stuck: it doesn\'t get translated (or gets cut up)', 'f-tb f-mid')) +
    st(3, [0, 1, 2, 3].map((k) => line(`M${120 + k * 330} 360H${380 + k * 330}`, 'k1l', 8) + line(`M${290 + k * 330} 390H${370 + k * 330}`, 'k2l', 8)).join('') +
      txt(740, 450, 'many mRNAs share the same matching stretch (often in the 3′ UTR):', 'f-t f-mid') + txt(740, 490, 'one small RNA turns them all down at once', 'f-tb f-mid', 'fill:var(--accent-ink)')));

  /* the RNA family */
  F.rnatypes = () => {
    const rows = [['mRNA', 'carries the code'], ['tRNA', 'brings amino acids'], ['rRNA', 'the ribosome'], ['snRNA', 'splices out introns'], ['microRNA', 'turns down translation'],
      ['siRNA', 'shuts down transposons: a genetic immune system'], ['snoRNA', 'shapes rRNA']];
    return svg(1480, 600, rows.map(([a, b], k) => st(k < 3 ? 0 : k < 4 ? 1 : 2, txt(420, 60 + k * 76, a, 'f-tb', 'text-anchor:end;font-family:var(--mono)') + txt(460, 60 + k * 76, b, 'f-t'))).join(''));
  };

  /* half-lives */
  F.halflife = () => {
    const data = [['e-coli', 'E. coli', 4, 'a few minutes', 180, 46], ['budding-yeast', 'yeast', 20, 'about 20 minutes', 70, 60], ['man', 'human cells', 600, 'about 10 hours', 40, 90]];
    const X = (m) => 460 + Math.log10(m) / Math.log10(600) * 680;
    return svg(1480, 560,
      st(0, txt(740, 50, 'typical mRNA half-life (log scale)', 'f-t2 f-mid')) +
      data.map(([ic, n, m, lab, w, h], k) => st(k, I(ic, 60, 90 + k * 130, w * 0.8 * (ic === 'man' ? 1.2 : 1), h * 0.8 * (ic === 'man' ? 1.2 : 1)) + txt(260, 130 + k * 130, n, 'f-tb') +
        `<rect class="k1s" x="460" y="${100 + k * 130}" width="${X(m) - 460 + 30}" height="50" rx="10"/>` + txt(X(m) + 50, 135 + k * 130, lab, 'f-t'))).join('') +
      st(3, card(40, 470, 1400, 80, 'f-accsoft') + txt(740, 520, 'slow to translate, so keep each copy longer; and tune it copy by copy', 'f-tb f-mid', 'font-size:26px')));
  };

  /* what can be tuned on the mature mRNA */
  F.knobs = () => svg(1480, 560,
    `<circle class="k6s" cx="110" cy="200" r="34"/>` + txt(110, 208, 'G', 'f-tb f-mid') + seg(160, 178, 220, 'f-card', '5′ UTR') + seg(380, 178, 460, 'k1s', 'coding') +
    seg(840, 178, 340, 'f-card', '3′ UTR') + seg(1180, 178, 240, 'k5s', 'AAAAAAAA') +
    st(1, card(1080, 280, 360, 130, 'k5s') + txt(1260, 330, 'longer tail:', 'f-tb f-mid') + txt(1260, 370, 'lasts longer', 'f-t2 f-mid')) +
    st(2, [930, 990, 1050].map((x, k) => `<circle class="${['k1s', 'k3s', 'k6s'][k]}" cx="${x}" cy="150" r="24"/>`).join('') + card(600, 280, 460, 130, 'f-card') + txt(830, 330, '3′ UTR: proteins bind here', 'f-tb f-mid', 'font-size:30px') +
      txt(830, 370, 'stability, where it goes, how often it\'s read', 'f-t2 f-mid', 'font-size:20px')) +
    st(3, card(60, 280, 500, 130, 'f-card') + txt(310, 330, '5′ end: mostly', 'f-tb f-mid') + txt(310, 370, 'how often it\'s translated', 'f-t2 f-mid')) +
    st(4, card(60, 450, 1380, 90, 'f-accsoft') + txt(750, 505, 'one protein that binds many mRNAs\' 3′ UTRs: a dial for a whole batch', 'f-tb f-mid', 'font-size:26px')));

  F.pols3 = () => svg(1480, 400, [['I', 'rRNA', 'k5s', 'ribosome'], ['II', 'mRNA', 'k1s', 'spliced-mrna'], ['III', 'tRNA', 'k3s', 'trna']].map(([n, r, c, ic], k) => card(40 + k * 480, 30, 440, 330, c) + txt(260 + k * 480, 90, 'pol ' + n, 'f-tb f-mid') + I(ic, 160 + k * 480, 115, 200, 160) + txt(260 + k * 480, 330, r, 'f-tb f-mid')).join(''));

  F.insulinBug = () => svg(1480, 300, card(60, 60, 280, 110, 'k1s') + txt(200, 125, 'insulin gene', 'f-tb f-mid', 'font-size:28px') + arrow(360, 115, 480, 115) + I('plasmid', 500, 20, 190, 190) + txt(595, 260, 'on a plasmid', 'f-t f-mid') + arrow(720, 115, 840, 115) + I('e-coli', 860, 50, 300, 120) + txt(1010, 260, 'into E. coli', 'f-t f-mid') + arrow(1170, 115, 1260, 115) + I('protein', 1280, 40, 150, 150) + txt(1355, 260, 'insulin', 'f-t f-mid'));

  F.twopercent = () => svg(1480, 300, `<rect class="f-card" x="60" y="90" width="1360" height="90" rx="6" style="stroke:var(--ink-2);stroke-width:3"/><rect x="60" y="90" width="27" height="90" style="fill:var(--k1)"/>` + txt(60, 60, '2%: codes for protein', 'f-tb', 'fill:var(--k1)') + txt(740, 146, 'everything else', 'f-tb f-mid') + txt(740, 230, 'introns, switches, old transposons, RNAs that do other jobs', 'f-t f-mid'));

  F.notebook = () => {
    const page = (x, y) => `<rect class="f-card" x="${x}" y="${y}" width="120" height="150" rx="6" style="stroke:var(--k1);stroke-width:3"/>` + [0, 1, 2, 3].map((k) => `<path style="stroke:var(--k1);stroke-width:4" d="M${x + 18} ${y + 32 + k * 28}h84"/>`).join('');
    return svg(1480, 330, `<rect class="k3s" x="120" y="30" width="230" height="230" rx="12" style="stroke-width:5"/><path style="stroke:var(--k3);stroke-width:8" d="M160 30v230"/>` + txt(255, 130, 'DNA', 'f-tb f-mid') + txt(255, 170, 'one, for life', 'f-t2 f-mid') + arrow(380, 145, 560, 145) + txt(470, 125, 'copy', 'f-t2 f-mid') +
      page(600, 60) + page(760, 60) + page(920, 60) + `<g style="opacity:.35">` + page(1080, 60) + page(1240, 60) + `</g>` + txt(740, 260, 'mRNA: how many copies', 'f-t f-mid') + txt(1220, 260, 'how long they last', 'f-t f-mid'));
  };
})();
