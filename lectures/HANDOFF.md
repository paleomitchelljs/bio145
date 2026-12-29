# Lecture decks: handoff for the next pass (written 2026-10-31)

For whoever picks up the lecture decks next: rebuild lecture 2 from its recording, then lectures 3–9, then new decks
for lectures 10 onward. Read this, then `lectures/README.md` (how the decks work), then the lecture's transcript.

## Where things stand

- Twelve decks, lectures 1–12 (book chapters 1–5 and 9), in `lectures/lecNN/`. Lectures 1–4 are pushed to GitHub,
  which publishes them at jonsmitchell.com/bio145/; everything after commit a914338 (lectures 5–12, the open images,
  the engine fixes) is uncommitted as of 2026-11-01.
- **Lecture 1 is rebuilt from its transcript, then reworked so the screen illustrates what JM says instead of repeating
  it** (2026-10-31, second pass; see "The rule"). It is the model for the rest.
- **Lectures 2 and 3 are rebuilt the same way** (2026-10-31), uncommitted at first, for JM to review alongside lecture 1
  and look for common issues. Their decisions and open questions are under "Lectures 2 and 3" below.
- **Lecture 4 is rebuilt the same way** (2026-10-31); see "Lecture 4" below.
- **Lectures 5 and 6 are rebuilt the same way** (2026-10-31), drafts for JM's review; see their sections below.
- **Lectures 7 and 8 are rebuilt the same way** (2026-10-31 and 11-01), drafts for JM's review.
- **Lectures 4–8 now carry openly licensed paintings, molecules and micrographs** beside the drawn figures
  (2026-11-01); see "Open images" below.
- **Lectures 9 through 12 follow the PowerPoints** (JM, 2026-11-01); see "From lecture 9 on" below. Decks 10, 11
  and 12 are new (they had no first draft).
- The sandbox blocks Chrome, so the agent can't open a deck in a browser. `tools/check_decks.js` (jsdom) catches script
  errors and missing parts. For layout, this session rendered every build to PNG with resvg (`@resvg/resvg-js`) and the
  Source Sans 3 fonts (npm `source-sans`), both installed in the session scratchpad, not the repo: figures render
  exactly, HTML parts (points, photos, demos' controls) approximately. Worth adding to `tools/` if JM wants it.
- The course page (`index.html` at the repo root) lists each lecture's deck beside its homework, by chapter. Each deck
  has a `lecNN` row in `LOCKS.txt` (all `o`).
- Every picture in a deck is openly licensed and sits in `lectures/img/`, credited in `img/CREDITS.md` and under the
  picture: OpenStax _Biology 2e_ figures (CC BY 4.0), David Goodsell's paintings and molecules from RCSB PDB-101
  (CC BY 4.0), and three Wikimedia Commons micrographs (public domain, CC BY 2.5, CC BY-SA 3.0). Everything else is
  drawn as SVG.

## BioCartoon pass, lectures 13–16, homework pictures (2026-11-28)

JM: *"use https://biocartoon.com/ assets to update and revise both the homeworks & already generated lectures with
better, cleaner imagery. Use the transcripts to make sure the slides are anchored on the points I actually made in the
order I actually made them ... Then proceed to generate drafts of more lectures."* Uncommitted as of 2026-11-28.

- **Where the pictures come from.** BioCartoon is a catalog of ~35,000 open illustrations, each keeping its source's
  license. Its own CC0 set (one blue-gray ink, flat line art; organelles, cells, embryos, people, animals, lab gear) is
  the house style here; gaps come from Bioicons (mostly Servier art, CC BY 3.0), the Reactome icons (CC BY 4.0: glucose,
  fructose, sucrose, NADH), NIAID BioArt (public domain) and PhyloPic silhouettes (CC0). 205 icons in `img/bc/`
  (1.4 MB), listed with licenses and uses in `img/CREDITS.md`; full credit lines in `img/bc/credits.json`.
  Tools: `tools/bc/` (README there). The catalog's own app and MCP server weren't used; its SQLite catalog is public.
- **Engine.** `shared/bc.js` (generated manifest, loaded by every deck and every lesson), `D.ico()` in
  `shared/figs-common.js`, an automatic icon credit in each figure's corner (`shared/chem.js` svg()), one-ink icons
  inverted on the chalkboard (`.bc.mono`, `.photo.mono` in `shared/lecture.css`), `photo` items take `mono: true`.
  **Bug fixed:** a vote whose right answer wasn't option 0 never showed (its `ans` collided with the answer-only-item
  flag in `deck.js` `visible()`); now only `ans: true` hides an item. No deck had used a vote since the rebuilds.
- **Decks 1–12, imagery.** Icons replaced the hand-drawn organisms, cells and objects: lecture 1 (people, sperm, egg,
  zygote, bacterium, mushroom, rocket, potted plants, the kinds of biologists, tent/house cells), 2 (sun, a cell, red
  blood cell), 3 (sun), 4 (sun, leaf, potato, mouse/mushroom, the -ose foods), 7 (the scale pairs: person, ship, truck,
  virus, cells, mitochondrion; ruler labels; whale, ostrich, squid, giraffe, the prokaryote, the endosymbionts), 8 (the
  cell map's organelles, ribosome and tRNA, dogma, vesicle, peroxisome, the money story), 9 (the loop, fiber sizes,
  slug/salamander/lizard), 12 (two new figures, below). Chemistry drawings, data figures and the PDB-101/OpenStax
  images are unchanged. Lecture 5's egg card and lecture 6's tRNA stay drawn (color-coded; the icons can't recolor).
- **Decks 9–12, against the transcripts.** All four follow the recordings' order already (he lectured straight through
  the slides). Added his points that weren't on screen: lecture 9, cilia set left from right (heart on the left) and what
  keratin does; lecture 10, warm-blooded vs. a lizard adjusting its membranes, and that how much gets in depends on how
  many channels the cell makes; lecture 12, his two analogies drawn: closely/medium/broadly matched signals as a text to
  one person, a group text and reply-all (`matched`), and transduction as a dead bulb reported, passed person to person
  and changed by someone with a ladder (`ticket`; no names). Lecture 11 needed nothing.
- **Homework.** `app/assets/kit.js` takes `pics` (label → icon) on `Kit.run`/`Kit.extra` or a stage, `pic` on a stage
  (a picture strip under the voice), a pick question, a classify card or a drill card (`drill.js`), a third element on a
  classify item, and `Kit.ico(ctx, …)` for canvases. Lessons 1–12, 14–19, 21, 22, 24–36 are tagged (bins, chips,
  ordered steps, stage strips). Not done: lessons 13 and 23 (hand-built canvas pages, no kit stages), and no sim canvas
  draws icons yet (`Kit.ico` is ready). `scripts/check.js` passes on all lessons.
- **New decks 13–16** (below), on the course page and in `LOCKS.txt`.

## Lecture 13 (built 2026-11-28, transcript-first)

- `lec_chpt06.pptx` slides 1-16; 17 segments, 54 builds. His bakery is the spine: he builds the spending categories
  with the room (ingredients, bills and repairs, workers, saving/expanding, lost to fees and taxes), then cookies as
  stored value ("can I pay my mortgage in cookies?"), then the cell mapped onto it (eat molecules / build big molecules =
  endergonic / break bonds = exergonic / ATP = money). Then coupling (10 released, 8 stored, 2 left), "free" means
  available, the penguin and open systems ("we eat the sun"), cata/ana with his mnemonics (cats tear things up;
  anabolic steroids build muscle), G = H − TS with the bakery labels, the ball on the steps, ATP, the sucrose coupling,
  ATP turnover, dynamic equilibrium (CaCO₃ ⇌ CaO + CO₂). Redox (slide 17) opens lecture 14.
- Flagged for JM:
  - ATP hydrolysis: he said −32 kJ/mol and a net −5 for sucrose; the slide uses the textbook −30.5 and net −3.5.
  - ATP turnover: slide 15's "0.0022 lb in you right now" (1 g) is about 250× low; the usual figure is ~250 g at any
    moment, with about your body weight used per day. The slide shows ~45 kg (his 100 lb) per day, under 0.25 kg at a
    time, "each ATP rebuilt hundreds of times a day". His spoken "100,000 times a day" isn't shown.
  - Slide 15's "10 million ATP made per second per cell" is in an extra segment (he didn't say it).

## Lecture 14 (built 2026-11-28, PowerPoint order)

- `lec_chpt06.pptx` slides 17-30; 15 segments, 43 builds. **The recording is badly garbled** (the microphone failed for
  long stretches), so the order follows the PowerPoint; where the transcript is readable it agrees, except that he took
  cofactors (slide 24) right after specificity. Drawn from what survives: the ball needing a push, wood needing heat,
  lighter fluid (used up) against a screwdriver (reused), lying in the sun as why enzymes fail, the end product shutting
  off enzyme 1, the cAMP-dependent kinase's regulators. The activity (slide 19) is a vote; vital amines (slide 22) is an
  extra. JM should check this one against his memory of the day.

## Lecture 15 (built 2026-11-28, transcript-first)

- `lec_chpt06.pptx` slides 30-33, `lec_chpt07.pptx` slides 1-13; 11 segments, 39 builds. Cyanide; "the dose makes the
  poison" (penicillin, NSAIDs, ACE inhibitors, grapefruit juice with his 100/70/30 arithmetic, Gila monster venom);
  respiration as a fire, step by step; the four stages; glycolysis as he writes it on the board (6 C + 2 ATP → 2 G3P,
  "made any energy yet?", 2 NADH, 4 ATP, net 2); PFK and insulin; oxidative decarboxylation; pyruvate dehydrogenase;
  the cycle's carbon count, which he started in the last minute.
- Corrected on screen, flagged for JM:
  - "Angiotensin I reduces blood pressure", so ACE inhibitors are "a double whammy": angiotensin I is an inactive
    precursor; the drugs work by making less angiotensin II. The slide says only that.
  - Insulin "releases cyclic AMP, which activates PFK": insulin doesn't act through cAMP (it lowers it), and PFK is
    activated by AMP (slide 10 says cAMP). The slide says AMP, and insulin as "cells take in glucose and burn it faster;
    glucose inside falls, more diffuses in", which keeps his diffusion logic.
  - "Ozempic comes from Gila monster venom": exendin-4 from the venom became exenatide; semaglutide (Ozempic) is a
    later GLP-1 drug. The slide: "the start of Ozempic-type drugs".
  - Pyruvate dehydrogenase "72 polypeptide chains" (slide 12): subunit counts vary by organism (60 to ~100). The
    slide says "dozens of protein chains in one complex".
  - Cyanide's target: he hedged ("cytochrome B?"); it is cytochrome c oxidase (complex IV). The slide says so.

## Lecture 16 (built 2026-11-28, transcript-first)

- `lec_chpt07.pptx` slides 13-22; 13 segments, 39 builds. The exam warning; his board recap; the citric acid cycle as a
  carbon count (2 + 4 → 6 → 5 → 4, rearranged back) with what each step pays; "glucose is gone"; weight loss is
  breathed out; NADH and FADH₂ as cakes sold at the chain; the bucket on a generator (dam, wind turbine); the chain and
  ATP synthase; metabolic water (a kangaroo rat); the tally and ~40%; the activity (vote); brown fat, the skunk cabbage,
  the Etruscan shrew and the leatherback turtle (surface to volume).
- Corrected on screen, flagged for JM:
  - He described protons pumped into the matrix and flooding out through ATP synthase. They are pumped out of the
    matrix into the space between the membranes and flow back into the matrix through the synthase. The figure shows
    that direction.
  - FADH₂ "basically the same" as NADH (his tally reached 36 from the chain alone): the slide uses slide 18's numbers,
    up to 3 per NADH, up to 2 per FADH₂, 38 maximum, "in practice, low 30s" (modern estimates are ~2.5 and ~1.5).
  - His oxygen count (6 for the CO₂, 4 for the water) isn't shown.

## Lecture 17 (built 2026-11-28, transcript-first)

- `lec_chpt07.pptx` slides 23-29, `lec_chpt08.pptx` slides 1-8; 13 segments, 39 builds. Heat and enzymes (basking,
  frogs slow in the morning), other fuels and the ammonia cost, nitrogen thieves and Haber–Bosch, fat's density,
  other final acceptors, banded iron, fermentation (his pawn-shop NADH), chemosynthesis, plants turning air into sugar,
  productivity, light. Lecture 18 starts at the leaf (chapter 8 slide 9).
- Kept off the screen, flagged for JM: banded iron stripes as million-year extinction cycles (the layers are thin,
  seasonal to episodic); "yeast would never ferment with oxygen" (baker's yeast does when sugar is high); lactate as
  the cause of soreness. The productivity bars are rough textbook averages, not his map.

## Lectures 18–22 (built 2026-11-28, transcript-first)

- **18** (`lec_chpt08.pptx` 5-29; 15 segments, 47 builds): what light can do, the excited electron stolen by an
  acceptor, chlorophyll a/b absorption, the leaf, the chloroplast, his nesting (leaf → magnesium), chlorophyll's shape,
  photosynthesis as burning backwards and its two stages, Engelmann's prism, the light reactions, the photosystems.
  Off screen: the "PR and PFR" peaks he named (that's phytochrome); ATP "made at each handoff" (it's made by ATP
  synthase from the gradient).
- **19** (`lec_chpt08.pptx` 28-62; 14 segments, 37 builds): his electron-lifting cartoon, cyclic/noncyclic, the
  thylakoid gradient, the Calvin cycle's cost and carbon count, why Earth has free O₂, starch, angiosperms and leaf
  veins, photorespiration, C4 and CAM; the isotope slides (63-69) are an extra. Off screen: "CO₂ crashed 100 Ma and
  never recovered" (CO₂ was high again ~50 Ma); "RuBisCO in old rocks marks complex life".
- **21** (`lec_chpt10.pptx` 3-32; 10 segments, 32 builds; lecture 20 wasn't recorded): codon recap, open/closed
  chromatin (the pancreas cell's insulin gene), chromatid vs chromosome, karyotype and trisomy, genome sizes
  (Carsonella, salamanders, onions, Paris japonica), the cycle's logic, prophase. Sex-chromosome aneuploidy shown as
  "milder", not harmless.
- **22** (`lec_chpt10.pptx` 28-47; 13 segments, 35 builds): G0, his fly cell through S, the phases, search and capture,
  cohesin, the tubulin-bleaching experiment, cytokinesis three ways, exam triage, checkpoints, cyclin waves, growth
  signals, oncogenes and tumor suppressors, chemotherapy's side effects, asexual reproduction. Corrected: centromere
  (he said centrosome), a bacterium's circular chromosome (he said plasmid), chemotherapy "hits dividing cells" (he
  said it targets CDKs; most drugs hit DNA copying or the spindle).
- **Homework 13 and 23** now carry picture strips under each stage's voice (static `kit-pics`; `kit.css` added to both
  pages). Their canvases still draw no icons.

## Lectures 23–27 (built 2026-11-28, transcript-first)

- **23** (`lec_chpt11_newbook.pptx` 1-19; 14 segments, 40 builds): why sex (asexual vs sexual, Red Queen), what a sex is (gamete
  size), life cycles, meiosis up to crossing over. Corrected: a fern's cycle is alternation of generations (he said
  "haplodiploidy"). Off screen: "more bacterial cells than human cells in you" (now estimated about equal); the
  colleague named in the axolotl story.
- **24** (`lec_chpt11_newbook.pptx` 9-19, opening of `lec_chpt12_newbook.pptx`; 14 segments, 35 builds): meiosis I/II
  on the board, the egg's pause, oogenesis vs spermatogenesis, provisions (eggs, seeds, milk), meiotic drive, odd
  genomes, haplodiploid bees, plants' gametophytes, Mendel's setting, a height vote. Corrected: the English pea
  breeder was Thomas Andrew Knight (he said Charles); grains and fruit are seeds/provisions, not egg cells. Check:
  he said Mendel was German (he was Austrian Silesian); kept off screen.
- **25** (`lec_chpt12_newbook.pptx`; 14 segments, 39 builds): Mendel's luck, true-breeding lines, P/F1/F2 with drawn
  flowers, back crosses, Mendel's table (OpenStax 2e Table 12.1), dominance as paint, dose (pink) and Huntington's,
  what Mendel inferred, the laws ranked, MC1R in a man and a lizard, many alleles, homo/heterozygous. Corrected: the
  1:1 and all-purple back-cross results come from the F1 crossed to each parent (he attributed them to F2 plants).
- **26** (`lec_chpt12_newbook.pptx`; 13 segments, 30 builds): heterozygosity map (schematic, not his chart's data),
  phenotype, plasticity (LeBron in a box), incomplete dominance, ABO, what a phenotype reveals, epistasis, Labrador
  coats, pleiotropy, polygenic height. Corrected: Labrador B is black / b brown (he said dark and light brown); the
  hand-heart gene is TBX5 (he said 5, then 4); his two-tall-parents example had homozygous parents, whose kids can't
  vary, so the figure makes them heterozygous at some loci. Kept off screen: the T-cell/thymus account of transfusion
  reactions (they're antibody-driven, and A/B are sugar tags, not proteins; the slide says only "attacks tags your
  cells don't carry"); his heterozygosity percentages (0.03% vs 99.7% don't agree); an exact Korea height gap.
- **27** (no Morgan slides in the chapter 12 deck; numbers from Campbell Figs. 15.9-15.11; 13 segments, 33 builds):
  Morgan and his students, naming mutants and wild type, white eye both ways, the 3:1 math, the test cross, the
  dihybrid square, Morgan's linked counts (17%), the b-cn-vg map, centimorgans, cyclins/CDKs from the Q&A.
  Corrected: Drosophila males are XY (he said X0); a heterozygote × recessive gives half recessive kids (he said a
  quarter); 1 map unit = 1% recombination (he called 1 in 6 "a Morgan"); CDKs are cyclin-*dependent* and
  phosphorylate (he said "independent" and "break"); a broken brake is a tumor suppressor (he said oncogene). Kept off
  screen: the "ken and barbie" and "kenny" gene-name stories (details unverified).

## Lectures 28–32 (built 2026-11-28, transcript-first)

- **28** (chapter 14; he skipped its history; 11 segments, 34 builds): the ladder (purine + pyrimidine rungs, a G–G
  bulge), helicase and polymerase making half-old copies, a timeline (Mendel to the double helix), which strand to fix,
  what breaks DNA, "you are a mutant", mutation kinds, S phase locking an error in. Corrected: the first atomic bomb was
  1945 (he said '44); a person has about 60–70 new mutations (he said ~140); a bacterium's chromosome is circular (he
  said plasmid). Kept off: base- vs nucleotide-excision repair as he described it; "people outside your family differ
  at ~200 bases" (it's millions).
- **29** (`lec_chpt14_newbook.pptx`, `lec_chpt15_newbook.pptx`; 11 segments, 34 builds): the fork's five enzymes,
  leading and lagging strands, telomeres and telomerase, circle vs line, substitution effects and a frameshift on his
  codon string, the recipe, the central dogma, reading DNA → mRNA → anticodon → amino acid. Corrected: topoisomerase
  relieves the twisting ahead of the fork (he said it holds the DNA in the same shape); 20 amino acids, 64 codons (he
  said 23); UUA is leucine (he read F). Kept off: telomere length telling age "with pretty high accuracy".
- **30** (`lec_chpt15_newbook.pptx`; 14 segments, 39 builds): RNA does the work, transcription, polymerases I/II/III,
  the promoter as a big target, start/copy/stop, a bacterial operon and the trade-off, a eukaryotic mRNA, splicing,
  enhancers, alternative splicing. Corrected: transcription starts just past the promoter and runs past the stop codon
  (he said start codon to stop codon); exons are expressed, introns intervene (his naming explanation crossed them).
  The self-copying ribozyme is verified: QT45, 45 nucleotides (Gianni et al., Science 391:1022, 2026; PMID 41678588),
  now named on the slide.
- **31** (`lec_chpt15_newbook.pptx`; student question cards; 16 segments, 39 builds): tRNA's two ends and the rest of
  the T, A/P/E sites, where proteins are made, polysomes, ribose vs deoxyribose, interfering RNA, the RNA family, mRNA
  half-lives, the mature mRNA's knobs. Corrected: eukaryotes also put many ribosomes on one mRNA (he said one at a
  time); the rRNA for telling bacteria apart is 16S; cytosolic proteins are made on free ribosomes; one microRNA turns
  down many mRNAs through shared (often 3′ UTR) sites, not by matching a kinase's phosphate-binding motif. The student
  who asked about the T in the tRNA drawing: it's ribothymidine, a modified U (he promised an answer).
- **32** (`lec_chpt15_newbook.pptx`, `lec_chpt16.pptx`; 11 segments, 33 builds): model organisms, the segmentation
  clock (his X/Y sketch), vertebra counts, what a gene needs, duplication, somatic mutations, germline vs soma,
  reverse transcriptase. Corrected: zebrafish came via George Streisinger in Oregon (he said Carl Wolpert, Seattle);
  Xenopus tests worked by egg-laying after injecting urine (hCG), and the rabbit test came first; mammals without 7
  neck vertebrae are sloths and manatees (he said whales); sperm stem cells keep dividing for life (he said they don't).

## Lectures 33–36 (built 2026-11-28, transcript-first)

- **33** (`lec_chpt16.pptx`, `lec_chpt16_e05_wrapup.pptx`; built on the lec31/lec32 student questions; 15 segments, 42
  builds): the lac operon (three conditions), histone marks, transcription and the layers of regulation, the RNA zoo,
  nested replicators, introns and LINEs from group II invaders, the intron motif, translation reviewed, the T in tRNA.
  Corrected: allolactose binds the repressor; "me3" is three methyls (he said 3rd position); cytosine decays into
  uracil (he said the reverse); LINEs encode their own reverse transcriptase (he said no protein). The group II origin
  of introns is shown as the leading hypothesis. Off screen: insulin's signal as a cleaved transcription factor.
- **34** (`lec_chpt17_biotech.pptx`; 12 segments, 38 builds): gel, blot sandwich, probes, Southern/Northern/Western,
  restriction enzymes, recombinant plasmids, cDNA, antibiotic selection, PCR. Corrected: EcoRI makes sticky ends and
  SmaI blunt (he described EcoRI's site as a straight cut); PCR primers are DNA; *Thermus aquaticus*; Edwin (not Eric)
  Southern.
- **35** (`lec_chpt17_biotech.pptx`; 11 segments, 31 builds): RT primers, Sanger sequencing, the Human Genome Project
  and next-gen, genomics, GWAS (schematic Manhattan plot), why an association isn't a cause (red hair and English),
  CYP2D6 and codeine, comparative genomics, the post-test. Corrected: Sanger fragments start at the primer (he said
  the start codon); CYP2D6 is the codeine story (warfarin is CYP2C9/VKORC1).
- **36** (`lec_chpt17_biotech.pptx`; 11 segments, 31 builds; the recording starts mid-sentence): the omics ladder, why
  proteins are hard to count, dimension reduction and clustering, CRISPR arrays, Cas1/Cas2/Cas9 as bacterial immunity,
  the tool and its two repairs, Casgevy. Corrected: "clustered regularly interspaced short palindromic repeats"; spacers
  go into the bacterial chromosome (he said plasmid); the cell rejoins the cut, not Cas9; Casgevy uses chemotherapy, not
  radiation. Off screen: his protein-folding history (Foldit is the University of Washington's; AlphaFold wasn't
  trained on it). He skipped GMOs and gene drives.
- **All new decks (13–36)** are drafts. Every one passes `check_decks.js` and was screenshot-checked for overlaps in
  light mode; the flags above are the places to look first.

## Visual audit, all decks (2026-12-29)

- Labels that sat on lines, arrows or other labels were moved across the decks. Icon credits now sit in a strip under
  the figure (`svg()` in `shared/chem.js`), not on top of it.
- Text-only slides in lectures 16-36 gained a drawing or an OpenStax picture where one helped; new pictures are in
  `img/CREDITS.md`. Exam, logistics and question slides stay text.
- Corrected drawings: glucose carbon numbering (carbon 1 is on the right, next to the ring O); the lecture 14 enzyme,
  whose substrate didn't fit its active site; glycogen branches (lecture 4).
- Corrected fact, lecture 21: human chromosome 2 is a fusion of two ape chromosomes now called 2A and 2B (once numbered
  12 and 13). The slide said "their 2 and 3"; it now says "two of those".

## The rule

**A deck is JM's lecture as he gave it: his order, and a screen that shows what he is talking about while he says it.**

JM on the second lecture 1 draft (2026-10-31): *"pasting a near-verbatim quote on a slide blocked off as a quote with a
single-line summary repeating the short quote's point is redundant and unnecessary given I will be there speaking. The
slides should complement & illustrate what I say, rather than repeat it."* His words shape the slides and the word
choice; they are not printed back at the room. So:

- **The slide shows what he would draw or point at**: the diagram he sketches, the table of numbers he writes, the
  thing being sorted or crossed off, a photo. Not a sentence he is about to say.
- **The prompt (the bottom line) is only a question he puts to the room**, in his words, short: "How many fires do I
  have?", "Where does that extra mass come from?". Most builds have no prompt.
- **No quote cards of his own lines, and nothing under a figure that restates his point.** A quote card only for a real
  quotation that is itself the object (lecture 1: Sherlock Holmes, in Doyle's wording, attributed).
- **Words on a slide are labels, numbers, and the few terms or definitions students should write down**, each once
  (lecture 1: homeo/stasis; science as "a structured and organized way of figuring out what we think is true"; what
  p means).
- When he asks a question, the build shows the question; the next build shows the answer.
- The order is the transcript's order. An activity (a sort, a vote, a demo) comes after the idea it tests.
- PowerPoint material he didn't use in 2026 goes in an extra segment (`extra: true`, builds `X(n)`; shown only with X),
  not the main run.
- The outlines are a map of topics, not a source of wording. They flatten his phrasing.

## Sources, most important first

All of these are outside git (`refs/` is gitignored; the transcripts are elsewhere in Dropbox).

1. **Transcript**: `~/Dropbox/Professional/Courses/transcripts/145/transcripts/raw/2026_examNN_lecNN_transcript.txt`.
   Every lecture has one except 20 (not recorded). Lectures 31 and 32 also have a `_studentQuestions` file.
   Transcription errors to expect: "no hypothesis" = null hypothesis, "the learner" = the homework platform, "Adams" =
   atoms, "theood" = Moodle, broken words like "homeosthesis". Student names appear (SI leaders, students he calls
   on): leave them off the slides.
2. **Per-lecture notes**: `Courses/transcripts/145/notes/individual/2026_lecNN_notes.tex`, written from the transcripts.
   A good second map of the sequence.
3. **Outline**: `refs/outlines/2026_lecNN_outline.tex`. Topics only.
4. **PowerPoint**: `refs/lectures/lec_chptNN.pptx`. Examples and figures to redraw. Extract text and images with the
   scripts in this session's history or `unzip -p deck.pptx ppt/slides/slideN.xml`.
5. **Book**: `refs/book/Biology2e-WEB.pdf` (OpenStax). Images to reuse, and book concepts the lecture skipped.

## Procedure for one lecture

1. Read the transcript end to end. Write the sequence of moves: each question to the room, each example, each thing
   drawn on the board, each demo, with his key line for each, verbatim.
2. Lay the current deck beside that list. Keep the demos and figures that match a move he made; move or cut the rest.
   Cut every line that is a paraphrase where he has his own words.
3. One segment per topic shift; one build per beat; a prompt only where he asks the room something. Lecture 1 is the
   pattern: 80 builds, most of them a step in a drawing, almost no sentences on screen.
4. Figures: redraw what he drew or described (lecture 1: one match lighting four different fires beside a copier; the
   pots as a table at times 0, 1 and 2; the suspects struck off; the gas tanks; two drugs against a control). Colors only from the tokens in `shared/lecture.css`. Never copy a publisher's
   figure. Photos only from open sources (OpenStax, PDB-101, public-domain or CC BY Commons files): see
   `img/CREDITS.md` and "Open images" below.
5. Clock minutes: a segment's share of the transcript's words times the class length (about 50 minutes) is close
   enough.
6. `node lectures/tools/check_decks.js NN` (needs `npm install` at the repo root once). Commit. Push only when JM asks.
7. Ask JM to look at it in a browser, and say what changed and why.

## Lectures 2 and 3 (rebuilt 2026-10-31)

- Built from the transcripts with lecture 1's rules; pictures after `lec_chpt02.pptx` (lecture 2: slides 2-27;
  lecture 3: slides 27-44) and homework 2 and 3. Lecture 2: 15 segments, 56 builds. Lecture 3: 18 segments, 52 builds.
- Interactives: lecture 2 keeps the atom builder (now starts on helium, his example) and the tug of war (starts on O-H),
  adds `bend` (drag a hydrogen: straight water's two pulls cancel, bent water's add up; after homework 2, stage B) and
  ends on a sort, bonds strongest to weakest (his closing activity). Lecture 3 keeps the pH scale and the blood buffer.
- Decided, and flagged for JM:
  - The ionic-bond correction he made at the start of lecture 3 is built into lecture 2 ("ionic, in water"; a dry
    crystal is stronger than covalent). Lecture 3 keeps a two-build reminder.
  - Left out because the transcript doesn't support them, or they are wrong: OIL RIG (he never said it); the agent's
    closing votes; the body-against-Earth bars; the "an-ion means not-ion" etymology (anion is from Greek _ana_, up,
    Faraday's coinage; cation from _kata_, down).
  - Linalool: the slide's left = orange, right = lavender is drawn only as "one hand smells like orange, its mirror
    image like lavender", with no left/right or R/S labels, because the assignment looks reversed ((R)-(−)-linalool is
    the lavender one) and his claim that linalool isn't found in lavender is wrong (lavender oil is rich in it).
  - SI logistics are kept generic (no room or times).
- Shared change: `saltWater` in `shared/figs-common.js` takes `opts.dry` and `opts.wet` for its two captions.
- Style pass (JM asked for one, 2026-10-31): topic headings, not punch lines or repeats of what's on screen; each taught
  term on screen once (valence, electronegativity, surface tension, specific heat, structural and geometric isomers,
  chiral); no doubled labels; agenda builds get their own segment.

## Lecture 4 (rebuilt 2026-10-31)

- 19 segments, 71 builds. Pictures after `lec_chpt02.pptx` slides 40-46, `lec_chpt03.pptx` slides 2-21 and homework 4.
  Keeps the joiner and fat-packing demos; homework 4's bench (drag monomer ends together) is the fuller version.
- `groups` (lecture 3) and `fold` (lecture 2) moved to `shared/figs-common.js`; he recaps both here.
- Decided, and flagged for JM:
  - He called α and β glucose "structural isomers"; by lecture 3's definitions they aren't (same bonds). The slide
    says only "carbon 1's OH: down / up".
  - "Mammals don't make unsaturated fats": mammals do make monounsaturated ones (oleic acid); what you must eat are
    omega-3s and omega-6s. The slide says that. Palm oil, his unsaturated example, is about half saturated; the slide
    uses corn oil.
  - Slips not carried over: "unsaturated fats are normally solid"; fats as "carbs and a protein stuck together".
  - The lab announcement (microscopy, then macromolecules) moved to the opening logistics.
  - The HDL/LDL trucks are cut: he only starts lipoproteins in the last minute ("we'll pick up next time"), so they
    belong to lecture 5's opening. The marbled steak is drawn (the PowerPoint photo isn't openly licensed).

## Lecture 5 (rebuilt 2026-10-31)

- 18 segments, 66 builds. Pictures after `lec_chpt03.pptx` slides 18-31 and homework 5. Opens with the lipoprotein
  trucks moved from lecture 4. New: accurate skeletal steroids compared in his pairs (cortisol/aldosterone,
  cortisol/progesterone, progesterone/testosterone, testosterone/estradiol; changes circled, removed groups dashed),
  isoprene to β-carotene to retinol, the 20 amino acids as a letter grid colored by side chain, and `peptideChain` (click
  any of the 20 letters to grow a chain; starts on PEPTIDE). The old protein-jobs sort and votes are cut (homework 5 has
  the sort). `bondTable` moved to `shared/figs-common.js`.
- Decided, and flagged for JM:
  - Lipoproteins: he says big and small carry the same cargo, so the small one is denser. Density tracks the
    protein-to-lipid ratio: HDL is about half protein; LDL is mostly lipid and carries most of the blood's cholesterol
    (its harm is leaving cholesterol in artery walls). The drawing gives LDL more fat and HDL more protein; the trucks
    are closed containers, with no nearly empty flatbed.
  - Bubbles: soap is a fatty acid salt with one tail, not a phospholipid. Drawn as soap.
  - Membrane recap: he says nonpolar things are stopped by the heads. Small nonpolar molecules (O₂, CO₂, steroid
    hormones) cross easily; the slide shows ions and sugars stopped and "a few small ones sneak through".
  - Insulin "tells the cell to make more proteins that use glucose": its fast effect is moving glucose transporters
    the cell already has to the surface. The slide says only "insulin".
  - "The ones that have acid in their name": only aspartic and glutamic acid; lysine, arginine and histidine are basic
    (+). The grid shows the charges.
  - Vitamin A: β-carotene splits into retinal; retinal and retinol are both vitamin A. Drawn in his order (cut, then
    change the end to get retinol).

## Lecture 6 (rebuilt 2026-10-31)

- 20 segments, 41 builds (3 extra). Pictures after `lec_chpt03.pptx` slides 32-44 and homework 6. Keeps the fold demo
  (now two instances: folding, then heat) and the base-pair demo (adds A–C, with his proofreading point: two purines
  too wide, two pyrimidines too narrow, both easy to catch; a wrong purine–pyrimidine pair nearly fits and is harder).
  The question period is the bonds table with his "What have we got?"; the extra segment holds figures for the
  questions students asked in 2026 (functional groups, α/β glucose, the ruminant stomach).
- Decided, and flagged for JM:
  - Collagen "takes way higher heat… I don't even know if you can denature collagen": collagen denatures at about
    60–70 °C (gelatin is denatured collagen), in the same range as egg white. The slide makes no comparison.
  - Translation: "binding the anticodon changes the tRNA's charges, releasing the amino acid". The ribosome makes the
    peptide bond, moving the growing chain onto the next tRNA's amino acid. The slide draws ribosome, tRNAs and chain
    with no mechanism.
  - "CUT the PY" (C, U, T are pyrimidines; a pie is one ring) came from a student after class ("I'm going to use
    that"); it is the last build of the bases figure.
  - The study advice at the start (writing and saying things makes your brain care) is his to say; the slide has the
    logistics only.

## Lecture 7 (rebuilt 2026-10-31)

- 15 segments, 52 builds. Pictures after `lec_chpt04.pptx` slides 1-13 and homework 7. Keeps the diffusion and cube
  demos. New: scale pairs at the same ratio (virus : cell :: person : cruise ship, with sizes), a log ruler, the candle
  in the room, random/clumped/even, diffusion times, the cube table, stains, TEM against SEM, the endosymbiosis steps
  in his order. New color tokens in `shared/lecture.css`: `--stain-h`, `--stain-e`, `--stain-e-soft`, `--melanin`.
- Decided, and flagged for JM:
  - The largest free-living cell "in the Caribbean… loaded with chloroplasts… a flat blob in the sand, about an inch"
    mixes Gromia (an amoeboid, about 3 cm, Bahamas sea floor, no chloroplasts) and Valonia (a bubble alga with
    chloroplasts, about 4 cm). The slide names neither: "about an inch: one cell, spread flat".
  - Electron microscopes: he explains the image as electrons bent by charges. Contrast comes from how strongly each
    part scatters electrons (heavy-metal stains); SEM images come from electrons knocked off a metal-coated surface;
    any color is added afterward. The slide draws through against off the surface, no mechanism.
  - Endosymbiosis: the host lineage looks archaeal (Asgard archaea), so "a bacterium inside a bacterium" is "a
    bacterium inside an archaeon"; and whether the nucleus came before the mitochondrion is unsettled. The figure
    follows his order with neutral labels.
  - Hematoxylin and eosin: he swapped them partway and corrected himself; the slide has the corrected version.
  - Ostrich egg: the yolk is the single cell, not the whole egg. The giraffe nerve: "about 12 feet" became "meters
    long" (most sources give 4–5 m).
  - Numbers the agent added: diffusion times for oxygen in water (t ≈ x²/2D, D = 2×10⁻⁹ m²/s) and living mass (Bar-On,
    Phillips and Milo 2018, credited on the slide).

## Lecture 8 (rebuilt 2026-10-31)

- 12 segments, 54 builds with the open images. Pictures after `lec_chpt04.pptx` slides 12-24 and homework 8. The
  animal and plant cell maps stay (he calls the textbook cell "a made up cell… like a stick figure of a person"); a
  real lung cell (TEM) follows the animal map, and moss leaf cells answer "What was the thing you could see in them?"
- Decided, and flagged for JM:
  - "Endoplasmic": he glossed it as inside + plasma membrane + net. Endoplasm is the inner cytoplasm, so it is
    "within the cytoplasm". The slide's gloss is neutral: "inside · plasm · net".
  - Peroxisomes: his description ran together two steps. Oxidases make H₂O₂ while breaking down fatty acids and
    toxins; catalase then breaks the H₂O₂. The figure shows the two steps.
  - The money analogy: a chloroplast makes its own ATP from light as well as making sugar; the slide shows only the
    sugar it "mines".
  - tRNA release on the ribosome: same simplification as lecture 6.
  - His made-up mRNA ("UTG") became real codons (AUG GGC UUU against AUG UUU GGC), since T isn't in RNA.

## Open images (added 2026-11-01)

JM asked for open repositories of cell and molecular biology figures, then asked to use them in the decks already
built. What went in, by source (files and DOIs in `img/CREDITS.md`):

- **Goodsell paintings, RCSB PDB-101 gallery** (CC BY 4.0): cellulose and the cell wall (lecture 4, after "fibers,
  then cell walls"); E. coli with its nucleoid (lecture 7, after the drawn prokaryote); chloroplast (lecture 8, at
  "Photosystem one and Photosystem 2"); cytoplasm with ribosomes and mRNA (lecture 8, at "Not really floating");
  autophagy (lecture 8, after "self eating"); insulin leaving a pancreas cell (lecture 8, end of the route); a piece
  of the muscle painting (lecture 5's motion card).
- **Molecule of the Month, PDB-101** (CC BY 4.0), backgrounds cut out so they sit on either theme: amylase, a potassium
  channel, insulin, an antibody and collagen on lecture 5's job cards (the egg stays drawn); the LDL particle with
  ApoB-100 (lecture 5, after the trucks); hemoglobin and collagen, a B-DNA helix, a folded tRNA, the ribosome
  (lecture 6); the ribosome again and catalase (lecture 8).
- **Wikimedia Commons**: a lung cell TEM (Louisa Howard, Dartmouth, public domain; lecture 8), moss leaf cells
  (Kristian Peters, CC BY-SA 3.0; lecture 8), Wolbachia in a fruit fly cell (Scott O'Neill, PLoS Biology, CC BY 2.5;
  lecture 7, replacing the cartoon).
- **Engine**: a `photo` item can carry `size` and `marks` (labels with a leader line and a dot, positions as fractions of
  the image, each showing from a local step); see `shared/parts.js`. Figures can also place an image with SVG
  `<image href="../img/...">`.
- **Left out, and why**: Servier Medical Art's downloadable PNGs are about 350 px wide (the full art is vector shapes
  inside their PowerPoints), too small for a slide. SwissBioPics cell maps duplicate the drawn cell maps. NIH BioArt,
  Bioicons and Reactome icons weren't needed for these slides. HHMI BioInteractive and the Allen Cell Explorer are not
  openly licensed. Mol* (3D molecules) would be the decks' first outside library and can't be tested in this sandbox.
  Lectures 1–3 got nothing: the sources are cell and molecular, and those lectures are life, chemistry and water. One
  candidate there: a Goodsell virus painting at lecture 1's "A virus: alive?".
- Flagged for JM:
  - These are illustrations he didn't show in 2026, placed where they picture what he was saying. Any of them can go
    to an extra segment if he'd rather not add them to the main run.
  - Hemoglobin: the painting colors the two kinds of chain pink and blue, but the slide doesn't say which is α (not
    checked against the PDB entry).
  - Insulin release: per Goodsell's description, the vesicle has fused with the cell membrane and opened to the
    outside; the labels follow that reading.
  - The lung cell is a club (Clara) cell; the plant cells are a moss (Plagiomnium), not a flowering plant; Wolbachia
    is shown in a Drosophila cell.
  - Every painting is a model at molecular scale, with water left out; Goodsell says so on each page.

## From lecture 9 on: the PowerPoint is the backbone (JM, 2026-11-01)

JM: *"continue converting further lectures, trying to hew as closely as possible to the original PowerPoints and
utilizing both figures from the homework's & open source libraries for images, drafting totally novel images only where
the diagram is simple or there is truly no substitute."* So, for lecture 9 on:

- One segment per PowerPoint slide (or two when he spends long on one), in the PowerPoint's order, with the slide's
  title and its bullet text (tidied, not reworded) arriving as he reaches each point. In 2026 he lectured straight
  through the slides, so the transcript order and the PowerPoint order agree; where they don't, follow the slides and
  note it.
- The transcript still gives the prompts (his questions to the room, in his words) and the minute marks, and shows
  which slides he skipped (extra segment).
- Figures, in this order of preference: the PowerPoint's own image if it is openly licensed; the matching OpenStax
  figure (most of the PowerPoint's publisher figures have one: search the caption in `refs/book/Biology2e-WEB.pdf`);
  an open micrograph or painting (Wikimedia public domain / CC BY / CC BY-SA, PDB-101); the homework's figure or demo;
  only then a new drawing, and only of something simple.
- Tools this session used (scratchpad, not the repo): a `.pptx` dumper that lists each slide's text and pictures with
  positions and draws a rough picture of the slide (pure Python zip + XML + PIL; no python-pptx or LibreOffice here).

## Lecture 9 (rebuilt 2026-11-01, PowerPoint-first)

- 18 segments, 76 builds, on `lec_chpt04.pptx` slides 25-38 (he finished chapter 4 here). Figures: OpenStax 4.14,
  4.15, 4.17, 4.22-4.28, 23.13, 38.36, 43.23a; Commons: a chloroplast TEM (CC BY-SA), the NIH fluorescent-cells image
  (public domain), a Dartmouth microvilli TEM (public domain). Drawn: the respiration/photosynthesis loop (the
  PowerPoint's own diagram), the three fiber sizes, his acted-out demos (dimers moved from − to +, the two microtubules
  rocking, the actin ring and the goosh), the salt-on-skin table, the wall layers and his end-of-class quiz on them.
  The kinesin walker is kept from the first draft, relabeled to match slide 30 (vesicle, kinesin).
- Decided, and flagged for JM:
  - Slide 33 is "Sea urchin sperm" around an egg; no open sea urchin image turned up, so the slide is "Flagella" with
    OpenStax 43.23a (one sperm meeting an egg, species not given).
  - The PowerPoint's actin photo colors actin by age (green old, orange new). The open image colors actin red and
    microtubules green; the slide labels them.
  - The student's "which dots?" in the chloroplast micrograph (he said he'd find out): those are plastoglobuli, lipid
    and protein droplets in the stroma.
  - He said the flagellum "is going to be based on these little actin fibers"; eukaryotic flagella are microtubules
    (9 + 2) moved by dynein; actin builds the leading edge (lamellipodia, pseudopods). Nothing on screen says it.
  - Chlorophyll absorbs blue strongly as well as red; the slide keeps his "red (anything not green)".
  - Microvilli have actin cores; intermediate filaments (keratins) are in the terminal web beneath them. The photo's
    description says "anchored in a web of filaments at their base".
  - The centriole count is 27 (9 × 3); the transcript has "47", a transcription slip.
  - One sub-line comes from his talk, not the slide: "self-replicating, but only as fast as the nucleus allows".

## Lectures 10 and 11 (built 2026-11-01, PowerPoint-first)

- One PowerPoint, `lec_chpt05.pptx` (25 slides), split where the recordings split it: lecture 10 is slides 1-10
  (bubbles through the U-tube), lecture 11 is slides 10-25 (the osmosis recap, tonicity, then the running list of what
  membrane proteins do, the activity on slide 17, junctions, plasmodesmata). New decks: `lec10/`, `lec11/` (pages from
  `tools/make_page.py`), rows in `LOCKS.txt`, cards on the course page.
- Lecture 10: 11 segments, 49 builds. Lecture 11: 18 segments, 43 builds. Slides 12-24 repeat one list (anchoring,
  passive transport, active transport, enzymes, signal transduction, recognition, junctions) with the current job opened
  up; the deck keeps that list on the left with the current job in the accent color.
- Figures: OpenStax 4.28-4.31, 5.2, 5.4, 5.5, 5.9-5.12, 5.17-5.23, 35.15 (synapse, for the PowerPoint's neuromuscular
  junction), 42.14 (NK cells, which is what the PowerPoint's slide 23 shows); PDB-101 integrin (folded and opened),
  glucose transporter, aquaporin, sodium-potassium pump, acetylcholine receptor, clathrin, cadherin; Goodsell's insulin
  release again for exocytosis. The PowerPoint's voltage-gated channel image is itself an OpenStax Anatomy and
  Physiology figure and is used as is. Drawn: the soap film (moved to `shared/figs-common.js`, shared with lecture 5),
  membranes in cold and heat (the PowerPoint's own figure), a vesicle turning a protein outward, his "silly example"
  of binding changing a protein's shape, size against charge, the shape-sorter toy, the U-tube, a proton pump, his board
  drawing of two cells recognizing each other.
- Engine fix found here: a figure item with `all: true` drew nothing (the step test compared Infinity < Infinity). It
  affected lecture 1's extra tent-and-house, lecture 2's ladder build, lecture 6's extra groups and lecture 8's route.
  Fixed in `shared/parts.js`; those slides now show their figures.
- Decided, and flagged for JM:
  - He calls dish soap's detergent "phospholipids" with one tail. It is a single-tailed detergent (sodium lauryl
    sulfate), not a phospholipid; the slide says "soap: a charged head, one tail" (same flag as lecture 5).
  - "Sodium ions are smaller than water": true of the bare ion, but in water a sodium ion carries a shell of water
    molecules; the charge and that shell keep it out. The size-against-charge figure places Na⁺ small and charged.
  - His channel drawing (a V-shaped protein that grabs a sodium and swings it through) is closer to a carrier than to a
    channel, which is an open pore; the slide shows OpenStax's channel (5.9) and carrier (5.10) separately.
  - "Glucose channels... let it in but not out": glucose transporters (GLUTs) are carriers that work both ways; glucose
    stays in because the cell phosphorylates it at once. The PDB-101 image shows the carrier open to each side.
  - Isotonic "water doesn't move on net"; hypertonic wording on slide 11 tidied so each line says where water goes.
  - The integrin painting has the outside of the cell at the top.
  - The voltage-gated channel credit names the A&P section, not the figure number (not checked).

## Lecture 12 (built 2026-11-01, PowerPoint-first)

- `lec_chpt09.pptx`, "Chapter 9: Cell Communication" (also saved as `lec_chpt6.pptx`, the same 33 slides). In 2026 he
  went through slides 1-19 (with his own board example between slides 9 and 10) and then took exam questions about
  junctions; slides 20-33 (the insulin-receptor activity, cascades, cAMP, amplification, Ras, the taste/smell/heart/
  oxytocin examples) are an extra segment, text plus OpenStax 9.12. 18 segments, 33 main builds.
- Figures: OpenStax 9.2, 9.4, 9.5, 9.6, 9.8, 9.12, 9.15 (a mouse embryo's foot, for the limb example's "cell death");
  the PowerPoint's slide 2 figure is itself OpenStax Anatomy and Physiology (glucocorticoid negative feedback) and is
  used as is; the slide 1 Wnt figure (from a paper, license unknown) is replaced by a Wikimedia Wnt diagram
  (CC BY-SA 3.0). Drawn: the stages (the PowerPoint's own image came from a remixed textbook, license unclear), the
  slide 9 overview, his circle-and-alpha board example, the slide 10 limb network (from the slide's own text). The
  insulin-receptor figure on slide 20 (unknown source) is not used.
- Decided, and flagged for JM:
  - He says Patched, Frizzled and Smoothened "are all G proteins". Frizzled and Smoothened are G protein-coupled-like
    receptors (seven-pass); Patched is a twelve-pass transporter-like receptor; none of them is a G protein. Nothing on
    screen says it.
  - Hedgehog and Gli: in his telling Hedgehog makes Patched block Smoothened. It is the reverse: Patched blocks
    Smoothened until Hedgehog binds Patched, which frees Smoothened and lets Gli act. Not on screen; the limb slide
    keeps only the slide's own network.
  - Glucagon and insulin were swapped once ("blood sugar drops, you release insulin"); not on screen.
  - The junction review at the end is his answer to a question, shown as a list; adherens junctions he called
    "catherents/cut hearings" are cadherins.
  - The study advice at the start (write your own exam questions) is his to say; not on screen.

## Lecture 17 onward

- Transcript-first, as for 13-16 (JM 2026-11-28 wants slides anchored on the recordings' order; the PowerPoint
  supplies pictures and the slide text he reads). All of 13–36 are now built (20 was never recorded); see the
  per-lecture sections above for what each draft corrected or left off.
- New decks (10–36): `python3 lectures/tools/make_page.py NN "Title" "description"`, write `content.js` and
  `figs.js`, add a `lecNN` row to `LOCKS.txt`, and replace the lecture's "deck not built yet" placeholder on the course
  page with a link (copy lecture 9's card). `docs/GUIDE.md` maps lectures to book chapters.
- Engine changes go in `shared/` and affect every deck: rerun the checks on all of them.

## Working with JM

- His standing instructions (`~/.claude/CLAUDE.md`): no flattery or filler words, push back where warranted, say how
  sure you are, quote him verbatim when summarizing his material. The `/mitchell` voice skill applies to anything
  written in his voice.
- American spelling throughout.
- Commit when asked; push when asked.
- The site is public, so only openly licensed images go in the repo. He asked about fair use on 2026-10-31; the answer
  and the reasoning are in this session's history, short version: classroom display is fine, public posting is a
  different act.
