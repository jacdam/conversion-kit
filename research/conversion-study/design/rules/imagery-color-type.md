# Immagini, colore e tipografia

Quali immagini guardano davvero i visitatori, come usare foto, video, mockup e 3D senza spingere giù la CTA,
cosa è dimostrato sul colore (contrasto e isolamento) e cosa è folklore (tinte "che convertono"), soglie di
contrasto, dark mode, e come la tipografia agisce sulla credibilità attraverso la fluidità di lettura.
Prefisso ID: `IC`.

Legenda forza: **FORTE** · **PRACTITIONER** · **CONVENZIONE** · **MITO** (vedi [above-the-fold.md](./above-the-fold.md)).
Rami: vedi [README dello studio](../../README.md).

## Dati di base da tenere a mente

| Dato | Valore | Fonte | Forza |
|---|---|---|---|
| Ritratti vs biografie (pagina team FreshBooks) | **+10%** di tempo sulle foto, anche se le bio occupavano il **316%** di spazio in più | NN/g, *Photos as Web Content* | PRACTITIONER/CONVENZIONE |
| Highrise: pagina lunga vs originale | **+37,5%** iscrizioni (oltre 42.000 visitatori) | 37signals 2010 | PRACTITIONER |
| Highrise: "Person Page" (grande foto di cliente sorridente) vs pagina lunga | **+47%** iscrizioni a pagamento; con più contenuto sotto **−22%** | 37signals 2010 | PRACTITIONER |
| Foto del fondatore invece di stock "signora con cuffie" | **+35%** richieste di consulenza | MarketingExperiments | PRACTITIONER |
| Prima azione sulla scheda prodotto | **56%** esplora le immagini; **42%** cerca di capire le dimensioni dalle foto | Baymard | FORTE |
| Siti top-60 senza immagine "in scala" | **28%** | Baymard | FORTE |
| Siti con immagini insufficienti per valutare il prodotto | **25%** (bassa risoluzione 14%, zoom insufficiente 11%) | Baymard | FORTE |
| Play rate del video per posizione | forte calo tra la zona 3 e la 4 (zone da **250 px**, 95.000 pagine); larghezza migliore **401–600 px** | Wistia | PRACTITIONER |
| CTA dentro i video | conversione media **~16%** su **36.000** CTA | Wistia | PRACTITIONER |
| Contrasto testo (WCAG AA) | **4,5:1**; testo grande (≈ 24 px o 18,5 px bold) **3:1**; componenti UI e focus **3:1** | W3C WCAG 2.2 | CONVENZIONE |
| Contrasto testo (APCA, candidato WCAG 3) | corpo testo **Lc 75** minimo, **Lc 90** preferito | APCA | CONVENZIONE |
| Segnali di cliccabilità deboli | **+22%** di tempo e **+25%** di fissazioni per trovare l'elemento | NN/g, 71 utenti | FORTE |
| Font più veloce vs più lento per la stessa persona | **+35%** di velocità di lettura, comprensione invariata | Wallace et al. 2022 (ACM TOCHI) | FORTE |
| Corpo del testo e comprensione | migliore a **18 e 26 pt** (range testato 10–26 pt, n = 104) | Rello et al. 2016 (CHI) | FORTE |
| Misura della riga | **45–75** caratteri, **66** ideale; **40–50** in colonne | Bringhurst / webtypography.net | CONVENZIONE |
| Baskerville vs altri 5 font (45.524 lettori NYT) | **~1,5%** di accordo in più, p = 0,0068 | Errol Morris / NYT 2012 | PRACTITIONER |

---

### IC-001 · Le immagini devono portare informazione

- **Regola.** Ogni immagine sopra la fold deve mostrare qualcosa che il visitatore userebbe per decidere: il
  prodotto, il risultato, una persona reale (cliente, fondatore, team). Zero immagini "mood" o stock generiche
  nella prima schermata. Le foto ingrandibili si aprono ad **almeno 2×** la dimensione in pagina.
- **Perché funziona.** Negli eyetracking NN/g gli utenti esaminano le immagini che contengono informazione e
  ignorano quelle decorative: "users ignore stock photos of generic people… the photo is pure filler", "Jazzed-up =
  ignored". Sulla pagina team di FreshBooks un utente ha passato il **10%** di tempo in più sui ritratti che sulle
  bio, che occupavano il **316%** di spazio in più. MECLABS: le immagini comunicano valore con *forza*, il testo con
  *precisione*; la forza cresce con pertinenza, autenticità e proporzione, mentre "too many competing graphical
  elements will only confuse".
- **Come si progetta.** Per ogni immagine scrivi in una riga cosa dimostra; se la riga è vuota, togli l'immagine.
  Una sola immagine dominante ATF (40–55% della larghezza su desktop, vedi ATF-009). Didascalie di 1 riga sotto le
  foto di persone reali (nome, ruolo, risultato). Ingrandimento al clic a 2× o più.
- **Varianti.** Pagine personali e di servizi: ritratto del fondatore. SaaS: interfaccia reale. E-commerce:
  prodotto in uso. Marketplace: nessuna immagine, il form è l'hero (Booking).
- **Esempi reali.** Booking a 1440 ha il 3% di copertura media: il visual è quasi assente. Linear usa la UI di
  prodotto come visual (vedi [examples/](../examples/README.md)).
- **Evidenza.** PRACTITIONER/CONVENZIONE. Eyetracking qualitativo (gaze plot singoli), ma il pattern è stato
  replicato più volte da NN/g; i test MECLABS sono singoli.
- **Errori comuni.** Foto di "team diverso al portatile"; illustrazioni astratte che non spiegano il prodotto;
  gallerie di 6 immagini equivalenti nell'hero.
- **Rami.** AT, AU, EM.
- **Fonti.** NN/g *Photos as Web Content* (Nielsen 2010, https://www.nngroup.com/articles/photos-as-web-content/);
  MarketingExperiments *Images vs copy*.

### IC-002 · Una persona reale, grande, e una pagina più corta

- **Regola.** Quando l'offerta si vende con la fiducia (servizi, software per piccole aziende, personal brand),
  prova una foto grande di un cliente reale o del fondatore (almeno il 40% della larghezza del hero su desktop) con
  una citazione breve accanto, e taglia il contenuto che le sta sotto.
- **Perché funziona.** 37signals (Highrise, 2010): pagina lunga vs originale **+37,5%** di iscrizioni (oltre 42.000
  visitatori); "Person Page" con foto grande di un cliente sorridente e citazione breve vs pagina lunga **+47%** di
  iscrizioni a pagamento; la stessa Person Page con più informazioni in fondo **oltre il 22% peggio**. Il cliente
  fotografato non contava: "A specific person didn't quite matter among the set of people we tested". MECLABS:
  fondatore riconoscibile al posto della stock "signora con cuffie" **+35%** di richieste di consulenza ("Stock
  images are not the enemy here – irrelevance is").
- **Come si progetta.** Ritratto a mezzo busto, sguardo verso headline o CTA (IC-003), sfondo non affollato.
  Citazione di 1–2 frasi con nome, ruolo e azienda. Foto vera, non generata: luce naturale, nessun ritocco
  "da stock".
- **Varianti.** Foto del cliente con risultato numerico nella citazione; foto del fondatore con firma; due o tre
  clienti in alternanza solo se statici (vedi [motion-microinteractions.md](./motion-microinteractions.md), MM-011).
- **Evidenza.** PRACTITIONER. Nel test Highrise la pagina cambiava insieme headline, lunghezza e foto, quindi la
  foto non è isolata. Gli autori avvertono: "What works for us may not work for you… Your conversion rates may
  suffer if you copy us."
- **Errori comuni.** Citare "+102,5%" come effetto della foto: è il composto 1,375 × 1,47 rispetto all'originale,
  e la pagina era riprogettata da capo.
- **Rami.** SP, AU, EM.
- **Fonti.** Signal v. Noise, *Behind the scenes: Highrise marketing site A/B testing*, parti 1–3 (2010,
  https://signalvnoise.com/posts/2991-behind-the-scenes-ab-testing-part-3-final); MarketingExperiments *Stock
  images tested*. Prova sociale in [social-proof-ui.md](./social-proof-ui.md).

### IC-003 · Volti: lo sguardo punta alla headline o alla CTA

- **Regola.** Se nel hero c'è un volto, lo sguardo (o la direzione della testa) deve terminare **sulla** headline o
  sulla CTA, non genericamente "verso destra". Il volto non deve essere l'elemento più grande della prima schermata.
- **Perché funziona.** Il gaze cueing è riflesso: in laboratorio l'effetto c'è a 105, 300 e 600 ms e sparisce a
  1.005 ms (Friesen & Kingstone 1998), e persiste anche quando contraddice le aspettative (Driver et al. 1999).
  In visione libera di scene si guardano volti e testo **16,6×** e **11,1×** più di regioni equivalenti (Cerf et al.
  2009). Breeze (106 persone, Tobii): con il bambino che guarda verso il testo, l'occhio arriva al testo alla
  **5ª fissazione** invece che alla 7ª e "many more people are actually reading the text". CXL (2017): "the human
  looking away was the worst in terms of fixation time".
- **Come si progetta.** Volto nella metà sinistra o centro-sinistra, headline nella direzione dello sguardo, a
  meno di una colonna di distanza. Il volto occupa al massimo un terzo dell'altezza del viewport. Niente sguardo in
  camera se la foto sta accanto alla CTA: trattiene l'attenzione sul viso.
- **Varianti.** Mano o prodotto che "indica" la CTA; animale che guarda il bottone (BarkBox, citato da CXL);
  freccia disegnata a mano con la punta che tocca il contenitore del form (vedi
  [visual-hierarchy-attention.md](./visual-hierarchy-attention.md)).
- **Evidenza.** FORTE in laboratorio; PRACTITIONER sulle pagine commerciali. Controprova: EyeQuant (46 soggetti,
  200 pagine e-commerce) ha visto che sui compiti d'acquisto i volti si guardano "much less often than you would
  typically believe"; in un test Felix + Iris il volto che guarda la CTA ha perso contro un'immagine di prodotto.
- **Errori comuni.** Citare percentuali di "attenzione in più sulla headline" attribuite a Breeze: sulla pagina non
  ci sono. I test VWO "Medalia Art" e CXL "human photos" non sono raggiungibili: non usarne i numeri.
- **Rami.** AT, EM.
- **Fonti.** Breeze, *You look where they look* (Usable World 2009); Friesen & Kingstone 1998; Driver et al. 1999;
  Cerf, Frady & Koch 2009 (*Journal of Vision*); CXL *Visual cues*; EyeQuant 2014 (archivio).

### IC-004 · Hero shot: il prodotto in uso, non l'atmosfera

- **Regola.** L'immagine principale mostra **come funziona** l'offerta: prodotto in uso nel suo contesto, oppure
  screenshot o mockup reale dell'interfaccia con un risultato leggibile. Non deve mai spingere la CTA sotto la fold.
- **Perché funziona.** Oli Gardner (Unbounce) definisce l'hero shot come rappresentazione visiva che dimostra
  come il prodotto funziona "so your prospects can picture themselves using it". NN/g su Southwest: il paesaggio a
  tutto schermo ha spinto la ricerca voli "several inches down" e "many users won't even see the button"; Apple
  invece funziona perché l'immagine "actually shows their newest products". MECLABS (Felix + Iris): foto del Fit Kit
  reale + passi + CTA "Start Fit Profile" al posto di un'immagine lifestyle **+71,62%** (95% di confidenza).
- **Come si progetta.** SaaS: screenshot reale a risoluzione 2×, ritagliato sulla schermata che mostra il risultato
  (grafico, report, conferma), con dati plausibili del cliente tipo; cornice del device solo se aiuta a capire il
  contesto. Testo nell'immagine leggibile almeno a 12 px effettivi. Mobile: visual sotto la CTA o compresso a
  180–260 px di altezza (ATF-009).
- **Varianti.** Screenshot animato breve (vedi MM-010 in [motion-microinteractions.md](./motion-microinteractions.md)); prima/dopo; "prodotto + passi" come Felix + Iris.
- **Esempi reali.** Linear: UI di prodotto come visual ATF; Gymshark: foto a tutto campo (86%) con bottoni bianchi
  sopra, contrasto per inversione.
- **Evidenza.** CONVENZIONE (Unbounce, NN/g) + PRACTITIONER (test MECLABS singolo).
- **Errori comuni.** Mockup con dati "lorem"; laptop inclinato in prospettiva che rende illeggibile l'interfaccia;
  hero a tutto schermo con headline su foto e CTA sotto Y 600.
- **Rami.** AT, CP.
- **Fonti.** Unbounce *Hero shot* (glossario); NN/g *Image-Focused Design*; MarketingExperiments *Hero unit testing*.

### IC-005 · Schede prodotto: almeno un'immagine in scala e una in uso

- **Regola.** Ogni prodotto fisico ha almeno: 1 immagine **in scala** (accanto a un oggetto noto o tenuto da una
  persona), 1 immagine **in uso**, la foto su fondo neutro. Il video e la vista 360° stanno **dentro la galleria**
  come miniature con icona play.
- **Perché funziona.** Baymard: il **56%** degli utenti comincia la scheda prodotto esplorando le immagini, il
  **42%** cerca di capirne le dimensioni dalle foto, il **28%** dei siti top-60 non ha un'immagine in scala. Senza,
  gli utenti "draw inaccurate conclusions about the size… wrongly discard perfectly relevant products… even resulted
  in site abandonments". Baymard individua **6 tipi** di immagini oltre al "cut out" con effetto positivo
  significativo (tra cui in scala, in uso, persone che interagiscono con il prodotto). Il **41%** degli utenti ha
  guardato i video prodotto, e il **35%** dei siti che li hanno li mette dove non si trovano.
- **Come si progetta.** Galleria con prima immagine = foto pulita, seconda = in scala o in uso. Miniature video
  con icona play al centro e durata. Su mobile galleria a scorrimento orizzontale con indicatore di posizione.
- **Esempi reali.** Lowe's (barbecue in scala) vs Home Depot (solo cut-out); KitchenAid "Classic" con cupcake per
  la scala; Adidas e Musician's Friend con video come miniatura in galleria (Baymard). Amazon mobile mette il
  rating sopra la foto (Y 378).
- **Evidenza.** FORTE (test di usabilità Baymard ampi e ripetuti, benchmark di 60 siti).
- **Errori comuni.** Video in una tab separata sotto la descrizione; sole foto su fondo bianco per mobili e borse.
- **Rami.** AF, AU.
- **Fonti.** Baymard *In-scale product images*; Baymard *Embedding product page videos*. Il numero ideale di
  immagini per scheda non è verificato (articolo Baymard dietro paywall).

### IC-006 · Risoluzione e zoom sufficienti

- **Regola.** Esporta le immagini prodotto ad almeno **2× la dimensione di visualizzazione** e offri uno zoom che
  arrivi alla trama del materiale. Servi AVIF/WebP con dimensioni esplicite.
- **Perché funziona.** Baymard: il **25%** dei siti ha immagini insufficienti per la valutazione visiva (bassa
  risoluzione **14%**, zoom insufficiente **11%**, di cui 5% con zoom presente ma troppo corto), anche se il **93%**
  dei siti desktop consente lo zoom. Le immagini a bassa risoluzione sono "almost worse than having no images at
  all" e la delusione si trasferisce al marchio.
- **Come si progetta.** `srcset` con 1×/2×; zoom a doppio tap su mobile e lente o pannello su desktop; immagine
  zoom caricata su richiesta. LCP dell'hero precaricata (`fetchpriority="high"`), le altre `loading="lazy"`.
- **Evidenza.** FORTE.
- **Errori comuni.** Zoom che ingrandisce un JPEG da 800 px; compressione aggressiva sulle texture (tessuti, pelle).
- **Rami.** AU, AF.
- **Fonti.** Baymard *Ensure sufficient image resolution and zoom*.

### IC-007 · Video: sopra la fold, 401–600 px, CTA dentro o accanto

- **Regola.** Se usi un video di vendita, mettilo con il bottone play **sopra la fold**, largo **401–600 px** in
  colonna (o a tutta larghezza solo se muto e in loop), sotto i 2 minuti, con la CTA nel player o subito accanto.
- **Perché funziona.** Wistia (95.000 pagine divise in zone da 250 px): "a large drop off in play rate between zones
  3 and 4", cioè sotto la fold; play rate migliore a **401–600 px**, piccolo rialzo sopra i 1.200 px per i video a
  tutto schermo; in sintesi "videos above the fold received up to 50% more engagement". CTA in video: conversione
  media **~16%** su 36.000 CTA. Posizione per durata: sotto 1 minuto nel primo quarto, 1–3 minuti nell'ultimo
  quarto, 3–5 minuti a metà, 5–30 minuti alla fine.
- **Come si progetta.** Poster con volto o prodotto in uso e bottone play di almeno 64 px; durata visibile;
  sottotitoli attivi di default; nessuna dipendenza del testo hero dal caricamento del video (ATF-013).
- **Varianti.** VSL da funnel (DotComSecrets mobile: video sopra il bottone); demo prodotto silenziosa in loop come
  hero shot animato.
- **Evidenza.** PRACTITIONER (dataset grande, vendor). Il "+80%" di EyeView è il caso migliore di un vendor: "In
  some cases the boost in conversion was over 80%"; gli esempi del white paper sono eToro **quasi +32%** e TutorVista
  **oltre +86%** dopo più round di ottimizzazione.
- **Errori comuni.** Citare "il video aumenta la conversione dell'80%"; video come sfondo decorativo dietro la
  headline; player sotto la terza schermata.
- **Rami.** AT, EM, CP.
- **Fonti.** Wistia *Video position and size*; Wistia *How to use video on landing pages*; Wistia *Using video
  CTAs*; EyeView *Making Video Accountable* (white paper, c. 2012).

### IC-008 · Autoplay: solo muto, con pausa

- **Regola.** Niente autoplay con audio. Video hero in autoplay solo `muted playsinline loop`, con un controllo
  pausa visibile e target ≥ 44 px; con `prefers-reduced-motion: reduce` mostra il poster statico.
- **Perché funziona.** Wistia: "Don't use autoplay… If you are an auto-play enthusiast, consider using muted
  auto-play". Chrome consente sempre l'autoplay muto e quello con audio solo dopo un'interazione; iOS Safari consente
  l'autoplay per `<video muted>` o video senza traccia audio, con `playsinline`. WCAG 2.2.2 (Pause, Stop, Hide)
  richiede un controllo per i contenuti che si muovono da soli per più di 5 s.
- **Come si progetta.** Clip di 6–15 s, senza tagli rapidi; file leggero (H.264/HEVC + WebM), poster AVIF come LCP;
  bottone pausa in basso a sinistra del video con etichetta accessibile. TutorVista (EyeView) testava autoplay una
  sola volta per i nuovi visitatori: se lo provi, limita l'autoplay alla prima visita.
- **Evidenza.** CONVENZIONE (policy dei browser, WCAG, linee guida Wistia).
- **Errori comuni.** Video a tutto schermo che parte con l'audio; nessun modo di fermarlo; video che rallenta l'LCP.
- **Rami.** AF, AT.
- **Fonti.** Chrome Developers *Autoplay policy*; WebKit *New video policies for iOS*; W3C WCAG 2.2.2; Wistia.

### IC-009 · 3D e AR dove decidono misura, vestibilità o materiale

- **Regola.** Usa viewer 3D o AR solo per categorie in cui dimensione, vestibilità o texture decidono l'acquisto
  (mobili, borse, scarpe, prodotti configurabili). Misura l'effetto con un holdout, non confrontando chi apre il
  viewer con chi non lo apre.
- **Perché funziona.** I casi pubblicati vanno nella stessa direzione: Rebecca Minkoff, chi ha visto il prodotto in
  AR era "**65% more likely** to make a purchase", chi ha usato il 3D "**44% more likely** to add it to cart"
  (Shopify). Oakywood è passata da quasi zero ordini personalizzati a 200–300 al mese, ma insieme a rebrand,
  migrazione a Shopify Plus e configuratori.
- **Come si progetta.** Bottone "Vedi nella tua stanza" dentro la galleria come miniatura; modello leggero (GLB/USDZ)
  caricato solo al tocco; fallback a immagine in scala.
- **Evidenza.** PRACTITIONER con autoselezione (chi apre l'AR è già ad alta intenzione). Il "**94%** conversion lift,
  on average" viene dal changelog Shopify senza metodo; le agenzie lo ripetono come "fino al 94%".
- **Errori comuni.** Viewer 3D nel hero che blocca il thread principale; citare il 94% come dato medio di settore.
- **Rami.** AF, EM.
- **Fonti.** Shopify *3D ecommerce* (case study); Shopify changelog *Shop adds 3D and AR previews*.

### IC-010 · Illustrazione o fotografia: decide l'informazione, non il mezzo

- **Regola.** Scegli illustrazione quando deve spiegare un processo o un concetto invisibile (flussi, architetture,
  passi), fotografia quando deve provare che persone, luoghi o prodotti esistono. Mai illustrazioni generiche di
  "persone stilizzate" come sostituto di una prova.
- **Perché funziona.** Non esiste un test primario verificato che confronti illustrazione e foto sulla conversione.
  Vale il principio di IC-001: conta se l'immagine porta informazione ed è specifica (prodotto, persona, risultato
  reali). Unbounce elenca foto, illustrazione e video come tipi di hero shot equivalenti.
- **Come si progetta.** Illustrazione con lo stesso sistema di colore e tratto del DESIGN.md, mai librerie
  riconoscibili; schemi con etichette reali; foto di persone solo se sono clienti o team.
- **Evidenza.** Non verificato (nessuna fonte primaria trovata). CONVENZIONE per il principio.
- **Errori comuni.** "Le foto battono le illustrazioni del X%": numero senza fonte.
- **Rami.** AU, CP.
- **Fonti.** Unbounce *Conversion-centered design* (principio 4); NN/g *Photos as Web Content*.

### IC-011 · Il colore della CTA conta per contrasto e isolamento, non per tinta

- **Regola.** Nessuna tinta "converte meglio". La CTA primaria deve avere il **contrasto più alto e più isolato**
  della prima schermata rispetto a ciò che la circonda: unico elemento in quel colore, con spazio vuoto attorno.
- **Perché funziona.** CXL: "No single color is better than another. Ultimately, what matters is how much a button
  color contrasts with the area around it"; i casi "rosso batte verde" sono "almost always confounded" (più
  contrasto, o confronto con nessun bottone). Von Restorff (1933): l'elemento isolato in una serie simile viene
  ricordato meglio; conta quanto rompe il pattern. Rosenholtz et al. 2007 (*Journal of Vision*): più lo spazio delle
  caratteristiche (colore, orientamento, contrasto) è congestionato, più è difficile aggiungere un elemento che
  attiri l'attenzione.
- **Come si progetta.** Verifica con blur 8–12 px (squint test): la CTA deve restare la macchia più evidente.
  Nessun'altra area satura vicino al bottone (badge, banner, illustrazioni nello stesso colore). Margine libero di
  almeno 24–32 px attorno alla CTA ATF. Bianco su foto scura o scuro su foto chiara vale come isolamento (Gymshark).
- **Varianti.** Brand con colore molto saturo: CTA in nero o bianco pieno su campo di colore brand. Pagine scure: CTA
  chiara piena.
- **Esempi reali.** HubSpot "Get started free" arancio #FF4800; ClickFunnels arancio #FEB95F; DotComSecrets verde
  #00B00A; Acquisition.com viola #6F00FF: tinte diverse, tutte isolate nel loro contesto.
- **Evidenza.** FORTE per il meccanismo (Von Restorff, Rosenholtz); CONVENZIONE per l'applicazione ai clic (CXL).
  Dettagli sui test di colore in [cta-buttons.md](./cta-buttons.md).
- **Errori comuni.** Copiare il colore di un test vincente di un altro sito; CTA nello stesso colore del logo e dei
  link della nav.
- **Rami.** AT, FD.
- **Fonti.** CXL *Which color converts the best*; Laws of UX *Von Restorff effect*; Rosenholtz, Li & Nakano 2007.

### IC-012 · Il colore d'accento è riservato a ciò che si clicca

- **Regola.** Definisci **un solo** colore d'azione e usalo solo per elementi interattivi primari (CTA, link
  principali, stato attivo). Mai per decorazione, titoli, icone di benefici o sfondi di sezione. CTA primaria piena,
  mai ghost.
- **Perché funziona.** NN/g (71 utenti, eyetracking): con segnali di cliccabilità deboli (bottoni piatti o ghost,
  colore non riservato) servono il **22%** di tempo e il **25%** di fissazioni in più per trovare l'elemento. Laws of
  UX: "Use restraint… to ensure salient items don't get mistakenly identified as ads", e non affidarsi solo al colore
  per chi ha deficit cromatici.
- **Come si progetta.** Token: `--color-action`, `--color-action-hover` (±6–8% di lightness OKLCH),
  `--color-action-pressed`, `--color-on-action`. La secondaria è contorno o tinta chiara dello stesso colore, mai
  un secondo colore saturo. Il colore d'azione non compare in più del 5–10% dell'area del viewport. Indica
  l'interattività anche con forma (riempimento, sottolineatura), non solo con il colore.
- **Varianti.** Brand = azione (AG1: top bar e CTA dello stesso verde): funziona solo se nient'altro in pagina usa
  quel verde.
- **Esempi reali.** Notion: primaria blu #0075DE + secondaria "Request a demo" in tinta chiara; HubSpot: primaria
  piena + "Get a demo" ghost.
- **Evidenza.** FORTE (NN/g signifiers) + CONVENZIONE (Unbounce CCD, principio 5: "key color reserved for CTA").
- **Errori comuni.** Accento usato per evidenziare parole nella headline; badge "Nuovo" nello stesso colore della CTA.
- **Rami.** AT, AF.
- **Fonti.** NN/g *Flat UI elements attract less attention and cause uncertainty*; Unbounce *Conversion-centered
  design*; Laws of UX *Von Restorff effect*.

### IC-013 · Palette per appropriatezza e contesto, non per "significato dei colori"

- **Regola.** Scegli la palette perché è **appropriata** al prodotto e alla personalità del marchio, non da una
  tabella colore → emozione. Con pubblici più anziani o molto istruiti, tieni la colorazione sobria.
- **Perché funziona.** Elliot & Maier (*Annual Review of Psychology*, 2014): il colore incide su affetti, cognizione
  e comportamento, ma la letteratura è "at a nascent stage" e servono moderatori e verifiche nel mondo reale "before
  strong conceptual statements and recommendations for application are warranted". Elliot 2015 (*Frontiers*):
  significato del colore dipendente dal contesto, molta ricerca "underpowered"; i siti blu sono valutati più
  affidabili (Alberts & van der Geest 2011; Labrecque & Milne 2012). Mehta & Zhu 2009 (*Science*: rosso → evitamento
  e dettaglio, blu → approccio e creatività) **non è stato replicato** da Steele (2013/14). Reinecke et al. 2013
  (242 partecipanti, 34 paesi): la colorazione "only plays a minor role" nell'appeal rispetto alla complessità; gli
  over 45 preferiscono complessità bassa, i dottorati sono i più penalizzati da colorazione alta.
- **Come si progetta.** Palette in OKLCH: 1 colore àncora, neutri con temperatura dichiarata, 1 colore d'azione,
  colori di stato (errore, successo) che non coincidono con l'azione. Saturazione alta solo sull'àncora e sull'azione.
- **Evidenza.** FORTE (rassegne) sul fatto che gli effetti esistono ma sono piccoli e contestuali; MITO le tabelle
  universali.
- **Errori comuni.** "Il blu dà fiducia, quindi tutto blu"; "il rosso crea urgenza, quindi CTA rossa".
- **Rami.** FD, AU, EM.
- **Fonti.** Elliot & Maier 2014; Elliot 2015 (*Frontiers in Psychology*); Labrecque & Milne 2012 (*JAMS*); Mehta &
  Zhu 2009; Steele 2013/14 (*Psychonomic Bulletin & Review*); Reinecke et al. 2013 (CHI); Help Scout *Psychology of
  color*.

### IC-014 · Soglie di contrasto: WCAG come minimo, APCA come obiettivo

- **Regola.** Testo ≥ **4,5:1** (testo grande ≥ 3:1, cioè ≈ **24 px** regular o **18,5 px** bold); bordi di input,
  focus ring e stati dei componenti ≥ **3:1** con i colori adiacenti. Obiettivo per il corpo testo: **APCA Lc 75**
  minimo, **Lc 90** preferito.
- **Perché funziona.** WCAG 1.4.3 e 1.4.11 fissano le soglie (non arrotondate: "4.499:1 would not meet the 4.5:1
  threshold"). APCA ricorda che la leggibilità richiede un contrasto di circa **10×** la soglia di sensibilità, 20×
  preferito. Il contrasto alimenta anche la fluidità di lettura (IC-016): Reber & Schwarz 1999 hanno visto che le
  frasi più visibili sono giudicate vere più spesso.
- **Come si progetta.** APCA: Lc 90 per corpo ≥ 18 px/300 o ≥ 14 px/400; Lc 75 minimo per 24 px/300, 18 px/400,
  16 px/500, 14 px/700; Lc 15 è circa invisibile per molti. Per testo molto grande e bold sopra 36 px Lc 90 è un
  massimo suggerito. Esempi WCAG: focus ring `#949494` su bianco = 3:1; bordo input `#767676` su bianco passa. Font
  sottili: supera il minimo, perché rendono più chiari del loro colore CSS. Testo su foto: velo o area piena dietro
  il testo, verificato sul punto peggiore dell'immagine.
- **Evidenza.** CONVENZIONE (standard W3C, bozza APCA).
- **Errori comuni.** Grigio chiaro per micro-copy di rassicurazione sotto la CTA; placeholder come etichetta;
  bottone ghost con bordo sotto 3:1.
- **Rami.** AF, AU.
- **Fonti.** W3C *Understanding SC 1.4.3* e *1.4.11*; APCA *In a Nutshell*; Somers *Why APCA*; Smashing Magazine
  *Realities and myths of contrast and color* (2022).

### IC-015 · Dark mode: contrasto misurato con APCA, non con il rapporto WCAG

- **Regola.** In tema scuro verifica il contrasto con APCA: un 4,5:1 WCAG vicino al nero può essere poco leggibile.
  Gestisci `prefers-color-scheme` in modo deliberato: o un tema scuro progettato, o un unico tema dichiarato.
- **Perché funziona.** APCA: WCAG 2.x "overstates contrast for dark colors… 4.5:1 can be functionally unreadable
  when one of the colors… is near black".
- **Come si progetta.** Sfondi scuri non neri puri (lightness OKLCH 0,15–0,22), testo non bianco puro (0,90–0,95)
  per il corpo; pesi testo +1 step rispetto al tema chiaro per i font sottili; la CTA resta l'elemento più chiaro e
  saturo; immagini prodotto con fondo che non diventa un rettangolo bianco abbagliante (varianti scontornate o
  fondo neutro scuro). Token di colore separati per tema, stesso nome semantico.
- **Evidenza.** CONVENZIONE (APCA). Le specifiche di lightness sono raccomandazioni di questo studio.
- **Errori comuni.** Invertire i colori in automatico; colore d'azione identico nei due temi senza ricontrollare il
  contrasto.
- **Rami.** AF.
- **Fonti.** APCA *Why APCA*; APCA *In a Nutshell*.

### IC-016 · Fluidità: claim, prezzi e garanzie in caratteri facili da leggere

- **Regola.** Tutto ciò che deve essere creduto o eseguito (claim, prezzo, garanzia, passi, istruzioni del form)
  va in un carattere di testo familiare, ad alto contrasto, di dimensione adeguata. I font display espressivi solo
  per headline brevi o una parola. Mai rendere difficile la lettura di proposito.
- **Perché funziona.** Reber & Schwarz 1999: frasi poco visibili giudicate vere a livello del caso, frasi molto
  visibili "significantly above chance". Alter & Oppenheimer 2009: gli stimoli più fluidi sono giudicati "more true
  than their less fluent counterparts". Song & Schwarz 2008: istruzioni di un esercizio (e di una ricetta di sushi)
  in Brush invece di Arial fanno stimare più tempo e fatica e riducono la disponibilità a farlo. L'idea contraria (i
  font difficili fanno pensare di più) non regge: Meyer et al. 2015, 16 tentativi di replica, nessun effetto.
  Morris/NYT 2012 (45.524 lettori): lo stesso testo in Baskerville ha ottenuto ~**1,5%** di accordo in più rispetto
  alla media degli altri 5 font (p = 0,0068); Comic Sans il minimo.
- **Come si progetta.** Prezzi e numeri in cifre tabulari del font di testo; garanzie in corpo ≥ 16 px a pieno
  contrasto, mai in grigio chiaro 12 px. Per i claim di autorità, un serif di testo solido è una buona scelta (non
  "Baskerville converte"). Istruzioni dei passi in frasi brevi, numerate.
- **Evidenza.** FORTE (psicologia cognitiva) sul meccanismo; PRACTITIONER l'esperimento Baskerville (quiz
  autoselezionato, un solo testo). Sanchez & Jaeger 2014 attribuiscono parte dell'effetto Song & Schwarz al tempo
  di lettura. I minuti spesso citati per Song & Schwarz non sono verificati.
- **Errori comuni.** Prezzo in font display condensato sottile; termini della garanzia in maiuscoletto grigio.
- **Rami.** FD, AU, CP.
- **Fonti.** Reber & Schwarz 1999 (*Consciousness and Cognition*); Alter & Oppenheimer 2009 (*PSPR*); Song & Schwarz
  2008 (*Psychological Science*); Meyer et al. 2015 (*JEP: General*); Errol Morris, *Hear, All Ye People; Hearken, O
  Earth* (NYT 2012). Vedi anche FI-007 in [first-impression-aesthetics.md](./first-impression-aesthetics.md).

### IC-017 · Corpo del testo: 16 px è il minimo, 18–20 px per le pagine di testo

- **Regola.** Corpo ≥ **16 px** ovunque; **18–20 px** nelle landing con molto copy (sales page, servizi, long form).
  Nessun testo funzionale sotto 14 px (note legali comprese, se devono essere lette).
- **Perché funziona.** Rello, Pielot & Marcos 2016 (CHI, eyetracking, 104 partecipanti, Arial 10–26 pt): la
  leggibilità "increased significantly with font size", comprensione migliore a **18 e 26 pt**; gli autori
  raccomandano "fonts of size 18 or larger" per i siti di testo. Rello et al. 2013 (dislessia, n = 28): conta la
  dimensione, raccomandati 18 pt. Larson & Picard 2005: con buona tipografia la lettura è sembrata più breve
  (sottostima di 3 min 18 s contro 24 s) e 4/10 hanno risolto il compito della candela contro 0/9.
- **Come si progetta.** Scala fluida: `font-size: clamp(1rem, 0.95rem + 0.35vw, 1.25rem)` per il corpo; sub del
  hero 18–22 px; micro-copy della CTA 14–16 px. Non scalare il corpo sotto 16 px su mobile.
- **Evidenza.** FORTE (Rello 2016); CONVENZIONE il minimo di 16 px (default dei browser); PRACTITIONER/accademico
  Larson & Picard (n piccolo, risultati misti).
- **Errori comuni.** 14 px grigio per il corpo "elegante"; ridurre il corpo su mobile per far stare più testo.
- **Rami.** AF, CP.
- **Fonti.** Rello, Pielot & Marcos 2016, *Make It Big!*; Rello et al. 2013; Larson & Picard 2005, *The Aesthetics
  of Reading* (archivio MIT).

### IC-018 · Misura e interlinea

- **Regola.** Corpo a **60–70 caratteri** per riga (accettabile 45–75), **40–50** in card e colonne. Interlinea
  1,4–1,6 per il corpo, 1,05–1,2 per le headline.
- **Perché funziona.** Dyson 2004: il numero di caratteri per riga è "the critical variable"; le righe lunghe si
  leggono più in fretta sullo schermo, ma le persone preferiscono lunghezze moderate. Bringhurst: 45–75 caratteri,
  66 ideale, 40–50 per più colonne. Baymard: ottimale 50–75 caratteri; le righe lunghe sono "intimidating and
  overwhelming" e vengono saltate. Rello 2016: interlinea agli estremi (0,8 e 1,8) peggiora la lettura.
- **Come si progetta.** `max-width: 65ch` sui paragrafi; headline hero 12–22 caratteri per riga (ATF-005); spazio
  tra paragrafi pari a 0,75–1 riga. Su mobile la misura si regola da sola con padding laterale 20–24 px.
- **Evidenza.** FORTE (Dyson, rassegna) + CONVENZIONE (Bringhurst) + PRACTITIONER (Baymard). L'intervallo di
  interlinea 1,4–1,6 è una specifica di questo studio coerente con Rello.
- **Errori comuni.** Testo a tutta larghezza su 1440 px; paragrafi centrati di 8 righe.
- **Rami.** AF, CP.
- **Fonti.** Dyson 2004 (*Behaviour & Information Technology*); webtypography.net 2.1.2; Baymard *Line length
  readability*.

### IC-019 · Display e testo, maiuscolo, serif o sans

- **Regola.** Due famiglie: una display con carattere (headline, numeri grandi) e una di testo molto leggibile. Il
  maiuscolo va bene per etichette brevi, eyebrow e bottoni con tracking +0,05–0,1em; non per paragrafi. Serif o sans
  si scelgono per voce del marchio e altezza della x, non per "leggibilità a schermo".
- **Perché funziona.** Arditi & Cho 2005: "no effect of serifs" sulla velocità di lettura. Arditi & Cho 2007: il
  maiuscolo è **più** leggibile a dimensioni piccole (fino a 2× l'acuità), il vantaggio sparisce più in grande.
  Wallace et al. 2022: tra il font più veloce e il più lento della stessa persona la velocità cambia del **35%**
  senza perdita di comprensione, e "one font does not fit all": la scelta conta, ma non esiste un font vincente
  universale. EyeQuant 2014: i caratteri molto grandi spesso non attirano più attenzione, a volte meno.
- **Come si progetta.** Display solo da 32 px in su; testo tra 14 e 22 px. Contrasto di scala tra headline e corpo
  almeno 2,5–4×. Cifre: display per i numeri-prova (contatori), testo per prezzi nelle tabelle.
- **Evidenza.** FORTE (Arditi & Cho; Wallace); PRACTITIONER (EyeQuant).
- **Errori comuni.** "Il sans è più leggibile a schermo"; headline in maiuscolo di 3 righe senza tracking; font
  display usato per il corpo del form.
- **Rami.** AT, AU.
- **Fonti.** Arditi & Cho 2005 e 2007 (*Vision Research*); Wallace et al. 2022 (ACM TOCHI); EyeQuant 2014 (archivio).

### IC-020 · Numeri formattati per essere letti al primo colpo

- **Regola.** Ogni numero di prova o di prezzo è scritto nel formato locale, con separatori, unità e periodo
  espliciti, e con la cifra in grassetto o in display: "4,8 ★ · 2.340 recensioni", "da 87 €/mese", "10.000 aziende".
- **Perché funziona.** È un'applicazione della fluidità di elaborazione (IC-016): ciò che si legge senza sforzo
  sembra più vero e più facile. Non esiste in queste note uno studio specifico sulla formattazione dei numeri.
- **Come si progetta.** `font-variant-numeric: tabular-nums` nelle tabelle prezzi e nei contatori animati;
  `Intl.NumberFormat` con la lingua della pagina; numero 32–48 px con etichetta 12–14 px sotto (ATF-008); stesso
  periodo per tutti i prezzi confrontati; niente "+" ridondanti accanto a "oltre" ("over 300,000+").
- **Esempi reali.** Amazon: "★ 4.6 (47.177)"; Acquisition.com: quattro contatori da 40 px con etichetta;
  AG1: "From €87 /mo".
- **Evidenza.** CONVENZIONE (inferenza dalla letteratura sulla fluidità). Prezzi in dettaglio in
  [pricing-tables.md](./pricing-tables.md).
- **Errori comuni.** Formato USA su pagina italiana (1,000.00); prezzo mensile accanto a uno annuale senza
  etichetta.
- **Rami.** CP, PR, SP.
- **Fonti.** Vedi IC-016.

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "L'85% compra per il colore" | MITO | Infografica KISSmetrics 2010 senza fonti (lo notavano già i commenti); nessuno studio primario trovato, idem per il "93% guarda l'aspetto" |
| "Il 62–90% del giudizio sul prodotto dipende dal colore" | NON VERIFICABILE | Singh 2006 è una rassegna; l'abstract non indica la fonte del dato |
| "I bottoni rossi (o verdi, o arancioni) convertono di più" | MITO come regola | Conta il contrasto con il contesto (CXL); i test pubblicati sono confusi |
| "Il rosso rende attenti ai dettagli, il blu creativi" | CONTESTATO | Mehta & Zhu 2009 non replicato da Steele 2013/14 |
| "Il video in landing aumenta la conversione dell'80%" | CITAZIONE SBAGLIATA | EyeView: "in some cases… over 80%"; esempi +32% e +86% dopo più round |
| "3D/AR = +94% di conversione" | CLAIM DEL VENDOR | Changelog Shopify senza metodo; confronto tra chi apre il viewer e chi no |
| "Foto grande di cliente = +102,5%" | COMPOSTO E CONFUSO | 1,375 × 1,47 rispetto all'originale, pagina riprogettata; gli autori sconsigliano di copiarla |
| "Le foto battono le illustrazioni del X%" | NON VERIFICATO | Nessun test primario trovato |
| "I volti attirano sempre per primi" | ESAGERATO | Forte nelle scene libere (Cerf); molto meno su pagine d'acquisto (EyeQuant) |
| "I font difficili fanno pensare di più" | MITO | Meyer et al. 2015: 16 repliche, nessun effetto |
| "Il sans è più leggibile a schermo" | MITO | Arditi & Cho 2005: nessun effetto dei serif |
| "Il MAIUSCOLO è sempre meno leggibile" | MITO come enunciato | Arditi & Cho 2007: più leggibile a piccole dimensioni; il paragrafo in maiuscolo resta da evitare per convenzione |
| "Baskerville converte di più" | ESAGERATO | ~1,5% di accordo in più su un testo, quiz autoselezionato |
