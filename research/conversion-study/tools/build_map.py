#!/usr/bin/env python3
"""Regenerate map.md and map.html (Markmap) from atlas/data.js.

Run tools/build_atlas.py first, then:
  python3 research/conversion-study/tools/build_map.py
"""
import collections
import json
import os

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))


def load():
    with open(os.path.join(ROOT, 'atlas', 'data.js'), encoding='utf-8') as fh:
        s = fh.read()
    return json.loads(s[s.index('=') + 1:].rstrip().rstrip(';'))


def main():
    d = load()
    by_branch = collections.defaultdict(list)
    for c in d['cards']:
        by_branch[c['branch']].append(c)
    rules_by_branch = collections.defaultdict(list)
    for r in d['design']:
        for b in r['branches']:
            rules_by_branch[b].append(r)
    topics = collections.OrderedDict()
    for r in d['design']:
        topics.setdefault(r['topicTitle'], []).append(r)

    out = ['---', 'markmap:', '  colorFreezeLevel: 3', '  initialExpandLevel: 2', '  maxWidth: 320', '---', '',
           '# Studio sulla conversione', '',
           f"## Principi e tecniche ({len(d['cards'])})"]
    for b, label in d['branches'].items():
        cards = by_branch.get(b, [])
        if not cards:
            continue
        g = collections.Counter(c['grade'] for c in cards)
        out.append(f"### {b} · {label} ({len(cards)} · A{g['A']} B{g['B']} C{g['C']} D{g['D']})")
        for kind in ('principio', 'tecnica', 'framework'):
            ks = [c for c in cards if c['kind'] == kind]
            if not ks:
                continue
            out.append(f"#### {kind} ({len(ks)})")
            for c in sorted(ks, key=lambda c: ('ABCD?'.index(c['grade']), c['id'])):
                out.append(f"- `{c['id']}` {c['grade']} · {c['name']}")
        dr = rules_by_branch.get(b, [])
        if dr:
            out.append(f"#### regole di design collegate ({len(dr)})")
            for r in dr:
                out.append(f"- `{r['code']}` {r['name']}")
    out += ['', f"## Regole di design ({len(d['design'])})"]
    for t, rs in topics.items():
        out.append(f"### {t} ({len(rs)})")
        for r in rs:
            out.append(f"- `{r['code']}` {r['strength'].lower()} · {r['name']}")
    out += ['', f"## Blueprint ({len(d['blueprints'])})"]
    for bp in d['blueprints']:
        out.append(f"- {bp['title']} · {len(bp['refs'])} regole citate")
    g = collections.Counter(s['group'] for s in d['sources'])
    out += ['', f"## Fonti ({len(d['sources'])})"] + [f"- {k} ({v})" for k, v in g.most_common()]
    md = '\n'.join(out) + '\n'
    with open(os.path.join(ROOT, 'map.md'), 'w', encoding='utf-8') as fh:
        fh.write(md)
    html = f"""<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mappa dello studio sulla conversione</title>
<style>
  html, body {{ margin: 0; height: 100%; background: #f4f6f8; font-family: ui-sans-serif, -apple-system, sans-serif; }}
  .markmap {{ width: 100vw; height: 100vh; }}
  .markmap > svg {{ width: 100%; height: 100%; }}
  .hint {{ position: fixed; bottom: 12px; left: 16px; font-size: 12px; color: #555; }}
</style>
<script src="https://cdn.jsdelivr.net/npm/markmap-autoloader@0.18"></script>
</head>
<body>
<div class="markmap">
<script type="text/template">
{md}</script>
</div>
<p class="hint">Generata da tools/build_map.py · clic sul pallino per aprire un ramo · scroll per zoom · per la ricerca usa atlas/index.html</p>
</body>
</html>
"""
    with open(os.path.join(ROOT, 'map.html'), 'w', encoding='utf-8') as fh:
        fh.write(html)
    print(f"map.md: {len(out)} lines")


if __name__ == '__main__':
    main()
