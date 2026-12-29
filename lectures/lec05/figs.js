/* Lecture 5 figures and the peptide-chain builder. Each figure is what JM draws or points at; the words on a figure
 * are labels, not his sentences. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, mol, arrow, water } = D.chem;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const hl = (s, col) => `<tspan style="fill:var(--${col || 'accent-ink'})">${s}</tspan>`;
  const n1 = (v) => Math.round(v * 10) / 10;
  const P = (pts) => pts.map((p) => p.map(n1).join(' ')).join('L');

  /* one soap molecule: a charged head and a single tail */
  const soap = (x, y, s, flip) => F.soapGlyph(x, y, s, flip);

  /* ---------------- recap: the bilayer as a barrier ---------------- */
  F.barrier = () => {
    let top = '', bot = '';
    for (let i = 0; i < 17; i++) { top += F.lipidGlyph(170 + i * 64, 210, 1.3, false, i % 3 === 1); bot += F.lipidGlyph(170 + i * 64, 400, 1.3, true, i % 4 === 2); }
    const ion = `<circle class="ch-ball el-Na" cx="0" cy="0" r="24"/><text class="ch-ballt" x="0" y="0" style="font-size:22px">Na⁺</text>`;
    return svg(1480, 610,
      `<rect class="wat" x="40" y="20" width="1400" height="200" rx="24" style="stroke:none"/><rect class="wat" x="40" y="390" width="1400" height="200" rx="24" style="stroke:none"/>` +
      txt(70, 70, 'water', 'f-t2') + txt(70, 570, 'water', 'f-t2') + top + bot +
      st(1, `<g transform="translate(560 90)">${ion}</g><path class="f-ink k2l" d="M560 120C560 220 600 250 640 230S690 140 700 110"/>` + arrow(694, 140, 702, 104, 'f-ink k2l') + txt(740, 90, 'ions, sugars: stopped', 'f-t')) +
      st(2, `<path class="f-dash" d="M1180 100V510"/>` + arrow(1180, 470, 1180 + 0.01, 520, 'f-ink2') + txt(1210, 90, 'O₂', 'f-tb') + txt(1210, 540, 'a few small ones', 'f-t2') + txt(1210, 572, 'sneak through', 'f-t2')));
  };

  /* the soap bubble's skin (F.bubble) is in shared/figs-common.js: lecture 10 uses it too */

  /* lipoproteins: phospholipid monolayer, proteins, fat inside; big (LDL) and small (HDL) */
  const lipoBall = (cx, cy, R, nProt, protR) => {
    const n = Math.round(2 * Math.PI * R / 30);
    let g = `<circle class="lips" cx="${cx}" cy="${cy}" r="${R - 40}"/>`;
    for (let k = 0; k < n; k++) { const a = k * 360 / n, r = a * Math.PI / 180, x = cx + R * Math.cos(r), y = cy + R * Math.sin(r); g += `<g transform="rotate(${n1(a + 90)} ${n1(x)} ${n1(y)})">${F.lipidGlyph(x, y, R > 120 ? 0.75 : 0.62, false, k % 3 === 1)}</g>`; }
    for (let k = 0; k < nProt; k++) { const a = (k * 360 / nProt + 20) * Math.PI / 180; g += `<ellipse class="k5s" cx="${n1(cx + (R - 6) * Math.cos(a))}" cy="${n1(cy + (R - 6) * Math.sin(a))}" rx="${protR}" ry="${protR * 0.75}"/>`; }
    return g;
  };
  F.lipoprotein = () => svg(1480, 640,
    `<rect class="wat" x="40" y="20" width="1400" height="600" rx="30" style="stroke:none"/>` +
    st(0, txt(70, 76, 'blood', 'f-tb') + `<g>${[[180, 230], [330, 330], [210, 440]].map(([x, y]) => `<circle class="lips" cx="${x}" cy="${y}" r="${30 + (x % 3) * 6}"/>`).join('')}</g>` + txt(140, 540, 'fat: nonpolar', 'f-t2'), 2) +
    st(1, txt(166, 76, ': mostly water, polar', 'f-t'), 2) +
    st(2, lipoBall(560, 330, 150, 4, 34) + `<path class="f-ink2" d="M600 250l140-160"/>` + txt(750, 84, 'one layer of phospholipids', 'f-t') +
      `<path class="f-ink2" d="M690 380l120 90"/>` + txt(820, 494, 'proteins', 'f-t') + txt(560, 340, 'fat', 'f-t f-mid') + txt(560, 600, 'lipo·protein', 'f-tb f-mid'), 3) +
    st(3, lipoBall(440, 320, 210, 4, 32) + txt(440, 330, 'fat', 'f-t f-mid') + lipoBall(1080, 320, 110, 6, 30) + txt(1080, 330, 'fat', 'f-t2 f-mid')) +
    st(4, txt(440, 590, 'LDL: low-density', 'f-tb f-mid') + txt(1080, 590, 'HDL: high-density', 'f-tb f-mid')));

  /* his trucks: two big container trucks side by side block a two-lane road; one compact truck moves */
  F.trucks = () => {
    const truck = (x, y, len, w, cls) => `<rect class="${cls}" x="${x}" y="${y}" width="${len}" height="${w}" rx="8"/><rect class="f-card" x="${x + len + 6}" y="${y + 6}" width="${w * 0.9}" height="${w - 12}" rx="10"/>`;
    const road = (y) => `<rect class="f-board2" x="40" y="${y}" width="1400" height="220" rx="10"/><path class="f-dash" d="M60 ${y + 110}H1420"/>`;
    const car = (x, y) => `<rect class="k1s" x="${x}" y="${y}" width="110" height="62" rx="20"/>`;
    return svg(1480, 640,
      st(0, road(40) + truck(620, 62, 520, 76, 'lips') + truck(620, 172, 520, 76, 'lips') + car(380, 72) + car(220, 180) + txt(880, 112, 'LDL', 'f-tb f-mid') + txt(880, 222, 'LDL', 'f-tb f-mid') + txt(60, 300, '"bad cholesterol"', 'f-t')) +
      st(1, road(350) + truck(820, 372, 240, 76, 'k3s') + car(420, 482) + car(1180, 482) + arrow(1150, 410, 1260, 410, 'f-ink2') + txt(940, 422, 'HDL', 'f-tb f-mid') + txt(60, 610, '"good cholesterol"', 'f-t')));
  };

  /* a phospholipid, atom by atom (after the lecithin figure), and the shorthand */
  F.phospholipid = () => {
    const chain = (x0, y0, kink) => {
      const pts = [[x0, y0]]; let x = x0, y = y0;
      for (let i = 0; i < 5; i++) { if (kink && i === 2) { x += 38; y += 34; } else { x += i % 2 ? -24 : 24; y += 42; } pts.push([x, y]); }
      let g = `<path class="ch-bond" style="fill:none" d="M${P(pts)}"/>`;
      if (kink) { const a = pts[2], b = pts[3], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ox = dy / L * 10, oy = -dx / L * 10; g += `<path class="ch-bond" d="M${n1(a[0] + ox + dx * 0.15)} ${n1(a[1] + oy + dy * 0.15)}L${n1(b[0] + ox - dx * 0.15)} ${n1(b[1] + oy - dy * 0.15)}"/>`; }
      return g;
    };
    const head = mol({ x: 0, y: 0, fs: 30, atoms: [
      ['N⁺(CH₃)₃', 700, 40], ['CH₂', 700, 92], ['CH₂', 700, 144], ['O', 700, 196], ['P', 700, 250], ['O', 630, 250], ['O⁻', 770, 250], ['O', 700, 304],
      ['CH₂', 700, 358], ['CH', 600, 358], ['CH₂', 500, 358], ['O', 600, 410], ['O', 500, 410], ['C', 600, 462, true], ['C', 500, 462, true], ['O', 664, 480], ['O', 436, 480]],
    bonds: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5, 2], [4, 6], [4, 7], [7, 8], [8, 9], [9, 10], [9, 11], [10, 12], [11, 13], [12, 14], [13, 15, 2], [14, 16, 2]] });
    const brace = (x, y1, y2) => `<path class="f-ink2" d="M${x} ${y1}h16V${y2}h-16M${x + 16} ${(y1 + y2) / 2}h14"/>`;
    return svg(1480, 700,
      st(0, head + chain(500, 462, false) + chain(600, 462, true) +
        txt(330, 50, 'choline', 'f-t2 f-end') + txt(330, 258, 'phosphate', 'f-t2 f-end') + txt(330, 366, 'glycerol', 'f-t2 f-end') + txt(330, 590, 'two fatty acids', 'f-t2 f-end') +
        txt(730, 418, 'ester bonds', 'f-tm') + brace(900, 20, 380) + txt(950, 210, 'hydrophilic head', 'f-t') + brace(900, 400, 690) + txt(950, 555, 'hydrophobic tails', 'f-t')) +
      st(1, F.lipidGlyph(1330, 180, 4.2, false, true) + txt(1330, 560, 'a ball, two sticks,', 'f-t2 f-mid') + txt(1330, 592, 'one bent', 'f-t2 f-mid')));
  };

  /* ---------------- isoprene, beta-carotene, vitamin A ---------------- */
  /* skeletal half of beta-carotene: ring then chain C7..C15. returns {g, end} so the end group can vary.
   * dir +1 draws left to right; dir -1 is the same half rotated 180 degrees */
  const caroHalf = (cx, cy, dir, opt) => {
    opt = opt || {}; const r = 52, X = (dx) => cx + dir * dx, Y = (dy) => cy + dir * dy;
    const ring = [0, 60, 120, 180, 240, 300].map((a) => [X(r * Math.cos(a * Math.PI / 180)), Y(r * Math.sin(a * Math.PI / 180))]); // C6 C5 C4 C3 C2 C1
    let g = `<path class="ch-bond" style="fill:none" d="M${P(ring)}Z"/>`;
    const dbl = (a, b, cx2, cy2) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], k = 0.22; const ia = [a[0] + (cx2 - m[0]) * k + (b[0] - a[0]) * 0.15, a[1] + (cy2 - m[1]) * k + (b[1] - a[1]) * 0.15], ib = [b[0] + (cx2 - m[0]) * k - (b[0] - a[0]) * 0.15, b[1] + (cy2 - m[1]) * k - (b[1] - a[1]) * 0.15]; return `<path class="ch-bond" d="M${P([ia, ib])}"/>`; };
    g += dbl(ring[0], ring[1], X(0), Y(0));
    const stub = (p, dx, dy) => `<path class="ch-bond" d="M${P([p, [p[0] + dir * dx, p[1] + dir * dy]])}"/>`;
    g += stub(ring[5], -16, -50) + stub(ring[5], 46, -24) + stub(ring[1], 26, 45);
    const ch = [ring[0]]; for (let k = 1; k <= 9; k++) ch.push([X(r + 45 * k), Y(k % 2 ? -26 : 0)]);
    g += `<path class="ch-bond" style="fill:none" d="M${P(ch)}"/>`;
    const par = (i) => { const a = ch[i], b = ch[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), s = (i % 2 ? 1 : -1) * dir; const ox = -dy / L * 9 * s, oy = dx / L * 9 * s; return `<path class="ch-bond" d="M${n1(a[0] + ox + dx * 0.18)} ${n1(a[1] + oy + dy * 0.18)}L${n1(b[0] + ox - dx * 0.18)} ${n1(b[1] + oy - dy * 0.18)}"/>`; };
    [1, 3, 5, 7].forEach((i) => { g += par(i); });
    g += stub(ch[3], 0, -52) + stub(ch[7], 0, -52);
    if (opt.unit) g = `<path class="k1l" style="stroke-width:16;opacity:.35;fill:none;stroke-linecap:round;stroke-linejoin:round" d="M${P([ch[5], ch[6], ch[7], ch[8]])}M${P([ch[7], [ch[7][0], ch[7][1] - dir * 52]])}"/>` + g;
    return { g, ch };
  };
  F.isoprene = () => {
    const iso = mol({ x: 140, y: 150, atoms: [['C', 0, 0, true], ['C', 45, -26, true], ['C', 45, -78, true], ['C', 90, 0, true], ['C', 135, -26, true]], bonds: [[0, 1, 2], [1, 2], [1, 3], [3, 4, 2]] });
    const left = caroHalf(230, 330, 1, { unit: true }), right = caroHalf(1190, 304, -1);
    const joinA = left.ch[9], joinB = right.ch[9];
    const mid = mol({ atoms: [['C', joinA[0], joinA[1], true], ['C', joinB[0], joinB[1], true]], bonds: [[0, 1, 2]] });
    const va = caroHalf(230, 560, 1);
    const end = va.ch[9];
    return svg(1480, 680,
      st(0, iso + txt(330, 130, 'isoprene: 5 carbons', 'f-t')) +
      st(1, left.g + right.g + mid + txt(520, 210, 'one isoprene unit', 'f-t2', 'fill:var(--k1)') + txt(1300, 470, 'β-carotene: named for carrots', 'f-t f-end')) +
      st(2, `<path class="f-dash" d="M${n1((joinA[0] + joinB[0]) / 2)} 230V420"/>` + txt(n1((joinA[0] + joinB[0]) / 2), 450, 'cut', 'f-tacc f-mid') + va.g, 3) +
      st(2, mol({ atoms: [['C', end[0], end[1], true], ['O', end[0] + 52, end[1] + 30]], bonds: [[0, 1, 2]] }) + txt(840, 590, 'vitamin A, two of them', 'f-t'), 3) +
      st(3, va.g + mol({ atoms: [['C', end[0], end[1], true], ['OH', end[0] + 56, end[1] + 32]], bonds: [[0, 1]] }) + txt(840, 570, `${hl('retin')}ol`, 'f-tb') + txt(840, 610, 'named for the retina', 'f-t2')));
  };

  /* isoprene units build cholesterol, and cholesterol builds the rest; the liver already makes enough */
  F.cholesterol = () => {
    const isoG = (x, y) => mol({ x, y, atoms: [['C', 0, 0, true], ['C', 22, -13, true], ['C', 22, -40, true], ['C', 44, 0, true], ['C', 66, -13, true]], bonds: [[0, 1], [1, 2], [1, 3], [3, 4]] });
    let six = ''; for (let i = 0; i < 6; i++) six += isoG(80 + (i % 2) * 100, 120 + Math.floor(i / 2) * 80);
    return svg(1480, 640,
      st(0, six + txt(160, 380, 'six isoprenes', 'f-t2 f-mid') + arrow(300, 210, 380, 210) + steroidMol(520, 270, 40, SPEC.cholesterol) + txt(640, 380, 'cholesterol', 'f-tb f-mid') +
        arrow(920, 210, 1000, 210) + txt(1030, 150, 'hormones', 'f-t') + txt(1030, 210, 'vitamin D', 'f-t') + txt(1030, 270, 'membranes, cell repair', 'f-t')) +
      st(1, `<rect class="k3s" x="300" y="430" width="600" height="80" rx="12"/><rect class="lips" x="900" y="430" width="200" height="80"/>` +
        txt(600, 482, 'your liver makes all you need', 'f-t f-mid') + txt(1000, 482, 'food', 'f-t f-mid') + `<path class="f-ink" d="M900 410V540"/>` + txt(900, 580, 'what you need', 'f-t2 f-mid') + txt(1000, 580, 'surplus builds up', 'f-t2', 'fill:var(--k2)')));
  };

  /* ---------------- the steroid skeleton ---------------- */
  /* rings A, B, C (six) and D (five), standard numbering; s = bond length. spec: c3 'OH'|'O', ring 'd5'|'d4'|'arom',
   * c19, c18 ('Me'|'CHO'), c11 (OH), c17 ('chol'|'preg'|'cort'|'OH'), c17a (17-OH beside a side chain).
   * mark: positions to circle (changed); ghost: positions where a group was taken away */
  const SPEC = {
    cholesterol: { c3: 'OH', ring: 'd5', c19: true, c18: 'Me', c17: 'chol' },
    cortisol: { c3: 'O', ring: 'd4', c19: true, c18: 'Me', c11: true, c17: 'cort', c17a: true },
    aldosterone: { c3: 'O', ring: 'd4', c19: true, c18: 'CHO', c11: true, c17: 'cort' },
    progesterone: { c3: 'O', ring: 'd4', c19: true, c18: 'Me', c17: 'preg' },
    testosterone: { c3: 'O', ring: 'd4', c19: true, c18: 'Me', c17: 'OH' },
    estradiol: { c3: 'OH', ring: 'arom', c19: false, c18: 'Me', c17: 'OH' }
  };
  function steroidPts(x, y, s) {
    const h = s * Math.sqrt(3) / 2, p = (a, b) => [x + a, y + b];
    const C = {
      1: p(0, -s), 2: p(-h, -s / 2), 3: p(-h, s / 2), 4: p(0, s), 5: p(h, s / 2), 10: p(h, -s / 2),
      6: p(2 * h, s), 7: p(3 * h, s / 2), 8: p(3 * h, -s / 2), 9: p(2 * h, -s),
      11: p(2 * h, -2 * s), 12: p(3 * h, -2.5 * s), 13: p(4 * h, -2 * s), 14: p(4 * h, -s),
      15: p(4 * h + 0.951 * s, -0.691 * s), 16: p(4 * h + 1.539 * s, -1.5 * s), 17: p(4 * h + 0.951 * s, -2.309 * s)
    };
    return { C, h, cen: { A: p(0, 0), B: p(2 * h, 0), C: p(3 * h, -1.5 * s), D: p(4 * h + 0.688 * s, -1.5 * s) } };
  }
  function steroidMol(x, y, s, spec, mark, ghost) {
    const { C, h, cen } = steroidPts(x, y, s), fs = Math.round(s * 0.56);
    const bond = (a, b) => `<path class="ch-bond" d="M${P([a, b])}"/>`;
    const inner = (a, b, c) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], k = 0.24; return bond([a[0] + (c[0] - m[0]) * k + (b[0] - a[0]) * 0.16, a[1] + (c[1] - m[1]) * k + (b[1] - a[1]) * 0.16], [b[0] + (c[0] - m[0]) * k - (b[0] - a[0]) * 0.16, b[1] + (c[1] - m[1]) * k - (b[1] - a[1]) * 0.16]); };
    const lab = (pt, t, cls) => `<text class="ch-lab ${cls || 'el-O'}" x="${n1(pt[0])}" y="${n1(pt[1])}" style="font-size:${fs}px">${t}</text>`;
    const toward = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    const sub = (from, to, t, order) => { const end = t ? toward(from, to, 0.72) : to; let g = bond(from, end); if (order === 2) { const dx = end[0] - from[0], dy = end[1] - from[1], L = Math.hypot(dx, dy), ox = -dy / L * 7, oy = dx / L * 7; g = bond([from[0] + ox, from[1] + oy], [end[0] + ox, end[1] + oy]) + bond([from[0] - ox, from[1] - oy], [end[0] - ox, end[1] - oy]); } return g + (t ? lab(to, t) : ''); };
    const ring = [[1, 2], [2, 3], [3, 4], [4, 5], [5, 10], [10, 1], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [9, 11], [11, 12], [12, 13], [13, 14], [14, 8], [14, 15], [15, 16], [16, 17], [17, 13]];
    let g = ring.map(([a, b]) => bond(C[a], C[b])).join('');
    if (spec.ring === 'd5') g += inner(C[5], C[6], cen.B);
    if (spec.ring === 'd4') g += inner(C[4], C[5], cen.A);
    if (spec.ring === 'arom') g += inner(C[1], C[2], cen.A) + inner(C[3], C[4], cen.A) + inner(C[5], C[10], cen.A);
    const pos = {};
    pos[3] = [C[3][0] - h, C[3][1] + s / 2];
    g += spec.c3 === 'O' ? sub(C[3], pos[3], 'O', 2) : sub(C[3], pos[3], 'HO');
    pos[19] = [C[10][0], C[10][1] - s * 0.9];
    if (spec.c19) g += bond(C[10], pos[19]);
    pos[18] = [C[13][0], C[13][1] - s * 0.9];
    if (spec.c18 === 'Me') g += bond(C[13], pos[18]);
    if (spec.c18 === 'CHO') { pos[18] = [C[13][0], C[13][1] - s * 1.15]; g += sub(C[13], pos[18], 'CHO'); }
    pos[11] = [C[11][0] - h, C[11][1] - s / 2];
    if (spec.c11) g += sub(C[11], pos[11], 'HO');
    const up = (a, k) => [a[0] + 0.5 * s * k, a[1] - 0.866 * s];
    pos[17] = up(C[17], 1);
    if (spec.c17 === 'OH') g += sub(C[17], up(C[17], 1), 'OH');
    if (spec.c17 === 'preg' || spec.c17 === 'cort') {
      const a = up(C[17], 1), o = [a[0], a[1] - s], c21 = [a[0] + s * 0.866, a[1] + s * 0.5];
      g += bond(C[17], a) + sub(a, o, 'O', 2) + bond(a, c21);
      pos[21] = [c21[0] + s * 0.866, c21[1] - s * 0.5];
      if (spec.c17 === 'cort') g += sub(c21, pos[21], 'OH');
      pos[17] = a;
    }
    if (spec.c17 === 'chol') {
      const a = up(C[17], 1); let pts = [C[17], a], cur = a;
      for (let k = 0; k < 4; k++) { cur = [cur[0] + s * 0.866, cur[1] + (k % 2 ? -0.5 : 0.5) * s]; pts.push(cur); }
      const end1 = [cur[0] + s * 0.866, cur[1] + 0.5 * s], end2 = [cur[0], cur[1] - s];
      g += `<path class="ch-bond" style="fill:none" d="M${P(pts)}"/>` + bond(cur, end1) + bond(cur, end2) + bond(a, [a[0], a[1] - s]);
    }
    pos['17a'] = [C[17][0] + s, C[17][1] + s * 0.25];
    if (spec.c17a) g += sub(C[17], pos['17a'], 'OH');
    pos.A = cen.A;
    const ring2 = (p, r, cls) => `<circle class="${cls}" cx="${n1(p[0])}" cy="${n1(p[1])}" r="${r}"/>`;
    const marks = (mark || []).map((k) => ring2(pos[k], k === 'A' ? s * 1.05 : s * 0.62, 'f-accsoft')).join('');
    const ghosts = (ghost || []).map((k) => ring2(pos[k], s * 0.55, 'f-dash')).join('');
    return marks + g + ghosts;
  }
  F.steroidMol = steroidMol; F.steroidSpec = SPEC;

  /* the key blank and the cut keys; then the blank is the four rings, the teeth are what sticks out */
  F.keys = () => {
    const key = (x, y, teeth) => {
      let blade = `M${x + 120} ${y - 22}H${x + 470}L${x + 500} ${y}`;
      let bottom = `L${x + 470} ${y + 22}`;
      if (teeth) { let cx = x + 460; teeth.forEach((d) => { bottom += `H${cx}l-14 ${d}h-16l-14 ${-d}`; cx -= 60; }); }
      bottom += `H${x + 120}Z`;
      return `<circle class="f-card" cx="${x + 70}" cy="${y}" r="62" style="stroke:var(--ink-2);stroke-width:3"/><circle class="f-board2" cx="${x + 50}" cy="${y}" r="16" style="stroke:var(--ink-2);stroke-width:3"/><path class="f-card" style="stroke:var(--ink-2);stroke-width:3" d="${blade}${bottom}"/>`;
    };
    return svg(1480, 640,
      st(0, key(60, 120, null) + txt(320, 230, 'the blank', 'f-t f-mid'), 2) +
      st(1, key(760, 80, [18, 30, 12, 26, 20]) + key(760, 230, [30, 10, 24, 14, 28]) + key(760, 380, [12, 24, 30, 18, 10]), 2) +
      st(2, steroidMol(500, 400, 70, SPEC.cholesterol, [3, 17]) + txt(560, 600, 'the four rings: the blank', 'f-t f-mid') + txt(1100, 400, 'what sticks out:', 'f-t') + txt(1100, 440, 'the teeth', 'f-t')));
  };

  /* hormones in pairs, his order; changes circled, groups taken away dashed */
  F.hormones = () => {
    const one = (x, name, job, spec, mark, ghost) => steroidMol(x, 420, 58, spec, mark, ghost) + txt(x + 120, 590, name, 'f-tb f-mid') + txt(x + 120, 630, job, 'f-t2 f-mid');
    const S = SPEC, L = 220, R = 930;
    return svg(1480, 660,
      st(0, one(580, 'cortisol', 'stress', S.cortisol), 1) +
      st(1, one(L, 'cortisol', 'stress', S.cortisol) + one(R, 'aldosterone', 'water balance', S.aldosterone, [18], ['17a']), 2) +
      st(2, one(L, 'cortisol', 'stress', S.cortisol) + one(R, 'progesterone', 'pregnancy', S.progesterone, [], [11, '17a', 21]) + txt(R + 120, 120, 'three OHs gone', 'f-tacc f-mid'), 3) +
      st(3, one(L, 'progesterone', 'pregnancy', S.progesterone) + one(R, 'testosterone', '', S.testosterone, [17]), 4) +
      st(4, one(L, 'testosterone', '', S.testosterone) + one(R, 'estradiol', 'an estrogen', S.estradiol, [3, 'A'], [19])));
  };

  /* ---------------- proteins do stuff ---------------- */
  F.sentence = () => {
    const word = (x, w, t, role, cls) => `<rect class="${cls}" x="${x}" y="150" width="${w}" height="100" rx="18"/>` + txt(x + w / 2, 214, t, 'f-tb f-mid') + txt(x + w / 2, 300, role, 'f-t2 f-mid');
    return svg(1400, 420, word(100, 340, 'amylase', 'subject: a protein', 'k3s') + word(490, 380, 'breaks down', 'verb', 'f-card') + word(920, 340, 'starch', 'object: a carb', 'k6s'));
  };

  F.jobs = () => {
    const card = (i, title, eg, art) => {
      const col = i < 4 ? i : i - 4, row = i < 4 ? 0 : 1, x = (row ? 210 : 30) + col * 360, y = 20 + row * 330;
      return st(i, `<g transform="translate(${x} ${y})"><rect class="f-card" x="0" y="0" width="340" height="300" rx="20"/>${art}` + txt(170, 230, title, 'f-tb f-mid') + txt(170, 272, eg, 'f-t2 f-mid') + '</g>');
    };
    const hexes = (x, y, n) => Array.from({ length: n }, (_, k) => `<polygon class="k6s" points="${[0, 1, 2, 3, 4, 5].map((j) => [x + k * 46 + 18 * Math.cos((j * 60 + 30) * Math.PI / 180), y + 18 * Math.sin((j * 60 + 30) * Math.PI / 180)].map(n1).join(',')).join(' ')}"/>`).join('');
    const art = [
      hexes(30, 110, 2) + hexes(250, 110, 2) + `<path class="k3s" d="M190 60a56 56 0 1 0 0 100l-40-50z" transform="translate(-10 0)"/>`,
      `<rect class="lips" x="20" y="70" width="300" height="80" style="stroke:none"/><rect class="k1s" x="135" y="60" width="26" height="100" rx="8"/><rect class="k1s" x="179" y="60" width="26" height="100" rx="8"/><circle class="ch-ball el-Na" cx="170" cy="40" r="14"/>` + arrow(170, 60, 170, 175, 'f-ink2'),
      Array.from({ length: 9 }, (_, k) => `<circle class="k2s" cx="${40 + k * 32}" cy="150" r="15"/>`).join('') + `<path class="k5s" d="M120 128l30-60h60l-10 36z"/>` + arrow(210, 50, 290, 50, 'f-ink2'),
      `<circle class="k1s" cx="230" cy="105" r="80"/><circle class="k4s" cx="60" cy="105" r="16"/>` + arrow(80, 105, 140, 105, 'f-ink2') + `<path class="f-ink2" d="M200 85c10-15 20 15 30 0s20 15 30 0"/><path class="f-ink2" d="M200 125c10-15 20 15 30 0s20 15 30 0"/>`,
      `<path class="k5s" style="fill:none;stroke-width:16;stroke-linecap:round;stroke-linejoin:round" d="M170 175V110L120 55M170 110L220 55"/>`,
      [0, 1, 2].map((k) => `<path class="f-ink k${[2, 4, 6][k]}l" style="stroke-width:7" d="M30 ${90 + k * 14}c40-40 80 40 120 0s80 40 120 0s40 20 40 0"/>`).join(''),
      `<ellipse class="f-card" cx="170" cy="105" rx="70" ry="90" style="stroke:var(--ink-2);stroke-width:3"/><circle class="k6s" cx="170" cy="120" r="34"/>`
    ];
    /* the real molecules (PDB-101 Molecule of the Month; the motion card is a piece of a Goodsell muscle painting); the egg stays drawn */
    const pic = (f) => `<image href="../img/${f}" x="20" y="14" width="300" height="184"/>`;
    ['motm-amylase.png', 'motm-k-channel.png', 'gs-muscle-card.jpg', 'motm-insulin.png', 'motm-antibody.png', 'motm-collagen.png'].forEach((f, i) => { art[i] = pic(f); });
    const J = [['Enzymes', 'amylase'], ['Transport', 'ion channels'], ['Motion', 'actin and myosin'], ['Regulation', 'insulin'], ['Defense', 'antibodies'], ['Structure', 'collagen, elastin'], ['Storage', 'egg white: ovalbumin']];
    return svg(1480, 690, J.map(([t, e], i) => card(i, t, e, art[i])).join('') +
      txt(740, 684, 'molecules: David S. Goodsell, RCSB PDB-101 Molecule of the Month and Goodsell gallery, CC BY 4.0', 'f-tm f-mid', 'font-size:18px'));
  };

  /* ---------------- four levels, his A and B ---------------- */
  const BEAD = ['k1', 'k2', 'k3', 'k4', 'k5', 'k6'];
  const string = (x, y, seq) => `<path class="f-ink2" d="M${x} ${y}h${(seq.length - 1) * 24}"/>` + seq.map((c, k) => `<circle class="${BEAD[c]}" cx="${x + k * 24}" cy="${y}" r="10"/>`).join('');
  const twistFlat = (x, y, pat) => {
    let g = '', cx = x;
    pat.split('').forEach((c) => {
      if (c === 't') { let d = ''; for (let k = 0; k <= 24; k++) d += (k ? 'L' : 'M') + n1(cx + k * 2.5) + ' ' + n1(y + 18 * Math.sin(k * Math.PI / 3)); g += `<path class="f-ink k1l" style="stroke-width:5" d="${d}"/>`; cx += 64; }
      else { g += `<path class="k6s" d="M${cx} ${y - 9}h40v-9l18 18-18 18v-9h-40z"/>`; cx += 64; }
    });
    return g;
  };
  const shapeA = (x, y, cls) => `<path class="${cls || 'k1s'}" d="M${x} ${y}h110v40h-36v40h36v40h-110z"/>`;
  const shapeB = (x, y) => `<path class="k4s" d="M${x + 36} ${y}h90v120h-90v-40h-36v-40h36z"/>`;
  const shapeC = (x, y) => `<path class="k5s" d="M${x + 36} ${y - 30}h60v180h-60v-70h-36v-40h36z"/>`;
  F.levels = () => {
    const head = (x, n, name, sub) => txt(x, 70, `${n} · ${name}`, 'f-tb') + txt(x, 106, sub, 'f-t2');
    const A1 = [0, 2, 2, 5, 1, 3, 0, 4, 2, 5], B1 = [3, 1, 4, 4, 0, 2, 5, 1, 3, 0];
    return svg(1480, 640,
      st(0, head(30, 1, 'primary', 'the string') + txt(30, 250, 'A', 'f-tb') + string(80, 240, A1) + txt(30, 450, 'B', 'f-tb') + string(80, 440, B1)) +
      st(1, arrow(330, 340, 370, 340) + head(390, 2, 'secondary', 'twist: α helix; flat: β sheet') + twistFlat(390, 240, 'tftf') + twistFlat(390, 440, 'ttft')) +
      st(2, arrow(670, 340, 710, 340) + head(740, 3, 'tertiary', 'the 3D fold') + shapeA(790, 180) + shapeB(790, 380)) +
      st(3, `<path class="f-dash" d="M1030 340h50"/>` + head(1110, 4, 'quaternary', 'the complex') + shapeA(1140, 280) + shapeB(1214, 280) + txt(1240, 450, 'AB', 'f-tb f-mid')) +
      st(1, txt(360, 600, 'each level decides the next…', 'f-t2')) + st(3, txt(1110, 600, '…except this one', 'f-t2', 'fill:var(--k2)')));
  };

  /* the fourth level depends on what else the cell makes */
  F.complexes = () => {
    const gene = (x, t, cls, off) => `<rect class="f-card" x="${x}" y="70" width="160" height="70" rx="10"/><rect class="${cls}" x="${x}" y="70" width="160" height="70" rx="10"${off ? ' style="opacity:.35"' : ''}/>` + txt(x + 80, 116, t, 'f-tb f-mid');
    const cell = (cx, lab) => `<ellipse class="f-card" cx="${cx}" cy="420" rx="300" ry="170" style="stroke:var(--ink-2);stroke-width:3"/>` + txt(cx, 640, lab, 'f-t f-mid');
    return svg(1480, 680,
      st(0, `<path class="f-ink" style="stroke-width:10" d="M180 105H1300"/>` + gene(300, 'A', 'k1s') + gene(660, 'B', 'k4s') + gene(1020, 'C', 'k5s') + txt(150, 115, 'DNA', 'f-t f-end')) +
      st(1, cell(390, 'B off: the AC complex') + shapeA(300, 360) + shapeC(374, 360)) +
      st(2, cell(1090, 'C off: the AB complex') + shapeA(1000, 360) + shapeB(1074, 360)));
  };

  /* ---------------- amino acids ---------------- */
  F.aminoAcid = () => svg(1480, 600,
    st(0, mol({ x: 520, y: 300, fs: 40, atoms: [['H₂N', -170, 0], ['C', 0, 0], ['C', 160, 0], ['O', 220, -80], ['OH', 260, 50], ['H', 0, 110], ['R', 0, -130]], bonds: [[0, 1], [1, 2], [2, 3, 2], [2, 4], [1, 5], [1, 6]] }) +
      `<rect class="k1s" x="300" y="255" width="120" height="90" rx="14" style="fill:none"/>` + txt(360, 390, 'amino group', 'f-t2 f-mid') +
      `<rect class="k2s" x="650" y="190" width="180" height="200" rx="14" style="fill:none"/>` + txt(740, 430, 'carboxyl: an acid', 'f-t2 f-mid')) +
    st(1, `<circle class="f-accsoft" cx="520" cy="170" r="46"/>` + txt(590, 160, 'the side chain: which amino acid it is', 'f-tacc')));

  F.essential = () => {
    const box = (x, w, head, sub, names, cls) => `<rect class="${cls}" x="${x}" y="40" width="${w}" height="520" rx="22"/>` + txt(x + 30, 100, head, 'f-tb') + txt(x + 30, 138, sub, 'f-t2') +
      names.map((n, k) => txt(x + 30 + (k % 2) * (w / 2 - 10), 200 + Math.floor(k / 2) * 52, n, 'f-t')).join('');
    return svg(1480, 600,
      box(40, 680, 'Your body makes them: 11', '"nonessential"', ['alanine', 'arginine', 'asparagine', 'aspartic acid', 'cysteine', 'glutamic acid', 'glutamine', 'glycine', 'proline', 'serine', 'tyrosine'], 'f-card') +
      (box(760, 680, 'You have to eat them: 9', `"${hl('essential')}"`, ['histidine', 'isoleucine', 'leucine', 'lysine', 'methionine', 'phenylalanine', 'threonine', 'tryptophan', 'valine'], 'k3s')));
  };

  /* hundreds possible, twenty used, by everything */
  F.twenty = () => {
    let dots = '';
    for (let i = 0; i < 300; i++) { const a = i * 2.39996, r = 14 * Math.sqrt(i); dots += `<circle class="${i % 15 === 0 && i < 300 ? 'k3' : 'f-board2'}" cx="${n1(330 + r * Math.cos(a))}" cy="${n1(300 + r * Math.sin(a) * 0.9)}" r="7" style="${i % 15 === 0 ? '' : 'stroke:var(--muted);stroke-width:1.5'}"/>`; }
    const who = (x, t, art) => `<g transform="translate(${x} 0)">${art}</g>` + txt(x, 470, t, 'f-t f-mid');
    return svg(1480, 640,
      st(0, dots + txt(330, 560, 'hundreds of amino acids known', 'f-t2 f-mid') + txt(330, 598, hl('20', 'k3') + ' used by life', 'f-t f-mid')) +
      st(1, who(820, 'bacteria', `<ellipse class="k1s" cx="0" cy="330" rx="70" ry="34"/>`) + who(1040, 'trees', `<path class="k3s" d="M0 220c-80 0-90 100-30 110h60c60-10 50-110-30-110z"/><rect class="f-ink2" x="-8" y="330" width="16" height="70" style="fill:var(--ink-2)"/>`) +
        who(1260, 'you', `<circle class="k4s" cx="0" cy="250" r="30"/><path class="k4s" d="M-40 400v-90a40 40 0 0 1 80 0v90z"/>`) + txt(1040, 540, `the same ${hl('20', 'k3')}`, 'f-tb f-mid')));
  };

  /* the tRNA matching: fixed since the first cell */
  F.trna = () => {
    const base = (x, y, b, cls) => `<rect class="${cls}" x="${x - 30}" y="${y - 30}" width="60" height="60" rx="8"/>` + txt(x, y + 11, b, 'f-tb f-mid');
    return svg(1400, 560,
      `<path class="f-ink" style="stroke-width:8" d="M260 440H1140"/>` + txt(240, 452, 'mRNA', 'f-t f-end') + base(640, 400, 'G', 'k3s') + base(700, 400, 'C', 'k1s') + base(760, 400, 'U', 'k2s') + txt(700, 500, 'codon', 'f-t2 f-mid') +
      base(640, 320, 'C', 'k1s') + base(700, 320, 'G', 'k3s') + base(760, 320, 'A', 'k4s') +
      `<path class="k5s" d="M610 290V200h-80a60 60 0 0 1 0-120h340a60 60 0 0 1 0 120h-80v90z"/>` + txt(700, 150, 'tRNA', 'f-tb f-mid') + `<path class="ch-bond" d="M700 80V40"/><circle class="k3" cx="700" cy="30" r="24"/>` + txt(740, 40, 'alanine', 'f-t') +
      txt(1000, 200, 'anticodon ↔ amino acid:', 'f-t') + txt(1000, 240, 'unchanged since the', 'f-t') + txt(1000, 280, 'first living thing', 'f-t'));
  };

  /* the twenty, four sets of five, then by side chain */
  const AA = [['G', 'glycine', 0], ['A', 'alanine', 0], ['V', 'valine', 0], ['L', 'leucine', 0], ['I', 'isoleucine', 0], ['M', 'methionine', 0], ['F', 'phenylalanine', 0], ['W', 'tryptophan', 0], ['P', 'proline', 0],
    ['S', 'serine', 1], ['T', 'threonine', 1], ['C', 'cysteine', 1], ['N', 'asparagine', 1], ['Q', 'glutamine', 1], ['Y', 'tyrosine', 1],
    ['D', 'aspartic acid', 2, '−'], ['E', 'glutamic acid', 2, '−'], ['K', 'lysine', 2, '+'], ['R', 'arginine', 2, '+'], ['H', 'histidine', 2, '+']];
  const CLS = ['lips', 'k1s', 'k2s'];
  F.AA = AA; F.AACLS = CLS;
  F.twentyGrid = () => {
    const cell = (i, cls) => { const [l, name, , ch] = AA[i], x = 30 + (i % 5) * 160, y = 30 + Math.floor(i / 5) * 150; return `<rect class="${cls}" x="${x}" y="${y}" width="148" height="138" rx="14"/>` + txt(x + 74, y + 72, l + (ch ? `<tspan dy="-20" style="font-size:32px">${ch}</tspan>` : ''), 'f-tb f-mid', 'font-size:52px') + txt(x + 74, y + 116, name, 'f-tm f-mid', name.length > 11 ? 'font-size:18px' : ''); };
    const side = (atoms, bonds, x, label, sub) => `<path class="f-ink2" style="stroke-width:8;stroke:var(--rule)" d="M${x - 70} 150h140"/>` + mol({ x, y: 150, fs: 30, atoms, bonds }) + txt(x, 520, label, 'f-t f-mid') + (sub ? txt(x, 556, sub, 'f-t2 f-mid') : '');
    const CH2 = (y) => ['C', 0, y, true];
    const ex = [
      side([CH2(0), ['CH₃', 0, 70]], [[0, 1]], 990, 'alanine', 'carbon and hydrogen') + side([CH2(0), ['CH', 0, 70], ['CH₃', -60, 140], ['CH₃', 60, 140]], [[0, 1], [1, 2], [1, 3]], 1290, 'valine'),
      side([CH2(0), ['CH₂', 0, 70], ['OH', 0, 140]], [[0, 1], [1, 2]], 990, 'serine', 'an OH') + side([CH2(0), ['CH₂', 0, 70], ['SH', 0, 140]], [[0, 1], [1, 2]], 1290, 'cysteine', 'SH: a sulfhydryl'),
      side([CH2(0), ['CH₂', 0, 70], ['C', 0, 140], ['O', -60, 180], ['O⁻', 60, 180]], [[0, 1], [1, 2], [2, 3, 2], [2, 4]], 990, 'aspartic acid', 'a full − charge') +
        side([CH2(0), ['CH₂', 0, 56], ['CH₂', 0, 112], ['CH₂', 0, 168], ['CH₂', 0, 224], ['NH₃⁺', 0, 290]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]], 1290, 'lysine', 'a full + charge')
    ];
    const heads = ['Nonpolar', 'Polar', 'Charged'];
    let g = AA.map((a, i) => cell(i, 'f-card')).join('');
    [0, 1, 2].forEach((c) => {
      g += st(c + 1, AA.map((a, i) => (a[2] === c ? cell(i, CLS[c]) : '')).join(''));
      g += st(c + 1, txt(1140, 70, heads[c], 'f-tb f-mid') + ex[c], c + 2);
    });
    return svg(1480, 640, g);
  };

  /* in water, the nonpolar side chains end up together inside; opposite charges pull a helix to a sheet */
  F.inWater = () => {
    const pts = []; for (let k = 0; k < 26; k++) { const a = k * 0.62, r = 60 + 7 * k; pts.push([380 + r * Math.cos(a) * 0.95, 320 + r * Math.sin(a) * 0.8]); }
    const beads = pts.map(([x, y], k) => `<circle class="${k < 9 ? 'lips' : k % 3 ? 'k1s' : 'k2s'}" cx="${n1(x)}" cy="${n1(y)}" r="16"/>`).join('');
    let helix = ''; for (let k = 0; k <= 40; k++) helix += (k ? 'L' : 'M') + n1(900 + k * 9) + ' ' + n1(200 + 22 * Math.sin(k * Math.PI / 4));
    return svg(1480, 640,
      `<rect class="wat" x="40" y="40" width="680" height="560" rx="30" style="stroke:none"/>` + txt(70, 90, 'water', 'f-t2') +
      st(0, `<path class="f-ink2" d="M${P(pts)}"/>` + beads + txt(380, 560, 'nonpolar side chains: inside, together', 'f-t2 f-mid')) +
      st(1, `<path class="f-ink k1l" style="stroke-width:6" d="${helix}"/>` + txt(1080, 150, '+ + +', 'f-tb f-mid', 'fill:var(--pos)') +
        `<path class="k6s" d="M900 430h300v-16l40 32-40 32v-16h-300z"/>` + txt(1080, 530, '− − −', 'f-tb f-mid', 'fill:var(--neg)') +
        arrow(1080, 260, 1080, 330, 'f-ink2') + arrow(1080, 400, 1080, 340, 'f-ink2')));
  };

  /* ---------------- the peptide bond ---------------- */
  F.peptide = () => {
    const aa1 = [['H₂N', 0, 0], ['C', 110, 0], ['R₁', 110, -90], ['C', 220, 0], ['O', 220, -90], ['O', 320, 0], ['H', 390, 0]];
    const b1 = [[0, 1], [1, 2], [1, 3], [3, 4, 2], [3, 5], [5, 6]];
    const aa2 = [['H', 0, 0], ['N', 80, 0], ['H', 80, 80], ['C', 190, 0], ['R₂', 190, -90], ['C', 300, 0], ['O', 300, -90], ['OH', 400, 0]];
    const b2 = [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [5, 6, 2], [5, 7]];
    const dip = [['H₂N', 0, 0], ['C', 110, 0], ['R₁', 110, -90], ['C', 220, 0], ['O', 220, -90], ['N', 330, 0], ['H', 330, 80], ['C', 440, 0], ['R₂', 440, -90], ['C', 550, 0], ['O', 550, -90], ['OH', 650, 0]];
    const db = [[0, 1], [1, 2], [1, 3], [3, 4, 2], [3, 5], [5, 6], [5, 7], [7, 8], [7, 9], [9, 10, 2], [9, 11]];
    const link = (x, y, label, atoms, bonds) => mol({ x, y, fs: 30, atoms, bonds }) + txt(x + 60, y + 70, label, 'f-t2 f-mid');
    return svg(1480, 680,
      st(0, mol({ x: 120, y: 260, fs: 36, atoms: aa1, bonds: b1 }) + mol({ x: 700, y: 260, fs: 36, atoms: aa2, bonds: b2 }), 2) +
      st(1, `<rect class="f-accsoft" x="415" y="220" width="355" height="80" rx="20" style="fill:none"/>` + txt(592, 350, 'H₂O out', 'f-tacc f-mid'), 2) +
      st(2, mol({ x: 240, y: 260, fs: 36, atoms: dip, bonds: db }) + `<path class="f-ink" style="stroke:var(--accent-ink);stroke-width:8" d="M482 260H548"/>` + txt(515, 410, 'peptide bond: C–N', 'f-tacc f-mid') + water(1160, 250, { s: 1.1 })) +
      st(3, txt(60, 470, 'the linkages so far', 'f-tm') +
        link(110, 580, 'glycosidic', [['C', 0, 0], ['O', 60, 0], ['C', 120, 0]], [[0, 1], [1, 2]]) +
        link(560, 580, 'ester', [['C', 0, 0], ['O', 0, -60], ['O', 70, 0], ['C', 140, 0]], [[0, 1, 2], [0, 2], [2, 3]]) +
        link(1020, 580, 'peptide', [['C', 0, 0], ['O', 0, -60], ['N', 70, 0]], [[0, 1, 2], [0, 2]])) +
      st(5, `<path class="f-ink k1l" d="M1110 190C1000 60 640 50 530 225"/>` + arrow(548, 196, 528, 230, 'f-ink k1l') + txt(830, 60, 'hydrolysis: water back in', 'f-t f-mid', 'fill:var(--k1)')));
  };

  /* ---------------- string them together: any order, any length ---------------- */
  D.parts.peptideChain = function (def, host) {
    const box = D.el('div', 'dm', host), pic = D.svg('svg', { viewBox: '0 0 1500 330', width: 1500, height: 330 }, box);
    pic.style.position = 'absolute'; pic.style.left = '0'; pic.style.top = '0';
    const ctl = D.el('div', 'dm-ctl', box); D.place(ctl, [20, 350, 1480]);
    const s = () => D.get('pep-' + def.id, () => ({ seq: def.start || 'PEPTIDE' }));
    const keys = D.el('div', 'dm-row', ctl); keys.style.flexWrap = 'wrap'; keys.style.gap = '8px';
    AA.forEach(([l, name, c]) => {
      const b = D.el('button', 'dm-btn', keys, l); b.title = name; b.style.minWidth = '58px';
      b.style.borderColor = `var(--${['lipid', 'k1', 'k2'][c]})`;
      b.onclick = () => { const v = s(); if (v.seq.length < 30) v.seq += l; D.save(); paint(); };
    });
    const row = D.el('div', 'dm-row', ctl);
    const bOne = D.el('button', 'dm-btn', row, 'Break the last bond (hydrolysis)'), bClr = D.el('button', 'dm-btn', row, 'Clear');
    const out = D.el('div', 'dm-read', ctl);
    bOne.onclick = () => { const v = s(); v.seq = v.seq.slice(0, -1); D.save(); paint(); };
    bClr.onclick = () => { s().seq = ''; D.save(); paint(); };
    const cls = {}; AA.forEach(([l, , c]) => { cls[l] = CLS[c]; });
    function paint() {
      const seq = s().seq; let g = '';
      for (let i = 0; i < seq.length; i++) {
        const row2 = Math.floor(i / 15), k = i % 15, x = 70 + (row2 % 2 ? 14 - k : k) * 97, y = 70 + row2 * 150;
        if (i) { const pk = (i - 1) % 15, pr = Math.floor((i - 1) / 15), px = 70 + (pr % 2 ? 14 - pk : pk) * 97, py = 70 + pr * 150; g = `<path class="ch-bond" style="stroke-width:6" d="M${px} ${py}L${x} ${y}"/>` + g; }
        g += `<circle cx="${x}" cy="${y}" r="38" style="fill:var(--board)"/><circle class="${cls[seq[i]]}" cx="${x}" cy="${y}" r="38"/>` + txt(x, y + 12, seq[i], 'f-tb f-mid');
      }
      pic.innerHTML = g;
      const n = seq.length;
      out.innerHTML = n ? `${n} amino acid${n > 1 ? 's' : ''}, <b>${Math.max(0, n - 1)}</b> peptide bond${n === 2 ? '' : 's'}, <b>${Math.max(0, n - 1)}</b> water${n === 2 ? '' : 's'} out` : 'Pick amino acids in any order';
    }
    return { show() { paint(); }, reset() { paint(); } };
  };
})();
