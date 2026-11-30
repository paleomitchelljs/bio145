/* Lecture 5: lipoproteins, isoprene and steroids, then proteins: their jobs, four levels of structure, amino acids,
 * the peptide bond. Order from the 2026 recording (Courses/transcripts/145/transcripts/raw/2026_exam01_lec05_transcript.txt);
 * pictures after lec_chpt03.pptx slides 18-31 and homework 5. The screen follows lecture 1's rules (see the top of
 * lec01/content.js): the slide shows what JM would draw or point at, a prompt is only a question he puts to the room,
 * words on a slide are labels.
 *
 * Where the drawing departs from the recording (flagged in HANDOFF): LDL is drawn bigger with more fat inside and HDL
 * with more protein, which is what sets their density; soap is drawn as soap (one tail), not as a phospholipid; the
 * bilayer recap shows small molecules getting through rather than nonpolar ones being stopped.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const motm = (who, doi) => `${who || 'David S. Goodsell'}, RCSB PDB-101 Molecule of the Month${doi ? ` (doi:${doi})` : ''}, CC BY 4.0`;
  const segments = [
    {
      id: 'title', title: 'Steroids and proteins', noHead: true, mins: [0, 0.5],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 5 · Chapter 3', text: 'Steroids and proteins' }]
    },
    {
      id: 'logistics', title: 'Before we start', mins: [0.5, 1.4],
      builds: [{}],
      items: [{
        kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true,
        lines: [{ t: 'Exam 1 on Monday: through Friday\'s lecture', at: 0 }, { t: 'Friday: review. Bring at least one question.', at: 0 }]
      }]
    },
    {
      id: 'membrane', title: 'Membranes', mins: [1.4, 4.4],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'barrier' }]
    },
    {
      id: 'bubble', title: 'Bubbles', mins: [4.4, 5.2],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'bubble' }]
    },
    {
      id: 'lipoprotein', title: 'Lipoproteins', mins: [5.2, 6.9],
      builds: [{ prompt: 'What\'s blood mostly made of?' }, { prompt: 'How do we move nonpolar things through our blood?' }, {}, { prompt: 'Which one is higher density?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'lipoprotein' }]
    },
    {
      id: 'trucks', title: 'HDL and LDL', mins: [6.9, 9.3],
      builds: none(3),
      items: [
        { kind: 'fig', box: FULL, fig: 'trucks', builds: [0, 1] },
        { kind: 'photo', box: [240, 110, 1120, 650], builds: [2], img: 'motm-ldl.png', size: [900, 477], credit: motm('Janet Iwasa', '10.2210/rcsb_pdb/mom_2025_4'), alt: 'A real LDL particle, seen from two sides: one long protein wrapped like a belt around a ball of fat',
          marks: [{ t: 'protein: ApoB-100', p: [0.205, 0.30], l: [0.24, 0.05] }, { t: 'fat inside', p: [0.30, 0.58], l: [0.50, 0.72] }] }
      ]
    },
    {
      id: 'phospho', title: 'Phospholipids', mins: [9.3, 12],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'phospholipid' }]
    },
    {
      id: 'isoprene', title: 'Isoprene', mins: [12, 14.2],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'isoprene' }]
    },
    {
      id: 'cholesterol', title: 'Cholesterol', mins: [14.2, 17.4],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'cholesterol' }]
    },
    {
      id: 'steroids', title: 'Steroid hormones', mins: [17.4, 23.5],
      builds: none(8),
      items: [
        { kind: 'fig', box: FULL, fig: 'keys', builds: [0, 1, 2] },
        { kind: 'fig', box: FULL, fig: 'hormones', builds: [3, 4, 5, 6, 7] }
      ]
    },
    {
      id: 'bonds', title: 'Subunits and bonds', mins: [23.5, 24.5],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'bondTable' }]
    },
    {
      id: 'proteins', title: 'Proteins', mins: [24.5, 25.4],
      builds: [{}],
      items: [{ kind: 'fig', box: [40, 160, 1520, 460], fig: 'sentence' }]
    },
    {
      id: 'jobs', title: 'What proteins do', mins: [25.4, 29.5],
      builds: none(7),
      items: [{ kind: 'fig', box: FULL, fig: 'jobs' }]
    },
    {
      id: 'levels', title: 'Four levels of structure', mins: [29.5, 37.7],
      builds: none(7),
      items: [
        { kind: 'fig', box: FULL, fig: 'levels', builds: [0, 1, 2, 3] },
        { kind: 'fig', box: FULL, fig: 'complexes', builds: [4, 5, 6] }
      ]
    },
    {
      id: 'amino', title: 'Amino acids', mins: [37.7, 39.6],
      builds: none(3),
      items: [
        { kind: 'fig', box: FULL, fig: 'aminoAcid', builds: [0, 1] },
        { kind: 'fig', box: FULL, fig: 'essential', builds: [2] }
      ]
    },
    {
      id: 'twenty', title: 'Twenty amino acids', mins: [39.6, 42.6],
      builds: none(3),
      items: [
        { kind: 'fig', box: FULL, fig: 'twenty', builds: [0, 1] },
        { kind: 'fig', box: [100, 140, 1400, 560], fig: 'trna', builds: [2] }
      ]
    },
    {
      id: 'sides', title: 'Side chains', mins: [42.6, 47.4],
      builds: none(6),
      items: [
        { kind: 'fig', box: FULL, fig: 'twentyGrid', builds: [0, 1, 2, 3] },
        { kind: 'fig', box: FULL, fig: 'inWater', builds: [4, 5] }
      ]
    },
    {
      id: 'peptide', title: 'The peptide bond', mins: [47.4, 50],
      builds: [{}, {}, {}, {}, { prompt: 'We can break it using what?' }, {}, {}],
      items: [
        { kind: 'fig', box: FULL, fig: 'peptide', builds: [0, 1, 2, 3, 4, 5] },
        { kind: 'peptideChain', id: 'c1', box: [40, 110, 1520, 660], builds: [6] }
      ]
    }
  ];
  root.LECTURE = { id: 'lec05', short: 'Lecture 5', title: 'Steroids and proteins', segments };
})(this);
