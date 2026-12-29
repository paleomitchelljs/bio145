/* Lecture 28: copying and fixing DNA (chapter 14). Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam05_lec28_transcript.txt); he skipped most of the chapter's history,
 * so lec_chpt14_newbook.pptx supplies only the repair diagram he waved off (not shown).
 *
 * Corrected or kept off screen (see HANDOFF.md): the first atomic bomb was 1945 (he said '44); a person carries about
 * 60-70 new mutations, not ~140; two unrelated people differ at millions of sites, not ~200; his account of
 * base-excision vs nucleotide-excision repair (kept off; the slide says only that there are many repair systems);
 * "negatively charged oxygens" (reactive oxygen species); a bacterium's chromosome is circular (he said plasmid).
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Copying and fixing DNA', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 28 · Chapter 14', text: 'Copying and fixing DNA' }]
    },
    {
      id: 'logistics', title: 'Where we are', mins: [0.3, 6],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'Exam 4: average about 80, the best yet', at: 0 },
        { t: 'Seven lectures to exam 5: chapters 14, 15, 16', at: 0 }, { t: 'Chapter 14\'s history: do the homework; it won\'t be on the test', at: 0 }] }]
    },
    {
      id: 'ladder', title: 'The ladder', mins: [6, 14],
      builds: [{ prompt: 'What do we remember about how DNA is built?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'ladder' }]
    },
    {
      id: 'replicate', title: 'Making a copy', mins: [14, 22],
      builds: [{ prompt: 'An enzyme that works on a helix. What do we call it?' }, {}, { prompt: 'An enzyme that makes a polymer?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'replicate' }]
    },
    {
      id: 'timeline', title: 'Not long ago', mins: [22, 26],
      builds: [{ prompt: 'When did we figure out DNA was the thing?' }, { prompt: 'When was the atom bomb?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'timeline' }]
    },
    {
      id: 'whichfix', title: 'Which one is wrong?', mins: [26, 33],
      builds: [{ prompt: 'You\'re an enzyme. You found this. What do you do?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'whichfix' }]
    },
    {
      id: 'damage', title: 'What breaks DNA', mins: [33, 39],
      builds: [{}, { prompt: 'Copying is done. What else causes errors?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'damage' }]
    },
    {
      id: 'mutants', title: 'You are a mutant', mins: [39, 42],
      builds: [{ prompt: 'What do we call it when repair fails?' }, {}],
      items: [{ kind: 'fig', box: [60, 440, 1480, 330], fig: 'mutants' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', lines: [{ t: 'A failed repair is a mutation; cancer is one rare outcome', at: 0 },
        { t: 'Every allele began as a mutation', sub: 'you carry dozens that neither parent has, plus theirs, plus your grandparents\'…', at: 1 }] }]
    },
    {
      id: 'kinds', title: 'Kinds of mutation', mins: [42, 48],
      builds: [{ prompt: 'How could you mess up a repair?' }, {}, {}, {}, { prompt: 'Which wrong base is more likely to slip through?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'kinds' }]
    },
    {
      id: 'locked', title: 'S phase locks it in', mins: [48, 51],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'locked' }]
    },
    {
      id: 'next', title: 'Friday', mins: [51, 52],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'ends' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'A bacterium\'s chromosome is a circle; ours are lines', at: 0 },
        { t: 'The ends of a line can\'t be fully copied: telomeres', at: 0 }] }]
    }
  ];
  root.LECTURE = { id: 'lec28', short: 'Lecture 28', title: 'Copying and fixing DNA', segments };
})(this);
