/* Lecture 10 figures. The pictures are OpenStax chapter 5 figures and PDB-101 molecules (photo items in content.js);
 * these are the simple diagrams the PowerPoint shows or JM draws on the board, redrawn in the token colors. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const L = (x, y, s, flip, kink) => F.lipidGlyph(x, y, s, flip, kink);
  /* a stretch of bilayer: n lipids from x, gap between neighbors, kinked tails where kink(i) */
  const bilayer = (x, y, n, gap, kink, s) => { let g = ''; for (let i = 0; i < n; i++) g += L(x + i * gap, y, s || 0.9, false, kink(i)) + L(x + i * gap, y + 150 * (s || 0.9) / 0.9, s || 0.9, true, kink(i + 3)); return g; };

  /* slide 4 (the PowerPoint's own figure): cold packs a membrane, heat spreads it; cells answer by changing their tails */
  F.temp = () => {
    const box = (x, y, w, lab, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="220" rx="16"/>` + txt(x + w / 2, y - 14, lab, 'f-t f-mid');
    return svg(1480, 662,
      st(0, box(560, 60, 360, 'steady') + bilayer(590, 100, 8, 44, (i) => i % 3 === 1)) +
      st(1, `<circle cx="680" cy="168" r="30" style="fill:none;stroke:var(--accent-ink);stroke-width:4"/>` + txt(740, 340, 'kinked tail: unsaturated', 'f-t2 f-mid', 'fill:var(--accent-ink)')) +
      st(2, box(1040, 60, 360, 'hot', 'k2s') + bilayer(1062, 100, 6, 64, (i) => i % 3 === 1) + txt(1220, 320, 'gaps: leaky', 'f-t2 f-mid') + arrow(930, 170, 1030, 170, 'f-ink2')) +
      st(3, box(80, 60, 360, 'cold', 'k1s') + bilayer(115, 100, 9, 36, (i) => i % 3 === 1) + txt(260, 320, 'packed: too solid', 'f-t2 f-mid') + arrow(550, 170, 450, 170, 'f-ink2')) +
      st(4, box(80, 400, 360, 'desaturate', 'k1s') + bilayer(105, 440, 7, 46, () => true) + arrow(110, 290, 110, 388, 'f-ink2') + txt(260, 650, 'more kinks: more liquid', 'f-t2 f-mid') +
        box(1040, 400, 360, 'saturate', 'k2s') + bilayer(1070, 440, 8, 42, () => false) + arrow(1370, 290, 1370, 388, 'f-ink2') + txt(1220, 650, 'straight tails: more solid', 'f-t2 f-mid')));
  };

  /* slide 5 / 7, his drawing: what was inside the vesicle ends up outside the cell */
  F.orient = () => {
    const star = (x, y, cls) => `<polygon class="${cls || 'f-acc'}" points="${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 9 : 22; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(' ')}"/>`;
    const prot = (x, y, up) => `<rect class="k2s" x="${x - 12}" y="${y - 40}" width="24" height="80" rx="8"/>` + star(x, y + (up ? -62 : 62));
    return svg(1480, 600,
      txt(60, 120, 'outside the cell', 'f-t2') + txt(60, 270, 'inside the cell', 'f-t2') +
      st(0, `<path style="fill:none;stroke:var(--k1);stroke-width:22" d="M40 200H720"/>` + `<circle cx="380" cy="400" r="110" style="fill:var(--water-soft);stroke:var(--k1);stroke-width:22"/>` + prot(380, 290, false) +
        txt(380, 560, 'vesicle: the tag inside', 'f-t2 f-mid')) +
      st(1, arrow(600, 400, 760, 400, 'f-ink2') + `<path style="fill:none;stroke:var(--k1);stroke-width:22" d="M800 200H930C930 260 960 300 1040 300S1150 260 1150 200H1440"/>` + prot(1040, 300, true) +
        txt(1040, 560, 'fused: the tag outside', 'f-t2 f-mid')));
  };

  /* slide 6, his "silly example": hydrogen bonds hold a bend; something binds, the bend moves */
  F.shapeShift = () => {
    const ch = (x, y, s) => `<text class="ch-delta ${s === '+' ? 'pos' : 'neg'}" x="${x}" y="${y}" style="font-size:40px">${s === '+' ? 'δ+' : 'δ−'}</text>`;
    return svg(1480, 600,
      `<rect class="lips" x="40" y="250" width="1400" height="100" style="stroke:none;opacity:.5"/>` + txt(60, 300, 'membrane', 'f-tm') + txt(60, 120, 'outside', 'f-t2') + txt(60, 520, 'inside', 'f-t2') +
      st(0, `<path class="f-ink k5l" style="stroke-width:12;fill:none" d="M520 60C620 60 640 160 600 200S560 260 600 300 640 400 600 440 520 520 620 560"/>` + ch(668, 74, '+') + ch(676, 216, '−') +
        `<path class="f-hb" d="M684 88Q712 135 690 180"/>` + ch(642, 474, '+') + ch(672, 568, '−') + `<path class="f-hb" d="M660 488Q690 512 680 534"/>` + txt(760, 140, 'charges hold the bend', 'f-t2'), 1) +
      st(1, `<path class="f-ink k5l" style="stroke-width:12;fill:none" d="M520 60C620 60 640 160 600 200S560 260 600 300 640 400 600 440 520 520 620 560"/>` + `<circle class="k3s" cx="722" cy="60" r="34"/>` + ch(668, 74, '+') + txt(772, 60, 'something binds the +', 'f-t2') +
        ch(676, 216, '−') + ch(642, 474, '+') + ch(672, 568, '−') + `<path class="f-hb" d="M660 488Q690 512 680 534"/>`, 2) +
      st(2, `<path class="f-ink k5l" style="stroke-width:12;fill:none" d="M560 40C640 80 600 160 640 200S560 260 600 300 700 380 700 440 600 470 520 560"/>` + `<circle class="k3s" cx="690" cy="40" r="34"/>` +
        ch(720, 470, '+') + ch(560, 590, '−') + txt(760, 460, 'the far end changes shape', 'f-t2', 'fill:var(--accent-ink)') + txt(760, 500, 'inside the cell: nothing crossed', 'f-tm')));
  };

  /* slide 9, his two tests: small enough and uncharged enough */
  F.sizeCharge = () => {
    const X0 = 200, Y0 = 520, W = 1000, H = 440;
    const dot = (x, y, lab, ok, step) => { const r = Math.max(32, lab.length * 9 + 8); return st(step, `<circle class="${ok ? 'k3s' : 'k2s'}" cx="${X0 + x * W}" cy="${Y0 - y * H}" r="${r}"/>` + txt(X0 + x * W, Y0 - y * H + 9, lab, 'f-t f-mid') +
      txt(X0 + x * W + r + 12, Y0 - y * H + 9, ok ? 'through' : 'stopped', 'f-t2', `fill:var(--${ok ? 'k3' : 'k2'})`)); };
    return svg(1480, 600,
      `<path class="f-ink" d="M${X0} ${Y0 - H}V${Y0}H${X0 + W}"/>` + arrow(X0 + W - 20, Y0, X0 + W + 30, Y0, 'f-ink') + arrow(X0, Y0 - H + 20, X0, Y0 - H - 30, 'f-ink') +
      txt(X0 + W / 2, Y0 + 60, 'size →', 'f-t f-mid') + txt(X0 - 30, Y0 - H / 2, 'charge →', 'f-t f-end') +
      `<path d="M${X0} ${Y0 - 0.55 * H}Q${X0 + 0.18 * W} ${Y0 - 0.2 * H} ${X0 + 0.42 * W} ${Y0}" style="fill:var(--k3-soft);stroke:var(--k3);stroke-width:3;stroke-dasharray:8 8"/>` + st(0, txt(X0 + 250, Y0 - 122, 'small and uncharged: through', 'f-t2', 'fill:var(--k3)')) +
      dot(0.04, 0.08, 'O₂', true, 1) + dot(0.24, 0.06, 'CO₂', true, 1) + dot(0.08, 0.34, 'H₂O', true, 2) + dot(0.04, 0.85, 'Na⁺', false, 3) + dot(0.62, 0.45, 'glucose', false, 4));
  };

  /* slide 9, his toddler toy: a hole of one shape lets one shape through */
  F.sorter = () => {
    const starPts = (x, y, R, r) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)}`; }).join(' ');
    const moon = (x, y, R) => `M${x} ${y - R}a${R} ${R} 0 1 0 0 ${2 * R}a${R * 1.15} ${R * 1.15} 0 0 1 0 -${2 * R}z`;
    return svg(1480, 600,
      `<rect class="lips" x="40" y="250" width="1400" height="110" style="stroke:none;opacity:.6"/>` + txt(60, 230, 'outside', 'f-t2') + txt(60, 420, 'inside', 'f-t2') +
      `<polygon class="k1s" points="${starPts(500, 305, 50, 22)}" style="fill:var(--board)"/><path class="k1s" d="${moon(980, 305, 46)}" style="fill:var(--board)"/>` +
      txt(500, 470, 'star-shaped hole', 'f-t2 f-mid') + txt(980, 470, 'moon-shaped hole', 'f-t2 f-mid') +
      `<polygon class="f-acc" points="${starPts(500, 140, 40, 18)}"/>` + arrow(500, 190, 500, 240, 'f-ink2') + `<path class="k5s" d="${moon(640, 140, 36)}"/>` + txt(640, 70, 'not this one', 'f-tm f-mid') +
      st(1, `<polygon class="f-acc" points="${starPts(500, 540, 40, 18)}"/>` + txt(560, 550, 'through', 'f-t2', 'fill:var(--k3)') + txt(1220, 140, 'the hole is a protein', 'f-t', 'fill:var(--accent-ink)')));
  };

  /* slide 10: the U-tube; water climbs on the side with more solute */
  F.uTube = () => {
    const tube = (h1, h2) => `<path d="M520 ${560 - 0}" style="fill:none"/>` +
      `<rect class="wat" x="520" y="${520 - h1}" width="140" height="${h1}" style="stroke:none"/><rect class="wat" x="820" y="${520 - h2}" width="140" height="${h2}" style="stroke:none"/><rect class="wat" x="520" y="520" width="440" height="60" style="stroke:none"/>` +
      `<path class="f-ink" style="stroke-width:6;fill:none" d="M520 60V580H960V60M660 60V520H820V60"/><path class="f-dash" style="stroke:var(--k2);stroke-width:5" d="M740 520V580"/>`;
    const dots = (x, y0, n, h) => Array.from({ length: n }, (_, k) => `<circle class="k5" cx="${x + 22 + (k * 41) % 96}" cy="${520 - 18 - ((k * 67 + (k % 3) * 29) % Math.max(20, h - 30))}" r="9"/>`).join('');
    return svg(1480, 640,
      st(0, tube(220, 220) + dots(820, 0, 12, 220) + txt(590, 50, 'water', 'f-t2 f-mid') + txt(890, 50, 'water + solute', 'f-t2 f-mid') + txt(740, 625, 'membrane: water through, solute not', 'f-tm f-mid'), 1) +
      st(1, tube(120, 320) + dots(820, 0, 12, 320) + arrow(1000, 330, 1000, 210, 'f-ink k1l') + txt(1020, 260, 'up, against gravity', 'f-t2') + txt(740, 625, 'osmotic pressure', 'f-t f-mid', 'fill:var(--accent-ink)')));
  };
})();
