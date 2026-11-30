"""Rewrite the BioCartoon section of lectures/img/CREDITS.md from lectures/img/bc/credits.json, with where each icon is
used (decks: D.ico / img: 'bc/...' in lecNN; homework: pics / pic names in app/lessons). Run after adding icons:
    python3 lectures/tools/bc_credits.py"""
import json, os, re, glob
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
man = json.load(open(f'{R}/lectures/img/bc/credits.json'))
srcs = {}
for f in sorted(glob.glob(f'{R}/lectures/lec*/figs.js') + glob.glob(f'{R}/lectures/lec*/content.js') + [f'{R}/lectures/shared/figs-common.js']):
    srcs[f] = open(f).read()
lessons = {f: open(f).read() for f in sorted(glob.glob(f'{R}/app/lessons/lesson*.html'), key=lambda p: int(re.findall(r'\d+', os.path.basename(p))[0]))}
def used(name):
    out = []
    pat = re.compile(r"['\"]" + re.escape(name) + r"['\"]|bc/" + re.escape(name) + r"\.")
    for f, s in srcs.items():
        if pat.search(s):
            m = re.search(r'lec(\d\d)', f)
            out.append(('lecture ' + str(int(m.group(1)))) if m else 'shared figures')
    for f, s in lessons.items():
        if pat.search(s):
            out.append('homework ' + re.findall(r'\d+', os.path.basename(f))[0])
    return ', '.join(dict.fromkeys(out)) or '(not used yet)'
rows = []
for k in sorted(man):
    v = man[k]
    rows.append(f"| {v['f']} | {v['title']} | {v['src']}{' (' + v['author'] + ')' if v.get('author') and v['author'] != v['src'] else ''} | {v['lic']} | {used(k)} |")
section = ('## BioCartoon icons (`img/bc/`)\n\n'
  'From the BioCartoon catalog (https://biocartoon.com), which gathers openly licensed scientific illustrations and keeps\n'
  'each one\'s own license. Most are BioCartoon\'s own CC0 set (one blue-gray ink; inverted on the chalkboard); the rest are\n'
  'Bioicons (mostly Servier Medical Art, CC BY 3.0; some CC0 or CC BY 4.0), the Reactome icon library (CC BY 4.0), NIAID\n'
  'BioArt (public domain) and PhyloPic silhouettes (CC0). The full credit line for each, as BioCartoon gives it, is in\n'
  '`img/bc/credits.json`. Decks credit icons automatically in the corner of each figure that uses them\n'
  '(`shared/chem.js` svg()); homework icons are decoration on labels and are credited here.\n\n'
  '| File | Title | Source | License | Used in |\n|---|---|---|---|---|\n' + '\n'.join(rows) + '\n')
p = f'{R}/lectures/img/CREDITS.md'
s = open(p).read()
if '## BioCartoon icons' in s:
    s = re.sub(r'## BioCartoon icons \(`img/bc/`\)\n.*?(?=\n## |\Z)', section.rstrip('\n') + '\n', s, flags=re.S)
else:
    s = s.rstrip('\n') + '\n\n' + section
open(p, 'w').write(s)
print(len(rows), 'icons;', sum(1 for r in rows if 'not used yet' in r), 'unused')
