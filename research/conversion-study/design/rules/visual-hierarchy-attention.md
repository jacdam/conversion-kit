# Gerarchia visiva e attenzione (VH)

Come si muove lo sguardo su una pagina commerciale, cosa lo cattura, cosa lo respinge e come si costruisce una
gerarchia che porti dalla headline alla CTA senza dispersioni: pattern di scansione, distribuzione orizzontale,
banner blindness, isolamento e contrasto, volti e indizi direzionali, rapporto di attenzione e leggi cognitive
applicate (Fitts, Hick, Miller, Jakob). Prefisso ID: `VH`.

Legenda forza dell'evidenza: **FORTE** (studi peer-reviewed, replicati o dataset molto grandi) · **PRACTITIONER**
(singolo A/B test, dati di agenzia o vendor) · **CONVENZIONE** (opinione esperta, framework) · **MITO** (smentito).
Rami: vedi [README dello studio](../../README.md).

## Dati di base da tenere a mente

| Dato | Valore | Fonte | Forza |
|---|---|---|---|
| Campione dello studio originale sul pattern F | **232 utenti**, migliaia di pagine | NN/g, Nielsen 2006 | FORTE |
| Utenti che scansionano invece di leggere parola per parola | **79%** scansiona sempre; **16%** legge parola per parola | NN/g, *How users read on the web* (1997) | FORTE (datato) |
| Usabilità misurata con layout scansionabile / testo conciso / entrambi | **+47%** / **+58%** / **+124%** | NN/g, *How users read on the web* (1997) | FORTE (datato) |
| Fissazioni nella metà sinistra dello schermo | **69%** nel 2010 (1024 px) → **80%** nel 2017 (1920 px) | NN/g 2010 e 2017 (>120 utenti, >130.000 fissazioni) | FORTE |
| Picco dell'attenzione orizzontale | da ~400 px (2010) a **~600 px** (2017): +900 px di schermo = +200 px di picco | NN/g 2017 | FORTE |
| Sinistra estrema (0–192 px su 1920) | solo **6%** delle fissazioni | NN/g 2017 | FORTE |
| Banner sperimentali trovati vs elementi di controllo | **~58% vs 94%** (pilota, t(5)=2,80, p=0,03); esperimento 2 su 72 studenti | Benway & Lane 1998, Rice University | FORTE |
| Pagine con segnali di cliccabilità deboli (UI flat) | **+22%** di tempo e **+25%** di fissazioni per trovare l'elemento (n = 71, p < 0,05) | NN/g, *Flat UI elements attract less attention* | FORTE |
| Volti e testo vs regioni simili (visione libera) | guardati **16,6×** e **11,1×** di più | Cerf, Frady, Koch 2009 (Caltech) | FORTE |
| Finestra del gaze cueing | effetto a **105, 300 e 600 ms**, assente a **1.005 ms** | Friesen & Kingstone 1998 (n = 24) | FORTE |
| Ritratti vs bio nella pagina team | **+10%** di tempo sui ritratti, che occupavano il **316%** di spazio in meno delle bio | NN/g, *Photos as web content* (FreshBooks) | FORTE (esempio) |
| Homepage MECLABS: eye-path, CTA distinte, offerta bonus | **+59,36%** di conversioni (miglior trattamento, 95% di confidenza) | MarketingExperiments | PRACTITIONER |
| CTA senza "free" vs con "free" (pagine lead-gen) | **+16,8%** in media, su **20.000** landing page | Unbounce, Gardner (correlazionale) | PRACTITIONER |

---

### VH-001 · Progetta per la scansione "a torta a strati" (layer-cake)

- **Regola.** Ogni sezione della pagina si apre con un titolo H2/H3 che **da solo** esprime il beneficio o la
  prova della sezione. Leggendo solo i titoli, dall'alto al basso, il visitatore deve ricostruire l'argomentazione
  completa (problema → soluzione → prova → offerta → rischio → CTA).
- **Perché funziona.** NN/g ordina i pattern di scansione dal peggiore al migliore: F, spotted, layer-cake,
  commitment. "A parte leggere quasi ogni parola, il layer-cake è di gran lunga il modo più efficace di scansionare
  una pagina": l'occhio salta da titolo a titolo e legge il corpo solo sotto il titolo scelto. Su bacnyc.org 9
  partecipanti hanno fissato "soprattutto i sottotitoli (e i bottoni)". Il 79% degli utenti scansiona sempre.
- **Come si progetta.**
  - Titoli di sezione visivamente distinti dal corpo su almeno due assi: dimensione (H2 ≥ 1,6× il corpo), peso
    (600–800) e spazio sopra (≥ 2× lo spazio sotto, es. 64–96 px sopra, 16–24 px sotto).
  - Lunghezza titolo 4–10 parole, frase con verbo o con numero; niente etichette vuote ("I nostri servizi",
    "Perché noi").
  - Corpo sotto il titolo in blocchi di 2–4 righe; il primo paragrafo di ogni sezione porta il fatto più forte.
  - Test: copri tutto tranne i titoli e i bottoni; la pagina deve ancora vendere.
- **Varianti.** Titoli-domanda per FAQ e obiezioni; eyebrow (12–14 px, maiuscolo) + titolo per sezioni di prova;
  numeri grandi come titolo (contatori di risultato).
- **Esempi reali.** Acquisition.com: headline-domanda in maiuscolo e 4 contatori da 40 px che funzionano come
  titoli autosufficienti (10,000 Businesses Advised · 81 NPS · 97.1% Retention · 12,000 Participants) a Y 639
  (vedi [examples/](../examples/README.md)). NN/g cita Yamaha.com e TechCrunch come pagine layer-cake.
- **Evidenza.** FORTE come descrizione del comportamento (eyetracking NN/g, osservato dal 2004); il legame diretto
  con la conversione è inferenza (CONVENZIONE).
- **Errori comuni.** Titoli decorativi o ironici che non dicono nulla; titoli dello stesso peso del corpo; sezioni
  senza titolo affidate solo a un'immagine.
- **Rami.** AT, CP.
- **Fonti.** [NN/g *The layer-cake pattern of scanning*](https://www.nngroup.com/articles/layer-cake-pattern-scanning/);
  [NN/g *Text scanning patterns: eyetracking evidence*](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/);
  [NN/g *How users read on the web*](https://www.nngroup.com/articles/how-users-read-on-the-web/).

### VH-002 · Il pattern F è un sintomo di fallimento, non un layout da copiare

- **Regola.** Non impaginare "a F". Se un heatmap mostra una F (due barre in alto e una colonna sul margine
  sinistro), la pagina non sta guidando l'occhio: aggiungi titoli, grassetti, elenchi e un punto focale per sezione.
- **Perché funziona.** Lo studio del 2006 (232 utenti) ha descritto la F; l'aggiornamento 2017 la conferma su
  desktop e mobile (e specchiata nelle lingue da destra a sinistra), ma NN/g scrive tre correzioni: la scansione
  "non prende sempre la forma di una F", "la F è negativa per utenti e aziende" e "un buon design può prevenire la
  scansione a F". La F compare quando ci sono **tutte e tre** le condizioni: testo con poca formattazione, utente che
  vuole essere efficiente, utente non abbastanza coinvolto da leggere tutto. "È il pattern di default quando non ci
  sono indizi forti che attirino l'occhio verso l'informazione utile."
- **Come si progetta.** Rompi ognuna delle tre condizioni: formatta (titoli, bullet, grassetto sulle parole che
  portano informazione, max 3–5 per schermata); dai un punto focale per schermata; aumenta il coinvolgimento con
  message match (vedi [above-the-fold.md](./above-the-fold.md), ATF-011). La F riguarda l'area contenuto, non
  l'intera pagina: lo "stelo" cade sul bordo sinistro della colonna testo, quindi quel bordo deve essere pulito e
  allineato.
- **Varianti.** NN/g ha visto anche la E (tre barre) e la L rovesciata (una barra). Su una scheda prodotto la seconda
  barra scende sotto la foto e molto tempo va al box prezzo + carrello in alto a destra.
- **Evidenza.** FORTE (eyetracking su larga scala, replicato dallo stesso laboratorio nel 2017).
- **Errori comuni.** Citare la F come "il modo in cui la gente legge, quindi impagina così"; muri di testo nella
  sezione "Chi siamo" o nelle descrizioni di servizio.
- **Rami.** AT, CP.
- **Fonti.** [NN/g *F-shaped pattern for reading web content* (2006)](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/);
  [NN/g *F-shaped pattern of reading on the web: misunderstood, but still relevant* (2017)](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/).

### VH-003 · Usa spotted, bypassing, marking e zigzag a tuo favore

- **Regola.** Progetta i quattro pattern secondari in modo intenzionale: (1) **spotted**: rendi "a macchia" solo le
  parole che vuoi far trovare (numeri, prezzi, garanzie); (2) **bypassing**: non iniziare più righe di un elenco con
  la stessa parola; (3) **marking** (mobile): metti l'informazione chiave al centro della colonna, dove l'occhio resta
  fermo mentre la pagina scorre; (4) **zigzag**: alterna immagine/testo solo se le immagini contengono informazione.
- **Perché funziona.** NN/g: nel pattern spotted l'occhio salta su parole stilizzate diversamente (link, colore,
  grassetto, bullet) o che somigliano al bersaglio (cifre, maiuscole): su Wikipedia le cifre "1960" attiravano
  fissazioni (6 utenti); su un sito di viaggi un utente è tornato agli elenchi puntati altre 8 volte. Nel bypassing
  l'utente salta deliberatamente le prime parole quando molte righe iniziano uguali, perdendo proprio le parole che
  portano informazione. Il marking (occhio fisso mentre la pagina scorre sotto) "accade più su mobile che su
  desktop". Sul zigzag NN/g (4 pagine reali, circa 30–35 partecipanti per pagina, variante zigzag vs allineata):
  "il valore informativo conta più dell'allineamento"; con immagini informative i due layout funzionano allo stesso
  modo.
- **Come si progetta.**
  - Cifre in tabular-nums e peso maggiore (600–700) per prezzi, percentuali, durate di garanzia: diventano gli
    "spot" su cui l'occhio atterra.
  - Bullet che iniziano con il beneficio diverso ("Consegna in 24 h", "Reso gratuito 30 giorni"), non con lo
    stesso verbo ("Ottieni…", "Ottieni…").
  - Mobile: chip e badge di prova centrati nella colonna, non solo a destra; CTA full width.
  - Zigzag: ogni immagine è uno screenshot, un dettaglio o un risultato; se è decorativa usa un layout allineato e
    risparmia l'altezza.
- **Esempi reali.** Splitwise e Boxycharm (test NN/g sul zigzag).
- **Evidenza.** FORTE (eyetracking descrittivo NN/g; nessun dato di conversione).
- **Errori comuni.** Grassetto su metà del testo (lo spotted si disperde); elenchi "Ottieni… Ottieni… Ottieni…";
  zigzag con illustrazioni stock.
- **Rami.** AT, CP.
- **Fonti.** [NN/g *Text scanning patterns*](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/);
  [NN/g *F-shaped pattern… misunderstood* (2017)](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/);
  [NN/g *Zigzag image–text layouts*](https://www.nngroup.com/articles/zigzag-page-layout/).

### VH-004 · Z e diagramma di Gutenberg: guide di composizione, non comportamento

- **Regola.** Usa la Z (alto-sinistra → alto-destra → diagonale → basso-sinistra → basso-destra) solo come schema di
  composizione per hero e pagine a poco testo. Non mettere la CTA in basso a destra "perché lo dice Gutenberg".
  Su desktop la CTA primaria resta nella colonna sinistra o centro-sinistra (vedi VH-005).
- **Perché funziona.** Unbounce (CCD) e 99designs raccomandano la Z per pagine con poco testo e "un unico focus", ma
  nessuno dei due cita un dataset di eyetracking. NN/g non elenca la Z tra i pattern osservati (F, spotted,
  layer-cake, commitment, marking, bypassing, zigzag, exhaustive review). Il diagramma di Gutenberg (4 quadranti,
  "reading gravity" verso il basso a destra, attribuito per convenzione a Edmund Arnold) nasce dalla stampa con
  contenuto omogeneo; su una pagina web con gerarchia forte il dato misurato è l'opposto: 80% delle fissazioni a
  sinistra.
- **Come si progetta.** La Z funziona come "binario" per un hero a due colonne: logo (alto-sinistra) → nav o prova
  (alto-destra) → visual che guida in diagonale → headline/CTA. Se la CTA finisce in basso a destra, collegala con
  un indizio esplicito (VH-010) e verifica con un heatmap di clic (vedi [neuro-design.md](./neuro-design.md)).
- **Esempi reali.** 99designs cita la landing Fleetmatics come F "a tre steli" (logo, headline, CTA).
- **Evidenza.** CONVENZIONE (nessuna evidenza primaria di eyetracking trovata per Z o Gutenberg sul web).
- **Errori comuni.** Presentare la Z come legge; CTA in basso a destra in un hero desktop largo, lontana dal blocco
  di testo.
- **Rami.** AT.
- **Fonti.** [Unbounce *The 7 principles of conversion-centered design*](https://unbounce.com/conversion-centered-design/);
  [99designs *Using F and Z patterns to create visual hierarchy in landing page designs*](https://99designs.com/blog/tips/visual-hierarchy-landing-page-designs/);
  [NN/g *Text scanning patterns*](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/).

### VH-005 · La metà sinistra comanda su desktop

- **Regola.** Su desktop la proposta di valore e la CTA primaria stanno nella metà sinistra, idealmente nella fascia
  **tra 1/3 e 1/2** della larghezza (su 1440 px: blocco testo che inizia a x ≈ 120–160 e finisce entro x ≈ 720–900).
  La colonna destra ospita il visual o la prova, mai la CTA unica.
- **Perché funziona.** NN/g 2010 (1024×768): **69%** del tempo nella metà sinistra, 30% nella destra, 1% oltre il
  bordo; attenzione massima a ~300–500 px. NN/g 2017 (1920×1080, >120 partecipanti, >130.000 fissazioni): **80%**
  a sinistra, 20% a destra, picco a **~600 px**; la fascia 0–192 px prende solo il **6%** (nav laterali e gutter
  vuoti). Nelle SERP il 94% delle fissazioni cade a sinistra. Uno schermo più largo di 900 px ha spostato il picco
  di soli 200 px: centrare non "risolve" la distribuzione.
- **Come si progetta.** Container 1200–1280 px con margini laterali; colonna testo 6–7/12; CTA allineata al bordo
  sinistro del testo; elementi critici mai in un right rail. Su schermi ≥ 1920 px non far partire il testo a x 0–192
  (zona morta) né lasciarlo galleggiare al centro di una riga lunghissima.
- **Varianti.** Lingue da destra a sinistra: tutto specchiato (NN/g ha osservato la F specchiata in arabo). Hero a
  elemento unico (campo di ricerca, prima domanda di un quiz) può essere centrato.
- **Esempi reali.** AG1 e Gymshark (testo a sinistra su foto); HubSpot e Notion centrati, marchi con domanda già
  esistente (vedi [examples/](../examples/README.md)).
- **Evidenza.** FORTE sull'attenzione; l'effetto sulla conversione è inferenza.
- **Errori comuni.** Citare i numeri invertiti ("80% nel 2010, 69% nel 2017"); form di contatto nella sidebar destra.
- **Rami.** AT.
- **Fonti.** [NN/g *Horizontal attention leans left* (2010)](https://www.nngroup.com/articles/horizontal-attention-original-research/);
  [NN/g *Horizontal attention leans left* (2017)](https://www.nngroup.com/articles/horizontal-attention-leans-left/).
  Vedi anche ATF-005 in [above-the-fold.md](./above-the-fold.md).

### VH-006 · Non sembrare una pubblicità (banner blindness)

- **Regola.** L'offerta principale, la CTA e le promo interne **non** devono avere i tre tratti che segnalano
  "annuncio": (1) posizione da annuncio (striscia in cima, right rail), (2) trattamento da annuncio (rettangolo
  colorato isolato, testo dentro l'immagine, animazione, formattazione "fancy"), (3) vicinanza ad annunci veri.
  Mettile nella colonna del contenuto, con la stessa tipografia del contenuto.
- **Perché funziona.** Benway & Lane (Rice, 1998) hanno coniato il termine dopo aver visto quasi tutti i
  partecipanti scorrere oltre un grande link a forma di banner e cliccare un piccolo link testuale. Nel pilota i
  banner sperimentali venivano trovati nel **~58%** dei casi contro il **94%** dei controlli; nell'esperimento 2
  (72 studenti) né il raggruppamento né una piccola animazione hanno attenuato l'effetto. Nielsen 2007: "gli utenti
  non fissano gli elementi che somigliano ad annunci, anche quando non lo sono". Pernice 2018: banner blindness
  "ancora diffusa"; su apartmenttherapy.com (26 partecipanti) top banner e right rail quasi ignorati; su bacnyc.org
  (26 partecipanti) una promo inline blu ignorata; "gli annunci avvelenano gli elementi adiacenti". Pattern
  **hot-potato**: dopo una fissazione su un elemento irrilevante l'utente evita quell'area, anche su altre pagine.
  Rendere qualcosa più grande, più acceso e più "banner" può farlo vedere **meno**.
- **Come si progetta.**
  - Promo e offerte come testo HTML vivo, nello stesso font e nella stessa griglia del contenuto; niente JPG con
    testo incorporato.
  - Top bar ammessa solo per offerta/rischio invertito in testo puro, alta 32–40 px, coerente con il brand (AG1,
    Ridge); mai come unico luogo dell'offerta.
  - Niente animazioni in loop su CTA e offerte; al massimo una micro-animazione d'ingresso (vedi
    [motion-microinteractions.md](./motion-microinteractions.md)).
  - Se la pagina ha annunci di terze parti, almeno 1 schermata di distanza tra annunci e CTA.
- **Varianti.** Tecnica inversa catalogata da Nielsen 2007: banner che imitano una finestra di dialogo di sistema
  ricevevano "molti più clic" (DP).
- **Esempi reali.** NN/g (*Designing effective carousels*) cita Best Buy: hero con tipografia e colori uguali alla nav "per non sembrare un
  annuncio". Siemens UK: l'offerta più grande in carosello veniva scambiata per pubblicità (ATF-010).
- **Evidenza.** FORTE. Sfumatura: Hervet et al. 2011 hanno trovato che la maggior parte dei partecipanti fissa gli
  annunci testuali almeno una volta, e Resnick & Albert 2014 che posizione e compito modulano l'effetto: l'annuncio
  viene visto di sfuggita ma non elaborato.
- **Errori comuni.** "Banner promozionale" colorato a metà pagina con foto e testo nell'immagine; CTA in un riquadro
  nella sidebar; banner animati per "attirare l'attenzione".
- **Rami.** AT, DP.
- **Fonti.** [Benway & Lane, *Banner blindness: web searchers often miss "obvious" links* (1998)](https://www.ruf.rice.edu/~lane/papers/banner_blindness.pdf);
  [NN/g *Banner blindness: original eyetracking* (2007)](https://www.nngroup.com/articles/banner-blindness-original-eyetracking/);
  [NN/g *Banner blindness revisited* (2018)](https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/);
  [Wikipedia *Banner blindness*](https://en.wikipedia.org/wiki/Banner_blindness) (Hervet 2011, Resnick & Albert 2014).

### VH-007 · Isolamento e spazio delle feature: l'elemento che conta è l'unico diverso

- **Regola.** In ogni schermata **un solo elemento** è l'eccezione visiva (colore, forma, dimensione, spazio
  attorno): la CTA primaria o il numero di prova chiave. Il resto della schermata deve essere coerente abbastanza
  da lasciare spazio a quell'eccezione.
- **Perché funziona.** Effetto Von Restorff (1933): in una lista di elementi simili quello isolato viene ricordato
  meglio; la distintività può venire da dimensione, forma, colore, spaziatura, sottolineatura, e conta quanto
  l'elemento rompe il contesto. Rosenholtz, Li & Nakano (MIT, 2007) ne danno la versione attentiva: la *Feature
  Congestion* misura il disordine come la difficoltà di aggiungere un nuovo elemento che attiri l'attenzione in
  modo affidabile; le misure correlano con le prestazioni di ricerca visiva. Una CTA "salta fuori" solo se lo spazio
  di colore, orientamento e contrasto attorno a lei non è già congestionato. Il disordine non dipende solo dal
  numero di elementi.
- **Come si progetta.**
  - Accent color usato **solo** per la CTA primaria (e stati interattivi); nessun'altra area di quel tono in
    schermata.
  - Raggio di "silenzio" attorno alla CTA: 24–48 px senza altri elementi con contrasto forte (icone colorate, badge,
    foto sature).
  - Non affidarti al solo colore: aggiungi forma (pieno vs testo), dimensione (CTA 48–64 px di altezza contro
    secondaria 40–48) e peso; deve restare distinguibile in scala di grigi e con deficit cromatici.
  - Test di squint: sfoca lo screenshot (blur 8–12 px); deve restare leggibile un'unica macchia dominante dopo la
    headline.
- **Varianti.** Contrasto per inversione su foto (Gymshark: bottoni bianchi rettangolari su foto scura); contrasto
  per scala (DotComSecrets: bottone 428×123 px, circa 5 volte un bottone SaaS).
- **Esempi reali.** AG1: colore del brand = colore dell'azione, top bar e CTA dello stesso verde (vedi
  [examples/](../examples/README.md)); è isolamento solo se lo stesso verde non compare altrove.
- **Evidenza.** FORTE per l'effetto di memoria (Von Restorff) e per la misura del clutter (Rosenholtz); l'applicazione
  ai clic è CONVENZIONE. Laws of UX avverte: usare l'enfasi con misura perché gli elementi troppo salienti "non
  vengano scambiati per annunci" (VH-006).
- **Errori comuni.** Tre bottoni dello stesso colore acceso nell'hero; icone colorate su ogni card che competono con
  la CTA; affidarsi al "rosso converte di più".
- **Rami.** AT, FD.
- **Fonti.** [Laws of UX *Von Restorff effect*](https://lawsofux.com/von-restorff-effect/);
  [Wikipedia *Von Restorff effect*](https://en.wikipedia.org/wiki/Von_Restorff_effect);
  [Rosenholtz, Li, Nakano, *Measuring visual clutter*, Journal of Vision 7(2):17 (2007)](https://doi.org/10.1167/7.2.17).
  Colore e contrasto in [imagery-color-type.md](./imagery-color-type.md).

### VH-008 · Volti reali con lo sguardo verso headline o CTA

- **Regola.** Se usi una persona nell'hero, usa una persona **reale** (fondatore, cliente, esperto) e orienta il suo
  sguardo **verso** la headline o la CTA, con il vettore dello sguardo che termina sul testo o sul bottone, non nel
  gutter. Un volto che guarda l'osservatore trattiene lo sguardo su di sé.
- **Perché funziona.** Il gaze cueing è riflesso: Friesen & Kingstone (1998, n = 24) hanno misurato risposte più
  rapide dove guardava un volto schematico anche se lo sguardo non prediceva il bersaglio, con effetto a 105, 300 e
  600 ms e assente a 1.005 ms. Driver et al. (1999, UCL): l'orientamento verso lo sguardo osservato persiste anche
  quando i bersagli erano 4 volte più probabili dal lato opposto, cioè "anche contro le intenzioni". Cerf, Frady,
  Koch (2009): in visione libera volti e testo vengono guardati **16,6×** e **11,1×** più di regioni comparabili.
  Breeze (UsableWorld, 2009, 106 persone, Tobii): con il bambino che guarda il testo, lo sguardo di un utente lascia
  il volto per il testo alla **5ª** fissazione (contro la 7ª) e l'heatmap aggregato mostra molta più lettura del testo
  e più attenzione al marchio. CXL (eyetracking su 6 versioni di una landing di uno studio legale): "la persona che
  guarda altrove è stata la peggiore per tempo di fissazione"; se usi una persona, deve guardare verso la CTA.
- **Come si progetta.**
  - Desktop: volto nella colonna destra o centro-destra con sguardo verso sinistra, dove sta il blocco testo (che
    resta nella zona dell'80% delle fissazioni, VH-005); oppure volto a sinistra con testo alla sua destra se il
    layout lo richiede.
  - Il volto occupa al massimo il 25–35% dell'altezza del viewport: deve orientare, non dominare.
  - Il cueing agisce nelle primissime fissazioni (≈ 100–600 ms): il volto deve essere visibile al primo paint, senza
    animazioni d'ingresso lente o lazy loading.
  - Mobile: volto ritagliato sopra la headline con sguardo verso il basso, oppure sotto la CTA (non tra headline e
    CTA).
- **Varianti.** Animale che guarda la CTA (BarkBox); figura pubblica che guarda il bottone di donazione (ACLU);
  Neville Medhora che guarda l'opt-in; Vanessa Van Edwards che guarda la value proposition (esempi citati da CXL).
- **Esempi reali.** Test MECLABS: foto del fondatore al posto della stock "signora con cuffie" +35% di richieste
  (vedi ATF-009 in [above-the-fold.md](./above-the-fold.md)).
- **Evidenza.** FORTE in laboratorio (Friesen & Kingstone, Driver, Cerf); PRACTITIONER sulle pagine (Breeze, CXL,
  campioni di convenienza o n non dichiarato). Limite: EyeQuant (200 siti e-commerce) ha trovato i volti molto meno
  attrattivi del previsto su pagine con un compito, e in un test Felix + Iris la persona che guardava la CTA ha perso
  contro l'immagine del prodotto (vedi ND-008 in [neuro-design.md](./neuro-design.md)).
- **Errori comuni.** Modello stock che sorride in camera; sguardo che punta fuori pagina o verso la nav; citare
  percentuali di "attenzione in più" attribuite a Breeze (la pagina originale non ne riporta).
- **Rami.** AT, AU, EM.
- **Fonti.** [Friesen & Kingstone, *The eyes have it!* (1998)](https://link.springer.com/article/10.3758/BF03208827);
  [Driver et al., *Gaze perception triggers reflexive visuospatial orienting* (1999)](https://doi.org/10.1080/135062899394920);
  [Cerf, Frady, Koch, *Faces and text attract gaze independent of the task* (2009)](https://doi.org/10.1167/9.12.10);
  [Breeze, *You look where they look* (2009)](https://usableworld.com.au/2009/03/16/you-look-where-they-look/);
  [CXL *Visual cues*](https://cxl.com/blog/visual-cues/); [NN/g *Photos as web content*](https://www.nngroup.com/articles/photos-as-web-content/).

### VH-009 · Colore d'azione riservato e segnali di cliccabilità forti

- **Regola.** La CTA primaria è un **bottone pieno**, ad alto contrasto, nel colore d'azione che nella pagina è
  riservato agli elementi interattivi. Niente ghost button per l'azione principale; il ghost (o il link) è solo per
  la secondaria.
- **Perché funziona.** NN/g (71 utenti, 9 siti, between-subjects): con segnali di cliccabilità deboli (bottoni flat,
  ghost, colore non riservato) i partecipanti hanno impiegato il **22% di tempo in più** e fatto il **25% di
  fissazioni in più** (p < 0,05), "faticavano a trovare l'elemento o non erano sicuri quando lo vedevano". Unbounce
  (CCD, principio 5) indica il colore chiave riservato alla CTA. Il colore riservato funziona come isolamento (VH-007).
- **Come si progetta.**
  - Contrasto testo/fondo del bottone ≥ 4,5:1; contrasto bottone/sfondo circostante ≥ 3:1.
  - Altezza ≥ 48 px (56–64 px su landing), padding orizzontale 24–40 px, label 16–20 px peso 600–700.
  - Stati: hover (scurisci/schiarisci 6–10% in OKLCH L), focus visibile (outline 2–3 px con offset 2 px), active
    (riduci di 1–2 px o scala 0,98), disabled solo se spiegato.
  - Link nel testo: sottolineati o in un colore diverso da quello della CTA, così la CTA resta unica.
  - Coppia di CTA: primaria piena + secondaria ghost o tinta chiara, distanza 12–16 px, mai due pieni dello stesso
    colore.
- **Varianti.** Bottone a due righe (azione + micro-copy di costo) per offerte direct response (DotComSecrets: "Get
  Your Free Copy Now" + "You pay only $9.95 for shipping and handling"). Bottone attaccato al campo email
  (ClickFunnels).
- **Esempi reali.** HubSpot: "Get started free" arancio pieno + "Get a demo" ghost. Notion mobile: bottoni alti 38 px,
  sotto la soglia (vedi [examples/](../examples/README.md)).
- **Evidenza.** FORTE (eyetracking controllato NN/g).
- **Errori comuni.** Ghost button come CTA primaria su foto; accent color usato anche per titoli, icone e badge;
  link testuali dello stesso colore della CTA.
- **Rami.** AT, AF.
- **Fonti.** [NN/g *Flat UI elements attract less attention and cause uncertainty*](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/);
  [Unbounce *The 7 principles of conversion-centered design*](https://unbounce.com/conversion-centered-design/).
  Specifiche dei bottoni in [cta-buttons.md](./cta-buttons.md).

### VH-010 · Indizi direzionali espliciti: frecce che toccano il bersaglio

- **Regola.** Quando la CTA o il form non sono nel punto di massima attenzione, aggiungi **un** indizio esplicito
  (freccia, linea, chevron, mano) la cui punta tocca o quasi tocca (≤ 8–16 px) il contenitore del form o della CTA.
  Un indizio per schermata.
- **Perché funziona.** Unbounce distingue indizi **espliciti** (frecce, linee, mani, triangoli/chevron) e **impliciti**
  (sguardo, incapsulamento, contrasto). Nell'eyetracking CXL su 6 versioni di una landing (persona che guarda
  altrove, persona che guarda il form, freccia disegnata a mano, forma triangolare, form prominente, controllo) la
  conclusione testuale è che vale la pena "testare oggetti direzionali disegnati a mano (es. una freccia)" per
  guidare l'attenzione. CXL stesso avverte che "gli indizi visivi che non aiutano l'azione desiderata la distraggono"
  e che le frecce per lo scroll orizzontale passano spesso inosservate (NN/g).
- **Come si progetta.** Freccia disegnata a mano (SVG, tratto 2–4 px, colore neutro scuro o colore d'azione al 70%),
  lunga 60–140 px, posizionata nel gutter tra testo e form; su mobile ruotala verso il basso o rimuovila. Nessuna
  animazione in loop (VH-006).
- **Varianti.** Triangolo/chevron che "esce" dalla sezione hero verso il form; linea che collega un numero di prova
  alla CTA.
- **Esempi reali.** Lumosity e la freccia di scroll di Instapage (citati da CXL).
- **Evidenza.** PRACTITIONER (studio CXL di un solo vendor; i numeri sono nei grafici e non sono stati estratti, quindi
  non vanno citati) + CONVENZIONE.
- **Errori comuni.** Frecce che puntano allo scroll invece che all'azione (il contenuto tagliato funziona meglio,
  ATF-006); più frecce nella stessa schermata; frecce verso elementi non cliccabili.
- **Rami.** AT.
- **Fonti.** [CXL *Visual cues: the surprising ways to guide attention*](https://cxl.com/blog/visual-cues/);
  [Unbounce *The 7 principles of conversion-centered design*](https://unbounce.com/conversion-centered-design/).

### VH-011 · Incapsulamento: chiudi l'azione in un'area propria

- **Regola.** Racchiudi il form o la coppia CTA + rassicurazione in un'area distinta (pannello con fondo tonale,
  bordo 1–2 px, o un campo di colore pieno) che contiene **solo** l'azione e i suoi riduttori d'ansia.
- **Perché funziona.** "Racchiudere un testo importante in un'area discreta mette in evidenza quell'area per
  un'attenzione speciale" (Elisa Silverman, Pagewiz, citata da CXL). Per la legge della regione comune (Laws of UX)
  ciò che sta in un contenitore viene letto come un'unità: azione, prezzo e garanzia diventano una sola decisione.
  L'incapsulamento è un indizio implicito (Unbounce, principio 5).
- **Come si progetta.** Pannello 360–480 px di larghezza su desktop, padding 24–32 px, fondo con delta di luminanza
  OKLCH 3–6% rispetto alla pagina; dentro: titolo del form (1 riga), campi, CTA full width del pannello, una riga di
  rassicurazione (12–14 px). Raggio coerente con il sistema, non per forza arrotondato. Su mobile il pannello va a
  tutta larghezza con margini 16 px.
- **Varianti.** Campo singolo centrato nell'hero (Instacart, citato da CXL); email + bottone fusi in un'unica pillola
  (ClickFunnels: raggio solo a destra del bottone, `0 8px 8px 0`).
- **Esempi reali.** Booking: il form di ricerca è l'hero e l'unità incapsulata principale (vedi
  [examples/](../examples/README.md)).
- **Evidenza.** CONVENZIONE (framework CCD, citazione di practitioner).
- **Errori comuni.** Pannello con fondo saturo e testo nell'immagine (scivola nel "look da annuncio", VH-006);
  incapsulare tutto, così niente è più distinto.
- **Rami.** AT, AF.
- **Fonti.** [CXL *Visual cues*](https://cxl.com/blog/visual-cues/);
  [Unbounce *The 7 principles of conversion-centered design*](https://unbounce.com/conversion-centered-design/);
  [Laws of UX](https://lawsofux.com/). Form in [forms-checkout.md](./forms-checkout.md).

### VH-012 · Rapporto di attenzione 1:1 e rimozione della navigazione

- **Regola.** Su una landing di campagna (traffico a pagamento, email) conta le cose cliccabili: tutte devono portare
  allo **stesso** obiettivo. Togli la nav principale (resta il logo non cliccabile o cliccabile verso la stessa
  pagina), togli link a blog, social e footer esteso; le CTA ripetute verso lo stesso obiettivo contano come 1.
- **Perché funziona.** Unbounce definisce l'attention ratio come rapporto tra link sulla pagina e obiettivi di
  conversione: "in una campagna ottimizzata dovrebbe essere 1:1", "One Page. One Purpose. Period." (Gardner). La
  homepage di Unbounce stessa è circa **20:1** (footer escluso). LIFT model, inibitore *Distraction*: "più indizi
  visivi e opzioni d'azione il visitatore deve elaborare, meno è probabile che prenda una decisione di conversione".
  MECLABS (VH-018): eliminare CTA in competizione è una delle leve del test +59,36%.
- **Come si progetta.** Header della landing: logo + al massimo un'ancora alla CTA o un numero di telefono (se è un
  canale di conversione). Footer: solo legale minimo (privacy, termini, P. IVA) in 12–13 px a basso contrasto. Link
  esterni indispensabili in nuova scheda. Homepage e siti di brand: nav presente, ma una sola CTA primaria in header.
- **Varianti.** Funnel a zero nav (DotComSecrets: 0 link di navigazione; Noom: nessuna nav, un solo "Continue"
  340×60 su mobile) (vedi [examples/](../examples/README.md)).
- **Esempi reali.** Twillory, landing 1:1 che secondo Unbounce "converte al 46,86%": aneddoto senza controllo, utile
  come esempio, non come prova.
- **Evidenza.** CONVENZIONE: nessuno studio controllato è citato sulla pagina di Unbounce, e "always" è un'esagerazione.
  Il caso Yuppiechef (rimozione della nav con raddoppio delle conversioni) è **non verificato**: la pagina VWO
  originale non è più raggiungibile né archiviata; non citarne i numeri.
- **Errori comuni.** Landing a pagamento con il menu completo del sito; CTA secondarie verso obiettivi diversi
  ("scarica la brochure", "seguici su Instagram") accanto alla CTA principale.
- **Rami.** AF, AT, DP.
- **Fonti.** [Unbounce *Attention ratio* (glossario)](https://unbounce.com/conversion-glossary/definition/attention-ratio/);
  [Unbounce *The 7 principles of conversion-centered design*](https://unbounce.com/conversion-centered-design/);
  [Conversion.com *The LIFT model*](https://www.conversion.com/blog/the-lift-model/). Strutture in
  [page-structures.md](./page-structures.md).

### VH-013 · Fitts: CTA grandi e vicine al punto di decisione

- **Regola.** La CTA è grande e sta **accanto** all'ultimo argomento che la giustifica (prezzo, garanzia, ultima
  prova), non in una barra lontana. Su mobile una CTA sticky nella zona del pollice (bordo inferiore).
- **Perché funziona.** Legge di Fitts (1954): il tempo per raggiungere un bersaglio cresce con la distanza e
  diminuisce con la dimensione; in HCI si usa la formulazione di MacKenzie, MT = a + b·log2(D/W + 1). Bersaglio più
  largo e più vicino = movimento più rapido e meno errori.
- **Come si progetta.**
  - Desktop: CTA ≥ 48 px di altezza, larghezza ≥ 200 px nell'hero; distanza verticale dall'ultimo elemento
    persuasivo 16–32 px.
  - Mobile: bersagli ≥ 44–48 px, CTA full width (margini 16 px), sticky bar alta 64–80 px con safe-area.
  - Spazio tra bersagli adiacenti ≥ 8 px (meglio 12–16) per evitare tocchi sbagliati tra primaria e secondaria.
  - Ripeti la CTA a fine di ogni blocco persuasivo invece di costringere a tornare in cima.
- **Esempi reali.** AG1 mobile: "Shop Now" 342×44 full width; Acquisition.com mobile: 360×50 full width; Notion e
  Ridge mobile sotto i 44 px (38 e 42 px) (vedi [examples/](../examples/README.md)).
- **Evidenza.** FORTE (legge motoria replicata); l'effetto sulla conversione è inferenza.
- **Errori comuni.** CTA solo in header; bottoni piccoli e ravvicinati in tabelle prezzi; sticky CTA che copre
  contenuti o il banner cookie.
- **Rami.** AF.
- **Fonti.** [Laws of UX *Fitts's law*](https://lawsofux.com/fittss-law/); [Wikipedia *Fitts's law*](https://en.wikipedia.org/wiki/Fitts%27s_law);
  Fitts 1954, J. Exp. Psych. (doi:10.1037/h0055392). Mobile in [mobile.md](./mobile.md).

### VH-014 · Hick: meno alternative equiprobabili, una evidenziata

- **Regola.** Riduci le scelte equivalenti nel punto di decisione: nav di landing ≤ 5 voci (o zero, VH-012), piani
  prezzo 2–4 con **uno** evidenziato come raccomandato, una CTA primaria per schermata.
- **Perché funziona.** Legge di Hick-Hyman (Hick 1952, Hyman 1953): il tempo di reazione di scelta cresce in modo
  logaritmico con il numero di alternative equiprobabili (apparato di Hick: 10 lampade e tasti Morse). Vale per
  scelte stimolo-risposta semplici, non per decisioni d'acquisto complesse; Laws of UX avverte di non "semplificare
  fino all'astrazione". L'evidenziazione rompe l'equiprobabilità: un'opzione marcata riduce di fatto le alternative.
- **Come si progetta.** Piano raccomandato con badge, bordo 2 px nel colore d'azione e CTA piena, gli altri con CTA
  secondaria; nav raggruppata per categoria se supera 7 voci; filtri progressivi (prima la scelta grande, poi i
  dettagli).
- **Evidenza.** FORTE per il tempo di reazione; estensione alle decisioni d'acquisto = CONVENZIONE.
- **Errori comuni.** Usare Hick per giustificare pagine prive delle informazioni necessarie; 3 piani identici senza
  raccomandazione.
- **Rami.** AF, PR.
- **Fonti.** [Laws of UX *Hick's law*](https://lawsofux.com/hicks-law/); [Wikipedia *Hick's law*](https://en.wikipedia.org/wiki/Hick%27s_law);
  Hick 1952, QJEP (doi:10.1080/17470215208416600). Vedi [pricing-tables.md](./pricing-tables.md).

### VH-015 · Raggruppa in blocchi (chunking), ignora il "7 ± 2" come limite

- **Regola.** Organizza contenuti e opzioni in **gruppi di 3–5** con un'etichetta per gruppo; non usare "massimo 7
  voci" come regola di design.
- **Perché funziona.** Miller (1956) parlava dello span di memoria immediata (≈ 7 ± 2); Cowan (2001) stima la
  capacità della memoria di lavoro in **~4 chunk**. Menu e nav sono riconoscimento, non richiamo: l'utente non deve
  memorizzarli. Laws of UX stesso scrive: "Non usare il 'numero magico sette' per giustificare limitazioni di design
  non necessarie."
- **Come si progetta.** Bullet di benefici in gruppi da 3–5; numeri lunghi spezzati (telefono, IBAN, codici);
  tabelle comparative con righe raggruppate per categoria e intestazioni di gruppo; form in step da 3–5 campi
  (vedi [forms-checkout.md](./forms-checkout.md)).
- **Evidenza.** FORTE sulla memoria (Miller, Cowan); **MITO** se usato come "massimo 7 voci di menu".
- **Errori comuni.** Tagliare voci di nav utili per stare sotto 7; elenchi di 12 benefici senza gruppi.
- **Rami.** AF, FD.
- **Fonti.** [Laws of UX *Miller's law*](https://lawsofux.com/millers-law/); Miller 1956, Psych. Review
  (doi:10.1037/0033-295X.101.2.343); Cowan 2001, BBS (doi:10.1017/S0140525X01003922).

### VH-016 · Jakob: interazioni convenzionali, identità nello strato di brand

- **Regola.** Logo in alto a sinistra, nav in alto, carrello/account in alto a destra, CTA sotto il testo dell'hero,
  link sottolineati o riconoscibili, form con etichette sopra i campi. L'originalità va su tipografia, art direction,
  colore e voce, non sulla posizione dei comandi.
- **Perché funziona.** Legge di Jakob (Nielsen): "gli utenti passano la maggior parte del tempo su altri siti", quindi
  si aspettano che il tuo funzioni come quelli che conoscono. Si allinea al dato sulla prototipicità: siti a bassa
  complessità e alta prototipicità sono percepiti come più belli già a 50 ms (Tuch et al. 2012, vedi
  [first-impression-aesthetics.md](./first-impression-aesthetics.md)).
- **Come si progetta.** Checklist: logo cliccabile verso home (fuori dalle landing 1:1), menu hamburger solo su mobile,
  icone standard per carrello/ricerca/account, scroll verticale (niente hijacking orizzontale per contenuti chiave),
  controlli nativi per form e select.
- **Evidenza.** CONVENZIONE sostenuta da osservazione NN/g; FORTE il dato collegato sulla prototipicità.
- **Errori comuni.** Nav "creativa" nascosta anche su desktop; scroll orizzontale per il catalogo; CTA che sembrano
  testo decorativo.
- **Rami.** AF, AT.
- **Fonti.** [Laws of UX *Jakob's law*](https://lawsofux.com/jakobs-law/); [NN/g *End of web design*](https://www.nngroup.com/articles/end-of-web-design/).

### VH-017 · Spazio bianco al servizio della gerarchia, densità al servizio della prova

- **Regola.** Usa lo spazio bianco **attorno** agli elementi di vertice (headline, CTA, numero chiave), non come
  riempitivo uniforme. La pagina può essere densa purché ordinata: margini e spaziatura tra paragrafi regolari,
  gerarchia chiara, una sola eccezione per schermata (VH-007).
- **Perché funziona.** Lo spazio negativo è il modo di non congestionare lo spazio delle feature attorno alla CTA
  (Rosenholtz, VH-007) e Unbounce lo mette nel principio 5 (*draw attention*). Il dato misurato sulla leggibilità è
  la scansionabilità: layout scansionabile +47%, testo conciso +58%, entrambi +124% di usabilità (NN/g 1997). La
  densità ordinata delle aziende che testano molto (Booking, Amazon) è descritta in ATF-003 di
  [above-the-fold.md](./above-the-fold.md). IxDF riporta che il testo nei margini fuori dai paragrafi viene letto più
  lentamente e capito peggio.
- **Come si progetta.** Ritmo verticale a scala (es. 8 / 16 / 24 / 40 / 64 / 96 px); spazio attorno alla CTA
  ≥ 24–48 px; misura del corpo 60–75 caratteri; interlinea 1,5–1,7 per il corpo, 1,05–1,2 per i display; spaziatura
  tra paragrafi 0,75–1 em. Densità per sezione: sezioni di prova e confronto più fitte, sezioni di decisione (offerta,
  CTA) più ariose.
- **Evidenza.** FORTE-medio sulla scansionabilità (NN/g, studio datato); CONVENZIONE sullo spazio attorno alla CTA.
  La frase "lo spazio bianco aumenta la comprensione del 20%" è **non verificata**: IxDF la attribuisce a un blogger
  (Nick Babich) e il paper di solito associato (Lin 2004, anziani e ipertesto) non è stato potuto leggere.
- **Errori comuni.** Padding di sezione identico e enorme ovunque (120–200 px) che diluisce la prova; testo in
  colonne laterali o box fuori dal flusso.
- **Rami.** AT, AF.
- **Fonti.** [NN/g *How users read on the web*](https://www.nngroup.com/articles/how-users-read-on-the-web/);
  [IxDF *The power of white space*](https://www.interaction-design.org/literature/article/the-power-of-white-space);
  [IxDF *What is negative space?*](https://www.interaction-design.org/literature/topics/white-space);
  [Unbounce *The 7 principles of conversion-centered design*](https://unbounce.com/conversion-centered-design/).

### VH-018 · Progetta la sequenza di pensiero, non solo il percorso dell'occhio

- **Regola.** Stabilisci prima l'ordine degli argomenti che il visitatore deve attraversare (cosa ottengo → perché
  crederci → quanto costa e cosa rischio → cosa faccio), poi usa la gerarchia visiva per imporre quell'ordine:
  una colonna verticale chiara, un solo punto focale per blocco, obiettivi diversi visivamente distinti.
- **Perché funziona.** MECLABS: "l'eye-path è passivo. Ciò che vogliamo ottimizzare sono le sequenze di pensiero
  nella mente del visitatore … dobbiamo posizionare il contenuto deliberatamente". Test homepage B2B (SaaS di email
  marketing, obiettivo free trial): il controllo era pieno di testo, senza percorso visivo chiaro, con 2 CTA in
  competizione, un'immagine irrilevante e tre colonne simili. I trattamenti hanno cambiato percorso visivo,
  distinzione tra CTA, flusso, chiarezza della proposta e peso dei colori; il T2 è passato da 3 a 2 colonne "perché il
  percorso verticale fosse più definito"; il T3 ha aggiunto un'offerta bonus (webinar gratuito). Tutti e tre
  significativi al 95%, il migliore (T3) **+59,36%** di conversioni. LIFT: la *Clarity* crea un "eyeflow"
  senza ostacoli.
- **Come si progetta.** Wireframe a una colonna di argomenti prima del layout; su desktop massimo 2 colonne nelle
  sezioni di decisione; numerare mentalmente i punti focali per schermata (1 = headline, 2 = prova, 3 = CTA) e
  verificare con un test di squint o una predizione di salienza (vedi [neuro-design.md](./neuro-design.md), ND-004).
- **Evidenza.** PRACTITIONER (un solo test, più variabili cambiate insieme: non attribuire il +59,36% al solo percorso
  visivo) + CONVENZIONE (MECLABS, LIFT). La formula MECLABS della Conversion Sequence Heuristic non è stata verificata
  su una pagina aperta.
- **Errori comuni.** Tre colonne di pari peso nell'hero; form prima della proposta di valore (critica MECLABS alla
  landing RealGoodsSolar).
- **Rami.** AT, CP, AF.
- **Fonti.** [MarketingExperiments *Landing page design: eye-path vs. thought sequence*](https://marketingexperiments.com/conversion-marketing/lpo-eyepath-thought-conversion);
  [MarketingExperiments *Homepage optimization: 59% increase*](https://marketingexperiments.com/conversion-marketing/homepage-optimization-tes);
  [Conversion.com *The LIFT model*](https://www.conversion.com/blog/the-lift-model/).

### VH-019 · Prova e riduttori d'ansia attaccati alla CTA

- **Regola.** Metti una testimonianza breve (o rating + numero) e una riga di rassicurazione **entro 16–48 px** dalla
  CTA e dal form, non in una sezione separata. Elimina dalla zona CTA le "stop word" che evocano rischio.
- **Perché funziona.** MECLABS: "le testimonianze hanno dimostrato di aumentare la conversione quando usate in
  prossimità degli elementi di scambio di valore della pagina"; nella critica a RealGoodsSolar raccomanda le
  testimonianze subito accanto al form. Gardner (Unbounce) sulle zone di chiusura: parole come "spam" nella nota
  privacy "piantano un'inferenza negativa proprio nel punto di conversione"; sigilli di fiducia impilati "possono
  sembrare disperati"; riduttori d'ansia utili: "Risponderemo entro quattro ore". Test sul microsito di un corso
  (split 10/90, campione al 26%): aggiungere foto dell'autore + "free" vicino alla CTA ha **perso del 14%**. Su
  **20.000** landing lead-gen le CTA **senza** "free" convertivano in media il **16,8%** in più (correlazionale).
- **Come si progetta.** Sotto la CTA: riga 13–14 px con tempo di risposta, cancellazione o garanzia; accanto o sotto:
  citazione di 1–2 righe con nome, ruolo e foto 32–40 px, o ★ + numero di recensioni. Al massimo 1–2 sigilli, in
  scala di grigi. Nota privacy formulata in positivo ("Usiamo l'email solo per inviarti il preventivo").
- **Esempi reali.** DotComSecrets: rating "4.6 – 2,340 Amazon ratings" a Y 676 sopra il bottone a Y 727; Booking: 4
  blocchi benefit/prova subito sotto il form (vedi [examples/](../examples/README.md)).
- **Evidenza.** PRACTITIONER (test singolo Unbounce, dato aggregato correlazionale) + CONVENZIONE (MECLABS).
- **Errori comuni.** Testimonianze solo in un carosello a metà pagina; "Niente spam, promesso!" sotto il campo email;
  fila di 6 badge di sicurezza.
- **Rami.** SP, RR, AF.
- **Fonti.** [MarketingExperiments *Eye-path vs. thought sequence*](https://marketingexperiments.com/conversion-marketing/lpo-eyepath-thought-conversion);
  [Unbounce, Gardner, *Conversions are for closers*](https://unbounce.com/conversion-rate-optimization/conversion-design-principles-to-inspire-more-clicks/).
  Formati in [social-proof-ui.md](./social-proof-ui.md).

### VH-020 · Titoli, bullet e label che iniziano con le parole che portano informazione

- **Regola.** Le **prime 2 parole** di ogni titolo, sottotitolo, bullet e label di CTA contengono il contenuto (il
  beneficio, il numero, l'oggetto). Niente attacchi vuoti ("Scopri come…", "Benvenuto in…", "Siamo un'azienda che…").
- **Perché funziona.** NN/g (2006): i primi due paragrafi devono portare l'informazione più importante e
  "la terza parola di una riga viene letta molto meno spesso delle prime due". Nel pattern F lo stelo verticale legge
  solo l'inizio delle righe; nel layer-cake si leggono solo i titoli; nel bypassing le prime parole ripetute vengono
  saltate (VH-003). Cerf et al.: il testo attira lo sguardo quasi quanto i volti, quindi una headline corta e
  contrastata è un'ancora d'attenzione.
- **Come si progetta.** Formula titolo: [risultato/oggetto] + [specifica] ("Preventivo in 24 ore, firmato da un
  ingegnere"); bullet con numero o sostantivo in testa ("30 giorni per il reso"); CTA verbo + oggetto ("Prenota la
  call", "Scarica il listino"). Grassetto sulle prime 2–4 parole dei bullet lunghi.
- **Evidenza.** FORTE (eyetracking NN/g) sulla lettura; CONVENZIONE sulla formulazione.
- **Errori comuni.** Bullet che iniziano tutti con "Ottieni"; headline che apre con il nome dell'azienda.
- **Rami.** CP, AT.
- **Fonti.** [NN/g *F-shaped pattern for reading web content* (2006)](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/);
  [Cerf, Frady, Koch (2009)](https://doi.org/10.1167/9.12.10). Copy della CTA in [cta-buttons.md](./cta-buttons.md).

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "La gente legge a F, quindi impagina a F" | MITO (lettura sbagliata) | NN/g: la F è il modo di fallire quando mancano indizi; "un buon design può prevenirla"; l'obiettivo è il layer-cake |
| "Gli utenti scansionano le landing a Z" | NON VERIFICATO / CONVENZIONE | Nessuna fonte di eyetracking; NN/g non la elenca tra i pattern osservati |
| "Diagramma di Gutenberg: CTA in basso a destra" | CONVENZIONE | Euristica da stampa; sul web desktop l'80% delle fissazioni è a sinistra |
| "80% dell'attenzione a sinistra nel 2010, 69% nel 2017" | INVERTITO | 69% nel 2010 (1024 px), 80% nel 2017 (1920 px) |
| "Gli utenti non guardano mai gli annunci" | ESAGERATO | Benway: banner trovati nel 58% vs 94%; Hervet 2011: la maggioranza li fissa almeno una volta. Visto ≠ elaborato |
| "I volti attirano sempre l'attenzione per primi" | ESAGERATO | Forte in visione libera di scene (Cerf, 16,6×); molto meno su pagine e-commerce con un compito (EyeQuant) |
| "Headline più grande = più attenzione" | CONTESTATO | EyeQuant 2014: i font grandi spesso non attiravano più attenzione, a volte meno |
| "I bottoni rossi convertono di più" | MITO come regola | Il post HubSpot/Performable "red beats green" non è più raggiungibile; il meccanismo è l'isolamento (Von Restorff, Rosenholtz), non la tinta |
| "Massimo 7 voci di menu (Miller)" | MITO | Miller parlava di memoria; i menu sono riconoscimento; Cowan ≈ 4 chunk; Laws of UX lo sconsiglia |
| "Lo spazio bianco aumenta la comprensione del 20%" | NON VERIFICATO | Attribuito a un blogger via IxDF; paper associato (Lin 2004, anziani) non leggibile |
| "Yuppiechef ha tolto la nav e raddoppiato le conversioni" | NON VERIFICATO | Pagina VWO originale scomparsa e non archiviata |
| "L'attention ratio deve essere 1:1 o perdi" | CONVENZIONE | Nessuno studio controllato citato; più CTA verso lo stesso obiettivo restano 1:1 |
| "Il bambino che guarda il testo dà X% di attenzione in più" (Breeze) | CITAZIONE SBAGLIATA | La pagina originale riporta solo heatmap e ordine delle fissazioni (5ª vs 7ª), nessuna percentuale |
| "Gli esseri umani hanno 8 secondi di attenzione, meno di un pesce rosso" | MITO | BBC *More or Less*: il dato del report Microsoft Canada 2015 viene da "Statistic Brain", fonte vaga |
