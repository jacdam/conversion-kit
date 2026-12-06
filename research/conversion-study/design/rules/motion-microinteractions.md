# Motion e micro-interazioni

Quando il movimento cattura l'attenzione e quando la disperde: durate, easing, soglie di risposta, feedback
delle micro-interazioni, percezione dell'attesa, caroselli, parallax e scroll-jacking, l'unico momento di motion
del hero, riduzione del movimento e prestazioni. Prefisso ID: `MM`.

Legenda forza: **FORTE** · **PRACTITIONER** · **CONVENZIONE** · **MITO** (vedi [above-the-fold.md](./above-the-fold.md)).
Rami: vedi [README dello studio](../../README.md).

## Dati di base da tenere a mente

| Dato | Valore | Fonte | Forza |
|---|---|---|---|
| Soglie di risposta | **0,1 s** istantaneo · **1 s** flusso di pensiero · **10 s** limite dell'attenzione | Nielsen (da Miller 1968, Card et al. 1991) | CONVENZIONE |
| Soglia di Doherty | risposta **< 400 ms** (sostituiva lo standard di 2.000 ms) | Doherty & Thadani, IBM 1982 | PRACTITIONER |
| Durata delle animazioni UI | **100–500 ms**; feedback semplice ~**100 ms**; cambi di schermo **200–300 ms**; a **500 ms** "a real drag" | NN/g *Animation Duration* | CONVENZIONE |
| Token Material 3 | short 50–200 ms · medium 250–400 ms · long 450–600 ms · extra-long 700–1000 ms | material-web `_md-sys-motion.scss` | CONVENZIONE |
| Material 2 | switch **100 ms**; drawer **250** in / **200** out; card **300** espansione / **250** chiusura | Material Design 2 *Speed* | CONVENZIONE |
| Movimento e attenzione | l'**inizio** del movimento cattura l'attenzione; il movimento continuo no | Abrams & Christ 2003 | FORTE |
| Carosello Notre Dame | ~**1%** di clic; **84%** dei clic sulla slide 1 (gen. 2013); **89,1%** su 3,76 M visite (lug. 2013) | Erik Runyon | PRACTITIONER |
| Rotazione automatica Siemens | ogni **5 s**: offerta visibile il **20%** del tempo | NN/g | PRACTITIONER/CONVENZIONE |
| Parallax (N = 86) | unico effetto significativo: **divertimento percepito**; **2** partecipanti con cinetosi | Frederick et al. 2015 | FORTE (n piccolo) |
| Skeleton vs spinner vs vuoto (n = 136) | "caricata in fretta": **59%** / **74%** / **66%**; attesa percepita **2,82** / **2,41** / **2,29** s | Viget | PRACTITIONER |
| Disfunzione vestibolare | **35,4%** degli adulti USA ≥ 40 anni (test di equilibrio di Romberg, n = 5.086) | Agrawal et al. 2009 | FORTE (ma spesso mal applicato) |

---

### MM-001 · Un solo inizio di movimento, poi fermo

- **Regola.** Usa il movimento per attirare l'occhio **una volta**, su un elemento solo (CTA primaria, prezzo che
  cambia, conferma di stato). Nessun loop continuo sugli elementi di conversione.
- **Perché funziona.** Abrams & Christ 2003 (*Psychological Science*): "Motion per se does not automatically attract
  attention… however… the onset of motion does indeed attract attention"; la ricerca di un bersaglio che ha appena
  iniziato a muoversi non dipende dal numero di distrattori. Il movimento continuo viene ignorato o scambiato per
  pubblicità: "Some people purposefully ignore movement… because of the association with unwanted advertisements"
  (NN/g, parallax); un'animazione è uno dei tratti "ad-like" che fanno saltare un'area (NN/g 2018). Benway & Lane 1998:
  un po' di animazione non ha ridotto la banner blindness.
- **Come si progetta.** Trigger: fine dell'animazione di ingresso, inattività di 6–10 s, oppure il raggiungimento di
  una sezione chiave. Una sola esecuzione per sessione (flag in `sessionStorage`). Durata 300–600 ms, ampiezza
  piccola (translate 2–4 px, scala 1,02–1,04). Le soglie di tempo sono specifiche di questo studio.
- **Varianti.** Numero del prezzo che "scatta" al cambio piano mensile/annuale; badge del carrello che pulsa una
  volta all'aggiunta.
- **Evidenza.** FORTE sul meccanismo (laboratorio); l'applicazione alla conversione è inferenza.
- **Errori comuni.** Bottone che "respira" all'infinito; tre elementi animati insieme che si annullano a vicenda.
- **Rami.** AT, FD.
- **Fonti.** Abrams & Christ 2003, *Motion Onset Captures Attention*; NN/g *Parallax Usability*; NN/g *Banner
  blindness: old and new findings*; Benway & Lane 1998.

### MM-002 · CTA animata: nessun dato di conversione, usala come test

- **Regola.** Non dare per scontato che una CTA che vibra o lampeggia converta di più. Se la animi, rispetta MM-001
  (un inizio, poi fermo) e misurala con un A/B test.
- **Perché funziona.** Non esiste in queste note un test primario con metodo pubblicato su "CTA animata = +X%".
  Quello che è dimostrato è più ristretto: l'inizio del movimento attira l'occhio (Abrams & Christ) e l'animazione
  fa sembrare un elemento una pubblicità (NN/g). La CTA deve vincere prima per contrasto e isolamento
  ([imagery-color-type.md](./imagery-color-type.md), IC-011).
- **Come si progetta.** Stati obbligatori prima di qualunque animazione: hover (variazione di lightness 6–8% in
  100–150 ms), focus visibile ≥ 3:1, pressed (scala 0,97–0,98 in 100 ms), loading (spinner dentro il bottone,
  larghezza bloccata), disabled. Nudge opzionale: una leggera traslazione o un riflesso che passa una volta.
- **Evidenza.** Non verificato per la conversione. CONVENZIONE per gli stati.
- **Errori comuni.** Shake continuo stile banner; animare la CTA e anche il badge "offerta" accanto.
- **Rami.** AT, DP.
- **Fonti.** Abrams & Christ 2003; NN/g *Banner blindness*; dettagli sui bottoni in [cta-buttons.md](./cta-buttons.md).

### MM-003 · Durate: 100 ms per il feedback, 200–300 ms per le transizioni, mai oltre ~500 ms

- **Regola.** Feedback diretto (press, toggle, checkbox) **~100 ms**; hover 100–150 ms; toast e cambi di stato della
  CTA ~200 ms; modali e pannelli **250–300 ms** in ingresso e **200 ms** in uscita; animazioni ampie fino a 400 ms;
  ingresso del hero al massimo **600 ms**, una volta.
- **Perché funziona.** NN/g: "Most animations should be in the range of 100–500 ms"; "At 500ms, animations start to
  feel like a real drag"; nella maggior parte dei casi 100–400 ms, "with 400ms being a very slow animation". Le
  entrate durano un po' più delle uscite (popup 300 ms in, 200–250 ms out). Material 2: switch 100 ms, drawer
  250/200 ms, card 300/250 ms; gli elementi piccoli sono rapidi, quelli che attraversano lo schermo sono i più
  lenti. Material 3: short1–4 = 50/100/150/200 ms, medium1–4 = 250/300/350/400 ms, long1–4 = 450/500/550/600 ms.
- **Come si progetta.** Token: `--dur-instant: 100ms`, `--dur-fast: 150ms`, `--dur-base: 200ms`,
  `--dur-enter: 300ms`, `--dur-exit: 200ms`, `--dur-hero: 600ms`. Su mobile, per spostamenti piccoli, resta nella
  metà bassa dell'intervallo.
- **Evidenza.** CONVENZIONE (NN/g, Material).
- **Errori comuni.** 800 ms di fade per ogni sezione; uscite lente quanto le entrate.
- **Rami.** AF.
- **Fonti.** NN/g *Animation Duration*; Material Design 2 *Speed*; material-web tokens v0_192.

### MM-004 · Easing: ease-out in entrata, ease-in in uscita, mai lineare sugli oggetti

- **Regola.** Elementi che entrano: curva decelerata. Elementi che escono: curva accelerata. Lineare solo per
  progressi e rotazioni continue (spinner).
- **Perché funziona.** NN/g: ease-out in entrata ed ease-in in uscita; il lineare sembra innaturale.
- **Come si progetta.** Curve Material 3: standard `cubic-bezier(0.2, 0, 0, 1)`; standard-decelerate
  `(0, 0, 0, 1)`; standard-accelerate `(0.3, 0, 1, 1)`; emphasized-decelerate `(0.05, 0.7, 0.1, 1)` per l'ingresso
  del hero; emphasized-accelerate `(0.3, 0, 0.8, 0.15)`; legacy `(0.4, 0, 0.2, 1)`. Una curva "firma" del marchio
  può sostituire la standard, purché resti decelerata in entrata.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** `ease` di default del browser ovunque; molle con rimbalzo su elementi di testo.
- **Rami.** AF.
- **Fonti.** NN/g *Animation Duration*; material-web `_md-sys-motion.scss`.

### MM-005 · Rispondi entro 400 ms, mostra l'avanzamento oltre 10 s

- **Regola.** Ogni azione dell'utente (clic sulla CTA, invio del form, aggiunta al carrello, cambio di filtro)
  produce un feedback visibile entro **100 ms** e un risultato o uno stato di attesa entro **400 ms**. Attese oltre
  **10 s** hanno un indicatore di percentuale o di passi.
- **Perché funziona.** Nielsen: 0,1 s è percepito come istantaneo, 1 s mantiene il flusso di pensiero, 10 s è il
  limite dell'attenzione. Doherty & Thadani (IBM 1982): "Productivity soars when a computer and its users interact
  at a pace (<400ms)".
- **Come si progetta.** Bottone che passa a pressed in 100 ms e a loading se la risposta supera ~300 ms; UI
  ottimistica per carrello e preferiti; budget di prestazioni per il passo successivo del funnel.
- **Evidenza.** CONVENZIONE (HCI classico) + PRACTITIONER (dati interni IBM).
- **Errori comuni.** Clic senza alcun cambio visivo per 1–2 s (doppio invio); spinner su schermo bianco oltre 10 s.
- **Rami.** AF.
- **Fonti.** NN/g *Response Times: The 3 Important Limits*; Laws of UX *Doherty Threshold*. Form in
  [forms-checkout.md](./forms-checkout.md).

### MM-006 · Micro-interazioni come coppie trigger–feedback

- **Regola.** Ogni micro-interazione ha un trigger (azione o cambio di stato) e un feedback piccolo e contestuale,
  vicino al punto in cui l'utente guarda. Priorità: press dei bottoni, validazione inline dei campi, stato di
  successo dopo l'invio, aggiornamento del carrello.
- **Perché funziona.** NN/g: "Microinteractions are trigger-feedback pairs", con feedback comunicato tramite
  "small, highly contextual (usually visual) changes"; il modello (trigger, regole, feedback, loop e modi) è di Dan
  Saffer, *Microinteractions* (2014).
- **Come si progetta.** Validazione: spunta che compare in 150–200 ms dopo il blur del campo valido, errore senza
  shake prolungato. Successo: il bottone diventa conferma ("Inviato ✓") per 1,5–2 s, poi la pagina di grazie.
  Copia/salva: toast di 200 ms in, visibile 3–4 s.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** Feedback in un'area diversa da quella dell'azione; toast che coprono la CTA successiva.
- **Rami.** AF, IP.
- **Fonti.** NN/g *Microinteractions*; Saffer 2014 (citato da NN/g).

### MM-007 · Aggiunta al carrello: animazione breve contro la cecità al cambiamento

- **Regola.** Quando il carrello cambia, anima il badge (scala o colore, < 400 ms) e, se vuoi, una traiettoria breve
  dall'oggetto al carrello che non attraversa tutto lo schermo.
- **Perché funziona.** NN/g: l'animazione contrasta la change blindness. Su Cuisinart il badge del carrello che si
  aggiorna senza animazione non viene notato e gli utenti "may add the same product to the cart multiple times".
  L'arco a tutto schermo di Seamless è "likely to be annoying with repetition".
- **Come si progetta.** Badge: scala 1 → 1,2 → 1 in 250–300 ms con ease-out; numero che cambia insieme. Su mobile
  aggiungi un mini-pannello o una barra con "Vai al carrello" per 3–4 s. Con reduced motion: solo cambio di colore
  e testo.
- **Evidenza.** CONVENZIONE (osservazione NN/g).
- **Errori comuni.** Nessun segnale oltre al numero; traiettoria di 1 s che si ripete a ogni aggiunta.
- **Rami.** AF, IP.
- **Fonti.** NN/g *The role of animation and motion in UX* (animation for feedback).

### MM-008 · Skeleton, spinner o niente: dipende dall'attesa e dalla fedeltà

- **Regola.** Attese brevi: niente indicatore o un indicatore minimo. Caricamenti di pagina sotto 10 s: skeleton
  **fedele al layout finale** oppure spinner. Oltre 10 s: barra di avanzamento. Mai skeleton fatti solo di header e
  footer.
- **Perché funziona.** NN/g: skeleton per caricamenti di pagina sotto 10 s, spinner per 2–10 s, barra per oltre 10 s;
  lo shimmer è accettabile ma può distrarre. Controprova Viget (n = 136, GIF di durata identica su mobile): lo
  skeleton "performed the worst by all metrics": "caricata in fretta" 59% (skeleton) vs **74%** (spinner) vs 66%
  (vuoto); attesa percepita 2,82 vs 2,41 vs **2,29** s; tempo del compito 10,54 vs 9,49 vs 9,50 s.
- **Come si progetta.** Skeleton con le stesse dimensioni dei blocchi finali (niente salto di layout, CLS < 0,1),
  contrasto basso, shimmer lento (1,2–1,6 s) o assente. Mostra subito il testo reale disponibile e usa lo skeleton
  solo per ciò che manca.
- **Evidenza.** CONVENZIONE (NN/g) contro PRACTITIONER (Viget, n piccolo): "lo skeleton sembra sempre più veloce" è
  non dimostrato.
- **Errori comuni.** Skeleton generico che non somiglia alla pagina; skeleton su contenuti che arrivano in 200 ms.
- **Rami.** AF.
- **Fonti.** NN/g *Skeleton Screens 101*; Viget *A Bone to Pick with Skeleton Screens*.

### MM-009 · Attesa artificiale "sto analizzando…" (labor illusion)

- **Regola.** Nei passaggi in cui il valore percepito dipende dal lavoro svolto (preventivo, quiz, piano
  personalizzato, ricerca di offerte) puoi mostrare un'attesa con i passi del calcolo, anche se la risposta è già
  pronta. Tienila breve e con avanzamento visibile.
- **Perché funziona.** Laws of UX, nella scheda sulla soglia di Doherty: "purposefully adding a delay… can increase
  its perceived value". In queste note non c'è il dato di un esperimento specifico: è una tecnica, non un effetto
  misurato qui.
- **Come si progetta.** 3–5 righe di stato che si spuntano in sequenza ("Confronto 3 piani…", "Calcolo il
  risparmio…"), barra di avanzamento, durata totale 2–4 s, poi il risultato con la CTA. Durate e struttura sono
  specifiche di questo studio. Collegala al quiz-funnel (Noom) in [page-structures.md](./page-structures.md).
- **Evidenza.** CONVENZIONE (Laws of UX). Catalogata come dark pattern quando l'attesa è finta.
- **Errori comuni.** Attesa senza avanzamento; oltre 10 s (supera il limite dell'attenzione, MM-005).
- **Rami.** IP, PR, DP.
- **Fonti.** Laws of UX *Doherty Threshold*; NN/g *Response Times*.

### MM-010 · Il momento di motion del hero: uno, breve, senza far aspettare il testo

- **Regola.** Il hero può avere **un** momento di motion firmato (ingresso della headline, prodotto che si compone,
  screenshot che mostra il risultato), concluso entro **600 ms** dall'avvio. Headline, sub e CTA devono essere
  leggibili subito, senza attendere l'animazione.
- **Perché funziona.** NN/g sulle animazioni allo scroll: il testo che compare solo dopo l'animazione fa aspettare
  ("I hate that it has to load every single section"); "Task-focused users don't want to be wowed". Abrams & Christ:
  l'inizio del movimento cattura l'occhio, quindi il momento va puntato dove vuoi lo sguardo. MOVR (via CXL): l'11%
  degli utenti mobile inizia a scorrere entro 4 s, quindi un hero che si "monta" lentamente viene superato.
- **Come si progetta.** Testo reso lato server e visibile al primo paint; il motion agisce su trasformazioni e
  opacità di elementi già presenti (partenza da opacità 0,6–1, non da 0, per il testo); l'animazione parte dopo il
  caricamento del font display; durata 400–600 ms con easing emphasized-decelerate; nessuna sequenza oltre 3 passi.
- **Varianti.** Screenshot di prodotto con 1 interazione registrata (6–10 s, in loop solo se ha pausa: IC-008);
  numero-prova che conta fino al valore una volta.
- **Evidenza.** CONVENZIONE (NN/g) + FORTE sul meccanismo dell'attenzione. Le soglie sono specifiche di questo studio.
- **Errori comuni.** Headline che appare lettera per lettera in 2 s; hero bloccato finché non carica un canvas 3D.
- **Rami.** AT, EM.
- **Fonti.** NN/g *Scroll-Triggered Text Animations*; Abrams & Christ 2003; CXL *Above the fold* (dati MOVR). Vedi
  ATF-013 in [above-the-fold.md](./above-the-fold.md).

### MM-011 · Caroselli: niente rotazione automatica per l'offerta principale

- **Regola.** Hero statico con un messaggio. Se un carosello serve: massimo 3–4 slide, l'offerta migliore nella
  prima, nessun avanzamento automatico, oppure avanzamento ≥ 5–7 s con pausa all'hover e al focus e un controllo
  pausa visibile.
- **Perché funziona.** Notre Dame (ott. 2012–gen. 2013): ~**1%** dei visitatori clicca una slide, 28.928 clic contro
  315.665 rotazioni manuali, **84%** dei clic sulla posizione 1 e ~4% sulle altre; caroselli statici di altri siti
  1,7–2,3% con il primo slot al 48–62%. NN/g su Siemens: rotazione ogni **5 s**, promo visibile solo il **20%** del
  tempo, l'utente "didn't have time to read it"; la rotazione automatica penalizza accessibilità, utenti con bassa
  alfabetizzazione e utenti internazionali. "People often immediately scroll past these large images".
- **Sfumatura.** L'unico carosello a rotazione automatica di Notre Dame aveva il tasso di clic più alto (8,8%), su
  un sito di notizie con pubblico diverso; anche lì i clic crollano dopo la slide 1 (40%, poi dal 18% all'11%).
- **Come si progetta.** Indicatori di slide ≥ 44 px di area di tocco; frecce visibili; contenuto delle slide ripetuto
  altrove nella pagina; WCAG 2.2.2 per qualunque movimento automatico oltre 5 s.
- **Evidenza.** PRACTITIONER (dati reali, contesto universitario) + CONVENZIONE (NN/g).
- **Errori comuni.** Offerta del Black Friday nella slide 3; slide che cambia mentre l'utente legge.
- **Rami.** AT, AF.
- **Fonti.** Erik Runyon, *Carousel interaction stats* (2013); NN/g *Auto-Forwarding Carousels and Accordions Annoy
  Users*; NN/g *Designing Effective Carousels*. Vedi ATF-010.

### MM-012 · Parallax: solo per pagine di racconto, mai sulle pagine di compito

- **Regola.** Niente parallax su pagine prodotto, checkout, pricing, servizi B2B, finanza, salute. Sulle pagine di
  storytelling o brand, parallax leggero (sfondo che si sposta al massimo del 10–20% della velocità di scroll) e
  disattivato con reduced motion.
- **Perché funziona.** Frederick et al. 2015 (*Journal of Usability Studies*, N = 86): tra usabilità, soddisfazione,
  piacere, divertimento e appeal visivo, solo il **divertimento percepito** è cambiato in modo significativo; **2**
  partecipanti hanno avuto cinetosi e problemi di usabilità rilevanti. NN/g elenca 4 problemi: contenuto difficile
  da controllare e lento (Apple: utenti che "saw almost nothing on the screen"), capogiri, effetti non notati o presi
  per pubblicità, e "just not that impressive to users". Controprova: Mahardika et al. 2018 (N = 40) hanno trovato
  più attrattività su un sito di storytelling e ricerca di oggetti "almost two times faster" in un negozio online con
  parallax.
- **Come si progetta.** Solo `transform` su livelli decorativi; il testo non si muove mai a velocità diversa dallo
  scroll; link interni alle sezioni sulle pagine lunghe.
- **Evidenza.** FORTE-ish (peer-reviewed, campioni piccoli) + CONVENZIONE (NN/g). Le percentuali di velocità sono
  specifiche di questo studio.
- **Errori comuni.** Parallax su testo e CTA; immagini hero che "scivolano" sopra il form.
- **Rami.** AT, EM.
- **Fonti.** Frederick, Mohler, Vorvoreanu & Glotzbach 2015; Mahardika et al. 2018 (*IJASEIT*); NN/g *Parallax
  Usability*.

### MM-013 · Niente scroll-jacking sulle pagine che devono convertire

- **Regola.** Lo scroll resta nativo: nessuna modifica di velocità o direzione, nessuna sezione bloccata finché non
  finisce un'animazione. Se racconti con lo scroll, fallo in un blocco breve, con un effetto visibile per ogni unità
  di scroll, e mai con il corpo del testo che compare in ritardo.
- **Perché funziona.** NN/g: "The majority of our study participants were at least mildly disoriented by
  scrolljacking"; su Crypto.com "All participants who visited it were disoriented"; un utente su Reachdesk: "if I
  were looking at this as a prospect, I would get severely agitated and just move on". Tollerato quando breve e
  funzionale (prima/dopo dell'esplosione della BBC) e con velocità più alte. La combinazione peggiore: cambio di
  velocità o direzione mentre cambia il testo. Animazioni allo scroll lievi (Museum of Science and Industry) passano
  inosservate, e va bene così.
- **Come si progetta.** Animazioni scroll-driven native (CSS `animation-timeline: view()`) o GSAP ScrollTrigger senza
  `pin` lunghi sulle pagine di vendita; pin al massimo di una schermata di scroll; testo già visibile all'ingresso
  nel viewport (soglia di attivazione al 10–20% dal basso).
- **Evidenza.** CONVENZIONE+ (usability qualitativa NN/g).
- **Errori comuni.** Sezioni "a slide" a tutto schermo che bloccano la rotella; fade-up su ogni paragrafo.
- **Rami.** AF, AT.
- **Fonti.** NN/g *Scrolljacking 101*; NN/g *Scroll-Triggered Text Animations*.

### MM-014 · Reduced motion: alternativa progettata, non solo spenta

- **Regola.** Tutto il movimento non essenziale sta dentro `@media (prefers-reduced-motion: no-preference)`. Con
  `reduce` restano cambi di colore, opacità brevi e stati, senza traslazioni, zoom, parallax o autoplay. Qualunque
  cosa si muova da sola per più di 5 s ha un controllo pausa.
- **Perché funziona.** WCAG 2.3.3 (AAA): il movimento attivato dall'interazione deve poter essere disattivato, salvo
  sia essenziale; il parallax è citato come tipicamente non essenziale; le reazioni includono "nausea, migraine
  headaches, and potentially needing bed rest". iOS 7 ha dovuto aggiungere Reduce Motion (NN/g). Frederick 2015: 2 su
  86 con cinetosi da parallax.
- **Il dato del 35%.** Agrawal et al. 2009 (*Archives of Internal Medicine*, NHANES 2001–2004, n = 5.086): il
  **35,4%** degli adulti USA di 40 anni e più (**69 milioni**) mostra disfunzione vestibolare al test di Romberg
  modificato. Misura il fallimento di un test di equilibrio, non la sensibilità alle animazioni sullo schermo, e non
  è un conteggio di diagnosi. Scrivi "circa il 35% degli adulti USA over 40 mostra disfunzione vestibolare a un test
  di equilibrio", mai "il 35% degli utenti sta male con le animazioni". Esiste un erratum pubblicato sull'articolo.
- **Come si progetta.** Un token `--motion-scale` (1 o 0) che moltiplica le distanze; video hero sostituito dal
  poster; contatori che mostrano subito il valore finale; caroselli fermi.
- **Evidenza.** CONVENZIONE (WCAG) + FORTE (Agrawal, nel suo ambito).
- **Errori comuni.** `* { animation: none !important }` che rompe anche spinner e stati; ignorare la preferenza per il
  momento del hero.
- **Rami.** AF.
- **Fonti.** W3C *Understanding SC 2.3.3 Animation from Interactions*; W3C WCAG 2.2.2; Agrawal, Carey, Della Santina,
  Schubert & Minor 2009; NN/g *Parallax Usability*.

### MM-015 · Celebrazioni e "delight" (coriandoli): effetto non verificato

- **Regola.** Riserva le celebrazioni (coriandoli, animazioni di successo elaborate) al momento dopo la
  conversione: acquisto completato, account creato, primo obiettivo raggiunto. Mai prima del pagamento, mai a ogni
  clic.
- **Perché funziona.** In queste note non c'è uno studio che misuri l'effetto dei coriandoli o del "delight" sulla
  conversione o sulla retention. La regola deriva da quanto verificato: il feedback chiaro sullo stato è utile
  (MM-006), le animazioni che si ripetono annoiano (NN/g su Seamless, MM-007).
- **Come si progetta.** Durata ≤ 1,5 s, una volta per evento, non blocca il prossimo passo (CTA visibile subito);
  versione statica con reduced motion. Specifiche di questo studio.
- **Evidenza.** Non verificato.
- **Errori comuni.** Coriandoli sull'aggiunta al carrello; celebrazione che copre il riepilogo dell'ordine.
- **Rami.** PC, EM.
- **Fonti.** NN/g *Microinteractions*; NN/g *Animation for feedback*. Fasi post-conversione in
  [forms-checkout.md](./forms-checkout.md).

### MM-016 · Prestazioni: anima solo trasformazioni e opacità

- **Regola.** Le animazioni toccano solo `transform` e `opacity` (proprietà che il browser compone senza ricalcolare
  layout né ridipingere). Mai animare `width`, `height`, `top`, `left`, `margin`, ombre grandi o `filter: blur` su aree
  ampie. Il motion non deve peggiorare LCP né causare spostamenti di layout.
- **Perché funziona.** Le animazioni lente o a scatti tradiscono le soglie di MM-003 e MM-005; il primo viewport deve
  essere leggibile in fretta (ATF-013, dati MOVR: l'11% scorre entro 4 s). La regola sulle proprietà composite è una
  convenzione tecnica dei motori di rendering, non un dato di questo studio.
- **Come si progetta.** `will-change` solo sull'elemento e solo durante l'animazione; GSAP o WAAPI per sequenze,
  CSS per stati; `IntersectionObserver` o scroll timeline per avviare le animazioni solo nel viewport; niente
  librerie di motion nel bundle critico del hero; espansioni con `grid-template-rows` o `transform: scale` + contenuto
  già misurato. Verifica con la traccia delle prestazioni: nessun long task > 50 ms durante l'ingresso del hero.
- **Evidenza.** CONVENZIONE (pratica di rendering dei browser).
- **Errori comuni.** Sfondo con `backdrop-filter` animato a tutta pagina; animare `box-shadow` sull'hover di 30 card.
- **Rami.** AF.
- **Fonti.** web.dev Core Web Vitals (vedi [mobile.md](./mobile.md)); dati MOVR via CXL *Above the fold*.

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "Il movimento attira sempre l'attenzione" | ESAGERATO | Lo fa l'inizio del movimento; il movimento continuo no, e sembra pubblicità (Abrams & Christ 2003; NN/g) |
| "Una CTA animata aumenta la conversione del X%" | NON VERIFICATO | Nessun test primario con metodo trovato |
| "Gli skeleton screen sembrano sempre più veloci" | NON DIMOSTRATO | Viget (n = 136): skeleton percepito come il più lento; la guida NN/g è una convenzione |
| "Il 35% degli utenti soffre di disturbi vestibolari" | MAL APPLICATO | Agrawal 2009: 35,4% degli adulti USA ≥ 40 anni fallisce un test di equilibrio |
| "La rotazione automatica è sempre peggiore" | SFUMATO | A Notre Dame l'unico carosello automatico (news) aveva più clic; per l'offerta primaria resta da evitare (NN/g, Siemens) |
| "Il parallax migliora l'esperienza" | DEBOLE | Frederick 2015: cresce solo il divertimento percepito, 2 casi di cinetosi su 86 |
| "I coriandoli aumentano conversione o retention" | NON VERIFICATO | Nessuna fonte nelle note |
| "Attesa artificiale = più valore percepito" | NON MISURATO QUI | Citato da Laws of UX senza dato sperimentale nelle note |
