/* Lecture 33: the lac operon, histone marks, and a review built on the students' questions (chapters 15-16). Order from
 * the 2026 recording (Courses/transcripts/145/transcripts/raw/2026_exam05_lec33_transcript.txt); questions from the
 * lec31 and lec32 student-question files (no names on screen). Pictures after lec_chpt16.pptx and
 * lec_chpt16_e05_wrapup.pptx.
 *
 * Corrected on screen (see HANDOFF.md): allolactose, made from lactose, is what binds the repressor; "me3" means three
 * methyl groups (he said the 3rd position); cytosine decays into uracil (he said uracil decays into cytosine), which is
 * why DNA uses T; LINEs encode their own reverse transcriptase (he said they code for no protein and copy themselves as
 * RNA); introns' group II origin is shown as the leading hypothesis. Off screen: insulin's signal as "a transmembrane
 * protein broken into a transcription factor" (insulin works through a receptor kinase cascade).
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Regulation and the RNA zoo', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 33 · Chapters 15–16', text: 'Regulation and the RNA zoo' }]
    },
    {
      id: 'plan', title: 'Today', mins: [0.3, 2],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'Exam Friday: chapters 14, 15, 16', at: 0 },
        { t: 'The lac operon and histone marks, then your 70 questions', at: 0 }] }]
    },
    {
      id: 'needs', title: 'A bacterium\'s problem', mins: [2, 5],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 400, 1480, 370], fig: 'lacNeeds' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'No lactose: don\'t make lactase', at: 0 }, { t: 'Lactose and glucose: a little', at: 0 },
        { t: 'Lactose, no glucose: a lot', sub: 'with no senses: only concentrations of chemicals', at: 0 }] }]
    },
    {
      id: 'lac', title: 'The lac operon', mins: [5, 16],
      builds: [{}, { prompt: 'The operator: what is it made of? The repressor?' }, { prompt: 'What would make sense to bind the repressor?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'lac' }]
    },
    {
      id: 'reporter', title: 'Still useful', mins: [16, 17],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'A lab reporter: add lactose, and cells with a working construct turn blue', sub: 'like the GFP tag in lab', at: 0 }] }]
    },
    {
      id: 'histone', title: 'Histone marks', mins: [17, 23],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'histone' }]
    },
    {
      id: 'setup', title: 'Transcription, reviewed', mins: [23, 28],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'setup' }]
    },
    {
      id: 'layers', title: 'The layers of regulation', mins: [28, 33],
      builds: none(6),
      items: [{ kind: 'fig', box: FULL, fig: 'layers' }]
    },
    {
      id: 'zoo', title: 'The RNA zoo', mins: [33, 36],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'zoo' }]
    },
    {
      id: 'nested', title: 'Replicators all the way down', mins: [36, 41],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'nested' }]
    },
    {
      id: 'origin', title: 'Where introns came from', mins: [41, 46],
      builds: [{}, { prompt: 'What are the only three effects it can have on you?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'origin' }]
    },
    {
      id: 'motif', title: 'How the spliceosome finds an intron', mins: [46, 48],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'motif' }]
    },
    {
      id: 'translation', title: 'Translation, reviewed', mins: [48, 49],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], noLit: true, lines: [{ t: 'Start codon in the P site; each new tRNA enters the A site', at: 0 },
        { t: 'Ratchet one codon along; the empty tRNA leaves from the E site', at: 0 }, { t: 'Stop codon: a release factor binds and the ribosome lets go', at: 0 }] }]
    },
    {
      id: 'thymine', title: 'The T in the tRNA', mins: [49, 51],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'thymine' }]
    },
    {
      id: 'polya', title: 'And no U in the tail', mins: [51, 52],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'The "U" was the UTR label next to the tail: the 3′ UTR comes before the poly-A tail', at: 0 }] }]
    }
  ];
  root.LECTURE = { id: 'lec33', short: 'Lecture 33', title: 'Regulation and the RNA zoo', segments };
})(this);
