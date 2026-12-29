/* Lecture 36: omics, bioinformatics, and CRISPR (chapter 17). Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam06_lec36_transcript.txt; the recording starts mid-sentence, partway
 * into genomics). Pictures after lec_chpt17_biotech.pptx.
 *
 * Corrected on screen (see HANDOFF.md): CRISPR is "clustered regularly interspaced short palindromic repeats" (he said
 * "interspersed palindromic"); Cas1 and Cas2 paste phage DNA into the array in the bacterial chromosome (he said
 * "bacterial DNA" and "plasmid"); the cell's own repair rejoins the cut, not Cas9; Casgevy patients get chemotherapy, not
 * radiation, to clear the old marrow. Kept off screen: the protein-folding history as he told it (the folding game,
 * Foldit, came from the University of Washington; DeepMind's AlphaFold wasn't trained on it). GMOs and gene drives
 * were skipped for time.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Omics and CRISPR', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 36 · Chapter 17', text: 'Omics and CRISPR' }]
    },
    {
      id: 'dynamic', title: 'What changes', mins: [0.3, 3],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'dynamic' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Your genome is fixed; hunger, pain, stress are changes in which proteins your cells make', at: 0 },
        { t: 'Disease, at some level: cells failing to express the right genes', at: 0 }] }]
    },
    {
      id: 'omics', title: 'The omics', mins: [3, 11],
      builds: none(6),
      items: [{ kind: 'fig', box: FULL, fig: 'omics' }]
    },
    {
      id: 'hard', title: 'Why proteins are hard', mins: [11, 15],
      builds: [{ prompt: 'Why would proteins be harder to even find than transcripts?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'hard' }]
    },
    {
      id: 'reduce', title: 'Bioinformatics', mins: [15, 24],
      builds: [{ prompt: 'How many genes do you have?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'reduce' }]
    },
    {
      id: 'ai', title: 'Losing less', mins: [24, 27],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], noLit: true, lines: [{ t: 'Statistics trades information for simplicity', at: 0 },
        { t: 'Machine learning keeps more: protein structures predicted from sequence, then checked by people', sub: 'once a PhD per protein', at: 0 }] }]
    },
    {
      id: 'array', title: 'CRISPR', mins: [27, 33],
      builds: [{}, { prompt: 'What would you name a cluster of palindromic repeats with DNA between them?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'array' }]
    },
    {
      id: 'immune', title: 'A bacterial immune system', mins: [33, 41],
      builds: [{ prompt: 'Is a virus alive? Can you kill it?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'immune' }]
    },
    {
      id: 'tool', title: 'The tool', mins: [41, 46],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'tool' }]
    },
    {
      id: 'casgevy', title: 'Already in the clinic', mins: [46, 49],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'casgevy' }]
    },
    {
      id: 'end', title: 'Wrapping up', mins: [49, 52],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Course evaluations', at: 0 },
        { t: 'The one-page sheet: things students forget to study', sub: 'not a full study guide: diffusion and osmosis, plasmodesmata…', at: 0 }] }]
    }
  ];
  root.LECTURE = { id: 'lec36', short: 'Lecture 36', title: 'Omics and CRISPR', segments };
})(this);
