# Popup e overlay

Quando, come e con quale offerta far comparire un overlay: benchmark, trigger, formati, specifiche di design,
regole mobile e Google, frequenza, carrello abbandonato, popup gamificati e opt-in in due passi. Prefisso ID: `PO`.

Legenda forza dell'evidenza: **FORTE** (studi peer-reviewed, replicati o dataset molto grandi) · **PRACTITIONER**
(singolo A/B test, dati di agenzia o vendor) · **CONVENZIONE** (opinione esperta, framework) · **MITO** (smentito).
Rami: vedi [README dello studio](../../README.md).

> I "tassi di conversione" dei vendor hanno definizioni diverse: Wisepops = email raccolte / visualizzazioni;
> Sumo = "ha visto il popup e ha compiuto un'azione"; OptiMonk non dichiara la definizione. Non confrontarli 1:1.

## Dati di base da tenere a mente

| Dato | Valore | Fonte | Forza |
|---|---|---|---|
| Conversione media dei popup | **3,09%**; top 10% **9,28%**; solo 3 su 100 oltre l'11%; massimo visto 50,2% | Sumo 2019 (titolo "2 miliardi", nel testo "1,75 miliardi") | PRACTITIONER |
| Conversione media popup email | **4,82%** (2026); top 10% **57,7%** | Wisepops, 1 mld di visualizzazioni | PRACTITIONER |
| Conversione media (definizione non dichiarata) | **11,09%**; top 10% **42,35%** | OptiMonk 2026 | PRACTITIONER |
| Trigger on-click vs exit-intent | **54,42%** vs **3,94%** (il più basso) | Wisepops 2026 | PRACTITIONER |
| Ritardo migliore | **11–15 s: 6,45%**; 0 s 4,16%; 21–30 s 1,53% | Wisepops 2026 | PRACTITIONER |
| Spin-to-win vs popup tradizionale | **29,99%** vs **4,04%** | Wisepops 2026 | PRACTITIONER |
| Countdown nel popup | **12,84%** vs 4,73% (Wisepops); **14,41%** vs 9,86% (OptiMonk) | Wisepops, OptiMonk | PRACTITIONER |
| Popup carrello abbandonato (exit con articoli nel carrello) | **17,12%** | OptiMonk 2026 | PRACTITIONER |
| Posizione centrale vs angoli in basso | **6,84%** vs 2,65–2,88% | Wisepops 2026 | PRACTITIONER |
| Modal con ritardo: tasso di chiusura | **72%** "No thanks/Close" vs ~0,1% per il controllo nel footer | GoodUI | PRACTITIONER |
| Utenti che dicono di odiare i popup | **82%** (n = 400); secondo motivo "compaiono appena arrivo" | Sondaggio Wisepops | PRACTITIONER |
| Penalizzazione interstitial mobile | da **10 gennaio 2017**, pagine con contenuto non accessibile dalla SERP mobile | Google Search Central 2016 | FORTE (fonte ufficiale) |

---

### PO-001 · Leggere i benchmark: quale numero usare come obiettivo

- **Regola.** Per un popup email passivo, considera **3–5%** come media e **~9%** come soglia del top 10%
  (Sumo, Hello Bar). Usa il 4,82% di Wisepops per i popup di iscrizione email. Non usare l'11,09% di OptiMonk come
  obiettivo: la definizione non è dichiarata.
- **Perché funziona.** I dataset più grandi convergono sulla media bassa: Sumo 3,09% (top 10% 9,28%), Wisepops
  4,82%, Hello Bar "intorno al 3–5%" con top 10% "9% e oltre" e top 1% "oltre il 12–15%".
- **Come si progetta.** Misura sempre visualizzazioni, chiusure, invii e conversioni a valle per variante. Hello
  Bar: un tasso di chiusura **oltre l'80%** indica un popup "troppo aggressivo".
- **Varianti.** Per settore (Wisepops): e-commerce 6,88%, media 3,70%, education 2,40%, B2B 2,01%. Per device:
  mobile 4,98% vs desktop 3,67%. Shopify 6,97% vs non-Shopify 4,73%.
- **Evidenza.** PRACTITIONER: dataset enormi ma definiti dal vendor. I benchmark di Klaviyo, Omnisend e Justuno
  non sono stati trovati (URL in 404): non citarli.
- **Errori comuni.** Confrontare il proprio tasso Wisepops-style con il dato OptiMonk; citare "Sumo ha analizzato
  2 miliardi di popup" (il testo dice 1,75).
- **Rami.** AF, PE.
- **Fonti.** [Sumo *Pop-up Statistics*, Wayback 2019](https://web.archive.org/web/20191219210322/https://sumo.com/stories/pop-up-statistics);
  [Wisepops *Popup statistics 2026*](https://wisepops.com/blog/popup-stats); [OptiMonk *Popup statistics
  2026*](https://www.optimonk.com/popup-statistics/); [Hello Bar *Benchmark popup performance*](https://www.hellobar.com/blog/benchmark-popup-performance/).

### PO-002 · Trigger on-click: il popup che l'utente chiede

- **Regola.** Il formato di default è il **popup aperto da un clic** su una CTA nella pagina (bottone, link,
  immagine del lead magnet, "Scarica il PDF"). Il popup passivo è secondario.
- **Perché funziona.** Il visitatore si è già selezionato: on-click converte il **54,42%** contro il 4,72% del
  popup all'arrivo; nel multi-step on-click 37,34% vs 3,93% on-landing (Wisepops). Hover 13,05%, evento custom
  10,35%, trigger AI 15,98%.
- **Come si progetta.**
  - La CTA che apre il popup dice cosa si riceve ("Ricevi la checklist"); il popup ripete lo stesso titolo per
    continuità.
  - Apertura entro 100 ms dal clic, animazione 180–220 ms (scala da 0,96 + opacità), focus sul primo campo.
  - `role="dialog"`, `aria-modal="true"`, focus trap, Esc chiude, il focus torna al bottone d'origine.
- **Varianti.** Modal vs scroll al form in pagina: GoodUI Evidence #69 indica un "possibile +6,3%" di lead per le
  CTA che aprono un modal immediato rispetto a quelle che scorrono all'àncora (1 test).
- **Evidenza.** PRACTITIONER (dataset vendor + 1 test GoodUI).
- **Errori comuni.** Popup aperto da clic con un titolo diverso dalla CTA; modal senza focus management.
- **Rami.** IP, AF.
- **Fonti.** [Wisepops 2026](https://wisepops.com/blog/popup-stats); [GoodUI Evidence #69](https://goodui.org/blog/evidence-69-anchors-vs-modals/).

### PO-003 · Popup a tempo: 11–15 secondi, mai all'arrivo

- **Regola.** Per un popup passivo su desktop, ritardo **11–15 s** oppure alla **2ª pagina vista**. Mai tra 0 e
  4 s. Oltre i 20 s il tasso crolla.
- **Perché funziona.** Wisepops: 0 s 4,16%, 1–5 s 5,93%, 6–10 s 5,98%, **11–15 s 6,45%**, 16–20 s 2,95%, 21–30 s
  1,53%. Per pagine viste: 1 pagina 7,87%, **2 pagine 9,84%**, 3 pagine 4,74%. Sumo: tra i popup del top 10%
  solo l'8% compare tra 0 e 4 s. Il popup all'arrivo è il primo motivo di fastidio dopo l'odio generico
  (sondaggio Wisepops) e il primo dei 10 anti-pattern di NN/g.
- **Come si progetta.** Imposta il ritardo come frazione del tempo medio sulla pagina: Wisepops suggerisce il
  50–60%. Su mobile vedi PO-011.
- **Varianti.** Nel top 10% delle campagne Wisepops la visualizzazione immediata arriva al 67,49%: funziona quando
  l'offerta è forte e il traffico già caldo (es. campagne con UTM).
- **Esempi reali.** Sumo: offerta di un capitolo gratuito su una pagina prodotto ebook, mostrata dopo 15 s,
  38,4% di conversione.
- **Evidenza.** PRACTITIONER, ma due vendor indipendenti concordano.
- **Errori comuni.** Popup a 0 s su tutto il sito; ritardo uguale per blog e pagine prodotto.
- **Rami.** AF, PE.
- **Fonti.** [Wisepops 2026](https://wisepops.com/blog/popup-stats); [Wisepops *Popup timing*](https://wisepops.com/blog/popup-timing);
  [Sumo 2019](https://web.archive.org/web/20191219210322/https://sumo.com/stories/pop-up-statistics);
  [NN/g *Popups: 10 Problematic Trends*](https://www.nngroup.com/articles/popups/).

### PO-004 · Scroll e fine contenuto

- **Regola.** Trigger a scroll tra **40% e 60%** della pagina per popup generici; per articoli, overlay non modale
  **alla fine del post** con un'offerta legata al contenuto.
- **Perché funziona.** Lo scroll da solo è debole (Wisepops 5,37%), ma è un segnale di interesse. NN/g cita come
  buon esempio l'overlay non modale di MarkManson.net, mostrato quando le persone arrivano in fondo al post, con un
  ebook gratuito. Chartbeat (via Wisepops): il contenuto a circa 1.200 px viene guardato quasi tre volte più a
  lungo della parte alta.
- **Come si progetta.** Slide-in dal basso a destra 360–400 px su desktop o bar in basso su mobile; il trigger
  si arma solo dopo almeno 10 s sulla pagina per escludere chi scorre a vuoto.
- **Esempi reali.** OptinMonster Wholesale Suite: slide-in al 30% di scroll (vedi PO-013).
- **Evidenza.** PRACTITIONER/CONVENZIONE (Hello Bar suggerisce 40–60%).
- **Errori comuni.** Scroll al 10% (equivale a un popup all'arrivo); overlay di fine articolo che copre l'ultimo
  paragrafo.
- **Rami.** AF, PE, RE.
- **Fonti.** [Hello Bar](https://www.hellobar.com/blog/benchmark-popup-performance/); [NN/g *Popups*](https://www.nngroup.com/articles/popups/);
  [Wisepops *Popup timing*](https://wisepops.com/blog/popup-timing).

### PO-005 · Exit-intent: per carrello e checkout, non per la lista

- **Regola.** Usa l'exit-intent **dove c'è qualcosa da perdere**: carrello, checkout, pagina prezzi, con un
  incentivo concreto. Non usarlo come strumento principale per far crescere la lista email.
- **Perché funziona.** Per iscrizioni generiche è il trigger con il tasso più basso (Wisepops 3,94%; multi-step
  in uscita 2,87%; Hello Bar "2–4% è standard"). Con articoli nel carrello e incentivo sale al 17,12% (OptiMonk).
  NN/g (2019): i popup exit-intent "possono offrire una buona esperienza" a chi sta per andarsene.
- **Come si progetta.**
  - Desktop: mouse che esce dal bordo superiore con velocità verso l'alto; armalo dopo 5–10 s.
  - Mobile: scroll verso l'alto rapido o tasto indietro (trigger di OptinMonster: risalita dell'1% della pagina o
    tasto back).
  - Un solo exit per sessione.
- **Esempi reali.** OptinMonster Crossrope: lightbox Yes/No in uscita che ha convertito il 13,71% dei visitatori in
  abbandono e recuperato il 7,65% degli acquirenti in abbandono; lista cresciuta del 900%.
- **Evidenza.** PRACTITIONER. Il vecchio post Wisepops ("i popup in uscita raccolgono il 2% di email in più")
  contraddice i suoi dati 2026: consideralo superato.
- **Errori comuni.** Exit-intent come unico popup del sito; exit su mobile basato su timer travestito.
- **Rami.** RC, AF, SC.
- **Fonti.** [Wisepops 2026](https://wisepops.com/blog/popup-stats); [OptiMonk 2026](https://www.optimonk.com/popup-statistics/);
  [NN/g *Exit-intent can be good UX*](https://www.nngroup.com/articles/exit-intent-good-ux/); [OptinMonster
  Crossrope](https://optinmonster.com/case-study-crossrope-grew-list-900-percent-exit-intent-optins/);
  [Privy *Does exit intent work on mobile*](https://www.privy.com/blog/does-exit-intent-work-on-mobile).

### PO-006 · Overlay del carrello abbandonato

- **Regola.** Sul carrello o sul checkout, all'exit o all'inattività, mostra un overlay con: **miniatura e nome
  degli articoli**, totale, l'incentivo (sconto, spedizione gratuita, regalo) e una CTA "Completa l'ordine" che
  porta al checkout. Campo email solo se la persona non è identificata.
- **Perché funziona.** Il formato cart-abandonment è il più alto della tabella OptiMonk (17,12%). Uno sconto alza
  il tasso (Wisepops: 7,45% con sconto vs 4,60% senza) e un countdown ancora di più (vedi PO-010).
- **Come si progetta.** Modal 480–560 px desktop, bottom sheet su mobile; elenco articoli max 3 righe con
  "+2 altri"; codice applicato automaticamente invece che da copiare; uscita secondaria "Continua a guardare".
- **Varianti.** Salvataggio del carrello via email ("Te lo mandiamo"); inattività di 30–60 s sul checkout come
  trigger alternativo.
- **Evidenza.** PRACTITIONER (vendor, definizione non dichiarata).
- **Errori comuni.** Overlay generico "Iscriviti alla newsletter" sul checkout; codice sconto da ricopiare a mano.
- **Rami.** RC, PR, SC. Vedi [forms-checkout.md](./forms-checkout.md).
- **Fonti.** [OptiMonk 2026](https://www.optimonk.com/popup-statistics/); [Wisepops 2026](https://wisepops.com/blog/popup-stats).

### PO-007 · Formati: modal centrato, slide-in, barra, welcome mat, teaser

- **Regola.** Scegli il formato in base al trigger:
  - **Modal centrato** per on-click e incentivi forti (posizione con il tasso più alto: 6,84%).
  - **Slide-in o barra in alto** per popup passivi a bassa frizione.
  - **Barra in alto o in basso** su mobile all'ingresso (unico formato all'arrivo coerente con Google, PO-011).
  - **Full-screen / welcome mat** solo su clic, exit o 2ª pagina, mai sull'atterraggio mobile organico.
  - **Teaser tab** (linguetta laterale persistente) dopo la chiusura, per riaprire l'offerta su richiesta.
- **Perché funziona.** Wisepops per posizione: centro 6,84%, alto-sinistra 6,80%, alto-destra 6,57%, centro-sinistra
  5,51%, basso-centro 3,41%, basso-destra 2,88%, basso-sinistra 2,65%. Full-screen 14,40% (OptiMonk). GoodUI: un
  modal con ritardo ha avuto il 72% di chiusure contro ~0,1% di un controllo flottante nel footer; gli autori sono
  passati a "un elemento slide posizionato in cima allo schermo".
- **Come si progetta.** Vedi PO-008 per le misure. Barra: 44–56 px di altezza, una riga, CTA a destra, chiusura
  visibile. Teaser: 40–48 px di larghezza, testo verticale breve ("−10%").
- **Esempi reali.** Wisepops: full-screen di benvenuto Nickey Tahoe con ~5 s di ritardo, 25% di CTR. OptinMonster
  welcome mat: un cliente con 2.000 iscrizioni in 9 giorni e il 77% dei visitatori convertiti; altri al 5,75%
  (dopo 10 s) e al 4,76% (dopo 7 s). Ridge e AG1 usano la top bar per l'offerta (vedi [examples/](../examples/README.md)).
- **Evidenza.** PRACTITIONER (dataset vendor e casi di singoli clienti).
- **Errori comuni.** Slide-in in basso a sinistra per un'offerta importante (il tasso più basso); welcome mat su
  pagine di articolo da ricerca organica.
- **Rami.** AT, AF.
- **Fonti.** [Wisepops 2026](https://wisepops.com/blog/popup-stats); [OptiMonk 2026](https://www.optimonk.com/popup-statistics/);
  [GoodUI *A 58,782% more annoying modal*](https://goodui.org/blog/a-58782-more-annoying-modal-popup/);
  [Wisepops *Full-screen popup*](https://wisepops.com/blog/full-screen-popup); [OptinMonster *Welcome mat*](https://optinmonster.com/welcome-mat-popup/).

### PO-008 · Anatomia del popup: misure, titolo, immagine, chiusura

- **Regola.** Desktop: modal **480–640 px** di larghezza, max 85vh di altezza. Mobile: **20–30% dello schermo**
  per i popup passivi (Wisepops), formato tipico da 300×250 a 320×480 px. Ordine: titolo-offerta → una riga di
  dettaglio → campo → CTA → uscita testuale. Pulsante di chiusura **almeno 44×44 px** di area attiva.
- **Perché funziona.** Il titolo con un numero concreto vince: Wisepops scrive che offerte numeriche concise
  ("10% OFF") superano copy conversazionali, e che colori e immagini muovono le metriche solo del 5–12% (affermazioni
  senza fonte primaria). Sull'immagine i dati sono contrastanti: Wisepops +43% (5,71% vs 3,98%), OptiMonk nessuna
  differenza (11,09% vs 11,08%).
- **Come si progetta.**
  - Titolo 28–40 px desktop, 22–28 px mobile, max 8 parole, con il beneficio in cifre.
  - Layout split (immagine 40% + form 60%) solo con immagine del prodotto o del lead magnet; altrimenti tipografico.
  - Campo e CTA alti 48–52 px, CTA a tutta larghezza su mobile; CTA con il risultato ("Voglio il 10%").
  - X in alto a destra, distanziata almeno 12 px dal bordo dello schermo (Wisepops sconsiglia la X a filo bordo);
    contrasto ≥ 3:1 col fondo. Wisepops cita uno studio Honeywell (42–72 px ottimali su mobile) di cui non è stata
    letta la fonte primaria.
  - Overlay di fondo nero al 40–60%; clic fuori chiude solo per i popup passivi (NN/g: le chiusure accidentali
    spesso vanno contro le attese).
  - Link di uscita testuale 14 px sotto la CTA.
- **Varianti.** Popup senza immagine con titolo gigante su fondo pieno nel colore anchor del brand.
- **Evidenza.** PRACTITIONER/CONVENZIONE. Le misure in px non attribuite sono specifiche di progetto.
- **Errori comuni.** X da 16 px grigio chiaro; immagine decorativa che spinge il campo sotto la fold mobile;
  titolo "Iscriviti alla newsletter".
- **Rami.** AT, CP, AF.
- **Fonti.** [Wisepops *Mobile popups best practices*](https://wisepops.com/blog/mobile-popups-best-practices);
  [Wisepops *SEO-friendly popups*](https://wisepops.com/blog/SEO-friendly-popups); [OptiMonk 2026](https://www.optimonk.com/popup-statistics/);
  [NN/g *Accidental Overlay Dismissal*](https://www.nngroup.com/articles/accidental-overlay-dismissal/).

### PO-009 · Campi: un'email al primo passo, segmentazione in un passo separato

- **Regola.** Primo passo: **solo email** (o un clic di scelta, PO-013). Nome, interessi e telefono vanno in
  passi successivi o precedenti, non nello stesso schermo.
- **Perché funziona.** I dati Wisepops sui campi non seguono "meno è meglio": 1 campo 4,87%, 2 campi 3,14%,
  **3 campi 7,86%**, 5 campi 30,37% (il vendor stesso attribuisce il 5 campi a traffico "molto qualificato"). Il
  numero di campi è confuso con offerta e intenzione. Il multi-step converte di più del single-step (5,17% vs 4,62%),
  quindi la segmentazione rende di più come passo separato.
- **Come si progetta.** Campo email con `type="email"`, `autocomplete="email"`, `inputmode="email"`, etichetta
  visibile o floating; errore inline; dopo l'invio, conferma nello stesso popup con il codice o il download.
  Dettagli in [forms-checkout.md](./forms-checkout.md).
- **Evidenza.** PRACTITIONER (dati confusi).
- **Errori comuni.** Nome + cognome + email + telefono al primo schermo; conferma che chiude il popup senza
  consegnare l'offerta.
- **Rami.** AF, IP.
- **Fonti.** [Wisepops 2026](https://wisepops.com/blog/popup-stats).

### PO-010 · Offerta: sconto, contenuto, countdown

- **Regola.** Un popup passivo deve **dare qualcosa** di nominato: sconto in percentuale o importo, contenuto
  gratuito specifico, spedizione gratis, accesso anticipato. Aggiungi un countdown solo se la scadenza è reale.
- **Perché funziona.** Wisepops: sconto 7,45% vs 4,60% senza (+62%); countdown 12,84% vs 4,73% (+171%). OptiMonk:
  newsletter semplice 5,10%, ebook 7,49%, sconto 7,65%; countdown 14,41% vs 9,86%. Quiz 15,2%, feedback 12,62%,
  stagionale 11,88% (OptiMonk).
- **Come si progetta.** Offerta nel titolo, in cifre; countdown 4 cifre mm:ss a 20–24 px tabular nums sopra la CTA,
  legato alla sessione o a una data vera (vedi [urgency-scarcity-ui.md](./urgency-scarcity-ui.md)).
- **Varianti.** B2B: contenuto (template, report, benchmark) invece dello sconto; lead magnet coerente con la pagina
  (Sumo: capitolo gratuito su pagina ebook, 38,4%).
- **Evidenza.** PRACTITIONER.
- **Errori comuni.** "Iscriviti per restare aggiornato"; countdown che si azzera al refresh.
- **Rami.** RE, SC, PR, DP.
- **Fonti.** [Wisepops 2026](https://wisepops.com/blog/popup-stats); [OptiMonk 2026](https://www.optimonk.com/popup-statistics/);
  [Sumo 2019](https://web.archive.org/web/20191219210322/https://sumo.com/stories/pop-up-statistics).

### PO-011 · Mobile e Google: niente overlay all'atterraggio organico

- **Regola.** Sulle pagine mobile che ricevono traffico organico, **all'arrivo** usa solo una barra o un banner
  "ragionevole e facile da chiudere". Popup pieni solo dopo un'interazione: clic, exit, 2ª pagina, scroll
  profondo. Su mobile, ritardo passivo di almeno 30 s o qualche pagina vista (Wisepops).
- **Perché funziona.** Dal 10 gennaio 2017 Google può posizionare peggio le pagine il cui contenuto non è
  facilmente accessibile nella transizione dai risultati mobile. Penalizzati: popup che coprono il contenuto
  appena arrivati o durante la lettura, interstitial standalone da chiudere prima del contenuto, layout in cui
  la parte above the fold sembra un interstitial. Esclusi: interstitial legali (cookie, età), login per contenuti
  non indicizzabili, banner che usano "una quantità ragionevole di spazio". Google lo definisce "uno di centinaia
  di segnali".
- **Come si progetta.**
  - Barra in alto o in basso 48–64 px, o bottom sheet al massimo 30% dell'altezza.
  - Full-screen mobile solo su clic.
  - OptinMonster propone, tra le opzioni compatibili, di mostrare il popup solo dopo l'80% di scroll.
  - Wisepops (senza fonte): un popup nei primi 5 s può alzare il bounce "fino al 50%".
- **Varianti.** Il mobile converte più del desktop nei dati Wisepops (4,98% vs 3,67%; top 10% 59,19% vs
  52,56%); Privy riporta un CTR mobile di ~10% vs ~7,09% desktop (fonte non nominata).
- **Esempi reali.** AG1 mobile: il banner cookie copre metà del primo viewport (vedi [examples/](../examples/README.md)).
- **Evidenza.** FORTE per la regola Google (fonte ufficiale); PRACTITIONER per i numeri vendor.
- **Errori comuni.** Cookie banner + popup email in sequenza all'arrivo; X fuori dallo schermo su 320 px.
  Vedi [mobile.md](./mobile.md).
- **Rami.** AF, AT.
- **Fonti.** [Google Search Central *Helping users easily access content on mobile*](https://developers.google.com/search/blog/2016/08/helping-users-easily-access-content-on);
  [OptinMonster *Google mobile-friendly popup rules*](https://optinmonster.com/the-new-google-mobile-friendly-rules-for-popups/);
  [Wisepops *Mobile popups*](https://wisepops.com/blog/mobile-popups-best-practices); [Privy](https://www.privy.com/blog/does-exit-intent-work-on-mobile).

### PO-012 · Spin-to-win e popup gamificati

- **Regola.** Per e-commerce B2C con margini che reggono uno sconto, il popup passivo più forte è la **ruota**
  (o gratta e vinci, quiz). Ogni spicchio è un premio; le probabilità le decidi tu.
- **Perché funziona.** Wisepops 2026: 29,99% vs 4,04% per il tradizionale; top 10% delle campagne gamificate
  59,18%. OptiMonk: ruota 13,23%, quiz 15,2%. Privy: "ogni giro vince" e la probabilità di vincita è al 100% sotto
  il tuo controllo.
- **Come si progetta.**
  - Ruota 280–360 px desktop, 240–280 px mobile; 6–8 spicchi con etichette brevi ("−10%", "Spedizione gratis").
  - Email richiesta **prima** del giro; animazione 3–4 s con decelerazione (ease-out), con `prefers-reduced-motion`
    mostra subito il risultato.
  - Risultato con codice già applicato e countdown di validità (PO-010).
  - Stile coerente con il brand: niente ruote da casinò su un brand quieto.
- **Varianti.** Quiz a 3 domande che porta a un prodotto + codice; gratta e vinci su mobile (gesto naturale).
- **Evidenza.** PRACTITIONER. Il dato più vecchio di Wisepops ("+30,3%" vs 3,8%) non va mischiato col 2026.
- **Errori comuni.** Ruota con premi tutti uguali; ruota su un sito B2B.
- **Rami.** RE, EM, SC, DP.
- **Fonti.** [Wisepops 2026](https://wisepops.com/blog/popup-stats); [Wisepops *Spin-to-win best practices*](https://wisepops.com/blog/best-practices-for-spin-to-win-popups);
  [Privy *Spin to win*](https://www.privy.com/blog/spintowin); [OptiMonk 2026](https://www.optimonk.com/popup-statistics/).

### PO-013 · Multi-step e opt-in in due passi (Yes/No)

- **Regola.** Primo schermo con **una domanda e due bottoni** ("Vuoi il 10% sul primo ordine?" Sì / No) oppure una
  scelta di interesse; il campo email arriva al secondo schermo.
- **Perché funziona.** Multi-step 5,17% vs single-step 4,62% (Wisepops). Emma Sleep: un passo di selezione
  interessi prima dell'email ha aumentato le iscrizioni del **50%** (2,2 M+ contatti, iscrizione media 5,5%).
  OptinMonster Wholesale Suite: da 2,5% (lightbox standard) a **40,19%** con opt-in in due passi. InternetSuccesGids:
  da 20 a circa 50 iscritti al giorno con Yes/No. Il meccanismo plausibile è l'impegno progressivo (foot-in-the-door).
- **Come si progetta.**
  - Passo 1: titolo-domanda, due bottoni affiancati di pari altezza (48 px), "Sì" pieno, "No" outline o testo.
  - Passo 2: email + CTA, titolo che conferma la scelta ("Ecco il tuo 10%: dove te lo mandiamo?"),
    indicatore "2 di 2" se i passi sono 3+.
  - Transizione orizzontale 200 ms tra i passi senza cambio di altezza del contenitore.
- **Varianti.** Selettore di interessi a chip (Emma Sleep); quiz di 3 domande.
- **Evidenza.** PRACTITIONER (dataset vendor + casi di singoli clienti). La spiegazione "effetto Zeigarnik" usata
  dai vendor è sbagliata (vedi tabella miti).
- **Errori comuni.** Il "No" che chiude con un messaggio di colpa; secondo passo con 4 campi.
- **Rami.** IP, AF, CP.
- **Fonti.** [Wisepops *Multi-step popups*](https://wisepops.com/blog/multistep-popups); [OptinMonster Wholesale
  Suite](https://optinmonster.com/how-wholesale-suite-gains-6500-leads-a-year-using-two-step-optins/);
  [OptinMonster InternetSuccesGids](https://optinmonster.com/internetsuccesgids-increased-subscribers-450-yes-no-optins/).

### PO-014 · Testo del rifiuto: confirmshaming e "Maybe later"

- **Regola.** Il link di rifiuto è testo, 13–14 px, sotto la CTA. Due stili catalogati: neutro ("No, grazie") e
  **confirmshaming** ("No, non mi interessa risparmiare"). Non usare il "Forse più tardi" morbido: ha perso.
- **Perché funziona.** Il confirmshaming compare nei casi vincenti mostrati da OptinMonster (Wholesale Suite "No,
  I'm Not Interested in Profit", Kennedy Blue, Crossrope "I'd Rather Not Exercise"), ma nessun test lo isola. Il
  pattern "Maybe later" di Oli Gardner (GoodUI #57), testato una volta, ha dato **−14,4%** di lead e **−27,8%** di
  iscrizioni.
- **Come si progetta.** Rifiuto sempre visibile senza scroll, contrasto ≥ 4,5:1, area cliccabile 44 px di
  altezza; la X resta comunque presente.
- **Evidenza.** PRACTITIONER (1 test GoodUI); confirmshaming non testato in isolamento.
- **Errori comuni.** Rifiuto in grigio chiaro illeggibile (aumenta le chiusure con la X e i clic fuori).
- **Rami.** CP, DP, AF.
- **Fonti.** [GoodUI #57 *Maybe Later*](https://goodui.org/patterns/57/); [GoodUI, test del Maybe later](https://goodui.org/blog/lets-test-this-a-better-modal-popup-oli-gardners-maybe-later-pattern/);
  [OptinMonster Wholesale Suite](https://optinmonster.com/how-wholesale-suite-gains-6500-leads-a-year-using-two-step-optins/).

### PO-015 · Frequenza e niente popup in sequenza

- **Regola.** Dopo una chiusura, **non mostrare di nuovo per almeno 1 giorno** (2+ giorni su siti molto
  trafficati). Dopo un'iscrizione, mai più quello stesso popup. **Un solo overlay per pagina vista**, mai due in
  fila. Niente popup durante task critici (checkout, form in compilazione) salvo il recupero di PO-006.
- **Perché funziona.** Sumo: il default dei popup migliori è un minimo di un giorno. NN/g elenca tra i 10
  anti-pattern i popup multipli in sequenza, quelli che interrompono task critici e quelli subito dopo il login;
  in un test un partecipante "ha lanciato il telefono" dopo popup consecutivi. *Overlay Overload* (2021): gli
  overlay sovrapposti sono ancora peggio su schermi piccoli.
- **Come si progetta.** Stato in `localStorage` (chiuso il, iscritto sì/no) + cookie lato server per utenti
  loggati; coda di priorità: cookie banner → un solo popup marketing; esclusione dei visitatori arrivati dalla
  newsletter (UTM).
- **Varianti.** Segmentazione per pubblico: solo nuovi visitatori 8,30% vs ritornanti 5,09% vs tutti 4,60%
  (Wisepops). Targeting per URL 5,53% vs 2,40% senza; per UTM 5,84% vs 4,51%; per geo e lingua i dati sono
  negativi (3,48% vs 5,29%; 3,11% vs 4,91%).
- **Evidenza.** PRACTITIONER (Sumo, Wisepops) + CONVENZIONE (NN/g).
- **Errori comuni.** Popup che ricompare a ogni pagina; popup email a chi è già iscritto.
- **Rami.** PE, AF.
- **Fonti.** [Sumo 2019](https://web.archive.org/web/20191219210322/https://sumo.com/stories/pop-up-statistics);
  [NN/g *Popups*](https://www.nngroup.com/articles/popups/); [NN/g *Overlay Overload*](https://www.nngroup.com/articles/overlay-overload/);
  [NN/g *The Overuse of Overlays*](https://www.nngroup.com/articles/overuse-of-overlays/); [Wisepops 2026](https://wisepops.com/blog/popup-stats).

### PO-016 · Inattività come trigger

- **Regola.** Sul checkout e sulle pagine prezzi, l'inattività (nessuno scroll, clic o input per 30–60 s) può
  aprire un overlay di aiuto o recupero: risposta alla domanda più frequente, contatto, incentivo.
- **Perché funziona.** È un segnale di indecisione nello stesso punto in cui l'exit-intent funziona meglio
  (carrello, PO-005). Nelle note non ci sono dati specifici sul trigger di inattività: il "custom event" di
  Wisepops (10,35%) è la categoria più vicina, ma non è la stessa cosa.
- **Come si progetta.** Slide-in non modale 360 px in basso a destra (desktop) o bottom sheet (mobile), con chat o
  FAQ; non blocca il form.
- **Evidenza.** CONVENZIONE (nessun dato verificato).
- **Errori comuni.** Modal bloccante mentre la persona cerca la carta di credito.
- **Rami.** RC, AF.
- **Fonti.** [Wisepops 2026](https://wisepops.com/blog/popup-stats) (categoria custom event).

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "L'exit-intent è il trigger migliore" | FALSO per le iscrizioni generiche | Il più basso nei dati Wisepops 2026 (3,94%); funziona su carrello con incentivo (17,12%, OptiMonk) |
| "Meno campi convertono sempre di più" | CONTRADDETTO nei dati popup | Wisepops: 3 campi 7,86% > 1 campo 4,87%; dato confuso con offerta e intenzione |
| "Le immagini alzano sempre la conversione" | CONTRASTANTE | Wisepops +43% vs OptiMonk 11,09% vs 11,08% |
| "Il 'Maybe later' è un modal più gentile che converte meglio" | PERSO nell'unico test | −14,4% lead, −27,8% iscrizioni (GoodUI #57) |
| "Il due passi funziona per l'effetto Zeigarnik" | ATTRIBUZIONE SBAGLIATA | Zeigarnik riguarda la memoria di compiti interrotti; il principio vicino è impegno/foot-in-the-door |
| "Sumo ha analizzato 2 miliardi di popup" | INCOERENTE | Lo stesso articolo dice 1,75 miliardi nel testo |
| "I popup in uscita raccolgono il 2% in più di email" | SUPERATO | Vecchio post Wisepops, contraddetto dai suoi dati 2026 |
| "Media popup 11%" | NON CONFRONTABILE | OptiMonk non dichiara la definizione; Sumo 3,09%, Wisepops 4,82% |
| "Popup nei primi 5 s = +50% di bounce" | NON VERIFICATO | Affermazione Wisepops senza fonte |
| "X ottimale 42–72 px (Honeywell)" | NON VERIFICATO | Citazione secondaria Wisepops, fonte primaria non letta |
| Benchmark Klaviyo / Omnisend / Justuno | NON TROVATI | Pagine in 404 o vuote al momento della ricerca |
