/* Lecture 19: cyclic flow, chemiosmosis, the Calvin cycle, angiosperms, photorespiration, C4 and CAM. Order from the
 * 2026 recording (Courses/transcripts/145/transcripts/raw/2026_exam03_lec19_transcript.txt); pictures after
 * lec_chpt08.pptx slides 28-62. The carbon-isotope slides (63-66) and the closing comparison (67-69) weren't reached.
 *
 * Kept off the screen (see HANDOFF.md): "CO₂ crashed 100 million years ago and never recovered" (CO₂ was high again
 * around 50 million years ago; the long decline has several causes); "RuBisCO in ancient rocks marks the start of
 * complex life". The screen keeps the PowerPoint's points: the biodiversity flip ~100 Ma and denser leaf veins.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const X = (n) => Array.from({ length: n }, () => ({ extra: true }));
  const segments = [
    {
      id: 'title', title: 'The Calvin cycle and beyond', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 19 · Chapter 8', text: 'The Calvin cycle and beyond' }]
    },
    {
      id: 'logistics', title: 'Before we start', mins: [0.3, 3],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'Exam 3 on Monday', at: 0 },
        { t: 'Review sheets: six versions, each on different topics', sub: 'to see them all, study with other people. Hand in one.', at: 0 }] }]
    },
    {
      id: 'lift', title: 'The two photosystems, again', mins: [3, 8],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'lift' }]
    },
    {
      id: 'cyclic', title: 'Noncyclic and cyclic', mins: [8, 12],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'cyclic' }]
    },
    {
      id: 'thylakoid', title: 'ATP from the gradient', mins: [12, 16],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'thylakoid' }]
    },
    {
      id: 'cost', title: 'The light-independent reactions', mins: [16, 20],
      builds: [{}, { prompt: 'How many ATP do we get back burning a glucose?' }, { prompt: 'Does losing that energy matter to the plant?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'cost' }]
    },
    {
      id: 'phases', title: 'Three phases', mins: [20, 22],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'phases' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Fix: bring CO₂ in', sub: 'RuBP: 5 carbons, 2 phosphates · RuBisCO: the enzyme that sticks CO₂ on', at: 0 },
        { t: 'Reduce: spend energy to change the carbon', at: 0 }, { t: 'Regenerate: spend energy to reset', at: 0 }] }]
    },
    {
      id: 'oxygen', title: 'Why there is oxygen to breathe', mins: [22, 25],
      builds: [{ prompt: 'Leave iron out in the room. What happens?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'oxygen' }]
    },
    {
      id: 'calvin', title: 'The Calvin cycle, by carbons', mins: [25, 32],
      builds: [{}, {}, {}, { prompt: '36 carbons, 6 taken out: how many left? How many to start again?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'calvin' }]
    },
    {
      id: 'starch', title: 'Stored as starch', mins: [32, 33],
      builds: [{ prompt: 'Two glucoses linked: what reaction?' }],
      items: [{ kind: 'fig', box: [60, 330, 1480, 300], fig: 'starch' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Glucose after glucose, joined by dehydration', sub: 'amylose (starch) in plants; glycogen in animals', at: 0 }] }]
    },
    {
      id: 'angio', title: '100 million years ago, the world changed', mins: [33, 43],
      builds: [{}, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'angio' }]
    },
    {
      id: 'photoresp', title: 'Photorespiration', mins: [43, 47],
      builds: none(5),
      items: [{ kind: 'fig', box: FULL, fig: 'photoresp' }]
    },
    {
      id: 'c4cam', title: 'C4 and CAM', mins: [47, 50],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'c4cam' }]
    },
    {
      id: 'x-isotopes', title: 'Extra: you are what you eat', extra: true, mins: [50, 51],
      builds: X(1),
      items: [{ kind: 'points', box: [60, 120, 1480, 640], noLit: true, lines: [
        { t: 'Photosynthesis prefers carbon-12 to carbon-13; C3 plants more than C4', sub: 'slides 63-64', at: 0 },
        { t: 'Animals carry their food\'s ratio: you can read a diet from bones and teeth', sub: 'slide 65; the activity on slide 66 asks what it says about the human lineage', at: 0 },
        { t: 'Aerobic respiration co-evolved with photosynthesis', sub: 'slides 67-69', at: 0 }] }]
    }
  ];
  root.LECTURE = { id: 'lec19', short: 'Lecture 19', title: 'The Calvin cycle and beyond', segments };
})(this);
