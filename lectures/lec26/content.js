/* Lecture 26: from genotype to phenotype (chapter 12). Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam04_lec26_transcript.txt); pictures after lec_chpt12_newbook.pptx.
 *
 * Corrected on screen (see HANDOFF.md): Labrador B is black (b brown), not dark and light brown; ABO tags are sugars
 * added by enzymes, and transfusion reactions run through antibodies the receiver already has, not T cells culled in
 * the thymus (the screen keeps only "attacks tags your cells don't carry"); the hand-heart gene is TBX5 (he said 5,
 * then 4); his two-tall-parents example used homozygous parents, whose kids can't vary, so the figure makes them
 * heterozygous at some loci; the heterozygosity percentages he gave didn't agree with each other, so none are shown.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Genotype to phenotype', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 26 · Chapter 12', text: 'Genotype to phenotype' }]
    },
    {
      id: 'logistics', title: 'Before we start', mins: [0.3, 3],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'Advising week: talk to an advisor in your major', at: 0 },
        { t: 'Exam Monday: chapters 10–12 (chapter 13 is folded in)', at: 0 }] }]
    },
    {
      id: 'hetmap', title: 'Heterozygous almost everywhere', mins: [3, 10],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'hetmap' }]
    },
    {
      id: 'phenotype', title: 'Phenotype', mins: [10, 12],
      builds: [{ prompt: 'Anyone dye their hair? What\'s your hair phenotype?' }],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'phenotype' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Phenotype: anything you can observe about an organism', sub: 'dyed hair, a lost leg: still phenotype, just not inherited', at: 0 },
        { t: 'Genotype: the alleles it carries', at: 0 }] }]
    },
    {
      id: 'plastic', title: 'Plasticity', mins: [12, 20],
      builds: [{}, { prompt: 'Baby LeBron, raised in a box on white rice, plays me at 37. Who wins?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'plastic' }]
    },
    {
      id: 'incomplete', title: 'Incomplete dominance', mins: [20, 24],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'incomplete' }]
    },
    {
      id: 'abo', title: 'Codominance: blood types', mins: [24, 32],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'abo' }]
    },
    {
      id: 'infer', title: 'What the phenotype tells you', mins: [32, 34],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'infer' }]
    },
    {
      id: 'epistasis', title: 'Epistasis', mins: [34, 38],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'A phenotype comes from many genes\' proteins acting together', at: 0 },
        { t: 'Every trait is epistatic at some level: no trait without a body', at: 0 }] }]
    },
    {
      id: 'labs', title: 'Labrador coats', mins: [38, 44],
      builds: [{}, {}, { prompt: 'A yellow lab: what do you know about its pigment gene?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'labs' }]
    },
    {
      id: 'pleio', title: 'Pleiotropy', mins: [44, 46],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'pleio' }]
    },
    {
      id: 'poly', title: 'Polygenic', mins: [46, 50],
      builds: [{ prompt: 'Name a protein that matters for height.' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'poly' }]
    },
    {
      id: 'next', title: 'All at once', mins: [50, 51],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Plasticity, dominance, epistasis, pleiotropy, polygeny: all at once, in every trait', at: 0 },
        { t: 'Next: Thomas Hunt Morgan', at: 0 }] }]
    }
  ];
  root.LECTURE = { id: 'lec26', short: 'Lecture 26', title: 'Genotype to phenotype', segments };
})(this);
