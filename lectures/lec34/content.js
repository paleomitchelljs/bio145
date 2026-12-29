/* Lecture 34: cutting, pasting, and copying DNA (chapter 17). Order from the 2026 recording
 * (Courses/transcripts/145/transcripts/raw/2026_exam06_lec34_transcript.txt; the student questions written at the end
 * of that file feed lecture 35). Pictures after lec_chpt17_biotech.pptx.
 *
 * Corrected on screen (see HANDOFF.md): EcoRI (GAATTC) makes sticky ends and SmaI (CCCGGG) blunt ones (he described
 * EcoRI's site as a straight cut); PCR primers are short DNA, not RNA; the bacterium is Thermus aquaticus (he said
 * "Thermophilus"); Southern is Edwin Southern (he said Eric). Off screen: the allozyme history.
 */
(function (root) {
  'use strict';
  const FULL = [40, 100, 1520, 680];
  const none = (n) => Array.from({ length: n }, () => ({}));
  const segments = [
    {
      id: 'title', title: 'Cutting, pasting, copying', noHead: true, mins: [0, 0.3],
      builds: [{}],
      items: [{ kind: 'title', box: [100, 180, 1400, 460], kick: 'BIO 145 · Lecture 34 · Chapter 17', text: 'Cutting, pasting, copying' }]
    },
    {
      id: 'plan', title: 'The last week', mins: [0.3, 5],
      builds: [{}],
      items: [{ kind: 'points', box: [60, 110, 1480, 660], cls: 'big', noLit: true, lines: [{ t: 'Exam 5: good; three questions turned into extra credit', at: 0 },
        { t: 'Today: questions on biotech, for Wednesday', at: 0 }, { t: 'Wednesday: questions on anything, for Friday\'s review', at: 0 }] }]
    },
    {
      id: 'gel', title: 'Gel electrophoresis', mins: [5, 10],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'gel' }]
    },
    {
      id: 'build', title: 'Built on what came before', mins: [10, 11],
      builds: [{}],
      items: [{ kind: 'photo', box: [800, 120, 740, 640], img: 'os-14-9-gel.jpg', credit: 'OpenStax Biology 2e, Fig. 14.9 (James Jacob), CC BY 4.0', alt: 'A gel with glowing bands beside a hand loading a gel with a pipette' },
        { kind: 'points', box: [60, 120, 700, 640], cls: 'big', noLit: true, lines: [{ t: 'New techniques add one step to the ones we have', at: 0 }, { t: 'So the gel is under almost everything that follows', at: 0 }] }]
    },
    {
      id: 'blot', title: 'Blotting', mins: [11, 15],
      builds: [{ prompt: 'You spill ink. What do you do?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'blot' }]
    },
    {
      id: 'probe', title: 'A probe', mins: [15, 19],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'probe' }]
    },
    {
      id: 'blots', title: 'Southern, Northern, Western', mins: [19, 23],
      builds: [{}, { prompt: 'Same thing, with RNA. What do we call it?' }, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'blots' }]
    },
    {
      id: 'restrict', title: 'Restriction enzymes', mins: [23, 30],
      builds: [{ prompt: 'What\'s a palindrome?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'restrict' }]
    },
    {
      id: 'recomb', title: 'Recombinant DNA', mins: [30, 34],
      builds: none(4),
      items: [{ kind: 'fig', box: FULL, fig: 'recomb' }]
    },
    {
      id: 'cdna', title: 'cDNA', mins: [34, 38],
      builds: [{ prompt: 'What\'s the problem with putting a human gene in a bacterium?' }, {}, {}, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'cdna' }]
    },
    {
      id: 'select', title: 'Keeping only the ones that worked', mins: [38, 41],
      builds: none(2),
      items: [{ kind: 'fig', box: FULL, fig: 'select' }]
    },
    {
      id: 'pcr', title: 'PCR', mins: [41, 50],
      builds: [{ prompt: 'How do I break hydrogen bonds without changing the chemistry?' }, { prompt: 'Cool it down, and what happens?' }, {},
        { prompt: 'What happens to a protein that hot?' }, {}],
      items: [{ kind: 'fig', box: FULL, fig: 'pcr' }]
    }
  ];
  root.LECTURE = { id: 'lec34', short: 'Lecture 34', title: 'Cutting, pasting, copying', segments };
})(this);
