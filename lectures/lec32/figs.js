/* Lecture 32 figures: model organisms and how they got there, the segmentation clock and wavefront, vertebra counts,
 * what a new gene needs, gene duplication, somatic mutations down a cell lineage, and a retrovirus moving in.
 * BioCartoon icons (D.ico). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const line = (d, cls, w) => `<path class="${cls}" style="stroke-width:${w || 8};stroke-linecap:round;fill:none" d="${d}"/>`;
  const seg = (x, y, w, cls, lab, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h || 44}" rx="8" style="fill:var(--board)"/><rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h || 44}" rx="8"/>` + (lab ? txt(x + w / 2, y + (h || 44) / 2 + 8, lab, 'f-tb f-mid', 'font-size:20px') : '');

  /* model organisms */
  F.models = () => {
    const m = [['mouse', 'mouse', 'Mus musculus', 'fancy-mouse breeders\' pedigrees', 96, 74], ['egg', 'chicken', 'Gallus gallus', 'everyone had chickens', 74, 96],
      ['frog', 'clawed frog', 'Xenopus laevis', 'kept for pregnancy tests', 96, 63], ['zebrafish', 'zebrafish', 'Danio rerio', 'bought at a pet store', 112, 44]];
    return svg(1480, 560, m.map(([ic, n, sci, why, w, h], k) => st(k < 2 ? 0 : k, card(30 + k * 360, 40, 340, 360, 'f-card') + I(ic, 200 + k * 360 - w * 0.9, 80, w * 1.8, h * 1.8) +
      txt(200 + k * 360, 290, n, 'f-tb f-mid') + txt(200 + k * 360, 325, sci, 'f-t2 f-mid', 'font-style:italic') + txt(200 + k * 360, 370, why, 'f-t2 f-mid', 'font-size:19px'))).join('') +
      st(3, card(30, 430, 1420, 110, 'f-accsoft') + txt(740, 478, 'picked by accident; kept because they breed fast and stay healthy in a bare lab', 'f-tb f-mid', 'font-size:26px') +
        txt(740, 518, 'we know more about them than about any other vertebrate, us included', 'f-t2 f-mid')));
  };

  /* the clock and the wavefront */
  F.clock = () => {
    const W = 1100, x0 = 160;
    const somites = Array.from({ length: 6 }, (_, k) => `<rect class="k3s" x="${x0 + 40 + k * 90}" y="250" width="80" height="80" rx="16"/>`).join('');
    return svg(1480, 640,
      st(0, `<rect class="f-card" x="${x0}" y="230" width="${W}" height="120" rx="60" style="stroke:var(--ink-2);stroke-width:3"/>` + txt(x0 + 20, 215, 'head end', 'f-t2') + txt(x0 + W - 20, 215, 'growing tail', 'f-t2', 'text-anchor:end') +
        somites + txt(x0 + 310, 380, 'somites: future vertebrae, one at a time', 'f-t2 f-mid', 'font-size:20px') + arrow(x0 + W + 20, 290, x0 + W + 110, 290)) +
      st(1, '<g transform="translate(0 -24)">' + card(40, 40, 520, 150, 'k1s') + txt(300, 90, 'a timer: mRNA decay', 'f-tb f-mid') + txt(300, 130, 'made in a burst, diluted and decaying;', 'f-t2 f-mid', 'font-size:20px') + txt(300, 160, 'when it\'s gone, the next segment', 'f-t2 f-mid', 'font-size:20px') + '</g>') +
      st(2, `<defs><linearGradient id="gx" x1="0" x2="1"><stop offset="0" stop-color="var(--k6)" stop-opacity=".9"/><stop offset="1" stop-color="var(--k6)" stop-opacity="0"/></linearGradient>` +
        `<linearGradient id="gy" x1="0" x2="1"><stop offset="0" stop-color="var(--k2)" stop-opacity="0"/><stop offset="1" stop-color="var(--k2)" stop-opacity=".9"/></linearGradient></defs>` +
        `<rect x="${x0}" y="400" width="${W}" height="40" fill="url(#gx)"/>` + txt(x0 - 10, 428, 'X', 'f-tb', 'text-anchor:end') + `<rect x="${x0}" y="450" width="${W}" height="40" fill="url(#gy)"/>` + txt(x0 - 10, 478, 'Y', 'f-tb', 'text-anchor:end') +
        txt(x0 + W / 2, 530, 'two signals diffuse from opposite ends, each holding the other down', 'f-t2 f-mid')) +
      st(3, `<path class="f-ink" style="stroke-width:3;stroke-dasharray:8 6" d="M${x0 + 600} 220V500"/>` + '<g transform="translate(0 -24)">' + card(620, 40, 820, 150, 'f-accsoft') + txt(1030, 90, 'where X meets Y + the timer runs out:', 'f-t f-mid') +
        txt(1030, 135, 'a new somite forms here', 'f-tb f-mid', 'font-size:28px') + txt(1030, 172, 'grow too long and X and Y no longer meet: stop', 'f-t2 f-mid', 'font-size:20px') + '</g>') +
      st(4, txt(740, 600, 'where (diffusion) and when (decay): no counting needed', 'f-tb f-mid', 'fill:var(--accent-ink)')));
  };

  /* same genes, different clocks */
  F.vertebrae = () => svg(1480, 520,
    st(0, I('snake', 60, 80, 360, 120) + txt(240, 260, 'snake', 'f-tb f-mid') + txt(240, 300, 'a few hundred vertebrae', 'f-t f-mid') + txt(240, 335, 'fast clock', 'f-t2 f-mid')) +
    st(1, I('man', 690, 60, 100, 225) + txt(740, 330, 'mammal', 'f-tb f-mid', 'transform:translateY(0)') + txt(740, 370, 'about two dozen, plus tail', 'f-t f-mid') + txt(740, 405, '7 in the neck: nearly all', 'f-t2 f-mid')) +
    st(2, I('frog', 1100, 100, 240, 158) + txt(1220, 300, 'frog', 'f-tb f-mid') + txt(1220, 340, 'under ten', 'f-t f-mid') + txt(1220, 375, 'slow clock', 'f-t2 f-mid')) +
    st(3, card(40, 430, 1400, 80, 'f-accsoft') + txt(740, 480, 'same genes, same system: only the timing changes', 'f-tb f-mid', 'font-size:28px')));

  /* what a gene needs */
  F.needs = () => svg(1480, 460,
    line('M60 200H1420', 'k3l', 12) + st(0, seg(100, 178, 160, 'k2s', 'enhancer') + seg(360, 178, 160, 'k6s', 'promoter')) +
    st(1, seg(540, 178, 80, 'k3s', 'start') + seg(620, 178, 120, 'k1s', 'exon') + seg(740, 178, 100, 'f-card', 'intron') + seg(840, 178, 120, 'k1s', 'exon') + seg(960, 178, 100, 'f-card', 'intron') +
      seg(1060, 178, 120, 'k1s', 'exon') + seg(1180, 178, 80, 'k2s', 'stop')) +
    st(2, txt(740, 300, 'splice signals, UTR binding sites, a release factor at the stop…', 'f-t f-mid') + txt(740, 360, 'mutate in a start codon and you don\'t get a gene', 'f-tb f-mid', 'fill:var(--k2)')));

  /* duplication: an heir and a spare */
  F.dup = () => {
    const gene = (x, y, cls) => seg(x, y, 80, 'k6s', 'P') + seg(x + 80, y, 340, cls || 'k1s', 'gene');
    return svg(1480, 600,
      st(0, line('M60 90H760', 'k3l', 12) + gene(160, 68) + txt(900, 98, 'one copy', 'f-t2')) +
      st(1, line('M60 200H1100', 'k3l', 12) + gene(160, 178) + gene(620, 178) + txt(1140, 208, 'duplicated, whole', 'f-t2')) +
      st(2, `<rect class="f-card" x="615" y="168" width="430" height="64" rx="10" style="opacity:.75;stroke:var(--ink-2);stroke-dasharray:8 6"/>` + txt(830, 270, 'silenced: no dose problem', 'f-t2 f-mid', 'font-size:20px') +
        txt(830, 300, 'and free to mutate at no cost', 'f-t2 f-mid', 'font-size:20px')) +
      st(3, card(60, 340, 440, 220, 'k3s') + txt(280, 395, 'nothing useful', 'f-tb f-mid') + txt(280, 440, 'stays silent', 'f-t2 f-mid') +
        card(520, 340, 440, 220, 'k5s') + txt(740, 395, 'something new', 'f-tb f-mid') + txt(740, 440, 'a new job, promoter included', 'f-t2 f-mid') +
        card(980, 340, 440, 220, 'k6s') + txt(1200, 395, 'split the work', 'f-tb f-mid') + txt(1200, 440, 'binds A and B →', 'f-t2 f-mid') + txt(1200, 475, 'one binds A, one binds B', 'f-t2 f-mid')));
  };

  /* somatic mutations down the lineage */
  F.somatic = () => {
    const marks = ['●', '▲', '★', '◆', '✚', '■'];
    const node = (x, y, ms, r) => `<circle class="f-card" cx="${x}" cy="${y}" r="${r || 40}" style="stroke:var(--ink-2);stroke-width:3"/>` + txt(x, y + 8, ms.join(''), 'f-tb f-mid', 'font-size:20px;fill:var(--k2)');
    return svg(1480, 600,
      st(0, I('zygote', 680, 30, 120, 120) + txt(820, 95, 'zygote', 'f-t2')) +
      st(1, line('M740 150L480 240', 'f-thin', 3) + line('M740 150L1000 240', 'f-thin', 3) + node(480, 270, [marks[0]]) + node(1000, 270, [marks[1]]) + txt(740, 240, 'every S phase: a few new errors', 'f-t2 f-mid', 'font-size:20px')) +
      st(2, [[480, 330, 0, 2], [480, 600, 0, 3], [1000, 880, 1, 4], [1000, 1120, 1, 5]].map(([px, x, a, b]) => line(`M${px} 310L${x} 400`, 'f-thin', 3) + node(x, 430, [marks[a], marks[b]], 46)).join('') +
        txt(740, 530, 'somatic mutations: your cells differ from each other', 'f-tb f-mid')) +
      st(3, txt(740, 575, 'more divisions, more differences: skin and gut more than neurons', 'f-t2 f-mid')));
  };

  /* germline vs soma */
  F.germ = () => svg(1480, 460,
    st(0, card(60, 60, 640, 300, 'k3s') + txt(380, 120, 'germline', 'f-tb f-mid', 'font-size:32px') + txt(380, 170, 'set aside early in the embryo', 'f-t f-mid') + txt(380, 215, 'eggs pause in meiosis for years', 'f-t2 f-mid') +
      txt(380, 255, 'sperm stem cells keep dividing for life', 'f-t2 f-mid') + txt(380, 315, 'only these mutations reach your kids', 'f-tb f-mid', 'font-size:24px')) +
    st(1, card(780, 60, 640, 300, 'k6s') + txt(1100, 120, 'soma', 'f-tb f-mid', 'font-size:32px') + txt(1100, 170, 'everything else', 'f-t f-mid') + txt(1100, 215, 'mutations pile up with age', 'f-t2 f-mid') +
      txt(1100, 255, 'some lines turn cancerous', 'f-t2 f-mid') + txt(1100, 315, 'die with you', 'f-tb f-mid', 'font-size:24px')));

  /* a retrovirus moves in */
  F.retro = () => svg(1480, 600,
    st(0, I('virus', 80, 60, 160, 160) + line('M300 120H560', 'k1l', 8) + txt(430, 100, 'viral RNA', 'f-t2 f-mid', 'font-size:20px') + arrow(580, 120, 680, 120) + `<rect class="k5s" x="700" y="80" width="200" height="80" rx="16"/>` +
      txt(800, 128, 'reverse', 'f-tb f-mid', 'font-size:22px') + txt(800, 152, 'transcriptase', 'f-t2 f-mid', 'font-size:18px') + arrow(920, 120, 1020, 120) + line('M1040 108H1300M1040 132H1300', 'k3l', 6) +
      txt(1170, 90, 'viral DNA', 'f-t2 f-mid', 'font-size:20px') + txt(740, 210, 'RNA → DNA: against the central dogma', 'f-tb f-mid', 'fill:var(--k2)')) +
    st(1, line('M60 330H1420', 'k3l', 12) + seg(300, 308, 160, 'k6s', 'promoter') + seg(460, 308, 600, 'k1s') + txt(552, 338, 'insulin gene', 'f-tb f-mid', 'font-size:22px') + txt(950, 338, 'busy', 'f-tb f-mid', 'font-size:22px') + txt(740, 280, 'no promoter of its own: where should it go?', 'f-t f-mid')) +
    st(2, `<rect x="640" y="300" width="200" height="60" rx="8" style="fill:var(--k2)"/>` + txt(740, 340, 'virus', 'f-tb f-mid', 'fill:#fff') + txt(740, 410, 'in an open, busy gene: borrows its promoter and enhancers', 'f-t f-mid')) +
    st(3, card(60, 460, 1360, 110, 'f-accsoft') + txt(740, 505, 'the cell makes virus instead of insulin', 'f-tb f-mid', 'font-size:28px') + txt(740, 545, 'and the cell, watching that gene, may notice', 'f-t2 f-mid')));
})();
