# Above the fold (ATF)

Cosa deve stare nella prima schermata, dove, quanto spazio prende e in che ordine. Prefisso ID: `ATF`.

Legenda forza dell'evidenza: **FORTE** (studi peer-reviewed, replicati o dataset molto grandi) · **PRACTITIONER**
(singolo A/B test, dati di agenzia o vendor) · **CONVENZIONE** (opinione esperta, framework) · **MITO** (smentito).
Rami: vedi [README dello studio](../../README.md).

## Dati di base da tenere a mente

| Dato | Valore | Fonte | Forza |
|---|---|---|---|
| Tempo di visione nella prima schermata (desktop 1920×1080) | **57%**; prime 2 schermate **74%**; prime 3 **81%** | NN/g 2018, 120 utenti, 130.000 fissazioni | FORTE |
| Stesso dato nel 2010 (1024×768) | **80,3%** | NN/g 2010, 21 utenti, 57.453 fissazioni | FORTE (datato) |
| Dentro la prima schermata | **>65%** del tempo ATF nella **metà alta** del viewport | NN/g 2018 | FORTE |
| 100 px sopra la fold vs 100 px sotto | **+102%** di visione | NN/g, *Page Fold Manifesto* | FORTE |
| Viewability di un elemento appena sopra vs appena sotto la fold | **73% vs 44%** | Google, citato da NN/g | FORTE |
| Punto più visto della pagina (sessioni) | **~550 px** dall'alto, >80% di visualizzazione | Chartbeat 2013, 25 M sessioni | FORTE (pagine media) |
| Rischio di abbandono | massimo nei **primi 10 s**, si appiattisce dopo ~30 s | Liu, White, Dumais 2010 (2 mld di dwell time) via NN/g | FORTE |
| Attenzione orizzontale | **80%** delle fissazioni nella metà sinistra; picco a **~600 px** dal bordo su 1920 px | NN/g 2017 | FORTE |
| Spazio sprecato nella prima schermata delle homepage | **52%** (filler, autopromozioni, vuoto) | NN/g, 50 homepage 2001→2013 | FORTE-medio |
| Quota traffico mobile mondiale 2025 | **58,5%** mobile, 39,9% desktop | StatCounter | FORTE |

---

### ATF-001 · Budget della fold per dispositivo

- **Regola.** Progetta la prima schermata per i viewport reali, non per il monitor del designer. Headline,
  sub, CTA primaria e una prova devono **finire entro**: 550 px su laptop 1366×768 / 1280×720; 650 px su
  1536×864; 850 px su 1920×1080; **560 px su Android 360×800**; **600 px su iPhone 390/393**.
- **Perché funziona.** La fold esiste (NN/g: +102% di visione appena sopra rispetto ad appena sotto) e la
  risoluzione desktop più diffusa dopo la 1920×1080 è la 1536×864 (1920 a 125% di scaling Windows). La viewport
  utile è molto più bassa dello schermo: su iPhone 390×844 il viewport con le barre di Safari espanse è
  **390×664**; su 393×852 è **393×659**; Pixel 7 412×915 → **412×839** (descrittori Playwright).
- **Come si progetta.**
  - Taglie di test obbligatorie: 1366×768, 1536×864, 1440×900, 1920×1080, 360×800, 390×844 (StatCounter 2025,
    top 3 desktop e mobile; Italia 2025: 1920×1080 28,2%, 1536×864 14,3%, 1366×768 9,4%; mobile 360×800 9,0%,
    390×844 8,5%).
  - Altezza del hero: `min-height: min(100svh, 820px)` invece di `100vh`. Su Safari e Chrome Android `100vh` è il
    viewport *grande* (barre nascoste): il CTA finisce sotto la fold reale al primo caricamento. `svh` = viewport
    piccolo (barre visibili).
  - Larghezza minima di progetto 360 px, verifica a 320 px.
- **Varianti.** Pagine brand con un'unica azione possono usare l'intera altezza, purché la CTA sia nella metà alta.
- **Esempi reali.** Booking mobile: form da Y 228, bottone "Cerca" a Y 398; Noom mobile: "Continue" a Y 456;
  ClickFunnels mobile: email a Y 359 e bottone a Y 403. Controesempio: HubSpot mobile, CTA secondaria a Y 729 su
  844 (vedi [examples/](../examples/README.md)).
- **Evidenza.** FORTE per la fold e per le risoluzioni (NN/g, StatCounter, Playwright). La tabella delle altezze
  utili desktop è una **stima** ricavata dalla chrome del browser misurata in sessione.
- **Errori comuni.** Hero `100vh` con CTA centrata verticalmente; progettare solo a 1440×900 Retina; non
  testare 1366×768.
- **Rami.** AT, AF.
- **Fonti.** NN/g *Scrolling and Attention* (2018); NN/g *Page Fold Manifesto*; StatCounter screen resolution
  stats 2024–2025; Playwright `deviceDescriptorsSource.json`; Chrome Developers *URL bar resizing*; web.dev *Viewport units*.

### ATF-002 · Il blocco value proposition completo nella prima schermata

- **Regola.** La prima schermata contiene un **blocco value proposition autosufficiente**: (1) headline con il
  risultato finale, (2) sub di 1–2 frasi (cosa, per chi, perché), (3) 2–3 bullet o "chip" di benefici/prova,
  (4) visual pertinente, (5) CTA primaria, (6) un segnale di fiducia. Tutto entro il budget di ATF-001.
- **Perché funziona.** Nei primi 10 s si decide se restare (Liu et al. 2010); il contenuto ATF deve
  "spiegare chiaramente la value proposition e segnalare che sotto c'è altro di valore" (CXL). Gardner (Unbounce)
  lo chiama "mini landing page" ATF.
- **Come si progetta.** Ordine di lettura: headline → sub → bullet → CTA → prova. Su desktop colonna testo
  di 480–640 px a sinistra, visual a destra (50/50 o 45/55). Headline 40–72 px desktop, 32–44 px mobile; sub
  18–22 px; bullet 16–18 px con icona di spunta o numero; CTA ≥ 48 px di altezza (56–64 px su landing); prova
  (stelle + numero, o 4–6 loghi) a 16–32 px sotto la CTA.
- **Varianti.** *Form-hero* (Booking, ClickFunnels: il primo campo del form è l'hero); *quiz-hero* (Noom: la
  prima domanda è l'hero); *offer-hero* DTC (AG1: l'offerta è la headline); *autorità-hero* (Acquisition.com:
  headline + contatori grandi).
- **Esempi reali.** Acquisition.com a 1440: H 50 px Y 221 → sub Y 366 → CTA 420×55 Y 457 → 4 contatori 40 px a
  Y 639 (10,000 businesses advised · 81 NPS · 97.1% retention · 12,000 participants). Booking a 1440: H1 → sub →
  form → 4 benefit/prova tutti entro Y 707.
- **Evidenza.** CONVENZIONE forte e condivisa (CXL/Peep Laja: headline + sub + 3 bullet + visual; Unbounce:
  anatomia a 5 elementi). Collegata a evidenza FORTE sul tempo di decisione (Liu et al.).
- **Errori comuni.** Headline-slogan senza contenuto ("Rewarding.Life.Style" nel caso Siemens di NN/g); sub che
  ripete la headline; prova sociale relegata a metà pagina.
- **Rami.** CP, AT, SP, AU.
- **Fonti.** CXL *Value proposition examples*; Unbounce *Anatomy of a landing page*; CXL *Above the fold*;
  NN/g *How long do users stay on web pages*.

### ATF-003 · Riempi la prima schermata: densità ordinata, non hero vuoto

- **Regola.** Non lasciare più del **20–25%** del viewport ATF a spazio vuoto o decorazione. Spendi lo spazio
  in contenuto utile: prova, benefici, offerta, inizio della sezione successiva.
- **Perché funziona.** NN/g ha misurato che il **52%** dello spazio ATF delle homepage era sprecato (filler 11%,
  autopromozioni 15%, inutilizzato 22%) e che "page designs definitely tend to be too sparse now"; la quota
  utile è scesa dal 45% al 39% in 12 anni. Booking, che fa decine di migliaia di test l'anno, ha un ATF denso e
  quasi privo di immagini. La complessità che danneggia la prima impressione è il **disordine percepito**, non la
  quantità di informazione (vedi FI-003).
- **Come si progetta.** Densità ordinata: griglia stretta, 2 famiglie tipografiche, 1 colore d'azione, allineamenti
  forti. Ogni elemento ATF deve rispondere a una di queste domande: cos'è, per chi, perché fidarsi, cosa costa,
  cosa faccio adesso.
- **Varianti.** Marketplace e task (Booking, Airbnb): il form domina. DTC: offerta + rischio invertito in top bar.
  Info product: VSL + bottone grande + rating.
- **Esempi reali.** Booking 1440: 135 parole ATF, 4 blocchi benefit; Amazon PDP 1440: 269 parole ATF; contro:
  HubSpot mobile 6 parole, Notion 43.
- **Evidenza.** FORTE-media (audit NN/g su 50 homepage) + PRACTITIONER (osservazione Booking/Amazon, nessun test
  pubblicato sul minimal vs denso: l'articolo HBR 2020 racconta il test della homepage minimale di Booking ma non
  ne riporta l'esito).
- **Errori comuni.** Confondere "pulito" con "vuoto"; hero con solo headline poetica + immagine mood.
- **Rami.** AT, AF.
- **Fonti.** NN/g *Homepage real estate allocation*; NN/g *Utilize available screen space*; NN/g *Scrolling and
  Attention*; HBR, Thomke, *Building a Culture of Experimentation* (2020).

### ATF-004 · Tutto il messaggio nella metà alta del viewport

- **Regola.** Headline e CTA primaria nella **metà superiore** del primo viewport (desktop: entro Y ≈ 450–500 su
  900; mobile: entro Y ≈ 420–600 su 664–844).
- **Perché funziona.** Oltre il **65%** del tempo speso ATF cade nella metà alta del viewport (NN/g 2018). Chartbeat:
  la zona più vista della pagina è attorno a **550 px**.
- **Come si progetta.** Padding superiore del hero 48–96 px sotto la nav (non 200+). Niente centratura verticale
  del contenuto in un hero alto. Nav compatta (56–72 px desktop, 56–64 px mobile).
- **Esempi reali.** Notion H1 a Y 188, CTA a Y 458; Booking H1 a Y 188; Acquisition CTA a Y 457. Ridge e AG1
  mettono la headline a Y 378–431 su foto a tutto campo: la CTA scivola a Y 577–615.
- **Evidenza.** FORTE.
- **Errori comuni.** Top bar + nav doppia + breadcrumb che spingono la headline sotto Y 300 su mobile.
- **Rami.** AT.
- **Fonti.** NN/g *Scrolling and Attention* (2018); Chartbeat *Scroll behavior across the web* (2013).

### ATF-005 · Allinea a sinistra il blocco messaggio su desktop

- **Regola.** Su desktop allinea headline, sub e CTA a sinistra, con il blocco tra **1/3 e 1/2** della larghezza
  (x ≈ 120–900 px su 1440). Il centro-destra è per il visual.
- **Perché funziona.** 80% delle fissazioni nella metà sinistra; picco a ~600 px; un aumento di 900 px di larghezza
  dello schermo ha spostato il picco di soli 200 px (NN/g 2017). Il testo centrato su schermi larghi mette il
  messaggio in una zona a minore attenzione e rompe il bordo di lettura sinistro.
- **Come si progetta.** Container max 1200–1280 px; colonna testo 6–7 colonne su 12; misura della headline
  12–22 caratteri per riga; CTA allineata al bordo sinistro del testo.
- **Varianti.** Centrato accettabile per hero a un solo elemento (campo di ricerca, quiz) o quando la pagina è
  molto stretta; su mobile tutto a sinistra o centrato, coerente.
- **Esempi reali.** AG1 e Gymshark (testo a sinistra su foto); HubSpot e Notion centrati (marchi con domanda
  esistente).
- **Evidenza.** FORTE sull'attenzione; l'effetto sulla conversione è inferenza (CONVENZIONE).
- **Rami.** AT.
- **Fonti.** NN/g *Horizontal attention leans left* (2010 e 2017).

### ATF-006 · Evita il falso fondo: fai "sbirciare" la sezione successiva

- **Regola.** Lascia visibili **40–120 px** della sezione successiva (testo tagliato, bordi di card, inizio della
  logo bar) in fondo al primo viewport, su tutte le taglie.
- **Perché funziona.** NN/g (*Illusion of completeness*): con un hero video grande e una CTA forte **6 utenti su 8**
  non hanno capito che si poteva scorrere, il 75% era frustrato. Le frecce "scroll" non risolvono: Huge (2014,
  48 partecipanti) ha visto che quasi tutti scorrono a prescindere dall'indizio, e NN/g scrive che "le pagine non
  dovrebbero aver bisogno di una freccia". Il segnale efficace è contenuto tagliato.
- **Come si progetta.** Altezza hero = viewport − 64/120 px; prima riga della sezione 2 (logo bar o titolo) con
  margine superiore ridotto; niente linee orizzontali a tutta larghezza o grandi fasce bianche sulla fold.
- **Errori comuni.** Hero a tutta altezza su foto scura con la sezione successiva su fondo dello stesso colore.
- **Esempi reali.** Notion mobile: logo bar visibile a Y 557; Shopify e Ridge: hero a tutto schermo senza peek.
- **Evidenza.** CONVENZIONE+ (usability qualitativa NN/g, Huge PRACTITIONER).
- **Rami.** AT, AF.
- **Fonti.** NN/g *Illusion of completeness*; NN/g *Page Fold Manifesto*; Huge *Everybody scrolls* (archivio).

### ATF-007 · CTA nella prima schermata sempre; richiesta "dura" dopo l'argomentazione se l'offerta è complessa

- **Regola.** Metti **sempre** una CTA primaria (o un'ancora alla CTA) nel primo viewport. Per offerte complesse,
  costose o poco note, metti il **form completo dopo la prova**, ripeti la CTA dopo ogni blocco persuasivo e
  aggiungi una CTA sticky.
- **Perché funziona.** CXL distingue 3 visitatori: *certi* (convertono comunque: la CTA ATF è una comodità), *incerti
  con offerta semplice* (CTA ATF), *incerti con offerta complessa* (chiedere più tardi). I test con CTA in fondo che
  hanno vinto (+304% ContentVerve, +220% MarketingExperiments) erano offerte complesse e cambiavano anche altro;
  il vincitore MECLABS aveva comunque un bottone "Contact" in alto che portava al form. Boston Globe: nessuna
  differenza significativa tra bottone sopra e sotto la fold con un pubblico motivato.
- **Come si progetta.** Bassa complessità (gratis, app, e-commerce sotto i 50 €): form/CTA ATF + pagina corta.
  Alta complessità (servizio B2B, consulenza, high ticket): CTA ATF che porta a un'ancora; form dopo
  caso studio/prova; CTA ripetuta ogni 1–2 schermate; sticky bar su mobile.
- **Errori comuni.** Citare "spostare la CTA sotto la fold = +304%": era un redesign multivariabile con circa 100
  conversioni. Rimuovere la CTA dall'ATF per "non essere invadenti".
- **Evidenza.** PRACTITIONER (test confusi da più variabili) + CONVENZIONE (NN/g: "Keep major CTAs above the fold";
  Brian Massey: "in general we'll see a bump if we can move that first call to action to the top").
- **Rami.** AF, AT, CP.
- **Fonti.** ContentVerve, Aagaard (2012, archivio); MarketingExperiments *Long landing page nets 220% more leads*;
  MarketingExperiments *Boston Globe test*; CXL *Above the fold*; NN/g *Scrolling and Attention*.

### ATF-008 · La prova sociale entra nella prima schermata

- **Regola.** Almeno **un segnale di prova quantitativo** ATF: rating con numero di recensioni, contatore clienti,
  4–6 loghi, "bestseller con N copie", contatori di risultato.
- **Perché funziona.** Il visitatore incerto cerca segnali di affidabilità nel primo contatto (Stanford: il "design
  look" compare nel 46,1% dei commenti sulla credibilità, ma anche nome/reputazione 14,1%). Le aziende con più test
  la mettono in alto: Amazon mobile mette il rating **sopra** l'immagine del prodotto (Y 378).
- **Come si progetta.** Riga di prova subito sotto la CTA (16–32 px) o subito sopra la headline (eyebrow).
  Formato: ★★★★★ 4,8 · 2.340 recensioni (stelle 16–20 px, numero in grassetto); loghi in scala di grigi alti
  20–32 px, 4–6 elementi, opacità 60–80%; contatori 32–48 px con etichetta 12–14 px.
- **Varianti.** Eyebrow di autorità ("International Bestseller With Over 300,000+ Copies" in Brunson); top bar con
  rischio invertito (Ridge: "99-day risk-free trial · lifetime guarantee").
- **Evidenza.** CONVENZIONE + osservazione di esempi; per l'effetto delle recensioni vedi
  [social-proof-ui.md](./social-proof-ui.md).
- **Rami.** SP, AU.
- **Fonti.** Fogg et al. 2002 (Stanford/Consumer WebWatch); esempi misurati in [examples/](../examples/README.md).

### ATF-009 · Il visual mostra la cosa, il risultato o la persona vera

- **Regola.** L'immagine ATF deve mostrare **il prodotto, il risultato o la persona reale** (fondatore, cliente),
  mai un'atmosfera generica.
- **Perché funziona.** MECLABS: le immagini comunicano valore con *forza*, il testo con *precisione*; la forza
  dipende da pertinenza, autenticità e proporzione. Test: foto del **fondatore** invece della "signora con cuffie"
  stock **+35%** di richieste di consulenza; foto del **Fit Kit** reale + passi + CTA "Start Fit Profile" **+71,62%**
  (Felix + Iris, 95% di confidenza). NN/g: le immagini decorative vengono ignorate.
- **Come si progetta.** Prodotto in uso o in scala; screenshot reale dell'interfaccia (SaaS); fondatore che guarda
  verso headline/CTA (vedi VH-008). Il visual occupa 40–55% della larghezza su desktop; su mobile sta **sotto** la
  CTA o è compresso a 180–260 px di altezza.
- **Errori comuni.** Hero mood a tutto schermo che spinge la CTA sotto la fold (NN/g su Southwest Airlines).
- **Evidenza.** PRACTITIONER (test singoli) + FORTE (NN/g eyetracking su foto decorative).
- **Rami.** AT, AU, EM.
- **Fonti.** MarketingExperiments *Hero unit testing*, *Stock images tested*, *Images vs copy*; NN/g *Photos as web
  content*; NN/g *Image-focused design*. Approfondimento in [imagery-color-type.md](./imagery-color-type.md).

### ATF-010 · Niente carosello nel hero

- **Regola.** Un'unica immagine e un'unica offerta statica. Se un carosello è inevitabile: massimo 3 slide,
  l'offerta principale nella prima, nessuna rotazione automatica per l'offerta primaria, controlli visibili.
- **Perché funziona.** Notre Dame (3,76 milioni di visite): **1,07%** di clic sul carosello, **89,1%** dei clic sulla
  prima slide, 2,4–3,1% per le altre. Siemens UK (NN/g): l'offerta più grande della pagina, in rotazione ogni 5 s,
  era visibile solo il **20%** del tempo e veniva scambiata per pubblicità.
- **Sfumatura.** L'unico carosello *a rotazione automatica* di Notre Dame (notizie) aveva il tasso di clic più alto,
  8,8–9,4%: non è vero che la rotazione sia sempre peggiore, ma per l'offerta primaria la staticità vince.
- **Evidenza.** PRACTITIONER (dati osservazionali grandi) + CONVENZIONE (NN/g).
- **Rami.** AT, AF.
- **Fonti.** Erik Runyon, *Carousel interaction stats* (gen. e lug. 2013); NN/g *Auto-forwarding carousels*;
  NN/g *Designing effective carousels*; Baymard *Homepage carousel*.

### ATF-011 · Message match con l'annuncio o la fonte

- **Regola.** La headline ATF ripete la promessa (e se possibile le parole) dell'annuncio, dell'email o del
  risultato di ricerca che ha portato il visitatore; stessa offerta, stesso visual dominante, stesso colore chiave.
- **Perché funziona.** Il visitatore ha 10 secondi per confermare di essere nel posto giusto; NN/g osserva che la
  corrispondenza con il titolo del risultato di ricerca porta alla lettura "commitment" (lettura quasi completa).
  Unbounce (CCD, principio 3: *stay consistent*) lo pone tra i 7 principi.
- **Come si progetta.** Una landing per campagna o parametri UTM che sostituiscono la headline (dynamic text
  replacement); stessa immagine dell'annuncio nel hero.
- **Evidenza.** CONVENZIONE (Unbounce, NN/g sul pattern commitment).
- **Rami.** PE, CP.
- **Fonti.** Unbounce *The 7 principles of conversion-centered design*; NN/g *Text scanning patterns*.

### ATF-012 · Densità diversa per traffico freddo e caldo

- **Regola.** Traffico freddo o offerta ad alta scrutinio: ATF denso di prova e spiegazione, pagina lunga.
  Traffico caldo, marchio noto o offerta semplice: ATF essenziale, CTA dominante, pagina corta.
- **Perché funziona.** ContentVerve: pagina corta vincente per una catena di palestre nota e un'offerta economica;
  pagina lunga vincente per un audit energetico di un'azienda sconosciuta. MECLABS: "Low risk = short copy. High
  risk = long copy." HubSpot, Notion e Linear possono permettersi 6–40 parole ATF perché il traffico arriva già
  cercando il marchio.
- **Evidenza.** PRACTITIONER + CONVENZIONE.
- **Rami.** PE, AF.
- **Fonti.** ContentVerve *How long should a landing page be* (archivio); MarketingExperiments *Debunking the
  above-the-fold myth*. Vedi [page-structures.md](./page-structures.md).

### ATF-013 · Velocità del primo viewport

- **Regola.** Il primo viewport deve essere renderizzato e leggibile in **≤ 2,5 s** (LCP) su mobile 4G; testo e CTA
  non devono dipendere dal caricamento del video o dell'immagine.
- **Perché funziona.** Dati MOVR 2015 (via CXL): l'11% degli utenti mobile inizia a scorrere entro 4 s dal
  caricamento; se il caricamento supera i 9 s il 21% ha già scorso, e più della metà di questi oltre 250 px. Un hero
  lento viene letteralmente superato prima di apparire. Dati di velocità e conversione in [mobile.md](./mobile.md).
- **Come si progetta.** HTML del testo hero renderizzato lato server; immagine hero preload con `fetchpriority=high`,
  AVIF/WebP dimensionata; font display con `font-display: swap` e preload; video con poster statico.
- **Evidenza.** PRACTITIONER (MOVR via CXL) + FORTE su velocità/conversione (vedi mobile.md).
- **Rami.** AF.
- **Fonti.** CXL *Above the fold* (dati MOVR 2015 Q2); web.dev Core Web Vitals.

### ATF-014 · Test dei 5 secondi come criterio di accettazione

- **Regola.** Prima del lancio, mostra la prima schermata per 5 s a 5–10 persone del target. Deve rispondere
  correttamente almeno l'80% a: cosa fa, per chi è, cosa la rende diversa, qual è il prossimo passo.
- **Perché funziona.** Oltre i 5 s le persone iniziano ad analizzare il design "come farebbe un designer" (Lyssna);
  l'impressione di appeal visivo si forma già in 50 ms (Lindgaard 2006), la comprensione del messaggio richiede
  pochi secondi di lettura.
- **Come si progetta.** Lyssna (ex UsabilityHub) o test in presenza; 4 domande aperte, nessuna domanda guidata.
- **Evidenza.** CONVENZIONE (metodo). La soglia dell'80% è una scelta operativa di questo studio, non un dato.
- **Rami.** CP, AT.
- **Fonti.** Lyssna *Five-second testing guide*; Lindgaard et al. 2006.

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "Gli utenti non scorrono" | MITO | Quasi tutti scorrono (Huge 2014); il 50% arriva a 1.000–1.500 px (Chartbeat) |
| "La fold non conta più" | MITO | 57% del tempo nella prima schermata, +102% appena sopra (NN/g) |
| "L'80% del tempo è above the fold" | DATATO | Dato 2010 a 1024×768; nel 2018 è il 57% |
| "Il 66% dell'attenzione è sotto la fold" | CONTESTO SPECIFICO | Tony Haile (Chartbeat) su TIME 2014, pagine di articoli media, tempo di engagement |
| "Spostare la CTA sotto la fold = +304%" | CITAZIONE SBAGLIATA | Redesign multivariabile, ~100 conversioni, offerta di abbonamento complessa |
| "Si decide in 50 ms se restare" | ESAGERATO | In 50 ms si forma l'appeal visivo; la decisione di restare si gioca in 10–30 s |
| "Serve una freccia per far scorrere" | DEBOLE | Il tipo di indizio conta poco (Huge); serve contenuto tagliato |
