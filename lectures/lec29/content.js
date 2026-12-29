/* Lecture 29: the rest of replication, what mutations do, and the start of gene expression (chapters 14-15). Order
 * from the 2026 recording (Courses/transcripts/145/transcripts/raw/2026_exam05_lec29_transcript.txt); pictures after
 * lec_chpt14_newbook.pptx (fork, telomeres, comparison table) and lec_chpt15_newbook.pptx (central dogma, codon chart).
 *
 * Corrected on screen (see HANDOFF.md): topoisomerase relieves the twisting ahead of the fork by cutting and rejoining
 * (he said it holds the DNA open in the same shape); 20 amino acids (he said 23) and 64 codons; UUA is leucine (he read
 * it as F); a person's telomere length tracks age only loosely (he said "pretty high accuracy"; kept off screen).
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'From copying to recipes', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 29 · Chapters 14–15', text: 'From copying to recipes' }]
    },
    {
      id: 'fork', title: 'The fork', mins: [0.3, 9],
      builds: [{}, {}, {}, {}, { prompt: 'Topo: shape. Iso: same. What does topoisomerase do?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'fork' }]
    },
    {
      id: 'telomere', title: 'Telomeres', mins: [9, 14],
      builds: [{}, { prompt: 'As your cells divide, what happens to their DNA?' }, { prompt: 'Reinvent copying, or pad the ends: which happened?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'telomere' }]
    },
    {
      id: 'circleline', title: 'Circle and line', mins: [14, 18],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'circleline' }]
    },
    {
      id: 'repair', title: 'Repair, again', mins: [18, 21],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 380, 1480, 390], fig: 'mismatch' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Many ways to break DNA, many ways to repair it; not all repairs are equal', at: 0 },
        { t: 'Copy a mismatch and it isn\'t a mismatch anymore', at: 0 }] }]
    },
    {
      id: 'effects', title: 'What a substitution does', mins: [21, 26],
      builds: none(5),
      items: [{ kind: 'fig', box: FULL, fig: 'effects' }]
    },
    {
      id: 'frameshift', title: 'Frameshift', mins: [26, 31],
      builds: [{ prompt: 'Insert or delete? Pick a number, 1 to 6.' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'frameshift' }]
    },
    {
      id: 'recipe', title: 'Gene expression', mins: [31, 36],
      builds: [{}, { prompt: 'At Thanksgiving, do you care about the recipe or the food?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'recipe' }]
    },
    {
      id: 'dogma', title: 'The central dogma', mins: [36, 43],
      builds: [{}, {}, { prompt: 'One mutation changes which amino acid a tRNA carries. What happens to you?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'dogma' }]
    },
    {
      id: 'universal', title: 'One language', mins: [43, 46],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 480, 1480, 290], fig: 'universal' },
        { kind: 'points', box: [60, 120, 1480, 640], noLit: true, lines: [{ t: 'Jellyfish DNA works in E. coli: same codons, same amino acids', at: 0 },
        { t: 'RNA shows up everywhere: DNA is long-term storage', at: 0 },
        { t: 'A eukaryote\'s gene has extra material between the codons that a bacterium can\'t read; the codons themselves translate fine', at: 0 }] }]
    },
    {
      id: 'readcode', title: 'Reading the code', mins: [46, 50],
      builds: [{}, { prompt: 'Write out a DNA strand. What\'s the mRNA?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'readcode' }]
    }
  ];
  root.LECTURE = { id: 'lec29', short: 'Lecture 29', title: 'From copying to recipes', segments };
})(this);
