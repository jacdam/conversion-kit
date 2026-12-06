# Copy sezione per sezione · Servizi B2B, consulenza, agenzia

Testi per ogni blocco della pagina di servizio definita in [design/blueprints/services-consulting.md](../../design/blueprints/services-consulting.md)
(12 sezioni, obiettivo: call di scoperta prenotata) e nel playbook `cs.py playbook servizi`. Ogni scheda dice cosa
scrivere, quanto, in che ordine, e quali template FX usare. Chi compra un servizio compra una persona e un esito: il
copy deve ridurre l'incertezza su competenza, processo e prezzo, nell'ordine in cui il compratore se la pone.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| CMO B2B (aziende $50M+) che visitano il sito del fornitore prima di decidere | 100% (n = 100) | [Wynter, *Why your website is the dealbreaker*](https://wynter.com/post/why-your-website-is-the-dealbreaker) |
| CMO che iniziano la ricerca del fornitore in community di pari / da Google | 72% / 9% | stessa fonte |
| Leader marketing che arrivano alla call conoscendo già il fornitore | 88% | stessa fonte |
| Fascia di parole con la conversione mediana più alta, servizi professionali | 275–745 parole (mediana 6,1%) | [Unbounce, Conversion Benchmark Report, Professional services](https://unbounce.com/conversion-benchmark-report/professional-services-conversion-rate/) |
| Calo della conversione mediana passando da livello di lettura 5ª–7ª a 8ª–9ª classe | −49% (12,9% → 6,6%) | stessa fonte |

Conseguenza pratica: il sito è una pagina di **validazione** per chi è già informato. Il copy non deve "presentare
l'agenzia": deve far dire al lettore "questi risolvono esattamente il mio problema, e so cosa succede se li chiamo".
Una pagina di servizio completa a 12 sezioni supera facilmente le 745 parole: tieni il corpo denso e sposta i
dettagli nei casi studio e nelle FAQ (accordion), che chi scansiona può saltare.

### SX-001 · Hero servizi: risultato, per chi, in quanto tempo
- **Regola.** Eyebrow di nicchia (3–8 parole, maiuscolo) + headline 10–20 parole con risultato misurabile, pubblico
  e tempo o modalità + sub 18–30 parole che dice come e un limite credibile (capacità, prezzo fisso) + 2–3 bullet da
  3–6 parole + CTA a basso impegno 3–6 parole + micro-copy 6–12 parole + riga di prova. Ordine delle idee:
  chi sei per me → cosa ottengo → come → cosa faccio adesso → perché crederci. Mai il nome dell'agenzia come headline.
- **Perché funziona.** Il buyer informato valuta in pochi secondi se il fornitore "è per lui" (CP-078 eyebrow,
  CP-090 outcome messaging, CP-015 value proposition in una riga). Il tempo e lo sforzo sono due delle quattro leve
  della Value Equation (PR-065). La specificità del numero aumenta la credibilità (CP-026, AU-013).
- **Come si scrive.** 1) Scrivi il risultato come lo direbbe il cliente in una riunione ("alzare il prezzo medio",
  "ridurre i tempi di consegna"), non come lo chiami tu. 2) Aggiungi il pubblico solo se l'eyebrow non lo dice già.
  3) Metti il tempo se il tuo processo ha una durata vera. 4) Nella sub, il "come" in una frase e un limite che
  rende credibile la promessa. 5) I bullet tolgono le tre ansie tipiche: tempi, prezzo, coinvolgimento del team.
  Evita "soluzioni", "a 360 gradi", "partner strategico".
- **Template.** FX-022 (eyebrow), FX-007 (risultato + tempo + senza obiezione), FX-019 (nicchia esplicita), FX-025
  (sub per chi + come), FX-026 (sub che toglie l'obiezione), FX-053 + FX-058 (CTA e micro-copy). Compilati, `esempio nostro`:
  1. Eyebrow "CONTROLLO DI GESTIONE PER PMI MANIFATTURIERE" · headline "Sapere ogni mese quanto guadagni su ogni
     commessa, entro 60 giorni dall'avvio".
  2. "Riduci del [X%] i tempi di chiusura dei preventivi senza assumere nessuno" + sub "Rivediamo listino e processo
     con il tuo ufficio tecnico in 6 settimane. Prezzo fisso, deciso prima di iniziare."
  3. Bullet: "✓ Diagnosi scritta in 10 giorni" "✓ Prezzo fisso a progetto" "✓ Lavoriamo con 4 clienti alla volta".
- **Esempi reali.** Il wireframe del blueprint (eyebrow di nicchia, headline con risultato e tempo, card risultato
  sulla foto) applica ATF-002 e ATF-008; vedi design/blueprints/services-consulting.md. Esempi verbatim in swipe/.
- **In italiano.** Tu per PMI, startup, agenzie creative; lei o forma impersonale per studi professionali, banche,
  industria tradizionale ("Per aziende che vogliono…"). L'italiano allunga del 15–30%: se la headline supera 2 righe
  a 56 px, taglia l'aggettivo prima del numero. "Consulenza" da sola non dice niente: nomina il tipo.
- **Evidenza.** CONVENZIONE (CP-078, CP-090) + PRACTITIONER per il ruolo di validazione del sito (Wynter, n = 100,
  vedi Dati di base).
- **Errori comuni.** "Siamo un team di professionisti appassionati"; promessa senza numero né tempo; tre CTA
  equivalenti; il logo bar al posto del risultato; numero di risultato non dimostrabile.
- **Collegamenti.** CP-078, CP-090, CP-015, CP-026, PR-065, AU-013, RR-029; ATF-002, ATF-004, ATF-007, ATF-008,
  ATF-011, CTA-007, CTA-010, PS-013; elementi `hero`, `primary-button`, `cta-cluster`, `rating-line`, `featured-testimonial`; HL-025, CT-003, CT-012, IT-005.
- **Fonti.** Wynter 2025 (link sopra); blueprint servizi; CP-copywriting.md.

### SX-002 · Logo bar "Hanno lavorato con me" o 3 numeri di risultato
- **Regola.** Etichetta di 3–7 parole sopra 5–8 loghi riconoscibili dal tuo pubblico. Se i loghi non sono noti,
  sostituisci con 3 numeri di risultato aggregati (numero ≤ 6 caratteri + etichetta ≤ 6 parole ciascuno), tutti
  dimostrabili. Mai mescolare loghi di clienti con loghi di strumenti o certificazioni senza dirlo.
- **Perché funziona.** Autorità per associazione e prova di pari simili (SP-037, SP-039, AU-034): il lettore deduce
  "se ha lavorato con aziende come la mia, capisce il mio problema".
- **Come si scrive.** L'etichetta qualifica il tipo di relazione ("Clienti dal 2019", "Progetti consegnati per").
  Se hai clienti di un solo settore, dillo: "Studi tecnici che ci hanno affidato i preventivi". Per i numeri, unità
  chiara e periodo: "[N] progetti chiusi dal [anno]", "[N] € di margine recuperato nel [anno]".
- **Template.** FX-101 (etichetta logo bar), FX-100 (contatore), FX-107 (statistica di risultato). `esempio nostro`:
  1. "Hanno affidato a noi il controllo di gestione"
  2. "[N] PMI seguite dal [anno] · [N] commesse analizzate · [N] giorni medi alla prima diagnosi"
  3. "Clienti in Lombardia, Veneto ed Emilia-Romagna" (se il territorio è parte del valore).
- **Esempi reali.** Nessuno verificato verbatim per questa sezione in italiano; regole di formato in SP-011 (design).
- **In italiano.** "Si sono fidati di noi" è diffuso ma vago e un po' servile; preferisci il fatto ("Clienti
  dal…"). Numeri con punto delle migliaia e virgola decimale (1.200; 4,9).
- **Evidenza.** CONVENZIONE (SP-037) e PRACTITIONER sul formato (SP-011 (design)).
- **Errori comuni.** Loghi di clienti di un solo progetto da 500 € presentati come partner; loghi a colori che
  battono la CTA in salienza; "Trusted by" lasciato in inglese su un sito italiano.
- **Collegamenti.** SP-037, SP-039, AU-034, AU-014; SP-011 (design), SP-012 (design), ATF-008; elementi `logo-bar`, `stat-counter`; PF-014, PF-018.
- **Fonti.** Blueprint servizi; principles SP; design/rules/social-proof-ui.md.

### SX-003 · Problema con dati e costo dell'inazione
- **Regola.** H2 di 6–14 parole nel linguaggio del cliente + 3 blocchi "sintomo → costo" (sintomo 4–10 parole,
  costo 10–25 parole) + al massimo un dato esterno con fonte. Totale 80–150 parole. Ordine: sintomo che il lettore
  vede ogni settimana → conseguenza economica → cosa succede se resta così.
- **Perché funziona.** Il riconoscimento del problema nelle parole del cliente crea la sensazione "mi capisce"
  (CP-030 VOC, EM-035 empatia esplicita); il costo dell'inazione sposta l'ancora prima del prezzo (PR-081) e usa il
  loss frame (CP-083). Il problema va trattato da PAS breve, non da agitazione lunga: il buyer B2B è razionale e sotto
  pressione di tempo (CP-034).
- **Come si scrive.** Prendi i sintomi dalle call di vendita e dalle email dei clienti (CP-030, RS-011). Ogni costo
  deve essere quantificabile dal lettore stesso, anche senza tuo numero: "ogni preventivo sbagliato è margine che
  regali". Il dato esterno solo se viene da una fonte che il lettore rispetta.
- **Template.** FX-005 (problema nelle parole del cliente), FX-034 (apertura PAS), FX-127 (costo dell'inazione), FX-088.
  `esempio nostro`:
  1. H2 "Se i conti delle commesse li vedi solo a fine anno, stai già pagando".
  2. "Il preventivo lo fa chi ha tempo → Il prezzo segue l'abitudine, non il costo vero. Le commesse piccole
     sembrano utili e non lo sono."
  3. "Ogni mese senza numeri per commessa è un mese di decisioni prese a sensazione."
- **Esempi reali.** Nessuno verificato verbatim; struttura PAS in CP-034.
- **In italiano.** Evita il drammatico ("Stai perdendo tutto"): nel B2B italiano suona da televendita. Il registro
  giusto è quello del collega esperto che nomina il problema senza giudicare.
- **Evidenza.** CONVENZIONE (CP-030, CP-034, PR-081).
- **Errori comuni.** Statistiche generiche sul settore senza fonte; problema descritto con il gergo del fornitore;
  agitazione più lunga della soluzione.
- **Collegamenti.** CP-030, CP-034, CP-083, EM-035, PR-081, FD-011; PS-004, PS-013, ATF-006; elementi `benefit-strip`; LD-004, RS-011, RS-015.
- **Fonti.** Playbook servizi §2.2 punto 4; CP-copywriting.md.

### SX-004 · Metodo con nome e fasi
- **Regola.** Nome del metodo (2–4 parole) + 3–4 fasi; per ogni fase: nome (2–4 parole), durata, cosa fai (≤ 20
  parole), cosa ricevi (deliverable concreto, ≤ 10 parole). Chiudi con CTA ripetuta. Totale 90–160 parole.
- **Perché funziona.** Rendere visibile il lavoro aumenta il valore percepito (AF-039, AF-016 labor illusion) e
  riduce l'incertezza su "cosa succede dopo il sì" (AF-038). Un metodo con nome è proprietario e confrontabile solo
  con sé stesso (CP-086, CP-013).
- **Come si scrive.** Nomi delle fasi come verbi o oggetti ("Diagnosi", "Nuovo listino", "Rollout"), non come
  sigle. Deliverable sempre materiali: un documento, un file, una riunione con un esito. Durata in giorni o
  settimane reali, non "rapidamente".
- **Template.** FX-073 (nome dell'offerta/metodo), FX-049 (titolo + riga), FX-039 (feature → beneficio → significato).
  `esempio nostro`:
  1. "Metodo Commessa Chiara · 1. Diagnosi (10 giorni): leggiamo 12 mesi di commesse. Ricevi: la mappa dei margini
     per cliente e per tipo di lavoro."
  2. "2. Nuovo listino (3 settimane): ricalcoliamo i prezzi con il tuo ufficio tecnico. Ricevi: listino e foglio di
     calcolo che il team usa da solo."
  3. "3. Primo mese guidato: controlliamo insieme i primi 20 preventivi. Ricevi: una revisione settimanale di 30 minuti."
- **Esempi reali.** Nessuno verificato verbatim; per il naming vedi CP-086 e [Marketing Examples, naming](https://marketingexamples.com/copywriting/naming).
- **In italiano.** I nomi inglesi ("Pricing Sprint™") funzionano in tech e startup; in manifattura e studi
  professionali meglio un nome italiano descrittivo. Il ™ su un metodo non registrato è un rischio di credibilità.
- **Evidenza.** CONVENZIONE (CP-086, AF-038); PRACTITIONER per la labor illusion (AF-016).
- **Errori comuni.** Fasi generiche ("Analisi, Strategia, Esecuzione") identiche a quelle di ogni concorrente;
  nessuna durata; nessun deliverable; timeline di 7 fasi.
- **Collegamenti.** CP-086, CP-013, AF-038, AF-039, AF-016, FD-071; PS-013, CTA-013; elementi `primary-button`; BN-001, OF-002.
- **Fonti.** Playbook servizi §2.2 punto 5; blueprint servizi, sezione 4.

### SX-005 · Casi studio con numero prima/dopo
- **Regola.** 2–3 casi. Per caso: titolo-risultato 6–12 parole con numero; 4 blocchi brevi (situazione ≤ 30
  parole, ostacolo ≤ 25, intervento ≤ 40, risultato con numero prima → dopo e periodo); citazione del cliente 15–40
  parole con nome, ruolo, azienda e foto. CTA dopo ogni 2 casi. Totale 120–200 parole per caso.
- **Perché funziona.** Prova specifica e simile al lettore (AU-016, SP-034, SP-035, SP-039); il caso è una storia
  breve e la storia trasporta (EM-001). Il numero prima/dopo con periodo è verificabile e quindi credibile (CP-026).
- **Come si scrive.** Parti dal risultato nel titolo, poi torna indietro. Nella situazione scrivi il contesto che
  rende il caso simile al lettore (settore, dimensione). L'ostacolo deve somigliare a un'obiezione ("avevano già
  provato con un gestionale"). La citazione la scrive il cliente, tu la editi per il risultato (CP-076) e la fai
  approvare.
- **Template.** FX-098 (caso studio in 4 blocchi), FX-096 (pull quote), FX-097 (attribuzione), FX-105 (testimonial
  che smonta un'obiezione), FX-094 (domande per raccoglierlo). `esempio nostro`:
  1. Titolo "Da 3 a 11 punti di margine sulle commesse sotto i 20.000 €, in un trimestre" [dato reale da raccogliere].
  2. "Situazione: carpenteria, 38 dipendenti. Ostacolo: il gestionale c'era, nessuno lo leggeva."
  3. Attribuzione "[Nome Cognome], responsabile amministrativo, [Azienda], [città]".
- **Esempi reali.** Specifiche di formato misurate in SP-018 (design); nessun caso verbatim citato qui.
- **In italiano.** Le aziende italiane spesso non concedono il nome: usa "[ruolo], [settore], [provincia]" e
  dillo ("nome riservato su richiesta del cliente"): meno forte, ma onesto. Mai inventare il caso.
- **Evidenza.** CONVENZIONE (AU-016 grado D, SP-034); FORTE per la vittima identificabile, il singolo che batte la
  statistica (EM-003).
- **Errori comuni.** Caso senza numero; numero senza periodo o senza base ("+300%" su cosa?); carosello di loghi
  al posto dei casi; citazione generica ("professionali e disponibili").
- **Collegamenti.** AU-016, SP-034, SP-035, SP-039, EM-001, EM-003, CP-076, CP-026; SP-018 (design), SP-007 (design),
  CTA-013; elementi `case-study`, `testimonial-card`, `before-after`; PF-013, PF-014.
- **Fonti.** Blueprint servizi, sezione 5 e "Card caso studio".

### SX-006 · Per chi è / per chi non è
- **Regola.** Due colonne, 4–5 righe ciascuna, 6–14 parole per riga. Colonna ✓ con situazioni concrete (dimensione,
  momento, disponibilità); colonna ✕ con esclusioni vere che ti costano clienti. Prima riga ✕ = l'esclusione più
  forte. Una riga di chiusura facoltativa (≤ 20 parole) che rimanda alla call.
- **Perché funziona.** La qualificazione aumenta la desiderabilità e la fiducia (CP-079, AF-015 attrito buono):
  chi esclude sembra selettivo e quindi competente; chi resta si identifica (IP-033 etichette d'identità).
- **Come si scrive.** Ogni riga ✓ descrive una situazione verificabile dal lettore ("Fatturi tra 2 e 30 milioni"),
  non un tratto lusinghiero ("Sei ambizioso"). Le righe ✕ devono essere vere: se accetti tutti, non scriverle.
- **Template.** FX-117 (per chi è / per chi non è), FX-046 (bullet per chi / non per chi). `esempio nostro`:
  1. "✓ Hai tra 15 e 150 dipendenti e lavori su commessa" · "✓ Qualcuno in azienda può dedicarci 2 ore a settimana".
  2. "✕ Cerchi un software da installare e dimenticare" · "✕ Vuoi un report annuale per la banca e basta".
  3. Chiusura: "Non sei sicuro di rientrare? È la prima cosa che chiariamo nella call."
- **Esempi reali.** Nessuno verificato verbatim; dottrina in CP-079.
- **In italiano.** "Non fa per te se…" è naturale; "Non lavoriamo con…" è più netto e adatto al B2B. Evita il tono
  di superiorità ("Non perdiamo tempo con chi…").
- **Evidenza.** CONVENZIONE (CP-079, AF-015).
- **Errori comuni.** Esclusioni finte ("Non fa per te se non vuoi crescere"); righe ✓ lusinghiere e vaghe; più di
  6 righe per colonna.
- **Collegamenti.** CP-079, AF-015, IP-033, SC-029; SP-020 (design); elementi `fit-qualifier`; OB-010, OB-011.
- **Fonti.** Playbook servizi §2.1 punto 5.

### SX-007 · Offerta e prezzi: pacchetti a prezzo fisso
- **Regola.** 2–3 pacchetti con nome (1–3 parole), per chi (≤ 12 parole), prezzo "da [€]" o fisso, durata, 4–6
  deliverable (≤ 8 parole ciascuno), CTA per pacchetto (3–6 parole). Centrale evidenziato con "Il più scelto" solo
  se vero. Garanzia in 1–2 righe accanto al prezzo. Sotto: 1 riga di riframe o di confronto con l'alternativa.
- **Perché funziona.** Mostrare il prezzo o almeno ancorarlo evita che il lettore si ancori da solo, in basso
  (PR-079, FD-007); tre livelli spingono verso il centro (PR-008, PR-007, PR-010); il prezzo fisso toglie l'ansia da
  preventivo aperto (PR-063); la garanzia vicina al prezzo riduce il rischio nel punto di decisione (PT-014).
- **Come si scrive.** Nomi dei pacchetti per esito o profondità ("Diagnosi", "Progetto", "Affiancamento"), non
  Bronze/Silver/Gold. Deliverable come cose che si toccano. Se il prezzo è variabile, scrivi la logica: "dipende da
  [variabile]; la maggior parte dei progetti sta tra [X] e [Y] €".
- **Template.** FX-092 (nomi dei piani e "più scelto"), FX-075 (ancoraggio), FX-077 (confronto con l'alternativa
  costosa), FX-082 (garanzia di servizio), FX-089 (rate). `esempio nostro`:
  1. "Diagnosi · da 2.400 € · 10 giorni · mappa dei margini, 3 priorità scritte, call di restituzione · [Inizia dalla diagnosi]".
  2. "Progetto completo · da 9.800 € · 8 settimane · [Il più scelto, se vero]".
  3. Riga sotto: "Un controller interno costa [X] € l'anno. Qui paghi un progetto, e il metodo resta a te."
- **Esempi reali.** Specifiche visive in PT-001, PT-002, PT-014 (design).
- **In italiano.** "IVA esclusa" va scritto per il B2B (è l'attesa); "a partire da" è più formale di "da". Evita
  "investimento" al posto di "prezzo": è un eufemismo riconosciuto.
- **Evidenza.** CONVENZIONE (PR-079, PR-063); PRACTITIONER per il centro evidenziato (PT-001, PT-002).
- **Errori comuni.** "Prezzo su richiesta" senza ancora; 5 pacchetti; badge "più scelto" inventato; garanzia in
  fondo alla pagina lontana dal prezzo.
- **Collegamenti.** PR-063, PR-079, PR-008, PR-007, PR-010, PR-081, PR-077, FD-007, RR-034; PT-001, PT-002, PT-013,
  PT-014, PT-016; elementi `pricing-tiers`, `price-display`, `guarantee`; OF-002, OF-009.
- **Fonti.** Blueprint servizi, sezione 7 e "Pacchetti".

### SX-008 · Chi sono: simpatia e autorità
- **Regola.** 120–180 parole in prima persona, una foto vera, 3 credenziali verificabili (numeri, nomi, titoli),
  una ammissione o un punto di vista netto, firma. Ordine: perché faccio questo lavoro → cosa ho fatto (prove) →
  come lavoro → cosa non faccio.
- **Perché funziona.** Il cliente di un servizio compra la persona: calore + competenza (AU-031), volto e storia
  (AU-006), somiglianza (AU-036). Una damaging admission ben scelta aumenta la credibilità del resto (CP-077, AU-017).
- **Come si scrive.** Prima frase sul cliente o sul problema, non "Mi chiamo…". Credenziali con numeri e nomi
  controllabili ("ho guidato l'amministrazione di [azienda] per 9 anni"). Un dettaglio umano, uno solo.
- **Template.** FX-106 (credenziali in una frase), FX-118 (damaging admission), FX-128 (firma). `esempio nostro`:
  1. "Ho passato 11 anni a fare i conti delle commesse dall'interno, in due aziende metalmeccaniche. Ho visto
     preventivi firmati in perdita da persone bravissime, solo perché nessuno aveva il numero giusto."
  2. "Lavoro con 4 aziende alla volta. Se servono più persone, non sono la scelta giusta."
  3. Firma "[Nome], fondatore di [Studio]".
- **Esempi reali.** Harry Dry raccomanda la "founder's note" in chiusura della guida alle landing ([Marketing
  Examples, landing page guide](https://marketingexamples.com/landing-page/guide)), riportato dal blueprint personal brand.
- **In italiano.** La prima persona singolare è più credibile del "noi" per uno studio di 1–3 persone. Il titolo
  "Dott." solo se il settore lo usa (sanità, legale); in consulenza d'impresa suona datato.
- **Evidenza.** CONVENZIONE (AU-006, AU-031, CP-077).
- **Errori comuni.** Curriculum cronologico; foto stock o ritagliata da un evento; credenziali non verificabili
  ("esperto riconosciuto"); 400 parole di biografia.
- **Collegamenti.** AU-006, AU-031, AU-036, AU-017, CP-077, CP-055; SP-020 (design), IC-002, IC-003; elementi `founder-block`; VO-004, PF-021, PF-024.
- **Fonti.** Playbook servizi §2.1 punto 6.

### SX-009 · Testimonianze: wall o 6 card
- **Regola.** 6 card. Ogni card: risultato in grassetto 4–10 parole, citazione 20–50 parole, nome, ruolo, azienda,
  foto. Almeno 3 card con un numero; almeno 2 che smontano un'obiezione (prezzo, tempo del team, "l'abbiamo già
  provato"). Titolo di sezione 4–10 parole.
- **Perché funziona.** Accumulo di prove (CP-027) da pari simili (SP-039) con attribuzione completa (SP-055); il
  testimonial che risponde a un'obiezione fa il lavoro della FAQ con più credibilità (CP-074).
- **Come si scrive.** Raccogli con domande che fanno emergere prima/dopo e obiezione iniziale (FX-094). Edita per
  il risultato, mantieni il lessico del cliente (CP-076), fai approvare. Ordina: il più forte per primo, quello sul
  prezzo vicino alla sezione prezzi.
- **Template.** FX-095 (prima-dopo-risultato), FX-096, FX-097, FX-105, FX-093 (email di richiesta). `esempio nostro`:
  1. Grassetto "Preventivi in 2 giorni invece di 8" + "[citazione reale da raccogliere]" — [Nome], [ruolo], [Azienda].
  2. Obiezione tempo: "Temevo di bloccare l'ufficio tecnico per mesi. Ci sono volute 2 ore a settimana." [testimonial reale da raccogliere]
- **Esempi reali.** Formato verificato in SP-007 (design); nessuna citazione verbatim qui.
- **In italiano.** Le citazioni tradotte dall'inglese suonano false: raccoglile in italiano. Lascia qualche
  espressione parlata ("onestamente", "alla fine") se è del cliente.
- **Evidenza.** CONVENZIONE (CP-027, CP-076); PRACTITIONER sul formato con foto e ruolo (SP-007 (design)).
- **Errori comuni.** Solo iniziali ("M.R., Milano"); citazioni tutte uguali; nessun risultato; testimonial inventati.
- **Collegamenti.** CP-027, CP-074, CP-076, SP-039, SP-055, SP-034; SP-007 (design), SP-008 (design); elementi
  `testimonial-card`, `review-wall`, `video-testimonial`; PF-007, PF-012.
- **Fonti.** Blueprint servizi, sezione 9.

### SX-010 · FAQ di vendita (6–8)
- **Regola.** 6–8 domande, ognuna ≤ 14 parole nelle parole del cliente; risposta 30–80 parole con struttura
  sì/no → perché → prova o dettaglio operativo. Temi obbligatori: prezzo e cosa include, tempi, impegno del team,
  garanzia, cosa succede nella call, cosa succede se non funziona.
- **Perché funziona.** La FAQ è copy di vendita travestito da servizio (CP-075): toglie le obiezioni residue nel
  momento in cui il lettore è quasi deciso (CP-074) e smonta i rischi del buyer uno per uno (RR-037).
- **Come si scrive.** Prendi le domande dalle call vere. La prima parola della risposta è la risposta ("Sì.",
  "No.", "Dipende da una cosa: …"). Chiudi la risposta più delicata con un rimando alla call.
- **Template.** FX-110 (domanda nelle parole del cliente), FX-109 (sì/no + perché + prova), FX-111 (prezzo), FX-112
  (tempo), FX-113 ("funziona per me?"), FX-116 (cambio fornitore). `esempio nostro`:
  1. "Quanto tempo ci chiede, a noi? — Circa 2 ore a settimana di una persona dell'ufficio tecnico, più due
     riunioni di 90 minuti con la direzione. Il resto lo facciamo noi."
  2. "E se dopo la diagnosi non vogliamo andare avanti? — Tieni la diagnosi. È un documento completo, lo puoi usare
     da solo o con un altro consulente."
  3. "Cosa succede nella call? — 30 minuti. Mi racconti come fate i preventivi, ti dico se e dove vedo margine. Se
     non posso aiutarti, te lo dico lì."
- **Esempi reali.** Nessuno verbatim; dottrina CP-075.
- **In italiano.** Domande in forma parlata ("Ma quanto costa davvero?") funzionano meglio delle nominali
  ("Costi del servizio").
- **Evidenza.** CONVENZIONE (CP-075 grado D, CP-074).
- **Errori comuni.** FAQ di riempitivo ("Chi siete?"); risposte evasive sul prezzo; 15 domande.
- **Collegamenti.** CP-074, CP-075, RR-037, AF-038, CP-077; PT-015, SP-020 (design); elementi `objection-faq`; OB-006, OB-021.
- **Fonti.** Blueprint servizi, sezione 10.

### SX-011 · Booking incorporato
- **Regola.** H2 di 5–10 parole con l'esito della call; 3 promesse (≤ 8 parole ciascuna) a sinistra; calendario
  inline a destra; al massimo 3 campi prima (nome, email aziendale, una select di qualificazione); label con
  motivo per il campo sensibile; micro-copy su cosa succede dopo (≤ 20 parole). Se c'è scarsità reale di capacità,
  una riga con il dato vero.
- **Perché funziona.** La chiarezza sul dopo riduce l'abbandono (AF-038); pochi campi e reason-why per ogni campo
  (AF-018, CP-096); la call come impegno (IP-038) funziona se il valore della call è esplicito (CP-070, RR-022).
  La scarsità di slot è credibile nei servizi perché la capacità è finita (SC-025).
- **Come si scrive.** Titolo = cosa ottieni, non "Contattaci". Le tre promesse: durata, cosa ricevi, rassicurazione
  di uscita ("Se non posso aiutarti, te lo dico"). Il campo fatturato con il perché: "Ci serve per prepararci".
- **Template.** FX-129 (sezione CTA finale), FX-084 (scarsità di capacità), FX-061 (etichette), FX-062 (aiuto),
  FX-065 (privacy in una riga), FX-066 (thank-you), FX-145 (promemoria). `esempio nostro`:
  1. H2 "Prenota 30 minuti: ti dico dove perdi margine".
  2. Promesse "30 minuti in video" · "Ricevi 3 note scritte dopo la call" · "Nessuna proposta se non posso aiutarti".
  3. Label "Fatturato annuo (ci serve per prepararci)" · micro-copy "Ricevi conferma e link subito. Ti scrivo il
     giorno prima con 2 domande."
- **Esempi reali.** Specifiche di componente nel blueprint servizi ("Booking"); FC-019 sulla scelta form vs embed.
- **In italiano.** "Email aziendale" va spiegata se blocchi Gmail ("così ti riconosciamo"). "Prenota" è più chiaro
  di "Fissa un appuntamento".
- **Evidenza.** CONVENZIONE (AF-038, CP-096); PRACTITIONER sul numero di campi (FC-001).
- **Errori comuni.** Link esterno a Calendly senza contesto; 7 campi; telefono obbligatorio; nessun messaggio sul
  dopo; "Ultimi 2 posti" falso.
- **Collegamenti.** IP-038, AF-018, AF-038, CP-096, CP-070, RR-022, SC-025, AF-035; FC-001, FC-005, FC-019, PS-015,
  US-011, CTA-010; elementi `lead-form`, `closing-cta`, `limited-seats`; CT-012.
- **Fonti.** Blueprint servizi, sezione 11.

### SX-012 · Footer con contatti reali
- **Regola.** Ragione sociale, indirizzo, P.IVA, email e telefono reali, orari di risposta (≤ 10 parole), link a
  privacy e cookie. Una riga di CTA testuale facoltativa (≤ 8 parole). Nessuno slogan.
- **Perché funziona.** Indirizzo e dati aziendali sono segnali di realtà e credibilità (AU-009, AU-010; FI-005
  Stanford sulla credibilità percepita); nel B2B italiano la P.IVA è anche un'attesa normativa.
- **Come si scrive.** Telefono cliccabile, email intera (non solo un form), orari realistici. Se lavori da remoto,
  scrivi la sede legale e "lavoriamo in tutta Italia".
- **Template.** FX-070 (link di servizio), FX-120 (rassicurazioni operative). `esempio nostro`:
  1. "[Studio] S.r.l. · Via [indirizzo], [città] · P.IVA [numero]".
  2. "Rispondo alle email entro un giorno lavorativo." · "Scrivimi: [email]".
- **Esempi reali.** Blueprint servizi, sezione 12.
- **In italiano.** In Italia la P.IVA in footer è prassi attesa per chi vende online; la sua assenza è notata.
- **Evidenza.** CONVENZIONE (AU-009, AU-010) + PRACTITIONER (FI-005).
- **Errori comuni.** Solo un form; indirizzo assente; "Copyright 2019" non aggiornato.
- **Collegamenti.** AU-009, AU-010; FI-005; elementi `security-seals`.
- **Fonti.** Blueprint servizi; design/rules/first-impression-aesthetics.md.

## Pagina d'esempio completa (esempio nostro)

**Attività inventata**: *Commessa Chiara*, studio di controllo di gestione per PMI manifatturiere del Nord-Est,
fondato da una ex responsabile amministrativa (persona inventata: Elena Martini). Tutti i nomi, le cifre tra
parentesi quadre e i testimonial sono segnaposto da sostituire con dati reali. Circa 1.150 parole in tutto;
con FAQ e dettagli dei casi in accordion il primo livello resta vicino alla fascia 275–745 (vedi Dati di base).

**1 · Hero**
- Top bar (solo se vero): "Inizio progetti a [mese]: [N] posti disponibili"
- Eyebrow: CONTROLLO DI GESTIONE PER PMI MANIFATTURIERE
- Headline: Sapere ogni mese quanto guadagni su ogni commessa, entro 60 giorni
- Sub: Ricostruiamo costi e listino con il tuo ufficio tecnico, senza nuovo software. Prezzo fisso, deciso prima di iniziare.
- Bullet: ✓ Diagnosi scritta in 10 giorni · ✓ Prezzo fisso a progetto · ✓ 4 aziende alla volta
- CTA: [Prenota una call di 30 minuti] · link secondario: Vedi i casi →
- Micro-copy: Gratuita, in video. Se non posso aiutarti te lo dico subito.
- Prova: ★ [4,9] su Google ([N] recensioni) · card: "[+N punti di margine in N mesi]" — [Nome], [ruolo], [Azienda] [testimonial reale da raccogliere]

**2 · Prova rapida**
- Etichetta: Aziende che ci hanno affidato i conti delle commesse
- [5–8 loghi reali] oppure: [N] PMI seguite dal [anno] · [N] commesse analizzate · [N] giorni alla prima diagnosi

**3 · Problema**
- H2: Se i margini li vedi solo a bilancio, li stai già perdendo
- Il preventivo lo fa chi ha tempo → Il prezzo segue l'abitudine, non il costo. Nessuno sa più da dove viene.
- Le commesse piccole sembrano utili → Assorbono ore di ufficio tecnico che nessuno conta. A fine anno il conto non torna.
- Il gestionale c'è, ma nessuno lo legge → I dati esistono. Mancano le tre domande giuste da fargli ogni mese.
- Chiusura: Ogni mese senza numeri per commessa è un mese di decisioni prese a sensazione.

**4 · Metodo**
- H2: Il metodo Commessa Chiara, in tre fasi
- 1. Diagnosi · 10 giorni. Leggiamo 12 mesi di commesse chiuse. Ricevi la mappa dei margini per cliente e per tipo di lavoro.
- 2. Nuovo listino · 3 settimane. Ricalcoliamo i prezzi insieme al tuo ufficio tecnico. Ricevi il listino e il foglio di calcolo che il team usa da solo.
- 3. Primo mese guidato · 4 settimane. Controlliamo insieme i primi 20 preventivi. Ricevi una revisione settimanale di 30 minuti.
- CTA: [Prenota una call di 30 minuti]

**5 · Casi studio**
- Caso 1 titolo: "[Da N a N punti di margine sulle commesse sotto i 20.000 €, in un trimestre]" [dato reale da raccogliere]
  - Situazione: carpenteria metallica, [N] dipendenti, provincia di [X]. Ostacolo: il gestionale c'era, i preventivi si facevano a memoria.
  - Intervento: diagnosi su [N] commesse, nuovo listino per 4 famiglie di lavoro, soglia minima d'ordine.
  - Risultato: margine medio [prima] → [dopo] in [N] mesi.
  - Citazione: [testimonial reale da raccogliere] — [Nome], responsabile amministrativo, [Azienda]
- Caso 2 titolo: "[Preventivi in N giorni invece di N]" [dato reale da raccogliere], stessa struttura.
- CTA: [Voglio capire se vale anche per noi]

**6 · Per chi è**
- ✓ Hai tra 15 e 150 dipendenti e lavori su commessa
- ✓ Qualcuno in azienda può dedicarci 2 ore a settimana
- ✓ Vuoi decidere i prezzi con i numeri, anche se poi decidi tu
- ✓ Il gestionale ce l'hai già, o accetti un foglio di calcolo fatto bene
- ✕ Cerchi un software da installare e dimenticare
- ✕ Ti serve solo il report annuale per la banca
- ✕ Produci a magazzino, senza commesse
- Chiusura: Non sei sicuro di rientrare? È la prima cosa che chiariamo nella call.

**7 · Offerta e prezzi**
- H2: Tre modi di lavorare insieme. Prezzi fissi, IVA esclusa.
- Diagnosi · da [2.400 €] · 10 giorni — mappa dei margini · 3 priorità scritte · call di restituzione · [Inizia dalla diagnosi]
- Progetto completo · da [9.800 €] · 8 settimane — [Il più scelto, solo se vero] — diagnosi · nuovo listino · foglio di calcolo · formazione del team · primo mese guidato · [Prenota la call per il progetto]
- Affiancamento · [N] €/mese · minimo 6 mesi — revisione mensile dei margini · 2 call al mese · supporto via email · [Parliamone in call]
- Garanzia accanto al prezzo: Se a fine diagnosi non trovi almeno tre interventi concreti sui margini, non la paghi.
- Riga sotto: Un controller interno costa [X] € l'anno. Qui paghi un progetto, e il metodo resta in azienda.

**8 · Chi sono**
- Ho passato 11 anni a fare i conti delle commesse dall'interno, in due aziende metalmeccaniche di [provincia]. Ho visto preventivi firmati in perdita da persone bravissime, solo perché nessuno aveva il numero giusto davanti al momento giusto.
- Nel [anno] ho aperto Commessa Chiara per fare una cosa sola: dare a chi decide i prezzi un foglio che si legge in cinque minuti. [N] aziende dopo, il metodo è quello che vedi sopra.
- Credenziali: [credenziale verificabile 1] · [credenziale verificabile 2] · [credenziale verificabile 3]
- Lavoro con 4 aziende alla volta e vengo in sede almeno due volte. Se cerchi un grande studio con dieci consulenti, non sono la scelta giusta.
- Firma: Elena Martini, fondatrice

**9 · Testimonianze**
- H2: Cosa dicono le aziende che l'hanno fatto
- 6 card, ciascuna: risultato in grassetto + [testimonial reale da raccogliere] + nome, ruolo, azienda, foto. Almeno una sul tempo richiesto al team, una sul prezzo, una sul "l'avevamo già provato".

**10 · FAQ**
- Quanto tempo ci chiede, a noi? — Circa 2 ore a settimana di una persona dell'ufficio tecnico e due riunioni di 90 minuti con la direzione. Il resto lo faccio io.
- Dobbiamo cambiare gestionale? — No. Lavoro sui dati che avete. Se il gestionale non li dà, usiamo un foglio di calcolo che vi lascio.
- Perché il prezzo è fisso? — Perché il lavoro ha fasi e durate note. Se scopro che serve di più, è un mio problema.
- E se dopo la diagnosi non vogliamo andare avanti? — Tieni la diagnosi. È un documento completo che puoi usare da solo o con un altro consulente.
- Lavorate anche fuori dal Nord-Est? — Sì, in tutta Italia. Le due visite in sede sono comprese nel prezzo entro [N] km, oltre si aggiungono le spese di viaggio.
- Cosa succede nella call? — 30 minuti in video. Mi racconti come fate i preventivi, ti dico se e dove vedo margine. Se non posso aiutarti, te lo dico lì.
- Chi vede i nostri numeri? — Solo io. Firmiamo un accordo di riservatezza prima della diagnosi.

**11 · Booking**
- H2: Prenota 30 minuti: ti dico dove perdi margine
- A sinistra: 30 minuti in video · Ricevi 3 note scritte dopo la call · Nessuna proposta se non posso aiutarti
- Campi: Nome · Email aziendale · Fatturato annuo (ci serve per prepararci) [select: fino a 2 M€ / 2–10 M€ / 10–30 M€ / oltre]
- Bottone: [Scegli l'orario]
- Micro-copy: Ricevi subito conferma e link. Il giorno prima ti scrivo due domande per preparare la call.
- Riga di capacità (solo se vera): Prossimo inizio progetto: [mese]. Posti disponibili: [N].
- Thank-you: Fatto, ci vediamo [giorno] alle [ora]. Il link è nella tua email. Se vuoi arrivare preparato, tieni a portata di mano gli ultimi 3 preventivi chiusi.

**12 · Footer**
- Commessa Chiara di Elena Martini · Via [indirizzo], [città] · P.IVA [numero]
- [email] · [telefono] · Rispondo entro un giorno lavorativo
- Privacy · Cookie
