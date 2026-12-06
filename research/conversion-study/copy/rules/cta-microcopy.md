# CTA e micro-copy: le parole del bottone, del form e degli stati

Questo file dice quali parole mettere nei punti in cui l'utente agisce: bottone, riga sotto il bottone, label, testo
d'aiuto, errore, caricamento, conferma, thank-you page, popup, rifiuto, checkout. La teoria e i test sul testo della
CTA sono già in `design/rules/cta-buttons.md` (CTA-007 verbo + oggetto, CTA-008 prima persona, CTA-009 impegno per
fase con il caso Obama, CTA-010 micro-copy rassicurante con i test Aagaard sulla privacy, CTA-011 parole-stop e
"free" secondo Unbounce) e nelle schede CP-070…CP-073, CP-096, CP-056: qui si citano per ID e non si ripetono i
numeri. Il valore aggiunto è operativo: liste di verbi italiani, lunghezze, template, esempi reali nuovi, messaggi di
errore pronti, stati, consensi, rifiuti.

Convenzioni: "parole" = parole grafiche contate con articoli e preposizioni; "caratteri" = spazi inclusi. Le righe
marcate `esempio nostro` sono scritte da noi; le altre hanno fonte.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Validazione inline vs solo all'invio (22 utenti, 6 varianti) | +22% successo, −22% errori, +31% soddisfazione, −42% tempo, −47% fissazioni | [Wroblewski, A List Apart 2009](https://alistapart.com/article/inline-validation-in-web-forms/) |
| Utenti che vedono i messaggi inline su campi facili / difficili | 30–50% / 80–100% | [Wroblewski 2009](https://alistapart.com/article/inline-validation-in-web-forms/) |
| Form conformi alle linee guida: invii senza errori al primo tentativo | 78% vs 42% | [NN/g su Seckler et al. CHI 2014](https://www.nngroup.com/articles/web-form-design/) |
| Siti e-commerce senza alcuna validazione inline | 31–32% | [Baymard 2024](https://baymard.com/blog/inline-form-validation) |
| Siti con messaggi di errore generici (non adattivi) | 98% | [Baymard 2023](https://baymard.com/blog/adaptive-validation-error-messages) |
| Siti che chiedono di creare l'account prima o durante il checkout | 42% | [Baymard 2023](https://baymard.com/blog/delayed-account-creation) |
| Cause di abbandono (esclusi i "sto solo guardando"): costi extra / fiducia nella carta / account obbligatorio / totale non visibile / carta rifiutata | 40% / 19% / 18% / 12% / 10% | [Baymard, cart abandonment](https://baymard.com/lists/cart-abandonment-rate) |
| Soglie di risposta percepita | 0,1 s istantaneo · 1 s flusso del pensiero · 10 s attenzione | [Nielsen 1993](https://www.nngroup.com/articles/response-times-3-important-limits/) |
| Barra di progresso animata vs nessun indicatore | disposti ad attendere in media 3 volte di più | [NN/g 2014, riportato da studio Univ. Nebraska-Lincoln](https://www.nngroup.com/articles/progress-indicators/) |
| Confirmshaming su un piano in abbonamento: scelta del piano caro | 68% tra chi non conosce i dark pattern, 35% tra chi li conosce | [Naheyan & Oyibo 2024, DOI](https://doi.org/10.1007/978-3-031-58226-4_15) |

## Testo della CTA

### CT-001 · Formula del label: verbo + oggetto + (qualificatore)

- **Regola.** Ogni CTA primaria = **verbo all'imperativo o in prima persona + oggetto concreto**, con un
  qualificatore facoltativo (gratis, prezzo, tempo, quantità). Totale **2–5 parole**, massimo 7 se c'è un
  qualificatore. L'oggetto è ciò che l'utente **riceve** nella pagina successiva, nominato con la stessa parola usata
  nella headline o nell'offerta.
- **Perché funziona.** Il label è la previsione di ciò che accade dopo il clic; più l'oggetto è specifico, più la
  previsione è affidabile e meno l'azione sembra un costo (CTA-007, CP-070, test MatchOffice e Fitness World). NN/g:
  "name a button to explain what it does" ([NN/g](https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/)).
- **Come si scrive.**
  1. Scrivi cosa c'è nella pagina successiva in un sostantivo ("preventivo", "guida PDF", "calendario della call").
  2. Scegli il verbo dalla lista CT-002 in base al tipo di azione.
  3. Aggiungi un qualificatore solo se toglie un'ansia reale (costo, durata) e se la riga sotto non lo dice già.
  4. Leggi il label da solo, fuori contesto: deve dire cosa succede anche a uno screen reader che elenca i link.
  5. Togli tutto ciò che non serve: "Clicca qui per", "Adesso", "Subito" sono riempitivi se non c'è una scadenza.
- **Template.** (`esempio nostro`)
  - [Verbo] + [il/la] + [oggetto] → "Ricevi il preventivo"
  - [Verbo] + [oggetto] + [gratis/in N minuti] → "Calcola la rata in 1 minuto"
  - [Verbo] + [il mio/la mia] + [oggetto] → "Prenota la mia call gratuita"
  - [Verbo] + [oggetto] + "·" + [prezzo] → "Iscriviti al corso · 197 €"
  - [Verbo 1] + "e" + [verbo 2] + [oggetto] → "Pianta e regala un albero"
- **Esempi reali.** "Calcola preventivo" e "Fai un preventivo" (homepage [Prima Assicurazioni](https://www.prima.it/),
  consultata nov. 2026); "Calcola il tuo preventivo" ([Verisure Italia](https://www.verisure.it/)); "Pianta e regala",
  "Crea la tua Foresta", "Ricevi lo sconto" ([Treedom](https://www.treedom.net/it/)); "Scarica l'app e ottieni 5€"
  ([Satispay](https://www.satispay.com/it-it/)); "Try Basecamp free" ([Basecamp](https://basecamp.com/)).
- **In italiano.** L'imperativo di seconda persona singolare (Ricevi, Prenota, Scopri) è lo standard nei siti B2C e
  in buona parte del B2B; regge anche con il "lei" nel testo perché il bottone è letto come comando dell'interfaccia.
  Per siti molto formali (banche private, studi legali) l'infinito ("Richiedere un appuntamento") suona burocratico:
  meglio un sostantivo d'azione ("Prenotazione appuntamento") o la prima persona ("Voglio un appuntamento").
  L'oggetto con l'articolo ("il preventivo") è più naturale dell'oggetto nudo ("Calcola preventivo"), che però fa
  risparmiare caratteri su mobile.
- **Evidenza.** PRACTITIONER per l'effetto dell'oggetto specifico (test in CTA-007/CP-070); CONVENZIONE per la
  struttura (NN/g, GOV.UK). Le cifre dei casi sono di singoli test: non trasferirle.
- **Errori comuni.** "Invia", "Conferma", "Continua" dove l'utente sta ricevendo qualcosa di nominabile; oggetto
  diverso da quello dell'offerta ("Scarica l'ebook" quando sopra si parlava di "checklist").
- **Collegamenti.** CTA-007, CTA-009, CP-070, FC-011, CT-002, CT-004; elementi `primary-button`, `cta-cluster`.
- **Fonti.** NN/g *OK-Cancel or Cancel-OK?* (Nielsen 2008); homepage Prima, Verisure, Treedom, Satispay, Basecamp
  (consultate nov. 2026).

### CT-002 · Banca dei verbi italiani per tipo di azione

- **Regola.** Scegli il verbo dalla colonna dell'azione reale che segue il clic. Un verbo che promette un'azione
  diversa da quella che accade (es. "Scarica" che apre un form) va cambiato o accompagnato dal costo ("Scarica: ti
  chiediamo solo l'email").
- **Perché funziona.** La coerenza tra verbo e passo successivo riduce i clic su "Indietro" (Baymard, in CTA-009) e
  l'ansia da incertezza (AF-038). I verbi di costo ("Acquista", "Ordina", "Invia") spostano l'attenzione su ciò che si
  dà (CTA-007, test MatchOffice "Order" → "Get").
- **Come si scrive.**

  | Azione dopo il clic | Verbi consigliati | Verbi da evitare o testare |
  |---|---|---|
  | Ricevere un contenuto (lead magnet) | Scarica, Ricevi, Leggi, Guarda | Invia, Richiedi |
  | Prova gratuita / freemium | Inizia, Prova, Attiva, Crea (il tuo account) | Registrati, Iscriviti (se nulla di nuovo) |
  | Preventivo / calcolo | Calcola, Ricevi, Confronta, Scopri (quanto costa) | Richiedi, Invia richiesta |
  | Prenotazione | Prenota, Scegli (l'orario), Fissa | Contattaci, Invia |
  | Acquisto | Acquista, Compra, Aggiungi al carrello, Paga, Ordina | Procedi, Continua (nel passo finale) |
  | Iscrizione a lista / evento | Iscriviti, Partecipa, Riserva (il posto), Unisciti | Invia, Subscribe |
  | Esplorazione (freddo) | Scopri, Guarda, Vedi, Esplora, Fai il test | Inizia ora (se non si inizia nulla) |
  | Avanzamento in un form multi-step | Continua, Avanti, Salva e continua | Invia (prima dell'ultimo passo) |
  | Conferma finale | Conferma e paga, Conferma l'ordine, Paga 49 € | Invia, OK |
  | Contatto umano | Parla con, Chiama, Scrivi a, Chatta con | Contattaci (generico) |

- **Template.** (`esempio nostro`) "Scarica la checklist", "Inizia la prova di 14 giorni", "Calcola il tuo
  risparmio", "Prenota 20 minuti con Marco", "Riserva il tuo posto", "Fai il test (2 min)", "Salva e continua",
  "Conferma e paga 49 €", "Parla con un consulente".
- **Esempi reali.** GOV.UK prescrive verbi per contesto: "Start now", "Continue" se il servizio non salva, "Save and
  continue" se salva, "Pay" per pagare, "Confirm and send" se non ci sono condizioni legali, "Accept and send" se ci
  sono ([GOV.UK Design System, Button](https://design-system.service.gov.uk/components/button/)). In Italia: "Verifica
  copertura" ([iliad](https://www.iliad.it/)), "Attiva abbonamento" ([Treedom](https://www.treedom.net/it/)), "Prova
  ora" e "Inizia subito" ([HelloFresh Italia](https://www.hellofresh.it/)), "APRI IL CONTO" ([Fineco](https://www.fineco.it/)).
- **In italiano.** "Registrati" e "Iscriviti" sono neutri ma descrivono un obbligo, non un risultato: usali solo se il
  risultato è proprio l'iscrizione (evento, newsletter). "Procedi" è da gestionale: sostituiscilo con il passo
  ("Procedi al pagamento" → "Vai al pagamento"). Evita gli anglicismi nel bottone ("Get started", "Join") salvo brand
  che parlano inglese per scelta; "Inizia" è più corto di "Comincia".
- **Evidenza.** CONVENZIONE (GOV.UK, NN/g) + PRACTITIONER per i verbi di costo (CTA-007).
- **Errori comuni.** Stesso verbo per azioni diverse nella stessa pagina ("Scopri" per prezzi, demo e blog); verbo di
  acquisto ("Acquista") su un bottone che apre solo la pagina prodotto.
- **Collegamenti.** CTA-007, CTA-009, CP-070, AF-038, CT-001, CT-003.
- **Fonti.** GOV.UK Design System *Button*; homepage iliad, Treedom, HelloFresh Italia, Fineco (consultate nov. 2026).

### CT-003 · Verbi e impegno per fase del funnel

- **Regola.** Associa a ogni fase un livello di impegno nel label e non saltare più di un gradino tra due CTA
  consecutive: freddo → "guarda/scopri/fai il test"; tiepido → "scarica/calcola/vedi i prezzi"; caldo →
  "prova/prenota"; acquisto → "acquista/paga + prezzo". La tabella completa delle fasi è in CTA-009; qui c'è la scala
  operativa delle parole.
- **Perché funziona.** Le richieste piccole aprono la strada a quelle grandi (IP-002 foot-in-the-door, IP-015
  yes-ladder) e il caso Obama (CP-072, CTA-009) mostra che un label di esplorazione può battere un label di impegno
  sullo stesso passo.
- **Come si scrive.** Scala dell'impegno, dal più basso al più alto (`esempio nostro`):
  1. Guarda (video, demo registrata) · Leggi
  2. Scopri come funziona · Vedi esempi
  3. Fai il test · Calcola · Confronta
  4. Scarica · Ricevi via email (costo: email)
  5. Vedi i prezzi · Scegli il piano
  6. Inizia la prova · Crea l'account (costo: dati)
  7. Prenota la call · Richiedi la proposta (costo: tempo)
  8. Acquista · Paga [prezzo] (costo: denaro)
  Per una landing con un solo obiettivo usa sempre lo stesso gradino in tutti i bottoni; cambia solo le parole
  intorno (CT-009).
- **Template.** (`esempio nostro`) Ads freddi: "Guarda come funziona (90 s)"; retargeting: "Calcola quanto
  risparmi"; email a lista calda: "Prenota la tua call"; pagina di vendita: "Sì, voglio il corso a 197 €".
- **Esempi reali.** Noom e i quiz funnel usano "Continue" perché la pagina è già il primo passo (in CTA-009);
  "Learn More" + foto "Family" contro "Sign Up" in Obama 2008 (CP-072).
- **In italiano.** "Scopri di più" è il gradino 2 più abusato in Italia (17 occorrenze nella sola homepage Fineco,
  [fineco.it](https://www.fineco.it/), conteggio nostro nov. 2026): diventa rumore. Sostituiscilo con l'oggetto
  ("Scopri le carte", "Vedi le commissioni").
- **Evidenza.** PRACTITIONER (Obama, n grande ma test multivariato con immagine) + CONVENZIONE.
- **Errori comuni.** CTA freddo in fondo a una pagina di vendita lunga (dove il lettore è ormai caldo); salto da
  "Scopri" a un form di 9 campi.
- **Collegamenti.** CTA-009, CP-072, IP-002, IP-015, IP-040, CT-002, CT-009.
- **Fonti.** Optimizely, Siroker (in CP-072); homepage Fineco (consultata nov. 2026).

### CT-004 · Lunghezza del label: parole, caratteri, espansione italiana

- **Regola.** Label primaria **2–5 parole** e **≤ 25 caratteri** per stare su una riga in un bottone mobile a tutta
  larghezza con testo 16–18 px; massimo **35 caratteri** con qualificatore. Se il testo inglese di riferimento ha N
  caratteri, pianifica lo spazio per l'italiano a **N × 1,3**. Mai andare a capo dentro un bottone primario (eccezione:
  il bottone a due righe di CTA-019, con una riga principale e una secondaria più piccola).
- **Perché funziona.** Un label che va a capo perde la forma di bottone e rallenta la lettura; i label lunghi
  diventano frasi, e le frasi vengono lette come testo e non come azione (CONVENZIONE di UX writing, Yifrah
  *Microcopy*, cap. sui bottoni). L'espansione dall'inglese all'italiano è sistematica: articoli, preposizioni
  articolate e verbi più lunghi ("Get" 3 car. → "Ricevi" 6).
- **Come si scrive.**
  - Taglia nell'ordine: avverbi ("subito", "ora"), aggettivi ("gratuito" se è già scritto sotto), articoli.
  - Sposta i qualificatori nella riga sotto il bottone (CT-012) se superi 25 caratteri.
  - Controlla a 320 px di larghezza viewport con il font reale.
- **Template.** Coppie lunga → corta (`esempio nostro`): "Inizia la tua prova gratuita di 14 giorni" (41) → "Prova
  gratis 14 giorni" (22); "Richiedi subito il tuo preventivo personalizzato" (48) → "Ricevi il preventivo" (20);
  "Prenota ora la tua consulenza gratuita" (38) → "Prenota la consulenza" (21) + riga "Gratis, 30 minuti".
- **Esempi reali.** "Calcola preventivo" 18 caratteri ([Prima](https://www.prima.it/)); "Verifica copertura" 18
  ([iliad](https://www.iliad.it/)); "Try Basecamp free" 17 ([Basecamp](https://basecamp.com/)).
- **In italiano.** Le traduzioni letterali sono il primo motivo di bottoni che vanno a capo: "Start my free trial"
  (19) → "Inizia la mia prova gratuita" (28). Usa le versioni compatte: "Prova gratis" (12), "Inizia gratis" (13).
- **Evidenza.** CONVENZIONE. Il fattore 1,3 è un margine di progetto nostro, non un dato misurato: verifica sempre
  con il testo reale.
- **Errori comuni.** Bottone dimensionato sul testo inglese del mockup; label in maiuscolo spaziato, che allarga il
  bottone (quanto dipende dal font: misura).
- **Collegamenti.** CTA-001, CTA-007, CTA-019, CT-001, CT-012; elemento `primary-button`, `sticky-cta`.
- **Fonti.** Yifrah, *Microcopy: The Complete Guide* (2017, [Open Library](https://openlibrary.org/works/OL43459246W),
  [microcopybook.com](https://www.microcopybook.com/)); homepage Prima, iliad, Basecamp (consultate nov. 2026).

### CT-005 · Prima persona in italiano: le forme che suonano naturali

- **Regola.** Quando testi la prima persona (CTA-008, CP-071), usa una di queste tre forme e non tradurre "my" con
  "mio" sopra un verbo all'imperativo: (a) **"Voglio + oggetto"**; (b) **"Sì, + verbo in prima persona/imperativo"**
  per bottoni dopo una domanda; (c) **imperativo + "il mio/la mia"** solo se l'oggetto è posseduto (piano, posto,
  copia, sconto).
- **Perché funziona.** Il label in prima persona è la frase dell'utente che conferma la scelta (CTA-008); in italiano
  "Ottieni il mio piano" mescola due voci (tu che comandi, io che possiedo) e suona tradotto. "Voglio il mio piano"
  mantiene una sola voce.
- **Come si scrive.**
  - "Voglio" + oggetto + qualificatore: "Voglio il preventivo gratuito".
  - "Sì," + azione: dopo una domanda nel titolo del popup o del form ("Vuoi il 10%?" → "Sì, mandami il codice").
  - Imperativo + possessivo: "Riserva il mio posto", "Inizia la mia prova" (accettabile perché "la mia prova" è un
    oggetto, come in CTA-008).
  - Mai la prima persona in un bottone accanto a una headline in prima persona plurale ("Ti aiutiamo…" + "Voglio…"
    regge; "Iniziamo insieme" + "Inizia la mia" no).
- **Template.** (`esempio nostro`) "Voglio il mio sconto", "Sì, voglio partecipare", "Sì, prenoto il mio posto",
  "Riserva il mio posto", "Mandami la guida", "Inizia la mia prova di 14 giorni".
- **Esempi reali.** "I'M READY TO SCALE" di Acquisition.com e "Start my free 30 day trial" di Unbounce sono gli
  esempi già catalogati in CTA-007/CTA-008.
- **In italiano.** "Voglio" è diretto e può suonare brusco in settori formali: alternativa "Desidero ricevere…"
  (troppo lunga per un bottone) o tornare all'imperativo. Nei lead form B2B italiani la prima persona è rara: è un
  terreno di test con poca concorrenza.
- **Evidenza.** PRACTITIONER (CTA-008: due test nella stessa direzione, Unbounce +90% sul CTR e un forum −24,91% passando da "My" a "Your", con ampiezze molto diverse; [ContentVerve, archivio](http://web.archive.org/web/20150109193437/http://contentverve.com/10-call-to-action-case-studies-examples-from-button-tests/)). Nessun test pubblico su
  label italiani in prima persona trovato.
- **Errori comuni.** "Ottieni il mio", "Scarica la mia guida gratuita adesso" (38 caratteri); prima persona in un
  bottone che serve a un'azione distruttiva ("Cancella il mio account" va bene come chiarezza, non come persuasione).
- **Collegamenti.** CTA-008, CP-071, CP-055 (pronomi), CT-001, CT-024.
- **Fonti.** ContentVerve, *10 Call-to-Action Case Studies* (in CTA-008/CP-071).

### CT-006 · Prezzo, tempo o quantità dentro il bottone

- **Regola.** Metti il **prezzo nel bottone** solo nel passo in cui si paga davvero (checkout, pagina di vendita
  con pagamento al clic) e il **tempo** ("2 min", "30 s") nei bottoni che avviano un compito (quiz, preventivo,
  form multi-step). Formato: label + " · " + valore, o valore alla fine ("Paga 49 €"). Mai prezzo nel bottone di
  un passo che non addebita.
- **Perché funziona.** Il prezzo esplicito al momento del pagamento elimina la sorpresa che genera il 12%
  di abbandoni per "totale non visibile" e il 40% per costi extra (Baymard, [cart abandonment](https://baymard.com/lists/cart-abandonment-rate));
  il tempo stimato riduce il costo percepito del compito (AF-013, AF-038). Esempio citato in CTA-010: DotComSecrets
  scrive il costo di spedizione nel bottone.
- **Come si scrive.**
  - Checkout: "Paga 49,00 €" o "Conferma e paga 49,00 €" con lo stesso importo del riepilogo (FC-014).
  - Abbonamento: "Inizia l'abbonamento · 9 €/mese"; se c'è prova: "Inizia la prova gratuita" + riga "Poi 9 €/mese,
    disdici quando vuoi".
  - Quiz/preventivo: "Fai il test · 2 min", "Calcola la rata (30 secondi)".
- **Template.** (`esempio nostro`) "Paga [importo totale]"; "Ordina ora · consegna [giorno]"; "Prenota per [importo]
  (rimborsabile)"; "Inizia (3 domande)"; "Calcola in [N] secondi".
- **Esempi reali.** GOV.UK usa "Pay" come label standard del pagamento ([Button](https://design-system.service.gov.uk/components/button/));
  "You pay only $9.95 for shipping and handling" nel bottone DotComSecrets (in CTA-010).
- **In italiano.** Formato prezzo: "49 €" o "49,00 €" con spazio e virgola decimale; "€49" è un anglicismo
  tipografico accettato nell'e-commerce ma incoerente se il resto della pagina usa "49 €". "/mese" è più compatto di
  "al mese".
- **Evidenza.** CONVENZIONE + dati Baymard sulle cause di abbandono (sondaggio, non test sul bottone).
- **Errori comuni.** Importo nel bottone diverso dal totale (spedizione aggiunta dopo); "2 min" su un form che ne
  richiede 10.
- **Collegamenti.** CTA-010, CTA-019, CTA-020, FC-014, AF-041, CT-012, CT-032; elemento `price-display`.
- **Fonti.** Baymard *Cart abandonment rate*; GOV.UK *Button*.

### CT-007 · Grafia del bottone: maiuscole, punteggiatura, icone

- **Regola.** **Maiuscola solo all'iniziale** (sentence case); niente punto finale; niente punto esclamativo nei
  bottoni di sistema; freccia "→" solo nei bottoni che portano avanti in un flusso; icona solo se aggiunge significato
  (lucchetto sul pagamento, download sul file). Tutto maiuscolo solo come scelta di voce documentata in DESIGN.md.
- **Perché funziona.** GOV.UK: "Write button text in sentence case, describing the action it performs"
  ([Button](https://design-system.service.gov.uk/components/button/)). Il maiuscolo riduce la leggibilità delle
  parole lunghe e allarga il bottone (CT-004).
- **Come si scrive.** "Prenota la call" e non "Prenota La Call" (title case all'inglese) né "PRENOTA LA CALL"; "Paga
  in sicurezza" con icona lucchetto a sinistra; "Continua →" nei form multi-step.
- **Template.** (`esempio nostro`) "Scarica il PDF" + icona download; "Paga 49 €" + lucchetto; "Avanti →".
- **Esempi reali.** Fineco usa "APRI IL CONTO" in maiuscolo mentre gli altri link sono in sentence case
  ([fineco.it](https://www.fineco.it/)): il maiuscolo funziona come marcatore della CTA primaria.
- **In italiano.** Il title case inglese ("Inizia La Prova") è un errore di traduzione frequente: in italiano le
  maiuscole interne non si usano. Le sigle restano maiuscole ("Scarica il PDF").
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** "Invia!"; emoji nel bottone; icone diverse per ogni bottone.
- **Collegamenti.** CTA-004, CTA-023, CT-004, regole VO in voice-style.md.
- **Fonti.** GOV.UK *Button*; homepage Fineco (consultata nov. 2026).

### CT-008 · CTA secondarie e link testuali: dire la destinazione

- **Regola.** Ogni CTA secondaria o link nomina la **destinazione o il contenuto** ("Vedi le commissioni", "Leggi
  il caso Rossi Srl", "Confronta i piani"), mai solo "Scopri di più", "Leggi di più", "Clicca qui". Se in una pagina ci
  sono più link "Scopri di più", ognuno deve diventare unico. La secondaria offre un'alternativa di **impegno più
  basso** della primaria, non un'azione in competizione.
- **Perché funziona.** NN/g: "Learn More" ha "poor information scent", "creates uncertainty, because users don't know
  what to expect", e gli utenti di screen reader sentono solo una lista di link uguali ([NN/g 2015](https://www.nngroup.com/articles/learn-more-links/)).
  Mailchimp: "Try to avoid 'click here' or 'learn more'" ([Mailchimp, Writing for Accessibility](https://styleguide.mailchimp.com/writing-for-accessibility/)).
- **Come si scrive.**
  1. Coppia primaria/secondaria: primaria = azione dell'obiettivo; secondaria = prova o informazione che porta alla
     primaria ("Prova gratis" / "Guarda la demo di 2 minuti").
  2. Link nel testo: le parole del link sono il sostantivo della destinazione ("le [condizioni di rimborso]").
  3. Link a file: tipo e peso ("Scarica il listino (PDF, 1,2 MB)").
- **Template.** (`esempio nostro`) "Vedi come funziona", "Guarda un esempio di report", "Confronta i 3 piani",
  "Leggi le recensioni (412)", "Parla con una persona", "Scarica la scheda tecnica (PDF)".
- **Esempi reali.** iliad: "Scopri le altre offerte mobile", "Scopri le altre offerte fibra" ([iliad](https://www.iliad.it/)),
  dove "Scopri" è completato dall'oggetto; Basecamp: "Try Basecamp free _or_ Check out more example projects"
  ([Basecamp](https://basecamp.com/)), secondaria che riduce l'impegno.
- **In italiano.** "Scopri di più" e "clicca qui" sono i due riempitivi più comuni; "Approfondisci" ha lo stesso
  problema. Usa "Vedi" per pagine, "Leggi" per testi, "Guarda" per video, "Scarica" per file.
- **Evidenza.** CONVENZIONE (NN/g, Mailchimp, WCAG 2.4.4 scopo del link).
- **Errori comuni.** Secondaria con lo stesso peso visivo della primaria (CTA-005, CTA-006); "Contattaci" come
  secondaria accanto a "Acquista" in una pagina di prodotto da 29 €.
- **Collegamenti.** CTA-005, CTA-006, CTA-023, CT-002; elemento `cta-cluster`.
- **Fonti.** NN/g *"Learn More" Links: You Can Do Better* (Sherwin 2015); Mailchimp *Writing for Accessibility*;
  homepage iliad, Basecamp (consultate nov. 2026).

### CT-009 · CTA ripetute: stessa azione, parole diverse

- **Regola.** In una landing con un obiettivo, ogni ripetizione della CTA porta **alla stessa azione** e usa lo
  **stesso verbo e lo stesso oggetto** del bottone principale; cambia la **riga sopra o sotto** il bottone, che
  riprende la sezione appena letta. Il label può variare solo nel qualificatore ("Prenota la call" → "Prenota la call
  gratuita" → "Prenota la call · 3 posti questa settimana" se vero).
- **Perché funziona.** Un label che cambia verbo a ogni sezione fa pensare a destinazioni diverse (NN/g su link
  ambigui, CT-008). Il contesto della sezione diventa la reason-why del clic (CP-054, CP-052), mentre il bottone resta
  riconoscibile. Ripetizione e posizione sono già trattate in CTA-013.
- **Come si scrive.** Per ogni sezione, una riga-ponte di 6–12 parole che collega l'ultimo punto della sezione
  all'azione:
  - dopo i benefici: "Se ti riconosci in almeno due punti, parliamone."
  - dopo la prova: "Lo stesso metodo che ha usato [cliente]."
  - dopo il prezzo: "Un'unica tariffa, nessun rinnovo automatico."
  - dopo la FAQ: "Altre domande? Le facciamo in call."
- **Template.** (`esempio nostro`) Riga-ponte + bottone fisso:
  - "[Beneficio appena descritto], da [tempo]. → [Verbo + oggetto]"
  - "Come [nome cliente], puoi [risultato]. → [Verbo + oggetto]"
  - "[Obiezione appena risolta]? Ne abbiamo parlato sopra. → [Verbo + oggetto]"
- **Esempi reali.** Basecamp chiude la homepage lunga con lo stesso "Try Basecamp free" del hero ([basecamp.com](https://basecamp.com/));
  Verisure ripete "Calcola preventivo" 9 volte nella homepage, con una sola variante "Calcola il tuo preventivo"
  ([verisure.it](https://www.verisure.it/), conteggio nostro nov. 2026).
- **In italiano.** Le righe-ponte in italiano si allungano: tienile su una riga a 1440 px (≤ 70 caratteri).
- **Evidenza.** CONVENZIONE. Nessun test pubblico isola "stesso label" contro "label diversi".
- **Errori comuni.** "Inizia ora", "Unisciti a noi", "Provalo", "Voglio entrare" per la stessa azione in quattro
  sezioni.
- **Collegamenti.** CTA-013, CP-052, CP-054, CT-003, CT-010; elementi `primary-button`, `closing-cta`, `sticky-cta`.
- **Fonti.** Homepage Basecamp e Verisure (consultate nov. 2026); NN/g *Learn More links*.

### CT-010 · CTA di chiusura: riepilogo, rischio, azione

- **Regola.** Il blocco finale ha 4 parti in quest'ordine: **titolo** di 4–10 parole che riprende la promessa della
  headline (non "Pronto a iniziare?"); **riepilogo** di 1–3 righe o 3 bullet con cosa si riceve; **bottone** identico
  al principale; **riga di rischio** sotto (garanzia, disdetta, tempi). Opzionale: P.S. o seconda via per chi non è
  pronto (CT-008).
- **Perché funziona.** Chi arriva in fondo ha letto tutto e cerca conferma: il riepilogo riduce il carico di memoria,
  la riga di rischio risponde all'ultima ansia (CP-073, CTA-010), la libertà di scelta (CP-056, BYAF) abbassa la
  reattanza nella richiesta finale.
- **Come si scrive.**
  1. Titolo: risultato + tempo o risultato + per chi ("Fatture in ordine entro aprile").
  2. Riepilogo: le 3 cose concrete che si ricevono, con numeri ("8 lezioni · 3 modelli · 1 call di revisione").
  3. Bottone: stesso verbo + oggetto (CT-009).
  4. Riga: garanzia o condizione ("Rimborso entro 30 giorni, senza domande").
  5. Eventuale BYAF: "Se non fa per te, nessun problema: resta comunque la guida gratuita."
- **Template.** (`esempio nostro`)
  - "[Risultato] in [tempo]. / [Cosa ricevi: 3 elementi]. / [CTA] / [Garanzia]."
  - "Ancora indeciso? Prova [N] giorni. Se non ti serve, disdici con un clic." + [CTA]
  - "Hai letto fin qui: [il problema] lo conosci. [Soluzione] costa [prezzo]." + [CTA]
- **Esempi reali.** Il P.S. come ultima chiamata è catalogato in CP-069; ClickFunnels usa una riga d'invito sopra il
  bottone ("Start for free today.", in CTA-010).
- **In italiano.** "Pronto a iniziare?" e "Cosa aspetti?" sono i titoli di chiusura più logori: un titolo con il
  risultato specifico è più corto e più forte. Il "tu" retorico ("Hai letto fin qui") funziona in B2C, suona
  insistente in B2B formale.
- **Evidenza.** CONVENZIONE (struttura direct response) + PRACTITIONER per la micro-copy di rischio (CTA-010).
- **Errori comuni.** Chiusura con un form diverso da quello del hero; banda colorata con solo "Contattaci".
- **Collegamenti.** CP-056, CP-069, CP-073, CTA-010, CTA-013, CT-009, CT-012; elemento `closing-cta`, `guarantee`.
- **Fonti.** Schede CP-056, CP-069, CTA-010.

### CT-011 · Micro-copy sotto il bottone: liste pronte per ansia

- **Regola.** Sotto ogni CTA primaria una riga di **≤ 10 parole** che risponde all'ansia **di quel passo** (le regole
  di formato e i test sono in CTA-010 e CTA-011). Scegli **una** ansia, o al massimo 3 elementi separati da "·".
  Scrivi in positivo, con un fatto verificabile (numero, tempo, condizione).
- **Perché funziona.** Le ansie di fondo funnel sono costi, impegno e dati personali (Baymard: costi extra 40%,
  fiducia nella carta 19%, account obbligatorio 18%, [cart abandonment](https://baymard.com/lists/cart-abandonment-rate));
  una risposta puntuale accanto al bottone toglie l'attrito nel punto in cui nasce (CP-073, AF-038).
- **Come si scrive.** Liste per ansia (`esempio nostro`):

  | Ansia | Righe |
  |---|---|
  | Costo | "Gratis per 14 giorni, poi 9 €/mese" · "Nessuna carta richiesta" · "Spedizione inclusa" |
  | Impegno | "Disdici quando vuoi, in 1 clic" · "Nessun vincolo di durata" · "Puoi cambiare piano dopo" |
  | Tempo | "Ci vogliono 2 minuti" · "Risposta entro 24 ore lavorative" · "La guida arriva subito via email" |
  | Dati | "Usiamo l'email solo per mandarti la guida" · "Una email a settimana, disiscrizione in 1 clic" |
  | Telefono | "Ti chiamiamo solo per fissare l'orario" (CP-096) |
  | Risultato | "Rimborso entro 30 giorni se non ti serve" · "Se il preventivo non ti convince, non devi nulla" |
  | Vendita | "Nessuna proposta commerciale nella prima call" (AF-038) |
  | Sicurezza | "Pagamento protetto con [Stripe/PayPal]" · "Paghi alla consegna" |

- **Template.** (`esempio nostro`) "[Condizione di costo] · [condizione di uscita]"; "[Cosa succede] entro [tempo]";
  "Solo [uso del dato], niente altro".
- **Esempi reali.** "We'll respond to your request within four hours" (Unbounce) e "We guarantee 100% privacy. Your
  information will not be shared" (Aagaard/BettingExpert) sono in CTA-010; Satispay mette il beneficio accanto alla
  CTA: "Scarica l'app e ottieni 5€" ([satispay.com](https://www.satispay.com/it-it/)).
- **In italiano.** "Nessun impegno" è la formula più diffusa e quindi la meno notata: preferisci la versione con il
  fatto ("Paghi solo se accetti il preventivo"). "Senza spam" nomina la paura: vedi CTA-011.
- **Evidenza.** PRACTITIONER (test Aagaard in CTA-010/011; CRE +116% con più modifiche in CP-073, [conversion-rate-experts.com](https://conversion-rate-experts.com/crazy-egg-case-study/)).
- **Errori comuni.** Tre righe di rassicurazione impilate; garanzie non vere ("Rimborso garantito" senza condizioni
  scritte altrove).
- **Collegamenti.** CTA-010, CTA-011, CP-073, CP-096, AF-038, FC-016, CT-012; elementi `primary-button`,
  `security-seals`, `benefit-strip`.
- **Fonti.** Baymard *Cart abandonment rate*; schede CTA-010, CTA-011, CP-073; homepage Satispay (consultata nov. 2026).

### CT-012 · Micro-copy "cosa succede dopo"

- **Regola.** Sopra o sotto il form, una riga o una lista di **2–3 passi numerati** che dice cosa succede dopo il
  clic, con tempi: "1. Compili (2 min) · 2. Ti chiamiamo entro 24 h · 3. Ricevi la proposta". Obbligatoria per
  richieste di preventivo, call, candidature, prove con carta.
- **Perché funziona.** L'incertezza sul passo successivo genera ansia e abbandono (AF-038, AF-039); NN/g lega l'ansia
  alla mancanza di feedback sullo stato del sistema ([NN/g, progress indicators](https://www.nngroup.com/articles/progress-indicators/)).
  La riga di Spool "You do not need to create an account to make purchases" è lo stesso meccanismo (CTA-009).
- **Come si scrive.**
  - Passi al presente o futuro, soggetto chiaro: "Ti scriviamo", "Ricevi".
  - Tempo in unità concrete ("entro 24 ore lavorative", non "a breve").
  - Ultimo passo = il beneficio, non un'altra burocrazia.
- **Template.** (`esempio nostro`)
  - "Cosa succede ora: [passo 1, tempo] → [passo 2, tempo] → [risultato]."
  - "Dopo l'invio: ti scriviamo entro [tempo] da [nome@dominio] per [scopo]."
  - "Non ti addebitiamo nulla fino al [giorno]: ti avvisiamo [N] giorni prima."
- **Esempi reali.** GOV.UK mette "What happens next" in ogni pagina di conferma ([GOV.UK, Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/));
  Satispay spiega nella FAQ della homepage cosa serve per registrarsi ("Bastano pochi minuti e: il tuo smartphone…"),
  [satispay.com](https://www.satispay.com/it-it/).
- **In italiano.** "Entro 24 ore" senza "lavorative" crea un'aspettativa che il venerdì sera non regge; scrivi l'orario
  reale.
- **Evidenza.** CONVENZIONE (NN/g, GOV.UK) + PRACTITIONER (Spool, aneddotico).
- **Errori comuni.** "Ti ricontatteremo al più presto"; tre passi che sono tutti a carico dell'utente.
- **Collegamenti.** AF-038, AF-039, CTA-009, PC-028, CT-011, CT-026; elementi `lead-form`, `multi-step-form`.
- **Fonti.** NN/g *Progress Indicators Make a Slow System Less Insufferable* (Sherwin 2014); GOV.UK *Confirmation
  pages*; homepage Satispay (consultata nov. 2026).

## Form: label, aiuto, placeholder

### CT-013 · Label dei campi: nome del dato, 1–3 parole

- **Regola.** La label è il **nome del dato** in **1–3 parole** ("Email", "Nome e cognome", "Partita IVA"), sempre
  visibile sopra il campo (posizione e tipografia in FC-004). Facoltativi segnati "(facoltativo)" (FC-005). Per i
  form conversazionali o a un campo per schermo, la label può diventare una **domanda** di ≤ 10 parole ("Come ti
  chiami?").
- **Perché funziona.** La label è ciò che l'utente rilegge per controllare le risposte e correggere gli errori; se
  sparisce o è vaga, l'errore non si trova (NN/g, 7 danni del placeholder-come-label, [Sherwin 2014](https://www.nngroup.com/articles/form-design-placeholders/)).
  GOV.UK chiede che il messaggio di errore riprenda le parole della label, quindi la label deve essere precisa
  ([Error message](https://design-system.service.gov.uk/components/error-message/)).
- **Come si scrive.**
  - Usa il nome che l'utente userebbe ("Cellulare" e non "Recapito telefonico mobile").
  - Specifica il formato solo se non è ovvio, nel testo d'aiuto (CT-014), non nella label.
  - Un dato per campo: "Indirizzo" + "Numero civico" separati se li validi separatamente.
  - Domande nella label quando c'è una scelta: "Per chi è il regalo?" con radio.
- **Template.** Coppie da evitare → da usare (`esempio nostro`): "Indirizzo e-mail aziendale (obbligatorio)*" →
  "Email di lavoro"; "Inserisci il tuo nome" → "Nome"; "Num. tel." → "Cellulare"; "Ragione sociale/Denominazione" →
  "Nome dell'azienda"; "CAP/ZIP" → "CAP".
- **Esempi reali.** GOV.UK usa label-domanda come titolo di pagina ("When was your passport issued?", "What is your
  nationality?") e label-nome nei campi singoli ("National Insurance number") ([GOV.UK Error message](https://design-system.service.gov.uk/components/error-message/));
  GOV.UK aggiunge "(optional)" ai facoltativi e vieta l'asterisco sugli obbligatori ([Question pages](https://design-system.service.gov.uk/patterns/question-pages/)),
  in contrasto con Baymard che segna entrambi (FC-005): scegli una convenzione e applicala ovunque.
- **In italiano.** "E-mail", "email" o "mail": scegli una grafia e tienila (l'italiano corrente usa sia "email" sia
  "e-mail"). "Nome e cognome" in un campo unico evita la questione dei cognomi composti. "Codice fiscale" non va
  abbreviato in "C.F." per utenti non professionali.
- **Evidenza.** CONVENZIONE (NN/g, GOV.UK) + FORTE qualitativo per la visibilità (FC-004).
- **Errori comuni.** Label in maiuscolo; label uguale al placeholder; "Messaggio" per un textarea che deve contenere
  una richiesta precisa (meglio "Di che cosa hai bisogno?").
- **Collegamenti.** FC-004, FC-005, AF-018, AF-019, CT-014, CT-015, CT-016; elemento `lead-form`.
- **Fonti.** NN/g *Placeholders in Form Fields Are Harmful*; GOV.UK *Error message*, *Question pages*.

### CT-014 · Testo d'aiuto: perché lo chiedi, dove lo trovi, che formato

- **Regola.** Sotto la label, prima del campo o subito sotto, una riga di aiuto di **≤ 15 parole** solo quando
  risponde a una di tre domande: **perché** vi serve il dato (campi sensibili: telefono, data di nascita, partita IVA,
  budget); **dove** lo trovo (codici, numeri cliente); **in che formato** (date, codici). Non scrivere aiuto sui campi
  ovvi (nome, email).
- **Perché funziona.** Il "perché" aumenta l'accettazione di una richiesta (CP-054, Langer) e applicato ai campi è la
  reason-why di CP-096; il campo sensibile senza spiegazione è una causa di abbandono (AF-021). GOV.UK mostra il "dove":
  "It's on your National Insurance card, benefit letter, payslip or P60 – for example, 'QQ 12 34 56 C'"
  ([GOV.UK Error message](https://design-system.service.gov.uk/components/error-message/)).
- **Come si scrive.** Tre modelli (`esempio nostro`):
  - Perché: "Ti chiamiamo solo per fissare l'appuntamento."; "Serve per la fattura, non per il marketing."
  - Dove: "Lo trovi in alto a destra sulla bolletta, inizia con IT."
  - Formato: "Per esempio 12 03 1985"; "11 cifre, senza spazi".
  Collega l'aiuto al campo con `aria-describedby` (FC-004) e non ripeterlo nel messaggio d'errore se l'esempio è già
  visibile (GOV.UK).
- **Template.** (`esempio nostro`) "[Dato]: lo usiamo solo per [scopo]."; "Lo trovi [dove], [forma riconoscibile]."; "Per
  esempio [esempio realistico]."; "Facoltativo: ci aiuta a [beneficio per l'utente]."
- **Esempi reali.** GOV.UK: hint "For example, 27 3 2007" per la data; "If you have dual nationality, select all
  options that are relevant to you" per una scelta multipla ([GOV.UK Error message](https://design-system.service.gov.uk/components/error-message/)).
- **In italiano.** "Ai sensi del GDPR…" nel testo d'aiuto è legalese: la riga d'aiuto dice l'uso in parole semplici,
  l'informativa sta nel link della checkbox (CT-023).
- **Evidenza.** CONVENZIONE (GOV.UK, NN/g) + FORTE per il meccanismo del "perché" (CP-054, con le riserve della scheda).
- **Errori comuni.** Testo d'aiuto dentro il placeholder (sparisce alla digitazione: CT-015); aiuto in grigio
  chiaro sotto il 4,5:1.
- **Collegamenti.** CP-054, CP-096, AF-021, FC-004, FC-012, CT-013, CT-015.
- **Fonti.** GOV.UK *Error message*; NN/g *Placeholders in Form Fields Are Harmful*.

### CT-015 · Placeholder: solo esempio, mai istruzione o label

- **Regola.** Il placeholder, se c'è, contiene **solo un esempio di formato** realistico e non personale ("es.
  mario@azienda.it"), con contrasto sufficiente a non sembrare un valore già inserito. Mai la label, mai
  un'istruzione, mai un'informazione che serve dopo aver iniziato a scrivere. Nella maggior parte dei campi: nessun
  placeholder.
- **Perché funziona.** NN/g elenca 7 ragioni contro il placeholder al posto della label, tra cui: il testo che sparisce
  "strains users' short-term memory", impedisce di controllare le risposte prima dell'invio e di correggere gli errori,
  e i campi con del testo dentro sono meno notati perché "users' eyes are drawn to empty fields" ([Sherwin 2014](https://www.nngroup.com/articles/form-design-placeholders/)).
  Le regole di design sono in FC-004; qui c'è solo il testo.
- **Come si scrive.**
  - Formato: "es. 3401234567" (senza +39 se accetti entrambi, CT-016).
  - Ricerca: il placeholder può descrivere cosa cercare ("Cerca per città o CAP") perché il campo è singolo e
    familiare (NN/g: nei form semplici e frequenti il carico di memoria è minore).
  - Textarea: niente frase guida dentro; meglio 2–3 domande nel testo d'aiuto sopra.
- **Template.** (`esempio nostro`) "es. [valore realistico]"; "Cerca [oggetto] per [criterio]"; nessun placeholder.
- **Esempi reali.** NN/g pubblica come "Worst" un form con soli placeholder al posto delle label ([Sherwin 2014](https://www.nngroup.com/articles/form-design-placeholders/)).
- **In italiano.** "es." minuscolo con il punto; evita nomi reali comuni come esempio ("Mario Rossi") nei campi
  nome: sembrano compilati.
- **Evidenza.** CONVENZIONE forte (NN/g, test di usabilità ripetuti; nessun A/B di conversione pubblico).
- **Errori comuni.** "Inserisci qui la tua email*" come placeholder; formato password scritto nel placeholder.
- **Collegamenti.** FC-004, CT-013, CT-014; elementi `lead-form`, `inline-capture`, `popup`.
- **Fonti.** NN/g *Placeholders in Form Fields Are Harmful* (Sherwin 2014, rivisto 2018).

## Errori

### CT-016 · Messaggio d'errore: struttura in 3 parti, ≤ 12 parole

- **Regola.** Ogni errore di campo è una frase di **≤ 12 parole** che (1) **nomina il campo** con le parole della
  label, (2) dice **cosa manca o cosa non va** in modo specifico, (3) dice **come correggere** quando non è ovvio.
  Forma: istruzione per i campi vuoti ("Inserisci il numero civico"), descrizione per i vincoli ("Il CAP ha 5 cifre").
  Mai colpa, mai codici, mai battute.
- **Perché funziona.** NN/g: messaggi "human-readable", che "concisely and precisely describe the issue", con
  "constructive advice", tono positivo e senza colpa: evita "invalid, illegal, or incorrect" ([NN/g 2023](https://www.nngroup.com/articles/error-message-guidelines/)).
  Baymard: il **98%** dei siti usa errori generici, e in test gli utenti si bloccano e abbandonano per messaggi vaghi
  ([Baymard 2023](https://baymard.com/blog/adaptive-validation-error-messages)). Form conformi alle linee guida: 78% di
  invii senza errori contro 42% (Seckler, [NN/g](https://www.nngroup.com/articles/web-form-design/)).
- **Come si scrive.**
  1. Riprendi la label: label "Email" → errore "Inserisci l'email" o "Nell'email manca la @".
  2. Un messaggio per ogni causa: vuoto, troppo corto, troppo lungo, caratteri non ammessi, formato (GOV.UK).
  3. Usa istruzioni per i vuoti, descrizioni per i limiti, ma sempre allo stesso modo nel sito (GOV.UK).
  4. Togli "per favore", "spiacenti", "valido/non valido", "oops" (GOV.UK).
  5. Leggi il messaggio ad alta voce: deve suonare come una persona allo sportello.
- **Template.** (`esempio nostro`, per causa)

  | Causa | Messaggio |
  |---|---|
  | Vuoto | "Inserisci [label in minuscolo]" |
  | Formato | "[Label] deve avere [regola]: per esempio [es.]" (togli l'esempio se è già nell'aiuto) |
  | Troppo lungo | "[Label] può avere al massimo [N] caratteri" |
  | Data fuori intervallo | "La data di [evento] deve essere [prima/dopo] il [data]" |
  | Già in uso | "Esiste già un account con questa email. [Accedi] o [usa un'altra email]" |
  | Scelta mancante | "Scegli [cosa], per esempio [opzione]" |

- **Esempi reali.** GOV.UK: "Enter how many hours you work a week" per la label "How many hours do you work a week?";
  "The date your passport was issued must be in the past"; "Enter a National Insurance number in the correct format"
  ([GOV.UK Error message](https://design-system.service.gov.uk/components/error-message/)). Baymard riporta come
  negativi gli errori "invalid" di Dollar Shave Club ed Everlane e il messaggio GameStop che dice "manca il telefono"
  quando il numero è solo incompleto ([Baymard 2023](https://baymard.com/blog/adaptive-validation-error-messages)).
- **In italiano.** "Inserisci" è lo standard; "Digita" è tecnico; "Devi inserire" è un rimprovero. "Campo
  obbligatorio" da solo è il messaggio generico per eccellenza: va sostituito con "Inserisci [label]". Evita "Errore:"
  visibile davanti al testo, ma tienilo nascosto per gli screen reader (GOV.UK usa "Error:" visually hidden,
  traducibile in "Errore:").
- **Evidenza.** FORTE (Seckler CHI 2014 via FC-007; Baymard test qualitativi su larga scala) + CONVENZIONE (NN/g,
  GOV.UK).
- **Errori comuni.** "Formato non valido"; "Si è verificato un errore"; "Ops! Qualcosa è andato storto" in un form di
  pagamento; errore che sparisce prima che l'utente l'abbia letto.
- **Collegamenti.** FC-006, FC-007, AF-013, CT-013, CT-017, CT-018.
- **Fonti.** NN/g *Error-Message Guidelines* (Neusesser & Sunwall 2023); Baymard *Adaptive validation error messages*
  (2023); GOV.UK *Error message*.

### CT-017 · Errori adattivi e di sistema: dire la causa esatta e l'alternativa

- **Regola.** Quando il sistema conosce la causa esatta (cifre mancanti, carta scaduta, CAP che non corrisponde alla
  città, email con dominio digitato male), il messaggio deve **nominare quella causa**, non la categoria generica.
  Per gli errori che l'utente non può correggere (servizio non disponibile, prodotto esaurito, carta rifiutata dalla
  banca) il messaggio offre **un'alternativa immediata** e conserva i dati.
- **Perché funziona.** Baymard chiama "adaptive error messages" quelli mirati alla causa: il 98% dei siti non li usa
  "despite the back-end logic knowing the issue"; un partecipante davanti a "There was an error processing your card
  payment" pensava a un problema con la banca mentre era un errore di digitazione ([Baymard 2023](https://baymard.com/blog/adaptive-validation-error-messages)).
  NN/g: per un esaurito, dire quando torna disponibile o offrire l'avviso via email ([NN/g 2023](https://www.nngroup.com/articles/error-message-guidelines/)).
  GOV.UK: i problemi non risolvibili dall'utente non vanno trattati come errori di validazione ma con una pagina che
  spiega e indica cosa fare ([Error message](https://design-system.service.gov.uk/components/error-message/)).
- **Come si scrive.** Messaggi per causa nota (`esempio nostro`):
  - "Il numero di carta ha 15 cifre: ne serve 1 in più."
  - "La carta risulta scaduta (05/24). Usa un'altra carta o paga con PayPal."
  - "Volevi scrivere @gmail.com?" (correzione del dominio)
  - "Questo CAP è di Bologna, non di Modena. Controlla città o CAP."
  - "La banca ha rifiutato il pagamento. Nessun addebito. Prova un'altra carta o PayPal: i dati di spedizione restano
    salvati."
  - "Questa taglia è esaurita. Ti avvisiamo appena torna: [email]."
- **Template.** (`esempio nostro`) "[Causa precisa]. [Azione di correzione]."; "[Cosa è successo]. [Cosa NON è
  successo: nessun addebito/dati salvati]. [Alternativa]."
- **Esempi reali.** Baymard cita il caso Appliances Online (UK): il campo telefono non accettava gli spazi e il
  messaggio vago ha portato il partecipante a dire "I'd go to another site at this stage" ([Baymard 2023](https://baymard.com/blog/adaptive-validation-error-messages)).
- **In italiano.** "Nessun addebito" e "I tuoi dati sono salvati" sono le due frasi che più riducono il panico dopo un
  errore di pagamento (ipotesi di pratica, non test). Formato data carta: "05/24" come stampato sulla carta.
- **Evidenza.** FORTE qualitativo (Baymard, test su larga scala) + CONVENZIONE.
- **Errori comuni.** "Pagamento non riuscito" senza causa né alternativa; form svuotato dopo un errore (FC-007).
- **Collegamenti.** FC-007, FC-017, AF-024, CT-016, CT-021, CT-032.
- **Fonti.** Baymard *Improve Validation Errors with Adaptive Messages* (Scott 2023); NN/g *Error-Message Guidelines*;
  GOV.UK *Error message*.

### CT-018 · Tempi e riepilogo degli errori

- **Regola.** Mostra l'errore di campo **all'uscita dal campo** (on blur), mai al focus o al primo carattere, e
  toglilo appena il valore diventa corretto (regole di design in FC-006). All'invio, se ci sono errori, un riepilogo
  in cima con titolo fisso ("C'è un problema" o "Controlla questi campi") e un link per ogni errore, **con lo stesso
  testo** del messaggio accanto al campo.
- **Perché funziona.** NN/g: mostrare gli errori troppo presto è un "hostile pattern", "like grading a test before the
  student has had a chance to answer" ([NN/g 2023](https://www.nngroup.com/articles/error-message-guidelines/)).
  Wroblewski: la validazione inline migliore ha dato +22% successo e −42% tempo; sui campi facili i messaggi erano visti
  solo dal 30–50% ([A List Apart 2009](https://alistapart.com/article/inline-validation-in-web-forms/)). GOV.UK: titolo
  "There is a problem" e messaggi "worded the same" nel riepilogo e accanto ai campi ([Error summary](https://design-system.service.gov.uk/components/error-summary/)).
- **Come si scrive.**
  - Titolo del riepilogo: "C'è un problema" (traduzione di GOV.UK) o, più caldo, "Mancano 2 informazioni".
  - Elenco: "Inserisci il numero civico" (link al campo).
  - Conferma positiva solo sui campi difficili (password, username): "Password abbastanza sicura" o checklist dei
    requisiti che si spunta mentre si scrive.
- **Template.** (`esempio nostro`) "Mancano [N] informazioni:" + lista link; "Ci siamo quasi: controlla [N] campi.";
  requisiti password: "Almeno 8 caratteri ✓ · Un numero ✓ · Una maiuscola".
- **Esempi reali.** Baymard segnala Etsy (errore già al focus) e Hayneedle ("Please Enter Your Full Phone Number" dal
  primo carattere) come esempi di validazione prematura (in FC-006).
- **In italiano.** "Ci siamo quasi" va bene in B2C; in un modulo di pagamento o in sanità meglio il neutro "Controlla
  questi campi".
- **Evidenza.** PRACTITIONER→FORTE (Wroblewski, studio piccolo ma coerente con Baymard) + CONVENZIONE (GOV.UK).
- **Errori comuni.** Riepilogo con "Il modulo contiene errori" senza elenco; messaggi diversi tra riepilogo e campo.
- **Collegamenti.** FC-006, FC-007, CTA-018, CT-016.
- **Fonti.** NN/g *Error-Message Guidelines*; Wroblewski, *Inline Validation in Web Forms* (A List Apart, 2009);
  GOV.UK *Error summary*.

## Stati: caricamento, successo, vuoto

### CT-019 · Testo del caricamento: dire che cosa sta succedendo

- **Regola.** Sotto 1 s nessun testo (solo lo stato pressed del bottone, CTA-018). Da 1 a 10 s il bottone cambia
  label in un **gerundio o un'azione in corso di 1–3 parole** ("Invio…", "Pagamento in corso…", "Calcolo…"). Oltre
  10 s una riga che dice **cosa sta facendo il sistema e quanto manca**, e che non serve ricaricare.
- **Perché funziona.** Nielsen: 0,1 s per sentire la reazione istantanea, 1 s per non interrompere il flusso, 10 s per
  tenere l'attenzione; oltre, serve un indicatore di quando il sistema avrà finito ([Nielsen 1993](https://www.nngroup.com/articles/response-times-3-important-limits/)).
  Senza feedback "most users will assume the action was not registered and they will try again"; uno studio citato da
  NN/g trova che con una barra animata gli utenti erano disposti ad attendere in media 3 volte di più ([NN/g 2014](https://www.nngroup.com/articles/progress-indicators/)).
- **Come si scrive.**
  - 1–10 s: "Invio…", "Verifica in corso…", "Stiamo calcolando il tuo preventivo…".
  - > 10 s: "Stiamo confrontando 34 compagnie. Ci vogliono circa 20 secondi."
  - Pagamento: "Pagamento in corso. Non chiudere questa pagina." (previene doppi pagamenti).
  - Lavoro con passi noti: elenca i passi mentre si completano ("Dati ricevuti ✓ · Controllo copertura… ·
    Preparazione offerta").
- **Template.** (`esempio nostro`) "[Azione]-ndo…"; "Stiamo [azione] [oggetto con numero]. Circa [N] secondi.";
  "[Passo 1] ✓ · [Passo 2]… · [Passo 3]".
- **Esempi reali.** Nielsen suggerisce, per lavori di durata ignota, di mostrare il lavoro fatto, per esempio il nome
  di ogni database man mano che viene interrogato ([Nielsen 1993](https://www.nngroup.com/articles/response-times-3-important-limits/)).
- **In italiano.** I tre puntini sono un carattere unico (…) o tre punti senza spazio; niente "Attendere prego",
  suona da sportello. Il "Stiamo + gerundio" è più caldo dell'impersonale "Elaborazione in corso".
- **Evidenza.** CONVENZIONE forte (Nielsen, NN/g) + PRACTITIONER (studio Nebraska riportato da NN/g, senza dettagli).
  Il tempo di attesa "decorativo" per sembrare che il sistema lavori di più è labor illusion (AF-016): catalogato lì.
- **Errori comuni.** Spinner senza testo per 15 secondi; label che torna a "Invia" mentre il pagamento è in corso.
- **Collegamenti.** CTA-018, AF-016, AF-039, CT-020; elemento `multi-step-form`.
- **Fonti.** Nielsen, *Response Times: The 3 Important Limits*; NN/g *Progress Indicators* (Sherwin 2014).

### CT-020 · Messaggio di successo: conferma + prossimo passo in una riga

- **Regola.** Dopo un'azione riuscita, un messaggio di **≤ 15 parole** che (1) conferma il fatto al passato ("Fatto:
  la guida è nella tua email"), (2) dice **dove** trovare il risultato o **cosa** succede ora, (3) offre **un solo**
  prossimo passo se esiste. Per azioni grandi (ordine, iscrizione, candidatura) il messaggio diventa una pagina di
  conferma (CT-026).
- **Perché funziona.** Il successo chiude il ciclo di incertezza (AF-039) e il prossimo passo sfrutta lo slancio
  dell'impegno appena preso (IP-001, PC-001).
- **Come si scrive.**
  - Verbo al passato + oggetto: "Abbiamo ricevuto la tua richiesta", "Iscrizione confermata".
  - Dove/quando: "Ti scriviamo entro domani alle 12 da info@…".
  - Prossimo passo: link testuale o bottone secondario.
  - Niente esclamazioni multiple, niente "Congratulazioni!" per un'iscrizione alla newsletter.
- **Template.** (`esempio nostro`) "Fatto: [risultato]. [Dove lo trovi]."; "Ricevuto. [Chi] ti contatta entro
  [quando]."; "[Oggetto] salvato. [Prossimo passo →]"; "Sei dentro. Controlla l'email: il link scade tra [N] ore."
- **Esempi reali.** GOV.UK: titolo "Application complete", numero di riferimento, "We have sent you a confirmation
  email", poi "What happens next" ([GOV.UK Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/)).
- **In italiano.** "Grazie!" da solo non dice nulla: "Grazie, abbiamo ricevuto la richiesta" sì. Il passato prossimo
  ("abbiamo ricevuto") è più naturale del passivo ("la richiesta è stata ricevuta").
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** Toast di successo che sparisce in 2 secondi con informazioni utili dentro; messaggio di successo
  sopra un form ancora compilato (l'utente pensa di dover inviare di nuovo).
- **Collegamenti.** AF-039, PC-001, IP-001, CT-019, CT-026, CT-027.
- **Fonti.** GOV.UK *Confirmation pages*.

### CT-021 · Stati vuoti e "nessun risultato": spiegare e dare una strada

- **Regola.** Ogni contenitore che può essere vuoto (carrello, ricerca, preferiti, dashboard al primo accesso) ha un
  testo di **2 parti**: una frase che dice **perché è vuoto** (≤ 12 parole) e **un'azione** che lo riempie (bottone o
  link con verbo + oggetto). Per la ricerca senza risultati aggiungi suggerimenti concreti (correzioni, categorie,
  prodotti popolari).
- **Perché funziona.** NN/g: gli stati vuoti lasciati vuoti "creates confusion and decreases user confidence"; uno
  stato vuoto progettato comunica lo stato del sistema, insegna l'uso, offre "direct pathways for key tasks"; esempio
  di messaggio minimo: "There are no records to display for the selected date range" ([NN/g, Kaplan 2021](https://www.nngroup.com/articles/empty-state-interface-design/)).
- **Come si scrive.** Per contesto (`esempio nostro`):
  - Carrello vuoto: "Il carrello è vuoto. [Vedi i più venduti]" o, se l'utente aveva articoli: "Gli articoli salvati
    sono in [Preferiti]."
  - Ricerca: "Nessun risultato per «tavlo». Forse cercavi «tavolo»? [Vedi tutti i tavoli]"
  - Filtri troppo stretti: "Nessun prodotto con questi 4 filtri. [Togli «Solo disponibili»]"
  - Dashboard nuova: "Qui vedrai le tue fatture. [Crea la prima fattura] — ci vogliono 2 minuti."
- **Template.** (`esempio nostro`) "[Contenitore] è vuoto [perché]. [Verbo + oggetto]."; "Nessun [oggetto] per
  [criterio]. [Alternativa più ampia]."
- **Esempi reali.** NN/g critica il caso Disneyworld che nasconde l'assenza di risultati dietro giochi di parole
  invece di dire chiaramente la situazione ([NN/g 2023](https://www.nngroup.com/articles/error-message-guidelines/)).
- **In italiano.** Le virgolette basse «» per citare il termine cercato sono la convenzione tipografica italiana; le
  battute nello stato vuoto stancano alla seconda visita (NN/g sconsiglia l'umorismo nei messaggi ricorrenti).
- **Evidenza.** CONVENZIONE (NN/g).
- **Errori comuni.** "Nessun risultato." senza azione; illustrazione grande e nessun testo utile.
- **Collegamenti.** AF-039, IP-043, PC-008, CT-017, CT-020.
- **Fonti.** NN/g *Designing Empty States in Complex Applications* (Kaplan 2021); NN/g *Error-Message Guidelines*.

### CT-022 · Pagina 404 e pagine di errore di servizio

- **Regola.** Titolo che dice il fatto ("Pagina non trovata"), 2–3 righe su cosa può essere successo **senza dare la
  colpa** all'utente, e le vie d'uscita: ricerca, 3–5 link alle pagine più richieste, contatto. Niente "404", niente
  "Oops", niente rosso.
- **Perché funziona.** GOV.UK prescrive per la 404 il titolo "Page not found", contenuto "clear and concise, not blame
  the user", e vieta "technical jargon like 404 or bad request", "informal or humorous words like oops" e "red text"
  ([GOV.UK Page not found](https://design-system.service.gov.uk/patterns/page-not-found-pages/)). NN/g indica la 404
  come esempio del linguaggio tecnico da evitare ([NN/g 2023](https://www.nngroup.com/articles/error-message-guidelines/)).
- **Come si scrive.** Struttura (`esempio nostro`):
  - "Pagina non trovata"
  - "Se hai scritto l'indirizzo a mano, controlla che sia corretto. Se hai seguito un link, la pagina potrebbe essere
    stata spostata."
  - "Forse cercavi: [Prezzi] · [Prenota una call] · [Blog]" + campo di ricerca.
  - Per un errore del server: "Il servizio non è disponibile in questo momento. I tuoi dati non sono andati persi.
    Riprova tra 10 minuti o scrivici a [email]."
- **Template.** (`esempio nostro`) "[Fatto]. [Possibile causa, senza colpa]. [2–5 vie d'uscita]."
- **Esempi reali.** GOV.UK: "If you typed the web address, check it is correct. If you pasted the web address,
  check you copied the entire address." ([GOV.UK](https://design-system.service.gov.uk/patterns/page-not-found-pages/)).
- **In italiano.** "Ops!" è diffusissimo nei siti italiani; il brand ironico può tenerlo nel titolo solo se le righe
  sotto danno comunque la strada.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** 404 con solo il logo e "Torna alla home"; redirect automatico alla home senza spiegazione.
- **Collegamenti.** CT-016, CT-021.
- **Fonti.** GOV.UK *Page not found pages*; NN/g *Error-Message Guidelines*.

## Consensi, opt-in, popup e rifiuti

### CT-023 · Label delle checkbox di consenso e opt-in

- **Regola.** Ogni consenso è una checkbox **non preselezionata** con una label in **prima persona o all'infinito di
  10–25 parole** che dice **cosa** si riceve, **quanto spesso** e **come si esce**, con il link all'informativa nelle
  parole del link ("informativa privacy"), non in "clicca qui". Separa il consenso necessario al servizio dal consenso
  marketing. Mai doppie negazioni ("Spunta se non vuoi non ricevere").
- **Perché funziona.** Le parole del consenso e il default cambiano molto il tasso di adesione: Johnson, Bellman e
  Lohse hanno mostrato l'effetto di default e formulazione sull'opt-in alle comunicazioni ([Marketing Letters 2002](https://doi.org/10.1023/A:1015044207315);
  vedi AF-002, AF-003). La trick question che confonde l'opt-out è il dark pattern più efficace misurato da Luguri &
  Strahilevitz (DP-025, accettazione dal 19,2% al 33,4%, [Luguri & Strahilevitz](https://chicagounbound.uchicago.edu/law_and_economics/941/)) e la preselezione (DP-016) è catalogata come dark pattern.
  Le versioni manipolative sono `DP`: si registrano qui, con l'effetto, nelle schede citate.
- **Come si scrive.**
  1. Inizia con il verbo del beneficio: "Voglio ricevere…", "Inviatemi…", "Accetto di ricevere…" (più neutro).
  2. Contenuto + frequenza: "…la newsletter con 1 consiglio pratico a settimana".
  3. Uscita: "…posso disiscrivermi quando voglio".
  4. Link: "Leggi l'[informativa privacy]".
- **Template.** (`esempio nostro`)
  - "Voglio ricevere [contenuto] [frequenza]. Posso disiscrivermi in qualsiasi momento."
  - "Accetto i [termini del servizio] e ho letto l'[informativa privacy]." (necessaria, separata)
  - "Inviatemi offerte riservate agli iscritti, al massimo [N] email al mese." (facoltativa)
  - Variante `DP` catalogata: checkbox marketing preselezionata (DP-016) o formulata in negativo (DP-025).
- **Esempi reali.** Il caso di riferimento sulla formulazione del consenso è Johnson, Bellman & Lohse 2002 (in AF-003);
  GOV.UK distingue "Confirm and send" da "Accept and send" quando ci sono condizioni legali da accettare ([Button](https://design-system.service.gov.uk/components/button/)).
- **In italiano.** "Acconsento al trattamento dei dati personali per finalità di marketing" è il testo standard
  italiano ed è illeggibile: la parte legale resta nell'informativa, la label dice il beneficio. "Lei" o "tu" come il
  resto del form.
- **Evidenza.** FORTE (Johnson et al. 2002 su default e framing; Luguri & Strahilevitz 2021 su trick question, in
  DP-025).
- **Errori comuni.** Un'unica checkbox per termini e marketing; label "Newsletter" senza contenuto né frequenza.
- **Collegamenti.** AF-002, AF-003, AF-044, DP-016, DP-025, DP-028, CT-014, CT-024.
- **Fonti.** Johnson, Bellman, Lohse, *Defaults, Framing and Privacy: Why Opting In-Opting Out*, Marketing Letters
  13(1), 2002; schede DP-016, DP-025; GOV.UK *Button*.

### CT-024 · Righe del popup e dell'exit-intent: titolo, dettaglio, bottone

- **Regola.** Il popup ha 4 righe di testo e non di più: **titolo** ≤ 8 parole con il beneficio in cifre o in oggetto
  concreto ("10% sul primo ordine", "La checklist dei 12 errori"); **dettaglio** ≤ 15 parole (condizione o contenuto);
  **bottone** con verbo + oggetto o prima persona ("Mandami il codice"); **rifiuto** testuale (CT-025). Exit-intent:
  il titolo nomina ciò che l'utente lascia ("Il carrello resta salvato per 7 giorni") o l'ostacolo più comune.
- **Perché funziona.** Anatomia, misure e dati su titolo numerico sono in PO-008; trigger e tempistiche in PO-003 e
  PO-005; il primo passo Sì/No in PO-013. Il testo del bottone segue CTA-007/CTA-008.
- **Come si scrive.**
  - Lista (lead magnet): titolo = nome del contenuto + risultato; dettaglio = formato e consegna ("PDF di 6 pagine,
    arriva subito").
  - E-commerce: titolo = sconto o vantaggio; dettaglio = condizione ("Sul primo ordine, valido 48 ore").
  - Exit dal checkout: titolo = rassicurazione sull'ostacolo frequente ("Spedizione gratis da 49 €: te ne mancano 8").
  - Two-step: passo 1 domanda + "Sì, voglio [beneficio]" / "No, grazie"; passo 2 "Dove te lo mandiamo?" (PO-013).
- **Template.** (`esempio nostro`)
  - "[N]% sul tuo primo ordine" / "Ricevi il codice via email, valido [N] ore." / "Mandami il codice"
  - "Prima di andare: [contenuto gratuito]" / "[Formato], [tempo di lettura]." / "Sì, lo voglio"
  - "Il tuo carrello è salvato" / "Lo trovi qui per [N] giorni. Vuoi un promemoria?" / "Mandami il link"
  - "Ti manca qualcosa per decidere?" / "Scrivici: rispondiamo entro [tempo]." / "Fai una domanda"
- **Esempi reali.** OptinMonster riporta per Wholesale Suite un opt-in Yes/No con rifiuto "No, I'm Not Interested in
  Profit" (in PO-014); "Ricevi lo sconto" ([Treedom](https://www.treedom.net/it/)).
- **In italiano.** "Iscriviti alla newsletter" come titolo di popup non dà un motivo; "Non perderti nulla!" è vuoto.
  Il "codice sconto" in italiano va scritto così (non "coupon" se il resto del sito è in italiano, salvo e-commerce che
  lo usa già).
- **Evidenza.** PRACTITIONER (dati dei vendor di popup in PO-008, PO-013) + CONVENZIONE.
- **Errori comuni.** Titolo e bottone che promettono cose diverse ("10%" / "Iscriviti"); dettaglio con termini legali.
- **Collegamenti.** PO-003, PO-005, PO-008, PO-010, PO-013, CTA-007, CTA-008, CT-005, CT-025; elemento `popup`.
- **Fonti.** Schede PO-008, PO-013, PO-014; homepage Treedom (consultata nov. 2026).

### CT-025 · Testo del rifiuto: neutro, morbido, confirmshaming (DP)

- **Regola.** Il link di rifiuto ha **2–8 parole**. Tre registri catalogati: **neutro** ("No, grazie"); **neutro con
  conseguenza** ("Continua senza sconto", "Preferisco pagare il prezzo pieno"); **confirmshaming** (`DP`: rifiuto che
  fa vergognare, "No, non mi interessa risparmiare"). "Forse più tardi" ha perso in test (PO-014). Scegli il registro
  sapendo l'effetto misurato e il costo sulla reputazione.
- **Perché funziona.** Il rifiuto formulato come ammissione negativa aggiunge un costo emotivo al "no". Effetti
  misurati: Luguri & Strahilevitz, confirmshaming 19,6% vs 14,8% di accettazione, effetto modesto (DP-026, [Chicago Unbound](https://chicagounbound.uchicago.edu/law_and_economics/941/)); Naheyan &
  Oyibo, su un sito di streaming simulato, nella condizione confirmshaming il **68%** di chi non conosceva i dark pattern
  ha scelto il piano caro, contro il **35%** di chi li conosceva ([LNCS 2024](https://doi.org/10.1007/978-3-031-58226-4_15)).
  Backfire: Sha, Xu e Wang trovano che il confirmshaming aumenta l'accettazione delle offerte ma riduce l'intenzione di
  passaparola positivo attraverso la coercizione percepita ([HICSS 2026](https://doi.org/10.24251/hicss.2026.527));
  l'esperimento EC 2022 legge l'assenza di effetto emotivo come abituazione (DP-026). Mathur et al. contano 169 istanze
  su 164 siti di shopping (DP-026, [arXiv 2019](https://arxiv.org/abs/1907.07032)).
- **Come si scrive.** Scala dei registri (`esempio nostro`):
  1. "No, grazie" · "Chiudi" · "Non ora"
  2. "Continua senza sconto" · "Continua a navigare" · "Ho già un codice"
  3. "Preferisco pagare il prezzo pieno" (conseguenza vera, tono neutro)
  4. `DP` "No, non voglio risparmiare" · "No, preferisco restare disorganizzato" · "No, la mia azienda va bene così"
  Il rifiuto resta visibile senza scroll, ≥ 4,5:1, area 44 px (PO-014).
- **Template.** (`esempio nostro`) "No, grazie"; "Continua senza [beneficio]"; "Preferisco [conseguenza neutra]";
  `DP` "No, [rinuncio a beneficio espresso come difetto personale]".
- **Esempi reali.** OptinMonster: Wholesale Suite "No, I'm Not Interested in Profit", Crossrope "I'd Rather Not
  Exercise" (in PO-014, nessun test che isoli il rifiuto).
- **In italiano.** Il confirmshaming tradotto suona spesso più aggressivo ("No, sono pigro") perché l'italiano
  colloquiale non ha l'ironia dell'inglese "I'd rather…": se lo testi, misura anche disiscrizioni e reclami, non solo
  l'iscrizione.
- **Evidenza.** PRACTITIONER/FORTE misto: effetti sperimentali modesti (Luguri & Strahilevitz) e dipendenti dalla
  conoscenza dei dark pattern (Naheyan & Oyibo, campione piccolo), backfire sul passaparola (Sha et al.); il "Maybe
  later" −14,4% è un test singolo GoodUI (PO-014, [GoodUI](https://goodui.org/blog/lets-test-this-a-better-modal-popup-oli-gardners-maybe-later-pattern/)).
- **Errori comuni.** Rifiuto in grigio chiaro illeggibile; solo la X, senza testo; rifiuto più lungo del bottone.
- **Collegamenti.** DP-026, DP-002, DP-005, PO-014, PO-013, CT-024; elemento `popup`, `order-bump`.
- **Fonti.** Naheyan & Oyibo 2024 (LNCS); Oyibo 2025, *Behaviour & Information Technology* ([DOI](https://doi.org/10.1080/0144929X.2024.2447475));
  Sha, Xu, Wang, HICSS 2026; Mathur et al. 2019; schede DP-026, PO-014.

## Conferme, thank-you page, email

### CT-026 · Thank-you page: 5 blocchi di testo in ordine

- **Regola.** La pagina dopo la conversione contiene, in quest'ordine: (1) **titolo di conferma** che nomina il fatto
  (≤ 8 parole); (2) **riferimento** (numero d'ordine, data e ora della call) se esiste; (3) **cosa succede ora**, 2–4
  passi con tempi e mittente dell'email; (4) **un solo** prossimo passo (upsell, call, invito, account, contenuto di
  primo uso); (5) **contatto** e, se serve, una domanda di ricerca (CT-028). Riaffermare la scelta nel titolo o nella
  prima riga è opzionale (PC-026).
- **Perché funziona.** GOV.UK richiede numero di riferimento, "details of what happens next and when", contatti, link
  alle cose che servono dopo, un modo per salvare la ricevuta ([GOV.UK Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/)).
  Un solo prossimo passo sfrutta l'impegno appena preso (PC-001, IP-001); Baymard consiglia di spostare qui la creazione
  dell'account, che il 42% dei siti chiede prima o durante il checkout ([Baymard 2023](https://baymard.com/blog/delayed-account-creation)).
- **Come si scrive.** Struttura (`esempio nostro`, per una call prenotata):
  1. "Call prenotata: giovedì 21 alle 15:00"
  2. "Ti abbiamo mandato l'invito da agenda@studio.it. Se non lo vedi, controlla la cartella Promozioni."
  3. "Cosa succede ora: 1) ricevi un promemoria 1 ora prima; 2) ti chiamiamo noi al numero indicato; 3) entro 2
     giorni ricevi la proposta scritta."
  4. "Per arrivare preparato: [scarica la lista delle 5 domande da farti prima] (2 minuti)."
  5. "Devi spostare? Rispondi all'email o chiama il 02…"
- **Template.** (`esempio nostro`)
  - Ordine: "Ordine confermato · n. [num]" / "Arriva [giorno stimato]. Ti scriviamo quando parte." / [Prossimo passo] /
    "Domande? [contatto]"
  - Lead magnet: "La guida è in arrivo" / "Controlla [email] entro 2 minuti, mittente [nome]." / "Intanto: [un
    contenuto o un'offerta]"
  - Account dopo l'ordine: "Vuoi seguire la spedizione? Crea una password: il resto lo abbiamo già."
- **Esempi reali.** GOV.UK: "Application complete" / "Your reference number HDJ2123F" / "We have sent you a
  confirmation email." / "What happens next" / "What did you think of this service? (takes 30 seconds)"
  ([GOV.UK](https://design-system.service.gov.uk/patterns/confirmation-pages/)).
- **In italiano.** Indica la cartella "Promozioni" di Gmail: in Italia Gmail è diffusissimo e la mail transazionale ci
  finisce spesso. Date in formato "giovedì 21 novembre, ore 15:00".
- **Evidenza.** CONVENZIONE (GOV.UK) + dati Baymard sul ritardo della creazione account.
- **Errori comuni.** "Grazie!" e logo; tre offerte diverse; nessun numero d'ordine; prossimo passo che richiede di
  ricompilare dati già dati.
- **Collegamenti.** PC-001, PC-002, PC-005, PC-026, PC-029, IP-001, AF-022, FC-013, CT-012, CT-020, CT-027, CT-028.
- **Fonti.** GOV.UK *Confirmation pages*; Baymard *Save Account Creation for the Confirmation Step* (2023).

### CT-027 · Email di conferma e double opt-in: oggetto, prima riga, un bottone

- **Regola.** Email transazionale: **oggetto ≤ 50 caratteri** che dice il fatto e il dato chiave ("Ordine n. 4812
  confermato · arriva giovedì"); **prima riga** = l'informazione che l'utente cerca; **un bottone** con l'azione
  successiva. Double opt-in: oggetto con l'azione ("Conferma l'iscrizione per ricevere la guida"), corpo ≤ 40 parole,
  bottone "Conferma l'iscrizione", riga che dice cosa succede se non si conferma.
- **Perché funziona.** L'email di conferma riduce l'incertezza e il rimorso dopo l'acquisto (PC-005, PC-028); chi ha
  appena agito cerca solo conferma e passo successivo (AF-038). Il double opt-in è un passo in più dove si perdono
  iscritti: il testo deve rendere il clic ovvio e il motivo chiaro (AF-013).
- **Come si scrive.**
  - Oggetto: fatto + dato ("Prenotazione confermata: 21/11 ore 15").
  - Anteprima (preheader): la seconda informazione ("Ti chiamiamo noi, tieni a portata il preventivo").
  - Corpo: riepilogo in 3–5 righe, poi un bottone, poi contatti.
  - Double opt-in: "Un clic e ti mandiamo la guida. Se non confermi, non riceverai nulla da noi."
- **Template.** (`esempio nostro`)
  - Oggetto: "[Oggetto] confermato · [dato chiave]"
  - Oggetto DOI: "Ultimo passo: conferma per ricevere [contenuto]"
  - Bottone DOI: "Sì, conferma l'iscrizione"
  - Prima riga: "Ecco [cosa]: [dato]. [Quando succede il prossimo passo]."
- **Esempi reali.** GOV.UK mette nella pagina di conferma "We have sent you a confirmation email" come seconda
  informazione, dopo il riferimento ([GOV.UK](https://design-system.service.gov.uk/patterns/confirmation-pages/)).
- **In italiano.** "Conferma la tua iscrizione" è standard e chiaro; evita "Attiva il tuo account" se non c'è un
  account. Oggetti in maiuscolo o con emoji in una transazionale aumentano il rischio di sembrare spam (convenzione,
  non dato).
- **Evidenza.** CONVENZIONE. Nessun dato verificato sull'effetto del testo del double opt-in.
- **Errori comuni.** Oggetto "Grazie per il tuo ordine" senza numero; email di conferma con 6 bottoni promozionali
  sopra il riepilogo.
- **Collegamenti.** PC-005, PC-007, PC-028, AF-013, AF-038, CT-020, CT-026; funnel in `cs-funnel` (FUNNEL.md).
- **Fonti.** GOV.UK *Confirmation pages*; schede PC-005, PC-028.

### CT-028 · Domanda di ricerca sulla thank-you page

- **Regola.** Sulla thank-you page o nella prima email, **una domanda** facoltativa: aperta ("Che cosa ti ha quasi
  fatto rinunciare?") o a scelta singola ("Come ci hai conosciuto?", PC-029), con l'indicazione del tempo ("10
  secondi"). Le risposte vanno nel foglio VOC (RS-003).
- **Perché funziona.** Chi ha appena convertito ha ancora in mente l'ultimo dubbio superato (RS-006). Copyhackers
  riporta che Wiebe usa una domanda aperta su "pretty much every Thank You page Copyhackers has"
  ([Copyhackers 2022](https://copyhackers.com/2022/03/what-is-an-open-ended-question/)). GOV.UK mette nella pagina di
  conferma il link al feedback con "(takes 30 seconds)" ([GOV.UK](https://design-system.service.gov.uk/patterns/confirmation-pages/)).
- **Come si scrive.** Una domanda, un campo, un bottone "Invia la risposta"; ringraziamento sostituisce il campo.
- **Template.** (`esempio nostro`) "Una domanda (10 secondi): che cosa ti ha quasi fatto rinunciare?"; "Come ci hai
  conosciuto? [amico · Instagram · Google · podcast · altro: ___]"; "In una parola: perché hai scelto noi?"
- **Esempi reali.** Le "golden questions" di Karl Blanks riportate da CXL ("What's the one thing that nearly stopped
  you buying from us?") sono in RS-006.
- **In italiano.** "Ci dai un feedback?" è vago; la domanda specifica ottiene risposte più utili (pratica, non dato).
- **Evidenza.** CONVENZIONE + PRACTITIONER.
- **Errori comuni.** Sondaggio di 10 domande sulla thank-you page; domanda prima della conferma dell'ordine.
- **Collegamenti.** PC-029, RS-006, RS-007, CT-026.
- **Fonti.** Copyhackers, Chow 2022; GOV.UK *Confirmation pages*; CXL 2015 (in RS-006).

## Checkout

### CT-029 · Micro-copy del checkout: account, ospite, spedizione, totale

- **Regola.** Nel checkout le parole devono rendere esplicite tre cose: che **non serve un account** (bottone con la
  parola "ospite"), **quanto costa in totale** e **quando arriva**. Label del passo account: "Continua come ospite"
  sopra "Accedi"; riga sotto: "Potrai creare un account dopo l'ordine, se vuoi". Spedizione: costo e data stimata
  accanto a ogni opzione ("Standard · 4,90 € · arriva mar 25").
- **Perché funziona.** Il 18% abbandona perché il sito vuole un account; Baymard osserva che chi vuole procedere senza
  registrarsi cerca opzioni che usano esplicitamente la parola "Guest" e che label vaghi come "Check Out Now" o
  "Continue" rallentano; Gucci, con "Continue with your email address", non rassicura che non serve registrarsi
  ([Baymard 2023](https://baymard.com/blog/make-guest-checkout-prominent)). Costi extra e totale non visibile sono il
  40% e il 12% delle cause di abbandono ([Baymard](https://baymard.com/lists/cart-abandonment-rate)). Design in FC-013,
  FC-014; il caso Spool in CTA-009.
- **Come si scrive.** Righe pronte (`esempio nostro`):
  - Scelta account: "Continua come ospite" / "Accedi" / "Non serve un account per ordinare."
  - Spedizione: "Gratis da 49 €: te ne mancano 8,50 €."
  - Data: "Ordina entro le 14:00, arriva giovedì 21."
  - Totale: "Totale 57,40 € · IVA e spedizione incluse."
  - Resi: "Reso gratuito entro 30 giorni."
- **Template.** (`esempio nostro`) "Continua come ospite"; "[Metodo] · [prezzo] · arriva [giorno]"; "Ti mancano [importo]
  per la spedizione gratuita"; "Totale [importo] · tutto incluso".
- **Esempi reali.** Baymard indica come positivi Fitbit e Crate & Barrel, che etichettano chiaramente l'opzione ospite
  ([Baymard 2023](https://baymard.com/blog/make-guest-checkout-prominent)); Spool: "You do not need to create an account
  to make purchases" (CTA-009).
- **In italiano.** "Guest checkout" non va lasciato in inglese: "Continua come ospite" o "Acquista senza registrarti".
  "IVA inclusa" è atteso dal consumatore italiano accanto al prezzo; la sua assenza genera dubbi.
- **Evidenza.** FORTE qualitativo (Baymard, test su larga scala e sondaggio sulle cause di abbandono).
- **Errori comuni.** "Nuovo cliente? Registrati" come prima opzione; data di consegna solo nella mail di conferma.
- **Collegamenti.** AF-022, AF-023, AF-041, FC-013, FC-014, CTA-009, CT-006, CT-030, CT-031.
- **Fonti.** Baymard *Make "Guest Checkout" the Most Prominent Option* (2023); Baymard *Cart abandonment rate*.

### CT-030 · Coupon e order bump: le parole che non fanno uscire dal checkout

- **Regola.** Il campo codice sconto si apre da un link testuale "Hai un codice sconto?" (design in FC-015).
  L'order bump ha una **checkbox non preselezionata** con label in prima persona di **≤ 20 parole**: "Sì, aggiungi
  [oggetto] a [prezzo]" + una riga sul perché ora. Preselezionarlo è `DP` (DP-016, DP-017).
- **Perché funziona.** Un campo coupon in vista spinge a uscire a cercare codici (FC-015); l'order bump funziona perché
  la decisione d'acquisto è già presa e il costo aggiuntivo appare piccolo accanto al totale (PC-003). La forma in prima
  persona ripete la logica di CTA-008.
- **Come si scrive.**
  - Coupon: link 14 px "Hai un codice sconto?"; errore del codice adattivo ("Il codice NATALE10 è scaduto il 6
    gennaio").
  - Bump: titolo "Aggiungi all'ordine", label "Sì, aggiungo [oggetto] a soli [prezzo] invece di [prezzo pieno]", riga
    "Solo in questa pagina: dopo costa [prezzo]" se vero.
- **Template.** (`esempio nostro`) "Sì, aggiungo [oggetto] (+[prezzo])"; "[Beneficio dell'aggiunta] per [prezzo]: lo
  trovi nella stessa spedizione"; errore: "Il codice [CODICE] [causa precisa]".
- **Esempi reali.** I casi e i numeri sull'order bump sono in PC-003 e nell'elemento `order-bump`.
- **In italiano.** "A soli" è formula da televendita: va bene in direct response, stona nei brand premium ("+19 €").
- **Evidenza.** PRACTITIONER (PC-003) + FORTE qualitativo (Baymard per il coupon, in FC-015). La preselezione come
  dark pattern è misurata in DP-016.
- **Errori comuni.** Bump con descrizione di 80 parole; campo coupon grande sopra il totale.
- **Collegamenti.** PC-003, DP-016, DP-017, FC-015, CTA-008, CT-017, CT-029; elemento `order-bump`.
- **Fonti.** Schede FC-015, PC-003, DP-016.

### CT-031 · Pagamento: rassicurazione accanto ai campi, label del pagamento finale

- **Regola.** Accanto ai campi della carta, **una riga** di sicurezza con un fatto ("Pagamento cifrato e gestito da
  Stripe. Non salviamo i dati della carta.") e i loghi dei metodi accettati. Bottone finale: **"Paga [totale]"** o
  "Conferma e paga [totale]" (CT-006); riga sotto con l'ultima ansia (resi, disdetta, addebito). Mai "Invia ordine" o
  "Continua" nell'ultimo passo.
- **Perché funziona.** Il 19% abbandona per sfiducia verso il sito con i dati della carta ([Baymard](https://baymard.com/lists/cart-abandonment-rate), design in FC-016); la
  rassicurazione deve stare dove nasce il dubbio, non nel footer (FC-016). L'ultimo bottone deve dire che si paga, per
  coerenza con l'impegno reale (GOV.UK "Pay", [Button](https://design-system.service.gov.uk/components/button/)).
- **Come si scrive.** Righe pronte (`esempio nostro`):
  - "Pagamento sicuro con [fornitore]. I dati della carta non passano dai nostri server."
  - "Addebito solo alla spedizione."
  - "Prova gratuita: oggi paghi 0 €. Ti ricordiamo la scadenza 3 giorni prima."
  - "Puoi pagare anche con PayPal o Satispay." (se vero, utile in Italia)
- **Template.** (`esempio nostro`) "[Fornitore] gestisce il pagamento. [Cosa non vediamo/salviamo]."; "Oggi paghi
  [importo]. [Quando e quanto dopo]."; bottone "Paga [totale]".
- **Esempi reali.** Satispay (metodo di pagamento italiano) dichiara "450K+ negozi convenzionati" in homepage
  ([satispay.com](https://www.satispay.com/it-it/)): la presenza di metodi locali noti è un segnale di fiducia da
  nominare nel checkout italiano.
- **In italiano.** "Sicuro al 100%" è vuoto; il nome del fornitore (Stripe, PayPal, Nexi) è il fatto. "Contrassegno"
  se offerto va scritto con il costo.
- **Evidenza.** FORTE qualitativo (Baymard) + CONVENZIONE.
- **Errori comuni.** Sei sigilli di sicurezza diversi (CTA-010 cita "desperate"); "Invia" sull'ultimo passo.
- **Collegamenti.** FC-016, FC-017, AF-027, AF-042, CTA-010, CT-006, CT-017, CT-029; elemento `security-seals`.
- **Fonti.** Baymard (in FC-016); GOV.UK *Button*; homepage Satispay (consultata nov. 2026).

### CT-032 · Carta rifiutata e pagamento fallito: il testo che salva l'ordine

- **Regola.** Quando il pagamento fallisce, il messaggio ha 4 parti in ≤ 35 parole: **cosa è successo** (causa se
  nota), **cosa non è successo** ("Nessun addebito"), **cosa è salvato** ("Indirizzo e carrello sono salvati"),
  **alternativa** con un bottone ("Paga con PayPal", "Usa un'altra carta").
- **Perché funziona.** La carta rifiutata è il 10% delle cause di abbandono ([Baymard](https://baymard.com/lists/cart-abandonment-rate));
  il messaggio generico fa pensare a un problema con la banca e blocca l'utente (Baymard, caso Next UK, in CT-017).
  FC-007 prescrive alternativa immediata e dati intatti.
- **Come si scrive.** (`esempio nostro`)
  - Causa nota: "Il codice di sicurezza (CVC) non corrisponde. Controlla le 3 cifre sul retro."
  - Causa banca: "La tua banca non ha autorizzato il pagamento. Nessun addebito. Prova un'altra carta o PayPal: il
    carrello è salvato."
  - 3-D Secure scaduto: "La conferma nell'app della banca non è arrivata in tempo. Riprova: ci vuole un minuto."
- **Template.** (`esempio nostro`) "[Causa]. Nessun addebito. [Dati salvati]. [Alternativa →]".
- **Esempi reali.** Baymard: "There was an error processing your card payment" (Next UK) come messaggio che ha fatto
  dubitare il partecipante del proprio conto ([Baymard 2023](https://baymard.com/blog/adaptive-validation-error-messages)).
- **In italiano.** "Transazione negata" è gergo bancario: "La banca non ha autorizzato il pagamento" è comprensibile.
- **Evidenza.** FORTE qualitativo (Baymard).
- **Errori comuni.** Ritorno al carrello vuoto; codice di errore del gateway mostrato all'utente.
- **Collegamenti.** FC-007, AF-024, CT-017, CT-031.
- **Fonti.** Baymard *Cart abandonment rate*; Baymard *Adaptive validation error messages*.

### CT-033 · Glossario di sostituzioni per il micro-copy italiano

- **Regola.** Prima di pubblicare, cerca nel testo dell'interfaccia le parole della colonna sinistra e sostituiscile.
  Il glossario copre il gergo da gestionale, le traduzioni letterali e i riempitivi che rendono il micro-copy vago.
- **Perché funziona.** Linguaggio semplice e familiare, senza gergo (Mailchimp: "Write short sentences and use familiar
  words. Avoid jargon", [Writing for Accessibility](https://styleguide.mailchimp.com/writing-for-accessibility/); voce
  attiva e positiva, [Voice and Tone](https://styleguide.mailchimp.com/voice-and-tone/)); NN/g e GOV.UK sugli errori
  (CT-016).
- **Come si scrive.**

  | Evita | Usa |
  |---|---|
  | Invia / Submit | verbo + oggetto (CT-001) |
  | Procedi | Vai a [passo] / Continua |
  | Campo obbligatorio | Inserisci [label] |
  | Formato non valido | [Label] deve [regola] |
  | Si è verificato un errore | [Causa]. [Cosa fare] |
  | Attendere prego | [Azione in corso]… |
  | La sua richiesta è stata presa in carico | Abbiamo ricevuto la richiesta. Ti rispondiamo entro [tempo] |
  | Clicca qui / Scopri di più | nome della destinazione (CT-008) |
  | Effettua il login | Accedi |
  | Effettua l'acquisto | Acquista / Paga [importo] |
  | Recapito telefonico | Cellulare / Telefono |
  | Ops! Qualcosa è andato storto | [Fatto]. [Cosa non è successo]. [Alternativa] |
  | Nessun impegno | il fatto (es. "Paghi solo se accetti") |
  | Niente spam | "Una email a settimana, disiscrizione in 1 clic" (CTA-011) |

- **Template.** Regola di revisione (`esempio nostro`): per ogni stringa dell'interfaccia chiediti "che cosa succede
  dopo?" e "lo direi così allo sportello?".
- **Esempi reali.** GOV.UK vieta nei messaggi d'errore "please", "sorry", "valid/invalid", "oops" ([Error message](https://design-system.service.gov.uk/components/error-message/)).
- **In italiano.** "Effettuare" + sostantivo è la marca principale del burocratese nel micro-copy: quasi sempre si
  sostituisce con il verbo semplice.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** Correggere il bottone e lasciare l'email transazionale in burocratese.
- **Collegamenti.** CT-001, CT-008, CT-016, CT-019, CTA-011; regole VO in voice-style.md e IT in italian.md.
- **Fonti.** Mailchimp Content Style Guide (*Writing for Accessibility*, *Voice and Tone*); GOV.UK *Error message*.

## Miti e citazioni sbagliate

- **"La prima persona dà sempre +90%."** Il +90% è un singolo test Unbounce su CTR verso la pagina di pagamento,
  non sulla conversione finale; l'altro test citato (un forum, −24,91% passando da "My" a "Your") va nella stessa
  direzione con un'ampiezza diversa ([ContentVerve, archivio](http://web.archive.org/web/20150109193437/http://contentverve.com/10-call-to-action-case-studies-examples-from-button-tests/)). La direzione è un'ipotesi da testare, la cifra non si trasferisce. Vedi CTA-008,
  CP-071.
- **"'Submit' costa il 3% di conversioni."** Cifra da infografica senza metodo: non verificabile (FC-011).
- **"Il placeholder fa risparmiare spazio senza costi."** NN/g documenta sette danni del placeholder al posto della
  label (CT-015, FC-004).
- **"Gli errori in tempo reale sono sempre meglio."** Wroblewski misura il vantaggio della validazione inline ma i
  messaggi mostrati prima che l'utente finisca di scrivere sono un "hostile pattern" per NN/g (CT-018).
- **"Il confirmshaming converte di più, punto."** Gli effetti misurati sono modesti, calano tra chi riconosce il
  pattern (68% vs 35% in Naheyan & Oyibo, [DOI](https://doi.org/10.1007/978-3-031-58226-4_15)) e hanno un costo sul passaparola (Sha et al. 2026, [DOI](https://doi.org/10.24251/hicss.2026.527)): CT-025, DP-026.
- **"'Forse più tardi' è il rifiuto gentile che funziona."** Unico test pubblico GoodUI: −14,4% lead (PO-014, [GoodUI](https://goodui.org/blog/lets-test-this-a-better-modal-popup-oli-gardners-maybe-later-pattern/)).

## Fonti verificate

| Autore | Titolo | Anno | Tipo | URL | Stato | Note |
|---|---|---|---|---|---|---|
| Sherwin, K. (NN/g) | Placeholders in Form Fields Are Harmful | 2014 (rev. 2018) | articolo UX | https://www.nngroup.com/articles/form-design-placeholders/ | verificata | 7 ragioni |
| Neusesser, T.; Sunwall, E. (NN/g) | Error-Message Guidelines | 2023 | articolo UX | https://www.nngroup.com/articles/error-message-guidelines/ | verificata | visibilità, comunicazione, efficienza |
| Wroblewski, L. | Inline Validation in Web Forms | 2009 | studio (22 utenti) | https://alistapart.com/article/inline-validation-in-web-forms/ | verificata | +22% successo, −42% tempo |
| Wroblewski, L. | Web Form Design: Filling in the Blanks | 2008 | libro | https://openlibrary.org/works/OL8508572W | verificata (esistenza) | non letto il testo |
| Whitenton, K. (NN/g) | Website Forms Usability: Top 10 Recommendations | 2016 | articolo UX | https://www.nngroup.com/articles/web-form-design/ | verificata | 78% vs 42% (Seckler) |
| Scott, E. (Baymard) | Usability Testing of Inline Form Validation | 2024 | ricerca UX | https://baymard.com/blog/inline-form-validation | verificata | 31–32% senza validazione |
| Scott, E. (Baymard) | Improve Validation Errors with Adaptive Messages | 2023 | ricerca UX | https://baymard.com/blog/adaptive-validation-error-messages | verificata | 98% generici |
| Scott, E. (Baymard) | Save Account Creation for the Confirmation Step | 2023 | ricerca UX | https://baymard.com/blog/delayed-account-creation | verificata | 42% |
| Scott, E. (Baymard) | Make "Guest Checkout" the Most Prominent Option | 2023 | ricerca UX | https://baymard.com/blog/make-guest-checkout-prominent | verificata | 47%; label "Guest" |
| Baymard Institute | Cart Abandonment Rate | 2026 | sondaggio + meta-dati | https://baymard.com/lists/cart-abandonment-rate | verificata | 40/19/18/12/10% |
| GOV.UK Design System | Button | corrente | guida di stile | https://design-system.service.gov.uk/components/button/ | verificata | verbi per contesto |
| GOV.UK Design System | Error message | corrente | guida di stile | https://design-system.service.gov.uk/components/error-message/ | verificata | parole vietate |
| GOV.UK Design System | Error summary | corrente | guida di stile | https://design-system.service.gov.uk/components/error-summary/ | verificata | "There is a problem" |
| GOV.UK Design System | Confirmation pages | corrente | guida di stile | https://design-system.service.gov.uk/patterns/confirmation-pages/ | verificata | struttura conferma |
| GOV.UK Design System | Page not found pages | corrente | guida di stile | https://design-system.service.gov.uk/patterns/page-not-found-pages/ | verificata | niente "oops" |
| GOV.UK Design System | Question pages | corrente | guida di stile | https://design-system.service.gov.uk/patterns/question-pages/ | verificata | "(optional)" |
| Mailchimp | Writing for Accessibility | corrente | guida di stile | https://styleguide.mailchimp.com/writing-for-accessibility/ | verificata | evita "learn more" |
| Mailchimp | Voice and Tone | corrente | guida di stile | https://styleguide.mailchimp.com/voice-and-tone/ | verificata | voce attiva, positiva |
| Shopify Polaris | Actionable language | — | guida di stile | https://polaris.shopify.com/content/actionable-language | non trovata | redirect a docs API |
| Sherwin, K. (NN/g) | "Learn More" Links: You Can Do Better | 2015 | articolo UX | https://www.nngroup.com/articles/learn-more-links/ | verificata | information scent |
| Nielsen, J. | OK-Cancel or Cancel-OK? | 2008 | articolo UX | https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/ | verificata | nominare l'azione |
| Nielsen, J. | Response Times: The 3 Important Limits | 1993 | capitolo libro | https://www.nngroup.com/articles/response-times-3-important-limits/ | verificata | 0,1/1/10 s |
| Sherwin, K. (NN/g) | Progress Indicators Make a Slow System Less Insufferable | 2014 | articolo UX | https://www.nngroup.com/articles/progress-indicators/ | verificata | attesa 3× (studio riportato) |
| Kaplan, K. (NN/g) | Designing Empty States in Complex Applications | 2021 | articolo UX | https://www.nngroup.com/articles/empty-state-interface-design/ | verificata | 3 linee guida |
| Yifrah, K. | Microcopy: The Complete Guide | 2017 | libro | https://openlibrary.org/works/OL43459246W | verificata (esistenza) | indice su microcopybook.com |
| Podmajersky, T. | Strategic Writing for UX | 2019 | libro | https://openlibrary.org/works/OL21343012W | verificata (esistenza) | non citato per numeri |
| Johnson, E.; Bellman, S.; Lohse, G. | Defaults, Framing and Privacy: Why Opting In-Opting Out | 2002 | paper | https://doi.org/10.1023/A:1015044207315 | verificata (esistenza) | abstract non disponibile |
| Mathur, A. et al. | Dark Patterns at Scale | 2019 | paper (CSCW) | https://arxiv.org/abs/1907.07032 | verificata | 1.818 istanze, 11K siti |
| Naheyan, T.; Oyibo, K. | The Effect of Dark Patterns and User Knowledge on User Experience and Decision-Making | 2024 | paper (LNCS) | https://doi.org/10.1007/978-3-031-58226-4_15 | verificata (abstract) | 68% vs 35% |
| Oyibo, K. | The influence of user knowledge and usage behaviour… streaming sites that use dark patterns | 2025 | paper (BIT) | https://doi.org/10.1080/0144929X.2024.2447475 | verificata (abstract) | stesso esperimento esteso |
| Sha, K.; Xu, J.; Wang, Q. | Caught Between Compliance and Resistance: confirmshaming | 2026 | paper (HICSS) | https://doi.org/10.24251/hicss.2026.527 | verificata (abstract) | backfire sul passaparola |
| Prima Assicurazioni | Homepage | 2026 | sito | https://www.prima.it/ | verificata | "Calcola preventivo" |
| Verisure Italia | Homepage | 2026 | sito | https://www.verisure.it/ | verificata | CTA ripetuta |
| Treedom | Homepage | 2026 | sito | https://www.treedom.net/it/ | verificata | "Pianta e regala" |
| iliad | Homepage | 2026 | sito | https://www.iliad.it/ | verificata | "Verifica copertura" |
| Fineco | Homepage | 2026 | sito | https://www.fineco.it/ | verificata | "APRI IL CONTO" |
| HelloFresh Italia | Homepage | 2026 | sito | https://www.hellofresh.it/ | verificata | "Prova ora" |
| Satispay | Homepage privati | 2026 | sito | https://www.satispay.com/it-it/ | verificata | "Scarica l'app e ottieni 5€" |
| Basecamp | Homepage | 2026 | sito | https://basecamp.com/ | verificata | "Try Basecamp free" |
