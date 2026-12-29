/* Lecture 21: chromatin, chromosomes, the cell cycle, the start of mitosis (chapter 10). Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam04_lec21_transcript.txt; lecture 20, the start of chapter 10, wasn't
 * recorded). Pictures after lec_chpt10.pptx slides 3-32. The projector failed for the first part; he drew on the board.
 * He stopped at prometaphase; lecture 22 picks up at metaphase.
 *
 * Kept as he hedged it (see HANDOFF.md): extra or missing sex chromosomes are milder than other trisomies, not
 * harmless (Turner, Klinefelter). The screen says "milder".
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Packing and copying a cell', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 21 · Chapter 10', text: 'Packing and copying a cell' }]
    },
    {
      id: 'codon', title: 'Codons, again', mins: [0.3, 5],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'codon' }]
    },
    {
      id: 'chromatin', title: 'Chromatin', mins: [5, 11],
      builds: [{ prompt: 'What are the proteins we wrap DNA around?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'chromatin' }]
    },
    {
      id: 'chromatid', title: 'Chromatid and chromosome', mins: [11, 18],
      builds: [{ prompt: 'How many in humans?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'chromatid' }]
    },
    {
      id: 'karyotype', title: 'Karyotype', mins: [18, 26],
      builds: [{ prompt: 'Karyo: where have we seen that before?' }, { prompt: 'How are they numbered?' }, {}, {}],
      items: [{ kind: 'photo', box: [210, 500, 1180, 280], img: 'os-13-5-karyotype.jpg', diagram: true, credit: 'OpenStax Biology 2e, Fig. 13.5 (Andreas Blozer et al.), CC BY 4.0', alt: 'A human female karyotype: 23 pairs of chromosomes lined up by size' },
        { kind: 'points', box: [60, 120, 1480, 640], lines: [
        { t: 'karyo · type: nucleus type', sub: 'pro·karyote: before a nucleus · eu·karyote: true nucleus', at: 0 },
        { t: 'Numbered by size: 1 is the biggest', sub: 'chimpanzees have 24 pairs: their 2 and 3 fused into our 2', at: 1 },
        { t: 'Trisomy: three copies of one', sub: 'trisomy 21: Down syndrome', at: 2 },
        { t: 'Errors in big chromosomes: usually not survivable; small ones, milder; sex chromosomes, milder still', at: 3 }] }]
    },
    {
      id: 'genomes', title: 'Genome size varies wildly', mins: [26, 33],
      builds: [{ prompt: 'Is this one a super salamander?' }, {}, {}, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'genomes' }]
    },
    {
      id: 'cycle', title: 'The cell cycle', mins: [33, 41],
      builds: [{ prompt: 'A cell just split in two. Is it the size it wants to be?' }, { prompt: 'Divide right now: what does each daughter get?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'cycle' }]
    },
    {
      id: 'multinucleate', title: 'They don\'t have to go together', mins: [41, 42.5],
      builds: [{}],
      items: [{ kind: 'photo', box: [400, 110, 800, 560], img: 'bc/skeletal-muscle-fiber.svg', mono: true, credit: 'BioCartoon, CC0', alt: 'A skeletal muscle fiber: one long cell with many nuclei' },
        { kind: 'points', box: [60, 700, 1480, 70], noLit: true, lines: [{ t: 'skeletal muscle: mitosis without cytokinesis, many nuclei in one cell', at: 0 }] }]
    },
    {
      id: 'stages', title: 'Stages of mitosis', mins: [42.5, 45],
      builds: [{}],
      items: [{ kind: 'photo', box: [800, 120, 740, 640], img: 'os-10-6-mitosis.jpg', diagram: true, credit: 'OpenStax Biology 2e, Fig. 10.6 (Rao, Hawkins and Fletcher, Texas A&M University), CC BY 4.0', alt: 'Six drawn cells: G2, prophase, prometaphase, metaphase, anaphase, telophase and cytokinesis' },
        { kind: 'points', box: [60, 120, 700, 640], cls: 'big', noLit: true, lines: [
        { t: 'Prophase: condense', at: 0 }, { t: 'Prometaphase: hook to the cytoskeleton', at: 0 }, { t: 'Metaphase: line up in the middle', at: 0 },
        { t: 'Anaphase: pull apart', at: 0 }, { t: 'Telophase: two nuclei', at: 0 }, { t: 'Cytokinesis: two cells', at: 0 }] }]
    },
    {
      id: 'prophase', title: 'Prophase and prometaphase', mins: [45, 50],
      builds: [{}, {}, { prompt: 'The cell has no eyes or hands. How does it sort 46 chromosomes?' }],
      items: [
        { kind: 'points', box: [60, 120, 820, 640], lines: [{ t: 'The nucleolus vanishes; the nuclear envelope breaks up', at: 0 },
          { t: 'Sister chromatids held at the centromere; kinetochores on each', at: 1 }, { t: 'Microtubules from the centrioles grow and shrink until they catch a kinetochore', at: 2 },
          { t: 'Kinetochores: velcro. Chemistry does the sorting.', at: 2 }] },
        { kind: 'photo', box: [920, 120, 600, 560], img: 'bc/cell-metaphase.svg', mono: true, credit: 'BioCartoon, CC0', alt: 'A cell with chromosomes and spindle microtubules' }
      ]
    }
  ];
  root.LECTURE = { id: 'lec21', short: 'Lecture 21', title: 'Packing and copying a cell', segments };
})(this);
