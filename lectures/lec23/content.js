/* Lecture 23: why sex, what a sex is, and meiosis (chapter 11). Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam04_lec23_transcript.txt); pictures after lec_chpt11_newbook.pptx
 * slides 1-19. He stopped at crossing over; lecture 24 picks up the rest of meiosis.
 *
 * Corrected or kept off screen (see HANDOFF.md): a fern's life cycle is alternation of generations (he said
 * "haplodiploidy", which is the bee system); "more bacterial cells than human cells in you" (recent estimates: about
 * equal). No names of colleagues on screen (the axolotl research).
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Why sex, and meiosis', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 23 · Chapter 11', text: 'Why sex, and meiosis' }]
    },
    {
      id: 'recap', title: 'Chapter 10 in a minute', mins: [0.3, 5],
      builds: [{}, { prompt: 'Shut off the M-checkpoint cyclin: copy DNA? Copy the nucleus? Divide?' }],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], lines: [{ t: 'G1 → S → G2 → M; cyclins + CDKs clear each checkpoint', at: 0 },
        { t: 'Silence the M-checkpoint cyclin (wrap its gene on histones): nuclei copy, the cell never splits', sub: 'multinucleate muscle', at: 1 }] }]
    },
    {
      id: 'regrow', title: 'Knowing what to become', mins: [5, 10],
      builds: [{}, { prompt: 'Cells at the back: what do they have to know?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'regrow' }]
    },
    {
      id: 'asexual', title: 'Asexual reproduction', mins: [10, 14],
      builds: [{ prompt: 'If you made it to M phase, what does that say about your genes?' }, {}],
      items: [{ kind: 'points', box: [60, 120, 820, 640], cls: 'big', lines: [{ t: 'Copies of a parent that worked here', at: 0 }, { t: 'If it isn\'t broke, don\'t fix it', sub: 'most changes make things worse', at: 1 }] },
        { kind: 'photo', box: [920, 120, 560, 560], img: 'bc/hydra.svg', mono: true, credit: 'Hydra viridissima: PhyloPic (via BioCartoon), CC0', alt: 'A hydra silhouette' }]
    },
    {
      id: 'cost', title: 'Sex is expensive', mins: [14, 19],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'cost' }]
    },
    {
      id: 'clutch', title: 'Costs and benefits shift', mins: [19, 22],
      builds: [{ prompt: 'Which lizards should squeeze in a fourth clutch?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'clutch' }]
    },
    {
      id: 'why', title: 'Why bother?', mins: [22, 27],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'why' }]
    },
    {
      id: 'gametes', title: 'Gametes and zygotes', mins: [27, 32],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'gametes' }]
    },
    {
      id: 'chain', title: 'Never not alive', mins: [32, 34],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'chain' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Sperm and egg are alive; so was each cell before them', at: 0 },
        { t: 'Every cell in you traces back, cell to cell, to the origin of life', sub: 'common ancestry with a raccoon: one cell, long ago, that divided', at: 0 }] }]
    },
    {
      id: 'gamy', title: 'What is a sex?', mins: [34, 39],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'gamy' }]
    },
    {
      id: 'fern', title: 'Not every body is a genome', mins: [39, 43],
      builds: [{}, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'fern' }]
    },
    {
      id: 'odd', title: 'Odder still', mins: [43, 44],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], noLit: true, lines: [{ t: 'Anglerfish: males fuse into a female\'s body for good', at: 0 },
        { t: 'Mayflies: a year growing, a day mating, then dead', at: 0 }, { t: 'Fungi: mating types, not sexes', at: 0 }] }]
    },
    {
      id: 'count', title: 'Meiosis: two divisions, one copy', mins: [44, 48],
      builds: none(5),
      items: [{ kind: 'fig', box: FULL, fig: 'count' }]
    },
    {
      id: 'cross', title: 'Crossing over', mins: [48, 50],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'cross' }]
    }
  ];
  root.LECTURE = { id: 'lec23', short: 'Lecture 23', title: 'Why sex, and meiosis', segments };
})(this);
