/* Lecture 6 figures, folding (and unfolding) a chain, and pairing bases. Each figure is what JM draws or points at;
 * the words on a figure are labels, not his sentences. The bonds table comes from shared/figs-common.js. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, mol, arrow } = D.chem;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const hl = (s, col) => `<tspan style="fill:var(--${col || 'accent-ink'})">${s}</tspan>`;
  const n1 = (v) => Math.round(v * 10) / 10;
  const hexPts = (cx, cy, r, rot) => [0, 1, 2, 3, 4, 5].map((k) => [cx + r * Math.cos((rot || 30) * Math.PI / 180 + k * Math.PI / 3), cy + r * Math.sin((rot || 30) * Math.PI / 180 + k * Math.PI / 3)]);
  const poly = (pts, cls, style) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n1).join(',')).join(' ')}"${style ? ` style="${style}"` : ''}/>`;
  const coil = (x1, x2, y, amp, cls) => { let d = ''; const n = Math.round((x2 - x1) / 2.5); for (let k = 0; k <= n; k++) d += (k ? 'L' : 'M') + n1(x1 + (x2 - x1) * k / n) + ' ' + n1(y + amp * Math.sin(k * 2.5 * Math.PI / 30)); return `<path class="f-ink ${cls || 'k1l'}" style="stroke-width:5" d="${d}"/>`; };
  const sheet = (x, y, len, cls) => `<path class="${cls || 'k6s'}" d="M${x} ${y - 10}h${len - 22}v-10l22 20-22 20v-10h-${len - 22}z"/>`;

  /* chains have no limit; glycerol has three slots */
  F.slots = () => {
    let sugars = '', beads = '';
    for (let i = 0; i < 7; i++) sugars += poly(hexPts(120 + i * 70, 170, 26), 'k6s') + (i ? `<path class="ch-bond" d="M${n1(120 + i * 70 - 47)} 170h24"/>` : '');
    for (let i = 0; i < 12; i++) beads += `<circle class="k3s" cx="${120 + i * 42}" cy="330" r="16"/>` + (i ? `<path class="ch-bond" d="M${120 + i * 42 - 26} 330h10"/>` : '');
    const fa = (y) => { let d = `M1040 ${y}`; for (let k = 1; k <= 8; k++) d += `L${1040 + k * 42} ${y + (k % 2 ? -14 : 0)}`; return `<path class="ch-bond" style="fill:none" d="${d}"/>`; };
    return svg(1480, 520,
      sugars + txt(640, 182, '…', 'f-tb') + beads + txt(640, 342, '…', 'f-tb') + txt(120, 450, 'sugars, amino acids: as long as you like', 'f-t') +
      `<rect class="k4s" x="900" y="120" width="120" height="270" rx="16"/>` + txt(960, 430, 'glycerol', 'f-t2 f-mid') + [160, 255, 350].map((y) => `<path class="ch-bond" d="M1020 ${y}h20"/>` + fa(y)).join('') + txt(1040, 470, 'fats: three slots', 'f-t'));
  };

  /* the levels again, and who does each step */
  const bead = (x, y, cls) => `<circle class="${cls}" cx="${x}" cy="${y}" r="10"/>`;
  const shapeA = (x, y) => `<path class="k1s" d="M${x} ${y}h110v40h-36v40h36v40h-110z"/>`;
  const shapeB = (x, y) => `<path class="k4s" d="M${x + 36} ${y}h90v120h-90v-40h-36v-40h36z"/>`;
  F.levelChain = () => {
    const step = (x1, x2, lab) => arrow(x1, 210, x2, 210) + txt((x1 + x2) / 2, 180, lab, 'f-tm f-mid');
    return svg(1480, 420,
      `<path class="f-ink" style="stroke-width:6" d="M40 190h120M40 230h120"/>` + [60, 90, 120, 150].map((x) => `<path class="f-ink2" d="M${x} 190v40"/>`).join('') + txt(100, 330, 'DNA', 'f-tb f-mid') +
      step(180, 250, 'codes for') + [0, 1, 2, 3, 4, 5, 6, 7].map((k) => bead(280 + k * 24, 210, ['k1', 'k2', 'k3', 'k4', 'k5', 'k6'][(k * 5) % 6])).join('') + txt(364, 330, '1 · sequence', 'f-t f-mid') +
      step(480, 560, 'on its own') + coil(590, 660, 210, 18) + sheet(670, 210, 70) + txt(665, 330, '2 · twist, flat', 'f-t f-mid') +
      step(770, 850, 'on its own') + shapeA(880, 150) + txt(935, 330, '3 · the fold', 'f-t f-mid') +
      step(1010, 1100, 'with others') + shapeA(1130, 150) + shapeB(1204, 150) + txt(1250, 330, '4 · the complex', 'f-t f-mid'));
  };

  /* two sequences, two bends */
  F.twoChains = () => {
    const C = { P: 'k1s', N: 'lips' };
    const row = (y, seq) => seq.split('').map((t, k) => `<circle class="${C[t]}" cx="${160 + k * 80}" cy="${y}" r="30"/>` + txt(160 + k * 80, y + 10, t === 'P' ? 'P' : 'N', 'f-t f-mid')).join('') + `<path class="ch-bond" d="M190 ${y}h20M270 ${y}h20M350 ${y}h20M430 ${y}h20"/>`;
    const bent = (pts, seq) => `<path class="f-ink2" style="stroke-width:4" d="M${pts.map((p) => p.join(' ')).join('L')}"/>` + pts.map((p, k) => `<circle class="${C[seq[k]]}" cx="${p[0]}" cy="${p[1]}" r="26"/>`).join('');
    return svg(1480, 560,
      txt(60, 160, '1', 'f-tb') + row(150, 'PPNNP') + txt(60, 400, '2', 'f-tb') + row(390, 'NPPNP') +
      `<circle class="k1s" cx="160" cy="520" r="14"/>` + txt(184, 528, 'polar', 'f-t2') + `<circle class="lips" cx="320" cy="520" r="14"/>` + txt(344, 528, 'nonpolar', 'f-t2') +
      st(1, arrow(600, 150, 720, 150) + arrow(600, 390, 720, 390) +
        bent([[800, 90], [880, 90], [940, 150], [880, 210], [800, 210]], 'PPNNP') +
        bent([[780, 330], [850, 380], [920, 330], [990, 380], [1060, 330]], 'NPPNP')));
  };

  /* shape is function: mirror images, two receptors */
  F.mirror = () => {
    const unit = (x, y, flip, cls) => `<g transform="translate(${x} ${y}) scale(${flip ? -1.6 : 1.6} 1.6)"><path class="f-ink2" style="stroke-width:3" d="M-74 -20V72L-40 108L-6 72H74V-20"/><path class="${cls}" d="M-60 -40h120v100h-80l-20 30-20-30z"/></g>`;
    return svg(1480, 520,
      unit(420, 230, false, 'k6s') + `<path class="f-dash" d="M740 130V440"/>` + unit(1060, 230, true, 'k5s') +
      txt(420, 450, 'one receptor', 'f-t2 f-mid') + txt(1060, 450, 'a different one', 'f-t2 f-mid') + txt(740, 90, 'same atoms, mirror images', 'f-t f-mid'));
  };

  /* bind something and the shape changes */
  F.bindShape = () => svg(1480, 560,
    `<path class="k3s" d="M300 140c120-60 260-40 300 60 30 70-20 110-60 90s-20-60-70-60-60 60-110 50-120-80-60-140z"/>` + txt(380, 210, '+', 'f-tb', 'fill:var(--pos)') + txt(550, 170, '−', 'f-tb', 'fill:var(--neg)') + txt(540, 262, '+', 'f-tb', 'fill:var(--pos)') + txt(450, 480, 'one shape', 'f-t2 f-mid') +
    st(1, arrow(700, 240, 800, 240) +
      `<path class="k3s" d="M900 150c110-40 230 0 260 80 20 70-40 140-120 130s-40-90-90-80-70 40-100 10-40-110 50-140z"/><circle class="k4s" cx="1040" cy="300" r="34"/>` + txt(1040, 310, '−', 'f-tb f-mid') +
      txt(1050, 480, 'something binds: a new shape', 'f-t2 f-mid')));

  /* what holds the fold: four kinds of contact between side chains */
  F.holds = () => {
    const legA = coil(200, 1080, 180, 22), legB = `<path class="f-ink2" style="stroke-width:6" d="M1100 380H200"/>`, legC = sheet(200, 580, 900, 'k6s');
    const turns = `<path class="f-ink2" style="stroke-width:6;fill:none" d="M1080 180C1180 180 1180 380 1100 380M200 380C100 380 100 580 200 580"/>`;
    const stub = (x, y1, y2) => `<path class="ch-bond" d="M${x} ${y1}V${y2}"/>`;
    const lab = (x, y, t, cls) => `<text class="ch-lab ${cls || ''}" x="${x}" y="${y}" style="font-size:28px">${t}</text>`;
    const tag = (n, x, y) => `<circle class="f-acc" cx="${x}" cy="${y}" r="18"/>` + txt(x, y + 8, n, 'f-t f-mid', 'font-size:22px;fill:#1a1405');
    const key = (n, y, t, sub) => tag(n, 1220, y - 8) + txt(1250, y, t, 'f-t') + (sub ? txt(1250, y + 32, sub, 'f-t2') : '');
    return svg(1480, 680,
      legA + legB + legC + turns +
      st(1, stub(350, 200, 240) + lab(350, 262, 'S', 'el-S') + `<path class="ch-bond" style="stroke-width:6" d="M350 280V320"/>` + lab(350, 338, 'S', 'el-S') + stub(350, 356, 380) + tag('1', 300, 300) + key('1', 120, 'disulfide bridge', 'covalent: robust')) +
      st(2, stub(800, 200, 236) + lab(800, 256, 'OH', 'el-O') + `<path class="f-hb" d="M800 276V318"/>` + lab(800, 338, 'O', 'el-O') + `<path class="ch-bond" d="M794 356V380M806 356V380"/>` + tag('2', 750, 300) + key('2', 230, 'hydrogen bond', 'easy to break')) +
      st(3, `<ellipse class="lips" cx="520" cy="480" rx="100" ry="54"/>` + stub(480, 400, 440) + lab(480, 462, 'CH₃') + stub(560, 568, 520) + lab(560, 500, 'CH₃') + tag('3', 400, 480) + key('3', 340, 'hydrophobic', 'weak')) +
      st(4, stub(900, 400, 440) + lab(900, 462, 'NH₃⁺') + `<path class="f-dash" d="M920 484L960 506"/>` + lab(980, 520, 'O⁻', 'el-O') + stub(980, 540, 568) + tag('4', 840, 520) + key('4', 450, 'ionic bond')));
  };

  /* hemoglobin: two alphas, two betas, a heme in each; collagen: three long helices */
  F.hemoCollagen = () => {
    const sub = (x, y, cls, lab) => `<path class="${cls}" d="M${x - 90} ${y - 40}c20-60 140-70 170-10s10 120-60 120-130-50-110-110z"/><circle class="k6" cx="${x + 10}" cy="${y + 10}" r="18" style="stroke:var(--outline);stroke-width:2"/>` + txt(x + 10, y + 17, 'Fe', 'f-tm f-mid', 'font-size:16px;fill:#1a1405') + txt(x - 50, y - 30, lab, 'f-tb f-mid');
    let strands = '';
    [0, 1, 2].forEach((k) => { let d = ''; for (let i = 0; i <= 120; i++) d += (i ? 'L' : 'M') + n1(760 + i * 5.5) + ' ' + n1(260 + 34 * Math.sin(i * 0.22 + k * 2.09)); strands += `<path class="f-ink k${[1, 2, 3][k]}l" style="stroke-width:7" d="${d}"/>`; });
    return svg(1480, 560,
      st(0, sub(220, 180, 'k1s', 'α') + sub(420, 180, 'k2s', 'β') + sub(220, 360, 'k2s', 'β') + sub(420, 360, 'k1s', 'α') + txt(320, 520, 'hemoglobin: two α, two β', 'f-t f-mid')) +
      st(1, strands + txt(1090, 380, 'collagen: three long helices, no fold', 'f-t f-mid')));
  };

  /* the real ones, every atom drawn (PDB-101 Molecule of the Month). Which color is α and which β is not labeled: unchecked */
  F.realHemoCollagen = () => svg(1480, 560,
    `<image href="../img/motm-hemoglobin.png" x="120" y="10" width="500" height="479"/>` + txt(370, 520, 'hemoglobin', 'f-tb f-mid') +
    `<path class="f-ink2" d="M690 150L572 214"/><circle cx="572" cy="214" r="8" style="fill:var(--accent);stroke:var(--outline);stroke-width:2.5"/>` + txt(700, 150, 'heme', 'f-t') +
    `<image href="../img/motm-collagen.png" x="780" y="170" width="640" height="186"/>` + txt(1100, 420, 'collagen', 'f-tb f-mid') + txt(740, 556, 'molecules: David S. Goodsell, RCSB PDB-101 Molecule of the Month, CC BY 4.0', 'f-tm f-mid', 'font-size:18px'));

  /* an egg in a hot pan */
  F.egg = () => {
    const pan = (cx) => `<ellipse class="f-ink" style="stroke-width:6;fill:var(--board-2)" cx="${cx}" cy="300" rx="230" ry="140"/><path class="f-ink" style="stroke-width:14" d="M${cx + 228} 300h120"/>`;
    const white = `M-150 -10c10-80 120-110 190-70s120 60 90 120-130 90-200 50-90-40-80-100z`;
    return svg(1480, 560,
      st(0, pan(330) + `<g transform="translate(330 300)"><path d="${white}" style="fill:var(--water-soft);stroke:var(--muted);stroke-width:2;stroke-dasharray:6 6"/><circle class="k6" cx="10" cy="0" r="46"/></g>` + txt(330, 520, 'raw', 'f-t f-mid')) +
      st(1, pan(1000) + `<g transform="translate(1000 300)"><path d="${white}" style="fill:var(--card);stroke:var(--ink-2);stroke-width:3"/><circle class="k6" cx="10" cy="0" r="46"/></g>` + txt(1000, 520, 'cooked', 'f-t f-mid')) +
      st(2, txt(330, 90, 'clear, runny', 'f-t2 f-mid') + txt(1000, 90, 'white, solid', 'f-t2 f-mid')));
  };

  /* a nucleotide: phosphate, a pentose sugar, a nitrogenous base */
  const sugarPts = (cx, cy, s) => [[cx + 40 * s, cy - 50 * s], [cx + 80 * s, cy + 10 * s], [cx + 45 * s, cy + 60 * s], [cx - 45 * s, cy + 60 * s], [cx - 80 * s, cy + 10 * s]]; /* O, C1, C2, C3, C4 */
  F.nucleotide = () => {
    const S = sugarPts(620, 300, 1.2);
    return svg(1480, 560,
      `<circle class="k4s" cx="240" cy="200" r="64"/>` + txt(240, 212, 'P', 'f-tb f-mid') + `<path class="ch-bond" style="fill:none" d="M304 200L${n1(S[4][0] - 70)} ${n1(S[4][1] - 70)}L${n1(S[4][0])} ${n1(S[4][1])}"/>` +
      poly(S, 'k5s') + `<circle cx="${n1(S[0][0])}" cy="${n1(S[0][1])}" r="15" style="fill:var(--board)"/>` + txt(n1(S[0][0]), n1(S[0][1] + 9), 'O', 'f-t f-mid', 'fill:var(--c-o)') +
      `<path class="ch-bond" d="M${n1(S[1][0])} ${n1(S[1][1])}L880 300"/><rect class="k1s" x="880" y="240" width="200" height="120" rx="16"/>` +
      txt(240, 320, 'phosphate', 'f-t f-mid') + txt(620, 470, 'a pentose sugar', 'f-t f-mid') + txt(980, 420, 'a nitrogenous base', 'f-t f-mid') +
      st(1, [[1, 1, 18, 34], [2, 2, 22, 40], [3, 3, -22, 40], [4, 4, -30, 28]].map(([i, n, dx, dy]) => txt(n1(S[i][0] + dx), n1(S[i][1] + dy), n + '′', 'f-t2 f-mid')).join('') + txt(n1(S[4][0] - 70), n1(S[4][1] - 92), '5′', 'f-t2 f-mid') + txt(620, 520, `${hl('pent')}ose: five carbons`, 'f-t f-mid')));
  };

  /* ribose and deoxyribose: one oxygen */
  F.riboDeoxy = () => {
    const one = (cx, deoxy, name, count) => {
      const S = sugarPts(cx, 250, 1.2), b = (p, q) => `<path class="ch-bond" d="M${n1(p[0])} ${n1(p[1])}L${n1(q[0])} ${n1(q[1])}"/>`;
      const lab = (p, t, cls) => `<text class="ch-lab ${cls || ''}" x="${n1(p[0])}" y="${n1(p[1])}" style="font-size:30px">${t}</text>`;
      const c1 = [S[1][0] + 80, S[1][1]], c2 = [S[2][0], S[2][1] + 70], c3 = [S[3][0], S[3][1] + 70], c5 = [S[4][0] - 30, S[4][1] - 80];
      return poly(S, 'f-ink', 'stroke-width:4') + `<circle cx="${n1(S[0][0])}" cy="${n1(S[0][1])}" r="18" style="fill:var(--board)"/>` + lab(S[0], 'O', 'el-O') +
        b(S[1], [c1[0] - 32, c1[1]]) + lab(c1, 'OH', 'el-O') + b(S[2], [c2[0], c2[1] - 22]) + (deoxy ? lab(c2, 'H') : lab(c2, 'OH', 'el-O')) +
        b(S[3], [c3[0], c3[1] - 22]) + lab(c3, 'OH', 'el-O') + b(S[4], [c5[0] + 14, c5[1] + 22]) + lab(c5, 'CH₂OH') +
        `<circle class="f-accsoft" cx="${n1(c2[0])}" cy="${n1(c2[1])}" r="36" style="fill:none"/>` + txt(n1(S[2][0] + 22), n1(S[2][1] + 10), '2′', 'f-tm') +
        txt(cx, 470, name, 'f-tb f-mid') + txt(cx, 510, count, 'f-t2 f-mid');
    };
    return svg(1480, 540, one(420, false, 'ribose: RNA', 'five oxygens') + one(1060, true, `${hl('deoxy')}ribose: DNA`, 'four oxygens'));
  };

  /* purines: two rings, big; pyrimidines: one ring, small */
  F.bases = () => {
    const pur = (cx, cy, r, cls) => { const xr = cx + 0.866 * r; return poly(hexPts(cx, cy, r, 30), cls) + poly([[xr, cy - 0.5 * r], [xr + 0.951 * r, cy - 0.809 * r], [xr + 1.539 * r, cy], [xr + 0.951 * r, cy + 0.809 * r], [xr, cy + 0.5 * r]], cls); };
    return svg(1480, 560,
      st(0, pur(280, 220, 80, 'k1s') + txt(330, 400, 'purines: two rings', 'f-tb f-mid') + txt(330, 440, 'big base, short name', 'f-t2 f-mid')) +
      st(1, poly(hexPts(1000, 220, 80, 30), 'k6s') + txt(1000, 400, 'pyrimidines: one ring', 'f-tb f-mid') + txt(1000, 440, 'small base, long name', 'f-t2 f-mid')) +
      st(2, txt(330, 510, 'A, G', 'f-tb f-mid', 'font-size:44px') + txt(1000, 510, 'C, T, U', 'f-tb f-mid', 'font-size:44px')) +
      st(3, txt(1180, 230, `"${hl('CUT')} the ${hl('PY')}"`, 'f-tb') + txt(1180, 270, 'a pie: one circle', 'f-t2')));
  };

  /* one strand joined by phosphodiester bonds, any order; the second strand paired across */
  F.twoBonds = () => {
    const strand = (x, letters, dir) => letters.split('').map((l, k) => {
      const y = 90 + k * 110, sx = x + dir * 60;
      return `<circle class="k4s" cx="${x}" cy="${y}" r="20"/>` + txt(x, y + 7, 'P', 'f-tm f-mid', 'font-size:20px;fill:var(--ink)') + `<path class="ch-bond" d="M${x} ${y + 20}V${y + 90}"/>` +
        poly(sugarPts(sx, y + 40, 0.38), 'k5s') + `<path class="ch-bond" d="M${x + dir * 20} ${y + 6}L${sx - dir * 30} ${y + 30}"/>`;
    }).join('');
    const base = (x, y, l, dir) => { const w = 'AG'.includes(l) ? 150 : 90; const x0 = dir > 0 ? x : x - w; return `<rect class="${'AG'.includes(l) ? 'k1s' : 'k6s'}" x="${x0}" y="${y - 30}" width="${w}" height="60" rx="10"/>` + txt(x0 + w / 2, y + 10, l, 'f-tb f-mid'); };
    const L = 'GCAT', R = 'CGTA';
    return svg(1480, 560,
      st(0, strand(300, L, 1) + L.split('').map((l, k) => `<path class="ch-bond" d="M392 ${130 + k * 110}h20"/>` + base(412, 130 + k * 110, l, 1)).join('') + txt(160, 552, 'phosphodiester: any order', 'f-t')) +
      st(1, strand(1020, R, -1) + R.split('').map((l, k) => `<path class="ch-bond" d="M928 ${130 + k * 110}h-20"/>` + base(908, 130 + k * 110, l, -1)).join('') +
        L.split('').map((l, k) => { const wl = 'AG'.includes(l) ? 150 : 90, wr = 'AG'.includes(R[k]) ? 150 : 90; return `<path class="f-hb" d="M${412 + wl} ${130 + k * 110}H${908 - wr}"/>`; }).join('') + txt(1100, 552, 'base pairs: only some fit', 'f-t')));
  };

  /* thumb and pointer finger: the widths */
  F.fingers = () => {
    const rail = `<path class="f-ink" style="stroke-width:8" d="M400 40V500M1000 40V500"/>`;
    const bar = (x, w, y, cls, t) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="64" rx="32"/>` + txt(x + w / 2, y + 42, t, 'f-t2 f-mid');
    return svg(1480, 560, rail +
      bar(400, 200, 70, 'k6s', 'thumb') + bar(800, 200, 70, 'k6s', 'thumb') + txt(1040, 112, 'thumb to thumb: a gap', 'f-t') +
      bar(400, 400, 190, 'k1s', 'pointer') + bar(600, 400, 262, 'k1s', 'pointer') + txt(1040, 270, 'pointer to pointer: too long', 'f-t') +
      bar(400, 400, 390, 'k1s', 'pointer') + bar(800, 200, 390, 'k6s', 'thumb') + txt(1040, 432, 'pointer to thumb: fits', 'f-t') +
      st(1, txt(700, 540, 'purine + pyrimidine: three rings wide', 'f-tacc f-mid')));
  };

  /* nucleotides with other jobs */
  F.otherNuc = () => {
    const ad = (x, y) => `<rect class="k1s" x="${x}" y="${y}" width="150" height="80" rx="12"/>` + txt(x + 75, y + 50, 'adenine', 'f-t2 f-mid') + `<path class="ch-bond" d="M${x + 150} ${y + 40}h30"/>` + poly(sugarPts(x + 230, y + 30, 0.5), 'k5s');
    const Ps = (x, y, n) => Array.from({ length: n }, (_, k) => `<path class="ch-bond" d="M${k ? x + k * 80 - 50 : x - 60} ${y}h${k ? 20 : 30}"/><circle class="k4s" cx="${x + k * 80}" cy="${y}" r="30"/>` + txt(x + k * 80, y + 9, 'P', 'f-t f-mid')).join('');
    return svg(1480, 600,
      st(0, ad(80, 60) + `<circle class="k4s" cx="330" cy="200" r="30"/>` + txt(330, 209, 'P', 'f-t f-mid') + `<path class="ch-bond" style="fill:none" d="M288 122L318 174M270 95C220 110 230 190 300 200"/>` + txt(80, 290, `c${hl('AMP')}: cyclic ${hl('a')}denosine ${hl('m')}ono${hl('p')}hosphate`, 'f-t')) +
      st(1, ad(780, 60) + Ps(1090, 100, 3) + txt(780, 220, `${hl('ATP')}: adenosine ${hl('tri')}phosphate`, 'f-t') + ad(780, 320) + Ps(1090, 360, 2) + txt(780, 480, `${hl('ADP')}: adenosine ${hl('di')}phosphate`, 'f-t')));
  };

  /* DNA and mRNA */
  F.dnaRna = () => {
    const L = 'ATGCCGTA', R = 'TACGGCAT', M = 'AUGCCGUA';
    const rung = (x, y, l, r) => `<path class="ch-bond" d="M${x} ${y}h40"/><rect class="${'AG'.includes(l) ? 'k1s' : 'k6s'}" x="${x + 40}" y="${y - 20}" width="60" height="40" rx="8"/>` + txt(x + 70, y + 9, l, 'f-t f-mid') +
      (r ? `<rect class="${'AG'.includes(r) ? 'k1s' : 'k6s'}" x="${x + 104}" y="${y - 20}" width="60" height="40" rx="8"/>` + txt(x + 134, y + 9, r, 'f-t f-mid') + `<path class="ch-bond" d="M${x + 164} ${y}h40"/>` : '');
    return svg(1480, 590,
      `<path class="f-ink" style="stroke-width:8" d="M200 40V500M404 40V500"/>` + L.split('').map((l, k) => rung(200, 70 + k * 56, l, R[k])).join('') + txt(302, 540, 'DNA: two strands, A T G C', 'f-t f-mid') +
      `<path class="f-ink" style="stroke-width:8" d="M900 40V500"/>` + M.split('').map((l, k) => rung(900, 70 + k * 56, l)).join('') + txt(960, 540, 'mRNA: one strand, U for T', 'f-t f-mid') +
      `<image href="../img/motm-dna.png" x="1084" y="179" width="440" height="204" transform="rotate(90 1304 281)"/>` + txt(1304, 540, 'DNA, every atom', 'f-t f-mid') +
      txt(1304, 578, 'D. S. Goodsell, RCSB PDB-101, CC BY 4.0', 'f-tm f-mid', 'font-size:18px'));
  };

  /* tRNA: three loops and an amino acid; swap the amino acids and the same message makes another protein */
  F.trnaLoops = () => {
    const t = (x, y, s, aa, anti, cls) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="${cls || 'k5s'}" d="M-30 120V60h-60a50 50 0 0 1 0-100h-0 60V-120h60v80h60a50 50 0 0 1 0 100h-60v60z"/>` +
      `<circle class="${aa[1]}s" cx="0" cy="-150" r="26"/><path class="ch-bond" d="M0 -124V-120"/></g>` +
      (s >= 1 ? txt(x, y - 150 * s + 8, aa[0], 'f-t2 f-mid', `font-size:${Math.round(20 * s)}px`) : txt(x, y - 150 * s - 26 * s - 10, aa[0], 'f-t2 f-mid')) +
      txt(x, y + 150 * s, anti, 'f-tb f-mid', `font-size:${Math.max(22, Math.round(30 * s))}px`);
    return svg(1480, 600,
      st(0, t(320, 300, 1.4, ['Ala', 'k3'], 'CGA') + txt(110, 300, 'D loop', 'f-t2 f-end') + txt(530, 300, 'T loop', 'f-t2') + txt(430, 520, 'anticodon loop', 'f-t2') + txt(400, 70, 'amino acid', 'f-t2')) +
      st(0, `<image href="../img/motm-trna.png" x="900" y="50" width="316" height="480"/>` + txt(1060, 590, 'folded: a real tRNA', 'f-t f-mid') +
        `<path class="f-ink2" d="M1290 80L1192 66"/><circle cx="1192" cy="66" r="8" style="fill:var(--accent);stroke:var(--outline);stroke-width:2.5"/>` + txt(1300, 88, 'amino acid end', 'f-t2') +
        `<path class="f-ink2" d="M1290 500L1150 504"/><circle cx="1150" cy="504" r="8" style="fill:var(--accent);stroke:var(--outline);stroke-width:2.5"/>` + txt(1300, 508, 'anticodon', 'f-t2') +
        txt(1440, 30, 'D. S. Goodsell, RCSB PDB-101, CC BY 4.0', 'f-tm f-end', 'font-size:18px'), 1) +
      st(1, `<path class="f-ink" style="stroke-width:6" d="M760 520H1440"/>` + txt(860, 560, 'GCU', 'f-tb f-mid') + txt(1020, 560, 'UGG', 'f-tb f-mid') + txt(1180, 560, 'GCU', 'f-tb f-mid') + txt(1340, 560, 'UGG', 'f-tb f-mid') +
        t(860, 420, 0.55, ['Ala', 'k3'], 'CGA') + t(1020, 420, 0.55, ['Trp', 'k2'], 'ACC') + t(1180, 420, 0.55, ['Trp', 'k2'], 'CGA', 'k2s') + t(1340, 420, 0.55, ['Ala', 'k3'], 'ACC', 'k2s') +
        txt(940, 70, 'the code', 'f-t f-mid') + txt(1260, 70, 'swapped', 'f-t f-mid', 'fill:var(--k2)') + `<path class="f-dash" d="M1100 60V500"/>`));
  };

  /* the ribosome reads the mRNA; tRNAs bring the amino acids; the chain grows */
  F.ribosome = () => {
    let chain = ''; const cols = ['k1', 'k2', 'k3', 'k4', 'k5'];
    for (let k = 0; k < 6; k++) chain += `<circle class="${cols[k % 5]}" cx="${660 - k * 40}" cy="${250 - k * 30}" r="16"/>`;
    const tr = (x, cls) => `<path class="${cls}" d="M${x - 20} 410V352h-22a20 20 0 0 1 0-40h22v-44h40v44h22a20 20 0 0 1 0 40h-22v58z"/>`;
    return svg(1480, 560,
      `<ellipse class="f-card" cx="740" cy="470" rx="210" ry="50" style="stroke:var(--ink-2);stroke-width:3"/>` + `<path class="f-ink" style="stroke-width:8" d="M100 420H1380"/>` + txt(100, 460, 'mRNA', 'f-t2') +
      `<ellipse class="f-card" cx="740" cy="280" rx="260" ry="135" style="stroke:var(--ink-2);stroke-width:3;fill-opacity:.85"/>` +
      tr(660, 'k5s') + tr(820, 'k5s') + `<circle class="k3" cx="820" cy="250" r="16"/>` + chain + txt(1040, 200, 'ribosome', 'f-t') + txt(480, 70, 'the chain', 'f-t2') + txt(880, 300, 'tRNAs', 'f-t2') +
      txt(1100, 120, 'DNA → mRNA → protein', 'f-t f-mid'));
  };

  /* α and β glucose, for questions */
  F.alphaBetaQ = () => svg(1480, 520, F.glucose({ x: 420, y: 230, s: 1.3 }) + F.glucose({ x: 1060, y: 230, s: 1.3, beta: true }) + txt(420, 470, 'α: starch', 'f-tb f-mid') + txt(1060, 470, 'β: cellulose', 'f-tb f-mid'));

  /* ---------------- fold a chain in water, then heat it ---------------- */
  const SEQ = 'PNPPNNPNPPNNPNPP';   /* P polar, N nonpolar */
  D.parts.fold = function (def, host) {
    const box = D.el('div', 'dm', host), pic = D.svg('svg', { viewBox: '0 0 1000 560', width: 1000, height: 560 }, box);
    pic.style.position = 'absolute'; pic.style.left = '0'; pic.style.top = '0';
    const ctl = D.el('div', 'dm-ctl', box); D.place(ctl, [1040, 60, 480]);
    const s = () => D.get('fold-' + def.id, () => ({ fold: def.start || 0, heat: 37 }));
    const row = D.el('div', 'dm-row', ctl), bU = D.el('button', 'dm-btn', row, 'Stretch it out'), bF = D.el('button', 'dm-btn', row, 'Let it go');
    const h = def.heat ? D.slider(ctl, { label: 'Heat', lo: 20, hi: 90, step: 1, value: s().heat, width: 260, fmt: (v) => v + ' °C', change: (v) => { s().heat = v; D.save(); paint(); } }) : null;
    const out = D.el('div', 'dm-read', ctl), note = D.el('div', 'dm-note', ctl);
    bU.onclick = () => { s().fold = 0; D.save(); paint(); }; bF.onclick = () => { s().fold = 1; D.save(); paint(); };
    function paint() {
      const { fold, heat } = s(), melt = D.clamp((heat - 55) / 20, 0, 1), k = fold * (1 - melt);
      const n = SEQ.length, cx = 500, cy = 280;
      const pts = SEQ.split('').map((t, i) => {
        const line = [80 + i * 56, 280 + 30 * Math.sin(i * 1.3 + heat * 0.05)];
        const inside = t === 'N', a = i * 2 * Math.PI / n * 2.2, r = inside ? 60 + (i % 3) * 18 : 150 + (i % 2) * 20;
        const ball = [cx + r * Math.cos(a), cy + r * Math.sin(a)];
        return [line[0] + (ball[0] - line[0]) * k, line[1] + (ball[1] - line[1]) * k, t];
      });
      let g = `<rect class="wat" x="10" y="20" width="980" height="520" rx="30" style="stroke:none"/>`;
      g += `<path class="f-ink2" style="stroke-width:4" d="M${pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')}"/>`;
      pts.forEach((p) => { g += `<circle class="${p[2] === 'N' ? 'lips' : 'k1s'}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="20"/>`; });
      pic.innerHTML = g;
      out.innerHTML = melt > 0.6 && fold ? '<b>Denatured</b>: the chain is intact, the shape is gone' : fold ? (k > 0.9 ? '<b>Folded</b>: nonpolar inside, polar outside' : '<b>Loosening</b>') : '<b>Stretched out</b>';
      note.textContent = 'Gold: nonpolar. Blue: polar.';
    }
    return { show() { if (h) h.set(s().heat); paint(); }, reset() { if (h) h.set(s().heat); paint(); } };
  };

  /* ---------------- why a purine pairs with a pyrimidine, and how a checker finds a mistake ---------------- */
  D.parts.basePair = function (def, host) {
    const box = D.el('div', 'dm', host), pic = D.svg('svg', { viewBox: '0 0 1500 440', width: 1500, height: 440 }, box);
    pic.style.position = 'absolute'; pic.style.left = '0'; pic.style.top = '0';
    const ctl = D.el('div', 'dm-ctl', box); D.place(ctl, [60, 460, 1400]);
    const s = () => D.get('bp-' + def.id, () => ({ p: 'AT' }));
    const row = D.el('div', 'dm-row', ctl), btns = {};
    [['AT', 'A–T'], ['GC', 'G–C'], ['AC', 'A–C'], ['AG', 'A–G'], ['CT', 'C–T']].forEach(([k, lab]) => { const b = D.el('button', 'dm-btn', row, lab); b.onclick = () => { s().p = k; D.save(); paint(); }; btns[k] = b; });
    const out = D.el('div', 'dm-read', ctl);
    const PUR = new Set(['A', 'G']), HB = { AT: 2, TA: 2, GC: 3, CG: 3 }, unit = 150, L0 = 525, R0 = 975, cyM = 220;
    const w = (b) => PUR.has(b) ? 2 : 1;
    const pair = (y, a, b, gap) => {
      const tot = (w(a) + w(b)) * unit + (gap || 0), x0 = 750 - tot / 2;
      let g = `<rect class="${PUR.has(a) ? 'k1s' : 'k6s'}" x="${x0}" y="${y - 40}" width="${w(a) * unit}" height="80" rx="12"/>` + txt(x0 + w(a) * unit / 2, y + 12, a, 'f-tb f-mid');
      g += `<rect class="${PUR.has(b) ? 'k1s' : 'k6s'}" x="${x0 + w(a) * unit + (gap || 0)}" y="${y - 40}" width="${w(b) * unit}" height="80" rx="12"/>` + txt(x0 + w(a) * unit + (gap || 0) + w(b) * unit / 2, y + 12, b, 'f-tb f-mid');
      const nb = HB[a + b] || 0, xm = x0 + w(a) * unit;
      for (let k = 0; k < nb; k++) g += `<path class="f-hb" d="M${xm - 14} ${y - 20 + k * 40 / Math.max(1, nb - 1)}h28"/>`;
      return { g, x0, x1: x0 + tot };
    };
    function paint() {
      const p = s().p;
      Object.entries(btns).forEach(([k, b]) => b.classList.toggle('on', k === p));
      const top = pair(70, 'G', 'C'), mid = pair(cyM, p[0], p[1], p === 'AC' ? 18 : 0), bot = pair(370, 'T', 'A');
      const lx = Math.min(mid.x0, L0), rx = Math.max(mid.x1, R0);
      let g = `<path class="f-ink" style="stroke-width:10;fill:none" d="M${L0} 10V${cyM - 90}L${lx} ${cyM - 40}V${cyM + 40}L${L0} ${cyM + 90}V430M${R0} 10V${cyM - 90}L${rx} ${cyM - 40}V${cyM + 40}L${R0} ${cyM + 90}V430"/>`;
      g += top.g + mid.g + bot.g;
      pic.innerHTML = g;
      const total = w(p[0]) + w(p[1]);
      out.innerHTML = HB[p] ? 'A purine and its pyrimidine: <b>fits</b>' : p === 'AC' ? 'A purine and the wrong pyrimidine: <b>nearly the right width</b>, harder for a checking protein to catch' :
        total === 4 ? 'Two purines: <b>too wide</b>, easy to catch' : 'Two pyrimidines: <b>too narrow</b>, easy to catch';
    }
    return { show() { paint(); }, reset() { paint(); } };
  };
})();
