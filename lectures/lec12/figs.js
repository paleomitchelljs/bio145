/* Lecture 12 figures. The pictures are OpenStax chapter 9 figures, an OpenStax Anatomy and Physiology figure the
 * PowerPoint already used, and a Wikimedia Wnt diagram (photo items in content.js). Drawn here: the stages (slide 4),
 * the PowerPoint's overview of a pathway (slide 9), his board example of two signals that change each other's
 * meaning, and the limb network on slide 10. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const box = (x, y, w, h, t, cls, sub) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="16"/>` + txt(x + w / 2, y + h / 2 + (sub ? -4 : 9), t, 'f-t f-mid') + (sub ? txt(x + w / 2, y + h / 2 + 28, sub, 'f-tm f-mid') : '');
  const block = (x1, y1, x2, y2, cls) => { const a = Math.atan2(y2 - y1, x2 - x1), px = -Math.sin(a) * 18, py = Math.cos(a) * 18;
    return `<path class="f-ink ${cls || ''}" style="stroke-width:4" d="M${x1} ${y1}L${x2} ${y2}M${(x2 + px).toFixed(1)} ${(y2 + py).toFixed(1)}L${(x2 - px).toFixed(1)} ${(y2 - py).toFixed(1)}"/>`; };

  /* slide 4: the stages */
  F.stages = () => svg(1480, 420,
    st(0, `<circle class="k2s" cx="90" cy="180" r="34"/>` + txt(90, 270, 'signal', 'f-t f-mid') + txt(90, 305, '(ligand)', 'f-t2 f-mid')) +
    st(1, arrow(140, 180, 220, 180) + box(230, 120, 240, 120, 'reception', 'k5s', 'binds a receptor')) +
    st(2, arrow(480, 180, 560, 180) + box(570, 120, 300, 120, 'transduction', 'k1s', 'a relay inside')) +
    st(3, arrow(880, 180, 960, 180) + box(970, 120, 220, 120, 'response', 'k3s', 'the cell changes')) +
    st(4, arrow(1200, 180, 1250, 180) + box(1260, 120, 200, 120, 'termination', 'k2s', 'reset')));

  /* slide 9 (the PowerPoint's figure): one signal, a relay of molecules, three kinds of outcome */
  F.overview = () => svg(1480, 640,
    `<rect class="lips" x="40" y="150" width="1400" height="56" style="stroke:none;opacity:.6"/>` + txt(60, 130, 'outside', 'f-t2') + txt(60, 250, 'target cell', 'f-t2') +
    st(0, `<circle class="k2s" cx="500" cy="80" r="30"/>` + txt(560, 90, 'signaling molecule', 'f-t2') + `<rect class="k5s" x="470" y="130" width="60" height="96" rx="14"/>` + txt(560, 196, 'receptor', 'f-t2')) +
    st(1, arrow(500, 240, 500, 290) + box(400, 300, 200, 70, 'A', 'k1s') + arrow(500, 380, 500, 410) + box(400, 420, 200, 70, 'B', 'k1s') + arrow(500, 500, 500, 520) + box(400, 530, 200, 70, 'C', 'k1s') +
      txt(385, 470, 'a relay:', 'f-t2 f-end') + txt(385, 502, 'molecule to molecule', 'f-t2 f-end')) +
    st(2, arrow(610, 565, 900, 330, 'f-ink2') + box(910, 270, 500, 80, 'a protein that regulates a gene', 'k3s') + arrow(610, 565, 900, 450, 'f-ink2') + box(910, 410, 500, 80, 'an enzyme: a reaction changes', 'k3s') +
      arrow(610, 565, 900, 570, 'f-ink2') + box(910, 530, 500, 80, 'membrane permeability changes', 'k3s')));

  /* his board example (lecture 12, about 26-36 min): two signals; what the circle does depends on whether alpha came too */
  F.twoSignals = () => {
    const mem = `<rect class="lips" x="40" y="120" width="1400" height="50" style="stroke:none;opacity:.6"/>`;
    return svg(1480, 640,
      mem + txt(60, 100, 'outside', 'f-t2') + txt(60, 210, 'inside', 'f-t2') +
      st(0, `<circle class="k2s" cx="300" cy="60" r="28"/>` + `<rect class="k5s" x="270" y="100" width="60" height="90" rx="12"/>` + txt(300, 46, '', 'f-t') + txt(350, 70, 'circle', 'f-t2') +
        box(240, 250, 120, 70, 'A', 'k1s') + arrow(300, 195, 300, 240) + txt(380, 300, 'A let go', 'f-tm')) +
      st(1, box(240, 380, 120, 70, 'B', 'k1s') + arrow(300, 330, 300, 372) + box(160, 500, 280, 80, 'A + B: enzyme', 'k6s') + txt(300, 620, 'breaks Na⁺/K⁺ pumps', 'f-t2 f-mid')) +
      st(2, `<polygon class="k4s" points="900,30 940,90 860,90"/>` + txt(960, 70, 'alpha', 'f-t2') + `<rect class="k5s" x="870" y="100" width="60" height="90" rx="12"/>` +
        `<rect class="k4s" x="875" y="240" width="50" height="60" rx="10"/>` + arrow(900, 195, 900, 232) + txt(950, 280, 'a piece breaks off: beta', 'f-tm') +
        `<path class="f-ink k1l" style="stroke-width:8;fill:none" d="M760 560c40-30 80 30 120 0s80 30 120 0s80 30 120 0"/>` + txt(1020, 610, 'DNA: the gene for B', 'f-t2') + arrow(900, 310, 900, 530, 'f-ink2')) +
      st(3, block(880, 470, 880, 538, 'k2l') + `<path class="f-ink k2l" style="stroke-width:8" d="M200 400l200 40M200 440l200 -40"/>` +
        txt(960, 360, 'circle alone: pumps broken', 'f-t', 'fill:var(--k2)') + txt(960, 400, 'circle + alpha: no B, no enzyme', 'f-t', 'fill:var(--k3)')));
  };

  /* slide 10: the limb network (from the slide's own summary) */
  F.limb = () => {
    const node = (x, y, t, cls) => `<circle class="${cls}" cx="${x}" cy="${y}" r="70"/>` + txt(x, y + 10, t, 'f-tb f-mid');
    return svg(1100, 640,
      node(250, 140, 'FGF', 'k3s') + node(850, 140, 'SHH', 'k1s') + node(850, 500, 'Gremlin', 'k5s') + node(250, 500, 'BMP', 'k2s') +
      st(0, arrow(330, 140, 770, 140) + txt(550, 120, 'activates', 'f-t2 f-mid') + arrow(850, 220, 850, 420) + txt(870, 330, 'makes', 'f-t2') +
        block(770, 500, 330, 500) + txt(550, 480, 'blocks', 'f-t2 f-mid') + block(250, 420, 250, 220) + txt(80, 330, 'blocks', 'f-t2') +
        block(320, 180, 785, 455) + txt(600, 290, 'blocks', 'f-t2')) +
      st(1, txt(250, 40, 'growth', 'f-t2 f-mid', 'fill:var(--k3)') + txt(250, 610, 'cell death', 'f-t2 f-mid', 'fill:var(--k2)')));
  };
  /* his three kinds of match: a text to one person, a group text, reply-all to everyone */
  F.matched = () => {
    const I = D.ico, row = (i, y, from, to, toW, h, sub) => st(i, I(from, 10, y + 10, 70, 90) + arrow(95, y + 55, 175, y + 55) + I(to, 185, y, toW, 110) +
      txt(200 + toW, y + 45, h, 'f-tb', 'font-size:30px') + sub.map((l, k) => txt(200 + toW, y + 82 + k * 30, l, 'f-t2', 'font-size:22px')).join(''));
    return svg(650, 650,
      row(0, 10, 'smartphone', 'woman', 60, 'Closely matched', ['a text to one person', 'autocrine · cell to cell', 'somatic neurotransmitters']) +
      row(1, 225, 'smartphone', 'group-3', 120, 'Medium matched', ['a group text', 'paracrine · visceral', 'neurotransmitters']) +
      row(2, 440, 'envelope', 'group-9', 150, 'Broadly matched', ['reply-all to everyone', 'endocrine: into the blood']));
  };

  /* his light bulb: he reports it, the ticket is passed along, someone with a ladder changes it */
  F.ticket = () => {
    const I = D.ico, lab = (x, s, t) => txt(x, 300, s, 'f-tb f-mid', 'font-size:28px') + txt(x, 335, t, 'f-t2 f-mid', 'font-size:22px');
    return svg(1480, 350,
      st(0, I('light-bulb', 60, 60, 140, 170, { op: 0.45 }) + lab(130, 'signal', 'a bulb is out') + arrow(220, 150, 300, 150) +
        I('man', 320, 60, 90, 170) + I('laptop', 400, 140, 90, 70) + lab(410, 'reception', 'he files a ticket') + arrow(510, 150, 590, 150) +
        I('group-3', 610, 70, 280, 160) + arrow(640, 240, 860, 240, 'f-ink2') + lab(750, 'transduction', 'passed person to person')) +
      st(1, arrow(910, 150, 990, 150) + I('mechanic', 1010, 50, 110, 190) + I('ladder', 1120, 40, 110, 200) + I('light-bulb', 1240, 60, 140, 170) + lab(1180, 'response', 'the one who changes it')));
  };
})();
