/* Lecture 26 figures: heterozygosity along the genome, plasticity, incomplete dominance, ABO codominance, what a
 * phenotype tells you, Labrador epistasis, pleiotropy (TBX5), polygenic height. BioCartoon icons (D.ico); flowers and
 * coat swatches drawn so they can be colored. */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const COL = { R: '#d43a3a', B: '#3a6ad4', P: '#8a4fc8', W: '#f4f2ee', blk: '#2a2522', choc: '#7a4a2a', yel: '#e8c27a' };
  const flower = (x, y, c, s) => { s = s || 1; let g = ''; for (let k = 0; k < 5; k++) { const a = k * 72 * Math.PI / 180; g += `<circle cx="${(x + 22 * s * Math.cos(a)).toFixed(1)}" cy="${(y + 22 * s * Math.sin(a)).toFixed(1)}" r="${18 * s}" style="fill:${COL[c]};stroke:var(--ink-2);stroke-width:2"/>`; }
    return `<path style="stroke:var(--k3);stroke-width:5" d="M${x} ${y + 20 * s}V${y + 70 * s}"/>` + g + `<circle class="k6" cx="${x}" cy="${y}" r="${10 * s}"/>`; };
  const coat = (x, y, c) => `<rect x="${x}" y="${y}" width="90" height="56" rx="12" style="fill:${COL[c]};stroke:var(--ink-2);stroke-width:2"/>`;

  /* heterozygosity, schematic: chromosomes by size, banded by how often people differ */
  F.hetmap = () => {
    const len = [250, 242, 198, 190, 181, 171, 159, 145, 138, 134, 135, 133, 114, 107, 102, 90, 83, 80, 59, 64, 47, 51, 156];
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const bars = len.map((L, i) => { const y = 40 + i * 22, w = L * 3.9; let g = '';
      for (let x = 0; x < w; x += 22) { const h = i === 22 ? 0.15 * rnd() : (i === 18 ? 0.3 * rnd() : (i === 19 ? 0.5 + 0.5 * rnd() : rnd())); g += `<rect x="${170 + x}" y="${y}" width="22" height="16" style="fill:${h > 0.5 ? 'var(--k2)' : 'var(--k1)'};opacity:${(0.3 + 0.7 * Math.abs(h - 0.5) * 2).toFixed(2)}"/>`; }
      return g + txt(150, y + 14, i === 22 ? 'X' : i + 1, 'f-t2', 'text-anchor:end;font-size:16px'); }).join('');
    return svg(1480, 600, st(0, bars + txt(1320, 80, 'numbered by size', 'f-t2 f-mid') + `<rect x="1210" y="120" width="30" height="20" style="fill:var(--k2)"/>` + txt(1250, 137, 'often heterozygous', 'f-t2', 'font-size:20px') +
      `<rect x="1210" y="155" width="30" height="20" style="fill:var(--k1)"/>` + txt(1250, 172, 'rarely', 'f-t2', 'font-size:20px') + txt(170, 580, 'schematic', 'f-t2', 'font-size:18px;font-style:italic')) +
      st(1, `<rect x="160" y="${40 + 18 * 22 - 4}" width="${59 * 3.9 + 20}" height="${2 * 22 + 2}" rx="8" style="fill:none;stroke:var(--accent-ink);stroke-width:3"/>` + txt(1300, 260, '19 low, 20 high:', 'f-t f-mid') + txt(1300, 295, 'next door, no single reason', 'f-t2 f-mid')) +
      st(2, `<rect x="160" y="${40 + 22 * 22 - 4}" width="${156 * 3.9 + 20}" height="24" rx="8" style="fill:none;stroke:var(--k2);stroke-width:3"/>` + txt(1300, 380, 'X: low', 'f-tb f-mid') + txt(1300, 415, 'one working copy in males;', 'f-t2 f-mid') +
        txt(1300, 445, 'one silenced in females', 'f-t2 f-mid') + txt(1300, 480, 'a bad mutation shows, and goes', 'f-t2 f-mid')));
  };

  /* plasticity */
  F.plastic = () => svg(1480, 560,
    st(0, txt(80, 70, 'how much a phenotype moves with the environment', 'f-t') +
      `<path class="f-thin" d="M80 140H1400"/>` + [[160, 'eyes: hardly'], [700, 'height: some'], [1240, 'skill, strength: a lot']].map(([x, t], k) => `<circle cx="${x}" cy="140" r="${10 + k * 8}" style="fill:var(--accent-ink)"/>` + txt(x, 200, t, 'f-t2 f-mid')).join('')) +
    st(1, I('weightlifter', 120, 250, 140, 220) + txt(300, 320, 'same genes, raised on white rice in a box:', 'f-t') + txt(300, 360, 'not a great basketball player', 'f-t2') +
      txt(300, 430, 'genes don\'t make anyone good at basketball;', 'f-t') + txt(300, 470, 'they set how a body responds to what it gets', 'f-t2')) +
    st(2, card(1000, 260, 440, 230, 'f-accsoft') + txt(1220, 320, 'in a correlation of', 'f-t2 f-mid') + txt(1220, 355, 'genes with a trait,', 'f-t2 f-mid') + txt(1220, 410, 'plasticity is', 'f-t f-mid') + txt(1220, 450, 'the unexplained part', 'f-tb f-mid')));

  /* incomplete dominance */
  F.incomplete = () => svg(1480, 520,
    st(0, flower(180, 150, 'R') + txt(180, 260, 'red + red', 'f-t2 f-mid') + flower(480, 150, 'B') + txt(480, 260, 'blue + blue', 'f-t2 f-mid') + flower(780, 150, 'P') + txt(780, 260, 'red + blue', 'f-t2 f-mid') +
      txt(480, 330, 'incomplete dominance: both show, blended', 'f-tb f-mid', 'font-size:28px')) +
    st(1, `<path class="f-thin" d="M960 60V480"/>` + flower(1200, 150, 'P') + txt(1200, 260, 'a purple flower:', 'f-t f-mid') + txt(1200, 300, 'red + blue?', 'f-t2 f-mid') + txt(1200, 335, 'or two purple alleles?', 'f-t2 f-mid') +
      txt(1200, 400, 'can\'t tell by looking', 'f-tb f-mid')));

  /* ABO: codominance */
  F.abo = () => {
    const rbc = (x, tags) => I('red-blood-cell', x - 70, 140, 140, 140) + tags.map((t, k) => { const a = (-150 + k * 50) * Math.PI / 180, cx = x + 82 * Math.cos(a), cy = 210 + 82 * Math.sin(a);
      return t === 'A' ? `<rect x="${(cx - 9).toFixed(0)}" y="${(cy - 9).toFixed(0)}" width="18" height="18" style="fill:var(--k1);stroke:var(--ink-2)"/>` : `<circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="10" style="fill:var(--k6);stroke:var(--ink-2)"/>`; }).join('');
    return svg(1480, 600,
      st(0, rbc(180, []) + txt(180, 330, 'O', 'f-tb f-mid', 'font-size:40px') + txt(180, 370, 'no tag', 'f-t2 f-mid') + rbc(520, ['A', 'A', 'A', 'A', 'A']) + txt(520, 330, 'A', 'f-tb f-mid', 'font-size:40px') + txt(520, 370, 'AA or AO', 'f-t2 f-mid') +
        rbc(860, ['B', 'B', 'B', 'B', 'B']) + txt(860, 330, 'B', 'f-tb f-mid', 'font-size:40px') + txt(860, 370, 'BB or BO', 'f-t2 f-mid')) +
      st(1, rbc(1200, ['A', 'B', 'A', 'B', 'A']) + txt(1200, 330, 'AB', 'f-tb f-mid', 'font-size:40px') + txt(1200, 370, 'codominant: both, plainly', 'f-t2 f-mid')) +
      st(2, card(40, 420, 1400, 150, 'f-accsoft') + txt(740, 470, 'the immune system attacks tags your own cells don\'t carry', 'f-t f-mid') +
        txt(740, 515, 'O gives to anyone (no tags); AB takes from anyone (no tag is foreign)', 'f-tb f-mid', 'font-size:28px') + txt(740, 552, 'the tags are sugars, attached by an enzyme each allele encodes', 'f-t2 f-mid', 'font-size:20px')));
  };

  /* what a phenotype tells you */
  F.infer = () => {
    const rows = [['recessive phenotype', 'genotype known', 'k3s'], ['dominant phenotype', 'one allele known; the other could be either', 'k6s'], ['codominant', 'genotype known', 'k3s'],
      ['incomplete dominance', 'known, if you know the system', 'k1s']];
    return svg(1480, 520, rows.map(([a, b, c], k) => st(k, card(80, 40 + k * 115, 1320, 95, c) + txt(120, 100 + k * 115, a, 'f-tb') + txt(620, 100 + k * 115, b, 'f-t'))).join(''));
  };

  /* Labrador coat color: B (pigment) and E (put pigment in hair) */
  F.labs = () => svg(1480, 640,
    st(0, card(40, 30, 680, 150, 'k1s') + txt(70, 80, 'B locus: which pigment', 'f-tb') + txt(70, 125, 'B: black · b: brown', 'f-t') + txt(70, 160, 'black over brown', 'f-t2')) +
    st(1, card(760, 30, 680, 150, 'k6s') + txt(790, 80, 'E locus: put pigment in the hair', 'f-tb') + txt(790, 125, 'E: works · e: broken', 'f-t') + txt(790, 160, 'ee: no pigment reaches the hair', 'f-t2')) +
    st(2, [['blk', 'black', 'B_ E_', 'one allele known at each'], ['choc', 'chocolate', 'bb E_', 'three of four known'], ['yel', 'yellow', '?? ee', 'pigment unknown']].map(([c, n, g, s], k) =>
      I('dog', 80 + k * 470, 220, 160, 117) + coat(260 + k * 470, 250, c) + txt(160 + k * 470, 380, n, 'f-tb f-mid') + txt(160 + k * 470, 420, g, 'f-t f-mid', 'font-family:var(--mono)') + txt(160 + k * 470, 455, s, 'f-t2 f-mid')).join('')) +
    st(3, card(40, 490, 1400, 130, 'f-accsoft') + txt(740, 540, 'cross the chocolate dog with a yellow one', 'f-t f-mid') + txt(740, 585, 'any yellow pup: the chocolate dog carries e', 'f-tb f-mid', 'font-size:28px')));

  /* pleiotropy vs polygenic */
  F.pleio = () => svg(1480, 560,
    st(0, `<rect class="k5s" x="560" y="60" width="360" height="80" rx="16"/>` + txt(740, 112, 'TBX5', 'f-tb f-mid', 'font-family:var(--mono)') + arrow(640, 150, 400, 250) + arrow(840, 150, 1080, 250) +
      txt(330, 300, 'arm and hand', 'f-tb f-mid') + I('human-heart', 1080, 230, 130, 150) + txt(1145, 420, 'heart', 'f-tb f-mid') + txt(740, 470, 'pleiotropy: one gene, several traits', 'f-tb f-mid', 'fill:var(--accent-ink)')) +
    st(1, txt(740, 530, 'a baby born with an arm defect: check the heart', 'f-t f-mid')));

  /* polygenic height: two tall people, different reasons. Parents must be heterozygous somewhere for kids to vary. */
  F.poly = () => {
    const loci = ['growth hormone', 'estrogen', 'myosin', 'testosterone'];
    const p1 = ['++', '+−', '+−', '−−'], p2 = ['+−', '−−', '++', '+−'];
    const al = (x, y, a) => `<rect class="${a === '+' ? 'k3s' : 'k2s'}" x="${x}" y="${y}" width="56" height="50" rx="10"/>` + txt(x + 28, y + 35, a, 'f-tb f-mid', 'font-family:var(--mono)');
    const col = (x, who, g) => txt(x, 70, who, 'f-tb f-mid') + g.map((a, k) => al(x - 60, 100 + k * 70, a[0]) + al(x + 4, 100 + k * 70, a[1])).join('') + txt(x, 405, '4 tall alleles of 8', 'f-t2 f-mid');
    return svg(1480, 600,
      st(0, loci.map((l, k) => txt(330, 135 + k * 70, l, 'f-t', 'text-anchor:end')).join('') + col(440, 'tall person 1', p1)) +
      st(1, col(680, 'tall person 2', p2) + txt(540, 450, 'same height, different alleles', 'f-t f-mid')) +
      st(2, card(800, 80, 640, 300, 'f-accsoft') + txt(1120, 140, 'each kid gets one of each pair:', 'f-t f-mid') + txt(1120, 210, 'as many as 6 of 8: taller than both', 'f-tb f-mid', 'font-size:26px') +
        txt(1120, 260, 'as few as 2 of 8: shorter than both', 'f-tb f-mid', 'font-size:26px') + txt(1120, 330, 'real height: thousands of loci', 'f-t2 f-mid')) +
      st(3, txt(740, 510, 'many genes, one trait: polygenic. Most traits you measure with a ruler or a scale.', 'f-t f-mid') + txt(740, 555, 'and plasticity on top: North and South Korea split apart in height within a few generations', 'f-t2 f-mid')));
  };

  F.phenotype = () => svg(1480, 330,
    card(60, 20, 640, 270) + I('man', 110, 50, 110, 215) + txt(260, 90, 'phenotype', 'f-tb') + txt(260, 140, 'height, hair, blood type,', 'f-t2') + txt(260, 175, 'how fast you clear caffeine,', 'f-t2') + txt(260, 210, 'the scar on your knee', 'f-t2') +
    card(780, 20, 640, 270, 'k5s') + I('dna', 830, 50, 110, 215) + txt(980, 90, 'genotype', 'f-tb') + txt(980, 140, 'Aa  Bb  cc  Dd …', 'f-t2') + txt(980, 175, 'you have to read the DNA', 'f-t2'));
})();
