/* Lecture 18: the light reactions. Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam03_lec18_transcript.txt); pictures after lec_chpt08.pptx slides 5-29.
 * He stopped at the photosystems' electron bookkeeping; lecture 19 picks up with cyclic flow and chemiosmosis.
 *
 * Kept off the screen (see HANDOFF.md): the two peaks he called "PR and PFR" belong to phytochrome, a different pigment,
 * not chlorophyll; and ATP is not made at each handoff in the chain but by ATP synthase, from the proton gradient the
 * cytochrome complex builds.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Light reactions', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 18 · Chapter 8', text: 'Light reactions' }]
    },
    {
      id: 'logistics', title: 'Before we start', mins: [0.3, 1.5],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'Photosynthesis today and Friday', sub: 'last year\'s recordings are on Moodle', at: 0 }, { t: 'Friday: bring questions for the exam', at: 0 }] }]
    },
    {
      id: 'uv', title: 'What light can do', mins: [1.5, 4],
      builds: [{}, {}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'uv' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', lines: [{ t: 'X-rays, UV: enough energy to break bonds', sub: 'broken DNA gets repaired, and repairs make mistakes: mutations', at: 0 },
        { t: 'Visible light: not enough to break bonds, enough to excite electrons', at: 1 }] }]
    },
    {
      id: 'excite', title: 'Stealing an excited electron', mins: [4, 10],
      builds: [{}, {}, { prompt: 'Gaining an electron is called what?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'excite' }]
    },
    {
      id: 'absorb', title: 'Red and blue, not green', mins: [10, 13],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'absorb' }]
    },
    {
      id: 'leaf', title: 'Anatomy of a leaf', mins: [13, 18],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'leaf' }]
    },
    {
      id: 'chloroplast', title: 'The chloroplast', mins: [18, 22],
      builds: [{}, {}],
      items: [
        { kind: 'photo', box: [60, 110, 700, 600], img: 'os-4-17-chloroplast.jpg', diagram: true, credit: 'OpenStax Biology 2e, Fig. 4.17, CC BY 4.0', alt: 'A chloroplast: outer and inner membranes, stroma, thylakoids stacked into grana' },
        { kind: 'points', box: [800, 130, 740, 600], lines: [{ t: 'Endosymbiotic, like the mitochondrion', sub: 'plant cells have both', at: 0 }, { t: 'A double membrane', at: 0 },
          { t: 'Thylakoids, stacked into grana (one granum)', sub: 'the stroma is the fluid around them', at: 1 }] }
      ]
    },
    {
      id: 'nest', title: 'Leaf to magnesium', mins: [22, 26],
      builds: none(7),
      items: [{ kind: 'fig', box: FULL, fig: 'nest' }]
    },
    {
      id: 'chlorophyll', title: 'Chlorophyll', mins: [26, 29],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'chlorophyll' }]
    },
    {
      id: 'ab', title: 'Chlorophyll a and b', mins: [29, 30.5],
      builds: [{}, {}, {}, { prompt: 'Red and blue mixed make what?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'absorb', opts: { purple: true } }]
    },
    {
      id: 'overview', title: 'Photosynthesis', mins: [30.5, 36],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'overview' }]
    },
    {
      id: 'engelmann', title: 'Old-school experimental biology', mins: [36, 39],
      builds: [{}, {}, {}, { prompt: 'Where did the bacteria gather?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'engelmann' }]
    },
    {
      id: 'lightrx', title: 'The light reactions', mins: [39, 44],
      builds: [{}, {}, {}, { prompt: 'Does the plant have to store all that as glucose?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'lightRx' }]
    },
    {
      id: 'storage', title: 'Glucose is the savings', mins: [44, 45.5],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'storage' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'ATP gets spent right away, in the leaf', at: 0 },
        { t: 'Glucose: what\'s left over, stored and shipped', sub: 'for night, and for cells that don\'t photosynthesize; strung into starch', at: 0 }] }]
    },
    {
      id: 'photosystems', title: 'Photosystems I and II', mins: [45.5, 50],
      builds: [{}, {}, {}, { prompt: 'No water: what happens?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'photosystems' }]
    }
  ];
  root.LECTURE = { id: 'lec18', short: 'Lecture 18', title: 'Light reactions', segments };
})(this);
