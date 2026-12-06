# Strutture di pagina (page structures)

Quanto deve essere lunga una pagina, con che ritmo si alternano le sezioni e quali sequenze di sezioni sono
documentate per ogni tipo di pagina: sales page, offer page, VSL, SaaS, PDP, lead gen, servizi, personal brand,
booking, quiz, webinar. Ogni scheda di sequenza dà l'elenco ordinato delle sezioni. Per la prima schermata vedi
[above-the-fold.md](./above-the-fold.md), per i bottoni [cta-buttons.md](./cta-buttons.md). Prefisso ID: `PS`.

Legenda forza dell'evidenza: **FORTE** (studi peer-reviewed, replicati o dataset molto grandi) · **PRACTITIONER**
(singolo A/B test, dati di agenzia o vendor) · **CONVENZIONE** (opinione esperta, framework) · **MITO** (smentito).
Rami: vedi [README dello studio](../../README.md).

## Dati di base da tenere a mente

| Dato | Valore | Fonte | Forza |
|---|---|---|---|
| Pagina lunga vs controllo corto (Moz PRO) | **+52%** vendite, pagina **6×** più lunga, n > 5.000 visitatori | Conversion Rate Experts, *Moz case study* | PRACTITIONER |
| Homepage lunga vs controllo (Crazy Egg) | **+30%**, pagina **~20×** più lunga; video esplicativo (script 3 min) **+64%** | Conversion Rate Experts, *Crazy Egg case study* | PRACTITIONER |
| Pagina lunga a colonna singola, CTA in fondo (centri di riabilitazione, ~$30.000) | **+220%** lead, 98% di confidenza | MarketingExperiments 2013 | PRACTITIONER (confuso) |
| Pagina lunga con CTA in fondo (abbonamento meal kit) | **+304%**, ~100 conversioni, redesign multivariabile | ContentVerve, Aagaard 2012 | PRACTITIONER (confuso) |
| Bottone sopra vs sotto la fold (Boston Globe) | **nessuna differenza significativa** | MarketingExperiments | PRACTITIONER (risultato nullo) |
| Mediana conversione landing, tutti i settori | **6,6%** (range settori 3,8–12,3%); "buono" ≥ 10% | Unbounce Benchmark 2024, 41.000 pagine, 464 M visitatori | PRACTITIONER, dataset grande (correlazionale) |
| Livello di lettura | classe **5–7: 11,1%** vs professionale **5,3%** | Unbounce 2024 | PRACTITIONER, dataset grande |
| Parole "difficili" (3+ sillabe) | correlazione **−24,3%** con la conversione | Unbounce 2024 | PRACTITIONER, dataset grande |
| Tempo di visione per schermata | 1ª **57%**, prime 2 **74%**, top 20% della pagina **>42%** | NN/g 2018, 120 utenti | FORTE |
| Ricerca PDP | 4.400+ sessioni di test, 344 siti, 110+ linee guida; **56%** inizia dalle immagini | Baymard Institute | FORTE |
| Carrello abbandonato | **70,22%** (media di 50 studi 2006–2025); costi extra **40%** dei motivi | Baymard | FORTE |
| Quiz | **40,1%** start→lead (denominatore = chi inizia il quiz); start→finish **65%** | Interact 2026, >100 M lead | PRACTITIONER |
| Form integrato nella pagina (GiveDirectly) | conversione **1,98% → 2,67%** (+35%; ~20 punti dal form integrato) | Lenny's Newsletter 2024 | PRACTITIONER |
| CMO B2B SaaS che visitano il sito prima di comprare | **100%** (n = 100, aziende $50M+) | Wynter 2025 | PRACTITIONER (survey) |

---

### PS-001 · La lunghezza si decide con prezzo, ansia e tipo di motivazione

- **Regola.** Pagina **corta** (1–3 schermate, CTA e form nel primo viewport) quando rischio, costo e impegno
  percepiti sono bassi e la motivazione è emotiva/impulsiva. Pagina **lunga** (6–15+ schermate, CTA ripetuta,
  form dopo la prova) quando l'offerta è costosa, poco nota, complessa o la motivazione è razionale e di bisogno.
  In mezzo, la lunghezza si ferma quando ogni obiezione reale ha una risposta.
- **Perché funziona.** MECLABS (Bob Kemper, da "hundreds of tests") riduce la scelta a 3 fattori: natura della
  motivazione, ansia iniziale verso prodotto o azienda, livello di costo/impegno. Corta vince con "low perceived risk,
  low cost, and low commitment" (biglietti di concerti, scarpe firmate); lunga con motivazione "rational,
  analytical, need-oriented" (assicurazioni, B2B complesso). ContentVerve: pagina corta vincente per una catena di
  palestre nota con offerta economica, lunga vincente per un audit energetico di un'azienda sconosciuta ("The higher
  the scrutiny level – the more information is needed"). ClickFunnels: "The more expensive the product, the longer
  the sales page should be."
- **Come si progetta.** Prima di disegnare, compila 3 valori da 1 a 3 (prezzo/impegno, ansia/notorietà del
  marchio, motivazione razionale): somma 3–4 → corta; 5–6 → media (4–6 schermate); 7–9 → lunga. Nelle pagine
  lunghe, ordina "need to know" prima di "nice to know" (Aagaard), così chi decide d'impulso converte in alto e chi
  analizza trova tutto più giù.
- **Varianti.** Traffico caldo o marchio noto: accorcia anche con prezzo alto (Boston Globe: pubblico motivato,
  posizione del bottone irrilevante). Prodotti gratuiti ad alto valore percepito: Brunson usa pagine lunghe anche
  per i libri gratis, per alzare il valore percepito.
- **Esempi reali.** Corte: ClickFunnels home (1 schermata visibile, 28 parole ATF, email + "Get Started"), Noom
  (12 parole su mobile, solo "Continue"). Lunghe: Amazon PDP 15,3 schermate a 1440, AG1 home 14,6, Calendly mobile
  21,6 (vedi [examples/](../examples/README.md)).
- **Evidenza.** PRACTITIONER + CONVENZIONE. I test che fanno vincere la pagina lunga (Moz +52%, Crazy Egg +30%,
  +220%, +304%) cambiano anche titolo, storia, navigazione, prova: la lunghezza è confusa con il contenuto.
  La matrice MECLABS non pubblica i test sottostanti.
- **Errori comuni.** Usare la mediana Unbounce ("le pagine corte convertono di più") per offerte da migliaia di euro;
  allungare con ripetizioni invece che con risposte a obiezioni.
- **Rami.** AF, PR, CP.
- **Fonti.** MarketingExperiments, Burstein, *Long copy vs. short copy* (2011); ContentVerve, Aagaard, *How long
  should a landing page be?* (2012, archivio); ClickFunnels *How to make a sales page that converts* (2025);
  MarketingExperiments *Boston Globe test*.

### PS-002 · Misura la lunghezza sulla conversazione di vendita reale

- **Regola.** La pagina deve contenere almeno quello che il venditore migliore dice di persona per chiudere,
  nello stesso ordine. Se il pitch dal vivo dura 5 minuti, una pagina da "riassunto di un minuto" è troppo corta.
- **Perché funziona.** Moz: CRE ha registrato il pitch di Rand Fishkin ("needed at least five minutes"; la vecchia
  pagina era "more like a one-minute summary"), ha scritto una pagina **6× più lunga** e ha ottenuto **+52%** di
  vendite su oltre 5.000 visitatori (+$1 M di ricavi annui in 4 mesi). Crazy Egg: pagina ~20× più lunga, +30%;
  obiezioni raccolte con exit survey Qualaroo, trascrizioni del supporto, concorso di case study tra clienti.
  "You cannot have a page that's too long—only one that's too boring."
- **Come si progetta.** Processo: (1) 5–10 interviste a clienti paganti, in prova e persi; (2) registrazione del
  pitch del fondatore o del miglior commerciale; (3) elenco delle obiezioni ordinate per frequenza; (4) una sezione
  per obiezione, con titolo che la nomina; (5) wireframe testato con 5 utenti prima della grafica.
- **Esempi reali.** Pagina lunga del corso "Instant Network" di Ramit Sethi: oltre 5.000 parole (ClickFunnels).
- **Evidenza.** PRACTITIONER (A/B test di agenzia, campione dichiarato solo per Moz).
- **Errori comuni.** Scrivere la pagina lunga dalla scheda tecnica invece che dalle obiezioni; titolo "compra" invece
  che di curiosità (il vincitore Moz usava curiosità).
- **Rami.** CP, AF, EM.
- **Fonti.** Conversion Rate Experts, *Moz case study*; Conversion Rate Experts, *Crazy Egg case study*.

### PS-003 · Livello di lettura basso e budget di parole per settore

- **Regola.** Qualunque lunghezza, scrivi a livello **classe 5–7** e tieni le parole difficili (3+ sillabe) sotto
  il **15%**. Per landing PPC e lead gen usa i budget Unbounce: SaaS **250–725** parole · servizi professionali
  **275–745** (~500) · e-commerce **285–930** · intrattenimento **309–483** · viaggi **200–750** (~400) ·
  legale **~600** · education il più basso di tutti.
- **Perché funziona.** Unbounce 2024 (41.000 pagine, 57 M conversioni): classe 5–7 converte all'**11,1%**, +56% su
  classe 8–9 e più del doppio del livello professionale (5,3%). SaaS: 12,9% vs 2,1% ("Simple copy converts 514%
  better"). Le parole difficili correlano −24,3% (nel 2020 −15%). Eccezione dichiarata: finanza, dove un
  linguaggio più complesso può aiutare.
- **Come si progetta.** Frasi di 8–15 parole; un'idea per paragrafo, paragrafi di 1–3 righe; termini tecnici solo
  se il pubblico li usa (parole dei clienti, vedi PS-002). Su testo italiano usa l'indice Gulpease come
  equivalente operativo (scelta di questo studio, non testata da Unbounce).
- **Varianti.** Pagine lunghe ad alto prezzo superano il budget di parole: il livello di lettura resta basso.
- **Evidenza.** PRACTITIONER su dataset grande, correlazionale e limitato ai clienti Unbounce (soprattutto PPC e
  lead gen): le pagine corte spesso hanno offerte a basso impegno, quindi offerta e lunghezza sono confuse.
- **Errori comuni.** Leggere "lengthy copy can harm conversions" come regola universale; scrivere in gergo di
  settore per sembrare autorevoli.
- **Rami.** CP, AF.
- **Fonti.** Unbounce *Conversion Benchmark Report* 2024 e pagine di settore (saas, professional-services,
  ecommerce, legal, education, entertainment, travel-hospitality); Unbounce *Methodology*.

### PS-004 · Ritmo delle sezioni: prova, beneficio, CTA, ripeti

- **Regola.** Nelle pagine oltre le 3 schermate alterna i blocchi in cicli **beneficio → prova → CTA**. Metti
  una CTA (bottone o ancora al form) **ogni 1–2 schermate** e dopo ogni blocco persuasivo; aggiungi una CTA
  sticky su mobile oltre le 4 schermate. La schermata 2 porta l'argomento più forte dopo l'hero.
- **Perché funziona.** Il 74% del tempo cade nelle prime 2 schermate e solo il 17% nella seconda (NN/g 2018):
  ogni sezione successiva deve guadagnarsi lo scroll e funzionare da sola quando viene scansionata. CXL e la
  sintesi dei test sulla CTA (vedi ATF-007) indicano CTA ripetuta e sticky per offerte complesse. Copyhackers:
  usa i cross-head, così leggendo solo i sottotitoli si capisce il senso; CTA in alto per chi torna.
- **Come si progetta.**
  - Ogni sezione: titolo che contiene un beneficio o nomina un'obiezione (24–40 px), corpo, una prova vicina al
    claim (citazione, numero, screenshot), CTA o link d'ancora.
  - Variazione visiva tra sezioni (sfondo, densità, larghezza della colonna) per evitare il ritmo uniforme; padding
    verticale 64–128 px desktop, 48–80 px mobile, non identico ovunque.
  - Sommario d'ancore o indice sticky nelle pagine molto lunghe (NN/g suggerisce "signposts" in alto).
  - CTA ripetute con lo stesso testo e colore della primaria; la CTA finale aggiunge il motivo ("remind the customer
    why they're clicking", Harry Dry).
- **Varianti.** Pagine corte: 1 CTA nell'hero + 1 finale bastano. Ramit Sethi (pagina libro) mette **2 CTA**
  già nell'hero.
- **Esempi reali.** Long-form Ramit: testimonianze già dopo la headline, poi storia, poi di nuovo testimonianze
  dentro il curriculum, FAQ, garanzia, CTA, urgenza, seconda CTA (PS-005).
- **Evidenza.** FORTE sulla distribuzione dell'attenzione (NN/g); CONVENZIONE sul ritmo e sulla frequenza delle
  CTA (nessun test isolato sulla frequenza). "Ogni 1–2 schermate" è una specifica operativa di questo studio.
- **Errori comuni.** Muro di testo per 3 schermate senza prova; CTA solo in fondo a una pagina da 12 schermate;
  fade-up identico su ogni sezione (vedi [motion-microinteractions.md](./motion-microinteractions.md)).
- **Rami.** AT, AF, SP, CP.
- **Fonti.** NN/g *Scrolling and Attention* (2018); CXL *Above the fold*; Copyhackers, Wiebe, *Long-form sales
  pages*; Harry Dry, *Landing page guide*.

### PS-005 · Long-form sales page (Brunson / ClickFunnels)

- **Regola.** Struttura **Hook → Story → Offer**. Sequenza documentata (corso "Instant Network" di Ramit Sethi,
  >5.000 parole, nell'analisi ClickFunnels):
  1. Headline + sub + frasi che anticipano le obiezioni
  2. Testimonianze
  3. Presentazione dell'autore
  4. Storia
  5. "Immagina il risultato"
  6. Perché conta
  7. È un'abilità che si impara
  8. Empatia con il dolore
  9. Storia d'origine del fondatore
  10. Il meccanismo/insight ("you only need 10 right people")
  11. Presentazione del corso + curriculum + testimonianze
  12. FAQ
  13. Per chi è / per chi non è
  14. Garanzia (60 giorni soddisfatti o rimborsati)
  15. CTA
  16. Urgenza ("why start now")
  17. Seconda CTA
- **Perché funziona.** Hook = curiosità in headline; story = come il prodotto ha cambiato la vita tua e dei
  clienti; offer = rapporto prezzo/valore tale che il target "will have trouble saying 'no'". La pagina lunga regge
  il prezzo alto (regola ClickFunnels, PS-001).
- **Come si progetta.** Colonna unica 640–760 px per il testo, immagini e testimonianze che rompono la colonna fino
  a 960–1120 px; nessuna navigazione; prova ogni 1–2 schermate; blocco offerta in un riquadro distinto (bordo o
  sfondo); garanzia con sigillo o badge vicino al bottone; FAQ espanse o accordion.
- **Varianti.** **Short-form** (pagina del libro di Ramit, <$10, "impulse buy range"): headline, descrizione,
  immagine del libro, **2 CTA**, freccia di scroll → video di unboxing → CTA (capitolo gratis) → 8 slide "cosa
  imparerai" → loghi "Featured In" → piano di 6 settimane → 7 testimonianze → bio dell'autore + CTA finale.
  **Libro gratis + spedizione** (DotComSecrets): headline-offerta, VSL, bottone gigante, prova di vendite.
- **Esempi reali.** DotComSecrets a 1440: "Get This FREE Book" 105 px a Y 107, bottone **428×123** verde con
  sub "You pay only $9.95 for shipping and handling", "300,000+ Copies" a Y 8, "4.6 – 2,340 Amazon ratings" a
  Y 676, 0 link di navigazione. Su mobile il VSL sta sopra il bottone.
- **Evidenza.** CONVENZIONE (framework e sequenze osservate; nessun test pubblicato su questa sequenza).
- **Errori comuni.** Garanzia nascosta in FAQ; storia del fondatore prima di qualunque prova; pagina lunga con
  navigazione completa che porta fuori.
- **Rami.** EM, CP, RR, SP, SC, PR.
- **Fonti.** ClickFunnels *Hook, Story, Offer*; ClickFunnels *How to make a sales page that converts* (2025);
  Brunson, *DotCom Secrets* (2011; Hay House 2020) ed *Expert Secrets* (2017).

### PS-006 · Offer page alla Hormozi (Grand Slam Offer)

- **Regola.** La pagina segue i termini della Value Equation di *$100M Offers*. Sequenza:
  1. Nome dell'offerta come headline
  2. Risultato desiderato (dream outcome)
  3. Prova che alza la probabilità percepita di riuscita
  4. Velocità (quanto presto arriva il risultato)
  5. Facilità (sforzo e sacrifici ridotti)
  6. **Value stack**: ogni componente e bonus con il suo valore di ancoraggio
  7. Garanzia
  8. Scarsità / urgenza
  9. CTA
- **Perché funziona.** Il libro definisce il valore come risultato × probabilità percepita ÷ (tempo × sforzo): ogni
  sezione alza un numeratore o abbassa un denominatore. Le lezioni del corso gratuito seguono lo stesso ordine:
  pricing → Value Equation → creazione dell'offerta → bonus → garanzia → scarsità e urgenza → naming.
- **Come si progetta.** Value stack come tabella o lista verticale: nome del componente a sinistra, valore barrato
  o "Valore: €X" a destra allineato, totale in grande, poi prezzo reale molto più basso con contrasto forte. Bonus
  numerati con nome proprio. Garanzia con nome e condizione esplicita. Contatori di autorità in alto.
  Dettagli su ancoraggio e stack in [pricing-tables.md](./pricing-tables.md), scarsità in
  [urgency-scarcity-ui.md](./urgency-scarcity-ui.md).
- **Esempi reali.** Acquisition.com a 1440: headline-domanda in maiuscolo 50 px a Y 221, CTA pill viola 420×55 a
  Y 457, **4 contatori 40 px** a Y 639 (10,000 Businesses Advised · 81 NPS · 97.1% Retention · 12,000
  Participants). Acquisition.com/training: "FREE ADVANCED TRAINING", 5 card corso a Y 389.
- **Evidenza.** CONVENZIONE. La mappatura lezioni → sezioni è un'interpretazione: il testo delle lezioni carica
  via video/JS e non è stato citato.
- **Errori comuni.** Valori di ancoraggio inventati e non credibili; bonus senza relazione con l'ostacolo che
  rimuovono; garanzia generica ("soddisfatti o rimborsati") senza nome né condizione.
- **Rami.** PR, RR, SC, AU, CP.
- **Fonti.** Hormozi, *$100M Offers* (Acquisition.com, 2021); Acquisition.com *Training: Offers* (lezioni 1–10).

### PS-007 · Pagina VSL (video sales letter)

- **Regola.** Sequenza: (1) headline-hook breve sopra il video, (2) **video** al centro del primo viewport,
  (3) bottone di acquisto o form **subito sotto o accanto al video**, (4) prova (rating, numero di vendite),
  (5) testo di supporto per chi non guarda: recap dell'offerta, testimonianze, garanzia, FAQ, CTA ripetuta.
- **Perché funziona.** Il video porta la storia e l'offerta con il ritmo del pitch dal vivo; ClickFunnels indica
  di tenere il bottone vicino al video. CRE (Crazy Egg): un video esplicativo con script di 3 minuti ha dato
  **+64%** di conversioni pur ripetendo il messaggio della pagina.
- **Come si progetta.** Video 16:9, 720–960 px su desktop, a tutta larghezza su mobile, poster statico con volto e
  promessa scritta; play button ≥ 64 px; sottotitoli bruciati o tracce (molti guardano senza audio, scelta di
  progetto). Testa autoplay muto vs click-to-play. Bottone che appare dopo X minuti: catalogabile come tecnica,
  ma lascia sempre una CTA visibile per chi è già convinto.
- **Varianti.** VSL lunga di vendita (Matthew Hussey, "Attraction to Commitment": video di **53 minuti**);
  VSL corta esplicativa SaaS (2–3 minuti).
- **Esempi reali.** DotComSecrets mobile: VSL sopra il bottone, rating a Y 490.
- **Evidenza.** PRACTITIONER (CRE, un test) + CONVENZIONE (ClickFunnels).
- **Errori comuni.** Citare "visuals processed 60,000× faster" o "+100% time on page with video" per giustificare
  il VSL (vedi tabella miti); video senza poster che carica nero; nessun testo per chi non può ascoltare.
- **Rami.** EM, AT, CP.
- **Fonti.** ClickFunnels *The DNA of a high-converting VSL*; ClickFunnels *How to make a sales page that
  converts*; Conversion Rate Experts, *Crazy Egg case study*.

### PS-008 · SaaS homepage (pagina di validazione per buyer già informati)

- **Regola.** La homepage SaaS serve a chi arriva già sapendo qualcosa e vuole verificare l'adattamento. Sequenza
  (livelli Wynter: chiarezza → pertinenza → valore → differenziazione):
  1. Hero: verbo imperativo + risultato + obiezione gestita, sub con evidenza, CTA primaria + secondaria (demo)
  2. Loghi clienti / prova sociale
  3. Problema del buyer nelle sue parole (per ruolo o caso d'uso)
  4. Prodotto reale: screenshot o UI interattiva per funzione chiave
  5. Differenziazione (cosa fai solo tu, vs alternative)
  6. Casi studio con numeri
  7. Integrazioni / sicurezza / requisiti enterprise
  8. Prezzi o link trasparente ai prezzi
  9. FAQ
  10. CTA finale
- **Perché funziona.** Wynter (100 CMO di aziende $50M+): il **100%** visita il sito prima di decidere, il 72%
  inizia nelle community di pari, solo il 9% da Google, l'88% arriva alla call già informato. "If I can't map their
  solution to my problem from the website alone, I'll skip the demo." Se la risposta non è chiara nei primi
  **15 secondi** si perde il visitatore.
- **Come si progetta.** Navigazione completa ammessa (è una homepage, non una landing: attention ratio alto per
  scelta). Sezioni per ruolo con tab o segmenti, screenshot reali a 1:1 o leggermente ingranditi, case study con
  logo + numero + citazione. Messaggi scelti con il Venn di Goward: ciò che il cliente valuta ∩ ciò che solo tu
  offri, meno ciò che dicono anche i concorrenti.
- **Varianti.** PLG: il prodotto stesso come hero (Rows, Harry Dry: "Conversions doubled"; freemium, mercato
  enorme, utenti che conoscono già i fogli di calcolo). Registrazione come CTA (Calendly: due bottoni SSO).
- **Esempi reali.** HubSpot mobile 6 parole ATF, nessuna prova; Notion 43 parole, logo bar a Y 557 su mobile;
  Linear senza CTA piena nel hero; Calendly "Sign up with Google" 224×50 + "Microsoft" 242×50 a Y 453. Sono marchi
  con domanda esistente: non sono il modello per chi deve convincere uno sconosciuto.
- **Evidenza.** PRACTITIONER (survey Wynter n = 100; Rows aneddotico) + CONVENZIONE (framework).
- **Errori comuni.** Copiare l'hero minimale di HubSpot/Linear senza averne il marchio; illustrazioni astratte al
  posto della UI; prezzi nascosti dietro "contattaci" per buyer che vogliono validare da soli.
- **Rami.** CP, SP, AU, PE.
- **Fonti.** Wynter *Why your website is the dealbreaker* (2025); Wynter *How to write landing pages that
  convert*; Wynter *Website messaging*; Harry Dry, *Rows*.

### PS-009 · SaaS landing per traffico a pagamento

- **Regola.** Una landing per campagna, **attention ratio 1:1** (un solo obiettivo, nessuna navigazione),
  headline che riprende l'annuncio, **250–725 parole**, livello di lettura classe 5–7. Sequenza:
  1. Hero con message match + CTA (trial o demo) + prova
  2. 3–5 benefici concreti con UI reale
  3. Prova sociale vicino al claim (logo, citazione con nome e ruolo, rating)
  4. Obiezioni: prezzo, setup, migrazione, sicurezza
  5. CTA finale con rassicurazione (es. perché serve la carta, se serve)
- **Perché funziona.** Gardner: una homepage tipica ha attention ratio ~20:1, le landing migliori 1:1. Unbounce
  SaaS: mediana **3,8%** (sotto la media 6,6%), classe 5–7 al 12,9% contro 2,1% del livello professionale. CRE
  (Crazy Egg): un box di rassicurazione sotto il bottone di trial che spiega perché serve la carta, più prezzi
  mensili/annuali chiari, **+116%** di registrazioni.
- **Come si progetta.** Logo non cliccabile o cliccabile verso la stessa pagina; footer ridotto a privacy/termini;
  form a 1–3 campi nel hero (email + bottone attaccati) o SSO. Microcopy sotto la CTA su carta, cancellazione,
  durata del trial. Canali: email converte meglio (SaaS 16,9%), Instagram 9,2% (Unbounce SaaS).
- **Esempi reali.** ClickFunnels home: campo email + "Get Started" 140×48 arancio a Y 510, raggio solo a destra
  (`0 8px 8px 0`), "Start for free today." sopra e "Not ready to get started? Learn More" sotto come uscita a bassa
  enfasi; su mobile email a Y 359 e bottone full width a Y 403.
- **Evidenza.** CONVENZIONE per 1:1 (Unbounce lo afferma senza dati) + PRACTITIONER (CRE, Unbounce benchmark).
- **Errori comuni.** Mandare il traffico a pagamento alla homepage; nascondere la necessità della carta fino al
  checkout.
- **Rami.** AT, AF, PE, CP, RR.
- **Fonti.** Unbounce *The 7 principles of conversion-centered design*; Unbounce *SaaS conversion rate*;
  Conversion Rate Experts, *Crazy Egg case study*.

### PS-010 · Pagina prodotto e-commerce (PDP, Baymard)

- **Regola.** Sequenza:
  1. Galleria immagini (prima cosa esplorata) con almeno 1 immagine **in scala** e 1 con **modello umano**
  2. Titolo, rating con numero di recensioni, prezzo (+ **prezzo per unità** se pertinente)
  3. Varianti come **bottoni** (taglia/colore), non dropdown
  4. Buy box: CTA, disponibilità, consegna, **stima del costo totale vicino al bottone**, salva/wishlist
  5. **Politica di reso linkata dal contenuto principale**
  6. Highlights (descrizione a punti)
  7. Sezioni espanse (desktop, con indice sticky) o collassate verticalmente (mobile): descrizione, specifiche
  8. Recensioni
  9. FAQ + Q&A della community
  10. Prodotti correlati
- **Perché funziona.** Baymard: il **56%** inizia esplorando le immagini, il **42%** cerca di capire la dimensione
  dalle foto. Siti che falliscono: bottoni taglia 57%, immagini in scala 37%, modello umano 23%, Salva 89%, prezzo
  per unità 81%, costo totale vicino al Buy 67%, reso linkato 44% (il 15% di 1.026 acquirenti USA ha abbandonato
  un ordine nell'ultimo trimestre per la politica di reso), Highlights 78%. Le tab orizzontali "performed poorly
  over many years" e il 29% dei siti le usa ancora. Solo il 48% dei siti desktop e il 38% mobile ha una PDP
  "decent" o migliore.
- **Come si progetta.** Desktop: galleria 55–60% a sinistra, buy box sticky a destra 360–440 px. Mobile: galleria
  swipe con indicatore, titolo e prezzo subito sotto, CTA sticky in basso. Costi di spedizione dichiarati prima
  del carrello (costi extra = 40% dei motivi di abbandono; totale non visibile in anticipo 12%).
- **Esempi reali.** Amazon PDP: 15,3 schermate a 1440, 269 parole ATF; su mobile il rating ★ 4.6 (47.177) a Y 378
  **sopra** l'immagine, titolo 14 px, buy box fuori dal primo viewport.
- **Evidenza.** FORTE (Baymard: test qualitativi su larga scala + benchmark, proprietari).
- **Errori comuni.** Tab orizzontali per descrizione/specifiche/recensioni; reso solo nel footer; dropdown di taglie.
- **Rami.** AF, SP, RR, AT.
- **Fonti.** Baymard *Product page research*; Baymard *Current state of e-commerce product page UX* (2026);
  Baymard *In-scale product images*; Baymard *Avoid horizontal tabs*; Baymard *Cart abandonment rate*.
  Checkout in [forms-checkout.md](./forms-checkout.md).

### PS-011 · Landing di lead generation

- **Regola.** Sequenza:
  1. Hero: promessa del lead magnet o del servizio, sub specifica, **form integrato** (non dietro un bottone),
     prova
  2. Cosa ottieni (bullet concreti, anteprima del materiale)
  3. Prova sociale che mostra il risultato
  4. Obiezioni: tempo, costo, uso dei dati, frequenza delle email
  5. Per offerte ad alto impegno: argomentazione completa e **form ripetuto in fondo**
  6. FAQ + CTA finale
- **Perché funziona.** GiveDirectly: il nuovo design con form di donazione integrato ha portato la conversione da
  **1,98% a 2,67%** (+35%), di cui circa 20 punti dal form integrato; riscrivere il testo della checkbox di opt-in
  con quante email aspettarsi e perché **ha più che raddoppiato** l'opt-in dal 25%. MECLABS (centri di
  riabilitazione, ~$30.000): pagina lunga a colonna singola, form in fondo, bottone "Contact" in alto come ancora,
  **+220%**; la lezione primaria per il partner era la **fiducia**.
- **Come si progetta.** Form a 2–4 campi nel hero per offerte gratuite; per richieste ad alto valore form più lungo
  dopo la prova, con ancora dal hero. Microcopy sotto il campo email su frequenza e privacy. Etichette visibili,
  campi alti ≥ 48 px. Dettagli in [forms-checkout.md](./forms-checkout.md).
- **Esempi reali.** ClickFunnels (email inline nel primo viewport anche su mobile); Booking: il form è l'hero
  (3% di copertura media, 135 parole ATF).
- **Evidenza.** PRACTITIONER (test singoli, il +220% è confuso con rimozione di carosello e navigazione).
- **Errori comuni.** Bottone "Scarica" che apre un popup con il form (un passo in più); checkbox di consenso vaga.
- **Rami.** AF, IP, RR, CP.
- **Fonti.** Lenny's Newsletter, *How GiveDirectly increased donations* (2024); MarketingExperiments *Long
  landing page nets 220% more leads*.

### PS-012 · Lead gen per servizi locali (click-to-call)

- **Regola.** Mobile-first. Sequenza:
  1. Hero: servizio + zona servita + tempo di intervento, **bottone di chiamata** (`tel:`) e form breve affiancati
  2. Prova locale: recensioni con numero e rating, anni di attività, certificazioni
  3. Servizi (lista breve, con prezzi indicativi se possibili)
  4. Come funziona in 3 passi
  5. Zona coperta, orari, indirizzo reale
  6. FAQ
  7. CTA finale: chiamata + form
  Barra di chiamata sticky in basso su mobile per tutta la pagina.
- **Perché funziona.** Unbounce legale: **88%** del traffico da mobile e conversione mobile **21%** contro desktop
  **15,9%**, l'unico settore con il divario invertito. Servizi professionali: 4 visite su 5 da mobile, ma conversione
  mobile **40% più bassa** del desktop, quindi l'attrito mobile va ridotto. Stanford Web Credibility (4.500+
  persone): mostrare un'organizzazione reale (indirizzo fisico) e rendere facile il contatto alza la credibilità.
- **Come si progetta.** Barra sticky 56–64 px con "Chiama ora" a sinistra (icona telefono + numero) e "Preventivo"
  a destra; target ≥ 48 px; form a 3 campi (nome, telefono, problema). Su desktop numero di telefono in nav, grande
  e cliccabile. Pagina di ~600 parole (legale) o ~500 (servizi professionali).
- **Evidenza.** PRACTITIONER (benchmark Unbounce) + FORTE-medio (Stanford). Il click-to-call come struttura è
  CONVENZIONE: nessun test di chiamata vs form nelle note.
- **Errori comuni.** Numero di telefono come immagine o testo non cliccabile; solo form su mobile; indirizzo assente.
- **Rami.** AF, AU, SP.
- **Fonti.** Unbounce *Legal conversion rate*; Unbounce *Professional services conversion rate*; Stanford
  *Guidelines for Web Credibility*. Vedi [mobile.md](./mobile.md).

### PS-013 · Pagina servizi / consulenza

- **Regola.** Sequenza:
  1. Hero: risultato per un cliente specifico (chi, che problema), CTA "Prenota una call" + prova di autorità
  2. Il problema descritto come lo vive il cliente
  3. Approccio / metodo con nome, in 3–5 fasi
  4. Pacchetti o modelli di ingaggio (con fascia di prezzo o "da")
  5. Casi studio con numeri e nome del cliente
  6. Chi lavora sul progetto (foto reali)
  7. Per chi è / per chi non è
  8. FAQ (tempi, costi, contratto)
  9. CTA con calendario o form integrato
- **Perché funziona.** Offerta ad alto impegno e alta ansia: per MECLABS serve copy lunga; il test +220% su un
  servizio da ~$30.000 ha visto vincere la pagina lunga e la fiducia come domanda principale. Unbounce servizi
  professionali: mediana **6,1%**, budget ~500 parole, classe 5–7 al 12,9% contro 6,6% di classe 8–9. Wynter: il
  buyer deve poter mappare la soluzione sul suo problema dal solo sito. MECLABS: la foto del fondatore al posto della
  stock ha dato **+35%** di richieste di consulenza (vedi ATF-009).
- **Come si progetta.** Casi studio come blocchi: contesto (1 riga), intervento (2–3 righe), risultato (numero
  grande 32–48 px). Pacchetti in 2–3 colonne con il consigliato evidenziato (vedi
  [pricing-tables.md](./pricing-tables.md)). Calendario integrato in fondo (PS-015).
- **Esempi reali.** Acquisition.com: CTA "I'M READY TO SCALE" come richiesta di qualificazione, contatori di
  risultato nel primo viewport.
- **Evidenza.** PRACTITIONER + CONVENZIONE.
- **Errori comuni.** Elenco di servizi generico ("strategia, design, sviluppo") senza risultato né pacchetto;
  "contattaci" come unica CTA senza dire cosa succede dopo.
- **Rami.** AU, SP, PR, CP, RR.
- **Fonti.** MarketingExperiments *Long copy vs. short copy*; MarketingExperiments *Long landing page nets 220%
  more leads*; Unbounce *Professional services conversion rate*; Wynter *Why your website is the dealbreaker*.

### PS-014 · Personal brand

- **Regola.** Sequenza:
  1. Hero: nome + cosa fai per chi (in una riga) + foto reale + CTA principale (newsletter, call, prodotto)
  2. Prova: numeri, loghi di clienti o media, libri
  3. Storia breve: da dove vieni, perché fai questo
  4. Offerta: cosa si può comprare o prenotare, con pacchetti
  5. Lavori / casi / contenuti migliori
  6. Testimonianze con nome e volto
  7. Nota personale in prima persona (founder's note)
  8. CTA finale + iscrizione
- **Perché funziona.** Harry Dry, passo 10: "people buy from people"; la nota del fondatore mette l'autore nei
  panni del lettore, nomina il problema, se ne prende la responsabilità e chiude con un lieto fine. MECLABS: foto del
  fondatore +35% sulle richieste di consulenza. Wynter: il visitatore deve mappare la soluzione sul suo problema.
- **Come si progetta.** Foto con sguardo verso headline o CTA (vedi
  [visual-hierarchy-attention.md](./visual-hierarchy-attention.md)); riga di autorità tipo eyebrow ("International
  Bestseller With Over 300,000+ Copies", Brunson); nota del fondatore con firma e foto piccola, 150–300 parole.
- **Esempi reali.** Acquisition.com (autorità + contatori); DotComSecrets (eyebrow di bestseller a Y 8).
- **Evidenza.** CONVENZIONE + PRACTITIONER (foto del fondatore, un test).
- **Errori comuni.** Pagina "chi sono" biografica senza offerta; foto da studio senza contesto; nessuna CTA oltre ai
  social.
- **Rami.** AU, EM, SP, CP.
- **Fonti.** Harry Dry, *Landing page guide*; MarketingExperiments *Stock images tested*; Wynter *Why your website
  is the dealbreaker*.

### PS-015 · Booking page (prenotazione di una call o di un appuntamento)

- **Regola.** Il calendario o il form di prenotazione è **integrato nella pagina**, visibile nel primo o secondo
  viewport. Sequenza:
  1. Titolo: cosa succede nella call, quanto dura, con chi
  2. 3 bullet di risultato della call (cosa porti a casa)
  3. **Calendario integrato** con slot visibili
  4. Foto e nome della persona che risponde
  5. Prova: 2–3 testimonianze sulla call stessa
  6. FAQ: costo, preparazione, cosa succede dopo
- **Perché funziona.** GiveDirectly: il form integrato ha prodotto circa 20 dei 35 punti di aumento, un passo in
  meno rispetto al bottone che apre il form. Le domande del form sono la qualificazione: meno campi prima dello slot,
  più dopo (impegno progressivo, vedi [forms-checkout.md](./forms-checkout.md)).
- **Come si progetta.** Desktop: testo 40% a sinistra, calendario 60% a destra; mobile: titolo e bullet compressi,
  calendario entro Y 500–600. Fuso orario rilevato automaticamente; slot come bottoni ≥ 44 px. Riduttore d'ansia
  sotto il calendario ("Ti rispondiamo entro…", "nessun impegno").
- **Esempi reali.** Calendly home: la CTA è la registrazione stessa (due bottoni SSO a Y 453 a 1440, Y 370 e 432 su
  mobile).
- **Evidenza.** PRACTITIONER (GiveDirectly, contesto donazioni, trasferito per analogia) + CONVENZIONE.
- **Errori comuni.** Bottone "Prenota" che apre un sito esterno; form di qualificazione di 10 campi prima di vedere
  gli slot.
- **Rami.** AF, IP, RR.
- **Fonti.** Lenny's Newsletter, *How GiveDirectly increased donations* (2024).

### PS-016 · Quiz funnel

- **Regola.** Sequenza:
  1. Hero = **prima domanda** (o una riga di titolo + "Inizia"), zero navigazione
  2. 1 domanda per schermata, bottoni grandi, barra di progresso
  3. Micro-schermate di rinforzo tra le domande (dato, testimonianza, "persone come te…")
  4. Opt-in prima del risultato, con valore esplicito di cosa si riceve e come si useranno i dati
  5. Risultato personalizzato
  6. Offerta legata al risultato + CTA
- **Perché funziona.** Interact 2026: **40,1%** start→lead (su chi inizia il quiz, non su tutti i visitatori),
  **65%** start→finish; coaching/corsi 44,9% (finish 59,1%), e-commerce 37,6% (55,5%), servizi 42,2% (47,3%);
  dato "consistent since 2014" su oltre 100 M di lead. Il titolo deve parlare alla domanda che il pubblico si sta
  già facendo, mai al prodotto.
- **Come si progetta.** Bottoni di risposta a tutta larghezza su mobile, 56–64 px di altezza, tap → avanzamento
  automatico. Diagnosi: finish basso → quiz troppo lungo o scollegato dalla promessa; finish alto ma lead basso →
  valore dell'opt-in poco chiaro.
- **Esempi reali.** Noom a 1440: "Continue" 476×60 corallo #FB513B pill a Y 534, 21 parole; su mobile 340×60 a
  Y 456, 12 parole, nessuna navigazione.
- **Evidenza.** PRACTITIONER (dati vendor sul portafoglio Interact). Su Noom ci sono solo le misure della pagina:
  nessun dato di conversione verificato.
- **Errori comuni.** Chiedere l'email prima della terza domanda; titolo sul prodotto ("Scopri il nostro
  integratore") invece che sulla domanda del cliente.
- **Rami.** IP, PE, AF, RE.
- **Fonti.** Interact *Quiz conversion rate report* (2026).

### PS-017 · Registrazione a un webinar

- **Regola.** Sequenza (convenzione, nessun test nelle note):
  1. Hero: titolo del webinar come promessa, **data, ora e fuso**, durata, form a 1–2 campi
  2. Cosa imparerai: 3–5 bullet specifici
  3. Chi parla: foto, nome, una riga di autorità
  4. Prova: partecipanti precedenti, testimonianze
  5. Riduttore d'ansia: "la sessione sarà registrata"
  6. Form ripetuto + countdown alla data
- **Perché funziona.** È una landing di lead gen (PS-011) con una scadenza reale: la data fornisce urgenza senza
  inventarla. Il riduttore d'ansia "session will be recorded" accanto alla CTA è citato da Unbounce (Gardner) tra gli
  esempi di rassicurazione nell'area della CTA.
- **Come si progetta.** Data in formato completo e localizzato, aggiunta al calendario dopo l'iscrizione; countdown
  vicino al secondo form (vedi [urgency-scarcity-ui.md](./urgency-scarcity-ui.md)); pagina di ringraziamento con
  passo successivo.
- **Evidenza.** CONVENZIONE. Nessun dato di conversione webinar verificato in questa ricerca.
- **Errori comuni.** Data solo nel form di conferma; fuso orario assente; bio dello speaker più lunga della promessa.
- **Rami.** SC, IP, AU, RR.
- **Fonti.** Unbounce *Conversion design principles to inspire more clicks*; vedi PS-011.

### PS-018 · Wireframe StoryBrand (Donald Miller)

- **Regola.** Sequenza come comunemente citata dal libro: (1) header con offerta chiara + CTA diretta,
  (2) posta in gioco (cosa si rischia senza la soluzione), (3) value proposition, (4) la guida: empatia + autorità,
  (5) il piano in 3 passi, (6) paragrafo esplicativo, (7) video, (8) scelte di prezzo, (9) footer "junk drawer".
- **Perché funziona.** Il cliente è l'eroe, il brand la guida: la pagina risolve "cosa offri, come migliora la mia
  vita, cosa devo fare per averlo" (il test del "caveman", citato anche da Harry Dry).
- **Come si progetta.** Piano in 3 passi numerati con icone o numeri grandi, ciascuno con verbo e risultato;
  sezione stakes breve (2–4 frasi) per non virare in negativo; CTA diretta ripetuta in header, dopo il piano e in
  fondo, CTA "di transizione" (lead magnet) come seconda.
- **Varianti.** L'asset attuale è "The Ultimate Website Template" (StoryBrand / Business Made Simple), "7 key
  sections", scaricabile solo con email.
- **Evidenza.** CONVENZIONE. **Elenco delle sezioni non verificato** su una pagina aperta: le vecchie URL del
  wireframe reindirizzano alla homepage e il template attuale è dietro email. Le testimonianze del template
  ("two $2M leads", ~12,5% di vendite in più) sono aneddotiche.
- **Errori comuni.** Sezione stakes che domina la pagina; guida che parla di sé invece che del cliente.
- **Rami.** EM, CP, AU.
- **Fonti.** Miller, *Building a StoryBrand* (HarperCollins Leadership, 2017); Miller, *Marketing Made Simple*;
  Business Made Simple *The Ultimate Website Template*.

### PS-019 · Anatomia della landing secondo Oli Gardner (Conversion-Centered Design)

- **Regola.** Applica i 7 principi in ordine di controllo: (1) **Focus**, attention ratio 1:1; (2) **Struttura**,
  gerarchia dell'informazione; (3) **Coerenza**, message match con l'annuncio e massimo 2 font; (4) **Benefici**;
  (5) **Attirare l'attenzione**, segnali direzionali, contrasto, spazio bianco, incapsulamento; (6) **Fiducia**;
  (7) **Ridurre l'attrito**.
- **Perché funziona.** Ogni link in più è un'uscita: Gardner stima ~20:1 per una homepage tipica. L'hero è una
  "mini landing page" con gli elementi critici, il resto sotto è supporto.
- **Come si progetta.** Conta i link cliccabili non-CTA: obiettivo 1 (logo e legali esclusi). CTA incapsulata in un
  riquadro di contrasto con spazio bianco ≥ 32 px attorno; frecce o sguardi verso la CTA; badge di fiducia a
  16–24 px dal bottone.
- **Evidenza.** CONVENZIONE. "Always 1:1" è affermato senza dati; l'F-pattern presentato nella stessa pagina come
  comportamento di default è per NN/g un sintomo di testo mal formattato.
- **Errori comuni.** Applicare l'1:1 alla homepage SaaS (PS-008), dove la navigazione serve alla validazione.
- **Rami.** AT, AF, PE, AU.
- **Fonti.** Unbounce, Gardner, *The 7 principles of conversion-centered design*.

### PS-020 · Le 10 regole di Harry Dry (Marketing Examples)

- **Regola.** Sequenza in 10 passi.
  Sopra la fold: (1) **valore** nel titolo (spiega cosa fai, oppure affronta l'obiezione più grande, oppure
  possiedi la nicchia in una riga); (2) **come** lo crei, nel sottotitolo ("where you get specific");
  (3) **visualizzazione**: prodotto reale, "Don't show me fancy illustrations. Show me your product";
  (4) **credibilità**: prova accanto al claim (Privy "18,000+ reviews"); (5) **passo successivo facile**: CTA di
  valore, microcopy che gestisce l'obiezione sul bottone, o email inline + CTA.
  Sotto la fold: (6) valore concreto, funzioni e obiezioni con le parole dei clienti; (7) ispirare l'azione con
  prova che *mostra* la promessa ("Get a smile you love" → clienti che sorridono); (8) chiudere i punti aperti
  (FAQ); (9) ripetere la CTA con un motivo; (10) farsi ricordare con la nota del fondatore.
- **Perché funziona.** "In five seconds customers try to establish whether or not you can help them … Clarity over
  creativity." Le CTA che enfatizzano il valore "usually perform better" di quelle che descrivono l'azione.
- **Come si progetta.** Usa i 10 passi come checklist di accettazione del wireframe: ogni passo deve avere una
  sezione o un elemento identificabile. Testo della CTA = verbo + valore ("Ricevi il tuo piano"), microcopy 12–14 px
  sotto con l'obiezione principale ("Nessuna carta richiesta").
- **Evidenza.** CONVENZIONE (practitioner esperto, esempi senza dati di test).
- **Errori comuni.** Titolo creativo che non dice cosa fai; prova sociale lontana dal claim che dovrebbe sostenere.
- **Rami.** CP, SP, AT, AF.
- **Fonti.** Harry Dry, *My step-by-step guide to landing pages that convert* (marketingexamples.com).

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "Le pagine lunghe non vendono" | FALSO come regola universale | Moz 6× più lunga +52%, Crazy Egg ~20× +30% (CRE); MECLABS: dipende da motivazione, ansia, costo |
| "La copy corta vince sempre" | FALSO come regola universale | Dati Unbounce correlazionali; legale regge ~600 parole; in finanza il linguaggio complesso può aiutare |
| "Spostare la CTA sotto la fold = +304%" | CITAZIONE SBAGLIATA | Redesign multivariabile, ~100 conversioni, abbonamento complesso |
| "+220% grazie al form sotto la fold" | CITAZIONE PARZIALE | Cambiati anche carosello, navigazione, lunghezza; lezione primaria del partner: fiducia |
| "Le landing migliori hanno *sempre* attention ratio 1:1" | CONVENZIONE senza dati | Heuristica Unbounce; nella homepage SaaS la navigazione serve |
| "Una sola CTA per pagina o è un disastro" | CONVENZIONE | La pagina del libro di Ramit Sethi, citata come esempio funzionante, ha 2 CTA nell'hero |
| "L'attenzione è scesa da 2,5 minuti (2004) a 47 secondi (2024)" (Unbounce) | MAL APPLICATO | Il dato di Gloria Mark misura il tempo su uno schermo prima di cambiare, non la capacità di leggere pagine lunghe |
| "Attention span di 8 secondi, meno di un pesce rosso" | MITO | BBC: il dato viene da "Statistic Brain", non dalla ricerca Microsoft |
| "Le immagini sono elaborate 60.000 volte più velocemente del testo" | MITO, nessuna fonte tracciabile | Non usarlo per giustificare VSL o hero visivi |
| "+100% di tempo sulla pagina con un video" | NON VERIFICABILE | Nessuna fonte nel post ClickFunnels; usa il +64% CRE (Crazy Egg), un singolo test |
| "Le persone leggono sempre a F" | MITO (generalizzato) | NN/g: l'F-pattern compare con testo poco strutturato; cross-head e titoli di sezione lo evitano |
