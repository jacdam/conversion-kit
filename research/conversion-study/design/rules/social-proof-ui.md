# Social proof come componenti UI

Come si disegnano, dove si mettono e quanto spazio prendono rating, recensioni, testimonial, loghi, contatori,
notifiche di attività, badge di popolarità, sigilli, garanzie, casi studio, tabelle di confronto, FAQ e blocco
fondatore. Ogni scheda tratta la prova come un componente con misure, stati e posizione rispetto alla CTA.
Prefisso ID: `SP`.

Legenda forza dell'evidenza: **FORTE** (studi peer-reviewed, replicati o dataset molto grandi) · **PRACTITIONER**
(singolo A/B test, dati di agenzia o vendor) · **CONVENZIONE** (opinione esperta, framework) · **MITO** (smentito).
Rami: vedi [README dello studio](../../README.md).

## Dati di base da tenere a mente

| Dato | Valore | Fonte | Forza |
|---|---|---|---|
| Probabilità d'acquisto con 5 recensioni vs 0 | **+270%**; i benefici marginali calano rapidamente dopo le prime 5 | Spiegel Research Center 2017 (dati PowerReviews) | FORTE |
| Effetto delle recensioni per fascia di prezzo | **+190%** prodotto economico, **+380%** prodotto costoso | Spiegel 2017 | FORTE |
| Rating con la probabilità d'acquisto più alta | **4,0–4,7**; cala avvicinandosi a 5,0 | Spiegel 2017; Maslowska et al. 2017 | FORTE |
| Badge "Verified buyer" | **+15%** di probabilità d'acquisto | Spiegel 2017 | FORTE |
| Uso della distribuzione dei voti | elemento **più usato** della sezione recensioni, più del testo; **43%** dei 60 top e-commerce non la mostra | Baymard | PRACTITIONER→FORTE |
| Utenti che cercano le recensioni negative | **53%**; il **37%** valuta positivamente le risposte del sito; l'**87%** dei siti non risponde | Baymard | PRACTITIONER→FORTE |
| Soglia di volume (servizi locali) | **47%** non sceglie un'attività con meno di 20 recensioni; solo il **9%** accetta ≤ 5 | BrightLocal 2026 | PRACTITIONER (sondaggio) |
| Recency | **74%** considera solo recensioni degli ultimi 3 mesi | BrightLocal 2026 | PRACTITIONER |
| Testimonial vicino all'acquisto vs più in basso | **+34%** acquisti vicino; nessun effetto rilevabile più in basso | WikiJob (VWO) | PRACTITIONER |
| Widget Trustpilot grande al posto del badge piccolo | **+58,29%** acquisti, significatività 99%, oltre 2 mesi | Express Watches (VWO) | PRACTITIONER |
| "X acquistati oggi" vs "X visti" | acquisti: CTR "buy" **+43%** e transazioni **×2**; visti: CTR +32%, transazioni +33% | NYX Professional Makeup (VWO/AB Tasty) | PRACTITIONER |
| Classifica "più popolari" esposta | domanda dei top 5 piatti **+13–18%**; più forte sui clienti occasionali | Cai, Chen & Fang, *AER* 2009 (esperimento sul campo) | FORTE |
| Testimonial con foto vs senza (ricordo) | significativamente più ricordati (**p = 0,0035**); loghi di clienti noti più ricordati di quelli poco noti (**p = 0,009**) | CXL Institute, eye-tracking | PRACTITIONER |
| Abbandono del checkout per sfiducia sulla carta | **19%** negli ultimi 3 mesi (1.026 adulti USA, 2025) | Baymard | PRACTITIONER |
| Fattore di credibilità più citato | "design look" nel **46,1%** di 2.440 commenti; nome/reputazione **14,1%**; affiliazioni 3,4% | Fogg et al. 2002, Stanford/Consumer WebWatch, 2.684 persone | FORTE (menzioni, non effetto causale) |

---

### SP-001 · Riga di rating sintetica accanto a titolo e CTA

- **Regola.** Ogni offerta o prodotto mostra una riga di rating con **stelle + media a 1 decimale + numero di
  valutazioni tra parentesi** ("★★★★☆ 4,6 (1.284)"), entro **16–32 px** dal titolo o dalla CTA primaria, nel primo
  viewport. Senza il numero di valutazioni la media non conta.
- **Perché funziona.** Baymard: senza sapere quante persone hanno votato, "una quota sostanziale" dei partecipanti
  non si fidava della media; i siti senza conteggio sono scesi dal **25%** (2015) al **5%** (2022), quindi oggi è
  una convenzione attesa. Spiegel: la probabilità d'acquisto cresce del **270%** passando da 0 a 5 recensioni.
  PowerReviews 2023 (8.153 consumatori USA): il **45%** non compra se non ci sono recensioni.
- **Come si progetta.**
  - Stelle 16–20 px desktop, 14–16 px mobile; media in grassetto della stessa taglia del testo; conteggio in
    peso regolare, colore secondario con contrasto ≥ 4,5:1.
  - L'intera riga è un link che scorre alla sezione recensioni (ancora `#reviews`), area di tocco ≥ 44 px di
    altezza su mobile.
  - Stelle parziali disegnate con maschera (4,6 = 4 piene + 60% della quinta), mai arrotondate a 5.
  - Nelle liste di prodotti/card la riga resta, anche ridotta: L.L.Bean, Marks & Spencer e Thomann sono citati
    da Baymard come esempi senza conteggio.
- **Varianti.** Riga sopra la headline come eyebrow ("4,8 su Google · 312 recensioni"); rating di piattaforma
  esterna (Amazon, Google, Trustpilot, G2) con il logo della piattaforma per info product e servizi.
- **Esempi reali.** Amazon PDP: ★ 4.6 (47.177) a Y 432 su desktop e a **Y 378 su mobile, sopra la foto del
  prodotto**. DotComSecrets: "4.6 – 2,340 Amazon ratings" a Y 676, appena sopra il bottone. Booking: "Oltre 300
  milioni di recensioni" a Y 651 come prova di piattaforma (vedi [examples/](../examples/README.md)).
- **Evidenza.** FORTE sull'effetto delle recensioni (Spiegel); PRACTITIONER→FORTE sul conteggio (Baymard,
  test di usabilità ripetuti).
- **Errori comuni.** Stelle senza numero; media arrotondata a 5,0; rating mostrato solo a fondo pagina; riga non
  cliccabile.
- **Rami.** SP, AT.
- **Fonti.** Spiegel Research Center, [*How Online Reviews Influence Sales*](https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/);
  Baymard, [*User perception of product ratings*](https://baymard.com/research-articles/user-perception-of-product-ratings);
  PowerReviews, [*The Ever-Growing Power of Reviews* 2023](https://www.powerreviews.com/power-of-reviews-2023/).
  Posizione ATF in [above-the-fold.md](./above-the-fold.md) (ATF-008).

### SP-002 · La zona 4,0–4,7 e le recensioni negative visibili

- **Regola.** Non filtrare né nascondere le recensioni basse. Un rating tra **4,0 e 4,7** con negative leggibili
  converte meglio di un 5,0 perfetto. Esponi un ordinamento "voto più basso" e rispondi pubblicamente alle negative.
- **Perché funziona.** Spiegel: la probabilità d'acquisto ha il picco tra **4,0 e 4,7** e poi scende verso 5,0
  ("too good to be true"); raccomanda di "abbracciare le recensioni negative" perché danno credibilità. Baymard:
  il **53%** cerca apposta le negative, il **37%** valuta positivamente le risposte del sito, l'**87%** dei siti non
  risponde. BrightLocal 2024: l'**88%** userebbe un'attività che risponde a tutte le recensioni contro il **47%** di
  una che non risponde mai. Solo il **10%** dei consumatori locali accetta esclusivamente attività a 5 stelle.
- **Come si progetta.**
  - Risposta del titolare indentata sotto la recensione (rientro 24–32 px, filetto verticale 2 px, etichetta
    "Risposta di [Nome], [ruolo]" e data).
  - Ordinamenti: "Più utili" di default, poi "Più recenti", "Voto più basso", "Voto più alto".
  - Nessun filtro automatico basato solo sulle stelle (PowerReviews: "never filter out content solely based on
    the star rating").
- **Varianti.** Blocco "Cosa dicono i clienti meno soddisfatti" con 1–2 critiche e la risposta, per offerte
  ad alto scrutinio; "reverse testimonial" ("Ero scettico, poi…").
- **Evidenza.** FORTE (Spiegel + Maslowska, Malthouse & Bernritter 2017, *Int. J. of Advertising*); PRACTITIONER
  per le percentuali Baymard e BrightLocal.
- **Errori comuni.** Mostrare solo recensioni a 5 stelle in apertura: senza distribuzione, gli utenti concludono
  più facilmente che sono false (Baymard).
- **Rami.** SP, AU.
- **Fonti.** Spiegel 2017; Maslowska et al. 2017 *Too Good to be True*; Baymard,
  [*Respond to negative user reviews*](https://baymard.com/research-articles/respond-to-negative-user-reviews);
  BrightLocal, [*Local Consumer Review Survey* 2024 (archivio)](https://web.archive.org/web/20250101020314/https://www.brightlocal.com/research/local-consumer-review-survey/).

### SP-003 · Distribuzione dei voti come grafico e come filtro

- **Regola.** In cima alla sezione recensioni metti un grafico a barre orizzontali **5→1 stelle**, aperto di
  default, con il totale. Ogni barra è un **filtro cliccabile a esclusione reciproca** (logica radio). Nascondi la
  distribuzione quando le valutazioni sono pochissime.
- **Perché funziona.** Baymard: il **95%** degli utenti usa le recensioni e la distribuzione è "la funzione più
  usata della sezione recensioni", più del contenuto delle recensioni stesse. Il **90%** di chi voleva leggere
  recensioni di un certo voto ha provato a cliccare le barre, ma solo il **61%** dei siti le rende cliccabili. Home
  Depot nascondeva i filtri in un toggle chiuso: li ha usati solo l'**11%**. Gli utenti preferiscono **4,5 con 12
  valutazioni** a **5,0 con 2**.
- **Come si progetta.**
  - Blocco a due colonne su desktop: a sinistra media grande (40–56 px) + stelle + "su 1.284 valutazioni"; a
    destra 5 righe da 28–32 px (etichetta "5 ★", barra 160–240 px, percentuale o conteggio).
  - Hover: evidenziazione grigia dell'intera riga + cursore pointer; stato attivo con barra in colore d'accento e
    chip "Filtro: 2 stelle ×" sopra la lista.
  - Su mobile il blocco va in colonna; righe ≥ 44 px di altezza per il tocco.
  - Soglia operativa di questo studio: mostra la distribuzione da circa 10 valutazioni in su (Baymard dice solo
    "non per prodotti con poche valutazioni").
- **Esempi reali.** Microsoft Store (barre cliccabili, citato da Baymard); controesempio Home Depot (filtri
  nascosti).
- **Evidenza.** PRACTITIONER→FORTE (programma di usabilità moderato su larga scala + benchmark dei 60 e-commerce
  con più fatturato).
- **Errori comuni.** Filtri a checkbox multipli; distribuzione chiusa in un accordion; barre decorative non
  cliccabili.
- **Rami.** SP, AF.
- **Fonti.** Baymard, [*Ratings distribution summary*](https://baymard.com/research-articles/user-ratings-distribution-summary).

### SP-004 · Anatomia della singola recensione

- **Regola.** Ogni recensione mostra, in quest'ordine: stelle, titolo breve, testo, **nome** (non anonimo),
  **data**, badge **"Acquisto verificato"**, eventuali foto, risposta del titolare. La data è visibile, non nascosta
  in un tooltip.
- **Perché funziona.** Spiegel: il badge verified buyer aumenta le probabilità d'acquisto del **15%**; i recensori
  anonimi lasciano più recensioni da 1–2 stelle. BrightLocal 2026, cosa rende affidabile una recensione: coerenza
  con altre recensioni **56%**, esperienza positiva 46%, pubblicata nell'ultimo mese **44%**, stelle alte 42%,
  risposta del titolare **37%**, ortografia 36%, foto/video 36%, recensore con nome **35%**, lunga e dettagliata 26%.
  Il **74%** guarda solo recensioni degli ultimi 3 mesi. PowerReviews: il **56%** si fida meno della sola stella
  rispetto a stella + testo.
- **Come si progetta.**
  - Card senza ombra, separate da filetto 1 px; padding verticale 20–24 px; testo 15–16 px, misura 60–75 caratteri.
  - Riga meta 13–14 px: "Giulia R. · Milano · 3 settimane fa · ✓ Acquisto verificato".
  - Testo troncato a 4–5 righe con "Leggi tutto"; il titolo in grassetto funge da estratto scansionabile.
  - Testo obbligatorio nel form di raccolta (PowerReviews: "make written commentary a required field").
- **Varianti.** Attributi strutturati (taglia, uso, durata d'uso) sotto il nome; "Questa recensione è utile? (23)".
- **Evidenza.** FORTE (badge verificato, Spiegel); PRACTITIONER (sondaggi BrightLocal e PowerReviews: preferenze
  dichiarate).
- **Errori comuni.** Solo iniziali o "Cliente"; nessuna data; date vecchie di anni in cima alla lista.
- **Rami.** SP, AU.
- **Fonti.** Spiegel 2017; BrightLocal, [*Local Consumer Review Survey*](https://www.brightlocal.com/research/local-consumer-review-survey/);
  PowerReviews 2023.

### SP-005 · UGC: foto e video dei clienti in testa alle recensioni

- **Regola.** Permetti il caricamento di foto nelle recensioni e mostra una **galleria di immagini dei clienti
  all'inizio** della sezione recensioni (e una miniatura della galleria vicino alla galleria prodotto).
- **Perché funziona.** Baymard: fino al **95%** degli utenti cerca recensioni, il **34%** dei siti non permette di
  caricare immagini, e gli utenti considerano le foto UGC più "vere" degli scatti in studio; un partecipante cita il
  pattern Amazon: "se c'è una foto… compare subito all'inizio". PowerReviews 2023: foto e video dei clienti sono il
  secondo fattore d'acquisto a pari merito, **73%**. BrightLocal: foto/video attraenti contano per il 36%.
- **Come si progetta.**
  - Striscia orizzontale di 6–10 miniature quadrate (72–96 px desktop, 64–72 px mobile, scroll orizzontale con
    snap), ultima miniatura "+48 foto"; tap apre lightbox con la recensione collegata.
  - Le miniature video hanno icona play e durata; poster statico, niente autoplay con audio.
  - Su PDP, slot "Foto dei clienti" come ultima immagine della galleria principale.
- **Varianti.** Griglia UGC da Instagram/TikTok con handle visibile; "Visto addosso a…" per moda; screenshot di
  messaggi/risultati per info product e servizi.
- **Evidenza.** PRACTITIONER (Baymard, PowerReviews). Nessun A/B test pubblico verificato sull'effetto isolato delle
  gallerie UGC.
- **Errori comuni.** Foto UGC ritoccate in stile catalogo (perdono il valore di "vero"); galleria sepolta in fondo.
- **Rami.** SP, EM.
- **Fonti.** Baymard, [*Allow reviewers to upload images*](https://baymard.com/research-articles/allow-reviewers-to-upload-images);
  PowerReviews 2023; BrightLocal 2026.

### SP-006 · Recensioni di terze parti in formato grande

- **Regola.** Su siti di brand, DTC, info product e servizi, la prova principale viene da **una piattaforma esterna**
  (Trustpilot, Google, G2, Amazon) e si mostra come **widget visibile con punteggio, numero e logo della
  piattaforma**, non come badge minuscolo nel footer. Aggiungi un link "Leggi tutte su Trustpilot".
- **Perché funziona.** Express Watches ha sostituito un piccolo badge Trustpilot con un widget più grande su tutte le
  PDP: **+58,29%** di acquisti, significatività 99%, oltre 2 mesi e migliaia di visitatori ("chiunque può mostrare
  dei testimonial"). Baymard: sui siti DTC gli utenti sono "estremamente scettici" verso le recensioni interne e
  "quasi sempre" cercano recensioni esterne ("mi fiderei solo delle recensioni su Amazon"). NN/g (Singapore 2016):
  le persone si fidano più dei testimonial su siti esterni; Nielsen (*Trust or Bust*): "i siti di terze parti sono
  molto più credibili di qualsiasi cosa diciate voi".
- **Come si progetta.** Widget alto 64–96 px con: logo piattaforma, stelle della piattaforma (anche nei loro colori),
  punteggio, "1.932 recensioni", 2–3 estratti scorrevoli. Posizione: sotto la CTA nella prima schermata e di nuovo
  accanto al prezzo/carrello. Su mobile versione compatta 48–56 px su una riga.
- **Varianti.** Badge G2/Capterra "Leader Fall 2026" per SaaS B2B; "4,9 su Google (212)" con logo G per servizi
  locali; "Bestseller Amazon" per libri.
- **Evidenza.** PRACTITIONER (un A/B test significativo + usabilità Baymard e NN/g, coerenti tra loro).
- **Errori comuni.** Badge da 24 px che nessuno nota; widget che carica 400 KB di JS e rallenta il primo render
  (caricalo dopo l'LCP).
- **Rami.** SP, AU.
- **Fonti.** VWO, [*Express Watches*](https://wingify.com/success-stories/express-watches/); Baymard,
  [*User reviews on DTC sites*](https://baymard.com/research-articles/user-reviews-dtc); NN/g,
  [*Trustworthiness in Web Design*](https://www.nngroup.com/articles/trustworthy-design/); Nielsen,
  [*Trust or Bust*](https://www.nngroup.com/articles/communicating-trustworthiness/).

### SP-007 · Testimonial card: foto, nome, ruolo, risultato specifico

- **Regola.** Ogni testimonial ha **foto reale del volto**, **nome e cognome**, **ruolo e azienda/città**, un
  **estratto in grassetto di una riga** con un risultato o un'obiezione superata, e 1–3 frasi di testo. Usa 2–3
  testimonial, ognuno su un'obiezione diversa (prezzo, tempo, "funziona per me?").
- **Perché funziona.** CXL Institute (eye-tracking + ricordo su una pagina HostGator modificata): i testimonial con
  foto sono stati ricordati significativamente di più (**p = 0,0035**); la prova testuale (testimonial, citazioni
  stampa) ha trattenuto lo sguardo più a lungo (**1,06 s** di fissazione media); "le foto sono memorabili, loghi e
  numeri no". Consiglio CXL: "Testimonials should have photos… always". Tutti i testimonial attirano attenzione,
  quindi uno mediocre fa danno. WikiJob: 3 righe di testimonial "sobri" hanno vinto (+34%), il tono pacato è un
  dato del test.
- **Come si progetta.**
  - Foto 48–64 px circolare o quadrata con raggio coerente al sistema; nella variante grande 96–160 px.
  - Estratto 18–22 px in grassetto (la frase che si legge scansionando); testo 15–16 px; firma 13–14 px.
  - Specificità: numero, tempo o situazione concreta ("Da 3 a 11 colloqui in 6 settimane").
  - Virgolette tipografiche grandi solo se fanno parte dell'identità; niente stelle dentro ogni testimonial se
    accanto c'è già un rating.
- **Varianti.** Testimonial in riga orizzontale scorrevole su mobile (snap, 85% di larghezza per card così si vede
  la successiva); testimonial "screenshot" (email, Slack, WhatsApp) per credibilità grezza.
- **Evidenza.** PRACTITIONER (CXL: attenzione e ricordo, non conversione; WikiJob: conversione).
- **Errori comuni.** "Ottimo servizio! – M." senza volto; foto stock come avatar; muro di 12 testimonial uguali.
- **Rami.** SP, EM, CP.
- **Fonti.** CXL Institute, [*Social proof* (eye-tracking)](https://cxl.com/research-study/social-proof/); VWO,
  [*WikiJob*](https://wingify.com/success-stories/wikijob/); VWO, [*Testimonials improve conversion rate*](https://wingify.com/blog/testimonials-improve-conversion-rate/).

### SP-008 · Testimonial attaccati al punto di decisione

- **Regola.** Il testimonial più forte sta **entro una schermata dalla CTA o dal prezzo**: subito sopra o sotto il
  bottone, accanto alla tabella prezzi, nel riepilogo del checkout. Non raccogliere tutti i testimonial in una
  sezione a fondo pagina.
- **Perché funziona.** WikiJob: gli stessi testimonial messi vicino all'acquisto hanno aumentato gli acquisti del
  **34%**; un test precedente con gli stessi testimonial più in basso nella pagina **non aveva effetto rilevabile**.
  La posizione ha deciso il risultato.
- **Come si progetta.** Sotto la CTA: un testimonial compatto (foto 40 px + estratto 1 riga + nome) a 16–24 px
  dal bottone. Accanto al prezzo: card a destra della tabella o sotto il piano evidenziato. Nel checkout: un
  testimonial o un rating nella colonna riepilogo, sopra il totale. Ogni CTA ripetuta lungo la pagina porta con sé
  una prova diversa.
- **Varianti.** Microprova sotto la CTA hero ("★ 4,8 · 'Mi ha cambiato il modo di vendere' – Luca B."); prova che
  risponde all'obiezione della sezione precedente.
- **Evidenza.** PRACTITIONER (singolo test con controllo implicito di posizione).
- **Errori comuni.** Sezione "Dicono di noi" come penultimo blocco, lontana da ogni bottone.
- **Rami.** SP, AT, AF.
- **Fonti.** VWO, [*WikiJob*](https://wingify.com/success-stories/wikijob/). Prossimità CTA in [cta-buttons.md](./cta-buttons.md).

### SP-009 · Il testimonial-hero: una faccia grande che regge la pagina

- **Regola.** Per pagine di iscrizione con offerta semplice, prova una variante in cui l'hero è **una grande foto di
  un cliente sorridente con la sua citazione**, seguita da CTA, al posto della pagina lunga di funzionalità.
- **Perché funziona.** 37signals (Highrise, 2010): la pagina lunga aveva battuto la precedente (+37,5% di
  iscrizioni), poi la "Person Page" con grande foto e citazione ha fatto **+47% di iscrizioni a pagamento** rispetto
  alla pagina lunga. Aggiungere più informazioni sotto la Person Page ha peggiorato di **oltre il 22%**. Conclusioni
  degli autori: "Big photos of smiling customers work"; la persona specifica contava poco.
- **Come si progetta.** Foto a mezzo busto 40–55% della larghezza su desktop, sguardo verso la citazione;
  citazione 28–40 px; nome e azienda 14–16 px; CTA subito sotto la citazione. Su mobile foto ritagliata a
  260–320 px di altezza sopra la citazione, CTA entro il primo viewport.
- **Varianti.** Rotazione di 3–4 Person Page con clienti diversi per segmento (personalizzazione via UTM).
- **Evidenza.** PRACTITIONER (test del 2010, singolo prodotto).
- **Errori comuni.** Usare un modello stock al posto del cliente; aggiungere sotto tutta la pagina lunga.
- **Rami.** SP, EM, AT.
- **Fonti.** 37signals, [*Behind the scenes: A/B testing part 3*](https://signalvnoise.com/posts/2991-behind-the-scenes-ab-testing-part-3-final).
  Volti e sguardo in [imagery-color-type.md](./imagery-color-type.md).

### SP-010 · Video testimonial

- **Regola.** Usa il video testimonial come **complemento** di una citazione scritta, mai da solo: la card mostra
  poster con il volto, estratto testuale in grassetto, nome/ruolo e durata. Durata consigliata 30–90 s.
- **Perché funziona.** Nessun test controllato verificato sul video testimonial. Indizi indiretti: le foto rendono
  i testimonial memorabili (CXL, p = 0,0035) e foto/video dei clienti sono un fattore d'acquisto per il 73%
  (PowerReviews). Le statistiche Wyzowl sul video ("ha aumentato direttamente le vendite" per l'83% dei marketer)
  sono autovalutazioni dei marketer e non riguardano i testimonial.
- **Come si progetta.** Poster 16:9 o 4:5 con volto in primo terzo; play 56–72 px centrato; badge durata "0:48";
  sottotitoli sempre attivi (molti guardano senza audio); estratto scritto sotto il poster così la prova funziona
  anche senza play; caricamento lazy del player, solo il poster entra nel primo render.
- **Varianti.** Montaggio di 3–5 clienti da 10 s; video verticale per mobile; trascrizione espandibile per SEO.
- **Evidenza.** CONVENZIONE (nessun dato causale trovato).
- **Errori comuni.** Embed YouTube pesante sopra la fold; video senza nome e ruolo in sovrimpressione.
- **Rami.** SP, EM.
- **Fonti.** CXL Institute, *Social proof*; PowerReviews 2023; Wyzowl, [*Video marketing statistics*](https://www.wyzowl.com/video-marketing-statistics/)
  (non specifico). Player e poster in [motion-microinteractions.md](./motion-microinteractions.md).

### SP-011 · Logo bar e press bar: solo nomi riconoscibili

- **Regola.** Mostra una barra di **4–6 loghi** solo se sono **noti al tuo pubblico**. Se non lo sono, sostituisci la
  barra con testimonial con foto o con un rating esterno. Per la stampa, i loghi da soli bastano: le citazioni
  aggiunte non migliorano il ricordo.
- **Perché funziona.** CXL Institute: loghi di clienti di alto profilo ricordati più di quelli di basso profilo
  (**p = 0,009**); i loghi stampa da soli ricordati più di loghi + citazioni (p = 0,0953, non significativo); tempo
  medio alla prima fissazione **8,3 s** per tutti i tipi di prova. Consiglio: i loghi di clienti noti sono la prova
  migliore per equilibrio tra ricordo e carico cognitivo; senza loghi famosi, testare testimonial con foto. Stanford
  (Fogg 2002): il nome/reputazione compare nel **14,1%** dei commenti sulla credibilità. Baymard (*ways to instill
  trust*) nota che "Seen in New York Times" funziona anche se la menzione aveva elementi negativi.
- **Come si progetta.**
  - Loghi monocromatici (grigio o colore del testo) alti 20–32 px, normalizzati per **peso visivo**, non per
    altezza; opacità 60–80%; gap 32–56 px.
  - Etichetta 12–14 px sopra o a sinistra: "Usato da team di", "Ne hanno scritto". Specifica se cliente o stampa.
  - Su mobile 2 righe da 3 o scroll orizzontale lento; niente marquee veloce.
  - Posizione: sotto la CTA hero o come "peek" della sezione 2 (vedi ATF-006).
- **Varianti.** Logo + metrica sotto ("Spotify · −32% tempo di onboarding"); barra stampa con data ("Il Sole 24
  Ore, 2025"); loghi di certificazioni/partner (Google Partner, Shopify Plus).
- **Esempi reali.** Notion: "The most ambitious companies run on Notion", logo bar a Y 557 su mobile. HubSpot
  mobile: nessuna prova nel primo viewport (marchio con domanda già esistente).
- **Evidenza.** PRACTITIONER (ricordo e attenzione, non conversione).
- **Errori comuni.** Loghi di clienti sconosciuti a colori pieni; 20 loghi in marquee; loghi senza permesso.
- **Rami.** SP, AU, AT.
- **Fonti.** CXL Institute, [*Social proof*](https://cxl.com/research-study/social-proof/); Baymard,
  [*Ways to instill trust*](https://baymard.com/research-articles/ways-to-instill-trust); Fogg et al. 2002.

### SP-012 · Contatori aggregati: numeri grandi e norma locale

- **Regola.** Usa contatori ("12.000 partecipanti", "Join 3.200 architetti italiani") **solo se il numero è grande
  per la categoria**. Rendi la norma il più vicina possibile al visitatore (stessa professione, città, situazione).
  Sotto una soglia credibile, usa rating + conteggio o loghi.
- **Perché funziona.** Goldstein, Cialdini & Griskevicius 2008: le norme descrittive ("la maggioranza degli ospiti
  riusa gli asciugamani") battono l'appello standard e funzionano meglio quando sono "provinciali" ("gli ospiti di
  **questa stanza**"). Salganik, Dodds & Watts 2006 (14.341 partecipanti): mostrare le scelte altrui aumenta
  disuguaglianza e imprevedibilità del successo. Muchnik, Aral & Taylor 2013: un segnale positivo iniziale aumenta
  del **32%** la probabilità di voti positivi e porta a valutazioni finali **+25%**; le manipolazioni negative
  vengono corrette. Controprova: Shen & Sood 2026, stelle GitHub comprate e download manipolati senza effetto
  rilevabile sui download: un pubblico esperto che sceglie per funzione può ignorare i numeri.
- **Come si progetta.** 3–4 contatori in riga, numero 32–48 px tabular-nums, etichetta 12–14 px sotto, allineati a
  sinistra o centrati sulla griglia; animazione di conteggio una sola volta all'ingresso (≤ 800 ms) e disattivata
  con `prefers-reduced-motion`. Arrotonda per difetto ("12.000+"), mai valori tondi inventati.
- **Varianti.** Contatore di risultato ("€ 4,2 M generati dai clienti"); contatore dinamico con timestamp
  ("2.341 iscritti questa settimana"); contatore storico stile McDonald's "over 100 million hamburgers sold"
  (citato da NN/g come archetipo).
- **Esempi reali.** Acquisition.com: 4 contatori da 40 px a Y 639 (10,000 Businesses Advised · 81 NPS · 97.1%
  Retention · 12,000 Participants). DotComSecrets: "International Bestseller With Over 300,000+ Copies" a Y 8.
  Hello Bar (archivio 2023): "Join Over 600,000 Websites". Liquid Death: "43 M" follower.
- **Evidenza.** FORTE sui meccanismi (norme descrittive, herding); nessun A/B test pubblico verificato sul formato
  "Join X+". Il rischio dei numeri piccoli è logica da norma descrittiva negativa, **non testato**.
- **Errori comuni.** "Unisciti a 37 utenti"; contatori senza unità chiara; "10.000+" generico quando puoi dire
  "2.300 designer a Milano".
- **Rami.** SP, FD, CP.
- **Fonti.** Goldstein, Cialdini & Griskevicius 2008, *JCR* 35 ([DOI](https://doi.org/10.1086/586910)); Salganik et al.
  2006, *Science* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/16469928/)); Muchnik et al. 2013, *Science*
  ([PubMed](https://pubmed.ncbi.nlm.nih.gov/23929980/)); Shen & Sood 2026, [arXiv 2603.07919](https://arxiv.org/abs/2603.07919);
  NN/g, [*Social proof in UX*](https://www.nngroup.com/articles/social-proof-ux/).

### SP-013 · Messaggi di popolarità inline: "acquistati" batte "visti"

- **Regola.** Sulla pagina prodotto/offerta, una riga di popolarità **integrata vicino alla CTA** con verbo di
  acquisto e finestra temporale: "**128 persone l'hanno acquistato nelle ultime 24 ore**". Preferisci acquisti a
  visualizzazioni.
- **Perché funziona.** NYX (Francia, ciclo di business completo, desktop): la formulazione "acquisti" ha aumentato il
  CTR sul bottone "buy" del **43%** e **raddoppiato** le transazioni; "visualizzazioni" +32% CTR e +33% transazioni;
  bounce **−38%** circa per entrambe. Decathlon UK (widget di visualizzazioni su 400 PDP): clic +1,5%, transazioni
  **+2,4%**, revenue +1,3%; sui visitatori di ritorno transazioni +3,3%. Hunter Boots: **+9%** di conversione nel
  Regno Unito; alternare due metriche ha aggiunto +2% UK e +1% USA. Gli effetti si riducono con la notorietà del
  marchio: doppie cifre per brand meno noti, una cifra bassa per i grandi retailer.
- **Come si progetta.** Riga 13–15 px con icona piccola (fiamma, carrello o grafico) a 8–16 px dalla CTA o dal
  prezzo; colore neutro o accento caldo, non rosso allarme; soglia minima sotto la quale la riga non compare;
  dato aggiornato lato server (niente contatori che saltano a ogni refresh).
- **Varianti.** "Il più acquistato in [categoria] questa settimana"; "3.400 persone l'hanno salvato"; alternanza di
  due metriche (Hunter Boots).
- **Evidenza.** PRACTITIONER (test singoli di piattaforme di testing, coerenti tra loro).
- **Errori comuni.** Numeri senza finestra temporale; riga identica su tutti i prodotti.
- **Rami.** SP, SC.
- **Fonti.** VWO, [*NYX*](https://wingify.com/success-stories/nyx-professional-makeup-social-proof/),
  [*Decathlon*](https://wingify.com/success-stories/decathlon-social-proof/),
  [*Hunter Boots*](https://wingify.com/success-stories/hunter-boots-value-social-proof/). Le versioni con pressione
  (viewer live, "prenotato N volte") sono in [urgency-scarcity-ui.md](./urgency-scarcity-ui.md).

### SP-014 · Notifiche di attività live (toast "X ha appena acquistato")

- **Regola.** Toast piccolo in un angolo basso, con **nome + città + prodotto + tempo relativo**, a rotazione,
  frequenza limitata, mai sopra la CTA o il form. Su mobile in alto o disattivato quando c'è una CTA sticky in basso.
- **Perché funziona.** Mathur et al. 2019 (crawl di ~53.000 pagine prodotto su ~11.000 shop): **313** istanze di
  messaggi di attività su **264** siti, terza tecnica per diffusione dopo low-stock e countdown; 22 fornitori terzi
  le offrono "chiavi in mano". I dati di efficacia sono solo dei vendor: Proof "+15% in meno di 15 minuti",
  TrustPulse "fino al 15%", ProveSource "83% di conversione in più" tra chi interagisce (bias di selezione),
  LeadFuze "+14,2%" prima/dopo senza controllo. La forma integrata e controllata (Decathlon) dà +1,5–3,3%.
- **Come si progetta.**
  - Card 280–340 × 64–80 px, angolo in basso a sinistra su desktop, 16–24 px dai bordi; miniatura prodotto 40–48 px;
    testo 13–14 px ("Marta da Torino ha acquistato il Kit Base · 2 ore fa"); link alla prova o al prodotto.
  - Visualizzazione 4–8 s (convenzione dei demo vendor), poi pausa; primo toast dopo 5–10 s di permanenza; massimo
    3–5 per sessione (spec di questo studio); pulsante chiudi ≥ 24 px con area di tocco 44 px; chiusura ricordata.
  - Entrata con traslazione 8–12 px + opacità 200–300 ms; con `prefers-reduced-motion` solo dissolvenza.
  - `role="status"` e `aria-live="polite"`, mai `assertive`.
- **Varianti.** Aggregato ("27 persone hanno prenotato oggi"); tag "Verificato da Proof"; toast di iscrizione per
  webinar; feed di attività statico in pagina invece di popup.
- **Varianti DP (catalogate da Mathur).** Notifiche hard-coded o generate da numeri casuali: **29** istanze
  ingannevoli su **20** siti; plugin WooCommerce Notification che "creerà ordini falsi dei prodotti selezionati";
  pagina Boost "Fake it till you make it". Tag `DP`.
- **Esempi reali.** tkmaxx.com, thredup.com, jcpenney.com (Mathur fig. 6); useproof.com e provesrc.com sul proprio
  sito.
- **Evidenza.** FORTE sulla diffusione (Mathur); efficacia solo PRACTITIONER/vendor non verificabile.
- **Errori comuni.** Toast che copre la sticky bar mobile o il chat widget; ritmo di uno ogni 5 s; stessi nomi che
  si ripetono.
- **Rami.** SP, SC, DP.
- **Fonti.** Mathur et al., [*Dark Patterns at Scale*](https://arxiv.org/abs/1907.07032), CSCW 2019;
  [Proof](https://useproof.com); [ProveSource](https://provesrc.com); [TrustPulse](https://trustpulse.com). Overlay e
  tempi in [popups-overlays.md](./popups-overlays.md).

### SP-015 · Badge "Più popolare" e "Bestseller"

- **Regola.** Un solo badge di popolarità per gruppo di scelta: sul **piano centrale** della tabella prezzi o sui
  **primi 3–5 prodotti** reali per vendite. Se quasi tutto ha un badge, il badge smette di funzionare.
- **Perché funziona.** Cai, Chen & Fang (esperimento sul campo randomizzato, catena di ristoranti a Pechino,
  *AER* 2009): rivelare la classifica di popolarità ha aumentato la domanda dei top 5 piatti del **13–18%**; citarli
  solo come "piatti di esempio" non aveva effetto significativo, quindi conta l'informazione di popolarità. Effetto più
  forte sui **clienti occasionali**, e la soddisfazione è migliorata. Baymard (*badge UI*): "se la maggior parte degli
  elementi ha un badge, smette di funzionare da evidenziatore".
- **Come si progetta.** Pill 20–28 px di altezza, 1–2 parole ("Più scelto", "#1 in Italia"), in alto a sinistra o a
  destra della card o a cavallo del bordo superiore del piano; colore d'accento del brand (Baymard: rosso per
  saldi/urgenza, verde per disponibile/nuovo, grigio per informativo). Il piano col badge ha bordo 2 px o fondo
  tinto e CTA piena, gli altri CTA secondaria.
- **Varianti.** "Scelto dal 62% dei clienti" (con dato reale); "Consigliato per team 5–20"; classifica numerata nella
  categoria.
- **Evidenza.** FORTE (esperimento sul campo pubblicato su *AER*).
- **Errori comuni.** Badge su tutti i piani; "Più popolare" sul piano più caro senza dato.
- **Rami.** SP, PR, AF.
- **Fonti.** Cai, Chen & Fang, [NBER w13516](https://www.nber.org/papers/w13516) / *AER* 99(3) 2009; Baymard,
  [*Badge UI*](https://baymard.com/blog/badge-ui). Tabelle prezzi in [pricing-tables.md](./pricing-tables.md).

### SP-016 · Sigilli di sicurezza attaccati ai campi di pagamento

- **Regola.** Metti 1–2 sigilli riconoscibili + lucchetto + microcopy **dentro un blocco visivamente incapsulato
  attorno ai campi della carta**, non nel footer né nell'header. Sui siti poco noti è obbligatorio; sui grandi marchi
  serve meno.
- **Perché funziona.** Baymard: la sicurezza percepita è **locale**, le preoccupazioni nascono sui campi della carta e
  non su indirizzo e spedizione. Il **19%** degli adulti USA ha abbandonato un checkout negli ultimi 3 mesi perché non
  si fidava a inserire la carta. Un sigillo "fatto in casa" inserito nei test dal 2016 ha battuto quasi tutti i sigilli
  SSL veri (tranne Norton): conta che un segnale visivo ci sia, meno quale. Gerarchia di fiducia dichiarata: Baymard
  2013 (2.510 risposte) Norton ~36%, McAfee ~23%, TRUSTe ~13%, BBB ~13%; CXL 2016 (2.100 rispondenti) PayPal
  verificato in testa (25%), poi Norton, Google Trusted Store, Visa-Mastercard, BBB. CXL eye-tracking su checkout
  Brooklinen (340 partecipanti): sigilli tutti ugualmente notati; PayPal notato dal **67%** contro McAfee **54%**
  (p = 0,045); il **62%** dichiara timori di sicurezza.
- **Come si progetta.** Contenitore dei campi carta con bordo 1 px + fondo grigio tenue, padding 16–24 px; nell'area:
  lucchetto 14–16 px accanto all'etichetta "Pagamento sicuro", 1–2 loghi (circuiti carta, PayPal o Norton) alti
  20–24 px, microcopy 13 px ("Dati cifrati, non salviamo la carta"). Bottone di pagamento con lucchetto e totale.
  Benchmark Baymard: i siti senza questa enfasi sono passati dall'89% (2012) al 66% (2016).
- **Varianti.** Badge Apple Pay / Google Pay / PayPal come bottoni express sopra il form; badge della banca o di
  Stripe per B2B.
- **Esempi reali.** Sephora, Etsy, Nike: campi di pagamento rinforzati con lucchetti (Baymard).
- **Evidenza.** PRACTITIONER (preferenze dichiarate su campioni grandi + eye-tracking). Baymard stesso consiglia di
  testare sul proprio pubblico.
- **Errori comuni.** Dieci badge in fila sotto il footer; sigilli SSL tecnici che nessuno riconosce.
- **Rami.** AU, AF, RR.
- **Fonti.** Baymard, [*Perceived security of payment form*](https://baymard.com/blog/perceived-security-of-payment-form)
  e [*Site seal trust*](https://baymard.com/research-articles/site-seal-trust); CXL Institute,
  [*Trust seals*](https://cxl.com/research-study/trust-seals/) e [*Checkout optimization*](https://cxl.com/research-study/checkout-optimization/).
  Checkout completo in [forms-checkout.md](./forms-checkout.md).

### SP-017 · Badge di garanzia accanto alla CTA

- **Regola.** La garanzia (soddisfatti o rimborsati, prova gratuita, reso gratuito) è un **badge o una riga
  immediatamente sotto la CTA** e accanto al prezzo, con durata esplicita ("Rimborso entro 30 giorni"). Ripetila nella
  top bar se è il tuo vantaggio principale.
- **Perché funziona.** Wood 2001 (*JMR*, tre esperimenti): nell'acquisto a distanza la leniency della politica di
  reso riduce il rischio percepito, e il possesso dipende più dalla percezione che dal possesso fisico (effetto
  dotazione che compensa i resi). Teubner & Graul 2020: la scarsità è particolarmente forte quando la cancellazione è
  generosa, quindi garanzia e urgenza si potenziano. La meta-analisi Janakiraman et al. 2016 è citata per "la leniency
  aumenta più gli acquisti che i resi", ma il dettaglio **non è verificato** qui. Nessun A/B test pubblico sul badge
  garanzia verificato.
- **Come si progetta.** Riga sotto il bottone, 13–15 px, icona scudo o spunta 16 px, a 8–12 px dal bottone;
  variante sigillo circolare 64–96 px accanto al blocco prezzo; testo con durata e condizione chiave in grassetto.
  Termini completi a un clic (tooltip o ancora), non solo in fondo.
- **Varianti.** Garanzia di risultato ("Se non ottieni X entro 90 giorni, ti rimborsiamo"); "Cancellazione gratuita"
  stile Booking; "Paga in struttura".
- **Esempi reali.** Ridge: top bar "99-DAY RISK-FREE TRIAL" + "LIFETIME GUARANTEE". Booking: "cancellazione
  gratuita" e "paga in struttura" tra i 4 benefit nel primo viewport.
- **Evidenza.** FORTE sul meccanismo (Wood 2001); nessun test di UI verificato.
- **Errori comuni.** Garanzia scritta solo nelle FAQ; sigillo "100% Garantito" senza durata né condizione.
- **Rami.** RR, AU.
- **Fonti.** Wood 2001, *JMR* 38 ([DOI](https://doi.org/10.1509/jmkr.38.2.157.18847)); Teubner & Graul 2020
  ([DOI](https://doi.org/10.1016/j.elerap.2019.100910)); Janakiraman et al. 2016 ([DOI](https://doi.org/10.1016/j.jretai.2015.11.002),
  solo metadati). Combinazione con la scarsità in [urgency-scarcity-ui.md](./urgency-scarcity-ui.md) (US-016).

### SP-018 · Blocchi caso studio con numeri e prima/dopo

- **Regola.** Ogni caso studio in pagina è un blocco scansionabile: **cliente riconoscibile + 1 metrica principale
  grande + periodo + 2–3 righe di contesto + link al caso completo**. Il prima/dopo mostra due stati confrontabili
  (stessa inquadratura, stessa scala, stessa unità).
- **Perché funziona.** Nessun test di conversione verificato sui blocchi caso studio o prima/dopo. Supporti
  indiretti: le aziende con posizionamento enterprise sono percepite con clienti più grandi quando mostrano clienti
  e non volti (CXL, vedi SP-020); NN/g (studio di Singapore) raccomanda per i servizi foto "da tutte le fasi del
  servizio, non solo il risultato finale"; Stanford (Fogg): rendere verificabili le informazioni e mostrare
  competenza.
- **Come si progetta.**
  - Metrica 40–64 px tabular-nums ("+212% lead qualificati"), etichetta e periodo 13–14 px ("in 5 mesi, 2025").
  - Logo cliente 24–32 px + nome e ruolo del referente con foto 40 px.
  - Prima/dopo: due pannelli affiancati con etichette "Prima"/"Dopo" fisse in alto a sinistra, o slider con maniglia
    ≥ 44 px, controllabile da tastiera (frecce) e con valore annunciato.
  - Su mobile i pannelli si impilano o lo slider occupa tutta la larghezza.
- **Varianti.** Carosello di 3 casi per settore con filtro; "risultato medio dei clienti" con base dichiarata;
  fotografie del processo (lavori in corso, team in azione).
- **Evidenza.** CONVENZIONE (nessun dato causale trovato).
- **Errori comuni.** Percentuali senza base né periodo; prima/dopo con luce, angolo o scala diversi; casi anonimi
  ("un'azienda del settore").
- **Rami.** SP, AU, EM.
- **Fonti.** NN/g, [*Trustworthiness in Web Design*](https://www.nngroup.com/articles/trustworthy-design/); Stanford,
  [*Guidelines for Web Credibility*](https://credibility.stanford.edu/guidelines/index.html).

### SP-019 · Tabella di confronto contro alternative e concorrenti

- **Regola.** Una tabella con **colonne = te e 2–4 alternative** (concorrenti, fai-da-te, "non fare nulla") e
  **righe = 5–9 attributi che il compratore usa davvero**. La tua colonna è la prima o è evidenziata; i valori sono
  verificabili.
- **Perché funziona.** NN/g: le tabelle supportano la decisione compensatoria "tra un piccolo insieme di alternative
  (di solito meno di 5–7)" e sono utili per "confrontare i prodotti di un'organizzazione con quelli di un
  concorrente". Nessun test di conversione verificato sulle tabelle contro concorrenti.
- **Come si progetta.** Massimo 5 colonne su desktop; intestazione sticky; colonna propria con fondo tinto e bordo
  2 px, intestazione con logo; valori brevi (✓, ✕, numero, testo di 2–4 parole) con icone + testo (non solo colore);
  righe 48–56 px; nota con data di verifica ("Prezzi verificati a novembre 2026"). Su mobile: tu + 1 concorrente
  selezionabile con tab, o colonna degli attributi sticky e scroll orizzontale.
- **Varianti.** "Noi vs fai-da-te vs agenzia" per servizi; tabella costi su 12 mesi; confronto con lo status quo.
- **Evidenza.** CONVENZIONE/PRACTITIONER (NN/g).
- **Errori comuni.** Attributi scelti solo perché li vinci; ✕ ovunque sugli altri (sembra falso); 8 colonne su mobile.
- **Rami.** SP, PR, AF.
- **Fonti.** NN/g, [*Comparison tables*](https://www.nngroup.com/articles/comparison-tables/). Tabelle di piano in
  [pricing-tables.md](./pricing-tables.md).

### SP-020 · Blocco fondatore/autorità, "per chi è / per chi non è" e FAQ come obiezioni

- **Regola.** (a) Il **blocco fondatore** compare quando la persona è il prodotto (consulente, creator, piccola
  azienda): foto reale, nome, credenziali verificabili, una frase di metodo. Per posizionamento enterprise sostituiscilo
  con loghi e metriche. (b) Una sezione **"Per chi è / Per chi non è"** a due colonne prima del prezzo. (c) Una **FAQ
  di 6–10 obiezioni reali** subito prima dell'ultima CTA.
- **Perché funziona.** Stanford (Fogg, linee guida su oltre 4.500 persone): mostra che c'è un'organizzazione reale,
  evidenzia la competenza, mostra che dietro il sito ci sono persone oneste e affidabili, rendi facile contattarti;
  nello studio 2002 l'identità dell'operatore è nell'8,8% dei commenti. Controprova CXL (445 partecipanti, 8 homepage
  di agenzie): la versione **senza** foto dell'"autorità" è stata percepita come più professionale (significativo su
  3 siti su 8) e con clienti più grandi (4 su 8). NN/g: le FAQ rispondono alle domande pre-acquisto e mostrano che
  l'azienda "ascolta"; vanno raggruppate per tema e non vanno inventate. "Per chi non è" non ha test verificati
  (CONVENZIONE).
- **Come si progetta.**
  - Fondatore: foto 3:4 240–360 px che guarda verso il testo; nome 20–24 px; 3–4 credenziali come righe con numero
    o nome riconoscibile; firma o citazione breve; contatto diretto (email, LinkedIn).
  - Per chi è/non è: due colonne 50/50 (impilate su mobile), 4–6 voci per lato, spunta e croce con testo, intestazioni
    "È per te se…" / "Non è per te se…".
  - FAQ: accordion `<details>`/`<summary>` o pulsanti con `aria-expanded`, domande 17–18 px in grassetto, risposte
    15–16 px con link alla prova; prima domanda aperta di default; le 3 obiezioni più frequenti in cima (prezzo,
    tempo, "funziona nel mio caso?"); CTA ripetuta sotto l'accordion. Markup `FAQPage` JSON-LD se le domande sono
    reali.
- **Varianti.** Fondatore nel hero (vedi ATF-009) per personal brand; "Lettera del fondatore" lunga per direct
  response; FAQ divisa in "Prima di comprare" e "Dopo l'acquisto".
- **Esempi reali.** Acquisition.com: autorità espressa con numeri (portfolio, contatori) più che con il volto nel
  primo viewport.
- **Evidenza.** CONVENZIONE fondata su ricerca (Stanford); PRACTITIONER per l'effetto "piccola bottega" della foto
  (percezione, non acquisto).
- **Errori comuni.** Foto del fondatore su un'offerta enterprise; FAQ di domande retoriche ("Perché siete i
  migliori?"); "Per chi non è" vuoto o finto modesto.
- **Rami.** AU, SP, CP, AF.
- **Fonti.** Stanford, [*Guidelines for Web Credibility*](https://credibility.stanford.edu/guidelines/index.html);
  Fogg et al. 2002, [*How Do People Evaluate a Web Site's Credibility?*](https://web.archive.org/web/2010/http://www.consumerwebwatch.org/pdfs/stanfordPTL.pdf);
  CXL Institute, [*Appeal to authority*](https://cxl.com/research-study/appeal-to-authority-credibility/); NN/g,
  [*FAQs deliver value*](https://www.nngroup.com/articles/faqs-deliver-value/). Ordine delle sezioni in
  [page-structures.md](./page-structures.md).

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "Le recensioni aumentano la conversione del 270%" | CITAZIONE SBAGLIATA | È la probabilità d'acquisto con 5 recensioni vs 0 (Spiegel), non un tasso di conversione di landing |
| "5 stelle è il rating migliore" | MITO | Picco a 4,0–4,7 (Spiegel); preferito 4,5 con 12 voti a 5,0 con 2 (Baymard) |
| "Qualsiasi prova sociale è meglio di niente" | MITO | Loghi poco noti non ricordati (CXL); testimonial in basso senza effetto (WikiJob); stelle GitHub comprate senza effetto (Shen & Sood); foto del fondatore meno "professionale" (CXL) |
| "I sigilli SSL rassicurano perché la gente capisce la sicurezza" | MITO | Un sigillo inventato ha battuto quasi tutti i sigilli SSL veri (Baymard) |
| "Le notifiche social proof alzano le conversioni del 15%" | NON VERIFICABILE | Numero tondo dei vendor senza metodo; l'"83%" di ProveSource confronta chi interagisce con chi no |
| "Il 70% non torna perché non si fida" (TrustPulse) | SENZA FONTE | Nessuna citazione sulla pagina |
| "Il 46% giudica la credibilità dal design" | IMPRECISO | Il design look compare nel 46,1% dei 2.440 *commenti* (Fogg 2002), non è un effetto causale |
| "Con ≤ 5 recensioni solo il 9% compra" contro "5 recensioni = +270%" | NON È UNA CONTRADDIZIONE | Servizi locali, preferenza dichiarata (BrightLocal) vs e-commerce, acquisti osservati (Spiegel): sotto ~5 recensioni sei quasi invisibile |
| "I video testimonial convertono più dei testimonial scritti" | NON VERIFICATO | Nessun test controllato trovato; le statistiche Wyzowl sono autovalutazioni dei marketer sul video in generale |
