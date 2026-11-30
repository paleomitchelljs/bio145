const path = require('path'), os = require('os'), fs = require('fs');
/* BioCartoon tools for the lecture decks and homework (see lectures/tools/bc/README.md). The catalog and the node modules
   live outside the repo, in BC_CAT (default ~/.cache/biocartoon): node lectures/tools/bc/catalog.js sets it up. */
const CAT = process.env.BC_CAT || path.join(os.homedir(), '.cache', 'biocartoon');
const req = (m) => { try { return require(m); } catch (e) { return require(path.join(CAT, 'node_modules', m)); } };
const REPO = path.resolve(__dirname, '..', '..', '..');
// usage: node sheet.js "fts query" [limit] [sources comma] -> writes sheet.png, prints index table
const { execFileSync } = require('child_process');
const { Resvg } = req('@resvg/resvg-js');
const DB = path.join(CAT, 'assets.sqlite');
const CACHE = path.join(CAT, 'thumbs'); fs.mkdirSync(CACHE, { recursive: true });
const [q, lim = '24', srcs = 'bioart,servier,bioicons,scidraw,togotv,reactome,user,healthicons,phylopic', out = 'sheet'] = process.argv.slice(2);
const srcList = srcs.split(',').map((s) => `'${s}'`).join(',');
const sql = `with h as (select a.id,a.source,a.title,a.license,coalesce(a.thumb_key,a.png_key) k,a.svg_key,a.png_width,a.png_height,coalesce(a.grp,a.source||a.title) g, bm25(assets_fts, 10, 1, 3, 2, 1) sc from assets_fts f join assets a on a.rowid=f.rowid
 where assets_fts match '${q.replace(/'/g, "''")}' and a.dup=0 and a.source in (${srcList}) and a.license not like '%SA%')
 select id,source,title,license,k,svg_key,png_width,png_height from h where id in (select id from (select id, row_number() over (partition by g order by sc, id) rn from h) where rn=1) order by sc limit ${lim}`;
const rows = execFileSync('sqlite3', ['-separator', '\t', DB, sql]).toString().trim().split('\n').filter(Boolean).map((l) => l.split('\t'));
const C = 6, W = 220, H = 240;
let body = '';
rows.forEach((r, i) => {
  const [id, src, title, lic, key] = r;
  const f = path.join(CACHE, key.replace(/\//g, '_'));
  if (!fs.existsSync(f)) { try { execFileSync('curl', ['-sf', '-o', f, `https://assets.biocartoon.com/${key}`]); } catch (e) { return; } }
  const b64 = fs.readFileSync(f).toString('base64');
  const x = (i % C) * W, y = Math.floor(i / C) * H;
  body += `<rect x="${x + 4}" y="${y + 4}" width="${W - 8}" height="${H - 8}" fill="#fff" stroke="#ccc"/><image href="data:image/png;base64,${b64}" x="${x + 10}" y="${y + 10}" width="${W - 20}" height="${H - 60}" preserveAspectRatio="xMidYMid meet"/>` +
    `<text x="${x + 10}" y="${y + H - 30}" font-size="15" font-family="Helvetica" font-weight="bold">${i} ${src}</text><text x="${x + 10}" y="${y + H - 12}" font-size="12" font-family="Helvetica">${title.slice(0, 30).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
  console.log(`${i}\t${id}\t${src}\t${lic}\t${title}\t${r[6]}x${r[7]}\t${r[5] ? 'svg' : 'png'}`);
});
const rowsN = Math.ceil(rows.length / C) || 1;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${C * W}" height="${rowsN * H}"><rect width="100%" height="100%" fill="#eee"/>${body}</svg>`;
fs.writeFileSync(path.join(CAT, `${out}.png`), new Resvg(svg, { font: { loadSystemFonts: true } }).render().asPng());
