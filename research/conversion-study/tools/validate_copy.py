#!/usr/bin/env python3
"""Validate the copy study cards: heading format, required fields, duplicate IDs, counts per file.

  python3 research/conversion-study/tools/validate_copy.py
"""
import collections
import glob
import os
import re
import sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'copy'))
RULE_FIELDS = ['Regola', 'Perché funziona', 'Come si scrive', 'Evidenza', 'Collegamenti', 'Fonti']
SWIPE_FIELDS = ['Testo', 'Fonte', 'Cosa mostra']
HEAD = re.compile(r'^### ([A-Z]{2}-\d{3}) · (.+)$')

ids = collections.Counter()
problems, counts = [], collections.Counter()
for path in sorted(glob.glob(os.path.join(ROOT, '*', '*.md'))):
    rel = os.path.relpath(path, ROOT)
    if rel.startswith('sources/'):
        continue
    text = open(path, encoding='utf-8').read()
    blocks = re.split(r'^(?=### )', text, flags=re.M)
    for b in blocks:
        if not b.startswith('### '):
            continue
        first = b.split('\n', 1)[0]
        m = HEAD.match(first)
        if not m:
            problems.append(f'{rel}: bad heading "{first[:70]}"')
            continue
        cid = m.group(1)
        ids[cid] += 1
        counts[rel] += 1
        need = SWIPE_FIELDS if cid.startswith('SW') else RULE_FIELDS
        for f in need:
            if f'- **{f}' not in b:
                problems.append(f'{rel}: {cid} missing "{f}"')
dups = [i for i, n in ids.items() if n > 1]
for rel, n in sorted(counts.items()):
    print(f'{n:4d}  {rel}')
print(f'\n{sum(counts.values())} cards in {len(counts)} files · {len(dups)} duplicate IDs · {len(problems)} problems')
for d in dups:
    print('  duplicate', d)
for p in problems[:60]:
    print('  ', p)
sys.exit(1 if dups or problems else 0)
