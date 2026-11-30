/* Lecture 15: drugs that hit enzymes, then the start of aerobic respiration. Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam03_lec15_transcript.txt); pictures after lec_chpt06.pptx slides
 * 30-33 and lec_chpt07.pptx slides 1-13. He ended a minute into the citric acid cycle; lecture 16 picks it up.
 *
 * Corrected on screen (see HANDOFF.md): angiotensin I does not lower blood pressure (ACE inhibitors work by making less
 * angiotensin II); PFK is activated by AMP, not cAMP, and insulin does not work through cAMP; Ozempic (semaglutide) is
 * a GLP-1 drug descended from the Gila monster's exendin-4, not the venom itself.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Drugs, and starting respiration', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 15 · Chapters 6–7', text: 'Drugs, and starting respiration' }]
    },
    {
      id: 'cyanide', title: 'Breaking an enzyme', mins: [0.3, 4],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'cyanide' }]
    },
    {
      id: 'drugs', title: 'Medicine is control of enzymes', mins: [4, 12],
      builds: [{}, { prompt: 'Vessels less dilated: more blood through them, or less?' }, {}, { prompt: 'Who here likes grapefruit juice?' }, { prompt: 'What do you know about Gila monsters?' }, {}],
      items: [{ kind: 'fig', box: [40, 100, 1520, 690], fig: 'drugs' }]
    },
    {
      id: 'grapefruit', title: 'Grapefruit and the dose', mins: [12, 14],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'grapefruit' }]
    },
    {
      id: 'fire', title: 'Respiration is a fire', mins: [14, 21],
      builds: [{ prompt: 'How do you make a fire?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'fire' }]
    },
    {
      id: 'stages', title: 'Four stages', mins: [21, 25],
      builds: none(5),
      items: [{ kind: 'fig', box: FULL, fig: 'stages' }]
    },
    {
      id: 'glycolysis', title: 'Glycolysis', mins: [25, 32],
      builds: [{}, { prompt: 'Have I made any energy yet?' }, {}, {}, { prompt: 'Did I make 4 ATP?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'glycolysis' }]
    },
    {
      id: 'detail', title: 'More detail, still simplified', mins: [32, 34],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Ten enzymes, ten steps', sub: 'two phosphates on, split, two hydrogens off, four phosphates to ADP', at: 0 },
        { t: 'Every step is a target', sub: 'for drugs, poisons, infections', at: 0 }] }]
    },
    {
      id: 'pfk', title: 'Phosphofructokinase', mins: [34, 40],
      builds: [{}, {}, {}, { prompt: 'The one hormone everyone knows for glucose?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'pfk' }]
    },
    {
      id: 'pdh', title: 'Pyruvate to acetyl CoA', mins: [40, 48],
      builds: [{ prompt: 'Decarboxylating: what am I doing?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'pdh' }]
    },
    {
      id: 'cac', title: 'The citric acid cycle (next time)', mins: [48, 50],
      builds: [{}, { prompt: 'Four plus two, then split one off, then another: how many left?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'cac' }]
    }
  ];
  root.LECTURE = { id: 'lec15', short: 'Lecture 15', title: 'Drugs, and starting respiration', segments };
})(this);
