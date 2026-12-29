/* Lecture 35: sequencing and genomics (chapter 17). Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam06_lec35_transcript.txt); student questions from the end of the
 * lecture 34 file. Pictures after lec_chpt17_biotech.pptx.
 *
 * Corrected on screen (see HANDOFF.md): every Sanger fragment starts at the primer (he said at the start codon); the
 * CYP2D6 example is codeine (warfarin dosing turns on other genes, CYP2C9 and VKORC1; he named both). Off screen: "run
 * it until the dideoxy nucleotides are used up" (the dd:d ratio sets the spread of lengths).
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Reading genomes', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 35 · Chapter 17', text: 'Reading genomes' }]
    },
    {
      id: 'primers', title: 'RT-PCR, and cDNA again', mins: [0.3, 6],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'primers' }]
    },
    {
      id: 'sanger', title: 'Sanger sequencing', mins: [6, 16],
      builds: [{}, { prompt: 'Give me a random number.' }, { prompt: 'All of them in one tube, under a laser: what color?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'sanger' }]
    },
    {
      id: 'stack', title: 'Each step on the last', mins: [16, 18],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'stackIcons' },
        { kind: 'points', box: [60, 120, 1480, 640], noLit: true, lines: [{ t: 'Polymerase from a hot-spring bacterium · agarose from seaweed · restriction enzymes from bacteria', at: 0 },
        { t: 'Sanger added one thing: a dyed nucleotide that stops the copy', at: 0 }] }]
    },
    {
      id: 'assemble', title: 'Whole genomes', mins: [18, 26],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'assemble' }]
    },
    {
      id: 'genomics', title: 'Genomics', mins: [26, 29],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], noLit: true, lines: [{ t: 'Whole genomes, many people: what we care about is the phenotype', sub: 'BMI, height, how fast you clear a drug, risk of addiction', at: 0 },
        { t: 'Most traits: many genes, reused, not one gene each', at: 0 }] }]
    },
    {
      id: 'gwas', title: 'Genome-wide association', mins: [29, 34],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'gwas' }]
    },
    {
      id: 'why', title: 'Why a locus is associated', mins: [34, 42],
      builds: [{ prompt: 'Why might a trait be associated with a locus?' }, {}, {}, { prompt: 'Who has red hair? What language do they speak?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'why' }]
    },
    {
      id: 'cyp', title: 'A useful hit', mins: [42, 45],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'cyp' }]
    },
    {
      id: 'compare', title: 'Comparative genomics', mins: [45, 48],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'compare' }]
    },
    {
      id: 'posttest', title: 'Post-test', mins: [48, 52],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'The same ten questions as the first day', at: 0 },
        { t: 'Extra credit: how many more you get right now', sub: 'wrong answers cost nothing', at: 0 }, { t: 'Friday: CRISPR, GMOs, and your questions', at: 0 }] }]
    }
  ];
  root.LECTURE = { id: 'lec35', short: 'Lecture 35', title: 'Reading genomes', segments };
})(this);
