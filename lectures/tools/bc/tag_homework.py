"""Tag homework lessons with BioCartoon icons.  spec = { n: { 'pics': {...}, 'stage': {title: [icons]}, 'items': {text: icon} } }"""
import json, re, sys
import os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
ICONS = json.load(open(ROOT + '/lectures/img/bc/credits.json'))

def js(s):
    return json.dumps(s, ensure_ascii=False)

def tag(n, pics=None, stage=None, items=None, qs=None):
    p = f'{ROOT}/app/lessons/lesson{n}.html'
    s = open(p).read()
    used = set((pics or {}).values()) | {i for v in (stage or {}).values() for i in v} | set((items or {}).values()) | {i for v in (qs or {}).values() for i in ([v] if isinstance(v, str) else v)}
    bad = [u for u in used if u not in ICONS]
    if bad:
        sys.exit(f'lesson{n}: unknown icons {bad}')
    if pics:
        body = '{ ' + ', '.join(f'{js(k)}: {js(v)}' for k, v in pics.items()) + ' }'
        if 'pics: {' in s:
            s = re.sub(r'pics: \{[^}]*\}', 'pics: ' + body, s, count=1)
        elif 'Kit.run({ ' in s:
            s = s.replace('Kit.run({ ', 'Kit.run({ pics: ' + body + ', ', 1)
        elif 'Kit.extra({' in s:
            s = s.replace('Kit.extra({', 'Kit.extra({ pics: ' + body + ',', 1)
        else:
            sys.exit(f'lesson{n}: no Kit call')
    for title, ics in (stage or {}).items():
        pat = f'title: {js(title)}, '
        if s.count(pat) != 1:
            sys.exit(f'lesson{n}: title {title!r} found {s.count(pat)}x')
        val = js(ics[0]) if len(ics) == 1 else '[' + ', '.join(js(i) for i in ics) + ']'
        i = s.index(pat) + len(pat)
        if s[i:i + 5] == 'pic: ':
            s = s[:i] + re.sub(r'^pic: (\[[^\]]*\]|"[^"]*"), ', '', s[i:], count=1)
        s = s[:i] + f'pic: {val}, ' + s[i:]
    for text, ic in (items or {}).items():
        pat = re.compile(r'\[' + re.escape(js(text)) + r', (\d+|"[^"]*")(?:, "[^"]*")?\]')
        m = pat.findall(s)
        if len(m) != 1:
            sys.exit(f'lesson{n}: item {text!r} found {len(m)}x')
        s = pat.sub(lambda mm: '[' + js(text) + ', ' + mm.group(1) + ', ' + js(ic) + ']', s)
    for qtext, ic in (qs or {}).items():
        pat = '{ q: ' + js(qtext) + ', '
        if s.count(pat) != 1:
            sys.exit(f'lesson{n}: question {qtext!r} found {s.count(pat)}x')
        val = js(ic) if isinstance(ic, str) else '[' + ', '.join(js(i) for i in ic) + ']'
        s = s.replace(pat, pat + f'pic: {val}, ')
    open(p, 'w').write(s)
    print(f'lesson{n}: ok')
