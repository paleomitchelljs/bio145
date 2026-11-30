/* Runs inside the preview frame, after Deck.start: tells the editor where the deck is, and turns an Option-click on
 * the slide into "show me that text in the panel". The deck itself is untouched. */
(function () {
  'use strict';
  const P = window.parent && window.parent !== window && window.parent.Editor, me = window.frameElement;
  if (!P || !me || !window.Deck || !Deck.content) return;

  const css = document.createElement('style');
  css.textContent =
    'body.ed-pick #stage .item:hover, body.ed-pick #stage .prompt:hover, body.ed-pick #stage .seghead:hover' +
    ' { outline: 3px dashed #e8590c; outline-offset: 4px; cursor: pointer; }' +
    '#stage .item.ed-hl { outline: 4px solid #e8590c; outline-offset: 6px; border-radius: 8px; }';
  document.head.appendChild(css);

  Deck.on('go', () => P.deckGo(Deck.where(), me));

  const pickMode = (on) => document.body.classList.toggle('ed-pick', !!on);
  addEventListener('keydown', (e) => {
    if (e.key === 'Alt') pickMode(true);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') { e.preventDefault(); P.save(); }
  }, true);
  addEventListener('keyup', (e) => { if (e.key === 'Alt') pickMode(false); });
  addEventListener('blur', () => pickMode(false));
  document.addEventListener('mousemove', (e) => pickMode(e.altKey));
  document.addEventListener('pointerdown', (e) => { if (e.altKey) { e.preventDefault(); e.stopPropagation(); } }, true);

  document.addEventListener('click', (e) => {
    if (!e.altKey) return;
    e.preventDefault(); e.stopPropagation();
    const t = e.target, at = (sel) => t.closest && t.closest(sel);
    if (at('.prompt')) return P.pick({ prompt: true });
    if (at('.seghead')) return P.pick({ title: true });
    const item = at('#stage .item');
    if (!item) return;
    const i = [...item.parentElement.children].filter((c) => c.classList.contains('item')).indexOf(item);
    const def = Deck.content.segments[Deck.where().s].items[i] || {}, b = `items.${i}`;
    const nth = (node, sel) => [...item.querySelectorAll(sel)].indexOf(node);
    const tail = at('.sub') ? 'sub' : 't';
    let n, sub = null;
    if ((n = at('.pt'))) sub = `${b}.lines.${nth(n, '.pt')}.${tail}`;
    else if ((n = at('.cmp-l')) && def.cols) {
      let j = nth(n, '.cmp-l');
      for (let c = 0; c < def.cols.length; c++) {
        if (j < def.cols[c].lines.length) { sub = `${b}.cols.${c}.lines.${j}.${tail}`; break; }
        j -= def.cols[c].lines.length;
      }
    } else if ((n = at('.cmp-h'))) sub = `${b}.cols.${nth(n, '.cmp-h')}.h`;
    else if ((n = at('.vt-row'))) sub = `${b}.opts.${nth(n, '.vt-row')}`;
    else if (at('.vt-q')) sub = `${b}.q`;
    else if (at('.vt-why')) sub = `${b}.why`;
    else if ((n = at('.srt-chip'))) sub = `${b}.chips.${nth(n, '.srt-chip')}.t`;
    else if ((n = at('.srt-bin'))) sub = `${b}.bins.${nth(n, '.srt-bin')}.t`;
    else if (at('.tt-kick')) sub = `${b}.kick`;
    else if (at('.tt-main')) sub = `${b}.text`;
    else if (at('.tt-sub')) sub = `${b}.sub`;
    else if (at('.qt-t')) sub = `${b}.t`;
    else if (at('.qt-who')) sub = `${b}.who`;
    else if (at('figcaption')) sub = `${b}.credit`;
    else if ((n = at('.photo-svg g.st'))) sub = `${b}.marks.${nth(n, '.photo-svg g.st')}.t`;
    P.pick({ item: i, sub });
  }, true);

  P.frameReady(window, me);
})();
