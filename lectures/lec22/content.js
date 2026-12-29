/* Lecture 22: mitosis, cytokinesis, checkpoints, cancer (chapter 10). Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam04_lec22_transcript.txt); pictures after lec_chpt10.pptx slides
 * 28-47. Lecture 23 starts sexual reproduction (chapter 11).
 *
 * Corrected on screen (see HANDOFF.md): sister chromatids are joined at the centromere (he said "centrosome"); a
 * bacterium's chromosome is circular, not a plasmid; chemotherapy mostly targets DNA copying and the spindle, with some
 * newer drugs aimed at CDKs (he described it as CDK-targeting). The screen says "hits dividing cells".
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Dividing, and when to divide', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 22 · Chapter 10', text: 'Dividing, and when to divide' }]
    },
    {
      id: 'g0', title: 'G1, and G0', mins: [0.3, 4],
      builds: [{ prompt: 'A cell divides. How much does each daughter get?' }, {}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'g0' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', lines: [{ t: 'G1: born half-sized, so grow', at: 0 }, { t: 'G0: formed, then just hold', sub: 'heart muscle, neurons; tardigrades waiting out space', at: 1 }] }]
    },
    {
      id: 'fly', title: 'A fly cell through S', mins: [4, 11],
      builds: [{}, { prompt: 'Divide now: does each daughter get a full set?' }, { prompt: 'Building or breaking down? Costs energy or releases it?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'fly' }]
    },
    {
      id: 'phases', title: 'Mitosis', mins: [11, 17],
      builds: none(6),
      items: [{ kind: 'fig', box: FULL, fig: 'phases' }]
    },
    {
      id: 'search', title: 'Prometaphase: search and capture', mins: [17, 21],
      builds: [{}, { prompt: 'During M phase, what can\'t the cell do?' }],
      items: [{ kind: 'photo', box: [800, 120, 740, 640], img: 'os-10-7-kinetochore.jpg', diagram: true, credit: 'OpenStax Biology 2e, Fig. 10.7, CC BY 4.0', alt: 'A chromosome with a kinetochore on each sister chromatid, spindle fibers attached from both sides' },
        { kind: 'points', box: [60, 120, 700, 640], lines: [{ t: 'Microtubules grow and shrink at random until one hits a kinetochore', sub: 'then it holds', at: 0 },
        { t: 'Two kinetochores per chromosome: one for each side', at: 0 },
        { t: 'No new proteins: the DNA is packed, the nucleolus gone', sub: 'so the cell has to be ready before it starts', at: 1 }] }]
    },
    {
      id: 'meta', title: 'Metaphase and anaphase', mins: [21, 24],
      builds: [{ prompt: 'Cohesin proteins: what do they do?' }, {}],
      items: [{ kind: 'fig', box: [60, 380, 1480, 390], fig: 'metaAna' },
        { kind: 'points', box: [60, 120, 1480, 640], lines: [{ t: 'Equal pull from both poles: they line up in the middle', sub: 'the metaphase plate; karyotypes are made here', at: 0 },
        { t: 'Cohesin cut: the same pull now splits them', sub: 'ana: up the spindle', at: 1 }] }]
    },
    {
      id: 'bleach', title: 'Who pulls?', mins: [24, 27],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'bleach' }]
    },
    {
      id: 'cytokinesis', title: 'Cytokinesis', mins: [27, 35],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'cytokinesis' }]
    },
    {
      id: 'triage', title: 'For the exam', mins: [35, 36],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Know the phases, and recognize them in a cell', at: 0 }, { t: 'Know how the cycle is regulated', at: 0 }] }]
    },
    {
      id: 'checkpoints', title: 'Checkpoints', mins: [36, 41],
      builds: [{ prompt: 'Does the cell have a brain? How does it know it\'s ready?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'checkpoints' }]
    },
    {
      id: 'waves', title: 'Cyclins rise and fall', mins: [41, 44],
      builds: none(5),
      items: [{ kind: 'fig', box: FULL, fig: 'waves' }]
    },
    {
      id: 'growth', title: 'Growth, cancer, chemotherapy', mins: [44, 49],
      builds: [{ prompt: 'Faster cycling: what do we call that?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'growth' }]
    },
    {
      id: 'asexual', title: 'Asexual reproduction', mins: [49, 50],
      builds: [{}],
      items: [{ kind: 'photo', box: [60, 330, 1480, 440], img: 'os-43-3-hydra-budding.jpg', diagram: true, credit: 'OpenStax Biology 2e, Fig. 43.3, CC BY 4.0', alt: 'A hydra with a small bud on its side; the bud comes off as a new hydra' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Reproduction by mitosis: grow until you are in two places', sub: 'budding, fragmentation. Next: sexual reproduction', at: 0 }] }]
    }
  ];
  root.LECTURE = { id: 'lec22', short: 'Lecture 22', title: 'Dividing, and when to divide', segments };
})(this);
