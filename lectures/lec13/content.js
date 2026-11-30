/* Lecture 13: energy and metabolism (chapter 6). Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam03_lec13_transcript.txt); pictures after lec_chpt06.pptx slides 1-16.
 * He got through slide 16 (dynamic equilibrium); redox (slide 17) opens lecture 14.
 *
 * The screen shows what he draws or points at; the bottom line is only a question he puts to the room. His bakery is
 * the spine: he builds it with the room, then maps it onto a cell. Words on screen are labels and the terms to write
 * down (exergonic, endergonic, free = available, catabolism, anabolism, G = H − TS, ATP).
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const X = (n) => Array.from({ length: n }, () => ({ extra: true }));
  const segments = [
    {
      id: 'title', title: 'Energy and metabolism', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 13 · Chapter 6', text: 'Energy and metabolism' }]
    },
    {
      id: 'logistics', title: 'Before we start', mins: [0.3, 2.5],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true,
        lines: [{ t: 'Exam 2 grades are posted', at: 0 }, { t: 'Come by: we can go through every question', sub: 'two tests in, there is a pattern to work with', at: 0 }] }]
    },
    {
      id: 'unit', title: 'Biological work', mins: [2.5, 4],
      builds: [{}],
      items: [{ kind: 'fig', box: FULL, fig: 'unit' }]
    },
    {
      id: 'bakery', title: 'A bakery', mins: [4, 11],
      builds: [{ prompt: 'How does a bakery work?' }, { prompt: 'Is buying more ingredients the only thing you spend money on?' }, {}, {}, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'bakery' }]
    },
    {
      id: 'value', title: 'Where the value sits', mins: [11, 15],
      builds: [{ prompt: 'What is value in our bakery?' }, { prompt: 'How do we store the value of our work?' }, { prompt: 'Can I pay my mortgage in cookies?' }, { prompt: 'A big bill is coming. What should I do?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'value' }]
    },
    {
      id: 'cell', title: 'A cell runs the same way', mins: [15, 20],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'cellBakery' }]
    },
    {
      id: 'couple', title: 'Coupling, and "free" energy', mins: [20, 22.5],
      builds: [{}, {}, { prompt: 'Spent more than you earned: any available money?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'couple' }]
    },
    {
      id: 'open', title: 'Closed and open systems', mins: [22.5, 28],
      builds: [{ prompt: 'Why does it have to keep using its feet?' }, { prompt: 'If you sit really still, can you live forever without eating?' }, {}, {}],
      items: [
        { kind: 'points', box: [60, 110, 1480, 90], noLit: true, lines: [{ t: 'Energy is not made or destroyed; it ends up unusable (entropy)', at: 0 }] },
        { kind: 'fig', box: [40, 200, 1520, 580], fig: 'openSystem' }
      ]
    },
    {
      id: 'metab', title: 'Metabolism', mins: [28, 32],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'prefixes' }]
    },
    {
      id: 'gibbs', title: 'Free energy', mins: [32, 36],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'gibbs' }]
    },
    {
      id: 'steps', title: 'Downhill and uphill', mins: [36, 40],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'steps' }]
    },
    {
      id: 'atp', title: 'ATP: the cash', mins: [40, 42.5],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'atp' }]
    },
    {
      id: 'sucrose', title: 'Paying with ATP', mins: [42.5, 45.5],
      builds: [{}, {}, {}, {}, { prompt: 'Is negative 3.5 good?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'sucrose' }]
    },
    {
      id: 'flux', title: 'ATP is always turning over', mins: [45.5, 48],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'flux' }]
    },
    {
      id: 'equil', title: 'Dynamic equilibrium', mins: [48, 50],
      builds: [{}, {}, { prompt: 'The CO₂ leaves. Can it go the other way?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'equil' }]
    },
    {
      id: 'next', title: 'Next time', mins: [50, 50.3],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'ATP is not the only currency: redox', sub: 'electrons carried by NAD⁺ / NADH', at: 0 }] }]
    },
    {
      id: 'x-flux', title: 'Extra: the PowerPoint\'s numbers', extra: true, mins: [50.3, 51],
      builds: X(1),
      items: [{ kind: 'points', box: [60, 110, 1480, 660], noLit: true, lines: [
        { t: 'Each second, in each cell, about 10 million ATP are made and 10 million are used', sub: 'slide 15', at: 0 },
        { t: 'Concentration matters: the more ATP relative to ADP, the more energy each one releases', sub: 'slide 15', at: 0 }] }]
    }
  ];
  root.LECTURE = { id: 'lec13', short: 'Lecture 13', title: 'Energy and metabolism', segments };
})(this);
