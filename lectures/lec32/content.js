/* Lecture 32: the segmentation clock, duplicated genes, somatic mutations, and reverse transcriptase (chapters 15-16).
 * Order from the 2026 recording (Courses/transcripts/145/transcripts/raw/2026_exam05_lec32_transcript.txt); the
 * student question cards (2026_exam05_lec32_studentQuestions.txt) feed lecture 33's answers. Pictures after
 * lec_chpt15_newbook.pptx and lec_chpt16.pptx.
 *
 * Corrected on screen (see HANDOFF.md): the zebrafish was taken up by George Streisinger in Oregon (he said Carl Wolpert,
 * Seattle); Xenopus pregnancy tests worked by a female laying eggs after injection with a pregnant woman's urine
 * (hCG), and the rabbit test came first; mammals with other than 7 neck vertebrae are sloths and manatees (he said
 * whales); sperm stem cells keep dividing for life, which is why fathers pass on most new mutations (he said they
 * don't). Simplified: the clock and wavefront are shown as his X/Y sketch, not the named genes (Hes/Her, FGF, RA).
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Clocks, copies, and mutants', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 32 · Chapters 15–16', text: 'Clocks, copies, and mutants' }]
    },
    {
      id: 'plan', title: 'This week', mins: [0.3, 5],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'Today, Wednesday, exam Friday', at: 0 },
        { t: 'Wednesday: your questions, answered', sub: 'keep writing them down', at: 0 }, { t: 'Concepts over details: they\'re what lasts to genetics', at: 0 }] }]
    },
    {
      id: 'models', title: 'Model organisms', mins: [5, 12],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'models' }]
    },
    {
      id: 'clock', title: 'How an embryo counts', mins: [12, 22],
      builds: [{ prompt: 'Can your cells count? How do they know when to stop?' }, {}, { prompt: 'What\'s a process that changes with distance?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'clock' }]
    },
    {
      id: 'vertebrae', title: 'Same genes, different clocks', mins: [22, 27],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'vertebrae' }]
    },
    {
      id: 'review', title: 'Mutations, again', mins: [27, 30],
      builds: [{}],
      items: [{ kind: 'photo', box: [800, 120, 740, 640], img: 'os-13-11-inversion.jpg', diagram: true, credit: 'OpenStax Biology 2e, Fig. 13.11, CC BY 4.0', alt: 'A chromosome A to F, and two inversions of it with a stretch flipped around' },
        { kind: 'points', box: [60, 120, 700, 640], noLit: true, lines: [{ t: 'Silent · missense · nonsense · frameshift', at: 0 },
        { t: 'Inversion: no protein changes, but no crossing over inside it, so its genes travel together', at: 0 }] }]
    },
    {
      id: 'needs', title: 'What a gene needs', mins: [30, 34],
      builds: [{ prompt: 'How does a beta cell make so much insulin? What\'s step one?' }, { prompt: 'Start, a sensible protein, then what?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'needs' }]
    },
    {
      id: 'dup', title: 'Duplication', mins: [34, 39],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'dup' }]
    },
    {
      id: 'somatic', title: 'Somatic mutations', mins: [39, 44],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'somatic' }]
    },
    {
      id: 'germ', title: 'Germline and soma', mins: [44, 46],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'germ' }]
    },
    {
      id: 'retro', title: 'Reverse transcriptase', mins: [46, 51],
      builds: [{}, { prompt: 'No promoter, no enhancer. How could it cheat?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'retro' }]
    }
  ];
  root.LECTURE = { id: 'lec32', short: 'Lecture 32', title: 'Clocks, copies, and mutants', segments };
})(this);
