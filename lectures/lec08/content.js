/* Lecture 8: the parts of animal and plant cells, ribosomes and the central dogma, the endomembrane route, lysosomes,
 * vacuoles, peroxisomes, mitochondria and chloroplasts. Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam02_lec08_transcript.txt); pictures after lec_chpt04.pptx slides
 * 12-24 and homework 8. The screen follows lecture 1's rules (see the top of lec01/content.js): the slide shows what JM
 * would draw or point at, a prompt is only a question he puts to the room, words on a slide are labels.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const os = (fig, who) => `OpenStax Biology 2e, Fig. ${fig}${who ? ` (${who})` : ''}, CC BY 4.0`;
  const pdb = (who, motm) => `${who || 'David S. Goodsell'}, RCSB PDB-101${motm ? ' Molecule of the Month' : ''}, CC BY 4.0`;
  const segments = [
    {
      id: 'title', title: 'The rooms of a cell', noHead: true, mins: [0, 0.5],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 8 · Chapter 4', text: 'The rooms of a cell' }]
    },
    {
      id: 'animal', title: 'An animal cell', mins: [0.5, 6.2],
      builds: none(4),
      items: [
        { kind: 'cellMap', id: 'm1', box: [40, 110, 1520, 660], builds: [0] },
        { kind: 'photo', box: [300, 110, 1000, 670], builds: [1], img: 'wm-lung-cell-tem.jpg', size: [640, 480], credit: 'Louisa Howard, Dartmouth Electron Microscope Facility, public domain', alt: 'A real animal cell (lung), electron micrograph: nucleus, rough ER, mitochondria',
          marks: [{ t: 'nucleus', p: [0.70, 0.64], l: [0.84, 0.30] }, { t: 'rough ER', p: [0.24, 0.32], l: [0.22, 0.12] }, { t: 'mitochondria', p: [0.137, 0.667], l: [0.33, 0.90] }] },
        { kind: 'fig', box: FULL, fig: 'names', builds: [2, 3] }
      ]
    },
    {
      id: 'plant', title: 'A plant cell', mins: [6.2, 11.7],
      builds: [{}, { prompt: 'Plant cells: what could you see in them?' }, {}, {}, {}, {}, {}],
      items: [
        { kind: 'cellMap', id: 'm2', box: [40, 110, 1520, 660], builds: [0], plant: true },
        { kind: 'photo', box: [300, 110, 1000, 670], builds: [1, 2], img: 'wm-moss-leaf-cells.jpg', size: [800, 600], credit: 'Kristian Peters, Wikimedia Commons, CC BY-SA 3.0', alt: 'Moss leaf cells under a light microscope: green chloroplasts inside each walled cell',
          marks: [{ t: 'chloroplasts', p: [0.279, 0.40], l: [0.18, 0.08], at: 1 }, { t: 'cell wall', p: [0.62, 0.45], l: [0.80, 0.30], at: 1 }] },
        { kind: 'fig', box: FULL, fig: 'divide', builds: [3] },
        { kind: 'photo', box: [500, 110, 600, 670], builds: [4], img: 'gs-chloroplast.jpg', size: [800, 1070], credit: pdb(), alt: 'Painting of the inside of a chloroplast: stacked membranes full of photosynthesis proteins',
          marks: [{ t: 'stacked membranes', p: [0.30, 0.66], l: [0.36, 0.86] }, { t: 'photosystems', p: [0.16, 0.40], l: [0.30, 0.25] }] },
        { kind: 'fig', box: FULL, fig: 'haveTable', builds: [5] },
        { kind: 'fig', box: FULL, fig: 'wall', builds: [6] }
      ]
    },
    {
      id: 'ribosomes', title: 'Ribosomes', mins: [11.7, 16],
      builds: none(4),
      items: [
        { kind: 'fig', box: FULL, fig: 'ribosomeParts', builds: [0, 3] },
        { kind: 'photo', box: [340, 110, 920, 670], builds: [1], img: 'motm-ribosome.png', size: [690, 595], credit: pdb('', true), alt: 'A real ribosome, every atom drawn: the small subunit in green over the large subunit in blue',
          marks: [{ t: 'small subunit', p: [0.50, 0.40], l: [0.20, 0.10] }, { t: 'large subunit', p: [0.86, 0.62], l: [0.90, 0.90] }] },
        { kind: 'photo', box: [420, 110, 760, 670], builds: [2], img: 'gs-cytoplasm.jpg', size: [800, 800], credit: pdb(), alt: 'Painting of the cytoplasm at molecular scale: ribosomes and mRNA crowded among proteins and fibers',
          marks: [{ t: 'ribosome', p: [0.50, 0.63], l: [0.68, 0.90] }, { t: 'mRNA', p: [0.45, 0.555], l: [0.40, 0.40] }] }
      ]
    },
    {
      id: 'dogma', title: 'The central dogma', mins: [16, 22.3],
      builds: none(5),
      items: [
        { kind: 'fig', box: [40, 160, 1520, 520], fig: 'dogma', builds: [0, 1, 2, 4] },
        { kind: 'fig', box: FULL, fig: 'twoMessages', builds: [3] }
      ]
    },
    {
      id: 'er', title: 'The endoplasmic reticulum', mins: [22.3, 26.6],
      builds: none(5),
      items: [
        { kind: 'fig', box: FULL, fig: 'er', builds: [0, 1, 2] },
        { kind: 'photo', box: [300, 110, 1000, 660], builds: [3], img: 'os-4-19-pancreas-rough-er-tem.jpg', credit: os('4.19', 'Louisa Howard'), alt: 'Rough ER beside the nucleus in a pancreatic cell, electron micrograph' },
        { kind: 'fig', box: FULL, fig: 'dnaOnly', builds: [4] }
      ]
    },
    {
      id: 'golgi', title: 'The Golgi', mins: [26.6, 29.4],
      builds: [{}, {}, { prompt: 'Two bubbles touch: what do they do?' }, {}, {}, {}, {}],
      items: [
        { kind: 'fig', box: FULL, fig: 'secretion', builds: [0, 1, 4, 5] },
        { kind: 'fig', box: FULL, fig: 'fuse', builds: [2, 3] },
        { kind: 'photo', box: [300, 110, 1000, 660], builds: [6], img: 'os-4-20-golgi-tem.jpg', credit: os('4.20', 'Louisa Howard'), alt: 'The Golgi in a white blood cell, with vesicles beside it, electron micrograph' }
      ]
    },
    {
      id: 'lysosomes', title: 'Lysosomes', mins: [29.4, 37.9],
      builds: [{}, {}, {}, {}, { prompt: 'Do you want things that break peptide bonds roaming your cell loose?' }, {}, {}],
      items: [
        { kind: 'fig', box: FULL, fig: 'lysosome', builds: [0, 1, 2, 3, 4, 5] },
        { kind: 'photo', box: [500, 110, 600, 670], builds: [6], img: 'gs-autophagy.jpg', size: [780, 1012], credit: pdb('David S. Goodsell and Daniel Klionsky'), alt: 'Painting of autophagy: a double membrane closing around part of the cell, beside the Golgi and a mitochondrion',
          marks: [{ t: 'Golgi', p: [0.24, 0.07], l: [0.40, 0.10] }, { t: 'mitochondrion', p: [0.93, 0.13], l: [0.78, 0.26] }, { t: 'autophagosome', p: [0.62, 0.66], l: [0.50, 0.53] }] }
      ]
    },
    {
      id: 'route', title: 'The route', mins: [37.9, 40.1],
      builds: none(2),
      items: [
        { kind: 'fig', box: FULL, fig: 'secretion', all: true, builds: [0] },
        { kind: 'photo', box: [540, 110, 520, 670], builds: [1], img: 'gs-insulin-release.jpg', size: [800, 1365], credit: pdb(), alt: 'Painting of a vesicle opening to the outside of a pancreas cell and releasing insulin',
          marks: [{ t: 'insulin', p: [0.30, 0.30], l: [0.30, 0.12] }, { t: 'vesicle opens', p: [0.53, 0.665], l: [0.70, 0.56] }, { t: 'outside the cell', p: [0.55, 0.85], l: [0.50, 0.95] }] }
      ]
    },
    {
      id: 'vacuoles', title: 'Vacuoles', mins: [40.1, 42.7],
      builds: none(3),
      items: [
        { kind: 'fig', box: FULL, fig: 'vesVac', builds: [0] },
        { kind: 'fig', box: FULL, fig: 'turgor', builds: [1, 2] }
      ]
    },
    {
      id: 'perox', title: 'Peroxisomes', mins: [42.7, 46.5],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'perox' }]
    },
    {
      id: 'power', title: 'Mitochondria and chloroplasts', mins: [46.5, 50],
      builds: [{ prompt: 'Can you buy a hamburger with a chunk of gold?' }, {}, {}, {}, {}],
      items: [
        { kind: 'fig', box: [40, 120, 1520, 620], fig: 'money', builds: [0, 1, 2, 3] },
        { kind: 'photo', box: [300, 110, 1000, 640], builds: [4], img: 'os-4-14-mitochondrion-tem.jpg', credit: os('4.14', 'Matthew Britton'), alt: 'A mitochondrion in an electron micrograph: matrix, cristae, two membranes' }
      ]
    }
  ];
  root.LECTURE = { id: 'lec08', short: 'Lecture 8', title: 'The rooms of a cell', segments };
})(this);
