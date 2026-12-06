# Brief del team · Report v2 lato marketing

## Cosa stiamo facendo
`research/conversion-study/report/index.html` (il "report v1") spiega a un responsabile marketing cosa contiene lo
studio. È tecnico: fonti, schede, voti, file. Il team deve produrne la **seconda versione, lato marketing**: lo stesso
contenuto riscritto per essere letto dal **target** della Conversion Library, come una **pagina di vendita senza
vendita**. L'unica azione è lasciare l'email per avere l'accesso gratuito alla libreria (lead generation).

Non è un lavoro di design. Il risultato è un **documento**: sezioni in ordine, copy definitivo e indicazioni di modulo.
Le indicazioni dicono dove va un box di numeri, una barra di ricerca, una lista consultabile, un form, un confronto.
Il direttore lo trasforma poi in una pagina HTML wireframe.

## Fatti verificati (usa solo questi numeri)
Tutti calcolati da `research/conversion-study/tools/build_report.py`. I dati grezzi sono in `window.R`, dentro
`research/conversion-study/report/index.html`.

- **Fonti:** 1.935 uniche, 1.852 verificate. Generali 1.062 (276 paper scientifici, 197 libri, 154 ricercatori,
  130 professionisti, 77 database di A/B test, 62 istituti, 53 pattern library, 51 corsi/newsletter/podcast,
  37 gallerie, 25 strumenti), design 550, copy 502. La più vecchia è del 1923 (Hopkins, *Scientific Advertising*).
- **Principi:** 822 schede in 16 rami (fondamenti e bias, attenzione, social proof, autorità e fiducia, scarsità e
  urgenza, prezzo e offerta, inversione del rischio, attrito e scelta, impegno progressivo, emozione e storia,
  reciprocità, pertinenza, recupero, dopo la conversione, copywriting, dark pattern). Ogni scheda ha un voto di prova:
  A 61 (meta-analisi o esperimenti replicati), B 260, C 381, D 120. Il voto D vuol dire "nessuna prova che regga":
  è circa un consiglio su sette.
- **Design:** 243 regole con misure (px, posizione, ordine), 6 blueprint di pagina con l'above the fold disegnato,
  36 screenshot di esempi reali, una checklist di revisione di 99 punti (8 bloccanti).
- **Libreria visiva:** 47 elementi di conversione (recensioni, CTA, countdown, garanzie, tabelle prezzi, form, popup…)
  in 471 varianti live, da copiare.
- **Copy:** 801 schede. 346 regole con prova, 150 template in italiano, 69 schede di sezione per tipo di pagina,
  47 specifiche di testo per gli elementi, 189 esempi reali con fonte.
- **Miti:** 135 miti di design e 9 di copy, ciascuno smontato con la fonte. Esempi: "gli utenti non scorrono" (quasi
  tutti scorrono, Huge 2014); "la fold non conta più" (57% del tempo nella prima schermata, NN/g); "l'80% del tempo è
  above the fold" (dato del 2010, oggi è il 57%); "niente spam" rassicura (in un test di Aagaard ha abbassato le
  iscrizioni del 18,7%).
- **Skill:** 6 skill per agenti AI. `cs-conversion-strategy`, `cs-offer`, `cs-copy`, `cs-funnel`, `cs-audit`,
  `conversion-elements`. Le due di punta sono `conversion-elements` per il design e `cs-copy` per il copy.
- **Lavoro:** ricerca principale in circa 3 giorni con più agenti in parallelo, circa 1.290 $ di calcolo.

## Cosa NON si dice
- Niente "anni e anni di studio" e niente "ho letto 197 libri": molte fonti sono state lette in sintesi.
- Nessun risultato garantito ("raddoppia le conversioni"). Il voto A misura la forza della prova, non il risultato
  sulla pagina del lettore.
- Niente paura, multe, leggi, dark pattern in chiave negativa. Il focus è il tasso di conversione e il successo della
  pagina, in modo chiaro e mirato, con tono serio.
- Nessuna testimonianza, cliente, logo o numero di iscritti inventato. Non esistono ancora. Se serve una prova sociale,
  segnala `[DA RACCOGLIERE: …]`.
- Costo e tempo si possono omettere o tradurre (per esempio "migliaia di ore-macchina" NO: non è verificato). Se li
  usi, usa i numeri veri.
- Nessuna frase attribuita a Jacopo, il fondatore, senza segnalarla `[DA CONFERMARE: …]`.

## Strumenti obbligatori per chi scrive
- Skill `cs-copy`, in `.github/skills/cs-copy/SKILL.md`, con la libreria `research/conversion-study/copy/`. Leggi le
  schede singole, non i file interi. Pagina tipo lead magnet: `sections/info-product-sales-page.md` più
  `sections/saas.md`.
- Voce e regole di forma già decise: `sites/conversion-library/strategy/MESSAGING.md`, §2. In sintesi: 0 punti
  esclamativi, niente "potrebbe/aiuta a", parole vietate, CTA "Mandami la libreria gratis".
- Il copy attuale della landing, `sites/conversion-library/landing/home.src.html`, è un punto di partenza da
  superare, non da copiare.
- Ultimo passaggio umano: skill `scrittura-umana` e `copy-editing` (niente "non è X, è Y", niente terzine, niente
  code di frase).

## Il team e i file condivisi (tutti in questa cartella)
| # | Ruolo | File che scrive | Legge |
|---|---|---|---|
| 1 | Ricercatore di audience | `01-AUDIENCE.md` | report v1, MESSAGING.md |
| 2 | Traduttore della ricerca (science writer) | `02-PROOF.md` | report v1, `principles/`, `design/`, `copy/` |
| 3 | Architetto del messaggio (content strategist) | `03-ARCHITECTURE.md` | report v1, 01, 02 appena esistono |
| 4 | Copywriter di conversione | `04-COPY.md` | tutti i precedenti |
| 5 | Copy chief e fact-checker | `05-REVIEW.md`, poi corregge 04 | tutti |

**Collaborazione.** `BOARD.md` è la bacheca comune. Chi ha una domanda o una richiesta per un altro ruolo la scrive lì
nel formato `- [ruolo → ruolo] domanda`. Chi risponde aggiunge sotto `  - risposta`. Prima di chiudere il tuo
lavoro, rileggi la bacheca e rispondi a quello che ti riguarda. Non modificare i file degli altri ruoli: scrivi a loro
sulla bacheca.

Scrivi tutto in italiano.

## Sincronizzazione
Quando un file è finito, la sua **ultima riga** è `STATO: FINITO`. Se ti serve il file di un altro ruolo, aspettalo
così (al massimo 45 minuti, poi vai avanti con quello che c'è e segnalalo sulla bacheca):

```bash
cd sites/conversion-library/strategy/marketing-v2
for i in $(seq 1 45); do tail -1 01-AUDIENCE.md 2>/dev/null | grep -q "STATO: FINITO" && break; sleep 60; done
```

Nel frattempo lavora: leggi le fonti, prepara la bozza, scrivi le domande sulla bacheca.
