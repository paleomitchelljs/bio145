# BioCartoon tools

Pictures for the decks and the homework come from the BioCartoon catalog (https://biocartoon.com): about 35,000 openly
licensed scientific illustrations, each keeping its own license. These scripts search it, fetch icons into
`lectures/img/bc/`, and screenshot decks and lessons to check the result. Nothing here runs in class.

Set up once (downloads the catalog and two node modules into `~/.cache/biocartoon`, or `BC_CAT`):

    node lectures/tools/bc/catalog.js

| Script | Does |
|---|---|
| `search.js "fts query" [n] [sources] [out]` | Full-text search; prints id, source, license, title; writes `BC_CAT/out.png`, a contact sheet to look at. Color variants of one drawing collapse to one row. Sources: `user` (BioCartoon's own CC0 set, the house style), `bioicons`, `bioart`, `servier`, `scidraw`, `togotv`, `reactome`, `phylopic`, `healthicons`. CC BY-SA items are left out. |
| `fetch.js ID name [ID name ...]` | Downloads into `lectures/img/bc/name.svg` (PNG if the SVG is huge or has a script; `PNG=1` forces PNG), records the credit in `img/bc/credits.json`, regenerates `shared/bc.js`. |
| `../bc_credits.py` | Rewrites the BioCartoon table in `img/CREDITS.md` with where each icon is used. |
| `tag_homework.py` | `tag(n, pics={label: icon}, stage={title: [icons]}, items={text: icon}, qs={question: icon})` adds icons to lesson n. |
| `shoot_deck.js NN [segs\|all] [light\|dark] [last\|every]` | Screenshots each segment's last build (or every build) and tiles them 3×3 into `BC_CAT/shots/`. Needs Chrome. |
| `shoot_homework.js 1 2 … [--shot]` | Opens lessons as the instructor; reports script errors and broken icons; `--shot` saves full pages. |

Using an icon:

- In a deck figure: `D.ico(name, x, y, w, h, { align, flip, op })` inside `svg()`. The figure's corner gets the credit line
  automatically. The CC0 BioCartoon set and PhyloPic silhouettes are one-ink (`mono`) and invert on the chalkboard.
- As a whole slide picture: a `photo` item with `img: 'bc/name.svg'` and `mono: true` for one-ink icons.
- In a lesson: `pics` on `Kit.run` / `Kit.extra` (exact label text → icon), `pic` on a stage, a pick question, a classify
  card object or a drill card, a third element on a classify item (`["text", bin, "icon"]`), or `Kit.ico(ctx, …)` on a
  canvas. See the header of `app/assets/kit.js`.
