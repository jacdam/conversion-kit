# Checklist · Conversion design

Checklist operativa per review di pagine (wireframe, mock, build). Ogni voce rimanda all'ID della regola in
[rules/](./rules/). Pensata per essere richiamata dalle skill del workspace (`impeccable critique/audit`, `cro`,
`design-taste-frontend`, `web-design-guidelines`) e nel loop di autocritica visiva (`.github/copilot-instructions.md` §5).

**Come usarla.** Screenshot a 1440×900, **1366×768**, 390×844 e **360×800**, sopra la fold e pagina intera. Segna
ogni voce: ✅ ok · ⚠️ debole · ❌ manca. Le voci in **grassetto** sono bloccanti: una pagina che vende non va in
produzione con un ❌ su queste.

## 0. Prima di guardare il design

- [ ] **Una sola azione primaria definita per la pagina** (call, trial, acquisto, telefonata). → [visual-hierarchy-attention.md](./rules/visual-hierarchy-attention.md)
- [ ] Livello di scrutinio dichiarato (basso / medio / alto) e conseguente lunghezza della pagina. → ATF-007, ATF-012, [page-structures.md](./rules/page-structures.md)
- [ ] Fonte del traffico nota e headline allineata a quella fonte (message match). → ATF-011
- [ ] Prove disponibili raccolte: numeri, recensioni, loghi, casi, garanzie. Niente inventato.

## 1. Above the fold

- [ ] **Headline con risultato concreto leggibile entro Y 300 su mobile e Y 400 su desktop.** → ATF-002, ATF-004
- [ ] **CTA primaria visibile nel primo viewport a 1366×768 e 360×800** (non solo a 1440×900). → ATF-001
- [ ] Headline e CTA nella metà alta del viewport. → ATF-004
- [ ] Sub che dice cosa, per chi, come (1–2 frasi). → ATF-002
- [ ] 2–3 bullet o chip di beneficio/prova. → ATF-002
- [ ] **Almeno un segnale di prova quantitativo ATF** (rating + numero, contatore, loghi). → ATF-008
- [ ] Visual = prodotto, risultato o persona vera; nessuna foto stock generica. → ATF-009
- [ ] Inversione del rischio visibile ATF o accanto alla CTA (garanzia, reso, "senza carta"). → [cta-buttons.md](./rules/cta-buttons.md)
- [ ] Spazio vuoto o decorativo ≤ 25% del viewport. → ATF-003
- [ ] Blocco messaggio allineato a sinistra su desktop (salvo hero a un solo elemento). → ATF-005
- [ ] La sezione successiva sbircia di 40–120 px (nessun falso fondo). → ATF-006
- [ ] Nessun carosello per l'offerta principale. → ATF-010
- [ ] Hero alto `min(100svh, …)`, non `100vh`. → ATF-001
- [ ] Banner cookie che non copre più di 1/4 del viewport mobile.
- [ ] Test dei 5 secondi superato (cosa, per chi, perché diverso, prossimo passo). → ATF-014

## 2. Prima impressione

- [ ] Blur test: emergono al massimo 3 masse (headline, visual, CTA) e la CTA resta una macchia isolata. → FI-001
- [ ] Layout prototipico per la categoria; la distintività sta in tipografia, colore, art direction. → FI-002
- [ ] Complessità bassa o media: 1 colore d'azione, 2 famiglie, 2–3 assi di allineamento. → FI-003
- [ ] Segnali di organizzazione reale: contatti, nomi, volti, nessun refuso. → FI-005
- [ ] Qualità estetica dei form e dei prezzi pari a quella dell'hero. → FI-004

## 3. Gerarchia e attenzione

- [ ] **Il colore d'azione è usato solo per gli elementi cliccabili primari.** → [visual-hierarchy-attention.md](./rules/visual-hierarchy-attention.md), [cta-buttons.md](./rules/cta-buttons.md)
- [ ] Ogni H2 funziona da solo come affermazione (scansione layer-cake); le prime 2 parole portano informazione.
- [ ] Liste che non iniziano tutte con la stessa parola.
- [ ] Offerte e CTA non hanno l'aspetto di un banner pubblicitario (box colorato, testo in immagine, animazione continua, colonna destra).
- [ ] Volti nel hero guardano verso headline o CTA.
- [ ] Testimonianze vicino alla CTA e al prezzo, non solo in fondo.
- [ ] Landing di campagna: navigazione rimossa o ridotta, link d'uscita minimi (attention ratio vicino a 1:1).
- [ ] Spaziatura attorno alla CTA ≥ 24 px su ogni lato (isolamento).

## 4. CTA e bottoni

- [ ] **CTA primaria piena, non ghost.** → cta-buttons.md
- [ ] **Altezza ≥ 48 px (mobile ≥ 48–56 px), target ≥ 44×44 px, 8 px tra target.** → cta-buttons.md, [mobile.md](./rules/mobile.md)
- [ ] Contrasto testo/bottone ≥ 4,5:1; bottone/sfondo ≥ 3:1.
- [ ] Testo del bottone = verbo + risultato, idealmente in prima persona ("Inizia la mia prova").
- [ ] Micro-copy sotto il bottone che toglie l'ansia principale (costo, impegno, tempo); niente parole-stop come "spam".
- [ ] Una sola primaria per schermata; la secondaria ha peso visivo chiaramente minore.
- [ ] CTA ripetuta dopo ogni blocco persuasivo (ogni 1–2 schermate su pagine lunghe).
- [ ] Sticky CTA su mobile per pagine lunghe; su PDP apre un drawer.
- [ ] Stati: hover, focus visibile, pressed, loading, disabled, successo.
- [ ] Animazioni d'attenzione: al massimo una, attivata una volta (inizio del movimento), mai in loop continuo; rispetta `prefers-reduced-motion`.

## 5. Prova sociale e fiducia

- [ ] Rating sempre con numero di recensioni; distribuzione delle stelle cliccabile. → [social-proof-ui.md](./rules/social-proof-ui.md)
- [ ] Testimonianze con foto, nome completo, ruolo/azienda e risultato specifico.
- [ ] Loghi: 4–8, riconoscibili per il target; altrimenti numeri di risultato.
- [ ] Recensioni negative visibili (fascia 4,0–4,7 percepita come più credibile del 5,0).
- [ ] Sigilli di sicurezza dentro o accanto all'area di pagamento, 1–2 al massimo.
- [ ] Garanzia con badge, condizioni in 2–3 righe, vicino al prezzo.
- [ ] Sezione "per chi è / per chi non è" per offerte ad alto scrutinio.
- [ ] FAQ che rispondono alle 6–8 obiezioni reali.

## 6. Urgenza e scarsità

- [ ] Ogni elemento di urgenza ha una scadenza o una quantità specifica (data, ora, numero). → [urgency-scarcity-ui.md](./rules/urgency-scarcity-ui.md)
- [ ] Urgenza e scarsità accanto alla CTA o al prezzo, non isolate in un banner.
- [ ] Top bar con l'offerta coerente con la headline.
- [ ] Varianti DP (timer che si azzerano, contatori di attività simulati) etichettate come tali nel brief, decisione lasciata a chi implementa.

## 7. Prezzi

- [ ] 3 opzioni (o 2 + enterprise); piano consigliato evidenziato con badge, bordo e colore d'azione. → [pricing-tables.md](./rules/pricing-tables.md)
- [ ] Ordine scelto di proposito (alto → basso per ancorare verso il premium).
- [ ] Toggle annuale/mensile con risparmio esplicito; default deciso e testato.
- [ ] Prezzo leggibile in un colpo d'occhio: cifra grande, periodo piccolo, cifre tabulari.
- [ ] Value stack con valori per riga e totale prima del prezzo reale (info product).
- [ ] CTA per ogni piano; garanzia e FAQ subito sotto.
- [ ] Su mobile: piano consigliato per primo o in posizione centrale visibile; nessuna tabella che scorre in orizzontale senza indizio.

## 8. Popup e overlay

- [ ] Trigger scelto per obiettivo (exit intent, ritardo, scroll, clic); frequenza limitata. → [popups-overlays.md](./rules/popups-overlays.md)
- [ ] Su mobile nessun interstitial a tutto schermo all'arrivo da Google (penalità dal 2017).
- [ ] Chiusura evidente (X ≥ 44 px), un solo obiettivo, offerta concreta.
- [ ] Popup a più passi (sì/no prima del form) considerato.

## 9. Form e checkout

- [ ] **Solo i campi necessari; ogni campo in più ha una ragione scritta.** → [forms-checkout.md](./rules/forms-checkout.md)
- [ ] Colonna singola, label sopra il campo, nessun placeholder usato come label.
- [ ] Validazione inline dopo l'uscita dal campo, messaggi d'errore specifici accanto al campo.
- [ ] `type`, `inputmode`, `autocomplete` corretti su ogni campo.
- [ ] Campi obbligatori e facoltativi entrambi marcati.
- [ ] Guest checkout; account offerto dopo l'acquisto.
- [ ] Costo totale (spedizione, tasse) visibile prima del checkout.
- [ ] Pagamenti express in cima al checkout.
- [ ] Multi-step con primo passo facile per form lunghi; progress indicator solo se il percorso sembra breve fin dall'inizio.
- [ ] Nessun CAPTCHA visibile se evitabile.

## 10. Struttura della pagina

- [ ] Sequenza di sezioni corrispondente al tipo di pagina (blueprint). → [blueprints/](./blueprints/README.md)
- [ ] Lunghezza proporzionata a prezzo, ansia e consapevolezza. → page-structures.md
- [ ] Ritmo beneficio → prova → CTA; nessuna sezione senza funzione.
- [ ] Leggibilità semplice (equivalente di quinta-settima elementare; in italiano Gulpease alto).
- [ ] CTA finale ripetuta con un motivo, non solo con il verbo.

## 11. Mobile

- [ ] Ordine ATF mobile: headline → sub → CTA → prova → visual (il visual grande non precede la CTA). → [mobile.md](./rules/mobile.md)
- [ ] Azioni principali nella zona centrale e bassa raggiungibile con il pollice.
- [ ] Sticky bar in basso con CTA (e telefono per lead gen locale), che non copre contenuti critici.
- [ ] Testo ≥ 16 px; campi ≥ 16 px (evita lo zoom automatico iOS).
- [ ] Nessuno scroll orizzontale da 320 px in su.

## 12. Immagini, colore, tipografia

- [ ] Foto di persone vere o prodotto reale; nessun filler decorativo. → [imagery-color-type.md](./rules/imagery-color-type.md)
- [ ] PDP: immagine in scala e immagine in uso; zoom; video breve.
- [ ] Contrasto testo ≥ 4,5:1 (APCA Lc ≥ 75 per il corpo).
- [ ] Corpo ≥ 16–18 px, interlinea 1,4–1,6, righe 45–75 caratteri.
- [ ] Font display solo per titoli; testo in un carattere ad alta leggibilità.

## 13. Motion

- [ ] Durate 100–400 ms per le transizioni d'interfaccia; feedback entro 100 ms. → [motion-microinteractions.md](./rules/motion-microinteractions.md)
- [ ] Un solo momento hero memorabile; niente fade-up su ogni sezione.
- [ ] Niente scroll-jacking; parallax lieve o assente.
- [ ] `prefers-reduced-motion` gestito; animazioni solo su `transform` e `opacity`.

## 14. Velocità e misura

- [ ] LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 su mobile. → [mobile.md](./rules/mobile.md)
- [ ] Immagine hero preload, AVIF/WebP, dimensioni esplicite.
- [ ] Eventi di conversione tracciati (CTA, form, tel:, scroll 25/50/75%).
- [ ] Heatmap con almeno 2.000–3.000 visualizzazioni per variante e dispositivo prima di trarre conclusioni. → [neuro-design.md](./rules/neuro-design.md)
- [ ] Previsione di salienza (Attention Insight, Neurons, EyeQuant…) usata come controllo rapido dell'hero, non come prova.
