#!/usr/bin/env python3
"""Build the visual atlas of the conversion study.

Parses principles/, design/, sources/ and design/examples/ into atlas/data.js,
read by atlas/index.html. Run from anywhere:

  python3 research/conversion-study/tools/build_atlas.py
"""
import glob
import json
import os
import re

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OUT = os.path.join(ROOT, 'atlas', 'data.js')

BRANCHES = {
    'FD': 'Fondamenti e bias', 'AT': 'Attenzione', 'SP': 'Social proof', 'AU': 'Autorità e fiducia',
    'SC': 'Scarsità e urgenza', 'PR': 'Prezzo e offerta', 'RR': 'Inversione del rischio',
    'AF': 'Attrito e scelta', 'IP': 'Impegno progressivo', 'EM': 'Emozione e narrativa',
    'RE': 'Reciprocità', 'PE': 'Pertinenza', 'RC': 'Recupero', 'PC': 'Dopo la conversione',
    'CP': 'Copywriting', 'DP': 'Dark pattern', 'FW': 'Framework',
}
PFIELDS = {'Tipo': 'type', 'Meccanismo': 'mechanism', 'Come si applica': 'apply', 'Varianti': 'variants',
           'Esempi reali': 'examples', 'Evidenza': 'evidence', 'Quando funziona / quando no': 'when',
           'Tipi di sito': 'sites', 'Tecniche collegate': 'links', 'Fonti': 'sources',
           'Componenti': 'components', 'Uso pratico': 'usage', 'Applicazione su landing': 'landing'}
DFIELDS = {'Regola': 'rule', 'Perché funziona': 'why', 'Come si progetta': 'spec', 'Varianti': 'variants',
           'Esempi reali': 'examples', 'Evidenza': 'evidence', 'Errori comuni': 'mistakes', 'Rami': 'branches',
           'Fonti': 'sources'}
SITE_TYPES = ['servizi/consulenza', 'e-commerce', 'SaaS', 'info product', 'personal brand', 'lead gen locale']
ID_RE = re.compile(r'\b(?:FD|AT|SP|AU|SC|PR|RR|AF|IP|EM|RE|PE|RC|PC|CP|DP|FW)-\d{3}\b')


def read(path):
    with open(path, encoding='utf-8') as fh:
        return fh.read()


def split_cards(text):
    """Yield (heading, body_lines) for every ### block."""
    head, body = None, []
    for line in text.split('\n'):
        if line.startswith('### '):
            if head:
                yield head, body
            head, body = line[4:].strip(), []
        elif line.startswith('## ') or line.startswith('# '):
            if head:
                yield head, body
            head, body = None, []
        elif head:
            body.append(line)
    if head:
        yield head, body


def parse_fields(body, names, sep):
    """Fields look like '- **Name:** value' (sep ':') or '- **Name.** value' (sep '.')."""
    pat = re.compile(r'^- \*\*([^*]+?)' + re.escape(sep) + r'\*\*\s*(.*)$')
    out, cur = {}, None
    for line in body:
        m = pat.match(line)
        if m and m.group(1).strip() in names:
            cur = names[m.group(1).strip()]
            out[cur] = m.group(2).strip()
        elif m:
            cur = 'extra'
            out.setdefault('extra', '')
            out['extra'] += ('\n' if out['extra'] else '') + '**' + m.group(1) + '** ' + m.group(2)
        elif cur and line.strip():
            out[cur] += '\n' + line.rstrip()
    return out


def digest():
    grades, rules = {}, {}
    for line in read(os.path.join(ROOT, 'principles', 'DIGEST.md')).split('\n'):
        m = re.match(r'^- `([A-Z]{2}-\d{3})` \*\*(.+?)\*\* — (.*) `([ABCD])`\s*$', line)
        if m:
            grades[m.group(1)] = m.group(4)
            rules[m.group(1)] = m.group(3)
    return grades, rules


def principles():
    grades, rules = digest()
    cards = []
    files = sorted(glob.glob(os.path.join(ROOT, 'principles', '[A-Z][A-Z]-*.md'))) + \
        [os.path.join(ROOT, 'principles', 'frameworks.md')]
    for path in files:
        for head, body in split_cards(read(path)):
            m = re.match(r'^(.*) · ([A-Z]{2}-\d{3})$', head)
            if not m:
                continue
            cid = m.group(2)
            f = parse_fields(body, PFIELDS, ':')
            sites = [s for s in SITE_TYPES if s.lower() in f.get('sites', '').lower()]
            if 'tutti' in f.get('sites', '').lower():
                sites = SITE_TYPES[:]
            t = f.get('type', '').lower()
            kind = 'framework' if 'framework' in t or cid.startswith('FW') else \
                'tecnica' if 'tecnica' in t else 'principio' if 'principio' in t else (t or 'altro')
            cards.append({
                'id': cid, 'name': m.group(1).strip(), 'branch': cid[:2], 'kind': kind,
                'grade': grades.get(cid, '?'), 'rule': rules.get(cid, ''), 'sites': sites,
                'links': sorted(set(ID_RE.findall(f.get('links', ''))) - {cid}),
                'file': os.path.relpath(path, ROOT), 'f': f,
            })
    return cards


def design():
    rules = []
    for path in sorted(glob.glob(os.path.join(ROOT, 'design', 'rules', '*.md'))):
        text = read(path)
        title = re.search(r'^# (.+)$', text, re.M)
        topic = os.path.basename(path)[:-3]
        for head, body in split_cards(text):
            m = re.match(r'^([A-Z]{2,3}-\d{3}) · (.*)$', head)
            if not m:
                continue
            f = parse_fields(body, DFIELDS, '.')
            ev = f.get('evidence', '')
            strength = next((s for s in ['FORTE', 'PRACTITIONER', 'CONVENZIONE', 'MITO'] if s in ev[:60]), '?')
            rules.append({
                'id': 'D:' + m.group(1), 'code': m.group(1), 'name': m.group(2).strip(), 'topic': topic,
                'topicTitle': title.group(1) if title else topic, 'strength': strength,
                'branches': re.findall(r'\b[A-Z]{2}\b', f.get('branches', '')),
                'file': os.path.relpath(path, ROOT), 'f': f,
            })
    blueprints = []
    for path in sorted(glob.glob(os.path.join(ROOT, 'design', 'blueprints', '*.md'))):
        if path.endswith('README.md'):
            continue
        text = read(path)
        title = re.search(r'^# (.+)$', text, re.M)
        refs = sorted(set(re.findall(r'\b[A-Z]{2,3}-\d{3}\b', text)))
        blueprints.append({'file': os.path.relpath(path, ROOT), 'title': title.group(1) if title else path,
                           'refs': refs, 'text': text})
    return rules, blueprints


def tables(path, group):
    rows, header, section = [], None, ''
    for line in read(path).split('\n'):
        if line.startswith('## '):
            section, header = line[3:].strip(), None
        elif line.startswith('|'):
            cells = [c.strip() for c in line.strip().strip('|').split('|')]
            if header is None:
                header = cells
            elif set(''.join(cells)) <= set('-: '):
                continue
            else:
                rows.append({'group': group, 'section': section, 'cols': dict(zip(header, cells))})
        else:
            header = None if not line.strip() else header
    return rows


def sources():
    out = []
    for path in sorted(glob.glob(os.path.join(ROOT, 'sources', '*.md'))):
        name = re.sub(r'^\d+-', '', os.path.basename(path)[:-3])
        out += tables(path, name)
    out += tables(os.path.join(ROOT, 'design', 'sources.md'), 'design')
    return out


def examples():
    shots = sorted(glob.glob(os.path.join(ROOT, 'design', 'examples', '*.png')))
    return [{'file': os.path.relpath(p, os.path.join(ROOT, 'atlas')), 'name': os.path.basename(p)[:-4]} for p in shots]


def main():
    cards = principles()
    drules, blueprints = design()
    data = {
        'branches': BRANCHES, 'siteTypes': SITE_TYPES, 'cards': cards, 'design': drules,
        'blueprints': blueprints, 'sources': sources(), 'examples': examples(),
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf-8') as fh:
        fh.write('window.ATLAS = ')
        json.dump(data, fh, ensure_ascii=False)
        fh.write(';\n')
    print(f"cards {len(cards)} · design rules {len(drules)} · blueprints {len(blueprints)} · "
          f"sources {len(data['sources'])} · examples {len(data['examples'])} -> {os.path.relpath(OUT, ROOT)}")


if __name__ == '__main__':
    main()
