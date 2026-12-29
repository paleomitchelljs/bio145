/* Lecture 28 figures: the ladder and its rung widths, helicase and polymerase making two half-old copies, the
 * timeline, which strand to fix, what breaks DNA, mutation kinds, and S phase locking an error in.
 * BioCartoon icons (D.ico). Strands: old = ink green (k3), new = blue (k1). */
(function () {
  'use strict';
  const D = window.Deck, F = D.figs, { svg, st, arrow } = D.chem, I = D.ico;
  const txt = (x, y, s, cls, style) => `<text class="${cls || 'f-t'}" x="${x}" y="${y}"${style ? ` style="${style}"` : ''}>${s}</text>`;
  const card = (x, y, w, h, cls) => `<rect class="${cls || 'f-card'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`;
  const PUR = { A: 1, G: 1 }, PAIR = { A: 'T', T: 'A', C: 'G', G: 'C' };
  const BC = { A: 'var(--k2)', T: 'var(--k6)', C: 'var(--k1)', G: 'var(--k3)' };
  /* a vertical rung: base b on the left strand at x, partner on the right; purines long, pyrimidines short */
  const rung = (x, y, b, p, gap) => { gap = gap || 200; const lb = PUR[b] ? 120 : 80, lp = gap - lb;
    return `<rect x="${x}" y="${y - 14}" width="${lb}" height="28" rx="6" style="fill:${BC[b]};opacity:.85"/>` + txt(x + lb / 2, y + 9, b, 'f-tb f-mid', 'font-size:22px;fill:#fff') +
      (p ? `<rect x="${x + lb}" y="${y - 14}" width="${PUR[p] ? 120 : 80}" height="28" rx="6" style="fill:${BC[p]};opacity:.85"/>` + txt(x + lb + (PUR[p] ? 60 : 40), y + 9, p, 'f-tb f-mid', 'font-size:22px;fill:#fff') : ''); };
  const strand = (x, y1, y2, cls) => `<path class="${cls}" style="stroke-width:10;stroke-linecap:round" d="M${x} ${y1}V${y2}"/>`;

  /* the ladder */
  F.ladder = () => {
    const seq = 'ACCTGA';
    return svg(1480, 600,
      st(0, strand(200, 60, 520, 'k3l') + strand(400, 60, 520, 'k3l') + seq.split('').map((b, k) => rung(200, 100 + k * 76, b, PAIR[b])).join('') +
        txt(200, 560, '5′ → 3′', 'f-t2 f-mid') + txt(400, 560, '3′ ← 5′', 'f-t2 f-mid') + txt(300, 40, 'sugar–phosphate backbones', 'f-t2 f-mid')) +
      st(1, card(520, 60, 900, 170, 'f-accsoft') + txt(970, 110, 'A–T, C–G: one big (purine) + one small (pyrimidine)', 'f-tb f-mid', 'font-size:26px') + txt(970, 160, 'every rung the same width', 'f-t f-mid') +
        txt(970, 200, 'in RNA, U stands in for T', 'f-t2 f-mid')) +
      st(2, strand(720, 290, 560, 'k3l') + `<path class="k3l" style="stroke-width:10;stroke-linecap:round;fill:none" d="M960 290V370Q1000 425 960 480V560"/>` +
        rung(720, 330, 'A', 'T') + rung(720, 425, 'G', 'G', 240) + rung(720, 520, 'C', 'G') + txt(1060, 410, 'two big ones: the rung bulges,', 'f-t') + txt(1060, 450, 'the backbone strains', 'f-t')));
  };

  /* helicase splits, polymerase fills */
  F.replicate = () => {
    const top = 'ACCT';
    const box = (x, y, b, op, stroke) => `<rect x="${x}" y="${y - 14}" width="${PUR[b] ? 120 : 80}" height="28" rx="6" style="fill:${BC[b]};opacity:${op || .85}${stroke ? ';stroke:var(--k1);stroke-width:3' : ''}"/>` +
      txt(x + (PUR[b] ? 60 : 40), y + 9, b, 'f-tb f-mid', 'font-size:22px;fill:#fff');
    /* old strand at x, bases pointing right (dir 1) or left (dir -1); new partner bases and backbone when filled */
    const half = (x, seq, dir, filled) => strand(x, 100, 500, 'k3l') + seq.split('').map((b, k) => { const y = 160 + k * 90, lb = PUR[b] ? 120 : 80, p = PAIR[b], lp = PUR[p] ? 120 : 80;
      return dir > 0 ? box(x, y, b) + (filled ? box(x + lb, y, p, .55, 1) : '') : box(x - lb, y, b) + (filled ? box(x - 200, y, p, .55, 1) : ''); }).join('') +
      (filled ? strand(x + dir * 200, 100, 500, 'k1l') : '');
    const bot = top.split('').map((b) => PAIR[b]).join('');
    return svg(1480, 600,
      st(0, txt(740, 50, 'helicase unwinds the helix; polymerase strings nucleotides onto each old strand', 'f-t f-mid') +
        strand(120, 100, 500, 'k3l') + strand(320, 100, 500, 'k3l') + top.split('').map((b, k) => rung(120, 160 + k * 90, b, bot[k])).join('') + arrow(380, 300, 470, 300)) +
      st(1, half(520, top, 1, false) + half(1000, bot, -1, false) + txt(760, 550, 'old strands, apart', 'f-t2 f-mid'), 2) +
      st(2, half(520, top, 1, true) + half(1000, bot, -1, true) + txt(760, 580, 'new strands in blue', 'f-tb f-mid', 'fill:var(--k1)')) +
      st(3, card(1100, 200, 340, 220, 'f-accsoft') + txt(1270, 260, 'each copy:', 'f-t f-mid') + txt(1270, 305, 'half old,', 'f-tb f-mid') + txt(1270, 350, 'half new', 'f-tb f-mid') + txt(1270, 395, 'semiconservative', 'f-t2 f-mid', 'font-size:20px')));
  };

  /* we've known for a very short time (events in order, not to scale) */
  F.timeline = () => {
    const ev = [[1866, 'Mendel publishes'], [1905, 'Einstein: special relativity'], [1910, 'Morgan: white eye on the X'], [1944, 'Avery: DNA transforms bacteria'],
      [1945, 'first atomic bomb'], [1952, 'Hershey and Chase: DNA, surely'], [1953, 'the double helix']];
    const X = (k) => 160 + k * 193;
    return svg(1480, 500, `<path class="f-ink" style="stroke-width:4" d="M100 250H1400"/>` +
      ev.map(([y, t], k) => { const up = k % 2 === 0, dna = y >= 1944 && y !== 1945;
        return st(k < 3 ? 0 : k < 5 ? 1 : 2, `<circle cx="${X(k)}" cy="250" r="10" style="fill:${dna ? 'var(--accent-ink)' : 'var(--ink-2)'}"/>` + `<path class="f-thin" d="M${X(k)} 250V${up ? 180 : 320}"/>` +
          txt(X(k), up ? 165 : 350, y, 'f-tb f-mid') + txt(X(k), up ? 130 : 385, t, 'f-t2 f-mid', 'font-size:19px')); }).join('') +
      st(3, txt(740, 470, 'we\'ve had the bomb longer than we\'ve known genes are DNA', 'f-tb f-mid', 'fill:var(--accent-ink)')));
  };

  /* which strand is wrong? */
  F.whichfix = () => svg(1480, 560,
    st(0, strand(200, 80, 460, 'k3l') + strand(440, 80, 460, 'k1l') + rung(200, 160, 'C', 'G', 240) + rung(200, 270, 'G', 'G', 240) + rung(200, 380, 'T', 'A', 240) +
      txt(320, 510, 'a G across from a G', 'f-t f-mid')) +
    st(1, txt(900, 120, 'an enzyme has no memory: which G is wrong?', 'f-tb f-mid', 'font-size:28px')) +
    st(2, card(620, 180, 820, 160, 'k3s') + txt(1030, 240, 'the old strand is the template', 'f-tb f-mid') + txt(1030, 290, 'so the error is on the new one: fix that side', 'f-t f-mid')) +
    st(3, txt(1030, 420, 'that\'s what keeping the old strand buys you', 'f-t f-mid') + txt(1030, 460, 'during copying, the easiest errors to fix', 'f-t2 f-mid')));

  /* what breaks DNA */
  F.damage = () => svg(1480, 560,
    st(0, card(40, 60, 340, 280, 'k1s') + txt(210, 120, 'copying', 'f-tb f-mid') + txt(210, 165, 'polymerase favors', 'f-t2 f-mid') + txt(210, 200, 'the right pair,', 'f-t2 f-mid') + txt(210, 235, 'doesn\'t guarantee it', 'f-t2 f-mid')) +
    st(1, card(400, 60, 340, 280, 'k6s') + I('sun', 520, 230, 100, 100) + txt(570, 120, 'radiation', 'f-tb f-mid') + txt(570, 165, 'UV and other energy', 'f-t2 f-mid') + txt(570, 200, 'breaks bonds', 'f-t2 f-mid')) +
    st(2, card(760, 60, 340, 280, 'k2s') + txt(930, 120, 'reactive oxygen', 'f-tb f-mid') + txt(930, 165, 'oxygen species', 'f-t2 f-mid') + txt(930, 200, 'that grab electrons', 'f-t2 f-mid') + txt(930, 235, 'from DNA', 'f-t2 f-mid')) +
    st(3, card(1120, 60, 340, 280, 'f-card') + txt(1290, 120, 'other chemicals', 'f-tb f-mid') + txt(1290, 165, 'a long list', 'f-t2 f-mid')) +
    st(4, card(40, 390, 1420, 140, 'f-accsoft') + txt(750, 445, 'many repair systems; how it broke sets how well it can be fixed', 'f-tb f-mid', 'font-size:28px') +
      txt(750, 490, 'after copying, there\'s no old-vs-new to go by', 'f-t f-mid')));

  /* mutation kinds */
  F.kinds = () => {
    const row = (y, seq, lab, sub, mark) => seq.split('').map((b, k) => `<rect x="${380 + k * 64}" y="${y}" width="56" height="56" rx="8" style="fill:${BC[b]};opacity:${mark && mark.includes(k) ? 1 : 0.45};stroke:${mark && mark.includes(k) ? 'var(--ink)' : 'none'};stroke-width:3"/>` +
      txt(408 + k * 64, y + 38, b, 'f-tb f-mid', 'fill:#fff')).join('') + txt(340, y + 30, lab, 'f-tb', 'text-anchor:end') + txt(340, y + 60, sub, 'f-t2', 'text-anchor:end;font-size:20px');
    return svg(1480, 600,
      st(0, row(30, 'TACCGGAT', 'original', '')) +
      st(1, row(130, 'TACGGAT', 'deletion', 'squished together')) +
      st(2, row(230, 'TACCCGGGAT', 'insertion', 'too much put in', [4, 7])) +
      st(3, txt(1100, 190, 'insertions and deletions:', 'f-t f-mid') + txt(1100, 230, 'frameshifts', 'f-tb f-mid', 'font-size:30px')) +
      st(4, row(330, 'TACTGGAT', 'substitution', 'C → T: transition', [3]) + row(430, 'TACAGGAT', '', 'C → A: transversion', [3])) +
      st(5, card(1000, 330, 450, 160, 'f-accsoft') + txt(1225, 380, 'small for small, big for big:', 'f-t f-mid') + txt(1225, 420, 'the rung still fits', 'f-tb f-mid') + txt(1225, 460, 'transitions slip through more', 'f-t2 f-mid')));
  };

  /* S phase locks it in */
  F.locked = () => svg(1480, 520,
    st(0, strand(140, 80, 380, 'k3l') + strand(380, 80, 380, 'k3l') + rung(140, 160, 'T', 'A', 240) + rung(140, 240, 'T', 'G', 240) + rung(140, 320, 'C', 'G', 240) + txt(260, 430, 'a mismatch nobody caught', 'f-t f-mid')) +
    st(1, arrow(440, 230, 560, 140) + arrow(440, 230, 560, 340) + txt(620, 100, 'T strand copies to T–A', 'f-t') + txt(620, 140, 'a clean pair', 'f-t2') + txt(620, 320, 'G strand copies to C–G', 'f-t') + txt(620, 360, 'a clean pair', 'f-t2')) +
    st(2, card(1000, 140, 440, 220, 'f-accsoft') + txt(1220, 200, 'nothing left to catch', 'f-tb f-mid') + txt(1220, 250, 'two daughter cells,', 'f-t f-mid') + txt(1220, 290, 'two different sequences', 'f-t f-mid') +
      txt(1220, 335, 'the error is now a variant', 'f-t2 f-mid')));

  /* every generation adds its own */
  F.mutants = () => {
    const p = (x, ic, n, lab) => { let s = ''; for (let k = 0; k < n; k++) s += `<circle class="${k < n - 4 ? 'k1' : 'k2'}" cx="${x + 130 + (k % 6) * 26}" cy="${60 + Math.floor(k / 6) * 28}" r="9"/>`; return I(ic, x, 20, 110, 220) + s + txt(x + 90, 290, lab, 'f-t f-mid'); };
    return svg(1480, 320, st(1, p(80, 'woman', 6, 'grandparent') + arrow(400, 130, 520, 130) + p(560, 'man', 13, 'parent') + arrow(880, 130, 1000, 130) + p(1040, 'child', 20, 'you') + txt(1300, 190, 'new in you', 'f-t2 f-mid', 'fill:var(--k2)') + txt(1300, 222, 'handed down', 'f-t2 f-mid', 'fill:var(--k1)')));
  };

  F.ends = () => svg(1480, 330, `<circle cx="280" cy="150" r="110" style="fill:none;stroke:var(--k3);stroke-width:14"/>` + txt(280, 160, 'no ends', 'f-t f-mid') + txt(280, 312, 'a bacterium', 'f-t f-mid') +
    `<rect x="620" y="140" width="700" height="22" rx="4" style="fill:var(--k1)"/><rect x="560" y="140" width="70" height="22" style="fill:var(--k2)"/><rect x="1310" y="140" width="70" height="22" style="fill:var(--k2)"/>` + txt(595, 115, 'telomere', 'f-t f-mid', 'fill:var(--k2)') + txt(1345, 115, 'telomere', 'f-t f-mid', 'fill:var(--k2)') + txt(970, 312, 'one of our chromosomes: two ends', 'f-t f-mid'));
})();
