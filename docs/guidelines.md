# BIO 145 lesson guidelines

How a BIO 145 lesson is chosen, built and checked. `style.md` covers what goes on the screen. `todo.md` is the open work. `GUIDE.md` maps lectures to lessons.

The parent documents are evo's `structurephilosophy.md` and `docs/LESSON_STYLE.md`. Where BIO 145 differs, this file says so and this file wins. JM's own rulings, quoted and dated, outrank everything here.

## What a lesson is

One homework per lecture. Lesson N is the homework for lecture N. Lecture 20 was not recorded and has no lesson.

A lesson does two jobs. It makes the student work the lecture's logic with their hands, and it locks in the lecture's vocabulary. The first job is the manipulation stages. The second is the drill, which comes last and earns the completion code.

## Where BIO 145 differs from BIO 202

1. Vocabulary is taught. Evo says "No vocabulary should be taught in the lessons." This course has more to memorize, so nearly every lesson ends in a typed drill.
2. Lessons follow lectures. Evo lessons justify themselves by a process, "never by covering a lecture topic." Here, covering the lecture is the job, and the outline is the checklist.
3. No R panels. No real-data panels (JM, 2026-10-31).
4. Copy engines from BIO 202 wherever possible. The copies may drift; they are different classes (JM, 2026-10-31).

## Timing

Homework N is due around lecture N: before it, or after it and before lecture N+1 (JM, 2026-12-30: *"to force pacing & repetition"*; the exact deadline is still open). Students also have OpenStax readings. So a lesson has to work either way:

- Never write "as you saw in lecture" or "like on the slide". Pointing back to an earlier lesson is fine.
- A drill word that the stages don't introduce may be new to them. The drill's voice says to look it up in the reading or take a guess.

## Coverage

Sources, in order:

1. The 2026 outline, `refs/outlines/2026_lecNN_outline.tex`. Every section gets a stage, a drill card, or a line in `todo.md` saying why not.
2. Biology 2e (`refs/book/`). A major book concept the lecture skips goes in, marked "(book, ch. N)" in a title or tip, and listed in `GUIDE.md`.
3. The slide decks, for examples and pictures.

Content from another lecture is a flag, not a bonus. Lesson 30 currently teaches lecture 29. Lesson 23's Stage E teaches evolution. Both happened because the drafts were built from JM's idea list, not from the outlines.

## Shape

Two to five manipulation stages, then the drill. One idea per stage. Time on task is unmeasured; until it is, treat seven stages as too many.

## Manipulation stages

These carry over from evo, and most of the weak stages in the current drafts break one of them.

- The target is where the process ends up, not what a control reads. JM, 2026-09-29: *"The targets are often much too directly tied to the sliders themselves."*
- Predict before you run. A goal that names the switch to flip ("Add cyanide... the chain still stops") tests reading, not the model. Have the student commit a picture first, then run it.
- A window beats a floor. Cranking a slider to its stop should fail as hard as doing nothing.
- Repeat where the process is random: 3 to 10 hits. Where it is deterministic, one hit is enough.
- Nothing shuts a door. The first try is recorded; retries are free forever.
- Let something break. Some setting should make the model fall over in view.
- A ladder beats a bar. Each rung adds one control and takes away the cheap route that cleared the last one.
- A sim that reduces to one formula (somites = rate × time) or a truth table (the lac operon's two checkboxes) is a sort in disguise. Make it a prediction or a classify, or cut it.
- Measure every bar by sweeping the controls. The jsdom harness's grid check proves a goal is reachable. It does not prove the goal is hard to reach by accident.
- Every number on screen comes off the model. Made-up parameters are labeled "relative", and the code comment says they are invented.

## The interactive menu

What exists:

- Builders: lesson 4's molecule bench.
- Relays: lesson 29's fork, lesson 9's kinesin walk.
- The meiosis bench: lesson 23, and `cross.js` for 25–27.
- Rolls: lesson 25's 48 offspring, lesson 10's diffusion chamber.
- Hit-the-ratio: lesson 27.
- Kit stages (`app/assets/kit.js`): `classify`, `order`, `pick`, `sim`, `lab`, `build`, `drill`. `Kit.extra` adds kit stages to a hand-built lesson.
- `classify` with `make` and `rest: 300`: a few by hand, then a button sorts the rest at once with the counts running. Use it whenever the counts are the point. Nobody learns more from the fortieth plant than from the tenth. Add `field` to draw all of them (`Kit.grid` for the marks, `Kit.settle` for the percentage as it settles), and `fresh: true` if the ones by hand were picked and not random.
- `classify`, after evo lesson 17's Stage D: one card at a time (text, drawn, or generated), dragged or clicked into a bin, right or wrong at once, a row of dots, and a count on each bin. It replaced every kit `sort`. It earns the most where the counts are the data: F2 offspring building 3:1 (25), Labrador puppies building 9:3:4 (26), recombinants giving a map distance (27), root-tip cells giving the mitotic index (21).
- `lab`, for setting something up, running it, and backing a claim with a run. The student picks conditions, each run adds a row to a notebook, and they click the row that shows a claim. A wrong row gets a reason ("That pot had soil in it too"). Later steps can add controls or ask a question that opens only after the runs that would answer it (`needs`). Used in 1 (pots, lizards), 5 (unfold a protein), 11 (cells in water), 12 (Hedgehog), 14 (mystery inhibitors), 15 (PFK as a valve), 16 (two patients), 18 (heavy oxygen), 22 (cell cycle), 33 (lac mutants), 35 (chopstick gene), 36 (CRISPR). Prefer it to a `pick` stage that asks "what happens if". The API is in the header of `kit.js`; `check.js` runs each lab at random until every claim can be shown.
- Classify items take `art` (a drawing on the card) and `why` (a line after a miss). Lesson 1's cards draw from `alive.js`.
- `pick` takes an `after` drawing, shown once the answer is right: predict, then see (16, 22, 33, 36).
- Any kit stage takes `solved`, the finding shown in its banner once the stage is beaten.
- `sort` (all cards placed, then checked) still works but no lesson uses it.

## The drill

Typed answers. Two right in a row masters a card. A miss comes back two or three cards later. The word bank and the corrected answer are PNGs, and paste is blocked.

- Prefer drawn or generated cards (`make`) to definitions. A card that comes back with a new picture tests the idea; a definition tests the wording.
- One fact per card. 12 to 25 cards.
- Facts that get mixed up with each other (cis and trans, the four linkages) go on one card with `Drill.turns([...])`. It asks each of them once, or twice after a miss, so a student who knows them is done quickly and one who doesn't gets the practice.
- Accepted answers list real synonyms only.
- No card may teach a framing the lecture rejects. Lesson 25 currently defines "dominant" as an allele property; lecture 25 says "Alleles are not dominant -- Phenotypes are."
- Yes/no cards are coin flips. Use them only when generated.

### Review cards

Every drill ends with up to six cards from earlier lessons (`app/assets/review.js`): two from the lesson before, then one each from 2, 4, 8 and 16 lessons back. They are mixed in with the rest, need one right answer, and say which lesson they came from. The reason is spacing and interleaving. `Kit.run` adds them by itself; a hand-built lesson pushes them onto its card list. Three cards per lesson live in `review.js`. Write them as a use of the idea ("A cell is in G1. Which phase is next?"), not a definition. The choice is fixed, because each card owns a scoring bit: change the cards or the schedule and the versions have to go up.

## Scoring

One bit per first try. Bump `version` in `Lesson.init` or `Kit.run` whenever the bit count changes. `Kit.extra` appends its bits after the drill's, so old bits keep their positions, but the total still changes.

## On the screen

- A hand-built canvas carries `data-min="560"`, the narrowest width its drawing fits. Below that, `hiDPI` shrinks the whole drawing. Lay it out with `drawnW(cv)`, never `clientWidth`, and read the pointer with `canvasXY`. Kit canvases do this on their own.
- Anything that can be dragged can also be tapped or moved with the keyboard. `Tiles.wire` and `classify` do both.
- After a hit whose result is worth looking at, put up `Pips.next(verdict, solved, open)` so that nobody has to find the little circles.
- Our red and our green look nearly the same to a color-blind student. Never let them be the only difference: add a word, a mark or a shape.
- Finished stages and mastered cards are saved with the score and come back after a reload. A lesson on `Lesson` gets this for free.

## Checks

- `npm install` once, then `node scripts/check.js` (all lessons) or `node scripts/check.js 3 25`. It loads each lesson in jsdom as a student and as the instructor bypass, opens every stage, mints a code, and checks kit content: pick answers, classify bins, and every sim goal against a sweep of the controls. `--labels` prints each stage's letter and banners.
- A sweep is a grid. A narrow goal can be missed; work it out by hand before believing a failure.
- `node scripts/smoke.js` does the same in headless Chromium but needs Playwright, which is not installed on JM's machine.
- Canvas is stubbed in the checks. Nothing has been looked at in a real browser since the kit lessons were drafted, so drawing and dragging are untested.

## Before editing a lesson

Find or add its items in `todo.md`. Mark them done in the same commit as the edit. A lesson that needs more than a few lines of planning gets its own `docs/overhauls/lessonNN.md`, on evo's `_TEMPLATE.md`.
