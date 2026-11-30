/* Lecture 7: scale, diffusion, surface and volume, big cells, microscopes, prokaryotes and eukaryotes, endosymbiosis.
 * Order from the 2026 recording (Courses/transcripts/145/transcripts/raw/2026_exam02_lec07_transcript.txt); pictures
 * after lec_chpt04.pptx slides 1-13 and homework 7. The screen follows lecture 1's rules (see the top of
 * lec01/content.js): the slide shows what JM would draw or point at, a prompt is only a question he puts to the room,
 * words on a slide are labels.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const os = (fig, who) => `OpenStax Biology 2e, Fig. ${fig}${who ? ` (${who})` : ''}, CC BY 4.0`;
  const pdb = (who) => `${who || 'David S. Goodsell'}, RCSB PDB-101, CC BY 4.0`;
  const segments = [
    {
      id: 'title', title: 'Why cells are small', noHead: true, mins: [0, 0.5],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 7 · Chapter 4', text: 'Why cells are small' }]
    },
    {
      id: 'exam', title: 'Exam 1', mins: [0.5, 2.7],
      builds: [{}],
      items: [{
        kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true,
        lines: [{ t: 'Grades are on Moodle', at: 0 }, { t: 'Questions about yours: my office hours', at: 0 }, { t: 'The note scaffold: likely again before Exam 2', at: 0 }]
      }]
    },
    {
      id: 'unit', title: 'The cell unit', mins: [2.7, 3.4],
      builds: [{}],
      items: [{ kind: 'fig', box: [40, 160, 1520, 440], fig: 'roadmap' }]
    },
    {
      id: 'scale', title: 'Scale', mins: [3.4, 6.5],
      builds: none(4),
      items: [
        { kind: 'fig', box: FULL, fig: 'scale', builds: [0, 1, 2] },
        { kind: 'fig', box: FULL, fig: 'ruler', builds: [3] }
      ]
    },
    {
      id: 'diffusion', title: 'Diffusion', mins: [6.5, 11.3],
      builds: none(5),
      items: [
        { kind: 'diffuse', id: 'd1', box: [40, 110, 1520, 600], builds: [0] },
        { kind: 'fig', box: FULL, fig: 'tableBowl', builds: [1] },
        { kind: 'fig', box: FULL, fig: 'candle', builds: [2] },
        { kind: 'fig', box: FULL, fig: 'patterns', builds: [3, 4] }
      ]
    },
    {
      id: 'gradient', title: 'High to low', mins: [11.3, 13.5],
      builds: none(3),
      items: [
        { kind: 'diffuse', id: 'd2', box: [40, 110, 1520, 600], builds: [0] },
        { kind: 'fig', box: FULL, fig: 'slow', builds: [1, 2] }
      ]
    },
    {
      id: 'sav', title: 'Surface area and volume', mins: [13.5, 18.1],
      builds: [{}, { prompt: 'At what size is the volume bigger than the surface area?' }, {}, {}, {}],
      items: [
        { kind: 'fig', box: FULL, fig: 'cubeTable', builds: [0, 1, 2] },
        { kind: 'fig', box: FULL, fig: 'feed', builds: [3, 4] }
      ]
    },
    {
      id: 'many', title: 'Many small cells', mins: [18.1, 22.5],
      builds: [{ prompt: 'Why are you made of cells? Why aren\'t you just one thing?' }, { prompt: 'The biggest cell on the planet right now?' }, {}, {}, {}, {}],
      items: [
        { kind: 'fig', box: FULL, fig: 'whale', builds: [0, 3] },
        { kind: 'fig', box: FULL, fig: 'egg', builds: [1, 2] },
        { kind: 'cube', id: 'c1', box: [40, 110, 1520, 600], builds: [4], side: 10 },
        { kind: 'fig', box: FULL, fig: 'iceCompare', builds: [5] }
      ]
    },
    {
      id: 'big', title: 'Big cells', mins: [22.5, 26.9],
      builds: none(4),
      items: [
        { kind: 'fig', box: FULL, fig: 'squidAxon', builds: [0] },
        { kind: 'fig', box: FULL, fig: 'nerveLoop', builds: [1] },
        { kind: 'fig', box: FULL, fig: 'shapes', builds: [2] },
        { kind: 'fig', box: FULL, fig: 'flatCell', builds: [3] }
      ]
    },
    {
      id: 'light', title: 'Light microscopes', mins: [26.9, 31.8],
      builds: none(4),
      items: [
        { kind: 'fig', box: FULL, fig: 'color', builds: [0] },
        { kind: 'fig', box: FULL, fig: 'stains', builds: [1, 2] },
        { kind: 'photo', box: [400, 110, 800, 660], builds: [3], img: 'os-4-01a-nasal-cells-light.jpg', credit: os('4.1a', 'Ed Uthman'), alt: 'Nasal sinus cells under a light microscope, stained purple and pink' }
      ]
    },
    {
      id: 'electron', title: 'Electron microscopes', mins: [31.8, 36.4],
      builds: [{}, {}, { prompt: 'Why is the vacuum a downside?' }, {}, {}],
      items: [
        { kind: 'fig', box: FULL, fig: 'beam', builds: [0, 1, 2] },
        { kind: 'fig', box: FULL, fig: 'formFunction', builds: [3] },
        { kind: 'photo', box: [80, 110, 680, 640], builds: [4], img: 'os-4-19-pancreas-rough-er-tem.jpg', credit: os('4.19', 'Louisa Howard'), alt: 'A transmission electron micrograph: nucleus and rough ER in a pancreatic cell' },
        { kind: 'photo', box: [840, 110, 680, 640], builds: [4], img: 'os-4-03b-salmonella-sem.jpg', credit: os('4.3b', 'NIAID, NIH'), alt: 'A scanning electron micrograph: Salmonella (red) invading human cells (yellow)' }
      ]
    },
    {
      id: 'prok', title: 'Prokaryotes and eukaryotes', mins: [36.4, 41.9],
      builds: none(6),
      items: [
        { kind: 'fig', box: FULL, fig: 'karyon', builds: [0] },
        { kind: 'fig', box: FULL, fig: 'biomass', builds: [1] },
        { kind: 'fig', box: FULL, fig: 'tentHouse', builds: [2, 3] },
        { kind: 'fig', box: FULL, fig: 'prokParts', builds: [4] },
        { kind: 'photo', box: [420, 110, 760, 670], builds: [5], img: 'gs-e-coli.jpg', size: [800, 800], credit: pdb(), alt: 'Painting of part of an E. coli cell at molecular scale: the wall and membranes, ribosomes, and the DNA with no membrane around it',
          marks: [{ t: 'flagellum', p: [0.22, 0.12], l: [0.10, 0.27] }, { t: 'membranes + wall', p: [0.33, 0.38], l: [0.17, 0.62] }, { t: 'ribosomes', p: [0.62, 0.30], l: [0.80, 0.10] }, { t: 'nucleoid: DNA', p: [0.70, 0.75], l: [0.78, 0.93] }] }
      ]
    },
    {
      id: 'code', title: 'One genetic code', mins: [41.9, 43.1],
      builds: [{}],
      items: [{ kind: 'fig', box: FULL, fig: 'sameCode' }]
    },
    {
      id: 'endo', title: 'Where eukaryotes came from', mins: [43.1, 46.8],
      builds: none(5),
      items: [{ kind: 'fig', box: FULL, fig: 'endo' }]
    },
    {
      id: 'inside', title: 'Bacteria inside cells', mins: [46.8, 50],
      builds: none(2),
      items: [
        { kind: 'photo', box: [60, 150, 780, 500], img: 'wm-wolbachia-tem.jpg', size: [1200, 695], credit: 'Scott O\'Neill, PLoS Biology 2004 (doi:10.1371/journal.pbio.0020076), CC BY 2.5', alt: 'Electron micrograph of a fruit fly cell with Wolbachia bacteria inside it, each in its own membrane',
          marks: [{ t: 'Wolbachia', p: [0.38, 0.43], l: [0.30, 0.07] }, { t: 'an insect cell', p: [0.52, 0.80], l: [0.62, 0.95] }] },
        { kind: 'fig', box: FULL, fig: 'wolbachia' }
      ]
    }
  ];
  root.LECTURE = { id: 'lec07', short: 'Lecture 7', title: 'Why cells are small', segments };
})(this);
