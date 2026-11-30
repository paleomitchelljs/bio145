const path = require('path'), os = require('os'), fs = require('fs');
/* BioCartoon tools for the lecture decks and homework (see lectures/tools/bc/README.md). The catalog and the node modules
   live outside the repo, in BC_CAT (default ~/.cache/biocartoon): node lectures/tools/bc/catalog.js sets it up. */
const CAT = process.env.BC_CAT || path.join(os.homedir(), '.cache', 'biocartoon');
const req = (m) => { try { return require(m); } catch (e) { return require(path.join(CAT, 'node_modules', m)); } };
const REPO = path.resolve(__dirname, '..', '..', '..');
// usage: node shoot.js NN [segs comma|all] [theme light|dark] -> shots/lecNN/sSS.png (last build of each segment), plus grid sheets lecNN-gK.png
const puppeteer = req('puppeteer-core');
const { Resvg } = req('@resvg/resvg-js');
const [nn, which = 'all', theme = 'light', mode = 'last'] = process.argv.slice(2);
const ROOT = path.join(REPO, 'lectures');
const OUT = path.join(CAT, 'shots', 'lec' + nn); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--allow-file-access-from-files'] });
  const p = await b.newPage(); await p.setViewport({ width: 1600, height: 900 });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }]);
  const url = `file://${ROOT}/lec${nn}/index.html?preview=1`;
  await p.goto(url + '#0'); await new Promise((r) => setTimeout(r, 500));
  const segs = await p.evaluate(() => Deck.content.segments.map((s) => ({ id: s.id, n: s.builds.length, x: s.builds.filter((q) => q.extra).length, title: s.title })));
  const pick = which === 'all' ? segs.map((_, i) => i) : which.split(',').map(Number);
  const shots = [];
  for (const i of pick) {
    const builds = mode === 'every' ? [...Array(segs[i].n).keys()] : [Math.max(0, segs[i].n - 1)];
    for (const bb of builds) {
      await p.goto('about:blank');
      await p.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
      await p.goto(`${url}#${segs[i].x ? 'all' : `${i}.${bb}`}`);
      await new Promise((r) => setTimeout(r, 450));
      if (segs[i].x) { await p.evaluate((i, bb) => { for (let k = 0; k < 500; k++) { const w = Deck.where(); if (w.s === i && w.b === bb) break; Deck.next(); } }, i, bb); await new Promise((r) => setTimeout(r, 450)); }
      const f = path.join(OUT, `s${String(i).padStart(2, '0')}b${String(bb).padStart(2, '0')}.png`);
      await p.screenshot({ path: f }); shots.push([f, `${i}.${bb} ${segs[i].id}`]);
    }
  }
  await b.close();
  console.log(segs.map((s, i) => `${i} ${s.id} (${s.n}${s.x ? ', ' + s.x + 'x' : ''}) ${s.title}`).join('\n'));
  if (errs.length) console.log('ERRORS:', [...new Set(errs)].slice(0, 8).join('\n'));
  // 3x3 grid sheets
  for (let g = 0; g * 9 < shots.length; g++) {
    const part = shots.slice(g * 9, g * 9 + 9);
    const body = part.map(([f, lab], k) => { const x = (k % 3) * 534, y = Math.floor(k / 3) * 322;
      return `<image href="data:image/png;base64,${fs.readFileSync(f).toString('base64')}" x="${x}" y="${y + 18}" width="532" height="300"/><text x="${x + 6}" y="${y + 15}" font-size="15" font-family="Helvetica" font-weight="bold">${lab}</text>`; }).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="966"><rect width="100%" height="100%" fill="#999"/>${body}</svg>`;
    fs.writeFileSync(path.join(CAT, 'shots', `lec${nn}-${theme}-g${g}.png`), new Resvg(svg, { font: { loadSystemFonts: true } }).render().asPng());
  }
  console.log('sheets:', Math.ceil(shots.length / 9));
})();
