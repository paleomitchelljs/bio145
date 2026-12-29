/* Lecture 27: Morgan's flies (chapter 13, with chapter 12's crosses). Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam04_lec27_transcript.txt). Morgan's linkage counts and the b-cn-vg
 * map are the textbook's (Campbell Biology, Figs. 15.9-15.11).
 *
 * Corrected on screen (see HANDOFF.md): Drosophila males are XY (he said X0; sex is set by the number of X's, and the
 * Y carries little); a heterozygote crossed with a recessive gives half recessive kids, not a quarter; one map unit is
 * 1% recombination (he called 1 in 6 "a Morgan"); recombination distance tracks base pairs only roughly (hot and cold
 * spots); CDKs are cyclin-dependent kinases that phosphorylate targets (he said "independent" and "break"); a broken
 * brake is a tumor suppressor, not an oncogene. Kept off screen: the "ken and barbie" and "kenny" gene-name stories.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Morgan\'s flies', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 27 · Chapters 12–13', text: 'Morgan\'s flies' }]
    },
    {
      id: 'logistics', title: 'For Monday', mins: [0.3, 4],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'Exam: chapters 10–12', sub: 'mitosis and meiosis are a big chunk: phases, kinetochores, chromatids, cyclins and CDKs', at: 0 },
        { t: 'Turn in: five exam questions you wrote', sub: 'hard ones, on mitosis and meiosis, not more inheritance problems', at: 0 }] }]
    },
    {
      id: 'morgan', title: 'Thomas Hunt Morgan', mins: [4, 8],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'morgan' }]
    },
    {
      id: 'naming', title: 'Name it for what\'s wrong', mins: [8, 15],
      builds: [{}, {}, {}, { prompt: 'A fly with no wings. What do you call it?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'naming' }]
    },
    {
      id: 'breeding', title: 'Then the hard part', mins: [15, 17],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'breeding' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'One odd fly: one gene or two? Dominant? Heterozygous?', at: 0 },
        { t: 'Cross it with unrelated flies, then cross the hybrids, and count', at: 0 }] }]
    },
    {
      id: 'xlinked', title: 'White eye', mins: [17, 24],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'xlinked' }]
    },
    {
      id: 'mono', title: 'One trait, the math', mins: [24, 27],
      builds: [{ prompt: 'What\'s the chance this parent passes on r?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'mono' }]
    },
    {
      id: 'testcross', title: 'The test cross', mins: [27, 31],
      builds: [{ prompt: 'What are the three F2 genotypes?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'testcross' }]
    },
    {
      id: 'dihybrid', title: 'Two traits', mins: [31, 37],
      builds: [{ prompt: 'What four gametes can a BbVv fly make?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'dihybrid' }]
    },
    {
      id: 'linked', title: 'Morgan\'s counts', mins: [37, 42],
      builds: [{}, { prompt: 'Why can\'t this fly make all four gametes equally?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'linked' }]
    },
    {
      id: 'map', title: 'Mapping', mins: [42, 47],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'map' }]
    },
    {
      id: 'cm', title: 'Why centimorgans', mins: [47, 49],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 440, 1480, 330], fig: 'cm' },
        { kind: 'points', box: [60, 120, 1480, 640], noLit: true, lines: [{ t: 'They measure what matters for inheritance: how often genes get split up', at: 0 },
        { t: 'Base pairs don\'t: recombination has hot spots and cold spots', at: 0 }, { t: '50 cM means the same thing in a fly and in you', at: 0 }] }]
    },
    {
      id: 'cdk', title: 'From questions: checkpoints', mins: [49, 52],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'cdk' }]
    }
  ];
  root.LECTURE = { id: 'lec27', short: 'Lecture 27', title: 'Morgan\'s flies', segments };
})(this);
