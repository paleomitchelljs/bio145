/* Lecture 6: protein folding and what holds it, denaturing, nucleic acids, then questions before Exam 1. Order from the
 * 2026 recording (Courses/transcripts/145/transcripts/raw/2026_exam01_lec06_transcript.txt); pictures after
 * lec_chpt03.pptx slides 32-44 and homework 6. The screen follows lecture 1's rules (see the top of lec01/content.js):
 * the slide shows what JM would draw or point at, a prompt is only a question he puts to the room, words on a slide
 * are labels.
 *
 * "CUT the PY" (C, U, T are the pyrimidines; a pie is one ring) came from a student after class; JM: "I'm going to use
 * that." It is the last build of the bases figure. The questions at the end are the room's, so that segment is the
 * bonds table with his prompt; the extra segment (X) holds figures for the questions students asked in 2026.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const X = (n) => Array.from({ length: n }, () => ({ extra: true }));
  const os = (fig, who) => `OpenStax Biology 2e, Fig. ${fig}${who ? ` (${who})` : ''}, CC BY 4.0`;
  const motm = 'David S. Goodsell, RCSB PDB-101 Molecule of the Month, CC BY 4.0';
  const segments = [
    {
      id: 'title', title: 'Folding, and nucleic acids', noHead: true, mins: [0, 0.5],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 6 · Chapter 3', text: 'Folding, and nucleic acids' }]
    },
    {
      id: 'logistics', title: 'Before the exam', mins: [0.5, 3.3],
      builds: [{}],
      items: [{
        kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true,
        lines: [{ t: 'This weekend: rewrite your notes onto the scaffold', at: 0 }, { t: 'Monday: hand it in, then take Exam 1', at: 0 }, { t: 'It counts as an active-learning assignment', at: 0 }]
      }]
    },
    {
      id: 'chains', title: 'Building chains', mins: [3.3, 5.9],
      builds: [{}],
      items: [{ kind: 'fig', box: FULL, fig: 'slots' }]
    },
    {
      id: 'levels', title: 'Four levels', mins: [5.9, 6.9],
      builds: [{}],
      items: [{ kind: 'fig', box: [40, 160, 1520, 440], fig: 'levelChain' }]
    },
    {
      id: 'sequence', title: 'Sequence and shape', mins: [6.9, 7.9],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'twoChains' }]
    },
    {
      id: 'function', title: 'Shape and function', mins: [7.9, 9.6],
      builds: none(3),
      items: [
        { kind: 'fig', box: FULL, fig: 'mirror', builds: [0] },
        { kind: 'fig', box: FULL, fig: 'bindShape', builds: [1, 2] }
      ]
    },
    {
      id: 'fold', title: 'Folding', mins: [9.6, 11.3],
      builds: [{}],
      items: [{ kind: 'fold', id: 'f1', box: [40, 110, 1520, 660] }]
    },
    {
      id: 'holds', title: 'What holds a fold', mins: [11.3, 14.1],
      builds: none(5),
      items: [{ kind: 'fig', box: FULL, fig: 'holds' }]
    },
    {
      id: 'complexes', title: 'Hemoglobin and collagen', mins: [14.1, 15.8],
      builds: none(3),
      items: [
        { kind: 'fig', box: FULL, fig: 'hemoCollagen', builds: [0, 1] },
        { kind: 'fig', box: FULL, fig: 'realHemoCollagen', builds: [2] }
      ]
    },
    {
      id: 'denature', title: 'Denaturation', mins: [15.8, 18.6],
      builds: [{}, { prompt: 'What color is the egg when you first crack it into a hot pan?' }, { prompt: 'Solid or liquid?' }, {}],
      items: [
        { kind: 'fold', id: 'f2', box: [40, 110, 1520, 660], builds: [0], start: 1, heat: true },
        { kind: 'fig', box: FULL, fig: 'egg', builds: [1, 2, 3] }
      ]
    },
    {
      id: 'nucleotide', title: 'Nucleotides', mins: [18.6, 20.1],
      builds: [{ prompt: 'Pentose: what does that mean?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'nucleotide' }]
    },
    {
      id: 'sugars', title: 'Ribose and deoxyribose', mins: [20.1, 21.1],
      builds: [{}],
      items: [{ kind: 'fig', box: FULL, fig: 'riboDeoxy' }]
    },
    {
      id: 'bases', title: 'Purines and pyrimidines', mins: [21.1, 23.5],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'bases' }]
    },
    {
      id: 'pairing', title: 'Base pairing', mins: [23.5, 30],
      builds: [{}, {}, {}, {}, { prompt: 'Can I connect A to C?' }],
      items: [
        { kind: 'fig', box: FULL, fig: 'twoBonds', builds: [0, 1] },
        { kind: 'fig', box: FULL, fig: 'fingers', builds: [2, 3] },
        { kind: 'basePair', id: 'b1', box: [40, 110, 1520, 660], builds: [4] }
      ]
    },
    {
      id: 'other', title: 'Other nucleotides', mins: [30, 32.7],
      builds: [{ prompt: 'Cyclic adenosine monophosphate: what do you think it\'s related to?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'otherNuc' }]
    },
    {
      id: 'dnarna', title: 'DNA and RNA', mins: [32.7, 33.2],
      builds: [{}],
      items: [{ kind: 'fig', box: FULL, fig: 'dnaRna' }]
    },
    {
      id: 'trna', title: 'tRNA', mins: [33.2, 34.9],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'trnaLoops' }]
    },
    {
      id: 'ribosome', title: 'The ribosome', mins: [34.9, 35.9],
      builds: none(2),
      items: [
        { kind: 'fig', box: FULL, fig: 'ribosome', builds: [0] },
        { kind: 'photo', box: [340, 110, 920, 670], builds: [1], img: 'motm-ribosome.png', size: [690, 595], credit: motm, alt: 'A real bacterial ribosome, every atom drawn: the small subunit in green over the large subunit in blue',
          marks: [{ t: 'small subunit', p: [0.50, 0.40], l: [0.20, 0.10] }, { t: 'large subunit', p: [0.86, 0.62], l: [0.90, 0.90] }] }
      ]
    },
    {
      id: 'questions', title: 'Four macromolecules', mins: [35.9, 50],
      builds: [{}, { prompt: 'What have we got?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'bondTable', opts: { all: true } }]
    },
    {
      id: 'qfigs', title: 'Extra: for questions', extra: true, mins: [50, 51],
      builds: X(3),
      items: [
        { kind: 'fig', box: FULL, fig: 'groups', builds: [0], all: true },
        { kind: 'fig', box: FULL, fig: 'alphaBetaQ', builds: [1] },
        { kind: 'photo', box: [300, 110, 1000, 660], builds: [2], img: 'os-34-08-ruminant-stomachs.jpg', credit: os('34.8'), alt: 'A ruminant\'s four stomach chambers: rumen, reticulum, omasum, abomasum', diagram: true }
      ]
    }
  ];
  root.LECTURE = { id: 'lec06', short: 'Lecture 6', title: 'Folding, and nucleic acids', segments };
})(this);
