const path = require('path'), os = require('os'), fs = require('fs');
/* BioCartoon tools for the lecture decks and homework (see lectures/tools/bc/README.md). The catalog and the node modules
   live outside the repo, in BC_CAT (default ~/.cache/biocartoon): node lectures/tools/bc/catalog.js sets it up. */
const CAT = process.env.BC_CAT || path.join(os.homedir(), '.cache', 'biocartoon');
const req = (m) => { try { return require(m); } catch (e) { return require(path.join(CAT, 'node_modules', m)); } };
const REPO = path.resolve(__dirname, '..', '..', '..');
// usage: node get.js ID name [ID name ...] -> lectures/img/bc/name.(svg|png); records the credit in lectures/img/bc/credits.json
// and regenerates lectures/shared/bc.js (Deck.bc = { name: { f, w, h, credit, by } }).
const { execFileSync } = require('child_process');
const DB = path.join(CAT, 'assets.sqlite');
const IMG = path.join(REPO, 'lectures/img/bc');
const JS = path.join(REPO, 'lectures/shared/bc.js');
fs.mkdirSync(IMG, { recursive: true });
const man = fs.existsSync(path.join(IMG, 'credits.json')) ? JSON.parse(fs.readFileSync(path.join(IMG, 'credits.json'), 'utf8')) : {};
const a = process.argv.slice(2);
for (let i = 0; i < a.length; i += 2) {
  const [id, name] = [a[i], a[i + 1]];
  const [src, title, lic, credit, svgk, pngk, pw, ph, svgb, author, url, srcname] = execFileSync('sqlite3', ['-separator', '\t', DB,
    `select source,title,license,credit,coalesce(svg_key,''),coalesce(png_key,''),png_width,png_height,coalesce(svg_bytes,0),coalesce(author,''),coalesce(source_url,''),source_name from assets where id='${id}'`]).toString().trim().split('\t');
  let useSvg = svgk && +svgb < 600000 && !process.env.PNG;
  const key = useSvg ? svgk : pngk, f = `${name}.${useSvg ? 'svg' : 'png'}`;
  execFileSync('curl', ['-sf', '-o', path.join(IMG, f), `https://assets.biocartoon.com/${key}`]);
  let w = +pw, h = +ph;
  if (useSvg) { // read the viewBox for the aspect ratio
    const t = fs.readFileSync(path.join(IMG, f), 'utf8').slice(0, 4000);
    const vb = t.match(/viewBox="\s*([-\d.e]+)[ ,]+([-\d.e]+)[ ,]+([-\d.e]+)[ ,]+([-\d.e]+)/);
    if (vb) { w = +vb[3]; h = +vb[4]; }
    if (/<script/i.test(fs.readFileSync(path.join(IMG, f), 'utf8'))) { console.log('SCRIPT IN SVG, removed', f, '- rerun with PNG=1'); fs.unlinkSync(path.join(IMG, f)); continue; }
  }
  for (const k of Object.keys(man)) if (man[k].f !== f && k === name) delete man[k];
  man[name] = { id, f, w: Math.round(w), h: Math.round(h), title, lic, src: srcname, author, url, credit, by: !/^(PD|CC0)/.test(lic), mono: src === 'user' || src === 'phylopic' };
  console.log(name, f, w, h, lic, title);
}
fs.writeFileSync(path.join(IMG, 'credits.json'), JSON.stringify(man, null, 1));
const lite = Object.fromEntries(Object.entries(man).sort().map(([k, v]) => [k, { f: v.f, w: v.w, h: v.h, by: v.by, mono: v.mono, src: v.src, lic: v.lic, author: v.author }]));
fs.writeFileSync(JS, `/* BioCartoon icons in img/bc/ (generated from img/bc/credits.json; full credit lines there and in img/CREDITS.md).\n * by: true when the license asks for credit on the slide. */\n(function (root) { (root.Deck = root.Deck || {}).bc = ${JSON.stringify(lite, null, 0).replace(/\},"/g, '},\n  "')}; })(this);\n`);
