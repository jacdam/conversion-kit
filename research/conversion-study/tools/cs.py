#!/usr/bin/env python3
"""Lookup tool for the conversion study (research/conversion-study/principles/).

Run from the workspace root:
  python3 research/conversion-study/tools/cs.py digest FD SP ...       digest lines for branches (or ALL)
  python3 research/conversion-study/tools/cs.py digest --grade A,B SP  only cards with those evidence grades
  python3 research/conversion-study/tools/cs.py digest --short SP AU     one compact line per card: ID grade name
  python3 research/conversion-study/tools/cs.py card SP-015 PR-069     full cards by ID
  python3 research/conversion-study/tools/cs.py card --fields when,apply SP-015 PR-069
                                                                       only some fields (apply, when, evidence, mechanism,
                                                                       variants, examples, sites, links, sources,
                                                                       components, usage for FW cards)
  python3 research/conversion-study/tools/cs.py playbook <type>        servizi | ecommerce | saas | info | personal | locale | common | matrix | dp
  python3 research/conversion-study/tools/cs.py search <words...>      digest lines containing all words
"""
import os
import re
import sys

P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'principles')

PLAYBOOK = {'common': '## 1.', 'servizi': '## 2.', 'ecommerce': '## 3.', 'saas': '## 4.', 'info': '## 5.',
            'personal': '## 6.', 'locale': '## 7.', 'matrix': '## 8.', 'dp': '## 9.'}
ALIASES = {'e-commerce': 'ecommerce', 'consulenza': 'servizi', 'services': 'servizi', 'infoproduct': 'info',
           'personalbrand': 'personal', 'leadgen': 'locale', 'local': 'locale', 'leadgenlocale': 'locale'}
SKIP = {'README.md', 'DIGEST.md', 'by-site-type.md', 'pattern-crosswalk.md'}


def digest_lines():
    with open(os.path.join(P, 'DIGEST.md'), encoding='utf-8') as fh:
        for line in fh:
            if line.startswith('- `'):
                yield line.rstrip('\n')


FIELDS = {'type': 'Tipo', 'mechanism': 'Meccanismo', 'apply': 'Come si applica', 'variants': 'Varianti',
          'examples': 'Esempi reali', 'evidence': 'Evidenza', 'when': 'Quando funziona / quando no',
          'sites': 'Tipi di sito', 'links': 'Tecniche collegate', 'sources': 'Fonti',
          'components': 'Componenti', 'usage': 'Uso pratico'}


def cmd_digest(args):
    grades = None
    short = False
    while args and args[0].startswith('--'):
        if args[0] == '--grade':
            grades = set(args[1].upper().split(','))
            args = args[2:]
        elif args[0] == '--short':
            short = True
            args = args[1:]
        else:
            break
    branches = {a.upper() for a in args} or {'ALL'}
    for line in digest_lines():
        cid = line[3:9]
        grade = line.rstrip()[-2]
        if ('ALL' in branches or cid[:2] in branches) and (not grades or grade in grades):
            if short:
                name = re.search(r'\*\*(.*?)\*\*', line)
                print(f'{cid} {grade} {name[1] if name else ""}')
            else:
                print(line)


def split_fields(block):
    """Map field label -> full text, including continuation lines."""
    out, cur = {}, None
    for line in block.splitlines()[1:]:
        m = re.match(r'- \*\*(.+?):\*\*\s*(.*)', line)
        if m:
            cur = m[1]
            out[cur] = m[2]
        elif cur and line.strip():
            out[cur] += ' ' + line.strip()
    return out


def cmd_card(args):
    fields = None
    if args and args[0] == '--fields':
        fields = [FIELDS.get(f.strip().lower(), f.strip()) for f in args[1].split(',')]
        args = args[2:]
    ids = args
    want = {i.upper() for i in ids}
    for name in sorted(os.listdir(P)):
        if not name.endswith('.md') or name in SKIP:
            continue
        with open(os.path.join(P, name), encoding='utf-8') as fh:
            text = fh.read()
        for block in re.split(r'^(?=### .* · [A-Z]{2}-\d{3}\s*$)', text, flags=re.M)[1:]:
            m = re.match(r'### .* · ([A-Z]{2}-\d{3})', block)
            if m and m[1] in want:
                cut = re.search(r'^## ', block, flags=re.M)
                block = block[:cut.start()] if cut else block
                if fields:
                    f = split_fields(block)
                    print(block.splitlines()[0])
                    fw = {'Come si applica': 'Come si usa su una landing / in un audit',
                          'Quando funziona / quando no': 'Evidenza e limiti', 'Evidenza': 'Evidenza e limiti',
                          'Meccanismo': 'Cosa modella', 'Tecniche collegate': 'Rami collegati'}
                    for label in fields:
                        val = f.get(label) or f.get(fw.get(label, ''))
                        if val is None and label == 'Componenti':
                            val = next((v for k, v in f.items() if k.startswith('Componenti')), None)
                        print(f'- **{label}:** {val or "—"}')
                    print()
                else:
                    print(block.rstrip() + '\n')
                want.discard(m[1])
    if want:
        print('Not found: ' + ', '.join(sorted(want)), file=sys.stderr)


def cmd_playbook(args):
    key = (args[0] if args else 'common').lower().replace(' ', '')
    key = ALIASES.get(key, key)
    if key not in PLAYBOOK:
        print('Unknown type. Use: ' + ', '.join(PLAYBOOK), file=sys.stderr)
        sys.exit(1)
    with open(os.path.join(P, 'by-site-type.md'), encoding='utf-8') as fh:
        text = fh.read()
    start = text.find('\n' + PLAYBOOK[key])
    end = text.find('\n## ', start + 5)
    print(text[start:end if end > 0 else None].strip())


def cmd_search(words):
    ws = [w.lower() for w in words]
    for line in digest_lines():
        if all(w in line.lower() for w in ws):
            print(line)


if __name__ == '__main__':
    cmds = {'digest': cmd_digest, 'card': cmd_card, 'playbook': cmd_playbook, 'search': cmd_search}
    if len(sys.argv) < 2 or sys.argv[1] not in cmds:
        print(__doc__)
        sys.exit(1)
    cmds[sys.argv[1]](sys.argv[2:])
