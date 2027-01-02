/* BIO 145 lesson kit: builds a whole lesson from a config, so the drafted lessons share one set of engines.
   Every lesson is some manipulation stages, then a typed drill last (the completion code is earned there).

     Kit.run({ id: "b145_lesson3", num: 3, stages: [
       { type: "sort",  title, tip, voice: ["draft bullet", ...], bins: ["a","b"], items: [["text", 0], ["text", "b"]] },
       { type: "order", title, voice, items: ["first", "second", ...] },                 correct order; shown shuffled
       { type: "pick",  title, voice, qs: [ { q, ok: "right", no: ["wrong", ...], why, draw?, after?, w?, h? } | { make: () => qobj } ] },
                        after: a drawing shown once the question is answered right (predict, then see)
       { type: "sim",   title, voice, w, h, controls: [ {id,label,min,max,step,val,fmt?} | {id,label,type:"check",val} |
                        {id,label,type:"select",opts:[[value,label],...],val} ], draw(ctx,w,h,S), readout?(S) -> html,
                        goals: [ {text, test(S) -> bool} ] },
       { type: "classify", title, voice, bins: ["a","b"], items: [["text", 0], { q: "html", draw, w, h, bin: 1 }, ...] }
                        or make: () => ({ q, draw?, w?, h?, bin }), n: how many to place right; ratio: true shows the counts relative to the smallest,
                        a number (4, 16) scales them to that total. rest: 300 (with make) puts up a button after the n by hand that
                        sorts that many more at once, so the student sees the counts settle without placing them all; make(true) is
                        asked for those. fresh: true starts the counts over for them (when the first n were picked, not random).
                        field: { w, h, draw(ctx, w, h, list, total) } draws everything sorted so far; Kit.grid and Kit.settle help
       { type: "lab", title, voice, w, h, setup: [controls as in a sim; a select option may carry a third value, the step it appears at],
                        go: "button text", ms (a number, or S -> number), run(S) -> result r, draw(ctx,w,h,S,r,t) (r null before a run; t 0 to 1 while it plays),
                        cols: [ [heading, (S,r) -> html], ... ], steps: [ { say?, claims: [ { text, test(S,r) -> true | "why not", done? } ] },
                        { q, ok, no, why, needs?(rows) -> bool, wait? }, ... ] }
                        the student sets up a run, runs it, and each run becomes a row in the notebook. A claim is backed by
                        picking a row; a question can wait until the notebook holds what it takes to answer it. Steps go in order
       { type: "build", title, voice, art: { id: svg }, levels: [ { name, have: [piece], also?, make: [piece] }, ..., { name } ] }
                        bottom level first (assets/levels.js). Drag pieces from the box to the bench; when the bench holds a recipe
                        (piece.use, a list of ids) the thing gets made. When a level's things are all made, the student names the
                        level, and they become the next box. `have` pieces come ready-made; `also` heads them as a group of their own.
                        One bit per level named
       { type: "drill", title, voice, cards: [...], bank: [...] }                         cards as in drill.js; Kit.run adds the
                                                                                         review cards from review.js at the end
     ] });
   voice: one string or an array of them, each a paragraph.
   A classify item written as an object may carry `art`: html (an inline svg) drawn above its text, and `why`: a line shown
   once it is placed, right or wrong.
   Any stage may carry `solved`: a sentence shown in its solved banner once it is beaten (the finding, held back until then).

   Pictures (BioCartoon icons in lectures/img/bc/, listed by lectures/shared/bc.js, which the page loads before kit.js):
     pics: { "Rough ER": "rough-er", ... }   on the lesson or a stage: any bin, tile, ordered step or classify card whose
                                             text is exactly a key shows that icon beside it (stage map wins)
     pic: "name" or ["a", "b"]               on a stage: a strip of pictures under the voice; on a pick question or a
                                             classify card object: a picture above its text
     Kit.ico(ctx, name, x, y, w, h)           draws an icon on a canvas (a sim's draw, a card's draw); repaints when it loads

   Scoring: one first-try bit per sorted item / ordered slot / pick question / classified card / drill card / lab claim or
   question; a sim goal scores when first met.
   Instructor bypass and Study Mode come from stage.js as in the other lessons. */
const Kit = (function () {
  const LET = "ABCDEFGHIJKL";
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const dot = s => /[.?!]$/.test(s) ? s : s + ".";
  const tipH = (t, tip) => tip ? '<span class="info" tabindex="0">' + t + '<span class="tip"><span>' + tip + "</span></span></span>" : t;
  const BC = "../../lectures/img/bc/", bcf = n => { const m = window.Deck && window.Deck.bc && window.Deck.bc[n]; return m ? BC + m.f : null; };
  const icoH = (n, cls) => { const f = bcf(n); return f ? '<img class="' + (cls || "kit-ico") + '" src="' + f + '" alt="" draggable="false">' : ""; };
  const DRILL_VOICE = num => ["For this last part, you'll type the answer to each card. When you get a card right twice in a row, it's done. If you miss one, it will come back a few cards later. The word bank shows you how everything is spelled.",
    "If you don't know a word, look it up in your reading or take a guess. If you're wrong, you'll see the answer."].concat(num > 1 ? ["There are also a few cards from earlier lessons. You only have to get those right once."] : []);
  let LESSON_PICS = {};
  const picOf = (st, t) => (st.pics && st.pics[t]) || LESSON_PICS[t] || null;
  const withPic = (st, t, html) => { const n = picOf(st, t); return (n ? icoH(n) : "") + html; };
  /* kit drawings are laid out for one width, so a narrow window shrinks them whole (hiDPI's data-min) */
  function fitCanvas(cv) { cv.dataset.min = cv.dataset.w || cv.getAttribute("width"); return hiDPI(cv); }
  /* icons drawn on canvases: cached images; when one finishes loading, everything repaints */
  const IMG = {};
  function ico(ctx, n, x, y, w, h) {
    const f = bcf(n); if (!f) return;
    let im = IMG[n];
    if (!im) { im = IMG[n] = new Image(); im.onload = () => window.dispatchEvent(new Event("resize")); im.src = f; }
    if (!im.complete || !im.naturalWidth) return;
    const r = Math.min(w / im.naturalWidth, h / im.naturalHeight), dw = im.naturalWidth * r, dh = im.naturalHeight * r;
    ctx.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }


  /* one stage's section markup. prev/next are the neighboring stages' visible labels (null at the ends) */
  function sectionHtml(st, prev, next, num) {
    const lab = st.label || st.k;
    return '<section class="stage stage-locked" id="stage' + st.k + '"><h2 class="stage-h">' + lab + "</h2>" +
      '<div class="lock-banner">' + (prev ? "Finish Stage " + prev + " to unlock this section." : "Enter your name above to start.") + "</div>" +
      '<div class="panel stage-intro"><div class="voice">' + [].concat(st.voice || (st.type === "drill" ? DRILL_VOICE(num) : [])).map(v => "<p>" + v + "</p>").join("") + "</div>" +
      (st.pic ? '<div class="kit-pics">' + [].concat(st.pic).map(n => icoH(n, "kit-pic")).join("") + "</div>" : "") + "</div>" +
      '<div class="stage-body grid"><div class="col"><div class="panel"><h3>' + tipH(st.title || "", st.tip) + '</h3><div id="' + st.k + '_main"></div></div></div>' +
      '<div class="col">' + (st.type === "drill" ? '<div class="panel"><h3>Word bank</h3><div id="' + st.k + '_bank"></div></div>' : "") +
      (st.type === "build" ? '<div class="panel"><h3>What you\'ve built</h3><div class="kit-stack" id="' + st.k + '_stack"></div></div>' : "") +
      (st.type === "lab" ? '<div class="panel"><h3>' + tipH(st.askTitle || "What do your results show?", st.askTip) + '</h3><div id="' + st.k + '_ask"></div></div>' : "") +
      '<div class="panel"><h3>To finish</h3><ul class="tasks" id="tasks' + st.k + '"></ul><div class="solved-banner" id="solved' + st.k + '">' +
      (st.solved ? st.solved + " " : "") + (next ? "Stage " + next + " is open." : "Lesson " + num + " is done.") + "</div></div></div></div></section>";
  }

  const T = {};
    const task = (st, id, text) => $("tasks" + st.k).insertAdjacentHTML("beforeend", '<li data-task="' + id + '">' + text + ' <span class="hint" id="' + st.k + "_" + id + '_now"></span></li>');

    /* ---------- sort: drag cards into bins ---------- */
    T.sort = function (st) {
      const items = st.items.map(([t, b]) => ({ t, b: typeof b === "number" ? b : st.bins.indexOf(b) }));
      items.forEach(it => { if (it.b < 0) throw new Error("bad bin for " + it.t); });
      st.bits = items.length;
      const m = $(st.k + "_main"), seen = new Set();
      m.innerHTML = '<div class="tiles kit-tray" id="' + st.k + '_tray"></div><div class="kit-bins">' +
        st.bins.map((b, i) => '<div class="kit-bin"><div class="kit-binh">' + withPic(st, b, b) + '</div><div class="tiles" data-bin="' + i + '"></div></div>').join("") +
        '</div><div class="buttons"><button class="accent" id="' + st.k + '_chk">Check</button></div><div class="verdict" id="' + st.k + '_v"></div>';
      const tray = $(st.k + "_tray");
      shuffle(items.map((it, i) => i)).forEach(i => { const d = document.createElement("div"); d.className = "tile"; d.dataset.i = i; d.innerHTML = withPic(st, items[i].t, esc(items[i].t)); tray.appendChild(d); });
      Tiles.wire($("stage" + st.k), () => Lesson.bump(st.k));
      task(st, "m", "Every card in the right place");
      $(st.k + "_chk").onclick = () => {
        if (tray.children.length) { $(st.k + "_v").innerHTML = '<span class="off">Place every card first.</span>'; return; }
        let right = 0;
        m.querySelectorAll(".kit-bin .tile").forEach(t => {
          const i = +t.dataset.i, ok = +t.parentElement.dataset.bin === items[i].b;
          t.classList.toggle("right", ok); t.classList.toggle("wrong", !ok); if (ok) right++;
          if (!seen.has(i)) { seen.add(i); Lesson.record(st.off + i, ok); }
        });
        Lesson.tick(st.k, "m", right === items.length, right + " of " + items.length);
        $(st.k + "_v").innerHTML = right === items.length ? '<span class="ok">✓ All placed correctly.</span>' : '<span class="off">✗ ' + (items.length - right) + " in the wrong place</span> (red). Move them and check again.";
        if (right === items.length) Lesson.finish(st.k);
      };
      st.reveal = () => Lesson.tick(st.k, "m", true, "done");
    };

    /* ---------- order: drag steps into numbered slots ---------- */
    /* ---------- classify: one card at a time, dragged (or clicked) into a bin; after evo lesson 17, Stage D ----------
       A fixed list: every card must go in right once; a miss is recorded, shown, and the card comes back at the end.
       Generated cards (make): place n right; the first n cards shown are the scored ones. Each bin counts the cards that
       belong in it as they are placed, so where the cards are offspring or cells the counts are the data. */
    T.classify = function (st) {
      const fixed = !st.make, items = fixed ? st.items.map(it => Array.isArray(it) ? { q: esc(it[0]), pic: it[2] || picOf(st, it[0]), bin: typeof it[1] === "number" ? it[1] : st.bins.indexOf(it[1]) } : Object.assign({}, it, { bin: typeof it.bin === "number" ? it.bin : st.bins.indexOf(it.bin) })) : null;
      if (fixed) items.forEach(it => { if (it.bin < 0) throw new Error("bad bin in classify " + st.k); });
      const n = fixed ? items.length : st.n || 20; st.bits = n;
      const m = $(st.k + "_main"), counts = st.bins.map(() => 0);
      let queue = fixed ? shuffle(items.map((_, i) => i)) : [], cur = null, shown = 0, right = 0, done = false, resting = false, hand = null, pile = []; const dots = [], tried = new Set();
      m.innerHTML = '<div class="kit-cwrap"><div class="kit-card" id="' + st.k + '_card"></div></div>' + (st.field ? '<div class="kit-field" id="' + st.k + '_field" hidden><canvas width="' + st.field.w + '" height="' + st.field.h + '"></canvas></div>' : "") + '<div class="kit-dots" id="' + st.k + '_dots"></div>' +
        '<div class="kit-cbins">' + st.bins.map((b, i) => '<div class="kit-cbin" role="button" tabindex="0" data-bin="' + i + '">' + (picOf(st, b) ? icoH(picOf(st, b), "kit-binpic") : "") + '<div class="kit-binh">' + b + '</div><div class="kit-cnt">0</div></div>').join("") + "</div>" +
        '<div class="kit-ratio" id="' + st.k + '_ratio"></div><div class="verdict" id="' + st.k + '_v"></div>';
      task(st, "m", fixed ? "Place every card right" : "Place " + n + " right");
      if (st.rest) task(st, "r", "Then sort " + st.rest + " more at once");
      const card = $(st.k + "_card"), binEls = [...m.querySelectorAll(".kit-cbin")];
      const sum = a => a.reduce((x, y) => x + y, 0);
      function ratio(c) {
        const tot = sum(c), nz = c.filter(x => x > 0), lo = nz.length ? Math.min(...nz) : 0;
        return !tot ? "" : c.join(" : ") + " &nbsp;≈&nbsp; " + (typeof st.ratio === "number" ? c.map(x => (x / tot * st.ratio).toFixed(1)).join(" : ") + " out of " + st.ratio : c.map(x => (x / lo).toFixed(1)).join(" : "));
      }
      function paintCounts() {
        binEls.forEach((el, i) => el.querySelector(".kit-cnt").textContent = counts[i]);
        if (st.ratio) $(st.k + "_ratio").innerHTML = hand ? "<div>your " + sum(hand) + " by hand: " + ratio(hand) + "</div>" + (pile.length > (st.fresh ? 0 : sum(hand)) ? "<div>" + (st.fresh ? "the next " : "all ") + sum(counts) + ": " + ratio(counts) + "</div>" : "") : sum(counts) ? "counts " + ratio(counts) : "";
        $(st.k + "_dots").innerHTML = dots.map(d => '<span class="' + (d ? "r" : "w") + '"></span>').join("") + (done ? "" : '<span class="cur"></span>');
      }
      function next() {
        if (done) return;
        if (fixed) { if (!queue.length) { finish(); return; } cur = { i: queue.shift() }; Object.assign(cur, items[cur.i]); }
        else { cur = Object.assign({ i: shown }, st.make()); }
        card.innerHTML = (cur.art ? '<div class="kit-art">' + cur.art + "</div>" : "") + (cur.pic ? icoH(cur.pic, "kit-cardpic") : "") + '<div class="kit-cq">' + (cur.q || "") + "</div>";
        if (cur.draw) { const c = document.createElement("canvas"); c.width = cur.w || 300; c.height = cur.h || 140; card.appendChild(c); const g = fitCanvas(c); cur.draw(g.ctx, g.w, g.h); }
        card.classList.remove("gone"); paintCounts();
      }
      function field() { const f = $(st.k + "_field"); if (!f || f.hidden) return; const g = fitCanvas(f.firstChild); st.field.draw(g.ctx, g.w, g.h, pile, st.rest + (st.fresh ? 0 : sum(hand))); }
      function finish() { done = true; card.innerHTML = '<div class="kit-cq"><b>Done.</b></div>'; card.classList.add("gone"); paintCounts(); Lesson.tick(st.k, "m", true, fixed ? items.length + " of " + items.length : right + " of " + n); Lesson.finish(st.k); }
      /* the n by hand are done: the rest go in all at once, with the counts running, so the ratio can be watched settling */
      function auto() { const it = st.make(true); counts[it.bin]++; pile.push(it); }
      function startRest() { if (st.fresh) { counts.fill(0); pile = []; } if (st.field) { card.parentElement.hidden = true; $(st.k + "_field").hidden = false; $(st.k + "_dots").hidden = true; } $(st.k + "_v").textContent = ""; }
      function offer() {
        resting = true; hand = counts.slice(); card.classList.add("gone"); paintCounts(); Lesson.tick(st.k, "m", true, right + " of " + n);
        card.innerHTML = '<div class="kit-cq">You placed ' + n + " by hand.</div>" + '<div class="buttons"><button class="accent" id="' + st.k + '_auto">Sort ' + st.rest + " more</button></div>";
        $(st.k + "_auto").onclick = e => {
          e.target.disabled = true; Lesson.bump(st.k); let left = st.rest; startRest();
          const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches, step = calm ? left : Math.ceil(left / 60);
          (function go() {
            for (let i = 0; i < step && left > 0; i++, left--) auto();
            paintCounts(); field(); if (left > 0) { setTimeout(go, 60); return; }
            Lesson.tick(st.k, "r", true, "done"); finish();
          })();
        };
      }
      function place(b) {
        if (done || !cur || resting) return;
        const ok = b === cur.bin; Lesson.bump(st.k);
        const key = fixed ? cur.i : shown;
        if (!tried.has(key) && key < n) { tried.add(key); Lesson.record(st.off + key, ok); }
        dots.push(ok); if (ok || !fixed) counts[cur.bin]++; if (!fixed) pile.push(cur);
        if (ok) right++; else if (fixed) queue.push(cur.i);
        $(st.k + "_v").innerHTML = ok ? '<span class="ok">✓ Correct.</span> ' + (cur.why || "") : '<span class="off">✗ Incorrect.</span> It goes in <b>' + st.bins[cur.bin] + "</b>" + (fixed ? "; it will come back. " : ". ") + (cur.why || "");
        const fb = binEls[cur.bin]; fb.classList.add("flash"); setTimeout(() => fb.classList.remove("flash"), 450);
        shown++;
        Lesson.tick(st.k, "m", false, right + " of " + n);
        if (!fixed && right >= n) { if (st.rest) offer(); else finish(); return; }
        if (fixed && !queue.length) { finish(); return; }
        next();
      }
      m.querySelector(".kit-cbins").addEventListener("click", e => { const b = e.target.closest(".kit-cbin"); if (b) place(+b.dataset.bin); });
      /* Enter or Space on a bin, or the bin's number while any of them has the focus */
      m.querySelector(".kit-cbins").addEventListener("keydown", e => {
        const b = e.target.closest(".kit-cbin"), d = +e.key; if (!b) return;
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); place(+b.dataset.bin); } else if (d >= 1 && d <= st.bins.length) place(d - 1);
      });
      let ghost = null, over = -1;
      card.addEventListener("pointerdown", e => {
        if (done || resting || ghost) return; e.preventDefault();
        ghost = card.cloneNode(true); ghost.removeAttribute("id"); ghost.classList.add("kit-ghost"); Object.assign(ghost.style, { position: "fixed", pointerEvents: "none", zIndex: 60, width: card.offsetWidth + "px", left: e.clientX - card.offsetWidth / 2 + "px", top: e.clientY - 20 + "px" });
        const cv = card.querySelector("canvas"), gcv = ghost.querySelector("canvas"); if (cv && gcv) { gcv.getContext("2d").drawImage(cv, 0, 0); }
        document.body.appendChild(ghost); card.classList.add("lift");
      });
      window.addEventListener("pointermove", e => {
        if (!ghost) return; ghost.style.left = e.clientX - ghost.offsetWidth / 2 + "px"; ghost.style.top = e.clientY - 20 + "px";
        const u = document.elementFromPoint(e.clientX, e.clientY), b = u && u.closest(".kit-cbin"); over = b && m.contains(b) ? +b.dataset.bin : -1;
        binEls.forEach((el, i) => el.classList.toggle("over", i === over));
      });
      const letGo = ok => { if (!ghost) return; ghost.remove(); ghost = null; card.classList.remove("lift"); binEls.forEach(el => el.classList.remove("over")); const b = over; over = -1; if (ok && b >= 0) place(b); };
      window.addEventListener("pointerup", () => letGo(true)); window.addEventListener("pointercancel", () => letGo(false));
      st.start = () => { if (!cur && !done) next(); };
      if (st.field) st.paint = field;
      st.reveal = () => {
        if (!done) { done = true; card.innerHTML = '<div class="kit-cq"><b>Done.</b></div>'; if (st.rest) { for (let i = 0; i < n; i++) { const it = st.make(); counts[it.bin]++; pile.push(it); } hand = counts.slice(); startRest(); for (let i = 0; i < st.rest; i++) auto(); paintCounts(); field(); } }
        Lesson.tick(st.k, "m", true, "done"); if (st.rest) Lesson.tick(st.k, "r", true, "done");
      };
    };

    T.order = function (st) {
      const n = st.items.length; st.bits = n;
      const m = $(st.k + "_main"), seen = new Set();
      m.innerHTML = '<div class="tiles kit-tray" id="' + st.k + '_tray"></div><div class="kit-slots">' +
        st.items.map((_, i) => '<div class="slot" data-pos="' + i + '"><b>' + (i + 1) + "</b></div>").join("") +
        '</div><p class="tap-note">Drag each step into place, or tap it and then tap where it goes.</p><div class="buttons"><button class="accent" id="' + st.k + '_chk">Check</button></div><div class="verdict" id="' + st.k + '_v"></div>';
      const tray = $(st.k + "_tray");
      shuffle(st.items.map((_, i) => i)).forEach(i => { const d = document.createElement("div"); d.className = "tile"; d.dataset.i = i; d.innerHTML = withPic(st, st.items[i], esc(st.items[i])); tray.appendChild(d); });
      Tiles.wire($("stage" + st.k), () => Lesson.bump(st.k));
      task(st, "m", "Every step in order");
      $(st.k + "_chk").onclick = () => {
        const slots = [...m.querySelectorAll(".slot")];
        if (slots.some(s => !s.querySelector(".tile"))) { $(st.k + "_v").innerHTML = '<span class="off">Fill every slot first.</span>'; return; }
        let right = 0;
        slots.forEach((s, p) => {
          const t = s.querySelector(".tile"), ok = +t.dataset.i === p; t.classList.toggle("right", ok); t.classList.toggle("wrong", !ok); if (ok) right++;
          if (!seen.has(p)) { seen.add(p); Lesson.record(st.off + p, ok); }
        });
        Lesson.tick(st.k, "m", right === n, right + " of " + n);
        $(st.k + "_v").innerHTML = right === n ? '<span class="ok">✓ In order.</span>' : '<span class="off">✗ ' + (n - right) + " out of place</span> (red). Swap and check again.";
        if (right === n) Lesson.finish(st.k);
      };
      st.reveal = () => Lesson.tick(st.k, "m", true, "done");
    };

    /* ---------- pick: one question at a time ---------- */
    T.pick = function (st) {
      const n = st.qs.length; st.bits = n; let qi = 0, missed = false, answered = 0;
      const m = $(st.k + "_main");
      m.innerHTML = '<div class="kit-q" id="' + st.k + '_q"></div><div class="kit-cv" id="' + st.k + '_cv"></div><div class="kit-opts" id="' + st.k + '_o"></div><div class="verdict" id="' + st.k + '_v"></div><div class="buttons"><button class="ghost" id="' + st.k + '_nx" hidden>Next</button></div>';
      task(st, "m", "Answer every question");
      let cur = null;
      function show() {
        const q = st.qs[qi]; cur = q.make ? q.make() : q; missed = false;
        $(st.k + "_q").innerHTML = (cur.pic ? '<div class="kit-qpics">' + [].concat(cur.pic).map(p => icoH(p, "kit-qpic")).join("") + "</div>" : "") + '<span class="kit-n">' + (qi + 1) + " of " + n + "</span> " + cur.q;
        const cv = $(st.k + "_cv"); cv.innerHTML = "";
        if (cur.draw) { const c = document.createElement("canvas"); c.width = cur.w || 380; c.height = cur.h || 150; cv.appendChild(c); const g = fitCanvas(c); cur.draw(g.ctx, g.w, g.h); }
        $(st.k + "_o").innerHTML = shuffle([cur.ok].concat(cur.no)).map(o => '<button data-o="' + esc(o).replace(/"/g, "&quot;") + '">' + esc(o) + "</button>").join("");
        $(st.k + "_v").textContent = ""; $(st.k + "_nx").hidden = true;
      }
      $(st.k + "_o").onclick = e => {
        const b = e.target.closest("button"); if (!b || b.disabled || $(st.k + "_nx").hidden === false) return;
        const ok = b.dataset.o === cur.ok; Lesson.bump(st.k);
        if (!missed) Lesson.record(st.off + qi, ok);
        if (!ok) { missed = true; b.classList.add("wrong"); b.disabled = true; $(st.k + "_v").innerHTML = '<span class="off">✗ Not that one.</span> Try again.'; return; }
        b.classList.add("right"); answered++;
        if (cur.after) { const cv = $(st.k + "_cv"); cv.innerHTML = ""; const c = document.createElement("canvas"); c.width = cur.w || 380; c.height = cur.h || 150; cv.appendChild(c); const g = fitCanvas(c); cur.after(g.ctx, g.w, g.h); }
        $(st.k + "_o").querySelectorAll("button").forEach(x => x.disabled = true);
        $(st.k + "_v").innerHTML = '<span class="ok">✓ ' + dot(esc(cur.ok)) + "</span> " + (cur.why || "");
        Lesson.tick(st.k, "m", answered === n, answered + " of " + n);
        if (answered === n) { Lesson.finish(st.k); return; }
        $(st.k + "_nx").hidden = false;
      };
      $(st.k + "_nx").onclick = () => { qi++; show(); };
      show();
      st.reveal = () => Lesson.tick(st.k, "m", true, "done");
    };

    /* ---------- sim: controls, a canvas, goals ---------- */
    T.sim = function (st) {
      const goals = st.goals; st.bits = goals.length;
      const m = $(st.k + "_main"), met = goals.map(() => false), state = {};
      m.innerHTML = '<canvas id="' + st.k + '_cv" width="' + (st.w || 620) + '" height="' + (st.h || 280) + '"></canvas><div class="kit-read" id="' + st.k + '_r"></div><div class="kit-ctl" id="' + st.k + '_c"></div>';
      $(st.k + "_c").innerHTML = st.controls.map(c => {
        if (c.type === "check") return '<label class="kit-row"><input type="checkbox" data-id="' + c.id + '"' + (c.val ? " checked" : "") + "> " + tipH(c.label, c.tip) + "</label>";
        if (c.type === "select") return '<label class="kit-row">' + tipH(c.label, c.tip) + ' <select data-id="' + c.id + '">' + c.opts.map(o => '<option value="' + o[0] + '"' + (o[0] === c.val ? " selected" : "") + ">" + o[1] + "</option>").join("") + "</select></label>";
        return '<label class="kit-row">' + tipH(c.label, c.tip) + ' <input type="range" data-id="' + c.id + '" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" value="' + c.val + '"> <span class="kit-val" data-v="' + c.id + '"></span></label>';
      }).join("");
      goals.forEach((g, i) => task(st, "g" + i, g.text));
      function read() {
        st.controls.forEach(c => {
          const el = m.querySelector('[data-id="' + c.id + '"]');
          state[c.id] = c.type === "check" ? el.checked : c.type === "select" ? el.value : +el.value;
          const v = m.querySelector('[data-v="' + c.id + '"]'); if (v) v.textContent = c.fmt ? c.fmt(state[c.id]) : state[c.id];
        });
      }
      function paint(user) {
        read(); const g = fitCanvas($(st.k + "_cv")); st.draw(g.ctx, g.w, g.h, state);
        if (st.readout) $(st.k + "_r").innerHTML = st.readout(state);
        if (!user || !Lesson.isOpen(st.k)) return;
        goals.forEach((go, i) => { if (!met[i] && go.test(state)) { met[i] = true; Lesson.record(st.off + i, true); Lesson.tick(st.k, "g" + i, true, "✓"); } });
        if (met.every(x => x)) Lesson.finish(st.k);
      }
      m.querySelector(".kit-ctl").addEventListener("input", () => { Lesson.bump(st.k); paint(true); });
      st.paint = () => paint(false);
      paint(false);
      st.reveal = () => goals.forEach((_, i) => Lesson.tick(st.k, "g" + i, true, "✓"));
    };

    /* ---------- lab: set up a run, run it, read the notebook, back up a claim with a row ---------- */
    T.lab = function (st) {
      let bit = 0; st.steps.forEach(x => { if (x.claims) x.claims.forEach(c => c.bit = bit++); else x.bit = bit++; }); st.bits = bit;
      const m = $(st.k + "_main"), ask = $(st.k + "_ask"), rows = [], state = {}, tried = new Set();
      let step = 0, sel = -1, busy = false, last = null, over = false; const met = new Set();
      m.innerHTML = '<canvas id="' + st.k + '_cv" width="' + (st.w || 620) + '" height="' + (st.h || 280) + '"></canvas><div class="kit-ctl" id="' + st.k + '_c"></div>' +
        '<div class="buttons"><button class="accent" id="' + st.k + '_go">' + (st.go || "Go") + '</button></div><div class="kit-book" id="' + st.k + '_b"></div>';
      function controls() {
        $(st.k + "_c").innerHTML = st.setup.map(c => {
          const v = c.id in state ? state[c.id] : c.val;
          if (c.type === "check") return '<label class="kit-row"><input type="checkbox" data-id="' + c.id + '"' + (v ? " checked" : "") + "> " + tipH(c.label, c.tip) + "</label>";
          if (c.type === "select") return '<label class="kit-row"><span class="kit-lab">' + tipH(c.label, c.tip) + '</span> <select data-id="' + c.id + '">' + c.opts.filter(o => (o[2] || 0) <= step).map(o => '<option value="' + o[0] + '"' + (o[0] === v ? " selected" : "") + ">" + o[1] + "</option>").join("") + "</select></label>";
          return '<label class="kit-row"><span class="kit-lab">' + tipH(c.label, c.tip) + '</span> <input type="range" data-id="' + c.id + '" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" value="' + v + '"> <span class="kit-val" data-v="' + c.id + '"></span></label>';
        }).join("");
      }
      function read() {
        st.setup.forEach(c => {
          const el = m.querySelector('[data-id="' + c.id + '"]'); state[c.id] = c.type === "check" ? el.checked : c.type === "select" ? el.value : +el.value;
          const v = m.querySelector('[data-v="' + c.id + '"]'); if (v) v.textContent = c.fmt ? c.fmt(state[c.id]) : state[c.id];
        });
      }
      function draw(t) { const g = fitCanvas($(st.k + "_cv")); st.draw(g.ctx, g.w, g.h, last ? last.S : state, last ? last.r : null, last ? t : 0); }
      function book() {
        $(st.k + "_b").innerHTML = !rows.length ? '<div class="kit-empty">Your notebook is empty. Each run adds a row.</div>'
          : "<table><thead><tr><th></th>" + st.cols.map(c => "<th>" + c[0] + "</th>").join("") + "</tr></thead><tbody>" +
            rows.map((q, i) => '<tr tabindex="0" data-r="' + i + '"' + (i === sel ? ' class="sel"' : "") + "><td>" + (i + 1) + "</td>" + st.cols.map(c => "<td>" + c[1](q.S, q.r) + "</td>").join("") + "</tr>").reverse().join("") + "</tbody></table>";
      }
      function say(html) { $(st.k + "_v").innerHTML = html; }
      function first(b, ok) { if (!tried.has(b)) { tried.add(b); Lesson.record(st.off + b, ok); } }
      function count() { let n = 0; st.steps.forEach((x, i) => { if (x.claims) n += x.claims.filter(c => met.has(c)).length; else if (i < step) n++; }); return n; }
      function paintAsk() {
        const x = st.steps[step]; let h = "";
        st.steps.slice(0, step).forEach(y => { (y.claims || [y]).forEach(c => { h += '<div class="kit-claim done">✓ ' + (c.done || (c.q ? "<b>" + dot(c.ok) + "</b> " + (c.why || "") : c.text)) + "</div>"; }); });
        if (x && x.claims) {
          h += '<p class="kit-say">' + (x.say || "Click a row in your notebook, then click what it shows.") + "</p>" +
            x.claims.map((c, i) => met.has(c) ? '<div class="kit-claim done">✓ ' + (c.done || c.text) + "</div>" : '<button class="kit-claim" data-c="' + i + '">' + c.text + "</button>").join("");
        } else if (x) {
          const open = !x.needs || x.needs(rows);
          h += '<p class="kit-q">' + x.q + "</p>" + (open ? '<div class="kit-opts">' + (x.order = x.order || shuffle([x.ok].concat(x.no))).map((o, i) => '<button data-o="' + i + '">' + esc(o) + "</button>").join("") + "</div>" : '<p class="kit-say">' + (x.wait || "Your notebook can't answer this yet.") + "</p>");
        }
        ask.innerHTML = h + '<div class="verdict" id="' + st.k + '_v"></div>';
      }
      function advance(msg) {
        step++; const v = Object.assign({}, state); controls(); Object.assign(state, v); read(); paintAsk(); say(msg);
        if (step >= st.steps.length) { over = true; Lesson.finish(st.k); }
      }
      const tally = () => Lesson.tick(st.k, "m", count() === st.bits, count() + " of " + st.bits);
      task(st, "m", st.task || "Back up every conclusion");
      ask.addEventListener("click", e => {
        const x = st.steps[step], b = e.target.closest("button"); if (!b || !x || busy) return;
        if (x.claims) {
          const c = x.claims[+b.dataset.c];
          if (sel < 0) { say('<span class="off">Click a row in your notebook first.</span>'); return; }
          const a = c.test(rows[sel].S, rows[sel].r); Lesson.bump(st.k); first(c.bit, a === true);
          if (a !== true) { say('<span class="off">✗ Not that row.</span> ' + (a || "")); return; }
          met.add(c); tally();
          if (x.claims.every(y => met.has(y))) advance('<span class="ok">✓ Correct.</span>'); else { paintAsk(); say('<span class="ok">✓ Correct.</span>'); }
        } else if (b.dataset.o != null) {
          const ok = x.order[+b.dataset.o] === x.ok; Lesson.bump(st.k); first(x.bit, ok);
          if (!ok) { b.classList.add("wrong"); b.disabled = true; say('<span class="off">✗ Not that one.</span> Try again.'); return; }
          advance(""); tally();
        }
      });
      /* picking an old row also brings back the picture of how that run ended, so two runs can be compared by eye */
      const choose = e => { const tr = e.target.closest("tr[data-r]"); if (!tr) return; sel = +tr.dataset.r; book(); if (!busy) { last = rows[sel]; draw(1); } };
      $(st.k + "_b").addEventListener("click", choose);
      $(st.k + "_b").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(e); } });
      $(st.k + "_c").addEventListener("input", () => { if (busy) return; Lesson.bump(st.k); last = null; read(); draw(0); });
      $(st.k + "_go").onclick = () => {
        if (busy) return; read(); const S = Object.assign({}, state), r = st.run(S); last = { S, r }; busy = true; Lesson.bump(st.k);
        const lock = on => { $(st.k + "_go").disabled = on; m.querySelectorAll(".kit-ctl input, .kit-ctl select").forEach(el => el.disabled = on); };
        lock(true);
        const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches, T0 = performance.now(), ms = calm ? 1 : typeof st.ms === "function" ? st.ms(S) : st.ms || 1400;
        (function tick(now) {
          const t = Math.max(0, Math.min(1, (now - T0) / ms)); draw(t);
          if (t < 1) { requestAnimationFrame(tick); return; }
          busy = false; lock(false); rows.push(last); sel = rows.length - 1; book(); if (!over) { const v = $(st.k + "_v").innerHTML; paintAsk(); if (st.steps[step].claims) say(""); else say(v); }
        })(T0);
      };
      controls(); read(); book(); paintAsk();
      st.paint = () => { if (!busy) draw(1); };
      st.reveal = () => Lesson.tick(st.k, "m", true, "done");
    };

    /* ---------- build: drag pieces to a bench, make things, name the level, and build the next one out of them ---------- */
    /* add a piece to the bench. Returns null if nothing left to make could use another one (so the bench can't jam), else the
       new bench and the recipe it finished, if any. The biggest recipe that fits wins. */
    const tallyOf = a => a.reduce((o, x) => (o[x] = (o[x] || 0) + 1, o), {});
    function buildAdd(todo, bench, id) {
      const want = Math.max(0, ...todo.map(r => tallyOf(r.use)[id] || 0)), next = bench.concat(id), have = tallyOf(next);
      if (have[id] > want) return null;
      const made = todo.filter(r => Object.entries(tallyOf(r.use)).every(([k, n]) => (have[k] || 0) >= n)).sort((a, b) => b.use.length - a.use.length)[0] || null;
      if (made) made.use.forEach(k => next.splice(next.indexOf(k), 1));
      return { bench: next, made };
    }
    T.build = function (st) {
      const L = st.levels, top = L.length - 1; st.bits = top; st.add = buildAdd;
      const m = $(st.k + "_main"), k = st.k; let lev = 0, bench = [], made = [], asking = false, done = false, timer = 0;
      m.innerHTML = '<div class="kit-build"><div class="kit-box" id="' + k + '_box"></div><div class="kit-bench" id="' + k + '_bench"></div></div><div class="verdict" id="' + k + '_v" aria-live="polite"></div><div class="kit-made" id="' + k + '_made"></div>';
      task(st, "m", "Build all the way to the top");
      const box = $(k + "_box"), ben = $(k + "_bench"), say = h => { $(k + "_v").innerHTML = h; };
      const mine = i => i ? L[i - 1].make : [], tile = (x, n) => '<button class="kit-piece" data-p="' + x.id + '">' + st.art[x.id] + "<span>" + (n || x.n) + "</span></button>";
      const order = i => L[i].order = L[i].order || shuffle([L[i].name].concat(shuffle(L.map(x => x.name).filter((x, j) => j !== i && j !== i - 1 && (i > top - 2 ? j >= top - 3 : j > i))).slice(0, 2)));
      function paintBox() {
        const l = L[lev], h = l.have || [];
        box.innerHTML = asking
          ? '<div class="kit-boxh">?</div><div class="kit-pieces">' + L[lev].make.map(x => '<div class="kit-piece still">' + st.art[x.id] + "<span>" + x.pre + "</span></div>").join("") + "</div>"
          : '<div class="kit-boxh">' + l.name + '</div><div class="kit-pieces">' + mine(lev).concat(l.also ? [] : h).map(x => tile(x)).join("") + "</div>" + (l.also ? '<div class="kit-boxh">' + l.also + '</div><div class="kit-pieces">' + h.map(x => tile(x)).join("") + "</div>" : "");
      }
      function paintBench(pop) {
        const l = L[lev];
        ben.innerHTML = asking
          ? '<div class="kit-name"><p class="kit-q">You made ' + (l.make.length > 1 ? "all of these" : "this") + " out of " + l.name.toLowerCase() + (l.also ? " and things that aren't alive" : "") + '. What is this level called?</p><div class="kit-opts">' + order(lev + 1).map(o => '<button data-o="' + o + '">' + o + "</button>").join("") + "</div></div>"
          : (bench.length || pop ? "" : '<div class="kit-empty">Drag pieces here</div>') + bench.map(id => '<div class="kit-on">' + st.art[id] + "</div>").join("") + (pop ? '<div class="kit-pop">' + st.art[pop.id] + "<b>" + pop.pre + "</b></div>" : "");
        $(k + "_made").innerHTML = asking || !l.make ? "" : l.make.map(x => { const y = made.includes(x); return '<div class="kit-slot' + (y ? " full" : "") + '">' + (y ? st.art[x.id] + "<span>" + x.pre + "</span>" : "?") + "</div>"; }).join("");
      }
      function paintStack() {
        const rows = []; for (let i = done ? top : lev; i >= 0; i--) rows.push('<div class="kit-lev"><b>' + L[i].name + "</b><div>" + (i ? mine(i) : L[0].have).map(x => '<i title="' + x.n + '">' + st.art[x.id] + "</i>").join("") + "</div></div>");
        $(k + "_stack").innerHTML = rows.join("");
      }
      const paintAll = pop => { paintBox(); paintBench(pop); paintStack(); };
      function drop(id) {
        const l = L[lev];
        if (done || asking || !Lesson.isOpen(k) || (timer && made.length === l.make.length)) return;
        clearTimeout(timer); timer = 0;
        const r = buildAdd(l.make.filter(x => !made.includes(x)), bench, id); Lesson.bump(k);
        if (!r) { paintBench(); say("You have enough of that for now. Try adding something else."); return; }
        bench = r.bench; say("");
        if (!r.made) { paintBench(); return; }
        made.push(r.made); paintBench(r.made); say('<span class="ok">You made something new: ' + r.made.pre + ".</span>");
        /* the new thing sits on the bench for a moment, and then the bench is clear again */
        timer = setTimeout(() => { timer = 0; if (done) return; if (made.length === l.make.length) { asking = true; bench = []; paintBox(); } paintBench(); }, 1100);
      }
      ben.addEventListener("click", e => {
        const b = e.target.closest("button[data-o]"); if (!b || !asking || done) return;
        const ok = b.dataset.o === L[lev + 1].name; Lesson.bump(k);
        if (!L[lev].tried) { L[lev].tried = true; Lesson.record(st.off + lev, ok); }
        if (!ok) { b.classList.add("wrong"); b.disabled = true; say('<span class="off">✗ Not that one.</span> Try again.'); return; }
        lev++; asking = false; made = []; say('<span class="ok">✓ ' + L[lev].name + ".</span>" + (lev < top ? " Now build something out of those." : ""));
        Lesson.tick(k, "m", lev === top, "level " + (lev + 1) + " of " + L.length);
        if (lev === top) { finish(); Lesson.finish(k); } else paintAll();
      });
      function finish() {
        done = true; clearTimeout(timer); timer = 0; asking = false; lev = top;
        box.innerHTML = '<div class="kit-boxh">' + L[top].name + "</div>"; ben.innerHTML = '<div class="kit-pop still">' + st.art[mine(top)[0].id] + "<b>" + mine(top)[0].n + "</b></div>"; $(k + "_made").innerHTML = ""; paintStack();
      }
      /* drag, or click (a press that doesn't move), or Enter on a focused piece */
      let g = null;
      box.addEventListener("pointerdown", e => { const b = e.target.closest("button[data-p]"); if (!b || g || done || asking) return; e.preventDefault(); b.focus({ preventScroll: true }); g = { id: b.dataset.p, el: b, x: e.clientX, y: e.clientY, ghost: null }; });
      window.addEventListener("pointermove", e => {
        if (!g) return;
        if (!g.ghost) { if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < 5) return; g.ghost = g.el.cloneNode(true); g.ghost.classList.add("kit-ghost"); Object.assign(g.ghost.style, { position: "fixed", pointerEvents: "none", zIndex: 60, width: g.el.offsetWidth + "px" }); document.body.appendChild(g.ghost); }
        g.ghost.style.left = e.clientX - g.ghost.offsetWidth / 2 + "px"; g.ghost.style.top = e.clientY - g.ghost.offsetHeight / 2 + "px";
        const u = document.elementFromPoint(e.clientX, e.clientY); g.over = !!(u && ben.contains(u)); ben.classList.toggle("over", g.over);
      });
      const let_go = ok => { if (!g) return; const x = g; g = null; if (x.ghost) x.ghost.remove(); ben.classList.remove("over"); if (ok && (!x.ghost || x.over)) drop(x.id); };
      window.addEventListener("pointerup", () => let_go(true)); window.addEventListener("pointercancel", () => let_go(false));
      box.addEventListener("click", e => { const b = e.target.closest("button[data-p]"); if (b && e.detail === 0) drop(b.dataset.p); });
      paintAll();
      st.reveal = () => { finish(); Lesson.tick(k, "m", true, "done"); };
    };

    /* ---------- drill ---------- */
    T.drill = function (st) {
      st.bits = st.cards.length; let D = null;
      task(st, "m", "Master every card");
      st.start = () => { if (D) return; D = Drill.make({ mount: $(st.k + "_main"), bankMount: $(st.k + "_bank"), bank: st.bank, cards: st.cards, onFirst: (i, ok) => Lesson.record(st.off + i, ok), onProgress: (k, nn) => Lesson.tick(st.k, "m", k === nn, k + " of " + nn), onDone: () => Lesson.finish(st.k) }); };
      st.reveal = () => { st.start(); D.reveal(); };
    };


  function run(cfg) {
    const S = cfg.stages, N = S.length; window.__kit = cfg; LESSON_PICS = cfg.pics || {};
    let off = 0;
    S.forEach((st, i) => { st.k = LET[i]; st.i = i; if (st.type === "drill") st.cards = st.cards.concat(Review.cards(cfg.num, st.cards)); });
    /* ---------- DOM ---------- */
    $("toc").innerHTML = S.map((st, i) => '<a href="#stage' + st.k + '" id="toc' + st.k + '"' + (i ? ' class="locked"' : "") + ">" + (st.label || st.k) + "</a>").join(" ");
    $("kit").innerHTML = S.map((st, i) => sectionHtml(st, i ? S[i - 1].label || S[i - 1].k : null, i < N - 1 ? S[i + 1].label || S[i + 1].k : null, cfg.num)).join("");
    $("done-banner").innerHTML = "<h2>Good job!</h2><p>That is all of Lesson " + cfg.num + ". Your completion code is below: copy it and hand it in.</p>";

    S.forEach(st => { st.off = off; T[st.type](st); off += st.bits; });
    Lesson.init({ id: cfg.id, version: cfg.version || 1, stages: S.map(s => s.k), required: S[N - 1].k, bits: off,
      onOpen: s => { const st = S.find(x => x.k === s); if (st.start) st.start(); if (st.paint) st.paint(); },
      onReveal: () => { S.forEach(st => st.reveal && st.reveal()); S.forEach(st => Lesson.finish(st.k)); } });
    window.addEventListener("resize", () => S.forEach(st => st.paint && st.paint()));
  }

  /* Add kit stages into a hand-built lesson. opts: before (id of the stage element they go in front of, e.g. "stageC"),
     off (first free scoring bit), stages (each with a unique key and a visible label), prev / next (visible labels of the
     neighboring stages, for the banners). Returns { keys, bits, open(s), reveal(), resize() } for the lesson's own Lesson.init. */
  function extra(opts) {
    const S = opts.stages; let off = opts.off; S.forEach(st => { st.k = st.key || st.k; }); if (opts.pics) LESSON_PICS = opts.pics;
    (window.__kitExtras = window.__kitExtras || []).push(S);
    const before = $(opts.before), tocBefore = $("toc" + opts.before.slice(5));
    S.forEach((st, i) => {
      st.i = i; before.insertAdjacentHTML("beforebegin", sectionHtml(st, i ? S[i - 1].label || S[i - 1].k : opts.prev, i < S.length - 1 ? S[i + 1].label || S[i + 1].k : opts.next, 0));
      tocBefore.insertAdjacentHTML("beforebegin", '<a href="#stage' + st.k + '" id="toc' + st.k + '" class="locked">' + (st.label || st.k) + "</a> ");
      st.off = off; T[st.type](st); off += st.bits;
    });
    return { keys: S.map(s => s.k), bits: off - opts.off,
      open: s => { const st = S.find(x => x.k === s); if (st) { if (st.start) st.start(); if (st.paint) st.paint(); } },
      reveal: () => S.forEach(st => st.reveal && st.reveal()),
      resize: () => S.forEach(st => st.paint && st.paint()) };
  }
  /* ---------- pictures for a classify field ---------- */
  /* everything sorted so far as a grid of marks: mark(ctx, x, y, size, item) draws one, centered */
  function grid(ctx, list, x, y, cols, size, mark) { list.forEach((it, i) => mark(ctx, x + (i % cols + 0.5) * size, y + (Math.floor(i / cols) + 0.5) * size, size, it)); }
  /* the share of one bin (in percent) as more get counted, wobbling and then settling. o: { bin, at (the long-run percent), label, top } */
  function settle(ctx, list, total, x, y, w, h, o) {
    const top = o.top || 100, X = i => x + i / total * w, Y = v => y + h - Math.min(top, v) / top * h;
    ctx.font = "12px sans-serif"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = "#1d1d1b"; ctx.textAlign = "left"; ctx.fillText(o.label, x, y - 8);
    ctx.strokeStyle = "#e2e0d9"; ctx.lineWidth = 1; ctx.fillStyle = "#6b6b68"; ctx.textAlign = "right";
    [0, top / 2, top].forEach(v => { ctx.beginPath(); ctx.moveTo(x, Y(v)); ctx.lineTo(x + w, Y(v)); ctx.stroke(); ctx.fillText(v + "%", x - 5, Y(v) + 4); });
    ctx.textAlign = "center"; [0, total / 2, total].forEach(i => ctx.fillText(Math.round(i), X(i), y + h + 15)); ctx.fillText("how many you've counted", x + w * 0.25, y + h + 15);
    ctx.strokeStyle = "#6b6b68"; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(x, Y(o.at)); ctx.lineTo(x + w, Y(o.at)); ctx.stroke(); ctx.setLineDash([]); ctx.textAlign = "left"; ctx.fillText(o.at + "%", x + w + 5, Y(o.at) + 4);
    let k = 0; ctx.strokeStyle = "#2f6b8f"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.beginPath(); list.forEach((it, i) => { if (it.bin === o.bin) k++; ctx[i ? "lineTo" : "moveTo"](X(i + 1), Y(100 * k / (i + 1))); }); ctx.stroke();
    if (list.length) { ctx.fillStyle = "#2f6b8f"; ctx.beginPath(); ctx.arc(X(list.length), Y(100 * k / list.length), 4, 0, 7); ctx.fill(); }
  }
  return { run, extra, ico, icoH, grid, settle };
})();
