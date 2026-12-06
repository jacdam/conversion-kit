# Regole del copy (`copy/rules/`)

Regole operative per scrivere ogni blocco di una landing: cosa deve dire, quanto è lunga, con che struttura e
con quali parole. Ogni regola ha template (marcati `esempio nostro`), esempi reali con fonte, l'adattamento
all'italiano e il grado di evidenza (FORTE · PRACTITIONER · CONVENZIONE · MITO). La teoria resta nelle schede
CP- ed EM- di `principles/` e in CTA-008…CTA-011 di `design/`: qui sono citate per ID, non riscritte.

Formato e regole: [../SPEC.md](../SPEC.md). Controllo: `python3 research/conversion-study/tools/validate_copy.py`.
Fonti unite: [../sources/rules.md](../sources/rules.md) (314 fonti uniche, 305 verificate aprendo la pagina, 9
segnate "non trovata" e usate senza numeri).

## Indice

| File | Prefisso | Schede | Cosa copre |
|---|---|---|---|
| [headlines.md](./headlines.md) | HL | 45 | headline, eyebrow, sub, headline di sezione; per consapevolezza, sofisticazione e tipo di pagina; message match; classi; prezzo e chiusura; test |
| [leads-body.md](./leads-body.md) | LD | 28 | i sei lead, prima frase, scivolo, transizioni, ritmo, ordine del body, lungo vs corto, sottotitoli, storia, chiusura, P.S. |
| [benefits-bullets.md](./benefits-bullets.md) | BN | 30 | feature → beneficio, bullet, fascination, numeri precisi, quanti claim, feature list, icone + etichetta, benefit strip |
| [proof-copy.md](./proof-copy.md) | PF | 30 | richiesta ed editing dei testimonial, casi studio, recensioni, numeri di prova, autorità, stampa, social proof negativa |
| [offer-price-copy.md](./offer-price-copy.md) | OF | 34 | blocco offerta e stack, bonus, prezzo in parole, ancore, sconti, garanzia, urgenza e scarsità (DP), rate, order bump, upsell |
| [objections-faq.md](./objections-faq.md) | OB | 24 | raccolta e mappa delle obiezioni, FAQ, "per chi è", ammissione di un difetto, inoculazione, rassicurazioni, BYAF |
| [cta-microcopy.md](./cta-microcopy.md) | CT | 33 | verbi per azione e fase, lunghezze, CTA secondarie e di chiusura, label, aiuto, placeholder, errori, stati, consensi, popup, confirmshaming (DP), thank-you, email |
| [voice-style.md](./voice-style.md) | VO | 30 | tono, leggibilità (Flesch, Gulpease), fluency, concretezza, marketese, parole da togliere, tic dei testi da AI, revisione, style guide, pronomi |
| [research-voc.md](./research-voc.md) | RS | 19 | voice of customer, review mining, interviste JTBD e Mom Test, sondaggi, mining di call e ticket, message testing, codifica, saturazione |
| [evidence-on-words.md](./evidence-on-words.md) | EV | 38 | raccolta trasversale di test e studi sulle parole: bottoni, headline su larga scala, linguistica della persuasione, framing, email, miti |
| **Totale** | | **311** | |

`italian.md` (IT) sta nella stessa cartella ma lo scrive un'altra chat, insieme a `formulas/`, `sections/`,
`elements/` e `swipe/`.

## Cosa c'è

- **Lunghezze e strutture** per ogni blocco: headline, sub, lead, bullet, testimonial, FAQ, garanzia, CTA,
  micro-copy, errori dei form, P.S.
- **Template** per livello di consapevolezza, per tipo di pagina (SaaS, servizi, ecommerce, info product,
  locale, personal brand) e per fase del funnel, con liste di verbi italiani per le CTA.
- **Evidenza sulle parole** (EV) con disegno, campione, metrica e limiti di ogni test. Tra i dati più solidi:
  l'archivio Upworthy (32.487 headline test), il trial BIT/NHS sui messaggi di donazione (oltre un
  milione di persone), Packard & Berger sul linguaggio concreto, le meta-analisi su gain/loss frame e sui
  messaggi a due facce.
- **Tecniche di pressione** (fake urgency, confirmshaming, clickbait) catalogate con tag `DP`, effetto misurato
  e backfire quando noti.

## Miti più importanti sfatati

- **"L'80% legge solo la headline"** e **"5 volte più lettori per la headline"**: il primo non ha fonte primaria
  (Copyblogger); il secondo è di Ogilvy e riguarda la stampa del 1963 (HL-045, EV-033).
- **"Headline ideale di 6 parole o 65 caratteri"** e **"numeri dispari +20%"**: smentiti dalla fonte che li
  riporta o non reperibili. Conta il numero in cifre, non la sua parità (HL-044, EV-038).
- **"Le 12 parole più persuasive secondo Yale"**: lo studio non esiste. Anche "you è la parola più persuasiva"
  dipende dal contesto (EV-034, EV-035).
- **Mehrabian 7-38-55 applicato al copy**: escluso dall'autore stesso (EV-036).
- **"Because" funziona sempre**: la ragione placebo di Langer non regge quando la richiesta costa (EV-018).
- **"+270% con le prime 5 recensioni"**: il numero è vero, ma è la probabilità d'acquisto con 5 recensioni contro
  0 presso un solo retailer, non un aumento del fatturato (PF, sezione miti).
- **"Più benefici elenchi, più convinci"**: dal quarto claim cresce lo scetticismo (Shu & Carlson 2014, BN).
- **"Ammettere un difetto aiuta sempre"**: funziona solo se il difetto viene subito confutato (meta-analisi Allen
  1991 e O'Keefe 1999, OB).
- **"Il bonus vale più dello sconto"** e **"il countdown aumenta sempre le vendite"**: l'evidenza è contraria o
  mista (OF, sezione miti).
- **"Bastano 5 utenti"** e **"chiedi ai clienti cosa vogliono"** applicati alla ricerca di messaggio (RS-018,
  RS-019).
- **"+124%" di Morkes & Nielsen** e **"attenzione da pesce rosso"**: il primo misura l'usabilità (51 utenti,
  1997), non le conversioni; il secondo non ha fonte (VO, LD).

## Limiti

- Molti test di wording sono singoli A/B di agenzie o vendor, spesso con metriche intermedie (clic invece di
  vendite) e campioni piccoli. Sono marcati PRACTITIONER. Nei dataset grandi l'effetto di una singola parola vale
  frazioni di punto percentuale.
- Le regole su order bump, upsell, nome dell'offerta, nome della garanzia, "per chi è" e gran parte della
  micro-copy restano CONVENZIONE: non esistono test pubblici con numeri.
- Fonti non accessibili, quindi senza numeri riportati: GoodUI (effetti riservati agli abbonati), CXL (403),
  Experian sulle emoji negli oggetti email, Outbrain sui numeri dispari, test Phrasee/Klaviyo sulle singole
  parole, PDF di alcuni paper (Banerjee & Urminsky su Marketing Science, Eisend 2006, Chen, Monroe & Lou 1998,
  Rick, Cryder & Loewenstein 2008). Di alcuni paper è stato letto solo l'abstract, e lo segnala la scheda.
- Due fonti centrali per le headline (i preprint di Banerjee & Urminsky) non sono ancora peer-reviewed.
- Non ci sono dati pubblici su test di copy in italiano (CTA in prima persona, testo del double opt-in): i campi
  "In italiano" sono adattamenti di convenzione, non risultati misurati.
- Gli esempi reali presi dai siti (H1, CTA) sono stati letti il 15/11/2026 e possono cambiare.
