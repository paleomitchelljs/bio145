/* Lecture 16: the citric acid cycle, the electron transport chain, efficiency and heat. Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam03_lec16_transcript.txt); pictures after lec_chpt07.pptx slides
 * 13-22. Lecture 17 picks up at slide 23 (other fuels).
 *
 * Corrected on screen (see HANDOFF.md): the chain pumps protons out of the matrix into the space between the
 * membranes, and they flow back into the matrix through ATP synthase (he described them packed into the matrix). His
 * ATP tally (3 per NADH, "basically the same" for FADH2) is shown with the PowerPoint's numbers: up to 3 per NADH, up
 * to 2 per FADH2, 38 at most.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'The cycle and the chain', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 16 · Chapter 7', text: 'The cycle and the chain' }]
    },
    {
      id: 'logistics', title: 'Before we start', mins: [0.3, 2],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'This exam is usually the hardest of the semester', sub: 'lots of steps and long names: study more than last time', at: 0 },
        { t: 'Office hours, SI, write your own questions', at: 0 }] }]
    },
    {
      id: 'recap', title: 'Where we left off', mins: [2, 5],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'recap' }]
    },
    {
      id: 'cycle', title: 'The citric acid cycle', mins: [5, 15],
      builds: none(5),
      items: [{ kind: 'fig', box: FULL, fig: 'cycle' }]
    },
    {
      id: 'sofar', title: 'Glucose is gone', mins: [15, 18],
      builds: [{ prompt: 'How many carbons have we gotten rid of?' }, {}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'sofar' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', lines: [{ t: '2 CO₂ (acetyl CoA) + 4 CO₂ (cycle) = 6', at: 0 }, { t: 'So far: 4 ATP · 10 NADH · 2 FADH₂', at: 1 }] }]
    },
    {
      id: 'breath', title: 'Where the carbon goes', mins: [18, 20],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'breath' }]
    },
    {
      id: 'sell', title: 'Selling the cakes', mins: [20, 24],
      builds: [{ prompt: 'What is money for the cell?' }, {}, {}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'sell' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', lines: [{ t: 'NADH and FADH₂: the cakes', sub: 'worth a lot, but not spendable', at: 0 },
        { t: 'The electron transport chain: where they\'re sold for ATP', at: 1 }, { t: 'On the inner membrane of the mitochondrion', at: 2 }] }]
    },
    {
      id: 'bucket', title: 'Down slowly', mins: [24, 28],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'bucket' }]
    },
    {
      id: 'chain', title: 'The electron transport chain', mins: [28, 38],
      builds: [{}, { prompt: 'H⁺ is small but strongly charged. Can it get back through the membrane?' }, { prompt: 'Hydrogens onto oxygen: what do you get?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'chain' }]
    },
    {
      id: 'water', title: 'Metabolic water', mins: [38, 39],
      builds: [{}],
      items: [{ kind: 'photo', box: [400, 120, 800, 560], img: 'bc/kangaroo-rat.svg', credit: 'Dipodomys merriami: PhyloPic (via BioCartoon), CC0', alt: 'A kangaroo rat silhouette', mono: true },
        { kind: 'points', box: [60, 690, 1480, 80], noLit: true, lines: [{ t: 'a desert rodent that never drinks: the water from burning its food is enough', at: 0 }] }]
    },
    {
      id: 'tally', title: 'The count', mins: [39, 44],
      builds: [{}, { prompt: 'How many ATP from the NADH alone?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'tally' }]
    },
    {
      id: 'activity', title: 'Activity', mins: [44, 45],
      builds: [{}, {}],
      items: [{ kind: 'vote', box: [200, 140, 1200, 560], id: 'mostatp', q: 'Which of the four steps of aerobic respiration makes the most ATP?', opts: ['Glycolysis', 'Acetyl CoA', 'Citric acid cycle', 'Electron transfer chain'], ans: 3,
        why: 'The chain: the first three mostly make NADH and FADH₂ for it.' }]
    },
    {
      id: 'heat', title: 'Heat on purpose', mins: [45, 50],
      builds: [{}, { prompt: 'Look at this plant. What is it doing?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'heat' }]
    }
  ];
  root.LECTURE = { id: 'lec16', short: 'Lecture 16', title: 'The cycle and the chain', segments };
})(this);
