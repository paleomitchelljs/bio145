/* Lesson 1, Stage B: what gets built at each level of life, for the kit's `build` stage. Every picture is an inline svg,
   100 by 76: BioCartoon icons where there is one, the rest drawn to match. No explanations here on purpose: the pictures
   are things that come back later in the course.
   A recipe lists the pieces it uses up. `pre` is a name that doesn't give away the level, shown until the level is named. */
const Levels = (function () {
  const N = "#12496b", B = "#b9d8ea", D = "#64a5cf", BR = "#8a6a4a", GR = "#7fb069", DG = "#3e6b22";
  const wrap = s => '<svg viewBox="0 0 100 76" aria-hidden="true" fill="none" stroke="' + N + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' + s + "</svg>";
  const ico = (n, x, y, w, h) => '<image href="../../lectures/img/bc/' + n + '.svg" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>';
  const at = (x, y, k, s) => '<g transform="translate(' + x + " " + y + ") scale(" + k + ')">' + s + "</g>";
  const atom = (l, c, ink) => [[30, 24], [70, 24], [50, 54]].map(p => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="17" fill="' + c + '" stroke="#4a4a4a"/><text x="' + p[0] + '" y="' + (p[1] + 6) + '" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="17" fill="' + ink + '" stroke="none">' + l + "</text>").join("");
  const leaves = '<path d="M50 74V12" stroke="' + DG + '" stroke-width="3"/>' + [[50, 60, 1], [50, 48, -1], [50, 36, 1], [50, 24, -1]].map(p => '<path d="M' + p[0] + " " + p[1] + "c" + 10 * p[2] + " -16 " + 28 * p[2] + " -16 " + 34 * p[2] + " -10c" + -6 * p[2] + " 12 " + -22 * p[2] + " 16 " + -34 * p[2] + ' 10z" fill="' + GR + '" stroke="' + DG + '"/>').join("");
  const ground = '<path d="M2 68H98" stroke="' + BR + '" stroke-width="3"/>';
  const forest = ico("tree", 0, 4, 46, 62) + ico("tree", 54, 0, 48, 66) + ico("mouse", 34, 48, 24, 19) + ico("mushroom", 82, 50, 17, 17) + ico("mushroom", 20, 54, 13, 13) + ground;
  const A = {
    C: atom("C", "#4a4a4a", "#fff"), H: atom("H", "#fff", "#1d1d1b"), O: atom("O", "#c8483a", "#fff"), N: atom("N", "#3a63b0", "#fff"), P: atom("P", "#e08a2c", "#fff"),
    glucose: '<path d="M34 14H62L80 38 66 62H32L18 38Z" fill="' + B + '"/><path d="M34 14L24 2M80 38h14M66 62l7 11M32 62l-7 11M18 38H5"/><circle cx="62" cy="14" r="9" fill="#c8483a" stroke="none"/><text x="62" y="19" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="13" fill="#fff" stroke="none">O</text>',
    lipid: [26, 50, 74].map(x => '<path d="M' + (x - 5) + " 24c-4 10 4 16 0 26s2 14 0 22M" + (x + 5) + ' 24c4 10-4 16 0 26s-2 14 0 22" stroke="#d9a02c" stroke-width="3"/><circle cx="' + x + '" cy="15" r="11" fill="' + D + '"/>').join(""),
    protein: ico("protein", 12, 2, 76, 72), nucleic: ico("dna", 20, 0, 60, 76),
    ribosome: ico("ribosome", 12, 2, 76, 72), mito: ico("mitochondrion", 3, 6, 94, 64), chloro: ico("chloroplast", 3, 6, 94, 64),
    nucleus: '<circle cx="50" cy="38" r="34" fill="' + B + '"/><circle cx="50" cy="38" r="29" stroke-dasharray="14 5"/><circle cx="60" cy="46" r="9" fill="' + D + '"/><path d="M32 30c6-8 10 6 16-2s8 4 12-2M30 44c5 6 9-4 14 4" stroke="#b23a48"/>',
    heartcell: ico("cardiomyocyte", 2, 10, 96, 56), neuron: ico("neuron", 2, 6, 96, 64), leafcell: ico("plant-cell", 4, 3, 92, 70),
    heartmuscle: [0, 1, 2].map(i => ico("cardiomyocyte", i % 2 ? 24 : 0, 1 + i * 24, 76, 27)).join(""), nerve: ico("nervous-tissue", 4, 2, 92, 72),
    leaftissue: [[2, 2], [51, 2], [2, 39], [51, 39]].map(p => ico("plant-cell", p[0], p[1], 47, 35)).join(""), lining: ico("simple-columnar-epithelium", 4, 2, 92, 72),
    veins: '<g stroke="' + DG + '" stroke-width="3"><path d="M50 74V4" stroke-width="5"/><path d="M50 60L18 40M50 60L82 40M50 42L22 22M50 42L78 22M50 24L32 8M50 24L68 8"/></g>',
    heart: ico("human-heart", 14, 1, 72, 74), leaf: ico("leaf", 14, 1, 72, 74), vessels: ico("artery", 14, 1, 72, 74),
    stem: '<path d="M44 74V4h12v70z" fill="' + GR + '" stroke="' + DG + '"/><path d="M44 52L24 38M56 36L78 22M44 26L28 14" stroke="' + DG + '" stroke-width="4"/>',
    circ: '<g stroke-width="4"><path d="M44 20C30-2 6 8 8 34s18 38 36 24" stroke="#b23a48"/><path d="M56 20C70-2 94 8 92 34S74 72 56 58" stroke="#2f6b8f"/></g>' + ico("human-heart", 32, 14, 36, 46),
    shoot: leaves, digest: ico("small-intestine", 8, 1, 84, 74), nerves: ico("human-brain", 26, 0, 48, 36) + '<path d="M50 34V74M50 44L28 58M50 44L72 58M50 58L36 73M50 58L64 73"/>',
    roots: '<path d="M4 12H96" stroke="' + BR + '" stroke-width="3"/><g stroke="' + BR + '" stroke-width="4"><path d="M50 2V72M50 22C38 28 26 32 16 48M50 22C62 28 74 32 84 48M50 42C42 48 36 56 34 68M50 42C58 48 64 56 66 68"/></g>',
    mouse: ico("mouse", 4, 1, 92, 74), oak: ico("tree", 10, 0, 80, 76), mushroom: ico("mushroom", 14, 1, 72, 74),
    mice: [[2, 4], [52, 0], [26, 24], [0, 46], [54, 44]].map(p => ico("mouse", p[0], p[1], 44, 32)).join(""),
    oaks: [[0, 0], [34, 2], [66, 0], [16, 30], [50, 32]].map(p => ico("tree", p[0], p[1], 36, 44)).join(""),
    shrooms: [[2, 2], [38, 0], [70, 6], [18, 38], [56, 38]].map(p => ico("mushroom", p[0], p[1], 32, 36)).join(""),
    forest,
    sunlight: ico("sun", 14, 1, 72, 74),
    water: '<path d="M50 4C64 26 74 36 74 50a24 24 0 0 1-48 0C26 36 36 26 50 4Z" fill="' + D + '"/>',
    soil: '<path d="M4 26c14-8 26 4 40-2s34-4 52 0v48H4z" fill="' + BR + '" stroke="#4b3a2c"/><g fill="#4b3a2c" stroke="none"><circle cx="22" cy="42" r="3"/><circle cx="46" cy="54" r="4"/><circle cx="70" cy="40" r="3"/><circle cx="82" cy="60" r="3"/><circle cx="30" cy="62" r="2"/></g>',
    ecosystem: ico("sun", 36, 0, 24, 24) + at(4, 10, .92, forest) + '<path d="M2 73H98" stroke="' + BR + '" stroke-width="6"/><path d="M28 72c8-4 22-4 30 0" stroke="' + D + '" stroke-width="6"/>',
    ocean: '<rect x="2" y="16" width="96" height="58" fill="' + B + '" stroke="none"/><path d="M2 16c8-7 16-7 24 0s16 7 24 0 16-7 24 0 16 7 24 0"/>' + ico("humpback-whale", 8, 22, 62, 30) + ico("salmon", 58, 54, 36, 14),
    desert: '<path d="M2 62c20-14 34-4 50-8s30-8 46 2v18H2z" fill="#e6cf9a" stroke="#a88a4a"/>' + ico("cactus", 34, 6, 46, 52) + ico("sun", 2, 0, 26, 26),
    grassland: '<path d="M2 66H98" stroke="' + BR + '" stroke-width="3"/><g stroke="' + DG + '">' + Array.from({ length: 19 }, (_, i) => '<path d="M' + (6 + i * 5) + " 66q" + (i % 2 ? 4 : -4) + " -12 " + (i % 3 - 1) * 5 + " -" + (18 + i * 7 % 10) + '"/>').join("") + "</g>" + ico("giraffe", 34, 2, 34, 62),
    earth: '<circle cx="50" cy="38" r="35" fill="' + D + '"/><g fill="' + GR + '" stroke="' + DG + '" stroke-width="1.4"><path d="M28 14c10-4 18 0 18 6s-8 6-8 12-8 4-12-2-6-10 2-16zM38 40c8-2 12 4 10 12s-8 14-10 14-4-10-6-14 0-10 6-12zM60 18c8-4 18 4 21 12s-4 8-8 8 2 14-4 20-8-6-8-12-8-6-8-14 2-12 7-14z"/></g>'
  };
  const pic = Object.fromEntries(Object.entries(A).map(([k, s]) => [k, wrap(s)]));
  const p = (id, n, use, pre) => ({ id, n, use: use ? use.split(" ") : null, pre: pre || n });
  /* bottom to top. have: pieces in the box that the student didn't make. make: what can be built out of this box */
  const list = [
    { name: "Atoms", have: [p("C", "carbon"), p("H", "hydrogen"), p("O", "oxygen"), p("N", "nitrogen"), p("P", "phosphorus")],
      make: [p("glucose", "glucose", "C H H O"), p("lipid", "lipids", "C C H H H O"), p("protein", "protein", "C H O N"), p("nucleic", "nucleic acid", "C H O N P")] },
    { name: "Molecules", make: [p("ribosome", "ribosome", "nucleic protein"), p("nucleus", "nucleus", "nucleic nucleic protein lipid"), p("mito", "mitochondrion", "lipid lipid protein nucleic"), p("chloro", "chloroplast", "lipid protein nucleic glucose")] },
    { name: "Organelles", make: [p("heartcell", "heart muscle cell", "nucleus ribosome mito mito", "a tiny piece of a heart"), p("neuron", "neuron", "nucleus ribosome ribosome mito", "a tiny piece of a brain"), p("leafcell", "leaf cell", "nucleus ribosome mito chloro", "a tiny piece of a leaf")] },
    { name: "Cells", make: [p("heartmuscle", "heart muscle", "heartcell heartcell heartcell"), p("nerve", "nervous tissue", "neuron neuron neuron", "neurons, wired together"), p("leaftissue", "leaf tissue", "leafcell leafcell leafcell", "the green part of a leaf")] },
    { name: "Tissues", have: [p("lining", "lining"), p("veins", "leaf veins")], make: [p("heart", "heart", "heartmuscle heartmuscle nerve lining"), p("leaf", "leaf", "leaftissue leaftissue veins")] },
    { name: "Organs", have: [p("vessels", "blood vessel"), p("stem", "stem")], make: [p("circ", "circulatory system", "heart vessels vessels", "what moves blood around"), p("shoot", "shoot system", "leaf leaf stem", "leaves on a stem")] },
    { name: "Organ systems", have: [p("digest", "digestive system"), p("nerves", "nervous system"), p("roots", "root system")], make: [p("mouse", "mouse", "circ digest nerves"), p("oak", "oak", "shoot roots")] },
    { name: "Organisms", have: [p("mushroom", "mushroom")], make: [p("mice", "all the mice in a forest", "mouse mouse mouse"), p("oaks", "all the oaks in a forest", "oak oak oak"), p("shrooms", "all of one kind of mushroom in a forest", "mushroom mushroom mushroom")] },
    { name: "Populations", make: [p("forest", "everything alive in a forest", "mice oaks shrooms")] },
    { name: "Communities", also: "Not alive", have: [p("sunlight", "sunlight"), p("water", "water"), p("soil", "soil")], make: [p("ecosystem", "forest", "forest sunlight water soil", "a forest, plus what it lives in")] },
    { name: "Ecosystems", have: [p("ocean", "ocean"), p("desert", "desert"), p("grassland", "grassland")], make: [p("earth", "everywhere on Earth that has life", "ecosystem ocean desert grassland")] },
    { name: "Biosphere" }
  ];
  return { pic, list };
})();
