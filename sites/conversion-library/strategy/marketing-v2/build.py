#!/usr/bin/env python3
"""Build index.html (marketing report v2) from the team files 01–05 in this folder.

The page shows, section by section, the final copy (04-COPY.md) next to a wireframe of its module
(number boxes, search over the real sources, forms, FAQ...). Sources come from the v1 report data.
Run: python3 sites/conversion-library/strategy/marketing-v2/build.py
"""
import html, json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
V1 = os.path.join(REPO, 'research', 'conversion-study', 'report', 'index.html')


def read(name):
    with open(os.path.join(HERE, name), encoding='utf-8') as f:
        return f.read()


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'`\[(DA [A-Z ]+?)(:[^`]*)?\]`', lambda m: f'<mark class="todo">[{m.group(1)}{m.group(2) or ""}]</mark>', t)
    t = re.sub(r'\[(DA (?:CONFERMARE|RACCOGLIERE|DECIDERE)[^\]]*)\]', r'<mark class="todo">[\1]</mark>', t)
    t = re.sub(r'`([^`]+)`', r'<code>\1</code>', t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    t = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<i>\1</i>', t)
    return t


def md(block):
    """Small markdown renderer: paragraphs, nested lists, tables."""
    out, lines, i = [], block.strip('\n').split('\n'), 0
    while i < len(lines):
        ln = lines[i]
        if not ln.strip() or ln.strip() == '---':
            i += 1
            continue
        if ln.lstrip().startswith('|'):
            rows = []
            while i < len(lines) and lines[i].lstrip().startswith('|'):
                cells = [c.strip() for c in lines[i].strip().strip('|').split('|')]
                if not all(re.fullmatch(r':?-+:?', c) for c in cells):
                    rows.append(cells)
                i += 1
            h = ''.join(f'<th>{inline(c)}</th>' for c in rows[0])
            b = ''.join('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in r) + '</tr>' for r in rows[1:])
            out.append(f'<div class="tw"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>')
            continue
        if re.match(r'\s*(?:[-*]|\d+\.)\s', ln):
            items = []
            while i < len(lines) and lines[i].strip() and (re.match(r'\s*(?:[-*]|\d+\.)\s', lines[i]) or lines[i].startswith(' ')):
                m = re.match(r'(\s*)(?:([-*])|(\d+)\.)\s+(.*)', lines[i])
                if m:
                    items.append([len(m.group(1)), bool(m.group(3)), m.group(4)])
                elif items:
                    items[-1][2] += ' ' + lines[i].strip()
                i += 1
            out.append(render_list(items))
            continue
        para = []
        while i < len(lines) and lines[i].strip() and not re.match(r'\s*(?:[-*]|\d+\.)\s|\s*\|', lines[i]):
            para.append(lines[i].strip())
            i += 1
        out.append(f'<p>{inline(" ".join(para))}</p>')
    return '\n'.join(out)


def render_list(items):
    def build(start, indent):
        tag = 'ol' if items[start][1] else 'ul'
        html_, i = [f'<{tag}>'], start
        while i < len(items) and items[i][0] >= indent:
            if items[i][0] > indent:
                sub, i = build(i, items[i][0])
                html_[-1] = html_[-1][:-5] + sub + '</li>'
                continue
            html_.append(f'<li>{inline(items[i][2])}</li>')
            i += 1
        html_.append(f'</{tag}>')
        return ''.join(html_), i
    return build(0, items[0][0])[0] if items else ''


def sections(text, level='## '):
    parts, cur, title = {}, [], None
    order = []
    for ln in text.split('\n'):
        if ln.startswith(level):
            if title is not None:
                parts[title] = '\n'.join(cur)
            title, cur = ln[len(level):].strip(), []
            order.append(title)
        elif title is not None:
            cur.append(ln)
    if title is not None:
        parts[title] = '\n'.join(cur)
    return order, parts


def field(body, name):
    m = re.search(r'^- \*\*' + re.escape(name) + r'[^*]*:\*\*\s*(.+?)(?=\n- \*\*|\n\n|\Z)', body, re.M | re.S)
    return re.sub(r'\s+', ' ', m.group(1)).strip() if m else ''


def sublist(body, name):
    m = re.search(r'^- \*\*' + re.escape(name) + r'[^\n]*\n((?:\s+[-\d].*\n?|\s{3,}.*\n?)+)', body, re.M)
    if not m:
        return []
    out = []
    for ln in m.group(1).split('\n'):
        mm = re.match(r'\s+(?:-|\d+\.)\s+(.*)', ln)
        if mm:
            out.append(mm.group(1))
        elif ln.strip() and out:
            out[-1] += ' ' + ln.strip()
    return out


def split_why(body):
    m = re.search(r'^\*\*Perché:\*\*(.*)', body, re.M | re.S)
    if not m:
        return body, ''
    return body[:m.start()], m.group(1).strip()


# ---------- data ----------
copy_md = read('04-COPY.md')
order, S = sections(copy_md)
v1 = open(V1, encoding='utf-8').read()
R = json.loads(re.search(r'window\.R = (.*?);</script>', v1, re.S).group(1).replace('<\\/', '</'))
sources = [dict(t=s['t'], a=s['a'], y=s['y'], k=s['k'], u=s['u'], s=s['s'], area=area)
           for area, key in (('Persuasione e offerta', 'general'), ('Design', 'design'), ('Copy', 'copy'))
           for s in R[key]]
_seen, _u = set(), []
for _s in sources:
    _k = (_s['u'] or _s['t'].lower())[:160]
    if _k not in _seen:
        _seen.add(_k)
        _u.append(_s)
sources = _u


def num_boxes(items):
    cells = []
    for it in items:
        m = re.match(r'`([^`]+)`\s*·\s*(.*)', it)
        if m:
            cells.append(f'<div><b>{inline(m.group(1))}</b><span>{inline(m.group(2))}</span></div>')
    return f'<div class="nums n{len(cells)}" data-mod="Box di numeri">{"".join(cells)}</div>' if cells else ''


def form(body, label='Form email'):
    btn = field(body, 'Bottone') or 'Mandami la libreria gratis'
    btn = re.sub(r'^\[?[FL]\]?\s*:?\s*', '', btn)
    micro = field(S.get('1 · Hero', ''), 'Micro-copy')
    micro = re.sub(r'`?\[DA.*$', '', micro).strip()
    return (f'<div class="wf form" data-mod="{label}"><label>La tua email</label><div class="in">nome@studio.it</div>'
            f'<div class="btn">{inline(btn)}</div><p class="micro">{inline(micro)}</p></div>')


def mod_for(title, body):
    """Return the wireframe of the module of a section."""
    t = title.lower()
    w = []
    if t.startswith('1 ·'):
        w.append(f'<p class="eb">{inline(field(body, "Eyebrow"))}</p><p class="h">{inline(field(body, "Headline"))}</p>'
                 f'<p class="sb">{inline(field(body, "Sub"))}</p>')
        w.append(form(body))
        w.append(num_boxes(sublist(body, 'Box di numeri')))
        w.append(f'<div class="wf ph" data-mod="Visual">{inline(field(body, "Cartellino sul visual"))}<small>{inline(field(body, "Didascalia del visual"))}</small></div>')
    elif t.startswith('3 ·'):
        rows = sublist(body, 'Righe')
        li = []
        for r in rows:
            m = re.match(r'\*\*Hai sentito dire:\*\*\s*(.*?)\s*\*\*La fonte dice:\*\*\s*(.*)', r)
            if m:
                li.append(f'<li><s>{inline(m.group(1))}</s><span>{inline(m.group(2))}</span></li>')
        w.append(f'<ul class="wf myths" data-mod="Lista miti">{"".join(li)}</ul>')
        w.append(f'<div class="wf big" data-mod="Dato grande"><b>{inline(field(body, "Dato grande"))}</b><span>{inline(field(body, "Testo del dato"))}</span></div>')
    elif t.startswith('4 ·'):
        tiles = sublist(body, 'Tessere')
        g = ''.join(f'<div><i class="thumb"></i>{inline(x.split("·")[0])}<small>{inline("·".join(x.split("·")[1:2]))}</small></div>' for x in tiles)
        w.append(f'<div class="wf grid" data-mod="Griglia esempi (8 famiglie)">{g}</div>')
        w.append(num_boxes(sublist(body, 'Box di numeri')))
    elif t.startswith('5 ·'):
        w.append('<div class="wf tabs" data-mod="Demo a tab"><span class="on">Variante 1</span><span>Variante 2</span><span>Variante 3</span></div>'
                 '<div class="wf ph tall" data-mod="Elemento dal vivo">rating-summary · 4,5 ★ · 1.284 recensioni<small>poi i 4 strati: regola · parole · schede · codice</small></div>')
        w.append(form(body))
    elif t.startswith('6 ·'):
        w.append('<div class="wf ba" data-mod="Prima / dopo · 3 card"><div><b>Prima</b></div><div><b>Dopo</b></div><div><b>Prima</b></div><div><b>Dopo</b></div><div><b>Prima</b></div><div><b>Dopo</b></div></div>')
    elif t.startswith('7 ·'):
        w.append('<div class="wf skills" data-mod="Card skill · 2 grandi + 4 piccole"><div class="lg">Design</div><div class="lg">Copy</div><div>Strategia</div><div>Offerta</div><div>Funnel</div><div>Audit</div></div>'
                 '<div class="wf code" data-mod="Estratto di output dell\'agente">HL-035 · CP-024 · A<br>«Headline di curiosità con un vuoto solo…»</div>')
        w.append(form(body))
    elif t.startswith('8 ·'):
        w.append('<ol class="wf steps" data-mod="Timeline del metodo · 5 passi"><li>1.935</li><li>822</li><li>A–D</li><li>243 + 801</li><li>6 skill</li></ol>')
    elif t.startswith('9 ·'):
        c = R['counts']
        bar = ''.join(f'<i class="g{k}" style="flex:{c[k]}">{k} {c[k]}</i>' for k in 'ABCD')
        w.append(f'<div class="wf" data-mod="Barra unica dei voti"><div class="bar">{bar}</div></div>')
        w.append('<div class="wf tabs" data-mod="Tab per tema (16 + modelli)">' + ''.join(f'<span{" class=on" if i == 0 else ""}>{"Tecniche di pressione" if b["id"] == "DP" else b["n"]}</span>' for i, b in enumerate(x for x in R['branches'] if x['id'] != 'FW')) + '<span>52 modelli completi</span></div>')
    elif t.startswith('10 ·'):
        w.append(num_boxes(sublist(body, 'Box di numeri')))
        w.append(f'''<div class="wf search" data-mod="Barra di ricerca con lista consultabile (funzionante, dati veri)">
  <label for="q">{inline(field(body, "Label della ricerca"))}</label>
  <div class="srow"><input id="q" type="search" placeholder="{html.escape(field(body, "Placeholder"))}"><button type="button" id="chip" aria-pressed="false">{inline(field(body, "Chip"))}</button></div>
  <p class="cnt" id="cnt" aria-live="polite"></p>
  <ul id="res" class="res"></ul>
  <p class="more"><a href="#" id="all">{inline(field(body, "Link in fondo"))}</a></p>
</div>''')
    elif t.startswith('11 ·'):
        w.append('<div class="wf two" data-mod="Confronto per chi è / per chi no"><div><b>Per te se</b></div><div><b>Non per te se</b></div></div>')
    elif t.startswith('12 ·'):
        qs = re.findall(r'^- \*\*(\d+ · .+?)\*\*', body, re.M)
        w.append('<div class="wf faq" data-mod="FAQ a fisarmonica">' + ''.join(f'<details><summary>{inline(q)}</summary></details>' for q in qs) + '</div>')
    elif t.startswith('13 ·'):
        w.append(form(body, 'Form email finale'))
        w.append('<ol class="wf steps" data-mod="Cosa succede dopo il clic"><li>Email</li><li>Link</li><li>Libreria + skill</li></ol>')
    elif t.startswith('barra'):
        w.append('<div class="wf sticky" data-mod="Barra fissa mobile"><span>Mandami la libreria gratis</span></div>')
    elif t.startswith('stati'):
        w.append('<ol class="wf steps" data-mod="Stati del form"><li>Vuoto</li><li>Errore</li><li>Invio</li><li>Fatto</li></ol>')
    elif t.startswith('2 ·'):
        w.append('<ul class="wf list" data-mod="Lista situazioni"><li></li><li></li><li></li><li></li><li></li></ul><div class="wf two" data-mod="Confronto con le alternative"><div></div><div></div></div>')
    return ''.join(w)


page_secs = [t for t in order if re.match(r'(\d+ · |Barra fissa|Stati del form)', t)]
nav, body_html = [], []
for t in page_secs:
    body = S[t]
    main, why = split_why(body)
    mod_line = re.search(r'^\*\*Modulo:\*\*(.*?)(?=\n\*\*|\n- |\n\n)', main, re.M | re.S)
    sch_line = re.search(r'^\*\*Schede:\*\*(.*?)(?=\n\n|\n- )', main, re.M | re.S)
    rest = re.sub(r'^\*\*(Modulo|Schede):\*\*.*?(?=\n\*\*|\n- |\n\n)', '', main, flags=re.M | re.S)
    sid = 's' + re.sub(r'\W+', '-', t.lower()).strip('-')[:30]
    nav.append(f'<a href="#{sid}">{inline(t)}</a>')
    body_html.append(f'''<section class="sec" id="{sid}">
  <h3>{inline(t)}</h3>
  <div class="cols">
    <div class="copy">
      {f'<p class="modline"><b>Modulo</b> {inline(re.sub(r"\s+", " ", mod_line.group(1)).strip())}</p>' if mod_line else ''}
      {md(rest)}
      {f'<details class="why"><summary>Perché queste parole</summary><p>{inline(re.sub(r"\s+", " ", why))}</p>{f"<p class=sch><b>Schede</b> {inline(re.sub(r"\s+", " ", sch_line.group(1)).strip())}</p>" if sch_line else ""}</details>' if why or sch_line else ''}
    </div>
    <aside class="wire" aria-label="Wireframe del modulo">{mod_for(t, body)}</aside>
  </div>
</section>''')


def doc_section(fname, keep=None, cap=None):
    o, P = sections(read(fname))
    out = []
    for t in o:
        if keep and not any(t.startswith(k) for k in keep):
            continue
        out.append(f'<h3>{inline(t)}</h3>{md(P[t])}')
    return '\n'.join(out)


headlines = md(S['A · Headline: 5 alternative (HL-008)'])
meta = md(S['B · Meta'])
todo = md(S['F · Da raccogliere e da confermare'])
tests = md(S['G · Test'])
review_second = read('05-REVIEW.md').split('## Seconda lettura', 1)[1].replace('STATO: FINITO', '')
board_n = len(re.findall(r'^- \[', read('BOARD.md'), re.M))

TEAM = [
    ('Ricercatore di audience', '01-AUDIENCE.md', 'Chi legge la pagina, con quali parole, cosa ha già provato. 4 segmenti, 44 frasi reali con fonte, il segmento primario.'),
    ('Traduttore della ricerca', '02-PROOF.md', 'Dal dato tecnico alla frase che il target capisce senza perdere esattezza. Inventario dei numeri, 15 dati forti, voti A–D in 4 righe, le fonti presentabili.'),
    ('Architetto del messaggio', '03-ARCHITECTURE.md', 'Messaggio, pilastri, 13 sezioni con il modulo di ognuna, cosa tagliare dal report v1, above the fold, piano della prova sociale che manca.'),
    ('Copywriter di conversione', '04-COPY.md', 'Il copy parola per parola con la skill cs-copy: 5 headline, meta, ogni sezione con le schede da cui viene.'),
    ('Copy chief e fact-checker', '05-REVIEW.md', 'Controlla ogni numero contro i file, i divieti e la voce. Due letture: 7/10, poi 8,5/10 dopo le correzioni.'),
]
team_html = ''.join(f'<li><b>{n}</b><span>{d}</span><a href="{f}">{f}</a></li>' for n, f, d in TEAM)

TPL = read('template.html')
out = (TPL.replace('__NAV__', ''.join(nav)).replace('__SECTIONS__', '\n'.join(body_html))
       .replace('__HEADLINES__', headlines).replace('__META__', meta).replace('__TODO__', todo).replace('__TESTS__', tests)
       .replace('__TEAM__', team_html).replace('__BOARDN__', str(board_n))
       .replace('__REVIEW2__', md(review_second))
       .replace('__AUDIENCE__', doc_section('01-AUDIENCE.md', ['1 ·', '3 ·', '5 ·']))
       .replace('__ARCH__', doc_section('03-ARCHITECTURE.md', ['1 ·', '3 ·', '4 ·', '5 ·']))
       .replace('__SOURCES__', json.dumps(sources, ensure_ascii=False).replace('</', '<\\/')))
with open(os.path.join(HERE, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(out)
print(f'index.html: {len(page_secs)} sezioni, {len(sources)} fonti, {board_n} messaggi in bacheca')
