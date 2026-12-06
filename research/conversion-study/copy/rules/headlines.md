# Headline, pre-headline e sub-headline

Regole operative per scrivere la headline del hero, l'eyebrow sopra di essa, la sub sotto, le headline di sezione,
di prezzo e di chiusura. La teoria è già nelle schede CP (consapevolezza CP-002…CP-006, sofisticazione CP-007…CP-011,
classi di headline CP-016…CP-026, CP-045, CP-078, CP-086, CP-090, CP-091, CP-095) e nella regola di design ATF-002
(blocco value proposition): qui non si ripete, si citano gli ID. Questo file dice quante parole, in che ordine,
con quali formule e cosa dicono davvero i test. Tutti i template marcati `esempio nostro` sono scritti da noi; le
headline reali hanno la fonte; le H1 dei siti sono state lette il 15/11/2026 e possono cambiare.

Una premessa che regge tutto il file: i due studi più grandi sui test di headline (Upworthy, Chartbeat) trovano che
le caratteristiche linguistiche predicono il vincitore di un A/B test solo poco sopra il caso. Le regole qui sotto
alzano la media, non garantiscono il vincitore: la headline si testa (HL-041).

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Lettori della headline rispetto al body copy (stampa) | "five times as many" | Ogilvy 1983, *Ogilvy on Advertising*, cap. 7 ([archive.org](https://archive.org/details/ogilvy-david-ogilvy-on-advertising-2013-1985-knopf-doubleday-publishing-group-vi)) |
| Ad con news nella headline: ricordo | +22% di persone | Ogilvy 1983, cap. 7 (stesso link) |
| Headline tra virgolette: ricordo | +28% in media | Ogilvy 1983, cap. 7 (stesso link) |
| Headline "cieche" (non dicono prodotto né beneficio) | circa 20% sotto la media nel ricordo | Ogilvy 1983, cap. 7 (stesso link) |
| "Car Owners!" aggiunto alla headline | +20% di risposte (split-run) | Caples, *Tested Advertising Methods*, 5ª ed., cap. 18 "Seventeen Ways to Test Your Advertising", p. 263 ([archive.org](https://archive.org/details/tested-advertising-methods)) |
| Stesso annuncio con appello diverso | fino a 19½ volte le vendite | Caples, cap. 1 (stesso link) |
| Headline che passa da titolo a "cosa puoi fare qui" | +816% conversioni | [MarketingExperiments 2012](https://marketingexperiments.com/copywriting/common-headline-errors) |
| Headline-domanda vuota sostituita da headline di valore | +103% | [MarketingExperiments 2012](https://marketingexperiments.com/copywriting/common-headline-errors) |
| Aggiunta di una sub-headline | +88% | [MarketingExperiments 2012](https://marketingexperiments.com/copywriting/common-headline-errors) |
| Valore spostato dal centro all'inizio della headline | +16% | [MarketingExperiments 2012](https://marketingexperiments.com/copywriting/common-headline-errors) |
| Headline resa visivamente dominante | +58% conversioni | [MarketingExperiments 2015](https://marketingexperiments.com/copywriting/copywriting-see-immediate-lifts-by-applying-these-5-principles-to-your-headlines) |
| Parola "supplement" aggiunta alla headline (Movexa) | +89,97% acquisti, significatività 98% | [Wingify/VWO](https://wingify.com/success-stories/movexa/) |
| Headline "30-day Free Trial" invece di "Start a Highrise Account" | +30% conversione | [37signals 2009](https://signalvnoise.com/posts/1525-writing-decisions-headline-tests-on-the-highrise-signup-page) |
| Headline presa da una recensione Amazon (Beachway) | >400% clic sul bottone, >20% form inviati | [Copyhackers 2014](https://copyhackers.com/2014/10/amazon-review-mining/) |
| Verbo della query inserito nella headline (DTR, Campaign Monitor) | +31,4% conversioni a trial | [Unbounce 2018](https://unbounce.com/landing-page-examples/built-using-unbounce/dynamic-text-a-b-test/) |
| Ogni parola negativa in più (Upworthy, 105.000 varianti) | +2,3% CTR per headline di lunghezza media | Robertson et al. 2023, [DOI](https://doi.org/10.1038/s41562-023-01538-4) |
| Negatività su 150.000 test in 398 piattaforme | nessun effetto medio, forte eterogeneità | Banerjee & Urminsky 2025 (preprint), [DOI](https://doi.org/10.31219/osf.io/fxp7g_v1) |
| Numerale in cifre nella headline | +3,6% clic (Washington Post), +5,2% (Upworthy) | Peters et al. 2026, *Scientific Reports*, [DOI](https://doi.org/10.1038/s41598-026-77133-0) |
| Accuratezza nel prevedere il vincitore di una coppia di headline dalle sole parole | 54% (massimo 58,3%) su 24.333 coppie | Gligorić et al. 2023, [PLOS ONE](https://doi.org/10.1371/journal.pone.0281682) |
| Archivio Upworthy | 32.487 esperimenti, 538.272.878 assegnazioni, 2013–2015 | Matias et al. 2021, [DOI](https://doi.org/10.1038/s41597-021-00934-7) |
| Curiosity gap vs concretezza (8.977 esperimenti) | relazione a U rovesciata | Aubin Le Quéré & Matias 2025, [DOI](https://doi.org/10.1038/s41598-024-81575-9) |
| Limite headline Google Ads RSA | 30 caratteri (descrizione 90) | [Google Ads Help](https://support.google.com/google-ads/answer/7684791?hl=en) |
| Parte di link e headline letta in una lista | circa 2 parole (11 caratteri) | [NN/g 2009](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/) |
| Espansione EN → lingue europee, stringhe di 11–20 caratteri | 180–200% (IBM, riportato da W3C) | [W3C i18n](https://www.w3.org/International/articles/article-text-size) |

## Fondamenti: cosa deve fare ogni headline

### HL-001 · La headline dice cosa ottieni, in chiaro

- **Regola.** La headline del hero nomina il risultato o il beneficio che il visitatore ottiene (verbo + oggetto
  concreto), comprensibile senza leggere altro. Se una persona del target, dopo 5 secondi, non sa ripetere "cosa
  ottengo qui", la headline è da riscrivere (criterio ATF-014). Niente slogan, giochi di parole, frasi da titolo
  di capitolo.
- **Perché funziona.** Caples (cap. 2): le headline migliori fanno leva sull'interesse personale (CP-017); Ogilvy: le
  headline "cieche" sono circa 20% sotto la media nel ricordo e i doppi sensi sono "counter-productive". Il test
  MECLABS su un panel a pagamento ha messo in fila 10 headline: ha vinto "Get Paid to Take Free Surveys", hanno
  perso "Set Up Your FREE Account Today and Start Earning Money" e "Join the [Company Name] Community and Have Your
  Opinions Count", che non dicevano che si trattava di sondaggi. Principio dichiarato: *clear, not clever*.
- **Come si scrive.** (1) Scrivi il risultato in una frase da cliente ("Mi pagano per fare sondaggi"). (2) Togli
  tutto ciò che descrive te e non lui. (3) Metti il verbo del cliente ("ottieni", "ricevi", "smetti di") prima del
  verbo del venditore ("iscriviti", "unisciti"). (4) Verifica che la frase regga fuori contesto (NN/g:
  "Make sure the headline works out of context").
- **Template.** `esempio nostro`
  - "[Risultato] senza [costo/fatica principale]"
  - "Ricevi [oggetto concreto] in [tempo]"
  - "[Categoria] che [risultato misurabile] per [chi]"
  - "Smetti di [dolore] e [risultato]"
  - "Ti paghiamo per [azione facile]"
- **Esempi reali.** "Get Paid to Take Free Surveys" (vincitrice, [MarketingExperiments 2015](https://marketingexperiments.com/copywriting/copywriting-see-immediate-lifts-by-applying-these-5-principles-to-your-headlines)).
  Stripe Italia: "L'infrastruttura finanziaria per aumentare i tuoi ricavi" (H1 di [stripe.com](https://stripe.com), 15/11/2026).
- **In italiano.** "Ottieni" suona da modulo; meglio verbi concreti ("ricevi", "incassi", "risparmi", "prenoti").
  Evita l'infinito da manuale ("Gestire le fatture") come headline: è un titolo, non una promessa.
- **Evidenza.** PRACTITIONER (MECLABS, test con 10 headline; principi ricavati da "more than 15 years of testing")
  + CONVENZIONE (Caples, Ogilvy). Il dato -20% di Ogilvy viene da ricerche di ricordo su stampa, non dal web.
- **Errori comuni.** Headline che parla dell'azienda ("Da 30 anni al vostro fianco"); headline che chiede lavoro
  ("Crea il tuo account"); metafora che richiede un secondo di decodifica.
- **Collegamenti.** CP-015, CP-016, CP-017, CP-090, CP-095, ATF-002, ATF-014, `hero`.
- **Fonti.** MarketingExperiments 2015; Ogilvy 1983 cap. 7; Caples cap. 2; [NN/g *Headings Are Pick-Up Lines*](https://www.nngroup.com/articles/headings-pickup-lines/).

### HL-002 · Il valore nelle prime due parole

- **Regola.** Le prime 2–3 parole (circa 11–20 caratteri) contengono la parola che porta il valore: il risultato,
  il numero, il nome della categoria o del pubblico. Nomi dell'azienda, "Benvenuto", "Scopri", "Il nostro" non
  stanno in apertura.
- **Perché funziona.** NN/g: in liste e headline si leggono in media circa 2 parole (11 caratteri), di più solo se
  le parole iniziali sono brevi. MarketingExperiments: una headline che apriva con il valore per il cliente invece
  che con l'azienda ha portato il 16% di conversioni in più; "most customers won't read through five to eight words
  to find out what's in it for them" (test del panel, 2015). Caples consiglia di mettere la frase significativa
  all'inizio e di ingrandirla.
- **Come si scrive.** Scrivi la headline, poi tagliala dopo 2 parole e chiediti se resta un'idea. Se no, sposta in
  testa la parola-valore e lascia in coda il complemento ("in 10 minuti", "per commercialisti").
- **Template.** `esempio nostro`
  - "Fatture inviate in 30 secondi, anche dal telefono"
  - "Zero code alla cassa: [prodotto] per [settore]"
  - "−30% sulla bolletta del gas: [meccanismo]"
  - "Commercialisti, [risultato]"
- **Esempi reali.** Caples: "YOU CAN LAUGH AT MONEY WORRIES / if you follow this simple financial plan"; "BREAK UP
  A COLD / this quick way" (versioni con le parole importanti in testa e in corpo grande, cap. 14, p. 202–203).
- **In italiano.** L'italiano tende a mettere il soggetto o l'articolo prima ("Il software che…"): sposta il
  valore in testa con la frase nominale ("Fatture in 30 secondi") o con il vocativo ("Commercialisti, …").
- **Evidenza.** PRACTITIONER (MECLABS +16%, singolo test) + FORTE sul comportamento di scansione (NN/g,
  80 partecipanti, 20 link).
- **Errori comuni.** "Benvenuto su…"; "[Nome azienda]: …"; risultato nascosto in coda dopo una subordinata.
- **Collegamenti.** CP-068, CP-095, ATF-004, ATF-005, `hero`.
- **Fonti.** [NN/g 2009](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/);
  [MarketingExperiments 2012](https://marketingexperiments.com/copywriting/common-headline-errors); Caples cap. 14.

### HL-003 · Lunghezza: parole, caratteri, righe su mobile

- **Regola.** Hero di landing: 6–12 parole in italiano (40–80 caratteri), che su mobile a 32–40 px stanno in
  2–4 righe. Se il messaggio richiede più parole, va bene una headline lunga purché dica qualcosa (Caples) e la
  parte chiave stia in testa (HL-002). Eyebrow 2–8 parole; sub 12–30 parole; headline di sezione 3–10 parole.
  Headline di annuncio Google: massimo 30 caratteri.
- **Perché funziona.** Non esiste una lunghezza ottimale universale. Ogilvy riporta che per Starch le headline oltre
  10 parole hanno meno lettura, ma che in uno studio sul retail quelle di 10 parole vendevano di più, e conclude:
  "if you need a long headline, go ahead". Caples (prefazione di Ogilvy): "Long headlines that say something are
  more effective than short headlines that say nothing". Nell'archivio Upworthy la lunghezza è associata
  positivamente al successo (Gligorić et al. 2023, β = 0,07). Il vincolo reale è lo spazio: ATF-001 fissa il budget
  della prima schermata, la headline non deve spingere la CTA sotto la fold.
- **Come si scrive.** Scrivi la versione completa, poi una corta (≤ 8 parole) e una lunga (15–20 parole) e testale
  (HL-041). Su mobile controlla dove va a capo: ogni riga dovrebbe chiudersi su una parola piena, non su
  "di", "e", "per". Per tagliare: via aggettivi e avverbi (CP-095), via "che ti permette di".
- **Template.** `esempio nostro`
  - Corta (5–8 parole): "Fatture elettroniche in 30 secondi"
  - Media (9–12): "Fatture elettroniche in 30 secondi, con il commercialista già collegato"
  - Lunga (15–20): "Mandi la fattura dal telefono in 30 secondi e il tuo commercialista la vede già registrata"
- **Esempi reali.** "At 60 miles an hour the loudest noise in this new Rolls-Royce comes from the electric clock"
  (18 parole, Ogilvy 1983, esempio nelle prime pagine del libro). "Lemon" (1 parola, Volkswagen, citato da Ogilvy come eccezione).
- **In italiano.** Conta un 15–30% di parole e caratteri in più rispetto all'inglese; le stringhe brevi si
  allungano di più (IBM via W3C: 180–200% per 11–20 caratteri). Una headline inglese di 6 parole diventa spesso 8–9
  parole italiane: progetta il hero sulla versione italiana, non sulla traduzione.
- **Evidenza.** CONVENZIONE per i range (nostra sintesi operativa, non un dato misurato). FORTE ma limitato al news
  per l'associazione positiva con la lunghezza (Gligorić et al. 2023). Il limite Google 30 caratteri è un vincolo
  tecnico.
- **Errori comuni.** Adottare "6 parole" o "65 caratteri" come regola (vedi HL-043); headline lunga composta tutta
  nello stesso corpo, "flat" (Caples); headline che a capo lascia sola la preposizione.
- **Collegamenti.** CP-016, CP-095, ATF-001, ATF-002, HL-002, HL-043, `hero`.
- **Fonti.** Ogilvy 1983 cap. 7; Caples cap. 4 e cap. 14; [Gligorić et al. 2023](https://doi.org/10.1371/journal.pone.0281682);
  [Google Ads Help](https://support.google.com/google-ads/answer/7684791?hl=en); [W3C](https://www.w3.org/International/articles/article-text-size).

### HL-004 · Nomina la cosa: categoria nella headline o nell'eyebrow

- **Regola.** Entro headline o eyebrow deve comparire il nome comune della categoria ("integratore", "software di
  fatturazione", "corso", "dentista a Bergamo"). Se il nome del prodotto è inventato, la categoria va accanto.
- **Perché funziona.** Movexa ha aggiunto la sola parola "supplement" alla headline: +89,97% di acquisti con
  significatività del 98% (VWO), perché il visitatore capiva subito cos'era. MarketingExperiments: una headline che
  "sounds like a title" sostituita da una headline che diceva cosa si poteva fare sulla pagina ha dato +816%.
  April Dunford (CP-092) mette la categoria come contesto che fa capire tutto il resto.
- **Come si scrive.** Chiediti: "Cos'è, in due parole, per chi non mi conosce?". Mettilo nell'eyebrow se la
  headline è occupata dal beneficio, oppure come complemento nella headline ("… con il gestionale per palestre").
- **Template.** `esempio nostro`
  - Eyebrow: "Software di fatturazione per forfettari" / Headline: "[beneficio]"
  - "[Nome prodotto], l'integratore per [problema], [differenza]"
  - "Il [categoria] che [beneficio unico]"
- **Esempi reali.** Fatture in Cloud: "Il software di fatturazione elettronica semplice ora, potente quando cresci"
  (H1 di [fattureincloud.it](https://www.fattureincloud.it), 15/11/2026). Wynter: "Market research for B2B tech
  marketers" ([wynter.com](https://www.wynter.com), 15/11/2026).
- **In italiano.** La categoria in italiano esiste quasi sempre: "gestionale", "piattaforma", "app" vanno bene se il
  pubblico le usa. Non lasciare la categoria in inglese per un pubblico non tecnico ("CRM" per un idraulico).
- **Evidenza.** PRACTITIONER (due test singoli, VWO e MECLABS) + CONVENZIONE (Dunford).
- **Errori comuni.** Brand name inventato senza categoria ("Zyntra. Il futuro è adesso."); categoria solo nel footer.
- **Collegamenti.** CP-015, CP-092, CP-093, ATF-002, HL-009, `hero`.
- **Fonti.** [Wingify/VWO Movexa](https://wingify.com/success-stories/movexa/); [MarketingExperiments 2012](https://marketingexperiments.com/copywriting/common-headline-errors).

### HL-005 · Numeri in cifre, specifici e credibili

- **Regola.** Se hai un numero vero (tempo, risparmio, quantità, prezzo), mettilo in cifre nella headline o nella
  sub: "3", non "tre"; "−32%", non "molto meno". Numeri tondi solo se sono davvero tondi; i numeri precisi ("4,7")
  suonano misurati.
- **Perché funziona.** Peters et al. 2026: la presenza di almeno un numerale ("3") nei test di headline aumentava i
  clic del 3,6% al Washington Post e del 5,2% su Upworthy; in un esperimento preregistrato (n = 765) le headline con
  numerale battevano sia le etichette verbali ("several") sia i numeri scritti in lettere ("three"). Ogilvy:
  "Specifics work better than generalities" (headline Sears: profitto "less than 5%"). CP-021 e CP-026 coprono la
  teoria.
- **Come si scrive.** Scegli il numero che misura il risultato del cliente, non lo sforzo tuo ("12 anni di
  esperienza" è debole). Se il numero è grande, preferisci l'unità che lo rende concreto ("2 ore a settimana" invece
  di "100 ore l'anno", o viceversa se il grande colpisce di più). Fonte del numero in sub o nota.
- **Template.** `esempio nostro`
  - "[N] [unità] in meno di [costo], in [tempo]"
  - "Da [prima] a [dopo] in [N] giorni"
  - "[N] clienti su [M] rinnovano: [motivo]"
  - "[N] errori che [conseguenza]" (vedi HL-031)
- **Esempi reali.** Ogilvy, Sears: "(their profit is less than 5%)" (cap. 7). Acquisition.com: 4 contatori ATF
  (dettaglio in ATF-002).
- **In italiano.** Separatore decimale con virgola ("4,7"), migliaia con punto ("1.200"); "%" attaccato al numero
  ("30%"); il segno meno tipografico "−30%". "Oltre" e "fino a" vanno bene, ma "fino a" senza numero medio sembra
  una promessa da volantino.
- **Evidenza.** FORTE (Peters et al. 2026: dati di campo su due editori + esperimento preregistrato; effetto
  piccolo, nel news). CONVENZIONE per la specificità (Ogilvy, Caples).
- **Errori comuni.** Numeri inventati o non spiegabili; numeri in lettere per "eleganza"; tre numeri nella stessa
  headline.
- **Collegamenti.** CP-021, CP-026, EM-036, HL-031, HL-044, `stat-counter`.
- **Fonti.** [Peters et al. 2026](https://doi.org/10.1038/s41598-026-77133-0) (abstract verificato via OpenAlex);
  Ogilvy 1983 cap. 7.

### HL-006 · Chiama il lettore per nome di gruppo

- **Regola.** Quando il pubblico è una nicchia definita, nominala nella headline o nell'eyebrow: mestiere, situazione,
  città, problema ("Per chi ha la partita IVA forfettaria", "Proprietari di casa a Torino"). Una sola etichetta.
- **Perché funziona.** Caples, split-run: "Save one gallon of gas in every ten" contro "Car Owners! Save one gallon
  of gas in every ten": la seconda ha avuto il 20% di risposte in più. Ogilvy: per prodotti comprati da pochi metti
  una parola che li "flag down" ("asthma, bedwetters, women over thirty-five"). L'auto-referenza aumenta
  l'attenzione (PE-008, PE-013).
- **Come si scrive.** Usa l'etichetta con cui la persona si definisce, non quella del tuo CRM ("chi ha appena aperto
  la partita IVA", non "start-up individuali"). Vocativo in apertura o "per [chi]" in coda.
- **Template.** `esempio nostro`
  - "[Gruppo], [beneficio]."
  - "Per [gruppo] che [situazione]: [beneficio]"
  - "Hai [situazione]? [beneficio]"
  - Eyebrow: "Solo per [gruppo]"
- **Esempi reali.** "Car Owners! Save one gallon of gas in every ten" (Caples p. 263). Caples, formula "To men and
  women who want to QUIT WORK some day" (cap. 11).
- **In italiano.** Il vocativo con punto esclamativo ("Automobilisti!") oggi suona da réclame: usa la virgola o
  "per". Attenzione al genere: "per commercialisti e commercialiste" è lungo; scegli forme neutre ("per chi fa il
  commercialista", "studi di commercialisti").
- **Evidenza.** PRACTITIONER (un test split-run storico, stampa) + CONVENZIONE.
- **Errori comuni.** Tre pubblici nella stessa headline ("Per freelance, PMI e grandi aziende"); etichetta che il
  pubblico non usa per sé.
- **Collegamenti.** CP-079, PE-008, PE-013, PE-017, HL-009, `fit-qualifier`.
- **Fonti.** Caples, *Tested Advertising Methods*, p. 263 e cap. 14 ([archive.org](https://archive.org/details/tested-advertising-methods)); Ogilvy 1983 cap. 7.

### HL-007 · Il nome del marchio: dove serve e dove no

- **Regola.** Sulla landing il marchio è già nel logo: la headline non deve contenerlo, salvo che il marchio sia la
  prova (notorietà) o il nome descriva il metodo (CP-086). Negli annunci, nei titoli SEO e nelle anteprime social,
  dove la headline viaggia da sola, il marchio va nella headline o nel title.
- **Perché funziona.** Ogilvy consiglia il nome del marchio nella headline perché "80 per cent of readers (who don't
  read your body copy) will never know what product you are advertising": vale per l'annuncio stampa letto senza
  contesto. Sulla pagina il contesto c'è; lo spazio delle prime parole è più prezioso per il valore (HL-002).
- **Come si scrive.** Landing: marchio nel logo e, se serve, nell'eyebrow. Ads/SEO: "[Beneficio] | [Marchio]" nel
  title; nella creatività, marchio in coda alla headline o nel nome visualizzato.
- **Template.** `esempio nostro`
  - Title: "[Beneficio in 4–6 parole] | [Marchio]"
  - Landing: Eyebrow "[Marchio] per [gruppo]" / Headline "[beneficio]"
  - Marchio come prova: "Fai come [testimonial], scegli [Marchio]"
- **Esempi reali.** Prima Assicurazioni: "Fai come José, scegli Prima Assicurazioni" (H1 di [prima.it](https://www.prima.it),
  15/11/2026): marchio in headline perché la campagna vive di notorietà del testimonial.
- **In italiano.** Nei title italiani il separatore più usato è "|" o "–"; evita i due punti dopo il marchio
  ("Marchio: il software…") che spostano il valore in coda.
- **Evidenza.** CONVENZIONE (Ogilvy per la stampa; prassi SEO per il title).
- **Errori comuni.** H1 = nome dell'azienda; headline che inizia con il marchio e finisce sul beneficio.
- **Collegamenti.** CP-086, HL-002, HL-030, `hero`, `announcement-bar`.
- **Fonti.** Ogilvy 1983 cap. 7.

### HL-008 · Scrivi molte headline, scegli con un criterio

- **Regola.** Per ogni pagina scrivi almeno 20 headline in 4–5 angoli diversi (risultato, problema, meccanismo,
  prova, identità), dai a ciascuna un punteggio 4U (CP-019) e uno di chiarezza (test dei 5 secondi), e porta in test
  le due migliori di angoli diversi.
- **Perché funziona.** Gli effetti grandi nei test vengono dall'angolo (l'appello), non dalle parole: Caples ha visto
  un annuncio vendere 19½ volte un altro "for the same product" e attribuisce la differenza all'appello; Hopkins
  testava "nearly two thousand headlines used on a single product" (CP-016). Le differenze di parola, a parità di
  angolo, valgono pochi punti (Gligorić et al. 2023).
- **Come si scrive.** (1) Raccogli le frasi dei clienti (CP-030, CP-031, file RS). (2) 4–5 headline per angolo.
  (3) Taglia quelle che un concorrente potrebbe firmare (CP-091). (4) Punteggio 1–4 su utile, specifico, unico,
  urgente. (5) Test dei 5 secondi su 5 persone. (6) Due finaliste di angolo diverso in A/B.
- **Template.** `esempio nostro` (stesso prodotto, cinque angoli)
  - Risultato: "Chiudi il mese contabile in 2 ore"
  - Problema: "Ancora tre giorni a rincorrere fatture?"
  - Meccanismo: "Le fatture si registrano da sole appena arrivano allo SDI"
  - Prova: "1.200 studi chiudono il mese così"
  - Identità: "Per chi vuole fare il commercialista, non il data entry"
- **Esempi reali.** Caples, cap. 1: "I have seen one advertisement actually sell… 19-1/2 times as much merchandise as
  another ad for the same product… one used the right appeal and the other used the wrong appeal".
- **In italiano.** Scrivi gli angoli direttamente in italiano partendo dalle parole dei clienti italiani: tradurre
  20 headline americane produce 20 calchi.
- **Evidenza.** CONVENZIONE (processo) + PRACTITIONER (Caples, Hopkins: test storici a risposta tracciata).
- **Errori comuni.** Testare varianti dello stesso angolo ("Scopri" vs "Prova"); scegliere la headline in riunione.
- **Collegamenti.** CP-016, CP-019, CP-030, CP-091, HL-041, ATF-014.
- **Fonti.** Caples cap. 1 ([archive.org](https://archive.org/details/tested-advertising-methods)); Hopkins 1923 via CP-016;
  [Gligorić et al. 2023](https://doi.org/10.1371/journal.pone.0281682).

## Eyebrow, sub-headline e headline di sezione

### HL-009 · Eyebrow: 2–8 parole che qualificano, non che decorano

- **Regola.** L'eyebrow (pre-headline) sta sopra la headline, in corpo piccolo (13–16 px, maiuscoletto o grassetto),
  2–8 parole. Fa una sola di queste cose: nomina la categoria (HL-004), chiama il pubblico (HL-006), annuncia una
  novità datata, mette una prova breve vera ("4,8 su 1.320 recensioni"), segnala la scadenza (US-002). Mai uno slogan,
  mai la ripetizione della headline.
- **Perché funziona.** Caples elenca la "pre-headline" tra le formule e Ogilvy mostra che una parola-filtro ferma il
  pubblico giusto (CP-078). Libera la headline: categoria e pubblico salgono nell'eyebrow e la headline può dedicare
  le prime parole al beneficio. Non esiste un test isolato sull'eyebrow (CP-078): la regola è di struttura.
- **Come si scrive.** Decidi la funzione (una), scrivi 3 varianti, controlla che letta da sola dia un'informazione.
  Se la headline funziona già senza, togli l'eyebrow: non è obbligatorio.
- **Template.** `esempio nostro`
  - Categoria: "Software di fatturazione per forfettari"
  - Pubblico: "Per studi dentistici con 2–10 poltrone"
  - Novità: "Nuovo · da marzo 2027 anche su iPhone"
  - Prova: "★ 4,8 · 1.320 recensioni verificate"
  - Scadenza: "Iscrizioni aperte fino al 30 novembre"
  - Qualifica DR: "Attenzione: solo se hai già un e-commerce che fattura"
- **Esempi reali.** Acquisition.com usa "FREE ADVANCED TRAINING" come H1 di qualifica sopra la promessa
  ([acquisition.com](https://www.acquisition.com), 15/11/2026). Dental Pro: "Implant Days" come etichetta di
  campagna ([dentalpro.it](https://www.dentalpro.it), 15/11/2026).
- **In italiano.** Il maiuscolo integrale va bene solo sotto le 5 parole; con più parole usa il maiuscoletto o il
  normale. Evita gli anglicismi da landing ("NEW", "LIMITED"): "Novità", "Posti limitati".
- **Evidenza.** CONVENZIONE (CP-078; nessun test isolato noto).
- **Errori comuni.** Eyebrow decorativo ("Benvenuto nel futuro"); eyebrow e headline che dicono la stessa cosa;
  eyebrow come H1 nel codice quando la vera promessa è sotto (penalizza SEO e lettori di schermo).
- **Collegamenti.** CP-078, HL-004, HL-006, US-002, ATF-002, `hero`, `announcement-bar`, `badge`.
- **Fonti.** Caples cap. 5; Ogilvy 1983 cap. 7; CP-078.

### HL-010 · La sub-headline: come, per chi, perché crederci

- **Regola.** Sotto ogni headline di hero c'è una sub di 12–30 parole (1–2 frasi, 60–180 caratteri) che aggiunge
  ciò che la headline non dice: il come (meccanismo o funzionamento), il per chi, la prova o l'obiezione principale.
  Non ripete la promessa con altre parole.
- **Perché funziona.** MarketingExperiments: su JumpBox, aggiungere una sub-headline ha aumentato la conversione
  dell'88% rispetto alla versione senza; la sub fa da ponte verso il passo successivo e dà "an additional avenue to
  communicate value". Highrise: la combinazione vincente (+30%) teneva la stessa headline di altre varianti e
  cambiava la sub (velocità di iscrizione "less than 60 seconds"). ATF-002 colloca la sub al secondo posto
  dell'ordine di lettura.
- **Come si scrive.** Leggi la headline e scrivi la domanda che il lettore farebbe subito dopo ("sì, ma come?",
  "funziona per me?", "quanto costa di fatica?"). La sub risponde a quella domanda. Ordine tipico: cosa è → cosa fa
  → per chi → prova/obiezione.
- **Template.** `esempio nostro`
  - Come: "[Prodotto] [fa X] appena [evento], così [risultato] senza [fatica]."
  - Per chi: "Pensato per [gruppo] che [situazione]. [Prova breve]."
  - Obiezione: "Funziona anche se [obiezione principale]: [ragione in 6–10 parole]."
  - Prova: "Lo usano [N] [gruppo]; in media [risultato] nei primi [tempo]."
  - Meccanismo: "Il [nome metodo] lavora su [causa nascosta], non sui sintomi."
- **Esempi reali.** Stripe Italia: H1 "L'infrastruttura finanziaria per aumentare i tuoi ricavi" + sub "Accetta
  pagamenti, offri servizi finanziari e implementa modelli di ricavi personalizzati, dalla prima transazione alla
  miliardesima." ([stripe.com](https://stripe.com), 15/11/2026): la sub elenca il come. Highrise 2009: headline
  "30-day Free Trial on all accounts" + sub su iscrizione in meno di 60 secondi ([37signals](https://signalvnoise.com/posts/1525-writing-decisions-headline-tests-on-the-highrise-signup-page)).
- **In italiano.** Due frasi brevi battono una con tre subordinate. "Che ti permette di" e "in grado di" sono le
  zeppe più comuni: sostituiscile con il verbo ("ti fa", "registra").
- **Evidenza.** PRACTITIONER (MECLABS +88%, singolo test; Highrise +30%, combinazione headline+sub, 4.000 page view,
  senza test di significatività dichiarato).
- **Errori comuni.** Sub che è un paragrafo di 50 parole; sub che ripete la headline; sub fatta di aggettivi
  ("semplice, veloce e sicura").
- **Collegamenti.** CP-013, CP-015, CP-074, ATF-002, HL-001, HL-011, `hero`, `benefit-strip`.
- **Fonti.** [MarketingExperiments 2012](https://marketingexperiments.com/copywriting/common-headline-errors);
  [37signals 2009](https://signalvnoise.com/posts/1525-writing-decisions-headline-tests-on-the-highrise-signup-page).

### HL-011 · Divisione dei compiti tra eyebrow, headline e sub

- **Regola.** Le tre righe del hero si dividono il lavoro e non si sovrappongono: eyebrow = chi/cosa/quando; headline =
  promessa (risultato); sub = come/prova. Letti in fila, formano una frase di 25–45 parole che risponde alle quattro
  domande del test dei 5 secondi (cosa fa, per chi, cosa lo rende diverso, prossimo passo) insieme alla CTA.
- **Perché funziona.** È la versione copy del blocco value proposition di ATF-002 e di CP-015. Ogni ripetizione
  consuma il budget di parole lette (NN/g: sulla pagina media si legge al massimo il 28% delle parole, più probabile
  il 20%).
- **Come si scrive.** Scrivi una tabellina con quattro righe (cosa/per chi/diverso/azione) e assegna ogni risposta a
  una sola riga del hero. Se una risposta manca, va nei 2–3 bullet sotto la sub (ATF-002) o nel micro-copy della CTA
  (CTA-010).
- **Template.** `esempio nostro`
  - Eyebrow: "Gestionale per palestre e box CrossFit"
  - Headline: "Rinnovi automatici, zero rincorse ai pagamenti"
  - Sub: "Gli abbonamenti si rinnovano da soli con addebito SEPA e l'app avvisa il socio prima della scadenza. Attivo
    in 2 giorni, ti importiamo noi i soci."
  - CTA: "Prova 30 giorni" · micro-copy: "Senza carta di credito"
- **Esempi reali.** Fatture in Cloud: H1 con categoria e promessa ("Il software di fatturazione elettronica semplice
  ora, potente quando cresci") ([fattureincloud.it](https://www.fattureincloud.it), 15/11/2026).
- **In italiano.** Le tre righe insieme diventano facilmente 60+ parole in italiano: taglia prima la sub, poi
  l'eyebrow, per ultima la headline.
- **Evidenza.** CONVENZIONE (sintesi di ATF-002, CXL, Unbounce) + FORTE sul poco testo letto
  ([NN/g 2008](https://www.nngroup.com/articles/how-little-do-users-read/), da Weinreich et al. 2008, 25 utenti
  monitorati in modo naturalistico).
- **Errori comuni.** Tre righe che dicono "semplice" in tre modi; categoria dispersa nel paragrafo sotto.
- **Collegamenti.** CP-015, ATF-002, ATF-014, CTA-010, HL-009, HL-010, `hero`.
- **Fonti.** [NN/g *How Little Do Users Read?*](https://www.nngroup.com/articles/how-little-do-users-read/); ATF-002.

### HL-012 · Headline di sezione: ogni H2 è un beneficio leggibile da solo

- **Regola.** Ogni H2/H3 della pagina è una frase che porta un beneficio o una tesi (4–10 parole), non un'etichetta
  ("Funzionalità", "Chi siamo", "Testimonianze"). Chi legge solo le headline di sezione in fila deve ricevere
  l'argomento di vendita completo, nell'ordine della pagina.
- **Perché funziona.** Caples: i sottotitoli "tell your story in brief form to glancers"; Ogilvy: i cross-head
  vanno scritti perché "skimmers get the main points" (CP-068). NN/g: il 79% degli utenti test scansionava (CP-065,
  CP-068). Una sezione con etichetta generica perde il lettore che scansiona proprio dove dovrebbe trattenerlo.
- **Come si scrive.** (1) Scrivi la scaletta della pagina come elenco di tesi. (2) Ogni tesi diventa la H2 della sua
  sezione. (3) Leggi solo le H2 in fila: devono fare un mini-argomento (problema → meccanismo → prova → offerta →
  rischio → azione). (4) Etichette funzionali ("Prezzi", "FAQ") solo nella navigazione e negli anchor.
- **Template.** `esempio nostro`
  - Problema: "Perché le fatture arrivano sempre tardi"
  - Meccanismo: "Le registra lo SDI, non tu"
  - Prova: "Cosa è cambiato per 3 studi in un mese"
  - Offerta: "Tutto compreso a 19 € al mese"
  - Rischio: "Se non ti trovi, ti ridiamo i soldi entro 30 giorni"
  - FAQ: "Le domande che ci fanno prima di provare"
- **Esempi reali.** Caples cap. 14 (formattazione delle headline lunghe: evidenziare le parole che "convey a complete
  message in themselves").
- **In italiano.** Evita le H2 a domanda retorica in serie ("Perché scegliere noi?", "Come funziona?"): leggono come
  un modulo. Una domanda ogni 4–5 H2 al massimo.
- **Evidenza.** CONVENZIONE (Caples, Ogilvy) + FORTE sul comportamento di scansione (NN/g, CP-068).
- **Errori comuni.** H2 di una parola; H2 identiche alla voce di menu; H2 che sono slogan ("La differenza è nei
  dettagli").
- **Collegamenti.** CP-046, CP-068, VH-020, HL-002, `benefit-strip`, `comparison`, `objection-faq`.
- **Fonti.** Caples (via CP-068); Ogilvy (via CP-068); [NN/g How Users Read](https://www.nngroup.com/articles/how-users-read-on-the-web/).

### HL-013 · Headline lunghe: evidenzia le parole che reggono da sole

- **Regola.** Se la headline supera le 12 parole, dividila visivamente: una parte principale (3–7 parole) in corpo
  grande che da sola dice il messaggio, e un completamento in corpo minore. Le parole evidenziate devono avere senso
  da sole; mai evidenziare "Perché", "Ecco come", "Scopri".
- **Perché funziona.** Caples: una headline lunga tutta nello stesso corpo dà "a gray tone across the page. It is
  flat"; meglio "play up one or more important words", purché "the featured words convey a complete message in
  themselves". Esempi: "WHO ELSE WANTS / A WHITER WASH / with no hard work". È anche la soluzione mobile per headline
  da 15+ parole.
- **Come si scrive.** Trova il nucleo (risultato + oggetto); spostalo in testa (HL-002); il resto va in una riga
  sotto, peso normale, corpo circa la metà o i due terzi della parte grande. In HTML resta un unico H1 (con `<span>` per lo stile).
- **Template.** `esempio nostro`
  - "SMETTI DI RINCORRERE I CLIENTI / per farti pagare: le fatture si sollecitano da sole"
  - "LA CENA PRONTA IN 20 MINUTI / anche il martedì sera, con ricette da 6 ingredienti"
- **Esempi reali.** Caples cap. 14, p. 202–203: "YOU CAN LAUGH AT MONEY WORRIES / if you follow this simple
  financial plan"; "THOUSANDS NOW PLAY / who never thought they could".
- **In italiano.** Le headline italiane sono più lunghe (HL-003): questa divisione è spesso l'unico modo per tenere
  il hero mobile entro 4 righe senza tagliare il senso.
- **Evidenza.** CONVENZIONE (Caples, dottrina di impaginazione; nessun test numerico riportato).
- **Errori comuni.** Evidenziare la parola sbagliata ("PERCHÉ la maggior parte…"); due H1 separati nel codice.
- **Collegamenti.** CP-016, HL-002, HL-003, VH-007, ATF-001, `hero`.
- **Fonti.** Caples, *Tested Advertising Methods*, cap. 4 ("How to Handle Long Headlines") e cap. 14.

## Headline per livello di consapevolezza (Schwartz)

La teoria dei cinque livelli è in CP-002…CP-006 e il targeting per livello in PE-011. Qui: cosa mettere nella
headline a ogni livello, quante parole, che cosa deve venire per primo. Le formule estese stanno in
`formulas/headlines.md` (FX-001…FX-006); queste schede danno la regola di scelta e i limiti.

### HL-014 · Most aware: nome, offerta, prezzo o scadenza

- **Regola.** Per chi conosce già il prodotto e lo vuole (traffico di brand, retargeting, lista clienti, pagina di
  checkout), la headline contiene nome del prodotto + offerta (prezzo, sconto, bonus, scadenza) in 4–10 parole. Niente
  spiegazione del problema: rallenta chi è pronto.
- **Perché funziona.** Schwartz: a questo livello la headline "need state little more except the name of your
  product and a bargain price" (CP-002). Highrise: sulla pagina di iscrizione, cioè a visitatori già decisi a
  provare, "30-day Free Trial on all accounts" ha battuto "Start a Highrise Account" del 30%.
- **Come si scrive.** Nome → offerta → condizione. Se non hai un'offerta speciale, la headline è il motivo per agire
  adesso o la rimozione del rischio ("Prova 30 giorni, poi decidi").
- **Template.** `esempio nostro`
  - "[Prodotto]: [sconto] fino a [data]"
  - "[Prodotto] a [prezzo] al mese, tutto incluso"
  - "[N] giorni gratis su tutti i piani"
  - "Bentornato: il tuo carrello ti aspetta con la spedizione gratuita"
  - "Ultimi [N] posti per [corso] di [mese]"
- **Esempi reali.** Highrise 2009: "30-day Free Trial on all accounts" ([37signals](https://signalvnoise.com/posts/1525-writing-decisions-headline-tests-on-the-highrise-signup-page)).
  Allbirds: "Our biggest sale. Your comfiest season." ([allbirds.com](https://www.allbirds.com), 15/11/2026).
- **In italiano.** "Gratis" è più diretto di "gratuito" e più corto; "fino a esaurimento" senza numero sembra finto
  (US-004). Date per esteso ("fino a domenica 30 novembre"), non "30/11".
- **Evidenza.** CONVENZIONE (Schwartz) + PRACTITIONER (Highrise, 4.000 page view, headline e sub cambiate insieme).
- **Errori comuni.** Rispiegare il prodotto a chi arriva dal retargeting; headline di offerta su traffico freddo.
- **Collegamenti.** CP-002, PE-011, ATF-012, US-001, US-002, HL-037 (vedi anche `rules/offer-price-copy.md`), `limited-offer`, `countdown`.
- **Fonti.** Schwartz 1966 cap. 2 (via CP-002); 37signals 2009.

### HL-015 · Product aware: il differenziatore contro l'alternativa

- **Regola.** Chi conosce il prodotto ma non è convinto sta confrontando: la headline nomina la differenza che
  decide il confronto (cosa fai che l'alternativa non fa), 6–14 parole, con un elemento verificabile (numero,
  caratteristica, garanzia).
- **Perché funziona.** Schwartz, per chi conosce il prodotto, elenca strategie come annunciare un meccanismo nuovo
  che elimina un difetto o cambiare l'immagine del prodotto (CP-003). Wynter/Laja: la differenziazione va nominata,
  non aggiunta con aggettivi (CP-091).
- **Come si scrive.** (1) Elenca le 2–3 alternative che il cliente valuta, incluso "fare da solo" e "non fare niente"
  (CP-092). (2) Per ciascuna, il punto in cui perdono. (3) Headline = il tuo vantaggio su quel punto, in positivo;
  l'alternativa può essere nominata nella sub.
- **Template.** `esempio nostro`
  - "Lo stesso [risultato] di [alternativa], in [metà tempo/costo]"
  - "[Categoria] senza [difetto tipico della categoria]"
  - "L'unico [categoria] che [differenza verificabile]"
  - "Passa da [concorrente] in un pomeriggio: importiamo noi i dati"
- **Esempi reali.** Fatture in Cloud: "semplice ora, potente quando cresci" risponde all'obiezione "è troppo
  semplice / troppo complesso" del confronto tra gestionali ([fattureincloud.it](https://www.fattureincloud.it), 15/11/2026).
- **In italiano.** La comparazione con il nome del concorrente si legge aggressiva in molti settori: in
  headline metti la categoria dell'alternativa ("i gestionali tradizionali"), il nome del concorrente nella pagina
  di confronto.
- **Evidenza.** CONVENZIONE (Schwartz, Wynter, Dunford).
- **Errori comuni.** "Il migliore", "il più completo" (aggettivi senza prova); differenza che il cliente non pesa.
- **Collegamenti.** CP-003, CP-014, CP-091, CP-092, PE-011, `comparison`.
- **Fonti.** Schwartz 1966 cap. 2 (via CP-003); CP-091.

### HL-016 · Solution aware: risultato + meccanismo nuovo

- **Regola.** Chi sa che esiste una soluzione al suo problema ma non conosce la tua: headline = risultato desiderato +
  il nome o l'idea del meccanismo (perché questa volta funziona), 8–15 parole. Il risultato apre, il meccanismo
  chiude o va in sub.
- **Perché funziona.** Schwartz descrive il livello come quello di chi "knows the result he wants, but not yet that
  your product provides it" (CP-004): la headline deve collegare il risultato già voluto al tuo prodotto. Il
  meccanismo (CP-013) rende la promessa credibile a chi ha già provato altro.
- **Come si scrive.** Risultato nelle parole del cliente → "con/grazie a" → meccanismo con un nome concreto (CP-086).
  Se il meccanismo è tecnico, in headline va il suo effetto ("che si aggiorna da sola"), il nome in sub.
- **Template.** `esempio nostro`
  - "[Risultato] con il [nome metodo]: [come in 4–6 parole]"
  - "[Risultato] in [tempo], perché [meccanismo]"
  - "Il modo [aggettivo misurabile] per [risultato]: [meccanismo]"
  - "[Risultato] senza [metodo vecchio che hanno già provato]"
- **Esempi reali.** Calendly: "All the work around meetings, handled." ([calendly.com](https://www.calendly.com),
  15/11/2026): risultato per chi già sa che esistono strumenti di scheduling.
- **In italiano.** Nomi di metodo in inglese ("Method", "System") sembrano importati: "Metodo 3R" sì, "3R System" no,
  salvo pubblico tecnico.
- **Evidenza.** CONVENZIONE (Schwartz; Masterson & Forde, via CP-004).
- **Errori comuni.** Spiegare la categoria a chi la conosce già; meccanismo senza risultato ("Basato su AI").
- **Collegamenti.** CP-004, CP-013, CP-086, PE-011, HL-021.
- **Fonti.** Schwartz 1966 cap. 2 (via CP-004).

### HL-017 · Problem aware: il problema nelle sue parole

- **Regola.** Chi sente il problema ma non conosce soluzioni: la headline nomina il problema con le parole esatte che
  il cliente usa (prese da recensioni, ricerche, interviste), oppure il dubbio che lo blocca, in 5–14 parole. La
  soluzione entra nella sub.
- **Perché funziona.** Masterson & Forde: il Problem-Solution lead parte dal problema "biggest, most
  emotionally-charged" (CP-005). Copyhackers/Beachway: la headline presa da una recensione Amazon ("If you think you
  need rehab, you do.") contro "Your Addiction Ends Here" ha dato oltre il 400% di clic in più sul bottone e oltre il
  20% di form inviati nella pagina successiva.
- **Come si scrive.** (1) Raccogli 50–100 frasi di clienti sul problema (file RS, CP-030, CP-031). (2) Scegli quella
  che descrive il momento in cui il problema si sente. (3) Usala quasi alla lettera. (4) Sub = "C'è un modo per…".
- **Template.** `esempio nostro`
  - "Se [segnale che il cliente nota], [conseguenza o verità]"
  - "[Frase del cliente tra virgolette]"
  - "Ancora [dolore concreto] ogni [frequenza]?"
  - "[Problema]? La causa vera è [causa nascosta]" (solo se quella causa è ciò su cui agisce il tuo meccanismo)
- **Esempi reali.** Beachway: "If you think you need rehab, you do." ([Copyhackers 2014](https://copyhackers.com/2014/10/amazon-review-mining/)).
- **In italiano.** Le frasi dei clienti italiani sono spesso al "si" impersonale o alla prima persona ("non riesco
  a…"): rendile alla seconda persona solo se non perdono forza; altrimenti tienile tra virgolette (HL-036).
- **Evidenza.** PRACTITIONER (un test, Beachway, numeri arrotondati dalla fonte) + CONVENZIONE.
- **Errori comuni.** Problema scritto in gergo del venditore ("inefficienze nei processi"); problema seguito subito
  dal nome del prodotto senza ponte.
- **Collegamenti.** CP-005, CP-030, CP-031, CP-034, PE-011, HL-031, HL-036.
- **Fonti.** [Copyhackers 2014](https://copyhackers.com/2014/10/amazon-review-mining/); Masterson & Forde 2011 (via CP-005).

### HL-018 · Unaware: identità, storia o fatto sorprendente, mai il prodotto

- **Regola.** Per traffico che non sa di avere il problema (social freddo, display, contenuti), la headline non nomina
  prodotto né categoria: parla di chi legge (identità, situazione) o apre una storia o un fatto sorprendente legato al
  problema. Più lunga e più "da articolo" (10–20 parole), poi una pagina lunga che porta il lettore al problema.
- **Perché funziona.** Schwartz chiama questo livello "the most difficult", perché il prospect "is either not aware
  of his desire or his need—or he won't honestly admit it" (CP-006); l'ingresso è l'identificazione (CP-011) o la
  storia (CP-045, Masterson & Forde). Una headline di prodotto qui viene ignorata come pubblicità (VH-006).
- **Come si scrive.** Parti da un momento riconoscibile della vita del lettore, o da un fatto vero e controintuitivo
  (con fonte). Tieni il prodotto fuori dal primo schermo; la CTA del hero è "continua a leggere" o un contenuto.
- **Template.** `esempio nostro`
  - "Il giorno in cui [persona come il lettore] ha scoperto [fatto]"
  - "Perché [gruppo] [comportamento comune] e cosa costa davvero"
  - "[Fatto verificabile e sorprendente], e cosa significa per [lettore]"
  - "Lettera a chi [situazione]"
- **Esempi reali.** Postum, "WHY MEN CRACK…" e il "tale of two young men" del Wall Street Journal, citati in CP-006.
  Caples: "They Laughed When I Sat Down at the Piano" (CP-045).
- **In italiano.** Il registro da storia funziona con la seconda persona e il passato prossimo ("Hai presente
  quando…"); evita il "C'era una volta" e i titoli da clickbait ("Non crederai a…"), che il lettore italiano associa
  ai siti di gossip.
- **Evidenza.** CONVENZIONE (Schwartz, Masterson & Forde). Nessun A/B pubblico che isoli il livello unaware.
- **Errori comuni.** Headline di prodotto su traffico freddo; storia senza aggancio al problema entro 2–3 frasi.
- **Collegamenti.** CP-006, CP-011, CP-044, CP-045, EM-001, PE-011, VH-006, HL-023, HL-035.
- **Fonti.** Schwartz 1966 cap. 2 (via CP-006); Masterson & Forde 2011 (via CP-006).

## Headline per livello di sofisticazione del mercato

Teoria in CP-007…CP-011. La sofisticazione dice quante promesse simili il pubblico ha già sentito; decide se la
headline punta su promessa, promessa più grande, meccanismo, meccanismo migliorato o identità. Va incrociata con la
consapevolezza: un mercato a sofisticazione 4 con traffico most aware usa comunque una headline d'offerta (HL-014).

### HL-019 · Sofisticazione 1: la promessa semplice, per primo

- **Regola.** Se sei davvero il primo a promettere quel risultato al tuo pubblico (categoria nuova, mercato locale
  vergine), la headline è la promessa diretta, corta (3–8 parole), senza meccanismo né confronti.
- **Perché funziona.** Schwartz: il primo nel mercato vince con la promessa semplice, "I'D WALK A MILE FOR A CAMEL!"
  (CP-007). Aggiungere complessità a una promessa mai sentita la rende meno chiara, non più credibile.
- **Come si scrive.** Verifica prima di essere primo: cerca i concorrenti sulla stessa query, su Meta Ad Library e
  nelle recensioni. Se trovi due promesse simili, sei a livello 2.
- **Template.** `esempio nostro`
  - "[Risultato]. A [luogo/pubblico]."
  - "Adesso puoi [risultato] da [luogo nuovo]"
  - "[Servizio] a domicilio a [città]"
- **Esempi reali.** "CHESTERFIELD—THEY SATISFY!" (Schwartz, via CP-007).
- **In italiano.** In mercati locali italiani molti servizi sono ancora a livello 1 online (es. un servizio
  artigianale prenotabile via web in una provincia): la promessa semplice con il luogo basta.
- **Evidenza.** CONVENZIONE (Schwartz).
- **Errori comuni.** Credersi primi senza verificare; headline a meccanismo in un mercato che non conosce ancora la
  promessa.
- **Collegamenti.** CP-007, CP-093, HL-028.
- **Fonti.** Schwartz 1966 cap. 3 (via CP-007).

### HL-020 · Sofisticazione 2: la stessa promessa, più grande o più precisa

- **Regola.** Se i concorrenti fanno già la stessa promessa, allargala o rendila più specifica: più veloce, più
  grande, con un numero, con una condizione in più ("senza…"). 6–12 parole.
- **Perché funziona.** Schwartz, seconda fase: "LIGHT UP A LUCKY, AND YOU WON'T MISS THE SWEETS THAT MAKE YOU FAT!"
  (CP-008): la promessa si estende. La specificità rende la promessa ampliata credibile (CP-026).
- **Come si scrive.** Prendi la promessa dei concorrenti, aggiungi un numero misurato o un "senza [costo]" che loro
  non possono dire. Non gonfiare oltre la prova che hai.
- **Template.** `esempio nostro`
  - "[Risultato] in [tempo più corto dei concorrenti]"
  - "[Risultato] anche se [condizione difficile]"
  - "[Risultato] e [secondo risultato], senza [costo]"
- **Esempi reali.** Schwartz, Lucky Strike (via CP-008).
- **In italiano.** Evita i superlativi assoluti ("il più veloce d'Italia") se non hai un dato da mostrare: il lettore
  italiano li legge come réclame e non ci crede.
- **Evidenza.** CONVENZIONE (Schwartz).
- **Errori comuni.** Escalation senza prova; promessa allargata in un mercato già a livello 4–5.
- **Collegamenti.** CP-008, CP-026, HL-005.
- **Fonti.** Schwartz 1966 cap. 3 (via CP-008).

### HL-021 · Sofisticazione 3: il meccanismo in headline

- **Regola.** Quando le promesse si sono consumate, la headline mette in primo piano il come: un meccanismo nuovo,
  con un nome, che spiega perché questa volta il risultato arriva. 6–14 parole; il risultato può spostarsi in sub.
- **Perché funziona.** Schwartz, terza fase: "A NEW MECHANISM—a new way" e il meccanismo "is featured in the headline":
  "LUCKIES—THEY'RE TOASTED!" (CP-009). Il meccanismo offre una ragione nuova per credere a una promessa già sentita
  (CP-013).
- **Come si scrive.** (1) Trova la causa del problema che i concorrenti ignorano. (2) Descrivi come il tuo prodotto
  agisce su quella causa in 3–6 parole. (3) Dagli un nome concreto (CP-086). (4) Headline = nome + effetto.
- **Template.** `esempio nostro`
  - "[Nome meccanismo]: [effetto] che [categoria] non fa"
  - "Il [oggetto] che [verbo-meccanismo] invece di [verbo vecchio]"
  - "[Risultato] perché [meccanismo in 5 parole]"
- **Esempi reali.** "PALL MALL'S GREATER LENGTH FILTERS THE SMOKE FURTHER!" (Schwartz, via CP-009).
- **In italiano.** Il meccanismo va detto con parole concrete ("si registrano da sole allo SDI") prima del termine
  tecnico.
- **Evidenza.** CONVENZIONE (Schwartz).
- **Errori comuni.** Meccanismo inventato o vago ("tecnologia proprietaria"); nome del metodo senza effetto.
- **Collegamenti.** CP-009, CP-013, CP-086, HL-016.
- **Fonti.** Schwartz 1966 cap. 3 (via CP-009).

### HL-022 · Sofisticazione 4: il meccanismo migliorato

- **Regola.** Se anche i meccanismi sono diffusi, la headline presenta il meccanismo reso più facile, più rapido o più
  completo, oppure ne elimina il difetto noto. 6–14 parole.
- **Perché funziona.** Schwartz, quarta fase: "PHILIP MORRIS—ALL THE HARSHNESS BAKED OUT!" (CP-010): si migliora il
  meccanismo della fase precedente.
- **Come si scrive.** Nomina il difetto che il pubblico ha sperimentato con i meccanismi esistenti e il tuo modo di
  toglierlo. Spesso il difetto viene dalle recensioni negative dei concorrenti (CP-031).
- **Template.** `esempio nostro`
  - "[Meccanismo noto], senza [difetto noto]"
  - "[Meccanismo noto] che funziona anche [condizione dove gli altri falliscono]"
  - "[Meccanismo noto], finalmente [aggettivo misurabile]"
- **Esempi reali.** "CHESTERFIELD—REGULAR AND KING-SIZED TOO!" (Schwartz, via CP-010).
- **In italiano.** "Finalmente" è utile qui (segnala che il problema era noto) ma va seguito da un fatto.
- **Evidenza.** CONVENZIONE (Schwartz).
- **Errori comuni.** Migliorie che il cliente non percepisce; elenco di più migliorie nella stessa headline.
- **Collegamenti.** CP-010, CP-031, HL-021.
- **Fonti.** Schwartz 1966 cap. 3 (via CP-010).

### HL-023 · Sofisticazione 5: identità e appartenenza

- **Regola.** In mercati saturi dove nessuno crede più a promesse e meccanismi, la headline parla di chi è il lettore
  (o vuole essere): situazione, valori, nemico comune, momento di vita. Il prodotto e la promessa scendono in sub o
  più in basso.
- **Perché funziona.** Schwartz: "The emphasis shifts from the promise and the mechanism… to identification with the
  prospect himself" (CP-011). EM-032 (appartenenza) e EM-022 (identità) spiegano il meccanismo.
- **Come si scrive.** Descrivi il lettore meglio di quanto lui stesso farebbe, in una frase riconoscibile; evita le
  etichette lusinghiere vuote ("per chi vuole il meglio").
- **Template.** `esempio nostro`
  - "Per chi [comportamento preciso che lo identifica]"
  - "Se anche tu [situazione condivisa], [promessa di appartenenza]"
  - "Fatto da [gruppo] per [gruppo]"
- **Esempi reali.** Postum "WHY MEN CRACK…" (Schwartz, via CP-011). Copyhackers, H1: "Some people love AI slop."
  ([copyhackers.com](https://copyhackers.com), 15/11/2026): identità per opposizione in un mercato saturo di corsi
  di copywriting.
- **In italiano.** Il "noi" inclusivo funziona solo se il marchio fa davvero parte del gruppo; altrimenti suona
  costruito.
- **Evidenza.** CONVENZIONE (Schwartz).
- **Errori comuni.** Identità generica ("per persone ambiziose"); identità che esclude metà del target senza volerlo.
- **Collegamenti.** CP-011, CP-087, EM-022, EM-032, HL-018, HL-029.
- **Fonti.** Schwartz 1966 cap. 3 (via CP-011).

## Headline per tipo di pagina

Le sezioni complete per tipo di pagina sono in `sections/` (SX-); qui solo la headline del hero e i suoi vincoli.

### HL-024 · SaaS: il job, non la piattaforma

- **Regola.** Headline SaaS = il lavoro che il cliente fa con il prodotto e il risultato (verbo + oggetto del suo
  lavoro), 5–12 parole. Categoria in eyebrow o sub (HL-004). Per prodotti nuovi in categorie note, aggiungi il
  differenziatore (HL-015); per traffico di brand basta una frase d'identità.
- **Perché funziona.** CP-090 (outcome/jobs) e CP-032 (JTBD): il compratore cerca un risultato del suo lavoro.
  Highrise e Campaign Monitor (HL-039) mostrano che parole vicine all'azione del cliente convertono di più. Le H1 di
  SaaS molto noti ("Where teams and agents think together", Notion) funzionano perché il traffico arriva già sapendo
  cosa sono (ATF-012): non sono un modello per un SaaS sconosciuto.
- **Come si scrive.** Prendi il compito che il cliente nomina nelle demo ("mandare le fatture", "fare i turni"),
  aggiungi il risultato misurabile, togli "piattaforma", "soluzione", "all-in-one" se non servono a capire.
- **Template.** `esempio nostro`
  - "[Compito] in [tempo], [senza fatica tipica]"
  - "[Compito] senza [strumento vecchio: Excel, email, telefonate]"
  - "Il [categoria] per [nicchia] che [differenza]"
  - "Da [stato attuale] a [stato desiderato] in [N] giorni"
- **Esempi reali.** Calendly: "All the work around meetings, handled."; Linear: "The product development system for
  teams and agents"; Mailchimp Italia: "Trasforma le idee in email e SMS che creano connessioni"; Satispay: "Un'app
  unica per la gestione del tuo denaro" (H1 lette il 15/11/2026 su [calendly.com](https://www.calendly.com),
  [linear.app](https://linear.app), [mailchimp.com](https://mailchimp.com), [satispay.com](https://www.satispay.com/it-it/)).
- **In italiano.** Molti SaaS italiani traducono l'H1 americana ("Trasforma le idee…") e perdono concretezza:
  scrivi l'H1 a partire dal compito italiano ("fatturare", "fare il 730", "gestire i turni").
- **Evidenza.** CONVENZIONE (CP-090) + PRACTITIONER indiretto (HL-039).
- **Errori comuni.** "La piattaforma all-in-one per far crescere il tuo business"; H1 copiata da un unicorno con
  traffico di brand.
- **Collegamenti.** CP-032, CP-090, CP-092, ATF-012, HL-004, HL-015, HL-039, `hero`.
- **Fonti.** H1 citate (pagine lette il 15/11/2026); CP-090.

### HL-025 · Servizi professionali e B2B: risultato per un cliente preciso

- **Regola.** Headline di un servizio = risultato per un tipo di cliente preciso + il modo o il tempo (6–14 parole).
  Se il servizio è un pacchetto con nome (CP-086), il nome va in eyebrow o in sub. Evita le parole che ogni agenzia
  usa ("soluzioni su misura", "a 360°", "partner").
- **Perché funziona.** Wynter/Laja (CP-091): nel B2B la differenza va nominata con prova. MECLABS: headline che
  descrivono "what the customer gets" battono quelle che descrivono l'azienda (HL-001). Il cliente di servizi
  compra un risultato con un rischio percepito alto (ATF-012: pagina più lunga, headline più specifica).
- **Come si scrive.** Chi (settore, dimensione) → cosa ottiene (numero o stato) → in quanto/come. Una prova (clienti,
  anni, risultati) nella sub o nell'eyebrow.
- **Template.** `esempio nostro`
  - "[Risultato] per [tipo di azienda], in [tempo]"
  - "Ti [verbo di risultato] [oggetto] in [N] settimane, o lavoriamo gratis finché non succede"
  - "Il [servizio] per [nicchia] che [problema specifico]"
  - Eyebrow: "Audit Lampo 48h · per e-commerce Shopify"
- **Esempi reali.** April Dunford: "Perfect your positioning and nail your sales pitch."; GrowthMentor: "Talk it
  through with a startup mentor who's done it." ([aprildunford.com](https://www.aprildunford.com),
  [growthmentor.com](https://www.growthmentor.com), 15/11/2026).
- **In italiano.** Nei servizi professionali italiani il "lei" è ancora comune in sanità, legale, finanza: la headline
  può evitare il pronome con una frase nominale ("Contabilità chiusa ogni mese entro il 5") e lasciare il registro
  alla sub.
- **Evidenza.** CONVENZIONE (CP-091; MECLABS come PRACTITIONER su "get" vs "do").
- **Errori comuni.** "Siamo un'agenzia di comunicazione integrata"; elenco dei servizi come headline.
- **Collegamenti.** CP-086, CP-091, CP-092, ATF-012, HL-001, `founder-block`, `case-study`.
- **Fonti.** CP-091; [MarketingExperiments 2015](https://marketingexperiments.com/copywriting/copywriting-see-immediate-lifts-by-applying-these-5-principles-to-your-headlines).

### HL-026 · E-commerce: prodotto, beneficio, offerta

- **Regola.** Home e landing e-commerce: headline = cosa vendi + perché sceglierlo (beneficio o differenza), oppure
  l'offerta corrente se il traffico è caldo (HL-014), 4–10 parole. Scheda prodotto: H1 = nome descrittivo del
  prodotto (categoria + variante, per SEO e chiarezza); il beneficio va in una riga sotto il nome, 8–15 parole.
  Pagina di categoria: H1 = nome della categoria come lo cercano.
- **Perché funziona.** Movexa (+89,97% con la parola "supplement", HL-004): il visitatore deve capire subito cosa
  c'è in vendita. Le pagine di categoria con H1 descrittiva intercettano la ricerca (Gymshark: "Workout Clothes & Gym
  Clothes", [gymshark.com](https://www.gymshark.com), 15/11/2026).
- **Come si scrive.** Home: "[Categoria] + [differenza]". Prodotto: "[Nome] – [categoria] [variante]" + riga di
  beneficio. Offerta: sostituisci la headline della home durante saldi e lanci (HL-014).
- **Template.** `esempio nostro`
  - Home: "Scarpe da corsa in lana merino, lavabili in lavatrice"
  - Prodotto: H1 "Runner Merino – scarpa da corsa uomo" + "Leggera, traspirante, la lavi a 30° quando vuoi."
  - Offerta: "Saldi fino al 40% fino a domenica, reso gratis"
  - Bundle: "Il kit [risultato] a [prezzo] invece di [prezzo]"
- **Esempi reali.** HelloFresh Italia: "LA BOX RICETTE ITALIANA CHE TI SVOLTA LA CENA"; Cortilia: "La spesa online di
  qualità"; Allbirds: "Our biggest sale. Your comfiest season." (H1 lette il 15/11/2026 su
  [hellofresh.it](https://www.hellofresh.it), [cortilia.it](https://www.cortilia.it), [allbirds.com](https://www.allbirds.com)).
- **In italiano.** HelloFresh mostra un registro colloquiale ("ti svolta la cena") che funziona nel food; nella moda
  e nel lusso il registro resta più asciutto. "Spedizione gratuita" in eyebrow o barra annunci, non in headline,
  salvo che sia la notizia.
- **Evidenza.** PRACTITIONER (Movexa) + CONVENZIONE.
- **Errori comuni.** H1 della home = slogan di brand ("Live your best life"); H1 della scheda = codice articolo.
- **Collegamenti.** CP-028, HL-004, HL-014, PT-007, `hero`, `announcement-bar`, `price-display`.
- **Fonti.** [Wingify/VWO Movexa](https://wingify.com/success-stories/movexa/); H1 citate.

### HL-027 · Info product, corso, lead magnet: la trasformazione e il formato

- **Regola.** Headline di corso, ebook, webinar o lead magnet = trasformazione promessa (da A a B, o risultato con
  tempo) + formato e quantità nella sub o nell'eyebrow ("corso di 6 settimane", "guida di 24 pagine"). 8–16 parole.
  Per un lead magnet gratuito, "gratis" va in eyebrow o in CTA, non come prima parola della headline.
- **Perché funziona.** Il lettore compra un cambiamento di stato (EM-028) e ha bisogno di sapere cosa riceve per
  valutarlo. Caples: le headline "how to" e quelle che promettono un modo "quick and easy" sono formule ricorrenti
  dei corsi a risposta tracciata, purché credibili ("TO MEN AND WOMEN WHO WANT TO WORK LESS AND EARN MORE" non portò
  risposte perché "unbelievable").
- **Come si scrive.** Scrivi lo stato prima e dopo in una riga ciascuno; la headline prende lo stato dopo (o il
  passaggio); il formato e la durata vanno sotto. Se il pubblico è scettico (sofisticazione 4–5), apri con il
  meccanismo o l'identità.
- **Template.** `esempio nostro`
  - "Da [stato A] a [stato B] in [N] settimane"
  - "Come [risultato] anche se [ostacolo], in [N] lezioni da [M] minuti"
  - "La guida in [N] pagine per [risultato] entro [data]"
  - Eyebrow: "Webinar gratuito · giovedì 4 dicembre, ore 21"
- **Esempi reali.** Caples cap. 4: "TO MEN AND WOMEN WHO WANT TO WORK LESS AND EARN MORE", esempio di headline
  fallita perché "seemed too good to be true". Acquisition.com: eyebrow-H1 "FREE ADVANCED TRAINING" sopra la promessa
  ([acquisition.com](https://www.acquisition.com), 15/11/2026).
- **In italiano.** Nel mercato italiano dei corsi online le promesse di guadagno ("guadagna 10.000 € al mese") sono
  ormai a sofisticazione 5: funzionano meglio identità e meccanismo (HL-021, HL-023).
- **Evidenza.** CONVENZIONE (Caples, Schwartz).
- **Errori comuni.** Headline = titolo del corso ("Masterclass Marketing 2027"); promessa di risultato senza tempo né
  prova.
- **Collegamenti.** CP-020, CP-035, EM-028, HL-021, HL-023, HL-032, `lead-form`, `value-stack`.
- **Fonti.** Caples cap. 4 ([archive.org](https://archive.org/details/tested-advertising-methods)).

### HL-028 · Attività locale: servizio + luogo + tempo o prova

- **Regola.** Per un'attività locale la headline contiene il servizio e il luogo (città o quartiere), più un
  elemento di scelta: tempo ("oggi", "in 2 ore"), prezzo o prova ("4,9 su Google, 312 recensioni"). 5–12 parole.
  Telefono e prenotazione nella CTA, sopra la piega su mobile.
- **Perché funziona.** Ogilvy: negli annunci locali "you get better results if you include the name of each city in
  your headline. People are mostly interested in what is happening where they live"; esempio Shell "FOR MINNEAPOLIS:
  2 BELOW ZERO!". Il luogo fa anche da filtro (HL-006) e da corrispondenza con la ricerca locale (HL-039).
- **Come si scrive.** "[Servizio] a [luogo]" + elemento di scelta. Se servi più città, una landing per città con
  headline dinamica.
- **Template.** `esempio nostro`
  - "Idraulico a Bergamo, da te entro 2 ore"
  - "Dentista a Torino Crocetta: prima visita e panoramica a 39 €"
  - "Parrucchiere a Bologna, prenoti online anche la domenica"
  - Eyebrow: "★ 4,9 · 312 recensioni su Google"
- **Esempi reali.** Shell "FOR MINNEAPOLIS: 2 BELOW ZERO!" (Ogilvy 1983 cap. 7). Treatwell, title: "Prenota online
  parrucchiere, estetista, unghie, massaggi" ([treatwell.it](https://www.treatwell.it), 15/11/2026).
- **In italiano.** Il nome del quartiere o della frazione converte più della provincia per i servizi a domicilio;
  scrivi la città come la scrivono i clienti ("Reggio Emilia", non "RE").
- **Evidenza.** CONVENZIONE (Ogilvy, da dati di stampa locale; nessun test web pubblico isolato).
- **Errori comuni.** Headline senza luogo; nome dell'attività come H1 ("Studio Rossi").
- **Collegamenti.** CP-017, HL-006, HL-019, HL-039, `rating-line`, `sticky-cta`.
- **Fonti.** Ogilvy 1983 cap. 7 ([archive.org](https://archive.org/details/ogilvy-david-ogilvy-on-advertising-2013-1985-knopf-doubleday-publishing-group-vi)).

### HL-029 · Personal brand: cosa fai per chi, prima di chi sei

- **Regola.** Sulla home di un professionista o creator, la headline dice cosa fa per chi (risultato + pubblico),
  6–14 parole; il nome sta nel logo o nell'eyebrow. Il nome come H1 va bene solo quando il nome è già ciò che la gente
  cerca (notorietà alta).
- **Perché funziona.** Il visitatore che arriva su un sito personale si chiede "puoi aiutarmi?" prima di "chi sei?"
  (HL-001). I professionisti noti possono usare il nome come H1 perché il traffico arriva cercando quel nome
  (ATF-012).
- **Come si scrive.** Prendi la frase "only I" di POSITIONING.md (CP-094) e trasformala in promessa per il cliente;
  l'autorità (anni, clienti, risultati) va in eyebrow o sotto la CTA.
- **Template.** `esempio nostro`
  - "Aiuto [pubblico] a [risultato] senza [costo]"
  - "[Risultato] per [pubblico]: [metodo con nome]"
  - Eyebrow: "[Nome] · [ruolo] · [prova breve]"
- **Esempi reali.** April Dunford, H1: "Perfect your positioning and nail your sales pitch." (risultato per il
  cliente, il nome è nel marchio); Julian Shapiro, H1: "Julian Shapiro" (nome come H1, pubblico che arriva cercando
  lui) ([aprildunford.com](https://www.aprildunford.com), [julian.com](https://www.julian.com), 15/11/2026).
- **In italiano.** "Aiuto [chi] a [cosa]" è diventato una formula da LinkedIn: funziona se il "cosa" è specifico,
  altrimenti suona da bio.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** "Ciao, sono Marco"; elenco di ruoli ("Coach | Speaker | Autore").
- **Collegamenti.** CP-092, CP-094, EM-008, ATF-012, HL-023, `founder-block`.
- **Fonti.** H1 citate; CP-094.

## Headline fuori dalla pagina e message match

### HL-030 · Headline che viaggiano da sole: annunci, title, anteprime

- **Regola.** Ogni headline che appare fuori dalla pagina deve reggere senza contesto e rispettare il suo limite:
  headline di Google Ads RSA ≤ 30 caratteri (fino a 15 headline, descrizioni ≤ 90); `<title>` 40–60 caratteri con il
  valore nelle prime 2 parole; titolo Open Graph ≤ 60–70 caratteri. Ogni variante dice cosa trova chi clicca.
- **Perché funziona.** NN/g: i 40–60 caratteri del page title influenzano ranking e clic, e la microcontent va
  scritta "in plain language, with no puns"; nelle liste si leggono circa 2 parole (HL-002). Google combina le
  headline RSA in qualsiasi ordine, quindi ognuna deve avere senso da sola o in combinazione; il testo che
  corrisponde alla query può apparire in grassetto.
- **Come si scrive.** Per gli annunci: scrivi 10–15 headline da 20–30 caratteri in angoli diversi (beneficio,
  prezzo, prova, luogo, CTA, parola chiave); fissa ("pin") solo ciò che deve apparire sempre. Per il title: "[Valore
  o parola chiave] | [Marchio]". Controlla la resa con caratteri contati, non a occhio.
- **Template.** `esempio nostro` (RSA, ≤ 30 caratteri)
  - "Fatture elettroniche in 30 s" (28)
  - "Prova gratis 30 giorni" (22)
  - "Idraulico Bergamo in 2 ore" (26)
  - "4,8★ su 1.320 recensioni" (24)
  - Title: "Fattura elettronica in 30 secondi | Nome" (≈ 40)
- **Esempi reali.** Title di Stripe: "Stripe | L'infrastruttura finanziaria per aumentare i tuoi ricavi"; Mailchimp: "La
  piattaforma di e-mail e sms marketing | Mailchimp" (letti il 15/11/2026).
- **In italiano.** 30 caratteri in italiano sono 4–5 parole: rinuncia agli articoli ("Fatture in 30 secondi") e usa
  cifre e simboli (€, %, ★). Gli accenti contano come un carattere.
- **Evidenza.** CONVENZIONE + vincoli tecnici documentati ([Google Ads Help](https://support.google.com/google-ads/answer/7684791?hl=en);
  [NN/g Microcontent](https://www.nngroup.com/articles/microcontent-how-to-write-headlines-page-titles-and-subject-lines/)).
- **Errori comuni.** Headline RSA che hanno senso solo in sequenza; title = solo nome del marchio; title diverso
  dalla promessa del hero (rompe il message match, HL-039).
- **Collegamenti.** CP-015, ATF-011, PE-001, HL-002, HL-007, HL-039.
- **Fonti.** [Google Ads Help, responsive search ads](https://support.google.com/google-ads/answer/7684791?hl=en);
  [NN/g 2017](https://www.nngroup.com/articles/microcontent-how-to-write-headlines-page-titles-and-subject-lines/);
  [NN/g 2009](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/).

### HL-039 · Message match: la headline ripete la promessa dell'annuncio

- **Regola.** La headline della landing riprende, con le stesse parole chiave, la promessa e l'offerta dell'annuncio,
  dell'email o della query che hanno portato il visitatore. Una landing (o una headline dinamica) per gruppo di
  annunci; il verbo e il sostantivo della query vanno nella headline.
- **Perché funziona.** Campaign Monitor (agenzia ConversionLab): la headline con il verbo della query inserito
  dinamicamente ("create", "design", "send"…) contro la versione statica ha dato +31,4% di conversioni a trial in
  un test di 77 giorni. ATF-011 e PE-001/PE-002 coprono la teoria; Gardner (Unbounce) ha contato su 300 annunci
  quanti avevano message match, da cui lo slogan "98% Of Your Paid Ads Are A Colossal Waste of Money" (osservazione
  informale, non uno studio).
- **Come si scrive.** (1) Elenca le query o le creatività per gruppo. (2) Estrai verbo, oggetto, offerta. (3)
  Headline = stessi termini, nello stesso ordine se possibile. (4) Con Dynamic Text Replacement sostituisci una sola
  parola (il verbo o la categoria) e scrivi un fallback sensato. (5) Stessa immagine e stesso prezzo dell'annuncio.
- **Template.** `esempio nostro`
  - Annuncio "Corso Excel per contabili" → Headline "Il corso Excel per contabili: 8 lezioni pratiche"
  - Query "preventivo infissi Monza" → "Preventivo infissi a Monza in 24 ore"
  - DTR: "[Verbo dalla query, fallback: Crea] email che i clienti aprono"
- **Esempi reali.** Campaign Monitor, DTR sul verbo, +31,4% ([Unbounce 2018](https://unbounce.com/landing-page-examples/built-using-unbounce/dynamic-text-a-b-test/)).
- **In italiano.** Le query italiane mescolano infinito e sostantivo ("creare newsletter", "newsletter gratis"):
  adatta la coniugazione ("Crea newsletter…") e controlla gli accordi di genere quando il DTR inserisce un nome.
- **Evidenza.** PRACTITIONER (un test documentato con durata e conversioni; dato di Gardner informale) + CONVENZIONE.
- **Errori comuni.** Tutti gli annunci sulla home; annuncio con prezzo, landing senza; DTR che produce frasi
  sgrammaticate con query lunghe.
- **Collegamenti.** ATF-011, PE-001, PE-002, PE-003, HL-030, `hero`.
- **Fonti.** [Unbounce 2018](https://unbounce.com/landing-page-examples/built-using-unbounce/dynamic-text-a-b-test/);
  [Unbounce 2013](https://unbounce.com/ppc/poor-message-match/).

## Classi di headline: quando usarle e cosa dicono i dati

Le classi sono descritte in CP-017…CP-025 e CP-045. Le formule da riempire sono in `formulas/headlines.md`
(FX-008…FX-021). Queste schede aggiungono i dati recenti e le condizioni d'uso su una landing.

### HL-031 · Parole negative ed "errori da evitare": funzionano nel news, non sempre in vendita

- **Regola.** Una headline negativa (errore, rischio, costo nascosto, "smetti di") va usata per pubblico problem aware
  (HL-017) e per contenuti, con la soluzione entro la sub. Sulle landing di vendita a pubblico che cerca credibilità
  (finanza, salute, B2B) testa sempre una versione positiva: la negatività può leggersi come manipolazione.
- **Perché funziona.** Robertson et al. 2023, RCT su ~105.000 varianti Upworthy (370 milioni di impression): ogni
  parola negativa in più ha aumentato il CTR del 2,3% per una headline di lunghezza media, le parole positive lo
  hanno ridotto (CP-024). Gligorić et al. 2023, registered report su 24.333 coppie Upworthy: parole di emozione
  negativa associate al successo (β = 0,18), positive senza effetto significativo. Ma Banerjee & Urminsky 2025
  (preprint) su oltre 150.000 test di headline in 398 piattaforme: nessun effetto medio della negatività, forte
  eterogeneità; con lettori che cercano credibilità il linguaggio negativo "triggers inferences of manipulative
  intent". Caples: 7 delle sue 10 headline fallite erano negative, e la regola 4 è "Avoid… headlines that paint the
  gloomy or negative side".
- **Come si scrive.** Nomina l'errore concreto e la sua conseguenza misurabile; nella sub dai la via d'uscita. Usa
  "questi" o un numero per rendere l'errore specifico (Caples: "Do you make THESE mistakes in English?", dove
  "these" promette una lista concreta).
- **Template.** `esempio nostro`
  - "[N] errori che fanno [conseguenza] (e come evitarli)"
  - "Stai pagando [costo] per [cosa] senza saperlo?"
  - "Smetti di [comportamento costoso]"
  - "Il costo nascosto di [abitudine comune]"
  - Versione positiva da testare: "[Risultato] senza [errore]"
- **Esempi reali.** Caples: "DO YOU MAKE THESE MISTAKES IN ENGLISH?" (cap. 2). MailerLite: "Email marketing is not
  dead!" (H1 di [mailerlite.com/it](https://www.mailerlite.com/it), 15/11/2026: negazione di una credenza).
- **In italiano.** "Errori" e "sbagli" funzionano; "fallimento", "disastro" sono più forti e più a rischio di effetto
  clickbait. La doppia negazione ("non perdere più…") si legge lenta: preferisci "smetti di perdere".
- **Evidenza.** FORTE per il news (Robertson et al. 2023; Gligorić et al. 2023) e FORTE per l'eterogeneità
  (Banerjee & Urminsky 2025, preprint non ancora pubblicato su rivista). Nessuno di questi misura acquisti.
- **Errori comuni.** Headline negativa senza soluzione nella pagina; tono catastrofico in settori di fiducia;
  importare il "+2,3%" come promessa per una landing.
- **Collegamenti.** CP-024, CP-083, EM-011, HL-017, HL-035, HL-042.
- **Fonti.** [Robertson et al. 2023](https://doi.org/10.1038/s41562-023-01538-4); [Gligorić et al. 2023](https://doi.org/10.1371/journal.pone.0281682);
  [Banerjee & Urminsky 2025](https://doi.org/10.31219/osf.io/fxp7g_v1); Caples cap. 2 e 4.

### HL-032 · "Come…": la promessa di un procedimento

- **Regola.** La headline "Come [risultato]" (o "Come [risultato] senza [costo]") va bene per lead magnet, contenuti,
  webinar e pagine problem/solution aware. Sulla landing di vendita aggiungi il tempo o il meccanismo, altrimenti
  promette un articolo, non un prodotto. 6–14 parole.
- **Perché funziona.** Ogilvy: "Headlines that offer the reader helpful information, like HOW TO WIN FRIENDS AND
  INFLUENCE PEOPLE, attract above-average readership" (dati di readership). Caples, formula 16: "Begin your headline
  with the words 'How to'". CP-020.
- **Come si scrive.** "Come" + verbo di risultato + oggetto + condizione che lo rende credibile o facile (tempo,
  "anche se", "senza"). Non usare "Come" + verbo del venditore ("Come funziona il nostro servizio").
- **Template.** `esempio nostro`
  - "Come [risultato] in [tempo], anche se [ostacolo]"
  - "Come [gruppo] [risultato] senza [costo]"
  - "Come abbiamo [risultato con numero] in [tempo]" (case study)
  - "Ecco come [risultato]: [meccanismo]"
- **Esempi reali.** "HOW TO WIN FRIENDS AND INFLUENCE PEOPLE" (citato da Ogilvy, cap. 7).
- **In italiano.** "Come" a inizio frase senza punto interrogativo è corretto e naturale; "Ecco come" è più
  colloquiale. Evita "Scopri come", che aggiunge una parola senza informazione.
- **Evidenza.** CONVENZIONE (Ogilvy, Caples; dati di readership su stampa).
- **Errori comuni.** "Come fare marketing" (troppo ampio); "Come" su una pagina di prezzo.
- **Collegamenti.** CP-020, HL-027, `lead-form`.
- **Fonti.** Ogilvy 1983 cap. 7; Caples cap. 5.

### HL-033 · Numeri e liste: in cifre, piccoli, senza superstizione

- **Regola.** Per contenuti e lead magnet a lista usa un numero in cifre, di solito tra 3 e 10, che corrisponde
  davvero al contenuto. Sulla landing usa i numeri per risultato, tempo, prezzo o prova (HL-005), non liste.
  Pari o dispari è indifferente (HL-044).
- **Perché funziona.** Peters et al. 2026: numerale presente → +3,6% di clic al Washington Post e +5,2% su Upworthy;
  in esperimento i numerali battono "several" e i numeri scritti in lettere. Conductor (sondaggio di preferenza, non
  clic): le headline con numero preferite "a full 15% more than the second place". BuzzSumo, analisi osservazionale
  di 100 milioni di headline condivise: il numero più condiviso è 10, i numeri da 3 a 10 occupano le prime sette
  posizioni, e "nine of the top 20 numbers are odd, while 11 are even".
- **Come si scrive.** Conta gli elementi reali; scegli il numero che rende il contenuto leggibile in una seduta; metti
  il numero in testa ("7 errori…") o accanto al beneficio ("in 3 passi").
- **Template.** `esempio nostro`
  - "[N] [oggetti] per [risultato]"
  - "[N] domande da fare prima di [decisione]"
  - "[N] passi per [risultato] in [tempo]"
  - "[N] modi in cui [gruppo] [risultato]"
- **Esempi reali.** Esempi Conductor: "30 Ways To Make Drinking Tea More Delightful" ([Moz 2013](https://moz.com/blog/5-data-insights-into-the-headlines-readers-click)).
- **In italiano.** Cifre anche sotto il dieci ("7 errori", non "sette errori") nonostante la regola editoriale
  italiana che li scrive in lettere: nei titoli web la cifra vince (Peters et al. 2026, NN/g).
- **Evidenza.** FORTE (Peters et al. 2026, effetto piccolo, news) + PRACTITIONER (Conductor, BuzzSumo: sondaggio e
  dati osservazionali).
- **Errori comuni.** "101 idee" per un contenuto che ne ha 12 buone; numero che non si ritrova nella pagina.
- **Collegamenti.** CP-021, HL-005, HL-044.
- **Fonti.** [Peters et al. 2026](https://doi.org/10.1038/s41598-026-77133-0); [Moz/Conductor 2013](https://moz.com/blog/5-data-insights-into-the-headlines-readers-click);
  [BuzzSumo](https://buzzsumo.com/blog/most-shared-headlines-study/).

### HL-034 · Headline a domanda: solo se la risposta è "sì, io"

- **Regola.** Usa una domanda solo se (a) riguarda il lettore e non l'azienda, (b) la risposta onesta del target è
  "sì", (c) la sub o la riga successiva porta subito la promessa. Mai domande sull'azienda ("Perché scegliere noi?").
  Sulla landing, testa sempre la versione affermativa.
- **Perché funziona.** Lai & Farbrot 2014 (due esperimenti sul campo): le headline a domanda generano più lettura
  delle dichiarative, soprattutto con riferimenti al sé, con effetti variabili per argomento (CP-022). Ma
  MarketingExperiments ha visto tre pagine migliorare passando da domanda ad affermazione (es. "Why Try Britannica
  Online?" → "Get Unlimited Access to all 32 Volumes of Encyclopedia Britannica during your FREE TRIAL", +103%) e
  attribuisce il problema al focus sull'azienda. Janét et al. 2020: il formato a domanda non ha cambiato la scelta
  degli articoli ma è stato giudicato il meno credibile. Conductor: la domanda è il formato meno preferito.
- **Come si scrive.** Trasforma il problema in una domanda di riconoscimento ("Paghi ancora…?", "Anche tu…?"), poi
  fai seguire la risposta come promessa. Evita domande aperte a cui il lettore non sa rispondere.
- **Template.** `esempio nostro`
  - "Ancora [dolore] ogni [frequenza]?" + sub "[Prodotto] [risultato]."
  - "Hai [situazione]? [Beneficio] in [tempo]."
  - "Quanto ti costa davvero [abitudine]?" (solo per contenuti)
- **Esempi reali.** Perdenti nei test MECLABS: "Why trade Forex with ForexTrading.com?", "Why do 10,000 Event Planners
  Choose RegOnline?", "Why Try Britannica Online?"; vincenti: "Let your events manage themselves", la headline
  Britannica sopra ([MarketingExperiments](https://marketingexperiments.com/research-topics/copywriting-research-topics/question-based-headlines.html)).
- **In italiano.** In italiano la domanda retorica è frequente nella pubblicità e quindi riconosciuta come tale;
  il punto interrogativo in headline va bene, il doppio "?!" no.
- **Evidenza.** Mista: FORTE moderata per la lettura (Lai & Farbrot, Social Influence 9(4):289–299) e per la
  credibilità (Janét et al. 2020), PRACTITIONER contro le domande centrate sull'azienda (MECLABS).
- **Errori comuni.** "Cerchi un commercialista?" (risposta: sì, ma cosa mi dai?); domande in serie nelle H2.
- **Collegamenti.** CP-022, CP-061, HL-012, HL-017.
- **Fonti.** [Lai & Farbrot 2014](https://doi.org/10.1080/15534510.2013.847859); [Janét et al. 2020](https://doi.org/10.1080/17512786.2020.1805794);
  [MarketingExperiments](https://marketingexperiments.com/research-topics/copywriting-research-topics/question-based-headlines.html);
  [MarketingExperiments 2012](https://marketingexperiments.com/copywriting/common-headline-errors).

### HL-035 · Curiosità: un vuoto preciso, con un beneficio dentro

- **Regola.** Una headline di curiosità deve essere abbastanza concreta da far capire di cosa parla e lasciare aperto
  un solo punto (il come, il quale, il perché), con un beneficio leggibile. Sulla landing il vuoto si chiude nelle
  prime 2–3 righe. Curiosità pura (niente beneficio, niente argomento) solo per traffico unaware e con test.
- **Perché funziona.** Aubin Le Quéré & Matias 2025, meta-analisi registrata su 8.977 esperimenti di headline: la
  relazione tra concretezza e clic è curvilinea; quando le headline sono troppo vaghe, più concretezza aumenta i
  clic; quando sono troppo concrete, la riduce. Qiu & Golman 2024 su oltre 100.000 articoli WeChat: si clicca di più
  quando la headline suscita una domanda saliente e un tema sorprendente, ma i clic correlano lievemente in negativo
  con il rapporto like/clic. Kuiken et al. 2017 (Blendle): la maggior parte delle "clickbait features" aumenta i clic,
  ma non bastano a prevedere l'efficacia. Caples: tutte le sue 10 headline fallite erano "primarily curiosity
  headlines"; la curiosità è utile solo combinata con news o interesse personale (CP-023, CP-025).
- **Come si scrive.** Scrivi prima la versione riassuntiva ("Il motivo per cui le fatture arrivano tardi è lo SDI"),
  poi togli un solo elemento e lascialo come vuoto ("Il vero motivo per cui le fatture arrivano tardi"). Se togliendo
  l'elemento sparisce anche il beneficio, hai tolto troppo.
- **Template.** `esempio nostro`
  - "Il vero motivo per cui [problema comune]"
  - "La [cosa] che [gruppo di successo] fa e [gruppo del lettore] no"
  - "Perché [comportamento controintuitivo] [risultato]"
  - "[Risultato] con una sola modifica a [oggetto]"
- **Esempi reali.** Caples, headline fallite: "THE TROUBLE WITH MANY MARRIED MEN IS…", "ARE YOU LIVING IN A
  CIRCLE?" (cap. 4).
- **In italiano.** "Il segreto di…", "Non crederai a…" sono marcatori di clickbait per il lettore italiano: usa "il
  vero motivo", "cosa cambia se", "l'errore che".
- **Evidenza.** FORTE (Aubin Le Quéré & Matias 2025; Qiu & Golman 2024; Kuiken et al. 2017) per i clic su news;
  CONVENZIONE (Caples) per la vendita.
- **Errori comuni.** Vuoto non chiuso nella pagina; curiosità su traffico caldo che vuole solo il prezzo.
- **Collegamenti.** CP-023, CP-025, CP-047, CP-048, HL-018, HL-042.
- **Fonti.** [Aubin Le Quéré & Matias 2025](https://doi.org/10.1038/s41598-024-81575-9); [Qiu & Golman 2024](https://doi.org/10.1002/acp.4195);
  [Kuiken et al. 2017](https://doi.org/10.1080/21670811.2017.1279978); Caples cap. 4 (abstract dei paper verificati via
  OpenAlex).

### HL-036 · Headline-testimonianza e citazione tra virgolette

- **Regola.** Una headline tra virgolette è la frase di un cliente (o di una fonte autorevole) con un risultato
  specifico, 6–16 parole, con nome e ruolo subito sotto. Mai inventata, mai riscritta oltre il taglio. Funziona per
  pagine problem aware, prodotti con molto scetticismo, servizi.
- **Perché funziona.** Ogilvy: "When you put your headline in quotes, you increase recall by an average of 28 per
  cent". Caples, formula 26: "Use a testimonial-style headline". Beachway: la headline vincente era una frase presa
  da una recensione Amazon (HL-017). La voce di un pari è più credibile della voce del venditore (SP-007, CP-076).
- **Come si scrive.** Cerca nelle recensioni la frase che contiene il risultato e il prima/dopo; tagliala alla parte
  più forte; mettila tra virgolette tipografiche; firma con nome, ruolo, città o azienda; se possibile foto.
- **Template.** `esempio nostro` (struttura, da riempire con frasi reali)
  - "«[Risultato con numero] in [tempo]. [Commento breve].»" — Nome, ruolo
  - "«Pensavo che [obiezione]. Mi sbagliavo: [risultato].»" — Nome, città
  - "«[Frase sul problema che il prodotto ha tolto].»" — Nome
- **Esempi reali.** Caples, formula 26: "LET ME TELL YOU HOW I REDUCED FOR KEEPS"; "WHY I CRIED AFTER THE CEREMONY"
  (cap. 5).
- **In italiano.** Usa le virgolette basse «» o le alte curve " ", non il doppio apice dritto. Il punto va dentro le
  virgolette se chiude la frase citata. La firma con il solo nome di battesimo sembra inventata: nome e iniziale del
  cognome, più ruolo o città.
- **Evidenza.** CONVENZIONE (Ogilvy: dato di ricordo su stampa; Caples) + PRACTITIONER (Beachway).
- **Errori comuni.** Citazione generica ("Ottimo servizio!"); citazione senza firma; frase "migliorata" dal marketing.
- **Collegamenti.** CP-030, CP-031, CP-076, SP-007, HL-017, `featured-testimonial`, `testimonial-card`.
- **Fonti.** Ogilvy 1983 cap. 7; Caples cap. 5; [Copyhackers 2014](https://copyhackers.com/2014/10/amazon-review-mining/).

### HL-037 · Headline di notizia: solo con una notizia vera e datata

- **Regola.** "Nuovo", "Da oggi", "Finalmente", "Presentiamo" vanno in headline (o in eyebrow) solo se c'è una novità
  vera: prodotto, funzione, prezzo, disponibilità, risultato pubblicato. Indica quando ("da marzo 2027", "da oggi").
  Dopo 3–6 mesi la novità non lo è più: togli la parola.
- **Perché funziona.** Ogilvy: "Headlines which contain news are sure-fire"; gli annunci con news "are recalled by 22
  per cent more people" e non vanno scartate parole come "introducing, now, suddenly". Caples, prime 8 formule
  dedicate alle news ("Begin your headline with the word 'Introducing'", "Announcing", "New", "Now", "At last") e
  classe 2 delle sue headline vincenti (CP-017, CP-018).
- **Come si scrive.** La notizia in testa, il beneficio della notizia subito dopo: "Nuovo: [cosa] che [beneficio]".
  Se la notizia è un miglioramento, di' cosa cambia per il cliente, non cosa avete fatto voi.
- **Template.** `esempio nostro`
  - "Nuovo: [funzione] che [beneficio], da [data]"
  - "Da oggi [prodotto] [fa X] anche [condizione nuova]"
  - "Finalmente [risultato atteso] senza [difetto noto]"
  - Eyebrow: "Novità · [mese anno]"
- **Esempi reali.** Caples, formula 1: "INTRODUCING THE ALL-NEW FORD TAURUS"; formula 2: "ANNOUNCING A NEW
  DICTIONARY" (cap. 5). Ogilvy: Campbell's Soup "on the rocks" come esempio di "new way to use an old product".
- **In italiano.** "Novità" e "Nuovo" sono naturali; "Presentiamo" è formale e lungo; "Introducing" non si traduce
  con "Introduciamo". "Finalmente" funziona se il pubblico aspettava davvero quella cosa.
- **Evidenza.** CONVENZIONE (Ogilvy: ricordo su stampa; Caples: risposta tracciata, senza numeri per singola formula).
- **Errori comuni.** "Nuovo" fisso sulla home da due anni; novità che interessa l'azienda e non il cliente
  ("Abbiamo rinnovato il sito").
- **Collegamenti.** CP-017, CP-018, HL-009, HL-014, `announcement-bar`, `badge`.
- **Fonti.** Ogilvy 1983 cap. 7; Caples cap. 5.

## Headline di prezzo, di garanzia e di chiusura

### HL-038 · Headline della sezione prezzi: inquadra il valore prima della cifra

- **Regola.** La H2 della sezione prezzi non è "Prezzi" né "Piani": è una frase di 4–12 parole che fa una di queste
  cose: (a) riduce il rischio ("Prova 30 giorni, poi scegli"), (b) inquadra il costo su un'unità piccola o su
  un'alternativa ("Meno di un caffè al giorno", PT-009), (c) dice per chi è ogni piano ("Un piano per ogni fase dello
  studio"), (d) ripete l'offerta a tempo (HL-014). Il prezzo in sé sta nella tabella (PT-005).
- **Perché funziona.** Highrise: sulla pagina dei piani "30-day Free Trial" come headline ha battuto la headline-
  istruzione "Start a Highrise Account" del 30%; la seconda classificata (+27%) metteva in sub "pay as you go, no long
  term contracts, no hidden fees, no surprises". Le regole di presentazione del prezzo sono in PT-001…PT-018.
- **Come si scrive.** Individua l'obiezione principale sul prezzo (troppo caro, vincolo, sorprese) e rispondi in
  headline; nella sub metti le condizioni (disdetta, IVA, rinnovo).
- **Template.** `esempio nostro`
  - "Prova gratis 30 giorni su tutti i piani"
  - "Un prezzo chiaro, senza vincoli: disdici quando vuoi"
  - "[Prezzo/giorno] per [risultato]"
  - "Si ripaga con [N] [unità di valore] al mese"
  - "Scegli in base a [criterio del cliente], non alle funzioni"
- **Esempi reali.** Highrise 2009: "30-day Free Trial on all accounts" + sub "pay as you go…"
  ([37signals](https://signalvnoise.com/posts/1525-writing-decisions-headline-tests-on-the-highrise-signup-page)).
- **In italiano.** Specifica "IVA inclusa" o "+ IVA" vicino alla headline per il B2C; nel B2B "+ IVA" è atteso.
  "Senza vincoli" e "disdici quando vuoi" sono le formule più chiare per la disdetta.
- **Evidenza.** PRACTITIONER (Highrise, test su 4.000 page view, headline e sub cambiate insieme).
- **Errori comuni.** H2 "Prezzi"; promessa di "nessun costo nascosto" smentita dal checkout.
- **Collegamenti.** CP-083, PT-001, PT-005, PT-009, PT-010, PT-014, HL-014, `pricing-tiers`, `price-display`,
  `billing-toggle`.
- **Fonti.** [37signals 2009](https://signalvnoise.com/posts/1525-writing-decisions-headline-tests-on-the-highrise-signup-page).

### HL-040 · Headline di chiusura: ripeti la promessa e togli l'ultimo freno

- **Regola.** La headline dell'ultima sezione prima della CTA finale (closing) riprende la promessa del hero con
  parole diverse e aggiunge l'elemento che fa decidere adesso: rischio azzerato (garanzia), costo dell'attesa,
  scadenza vera, o semplicità del passo. 5–14 parole. Non introduce promesse nuove.
- **Perché funziona.** Chi arriva in fondo ha letto l'argomento; serve la sintesi e una ragione per agire ora
  (CP-069 sul P.S., CP-084 sull'urgenza, CP-083 sul loss frame). La ripetizione della promessa aumenta familiarità e
  credibilità percepita (CP-080, illusory truth).
- **Come si scrive.** (1) Riscrivi la headline del hero in forma di conclusione ("Ora puoi…"). (2) Aggiungi un solo
  freno tolto. (3) Sub di una frase con garanzia o scadenza. (4) CTA identica a quella del hero (CTA-009).
- **Template.** `esempio nostro`
  - "Pronto a [risultato]? Hai 30 giorni per decidere se fa per te"
  - "Ogni mese senza [prodotto] ti costa [costo stimato]"
  - "[Risultato] da lunedì: ti serve solo [passo minimo]"
  - "Le iscrizioni chiudono [data]: [risultato] parte da qui"
- **Esempi reali.** Struttura presente in molte sales letter classiche; il P.S. è trattato in CP-069 e nel file
  `formulas/ps-closing.md`.
- **In italiano.** "Pronto a…?" è diventato formula; meglio una frase che nomina il risultato specifico. "Non
  aspettare" senza ragione suona da televendita.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** Closing con headline generica ("Inizia oggi!"); nuova promessa mai menzionata sopra; scadenza
  finta (US-003, tag DP).
- **Collegamenti.** CP-069, CP-080, CP-083, CP-084, CTA-009, US-001, US-003, `closing-cta`, `guarantee`,
  `countdown`.
- **Fonti.** CP-069; CP-080; CP-084.

## Test e misura delle headline

### HL-041 · Testa le headline: angoli diversi, una metrica di business, campione sufficiente

- **Regola.** Testa la headline per prima tra gli elementi di copy, con 2–4 varianti di angolo diverso (HL-008), su
  una metrica di business (lead, trial, acquisti), non solo sul clic. Prima di lanciare calcola il campione per
  l'effetto minimo che ti interessa e lascia girare il test fino a raggiungerlo (almeno 1–2 cicli settimanali).
- **Perché funziona.** Le differenze tra headline possono essere enormi (Caples: 19½ volte; MECLABS: +816% passando
  da titolo a headline di valore) ma i modelli linguistici prevedono il vincitore di una coppia di headline solo al
  54% (Gligorić et al. 2023) e Hagar et al. 2021, su "hundreds of thousands of headline A/B tests run by hundreds of
  news publishers", concludono che "any particular headline writing approach has only a marginal impact". La regola
  generale alza la media; solo il test sceglie. Beachway mostra perché misurare il passo successivo: la headline ha
  cambiato anche i form inviati nella pagina dopo.
- **Come si scrive.** (1) Ipotesi scritta ("l'angolo problema batte l'angolo risultato perché il traffico è problem
  aware"). (2) Varianti che differiscono per angolo, non per una parola. (3) Metrica primaria a valle del clic. (4)
  Campione calcolato prima, niente stop al primo picco. (5) Registra vincitore, perdenti e contesto.
- **Template.** `esempio nostro` (scheda di test)
  - Ipotesi: "Se [cambio], allora [metrica] aumenta perché [ragione dal VOC]"
  - Variante A: angolo risultato · Variante B: angolo problema · Variante C: angolo prova
  - Metrica: [conversione a trial/lead/ordine]; guardrail: [qualità lead, rimborsi]
- **Esempi reali.** Highrise 2009: 5 combinazioni headline+sub, 4.000 page view, misurato il clic sul bottone di
  iscrizione; gli autori ammettono che cambiare insieme headline e sub è "not quite as informative or scientific"
  ([37signals](https://signalvnoise.com/posts/1525-writing-decisions-headline-tests-on-the-highrise-signup-page)).
  Il secondo articolo della serie Highrise descrive il calcolo del campione per rilevare una differenza del 10%
  ([37signals 2011](https://signalvnoise.com/posts/2983-behind-the-scenes-ab-testing-part-2-how-we-test)).
- **In italiano.** Con traffico italiano spesso basso (PMI, locali), un A/B classico richiede mesi: usa il test dei 5
  secondi (ATF-014), il message testing su panel (Wynter, CP-091) o il test degli annunci (HL-030) per scegliere
  l'angolo, poi conferma sulla landing.
- **Evidenza.** FORTE (Gligorić et al. 2023, Hagar et al. 2021, su news) + PRACTITIONER (MECLABS, 37signals).
- **Errori comuni.** Testare "Scopri" contro "Esplora"; fermare il test dopo 3 giorni; dichiarare vincitore sul CTR
  dell'annuncio.
- **Collegamenti.** CP-016, CP-053, ATF-014, HL-008, HL-030, `hero`.
- **Fonti.** [Gligorić et al. 2023](https://doi.org/10.1371/journal.pone.0281682); [Hagar et al. 2021](https://doi.org/10.1080/21670811.2021.1984266)
  (abstract verificato via OpenAlex); [37signals 2009](https://signalvnoise.com/posts/1525-writing-decisions-headline-tests-on-the-highrise-signup-page).

### HL-042 · Clickbait in landing: l'effetto a breve e il conto dopo (DP)

- **Regola.** Tecnica catalogata: headline che promettono più di quanto la pagina mantiene (vuoto senza beneficio,
  "non crederai", esagerazione) alzano i clic e possono abbassare tutto ciò che viene dopo. Se la usi, misura la
  conversione a valle e la qualità (rimborsi, disdette), non il CTR. Tag `DP` quando la promessa non è mantenuta.
- **Perché funziona.** Kuiken et al. 2017: la maggior parte delle caratteristiche da clickbait aumenta i clic.
  Facebook 2014: nell'80% dei casi le persone preferivano headline che le aiutavano a decidere se leggere prima di
  cliccare, e il News Feed iniziò a penalizzare il clickbait (CP-025); BuzzSumo collega il calo delle frasi
  emotive tra le headline più condivise a quel cambio di algoritmo del 2017. Qiu & Golman 2024: la curiosità aumenta i
  clic ma i clic correlano lievemente in negativo con il gradimento dopo la lettura. Banerjee & Urminsky 2025: con
  lettori che cercano credibilità, il linguaggio negativo viene letto come manipolazione.
- **Come si scrive.** Se vuoi un'apertura forte, tieni la promessa specifica e mantienila entro la prima schermata:
  test di Marketing Examples, "Would you feel cheated if the content breaks the promise?" (CP-025).
- **Template.** `esempio nostro` (versione onesta di aperture forti)
  - Invece di "Non crederai a cosa è successo alle sue vendite" → "Come [cliente] ha [risultato] in [tempo]"
  - Invece di "Il trucco che le banche odiano" → "Il costo che la tua banca non ti mostra (e come vederlo)"
- **Esempi reali.** Policy Facebook 2014, *News Feed FYI: Click-baiting* ([about.fb.com](https://about.fb.com/news/2014/08/news-feed-fyi-click-baiting/)).
- **In italiano.** Il lettore italiano associa le formule da clickbait ai siti di gossip e alle truffe online; nei
  settori di fiducia (salute, soldi, B2B) l'effetto negativo è più probabile.
- **Evidenza.** FORTE sull'aumento dei clic (Kuiken et al. 2017) e sui segnali di backfire (Qiu & Golman 2024;
  Banerjee & Urminsky 2025, preprint); CONVENZIONE per l'effetto sulla conversione a valle (nessun A/B pubblico
  verificato su landing).
- **Errori comuni.** Ottimizzare l'annuncio sul CTR e scoprire che il costo per lead è salito.
- **Collegamenti.** CP-023, CP-025, HL-031, HL-035, `popup`.
- **Fonti.** [Kuiken et al. 2017](https://doi.org/10.1080/21670811.2017.1279978); [Facebook 2014](https://about.fb.com/news/2014/08/news-feed-fyi-click-baiting/);
  [Qiu & Golman 2024](https://doi.org/10.1002/acp.4195); [Banerjee & Urminsky 2025](https://doi.org/10.31219/osf.io/fxp7g_v1);
  [BuzzSumo](https://buzzsumo.com/blog/most-shared-headlines-study/).

### HL-043 · Tipografia della headline: maiuscole, punto, a capo

- **Regola.** Headline in tondo con iniziale maiuscola (sentence case), non tutta in maiuscolo sopra le 4–5 parole;
  niente punto finale salvo headline in due frasi; a capo su mobile controllati (nessuna riga che finisce con
  preposizione o articolo); una sola parola o frase evidenziata con peso o colore, mai con il sottolineato.
- **Perché funziona.** Ogilvy: "capitals retard reading… tend to be read letter by letter" (cita Tinker) e il punto
  finale "stop the reader dead in his tracks". Conductor (sondaggio): i rispondenti "strongly preferred sentence
  case", anche se 1 su 5 preferiva il maiuscolo. Caples sull'evidenziare parole che reggono da sole (HL-013).
- **Come si scrive.** Scrivi la headline in sentence case; prova le larghezze 320, 390, 768 px; usa `text-wrap:
  balance` e `&nbsp;` tra numero e unità ("30&nbsp;giorni"); evita gli a capo forzati con `<br>` che rompono su
  altri schermi.
- **Template.** `esempio nostro`
  - Due frasi con punto: "Fatture in 30 secondi. Il resto lo fa lo SDI."
  - Una frase, nessun punto: "Fatture elettroniche in 30 secondi"
- **Esempi reali.** HelloFresh Italia usa il maiuscolo integrale su 9 parole ("LA BOX RICETTE ITALIANA CHE TI SVOLTA
  LA CENA", [hellofresh.it](https://www.hellofresh.it), 15/11/2026): è una scelta di brand che va contro la regola di
  leggibilità.
- **In italiano.** Il Title Case all'inglese ("Le Fatture In 30 Secondi") è un errore in italiano: solo iniziale e
  nomi propri. Le headline in due frasi con punto sono comuni nel tono di voce italiano attuale e accettabili.
- **Evidenza.** CONVENZIONE (Ogilvy, Caples) + PRACTITIONER (Conductor, sondaggio di preferenza).
- **Errori comuni.** Title Case; maiuscolo su 12 parole; headline sovrapposta a una foto senza contrasto.
- **Collegamenti.** HL-003, HL-013, VH-020, ATF-001, `hero`.
- **Fonti.** Ogilvy 1983, capitolo sulla tipografia ([archive.org](https://archive.org/details/ogilvy-david-ogilvy-on-advertising-2013-1985-knopf-doubleday-publishing-group-vi));
  [Moz/Conductor 2013](https://moz.com/blog/5-data-insights-into-the-headlines-readers-click).

## Miti sulle headline

### HL-044 · Mito: "i numeri dispari funzionano meglio" (e "il numero magico")

- **Regola.** Non scegliere un numero perché è dispari o "magico". Scegli il numero vero di elementi; se puoi
  decidere, preferisci numeri piccoli in cifre (HL-033).
- **Perché funziona.** Il dato spesso citato ("i numeri dispari danno +20% di CTR", attribuito a uno studio di
  Outbrain) non è verificabile: la pagina originale di Outbrain non è raggiungibile e non risulta archiviata (vedi
  anche CP-024 per lo studio Outbrain sui superlativi, anch'esso non verificabile). L'unico dato aperto e ampio sui
  numeri, BuzzSumo su 100 milioni di headline, non trova preferenza: "nine of the top 20 numbers are odd, while 11
  are even". L'effetto documentato è la presenza del numerale, non la parità (Peters et al. 2026).
- **Come si scrive.** Conta, poi scrivi il numero in cifre.
- **Template.** `esempio nostro`: "[N reale] [oggetti] per [risultato]".
- **Esempi reali.** BuzzSumo: il numero più usato tra le headline più condivise è 10.
- **In italiano.** Nessuna differenza nota.
- **Evidenza.** MITO (fonte originale non verificabile; dati disponibili contrari).
- **Errori comuni.** Tagliare un elemento utile per arrivare a 7.
- **Collegamenti.** CP-021, HL-005, HL-033.
- **Fonti.** [BuzzSumo](https://buzzsumo.com/blog/most-shared-headlines-study/); [Peters et al. 2026](https://doi.org/10.1038/s41598-026-77133-0).

### HL-045 · Mito: "l'80% legge solo la headline" e "la headline ideale ha 6 parole / 65 caratteri"

- **Regola.** Non usare queste cifre per decidere lunghezza o priorità. La headline conta molto, ma la lunghezza si
  sceglie per pubblico e spazio (HL-003) e si testa (HL-041).
- **Perché funziona.** (1) "8 out of 10 people will read headline copy, but only 2 out of 10 will read the rest" è
  scritto da Copyblogger senza fonte ("Here are some interesting statistics") e poi ripreso da Moz/Conductor come
  "According to some sources". Il dato verificabile più vicino è Ogilvy, da ricerche di readership su stampa:
  "five times as many people read the headlines as read the body copy", cioè circa 1 su 5 legge il testo: è un
  rapporto, non "80% legge solo la headline", e riguarda annunci stampa degli anni 1960–80. Sul web NN/g misura che
  si legge al massimo il 28% delle parole di una pagina (più probabile il 20%), che è un'altra cosa. (2) "6 parole":
  BuzzSumo stessa scrive "Don't be fooled by outdated studies that tell you to write snappy six word headlines";
  (3) "11 parole / 65 caratteri" è la lunghezza mediana delle headline più condivise su Facebook e Twitter nel
  2019–2020 per BuzzSumo (era 15 parole / 95 caratteri nel 2017): un dato osservazionale sulla condivisione di
  articoli, non sulla conversione di landing. Upworthy: lunghezza associata positivamente ai clic (Gligorić et al.
  2023); Ogilvy riporta dati in entrambe le direzioni.
- **Come si scrive.** Usa i range di HL-003 come punto di partenza, poi testa.
- **Template.** `esempio nostro`: corta (≤ 8 parole) contro lunga (15–20 parole), stesso angolo.
- **Esempi reali.** Copyblogger, *How to Write Magnetic Headlines* ([Wayback 2013](https://web.archive.org/web/20130116112310/http://www.copyblogger.com/magnetic-headlines/));
  Moz 2013, "80% of readers never make it past the headline" ([moz.com](https://moz.com/blog/5-data-insights-into-the-headlines-readers-click)).
- **In italiano.** I range in caratteri inglesi non valgono per l'italiano, più lungo del 15–30% (HL-003).
- **Evidenza.** MITO (80% senza fonte primaria; "6 parole" smentito dalla fonte che lo riporta; "65 caratteri"
  frainteso nel contesto).
- **Errori comuni.** Tagliare una headline chiara a 6 parole; citare "l'80%" in una presentazione al cliente.
- **Collegamenti.** CP-016, HL-003, HL-041.
- **Fonti.** Ogilvy 1983 cap. 7; [NN/g 2008](https://www.nngroup.com/articles/how-little-do-users-read/);
  [BuzzSumo](https://buzzsumo.com/blog/most-shared-headlines-study/); [Gligorić et al. 2023](https://doi.org/10.1371/journal.pone.0281682).

## Miti e citazioni sbagliate

- **"L'80% legge solo la headline, il 20% il resto."** Senza fonte primaria (Copyblogger, ripreso da Moz "according to
  some sources"). Il dato verificabile è il rapporto 5:1 di Ogilvy su stampa. Vedi HL-045.
- **"La headline ideale ha 6 parole" / "65 caratteri".** Il primo è smentito da BuzzSumo stessa; il secondo è la
  lunghezza delle headline più condivise sui social 2019–2020, non una regola di conversione. Vedi HL-045.
- **"I numeri dispari danno +20% di clic".** Studio Outbrain non reperibile; BuzzSumo non trova differenza pari/dispari.
  Vedi HL-044.
- **"Le parole negative aumentano sempre i clic."** Vero in media su Upworthy (Robertson et al. 2023), non in media
  su 398 piattaforme (Banerjee & Urminsky 2025): dipende dagli obiettivi del lettore. Vedi HL-031.
- **"Le headline a domanda funzionano di più."** Più lettura in due esperimenti (Lai & Farbrot), minore credibilità
  (Janét et al. 2020), perdenti nei test MECLABS quando la domanda riguarda l'azienda. Vedi HL-034.
- **"Basta seguire le formule e la headline vince."** I modelli linguistici prevedono il vincitore al 54% (Gligorić et
  al. 2023); Hagar et al. 2021: "only a marginal impact" per ogni approccio. Vedi HL-041.
- **Ogilvy "90% del budget sprecato".** La frase completa è: "unless your headline sells your product, you have wasted
  90 per cent of your money", deduzione dal rapporto 5:1, non una misura.

## Fonti verificate

| Autore | Titolo | Anno | Tipo | URL | Stato | Note |
|---|---|---|---|---|---|---|
| David Ogilvy | *Ogilvy on Advertising*, cap. 7 e tipografia | 1983 | libro | https://archive.org/details/ogilvy-david-ogilvy-on-advertising-2013-1985-knopf-doubleday-publishing-group-vi | verificata | testo integrale letto: 5×, +22% news, +28% virgolette, −20% headline cieche, città, maiuscole, punto finale |
| John Caples (rev. Fred Hahn) | *Tested Advertising Methods*, 5ª ed. | 1997 | libro | https://archive.org/details/tested-advertising-methods | verificata | cap. 1 (19½×), cap. 2–4 (classi, 10 headline fallite, 5 regole, headline lunghe), cap. 5 (35 formule), cap. 14, cap. 18 p. 263 ("Car Owners!" +20%) |
| Robertson, Pröllochs, Schwarzenegger, Pärnamets, Van Bavel, Feuerriegel | Negativity drives online news consumption | 2023 | paper (Nature Human Behaviour) | https://doi.org/10.1038/s41562-023-01538-4 | verificata | abstract via OpenAlex; pagina Nature 406 al fetch |
| Matias, Munger, Aubin Le Quéré, Ebersole | The Upworthy Research Archive | 2021 | dataset paper (Scientific Data) | https://doi.org/10.1038/s41597-021-00934-7 | verificata | abstract via OpenAlex |
| Gligorić, Lifchits, West, Anderson | Linguistic effects on news headline success (Registered Report) | 2023 | paper (PLOS ONE) | https://doi.org/10.1371/journal.pone.0281682 | verificata | testo integrale letto: 24.333 coppie, accuratezza 54%, β per emozioni, lunghezza, pronomi |
| Banerjee, Urminsky | The Language That Drives Engagement: A Systematic Large-scale Analysis of Headline Experiments | 2022/2025 | paper (Marketing Science 44(3):566–592) | https://doi.org/10.1287/mksc.2021.0018 | verificata (solo abstract) | abstract SSRN via Wayback; risultati dettagliati (es. curiosità) non letti: nessun numero riportato |
| Banerjee, Urminsky | Rethinking the Negativity Bias Online | 2025 | preprint (OSF) | https://doi.org/10.31219/osf.io/fxp7g_v1 | verificata | abstract via OpenAlex: >150.000 test, 398 piattaforme, nessun effetto medio |
| Peters, Markowitz, Shoots-Reinhard, Ely | Numerals in news headlines act as an information-gateway signal | 2026 | paper (Scientific Reports) | https://doi.org/10.1038/s41598-026-77133-0 | verificata | abstract via OpenAlex: +3,6% WaPo, +5,2% Upworthy, n = 765 |
| Aubin Le Quéré, Matias | When curiosity gaps backfire | 2025 | paper (Scientific Reports) | https://doi.org/10.1038/s41598-024-81575-9 | verificata | abstract via OpenAlex: 8.977 esperimenti, relazione curvilinea |
| Qiu, Golman | Curiosity in news consumption | 2024 | paper (Applied Cognitive Psychology) | https://doi.org/10.1002/acp.4195 | verificata | abstract via OpenAlex |
| Kuiken, Schuth, Spitters, Marx | Effective Headlines of Newspaper Articles in a Digital Environment | 2017 | paper (Digital Journalism) | https://doi.org/10.1080/21670811.2017.1279978 | verificata | abstract via OpenAlex |
| Lai, Farbrot | What makes you click? The effect of question headlines on readership | 2014 | paper (Social Influence 9(4):289–299) | https://doi.org/10.1080/15534510.2013.847859 | verificata | abstract e metadati Crossref |
| Janét, Richards, Landrum | Headline Format Influences Evaluation of, but Not Engagement with, Environmental News | 2020 | paper (Journalism Practice) | https://doi.org/10.1080/17512786.2020.1805794 | verificata | abstract via OpenAlex |
| Hagar, Diakopoulos, DeWilde | Anticipating Attention: On the Predictability of News Headline Tests | 2021 | paper (Digital Journalism) | https://doi.org/10.1080/21670811.2021.1984266 | verificata | abstract via OpenAlex |
| MarketingExperiments (Burstein) | Copywriting: 5 common headline errors | 2012 | test A/B (practitioner) | https://marketingexperiments.com/copywriting/common-headline-errors | verificata | +816%, +103%, +88%, +16% |
| MarketingExperiments (Johnson) | See immediate lifts by applying these 5 principles to your headlines | 2015 | test A/B (practitioner) | https://marketingexperiments.com/copywriting/copywriting-see-immediate-lifts-by-applying-these-5-principles-to-your-headlines | verificata | 10 headline, "Get Paid to Take Free Surveys", +58% visibilità |
| MarketingExperiments (Cheney) | Do question headlines work? | n.d. | articolo (practitioner) | https://marketingexperiments.com/research-topics/copywriting-research-topics/question-based-headlines.html | verificata | 3 casi domanda → affermazione |
| MarketingExperiments | Headline Optimization (web clinic) | 2011 | articolo | https://marketingexperiments.com/conversion-marketing/optimizing-headlines-2 | verificata | headline + riduzione frizione +10,4%; principio "point-first" |
| Wingify/VWO | Movexa Changed Its Headline Messaging And Increased Purchases By 90% | 2019 | case study vendor | https://wingify.com/success-stories/movexa/ | verificata | +89,97%, significatività 98% |
| Jason Fried (37signals) | Writing Decisions: Headline tests on the Highrise signup page | 2009 | test A/B | https://signalvnoise.com/posts/1525-writing-decisions-headline-tests-on-the-highrise-signup-page | verificata | +30%, +27%, +15%, +7%; 4.000 page view |
| Noah (37signals) | Behind the scenes: A/B testing part 2 | 2011 | articolo | https://signalvnoise.com/posts/2983-behind-the-scenes-ab-testing-part-2-how-we-test | verificata | metodo e calcolo campione |
| Joanna Wiebe (Copyhackers) | Amazon review mining for copywriting | 2014 | test A/B (practitioner) | https://copyhackers.com/2014/10/amazon-review-mining/ | verificata | >400% clic, >20% form |
| Jennifer Pepper (Unbounce) | Dynamic text on a landing page… 31.4% | 2018 | test A/B (practitioner) | https://unbounce.com/landing-page-examples/built-using-unbounce/dynamic-text-a-b-test/ | verificata | DTR sul verbo |
| Oli Gardner (Unbounce) | 98% Of Your Paid Ads Are A Colossal Waste of Money | 2013 | articolo | https://unbounce.com/ppc/poor-message-match/ | verificata | osservazione informale |
| Jakob Nielsen (NN/g) | First 2 Words: A Signal for the Scanning Eye | 2009 | studio usabilità | https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/ | verificata | 80 partecipanti, 20 link, ~2 parole |
| Jakob Nielsen (NN/g) | How Little Do Users Read? | 2008 | articolo su studio | https://www.nngroup.com/articles/how-little-do-users-read/ | verificata | 28% max, 20% probabile (Weinreich et al. 2008) |
| Loranger, Nielsen (NN/g) | Microcontent: A Few Small Words Have a Mega Impact | 2017 | linee guida | https://www.nngroup.com/articles/microcontent-how-to-write-headlines-page-titles-and-subject-lines/ | verificata | title 40–60 caratteri |
| Hoa Loranger (NN/g) | Headings Are Pick-Up Lines | 2015 | linee guida | https://www.nngroup.com/articles/headings-pickup-lines/ | verificata | headline fuori contesto, specificità |
| Nathan Safran (Moz/Conductor) | 5 Data Insights into the Headlines Readers Click | 2013 | sondaggio | https://moz.com/blog/5-data-insights-into-the-headlines-readers-click | verificata | preferenze dichiarate, non clic; cita l'80% senza fonte |
| Copyblogger | How to Write Magnetic Headlines | 2013 (Wayback) | blog | https://web.archive.org/web/20130116112310/http://www.copyblogger.com/magnetic-headlines/ | verificata | origine dell'"8 su 10", senza fonte |
| BuzzSumo | 100m Articles Analyzed: What You Need To Write The Best Headlines | 2021 (agg. 2023) | analisi osservazionale | https://buzzsumo.com/blog/most-shared-headlines-study/ | verificata | 11 parole/65 caratteri; pari/dispari 11/9 |
| Facebook | News Feed FYI: Click-baiting | 2014 | policy | https://about.fb.com/news/2014/08/news-feed-fyi-click-baiting/ | verificata (via CP-025) | 80% preferenza |
| Google | About responsive search ads | 2026 | documentazione | https://support.google.com/google-ads/answer/7684791?hl=en | verificata | 30/90 caratteri, 15 headline |
| W3C (Richard Ishida, dati IBM) | Text size in translation | n.d. | linee guida i18n | https://www.w3.org/International/articles/article-text-size | verificata | espansione EN→lingue europee |
| Outbrain | "The surprising truth behind numbered headlines" (numeri dispari) | n.d. | blog | https://www.outbrain.com/blog/the-surprising-truth-behind-numbered-headlines-and-the-number-you-should-use/ | non trovata | 406 al fetch, nessuna copia Wayback: numero non usato |
| Siti citati per le H1 (Stripe, Fatture in Cloud, Satispay, Calendly, Linear, Notion, Mailchimp, Wynter, April Dunford, GrowthMentor, Julian Shapiro, Copyhackers, Acquisition.com, MailerLite, Prima, HelloFresh, Cortilia, Allbirds, Gymshark, Dental Pro, Treatwell) | home page | 2026 | pagine live | URL nelle schede | verificata | H1 e title letti il 15/11/2026 |
