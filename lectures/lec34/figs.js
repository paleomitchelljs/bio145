/* Lecture 34 figures: a gel with a ladder, the blot sandwich, a dyed probe, the blot family, restriction enzymes (blunt
 * and sticky), a recombinant plasmid, cDNA, antibiotic selection, PCR cycles, and an oligo-dT primer.
 * BioCartoon icons (D.ico). DNA k3, RNA k1. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const line = (d, cls, w) => `<path class="${cls}" style="stroke-width:${w || 8};stroke-linecap:round;fill:none" d="${d}"/>`;
  const mono = (x, y, s, cls, extra) => txt(x, y, s, cls || 'f-tb f-mid', 'font-family:var(--mono)' + (extra ? ';' + extra : ''));
  const seg = (x, y, w, cls, lab, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h || 44}" rx="8" style="fill:var(--board)"/><rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h || 44}" rx="8"/>` + (lab ? txt(x + w / 2, y + (h || 44) / 2 + 8, lab, 'f-tb f-mid', 'font-size:20px') : '');

  /* a gel */
  F.gel = () => {
    const ladder = [[1000, 130], [750, 190], [500, 270], [250, 380], [100, 470]];
    const lanes = [[220, 250], [160, 330], [210, 240, 400], [230], [300, 420]];
    return svg(1480, 600,
      st(0, `<rect class="f-card" x="200" y="60" width="760" height="480" rx="12" style="stroke:var(--ink-2);stroke-width:3"/>` + [0, 1, 2, 3, 4, 5].map((k) => `<rect x="${240 + k * 120}" y="80" width="80" height="16" style="fill:var(--ink-2)"/>`).join('') +
        txt(150, 92, '−', 'f-tb f-mid', 'font-size:40px') + txt(150, 540, '+', 'f-tb f-mid', 'font-size:40px') + arrow(1000, 120, 1000, 500) + txt(1030, 300, 'DNA (negative) runs toward +', 'f-t')) +
      st(1, ladder.map(([bp, y]) => `<rect x="240" y="${y}" width="80" height="10" rx="3" style="fill:var(--k1)"/>` + txt(188, y + 11, bp, 'f-t2', 'text-anchor:end;font-size:18px')).join('') + txt(280, 570, 'ladder', 'f-t2 f-mid', 'font-size:20px')) +
      st(2, lanes.map((ys, k) => ys.map((y) => `<rect x="${360 + k * 120}" y="${y}" width="80" height="10" rx="3" style="fill:var(--k3)"/>`).join('')).join('') +
        txt(1030, 360, 'the mesh slows long pieces most:', 'f-t') + txt(1030, 400, 'short run far, long stay near the top', 'f-t2')) +
      st(3, card(1020, 430, 420, 120, 'f-accsoft') + txt(1230, 480, 'a band between the 750 and', 'f-t f-mid') + txt(1230, 515, '1,000 rungs: 750–1,000 bp', 'f-tb f-mid')));
  };

  /* the blot sandwich */
  F.blot = () => svg(1480, 560,
    st(0, `<rect class="f-card" x="160" y="360" width="600" height="80" rx="8" style="stroke:var(--ink-2)"/>` + txt(800, 410, 'gel, after running', 'f-t')) +
    st(1, `<rect class="k5s" x="160" y="330" width="600" height="26" rx="4"/>` + txt(800, 350, 'membrane: DNA sticks here', 'f-t')) +
    st(2, [0, 1, 2, 3].map((k) => `<rect class="f-card" x="160" y="${250 - k * 30}" width="600" height="26" rx="4" style="stroke:var(--rule)"/>`).join('') + txt(800, 220, 'paper towels: wick the buffer up', 'f-t') +
      arrow(460, 450, 460, 120, 'f-ink2') + txt(470, 100, 'capillary action carries the DNA up, straight', 'f-t2')) +
    st(3, card(60, 470, 1360, 70, 'f-accsoft') + txt(740, 515, 'the bands move onto the membrane, each in its own spot', 'f-tb f-mid', 'font-size:26px')));

  /* a probe */
  F.probe = () => svg(1480, 560,
    st(0, mono(400, 120, 'T C C G T', 'f-tb f-mid', 'font-size:40px') + `<circle cx="560" cy="108" r="22" style="fill:var(--k2)"/>` + txt(620, 116, 'a short made strand + a dye', 'f-t')) +
    st(1, line('M100 260H960', 'k3l', 12) + mono(530, 300, '… A T G A G G C A G T A …', 'f-t f-mid', 'font-size:30px') +
      mono(560, 240, 'T C C G T', 'f-tb f-mid', 'font-size:30px') + `<circle cx="690" cy="230" r="18" style="fill:var(--k2)"/>` + txt(990, 268, 'there: it sticks and glows', 'f-t')) +
    st(2, line('M100 400H960', 'k3l', 12) + mono(530, 440, '… A T G T T G C A G T A …', 'f-t f-mid', 'font-size:30px') + txt(990, 408, 'not there: washes off', 'f-t')) +
    st(3, card(60, 480, 1360, 70, 'f-accsoft') + txt(740, 525, 'present or absent: and with two dyes, two sequences at once', 'f-tb f-mid', 'font-size:26px')));

  /* the blot family */
  F.blots = () => {
    const B = [['Southern', 'DNA', 'named for Edwin Southern', 'k3s'], ['Northern', 'RNA', 'a joke on "Southern"', 'k1s'], ['Western', 'protein', 'polyacrylamide gel; antibody as probe', 'k6s']];
    return svg(1480, 500, B.map(([n, m, w, c], k) => st(k, card(60 + k * 470, 60, 440, 280, c) + txt(280 + k * 470, 140, n, 'f-tb f-mid', 'font-size:36px') + txt(280 + k * 470, 200, m, 'f-t f-mid', 'font-size:30px') +
      txt(280 + k * 470, 260, w, 'f-t2 f-mid', 'font-size:20px'))).join('') +
      st(3, txt(740, 420, 'separate by size, blot, probe: is this sequence here, in a band this size?', 'f-t f-mid')));
  };

  /* restriction enzymes */
  F.restrict = () => {
    const ds = (x, y, top, bot, cutT, cutB) => { const W = 54; let g = '';
      top.split('').forEach((b, k) => { g += `<rect x="${x + k * W}" y="${y}" width="${W - 4}" height="44" rx="6" class="k3s"/>` + mono(x + k * W + 25, y + 31, b, 'f-tb f-mid'); });
      bot.split('').forEach((b, k) => { g += `<rect x="${x + k * W}" y="${y + 50}" width="${W - 4}" height="44" rx="6" class="k3s"/>` + mono(x + k * W + 25, y + 81, b, 'f-tb f-mid'); });
      g += `<path class="k2l" style="stroke-width:5;fill:none" d="M${x + cutT * W - 2} ${y - 14}V${y + 47}H${x + cutB * W - 2}V${y + 108}"/>`; return g; };
    const tiles = (x, y, s, cls) => s.split('').map((b, k) => `<rect x="${x + k * 40}" y="${y}" width="37" height="38" rx="6" class="${cls}"/>` + mono(x + k * 40 + 18.5, y + 28, b, 'f-tb f-mid', 'font-size:26px')).join('');
    return svg(1480, 620,
      st(0, txt(440, 50, 'a palindrome, DNA-style: each strand reads the same 5′→3′', 'f-t f-mid') + ds(180, 80, 'GAATTC', 'CTTAAG', 1, 5) + txt(342, 230, 'EcoRI: staggered cut', 'f-tb f-mid') +
        txt(342, 265, 'leaves single-stranded "sticky" ends', 'f-t2 f-mid', 'font-size:20px')) +
      st(1, ds(860, 80, 'CCCGGG', 'GGGCCC', 3, 3) + txt(1020, 230, 'SmaI: straight cut', 'f-tb f-mid') + txt(1020, 265, 'blunt ends', 'f-t2 f-mid', 'font-size:20px')) +
      st(2, tiles(90, 325, 'G', 'k3s') + tiles(90, 369, 'CTTAA', 'k3s') + tiles(270, 325, 'AATTC', 'k1s') + tiles(270 + 160, 369, 'G', 'k1s') + arrow(500, 365, 640, 365) + txt(570, 345, 'any two', 'f-t2 f-mid', 'font-size:20px') +
        tiles(680, 325, 'G', 'k3s') + tiles(720, 325, 'AATTC', 'k1s') + tiles(680, 369, 'CTTAA', 'k3s') + tiles(880, 369, 'G', 'k1s') + txt(980, 355, 'the overhangs pair up;', 'f-t') + txt(980, 397, 'ligase seals the backbone', 'f-t')) +
      st(3, card(60, 470, 1360, 120, 'f-accsoft') + txt(740, 520, 'it cuts that sequence wherever it occurs, in any DNA:', 'f-t f-mid') + txt(740, 560, 'so pieces from different sources fit together', 'f-tb f-mid', 'font-size:28px')));
  };

  /* recombinant plasmid */
  F.recomb = () => svg(1480, 600,
    st(0, `<circle cx="260" cy="260" r="150" style="fill:none;stroke:var(--k3);stroke-width:12"/>` + txt(260, 270, 'plasmid', 'f-tb f-mid') + `<rect x="390" y="230" width="40" height="60" style="fill:var(--k2)"/>` +
      txt(260, 450, 'one EcoRI site, inside a lac gene', 'f-t2 f-mid', 'font-size:20px')) +
    st(1, seg(560, 120, 40, 'k2s') + seg(600, 120, 300, 'k1s', 'insulin cDNA') + seg(900, 120, 200, 'k6s', 'antibiotic res.') + seg(1100, 120, 40, 'k2s') + txt(850, 100, 'your piece, with the same sites on its ends', 'f-t2 f-mid', 'font-size:20px')) +
    st(2, arrow(840, 190, 840, 280) + `<circle cx="840" cy="430" r="140" style="fill:none;stroke:var(--k3);stroke-width:12"/>` + `<path class="k1l" style="stroke-width:14;fill:none" d="M960 360A140 140 0 0 1 960 500"/>` +
      `<path class="k6l" style="stroke-width:14;fill:none" d="M940 520A140 140 0 0 1 860 568"/>` + txt(840, 440, 'recombinant', 'f-tb f-mid')) +
    st(3, card(1060, 300, 380, 260, 'f-accsoft') + txt(1250, 350, 'into bacteria;', 'f-t f-mid') + txt(1250, 390, 'add lactose, no glucose:', 'f-t f-mid') + txt(1250, 440, 'they make insulin', 'f-tb f-mid', 'font-size:28px') +
      txt(1250, 490, '(it used to come from pigs)', 'f-t2 f-mid', 'font-size:20px')));

  /* cDNA */
  F.cdna = () => svg(1480, 560,
    st(0, seg(80, 80, 140, 'k1s', 'exon') + seg(220, 80, 120, 'f-card', 'intron') + seg(340, 80, 140, 'k1s', 'exon') + seg(480, 80, 120, 'f-card', 'intron') + seg(600, 80, 140, 'k1s', 'exon') +
      txt(420, 170, 'a human gene: bacteria can\'t splice', 'f-tb f-mid', 'fill:var(--k2)')) +
    st(1, arrow(420, 200, 420, 260) + seg(250, 270, 140, 'k1s') + seg(390, 270, 140, 'k1s') + seg(530, 270, 140, 'k1s') + `<rect class="k5s" x="670" y="270" width="120" height="44" rx="8"/>` + mono(730, 300, 'AAAA', 'f-t f-mid') +
      txt(420, 350, 'let the human cell splice it: mature mRNA', 'f-t f-mid')) +
    st(2, mono(730, 400, 'TTTT', 'f-tb f-mid') + `<rect class="k5s" x="670" y="375" width="120" height="40" rx="8" style="opacity:.4"/>` + line('M670 395H250', 'k3l', 10) + arrow(560, 430, 300, 430, 'f-ink2') +
      txt(860, 400, 'oligo-dT primer: every mature mRNA ends in A\'s', 'f-t2', 'font-size:20px') + txt(860, 440, 'reverse transcriptase writes DNA', 'f-t2', 'font-size:20px')) +
    st(3, card(60, 480, 1360, 70, 'f-accsoft') + txt(740, 525, 'cDNA: the gene with the introns already gone, ready for a bacterium', 'f-tb f-mid', 'font-size:26px')));

  /* antibiotic selection */
  F.select = () => {
    let seed = 3; const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const dots = (cx, keep) => Array.from({ length: 26 }, () => { const a = r() * 6.28, d = Math.sqrt(r()) * 140, ok = r() < keep;
      return `<circle cx="${(cx + d * Math.cos(a)).toFixed(0)}" cy="${(260 + d * Math.sin(a)).toFixed(0)}" r="10" style="fill:${ok ? 'var(--k3)' : 'var(--rule)'}"/>`; }).join('');
    return svg(1480, 520,
      st(0, `<circle cx="360" cy="260" r="170" class="f-card" style="stroke:var(--ink-2);stroke-width:3"/>` + dots(360, 1) + txt(360, 470, 'after mixing: some took it up, most didn\'t', 'f-t2 f-mid')) +
      st(1, arrow(560, 260, 700, 260) + txt(630, 230, '+ antibiotic', 'f-t2 f-mid', 'font-size:20px') + `<circle cx="900" cy="260" r="170" class="f-card" style="stroke:var(--ink-2);stroke-width:3"/>` + dots(900, 0.2) +
        txt(900, 470, 'only cells with the resistance gene grow', 'f-t f-mid') + txt(1100, 250, 'and the gene you wanted', 'f-tb') + txt(1100, 290, 'came with it', 'f-tb')));
  };

  /* PCR */
  F.pcr = () => {
    const step = (x, c, t, temp) => card(x, 40, 300, 150, c) + txt(x + 150, 100, t, 'f-tb f-mid') + txt(x + 150, 145, temp, 'f-t2 f-mid');
    return svg(1480, 620,
      st(0, step(60, 'k2s', 'denature', 'heat: strands apart') + I('pcr-thermocycler', 1180, 30, 220, 160)) +
      st(1, arrow(370, 115, 420, 115) + step(430, 'k1s', 'anneal', 'cool: primers bind')) +
      st(2, arrow(740, 115, 790, 115) + step(800, 'k3s', 'extend', 'polymerase copies')) +
      st(3, card(60, 220, 640, 160, 'k6s') + txt(380, 275, 'the polymerase has to survive the heat:', 'f-t f-mid') + txt(380, 320, 'Taq, from Thermus aquaticus,', 'f-tb f-mid') +
        txt(380, 355, 'a hot-spring bacterium', 'f-t2 f-mid', 'font-size:20px')) +
      st(4, [1, 2, 3, 4, 5].map((n, k) => { const h = Math.pow(2, n) * 7; return `<rect class="k3s" x="${800 + k * 120}" y="${560 - h}" width="80" height="${h}" rx="6"/>` + txt(840 + k * 120, 590, 'cycle ' + n, 'f-t2 f-mid', 'font-size:18px') +
        txt(840 + k * 120, 550 - h, Math.pow(2, n), 'f-tb f-mid', 'font-size:20px'); }).join('') + txt(380, 450, 'every cycle doubles: 2ⁿ copies', 'f-tb f-mid', 'font-size:30px') +
        txt(380, 495, 'primer, polymerase, nucleotides: no helicase, no ligase', 'f-t2 f-mid', 'font-size:20px')));
  };
})();
