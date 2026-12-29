/* Lecture 22 figures: his fly cell through the cycle, the phases of mitosis, the bleaching experiment, cytokinesis three
 * ways, the checkpoints, cyclin waves, and growth signals. Chromosomes drawn as colored rods (mom / dad). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const LEN = [90, 70, 50, 22];
  const rod = (x, y, L, cls, a) => `<rect class="${cls}" x="${x - 8}" y="${y - L / 2}" width="16" height="${L}" rx="8" transform="rotate(${a || 0} ${x} ${y})"/>`;
  const sisters = (x, y, L, cls) => rod(x - 9, y, L, cls) + rod(x + 9, y, L, cls) + `<circle class="k4" cx="${x}" cy="${y}" r="7"/>`;

  /* the fly: 4 pairs; one set is two copies; S makes four */
  F.fly = () => svg(1480, 560,
    st(0, `<circle class="f-card" cx="300" cy="280" r="200" style="stroke:var(--ink-2);stroke-width:3"/>` + LEN.map((L, k) => rod(200 + k * 70, 230, L, 'k1s') + rod(200 + k * 70, 340, L, 'k2s')).join('') +
      txt(300, 530, 'G1: one from mom (blue), one from dad (red)', 'f-t2 f-mid') + txt(640, 60, 'a fly: 4 pairs', 'f-tb f-mid') + txt(640, 100, 'two copies of every gene', 'f-t2 f-mid')) +
    st(1, arrow(560, 280, 700, 280) + txt(630, 260, 'S', 'f-tb f-mid') + `<circle class="f-card" cx="980" cy="280" r="200" style="stroke:var(--ink-2);stroke-width:3"/>` +
      LEN.map((L, k) => sisters(860 + k * 80, 230, L, 'k1s') + sisters(860 + k * 80, 340, L, 'k2s')).join('') + txt(980, 530, 'after S: sister chromatids, joined at the centromere', 'f-t2 f-mid')) +
    st(2, card(1200, 120, 260, 200, 'f-accsoft') + txt(1330, 180, 'four copies', 'f-tb f-mid', 'font-size:28px') + txt(1330, 220, 'of every gene', 'f-t2 f-mid') + txt(1330, 270, '6 billion bases', 'f-t2 f-mid') + txt(1330, 300, 'copied: expensive', 'f-t2 f-mid')));

  /* the phases, as a row of cells */
  F.phases = () => {
    const cell = (x, inner, lab, sub) => `<circle class="f-card" cx="${x}" cy="240" r="110" style="stroke:var(--ink-2);stroke-width:3"/>` + inner + txt(x, 400, lab, 'f-tb f-mid', 'font-size:28px') + txt(x, 440, sub, 'f-t2 f-mid', 'font-size:20px');
    const spindle = (x, y0, y1) => `<path class="f-thin" style="stroke:var(--k3)" d="M${x - 90} 240L${x} ${y0}M${x - 90} 240L${x} ${y1}M${x + 90} 240L${x} ${y0}M${x + 90} 240L${x} ${y1}"/>`;
    return svg(1480, 520,
      st(0, cell(130, `<circle class="k1s" cx="130" cy="240" r="60"/>`, 'interphase', 'loose: can\'t see them')) +
      st(1, cell(380, [0, 1, 2].map((k) => sisters(340 + k * 40, 220 + (k % 2) * 40, 50, k % 2 ? 'k2s' : 'k1s')).join(''), 'prophase', 'condensed; envelope gone')) +
      st(2, cell(630, spindle(630, 190, 290) + [0, 1, 2].map((k) => `<g transform="rotate(90 630 ${190 + k * 50})">${sisters(630, 190 + k * 50, 50, k % 2 ? 'k2s' : 'k1s')}</g>`).join(''), 'metaphase', 'lined up: karyotype here')) +
      st(3, cell(880, spindle(880, 200, 280) + [0, 1, 2].map((k) => rod(830, 200 + k * 40, 44, k % 2 ? 'k2s' : 'k1s', 90) + rod(930, 200 + k * 40, 44, k % 2 ? 'k2s' : 'k1s', 90)).join(''), 'anaphase', 'cohesin gone: pulled apart')) +
      st(4, cell(1130, `<circle class="k1s" cx="1080" cy="240" r="40"/><circle class="k1s" cx="1180" cy="240" r="40"/>`, 'telophase', 'two nuclei')) +
      st(5, arrow(1252, 240, 1306, 240) + txt(1390, 235, 'then', 'f-t2 f-mid') + txt(1390, 265, 'cytokinesis', 'f-t2 f-mid')));
  };

  /* bleach the pole end; the chromosome moves toward the bleached spot */
  F.bleach = () => svg(1480, 500,
    st(0, `<rect x="160" y="200" width="900" height="30" rx="15" style="fill:var(--k3)"/>` + txt(160, 180, 'pole', 'f-t2') + txt(1060, 180, 'chromosome end', 'f-t2 f-end') + sisters(1100, 215, 60, 'k1s')) +
    st(1, `<rect x="400" y="200" width="160" height="30" style="fill:var(--board-2)"/>` + txt(480, 280, 'bleached spot', 'f-t2 f-mid')) +
    st(2, `<rect x="160" y="320" width="560" height="30" rx="15" style="fill:var(--k3)"/><rect x="400" y="320" width="160" height="30" style="fill:var(--board-2)"/>` + sisters(760, 335, 60, 'k1s') +
      txt(160, 420, 'the spot stays put; the chromosome comes to it:', 'f-t') + txt(160, 460, 'tubulin comes off at the chromosome\'s end, not the pole\'s', 'f-tb', 'font-size:28px')));

  /* cytokinesis: pinch, wall, grow */
  F.cytokinesis = () => svg(1480, 560,
    st(0, card(30, 40, 460, 480) + `<path class="k5s" d="M90 280C90 160 150 140 250 200C350 140 410 160 410 280S350 420 250 360C150 420 90 400 90 280z"/>` + `<path class="f-ink k2l" style="stroke-width:6" d="M250 190V210M250 350V370"/>` +
      txt(260, 460, 'animals, fungi: pinch', 'f-tb f-mid', 'font-size:28px') + txt(260, 495, 'an actin–myosin ring squeezes', 'f-t2 f-mid')) +
    st(1, card(510, 40, 460, 480) + `<rect class="k3s" x="570" y="140" width="340" height="250" rx="10" style="stroke-width:8"/>` + [0, 1, 2, 3, 4, 5].map((k) => `<circle class="k6s" cx="740" cy="${165 + k * 40}" r="14"/>`).join('') +
      txt(740, 460, 'plants: build a wall', 'f-tb f-mid', 'font-size:28px') + txt(740, 495, 'vesicles of wall material fuse in a line', 'f-t2 f-mid')) +
    st(2, card(990, 40, 460, 480) + `<path class="k1s" d="M1060 270c0-60 40-80 90-80h70c30 0 40 20 70 20s40-20 70-20h0c50 0 70 20 70 80s-20 80-70 80c-30 0-40-20-70-20s-40 20-70 20h-70c-50 0-90-20-90-80z"/>` +
      txt(1220, 460, 'bacteria: binary fission', 'f-tb f-mid', 'font-size:28px') + txt(1220, 495, 'a Z ring; new membrane grows in', 'f-t2 f-mid')));

  /* checkpoints: the cell can't think, so proteins block each step until they are cleared */
  F.checkpoints = () => {
    const gate = (x, y, lab) => `<rect class="k2s" x="${x - 12}" y="${y - 40}" width="24" height="80" rx="6"/>` + txt(x, y + 70, lab, 'f-t2 f-mid', 'fill:var(--k2)');
    return svg(1480, 560,
      txt(200, 260, 'G1', 'f-tb f-mid', 'font-size:44px') + arrow(260, 245, 450, 245) + txt(540, 260, 'S', 'f-tb f-mid', 'font-size:44px') + arrow(600, 245, 760, 245) + txt(840, 260, 'G2', 'f-tb f-mid', 'font-size:44px') + arrow(900, 245, 1090, 245) + txt(1180, 260, 'M', 'f-tb f-mid', 'font-size:44px') +
      st(0, gate(360, 245, 'ready to copy?') + gate(1000, 245, 'ready to divide the DNA?') + gate(1300, 245, 'ready to split?')) +
      st(1, txt(740, 100, 'checkpoint proteins block each step: the default is stop', 'f-tb f-mid')) +
      st(2, card(200, 380, 1080, 150, 'k3s') + txt(740, 440, 'cyclin + CDK (a kinase) → breaks down the blocker → the cell moves on', 'f-t f-mid') + txt(740, 490, 'no checkpoint after S: copying is done when the DNA is copied', 'f-t2 f-mid')));
  };

  /* the cyclin waves */
  F.waves = () => {
    const wave = (c, w, cls, lab) => { let d = ''; for (let x = 0; x <= 1100; x += 10) { const y = 420 - 260 * Math.exp(-Math.pow((x - c) / w, 2)); d += (x ? 'L' : 'M') + (120 + x) + ' ' + y.toFixed(1); } return `<path class="f-ink ${cls}" style="stroke-width:5;fill:none" d="${d}"/>` + txt(120 + c, 420 - 280, lab, 'f-t2 f-mid', `fill:var(--${cls.replace('l', '')})`); };
    return svg(1480, 520, `<path class="f-ink2" d="M120 100V420H1260"/>` + txt(130, 90, 'cyclin level', 'f-t2') + ['G1', 'S', 'G2', 'M'].map((p, k) => txt(260 + k * 280, 470, p, 'f-tb f-mid')).join('') +
      st(0, wave(200, 120, 'k3l', 'G1 cyclin')) + st(1, wave(380, 90, 'k6l', 'G1/S cyclin')) + st(2, wave(620, 140, 'k1l', 'S cyclin')) + st(3, wave(950, 120, 'k2l', 'M cyclin')) +
      st(4, txt(1260, 60, 'each peak sets off the next · M-CDK → APC: cohesin cut', 'f-t2 f-end')));
  };

  /* growth signals and what goes wrong */
  F.growth = () => svg(1480, 600,
    st(0, I('pituitary-gland', 40, 60, 140, 120) + txt(110, 210, 'growth signal', 'f-t2 f-mid') + arrow(200, 120, 300, 120) + `<rect class="k1s" x="310" y="80" width="200" height="80" rx="16"/>` + txt(410, 128, 'receptor', 'f-t f-mid') +
      arrow(520, 120, 620, 120) + txt(640, 130, 'more cyclin → faster cycling → more cells: growth', 'f-tb', 'font-size:28px')) +
    st(1, card(40, 260, 680, 300, 'k2s') + I('tumor-cells', 60, 290, 140, 140) + txt(450, 330, 'oncogene', 'f-tb f-mid') + txt(450, 380, 'a broken accelerator', 'f-t2 f-mid') +
      txt(450, 430, 'tumor suppressor', 'f-tb f-mid') + txt(450, 480, 'a broken brake', 'f-t2 f-mid') + txt(380, 535, 'multicellular: every cell holding back', 'f-t2 f-mid')) +
    st(2, card(760, 260, 680, 300, 'k6s') + txt(1100, 320, 'chemotherapy hits dividing cells', 'f-tb f-mid', 'font-size:28px') + txt(1100, 370, 'the tumor first, hopefully; also:', 'f-t2 f-mid') +
      I('red-blood-cell', 800, 400, 90, 90) + I('neutrophil', 920, 400, 90, 90) + I('hair-follicle', 1040, 400, 90, 90) + I('small-intestine', 1160, 400, 90, 90) +
      txt(1100, 535, 'anemia · fewer white cells · hair loss · gut lining', 'f-t2 f-mid')));

  /* born small, grow; or stop and hold */
  F.g0 = () => svg(1480, 340,
    st(0, `<circle class="k1s" cx="120" cy="150" r="50"/>` + arrow(190, 150, 270, 150) + `<circle class="k1s" cx="360" cy="150" r="72"/>` + arrow(450, 150, 530, 150) + `<circle class="k1s" cx="640" cy="150" r="96"/>` + txt(120, 300, 'just divided', 'f-t2 f-mid') + txt(640, 300, 'big enough to copy', 'f-t2 f-mid')) +
    st(1, `<path class="f-thin" d="M800 20V320"/>` + I('cardiomyocyte', 860, 70, 230, 150) + txt(975, 270, 'heart muscle', 'f-t f-mid') + I('neuron', 1160, 50, 240, 190) + txt(1280, 270, 'neuron', 'f-t f-mid') + txt(1125, 318, 'alive, working, not dividing', 'f-t2 f-mid')));

  /* the same pull before and after cohesin is cut */
  F.metaAna = () => {
    const pole = (x, y) => `<circle class="k4" cx="${x}" cy="${y}" r="13"/>`, fib = (d) => `<path style="fill:none;stroke:var(--k3);stroke-width:3" d="${d}"/>`;
    const ys = [70, 130, 190, 250];
    return svg(1480, 356,
      st(0, `<ellipse class="f-card" cx="360" cy="160" rx="320" ry="150" style="stroke:var(--ink-2);stroke-width:3"/>` + ys.map((y) => fib(`M90 160L338 ${y}M630 160L382 ${y}`)).join('') + pole(90, 160) + pole(630, 160) + ys.map((y, k) => sisters(360, y, 48, k % 2 ? 'k2s' : 'k1s')).join('') + txt(360, 346, 'pulled both ways: held in the middle', 'f-t2 f-mid')) +
      st(1, `<ellipse class="f-card" cx="1110" cy="160" rx="340" ry="150" style="stroke:var(--ink-2);stroke-width:3"/>` + ys.map((y) => { const yy = 160 + (y - 160) * 0.7; return fib(`M810 160L950 ${yy}M1410 160L1270 ${yy}`); }).join('') + pole(810, 160) + pole(1410, 160) +
        ys.map((y, k) => { const yy = 160 + (y - 160) * 0.7; return rod(960, yy, 42, k % 2 ? 'k2s' : 'k1s') + rod(1260, yy, 42, k % 2 ? 'k2s' : 'k1s'); }).join('') + txt(1110, 168, 'cohesin cut', 'f-t f-mid', 'fill:var(--k2)') + txt(1110, 346, 'nothing holding them: apart', 'f-t2 f-mid')));
  };
})();
