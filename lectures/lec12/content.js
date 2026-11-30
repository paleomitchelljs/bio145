/* Lecture 12: cell communication. Built on JM's PowerPoint, lec_chpt09.pptx ("Chapter 9: Cell Communication"; the
 * same deck is also saved as lec_chpt6.pptx), slides 1-19 in order with their text; in 2026 he stopped after the
 * receptor types and took exam questions, so slides 20-33 are an extra segment. The recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam02_lec12_transcript.txt) supplies the prompts and his board
 * example of two signals. Figures: OpenStax Biology 2e chapter 9, an OpenStax Anatomy and Physiology figure the
 * PowerPoint already used, a Wikimedia Wnt diagram; drawn: the stages, the PowerPoint's pathway overview, his board
 * example, the limb network.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const L = [50, 120, 650, 650], R = [720, 110, 840, 670];
  const X = (n) => Array.from({ length: n }, () => ({ extra: true }));
  const os = (fig, who) => `OpenStax Biology 2e, Fig. ${fig}${who ? ` (${who})` : ''}, CC BY 4.0`;
  const segments = [
    {
      id: 'title', title: 'Cell communication', noHead: true, mins: [0, 0.4],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 12 · Chapter 9', text: 'Cell communication' }]
    },
    {
      id: 'logistics', title: 'Before we start', mins: [0.4, 3.4],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true,
        lines: [{ t: 'Exam 2: Wednesday', sub: 'mostly the cell, the organelles, the membranes', at: 0 }, { t: 'Cell communication: what we do in lecture', at: 0 }] }]
    },
    {
      id: 'wnt', title: 'Chapter 9: Cell communication', mins: [3.4, 8],
      builds: [{}],
      items: [{ kind: 'photo', box: [260, 110, 1080, 670], img: 'wm-wnt-pathway.jpg', diagram: true, credit: 'Gpruett2, Wikimedia Commons, CC BY-SA 3.0', alt: 'The canonical Wnt pathway without Wnt and with Wnt: Wnt binds Frizzled outside; a chain of proteins inside; β-catenin reaches the DNA' }]
    },
    {
      id: 'feedback', title: 'Keeping homeostasis', mins: [8, 11.8],
      builds: [{}],
      items: [{ kind: 'photo', box: [300, 105, 1000, 680], img: 'osap-17-negative-feedback.jpg', diagram: true, credit: 'OpenStax Anatomy and Physiology 2e, section 17.2, CC BY 4.0', alt: 'Negative feedback: the hypothalamus senses low glucocorticoids, releases CRH, the adrenal glands release glucocorticoids, the hypothalamus stops' }]
    },
    {
      id: 'types', title: 'Types of cell signals', mins: [11.8, 14.6],
      builds: [{}, {}, {}],
      items: [
        { kind: 'fig', box: L, fig: 'matched' },
        { kind: 'photo', box: [740, 105, 820, 680], img: 'os-9-2-signal-forms.jpg', diagram: true, credit: os('9.2'), alt: 'Forms of chemical signaling: autocrine, across gap junctions, paracrine, endocrine through the bloodstream' }
      ]
    },
    {
      id: 'stages', title: 'Stages of cell signals', mins: [14.6, 16.4],
      builds: Array.from({ length: 5 }, () => ({})),
      items: [{ kind: 'fig', box: [40, 200, 1520, 460], fig: 'stages' }]
    },
    {
      id: 'send', title: '1. A cell sends a signal · 2. Reception', mins: [16.4, 21.5],
      builds: [{}, {}],
      items: [{ kind: 'points', box: [60, 120, 1480, 650], lines: [
        { t: 'The cell must make and release the signaling molecule', sub: 'which means a gene for it, made only when and where it\'s wanted', at: 0 },
        { t: 'If the target cells aren\'t nearby, the signal must travel to them', sub: 'diffusion nearby; the bloodstream or a neuron farther away', at: 0 },
        { t: 'Receptors: large proteins (or glycoproteins) that bind one kind of signal', at: 1 },
        { t: 'Most signals bind on the surface and never enter the cell', sub: 'cholesterol-based hormones are the exception', at: 1 }] }]
    },
    {
      id: 'transduce', title: '3. Signal transduction · 4. Response', mins: [21.5, 25.3],
      builds: [{}, {}, {}],
      items: [
        { kind: 'fig', box: [40, 100, 1520, 360], fig: 'ticket' },
        { kind: 'points', box: [60, 480, 1480, 300], lines: [
          { t: 'Transduction: the cell interprets the signal', sub: 'turn the outside signal into an inside one, then relay it, molecule to molecule', at: 0 },
          { t: 'Response: the last molecule in the relay changes some cell process', sub: 'open or close ion channels · turn specific genes on or off', at: 1 },
          { t: 'Transient: the cell ends the signal', sub: 'so it can respond to the next one', at: 2 }] }]
    },
    {
      id: 'overview', title: 'Overview of cell signaling', mins: [25.3, 28.9],
      builds: [{}, { prompt: 'To sit across the membrane, what does part of the receptor have to be?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'overview' }]
    },
    {
      id: 'board', title: 'Two signals', mins: [28.9, 35.6],
      builds: [{}, {}, {}, { prompt: 'Does the circle signal on its own have one meaning?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'twoSignals' }]
    },
    {
      id: 'limb', title: 'An example (don\'t sweat details)', mins: [35.6, 40.9],
      builds: [{}, {}, { prompt: 'Right arm, left arm: how do they stop growing at the same time?' }],
      items: [
        { kind: 'fig', box: [40, 110, 900, 640], fig: 'limb', builds: [0, 1, 2] },
        { kind: 'photo', box: [980, 110, 560, 670], builds: [1, 2], img: 'os-9-15-mouse-foot.jpg', credit: os('9.15', 'Michal Mañas'), alt: 'A mouse embryo\'s foot: tissue between the toes that cell death (apoptosis) will remove' }
      ]
    },
    {
      id: 'receptors', title: 'Cell receptor types', mins: [40.9, 41.8],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 650], cls: 'big', noLit: true, lines: [{ t: 'Ion channel-linked receptors', sub: 'ligand-gated: a gate opens or closes', at: 0 },
        { t: 'G protein-linked receptors', sub: 'G protein-coupled', at: 0 }, { t: 'Enzyme-linked receptors', sub: 'tyrosine kinases', at: 0 }, { t: 'Intracellular receptors', sub: 'steroid hormone receptors', at: 0 }] }]
    },
    {
      id: 'channel', title: '(1) Ion channel-linked receptors', mins: [41.8, 43.2],
      builds: [{}],
      items: [
        { kind: 'points', box: L, lines: [{ t: 'Transmembrane channels', at: 0 }, { t: 'Turn a chemical signal into an electrical one', at: 0 }, { t: 'Open or close when the ligand binds', at: 0 }, { t: 'Example: the acetylcholine receptor', at: 0 }] },
        { kind: 'photo', box: R, img: 'os-9-5-ion-channel-receptor.jpg', diagram: true, credit: os('9.5'), alt: 'A gated ion channel: the signaling molecule binds and the pore opens to ions' }
      ]
    },
    {
      id: 'gpcr', title: '(2) G protein-linked receptors', mins: [43.2, 44.2],
      builds: [{}],
      items: [
        { kind: 'points', box: L, lines: [{ t: 'Transmembrane proteins', sub: 'a binding domain outside, a G protein activation domain inside', at: 0 }, { t: 'Couple the signal to a pathway inside', at: 0 }, { t: 'Example: odor receptors', at: 0 }, { t: 'GTP: like ATP, with guanine', at: 0 }] },
        { kind: 'photo', box: [740, 105, 820, 680], img: 'os-9-6-g-protein.jpg', diagram: true, credit: os('9.6'), alt: 'The G protein cycle: the signal binds the receptor; the G protein swaps GDP for GTP; its α subunit leaves and triggers a response; GTP becomes GDP' }
      ]
    },
    {
      id: 'rtk', title: '(3) Enzyme-linked receptors', mins: [44.2, 45.9],
      builds: [{}],
      items: [
        { kind: 'points', box: L, lines: [{ t: 'Transmembrane proteins', sub: 'a binding domain outside, an enzyme domain inside', at: 0 }, { t: 'Receptor tyrosine kinases (RTKs)', sub: 'move a phosphate from ATP onto a tyrosine', at: 0 }, { t: 'Phosphorylation: next unit', at: 0 }] },
        { kind: 'photo', box: [880, 105, 520, 680], img: 'os-9-8-receptor-tyrosine-kinase.jpg', diagram: true, credit: os('9.8'), alt: 'A receptor tyrosine kinase: two receptors pair when the signal binds, and phosphorylate tyrosines inside' }
      ]
    },
    {
      id: 'intracellular', title: '(4) Intracellular receptors', mins: [45.9, 46.3],
      builds: [{}],
      items: [
        { kind: 'points', box: L, lines: [{ t: 'In the cytosol or the nucleus', at: 0 }, { t: 'Transcription factors: they regulate specific genes', at: 0 }, { t: 'The ligands are small and hydrophobic: they cross the membrane', at: 0 }, { t: 'Example: steroid hormone receptors', at: 0 }] },
        { kind: 'photo', box: R, img: 'os-9-4-intracellular-receptor.jpg', diagram: true, credit: os('9.4'), alt: 'A hydrophobic signal crosses the membrane, binds a receptor inside, and the pair binds DNA' }
      ]
    },
    {
      id: 'junctions', title: 'Questions: cell junctions', mins: [46.3, 50],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 650], noLit: true, lines: [{ t: 'Desmosomes: rivets; where cells are under stress', at: 0 }, { t: 'Tight junctions: sewn shut; epithelia, the gut', at: 0 },
        { t: 'Gap junctions: channels straight through; the heart', at: 0 }, { t: 'Plasmodesmata: plant cells; the ER runs through', at: 0 }, { t: 'Adherens junctions: cadherins; come apart and back together', at: 0 }] }]
    },
    {
      id: 'more', title: 'Extra: the rest of the slides', extra: true, mins: [50, 50],
      builds: X(4),
      items: [
        { kind: 'points', box: [60, 120, 1480, 300], cls: 'small', builds: [0], lines: [{ t: 'Activity: which receptor type is the insulin receptor?', sub: 'ion channel-linked · G protein-linked · enzyme-linked · intracellular', at: 0 },
          { t: 'Signal cascades: each step a molecular switch, on or off', sub: 'switched by adding or removing phosphates: kinases and phosphatases', at: 0 }] },
        { kind: 'points', box: L, cls: 'small', builds: [1], lines: [{ t: 'cAMP', sub: 'the G protein, with GTP, activates adenylyl cyclase; it makes cyclic AMP from ATP; cAMP activates protein kinases (such as protein kinase A)', at: 1 }] },
        { kind: 'photo', box: [740, 200, 820, 400], builds: [1], img: 'os-9-12-camp.jpg', diagram: true, credit: os('9.12'), alt: 'Adenylyl cyclase makes cyclic AMP from ATP' },
        { kind: 'points', box: [60, 120, 1480, 650], cls: 'small', builds: [2], lines: [{ t: 'The response is amplified', sub: 'one signaling molecule can change millions of molecules at the end of a cascade', at: 2 },
          { t: 'Examples of responses', sub: 'ion channels open or close · enzyme activity changes · genes turn on or off', at: 2 },
          { t: 'Ras pathways', sub: 'some tyrosine kinase receptors use small G proteins (Ras); the cascade ends in cell division', at: 2 }] },
        { kind: 'points', box: [60, 120, 1480, 650], cls: 'small', builds: [3], lines: [{ t: 'Examples: taste (sugar closes K⁺ channels) · smell (an odorant opens Na⁺ channels)', at: 3 },
          { t: 'Heart rate: norepinephrine → G protein → Ca²⁺ channels open more easily', at: 3 }, { t: 'Estrogen, testosterone (intracellular) · oxytocin (cAMP as second messenger)', at: 3 }] }
      ]
    }
  ];
  root.LECTURE = { id: 'lec12', short: 'Lecture 12', title: 'Cell communication', segments };
})(this);
