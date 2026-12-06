#!/usr/bin/env python3
"""Builds research/conversion-study/report/index.html: the marketing brief of the conversion study.

Reads the study (sources, principles, design rules, copy library, skills) so every number on the page is counted,
not typed. Run from anywhere:  python3 research/conversion-study/tools/build_report.py
"""
import collections
import glob
import html
import json
import os
import re

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
WS = os.path.normpath(os.path.join(ROOT, '..', '..'))
OUT = os.path.join(ROOT, 'report', 'index.html')


def read(p):
    with open(p, encoding='utf-8') as fh:
        return fh.read()


def clean(s):
    s = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'\1', s or '')
    return re.sub(r'\s+', ' ', s.replace('**', '').replace('`', '')).strip()


def url_of(cells):
    for v in cells.values():
        m = re.search(r'https?://[^\s|)\]>]+', v or '')
        if m:
            return m.group(0).rstrip('.,;')
        m = re.search(r'\b(?:www\.)?[a-z0-9-]+\.(?:com|org|io|co|net|design|it|de|edu|uk|ai)(?:/[^\s|)]*)?', v or '')
        if m and ' ' not in m.group(0):
            return 'https://' + m.group(0)
    return ''


def tables(path):
    rows, hdr, sec = [], None, ''
    for line in read(path).split('\n'):
        if line.startswith('## ') or line.startswith('### '):
            sec, hdr = line.lstrip('#').strip(), None
            continue
        if line.startswith('|'):
            cells = [c.strip() for c in line.strip().strip('|').split('|')]
            if hdr is None:
                hdr = cells
                continue
            if set(''.join(cells)) <= set('-: '):
                continue
            rows.append((sec, dict(zip(hdr, cells))))
        elif not line.strip():
            hdr = None
    return rows


FIRST = ['Titolo', 'Studio', 'Nome', 'Ricercatore', 'Categoria']
WHO = ['Autore', 'Autori', 'Autore / Org', 'Autore / editore', 'Affiliazione', 'Erogatore', 'Host', 'Focus', 'Strumenti']
SKIP_SEC = ('Rimoss', 'Rimosse', 'Non trovat')


def norm_source(sec, c, group):
    if 'Motivo' in c or 'Voce' in c and len(c) <= 3:
        return None
    if any(sec.startswith(x) for x in SKIP_SEC):
        return None
    title = next((c[k] for k in FIRST if c.get(k)), '')
    who = next((c[k] for k in WHO if c.get(k) and c.get(k) != title), '')
    if not title and who:
        title, who = who, ''
    if not title:
        return None
    year = next((c[k] for k in ('Anno', 'Anno / edizioni') if c.get(k)), '')
    state = c.get('Stato', '')
    st = 'verificata' if re.search(r'verificat|estratt', state, re.I) else ('non trovata' if re.search(r'non trovat|^non$', state, re.I) else 'da verificare')
    kind = c.get('Tipo', '') or group
    ym = re.findall(r'(?:19|20)\d\d', year)
    year = ' / '.join(dict.fromkeys(ym[:2])) if ym else ''
    return dict(t=clean(title)[:220], a=clean(who)[:140], y=year, k=clean(kind)[:40], u=url_of(c), s=st, g=group, sec=clean(sec)[:60])


def dedupe(items):
    seen, out = set(), []
    for it in items:
        key = (it['u'] or it['t'].lower())[:160]
        if key in seen:
            continue
        seen.add(key)
        out.append(it)
    return out


# ---------- sources ----------
GEN = {'01-books': 'Libri', '02-researchers': 'Ricercatori', '03-practitioners': 'Professionisti', '04-institutes-and-research': 'Istituti e ricerca',
       '05-pattern-libraries': 'Pattern library', '06-galleries-and-swipe-files': 'Gallerie e swipe file', '07-test-databases-and-case-studies': 'Database di A/B test',
       '08-papers': 'Paper scientifici', '09-courses-newsletters-podcasts': 'Corsi, newsletter, podcast', '10-tools': 'Strumenti'}
general = []
for f in sorted(glob.glob(os.path.join(ROOT, 'sources', '*.md'))):
    g = GEN.get(os.path.basename(f)[:-3], 'Altro')
    general += [x for x in (norm_source(s, c, g) for s, c in tables(f)) if x]
design_src = [x for x in (norm_source(s, c, 'Design') for s, c in tables(os.path.join(ROOT, 'design', 'sources.md'))) if x]
copy_src = [x for x in (norm_source(s, c, 'Copy') for s, c in tables(os.path.join(ROOT, 'copy', 'sources', 'rules.md')) + tables(os.path.join(ROOT, 'copy', 'sources', 'applied.md'))) if x]
general, design_src, copy_src = dedupe(general), dedupe(design_src), dedupe(copy_src)
for it in design_src:
    it['g'] = re.sub(r'^\d+\.\s*', '', it['sec'] or 'Design')
    it['t'] = it['t'].replace('*', '')
for it in copy_src + general:
    it['t'] = it['t'].replace('*', '')
for it in copy_src:
    k = it['k'].lower()
    it['g'] = ('Paper e meta-analisi' if 'paper' in k or 'meta' in k or 'preprint' in k else 'Libri' if 'libro' in k
               else 'Swipe file e archivi' if 'swipe' in k or 'archivio' in k or 'wayback' in k or 'snapshot' in k
               else 'Ricerca UX e guide' if 'nn/g' in k or 'guida' in k or 'style' in k else 'Articoli, pagine e dati')


# ---------- principles ----------
digest = read(os.path.join(ROOT, 'principles', 'DIGEST.md'))
cards = re.findall(r'^- `([A-Z]{2}-\d{3})` \*\*(.+?)\*\* — (.*) `([ABCD])`$', digest, re.M)
BR = {'FD': 'Fondamenti e bias', 'AT': 'Attenzione', 'SP': 'Social proof', 'AU': 'Autorità e fiducia', 'SC': 'Scarsità e urgenza', 'PR': 'Prezzo e offerta',
      'RR': 'Inversione del rischio', 'AF': 'Attrito e scelta', 'IP': 'Impegno progressivo', 'EM': 'Emozione e storia', 'RE': 'Reciprocità', 'PE': 'Pertinenza',
      'RC': 'Recupero', 'PC': 'Dopo la conversione', 'CP': 'Copywriting', 'DP': 'Dark pattern', 'FW': 'Framework'}
by_br = collections.defaultdict(collections.Counter)
for cid, n, r, g in cards:
    by_br[cid[:2]][g] += 1
grades = collections.Counter(g for *_, g in cards)
top_a = [(cid, clean(n), clean(r)) for cid, n, r, g in cards if g == 'A']


# ---------- design + copy layers ----------
def rule_files(pattern):
    out = []
    for f in sorted(glob.glob(pattern)):
        t = read(f)
        title = re.search(r'^# (.+)$', t, re.M)
        heads = re.findall(r'^### ([A-Z]{2,3}-\d{3}) · (.+)$', t, re.M)
        ev = re.findall(r'- \*\*Evidenza\.\*\* (FORTE|PRACTITIONER|CONVENZIONE|MITO)', t)
        out.append(dict(f=os.path.relpath(f, WS), t=clean(title.group(1)) if title else os.path.basename(f), n=len(heads),
                        ex=[clean(h[1]) for h in heads[:4]], prefix=heads[0][0][:-4] if heads else '', ev=collections.Counter(ev)))
    return out


design_rules = rule_files(os.path.join(ROOT, 'design', 'rules', '*.md'))
copy_rules = rule_files(os.path.join(ROOT, 'copy', 'rules', '*.md'))
copy_parts = {p: rule_files(os.path.join(ROOT, 'copy', p, '*.md')) for p in ('formulas', 'sections', 'elements', 'swipe')}
blueprints = [clean(re.search(r'^# (.+)$', read(f), re.M).group(1)).replace('Blueprint · ', '')
              for f in sorted(glob.glob(os.path.join(ROOT, 'design', 'blueprints', '*.md'))) if not f.endswith('README.md')]
checklist = read(os.path.join(ROOT, 'design', 'checklist.md'))
check_items = len(re.findall(r'^- \[ \]', checklist, re.M))
check_block = len(re.findall(r'^- \[ \] \*\*', checklist, re.M))
shots = len(glob.glob(os.path.join(ROOT, 'design', 'examples', '*.png')))


def myths(paths):
    out = []
    for f in paths:
        t = read(f)
        m = re.search(r'^## Miti.*?$(.*?)(?=^## |\Z)', t, re.M | re.S)
        if not m:
            continue
        for line in m.group(1).split('\n'):
            c = [x.strip() for x in line.strip().strip('|').split('|')]
            if len(c) >= 3 and line.startswith('|') and not set(''.join(c)) <= set('-: ') and not re.match(r'(Affermazione|Mito|Citazione|Claim)', c[0]):
                out.append((clean(c[0]).strip('"“”'), clean(c[1]), clean(c[-1]), os.path.basename(f)[:-3]))
    return out


design_myths = myths(sorted(glob.glob(os.path.join(ROOT, 'design', 'rules', '*.md'))))
copy_myths = [(clean(h), '', '', 'evidence-on-words') for h in re.findall(r'^### EV-03\d · (.+)$', read(os.path.join(ROOT, 'copy', 'rules', 'evidence-on-words.md')), re.M)]

lib = os.path.join(WS, 'sites', 'conversion-library', 'elements')
elements = len(re.findall(r"'[a-z-]+/[a-z0-9-]+\.js'", read(os.path.join(lib, 'manifest.js'))))
variants = sum(len(re.findall(r"^\s+id: '[a-z0-9-]+',\s*$", read(f), re.M)) - 1 for f in glob.glob(os.path.join(lib, '*', '*.js')))
skills = {}
for s in ['cs-conversion-strategy', 'cs-offer', 'cs-copy', 'cs-funnel', 'cs-audit', 'conversion-elements']:
    t = read(os.path.join(WS, '.github', 'skills', s, 'SKILL.md'))
    d = re.search(r'^description: "(.*)"$', t, re.M)
    skills[s] = clean(d.group(1)) if d else ''

data = dict(
    general=general, design=design_src, copy=copy_src,
    counts=dict(general=len(general), design=len(design_src), copy=len(copy_src), total=len(dedupe(general + design_src + copy_src)),
                verified=sum(1 for x in dedupe(general + design_src + copy_src) if x['s'] == 'verificata'),
                cards=len(cards), A=grades['A'], B=grades['B'], C=grades['C'], D=grades['D'],
                design_rules=sum(r['n'] for r in design_rules), copy_rules=sum(r['n'] for r in copy_rules),
                formulas=sum(r['n'] for r in copy_parts['formulas']), sections=sum(r['n'] for r in copy_parts['sections']),
                el_copy=sum(r['n'] for r in copy_parts['elements']), swipe=sum(r['n'] for r in copy_parts['swipe']),
                blueprints=len(blueprints), checklist=check_items, blocking=check_block, shots=shots, elements=elements, variants=variants,
                year_min=1923, design_myths=len(design_myths), copy_myths=len(copy_myths)),
    branches=[dict(id=k, n=BR[k], c=dict(by_br[k])) for k in BR if by_br.get(k)],
    top_a=top_a, design_rules=design_rules, copy_rules=copy_rules, copy_parts=copy_parts, blueprints=blueprints,
    design_myths=design_myths, copy_myths=copy_myths, skills=skills)

tpl = read(os.path.join(ROOT, 'report', 'template.html'))
os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, 'w', encoding='utf-8') as fh:
    fh.write(tpl.replace('__DATA__', json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')))
c = data['counts']
print(f"report: {c['total']} fonti uniche ({c['verified']} verificate) · principi {c['cards']} · design {c['design_rules']} · copy {c['copy_rules']}+{c['formulas']}+{c['sections']}+{c['el_copy']}+{c['swipe']} · elementi {c['elements']}/{c['variants']}")
