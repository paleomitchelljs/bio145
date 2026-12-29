/* Lecture 30: RNA, transcription, and eukaryotic mRNA processing (chapter 15). Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam05_lec30_transcript.txt); pictures after lec_chpt15_newbook.pptx.
 *
 * Corrected on screen (see HANDOFF.md): transcription starts just past the promoter and runs past the stop codon (he
 * said polymerase starts at the start codon and stops at the stop codon; the UTRs he then described are transcribed);
 * exons are expressed and kept, introns intervene and are cut out (his naming explanation got them crossed). The
 * self-copying ribozyme is QT45: 45 nucleotides, copies itself and its complement in eutectic ice, ~94% per-nucleotide
 * fidelity (Gianni et al., Science 391:1022, 2026; PMID 41678588). Kept off screen: "bacteria 35 million years,
 * mammals 1 million" (about 3.5 billion and 200 million).
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Transcription and editing', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 30 · Chapter 15', text: 'Transcription and editing' }]
    },
    {
      id: 'exam', title: 'For the exam: chapter 14', mins: [0.3, 3],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'The level we covered in class', sub: 'semiconservative replication and why it matters; many origins vs one; not the details of primase or ligase', at: 0 },
        { t: 'Sequencing comes with the next chapter', at: 0 }] }]
    },
    {
      id: 'recap', title: 'The code, again', mins: [3, 5],
      builds: [{}],
      items: [{ kind: 'photo', box: [800, 120, 740, 640], img: 'os-15-4-codon-table.jpg', diagram: true, credit: 'OpenStax Biology 2e, Fig. 15.4 (modification of work by NIH), CC BY 4.0', alt: 'The codon table: 64 codons, 20 amino acids and 3 stops' },
        { kind: 'points', box: [60, 120, 700, 640], cls: 'big', noLit: true, lines: [{ t: 'Redundant: GGG and GGU are both glycine', at: 0 }, { t: 'Universal: the same anticodon carries the same amino acid in everything', at: 0 }] }]
    },
    {
      id: 'rnas', title: 'RNA does the work', mins: [5, 12],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'rnas' }]
    },
    {
      id: 'bubble', title: 'Transcription', mins: [12, 17],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'bubble' }]
    },
    {
      id: 'pols', title: 'Three RNA polymerases', mins: [17, 20],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'pols' }]
    },
    {
      id: 'target', title: 'Finding the gene', mins: [20, 26],
      builds: [{ prompt: 'How big is a protein next to two meters of DNA? Can it look for the gene?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'target' }]
    },
    {
      id: 'ietm', title: 'Start, copy, stop', mins: [26, 29],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'ietm' }]
    },
    {
      id: 'operon', title: 'Bacteria: all at once', mins: [29, 34],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'operon' }]
    },
    {
      id: 'mrna', title: 'A eukaryotic mRNA', mins: [34, 38],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'mrna' }]
    },
    {
      id: 'splice', title: 'Introns and exons', mins: [38, 42],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'splice' }]
    },
    {
      id: 'enhancer', title: 'Enhancers', mins: [42, 44],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'enhancer' }]
    },
    {
      id: 'altsplice', title: 'Alternative splicing', mins: [44, 47],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'altsplice' }]
    },
    {
      id: 'ribosome', title: 'Out to the ribosome', mins: [47, 50],
      builds: [{}, { prompt: 'The light blue things: what kind of molecule, doing what?' }],
      items: [{ kind: 'fig', box: [60, 440, 1480, 260], fig: 'toRibosome' },
        { kind: 'points', box: [60, 120, 1480, 640], noLit: true, lines: [{ t: 'Through a nuclear pore, to a ribosome in the cytoplasm', at: 0 },
        { t: 'Translation works the same in bacteria and in us: only where and when differ', at: 0 }, { t: 'tRNA: anticodon at one end, amino acid at the other', at: 0 },
        { t: 'Write down one question you have about RNA, with your name', at: 1 }] }]
    }
  ];
  root.LECTURE = { id: 'lec30', short: 'Lecture 30', title: 'Transcription and editing', segments };
})(this);
