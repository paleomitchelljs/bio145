# BIO 145 lecture decks

Interactive presentations to replace the PowerPoints, one per lecture. Chapters 1–4 (lectures 1–9) are drafted.

**Source of the words and the order: the recording transcripts**
(`Dropbox/Professional/Courses/transcripts/145/transcripts/raw/2026_examNN_lecNN_transcript.txt`). A deck uses JM's
order and his examples; activities come after the ideas they test. The screen shows what he would draw or point at,
not what he says: a prompt is only a question he asks the room, there are no quote cards of his lines, and the words on
a slide are labels, numbers and the few terms to write down (rules in `HANDOFF.md` and at the top of
`lec01/content.js`). PowerPoint material the lecture skipped goes in an extra (X) segment. Lecture 1 is built this way
(2026-10-31).
Lectures 2–8 are rebuilt the same way; 9–12 follow the PowerPoints in the recordings' order; 13–16 are new, transcript-first drafts (2026-11-28). Pictures are OpenStax, PDB-101, Wikimedia and BioCartoon icons (`img/CREDITS.md`, `tools/bc/`). `HANDOFF.md` has the procedure and the state of each deck.

Open the course page (`index.html` at the repo root: each lecture's deck on the left, its homework on the right), or a
deck's `lectures/lecNN/index.html`, straight from the file. No build step.

## Locking

Each deck has a row in `LOCKS.txt` (`lec01` … `lec16`), next to the homework rows, and loads `app/assets/lock.js`, so
it locks exactly like a lesson: change `o` to `x`, commit, push. A locked deck shows the "Not open yet" notice (with the
instructor passphrase box), and its card on the course page goes gray. Everything is open now.

## Running a deck

The engine is fs110's (`infernogallus/js/deck.js`, copied 2026-10-31), so the keys are the same:

| Key | Does |
|---|---|
| → space, page down | next build (a clicker works) |
| ← | back |
| `[` `]` | previous / next segment |
| T | whiteboard or chalkboard (remembered across decks) |
| P | answers: right answers on votes, right or wrong on sorted chips |
| 1–9 | add a hand to the vote on screen; shift takes one back |
| C | clock against the plan (each segment's minutes) |
| B | blank screen |
| X | extras (none used yet) |

Votes, sorted chips and demo settings survive a reload but not a new tab, so the next section starts clean. The circular
arrow (clicked twice) clears them.

## Editing in the browser

    npm run edit

from the repo root (after `npm install` once). It starts a local server and opens `http://localhost:4145/editor/`: the
segments on the left, the deck itself in the middle, and on the right every word on the current slide as a field. Type
and the deck redraws. Nothing touches a file until Save (⌘S).

- Option-click anything on the slide to jump to its field. The arrows step through builds, as in class.
- Every build has a slot for a question to the room. Any line can take a smaller line under it.
- Swap image shows every picture in `img/` and where each one is used. Picking one fills in its credit and description
  from where it's already used (or, for an OpenStax figure, from `img/CREDITS.md`). An upload lands in `img/` and still
  needs a credit and a row in `img/CREDITS.md`.
- Every slide and every item has a Flag button, for what the editor can't do: a figure's drawing or a demo's behavior.
  Say what should change in the comment.

Save writes `lecNN/content.js` in place. Only the strings that changed are rewritten, so the helpers (`os()`, `L`,
`none(5)`) stay; the one exception is a question added to a build made by `none(5)`, which writes that segment's builds
out. Before writing, the server reruns the edited file and checks that every field reads back as typed. If the file
changed on disk after the editor loaded it (Claude, git), an edit to a field that changed is refused and the rest go in
on top.

Each save also writes three files in `edits/`:

    CHANGELOG.md   one entry per save, newest first: text changes, image swaps, the lecture's flags
    FLAGS.md       every open flag in every lecture: the to-do list for the next pass
    flags.json     every flag, resolved ones too (the editor's own record)

Unsaved work survives closing the tab (kept in the browser, per lecture) and comes back next time.

It can't edit anything made in code rather than written out in `content.js`: lecture 11's job menus, and every label
inside a drawn figure. Those show grayed, with a note to flag them. It also can't move things, add or delete lines, or
retime builds. Flag those.

## What's in a deck

    lecNN/content.js   every word on screen: segments, builds (one press each), items, the bottom-line prompt
    lecNN/figs.js      that lecture's drawn figures (Deck.figs) and its interactive demos (Deck.parts)
    shared/deck.js     the engine
    shared/parts.js    title, points, fig, photo, vote, cmp (columns), sort (chips into bins), quote
    shared/chem.js     drawing helpers: structural formulas, ball-and-stick, Bohr atoms, water
    shared/figs-common.js   figures more than one lecture uses
    shared/lecture.css      science colors as tokens, redefined for the chalkboard
    tools/editor/      the deck editor (npm run edit): server.js, model.js (reads and writes content.js), ui/
    edits/             what the editor writes besides content.js: CHANGELOG.md, FLAGS.md, flags.json

Every diagram is drawn as SVG with colors taken from CSS tokens, so it recolors with the theme. The textbook figures
in the PowerPoints are redrawn (simplified), not copied.

The photos, micrographs and paintings are openly licensed and committed in `img/`, so the decks work from the website
in any room: OpenStax _Biology 2e_ figures (CC BY 4.0), David Goodsell's paintings and Molecule of the Month
molecules from RCSB PDB-101 (CC BY 4.0), and three Wikimedia Commons micrographs. Each carries its credit under it;
`img/CREDITS.md` lists them all and says how to add another. A `photo` item marked `diagram: true` (line art on white)
is inverted on the chalkboard; a photo is left alone. A `photo` item with `size` and `marks` gets labels on it (a
leader line to a dot), placed as fractions of the image, each from its own build.

`media/` (gitignored) and `tools/pull_media.py` remain for a picture with no open equivalent that should stay off the
public site. No deck uses it now; a missing local photo shows as a dashed box with its description.

## Interactive pieces, by lecture

| Lecture | Demo |
|---|---|
| 1 | the null hypothesis (true difference, sample size, p); the chapter 1 agenda, crossed off as it goes |
| 2 | atom builder (protons, neutrons, electrons → element, isotope, ion); electronegativity tug of war; bend water (straight: the pulls cancel; bent: polar); sort: bonds, strongest to weakest |
| 3 | pH scale (tenfold per unit); blood buffer (acid added, CO₂ from breathing) |
| 4 | join and split monomers (water counted); packing fatty-acid tails |
| 5 | the steroid key blank (six hormones on one core); sort: protein jobs |
| 6 | fold a chain in water, then heat it; base-pair widths |
| 7 | diffusion between two chambers; surface area and volume of a cube, cut up |
| 8 | the cell map (animal or plant; click a part) |
| 9 | a microtubule moves: dimers off the − end, on the + end; kinesin walks, one ATP a step |
| 10, 11, 12 | none: figures and photos only |

Lectures 5–9 end or pause on room votes (P shows the answer); keep one only where JM asked the room something.

## Checks

    node lectures/tools/check_decks.js        every deck in jsdom: walks every build, presses every button, both themes

Needs `npm install` at the repo root once (jsdom; the editor also uses acorn). It catches script errors and missing parts or figures. It does
**not** see layout or drawings: nothing here has been looked at in a browser yet.

## Adding a lecture

    python3 lectures/tools/make_page.py 10 "Title" "one-line description"

then write `lec10/content.js` and `lec10/figs.js` (copy a neighbor's), add a `lec10` row to `LOCKS.txt`, and swap the
"deck not built yet" placeholder on the course page for a link (copy lecture 9's card).

## Draft status and things to check

- Nothing has been opened in a browser. Expect overlaps, text that runs long, and figures that need nudging.
- The prompts and points are drafts in your lecture register, built from the outline bullets and the slide text. They
  are not your words yet; edit `content.js`.
- Clock minutes assume a 55–57 minute class.
- Simplified chemistry to check: the steroid demo places groups schematically (the right groups, not exact
  positions); the Bohr drawings place electrons in pairs; the fold demo is a cartoon of hydrophobic collapse.
- Some PowerPoint content was left out where the 2026 outline doesn't cover it, such as hybrid orbitals (ch. 2, slide
  12) and the protein-folding GIF.
