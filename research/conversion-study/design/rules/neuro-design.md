# Neuro-design: salienza, predizione dell'attenzione e misura

Come si usano i modelli di salienza, gli strumenti di predizione dell'attenzione basati su AI, l'eyetracking, le
heatmap di clic e scroll e i test rapidi per verificare che una pagina guidi davvero l'occhio dove serve; quanto ci si
può fidare di ognuno e quali soglie di tempo di risposta mantengono attenzione e flusso. Le regole su come costruire
la gerarchia sono in [visual-hierarchy-attention.md](./visual-hierarchy-attention.md); qui c'è come prevederla e
misurarla. Prefisso ID: `ND`.

Legenda forza dell'evidenza: **FORTE** (studi peer-reviewed, replicati o dataset molto grandi) · **PRACTITIONER**
(singolo A/B test, dati di agenzia o vendor) · **CONVENZIONE** (opinione esperta, framework) · **MITO** (smentito).
Rami: vedi [README dello studio](../../README.md).

## Dati di base da tenere a mente

| Dato | Valore | Fonte | Forza |
|---|---|---|---|
| Modello di salienza bottom-up di riferimento | colore, intensità, orientamento → mappa unica; ~11.456 citazioni | Itti, Koch, Niebur 1998 (IEEE TPAMI) | FORTE |
| Volti e testo vs regioni comparabili (visione libera) | **16,6×** e **11,1×**; con canali volto/testo AUC **> 84%** | Cerf, Frady, Koch 2009 | FORTE |
| Benchmark MIT300 | 300 immagini, **39 osservatori**, **3 s** di visione libera | MIT/Tübingen Saliency Benchmark | FORTE |
| Benchmark CAT2000 / COCO-Freeview | 2.000 immagini, 24 osservatori ciascuna / 1.000 immagini, 10 osservatori, 5 s | MIT/Tübingen Saliency Benchmark | FORTE |
| Accuratezza dichiarata dai vendor | 89% (Dragonfly) · 90–96% (Attention Insight) · 92% (3M VAS) · "+95%" (Neurons) · "over 90%" AUC (EyeQuant 2014) | siti dei vendor, nov. 2026 | PRACTITIONER |
| Partecipanti minimi per un heatmap di eyetracking | **39** | NN/g *Eyetracking setup* | CONVENZIONE (NN/g) |
| Traffico minimo per una heatmap di clic/scroll | **2.000–3.000 pageview** per schermata e per dispositivo | CXL | PRACTITIONER |
| Ritardo del cursore rispetto allo sguardo | **≥ 250 ms**, in media **700 ms**; distanza mediana **233 px** (cursore fermo) → **74 px** al clic | Huang, White, Buscher 2012 (36 soggetti) | FORTE |
| Correlazione mouse-occhi | **6%** verticale, **19%** orizzontale; **10%** passa sul link e continua a leggere altrove | Aula (Google) 2010, via CXL | PRACTITIONER |
| Studio EyeQuant su 200 siti e-commerce | **46** soggetti, **261.150** fissazioni, ~15 s (±6) per pagina | EyeQuant / Univ. di Osnabrück 2014 | PRACTITIONER |
| Soglia di Doherty | **400 ms** invece dello standard di 2.000 ms | Doherty & Thadani 1982 (IBM) | PRACTITIONER |
| Limiti dei tempi di risposta | **0,1 s** istantaneo · **1 s** flusso del pensiero · **10 s** limite dell'attenzione | Nielsen (da Miller 1968; Card et al. 1991) | CONVENZIONE |
| Appeal visivo stabile | **50 ms** (r = 0,97 con 500 ms); la complessità agisce già a **17 ms** | Lindgaard et al. 2006; Tuch et al. 2012 | FORTE |
| Test dei 5 secondi | **5 s** di esposizione (fino a 20 s in Lyssna), **5–10** partecipanti | Lyssna | CONVENZIONE |

---

### ND-001 · La salienza bottom-up è il primo filtro: progetta la "mappa" prima dei dettagli

- **Regola.** Prima di rifinire il copy, verifica che la mappa di salienza grezza della prima schermata abbia **al
  massimo 2–3 picchi** e che coincidano con headline, prova chiave e CTA. Tutto ciò che crea un picco di colore,
  luminanza o orientamento senza essere nel percorso (foto sature, icone colorate, pattern diagonali, badge) va
  attenuato.
- **Perché funziona.** Itti, Koch & Niebur (1998) combinano feature multiscala di colore, intensità e orientamento in
  un'unica mappa topografica; una rete seleziona i punti da guardare "in ordine di salienza decrescente". È la base di
  quasi tutti gli strumenti commerciali di predizione. Rosenholtz (2007) aggiunge che un elemento riesce a emergere
  solo se lo spazio delle feature attorno non è congestionato (vedi VH-007 in
  [visual-hierarchy-attention.md](./visual-hierarchy-attention.md)).
- **Come si progetta.** Contrasto di luminanza più alto della pagina riservato a headline e CTA; foto hero con
  dinamica controllata (niente alte luci bruciate vicino ai bordi); texture e pattern a basso contrasto (≤ 3–5% di
  delta di luminanza OKLCH); linee diagonali forti solo se puntano al bersaglio.
- **Evidenza.** FORTE (modello peer-reviewed molto citato); che i picchi di salienza predicano la conversione è
  inferenza.
- **Errori comuni.** Logo o badge "nuovo" più salienti della CTA; foto con un oggetto luminoso nell'angolo opposto alla
  CTA.
- **Rami.** AT.
- **Fonti.** [Itti, Koch, Niebur, *A model of saliency-based visual attention for rapid scene analysis* (1998)](https://ieeexplore.ieee.org/document/730558);
  [Rosenholtz, Li, Nakano, *Measuring visual clutter* (2007)](https://doi.org/10.1167/7.2.17).

### ND-002 · Volti e testo sono canali di salienza a sé: usali come ancore

- **Regola.** Tratta headline, numeri di prova e label della CTA come **ancore di attenzione** quanto i volti: testo
  corto, grande, ad alto contrasto, nel punto in cui vuoi il primo atterraggio. Se un volto è presente, è il secondo
  magnete della schermata e deve indirizzare verso il primo (VH-008).
- **Perché funziona.** Cerf, Frady & Koch (Caltech, 2009): in visione libera volti e testo vengono guardati **16,6×** e
  **11,1×** più di regioni simili normalizzate per dimensione e posizione; "in termini di attrazione dello sguardo, il
  testo è efficace quasi quanto i volti"; è "difficile evitare di guardarli anche quando ha un costo". I modelli solo
  bottom-up li mancano: aggiungendo canali volto e testo al modello Itti-Koch la predizione sale ad AUC "oltre l'84%"
  per immagini con volti o testo. Nielsen 2007 elenca testo semplice e volti tra gli elementi più efficaci
  nell'attirare lo sguardo.
- **Come si progetta.** Headline 3–9 parole in display 40–72 px desktop; numero di prova in cifre 32–48 px; nessun
  altro blocco di testo grande nella stessa schermata che competa (testi in immagini, claim di sfondo, watermark).
  Volto: uno solo per schermata, reale.
- **Evidenza.** FORTE in laboratorio (scene naturali); su pagine commerciali con compito l'attrazione dei volti è più
  debole (ND-008).
- **Errori comuni.** Collage di volti di clienti nell'hero (più magneti in competizione); testo decorativo enorme
  ("2026", "NEW") che ruba la prima fissazione alla headline.
- **Rami.** AT, EM.
- **Fonti.** [Cerf, Frady, Koch, *Faces and text attract gaze independent of the task*, Journal of Vision 9(12):10 (2009)](https://doi.org/10.1167/9.12.10);
  [NN/g *Banner blindness: original eyetracking* (2007)](https://www.nngroup.com/articles/banner-blindness-original-eyetracking/).

### ND-003 · I benchmark di salienza misurano visione libera, non pagine con un compito

- **Regola.** Leggi ogni predizione di salienza come risposta a una sola domanda: **cosa vede chi guarda la schermata
  per 3–5 secondi senza uno scopo**. Non usarla per pagine profonde nel funnel (checkout, form lunghi, tabelle prezzi)
  dove l'utente ha un compito preciso.
- **Perché funziona.** Il MIT/Tübingen Saliency Benchmark (successore del MIT Saliency Benchmark dal 2019) valuta i
  modelli su MIT300 (300 scene, 39 osservatori, 3 s di visione libera), CAT2000 (2.000 immagini in 20 categorie, 24
  osservatori per immagine) e COCO-Freeview (1.000 immagini, 10 osservatori, 5 s), con metriche multiple (AUC, NSS,
  CC, KL, SIM). Sono immagini naturali viste senza compito; NN/g avverte che "ricercatori inesperti chiedono spesso agli
  utenti di guardare semplicemente una pagina invece di fargliela incontrare in un flusso di compito", e il compito
  cambia lo sguardo.
- **Come si progetta.** Usa la predizione su: hero e prima schermata, annunci, thumbnail, packaging, banner di
  categoria. Per il resto usa dati comportamentali (ND-007) o eyetracking con compito (ND-006).
- **Evidenza.** FORTE (benchmark accademico) sul perimetro; l'applicabilità ai compiti è il limite dichiarato.
- **Errori comuni.** Ottimizzare un form di checkout su una mappa di attenzione AI.
- **Rami.** AT.
- **Fonti.** [MIT/Tübingen Saliency Benchmark](https://saliency.tuebingen.ai/); [NN/g *Setup of an eyetracking study*](https://www.nngroup.com/articles/eyetracking-setup/).

### ND-004 · Workflow: predizione AI dell'attenzione sull'hero

- **Regola.** Ogni hero passa per una predizione di attenzione **prima** di andare in A/B test. Criterio di passaggio:
  headline e CTA primaria entrambe nelle zone calde e nessun elemento non funzionale (logo, decorazione, foto di
  sfondo) più caldo della CTA.
- **Perché funziona.** Gli strumenti modellano i primi 3–5 s di attenzione bottom-up (3M VAS: "simula i primi 3–5
  secondi"; Attention Insight analizza lo screenshot above the fold). Sono rapidi (EyeQuant: predizione "in meno di 5
  secondi") e servono come controllo di gerarchia, non come sostituto del test. Esempio riportato da HubSpot: Expoze.io
  ha pre-testato due versioni con eyetracking AI; la B ha ottenuto "oltre il 40% di attenzione in più sulle sezioni
  desiderate" e "+25% di clic sulla CTA".
- **Come si progetta.**
  1. Esporta screenshot del primo viewport a 1440×900 e 390×844 (gli stessi del loop di critica visiva), senza banner
     cookie.
  2. Genera heatmap e, se disponibile, l'ordine di fissazione e le aree di interesse (AOI) su headline, CTA, prova,
     visual, logo.
  3. Controlla: la CTA è tra le prime 3 AOI per attenzione? Un elemento decorativo ruba più del 15–20% dell'attenzione
     totale? (Soglie operative di questo studio, non dati del vendor.)
  4. Correggi con leve di salienza (contrasto, dimensione, spazio vuoto attorno, direzione dello sguardo di un volto),
     ripeti, poi testa in A/B la versione migliore contro il controllo.
  5. Confronta la predizione con le prime heatmap di clic reali (ND-007) dopo 2.000–3.000 pageview.
- **Varianti.** Senza strumento: test di squint (sfoca lo screenshot di 8–12 px) e test dei 5 secondi (ND-013).
- **Evidenza.** PRACTITIONER (claim dei vendor e caso Expoze.io riportato da HubSpot).
- **Errori comuni.** Dichiarare vincente una variante perché "più calda" senza A/B test; analizzare screenshot a
  tutta pagina (i modelli sono addestrati su una singola schermata).
- **Rami.** AT.
- **Fonti.** [3M VAS](https://vas.3m.com/); [Attention Insight FAQ](https://attentioninsight.com/faq);
  [EyeQuant](https://www.eyequant.com/); [HubSpot *A/B testing examples*](https://blog.hubspot.com/marketing/a-b-testing-experiments-examples).

### ND-005 · Come leggere "X% accurato" e scegliere lo strumento

- **Regola.** Tratta qualsiasi percentuale di accuratezza come **somiglianza tra la mappa predetta e una mappa di
  fissazioni umane in visione libera** (AUC o correlazione, spesso normalizzata al tetto inter-osservatore). Non è "X%
  di predizioni giuste" e non è predizione della conversione. Scegli lo strumento per formati, output (AOI, ordine di
  fissazione, chiarezza) e prezzo, non per la percentuale.
- **Perché funziona.** I claim sono dichiarati dai vendor senza metodologia pubblica sulla pagina, e i benchmark su cui
  si basano sono immagini naturali in visione libera (ND-003).

  | Strumento | Claim letterale | Base dichiarata | Forza |
  |---|---|---|---|
  | Neurons (Predict) | "+95% Predictive precision, compared to research"; database di 300.000+ persone; output Attention %, % Seen, Emotional Engagement; casi "21% Brand Memory lift", "25% CPC reduction", "40% CTR increase" | database proprietario | PRACTITIONER |
  | Attention Insight | heatmap "up to 96% accurate"; FAQ "90%-96% accurate … compared to real eye-tracking studies"; dati di training 58% donne / 42% uomini, 7–60+ anni, soprattutto 21–30 | vendor | PRACTITIONER |
  | EyeQuant | predizione "in under 5 seconds"; casi Liberty London +26% uso della ricerca, +15% ricavo per utente; Enel +31% conversione; Groupon +52% iscrizioni; blog 2014: modello standard "over 90%" AUC, nuovo modello "over 75%" | vendor | PRACTITIONER |
  | 3M VAS | "predicts what viewers will see at first glance – with 92% accuracy"; primi 3–5 s | vendor | PRACTITIONER |
  | Dragonfly AI | "validated at 89% accuracy against the theoretical ceiling of human eye-tracking consensus"; algoritmo di origine QMUL; "improve response rates by up to 41%" | vendor + riferimento al benchmark MIT | PRACTITIONER |

- **Come si progetta.** Criteri di scelta: supporto a screenshot mobile; AOI personalizzabili; export per confronto
  A vs B; possibilità di analizzare il solo primo viewport. Riporta sempre la metrica insieme al numero ("AUC su
  visione libera"), mai "accurato al 92%" da solo.
- **Evidenza.** PRACTITIONER (claim di vendor, nessuna verifica indipendente sulla pagina).
- **Errori comuni.** Confrontare le percentuali tra vendor come se fossero la stessa metrica; citare i casi studio dei
  vendor come prova che la predizione aumenta la conversione.
- **Rami.** AT.
- **Fonti.** [Neurons Predict](https://www.neuronsinc.com/predict); [Attention Insight](https://attentioninsight.com/);
  [EyeQuant](https://www.eyequant.com/); [3M VAS](https://vas.3m.com/); [Dragonfly AI *Our science*](https://dragonflyai.co/our-science);
  [MIT/Tübingen Saliency Benchmark](https://saliency.tuebingen.ai/).

### ND-006 · Eyetracking vero: compito realistico e almeno 39 partecipanti per un heatmap

- **Regola.** Se commissioni uno studio di eyetracking, dai ai partecipanti un **compito realistico** (es. "trova quanto
  costa il piano per 3 utenti e iscriviti") invece di "guarda la pagina", e conta **almeno 39 partecipanti** se il
  risultato deve essere un heatmap. Per trovare problemi di usabilità bastano sessioni qualitative con gaze replay.
- **Perché funziona.** NN/g raccomanda 39 partecipanti per un heatmap stabile e avverte che lo sguardo senza compito
  non rappresenta l'uso reale. Gli studi NN/g citati in questo studio usano campioni di questo ordine o superiori
  (oltre 120 partecipanti per l'attenzione orizzontale, 45–47 per gli heatmap F del 2017, 71 per i segnali di
  cliccabilità).
- **Come si progetta.** Metriche da chiedere: tempo alla prima fissazione sulla CTA, durata di fissazione su AOI,
  percentuale di partecipanti che fissano la prova, ordine di fissazione headline → prova → CTA, gaze plot
  individuali per capire *perché*. Combina con domande di richiamo post-test (come nello studio CXL sugli indizi
  visivi: "quale sarebbe il prossimo passo per contattare lo studio legale?").
- **Varianti.** Eyetracking da remoto via webcam: più economico, meno preciso; usalo per tendenze, non per AOI piccole.
- **Evidenza.** CONVENZIONE (raccomandazione metodologica NN/g).
- **Errori comuni.** Heatmap da 8–10 partecipanti presentati come risultato; studio in visione libera su una pagina di
  checkout.
- **Rami.** AT.
- **Fonti.** [NN/g *Setup of an eyetracking study*](https://www.nngroup.com/articles/eyetracking-setup/);
  [CXL *Visual cues*](https://cxl.com/blog/visual-cues/).

### ND-007 · Heatmap di clic e scroll: dati veri, con traffico sufficiente

- **Regola.** Installa una heatmap di clic e scroll su ogni landing e leggila **solo** dopo **2.000–3.000 pageview per
  schermata e per dispositivo**, separando desktop e mobile. Usa clic e profondità di scroll per decidere; ignora le
  mappe di movimento per dire cosa viene letto (ND-009).
- **Perché funziona.** CXL: "una stima approssimativa è 2.000–3.000 pageview per schermata"; "se la heatmap si basa su
  34 utenti, non fidarti di niente". Gli strumenti misurano comportamento reale:
  - **Microsoft Clarity** (gratuito): mappe di clic, scroll, aree e conversione; le mappe di clic sono costruite "per
    elemento" invece che per posizione assoluta del mouse, quindi reggono viewport e layout responsive diversi;
    filtri per tutti i clic, dead, rage, error, primi e ultimi clic.
  - **Hotjar** (Contentsquare): 6 tipi di mappa (clic, scroll, movimento, attenzione, zone di engagement, rage click);
    Hotjar stesso scrive che una move map indica dove le persone "*potrebbero* guardare".
  - **Crazy Egg**: mappe di clic e scroll, confetti, overlay, report a lista; i rage click nascono quando l'utente vuole
    interagire e trova spazio morto, link mancanti o caricamento lento.
- **Come si progetta.** Domande da porre alla mappa: dove cade la linea del 50% di scroll rispetto alla prima CTA
  ripetuta? Ci sono clic su elementi non cliccabili (immagini prodotto, numeri, titoli)? I clic sulla CTA vengono più
  dall'hero o dalla ripetizione in fondo? Ogni risposta diventa un'ipotesi da testare, non una modifica diretta.
- **Evidenza.** PRACTITIONER (soglie CXL, documentazione dei tool).
- **Errori comuni.** Leggere la heatmap dopo un giorno di traffico; mescolare desktop e mobile; usare una move map
  come prova che "nessuno legge la sezione X".
- **Rami.** AT, AF.
- **Fonti.** [Microsoft Clarity *Heatmaps overview*](https://learn.microsoft.com/en-us/clarity/heatmaps/heatmaps-overview);
  [Hotjar *Heatmaps*](https://www.hotjar.com/heatmaps/); [Crazy Egg *Heatmaps*](https://www.crazyegg.com/heatmaps);
  [CXL *Mouse tracking and heat maps*](https://cxl.com/conversion-optimization/mouse-tracking-and-heat-maps/);
  [CXL *The complete guide to heat maps*](https://cxl.com/blog/heat-maps/).

### ND-008 · Su pagine e-commerce con un compito, volti, font grandi e "FREE" pesano meno del previsto

- **Regola.** Non dare per scontato che un volto, una headline enorme o la parola "FREE" catturino lo sguardo su una
  pagina commerciale. Verifica: se la predizione o i clic mostrano che non lo fanno, sostituisci con un'immagine di
  prodotto pertinente, una headline più leggibile (non più grande) e un'offerta formulata in modo specifico.
- **Perché funziona.** EyeQuant (2014; 46 soggetti che acquistavano su 200 pagine e-commerce da AdWords; 261.150
  fissazioni; ~15 s per pagina; laboratorio di neurobiopsicologia dell'Università di Osnabrück) contesta tre credenze:
  (1) "i volti attirano sempre e subito": "li guardiamo molto meno spesso di quanto si creda", e il seguire lo sguardo
  "è vero, tranne quando non lo è"; (2) "il testo grande attira subito molta attenzione": "di solito non funziona … i
  font grandi sembrano persino avere un effetto negativo" (ipotesi: effetto simile alla banner blindness e minore
  leggibilità); (3) "'FREE' salta sempre all'occhio": non supportato. In un test Felix + Iris citato da CXL la persona
  che guardava la CTA ha perso contro un'immagine di prodotto. Coerente con Unbounce: CTA senza "free" +16,8% in media
  su 20.000 landing lead-gen (VH-019).
- **Come si progetta.** Headline: dimensione che resta su 1–2 righe alla colonna data (spesso 40–56 px desktop invece
  di 96+), contrasto alto, peso 600–800. Offerta: numero e oggetto ("3 mesi a 168 €") invece della sola parola
  "gratis". Visual: prodotto in uso o risultato concreto prima di un volto generico.
- **Evidenza.** PRACTITIONER (campione discreto, studio di vendor non peer-reviewed). Va letto insieme a Cerf (FORTE,
  visione libera di scene): i volti attirano molto nelle scene, meno e in modo condizionato nelle pagine con un compito.
- **Errori comuni.** Headline display a 120 px che va su 4 righe; "FREE" in maiuscolo rosso come unica leva.
- **Rami.** AT, PR, CP.
- **Fonti.** [EyeQuant, *The 3 most surprising insights from a 200-website eye-tracking study* (2014, archivio)](http://web.archive.org/web/20170204172729/http://blog.eyequant.com/2014/01/15/the-3-most-surprising-insights-from-a-200-website-eye-tracking-study/);
  [CXL *Visual cues*](https://cxl.com/blog/visual-cues/).

### ND-009 · Il mouse non è lo sguardo (tranne al momento del clic)

- **Regola.** Usa i dati di movimento del mouse solo vicino all'azione (hover su CTA, esitazione prima del clic). Non
  dedurre lettura, attenzione o disinteresse da move map e scroll lenti.
- **Perché funziona.** Chen, Anderson & Sohn (CMU, 2001) trovarono una "forte relazione" tra sguardo e cursore, ma su
  100 posizioni di 5 soggetti. Huang, White & Buscher (Microsoft Research, CHI 2012; 36 soggetti, 32 compiti di
  ricerca): il cursore è in ritardo sullo sguardo di almeno 250 ms, in media **700 ms**; distanza mediana **233 px** con
  cursore inattivo, 167 px durante l'esame, 150 px durante la lettura, 77 px quando ci si muove per agire, **74 px** al
  clic; alcuni utenti restano entro ~130 px, altri a ~280 px in media. I risultati "mettono in dubbio la massima che
  lo sguardo sia ben approssimato dal cursore". Aula (Google, 2010, riportato da CXL): solo il **6%** mostrava qualche
  correlazione verticale e il **19%** orizzontale; il **10%** passava su un link e continuava a leggere altrove. Guy
  Redwood (Simple Usability): "nessuna correlazione utile, a parte l'ovvio guardare dove stai per cliccare".
- **Come si progetta.** Segnali utili dal mouse: hover ripetuti su un elemento non cliccabile (rendilo cliccabile o
  togli l'affordance), hover lunghi su CTA senza clic (ansia: aggiungi rassicurazione, VH-019), rage click (ND-007).
- **Evidenza.** FORTE (Huang 2012); PRACTITIONER (Aula, resoconto di seconda mano); debole Chen 2001 (n = 5).
- **Errori comuni.** Presentare una move map o una "attention map" basata sul cursore come eyetracking.
- **Rami.** AT.
- **Fonti.** [Huang, White, Buscher, *User see, user point* (CHI 2012)](https://www.microsoft.com/en-us/research/publication/user-see-user-point-gaze-and-cursor-alignment-in-web-search/);
  Chen, Anderson, Sohn, *What can a mouse cursor tell us more?* (CHI '01 EA, doi:10.1145/634067.634234);
  [CXL *The complete guide to heat maps*](https://cxl.com/blog/heat-maps/).

### ND-010 · Rage click e dead click come lista di difetti di gerarchia

- **Regola.** Ogni settimana dopo il lancio estrai da Clarity (o Hotjar/Crazy Egg) i 10 elementi con più dead click e
  rage click. Ognuno è un elemento che **sembra** cliccabile e non lo è, o una CTA che non risponde abbastanza in
  fretta: rendilo cliccabile, togli l'aspetto interattivo o accelera la risposta.
- **Perché funziona.** Clarity filtra dead, rage ed error click per elemento; Crazy Egg descrive i rage click come
  segno di utenti che vogliono interagire e trovano spazio morto, link mancanti o caricamento lento. È l'inverso dei
  segnali deboli misurati da NN/g (+22% di tempo, +25% di fissazioni, VH-009): qui il segnale è forte ma falso.
- **Come si progetta.** Casi tipici: immagine prodotto non zoomabile → apri lightbox; numero di prova o logo cliente →
  link al caso studio; titolo di piano prezzi → seleziona il piano; testo sottolineato non linkato → togli la
  sottolineatura; bottone senza stato di loading → aggiungi feedback entro 100 ms (ND-012).
- **Evidenza.** PRACTITIONER (documentazione dei tool) + collegamento a evidenza FORTE sui segnali (NN/g).
- **Errori comuni.** Ignorare i dead click perché "non sono errori"; colore d'azione usato per testo non cliccabile.
- **Rami.** AF, AT.
- **Fonti.** [Microsoft Clarity *Heatmaps overview*](https://learn.microsoft.com/en-us/clarity/heatmaps/heatmaps-overview);
  [Crazy Egg *Heatmaps*](https://www.crazyegg.com/heatmaps);
  [NN/g *Flat UI elements attract less attention*](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/).

### ND-011 · Soglia di Doherty: feedback sotto i 400 ms

- **Regola.** Ogni interazione nel percorso di conversione (clic su CTA, aggiunta al carrello, validazione di un campo,
  cambio di step, selezione di un piano) restituisce un feedback visibile entro **400 ms**; se il lavoro reale dura di
  più, mostra subito uno stato intermedio.
- **Perché funziona.** Doherty & Thadani (IBM Systems Journal, 1982) proposero di fissare il requisito del tempo di
  risposta a 400 ms invece dei 2.000 ms allora standard, osservando che sotto quella soglia la produttività "vola".
  Laws of UX la riprende per le interfacce moderne.
- **Come si progetta.** Stato pressed immediato (≤ 100 ms, ND-012), spinner o skeleton se la risposta supera 400 ms,
  aggiornamento ottimistico del carrello, validazione inline al blur del campo; transizioni 150–300 ms (vedi
  [motion-microinteractions.md](./motion-microinteractions.md)).
- **Varianti.** Tecnica inversa (DP): Laws of UX nota che un ritardo aggiunto deliberatamente può aumentare il valore
  percepito e la fiducia, ad esempio un loader "Stiamo analizzando le tue risposte…" alla fine di un quiz prima del
  risultato.
- **Evidenza.** PRACTITIONER (dati interni IBM sulla produttività, 1982) + CONVENZIONE.
- **Errori comuni.** Bottone "Invia" senza stato per 2–3 s (genera doppi invii e rage click); animazioni d'uscita lunghe
  prima di passare allo step successivo.
- **Rami.** AF, DP.
- **Fonti.** [Laws of UX *Doherty threshold*](https://lawsofux.com/doherty-threshold/); Doherty & Thadani, IBM Systems
  Journal (1982).

### ND-012 · I tre limiti di tempo: 0,1 s, 1 s, 10 s

- **Regola.** Budget di risposta per il funnel: **≤ 0,1 s** per la manipolazione diretta (pressione, toggle, selezione);
  **≤ 1 s** per passare da un passo all'altro senza perdere il filo; **oltre 10 s** serve un indicatore di avanzamento
  con percentuale o step, altrimenti l'attenzione si perde.
- **Perché funziona.** Nielsen (da Miller 1968 e Card et al. 1991): 0,1 s è percepito come istantaneo; 1 s mantiene il
  flusso del pensiero anche se il ritardo si nota; 10 s è il limite per tenere l'attenzione sul dialogo, oltre serve un
  indicatore di percentuale completata.
- **Come si progetta.** CTA → pagina successiva: prefetch del passo seguente all'hover o in idle; pagamento e
  generazione di preventivi: barra di avanzamento con step nominati; caricamenti di risultati di quiz: progressione
  visibile.
- **Evidenza.** CONVENZIONE (HCI classica, molto citata). Dati di velocità e conversione in [mobile.md](./mobile.md).
- **Errori comuni.** Spinner indeterminato su attese di 15–30 s; nessuna risposta visiva al tocco su mobile.
- **Rami.** AF.
- **Fonti.** [NN/g *Response times: the 3 important limits*](https://www.nngroup.com/articles/response-times-3-important-limits/).

### ND-013 · Test dei 5 secondi come misura economica della gerarchia

- **Regola.** Per ogni hero, prima del lancio: 5 secondi di esposizione a 5–10 persone del target, poi 4 domande
  aperte: cosa fa, per chi è, cosa lo rende diverso, qual è il prossimo passo. Aggiungi una quinta domanda di
  gerarchia: "Qual è la prima cosa che hai notato?". Se la risposta non è headline o CTA per la maggioranza, la mappa
  di salienza è sbagliata.
- **Perché funziona.** Lyssna: oltre i 5 s le persone "iniziano ad analizzare il design come farebbe un designer"; 5–10
  partecipanti bastano in genere per vedere i pattern principali; l'esposizione si può portare fino a 20 s. È il
  complemento umano della predizione AI (ND-004): misura comprensione e ricordo, non solo dove cade lo sguardo.
  L'appeal visivo è già fissato a 50 ms (Lindgaard et al. 2006) e la complessità visiva agisce già a 17 ms (Tuch et
  al. 2012), ma per leggere una headline servono secondi (vedi
  [first-impression-aesthetics.md](./first-impression-aesthetics.md)).
- **Come si progetta.** Screenshot del primo viewport alla taglia del dispositivo principale del traffico; niente
  domande guidate; registra le parole esatte delle risposte e confrontale con il one-liner del messaggio.
- **Evidenza.** CONVENZIONE (metodo). La domanda "prima cosa notata" e la soglia di maggioranza sono scelte operative di
  questo studio.
- **Errori comuni.** Test con colleghi o con il cliente; esposizione lunga che trasforma il test in una critica estetica.
- **Rami.** CP, AT.
- **Fonti.** [Lyssna *Five-second testing guide*](https://www.lyssna.com/guides/five-second-testing-guide/);
  Lindgaard et al., *Attention web designers: you have 50 milliseconds…* (2006, doi:10.1080/01449290500330448);
  Tuch et al. 2012 (doi:10.1016/j.ijhcs.2012.06.003). Vedi ATF-014 in [above-the-fold.md](./above-the-fold.md).

### ND-014 · La finestra temporale dell'attenzione: cosa si gioca in 17 ms, 600 ms, 5 s e 10 s

- **Regola.** Progetta la prima schermata per strati temporali: **silhouette** (complessità, prototipicità, colore)
  per i primi 17–500 ms; **ancore** (volto orientato, headline, CTA) per le prime fissazioni entro ~600 ms; **messaggio
  leggibile** in 5 s; **proposta di valore compresa** entro 10 s.
- **Perché funziona.** Tuch et al. 2012: la complessità visiva incide sull'appeal già a 17 ms; Lindgaard et al. 2006:
  giudizio di appeal stabile a 50 ms (r = 0,97 con 500 ms). Friesen & Kingstone 1998: il gaze cueing agisce a 105–600
  ms e svanisce a ~1 s. Predittori di salienza: primi 3–5 s (3M VAS). Lyssna: 5 s per il ricordo del messaggio. Liu,
  White, Dumais 2010 (via NN/g): il rischio di abbandono è massimo nei primi 10 s e si appiattisce dopo ~30 s.
- **Come si progetta.** Niente animazioni d'ingresso che ritardano headline o CTA oltre ~300–500 ms dal primo paint;
  volto e headline renderizzati senza lazy loading; nessun contenuto chiave dentro video che parte dopo secondi.
- **Evidenza.** FORTE per i singoli dati (peer-reviewed e dataset grandi); la sintesi a strati è una CONVENZIONE di
  questo studio.
- **Errori comuni.** Hero con testo che compare lettera per lettera; volto che entra con un fade di 1 s, quando la
  finestra del cueing è già chiusa.
- **Rami.** AT, AF.
- **Fonti.** [Friesen & Kingstone (1998)](https://link.springer.com/article/10.3758/BF03208827); Lindgaard et al. 2006;
  Tuch et al. 2012; [3M VAS](https://vas.3m.com/); [Lyssna](https://www.lyssna.com/guides/five-second-testing-guide/);
  [NN/g *How long do users stay on web pages?*](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/).

### ND-015 · Neuro design come vocabolario, A/B test come verdetto

- **Regola.** Usa i concetti del neuro design (salienza, fluidità di elaborazione, complessità visiva, volti) per
  **generare ipotesi** e ordinarle per priorità; la decisione finale è sempre un A/B test sulla metrica di conversione.
  Per formulare le ipotesi usa un framework esplicito (LIFT: proposta di valore, rilevanza, chiarezza, urgenza, ansia,
  distrazione).
- **Perché funziona.** Darren Bridger, *Neuro Design: Neuromarketing Insights to Boost Engagement and Profitability*
  (Kogan Page, 2017) è il manuale practitioner che sintetizza neuroscienze e design (fluidità, salienza, volti,
  complessità visiva); la sua esistenza è confermata da recensioni peer-reviewed (van den Bos 2017, *Applied Marketing
  Analytics*; Wilson 2018, *International Journal of Market Research*), il contenuto non è stato verificato in questo
  studio. Il LIFT model (WiderFunnel, oggi Conversion.com) è un'euristica d'agenzia per generare ipotesi. Gli strumenti
  predittivi e gli heatmap rispondono a "dove guarda/clicca", non a "converte di più".
- **Come si progetta.** Scheda ipotesi: osservazione (heatmap, predizione AI, test 5 s) → leva neuro/visiva → modifica
  → metrica primaria → durata minima del test. Una leva per test quando il traffico lo consente; se i test cambiano
  più variabili (come il +59,36% MECLABS, VH-018), dichiaralo.
- **Evidenza.** CONVENZIONE (libro practitioner, framework d'agenzia).
- **Errori comuni.** Vendere al cliente "neuroscienza" come garanzia di risultato; cambiare la pagina sulla base di
  una sola heatmap predittiva.
- **Rami.** AT, FD.
- **Fonti.** Bridger, *Neuro Design* (Kogan Page, 2017, ISBN 9780749479992); Wilson 2018 (doi:10.1177/1470785318813748);
  van den Bos 2017 (doi:10.69554/gbgg2979); [Conversion.com *The LIFT model*](https://www.conversion.com/blog/the-lift-model/).
  Bias cognitivi ed estetica in [first-impression-aesthetics.md](./first-impression-aesthetics.md).

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "Gli strumenti AI di attenzione sono accurati al 90–96%" | CLAIM DI VENDOR | È somiglianza (AUC/CC) con mappe di fissazione in visione libera dei primi 3–5 s; non comportamento con compito, non conversione |
| "Le heatmap del mouse mostrano dove guardano gli utenti" | PER LO PIÙ FALSO | Huang 2012: 700 ms di ritardo, 150–233 px di distanza fuori dal clic; Aula: 6% di correlazione verticale |
| "Mouse e sguardo sono fortemente correlati" (Chen 2001) | DEBOLE | Basato su 100 posizioni di 5 soggetti; smentito come regola da Huang 2012 |
| "Una heatmap di qualche decina di utenti basta" | FALSO | CXL: 2.000–3.000 pageview per schermata e dispositivo; NN/g: 39 partecipanti per un heatmap di eyetracking |
| "I volti attirano sempre lo sguardo" | ESAGERATO | Vero in visione libera di scene (Cerf); molto meno su pagine e-commerce con un compito (EyeQuant, 46 soggetti) |
| "Font più grandi = più attenzione" | CONTESTATO | EyeQuant 2014: di solito no, a volte effetto negativo |
| "La parola FREE salta sempre all'occhio" | NON SUPPORTATO | EyeQuant 2014; Unbounce: CTA senza "free" +16,8% in media (correlazionale) |
| "Abbiamo 8 secondi di attenzione, meno di un pesce rosso" | MITO | BBC *More or Less*: dato attribuito a "Statistic Brain", fonte vaga, non a Microsoft |
| "Si decide tutto in 50 ms" | ESAGERATO | In 50 ms si forma l'appeal visivo; il messaggio richiede secondi e la permanenza si decide in 10–30 s |
| "C = 4m + 3v + 2(i−f) − 2a" (MECLABS) | NON VERIFICATO | La pagina del corso MECLABS non ha mostrato contenuto in questa sessione |
