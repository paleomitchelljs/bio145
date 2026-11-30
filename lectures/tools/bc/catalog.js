/* Set up BC_CAT (default ~/.cache/biocartoon): download BioCartoon's catalog (a SQLite file, ~40 MB unzipped) and the two
   node modules the other tools use. node lectures/tools/bc/catalog.js */
const path = require('path'), os = require('os'), fs = require('fs'), { execFileSync } = require('child_process');
const CAT = process.env.BC_CAT || path.join(os.homedir(), '.cache', 'biocartoon');
fs.mkdirSync(CAT, { recursive: true });
const v = execFileSync('curl', ['-sf', 'https://assets.biocartoon.com/catalog/version.txt']).toString().trim();
const have = fs.existsSync(path.join(CAT, 'version.txt')) && fs.readFileSync(path.join(CAT, 'version.txt'), 'utf8').trim();
if (have !== v) {
  execFileSync('curl', ['-sf', '-o', path.join(CAT, 'assets.sqlite.gz'), 'https://assets.biocartoon.com/catalog/assets.sqlite.gz']);
  execFileSync('gunzip', ['-f', path.join(CAT, 'assets.sqlite.gz')]);
  fs.writeFileSync(path.join(CAT, 'version.txt'), v);
  console.log('catalog', v);
} else console.log('catalog up to date', v);
if (!fs.existsSync(path.join(CAT, 'node_modules', 'puppeteer-core'))) {
  fs.writeFileSync(path.join(CAT, 'package.json'), '{"private":true}');
  execFileSync('npm', ['install', '--prefix', CAT, '@resvg/resvg-js@2.6.2', 'puppeteer-core@23.11.1'], { stdio: 'inherit' });
}
