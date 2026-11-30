/* Lecture 11: tonicity, then what membrane proteins do: passive and active transport, porters, exocytosis and
 * endocytosis, enzymes, signaling, recognition, junctions, plasmodesmata. Built on JM's PowerPoint, lec_chpt05.pptx
 * slides 10-25 (lecture 10 covered 1-10), in its order and with its text. Slides 12-24 repeat one list of jobs with the
 * current one opened up; the deck keeps that list on the left with the current job highlighted. The 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam02_lec11_transcript.txt) follows the slides and supplies the
 * prompts. Figures: OpenStax (Biology 2e chapters 4, 5, 35, 42; one Anatomy and Physiology figure the PowerPoint
 * already used), PDB-101 molecules, a Goodsell painting; two simple diagrams are drawn.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const ML = [40, 120, 520, 650], MR = [590, 110, 970, 670];
  const os = (fig, who) => `OpenStax Biology 2e, Fig. ${fig}${who ? ` (${who})` : ''}, CC BY 4.0`;
  const motm = 'David S. Goodsell, RCSB PDB-101 Molecule of the Month, CC BY 4.0';
  /* the PowerPoint's running list of what membrane proteins do; k is the job on this slide, subs its sub-points */
  const JOBS = ['Anchoring', 'Passive transport', 'Active transport', 'Enzymatic activity', 'Signal transduction', 'Cell recognition', 'Intercellular junctions'];
  const menu = (k, subs, builds) => ({ kind: 'points', box: ML, cls: 'small', noLit: true, builds,
    lines: JOBS.map((t, i) => (i === k ? { t: `*${t}*`, sub: subs, at: 0 } : { t, at: 0 })) });
  const segments = [
    {
      id: 'title', title: 'Tonicity, transport, and junctions', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 11 · Chapter 5', text: 'Tonicity, transport, and junctions' }]
    },
    {
      id: 'logistics', title: 'Before we start', mins: [0.3, 0.8],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true,
        lines: [{ t: 'Exam 2: Wednesday', at: 0 }, { t: 'Monday: cell communication highlights, and review', sub: 'bring questions', at: 0 }] }]
    },
    {
      id: 'recap', title: 'Osmosis', mins: [0.8, 2.8],
      builds: [{}],
      items: [{ kind: 'photo', box: [260, 110, 1080, 640], img: 'os-5-11-osmosis.jpg', diagram: true, credit: os('5.11'), alt: 'Two beakers: water crosses a semipermeable membrane toward the side with more dissolved stuff' }]
    },
    {
      id: 'tonicity', title: 'Tonicity: it\'s all relative', mins: [2.8, 7.1],
      builds: [{}, { prompt: 'Hypo-: what does that mean?' }, {}, {}],
      items: [
        { kind: 'points', box: [50, 115, 1480, 340], cls: 'small', lines: [{ t: 'Terms describe one solution relative to another', at: 0 },
          { t: 'Hypotonic: fewer solutes', sub: 'water moves into the other (hypertonic) solution', at: 2 }, { t: 'Isotonic: the same dissolved solutes', sub: 'water doesn\'t move on net', at: 2 },
          { t: 'Hypertonic: more solutes', sub: 'water moves out of the other (hypotonic) solution, into this one', at: 2 }] },
        { kind: 'photo', box: [360, 465, 880, 320], builds: [3], img: 'os-5-12-rbc-tonicity.jpg', credit: os('5.12', 'Mariana Ruiz Villarreal'), alt: 'Red blood cells in hypertonic (shriveled), isotonic (normal) and hypotonic (swollen, bursting) solutions' }
      ]
    },
    {
      id: 'passive', title: 'Cell membrane proteins: passive transport', mins: [7.1, 13],
      builds: [{ prompt: 'What lets things simply diffuse through the membrane?' }, {}, {}],
      items: [
        menu(1, 'channel proteins (e.g., glucose channels) · gated · porins'),
        { kind: 'photo', box: MR, builds: [0], img: 'os-5-10-carrier.jpg', diagram: true, credit: os('5.10'), alt: 'Carrier proteins: a molecule binds, the protein changes shape, the molecule crosses' },
        { kind: 'photo', box: MR, builds: [1], img: 'motm-glucose-transporter.jpg', diagram: true, credit: motm, alt: 'A glucose transporter, open to the outside and then open to the inside' },
        { kind: 'photo', box: MR, builds: [2], img: 'motm-aquaporin.jpg', credit: motm, alt: 'An aquaporin, cut open: a water pore through the membrane' }
      ]
    },
    {
      id: 'gated', title: 'Cell membrane proteins: gated channels', mins: [13, 15.4],
      builds: [{}, { prompt: 'What gives a protein its shape?' }],
      items: [
        menu(1, 'gated: voltage opens it'),
        { kind: 'photo', box: MR, img: 'osap-12-voltage-gated-channel.jpg', diagram: true, credit: 'OpenStax Anatomy and Physiology 2e, section 12.5, CC BY 4.0', alt: 'A voltage-gated channel closed at −70 mV and open at −50 mV, ions moving down their gradient' }
      ]
    },
    {
      id: 'active', title: 'Cell membrane proteins: active transport', mins: [15.4, 20.1],
      builds: [{}, {}],
      items: [
        menu(2, 'carrier proteins: ion pumps, ABC transporters'),
        { kind: 'photo', box: MR, builds: [0], img: 'os-5-18-sodium-potassium-pump.jpg', diagram: true, credit: os('5.18'), alt: 'The sodium-potassium pump: three sodium out, two potassium in, one ATP' },
        { kind: 'photo', box: MR, builds: [1], img: 'motm-sodium-potassium-pump.jpg', diagram: true, credit: motm, alt: 'The real sodium-potassium pump spanning a membrane' }
      ]
    },
    {
      id: 'proton', title: 'Proton pumps', mins: [20.1, 22.4],
      builds: [{}, { prompt: 'A bucket on a pulley, pulled up. When you let go, what does that generate?' }, {}],
      items: [
        { kind: 'points', box: [50, 115, 1480, 150], noLit: true, lines: [{ t: 'Active transport works against diffusion via ATP', at: 0 }, { t: 'Ion pumps indirectly control the flow of water', at: 0 }] },
        { kind: 'fig', box: [40, 250, 1520, 530], fig: 'protonPump', builds: [0, 2] }
      ]
    },
    {
      id: 'porters', title: 'Uniporters, symporters, antiporters', mins: [22.4, 25.7],
      builds: [{}, { prompt: 'For tonicity, which of these helps, and which makes it worse?' }, {}],
      items: [
        { kind: 'photo', box: [200, 110, 1200, 560], img: 'os-5-17-porters.jpg', diagram: true, credit: os('5.17', 'modification of work by "Lupask"/Wikimedia Commons'), alt: 'A uniporter moves one thing; a symporter moves two the same way; an antiporter moves two opposite ways' },
        { kind: 'points', box: [200, 680, 1200, 100], cls: 'plain', noLit: true, builds: [2], lines: [{ t: 'Antiporter: one in, one out', at: 2 }] }
      ]
    },
    {
      id: 'activity', title: 'Activity!', mins: [25.7, 25.9],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 140, 1480, 560], cls: 'big', noLit: true, lines: [{ t: 'The sodium-potassium pump: what kind of carrier protein is it?', at: 0 }, { t: 'Write it down; hand it in at the end', at: 0 }] }]
    },
    {
      id: 'cotransport', title: 'Cotransporters', mins: [25.9, 27.2],
      builds: [{}],
      items: [
        menu(2, 'cotransporters use one gradient to move another thing'),
        { kind: 'photo', box: MR, img: 'os-5-19-cotransport.jpg', diagram: true, credit: os('5.19'), alt: 'Secondary active transport: sodium flowing down its gradient carries glucose in against its own' }
      ]
    },
    {
      id: 'exo', title: 'Exocytosis', mins: [27.2, 30.5],
      builds: [{}, {}],
      items: [
        menu(2, 'exocytosis: the cell uses energy to "spit out" something'),
        { kind: 'photo', box: MR, builds: [0], img: 'os-5-23-exocytosis.jpg', diagram: true, credit: os('5.23', 'Mariana Ruiz Villarreal'), alt: 'Exocytosis: a vesicle fuses with the plasma membrane and releases its contents' },
        { kind: 'photo', box: [760, 110, 640, 670], builds: [1], img: 'gs-insulin-release.jpg', size: [800, 1365], credit: 'David S. Goodsell, RCSB PDB-101, CC BY 4.0', alt: 'Painting of a pancreas cell releasing insulin from a vesicle that has opened to the outside',
          marks: [{ t: 'insulin', p: [0.30, 0.30], l: [0.30, 0.12] }, { t: 'vesicle opens', p: [0.53, 0.665], l: [0.70, 0.56] }, { t: 'outside the cell', p: [0.55, 0.85], l: [0.50, 0.95] }] }
      ]
    },
    {
      id: 'endo', title: 'Endocytosis', mins: [30.5, 35],
      builds: [{}, { prompt: 'A vesicle and a lysosome touch. What do they do?' }, {}, {}, {}],
      items: [
        menu(2, 'endocytosis: the cell uses energy to "swallow" something'),
        { kind: 'photo', box: MR, builds: [0, 1], img: 'os-5-20-phagocytosis.jpg', diagram: true, credit: os('5.20', 'Mariana Ruiz Villarreal'), alt: 'Phagocytosis: the membrane surrounds a large particle and pinches off around it' },
        { kind: 'photo', box: MR, builds: [2], img: 'os-5-21-pinocytosis.jpg', diagram: true, credit: os('5.21', 'Mariana Ruiz Villarreal'), alt: 'Pinocytosis: the membrane folds in around a little extracellular fluid' },
        { kind: 'photo', box: MR, builds: [3], img: 'os-5-22-receptor-endocytosis.jpg', diagram: true, credit: os('5.22', 'Mariana Ruiz Villarreal'), alt: 'Receptor-mediated endocytosis: receptors grab one kind of molecule; a clathrin-coated vesicle forms' },
        { kind: 'photo', box: MR, builds: [4], img: 'motm-clathrin.png', credit: motm, alt: 'A clathrin cage, the coat around a coated vesicle, with one three-legged clathrin unit picked out' }
      ]
    },
    {
      id: 'enzymes', title: 'Cell membrane proteins: enzymes', mins: [35, 40.4],
      builds: [{}, { prompt: 'Eukaryotic or prokaryotic: why can eukaryotic cells be bigger?' }, {}],
      items: [
        menu(3, 'catalyze reactions; folded membranes give them room'),
        { kind: 'photo', box: [590, 110, 970, 560], img: 'os-4-14-mitochondrion-tem.jpg', credit: os('4.14', 'Matthew Britton'), alt: 'A mitochondrion: the folded inner membrane (cristae) packs in surface area for enzymes' },
        { kind: 'points', box: [600, 690, 960, 90], cls: 'plain', noLit: true, builds: [2], lines: [{ t: 'More membranes: more surface for the enzymes', at: 2 }] }
      ]
    },
    {
      id: 'signal', title: 'Cell membrane proteins: signal transduction', mins: [40.4, 42.5],
      builds: [{}, {}],
      items: [
        menu(4, 'one cell releases a signal; another cell\'s membrane protein lets it in or passes it on'),
        { kind: 'photo', box: [600, 110, 700, 670], builds: [0], img: 'os-35-15-synapse.jpg', diagram: true, credit: os('35.15'), alt: 'A chemical synapse: vesicles release neurotransmitter, which opens ligand-gated channels on the next cell' },
        { kind: 'photo', box: MR, builds: [1], img: 'motm-ach-receptor.png', credit: motm, alt: 'The acetylcholine receptor: a channel that opens when acetylcholine binds' }
      ]
    },
    {
      id: 'recognition', title: 'Cell membrane proteins: cell recognition', mins: [42.5, 44.8],
      builds: [{}, {}, { prompt: 'When they bind, what happens to the shape of each protein?' }, {}],
      items: [
        menu(5, 'proteins on one cell bind matching proteins on another', [0]),
        { kind: 'photo', box: MR, builds: [0], img: 'os-42-14-nk-cells.jpg', diagram: true, credit: os('42.14'), alt: 'A natural killer cell recognizes MHC I on a healthy cell and leaves it; it kills an infected cell with no MHC I' },
        { kind: 'fig', box: FULL, fig: 'recognize', builds: [1, 2, 3] }
      ]
    },
    {
      id: 'junctions', title: 'Cell membrane proteins: intercellular junctions', mins: [44.8, 48.2],
      builds: [{}, {}, {}, {}],
      items: [
        { kind: 'points', box: ML, cls: 'small', lines: [{ t: 'Gap junctions: tunnels between cells', sub: 'connexins', at: 0 }, { t: 'Adhering junctions: connect microfilaments', sub: 'cadherins; easy to undo', at: 1 },
          { t: 'Tight junctions: seal off the gaps fully', at: 2 }, { t: 'Desmosomes: anchor intermediate filaments', sub: 'rivets', at: 3 }] },
        { kind: 'photo', box: MR, builds: [0], img: 'os-4-31-gap-junction.jpg', diagram: true, credit: os('4.31', 'Mariana Ruiz Villarreal'), alt: 'A gap junction: connexons line a pore between two cells' },
        { kind: 'photo', box: MR, builds: [1], img: 'motm-cadherin.png', credit: motm, alt: 'Cadherin: a long protein reaching out of the membrane to grip its partner on the next cell' },
        { kind: 'photo', box: MR, builds: [2], img: 'os-4-29-tight-junction.jpg', diagram: true, credit: os('4.29', 'Mariana Ruiz Villarreal'), alt: 'A tight junction: strands of membrane proteins stitch two cells together' },
        { kind: 'photo', box: MR, builds: [3], img: 'os-4-30-desmosome.jpg', diagram: true, credit: os('4.30', 'Mariana Ruiz Villarreal'), alt: 'A desmosome: cadherins and plaques riveting two cells, intermediate filaments anchored inside' }
      ]
    },
    {
      id: 'plasmodesmata', title: 'Plasmodesmata of plant cells', mins: [48.2, 50],
      builds: [{}],
      items: [
        { kind: 'points', box: [50, 120, 600, 650], lines: [{ t: 'Basically gap junctions', at: 0 }, { t: 'Ions and molecules move freely', at: 0 }, { t: 'Organelles can\'t', at: 0 }, { t: 'A desmotubule runs through, joining the smooth ER of both cells', at: 0 }] },
        { kind: 'photo', box: [700, 160, 840, 560], img: 'os-4-28-plasmodesma.jpg', diagram: true, credit: os('4.28'), alt: 'A plasmodesma: a channel through two plant cells\' walls joining their cytoplasm' }
      ]
    }
  ];
  root.LECTURE = { id: 'lec11', short: 'Lecture 11', title: 'Tonicity, transport, and junctions', segments };
})(this);
