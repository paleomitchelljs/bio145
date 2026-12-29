/* Lecture 25: Mendel's crosses and what dominance is (chapter 12). Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam04_lec25_transcript.txt); pictures after lec_chpt12_newbook.pptx.
 * Mendel's counts are OpenStax Biology 2e Table 12.1 (Mendel's own).
 *
 * Corrected on screen (see HANDOFF.md): the clean back-cross results (all purple; 1:1) come from crossing the F1 back
 * to each parent (he attributed them to F2 plants); the English pea breeder was Thomas Andrew Knight.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Mendel\'s crosses', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 25 · Chapter 12', text: 'Mendel\'s crosses' }]
    },
    {
      id: 'logistics', title: 'Before we start', mins: [0.3, 1.5],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'Registration is next week: see your advisor this week', at: 0 }] }]
    },
    {
      id: 'luck', title: 'Mendel got lucky', mins: [1.5, 6],
      builds: [{}, {}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'luck' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', lines: [{ t: 'Nobody knew how inheritance worked: blending was the guess', at: 0 },
        { t: 'His traits happened to be one locus each, simply dominant, and far apart', sub: 'most traits are none of those', at: 1 }] }]
    },
    {
      id: 'truebreed', title: 'True-breeding lines', mins: [6, 10],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'truebreed' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Bred with itself, always the same', sub: 'farmers knew some lines did this and some didn\'t; nobody knew why', at: 0 },
        { t: 'Mendel\'s question: can I make non-true-breeding plants from true-breeding ones? How often?', at: 0 }] }]
    },
    {
      id: 'crosses', title: 'The crosses', mins: [10, 18],
      builds: [{}, { prompt: 'True-breeding purple × true-breeding white: what do the kids look like?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'crosses' }]
    },
    {
      id: 'back', title: 'Back crosses', mins: [18, 20],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'back' }]
    },
    {
      id: 'data', title: 'His numbers', mins: [20, 22],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'data' }]
    },
    {
      id: 'paint', title: 'What dominance is', mins: [22, 28],
      builds: [{}, {}, { prompt: 'Purple paint plus nothing: what color?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'paint' }]
    },
    {
      id: 'dose', title: 'Dose, and poison', mins: [28, 33],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'dose' }]
    },
    {
      id: 'inferences', title: 'What Mendel inferred', mins: [33, 37],
      builds: [{}, {}, {}],
      items: [{ kind: 'fig', box: [60, 400, 1480, 370], fig: 'factors' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', lines: [{ t: 'Each parent has two "factors" for a trait', at: 0 }, { t: 'They need not count equally', at: 1 },
        { t: 'Each parent passes one, at random', sub: 'meiosis, worked out from flower ratios, before anyone saw a chromosome', at: 2 }] }]
    },
    {
      id: 'laws', title: 'The laws, ranked', mins: [37, 41],
      builds: none(3),
      items: [{ kind: 'points', box: [60, 120, 1480, 640], lines: [{ t: 'Segregation: you pass on one of your two copies', sub: 'nearly always holds (exceptions: meiotic drive, non-diploids)', at: 0 },
        { t: 'Independent assortment: which copy of one gene says nothing about another', sub: 'usually holds; we\'ll break it with linkage', at: 1 },
        { t: 'Dominance: copies may not count equally', sub: 'holds for the traits picked to show it. A property of the phenotype.', at: 2 }] }]
    },
    {
      id: 'mc1r', title: 'One gene, two bodies', mins: [41, 44],
      builds: [{ prompt: 'I put my MC1R in a test tube. What color is the tube\'s hair?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'mc1r' }]
    },
    {
      id: 'alleles', title: 'Alleles', mins: [44, 47],
      builds: [{}, { prompt: 'How many ways can you break a protein?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'alleles' }]
    },
    {
      id: 'zygous', title: 'Homozygous, heterozygous', mins: [47, 50],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'zygous' }]
    }
  ];
  root.LECTURE = { id: 'lec25', short: 'Lecture 25', title: 'Mendel\'s crosses', segments };
})(this);
