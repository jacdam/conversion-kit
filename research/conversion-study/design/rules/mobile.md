# Mobile

Come si impugna il telefono, dove mettere ciò che si tocca, quanto grandi fare i bersagli, come ordinare la prima
schermata, quanto pesa la velocità sulla conversione e come gestire form, chiamate e popup su schermo piccolo.
Prefisso ID: `MO`.

Legenda forza dell'evidenza: **FORTE** (studi peer-reviewed, replicati o dataset molto grandi) · **PRACTITIONER**
(singolo A/B test, dati di agenzia o vendor) · **CONVENZIONE** (opinione esperta, framework) · **MITO** (smentito).
Rami: vedi [README dello studio](../../README.md).

## Dati di base da tenere a mente

| Dato | Valore | Fonte | Forza |
|---|---|---|---|
| Impugnatura (2013, 1.333 osservazioni) | una mano **49%**, culla **36%**, due mani **15%** | Hoober, UXmatters 2013 | FORTE (osservazionale) |
| Tocco con un solo pollice (2017) | **75%**; meno del 50% tiene il telefono con una mano | Hoober 2017, incl. 120 M di eventi touch | FORTE |
| Dimensione bersaglio che contiene il 95% dei tocchi | **7 mm** al centro, **~12 mm** negli angoli | Hoober 2017 | FORTE |
| Bersagli minimi | WCAG AA **24×24 px**; AAA **44×44 px**; Apple **44×44 pt**; Android **48×48 dp**; NN/g **1×1 cm** | W3C, Apple, Google, NN/g | CONVENZIONE + FORTE |
| Conversione per dispositivo (retail globale) | desktop **4,14%**, tablet 3,61%, mobile **2,94%** | Dynamic Yield, dic. 2024 | PRACTITIONER |
| Conversione per dispositivo (450 negozi Shopify) | mediana mobile **1,5%** vs desktop **1,2%** | Littledata, ago–nov 2026 | PRACTITIONER |
| Navigazione nascosta (hamburger) su mobile | usata nel **57%** dei casi vs **86%** con navigazione combinata | NN/g 2016, 179 partecipanti | FORTE |
| Comprensione del testo, telefono vs computer | **nessuna differenza pratica** (lettura più lenta sui testi difficili) | NN/g 2016, n = 276 | FORTE |
| Velocità, A/B test pulito | LCP −31% (8,3 → 5,7 s) = **+8% vendite** | Vodafone Italia, web.dev | PRACTITIONER (A/B vero) |
| Velocità, test randomizzato a larga scala | ogni **100 ms** in meno = **+0,6%** di ricavi | Bing, Kohavi et al. KDD 2013 | FORTE |
| Soglie Core Web Vitals (p75) | **LCP ≤ 2,5 s**, **INP ≤ 200 ms**, **CLS ≤ 0,1** | web.dev *Web Vitals* | CONVENZIONE (standard Google) |
| Quota traffico mobile mondiale 2025 | **58,5%** | StatCounter | FORTE |

---

### MO-001 · La zona del pollice corretta: il centro, non solo il fondo

- **Regola.** Contenuto principale e azioni frequenti nella **fascia centrale** dello schermo; azioni secondarie
  (tab, navigazione, CTA persistente) lungo i bordi **in alto e in basso**; azioni terziarie nei menu agli angoli.
  Non spostare tutto in basso con l'argomento che "la parte alta non si raggiunge".
- **Perché funziona.** Hoober 2013 (1.333 osservazioni in strada, aeroporti, mezzi pubblici; 780 mentre toccavano lo
  schermo): una mano **49%**, culla **36%** (pollice 72%, dito 28%), due mani **15%**; le persone cambiano presa di
  continuo. Nel 2017 (oltre 1.300 osservazioni + 651, più un dataset di 120 milioni di tocchi): il **75%** tocca con un
  solo pollice, ma **meno del 50%** tiene il telefono con una mano e il **10%** lo tiene in una mano e tocca con l'altra.
  Gli utenti **preferiscono guardare e toccare il centro**. Hoober definisce il classico grafico "thumb-sweep"
  "well-known, but incorrect": il tasto Indietro in alto a sinistra è "usually the most-used button on the screen".
- **Come si progetta.**
  - Centro (Y ≈ 25–75% del viewport): headline, prova, form, scelte del quiz.
  - Bordo basso: barra CTA sticky (MO-003), tab bar.
  - Bordo alto: logo, "Menu" etichettato, carrello.
  - Angoli: azioni rare (chiudi, lingua, condividi), con bersagli più grandi (≥ 12 mm ≈ 48 px).
- **Evidenza.** FORTE (osservazionale su larga scala, ripetuto).
- **Errori comuni.** Progettare sull'heatmap "pollice destro" e mettere azioni distruttive in alto a sinistra
  pensando che siano irraggiungibili (Hoober lo sconsiglia espressamente).
- **Rami.** AT, AF.
- **Fonti.** UXmatters, Hoober *How do users really hold mobile devices?* (2013); UXmatters, Hoober *Design for
  fingers, touch, and people, part 1* (2017).

### MO-002 · Bersagli: 48 px come standard, 44 come minimo pratico, angoli più grandi

- **Regola.** Ogni elemento toccabile ≥ **48×48 px** (CTA primaria 48–56 px di altezza, a tutta larghezza fino a
  480 px), mai sotto **44×44**; distanza ≥ **8 px** dai bersagli vicini. Bersagli negli angoli e vicino ai bordi
  più grandi di quelli centrali.
- **Perché funziona.** WCAG 2.2: 2.5.8 (AA) **24×24 CSS px**, 2.5.5 (AAA) **44×44**, più grande se il controllo è frequente,
  difficile da annullare o vicino al bordo. Apple HIG: **44×44 pt** di default (minimo 28×28). Android: **48×48 dp**
  ("larger is even better"), separati da ≥ 8 dp; 48 dp ≈ 9 mm. NN/g (Parhi, Karlson, Bederson): minimo **1×1 cm**;
  il polpastrello è largo 1,6–2 cm, l'impronta del pollice ≈ 2,5 cm. Hoober: 7 mm bastano al centro, servono ~12 mm
  negli angoli per contenere il 95% dei tocchi.
- **Come si progetta.**
  - Link testuali nel corpo: padding verticale che porti l'area di tap a 44 px senza cambiare l'aspetto
    (`padding-block` + margine negativo, o `::after` esteso).
  - Icone 24 px dentro un'area di 48 px.
  - Checkbox e radio: l'intera riga con la label è toccabile, altezza ≥ 48 px.
  - Ingrandire il bottone oltre il necessario non aiuta: Aagaard ha visto **−10,56%** di vendite con un bottone più
    grande e lo stesso testo (vedi [cta-buttons.md](./cta-buttons.md)).
- **Esempi reali.** Sotto soglia: Notion mobile, CTA 280×38; Ridge 180×42. Corretti: ClickFunnels 330×48 a tutta
  larghezza; Noom 340×60; Acquisition.com 360×50.
- **Evidenza.** CONVENZIONE (standard) + FORTE (Parhi et al. 2006, Hoober).
- **Rami.** AF.
- **Fonti.** W3C *Understanding SC 2.5.8 Target size (minimum)* e *2.5.5 (enhanced)*; Apple HIG *Accessibility*;
  Android *Make apps more accessible*; NN/g *Touch targets on touchscreens*; Hoober 2017.

### MO-003 · Barra CTA sticky in basso che apre l'azione sul posto

- **Regola.** Su PDP e landing mobile, una barra fissa in basso a tutta larghezza con **prezzo + CTA primaria**, che
  compare quando la CTA nella pagina esce dalla vista. Al tap apre l'azione **sul posto** (drawer/bottom sheet con
  varianti e conferma), non uno scroll verso il bottone originale.
- **Perché funziona.** GrowthRock (integratori, mobile PDP, 3 varianti, 14 giorni, >3.000 ordini per variante): barra
  sticky che apre un **drawer** → **+5,2% ordini** (98% sig.), clic su ATC +11,8%; barra che fa **scorrere** fino
  all'ATC → clic +6% ma **nessuna differenza significativa sugli ordini**. Desktop: buy box sticky a destra **+7,9%
  ordini** (99%). GoodUI #41 "Sticky Call To Action" ha **29 test**, il pattern di bottone più replicato del database
  (effetto riservato agli abbonati). GrowthRock stessa avverte che "not all instances" di CTA sticky hanno vinto.
- **Come si progetta.**
  - Altezza 64–72 px totali, bottone ≥ 48 px, `padding-bottom: env(safe-area-inset-bottom)`; fondo pieno o con bordo
    superiore 1 px, nessun blur pesante.
  - Contenuto: prezzo (16–18 px bold) a sinistra + bottone (60–70% della larghezza) a destra; oppure solo bottone a
    tutta larghezza con il prezzo nel testo ("Aggiungi · 34,90 €").
  - Si nasconde quando la CTA originale o il form sono visibili e quando la tastiera è aperta.
  - Budget dello schermo: header fisso + barra sticky + chat non devono superare il 20–25% dell'altezza (Speero:
    con tutti e tre si usano "only two-thirds of your space").
- **Varianti.** Servizi locali: barra a due bottoni "Chiama" + "Preventivo" (MO-013). Lead B2B: "Prenota la call" che
  apre il calendario in un sheet ([forms-checkout.md](./forms-checkout.md), FC-019).
- **Evidenza.** PRACTITIONER (test singoli ben dimensionati + meta-pattern GoodUI con effetto non pubblico).
- **Errori comuni.** Barra presente fin dal primo viewport sopra la CTA dell'hero (doppia CTA); CTA aziendale che non
  corrisponde al passo successivo dell'utente ("Schedule a demo" sulla pagina del blog).
- **Rami.** AF, AT.
- **Fonti.** GrowthRock *Sticky add-to-cart button example*; GoodUI pattern #41; Speero *Are sticky CTAs really that
  sticky?* (2022).

### MO-004 · L'ordine della prima schermata mobile

- **Regola.** Su 390×844 (viewport utile ~390×664 con le barre di Safari): **headline (≤ 3 righe) → sub (≤ 2 righe) →
  CTA o primo campo → prova breve → visual**. Il visual va sotto la CTA o compresso a 180–260 px. La CTA entro
  **Y ≈ 450–600**.
- **Perché funziona.** Il testo di valore e l'azione devono stare nella metà alta, dove cade oltre il 65% del tempo
  speso ATF (vedi [above-the-fold.md](./above-the-fold.md), ATF-004). Una foto a tutto schermo sopra la headline
  spinge la CTA sotto la fold reale. Su pagine lente l'utente scorre prima che l'hero appaia: l'11% inizia a scorrere
  entro 4 s, e con caricamenti oltre i 9 s il 21% ha già scorso (MOVR 2015 via CXL).
- **Come si progetta.**
  - Nav 56–64 px; top bar promozionale ≤ 32 px o assente; nessun breadcrumb sopra la headline.
  - Headline 32–44 px, interlinea 1,05–1,15; sub 16–18 px.
  - Prova in una riga (★ 4,8 · 2.340 recensioni) subito sotto la CTA.
  - Altezza hero in `svh`, non `vh` (ATF-001).
- **Varianti.** E-commerce: Amazon mette il **rating sopra la foto** (Y 378) e il titolo a 14 px. Form-hero: Booking
  inizia il form a Y 228 e mette "Cerca" a Y 398. Quiz: Noom mostra solo domanda + "Continue" a Y 456.
- **Esempi reali.** Da non copiare: HubSpot mobile, 6 parole ATF e CTA secondaria a Y 729 su 844; AG1 mobile, banner
  cookie che copre metà schermo; Ridge e AG1 con headline a Y 368–419 su foto a tutto campo.
- **Evidenza.** FORTE sull'attenzione (NN/g); PRACTITIONER (MOVR) sullo scroll precoce; ordine e Y sono specifiche di
  progetto ricavate dagli esempi misurati.
- **Rami.** AT, AF.
- **Fonti.** NN/g *Scrolling and attention* (2018); CXL *Above the fold* (dati MOVR 2015 Q2); esempi misurati in
  [examples/](../examples/README.md).

### MO-005 · Il divario di conversione mobile/desktop: dati in conflitto

- **Regola.** Non dare per scontato che il mobile converta "molto peggio". Misura il tuo rapporto mobile/desktop
  (Relative Mobile Conversion Rate = CR mobile ÷ CR desktop) e usalo come KPI di progetto; su traffico a
  maggioranza mobile progetta mobile-first e verifica il desktop, non il contrario.
- **Perché funziona.** I dati recenti non concordano:
  - Dynamic Yield (12 mesi a dic. 2024): media 3,29%, desktop **4,14%**, tablet 3,61%, mobile **2,94%** (mobile ≈ 71%
    del desktop).
  - Littledata (450 negozi Shopify, ago–nov 2026): mediana mobile **1,5%** contro desktop **1,2%**; nel top 10%
    mobile 4,3% e desktop 4,7%. Sui DTC Shopify il divario alla mediana si è chiuso o invertito.
  - Statista: nel Q1 2026 circa **tre quarti** delle visite retail da smartphone generano "more than two-thirds"
    degli ordini: il mobile converte ancora sotto la sua quota di traffico.
  - web.dev/Swappie: Relative Mobile CR medio dei top 10 e-commerce USA = **50%** (statistiche 2020); Swappie è
    passata da 24% a 34% con interventi di velocità, **+42%** di ricavi mobile.
  - Unbounce (benchmark per settore): legale con **88%** di traffico mobile e CR mobile **21%** contro 15,9% desktop;
    servizi professionali con il mobile **40%** sotto il desktop.
- **Come si progetta.** Segmenta ogni report per dispositivo; fissa un obiettivo di Rel. mCvR (es. passare dal
  50% al 70%); attacca prima velocità (MO-008), form (MO-012) e CTA sticky (MO-003).
- **Evidenza.** PRACTITIONER (benchmark di vendor, definizioni e campioni diversi). Lo stato vero è "dipende da
  settore e piattaforma".
- **Errori comuni.** Citare un unico "il mobile converte il X% in meno" come legge universale.
- **Rami.** AF, PE.
- **Fonti.** Dynamic Yield *Conversion rate benchmarks* (archivio dic. 2024); Littledata *Ecommerce conversion rate*
  2026; Statista *Online shopper conversion rate worldwide*; web.dev *Swappie case study*; Unbounce *Conversion
  benchmark report* (legal, professional services).

### MO-006 · Navigazione: destinazioni principali visibili, menu etichettato

- **Regola.** Su mobile mostra in chiaro **3–5 destinazioni principali** (link visibili o tab bar) più "Menu"/"Altro"
  con etichetta testuale. Mai solo un'icona hamburger o una freccia senza testo. Su desktop niente hamburger. Sulle
  landing di conversione la navigazione si riduce o sparisce.
- **Perché funziona.** NN/g 2016 (179 partecipanti, 6 siti, con WhatUsersDo): su mobile la navigazione nascosta è stata
  usata nel **57%** dei casi contro l'**86%** della navigazione combinata (visibile + menu); su desktop **27%** contro
  48–50%. Supermarket HQ, con un grande bottone "Browse" e la navigazione ripetuta in fondo, ha avuto l'**89%** di uso;
  Bloomberg, con una piccola freccia senza etichetta accanto al logo, il **44%**. Hoober: nei suoi test il 100% dei
  partecipanti ha trovato una voce nel menu in pochi secondi, ma la navigazione primaria non va nascosta.
- **Come si progetta.** Bottone menu 48×48 con icona + parola "Menu" 13–14 px; tab bar con 3–5 voci, icona 24 px +
  etichetta 11–12 px, altezza 56 px + safe area; menu aperto a tutto schermo con voci da 48–56 px.
- **Varianti.** Landing di campagna e funnel: zero navigazione (Noom, DotComSecrets con 0 link di nav), solo logo non
  cliccabile o che porta all'ancora della CTA.
- **Evidenza.** FORTE (studio quantitativo NN/g).
- **Rami.** AT, AF.
- **Fonti.** NN/g *Hamburger menus and hidden navigation hurt UX metrics*; NN/g *Find navigation on mobile even
  with a hamburger*; Hoober 2017.

### MO-007 · Leggere su mobile: stessa comprensione, meno pazienza

- **Regola.** Non riscrivere il contenuto "per il mobile" a metà lunghezza per paura che non venga capito. Tieni la
  stessa argomentazione, ma frasi brevi, paragrafi di 2–4 righe sul telefono, un'idea per blocco e sottotitoli ogni
  2–3 paragrafi. Semplifica i passaggi difficili, perché è lì che il mobile rallenta.
- **Perché funziona.** NN/g 2016 (4 studi, n = 276): "no practical differences" nella comprensione tra telefono e
  computer, ma sui testi difficili il mobile rallenta la lettura. Lo studio 2011 (Singh et al., n = 50, test Cloze su
  informative privacy): 39,18% su desktop contro 18,93% su schermo da telefono; è stato superato dal 2016.
- **Come si progetta.** Testo 16–18 px, interlinea 1,5–1,6, misura 30–45 caratteri per riga a 390 px con margini
  laterali 16–24 px; termini tecnici spiegati in linea; tabelle trasformate in liste o scroll orizzontale con
  indicatore; accordion per FAQ e dettagli tecnici, con la risposta chiave nella prima riga.
- **Evidenza.** FORTE (replicazione NN/g); la raccomandazione di brevità resta CONVENZIONE di NN/g.
- **Errori comuni.** Citare "sul mobile si capisce la metà" (dato 2011 superato); nascondere la prova sociale e
  l'argomentazione dietro "Leggi di più" solo su mobile.
- **Rami.** CP, AT.
- **Fonti.** NN/g *Reading content on mobile devices* (2016); NN/g *Mobile content is twice as difficult* (2011).

### MO-008 · Velocità e conversione: i dati che reggono

- **Regola.** Pagine transazionali con caricamento percepito in **1–2 s** su mobile reale; ogni decimo di secondo
  guadagnato sul primo viewport vale. Prima della grafica del hero, ottimizza ciò che ritarda testo e CTA.
- **Perché funziona.** Dati verificati, dal più solido:
  - **Bing** (Kohavi et al., KDD 2013): rallentamento randomizzato di 100 e 250 ms su due gruppi del 10% per due
    settimane → "every **100msec improves revenue by 0.6%**". Nello stesso paper, Etsy ha visto che 200 ms di ritardo
    "did not matter".
  - **Vodafone Italia** (web.dev): A/B 50/50 su traffico pagato, pagine visivamente identiche, LCP **−31%**
    (5,7 vs 8,3 s) → **+8% vendite**, +15% lead/visite, +11% carrello/visite.
  - **Deloitte/Google/55** (*Milliseconds Make Millions*, 37 brand, 30,5 M sessioni, osservazionale): **0,1 s** più
    veloce su mobile → retail conversioni **+8,4%** e AOV +9,2%; travel conversioni **+10,1%**.
  - **Portent** (20 siti, 30 giorni, correlazionale): B2B a 1 s converte **3×** un sito a 5 s; e-commerce CR **3,05%** a
    1 s, 1,68% a 2 s, 1,12% a 3 s, 0,67% a 4 s.
  - **Google/SOASTA 2017** (modello): probabilità di rimbalzo **+32%** da 1 a 3 s; **+113%** da 1 a 7 s; **+123%** da 1
    a 10 s.
  - **Akamai 2017** (10 mld di visite, correlazionale): 100 ms di ritardo = **−7%** di conversioni; 2 s = **+103%** di
    rimbalzi.
  - web.dev: Renault 1 s di LCP in meno = **+13%** conversioni (regressione); Swappie **+42%** ricavi mobile; Economic
    Times **−43%** rimbalzi (LCP 4,5 → 2,5 s); redBus **~+7%** vendite (INP).
- **Come si progetta.** Budget per pagina di conversione su mobile: HTML critico + CSS inline ≤ 50 KB compressi,
  JS ≤ 150 KB compressi nel primo caricamento, immagine LCP ≤ 100–150 KB, 1–2 font. Testo e CTA del hero renderizzati
  lato server; script di terze parti (chat, heatmap, A/B) caricati dopo l'interazione o in idle.
- **Evidenza.** FORTE (Bing, randomizzato) e PRACTITIONER (Vodafone A/B; gli altri osservazionali o prima/dopo). I casi
  web.dev sono pubblicati da Google anche per promuovere i CWV: bias di pubblicazione. I budget in KB sono
  specifiche di progetto, non dati di fonte.
- **Errori comuni.** Citare Amazon "100 ms = −1% vendite" come legge (vedi miti); ottimizzare il punteggio Lighthouse
  da laboratorio ignorando i dati di campo.
- **Rami.** AF.
- **Fonti.** Kohavi et al., *Online controlled experiments at large scale* (KDD 2013); web.dev *Vodafone*, *Renault*,
  *Swappie*, *Economic Times*, *redBus* case studies; Deloitte *Milliseconds make millions* (2020); Portent *Site
  speed is hurting everyone's revenue* (2019, agg. 2022); Think with Google, *Page load time statistics*
  (archivio); Akamai *State of online retail performance*, primavera 2017 (archivio).

### MO-009 · Core Web Vitals come criterio di accettazione

- **Regola.** Al 75° percentile dei caricamenti reali, segmentati per mobile: **LCP ≤ 2,5 s**, **INP ≤ 200 ms**,
  **CLS ≤ 0,1**. Sulle pagine di conversione punta a LCP **< 1,6 s**.
- **Perché funziona.** Sono le soglie "good" di Google, misurate al p75 e usate nel ranking (INP ha sostituito FID nel
  2024). Renault ha osservato benefici fino a ~1 s di LCP e −14 punti di rimbalzo sotto LCP 1,6 s; Yahoo! JAPAN News:
  CLS −0,2 → +15,1% pagine viste per sessione; Economic Times: CLS 0,25 → 0,09 insieme a LCP 4,5 → 2,5 s → −43% di
  rimbalzi.
- **Come si progetta.**
  - LCP: immagine o testo del hero con `fetchpriority="high"` e preload; niente lazy-load sull'immagine LCP; font
    display in preload con `font-display: swap`.
  - CLS: `width`/`height` o `aspect-ratio` su ogni immagine, embed e iframe; spazio riservato per banner cookie, barre
    promo e widget di recensioni; niente contenuto iniettato sopra quello esistente.
  - INP: nessun task JS > 50 ms al tap sulla CTA; feedback visivo del bottone entro 100 ms.
- **Evidenza.** CONVENZIONE (standard Google) + PRACTITIONER (casi web.dev).
- **Rami.** AF.
- **Fonti.** web.dev *Web Vitals*; web.dev *Renault*, *Yahoo! JAPAN News*, *Economic Times* case studies.

### MO-010 · Peso del hero e delle immagini

- **Regola.** Il hero mobile pesa poco: una sola immagine (AVIF/WebP, dimensionata per 390–430 px a DPR 2–3),
  niente video in autoplay come elemento LCP, niente caroselli. Pagina complessiva sotto qualche centinaio di elementi.
- **Perché funziona.** Google/SOASTA: passando da 400 a 6.000 elementi la probabilità di conversione cala del **95%**
  (modello). Su 11 M di landing page di annunci mobile (gen. 2018) il **70%** impiegava più di 5 s a mostrare il
  contenuto visivo ATF; caricamento completo medio ~15 s. Vodafone ha ottenuto il suo LCP −31% anche con
  l'ottimizzazione delle immagini.
- **Come si progetta.** `srcset` con larghezze 400/800/1200; `sizes="100vw"` su mobile; qualità AVIF 45–60; immagini
  sotto la fold con `loading="lazy"` e `decoding="async"`; video con poster statico e caricamento al tap o in idle;
  icone in SVG inline; sfondi decorativi in CSS invece che bitmap. Dettagli di art direction in
  [imagery-color-type.md](./imagery-color-type.md).
- **Evidenza.** PRACTITIONER (dataset Google, correlazionale/modellato). Le specifiche di formato sono raccomandazioni
  di progetto.
- **Errori comuni.** Immagine hero desktop da 2.400 px servita anche al telefono; video di sfondo di 5–10 MB.
- **Rami.** AF.
- **Fonti.** Think with Google *Mobile page speed new industry benchmarks* (archivio, versioni US e CA); web.dev
  *Vodafone case study*.

### MO-011 · Popup su mobile: niente interstiziali all'ingresso

- **Regola.** Sulle landing mobile raggiunte da ricerca organica, **nessun overlay a tutto schermo all'ingresso**. Usa
  una barra in alto o in basso, o un teaser piccolo (20–30% dello schermo), oppure trigger al clic, all'uscita, dopo
  lo scroll o alla seconda pagina. La X di chiusura ≥ 44 px e lontana dai bordi.
- **Perché funziona.** Google (dal 10 gennaio 2017): le pagine il cui contenuto non è facilmente accessibile "on the
  transition from the mobile search results may not rank as highly"; penalizzati popup che coprono il contenuto e
  interstiziali da chiudere; esenti cookie, verifica età e "banners that use a reasonable amount of screen space".
  Wisepops (1 mld di visualizzazioni, solo popup email): mobile **4,98%** contro desktop **3,67%**; trigger al clic
  **54,42%**, all'ingresso **4,72%**; picco di ritardo a **11–15 s** (6,45%); dopo **2 pagine** 9,84%. NN/g: le
  sovrapposizioni impilate sono "even worse … on small devices"; la chiusura accidentale va spesso contro le
  aspettative.
- **Come si progetta.** Bottom sheet alto ≤ 30% dello schermo con un solo campo, chiudibile con swipe e con X 44×44;
  non coprire la barra CTA sticky; un solo overlay per sessione; banner cookie compatto in basso (≤ 25% dell'altezza),
  non a metà schermo. Altri dettagli in [popups-overlays.md](./popups-overlays.md).
- **Varianti.** Tecnica DP: overlay all'uscita su mobile attivato dallo scroll verso l'alto o dal tasto Indietro
  (trigger OptinMonster).
- **Evidenza.** CONVENZIONE (policy Google) + PRACTITIONER (dataset vendor) + qualitativo NN/g. Le affermazioni Wisepops
  "popup nei primi 5 s = fino a +50% di rimbalzi" sono **senza fonte**.
- **Esempi reali.** AG1 mobile: banner cookie che copre metà del primo viewport.
- **Rami.** AF, DP.
- **Fonti.** Google Search Central *Helping users easily access content on mobile* (2016); Wisepops *Popup statistics
  2026*; Wisepops *Mobile popups best practices*; NN/g *Overlay overload*; NN/g *Accidental overlay dismissal*.

### MO-012 · Tastiera giusta per ogni campo

- **Regola.** Ogni campo apre la tastiera del suo dato: email con @, telefono con tastierino, CAP e carta con
  tastierino numerico, URL con ".com". L'invio della tastiera porta al campo successivo o invia l'ultimo passo.
- **Perché funziona.** NN/g (*mobile input checklist*) mette tastiera corretta, autocomplete, niente autocorrezione su
  nomi/indirizzi/email e formattazione automatica tra i 14 punti di un input mobile usabile. Ogni cambio manuale di
  tastiera è un passo in più su uno schermo dove la tastiera occupa già metà dell'altezza.
- **Come si progetta.**
  - `type="email"` · `type="tel"` · `inputmode="numeric"` + `pattern="[0-9]*"` per CAP, carta, CVC, OTP ·
    `inputmode="decimal"` per importi · `type="url"`.
  - `enterkeyhint="next"` sui campi intermedi e `enterkeyhint="send"`/`"done"` sull'ultimo.
  - `autocomplete="one-time-code"` sull'OTP, così iOS e Android propongono il codice dall'SMS.
  - Date: selettore nativo (`type="date"`) o tre scelte rapide ("Oggi", "Domani", "Scegli data"), non tre select.
  - Lista completa degli attributi `autocomplete` in [forms-checkout.md](./forms-checkout.md) (FC-008).
- **Evidenza.** CONVENZIONE (NN/g). Gli attributi sono specifiche HTML.
- **Errori comuni.** `type="number"` per CAP e carta (toglie gli zeri, aggiunge frecce); campi divisi che obbligano a
  toccare ogni casella.
- **Rami.** AF.
- **Fonti.** NN/g *Mobile input checklist*.

### MO-013 · Form compilabili con un pollice

- **Regola.** Su mobile: una colonna, campi a tutta larghezza alti 48–56 px, label sopra, massimo 1–3 campi per
  schermata nei multi-step, bottone di avanzamento a tutta larghezza e sempre raggiungibile sopra la tastiera. Scelte
  a tap (card, chip, segmented control) al posto di campi di testo e select dove le opzioni sono poche.
- **Perché funziona.** Zuko: il **73,8%** delle sessioni sui form analizzati arriva da mobile. Baymard: label a sinistra
  su mobile troncano email e numeri di carta e fanno riscrivere; in landscape la tastiera lascia il 33% o il 18% dello
  schermo. Baymard sull'abbandono: il mobile ha rischio più alto per "smaller screens, more cumbersome form entry,
  and weaker error recovery". Il 75% tocca con un solo pollice (Hoober).
- **Come si progetta.**
  - Campo con focus portato nella metà alta dello schermo (`scrollIntoView({block: "center"})`) quando si apre la
    tastiera.
  - Scelte rapide: card da 64–80 px di altezza, 2 per riga, avanzamento automatico al tap.
  - Messaggi di errore sotto il campo, visibili senza chiudere la tastiera.
  - Bottone "Avanti" non sticky mentre la tastiera è aperta se copre il campo attivo; altrimenti subito sotto
    l'ultimo campo.
  - Regole complete su label, validazione e campi in [forms-checkout.md](./forms-checkout.md).
- **Evidenza.** FORTE qualitativo (Baymard) + PRACTITIONER (Zuko) + specifiche di progetto.
- **Rami.** AF, IP.
- **Fonti.** Zuko *Benchmarking*; Baymard *Mobile form usability: label position*; Baymard *Cart abandonment rate*;
  Hoober 2017.

### MO-014 · Click-to-call per servizi locali e urgenti

- **Regola.** Quando la conversione è una telefonata (servizi locali, legale, sanità, riparazioni urgenti), metti un
  bottone **"Chiama ora"** con link `tel:` nella barra sticky in basso, accanto alla CTA di preventivo, e il numero
  visibile nel primo viewport. Orari di risposta accanto al bottone.
- **Perché funziona.** Unbounce, settore legale: **88%** di traffico mobile e CR mobile **21%** contro 15,9% desktop,
  l'unico settore con il divario invertito. Da qui la scelta di progetto (inferenza, non raccomandazione della fonte):
  mobile-first, click-to-call sticky e form breve. Nei servizi professionali il mobile converte il **40%** in meno del desktop, quindi conviene
  ridurre l'attrito proprio lì.
- **Come si progetta.** Barra sticky a due bottoni da 50% ciascuno: [Chiama] secondario (contorno) + [Preventivo
  gratuito] pieno, oppure l'inverso se la chiamata è l'obiettivo principale; icona telefono SVG 20 px; testo sotto
  "Rispondiamo 8–20, lun–sab" 12–13 px. `href="tel:+39..."` in formato internazionale. Su desktop il numero è
  testo selezionabile, non un bottone che apre l'app di sistema.
- **Varianti.** Fuori orario il bottone diventa "Richiamami" con un solo campo telefono.
- **Evidenza.** PRACTITIONER (benchmark Unbounce per settore); la composizione della barra è una specifica di progetto.
- **Errori comuni.** Numero solo nel footer; numero in un'immagine non cliccabile.
- **Rami.** AF, PE.
- **Fonti.** Unbounce *Conversion benchmark report*: legal, professional services.

### MO-015 · Il budget dello schermo per gli elementi fissi

- **Regola.** La somma di tutti gli elementi fissi (header, top bar, barra CTA, chat, banner cookie) non supera il
  **25%** dell'altezza del viewport mobile. Header fisso che si nasconde allo scroll in giù e riappare allo scroll in
  su.
- **Perché funziona.** Speero: con header fisso, CTA sticky e chatbot si finisce per usare "only two-thirds of your
  space". Il viewport utile di un iPhone 390×844 con le barre di Safari è già solo 390×664 (descrittori Playwright,
  vedi [above-the-fold.md](./above-the-fold.md)).
- **Come si progetta.** Header 56 px che collassa a 0 allo scroll; barra CTA 64–72 px; chat come bottone flottante
  48 px che non copre la barra; top bar promozionale non fissa.
- **Esempi reali.** AG1 mobile: cookie banner sul 50% del primo viewport.
- **Evidenza.** CONVENZIONE (Speero, discussione di esperti) + misure dei viewport.
- **Rami.** AT, AF.
- **Fonti.** Speero *Are sticky CTAs really that sticky?*; Playwright `deviceDescriptorsSource.json`; esempi in
  [examples/](../examples/README.md).

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "Amazon: ogni 100 ms costano l'1% delle vendite" | NON VERIFICABILE / DATATO | Esperimento interno c. 2006, cifra solo in una slide di Linden (offline) e nelle citazioni di Kohavi; il post di Linden non ha numeri. Dato moderno randomizzato: Bing **0,6%** ogni 100 ms; Etsy: 200 ms "did not matter" |
| "Il rimbalzo cresce del 90% da 1 a 5 s" / "+106% da 1 a 6 s" | NON TROVATO | Nelle pagine archiviate di Think with Google risultano solo +32% (1→3 s), +113% (1→7 s), +123% (1→10 s). Sono comunque stime di un modello |
| "Il 53% degli utenti mobile abbandona dopo 3 s" | METODO NON PUBBLICO | Dato Google/DoubleClick 2016 ripetuto da Akamai 2017 |
| "Thumb zone: gli utenti non arrivano in alto" | MITO (per lo stesso Hoober) | Il grafico thumb-sweep è "well-known, but incorrect"; si preferisce il centro; il tasto Indietro in alto è il più usato |
| "Sul mobile si capisce la metà" | SUPERATO | NN/g 2016, n = 276: nessuna differenza pratica; lo studio 2011 era un test Cloze su testi molto difficili |
| "Il mobile converte molto peggio del desktop" | DIPENDE DAL CONTESTO | Dynamic Yield 2024: 2,94% vs 4,14%; Littledata 2026 su Shopify: mediana mobile 1,5% > desktop 1,2%; legale: mobile 21% vs 15,9% |
| "La CTA sticky vince sempre" | SEMPLIFICATO | GrowthRock: la barra che fa scorrere non ha mosso gli ordini; vince quella che apre un drawer |
| "Bottone più grande = più clic" | FALSO come regola | −10,56% di vendite con un bottone più grande (Aagaard) |
| "Un popup nei primi 5 s aumenta i rimbalzi fino al 50%" | SENZA FONTE | Affermazione Wisepops senza metodo |
