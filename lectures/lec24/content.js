/* Lecture 24: the rest of meiosis, oogenesis, rules that bend, and Mendel's setting (chapters 11-12). Order from the
 * 2026 recording (Courses/transcripts/145/transcripts/raw/2026_exam04_lec24_transcript.txt); pictures after
 * lec_chpt11_newbook.pptx slides 9-19 and the opening of lec_chpt12_newbook.pptx.
 *
 * Corrected on screen (see HANDOFF.md): the English pea breeder was Thomas Andrew Knight (he said Charles); an egg
 * pauses twice, in prophase I until ovulation and in metaphase II until fertilization; grains and fruits are not egg
 * cells, though seeds, eggs and milk are all provisions for offspring.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Eggs, drive, bees, and Mendel', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 24 · Chapters 11–12', text: 'Eggs, drive, bees, and Mendel' }]
    },
    {
      id: 'meiosis', title: 'Meiosis, on the board', mins: [0.3, 9],
      builds: [{}, { prompt: 'Somebody say when.' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'meiosis' }]
    },
    {
      id: 'pause', title: 'The egg waits', mins: [9, 12],
      builds: none(5),
      items: [{ kind: 'fig', box: FULL, fig: 'pause' }]
    },
    {
      id: 'genesis', title: 'Four small, or one big', mins: [12, 18],
      builds: [{ prompt: 'No growth phase: how much does each of the four get?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'genesis' }]
    },
    {
      id: 'provisions', title: 'What we eat', mins: [18, 21],
      builds: [{ prompt: 'Name a high-nutrient food that isn\'t an egg or a seed.' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'provisions' }]
    },
    {
      id: 'rules', title: 'Rules that bend', mins: [21, 24],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'No rule but evolution\'s: crossing over, pairs, haploid gametes all evolved', at: 0 },
        { t: 'Parthenogenesis: an extra copy round before meiosis, no mate', at: 0 }] }]
    },
    {
      id: 'drive', title: 'Meiotic drive', mins: [24, 30],
      builds: [{ prompt: 'You\'re a gene. Which cell do you want to be in?' }, { prompt: 'What are the only parts of cells that do anything?' }, {}, { prompt: 'Four sperm, one egg. How do you make sure it\'s you?' }],
      items: [{ kind: 'fig', box: FULL, fig: 'drive' }]
    },
    {
      id: 'weird', title: 'Stranger still', mins: [30, 32],
      builds: [{}],
      items: [{ kind: 'fig', box: [60, 420, 1480, 350], fig: 'weird' },
        { kind: 'points', box: [60, 120, 1480, 640], noLit: true, lines: [{ t: 'A frog genome that always ends up in the egg, whatever species it mates with', at: 0 },
        { t: 'Salamanders carrying several species\' genomes at once, stealing sperm', at: 0 }, { t: 'Fish that copy themselves and patch damage from their own spare copy', at: 0 }] }]
    },
    {
      id: 'bees', title: 'Haploid males', mins: [32, 37],
      builds: [{}, {}, { prompt: 'Sister or daughter: which is the better copy of you?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'bees' }]
    },
    {
      id: 'plants', title: 'Gonads that walk away', mins: [37, 39],
      builds: [{}],
      items: [{ kind: 'photo', box: [440, 330, 720, 440], img: 'os-25-23b-fern-gametophyte.jpg', credit: 'OpenStax Biology 2e, Fig. 25.23 ("Vlmastra", Wikimedia Commons), CC BY 4.0', alt: 'A tiny fern gametophyte on soil with a young sporophyte growing out of it' },
        { kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Plants: the haploid generation is a separate small plant', at: 0 },
        { t: 'A plant can\'t move, so it scatters its "gonads" across the forest floor', at: 0 }] }]
    },
    {
      id: 'laws', title: 'Mendel\'s laws', mins: [39, 41],
      builds: [{ prompt: 'Anyone know them?' }, {}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], cls: 'big', lines: [{ t: 'Segregation · independent assortment · dominance', at: 0 }, { t: 'Mostly they don\'t hold, for traits. Dominance misleads.', at: 1 }] }]
    },
    {
      id: 'mendel', title: 'Mendel\'s setting', mins: [41, 46],
      builds: none(3),
      items: [{ kind: 'fig', box: FULL, fig: 'mendel' }]
    },
    {
      id: 'height', title: 'Your height', mins: [46, 48],
      builds: [{}, {}],
      items: [{ kind: 'vote', box: [200, 140, 1200, 560], id: 'height', q: 'Compared with your parents, you are…', opts: ['Taller than both', 'Between them', 'Shorter than both'],
        why: 'All three, in one room: no simple rule for height.' }]
    },
    {
      id: 'next', title: 'Next', mins: [48, 50],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 120, 1480, 640], cls: 'big', noLit: true, lines: [{ t: 'Exam on Monday', at: 0 }, { t: 'Chapter 13: read it; it\'s woven into these lectures, not a separate deck', at: 0 }] }]
    }
  ];
  root.LECTURE = { id: 'lec24', short: 'Lecture 24', title: 'Eggs, drive, bees, and Mendel', segments };
})(this);
