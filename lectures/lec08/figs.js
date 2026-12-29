/* Lecture 8 figures and the cell map. Each figure is what JM draws or points at; the words on a figure are labels, not
 * his sentences. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const hl = (s, col) => `<tspan style="fill:var(--${col || 'accent-ink'})">${s}</tspan>`;
  const n1 = (v) => Math.round(v * 10) / 10;
  const hexPts = (cx, cy, r) => [0, 1, 2, 3, 4, 5].map((k) => [cx + r * Math.cos((k * 60 + 30) * Math.PI / 180), cy + r * Math.sin((k * 60 + 30) * Math.PI / 180)].map(n1).join(',')).join(' ');
  const hexes = (x, y, n, r) => Array.from({ length: n }, (_, k) => `<polygon class="k6s" points="${hexPts(x + k * r * 1.8, y, r)}"/>`).join('');

  /* organelles drawn in one place so the map and the figures agree */
  const O = {
    nucleus: (x, y) => `<circle class="k1s" cx="${x}" cy="${y}" r="90"/><circle class="k1" cx="${x + 20}" cy="${y - 10}" r="26" style="opacity:.5"/>`,
    rer: (x, y) => I('rough-er', x - 10, y - 34, 260, 130),
    ser: (x, y) => I('smooth-er', x - 6, y - 50, 200, 120),
    golgi: (x, y) => I('golgi-apparatus', x, y - 34, 190, 120),
    mito: (x, y, r) => `<g transform="rotate(${r || 0} ${x} ${y})">${I('mitochondrion', x - 64, y - 34, 128, 68)}</g>`,
    lyso: (x, y, r) => I('lysosome', x - (r || 26) - 4, y - (r || 26) - 4, 2 * (r || 26) + 8, 2 * (r || 26) + 8),
    perox: (x, y) => I('peroxisome', x - 26, y - 26, 52, 52),
    ribo: (x, y) => [0, 1, 2, 3, 4, 5, 6].map((k) => `<circle class="k5" cx="${x + (k * 37) % 90}" cy="${y + (k * 23) % 60}" r="5"/>`).join(''),
    centri: (x, y) => I('centrosome', x - 6, y - 14, 84, 74),
    vacuole: (x, y) => `<rect class="wat" x="${x}" y="${y}" width="300" height="200" rx="80"/>`,
    chloro: (x, y) => I('chloroplast', x - 70, y - 40, 140, 80)
  };

  /* ---------------- the cell map: click a part, read its job ---------------- */
  const PARTS = {
    nucleus: ['Nucleus', 'holds the DNA; the nucleolus builds ribosomes', 'both'],
    rer: ['Rough ER', 'ribosome-studded; makes proteins', 'both'],
    ser: ['Smooth ER', 'makes lipids; detoxifies', 'both'],
    golgi: ['Golgi', 'reads sugar tags; ships to the surface, out, or to lysosomes', 'both'],
    mito: ['Mitochondrion', 'glucose into ATP', 'both'],
    ribo: ['Ribosomes', 'build proteins from mRNA', 'both'],
    perox: ['Peroxisome', 'catalase: hydrogen peroxide into water and oxygen', 'both'],
    lyso: ['Lysosome', 'hydrolytic enzymes; recycling', 'animal'],
    centri: ['Centrioles', 'organize microtubules', 'animal'],
    vacuole: ['Central vacuole', 'water; its membrane is the tonoplast', 'plant'],
    chloro: ['Chloroplast', 'light into sugar', 'plant'],
    wall: ['Cell wall', 'rigid, outside the membrane', 'plant']
  };
  D.parts.cellMap = function (def, host) {
    const box = D.el('div', 'dm', host), pic = D.svg('svg', { viewBox: '0 0 1000 620', width: 1000, height: 620 }, box);
    pic.style.position = 'absolute'; pic.style.left = '0'; pic.style.top = '0';
    const ctl = D.el('div', 'dm-ctl', box); D.place(ctl, [1030, 40, 500]);
    const s = () => D.get('cell-' + def.id, () => ({ plant: !!def.plant, pick: null }));
    const row = D.el('div', 'dm-row', ctl), bA = D.el('button', 'dm-btn', row, 'Animal'), bP = D.el('button', 'dm-btn', row, 'Plant');
    const name = D.el('div', 'dm-big', ctl), job = D.el('div', 'dm-read', ctl), where = D.el('div', 'dm-note', ctl);
    bA.onclick = () => { s().plant = false; s().pick = null; D.save(); paint(); }; bP.onclick = () => { s().plant = true; s().pick = null; D.save(); paint(); };
    function paint() {
      const { plant, pick } = s();
      bA.classList.toggle('on', !plant); bP.classList.toggle('on', plant);
      const g = (k, inner) => `<g data-k="${k}" style="cursor:pointer;opacity:${pick && pick !== k ? 0.35 : 1}">${inner}</g>`;
      let o = plant ? g('wall', `<rect x="20" y="20" width="960" height="580" rx="40" style="fill:none;stroke:var(--k3);stroke-width:18"/>`) + `<rect x="44" y="44" width="912" height="532" rx="30" style="fill:var(--card);stroke:var(--ink-2);stroke-width:3"/>`
        : `<ellipse cx="500" cy="310" rx="470" ry="280" style="fill:var(--card);stroke:var(--ink-2);stroke-width:3"/>`;
      if (plant) o += g('vacuole', O.vacuole(560, 300)) + g('chloro', O.chloro(200, 470) + O.chloro(850, 150) + O.chloro(820, 520));
      o += g('nucleus', O.nucleus(300, 230)) + g('rer', O.rer(140, 380)) + g('ser', O.ser(430, 470)) + g('golgi', O.golgi(plant ? 640 : 560, plant ? 90 : 160));
      o += g('mito', O.mito(plant ? 440 : 760, plant ? 120 : 330, 20) + O.mito(plant ? 160 : 650, plant ? 110 : 470, -30));
      o += g('ribo', O.ribo(470, 300)) + g('perox', O.perox(plant ? 900 : 820, plant ? 330 : 200));
      if (!plant) o += g('lyso', O.lyso(870, 420) + O.lyso(600, 330)) + g('centri', O.centri(450, 140));
      pic.innerHTML = o;
      pic.querySelectorAll('[data-k]').forEach((e) => e.addEventListener('click', (ev) => { ev.stopPropagation(); s().pick = s().pick === e.dataset.k ? null : e.dataset.k; D.save(); paint(); }));
      const p = pick && PARTS[pick];
      name.textContent = p ? p[0] : (plant ? 'A plant cell' : 'An animal cell');
      job.textContent = p ? p[1] : 'Click a part.';
      where.textContent = p ? (p[2] === 'both' ? 'plants and animals' : p[2] + ' cells only') : '';
    }
    return { show() { paint(); }, reset() { paint(); } };
  };

  /* the names */
  F.names = () => {
    const row = (y, w, gloss) => txt(120, y, w, 'f-tb', 'font-size:52px') + txt(820, y - 6, gloss, 'f-t');
    return svg(1480, 620,
      st(0, row(90, `endo·plasmic·reticulum`, 'inside · plasm · net')) +
      st(1, row(220, `centro·${hl('some')}`, 'center · body') + row(320, `lyso·${hl('some')}`, 'breaking · body') + row(420, `peroxi·${hl('some')}`, 'peroxide · body') + row(520, `ribo·${hl('some')}`, 'RNA · body')));
  };

  /* what each kind of cell has */
  F.haveTable = () => {
    const col = (x, w, h, items, cls) => `<rect class="${cls}" x="${x}" y="40" width="${w}" height="520" rx="20"/>` + txt(x + w / 2, 100, h, 'f-tb f-mid') + items.map((t, i) => txt(x + w / 2, 170 + i * 56, t, 'f-t f-mid')).join('');
    return svg(1480, 600,
      col(40, 460, 'Animal only', ['lysosomes', 'centrioles', 'flagella'], 'k2s') +
      col(520, 440, 'Both', ['nucleus', 'ER, Golgi', 'ribosomes', 'peroxisomes', 'mitochondria'], 'f-card') + `<rect class="f-accsoft" x="580" y="360" width="320" height="50" rx="14" style="fill:none"/>` +
      col(980, 460, 'Plant only', ['chloroplasts', 'central vacuole', 'cell wall', 'plasmodesmata'], 'k3s'));
  };

  /* plasmodesmata: openings through the wall between two plant cells */
  F.wall = () => {
    const cellR = (x) => `<rect x="${x}" y="80" width="560" height="380" rx="20" style="fill:none;stroke:var(--k3);stroke-width:18"/><rect x="${x + 20}" y="100" width="520" height="340" rx="14" style="fill:var(--card);stroke:var(--ink-2);stroke-width:3"/>`;
    const channel = (y) => `<rect x="610" y="${y - 12}" width="80" height="24" style="fill:var(--card)"/><path d="M600 ${y - 12}H700M600 ${y + 12}H700" style="stroke:var(--ink-2);stroke-width:3"/>`;
    return svg(1480, 560, cellR(60) + cellR(680) + [190, 270, 350].map(channel).join('') + `<circle class="k4" cx="560" cy="270" r="9"/>` + arrow(575, 270, 730, 270, 'f-ink2') +
      txt(650, 40, 'plasmodesmata', 'f-tb f-mid') + `<path class="f-ink2" d="M650 52L650 175"/>` + txt(340, 510, 'cell wall', 'f-t2 f-mid', 'fill:var(--k3)'));
  };

  /* mitochondria (and chloroplasts) divide on their own */
  F.divide = () => svg(1480, 520,
    `<ellipse class="f-card" cx="740" cy="260" rx="560" ry="220" style="stroke:var(--ink-2);stroke-width:3"/>` + O.nucleus(420, 260) +
    O.mito(760, 170, 0) + O.mito(1000, 330, 15) + `<g transform="translate(1000 160)"><rect class="k2s" x="-120" y="-28" width="240" height="56" rx="28"/><path class="f-ink k2l" style="stroke-width:6" d="M0 -30V30"/></g>` +
    txt(1000, 110, 'dividing on its own', 'f-t2 f-mid') + txt(740, 510, 'its own DNA, its own cycle', 'f-t2 f-mid'));

  /* a ribosome: two subunits of protein and rRNA, the mRNA, a tRNA */
  F.ribosomeParts = () => svg(1480, 600,
    st(0, I('ribosome', 80, 90, 360, 380) + txt(470, 150, 'large subunit', 'f-t') + txt(470, 420, 'small subunit', 'f-t') + txt(260, 540, 'proteins + rRNA', 'f-t2 f-mid') +
      `<path class="f-ink k5l" style="stroke-width:7" d="M760 330H1000"/>` + txt(880, 370, 'mRNA', 'f-t f-mid') + I('trna', 1090, 170, 220, 230) + txt(1200, 450, 'tRNA', 'f-t f-mid'), 1) +
    st(1, I('ribosome', 480, 80, 500, 470) + [0, 1, 2, 3, 4].map((k) => `<circle class="${['k1', 'k2', 'k3', 'k4', 'k6'][k]}" cx="${690 - k * 40}" cy="${150 - k * 26}" r="15"/>`).join('') +
      txt(1060, 180, 'together on the mRNA', 'f-t') + txt(420, 70, 'a protein', 'f-t2')));

  /* the central dogma */
  F.dogma = () => svg(1500, 500,
    st(0, `<rect class="k1s" x="40" y="200" width="300" height="90" rx="18"/>` + txt(190, 257, 'DNA', 'f-tb f-mid')) +
    st(1, arrow(350, 245, 520, 245) + txt(435, 220, 'transcription', 'f-t2 f-mid') + `<rect class="k5s" x="530" y="210" width="300" height="70" rx="16"/>` + txt(680, 257, 'mRNA', 'f-tb f-mid')) +
    st(2, arrow(840, 245, 1010, 245) + txt(925, 220, 'translation', 'f-t2 f-mid') + I('ribosome', 1020, 160, 160, 170) + txt(1100, 360, 'ribosome', 'f-t2 f-mid') + arrow(1200, 245, 1300, 245) +
      I('protein', 1310, 190, 120, 120) + txt(1370, 340, 'protein', 'f-t2 f-mid')) +
    st(3, `<path class="f-ink k2l" style="stroke-width:3;fill:none" d="M680 290C680 400 190 400 190 300"/>` + arrow(196, 330, 190, 298, 'f-ink k2l') + txt(435, 430, 'reverse transcriptase: backward', 'f-t2 f-mid', 'fill:var(--k2)')));

  /* the same tRNAs, two messages, two proteins */
  F.twoMessages = () => {
    const codon = (x, y, c, aa, cls) => `<rect class="k5s" x="${x}" y="${y}" width="150" height="56" rx="10"/>` + txt(x + 75, y + 38, c, 'f-tb f-mid') + `<circle class="${cls}" cx="${x + 75}" cy="${y - 50}" r="26"/>` + txt(x + 75, y - 41, aa, 'f-t2 f-mid', 'font-size:20px');
    const AA = { AUG: ['Met', 'k1s'], GGC: ['Gly', 'k3s'], UUU: ['Phe', 'k4s'] };
    const msg = (y, seq, lab) => txt(80, y + 38, lab, 'f-t') + seq.map((c, k) => codon(330 + k * 180, y, c, AA[c][0], AA[c][1])).join('');
    return svg(1480, 560,
      msg(130, ['AUG', 'GGC', 'UUU'], 'mRNA 1') + msg(400, ['AUG', 'UUU', 'GGC'], 'mRNA 2') +
      txt(1100, 120, 'the same tRNAs,', 'f-t') + txt(1100, 160, 'the same ribosomes', 'f-t') + txt(1100, 420, 'a different order:', 'f-t') + txt(1100, 460, 'a different protein', 'f-t'));
  };

  /* the ER: rough continuous with the nuclear envelope, smooth tubes further out */
  F.er = () => svg(1480, 620,
    `<circle class="k1s" cx="200" cy="300" r="140" style="stroke-width:8"/>` + txt(200, 310, 'nucleus', 'f-t f-mid') +
    st(0, [0, 1, 2].map((k) => `<path class="k5s" style="fill:none;stroke-width:12" d="M${330 + k * 6} ${200 + k * 70}c80 -30 160 30 240 0s160 30 220 0"/>` + Array.from({ length: 12 }, (_, j) => `<circle class="k5" cx="${350 + j * 38}" cy="${190 + k * 70 - 14 + 10 * Math.sin(j)}" r="6"/>`).join('')).join('') +
      txt(560, 120, 'rough ER: ribosomes outside', 'f-t f-mid') +
      `<path class="k3s" style="fill:none;stroke-width:12" d="M880 380c40-60 90 60 130 0s90 60 130 0M900 450c40-60 90 60 130 0s90 60 130 0M920 520c40-60 90 60 130 0"/>` + txt(1020, 600, 'smooth ER: tubes', 'f-t f-mid')) +
    st(1, txt(1180, 110, 'smooth: lipids', 'f-t2') + txt(1180, 150, 'carbohydrates', 'f-t2') + txt(1180, 190, 'detox', 'f-t2') + txt(1180, 230, 'liver cells: lots', 'f-tm')) +
    st(2, txt(560, 470, 'rough: proteins, sugar-tagged', 'f-t2 f-mid') + txt(560, 505, 'glycoproteins', 'f-tb f-mid')));

  /* DNA codes for proteins; proteins make everything else */
  F.dnaOnly = () => svg(1480, 480,
    `<rect class="k1s" x="60" y="190" width="220" height="90" rx="16"/>` + txt(170, 245, 'DNA', 'f-tb f-mid') + arrow(290, 235, 420, 235) + txt(355, 210, 'codes for', 'f-tm f-mid') +
    I('protein', 445, 180, 120, 120) + txt(510, 330, 'proteins', 'f-t f-mid') + arrow(600, 235, 760, 140) + arrow(600, 235, 760, 330) + txt(610, 140, 'which build', 'f-t2 f-mid') +
    hexes(800, 130, 4, 20) + txt(980, 140, 'sugars', 'f-t') + `<path class="f-ink" style="stroke:var(--lipid);stroke-width:6;fill:none" d="M800 330l24-14 24 14 24-14 24 14 24-14 24 14"/>` + txt(980, 340, 'lipids', 'f-t') +
    txt(740, 440, 'no gene for a sugar, a fat, or a steroid', 'f-t2 f-mid'));

  /* the route: ER, vesicle, Golgi, then out, into the membrane, or to a lysosome */
  F.secretion = () => svg(1500, 560,
    `<path d="M1460 40V520" style="stroke:var(--ink-2);stroke-width:8"/>` + txt(1300, 545, 'plasma membrane', 'f-tm') +
    st(0, O.nucleus(150, 280) + O.rer(260, 200) + txt(150, 420, 'mRNA', 'f-t2 f-mid') + txt(380, 330, 'rough ER', 'f-t2 f-mid')) +
    st(1, `<circle class="k5s" cx="610" cy="250" r="22"/>` + arrow(560, 250, 585, 250, 'f-ink2') + txt(610, 320, 'vesicle', 'f-t2 f-mid')) +
    st(2, O.golgi(700, 200) + txt(690, 186, 'cis', 'f-tm') + txt(850, 300, 'trans', 'f-tm') + txt(790, 380, 'Golgi: reads the sugar tags', 'f-t2 f-mid')) +
    st(3, `<circle class="k4s" cx="1050" cy="150" r="22"/><circle class="k4s" cx="1200" cy="250" r="22"/>` + O.lyso(1080, 430) +
      arrow(900, 220, 1025, 160, 'f-ink2') + arrow(910, 240, 1175, 250, 'f-ink2') + arrow(900, 270, 1060, 410, 'f-ink2') +
      txt(1090, 120, 'out of the cell', 'f-t2') + txt(1230, 300, 'into the membrane', 'f-t2') + txt(1120, 470, 'to a lysosome', 'f-t2')));

  /* two vesicles touch and fuse */
  F.fuse = () => {
    const ves = (cx, r) => `<circle cx="${cx}" cy="260" r="${r}" style="fill:var(--k5-soft);stroke:var(--k5);stroke-width:8"/>`;
    return svg(1480, 520,
      st(0, ves(330, 100) + ves(560, 100), 1) +
      st(1, ves(330, 100) + ves(560, 100) + arrow(720, 260, 840, 260) + `<path d="M1000 160c80 0 120 40 150 60 30-20 70-60 150-60 60 0 100 45 100 100s-40 100-100 100c-80 0-120-40-150-60-30 20-70 60-150 60-60 0-100-45-100-100s40-100 100-100z" style="fill:var(--k5-soft);stroke:var(--k5);stroke-width:8"/>` + txt(1150, 440, 'one membrane', 'f-t f-mid')));
  };

  /* lysosomes: made, fed, digesting; then autophagy */
  F.lysosome = () => {
    const starch = (x, y) => hexes(x, y, 4, 12);
    return svg(1480, 620,
      st(0, O.golgi(60, 120) + arrow(250, 170, 330, 200, 'f-ink2') + O.lyso(370, 220, 34) + txt(370, 300, 'primary lysosome', 'f-t2 f-mid') + txt(370, 332, 'enzymes only', 'f-tm f-mid')) +
      st(1, `<path d="M1440 40V420" style="stroke:var(--ink-2);stroke-width:8"/>` + starch(1320, 120) + `<path d="M1440 80C1340 60 1280 120 1300 160S1400 230 1440 200" style="fill:none;stroke:var(--ink-2);stroke-width:5"/>` +
        `<circle cx="1090" cy="200" r="50" style="fill:none;stroke:var(--ink-2);stroke-width:5"/>` + starch(1065, 200) + arrow(1260, 180, 1160, 195, 'f-ink2') + txt(1090, 290, 'food vesicle', 'f-t2 f-mid')) +
      st(2, arrow(430, 220, 640, 220, 'f-ink2') + arrow(1030, 210, 860, 220, 'f-ink2') + `<circle class="k6s" cx="750" cy="220" r="70"/>` + starch(726, 220) + [[715, 180], [790, 260], [700, 260], [790, 175]].map(([x, y]) => `<circle class="k6" cx="${x}" cy="${y}" r="5"/>`).join('') +
        txt(750, 330, 'secondary lysosome', 'f-t2 f-mid')) +
      st(3, [0, 1, 2, 3].map((k) => `<polygon class="k6s" points="${hexPts(640 + k * 70, 420, 14)}"/>`).join('') + txt(750, 480, 'starch → glucose', 'f-t f-mid')) +
      st(4, `<rect x="80" y="430" width="440" height="160" rx="80" style="fill:none;stroke:var(--ink-2);stroke-width:5;stroke-dasharray:14 8"/>` + O.mito(300, 510, 8) + `<path class="f-ink" d="M260 470l30 30-20 10 30 30" style="stroke-width:4"/>` +
        txt(300, 610, `${hl('auto')}·${hl('phagy')}: self · eating`, 'f-t f-mid')));
  };

  /* vesicles and vacuoles */
  F.vesVac = () => svg(1480, 520,
    I('transport-vesicle', 150, 150, 180, 180) + txt(240, 360, 'vesicle: small, carries a thing', 'f-t2 f-mid') +
    `<rect x="520" y="60" width="880" height="380" rx="30" style="fill:none;stroke:var(--k3);stroke-width:16"/><rect x="540" y="80" width="840" height="340" rx="22" style="fill:var(--card);stroke:var(--ink-2);stroke-width:3"/>` +
    `<rect class="wat" x="640" y="130" width="640" height="240" rx="100" style="stroke:var(--water);stroke-width:6"/>` + txt(960, 260, 'central vacuole', 'f-tb f-mid') + txt(960, 300, 'water', 'f-t2 f-mid') +
    txt(960, 490, `${hl('tono')}·plast: its membrane`, 'f-t f-mid'));

  /* crisp and wilted */
  F.turgor = () => svg(1400, 500,
    st(0, `<rect x="100" y="60" width="400" height="320" rx="16" style="fill:none;stroke:var(--k3);stroke-width:12"/><rect class="wat" x="130" y="90" width="340" height="260" rx="30"/>` + txt(300, 440, 'crisp', 'f-tb f-mid')) +
    st(1, `<rect x="860" y="60" width="400" height="320" rx="16" style="fill:none;stroke:var(--k3);stroke-width:12"/><path class="wat" d="M930 160q60 -40 140 0t140 20v120q-80 30-140 0t-140 -20z"/>` + txt(1060, 440, 'wilted', 'f-tb f-mid')));

  /* peroxisomes */
  F.perox = () => svg(1480, 640,
    I('peroxisome', 110, 70, 300, 300) + txt(260, 420, 'peroxisome', 'f-tb f-mid') +
    st(0, txt(480, 140, 'toxins, fatty acids', 'f-t') + arrow(480, 170, 660, 230, 'f-ink2') + txt(680, 250, 'H₂O₂', 'f-tb', 'font-size:44px') + txt(680, 300, 'hydrogen peroxide', 'f-t2')) +
    st(1, txt(480, 430, '2 H₂O₂ → 2 H₂O + O₂', 'f-tb', 'font-size:48px') + txt(1255, 282, 'catalase', 'f-t f-mid') +
      `<image href="../img/motm-catalase.png" x="1110" y="300" width="290" height="300"/>` + txt(1255, 632, 'D. S. Goodsell, RCSB PDB-101, CC BY 4.0', 'f-tm f-mid', 'font-size:18px')) +
    st(2, txt(480, 560, `${hl('catal')}·${hl('ase')}: catalyze + -ase`, 'f-t2')) +
    st(3, txt(1040, 140, 'plants also:', 'f-t2') + txt(1040, 180, 'glyoxysomes', 'f-tb') + txt(1040, 220, 'fats → sugars', 'f-t')));

  /* gold and dollars: the mitochondrion exchanges, the chloroplast mines, light keeps it going */
  F.money = () => svg(1500, 600,
    st(0, `<circle class="k6s" cx="620" cy="240" r="70"/>` + txt(620, 252, 'glucose', 'f-tb f-mid') + txt(620, 350, 'gold', 'f-t2 f-mid')) +
    st(1, arrow(700, 240, 860, 240) + I('mitochondrion', 880, 170, 260, 140) + txt(1010, 150, 'mitochondrion', 'f-tb f-mid') + txt(1010, 110, 'trades gold for cash', 'f-t2 f-mid') +
      arrow(1160, 240, 1290, 240) + `<rect class="k1s" x="1300" y="190" width="160" height="100" rx="16"/>` + txt(1380, 252, 'ATP', 'f-tb f-mid') + txt(1380, 350, 'dollars', 'f-t2 f-mid') + txt(780, 220, '+ O₂', 'f-t2 f-mid')) +
    st(2, I('chloroplast', 60, 190, 280, 135) + txt(200, 182, 'chloroplast', 'f-tb f-mid') + txt(60, 350, 'mines', 'f-t2') + txt(60, 380, 'the gold', 'f-t2') + arrow(360, 240, 540, 240) +
      I('sun', 155, 0, 90, 90) + arrow(200, 96, 200, 144, 'f-ink k6l') + txt(260, 55, 'light', 'f-t')) +
    st(3, `<path class="f-ink2" style="fill:none" d="M1010 310C1010 520 200 520 200 330"/>` + arrow(206, 360, 200, 326, 'f-ink2') + txt(600, 500, 'CO₂ + H₂O back', 'f-t2 f-mid') + txt(450, 220, '+ O₂', 'f-t2 f-mid')));
})();
