# BIO 145 todo

From the review of 2026-10-31: all 35 lessons against their 2026 outlines and for teaching value. Lessons 1, 3, 5, 8, 11, 12, 14–19, 21, 22, 24 and 31–36 were drafted with Sonnet from the outlines; the other 14 were built earlier from JM's idea list. Rules for doing the work are in `guidelines.md` and `style.md`.

## December 2026 pass (JM's notes on lesson 1, carried through the rest)

- [x] Every lesson but 23: voice, tips, questions, whys and banners rewritten as plain sentences (`style.md`, Voice). Giveaways taken out of the voices and tips.
- [x] Lesson 1: 21 drawn cards in "is it alive", the pots and the lizards as labs, no dice.
- [x] `lab` stages in 1, 5, 12, 16, 22, 33, 36. Versions bumped where the bit count changed.
- [x] Review cards from earlier lessons in every drill (`review.js`); versions of 2-36 bumped.
- [x] Labs replacing recall stages: 11 (cells in water), 14 (three mystery inhibitors), 15 (PFK), 18 (heavy oxygen), 35 (chopstick gene). Cut on the way: grapefruit and the first lost carbon from 15's questions (both still in its sorts and cards), chlorophyll a vs b and chloroplast vs mitochondrion from 18 (in 17 and 7), "enzymes in the same membrane" from 11 (in 8).
- [x] Lesson 1's build stage cut from about 95 drags to 70.
- [ ] More `pick` stages could become labs: 27 (three-point cross).
- [ ] About 90 drill words are in no stage of their lesson or an earlier one (most: 10, 35, 3), so a student who hasn't had the lecture or done the reading meets them cold. Check them against the assigned OpenStax sections; drop the ones that are in neither.
- [ ] JM to read lessons 14-36 for his voice. The analogies come from the recordings; the sentences around them don't.

## Homework audit (January 2027)

Every lesson was played from start to finish in a real browser by a scripted student, on a desktop and at phone size, and read for accuracy and for busy work. What it turned up:

Couldn't be finished, or only by luck:

- [x] 2: N–O rounded to "nonpolar", so one target had no answer. Bending only worked when the drag started at the bottom of the picture.
- [x] 4: on a phone, one building spot was off the edge of the bench.
- [x] 9 C: a muscle left to shorten all the way could never grip again, so target 2 was out of reach.
- [x] 31: the second message goal was about one slider step wide out of 3,000. Now a lab.
- [x] 35: about one load in a hundred had a random dot above the lowest real one, so no line worked.
- [x] 13 target 3, 7's two cube goals: the window was narrower than the slider or the dice.
- [x] 7, 10: some targets were already met before the student touched anything.

Everywhere:

- [x] A reload used to lose the finished stages and the mastered cards. They come back now (`Score.keep`), also in 23.
- [x] Tiles and cards can be tapped into place or moved with the keyboard, not only dragged.
- [x] Wide drawings shrink to fit a phone, with a note to turn it sideways.
- [x] "Next target" button after a hit in 9, 10, 13 and 25, where nothing moved the student on.

Busy work:

- [x] Drills over 25 cards: 1, 2, 3, 4, 29, 30. Facts that get mixed up with each other now share a card (`Drill.turns`).
- [x] 2: sorting the bonds is one click a molecule, and twice only after a miss. 9 A: three trips of two steps, not four.
- [x] 31: eight stages down to seven. "Where is it made?" went (lesson 8 has it, and the cards stay). The seven-bin matching stage became three bins.
- [x] Sorting by hand past the point where the counts tell you anything: 21, 25, 26, 27. Now about ten by hand, and then a few hundred at once, drawn as a field with the percentage settling.
- [x] 24: ten stages down to seven. The vocabulary sort went into the drill as examples, Knight went in with Mendel's rules, and the fern went in with counting through meiosis (each question there has a picture now).
- [x] Silent, missense, nonsense and frameshift got asked about 40 times across 29, 30 and 32. Now 29 sorts eight and then tries 300 random swaps, 100 in each spot of the codon, so the third letter shows itself. 32 asks one of each.

New labs, where a stage was recall:

- [x] 21: freeze the cells and count, with a drug that stops them in metaphase or before copying. (Was three questions about a table of counts.)
- [x] 24: be the gene that cheats (a hundred babies; pull toward the egg, or poison the other sperm) and raise sisters (count the matching chromosomes). Were thirteen questions.
- [x] 8: follow the glow. Feed a cell glowing amino acids, wait, and look; three broken cells are each missing one step. Was "Which organelle does it?". The organelles moved to "What would this cell be full of?" (plasma cell, liver cell, sperm).
- [x] 17: fermentation as a cell that runs out of NAD⁺ carts. Was a nine-card sort. The chlorophyll curve only draws where the student has shone the light.
- [x] 18: the Z-scheme as a height, with two lamps and three real poisons (diuron, gramicidin, tentoxin). Was an up-or-down sort. The parts of a leaf are drawn now (`leaf.js`), not described.
- [x] 19: one day in wheat, corn or a cactus, with a box for everything RuBisCO grabs. In the old model corn always beat wheat, so it couldn't explain why anything is C3. The rates are the Farquhar model now, and wheat wins on a cool day. The carbon counting has pictures.
- [x] 15: "What does the drug block?" had cards that named their own answer. Now they say what happened to somebody, and the student works backward.
- [x] 34: copying DNA in a tube (heat, cool, which polymerase, how many cycles). Was ordering three steps and five questions about a list of numbers. Suspects share bands with the crime scene now, and one scene matches nobody. The cut sites are new every time, and the wrong answers read the same backward on one strand, like "racecar".

Pictures:

- [x] Every word drawn in a picture was checked for being cut off, too faint to read, or on top of another word. Fixed: 34's gels (the lane names and the two ends were white on white, so nobody could ever have read them), 4's bench (a long chain slid off the edge), 29's fork (the ends were cut off on the cards, and the card for a missing primase showed a finished strand), 27's bars, 2's waters (they could sit on top of each other), and small ones in 6, 10, 12, 13, 21 and 23.

Labs, everywhere:

- [x] Clicking an old row in the notebook brings back the picture of how that run ended.
- [x] On a phone, the notebook's last columns (the results) ran off the side of the screen.

## First

- [x] Bump `version` in lessons 2, 3 and 4. Their bit counts changed when isotopes, pH and polysaccharides went in, and the version did not.
- [x] Re-slot 28–30. Done another way, without moving files: 29 gained bacteria-vs-eukaryote replication and the genetic code (central dogma, 64 codons, universality, introns in bacteria); 30 gained the three polymerases, bacteria vs eukaryotes, and processing (exons, alternative splicing, promoters, enhancers, RNA world). 30's codon wheel stays as lecture 30's translation preview. Revisit if 30 runs long.
- [x] Lesson 25: rewrite the cards "The allele that shows when only one copy is present" (dominant) and its recessive twin. Lecture 25: "Alleles are not dominant -- Phenotypes are."
- [x] Lesson 11: the pump sim drives the membrane potential to −70 mV from pump cycles alone. Most resting potential comes from K⁺ leak. Fix the model or drop the potential.
- [x] Lesson 32: the somite sim is rate × time / 10. Model the clock and the gradient, or cut it. "About 30 somites" for a human is wrong (about 33 vertebrae, roughly 42–44 somite pairs). The frameshift questions give the answer away ("everything after shifts").
- [x] Build `classify` in `kit.js`, on evo lesson 17's Stage D pattern, with a counter per bin (`guidelines.md`).
- [x] Move the jsdom harness into `scripts/` with a `package.json`, so the checks survive the session.
- [ ] Open every lesson in a real browser once. Drawing and dragging are untested.
- [ ] Time a student run of three lessons, including 23, to set a length budget.

## Outline sections missing from the hand-built lessons

- [x] 2: redox, which the outline calls the "Semester throughline". Valence counts ("H 1, O 2, N 3, C 4"). The elements of life.
- [x] 4: the lipid half (saturated, unsaturated, phospholipid, lipoprotein classify) and enzyme naming (cards).
- [x] 6: the second half of lecture 6. Nucleotides, ribose versus deoxyribose, purines and pyrimidines ("Cut pie"), pairing geometry, tRNA's "Frozen accident", ATP and cAMP.
- [x] 7: surface area to volume ("Area squared, volume cubed"), with a cube slider. Large-cell exceptions. Prokaryote versus eukaryote. Endosymbiosis evidence, as a classify.
- [x] 7: the levels-of-life ladder moved to lesson 1 (a kit order stage, with its drill cards). Now a `build` stage: students drag atoms into molecules, molecules into organelles, and so on up to the biosphere, naming each level. Pieces and recipes are in `app/assets/levels.js`.
- [x] 9: the three filament types, tubulin and plus/minus ends, the 9+2 arrangement, intermediate filaments, extracellular matrix and integrins, plant cell walls. Consider trimming B's energy budget, which runs past the lecture.
- [x] 10: membrane fluidity (saturation, temperature, cholesterol, warm-blooded versus cold-blooded) as a sim. Fluid-mosaic protein types.
- [ ] 23 (needs JM): cut Stage E (polygenic trait under selection; already open in PLAN.md). Move or trim Stage D (dominance rules, lecture 25–26 material). Add cost of sex and when sex pays, ploidy and anisogamy, and alternation of generations.
- [x] 26: epistasis, with Labrador B and E loci making 9:3:4, best as a classify. Phenotypic plasticity. ABO as a stage, not just cards. (Three classify stages, C–E.)
- [x] 27: map-building from pairwise distances ("Pythagoras with fingers").
- [x] 27: male-fly recombination: the linked-gene targets now use sweet peas (hermaphrodites, Bateson and Punnett's linkage). The X-linked targets stay with Morgan's white-eyed flies; the problem never arose there.
- [x] 28: DNA structure, damage and repair ("Repair window closes after S phase"), transitions versus transversions, telomeres.

## Kit lessons

- [x] 3: cut the functional-group sort (giveaway bins, a garbled item, duplicates lesson 4). Add the "Correction: Ionic Bonds" point. Seven stages is too many.
- [x] 5: draw the side chains with `atoms.js` instead of naming them.
- [ ] 5 and 6: protein structure levels appear in both. Keep as spacing, or cut one?
- [x] 8: add the Golgi's three destinations. The organelle sort is near one-to-one matching.
- [ ] 11: tonicity questions repeat lesson 10's Stage B. Left as spacing for now (lecture 11 is the tonicity lecture).
- [x] 12: Hedgehog's chain of inhibitors (Patched, Smoothened, Gli) as a predict-the-output stage.
- [x] 15: a hands-on glycolysis ledger (investment, payoff). The drug sort is near one-to-one.
- [x] 16: predict first, then run the ETC sim.
- [ ] 17: six stages; trim once a timed run says how long it takes. The absorption sim overlaps 18.
- [x] 18: the electron's energy path as an uphill/downhill classify. (A drawn energy staircase would be better still.)
- [x] 19: goal 1 silently needs heat above about 38%. Say so or change the test.
- [x] 21: replace the mitosis order (duplicates 23 Stage M) with a mitotic-index classify.
- [x] 22: the spindle photobleaching experiment as a prediction. A cyclin-level trace.
- [ ] 31: the RNA zoo duplicates 33. Left as spacing for now.
- [x] 33: predict all four lac conditions before toggling. Add a repressor-mutant or operator-mutant puzzle.
- [x] 35: make "read top to bottom" one of the Sanger distractors.
- [x] 36: the editing sim is two checkboxes. Predict first.
- [x] Every kit lesson: titles that name the move; solved banners that state the finding; palette colors in canvases. Every kit `sort` is now a `classify`.
- [x] 25: an F2 classify whose counts build 3:1 (the counts are the data).
- [x] 27: a recombinant-count classify that gives a map distance.

## Across lessons

- [x] Rewrite weak distractors in every `pick` stage.
- [ ] Decide which overlaps are deliberate spacing and cut the rest: tonicity (10, 11), structure levels (5, 6), functional groups (3, 4), mitosis (21, 23 M), mutation types (30, 32), RNA zoo (31, 33).
- [x] Spelling: American throughout (JM, 2026-10-31).
- [ ] Voice: dictation, where the December rewrite doesn't sound like JM.

## Open from PLAN.md

- [ ] Lesson 23 Stage E: cut, or end the lesson after D?
- [ ] Simplifications: male flies recombine in 27; ΔG°′ values in 13; polarity by bond pulls only in 2; the four-event kinesin cycle in 9.
- [ ] Spelling strictness in the drill: one free retry on a near miss. Too lenient or too strict?

## Homework pass against the lecture decks (2026-11-30)

JM: *"continue generating matching homeworks for each lecture following the same style: the goal is to build
understanding in students through repetition and interaction, not assessing mastery."* Each lesson was checked against
its transcript-first deck (`lectures/lecNN/`) and `lectures/HANDOFF.md`: stages put in the lecture's order where the
kit allowed it, the questions JM put to the room added to the voice blocks, lecture topics with no stage given one,
generated items (`make`) added wherever a fact can come back in a new form, and statements the decks corrected fixed
here too. Every lesson whose bit count changed has its version bumped. All pass `scripts/check.js`.

- New stages: 2 (rank the bonds), 13 (run the bakery; cash, savings and open doors), 24 (count through meiosis, what a
  parent packed, be the gene that cheats, gonads that walk away, why Mendel and not Knight), 25 (paint, dose and
  poison), 26 (two parents of the same height), 29 (change one letter, on the codon wheel), 31 (pair the anticodon,
  where is it made, why RNA doesn't last), 33 (the intron motif and the odd letters), 34 (find the cut site, count the
  copies), 35 (pick the primer, why is it associated, compare genomes), 36 (too much to look at, name the repeats).
- Reordered to the lecture: 1, 3, 5, 8, 11, 12, 31, 32, 34, 35, 36.
- Fixed to match the decks: 15 (insulin doesn't act through cAMP; Gila venom started Ozempic-type drugs), 17 (banded
  iron isn't extinction cycles), 22 (CDKs phosphorylate; chemotherapy hits dividing cells), 28 (60–70 new mutations,
  not hundreds), 30 (QT45, the 45-nucleotide self-copying ribozyme, verified against Gianni et al., Science 2026, and back in with two cards), 31 (eukaryotes have polysomes too; a stray plasmid
  card), 32 (sperm stem cells divide for life), 34 (Edwin Southern), 36 (no antibody analogy).
- 23 is a BIO 202 page with its own gating, so lecture 23's why-sex material went in as drill cards only. Its open
  questions (cut Stage E, move D) still need JM.
- `kit.js` now letters up to L (lesson 31 reached I before it was trimmed back to eight stages).
- [ ] Still draft: most voice blocks are JM's questions plus paraphrase, not his dictated words.
