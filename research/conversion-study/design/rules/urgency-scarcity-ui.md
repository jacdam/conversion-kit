# Urgenza e scarsità come componenti UI

Countdown, scadenze, badge di stock basso, contatori di visitatori e prenotazioni, barre di annuncio, posti limitati,
avvisi di aumento prezzo, timer di riserva del carrello: come si disegnano, dove stanno rispetto alla CTA, quando
funzionano e quando no. Le varianti ingannevoli documentate (Mathur 2019, caso CMA) sono catalogate come tecniche
con il tag `DP`. Prefisso ID: `US`.

Legenda forza dell'evidenza: **FORTE** (studi peer-reviewed, replicati o dataset molto grandi) · **PRACTITIONER**
(singolo A/B test, dati di agenzia o vendor) · **CONVENZIONE** (opinione esperta, framework) · **MITO** (smentito).
Rami: vedi [README dello studio](../../README.md).

## Dati di base da tenere a mente

| Dato | Valore | Fonte | Forza |
|---|---|---|---|
| Diffusione delle tecniche di pressione negli e-commerce | **1.818** istanze, 15 tipi, su **1.254** di ~11.000 siti (~11,1%); **234** ingannevoli su 183 siti; **22** fornitori terzi | Mathur et al., CSCW 2019 (~53.000 pagine prodotto) | FORTE (diffusione, non effetto) |
| Tecniche più diffuse | low-stock **632** istanze / 581 siti; countdown **393** / 361; messaggi di attività **313** / 264 | Mathur 2019 | FORTE |
| Countdown ingannevoli | **157** timer su **140** siti (reset alla scadenza o offerta valida dopo lo zero) | Mathur 2019 | FORTE |
| Scarsità per quantità vs per tempo | i messaggi di quantità (domanda e offerta) battono quelli a tempo sull'intenzione d'acquisto; la competizione percepita fa da mediatore solo per la quantità | Aggarwal, Jun & Huh 2011, *J. of Advertising* (via CMA) | FORTE |
| Promozioni a tempo breve | accelerano l'acquisto, aumentano la disponibilità a comprare, riducono la ricerca di alternative; le promozioni a lunga durata no | Aggarwal & Vaidyanathan 2003 | FORTE |
| Scarsità che cresce vs scarsità costante | biscotti diventati scarsi valutati più dei sempre scarsi; scarsità per domanda > scarsità per incidente | Worchel, Lee & Adewole 1975 | FORTE (valutazioni in laboratorio) |
| Scarsità vs sconto per fase | prima del carrello lo nudge di scarsità è **~2,3×** più efficace dello sconto; a carrello pieno lo sconto è **11,4×** più efficace | Luo, Lu & Li 2019, *ISR*, esperimento sul campo | FORTE |
| Urgenza in un caso di campagna | conversione da **2,5% a 10,8%** a campagna intera (molte modifiche); A/B urgenza isolato "almost 3x"; CTA con timer **+147%** | Marcus Taylor, ConversionXL 2014 | PRACTITIONER |
| Popup con timer (benchmark assoluto) | **4,29%** e **3,50%** dei visitatori convertiti | OptinMonster/Cracku | PRACTITIONER (nessun controllo) |
| Siti top 200 USA con pratiche da acquisto d'impulso | **75%** almeno una; pressione sociale in quasi il **95%** dei casi; avvisi low-stock **17%** | Moser et al. 2019 (via CMA) | FORTE |
| Scarsità su abbonamenti | messaggi low supply + tempo limitato **senza** aumento di accettazione | Luguri & Strahilevitz 2021 (via CMA) | FORTE |

---

### US-001 · Countdown a scadenza fissa vicino alla CTA

- **Regola.** Se l'offerta ha una scadenza reale, mostra un countdown **adiacente alla CTA** (entro 8–24 px) e, su
  pagine lunghe, in una **barra fissa** (sticky). Alla scadenza il timer diventa "Offerta scaduta" e le CTA
  dell'offerta si disattivano o cambiano destinazione.
- **Perché funziona.** Marcus Taylor ha testato timer a posizione fissa contro posizionati in modo assoluto: "fixed
  position worked best", e mostrare i timer **vicino alle CTA** ha aumentato la conversione; una CTA "download this
  contract now" con un cartello di offerta limitata e countdown accanto ha fatto **+147%**. Aggarwal & Vaidyanathan
  2003: le promozioni a breve durata accelerano l'acquisto e riducono la ricerca di altre offerte. GoodUI elenca il
  countdown come pattern con 7 test meta-analizzati (effetti dietro paywall, non verificabili).
- **Come si progetta.**
  - Formato `GG : HH : MM : SS` con etichette 10–12 px sotto le cifre; cifre `font-variant-numeric: tabular-nums`
    per evitare salti di larghezza; cifre 20–32 px vicino alla CTA, 14–16 px nella barra.
  - Sopra il timer la ragione e la data assoluta: "Il prezzo lancio termina domenica 23 novembre alle 23:59".
  - Secondi visibili solo nelle ultime 24 ore (spec di questo studio: riduce il rumore visivo nelle scadenze lunghe).
  - Accessibilità: il timer ha `aria-hidden="true"` con un testo statico accessibile accanto ("Termina il 23
    novembre"); niente `aria-live` che annuncia ogni secondo. Con `prefers-reduced-motion` niente animazioni di flip.
  - Rendering lato client sincronizzato con un orario del server, per evitare timer diversi tra dispositivi.
- **Varianti.** Timer nella barra di annuncio (US-009); timer dentro il bottone come seconda riga ("Iscriviti · chiude
  tra 2 g 4 h"); timer nel popup d'uscita (vedi [popups-overlays.md](./popups-overlays.md)).
- **Esempi reali.** mattressfirm.com, header con timer di flash sale; justfab.com, timer d'offerta (Mathur 2019, fig. 4).
- **Evidenza.** PRACTITIONER (caso singolo, senza numerosità né significatività riportate) + FORTE sul meccanismo
  (Aggarwal & Vaidyanathan).
- **Errori comuni.** Timer nel footer o lontano da ogni bottone; timer che si azzera e la pagina resta uguale;
  plugin WordPress pesanti (Taylor consiglia JS scritto a mano per la velocità).
- **Rami.** SC, AT.
- **Fonti.** Marcus Taylor, [*How creating a sense of urgency helped me increase sales by 332%*](https://web.archive.org/web/20180201191155/https://conversionxl.com/blog/creating-urgency/)
  (ConversionXL 2014, archivio); Aggarwal & Vaidyanathan 2003, *J. of Consumer Behaviour* ([DOI](https://doi.org/10.1002/cb.116));
  GoodUI, [*Pattern #42 Countdown timer*](https://www.goodui.org/patterns/42/tests/668/).

### US-002 · Copy della scadenza: finestra esplicita e intensità calibrata

- **Regola.** Scrivi la scadenza come **finestra corta e nominata** ("48 ore", "fino a mezzanotte", "solo oggi")
  invece di "tempo limitato". Calibra la parola d'urgenza sull'intensità emotiva del tema: per argomenti a bassa
  emozione "oggi" può battere "adesso".
- **Perché funziona.** Aggarwal & Vaidyanathan 2003, studio 2: segnali semantici che evidenziano la natura a tempo
  della promozione (es. "10 Hours Only Sale") incidono sulla disponibilità a comprare, sull'intenzione di cercare altre
  offerte e sull'atteggiamento verso l'offerta. Marcus Taylor, test di headline: CTR di controllo **0,77%**; con
  "today" **3,94%**; "this week" e "this month" più bassi; più urgenza ("now") **più bassa** per un tema a bassa
  emozione: "la giusta quantità di urgenza dipende dal contesto". Mathur 2019 ha contato **88** messaggi "a tempo
  limitato" senza scadenza su 84 siti (es. chicwish.com).
- **Come si progetta.** Eyebrow sopra la headline o riga sotto la CTA, 13–15 px in maiuscoletto o grassetto;
  ragione della scadenza in chiaro ("Le iscrizioni chiudono quando parte la coorte del 2 dicembre"). Testa 2–3
  intensità di parola d'urgenza nella headline.
- **Varianti.** "Ultimo giorno" il giorno di chiusura; "Chiude stasera alle 23:59"; "Ancora 3 giorni" nella barra.
- **Varianti DP.** "Offerta a tempo limitato" permanente senza scadenza (88 istanze in Mathur).
- **Evidenza.** FORTE (Aggarwal & Vaidyanathan, peer-reviewed); PRACTITIONER (test di headline di Taylor).
- **Errori comuni.** "Affrettati!" generico; "solo per poco" senza data.
- **Rami.** SC, CP.
- **Fonti.** Aggarwal & Vaidyanathan 2003; Marcus Taylor 2014 (archivio); Mathur et al. 2019. Microcopy della CTA in
  [cta-buttons.md](./cta-buttons.md).

### US-003 · Countdown evergreen per visitatore e reset fittizio

- **Regola.** Nei funnel automatizzati la scadenza può essere **individuale**: parte all'iscrizione del lead ed è
  sincronizzata tra email e pagina (cookie, IP, email). Il timer mostra la scadenza personale; alla fine la pagina
  passa alla versione senza offerta.
- **Perché funziona.** Deadline Funnel descrive il meccanismo (scadenza per lead tracciata e timer sincronizzati su
  email e pagina) e il formato "Tripwire Offer": scadenza breve da **15 minuti a 1 ora** con offerta a basso prezzo
  subito dopo l'opt-in. I dati sono testimonianze senza controllo ("da $10,000/mese a $60,000/mese", "conversion rate
  del 45,3%", "3–5% di conversione sui nuovi iscritti"; "20,000+ creators, $100M in vendite dal 2017"). Sugden, Wang &
  Zizzo 2019: le persone scelgono offerte a tempo per avversione al rischio e il comportamento non migliora con
  l'esperienza.
- **Come si progetta.** Timer identico in pagina e in email (immagine generata o timer HTML); dopo la scadenza
  redirect a una pagina "offerta chiusa" con lista d'attesa o prezzo pieno; scadenza mostrata anche come data/ora nel
  fuso del visitatore.
- **Varianti DP (catalogate).**
  - **Timer che si riavvia** al ricaricamento o alla scadenza: parte dei **157** countdown ingannevoli su **140** siti
    in Mathur 2019.
  - **Offerta ancora valida dopo lo zero**: un timer di 60 minuti la cui offerta restava valida (Mathur).
  - Timer generato da plugin per tutti i prodotti con la stessa durata.
- **Evidenza.** FORTE sulla diffusione dei reset (Mathur); PRACTITIONER/aneddotica sull'effetto (Deadline Funnel).
- **Errori comuni.** Timer evergreen che non coincide con l'email; scadenza "personale" visibile identica a tutti.
- **Rami.** SC, IP, DP.
- **Fonti.** [Deadline Funnel](https://www.deadlinefunnel.com/case-studies); Mathur et al.,
  [*Dark Patterns at Scale*](https://arxiv.org/abs/1907.07032); Sugden, Wang & Zizzo 2019 (via CMA,
  [*Evidence review of Online Choice Architecture*](https://assets.publishing.service.gov.uk/media/6258499fd3bf7f600e76d9de/OCA_Evidence_Review_Paper_14.4.22.pdf)).

### US-004 · Badge di stock basso

- **Regola.** Mostra "Solo N rimasti" **solo sotto una soglia reale** e su pochi prodotti, come pill rossa di 1–3
  parole o come riga vicino al selettore di variante/CTA. Preferisci il numero esatto e la decrescita visibile.
- **Perché funziona.** È la tecnica di scarsità più diffusa nell'e-commerce: **632** istanze su **581** siti
  (Mathur 2019). Worchel et al. 1975: i biscotti **diventati** scarsi sono stati valutati più di quelli sempre scarsi;
  la scarsità dovuta alla domanda più di quella accidentale. CMA (Drossos et al. 2019, oltre 1.000 utenti in un
  esperimento online sul campo): sia i messaggi di bassa disponibilità sia quelli di alta domanda hanno aumentato la
  probabilità di clic su "aggiungi al carrello". Baymard (*badge UI*): i badge di urgenza "dovrebbero apparire solo
  quando la soglia è davvero raggiunta" e non essere fissi sulle card.
- **Come si progetta.** Pill 20–24 px, rosso (Baymard: rosso per saldi/urgenza), testo bianco ≥ 4,5:1, in alto a
  sinistra della card; in PDP riga 14 px sopra il bottone con icona piccola, a 8–16 px dalla CTA. Soglia operativa:
  ≤ 5 unità o ≤ 10% dello stock iniziale (spec di questo studio). Per varianti: stock indicato sulla taglia/colore
  selezionati, non sul prodotto.
- **Varianti.** Barra di stock che si svuota; "Ultimi pezzi in taglia M"; "Rimasti 3 su 50 prodotti".
- **Varianti DP (catalogate da Mathur).** **17** messaggi low-stock ingannevoli su 17 siti: **16** riducevano lo stock
  su un orario prestabilito, **8** usavano plugin Shopify (Hurrify, Booster); **49** istanze senza numero ("Hurry,
  limited quantities left!", orthofeet.com), che secondo gli autori aumenta desiderabilità e acquisto d'impulso;
  6pm.com con "Only X left" su quasi tutti i prodotti + popup "Sorry, this is out of stock. You just missed it".
- **Esempi reali.** 6pm.com ("Only 3 left in stock"), orthofeet.com (Mathur fig. 7).
- **Evidenza.** FORTE sulla diffusione (Mathur) e sul meccanismo (Worchel; Drossos via CMA).
- **Errori comuni.** Badge su tutte le card (il segnale si diluisce, Baymard); numero che non cambia mai.
- **Rami.** SC, DP.
- **Fonti.** Mathur et al. 2019; Worchel, Lee & Adewole 1975, *JPSP* 32(5) ([DOI](https://doi.org/10.1037/0022-3514.32.5.906));
  CMA 2022, §8; Baymard, [*Badge UI*](https://baymard.com/blog/badge-ui).

### US-005 · Scarsità per quantità inquadrata come domanda

- **Regola.** Quando puoi scegliere, preferisci **la quantità alla scadenza** e attribuisci la scarsità alla
  **domanda**: "Ne restano 4 · 23 venduti oggi", "68% già prenotato", "Limitato ai primi 50". Mostra il progresso
  di esaurimento.
- **Perché funziona.** Aggarwal, Jun & Huh 2011: i messaggi di scarsità per quantità sono più efficaci di quelli a
  tempo sull'intenzione d'acquisto, perché attivano la competizione tra consumatori, meccanismo che vale solo per la
  quantità. Worchel 1975: scarsità per domanda > scarsità accidentale; passaggio da abbondante a scarso > scarsità
  costante. Il test vincente di Taylor combinava 100 ore + 5.000 pacchetti + numero di pacchetti già acquistati.
  VWO cita SushiShop (+3% di conferme d'ordine con un messaggio d'urgenza) e una formula "33% già richiesti".
- **Come si progetta.** Barra di avanzamento 6–8 px di altezza, larghezza del blocco CTA, riempimento in colore
  d'accento; etichetta 13–14 px sopra ("1.847 di 2.500 posti presi"); aggiornamento lato server. Collocazione: tra il
  prezzo e la CTA.
- **Varianti.** "Edizione di 200 pezzi numerati"; "Lotto 3 di 4"; "Venduti 412 negli ultimi 7 giorni".
- **Evidenza.** FORTE (Aggarwal, Jun & Huh, intenzione e non comportamento; Worchel, valutazioni in laboratorio);
  PRACTITIONER (Taylor, SushiShop).
- **Errori comuni.** Barra ferma al 90% per settimane; "quantità limitata" senza numero né ragione.
- **Rami.** SC, SP.
- **Fonti.** Aggarwal, Jun & Huh 2011, *J. of Advertising* 40(3) ([DOI](https://doi.org/10.2753/JOA0091-3367400302),
  risultati via CMA); Worchel et al. 1975; Marcus Taylor 2014; VWO, [*Scarcity & urgency marketing*](https://wingify.com/blog/scarcity-urgency-marketing/).

### US-006 · "N persone stanno guardando" (visitatori live)

- **Regola.** Riga di visitatori contemporanei con **ambito e finestra dichiarati**: "12 persone stanno guardando hotel
  a Roma per le tue date", "8 persone hanno questa pagina aperta ora". Posizione: sopra o accanto al prezzo.
- **Perché funziona.** È il primo componente della famiglia di pressione esaminata dalla CMA ("claims about how many
  people are looking at the same room"). Gli impegni Booking.com (2019) richiedono che, se il dato non riguarda lo
  stesso hotel, date o ricerca, lo si spieghi (para 18b). Mathur 2019 cita "90 people have viewed this product" tra i
  messaggi di attività. NYX: la formulazione "visti" porta meno della formulazione "acquistati" (CTR +32% vs +43%,
  transazioni +33% vs ×2). Jeong & Kwon 2012 (via CMA): i segnali di popolarità hanno aumentato le intenzioni di
  prenotazione hotel.
- **Come si progetta.** Riga 13–14 px con icona occhio o pallino pulsante 8 px (pulsazione 2 s, ferma con
  `prefers-reduced-motion`); colore neutro scuro o arancio; nessun salto del numero più di una volta ogni 30–60 s.
- **Varianti DP (catalogate).** Numero di visitatori generato casualmente (parte delle **29** notifiche ingannevoli
  in Mathur); conteggio riferito a date o hotel diversi presentato come se fosse lo stesso (il caso CMA).
- **Evidenza.** FORTE sulla diffusione e sull'uso (CMA, Mathur); PRACTITIONER sull'effetto (NYX).
- **Errori comuni.** Usarlo su prodotti senza vincolo di disponibilità: senza scarsità reale "gente che guarda" non
  crea competizione.
- **Rami.** SC, SP, DP.
- **Fonti.** CMA, [*CMA launches enforcement action against hotel booking sites*](https://www.gov.uk/government/news/cma-launches-enforcement-action-against-hotel-booking-sites);
  [*Booking.com B.V. undertakings*](https://assets.publishing.service.gov.uk/media/5c5ab0e140f0b676b3222ab9/Booking.com_B_V_undertakings.pdf);
  VWO, *NYX*; Mathur et al. 2019.

### US-007 · "Prenotato N volte nelle ultime 24 ore"

- **Regola.** Popolarità recente con **finestra temporale scritta nello stesso formato e con la stessa evidenza** del
  numero: "Prenotato 14 volte nelle ultime 24 ore". Vicino al nome del prodotto o al prezzo.
- **Perché funziona.** Gli impegni Booking.com richiedono che, se il dato non è in tempo reale, si indichi il periodo
  ("in the last X minutes") "in almeno lo stesso formato e con la stessa chiarezza ed evidenza" (para 18a), cioè il
  componente resta nella forma timestampata. Cai, Chen & Fang 2009: l'informazione di popolarità aumenta la domanda
  del 13–18%, soprattutto tra i clienti occasionali. NYX: i verbi di acquisto battono quelli di visualizzazione.
- **Come si progetta.** Riga 13–14 px, numero in grassetto, icona calendario/spunta; tono informativo (verde scuro o
  testo) quando c'è disponibilità ampia, tono urgente (rosso/arancio) solo se combinato con disponibilità bassa.
- **Varianti.** "Ultima prenotazione 12 minuti fa"; "Prenotato 3 volte oggi da viaggiatori italiani" (norma locale,
  vedi SP-012).
- **Evidenza.** FORTE (documento legale che descrive il componente; Cai et al. sul meccanismo); PRACTITIONER (NYX).
- **Rami.** SC, SP.
- **Fonti.** *Booking.com B.V. undertakings*, paras 16–18; Cai, Chen & Fang, [NBER w13516](https://www.nber.org/papers/w13516);
  VWO, *NYX*. Versione senza pressione in [social-proof-ui.md](./social-proof-ui.md) (SP-013).

### US-008 · Lo stack di pressione stile Booking

- **Regola.** Nei marketplace di prenotazione la pressione è uno **stack** di componenti vicini al prezzo:
  visitatori live + camere rimaste + prenotazioni recenti + prezzo a tempo + prezzo barrato + strutture esaurite
  inserite nei risultati. Usa i componenti nella **forma qualificata** (ambito, finestra, livello di prezzo).
- **Perché funziona.** La CMA (2017–2019) ha indagato esattamente questa famiglia: "how many people are looking at the
  same room, how many rooms may be left, or how long a price is available", più l'inserimento strategico di hotel
  esauriti nei risultati "per spingere a prenotare più in fretta". Teubner & Graul 2020: la scarsità agisce su due
  vie, **urgenza** ("prendilo prima che finisca") e **valore** ("deve essere buono"); ha aumentato le intenzioni di
  prenotazione su piattaforme B2C tipo Booking e **non** su C2C tipo Airbnb. Non sono pubblicati effetti numerici.
- **Come si progetta.** Gerarchia nel blocco prezzo: (1) prezzo e totale con tasse, (2) una riga di scarsità
  ("Solo 2 camere rimaste a questo prezzo sul nostro sito"), (3) una riga di popolarità timestampata, (4) beneficio di
  rischio ("Cancellazione gratuita"). Massimo 2 messaggi rossi per card; gli altri in testo neutro. Copy qualificato
  dagli impegni: "sul nostro sito" (18c), "a questo prezzo" (18d), "per le tue date" (18b).
- **Varianti DP (catalogate dalla CMA).** (1) Visitatori riferiti a date diverse; (2) camere rimaste senza
  qualificazione; (3) countdown su prezzi non a tempo (vietato al para 21); (4) **strutture esaurite in posizioni
  predeterminate** dei risultati, card "Ti è sfuggito" (para 23); (5) prezzi barrati confrontati con tariffe non
  pertinenti (weekend vs feriale, suite vs standard); (6) ranking influenzato dalle commissioni; (7) costi obbligatori
  esclusi dal prezzo in evidenza.
- **Esempi reali.** Booking.com, Expedia, Hotels.com, Agoda, ebookers, trivago prima del 2019 (CMA).
- **Evidenza.** FORTE (atti del regolatore e studio peer-reviewed); nessun effect size pubblicato.
- **Errori comuni.** Sei messaggi rossi nella stessa card: nessuno spicca.
- **Rami.** SC, SP, PR, DP.
- **Fonti.** CMA, [*Online hotel booking*](https://www.gov.uk/cma-cases/online-hotel-booking),
  [*Hotel booking sites to make major changes*](https://www.gov.uk/government/news/hotel-booking-sites-to-make-major-changes-after-cma-probe);
  *Booking.com B.V. undertakings*; Teubner & Graul 2020, *ECRA* ([DOI](https://doi.org/10.1016/j.elerap.2019.100910)).

### US-009 · Barra di annuncio in alto

- **Regola.** Una barra persistente sopra la nav, **32–44 px** di altezza, con **un solo messaggio**: offerta con
  scadenza, soglia di spedizione gratuita o inversione del rischio. Link o CTA in-line; chiudibile; targetizzata per
  campagna, geo o visitatori di ritorno.
- **Perché funziona.** Hello Bar descrive "barre persistenti in header e footer che scorrono con i visitatori" con
  targeting per geo, UTM, calendario e visitatori di ritorno; i numeri sulla sua homepage (archivio 2023: "Convert 83%
  More Visitors", "Reduce cart abandonment by up to 63%", "up to 74%" iscrizioni) sono claim del vendor senza metodo.
  I DTC osservati la usano per offerta e rischio invertito.
- **Come si progetta.** Testo 13–14 px, contrasto ≥ 4,5:1; colore pieno del brand o dell'azione; timer in-line 14 px
  tabular-nums; X di chiusura con area 44 px; la barra non deve spingere la headline mobile oltre Y 300 (vedi
  ATF-004). Su mobile una riga sola, con eventuale rotazione lenta (≥ 5 s) di 2 messaggi e pausa al tocco.
- **Varianti.** Barra con countdown ("Black Friday · finisce tra 1 g 6 h"); barra di avanzamento spedizione gratuita
  ("Ti mancano 12 € per la spedizione gratuita"); barra in basso su mobile.
- **Esempi reali.** Ridge: top bar con "UP TO 49% OFF" + "99-DAY RISK-FREE TRIAL" + "LIFETIME GUARANTEE". AG1: top bar
  verde 34 px con l'offerta, stesso verde della CTA (vedi [examples/](../examples/README.md)).
- **Evidenza.** PRACTITIONER/vendor non verificabile sull'effetto; CONVENZIONE sull'anatomia.
- **Errori comuni.** Barra + banner cookie + nav doppia che riempiono metà del viewport mobile.
- **Rami.** SC, RR, AT.
- **Fonti.** Hello Bar, [homepage archiviata (dic. 2023)](https://web.archive.org/web/20231231150631/https://www.hellobar.com/).
  Budget verticale in [above-the-fold.md](./above-the-fold.md).

### US-010 · Banner "il saldo finisce" e prezzi barrati

- **Regola.** Durante un saldo, un banner o una fascia che unisce **sconto + data di fine + countdown** in hero o in
  testa al listing, e su ogni prezzo il **prezzo pieno barrato** accanto al prezzo scontato con risparmio esplicito.
- **Perché funziona.** Aggarwal & Vaidyanathan 2003 (durata breve accelera l'acquisto). Il prezzo barrato è uno dei
  componenti di pressione indagati dalla CMA (confronti con prezzi non pertinenti); la CMA chiede che il riferimento sia
  pertinente. Nessun dato di conversione verificato sul banner in sé.
- **Come si progetta.** Prezzo scontato 1,25–1,5× il prezzo barrato, peso pieno; barrato in grigio con
  `<s>`/`<del>` e testo accessibile ("Prima 120 €, ora 84 €"); chip risparmio "−30%" in colore d'urgenza; nel
  banner, data assoluta + timer. Alla fine del saldo il banner viene rimosso dal server, non solo nascosto.
- **Varianti.** "Ultime 24 ore" a sostituzione del banner il giorno finale; sconto progressivo per scaglioni di
  tempo ("−30% fino a venerdì, poi −20%").
- **Varianti DP (catalogate).** Prezzo di riferimento mai praticato o di un'altra tariffa (CMA); saldo
  "di fine stagione" permanente.
- **Esempi reali.** Ridge "UP TO 49% OFF" come CTA nel primo viewport (Black Friday, novembre 2026).
- **Evidenza.** FORTE sul meccanismo della durata (Aggarwal & Vaidyanathan); CONVENZIONE sull'anatomia.
- **Rami.** SC, PR, DP.
- **Fonti.** Aggarwal & Vaidyanathan 2003; CMA, *Hotel booking sites to make major changes*. Ancoraggio del prezzo in
  [pricing-tables.md](./pricing-tables.md).

### US-011 · Posti limitati per webinar, coorti e consulenze

- **Regola.** Per eventi e programmi con capienza reale, mostra **posti rimasti + data di chiusura** accanto alla CTA:
  "Coorte di gennaio · 14 posti su 30 · iscrizioni fino al 9 dicembre". Usa la quantità come segnale principale e la
  data come secondario.
- **Perché funziona.** È scarsità per quantità con motivo strutturale (la capienza), il caso in cui Aggarwal, Jun & Huh
  2011 trovano l'effetto di competizione. Il test vincente di Taylor combinava tempo ("100 hours only") e quantità
  ("only 5,000 packages"). Limite: Luguri & Strahilevitz 2021 non hanno trovato aumento di accettazione con
  scarsità + tempo per un **servizio in abbonamento**. Knishinsky (beef buyers, ordini raddoppiati con la scarsità e
  ×6 con scarsità "segreta") è una tesi del 1982 mai pubblicata, nota solo da Cialdini e NN/g.
- **Come si progetta.** Blocco data evento: giorno, ora con fuso, durata; contatore posti 16–20 px tabular-nums con
  barra; stati: "Aperte", "Ultimi 5 posti" (colore d'urgenza), "Sold out · entra in lista d'attesa" (CTA che cambia
  in form email). Per i webinar a sessioni multiple, selettore di sessione con posti per sessione.
- **Varianti.** "Accetto 4 nuovi clienti al trimestre" per consulenti; candidatura con selezione ("su invito", come
  Creative Market citato da NN/g); lista d'attesa come seconda via.
- **Evidenza.** FORTE (Aggarwal et al.) con un risultato nullo per abbonamenti (Luguri & Strahilevitz); PRACTITIONER
  (Taylor); debole (Knishinsky).
- **Errori comuni.** "Posti limitati" su un webinar registrato on demand; contatore che non arriva mai a zero.
- **Rami.** SC, IP.
- **Fonti.** Aggarwal, Jun & Huh 2011; Marcus Taylor 2014; Luguri & Strahilevitz 2021 (via CMA 2022); NN/g,
  [*Scarcity principle*](https://www.nngroup.com/articles/scarcity-principle-ux/).

### US-012 · Avviso di aumento prezzo

- **Regola.** Quando il prezzo salirà davvero, annuncialo con **prezzo attuale, prezzo futuro e data**: "149 € fino al
  1° dicembre, poi 199 €". Mettilo nel blocco prezzo e nella barra in alto, non solo nelle email.
- **Perché funziona.** È una promozione a tempo (il prezzo attuale vale per una finestra), quindi rientra
  nell'evidenza di Aggarwal & Vaidyanathan 2003. Inman, Peter & Raghubir 1997 (*JCR*) è citato perché le restrizioni
  (limiti di tempo e di quantità) aumenterebbero il valore percepito dell'offerta: risultato **non verificato** sul
  testo primario. Nessun test di UI trovato sull'avviso di aumento prezzo.
- **Come si progetta.** Due prezzi affiancati: attuale grande (peso pieno) e futuro più piccolo, non barrato (non è
  uno sconto), con etichetta "dal 1° dicembre"; scaglioni visibili come timeline orizzontale a 3 step (early bird ·
  standard · last call) con lo step attivo evidenziato.
- **Varianti.** Prezzo per lotti ("Lotto 2 di 4: 179 €"); prezzo fondatori per i primi N iscritti.
- **Evidenza.** CONVENZIONE con supporto indiretto FORTE (Aggarwal & Vaidyanathan).
- **Errori comuni.** Aumento annunciato e mai applicato; prezzo futuro presentato come barrato.
- **Rami.** SC, PR.
- **Fonti.** Aggarwal & Vaidyanathan 2003; Inman, Peter & Raghubir 1997, *JCR* 24(1) ([DOI](https://doi.org/10.1086/209494),
  solo metadati).

### US-013 · Timer di riserva del carrello e del checkout

- **Regola.** Un timer di riserva ("Teniamo i tuoi biglietti per 09:58") ha senso solo quando c'è **inventario
  bloccato davvero** (posti, biglietti, camere, drop). In checkout, per spingere chi ha già il carrello, lo strumento
  più forte è l'incentivo di prezzo, non la scarsità.
- **Perché funziona.** Luo, Lu & Li 2019 (esperimento sul campo in due fasi, *ISR*): il targeting basato sul carrello
  porta a un tasso d'acquisto **+29,9%**; lo nudge di scarsità senza costo è circa **2,3×** più efficace dello sconto
  nella fase iniziale senza carrello, mentre a carrello pieno lo sconto è **11,4×** più efficace del messaggio di
  scarsità. Nessun dato verificato specifico sui timer di riserva.
- **Come si progetta.** Barra sottile sotto l'header del checkout, 36–44 px, testo 14 px "I tuoi posti sono riservati
  per 09:58"; colore neutro finché restano più di 2 minuti, colore d'urgenza sotto; a 1 minuto dialog accessibile
  "Ti servono altri 5 minuti?" (focus spostato, pulsante di estensione). Alla scadenza messaggio chiaro e ritorno alla
  selezione con le scelte salvate.
- **Varianti.** "Carrello salvato per 24 ore" con email di recupero; riserva solo per prodotti in drop limitato.
- **Varianti DP (catalogate).** Timer di carrello su inventario illimitato che si azzera senza conseguenze (stessa
  famiglia dei countdown ingannevoli in Mathur).
- **Evidenza.** FORTE sulla fase (Luo et al.); CONVENZIONE sull'anatomia del timer.
- **Errori comuni.** Timer da 15 minuti su un ebook; perdere i dati inseriti alla scadenza.
- **Rami.** SC, RC, AF.
- **Fonti.** Luo, Lu & Li 2019, *ISR* 30 ([DOI](https://doi.org/10.1287/isre.2019.0859)). Checkout in
  [forms-checkout.md](./forms-checkout.md).

### US-014 · Prossimità del messaggio di scarsità alla CTA

- **Regola.** Il messaggio di scarsità o urgenza sta **nello stesso blocco visivo della CTA**: entro 8–24 px sopra o
  sotto il bottone, allineato al suo bordo. Un solo messaggio per CTA. Su mobile resta visibile nella sticky bar.
- **Perché funziona.** Marcus Taylor: timer a posizione fissa e mostrati **vicino alle CTA** hanno aumentato la
  conversione; la CTA con timer accanto **+147%**. È coerente con l'effetto di posizione visto per i testimonial
  (WikiJob: stesso contenuto, +34% vicino all'acquisto, nessun effetto più in basso; vedi SP-008).
- **Come si progetta.** Ordine nel blocco: prezzo → riga di scarsità → CTA → garanzia. Sticky bar mobile 64–80 px:
  prezzo + "Ne restano 3" + bottone. Il colore d'urgenza della riga non deve competere con il colore della CTA:
  rosso per il testo, CTA nel colore d'azione del sistema.
- **Evidenza.** PRACTITIONER (caso singolo, coerente con altri test di prossimità).
- **Errori comuni.** Timer nell'header e CTA a fondo pagina; scarsità e garanzia nella stessa riga, che si
  contraddicono a colpo d'occhio.
- **Rami.** SC, AT.
- **Fonti.** Marcus Taylor 2014 (archivio); VWO, *WikiJob*. Prossimità e gerarchia in
  [visual-hierarchy-attention.md](./visual-hierarchy-attention.md) e [cta-buttons.md](./cta-buttons.md).

### US-015 · Quando la scarsità non funziona: contesto e fase

- **Regola.** Usa la scarsità soprattutto su **acquisti B2C con disponibilità limitata, in fase di navigazione/landing,
  verso visitatori nuovi**. Riducila o toglila per **abbonamenti**, piattaforme **C2C**, pubblici esperti che scelgono
  per funzione e per chi ha già il carrello (lì serve l'incentivo di prezzo).
- **Perché funziona.** Evidenza raccolta dalla CMA 2022: Luguri & Strahilevitz 2021, nessun aumento di accettazione
  per un abbonamento con scarsità + tempo (nello stesso studio un pacchetto aggressivo di altre tecniche ha portato
  l'accettazione dall'**11,3%** al **41,9%**, e le tecniche aggressive hanno generato reazioni negative, quelle lievi
  no); Teubner & Graul 2020, effetto su B2C, nessuno su C2C; Jeong & Kwon 2012, i messaggi di sola bassa disponibilità
  non hanno aumentato le intenzioni di prenotazione, la popolarità sì; Teubner & Graul trovano limited supply >
  high demand negli hotel, Huang et al. 2020 il contrario nei viaggi (risultati misti). Luo et al. 2019: scarsità
  forte prima del carrello, debole dopo. NN/g: il rischio principale della scarsità è la perdita di fiducia e
  credibilità; misura conversione, lunghezza del percorso e credibilità.
- **Come si progetta.** Matrice operativa (spec di questo studio): landing/PDP B2C → quantità + popolarità; checkout →
  incentivo di prezzo o garanzia; SaaS in abbonamento → scadenza solo per prezzi lancio reali, nessun low-stock;
  marketplace C2C → disponibilità di calendario come informazione, non come pressione.
- **Evidenza.** FORTE (revisione della letteratura di un regolatore + studi peer-reviewed), risultati a volte
  contrastanti.
- **Errori comuni.** Copiare lo stack Booking su un SaaS; misurare solo la conversione immediata.
- **Rami.** SC, FD, PE.
- **Fonti.** CMA, [*Evidence review of Online Choice Architecture*](https://assets.publishing.service.gov.uk/media/6258499fd3bf7f600e76d9de/OCA_Evidence_Review_Paper_14.4.22.pdf)
  (2022, §8); Luo, Lu & Li 2019; NN/g, [*Scarcity principle*](https://www.nngroup.com/articles/scarcity-principle-ux/).

### US-016 · Scarsità + inversione del rischio nello stesso blocco

- **Regola.** Ogni messaggio di scarsità forte è accompagnato, nello stesso blocco prezzo/CTA, da un'**inversione del
  rischio**: cancellazione gratuita, reso gratuito, rimborso con durata. "Solo 2 camere rimaste · Cancellazione
  gratuita fino al 3 dicembre".
- **Perché funziona.** Teubner & Graul 2020 (via CMA): la scarsità è "particolarmente potente quando l'azienda ha una
  politica di cancellazione generosa". Wood 2001: la leniency del reso riduce il rischio dell'acquisto a distanza.
  Sugden et al. 2019: le offerte a tempo vengono scelte per avversione al rischio, quindi ridurre il rischio
  percepito sblocca la decisione rapida.
- **Come si progetta.** Riga di scarsità sopra la CTA (colore d'urgenza), riga di garanzia sotto (verde o neutro con
  icona spunta), entrambe 13–15 px; la garanzia ha la data o la durata.
- **Esempi reali.** Booking: "cancellazione gratuita" e "paga in struttura" tra i benefit del primo viewport. Ridge:
  sconto + "99-day risk-free trial" nella stessa top bar.
- **Evidenza.** FORTE (Teubner & Graul; Wood).
- **Rami.** SC, RR.
- **Fonti.** Teubner & Graul 2020; Wood 2001, *JMR* ([DOI](https://doi.org/10.1509/jmkr.38.2.157.18847)); Sugden, Wang &
  Zizzo 2019 (via CMA). Badge garanzia in [social-proof-ui.md](./social-proof-ui.md) (SP-017).

### US-017 · Catalogo Mathur 2019: le tecniche di pressione misurate

- **Regola.** Usa questa tabella come inventario delle tecniche di urgenza e scarsità presenti negli e-commerce, con
  la loro diffusione e le varianti ingannevoli trovate. Tag `DP` per le varianti.
- **Perché funziona.** Mathur et al. hanno visitato ~53.000 pagine prodotto di ~11.000 shop (i più popolari secondo
  Alexa) e codificato 1.818 istanze di 15 tipi in 7 categorie, presenti sull'11,1% dei siti; 22 fornitori terzi le
  vendono come soluzione pronta (Fresh Relevance: "play upon [customers'] fear of missing out").

  | Tecnica | Istanze | Siti | Varianti ingannevoli (DP) | Esempi |
  |---|---|---|---|---|
  | Countdown timer | 393 | 361 | 157 su 140 siti: reset o offerta valida dopo lo zero | mattressfirm.com, justfab.com |
  | Messaggio a tempo limitato senza scadenza | 88 | 84 | — | chicwish.com |
  | Messaggi/notifiche di attività | 313 | 264 | 29 su 20 siti: numeri casuali, notifiche hard-coded | tkmaxx.com, thredup.com, jcpenney.com |
  | Testimonial di origine incerta | 12 | 12 | — | — |
  | Low-stock | 632 | 581 | 17 su 17 siti: 16 decrementi a orario, 8 plugin Shopify | 6pm.com, orthofeet.com |
  | Alta domanda ("selling fast") | 47 | 43 | — | fashionnova.com |
  | Confirmshaming | 169 | 164 | — | vedi [popups-overlays.md](./popups-overlays.md) |
  | Vendita sotto pressione (variante più cara preselezionata) | 67 | 62 | — | — |

- **Come si progetta.** Lettura per il designer: le tre tecniche più diffuse (low-stock, countdown, attività) sono i
  componenti che il visitatore ha già visto più volte; per distinguersi servono dati verificabili, ambito e finestra
  temporale (US-006, US-007) e coerenza con lo stato reale.
- **Evidenza.** FORTE (misura su larga scala, peer-reviewed). Misura la **diffusione**, non l'effetto sulla
  conversione.
- **Rami.** DP, SC, SP.
- **Fonti.** Mathur, Acar, Friedman, Lucherini, Mayer, Chetty, Narayanan, [*Dark Patterns at Scale: Findings from a Crawl
  of 11K Shopping Websites*](https://arxiv.org/abs/1907.07032), Proc. ACM HCI 3 (CSCW), art. 81, 2019.

### US-018 · Caso CMA e impegni Booking.com: le formulazioni qualificate

- **Regola.** Per ogni componente di pressione usa la formulazione qualificata che il regolatore ha descritto: dato
  sostanziato, ambito dichiarato, finestra temporale, livello di prezzo, scadenze vere.
- **Perché funziona.** Cronologia CMA: indagine aperta il 27 ottobre 2017; azione esecutiva il 28 giugno 2018; il 6
  febbraio 2019 sei siti (Expedia, Booking.com, Agoda, Hotels.com, ebookers, trivago) firmano impegni da attuare entro il
  1° settembre 2019; il 26 febbraio 2019 principi pubblicati; il 13 settembre 2019 altri 25 siti aderiscono. Ambiti:
  promozioni, messaggi di scarsità, trasparenza sulle commissioni, costi nascosti. Dopo il 2019 il settore ha tenuto i
  componenti cambiandone il copy.
- **Come si progetta.** Formulazioni dagli impegni Booking.com (paras 16–23):

  | Componente | Formulazione qualificata | Paragrafo |
  |---|---|---|
  | Popolarità non in tempo reale | "Prenotato 14 volte nelle ultime 24 ore" (periodo con la stessa evidenza) | 18a |
  | Visitatori su ricerche diverse | "12 persone stanno guardando hotel a Roma per le tue date" | 18b |
  | Disponibilità | "Solo 2 camere rimaste sul nostro sito" | 18c |
  | Camere a un prezzo | "Solo 1 camera rimasta a questo prezzo" | 18d |
  | Offerta a tempo | deve scadere davvero; un prezzo ex-temporaneo può tornare solo dopo un periodo ragionevole e non come unico | 19–20, 22 |
  | Prezzo non a tempo | nessun countdown o grafica che implichi una scadenza | 21 |
  | Strutture esaurite | non in posizioni predeterminate dei risultati | 23 |
  | Prezzo in evidenza | include tutti i costi obbligatori | comunicato CMA |

- **Evidenza.** FORTE (documento legale e atti del regolatore; nessun dato di conversione pubblicato).
- **Rami.** SC, DP, PR.
- **Fonti.** CMA, [*Online hotel booking*](https://www.gov.uk/cma-cases/online-hotel-booking);
  [*CMA launches enforcement action*](https://www.gov.uk/government/news/cma-launches-enforcement-action-against-hotel-booking-sites);
  [*Hotel booking sites to make major changes*](https://www.gov.uk/government/news/hotel-booking-sites-to-make-major-changes-after-cma-probe);
  [*Booking.com B.V. undertakings*](https://assets.publishing.service.gov.uk/media/5c5ab0e140f0b676b3222ab9/Booking.com_B_V_undertakings.pdf).

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "I countdown aumentano le conversioni del 332%" | CITAZIONE SBAGLIATA | Il 332% (2,5% → 10,8%) è il prima/dopo di un'intera campagna con molte modifiche; l'A/B di urgenza isolato era "almost 3x", senza numerosità (Taylor 2014) |
| "Cracku: +300% con i countdown" | NON VERIFICABILE | Nessun controllo né baseline; utile solo come benchmark assoluto (popup + timer 3,5–4,3% dei visitatori) |
| "La scarsità funziona sempre" | MITO | Nulla su abbonamenti (Luguri & Strahilevitz), su C2C (Teubner & Graul), con sola bassa disponibilità (Jeong & Kwon); debole a carrello pieno (Luo et al.) |
| "Più urgenza = più conversioni" | MITO | "now" ha reso meno di "today" su un tema a bassa emozione (Taylor) |
| Knishinsky: "ordini ×6 con scarsità segreta" | DEBOLE | Tesi di dottorato del 1982 mai pubblicata, nota solo da Cialdini e NN/g |
| "Esperimento dei biscotti: 2 contro 10" | NON VERIFICATO | L'abstract conferma scarso > abbondante e abbondante→scarso > sempre scarso; le quantità esatte non sono nell'abstract |
| "Inman 1997: i limiti d'acquisto aumentano il valore percepito" | NON VERIFICATO | Metadati verificati, risultati non letti sul testo primario |
| "Mathur 2019 dimostra che le dark pattern convertono" | CITAZIONE SBAGLIATA | Misura la diffusione (quanti siti, quali tecniche), non l'effetto sulla conversione |
