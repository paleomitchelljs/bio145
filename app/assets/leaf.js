/* BIO 145 leaf pictures: a slice through a leaf, and one chloroplast. Lesson 18.

     Leaf.slice(ctx, w, h, { lit, open })   a leaf from the top surface to the bottom one, with one pore in the bottom.
                                            lit: "palisade", "spongy" or "stoma" paints that part red and the rest plain.
                                            open: 0 (the pore is shut) to 1 (wide open). Returns where the pore is: { x, y, gap }
     Leaf.plastid(ctx, w, h, { lit })       a chloroplast with its stacks. lit: "stroma" or "thylakoid"
*/
const Leaf = (function () {
  const INK = "#3e6b22", LIT = "#e3a3ab", LITLINE = "#b23a48", PLAIN = "#edf2e4", AIR = "#fdfdfb";
  function cell(ctx, path, on, dots) {
    ctx.fillStyle = on ? LIT : PLAIN; ctx.strokeStyle = on ? LITLINE : INK; ctx.lineWidth = on ? 1.8 : 1.1; ctx.beginPath(); path(); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = on ? LITLINE : "#7fa35c"; dots.forEach(([x, y]) => { ctx.beginPath(); ctx.ellipse(x, y, 3.4, 2.2, 0.5, 0, 7); ctx.fill(); });
  }
  const rr = (ctx, x, y, w, h, r) => { ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); };
  function slice(ctx, w, h, o) {
    o = o || {}; const open = o.open == null ? 0.8 : o.open, skin = h * 0.09, top = 5, pal = top + skin + 2, palH = h * 0.33, sp = pal + palH + 4, bot = h - skin - 5, mid = w * 0.56, gap = 3 + 17 * open, n = Math.round(w / 21), cw = w / n, sn = Math.round(w / 32), sw = w / sn;
    ctx.fillStyle = AIR; ctx.fillRect(0, top, w, h - 2 * top);
    for (let i = 0; i < sn; i++) cell(ctx, () => rr(ctx, i * sw + 1, top, sw - 2, skin, 4), false, []);
    for (let i = 0; i < n; i++) cell(ctx, () => rr(ctx, i * cw + 1, pal, cw - 2, palH, 7), o.lit === "palisade", [0.2, 0.4, 0.6, 0.8].map((v, k) => [i * cw + cw * (k % 2 ? 0.68 : 0.32), pal + palH * v]));
    /* the spongy cells leave the space over the pore open */
    const room = bot - sp, rows = Math.max(2, Math.round(room / 27));
    for (let j = 0; j < rows; j++) for (let i = 0; i <= w / 46; i++) {
      const x = i * 46 + (j % 2 ? 34 : 12) + 5 * Math.sin(i * 7 + j * 3), y = sp + (j + 0.5) * room / rows + 3 * Math.cos(i * 5 + j), rx = 16 + 3 * Math.sin(i * 3 + j), ry = room / rows * 0.43; if (x < 12 || x > w - 12 || (j === rows - 1 && Math.abs(x - mid) < 30)) continue;
      cell(ctx, () => ctx.ellipse(x, y, rx, ry, 0.25 * Math.sin(i + j * 2), 0, 7), o.lit === "spongy", [[x - 7, y - 2], [x + 6, y + 3]]);
    }
    const edge = 17 + gap / 2;
    for (const [a, b] of [[0, mid - edge], [mid + edge, w]]) { const k = Math.max(1, Math.round((b - a) / sw)), len = (b - a) / k; for (let i = 0; i < k; i++) cell(ctx, () => rr(ctx, a + i * len + 1, bot, len - 2, skin, 4), false, []); }
    for (const d of [-1, 1]) { const g = mid + d * (gap / 2 + 7); cell(ctx, () => ctx.ellipse(g, bot + skin / 2, 7.5, skin * 0.72, d * 0.22 * open, 0, 7), o.lit === "stoma", [[g, bot + skin / 2 - 3]]); }
    return { x: mid, y: bot + skin / 2, gap, sp, bot };
  }
  function plastid(ctx, w, h, o) {
    o = o || {}; const cx = w / 2, cy = h / 2, a = w * 0.46, b = h * 0.45, st = o.lit === "stroma", th = o.lit === "thylakoid";
    ctx.fillStyle = "#fff"; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy, a, b, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = st ? LIT : PLAIN; ctx.strokeStyle = st ? LITLINE : INK; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(cx, cy, a - 5, b - 5, 0, 0, 7); ctx.fill(); ctx.stroke();
    const S = [[-0.62, 0.05, 4], [-0.3, -0.22, 6], [0.02, 0.18, 6], [0.33, -0.2, 6], [0.62, 0.1, 4]].map(([x, y, n]) => [cx + x * a, cy + y * b, n]), col = th ? LIT : "#cfdcbf", line = th ? LITLINE : INK;
    ctx.strokeStyle = line; ctx.lineWidth = 2; S.slice(1).forEach(([x, y], i) => { const [px, py] = S[i]; ctx.beginPath(); ctx.moveTo(px + 18, py); ctx.bezierCurveTo(px + 34, py, x - 34, y, x - 18, y); ctx.stroke(); });
    S.forEach(([x, y, n]) => { for (let i = 0; i < n; i++) { ctx.fillStyle = col; ctx.strokeStyle = line; ctx.lineWidth = 1.2; ctx.beginPath(); rr(ctx, x - 21, y + (i - n / 2) * 8.5, 42, 7, 3.4); ctx.closePath(); ctx.fill(); ctx.stroke(); } });
  }
  return { slice, plastid };
})();
