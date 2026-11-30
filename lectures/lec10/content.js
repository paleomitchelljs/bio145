/* Lecture 10: biological membranes. Built on JM's PowerPoint, lec_chpt05.pptx slides 1-10, in its order and with its
 * text; lecture 11 picks up at slide 11 (tonicity). The 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam02_lec10_transcript.txt) follows the slides and supplies the
 * questions he puts to the room (the prompts). The PowerPoint's web images are replaced by OpenStax chapter 5 figures
 * and a PDB-101 integrin; the simple diagrams he draws (soap film, membranes in the cold and heat, a vesicle turning a
 * protein outward, binding that changes a shape, size against charge, the shape sorter, the U-tube) are drawn.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const L = [50, 120, 650, 650], R = [720, 110, 840, 670];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const os = (fig, who) => `OpenStax Biology 2e, Fig. ${fig}${who ? ` (${who})` : ''}, CC BY 4.0`;
  const segments = [
    {
      id: 'title', title: 'Biological membranes', noHead: true, mins: [0, 0.4],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 10 · Chapter 5', text: 'Biological membranes' }]
    },
    {
      id: 'logistics', title: 'Before we start', mins: [0.4, 1.2],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true,
        lines: [{ t: 'Exam 2: one week from today', at: 0 }, { t: 'Cell communication (chapter 9): only what we do in lecture', sub: 'the homework still covers it', at: 0 }] }]
    },
    {
      id: 'fluid', title: 'Lipid bilayers are fluid', mins: [1.2, 5.7],
      builds: [{}, { prompt: 'A bubble: is it a very still thing?' }, { prompt: 'Put two together: do they stay separate, or fuse into one?' }, {}, { prompt: 'Flippase: what does -ase mean?' }, {}],
      items: [
        { kind: 'points', box: L, lines: [{ t: 'Amphipathic molecules form bubbles', at: 0 }, { t: 'Phospholipids spontaneously form bilayers', at: 3 }, { t: 'The bilayer is in constant motion', at: 3 }, { t: 'Lateral motion: quite rapid', at: 3 },
          { t: 'Phospholipids "flip" rarely and slowly without proteins', sub: 'flippases', at: 4 }, { t: 'flip·ase: an enzyme that flips them', at: 5 }] },
        { kind: 'fig', box: [700, 110, 860, 640], builds: [0, 1, 2], fig: 'bubble', all: true },
        { kind: 'photo', box: [880, 110, 520, 670], builds: [3, 4, 5], img: 'os-5-4-bilayer-shapes.jpg', diagram: true, credit: os('5.4'), alt: 'Phospholipids in water form a bilayer sphere, a single-layer sphere, and a flat bilayer sheet' }
      ]
    },
    {
      id: 'mosaic', title: 'The fluid mosaic of the membrane', mins: [5.7, 8.8],
      builds: [{}],
      items: [{ kind: 'photo', box: [100, 110, 1400, 670], img: 'os-5-2-fluid-mosaic.jpg', diagram: true, credit: os('5.2'), alt: 'The fluid mosaic: a phospholipid bilayer with integral and peripheral proteins, cholesterol, glycoproteins, glycolipids, cytoskeletal filaments beneath' }]
    },
    {
      id: 'viscosity', title: 'Viscosity of the bilayer depends on temperature', mins: [8.8, 14.6],
      builds: [{}, { prompt: 'Saturated or unsaturated: which one is bent?' }, { prompt: 'Honey and water, turned upside down: which jar empties first?' }, { prompt: 'Heat it up. Is it doing as good a job stopping diffusion?' }, { prompt: 'Cool it down: what happens to the gaps?' }, {}, {}],
      items: [
        { kind: 'points', box: [50, 115, 1480, 150], noLit: true, lines: [{ t: 'Saturated fatty acids: more solid · desaturating: more liquid', at: 0 }, { t: 'Warm-blooded: one temperature, one mix · a lizard has to adjust', at: 5 }, { t: 'The hydroxyl in cholesterol helps', at: 6 }] },
        { kind: 'fig', box: [40, 290, 1520, 490], fig: 'temp', builds: [0, 2, 3, 4, 5, 6] }
      ]
    },
    {
      id: 'fusion', title: 'Fluid properties of membranes', mins: [14.6, 18.6],
      builds: none(3),
      items: [
        { kind: 'points', box: L, builds: [0, 1], lines: [{ t: 'Let cells change shape', at: 0 }, { t: 'Automatic "repair": membranes resist free ends', at: 0 }, { t: 'Let membranes fuse', at: 1 }] },
        { kind: 'photo', box: R, builds: [0], img: 'os-5-21-pinocytosis.jpg', diagram: true, credit: os('5.21', 'Mariana Ruiz Villarreal'), alt: 'A fold of membrane whose edges touch and pinch off into a vesicle' },
        { kind: 'photo', box: R, builds: [1], img: 'os-5-23-exocytosis.jpg', diagram: true, credit: os('5.23', 'Mariana Ruiz Villarreal'), alt: 'Exocytosis: a vesicle fuses with the plasma membrane and releases its contents outside' },
        { kind: 'fig', box: FULL, builds: [2], fig: 'orient', all: true }
      ]
    },
    {
      id: 'proteins', title: 'Membrane proteins', mins: [18.6, 29.5],
      builds: [{}, { prompt: 'Can an integral protein float around freely in the cytoplasm?' }, {}, { prompt: 'Proteins get their function from what?' }, {}, {}, { prompt: 'Bind something outside: does only that spot change?' }, {}],
      items: [
        { kind: 'points', box: L, builds: [0, 1, 2, 7], lines: [{ t: 'Integral membrane proteins', sub: 'bound to the membrane; amphipathic', at: 0 }, { t: 'Partly through, or all the way through (transmembrane), once or many times', at: 2 },
          { t: 'Peripheral membrane proteins', sub: 'not bound to the membrane; hydrophilic', at: 7 }] },
        { kind: 'photo', box: [720, 140, 840, 600], builds: [0, 1, 2, 7], img: 'os-5-5-membrane-proteins.jpg', size: [544, 349], diagram: true, credit: os('5.5', '"Foobar"/Wikimedia Commons'), alt: 'Integral membrane proteins: one helix across, several helices across, a beta barrel',
          marks: [{ t: 'one pass', p: [0.115, 0.76], l: [0.12, 0.95], at: 2 }, { t: 'many passes', p: [0.445, 0.76], l: [0.45, 0.95], at: 2 }, { t: 'β-barrel', p: [0.88, 0.76], l: [0.80, 0.95], at: 2 }] },
        { kind: 'fig', box: FULL, builds: [3, 4, 5, 6], fig: 'shapeShift' }
      ]
    },
    {
      id: 'connection', title: 'A nice connection', mins: [29.5, 32.7],
      builds: [{}, { prompt: 'A protein with no hydrophobic part: can it go through the ER membrane?' }, {}, { prompt: 'At the Golgi, which part sticks inside: the tag or the untagged part?' }, {}],
      items: [
        { kind: 'points', box: [50, 120, 700, 650], lines: [{ t: 'The ER membrane is a phospholipid bilayer', at: 0 }, { t: 'Inside the ER, carbohydrates get attached to proteins', at: 0 },
          { t: 'Only the part of a protein that can pass through the bilayer gets carbs', at: 2 }, { t: 'So only the part that will stick outside the cell has carb flags', at: 2 }, { t: 'Same with the trip through the Golgi', at: 4 }] },
        { kind: 'fig', box: [760, 160, 800, 520], fig: 'orient', all: true }
      ]
    },
    {
      id: 'jobs', title: 'Cell membrane proteins', mins: [32.7, 39.5],
      builds: [{}, {}, { prompt: 'How could it let go of the outside without breaking the membrane?' }, {}],
      items: [
        { kind: 'points', box: [50, 120, 560, 650], cls: 'small', noLit: true, lines: [{ t: 'Anchoring', sub: 'integrins', at: 0 }, { t: 'Passive transport', at: 0 }, { t: 'Active transport', at: 0 }, { t: 'Enzymatic activity', at: 0 },
          { t: 'Signal transduction', at: 0 }, { t: 'Cell recognition', at: 0 }, { t: 'Intercellular junctions', at: 0 }] },
        { kind: 'photo', box: [640, 110, 920, 670], builds: [1, 2, 3], img: 'motm-integrins.png', size: [594, 585], credit: 'David S. Goodsell, RCSB PDB-101 Molecule of the Month, CC BY 4.0', alt: 'Integrin, two chains crossing the membrane: folded (inactive) and opened up, gripping the matrix outside and talin inside',
          marks: [{ t: 'outside: the matrix', p: [0.62, 0.04], l: [0.82, 0.14] }, { t: 'membrane', p: [0.06, 0.73], l: [0.13, 0.86] }, { t: 'inside: to actin', p: [0.88, 0.93], l: [0.62, 0.97] }, { t: 'shape changed: grips', p: [0.70, 0.40], l: [0.82, 0.55], at: 2 }] }
      ]
    },
    {
      id: 'permeable', title: 'The fluid mosaic is selectively permeable', mins: [39.5, 47.3],
      builds: [{}, {}, {}, { prompt: 'Sodium ions are smaller than water. Can they get through?' }, {}, {}, { prompt: 'Can every ion fit through the star-shaped hole?' }, {}, {}],
      items: [
        { kind: 'points', box: [50, 115, 1480, 150], noLit: true, builds: [0, 1, 2, 3, 4], lines: [{ t: 'Small nonpolar molecules (CO₂, O₂), even some polar ones (H₂O), sneak through', at: 0 },
          { t: 'Ions and larger molecules need help from proteins', at: 4 }] },
        { kind: 'fig', box: [40, 250, 1520, 530], fig: 'sizeCharge', builds: [0, 1, 2, 3, 4] },
        { kind: 'photo', box: [300, 110, 1000, 670], builds: [5], img: 'os-5-9-channel.jpg', diagram: true, credit: os('5.9'), alt: 'A channel protein lets one kind of molecule cross the membrane' },
        { kind: 'fig', box: [40, 100, 1520, 610], fig: 'sorter', builds: [6, 7, 8] },
        { kind: 'points', box: [60, 715, 1480, 60], builds: [8], noLit: true, lines: [{ t: 'How much gets in: the gradient, and how many channels the cell makes', at: 8 }] }
      ]
    },
    {
      id: 'osmosis', title: 'Osmosis', mins: [47.3, 50],
      builds: [{}, {}, { prompt: 'What does it look like the water is doing?' }, {}],
      items: [
        { kind: 'points', box: L, builds: [0, 3], lines: [{ t: 'Diffusion: no energy needed, it just happens', at: 0 }, { t: 'Osmosis: the diffusion of water', at: 0 }, { t: 'Osmotic pressure', at: 3 }, { t: 'Tonicity: next time', at: 3 }] },
        { kind: 'photo', box: R, builds: [0, 3], img: 'os-5-11-osmosis.jpg', diagram: true, credit: os('5.11'), alt: 'Osmosis: two beakers; water crosses a semipermeable membrane toward the side with more solute' },
        { kind: 'fig', box: FULL, fig: 'uTube', builds: [1, 2] }
      ]
    }
  ];
  root.LECTURE = { id: 'lec10', short: 'Lecture 10', title: 'Biological membranes', segments };
})(this);
