/* Lecture 14: redox, activation energy, enzymes and their control (chapter 6, lec_chpt06.pptx slides 17-30).
 * The 2026 recording (Courses/transcripts/145/transcripts/raw/2026_exam03_lec14_transcript.txt) is badly garbled (the
 * microphone failed for long stretches), so the order follows the PowerPoint where the transcript can't be read; where it
 * can, it agrees, with one change: he took cofactors (slide 24) right after specificity, before working conditions.
 * His comparisons that survive in the transcript are drawn: the ball that needs a push, wood that has to be heated,
 * lighter fluid (used up) against a tool (reused), lying in the sun as a reason enzymes fail, and the end product that
 * shuts off the first enzyme. The drug slides (31-33) open lecture 15.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const X = (n) => Array.from({ length: n }, () => ({ extra: true }));
  const segments = [
    {
      id: 'title', title: 'Redox and enzymes', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 14 · Chapter 6', text: 'Redox and enzymes' }]
    },
    {
      id: 'redox', title: 'Electrons as currency', mins: [0.3, 6],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'carriers' }]
    },
    {
      id: 'activity', title: 'Activity', mins: [6, 7.5],
      builds: [{}, {}],
      items: [{ kind: 'vote', box: [200, 140, 1200, 560], id: 'nadh', q: 'NAD⁺ → NADH is what kind of reaction?', opts: ['Oxidation', 'Reduction', 'Hydrolysis', 'Dehydration'], ans: 1,
        why: 'NAD⁺ gains electrons (and a hydrogen): it is reduced.' }]
    },
    {
      id: 'activation', title: 'Activation energy', mins: [7.5, 12],
      builds: [{}, { prompt: 'Wood burns. Why doesn\'t this desk catch fire on its own?' }, {}, { prompt: 'A pile of glucose on a shelf: still there in ten years?' }],
      items: [
        { kind: 'fig', box: FULL, fig: 'hill', builds: [0, 1, 2] },
        { kind: 'points', box: [200, 200, 1200, 400], cls: 'big', builds: [3], noLit: true, lines: [{ t: 'Glucose breaking down is exergonic', at: 3 }, { t: 'On its own: hundreds of years', at: 3 }] }
      ]
    },
    {
      id: 'speed', title: 'Enzymes speed things up', mins: [12, 18],
      builds: [{}, {}, {}, {}, {}, {}],
      items: [
        { kind: 'fig', box: FULL, fig: 'hill', opts: { enz: true }, builds: [0, 1, 2] },
        { kind: 'fig', box: FULL, fig: 'tools', builds: [3, 4, 5] }
      ]
    },
    {
      id: 'cycle', title: 'Not used up', mins: [18, 22],
      builds: [{}, {}, {}, { prompt: 'Did any energy go in from the enzyme?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'cycle' }]
    },
    {
      id: 'specific', title: 'Enzymes are specific', mins: [22, 25],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'specific' }]
    },
    {
      id: 'cofactor', title: 'Cofactors', mins: [25, 28.5],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'cofactor' }]
    },
    {
      id: 'conditions', title: 'Working conditions', mins: [28.5, 34],
      builds: [{ prompt: 'Lie in the sun until you\'re ten degrees hotter. What happens?' }, {}, {}, {}],
      items: [
        { kind: 'fig', box: [40, 100, 1520, 560], fig: 'conditions', builds: [0, 1, 2] },
        { kind: 'points', box: [60, 200, 1480, 500], builds: [3], lines: [{ t: 'Different jobs need different conditions', at: 3 },
          { t: 'Membranes, compartments and organs keep each enzyme where it works', at: 3 }, { t: 'Enzymes stop, life stops: why homeostasis matters', at: 3 }] }
      ]
    },
    {
      id: 'pathway', title: 'Pathways', mins: [34, 37],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'pathway' }]
    },
    {
      id: 'control', title: 'Controlling enzymes', mins: [37, 39.5],
      builds: [{}, { prompt: 'Need an enzyme right now: can you wait for the gene to be read?' }],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], lines: [
        { t: 'Each enzyme is made from a gene', sub: 'making more is slow: transcription, translation, folding', at: 0 },
        { t: 'Faster: switch on and off the enzymes already there', sub: 'a second binding site', at: 1 }] }]
    },
    {
      id: 'allosteric', title: 'Allosteric regulation and feedback', mins: [39.5, 44],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'allo' }]
    },
    {
      id: 'pka', title: 'A switch made of parts', mins: [44, 46],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'pka' }]
    },
    {
      id: 'inhibition', title: 'Inhibition', mins: [46, 50],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'inhibit' }]
    },
    {
      id: 'x-vitamins', title: 'Extra: vital amines', extra: true, mins: [50, 51],
      builds: X(1),
      items: [{ kind: 'points', box: [60, 120, 1480, 640], noLit: true, lines: [
        { t: 'The first enzymes and cofactors found happened to have amine groups', sub: 'slide 22', at: 0 },
        { t: 'Vital (vitae, life) + amine → vitamin', at: 0 }] }]
    }
  ];
  root.LECTURE = { id: 'lec14', short: 'Lecture 14', title: 'Redox and enzymes', segments };
})(this);
