/* Lecture 9: mitochondria and chloroplasts (finished), the cytoskeleton and its motors, cilia, microfilaments,
 * intermediate filaments, the cell's coverings, plant cell walls. Built on JM's PowerPoint, lec_chpt04.pptx slides
 * 25-38, in its order and with its text, which is also the order of the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam02_lec09_transcript.txt). The recording supplies the questions he
 * puts to the room (the prompts). The PowerPoint's figures are publisher art; each is replaced by the matching OpenStax
 * figure or an open micrograph, and only the simple diagrams (the respiration/photosynthesis loop, the fiber sizes,
 * his acted-out demos, the wall layers) are drawn. See HANDOFF "Lecture 9".
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const L = [50, 120, 650, 650], R = [720, 110, 840, 670];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const os = (fig, who) => `OpenStax Biology 2e, Fig. ${fig}${who ? ` (${who})` : ''}, CC BY 4.0`;
  const segments = [
    {
      id: 'title', title: 'The cytoskeleton and the cell\'s coverings', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 9 · Chapter 4', text: 'Tracks, ropes, and walls' }]
    },
    {
      id: 'logistics', title: 'Before we start', mins: [0.3, 1],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true,
        lines: [{ t: 'Exam 2: Wednesday next week', sub: 'cell parts, the cell membrane, cell communication' }] }]
    },
    {
      id: 'loop', title: 'Endosymbiotic powerhouses', mins: [1, 4.5],
      builds: [{}, { prompt: 'What kind of cells have chloroplasts?' }, {}, { prompt: 'What kind of cells have mitochondria?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'loop' }]
    },
    {
      id: 'mito', title: 'Mitochondria', mins: [4.5, 8.1],
      builds: [{}, {}, { prompt: 'How many of you saw the original Jurassic Park?' }, {}, {}],
      items: [
        { kind: 'points', box: L, lines: [{ t: 'Double membrane', at: 0 }, { t: 'Self-replicating', sub: 'but only as fast as the nucleus allows', at: 1 }, { t: 'More of them in cells with bigger energy needs', at: 1 },
          { t: 'Outer membrane: smooth, readily permeable', at: 3 }, { t: 'Inner membrane: folded, highly restrictive', at: 3 }, { t: 'Apoptosis: releases cytochrome c', at: 4 }] },
        { kind: 'photo', box: R, img: 'os-4-14-mitochondrion-tem.jpg', credit: os('4.14', 'Matthew Britton'), alt: 'A mitochondrion in an electron micrograph: outer and inner membrane, cristae, matrix' }
      ]
    },
    {
      id: 'chloro', title: 'Chloroplasts', mins: [8.1, 12.2],
      builds: [{}, { prompt: 'What bounces off of chlorophyll?' }, { prompt: 'So what does it absorb?' }, {}, {}, {}],
      items: [
        { kind: 'points', box: L, lines: [{ t: 'Contain chlorophyll', sub: 'a green pigment', at: 0 }, { t: 'Chlorophyll absorbs red light to make glucose', at: 3 },
          { t: 'Inner folds: thylakoids', sub: 'stacked into grana (one granum)', at: 4 }] },
        { kind: 'photo', box: R, builds: [0, 4], img: 'os-4-17-chloroplast.jpg', diagram: true, credit: os('4.17'), alt: 'A chloroplast: outer membrane, inner membrane, stroma, thylakoids stacked into grana' },
        { kind: 'fig', box: R, builds: [1, 2, 3], fig: 'chlLight' },
        { kind: 'photo', box: R, builds: [5], img: 'wm-chloroplast-tem.jpg', size: [680, 516], credit: 'and3k and caper437, Wikimedia Commons, CC BY-SA 3.0', alt: 'A chloroplast in an Anemone leaf cell, electron micrograph: stacks of thylakoids',
          marks: [{ t: 'grana', p: [0.50, 0.44], l: [0.30, 0.86] }] }
      ]
    },
    {
      id: 'cyto', title: 'Cytoskeleton', mins: [12.2, 16.1],
      builds: [{}, { prompt: 'Something behind you: can you grow an arm out of your back?' }, {}, {}, {}],
      items: [
        { kind: 'points', box: L, builds: [0, 1, 2, 3], lines: [{ t: 'Complex network of proteins', at: 0 }, { t: 'Gives the cell structure', at: 2 }, { t: 'Lets that structure change', at: 2 }, { t: 'Allows motion', at: 2 }, { t: 'Helps the cell divide', at: 2 }] },
        { kind: 'photo', box: R, builds: [0, 1, 2], img: 'wm-fluorescent-cells.jpg', size: [512, 512], credit: 'NIH ImageJ sample (Molecular Probes slide), public domain', alt: 'Cells under a fluorescence microscope: microtubules green, actin red, nuclei blue',
          marks: [{ t: 'microtubules', p: [0.52, 0.30], l: [0.30, 0.07] }, { t: 'actin', p: [0.87, 0.70], l: [0.84, 0.90] }, { t: 'nucleus', p: [0.56, 0.63], l: [0.40, 0.88] }] },
        { kind: 'photo', box: R, builds: [3], img: 'os-4-22-cytoskeleton.jpg', diagram: true, credit: os('4.22'), alt: 'Where the three fibers sit in a cell: intermediate filaments, microfilaments at the edge, microtubules from the center' },
        { kind: 'fig', box: FULL, builds: [4], fig: 'fiberSizes' }
      ]
    },
    {
      id: 'mt', title: 'Microtubules', mins: [16.1, 22.5],
      builds: [{}, {}, { prompt: 'What are my markers doing?' }, {}],
      items: [
        { kind: 'points', box: L, builds: [0, 1, 3], lines: [{ t: 'Thickest fibers', at: 0 }, { t: 'Hollow tubes', at: 0 }, { t: 'Tubulin dimers stick on to grow', sub: 'faster at the plus end', at: 1 },
          { t: 'Structural microtubule-associated proteins', at: 3 }, { t: 'Motor microtubule-associated proteins', sub: 'kinesin: to the plus end (anterograde) · dynein: to the minus end (retrograde)', at: 3 }] },
        { kind: 'photo', box: R, builds: [0, 1, 3], img: 'os-4-25-microtubule.jpg', credit: os('4.25'), alt: 'A microtubule: a hollow tube of α- and β-tubulin dimers, 13 around' },
        { kind: 'treadmill', id: 't1', box: [40, 120, 1520, 660], builds: [2] }
      ]
    },
    {
      id: 'kinesin', title: 'Kinesin moves organelles along a microtubule', mins: [22.5, 24],
      builds: [{}],
      items: [{ kind: 'kinesin', id: 'k1', box: [40, 110, 1520, 660] }]
    },
    {
      id: 'cilia', title: 'Structure of cilia', mins: [24, 27.8],
      builds: none(5),
      items: [
        { kind: 'points', box: L, lines: [{ t: 'Anchored to a basal body', sub: 'nine sets of three microtubules, like a centriole', at: 0 }, { t: 'ATP + dynein: microtubules slide past each other and bend', at: 1 }, { t: 'Primary cilium on animal cells', sub: 'cilia set left from right: why your heart sits on the left', at: 4 }] },
        { kind: 'photo', box: R, builds: [0, 4], img: 'os-4-26-flagella-9plus2-tem.jpg', credit: os('4.26', 'Dartmouth Electron Microscope Facility'), alt: 'Two flagella in cross section: nine pairs of microtubules around two' },
        { kind: 'fig', box: R, builds: [1, 2, 3], fig: 'slideBend' }
      ]
    },
    {
      id: 'centrosome', title: 'Centrosome', mins: [27.8, 29.9],
      builds: [{}, {}, { prompt: 'Count around the star: how many microtubules?' }, {}],
      items: [
        { kind: 'points', box: L, lines: [{ t: 'Anchor point for microtubules in non-dividing cells', at: 0 }, { t: 'Minus ends of microtubules attach here', at: 0 },
          { t: 'Two centrioles, at right angles', at: 1 }, { t: 'Centriole: 9 × 3 microtubules', at: 1 }, { t: '9 × 3 = 27', at: 3 }] },
        { kind: 'photo', box: R, img: 'os-4-15-centrosome.jpg', diagram: true, credit: os('4.15'), alt: 'A centrosome: two centrioles at right angles, each nine triplets of microtubules' }
      ]
    },
    {
      id: 'flagella', title: 'Flagella', mins: [29.9, 31.1],
      builds: [{}],
      items: [{ kind: 'photo', box: [300, 110, 1000, 660], img: 'os-43-23a-sperm-egg.jpg', credit: os('43.23a'), alt: 'A sperm, its long flagellum behind it, meeting an egg; scanning electron micrograph' }]
    },
    {
      id: 'mf', title: 'Microfilaments', mins: [31.1, 33.8],
      builds: [{}, {}, { prompt: 'Do you remember the slime mold?' }],
      items: [
        { kind: 'points', box: L, lines: [{ t: 'Thin, solid fibers', at: 0 }, { t: 'Beads of actin', at: 0 }, { t: 'Linked and bundled by other proteins', at: 1 }, { t: 'Structure: the cell cortex', at: 1 },
          { t: 'Build new, take apart old: the cell moves', at: 2 }, { t: 'Add a motor to pull on them: the cell moves', at: 2 }] },
        { kind: 'photo', box: [960, 110, 400, 670], builds: [0], img: 'os-4-23-actin.jpg', diagram: true, credit: os('4.23'), alt: 'A microfilament: two intertwined strands of actin beads' },
        { kind: 'photo', box: R, builds: [1, 2], img: 'wm-fluorescent-cells.jpg', size: [512, 512], credit: 'NIH ImageJ sample (Molecular Probes slide), public domain', alt: 'Cells under a fluorescence microscope: actin filaments red',
          marks: [{ t: 'actin', p: [0.87, 0.70], l: [0.84, 0.90] }] }
      ]
    },
    {
      id: 'motion', title: 'Actin and motion', mins: [33.8, 37.5],
      builds: [{}, {}, { prompt: 'What happens when I squeeze this side?' }, {}, {}, {}],
      items: [
        { kind: 'photo', box: [300, 110, 1000, 670], builds: [0], img: 'os-38-36-sarcomere.jpg', diagram: true, credit: os('38.36'), alt: 'A sarcomere relaxed and contracted: myosin pulls the actin filaments toward the middle' },
        { kind: 'fig', box: FULL, builds: [1, 2, 3], fig: 'ring' },
        { kind: 'photo', box: [400, 110, 800, 640], builds: [4], img: 'os-23-13-amoeba.jpg', credit: os('23.13'), alt: 'Amoebae under a microscope, with tubular and lobed pseudopodia' },
        { kind: 'fig', box: FULL, builds: [5], fig: 'stream' }
      ]
    },
    {
      id: 'if', title: 'Intermediate filaments', mins: [37.5, 40.2],
      builds: [{}, {}, { prompt: 'If you put salt on a slug, what happens?' }, { prompt: 'Salt on a salamander?' }, { prompt: 'Salt on a lizard?' }, {}, {}],
      items: [
        { kind: 'points', box: L, builds: [0, 1, 6], lines: [{ t: 'Rare', at: 0 }, { t: 'Vary by cell type', at: 0 }, { t: 'Neurofilaments and epithelial keratin', sub: 'keratin: outer skin, hair, nails; keeps water and salts in', at: 1 }, { t: 'Can be critical!', at: 6 }] },
        { kind: 'photo', box: [720, 260, 840, 260], builds: [0, 1], img: 'os-4-24-intermediate-filament.jpg', diagram: true, credit: os('4.24'), alt: 'An intermediate filament: several fibrous strands twisted into a rope' },
        { kind: 'fig', box: FULL, builds: [2, 3, 4, 5], fig: 'salt' },
        { kind: 'photo', box: R, builds: [6], img: 'wm-microvilli-tem.jpg', credit: 'Louisa Howard and Katherine Connollly, Dartmouth Electron Microscope Facility, public domain', alt: 'Microvilli of a human intestinal cell, electron micrograph, anchored in a web of filaments at their base' }
      ]
    },
    {
      id: 'coverings', title: 'Cell coverings', mins: [40.2, 45.1],
      builds: [{}, { prompt: 'In the pond water, what were those little cells doing to each other?' }, {}, {}, {}],
      items: [
        { kind: 'points', box: L, lines: [{ t: 'Glycocalyx', sub: 'sugary, protein-rich gel surrounding the cell', at: 4 }, { t: 'Fibronectins', sub: 'anchor cells to the extracellular matrix', at: 2 }, { t: 'Integrins', sub: 'anchor the cytoskeleton to the matrix', at: 3 }] },
        { kind: 'photo', box: [700, 105, 860, 680], img: 'os-4-27-ecm.jpg', diagram: true, credit: os('4.27'), alt: 'The extracellular matrix: collagen fibers, proteoglycans, fibronectin, integrins crossing the membrane to actin inside' }
      ]
    },
    {
      id: 'walls', title: 'Cell walls', mins: [45.1, 48.8],
      builds: [{}, { prompt: 'A flexible wall: is that a very good wall?' }, { prompt: 'If the wall is rigid, can you grow?' }, { prompt: 'How does the cell know it\'s big enough?' }, {}, { prompt: 'Have you ever made jelly?' }, {}],
      items: [
        { kind: 'points', box: [50, 120, 560, 650], lines: [{ t: 'Primary cell wall', sub: 'thin, flexible; while growing', at: 0 }, { t: 'Secondary cell wall', sub: 'multilayered; once mature', at: 2 }, { t: 'Grows until it touches another cell', at: 4 }, { t: 'Middle lamella', sub: 'made of pectins; binds cells together', at: 6 }] },
        { kind: 'fig', box: [620, 110, 940, 660], fig: 'walls', builds: [0, 2, 6] }
      ]
    },
    {
      id: 'quiz', title: 'Where two plant cells meet', mins: [48.8, 49.4],
      builds: [{ prompt: 'What\'s this?' }, {}, { prompt: 'What\'s that?' }, {}, { prompt: 'And this?' }, {}, { prompt: 'And this one?' }, {}, {}],
      items: [{ kind: 'fig', box: [200, 110, 1200, 670], fig: 'walls', opts: { quiz: true } }]
    },
    {
      id: 'activity', title: 'Before you go', mins: [49.4, 50],
      builds: [{}],
      items: [
        { kind: 'points', box: [60, 140, 900, 560], cls: 'big', noLit: true, lines: [{ t: 'Draw where two plant cells meet', at: 0 }, { t: 'Label the layers', at: 0 }, { t: 'Name on it; hand it in', at: 0 }] },
        { kind: 'photo', box: [980, 140, 560, 560], img: 'os-4-28-plasmodesma.jpg', diagram: true, credit: os('4.28'), alt: 'A plasmodesma: a channel through the cell walls joining two plant cells\' cytoplasm' }
      ]
    }
  ];
  root.LECTURE = { id: 'lec09', short: 'Lecture 9', title: 'Tracks, ropes, and walls', segments };
})(this);
