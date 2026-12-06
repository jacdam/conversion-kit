#!/usr/bin/env python3
"""Builds landing/home.html from home.src.html, inlining every card cited in data-rules (sections SX, templates FX,
copy and design rules, principles).

The rule text comes from the study (research/conversion-study/), so the page never paraphrases a rule.
Run from anywhere:  python3 sites/conversion-library/landing/build-home.py
"""
import glob
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
STUDY = os.path.normpath(os.path.join(HERE, '..', '..', '..', 'research', 'conversion-study'))


def clean(s):
    s = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', s).replace('**', '').replace('*', '')
    return re.sub(r'\s+', ' ', s).strip()


def short(s, n=240):
    return s if len(s) <= n else s[:n].rsplit(' ', 1)[0] + '…'


def find(rule_id):
    if rule_id.startswith('design:'):
        return find_design(rule_id[7:])
    digest = open(os.path.join(STUDY, 'principles', 'DIGEST.md'), encoding='utf-8').read()
    m = re.search(r'^- `' + rule_id + r'` \*\*(.+?)\*\* — (.*) `([ABCD])`$', digest, re.M)
    if m:
        for f in glob.glob(os.path.join(STUDY, 'principles', '*.md')):
            t = open(f, encoding='utf-8').read()
            c = re.search(r'^### .* · ' + rule_id + r'$(.*?)(?=^### |\Z)', t, re.M | re.S)
            if c:
                e = re.search(r'- \*\*Evidenza:\*\* (.*?)(?=\n- \*\*)', c.group(1), re.S)
                grade = {'A': 'voto A', 'B': 'voto B', 'C': 'voto C', 'D': 'voto D'}[m.group(3)]
                return dict(n=clean(m.group(1)), r=clean(m.group(2)), g=grade, l='principio',
                            e=short(clean(e.group(1))) if e else '', f=os.path.relpath(f, os.path.dirname(STUDY)))
    for f in glob.glob(os.path.join(STUDY, 'copy', '*', '*.md')) + glob.glob(os.path.join(STUDY, 'design', 'rules', '*.md')):
        if '/copy/sources/' in f:
            continue
        t = open(f, encoding='utf-8').read()
        m = re.search(r'^### ' + rule_id + r' · (.+)$', t, re.M)
        if not m:
            continue
        b = t[m.end():].split('\n### ')[0]
        r = re.search(r'- \*\*Regola\.\*\* (.*?)(?=\n- \*\*)', b, re.S)
        e = re.search(r'- \*\*Evidenza\.\*\* (.*?)(?=\n- \*\*|\Z)', b, re.S)
        ev = clean(e.group(1)) if e else ''
        g = next((x for x in ['FORTE', 'PRACTITIONER', 'CONVENZIONE', 'MITO'] if x in ev[:40]), '').lower()
        names = {'forte': 'prova forte', 'practitioner': 'da testare', 'convenzione': 'prassi', 'mito': 'mito'}
        return dict(n=clean(m.group(1)), r=clean(r.group(1)) if r else '', g=names.get(g, ''), e=short(ev),
                    l='copy' if '/copy/' in f else 'design', f=os.path.relpath(f, os.path.dirname(STUDY)))
    raise SystemExit('rule not found in the study: ' + rule_id)


def find_design(rule_id):
    names = {'forte': 'prova forte', 'practitioner': 'da testare', 'convenzione': 'prassi', 'mito': 'mito'}
    for f in glob.glob(os.path.join(STUDY, 'design', 'rules', '*.md')):
        t = open(f, encoding='utf-8').read()
        m = re.search(r'^### ' + rule_id + r' · (.+)$', t, re.M)
        if not m:
            continue
        b = t[m.end():].split('\n### ')[0]
        r = re.search(r'- \*\*Regola\.\*\* (.*?)(?=\n- \*\*)', b, re.S)
        e = re.search(r'- \*\*Evidenza\.\*\* (.*?)(?=\n- \*\*|\Z)', b, re.S)
        ev = clean(e.group(1)) if e else ''
        g = next((x for x in ['FORTE', 'PRACTITIONER', 'CONVENZIONE', 'MITO'] if x in ev[:40]), '').lower()
        return dict(n=clean(m.group(1)), r=clean(r.group(1)) if r else '', g=names.get(g, ''), e=short(ev), l='design',
                    f=os.path.relpath(f, os.path.dirname(STUDY)))
    raise SystemExit('design rule not found: ' + rule_id)


def find_swipe(sid):
    for f in glob.glob(os.path.join(STUDY, 'copy', 'swipe', '*.md')):
        t = open(f, encoding='utf-8').read()
        m = re.search(r'^### ' + sid + r' · (.+)$', t, re.M)
        if not m:
            continue
        b = t[m.end():].split('\n### ')[0]
        tx = re.search(r'- \*\*Testo\.\*\* (.*?)(?=\n- \*\*)', b, re.S)
        src = re.search(r'- \*\*Fonte\.\*\* (.*?)(?=\n- \*\*)', b, re.S)
        url = re.search(r'\((https?://[^)\s]+)\)', src.group(1)) if src else None
        return dict(n=clean(m.group(1)), t=clean(tx.group(1)) if tx else '', u=url.group(1) if url else '',
                    f=os.path.relpath(f, os.path.dirname(STUDY)))
    raise SystemExit('swipe example not found: ' + sid)


def main():
    src = open(os.path.join(HERE, 'home.src.html'), encoding='utf-8').read()
    ids = sorted({i for grp in re.findall(r'data-rules="([^"]+)"', src) for i in grp.split()})
    rules = {i: find(i) for i in ids}
    for v in rules.values():
        v['f'] = 'research/' + v['f'] if not v['f'].startswith('research/') else v['f']
    out = src.replace('__RULES__', json.dumps(rules, ensure_ascii=False, separators=(',', ':')))
    open(os.path.join(HERE, 'home.html'), 'w', encoding='utf-8').write(out)
    print(f'home.html: {len(rules)} rule cards inlined')

    # Annotated copy review: same page + copy-notes.json + every cited card and swipe example.
    notes = json.load(open(os.path.join(HERE, 'copy-notes.json'), encoding='utf-8'))
    cited = {i for n in notes['notes'] + [notes['voice']] for i in n['da']}
    swipes = {i for n in notes['notes'] + [notes['voice']] for i in n['ispirazione']}
    cards = {i: rules.get(i) or find(i) for i in sorted(cited)}
    sw = {i: find_swipe(i) for i in sorted(swipes)}
    payload = json.dumps({'notes': notes, 'cards': cards, 'swipe': sw}, ensure_ascii=False, separators=(',', ':'))
    review = out.replace('<meta name="robots" content="noindex" />', '<meta name="robots" content="noindex" />\n<link rel="stylesheet" href="copy-review.css" />')
    review = review.replace('</body>', f'<script>window.COPYNOTES = {payload};</script>\n<script src="copy-review.js"></script>\n</body>')
    open(os.path.join(HERE, 'home-copy.html'), 'w', encoding='utf-8').write(review)
    print(f'home-copy.html: {len(notes["notes"])} notes, {len(cards)} cards, {len(sw)} swipe examples')


if __name__ == '__main__':
    main()
