/* Lecture 35 figures: three kinds of RT primer, Sanger sequencing, a heterozygous position, assembling reads, reading
 * against a reference, a GWAS plot, why an association isn't a cause, CYP2D6 and codeine, and comparative genomics.
 * BioCartoon icons (D.ico). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const line = (d, cls, w) => `<path class="${cls}" style="stroke-width:${w || 8};stroke-linecap:round;fill:none" d="${d}"/>`;
  const mono = (x, y, s, cls, extra) => txt(x, y, s, cls || 'f-tb f-mid', 'font-family:var(--mono)' + (extra ? ';' + extra : ''));
  const NC = { A: '#d43a3a', T: '#3a6ad4', G: '#e0b020', C: '#2f9a4a' };

  /* RT primers */
  F.primers = () => svg(1480, 520,
    [['oligo-dT', 'TTTT… pairs with every poly-A tail', 'every mature mRNA', 'k5s'], ['gene-specific', 'matches a stretch you already know', 'one gene', 'k3s'],
      ['random', 'short scraps of any sequence', 'pieces of everything', 'k6s']].map(([n, d, w, c], k) => st(k, card(60 + k * 470, 60, 440, 280, c) + txt(280 + k * 470, 130, n, 'f-tb f-mid', 'font-size:32px') +
      txt(280 + k * 470, 190, d, 'f-t2 f-mid', 'font-size:20px') + txt(280 + k * 470, 260, '→ ' + w, 'f-t f-mid'))).join('') +
    st(3, card(60, 390, 1360, 100, 'f-accsoft') + txt(740, 435, 'reverse transcriptase makes cDNA from the primer; PCR makes as much as you want', 'f-tb f-mid', 'font-size:26px') +
      txt(740, 472, 'cDNA: the spliced, edited gene, as DNA', 'f-t2 f-mid')));

  /* Sanger */
  F.sanger = () => {
    const seq = 'GAACCAGTAGC';
    return svg(1480, 640,
      st(0, card(40, 30, 640, 170, 'k5s') + txt(360, 80, 'dideoxy nucleotide: no 3′ OH', 'f-tb f-mid') + txt(360, 125, 'nothing can be added after it: the copy stops', 'f-t2 f-mid', 'font-size:20px') +
        Object.entries(NC).map(([b, c], k) => `<circle cx="${200 + k * 110}" cy="170" r="16" style="fill:${c}"/>` + mono(230 + k * 110, 178, b, 'f-tb', 'font-size:22px')).join('')) +
      st(1, seq.split('').slice(0, 7).map((b, k) => line(`M760 ${60 + k * 22}H${780 + (k + 1) * 50}`, 'k3l', 6) + `<circle cx="${790 + (k + 1) * 50}" cy="${60 + k * 22}" r="9" style="fill:${NC[b]}"/>`).join('') +
        txt(1000, 240, 'many copies, each stopped at a random spot; all start at the primer', 'f-t2 f-mid', 'font-size:20px')) +
      st(2, `<rect class="f-card" x="160" y="270" width="160" height="340" rx="10" style="stroke:var(--ink-2)"/>` + seq.split('').map((b, k) => `<rect x="180" y="${580 - k * 28}" width="120" height="14" rx="4" style="fill:${NC[b]}"/>`).join('') +
        txt(240, 262, '−', 'f-tb f-mid') + txt(240, 635, '+', 'f-tb f-mid') + txt(500, 420, 'run them on a gel (now a capillary):', 'f-t') + txt(500, 460, 'smallest at the bottom', 'f-t2')) +
      st(3, seq.split('').map((b, k) => mono(520 + k * 50, 560, b, 'f-tb f-mid', 'fill:' + NC[b] + ';font-size:34px')).join('') + txt(800, 610, 'read the colors from the bottom up: 5′ → 3′', 'f-t f-mid')) +
      st(4, card(1120, 300, 320, 220, 'f-accsoft') + txt(1280, 350, 'about 800 bases', 'f-tb f-mid') + txt(1280, 390, 'per run', 'f-t f-mid') + txt(1280, 450, 'two colors at one spot:', 'f-t2 f-mid', 'font-size:20px') +
        txt(1280, 480, 'heterozygous there', 'f-t2 f-mid', 'font-size:20px')));
  };

  /* assembling, then reading against a reference */
  F.assemble = () => {
    const reads = [[80, 380], [300, 420], [580, 360], [800, 400], [1060, 320]];
    return svg(1480, 600,
      st(0, reads.map(([x, w], k) => line(`M${x} ${80 + (k % 2) * 40}H${x + w}`, 'k3l', 10)).join('') + txt(740, 200, 'Human Genome Project: 3 billion bases, in overlapping ~800-base reads', 'f-t f-mid') +
        txt(740, 240, 'the hard part was the order: 13 years, about $3 billion (1990–2003)', 'f-t2 f-mid')) +
      st(1, line('M80 340H1400', 'f-ink', 6) + txt(80, 320, 'reference genome', 'f-tb') + [[120, 200], [360, 220], [640, 200], [900, 260], [1180, 200]].map(([x, w], k) =>
        line(`M${x} ${380 + (k % 2) * 30}H${x + w}`, 'k1l', 8)).join('') + `<circle cx="720" cy="380" r="12" style="fill:var(--k2)"/>` + txt(740, 470, 'next-gen: millions of short reads at once, laid on the reference; look for differences', 'f-t f-mid')) +
      st(2, I('benchtop-sequencer-miseq-style', 80, 490, 140, 102) + txt(260, 540, 'a genome in about a day, for under $1,000', 'f-tb') + txt(260, 575, 'genome size came first, by weighing the DNA in a cell (picograms)', 'f-t2', 'font-size:20px')));
  };

  /* a GWAS */
  F.gwas = () => {
    let seed = 11; const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const Y = (v) => 400 - Math.min(v, 8.6) * 36;
    let dots = '';
    for (let c = 0; c < 22; c++) { const x0 = 120 + c * 55; for (let k = 0; k < 26; k++) { let y = r() * r() * 5; if ((c === 5 || c === 15) && k > 18) y = 7.4 + r() * (k - 18) * 0.2; dots += `<circle cx="${(x0 + r() * 50).toFixed(0)}" cy="${Y(y).toFixed(0)}" r="5" style="fill:${c % 2 ? 'var(--k1)' : 'var(--ink-2)'}"/>`; } }
    return svg(1480, 600,
      st(0, `<path class="f-ink" style="stroke-width:3" d="M110 60V410H1340"/>` + txt(725, 450, 'position along the genome, chromosome by chromosome', 'f-t2 f-mid') +
        `<text class="f-t2" transform="translate(70 235) rotate(-90)" text-anchor="middle">−log₁₀ p (strength)</text>`) +
      st(1, dots + txt(130, 45, 'one trait, measured in thousands of sequenced people', 'f-t2', 'font-size:20px')) +
      st(2, `<path class="k2l" style="stroke-width:3;stroke-dasharray:10 8" d="M110 ${Y(7.3)}H1340"/>` + txt(1340, Y(7.3) - 12, 'p &lt; 5 × 10⁻⁸', 'f-tb f-end', 'font-size:26px') + txt(1340, Y(7.3) + 30, 'millions of tests, so a tiny cutoff', 'f-t2 f-end', 'font-size:20px')) +
      st(3, card(300, 490, 880, 80, 'f-accsoft') + txt(740, 540, 'peaks: loci associated with the trait. Only associated.', 'f-tb f-mid', 'font-size:26px')));
  };

  /* why associated? */
  F.why = () => svg(1480, 600,
    st(0, card(40, 40, 440, 200, 'k3s') + txt(260, 100, 'it causes it', 'f-tb f-mid') + txt(260, 145, 'the protein, or its regulation', 'f-t2 f-mid', 'font-size:20px')) +
    st(1, card(520, 40, 440, 200, 'k5s') + txt(740, 100, 'it sits next to the cause', 'f-tb f-mid') + txt(740, 145, 'inherited together: linkage', 'f-t2 f-mid', 'font-size:20px')) +
    st(2, card(1000, 40, 440, 200, 'k2s') + txt(1220, 100, 'both are inherited', 'f-tb f-mid') + txt(1220, 145, 'genes vertically; so are language,', 'f-t2 f-mid', 'font-size:20px') + txt(1220, 175, 'wealth, schooling, team', 'f-t2 f-mid', 'font-size:20px')) +
    st(3, card(40, 290, 1400, 200, 'f-card') + txt(740, 350, 'red-hair alleles are strongly associated with speaking English', 'f-tb f-mid', 'font-size:28px') +
      txt(740, 400, 'neither causes the other: both pass from parents to kids, in the same places', 'f-t f-mid') + txt(740, 445, 'you\'d find "genes for" chopstick use, or drinking mate, the same way', 'f-t2 f-mid')) +
    st(4, txt(740, 550, 'anything inherited from parents correlates with anything else inherited from parents', 'f-tb f-mid', 'fill:var(--accent-ink)')));

  /* CYP2D6 */
  F.cyp = () => svg(1480, 560,
    st(0, card(320, 30, 840, 120, 'k5s') + txt(740, 80, 'codeine → morphine, by the liver enzyme CYP2D6', 'f-tb f-mid') + txt(740, 120, 'codeine itself does little for pain', 'f-t2 f-mid')) +
    st(1, [['broken allele', 'no relief', 'k2s'], ['typical', 'pain relief', 'k3s'], ['ultra-rapid', 'too much morphine: overdose', 'k2s']].map(([a, b, c], k) =>
      I(k === 1 ? 'woman' : 'man', 190 + k * 470, 190, 60, 135) + card(60 + k * 470, 350, 440, 120, c) + txt(280 + k * 470, 400, a, 'f-tb f-mid') + txt(280 + k * 470, 440, b, 'f-t2 f-mid')).join('')) +
    st(2, txt(740, 525, 'same weight, same age, same dose: different alleles, different outcomes', 'f-t f-mid')));

  /* comparative genomics */
  F.compare = () => {
    const sp = ['macaque', 'mouse', 'chicken', 'zebrafish'];
    const prof = (k) => Array.from({ length: 60 }, (_, i) => { let v = 0.9 - k * 0.15 + 0.08 * Math.sin(i * 0.9 + k); if (i > 18 && i < 26) v = 0.97; if (i > 40 && i < 45) v = 0.15; return Math.max(0.05, Math.min(1, v)); });
    return svg(1480, 600,
      st(0, sp.map((s, k) => txt(200, 120 + k * 110, s, 'f-tb', 'text-anchor:end') + prof(k).map((v, i) => `<rect x="${230 + i * 19}" y="${130 + k * 110 - v * 80}" width="15" height="${v * 80}" class="k3s"/>`).join('')).join('') +
        txt(800, 24, 'how similar each species is to the human genome, along one stretch', 'f-t2 f-mid')) +
      st(1, `<rect x="${230 + 19 * 19 - 4}" y="42" width="${7 * 19 + 4}" height="468" rx="8" style="fill:none;stroke:var(--k1);stroke-width:4"/>` + txt(230 + 22.5 * 19, 540, 'the same even in fish:', 'f-t f-mid') +
        txt(230 + 22.5 * 19, 575, 'barely changing: important', 'f-t2 f-mid')) +
      st(2, `<rect x="${230 + 41 * 19 - 4}" y="42" width="${4 * 19 + 4}" height="468" rx="8" style="fill:none;stroke:var(--k2);stroke-width:4"/>` + txt(230 + 43 * 19, 540, 'human differs from everything:', 'f-t f-mid') +
        txt(230 + 43 * 19, 575, 'changing fast; worth a look', 'f-t2 f-mid')));
  };

  F.stackIcons = () => svg(1480, 330, [['pcr-thermocycler', 'polymerase', 'a hot-spring bacterium'], ['agarose-gel', 'agarose', 'seaweed'], ['e-coli', 'restriction enzymes', 'bacteria']].map(([ic, a, b], k) => card(40 + k * 480, 20, 440, 290) + I(ic, 160 + k * 480, 40, 200, 140) + txt(260 + k * 480, 230, a, 'f-tb f-mid') + txt(260 + k * 480, 272, 'from ' + b, 'f-t2 f-mid')).join(''));
})();
