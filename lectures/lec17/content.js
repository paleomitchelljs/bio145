/* Lecture 17: other fuels, anaerobic respiration, fermentation, and the start of photosynthesis. Order from the 2026
 * recording (Courses/transcripts/145/transcripts/raw/2026_exam03_lec17_transcript.txt); pictures after
 * lec_chpt07.pptx slides 23-29 and lec_chpt08.pptx slides 1-8. Lecture 18 picks up at the leaf (slide 9).
 *
 * Kept off the screen or corrected (see HANDOFF.md): banded iron's stripes are thin, seasonal-to-episodic layers, not
 * million-year cycles of extinction; baker's yeast ferments even with oxygen around when sugar is plentiful; lactate is
 * not what makes muscles sore. The net primary productivity numbers are rough textbook averages, not his map.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Other fuels, fermentation, and light', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 17 · Chapters 7–8', text: 'Other fuels, fermentation, and light' }]
    },
    {
      id: 'logistics', title: 'Before we start', mins: [0.3, 2],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'Exam 3 next Monday: chapters 6, 7 and 8', at: 0 },
        { t: 'Last year\'s two recorded photosynthesis lectures are posted', sub: 'light-dependent and light-independent: extra listening, same material', at: 0 }] }]
    },
    {
      id: 'temps', title: 'Heat and enzymes', mins: [2, 7],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'temps' }]
    },
    {
      id: 'fuels', title: 'Glucose is not the only fuel', mins: [7, 12],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'fuels' }]
    },
    {
      id: 'nitrogen', title: 'Nitrogen thieves', mins: [12, 15.5],
      builds: [{ prompt: 'Air is mostly nitrogen. Why is it hard to get?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'nitrogen' }]
    },
    {
      id: 'density', title: 'Fat packs more', mins: [15.5, 17.5],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'density' }]
    },
    {
      id: 'anaerobic', title: 'Anaerobic respiration', mins: [17.5, 21],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'acceptors' }]
    },
    {
      id: 'bif', title: 'Fossilized metabolism', mins: [21, 27],
      builds: [{ prompt: 'Why red stripes and black stripes?' }, {}, {}, { prompt: 'What evolved that made it stop?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'bif' }]
    },
    {
      id: 'ferment', title: 'Fermentation', mins: [27, 35],
      builds: [{}, { prompt: 'Just glycolysis: how many ATP per glucose?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'ferment' }]
    },
    {
      id: 'chemo', title: 'Everything else', mins: [35, 37],
      builds: [{}],
      items: [{ kind: 'photo', box: [800, 120, 740, 640], img: 'os-46-9-vent.jpg', credit: 'OpenStax Biology 2e, Fig. 46.9 (NOAA), CC BY 4.0', alt: 'Shrimp, squat lobsters and mussels crowded around a hydrothermal vent on the dark sea floor' },
        { kind: 'points', box: [60, 120, 700, 640], cls: 'big', noLit: true, lines: [{ t: 'Chemosynthesis: energy from chemistry, not light', sub: 'hydrothermal vents, cold seeps: bacteria and archaea', at: 0 },
        { t: 'Most of how microbes make a living, we don\'t know yet', at: 0 }] }]
    },
    {
      id: 'source', title: 'Where does the glucose come from?', mins: [37, 42],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'airSugar' }]
    },
    {
      id: 'npp', title: 'Biomass', mins: [42, 45],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'npp' }]
    },
    {
      id: 'light', title: 'Light', mins: [45, 50],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'spectrum' }]
    }
  ];
  root.LECTURE = { id: 'lec17', short: 'Lecture 17', title: 'Other fuels, fermentation, and light', segments };
})(this);
