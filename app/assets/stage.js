/* BIO 145 stage furniture. Everything evo (BIO 202) lesson 20 does by hand at the top of its script, once:
   the gates (a stage opens the next by being worked through), the task ticks, the first-try bits, the
   manipulation counts, the instructor bypass / study mode, the completion code, the R panel.

     Lesson.init({ id:"lesson3", version:1, stages:["A","B","C"], required:"C", bits:24,
                   onOpen: s => {...}, onReveal: () => {...} });
     Lesson.record(bit, ok)        first try at a scored item only; later tries change nothing
     Lesson.tick("A", "rounds", done, "3 of 6")
     Lesson.finish("A")            the solved banner, the next stage open; the code once `required` is done
     Lesson.bump("A")              one control moved
     Lesson.isOpen("B")
     A student who comes back (same browser, same name) finds their finished stages finished and the next one open; the
     drill picks up with the cards they haven't mastered (drill.js). A finished stage can be played again for practice.
     codeInto("codeA", [["key","x <- 1  # note"], ...]); hiR("codeA", "key")
     downloadText("lesson3_stageA.R", RTEXT.codeA)
     Tiles.wire(root, onChange)    move .tile elements between .tiles trays and .slot boxes inside root: drag one, or tap it
                                   (or press Enter on it) and then tap where it goes, which works across a phone's screens
*/
const $ = id => document.getElementById(id);
const RTEXT = {};
const rnd = (a, b) => a + Math.random() * (b - a);
const rint = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/* a canvas drawn at the screen's pixel density, as wide as its panel up to its width attribute. data-min: below that many
   pixels the whole drawing shrinks instead of getting any narrower, so nothing is cut off on a phone. Pointer code goes
   through canvasXY and drawnW, which answer in the drawing's own pixels either way */
function hiDPI(cv) {
  if (!cv.dataset.w) { cv.dataset.w = cv.getAttribute("width"); cv.dataset.h = cv.getAttribute("height"); }
  const r = window.devicePixelRatio || 1, pe = cv.parentElement, cs = pe && getComputedStyle(pe), pw = pe ? pe.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) : 0;
  const full = +cv.dataset.w, room = pw > 50 ? pw : full, min = Math.min(+cv.dataset.min || 0, full), k = room < min ? room / min : 1, w = k < 1 ? min : Math.min(full, room), h = +cv.dataset.h;
  const W = Math.round(w * k * r), H = Math.round(h * k * r);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  cv.style.width = w * k + "px"; cv.style.height = h * k + "px"; cv.dataset.k = k;
  const ctx = cv.getContext("2d"); ctx.setTransform(r * k, 0, 0, r * k, 0, 0); ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}
/* how wide the drawing on a canvas is, and where a pointer event sits in it */
const drawnW = cv => cv.clientWidth / (+cv.dataset.k || 1);
function canvasXY(cv, e) { const b = cv.getBoundingClientRect(), k = +cv.dataset.k || 1; return { x: (e.clientX - b.left) / k, y: (e.clientY - b.top) / k }; }

const Lesson = (function () {
  let cfg = null; const G = {};
  const has = f => typeof Score !== "undefined" && typeof Score[f] === "function";
  function open(s) {
    if (!G[s]) return; G[s].open = true;
    const el = $("stage" + s); if (el) el.classList.remove("stage-locked");
    const t = $("toc" + s); if (t) t.classList.remove("locked");
    if (cfg.onOpen) cfg.onOpen(s);
  }
  function finish(s) {
    if (!G[s] || G[s].done) return; G[s].done = true;
    if (has("keep")) Score.keep("stages", cfg.stages.filter(x => G[x].done));
    const b = $("solved" + s); if (b) b.classList.add("shown");
    if (s === cfg.required) { const d = $("done-banner"); if (d) d.classList.add("shown"); if (has("finish")) Score.finish(); }
    const i = cfg.stages.indexOf(s), nx = cfg.stages[i + 1];
    if (nx) open(nx);
  }
  function record(pos, ok) {
    if (pos == null || !has("recordCheckpoint")) return;
    if (has("isAnswered") && Score.isAnswered("scaffold", pos)) return;
    Score.recordCheckpoint(pos, ok ? 1 : 0);
    if (cfg.required && G[cfg.required] && G[cfg.required].done && has("finish")) Score.finish();
  }
  function reveal() {
    const study = has("isStudy") && Score.isStudy();
    cfg.stages.forEach(open);
    if (!study) { for (let i = 0; i < cfg.bits; i++) record(i, true); if (cfg.onReveal) cfg.onReveal(); }
  }
  /* the stages this student finished before a reload, in order, up to the first unfinished one; the drill's own finish comes
     from drill.js once its saved cards are all mastered, and that brings the code back */
  function resume() {
    const had = (has("kept") && Score.kept("stages")) || [];
    for (const s of cfg.stages) {
      if (!had.includes(s) || s === cfg.required) break;
      for (const li of document.querySelectorAll("#tasks" + s + " li")) { li.classList.add("done"); const h = li.querySelector(".hint"); if (h) h.textContent = "done before"; }
      finish(s);
    }
    const at = cfg.stages.find(s => !G[s].done), st = $("score-name-status");
    if (had.length && st) st.innerHTML = at ? 'Welcome back. <a href="#stage' + at + '">Pick up where you left off.</a>' : "Welcome back. Your code is at the bottom of the page.";
  }
  function init(o) {
    cfg = o; o.stages.forEach(s => G[s] = { open: false, done: false });
    const nm = $("score-name"); if (nm) nm.insertAdjacentHTML("afterend", '<p class="turn-note">Are you on a phone? Turn it sideways, and the pictures will be big enough to read.</p>');
    document.addEventListener("score:bypass", reveal);
    Score.init({
      moduleId: o.id, version: o.version, scaffold: o.bits,
      mountNamePrompt: "#score-name", mountFinalCode: "#score-final",
      onReady: () => { open(o.stages[0]); if (has("isStudy") && Score.isStudy()) reveal(); else resume(); }
    });
  }
  function tick(stage, task, on, hint) {
    const li = document.querySelector("#tasks" + stage + ' li[data-task="' + task + '"]'); if (li) li.classList.toggle("done", !!on || !!(G[stage] && G[stage].done));   /* a finished stage played again stays ticked */
    const h = $(stage + "_" + task + "_now"); if (h && hint != null) h.textContent = hint;
  }
  function bump(s) { if (has("bumpManipulation")) Score.bumpManipulation(s); }
  return { init, open, finish, record, tick, bump, isOpen: s => !!(G[s] && G[s].open), isDone: s => !!(G[s] && G[s].done) };
})();

function codeInto(id, lines) {
  RTEXT[id] = lines.map(l => l[1]).join("\n") + "\n";
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  $(id).innerHTML = lines.map(([k, s]) => {
    const c = s.indexOf("#"), body = c < 0 ? s : s.slice(0, c), com = c < 0 ? "" : s.slice(c);
    return '<span class="line"' + (k ? ' data-line="' + k + '"' : "") + ">" +
      esc(body).replace(/\b([a-z_.]+)\(/g, '<span class="fn">$1</span>(') + (com ? '<span class="com">' + esc(com) + "</span>" : "") + "</span>";
  }).join("");
}
function hiR(id, key) { if (!$(id)) return; for (const l of $(id).querySelectorAll(".line")) l.classList.toggle("hi", l.dataset.line === key); }
function downloadText(name, text) {
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" })); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* tiles move between trays (.tiles) and slots (.slot); a slot holds one tile, and a tile put on a full slot swaps with the old
   one. Drag a tile, or tap it and then tap where it goes: a drag can't reach a slot that is off the bottom of a phone. */
const Tiles = {
  wire(root, onChange) {
    let drag = null, ghost = null, from = null, held = null, x0 = 0, y0 = 0;
    const ready = () => { for (const t of root.querySelectorAll(".tile:not(.fixed):not([tabindex]), .slot:not([tabindex])")) t.tabIndex = 0; };
    ready(); if (window.MutationObserver) new MutationObserver(ready).observe(root, { childList: true, subtree: true });
    const spot = el => { const d = el && (el.closest(".slot") || el.closest(".tiles")); return d && root.contains(d) ? d : null; };
    const over = s => { for (const o of root.querySelectorAll(".slot.over")) o.classList.remove("over"); if (s) s.classList.add("over"); };
    function hold(t) { if (held) held.classList.remove("held"); held = t && t !== held ? t : null; if (held) held.classList.add("held"); root.classList.toggle("placing", !!held); }
    function put(t, dst) {
      const src = t.parentElement; if (!dst || dst === src) return;
      if (dst.classList.contains("slot")) { const old = dst.querySelector(".tile:not(.fixed)"); if (old) src.appendChild(old); else if (dst.querySelector(".tile")) return; }
      dst.appendChild(t); for (const x of root.querySelectorAll(".tile")) x.classList.remove("right", "wrong");
      if (onChange) onChange();
    }
    /* a press that didn't move: pick the tile up, or put the one in hand where this one sits */
    function press(t) {
      const s = t.closest(".slot"); if (held && held !== t && s && !t.classList.contains("fixed")) { const h = held; hold(null); put(h, s); return; }
      if (!t.classList.contains("fixed")) hold(t);
    }
    root.addEventListener("pointerdown", e => {
      const t = e.target.closest(".tile"); if (!t || drag || !root.contains(t) || t.classList.contains("fixed")) return;
      e.preventDefault(); drag = t; from = t.parentElement; x0 = e.clientX; y0 = e.clientY; t.classList.add("dragging");
    });
    window.addEventListener("pointermove", e => {
      if (!drag) return;
      if (!ghost) {
        if (Math.hypot(e.clientX - x0, e.clientY - y0) < 5) return;
        hold(null); ghost = drag.cloneNode(true); ghost.classList.remove("held"); Object.assign(ghost.style, { position: "fixed", pointerEvents: "none", zIndex: 60, opacity: .9 }); document.body.appendChild(ghost);
      }
      ghost.style.left = e.clientX - 20 + "px"; ghost.style.top = e.clientY - 14 + "px";
      const u = document.elementFromPoint(e.clientX, e.clientY), s = u && u.closest(".slot"); over(s && root.contains(s) ? s : null);
    });
    const drop = (e, ok) => {
      if (!drag) return; const t = drag, g = ghost; drag = ghost = null; over(null); t.classList.remove("dragging");
      if (!g) { if (ok) press(t); return; }
      g.remove(); if (ok) put(t, spot(document.elementFromPoint(e.clientX, e.clientY)));
    };
    window.addEventListener("pointerup", e => drop(e, true)); window.addEventListener("pointercancel", e => drop(e, false));
    root.addEventListener("click", e => { if (!held || e.target.closest(".tile:not(.fixed)")) return; const d = spot(e.target); if (d) { const h = held; hold(null); put(h, d); } });
    root.addEventListener("keydown", e => {
      if (e.key === "Escape") { hold(null); return; } if (e.key !== "Enter" && e.key !== " ") return;
      const t = e.target; if (t.classList.contains("tile")) { e.preventDefault(); press(t); }
      else if (t.classList.contains("slot")) { e.preventDefault(); const in1 = t.querySelector(".tile:not(.fixed)"); if (held) { const h = held; hold(null); put(h, t); h.focus(); } else if (in1) hold(in1); }
    });
  }
};
