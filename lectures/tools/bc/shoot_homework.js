const path = require('path'), os = require('os'), fs = require('fs');
/* BioCartoon tools for the lecture decks and homework (see lectures/tools/bc/README.md). The catalog and the node modules
   live outside the repo, in BC_CAT (default ~/.cache/biocartoon): node lectures/tools/bc/catalog.js sets it up. */
const CAT = process.env.BC_CAT || path.join(os.homedir(), '.cache', 'biocartoon');
const req = (m) => { try { return require(m); } catch (e) { return require(path.join(CAT, 'node_modules', m)); } };
const REPO = path.resolve(__dirname, '..', '..', '..');
// node hw.js 1 2 3 [--shot] : open each lesson as the instructor (all stages open), report errors and broken icons; --shot saves full-page PNGs
const puppeteer = req('puppeteer-core');
const args = process.argv.slice(2), shot = args.includes('--shot'), ns = args.filter(a => a !== '--shot');
const ROOT = path.join(REPO, 'app/lessons'), OUT = path.join(CAT, 'shots', 'hw'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--allow-file-access-from-files'] });
  for (const n of ns) {
    const p = await b.newPage(); await p.setViewport({ width: 1300, height: 900 });
    const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
    await p.goto(`file://${ROOT}/lesson${n}.html`); await p.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
    await p.goto(`file://${ROOT}/lesson${n}.html`);
    await p.waitForSelector('#score-name-input', { timeout: 5000 }).catch(() => {});
    await p.type('#score-name-input', 'jmitchell').catch(() => {}); await p.click('#score-name-confirm').catch(() => {});
    await new Promise(r => setTimeout(r, 1500));
    const info = await p.evaluate(() => { const imgs = [...document.querySelectorAll('img.kit-ico, img.kit-pic, img.kit-binpic, img.kit-cardpic, img.kit-qpic')];
      return { icons: imgs.length, broken: imgs.filter(i => i.complete && !i.naturalWidth).map(i => i.src.split('/').pop()), locked: document.querySelectorAll('section.stage.stage-locked').length }; });
    console.log(`lesson${n}`, JSON.stringify(info), errs.length ? 'ERR ' + [...new Set(errs)].slice(0, 3).join(' | ') : 'ok');
    if (shot) await p.screenshot({ path: path.join(OUT, `lesson${n}.png`), fullPage: true });
    await p.close();
  }
  await b.close();
})();
