# Istruzioni comuni · casi studio prima/dopo

Lavori su un caso in `research/conversion-study/pilot-audits/cases/<slug>/`. Dentro trovi `original.html`
(snapshot statico della pagina vera: DOM renderizzato, CSS scaricati in `assets/`, immagini che puntano
agli URL originali, script rimossi). Il report dell'audit è `../report-<slug>.md`, i fatti misurati in
`../<slug>.json`.

## Compito 1 · `improved.html`

Parti da una COPIA di `original.html` e applica le modifiche del report: tutte e 3 le leve, più le
correzioni della "Lettura sezione per sezione" che si possono fare senza stravolgere la pagina.

Regole dure:
1. **Stesse immagini.** Usa solo immagini già presenti nella pagina (puoi spostarle/ridimensionarle). Non
   aggiungere immagini esterne, icone da CDN, emoji come icone.
2. **Stesso brand.** Mantieni font, colori e stile del sito: le modifiche devono sembrare fatte dal team
   del brand, non da un altro sito. Per i nuovi blocchi scrivi CSS in un `<style id="jd-improvements">`
   in fondo al `<head>`, con prefisso di classe `jd-` per non collidere.
3. **Dati veri soltanto.** Usa solo numeri/recensioni/claim già presenti nella pagina o nel report (es. il
   rating DentalPro 4,6/8.241 esiste già in pagina). MAI inventare recensioni, numeri, sconti o garanzie.
   Se una leva richiede un dato che non esiste (es. incentivo newsletter), scrivi il blocco con un
   segnaposto onesto tra parentesi quadre, es. "[incentivo da definire: es. accesso anticipato ai drop]".
4. **Marca ogni modifica** con l'attributo `data-jd="<id-leva>"` sull'elemento aggiunto/cambiato
   (es. `data-jd="leva-1"`, `data-jd="sezioni-hero"`). Servirà per l'evidenziatore.
5. La pagina resta STATICA: niente nuovi script, tranne (facoltativo) poche righe inline per un
   comportamento essenziale introdotto da una leva (es. mostrare la sticky bar dopo lo scroll). Lo snapshot
   non ha gli script originali: caroselli e menu originali sono fermi, non è un problema, non devi riattivarli.
   Se una leva dice "sostituisci il carosello con hero statico", nascondi le slide extra via CSS e tieni la prima.
6. In cima al `<body>` NON aggiungere banner/badge: la pagina deve restare pulita (il confronto lo fa
   la pagina indice, non tu).

## Compito 2 · `report.html`

Converti `../report-<slug>.md` in una pagina HTML leggibile e sobria, file unico `report.html` nella
cartella del caso. Requisiti:
- `<html lang="it">`, meta viewport, title "Audit · <dominio>".
- Design pulito, leggibile, serio da consulenza: massimo 720px di colonna, una famiglia sans di sistema
  (niente font esterni), palette neutra con UN colore d'accento scuro. Voto in evidenza in testa con una
  riga di spiegazione. Tabelle dell'appendice scrollabili su mobile (`overflow-x:auto`).
- Gli ID scheda (es. `SP-017 · A`) resi come `<code>`; i voti A–D con un piccolo badge.
- In fondo una sezione "Cosa è stato cambiato nella versione migliorata": elenco delle modifiche che hai
  effettivamente applicato in `improved.html`, ognuna con l'id `data-jd` corrispondente.
- Nessuno scroll orizzontale a 390px.

## Verifica (obbligatoria)

Con Playwright (executablePath:
`/Users/jacopodamiani/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-x64/chrome-headless-shell`,
pacchetto già installato in `/tmp/pwcheck`, lavora da lì) apri `improved.html` e `report.html` via `file://`:
- nessun errore JS in console;
- a 1366×768 E a 390×664: le modifiche delle leve sono presenti e visibili (verifica con selettori `[data-jd]`:
  posizione y, dimensioni);
- niente scroll orizzontale introdotto dalle tue modifiche (lo snapshot originale può averne di suo: confronta
  scrollWidth di original vs improved);
- fai uno screenshot di improved a 1366 e 390 e CONTROLLALO con i tuoi occhi se il tuo modello vede le
  immagini; altrimenti verifica via geometria (bounding box dei blocchi nuovi, sovrapposizioni con
  elementsFromPoint).

Alla fine rispondi SOLO con: elenco delle modifiche applicate (id → una riga), esito verifiche, eventuali
leve non applicabili e perché.
