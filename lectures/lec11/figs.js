/* Lecture 11 figures. The pictures are OpenStax figures and PDB-101 molecules (photo items in content.js); these are
 * the two simple diagrams with no open equivalent: the proton pump (slide 15) and his board drawing of two cells
 * recognizing each other (slide 23). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const ion = (x, y, t, cls) => `<circle class="${cls || 'f-card'}" cx="${x}" cy="${y}" r="26" style="stroke:var(--ink-2);stroke-width:2.5"/>` + txt(x, y + 9, t, 'f-t f-mid', 'font-size:24px');

  /* slide 15: a proton pump spends ATP to pile H+ on one side; letting them back is the falling bucket */
  F.protonPump = () => {
    const out = [[980, 140], [1080, 220], [1000, 330], [1110, 410], [1180, 160], [1240, 300], [1060, 480], [1200, 470]];
    return svg(1480, 600,
      `<rect class="lips" x="760" y="40" width="120" height="520" style="stroke:none;opacity:.7"/>` + txt(380, 80, 'inside the cell', 'f-t2 f-mid') + txt(1180, 80, 'outside', 'f-t2 f-mid') +
      `<ellipse class="k5s" cx="820" cy="300" rx="110" ry="80"/>` + txt(820, 310, 'pump', 'f-t f-mid') +
      st(0, ion(420, 260, 'H⁺') + ion(500, 360, 'H⁺') + `<polygon class="f-acc" points="560,160 590,130 610,170 650,150 630,190 670,215 620,220 630,260 595,230 570,265 565,225 525,230 550,200 520,175"/>` + txt(597, 205, 'ATP', 'f-t f-mid', 'font-size:22px') +
        arrow(640, 300, 960, 300, 'f-ink k2l') + out.map(([x, y]) => ion(x, y, 'H⁺')).join('') + txt(1180, 535, 'against diffusion: costs ATP', 'f-t2 f-mid')) +
      st(1, `<path class="f-ink k3l" style="stroke-width:6;fill:none" d="M960 520C900 560 740 560 680 520"/>` + arrow(700, 534, 672, 514, 'f-ink k3l') + txt(820, 590, 'let them back through: the energy comes out', 'f-t2 f-mid', 'fill:var(--k3)')));
  };

  /* slide 23, his board drawing: a protein on one cell meets its match on another; both change shape inside */
  F.recognize = () => {
    const cellR = (x, cls) => `<rect class="${cls}" x="${x}" y="60" width="520" height="480" rx="60"/>`;
    return svg(1480, 600,
      cellR(120, 'k1s') + cellR(840, 'k3s') + txt(380, 110, 'cell 1', 'f-t f-mid') + txt(1100, 110, 'cell 2', 'f-t f-mid') +
      `<rect class="k5s" x="560" y="270" width="140" height="60" rx="14"/><polygon class="f-acc" points="700,270 740,300 700,330"/>` +
      `<rect class="k2s" x="780" y="270" width="140" height="60" rx="14"/><polygon points="780,270 744,300 780,330" style="fill:var(--board);stroke:var(--k2);stroke-width:3"/>` +
      st(0, arrow(700, 220, 760, 280, 'f-ink2') + txt(740, 210, 'they fit', 'f-t2 f-mid')) +
      st(1, `<path class="f-ink k5l" style="stroke-width:8;fill:none" d="M560 300C520 300 500 360 460 380"/><path class="f-ink k2l" style="stroke-width:8;fill:none" d="M920 300C960 300 980 360 1020 380"/>` +
        txt(380, 440, 'shape changes inside', 'f-t2 f-mid', 'fill:var(--accent-ink)') + txt(1100, 440, 'shape changes inside', 'f-t2 f-mid', 'fill:var(--accent-ink)') + txt(740, 580, 'both cells get a signal', 'f-t f-mid')));
  };
})();
