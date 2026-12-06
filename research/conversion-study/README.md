# Studio sulla conversione: persuasione, neuromarketing, CRO

Studio di riferimento sugli elementi che spingono un visitatore all'azione su landing page e siti.
Obiettivo: **massima conversione**. Raccogliamo tutto ciò che esiste e funziona, a livello mondiale.
La valutazione di cosa sia applicabile (legale, etico, di brand) spetta a chi implementa, progetto per progetto.

## Report per il marketing

[report/index.html](./report/index.html) riassume il lavoro per chi lo deve comunicare: fonti (design, copy,
generali), principi estratti, contenuto delle due skill, miti smontati, claim usabili e limiti. Tutti i numeri
sono calcolati dai file dello studio: `python3 research/conversion-study/tools/build_report.py`.

## Casi pilota: audit e prima/dopo su 5 siti reali

[pilot-audits/cases/index.html](./pilot-audits/cases/index.html): per ognuno dei 5 siti (DentalPro, Fiscozen,
start2impact, Velasca, Fatture in Cloud) c'è lo snapshot statico della pagina vera, l'audit fondato sulle schede
(`pilot-audits/report-<slug>.md` e `report.html`), e la versione migliorata che applica le leve con le stesse
immagini e dati solo reali (i dati mancanti sono segnaposto). I fatti misurati sono in `pilot-audits/<slug>.json`,
raccolti con `pilot-audits/jd-collect.mjs`.

La seconda tornata copre 5 PMI vere con siti fai-da-te (fabbro, studio dentistico, agriturismo, officina
GPL, e-commerce artigianale): stessi strumenti, stessa pagina indice.

I 10 audit sono stati poi strutturati come JSON (contratto per il servizio serverless) e resi come report HTML
personalizzati, con livello discorsivo e livello tecnico separati e un wireframe per ogni leva: vedi
[`sites/jd-audit/`](../../sites/jd-audit/README.md). Il confronto prima/dopo è stato abbandonato.

## Atlante visivo

Apri [atlas/index.html](./atlas/index.html) nel browser: panoramica, ricerca e filtri su principi e regole di design,
matrice tipo di sito × ramo, grafo dei collegamenti, blueprint, esempi reali e fonti. Dopo ogni modifica ai file
rigenera atlante e mappa con:

```bash
python3 research/conversion-study/tools/build_atlas.py   # atlas/data.js
python3 research/conversion-study/tools/build_map.py     # map.md + map.html (Markmap, generata dai dati)
```

## Come si usa nel workspace

- Workflow completo per un sito che vende: `/conversion-site` (`.github/prompts/conversion-site.prompt.md`).
- Strategia, offerta, copy, funnel, audit: skill `cs-*`, che leggono [principles/](./principles/README.md) con `tools/cs.py`.
- Layout e componenti: [design/](./design/README.md) (regole, blueprint, checklist) e la libreria di elementi
  `sites/conversion-library/` con la skill `conversion-elements`.

## Metodo

1. **Fonti**: bibliografia il più ampia possibile, anche ridondante. Vedi [sources/](./sources/).
2. **Principi**: [principles/](./principles/README.md), 822 schede con evidenza A–D, playbook per tipo di sito.
3. **Design**: [design/](./design/README.md), 243 regole, 6 blueprint, checklist, esempi reali misurati.
4. **Mappa**: [map.md](./map.md) (sorgente Markmap) e [map.html](./map.html) (versione interattiva).

## Legenda usata nelle fonti

**Rami della mappa**
`FD` fondamenti/bias · `SP` social proof · `AU` autorità e fiducia · `SC` scarsità e urgenza ·
`PR` prezzo e offerta · `RR` inversione del rischio · `AT` attenzione e gerarchia visiva ·
`AF` attrito e architettura della scelta · `IP` impegno progressivo · `EM` emozione e narrativa ·
`RE` reciprocità · `PE` pertinenza e personalizzazione · `RC` recupero · `PC` dopo la conversione ·
`CP` copywriting · `DP` dark pattern (catalogati come tecniche)

**Priorità di estrazione**
`A` fonte primaria, da studiare per intero · `B` da estrarre per le parti rilevanti · `C` consultazione

**Stato**
`da verificare` · `verificata` (esiste, link controllato) · `estratta` (schede create)

## Indice fonti

| File | Contenuto |
|---|---|
| [01-books.md](./sources/01-books.md) | Libri |
| [02-researchers.md](./sources/02-researchers.md) | Ricercatori accademici e studi fondativi |
| [03-practitioners.md](./sources/03-practitioners.md) | Professionisti: CRO, copywriting, offerta, design |
| [04-institutes-and-research.md](./sources/04-institutes-and-research.md) | Istituti, società di ricerca, agenzie CRO con dati |
| [05-pattern-libraries.md](./sources/05-pattern-libraries.md) | Cataloghi di pattern, mazzi di carte, glossari dei bias |
| [06-galleries-and-swipe-files.md](./sources/06-galleries-and-swipe-files.md) | Gallerie di landing, swipe file, archivi di annunci |
| [07-test-databases-and-case-studies.md](./sources/07-test-databases-and-case-studies.md) | Database di A/B test e casi studio |
| [08-papers.md](./sources/08-papers.md) | Paper scientifici chiave |
| [09-courses-newsletters-podcasts.md](./sources/09-courses-newsletters-podcasts.md) | Corsi, newsletter, podcast, community |
| [10-tools.md](./sources/10-tools.md) | Strumenti che incarnano pattern (social proof widget, countdown, quiz…) |
