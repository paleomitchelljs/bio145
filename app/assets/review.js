/* BIO 145 review cards: every drill ends with a few cards from earlier lessons, so old material keeps coming back.
   Homework N is due before lecture N, so everything from lesson N-1 and earlier has already been taught.

   Review.cards(num, own)   the review cards for lesson num. own: that lesson's own drill cards; a review card whose answer is
                            already one of theirs is skipped for another from the same lesson. The choice is fixed (the same
                            for every student and every load), because each card owns a scoring bit.
   Schedule: two cards from the lesson before, then one each from 2, 4, 8 and 16 lessons back.
   A review card needs one right answer instead of two in a row, and carries `from`, shown above it.

   CARDS holds three per lesson. They ask for a use of the idea, not the wording of the original card. Changing the cards
   or the schedule moves scoring bits: bump the versions of the lessons it touches. */
const Review = (function () {
  const one = a => a[Math.floor(Math.random() * a.length)], int = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const Q = (q, a) => ({ q, a }), M = make => ({ make }), mono = s => "<b class='mono'>" + s + "</b>";
  const seq = n => Array.from({ length: n }, () => one("ACGT".split(""))).join(""), pair = (s, m) => s.split("").map(b => m[b]).join("");
  const CARDS = {
    1: [Q("You want to know if a fertilizer works. Some plants get everything except for the fertilizer. What are those plants called?", ["control group", "control", "the control", "controls"]),
      M(() => { const p = one([0.001, 0.01, 0.03, 0.2, 0.4, 0.7]); return Q("Your experiment gives you p = " + p + ". Do you reject the null hypothesis? (yes or no)", p < 0.05 ? "yes" : "no"); }),
      Q("You take a mouse apart, one level at a time. What's the last level that's still alive?", ["cell", "cells"])],
    2: [M(() => { const up = Math.random() < 0.5; return Q("An atom just " + (up ? "gained" : "lost") + " an electron. Was it oxidized or reduced?", up ? "reduced" : "oxidized"); }),
      M(() => { const n = int(2, 4); return Q("A bone has 1/" + Math.pow(2, n) + " of its carbon-14 left. How many half-lives has it been? (a number)", String(n)); }),
      Q("Oil won't mix with water. What kind of bonds is it full of, polar or nonpolar?", ["nonpolar", "nonpolar covalent"])],
    3: [M(() => { const a = int(2, 5), d = int(1, 3); return Q("How many times more H⁺ is there at pH " + a + " than at pH " + (a + d) + "? (a number)", [String(Math.pow(10, d)), Math.pow(10, d).toLocaleString("en-US")]); }),
      Q("You hold your breath, and CO₂ builds up in your blood. Does the pH go up or down?", ["down", "it goes down"]),
      Q("Your blood stays close to pH 7.4, even when you add some acid to it. What do we call a mix that can do that?", ["buffer", "a buffer"])],
    4: [M(() => { const n = int(3, 9); return Q(n + " glucoses get joined into one chain. How many waters come off? (a number)", String(n - 1)); }),
      Q("You can digest starch, but you can't digest cellulose. They're both made out of the same sugar. Which one?", ["glucose"]),
      Q("Butter is solid because its fatty acids are straight, and they pack together. Are they saturated or unsaturated?", "saturated")],
    5: [Q("You fry an egg, and the clear part turns white. What happened to its proteins? They…", ["denatured", "were denatured", "unfolded", "denaturation"]),
      Q("All 20 amino acids are the same, except for one part. Which part?", ["side chain", "r group", "side chains"]),
      Q("Two amino acids get joined together. What small molecule comes off?", ["water", "h2o"])],
    6: [M(() => { const s = seq(4); return Q("One strand of DNA says " + mono(s) + ". What does each letter pair with? Type them in the same order.", pair(s, { A: "T", T: "A", G: "C", C: "G" })); }),
      Q("In sickle-cell disease, one amino acid gets swapped for another. Which level of structure changes first?", ["primary", "primary structure"]),
      Q("A protein folds up in water. Do its nonpolar side chains end up inside or outside?", ["inside", "on the inside"])],
    7: [M(() => { const k = int(2, 4); return Q("A cell gets " + k + " times wider in every direction. How many times bigger is its volume? (a number)", String(k * k * k)); }),
      Q("Mitochondria have their own DNA and their own ribosomes. What did they used to be?", ["bacteria", "a bacterium", "prokaryotes"]),
      Q("You keep your DNA inside of something that a bacterium doesn't have. What is it?", ["nucleus", "a nucleus"])],
    8: [Q("A protein was just made on the rough ER, and it's going to be shipped out of the cell. Which organelle does it go to next?", ["golgi", "golgi apparatus", "golgi body", "golgi complex"]),
      Q("Somebody drinks a lot, and their liver cells make more of one kind of ER to deal with it. Which kind?", ["smooth er", "smooth", "smooth endoplasmic reticulum"]),
      Q("A mitochondrion is worn out. Which organelle takes it apart?", ["lysosome", "lysosomes"])],
    9: [Q("Which motor protein carries a package down a microtubule toward the edge of the cell?", "kinesin"),
      Q("After an animal dies, its muscles get stiff. What did they run out of?", ["atp"]),
      Q("When you flex a muscle, myosin is pulling on something. What is it?", ["actin", "actin filaments"])],
    10: [M(() => { const o = one([0, 100, 600, 900]); return Q("A cell has 300 units of stuff dissolved in it, and the water outside has " + o + ". Which way does the water move, in or out?", o > 300 ? "out" : "in"); }),
      Q("A fish lives in very cold water, and its membranes have to stay loose. Does it want saturated or unsaturated tails?", "unsaturated"),
      Q("O₂ goes right through a membrane, but Na⁺ can't. What does Na⁺ have that O₂ doesn't?", ["charge", "a charge", "a positive charge", "positive charge"])],
    11: [Q("The pump pushes 3 Na⁺ out of the cell. How many K⁺ does it bring in? (a number)", ["2", "two"]),
      Q("You put a cell in very salty water, and it shrivels up. Compared to the cell, the water is…", "hypertonic"),
      Q("A nerve cell is resting. Is the inside positive or negative, compared to the outside?", "negative")],
    12: [Q("A protein signal can't get through the membrane. What does it stick to on the outside of the cell?", ["receptor", "a receptor", "receptors"]),
      Q("Adrenaline goes into your blood and gets to your whole body. What kind of signaling is that?", ["endocrine", "endocrine signaling"]),
      Q("Which kind of enzyme takes a phosphate from ATP and puts it on another protein?", ["kinase", "a kinase", "protein kinase"])],
    13: [M(() => { const n = int(2, 5); return Q("A reaction needs " + (30.5 * n - 8) + " kJ, and each ATP gives you 30.5. How many whole ATP do you have to spend? (a number)", String(n)); }),
      Q("A log has a lot of energy in it, but it won't burn until you light it. What's the hill that it has to get over called?", "activation energy"),
      M(() => { const d = Math.random() < 0.5; return Q("A reaction has a ΔG of " + (d ? "−" : "+") + int(8, 40) + " kJ. Is it exergonic or endergonic?", d ? "exergonic" : "endergonic"); })],
    14: [Q("You can beat an inhibitor by adding a lot more substrate. What kind of inhibitor is it?", ["competitive", "competitive inhibitor", "a competitive inhibitor"]),
      Q("A pathway makes plenty of its product, and the product shuts off the first enzyme. What's that called?", ["feedback inhibition", "feedback", "negative feedback"]),
      Q("NAD⁺ turned into NADH. Was it oxidized or reduced?", "reduced")],
    15: [M(() => { const n = int(2, 9); return Q("Glycolysis splits " + n + " glucoses. After you pay for it, how many ATP is the cell ahead? (a number)", String(2 * n)); }),
      Q("A cell has all of the ATP that it needs. Does PFK speed up or slow down?", ["slow down", "slows down", "it slows down", "slow"]),
      Q("Glucose has 6 carbons. How many are in each pyruvate? (a number)", ["3", "three"])],
    16: [Q("Cyanide stops the chain. How many ATP can a cell still get out of one glucose? (a number)", ["2", "two"]),
      Q("What's waiting at the end of the electron transport chain to take the electrons?", ["oxygen", "o2"]),
      Q("Somebody loses twenty pounds. Most of that carbon left their body as which gas?", ["co2", "carbon dioxide"])],
    17: [Q("There's no oxygen, so your muscles make lactic acid. Which carrier are they trying to get back, so that glycolysis can keep going?", ["nad+", "nad"]),
      Q("You burn some protein for energy, and there's nitrogen left over. What do you turn it into, so that you can pee it out?", ["urea"]),
      Q("Which color of light does a leaf use the least?", ["green"])],
    18: [Q("A plant gives off oxygen. Which molecule did it tear apart to get it?", ["water", "h2o"]),
      Q("The light reactions make ATP and one other thing that the Calvin cycle needs. What is it?", "nadph"),
      Q("In a chloroplast, the protons pile up inside of which membrane sac?", ["thylakoid", "the thylakoid", "thylakoids"])],
    19: [M(() => { const n = int(1, 6); return Q("How many CO₂ does a plant have to grab to make " + n + (n > 1 ? " glucoses" : " glucose") + "? (a number)", String(6 * n)); }),
      Q("Which enzyme grabs CO₂ out of the air? There's more of it than almost any other protein on Earth.", ["rubisco"]),
      Q("It's hot and dry, so a plant closes its stomata. Which gas does it run out of?", ["co2", "carbon dioxide"])],
    21: [M(() => { const n = one([4, 8, 14, 46]); return Q("A cell has " + n + " chromosomes, and it just finished copying its DNA. How many chromatids does it have? (a number)", String(2 * n)); }),
      Q("All of the chromosomes are lined up across the middle of the cell. Which phase is it?", "metaphase"),
      Q("A cell is in G1. Which phase is next?", ["s", "s phase", "synthesis"])],
    22: [Q("If a cell is a car, one kind of broken gene is like a gas pedal that's stuck. What do we call a gene like that?", ["oncogene", "an oncogene"]),
      Q("A CDK is sitting there, doing nothing. Which protein is it waiting for?", ["cyclin", "a cyclin"]),
      Q("If a cell is a car, one kind of gene is the brakes. What do we call a gene like that?", ["tumor suppressor", "a tumor suppressor", "tumor suppressor gene"])],
    23: [M(() => { const n = one([4, 7, 10, 19, 23, 39]); return Q("An animal has " + 2 * n + " chromosomes in each of its body cells. How many are in one of its eggs? (a number)", String(n)); }),
      Q("Two homologs trade pieces before they separate. What's that called?", ["crossing over", "crossover", "recombination"]),
      Q("Which division of meiosis pulls the sister chromatids apart? (I or II)", ["ii", "2", "meiosis ii", "two"])],
    24: [Q("One cell in an ovary goes through meiosis. How many eggs do you get? (a number)", ["1", "one"]),
      Q("The alleles that you carry are your genotype. What do we call what people can see?", ["phenotype", "your phenotype"]),
      Q("Which gene you get for eye color has nothing to do with which one you get for height, if they're on different chromosomes. What's Mendel's name for that?", ["independent assortment"])],
    25: [M(() => { const [x, a] = one([["Pp × Pp", ["1/4", "0.25", "25%"]], ["Pp × pp", ["1/2", "0.5", "50%", "2/4"]], ["PP × pp", ["0", "none", "0/4"]]]); return Q("You cross " + mono(x) + ". What fraction of the offspring are " + mono("pp") + "? (a fraction, or 0)", a); }),
      Q("A purple flower could be " + mono("PP") + " or " + mono("Pp") + ". You cross it to a white one to find out. What's that called?", ["test cross", "testcross", "a test cross"]),
      Q("Somebody has two different alleles of a gene. Are they homozygous or heterozygous?", "heterozygous")],
    26: [M(() => { const [g, a] = one([["IᴬIᴮ", "ab"], ["Iᴬi", "a"], ["Iᴮi", "b"], ["ii", "o"]]); return Q("Somebody is " + mono(g) + ". What's their blood type?", [a.toUpperCase(), "type " + a]); }),
      Q("A Labrador has a gene for black fur, but another gene keeps the color out of its coat, so it's yellow. What's it called when one gene hides another?", ["epistasis"]),
      Q("You cross a red flower with a white one, and all of the offspring are pink. What kind of dominance is that?", ["incomplete dominance", "incomplete"])],
    27: [M(() => { const n = int(2, 18); return Q("You do a test cross and get 200 offspring. " + 2 * n + " of them are recombinant. How far apart are the genes, in map units? (a number)", String(n)); }),
      Q("Some mutations are on the X. Who's more likely to show a recessive one, males or females?", ["males", "male", "men"]),
      Q("Two genes are on different chromosomes. What percent of the offspring will be recombinant? (a number)", ["50", "50%"])],
    28: [Q("When DNA gets copied, each copy has one old strand and one new one. What's that called?", ["semiconservative", "semi-conservative", "semiconservative replication"]),
      Q("There's padding on the ends of your chromosomes, like the tip of a shoelace. What is it?", ["telomere", "telomeres", "a telomere"]),
      Q("One strand of DNA goes 5′ to 3′, and the one next to it goes the other way. What's the word for that?", "antiparallel")],
    29: [Q("At a replication fork, one of the new strands has to be made in short pieces. Which one?", ["lagging strand", "lagging", "the lagging strand"]),
      Q("Which enzyme unzips the DNA, so that it can be copied?", "helicase"),
      Q("DNA polymerase can't start from nothing, so it needs a primer. In your cells, what is the primer made of?", ["rna"])],
    30: [M(() => { const s = seq(4); return Q("The template strand says " + mono("3′-" + s + "-5′") + ". Type the RNA that gets made from it, 5′ to 3′.", pair(s, { A: "U", T: "A", G: "C", C: "G" })); }),
      Q("Your cells cut some pieces out of an RNA before it leaves the nucleus. What are the pieces that get thrown away called?", ["introns", "intron"]),
      Q("RNA polymerase has to know where a gene starts. What do we call the piece of DNA that it sticks to?", ["promoter", "a promoter", "the promoter"])],
    31: [M(() => { const n = int(5, 40); return Q("A protein has " + n + " amino acids. Not counting the stop, how many letters of mRNA does it take to code for it? (a number)", String(3 * n)); }),
      Q("What brings each amino acid to the ribosome?", ["trna", "transfer rna", "a trna"]),
      Q("A protein is going to be sent out of the cell. Is it made on a free ribosome, or on the rough ER?", ["rough er", "er", "the rough er"])],
    32: [Q("A gene loses one letter, and everything after that gets read wrong. What kind of mutation is it?", ["frameshift", "a frameshift", "frameshift mutation"]),
      Q("One letter changes, and the codon turns into a stop. What kind of mutation is it?", ["nonsense", "nonsense mutation"]),
      Q("You get a mutation in a skin cell. Can your kids inherit it? (yes or no)", "no")],
    33: [M(() => { const l = Math.random() < 0.6, g = Math.random() < 0.5; return Q("A bacterium has " + (l ? "lactose" : "no lactose") + " and " + (g ? "plenty of glucose" : "no glucose") + ". Is its lac operon running at full speed? (yes or no)", l && !g ? "yes" : "no"); }),
      Q("There's no lactose around. What's sitting on the DNA and blocking the lac genes?", ["repressor", "the repressor", "lac repressor", "a repressor"]),
      Q("You put acetyl groups on some histones. Does the DNA there get looser or tighter?", ["looser", "loose", "it gets looser"])],
    34: [M(() => { const n = int(3, 7); return Q("You start with 1 piece of DNA and run " + n + " cycles of PCR. How many copies do you have? (a number)", String(Math.pow(2, n))); }),
      Q("You run some DNA on a gel. Which pieces go the farthest, the short ones or the long ones?", ["short", "short ones", "the short ones"]),
      Q("You've cut two pieces of DNA with the same enzyme, and their ends stuck together. Which enzyme seals them for good?", ["ligase", "dna ligase"])],
    35: [M(() => { const n = one([100, 200, 1000, 2000]); return Q("You test " + n.toLocaleString("en-US") + " letters that have nothing to do with a disease. About how many will get p < 0.05, just by luck? (a number)", String(n / 20)); }),
      Q("A piece of DNA is almost the same in fish, mice and people. What do we call DNA like that?", ["conserved", "highly conserved"]),
      Q("You have an A at one spot, and your friend has a G. What do we call a one-letter difference like that?", ["snp", "a snp", "single nucleotide polymorphism"])]
  };
  const ALL = Object.keys(CARDS).map(Number).sort((a, b) => a - b), GAPS = [[1, 0], [1, 1], [2, 2], [4, 0], [8, 1], [16, 2]];
  const low = c => [].concat(c.a).map(x => String(x).toLowerCase());
  function cards(num, own) {
    const before = ALL.filter(n => n < num), used = new Set((own || []).flatMap(c => c.set ? c.set.filter(x => !x.make) : c.make ? [] : [c]).map(c => low(c)[0])), taken = new Set(), out = [];
    GAPS.forEach(([gap, first]) => {
      const n = before[before.length - gap]; if (!n) return;
      for (let j = 0; j < 3; j++) {
        const k = (first + j) % 3, c = CARDS[n][k], id = n + "." + k; if (taken.has(id) || (!c.make && low(c).some(a => used.has(a)))) continue;
        taken.add(id); if (!c.make) used.add(low(c)[0]);
        out.push(Object.assign({}, c, { from: n, need: 1 })); return;
      }
    });
    return out;
  }
  return { cards, CARDS };
})();
