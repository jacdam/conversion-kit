# Conversion kit

Lo studio sulla persuasione (libri, ricerche, test, pattern) e le skill che lo usano, in un pacchetto unico.
Copia **il contenuto di questa cartella nella radice** di un altro progetto: i percorsi restano quelli che le skill
si aspettano (`.github/skills/`, `research/conversion-study/`, `sites/conversion-library/`).

## Cosa c'è

### Le skill (`.github/skills/`)

| Skill | A cosa serve |
|---|---|
| `cs-conversion-strategy` | piano persuasivo: diagnosi, sequenza della pagina con le schede e il grado di evidenza |
| `cs-copy` | copy sezione per sezione, template in italiano, regole con evidenza |
| `cs-offer` | offerta e prezzo: ancoraggio, pacchetti, garanzie, urgenza vera |
| `cs-funnel` | cosa succede intorno alla pagina: lead magnet, recupero, post-conversione |
| `cs-audit` | audit di una pagina esistente con lista di correzioni citate |
| `conversion-elements` | 47 elementi di pagina (recensioni, CTA, garanzie, form…) con regole, posizione e varianti |

Più il prompt `.github/prompts/conversion-site.prompt.md`, il flusso completo per un sito che vende.

### La ricerca (`research/conversion-study/`)

| Cartella | Contenuto |
|---|---|
| `sources/` | le fonti: libri, ricercatori, practitioner, istituti, pattern library, test, paper, corsi, strumenti |
| `principles/` | 822 schede (meccanismo, applicazione, evidenza con link, limiti) in 17 rami, con `DIGEST.md`, playbook per tipo di sito, framework |
| `copy/` | 801 schede di copy: sezioni per tipo di pagina, formule, regole (anche per l'italiano), esempi reali |
| `design/` | 243 regole di layout con misure, 6 blueprint di pagina con il primo schermo disegnato, `checklist.md`, esempi |
| `atlas/`, `map.html`, `mappa-studio.html` | panoramica visiva, apri nel browser |
| `pilot-audits/`, `report/` | audit di prova e report |
| `tools/cs.py` | ricerca nelle schede: `python3 research/conversion-study/tools/cs.py card SP-046` |

### La libreria di elementi (`sites/conversion-library/`)

Sito statico con circa 10 varianti dal vivo per ogni elemento. Avvio:

```bash
cd sites/conversion-library
npm install          # solo la prima volta
npm run dev          # http://localhost:4173
```

## Come usarlo in un altro progetto

Da GitHub, senza la storia git:

```bash
cd /percorso/del/progetto
npx degit jacdam/conversion-kit . --force      # oppure:
git clone --depth 1 https://github.com/jacdam/conversion-kit /tmp/ck && rm -rf /tmp/ck/.git && cp -R /tmp/ck/. . && rm -rf /tmp/ck
```

Dalla copia locale:

```bash
cp -R ~/Documents/codice/conversion-kit/. /percorso/del/progetto/
```

Se il progetto ha già `.github/skills/`, le sei cartelle si aggiungono alle altre. Le skill scrivono i loro file in
`sites/<slug>/strategy/`: in un progetto con un solo sito, sostituisci quel percorso con la cartella che usi
(per esempio `strategy/`) o diglielo nel prompt.

## Aggiornare il kit

La versione di lavoro è in `~/Documents/codice/sitiweb`. Dopo aver modificato lo studio o le skill lì:

```bash
cd ~/Documents/codice/sitiweb
K=~/Documents/codice/conversion-kit
for s in cs-conversion-strategy cs-copy cs-offer cs-funnel cs-audit conversion-elements; do rsync -a --delete .github/skills/$s/ $K/.github/skills/$s/; done
cp .github/prompts/conversion-site.prompt.md $K/.github/prompts/
rsync -a --delete --exclude node_modules --exclude .DS_Store research/conversion-study/ $K/research/conversion-study/
rsync -a --delete --exclude node_modules --exclude .DS_Store sites/conversion-library/ $K/sites/conversion-library/
cd $K && git add -A && git commit -m "Update study" && git push
```

## Origine

Copiato dal workspace `~/Documents/codice/sitiweb` il 6/12/2026. Repo: https://github.com/jacdam/conversion-kit
