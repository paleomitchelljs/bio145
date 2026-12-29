/* Lecture 31: translation, the other RNAs, and how long an mRNA lasts (chapter 15). Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam05_lec31_transcript.txt); several answers come from the student
 * question cards (2026_exam05_lec31_studentQuestions.txt; no names on screen). Pictures after lec_chpt15_newbook.pptx.
 *
 * Corrected on screen (see HANDOFF.md): eukaryotes also put many ribosomes on one mRNA (he said one at a time); the rRNA
 * used to tell bacteria apart is the 16S (in the 30S subunit); proteins for the cytosol are made on free ribosomes,
 * only secreted and membrane proteins go into the rough ER; one microRNA turns down many mRNAs through matching sites
 * they share (often in the 3' UTR), not by matching a common coding motif like a kinase's phosphate-binding site.
 * Kept off screen: "DNA's half-life is thousands of years"; the unanswered question about the T in the tRNA diagram
 * (it's ribothymidine, a modified U, in the TΨC loop: an answer he promised for Monday).
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Translation and RNA\'s lifespan', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 31 · Chapter 15', text: 'Translation and RNA\'s lifespan' }]
    },
    {
      id: 'exams', title: 'The last two exams', mins: [0.3, 4],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'Exam 5, next Friday: chapters 14, 15, 16', at: 0 },
        { t: 'Final: about 15 questions on the last chapter, about 85 from everything before', sub: 'some questions repeat from earlier exams, on purpose', at: 0 }] }]
    },
    {
      id: 'pols', title: 'Polymerases I, II, III', mins: [4, 5],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 150, 1480, 560], fig: 'pols3' }]
    },
    {
      id: 'trna', title: 'tRNA', mins: [5, 13],
      builds: [{}, { prompt: 'Anticodon AAG. What\'s the codon on the mRNA?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'trna' }]
    },
    {
      id: 'ape', title: 'The ribosome', mins: [13, 19],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'ape' }]
    },
    {
      id: 'where', title: 'Where it happens', mins: [19, 22],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'where' }]
    },
    {
      id: 'rrnaTree', title: 'A slow clock', mins: [22, 24],
      builds: [{}],
      items: [{ kind: 'photo', box: [800, 120, 740, 640], img: 'os-1-17-woese-tree.jpg', diagram: true, credit: 'OpenStax Biology 2e, Fig. 1.17 (Eric Gaba; NASA Astrobiology Institute), CC BY 4.0', alt: 'The tree of life drawn from ribosomal RNA: Bacteria, Archaea, Eukarya' },
        { kind: 'points', box: [60, 120, 700, 640], cls: 'big', noLit: true, lines: [{ t: 'Every living thing makes proteins on ribosomes', at: 0 },
        { t: 'Ribosomal RNA changes very slowly: compare it (16S) to tell old bacterial lineages apart', at: 0 }] }]
    },
    {
      id: 'polysome', title: 'Bacteria, in parallel', mins: [24, 27],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'polysome' }]
    },
    {
      id: 'tradeoff', title: 'A costly choice', mins: [27, 31],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 320], fig: 'insulinBug' },
        { kind: 'points', box: [60, 120, 1480, 640], noLit: true, lines: [{ t: 'Like warm blood: burn energy for control', sub: 'stable temperature, enzymes tuned to it; at a steep cost', at: 0 },
        { t: 'Bacteria will make any protein you hand them: insulin from a plasmid', at: 0 }] }]
    },
    {
      id: 'sugar', title: 'Why RNA doesn\'t last', mins: [31, 36],
      builds: [{ prompt: 'What\'s different between ribose and deoxyribose?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'sugar' }]
    },
    {
      id: 'twopercent', title: 'Two percent', mins: [36, 37],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'twopercent' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'About 2% of our genome codes for protein', at: 0 },
        { t: 'Spliced-out introns just fall apart into nucleotides', at: 0 }] }]
    },
    {
      id: 'rnai', title: 'Interfering RNA', mins: [37, 43],
      builds: [{}, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'rnai' }]
    },
    {
      id: 'rnatypes', title: 'The RNA family', mins: [43, 45],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'rnatypes' }]
    },
    {
      id: 'notebook', title: 'Don\'t touch the notebook', mins: [45, 46],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'notebook' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'DNA is the lab notebook; mRNA is the copy you work on', at: 0 },
        { t: 'Most regulation: how many copies, and how fast they break down', at: 0 }] }]
    },
    {
      id: 'halflife', title: 'How long an mRNA lasts', mins: [46, 49],
      builds: [{ prompt: 'How long is E. coli\'s life cycle?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'halflife' }]
    },
    {
      id: 'knobs', title: 'Turning a finished mRNA up or down', mins: [49, 52],
      builds: none(5),
      items: [{ kind: 'fig', box: FULL, fig: 'knobs' }]
    }
  ];
  root.LECTURE = { id: 'lec31', short: 'Lecture 31', title: 'Translation and RNA\'s lifespan', segments };
})(this);
