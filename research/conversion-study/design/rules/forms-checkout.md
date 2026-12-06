# Form e checkout

Quanti campi chiedere, quali tagliare, come etichettarli e validarli, come spezzare un form lungo, cosa mettere
accanto al pagamento e come scegliere tra form, embed di prenotazione e form nell'hero. Vale per lead form,
registrazioni e checkout e-commerce. Prefisso ID: `FC`.

Legenda forza dell'evidenza: **FORTE** (studi peer-reviewed, replicati o dataset molto grandi) · **PRACTITIONER**
(singolo A/B test, dati di agenzia o vendor) · **CONVENZIONE** (opinione esperta, framework) · **MITO** (smentito).
Rami: vedi [README dello studio](../../README.md).

## Dati di base da tenere a mente

| Dato | Valore | Fonte | Forza |
|---|---|---|---|
| Abbandono medio del carrello | **70,22%** (range 55–84%), media non pesata di **50 studi** 2006–2025 | Baymard, *Cart abandonment rate* | FORTE (meta-aggregazione) |
| Prima causa di abbandono (escluso "stavo solo guardando", 42%) | **costi extra troppo alti 40%**; consegna lenta 20%; sfiducia sulla carta 19%; account obbligatorio 18%; checkout lungo 17% | Baymard, survey USA | FORTE (motivi dichiarati) |
| Campi nel checkout medio | **11,3** (2024); ne bastano **8** | Baymard, benchmark | FORTE |
| Passi nel checkout medio | **5,1**; l'usabilità cala dopo **8+** passi; il numero di campi pesa più del numero di passi | Baymard | FORTE (qualitativo) |
| Una colonna vs più colonne | **102,3 s vs 117,8 s** (−13%), p = 0,004, n = 702 | Speero/CXL 2016 | FORTE-medio (misura il tempo) |
| Form che seguono le linee guida | **78%** invii senza errori al primo colpo vs **42%** | Seckler et al., CHI 2014, via NN/g | FORTE |
| Validazione inline (on blur) vs controllo | **+22%** successo, **−22%** errori, **−42%** tempo, +31% soddisfazione | Wroblewski/Etre 2009, n = 22 | PRACTITIONER |
| Label sopra il campo | saccade label→campo **50 ms** vs ~**500 ms** label a sinistra | Penzo 2006, eye-tracking | PRACTITIONER |
| Progress bar lenta-poi-veloce | abbandono **21,8%** vs **12,7%** senza barra | Conrad et al. 2010, n = 3.179 | FORTE |
| Telefono | **14%** non lo darebbe mai; **39%** dei siti lo chiede senza spiegare | Baymard, n = 1.026 | FORTE |
| CAPTCHA immagine | ~**9,8 s** per risolverlo; accordo tra 3 umani solo **71%** | Bursztein et al., IEEE S&P 2010 | FORTE |
| Form analizzati da Zuko | **73,8%** delle sessioni da mobile | Zuko benchmark, 93 M view | PRACTITIONER |

---

### FC-001 · Il budget dei campi: 8 nel checkout, 3–5 nel lead form a passo unico

- **Regola.** Checkout: massimo **8 campi visibili** per un nuovo cliente (spedizione + pagamento). Lead form a passo
  unico: 3–5 campi, nessuna textarea obbligatoria, nessuna select se si può evitare. Se servono più dati, usa il
  multi-step (FC-009), non un form più lungo.
- **Perché funziona.** Baymard: il checkout medio ha 11,3 campi, "most sites need only 8"; per gli elementi di form
  mostrati di default la media USA è 23,48 (14,88 contando solo i campi) contro 12–14 (7–8 campi) di un flusso
  ideale, quindi c'è spazio per tagliare il 20–60%. Il 17% abbandona per checkout troppo lungo o complicato.
  HubSpot (Zarrella, 40.000+ landing page) avverte però che il calo per campo in più è "not as steep as I expected":
  le **textarea** hanno "a powerful depressing effect", più **select** si associano a conversioni più basse, i campi
  di testo a riga singola costano poco. Conta il **tipo** di campo e l'attrito percepito più del conteggio.
- **Come si progetta.**
  - Per ogni campo scrivi chi usa il dato e quando. Nessun utilizzo prima della consegna/prima chiamata = via, o
    spostalo dopo la conversione (pagina di grazie, onboarding).
  - Un campo di testo semplice al posto di una select quando le opzioni sono > 7 o il valore è noto all'utente
    (anno, provincia con autocomplete).
  - Textarea solo facoltativa, con 2–3 righe visibili e un esempio sotto ("Es. sito per uno studio dentistico a Bari").
- **Varianti.** Lead B2B ad alto valore: più campi qualificanti sono accettabili se distribuiti in passi (FC-009).
  Registrazione SaaS: email + password, o SSO (Calendly mette due bottoni SSO come CTA dell'hero, vedi FC-020).
- **Esempi reali.** ClickFunnels: un solo campo email + bottone nel primo viewport, anche su mobile (email a Y 359,
  bottone a Y 403 su 390×844). Noom: il primo passo è una sola domanda con "Continue" 340×60.
- **Evidenza.** FORTE (Baymard, benchmark + test qualitativi) sul checkout; PRACTITIONER (HubSpot, correlazionale)
  sul rapporto campi/conversione nei lead form.
- **Errori comuni.** Citare "Imagescape 11 → 4 campi = +120%": la fonte primaria non esiste online, gira solo via
  un'infografica QuickSprout ripresa da Unbounce. Togliere campi a caso invece di togliere quelli che confondono.
- **Rami.** AF, IP.
- **Fonti.** Baymard *Checkout flow average form fields*; Baymard *Cart abandonment rate*; HubSpot/Dan Zarrella
  *Which types of form fields lower landing page conversions*; Unbounce *How to optimize contact forms*.

### FC-002 · Cinque campi da tagliare o nascondere sempre

- **Regola.** Nel checkout: (1) un solo campo **"Nome e cognome"**; (2) **"Indirizzo riga 2"** dietro un link
  ("+ Aggiungi scala, interno, c/o"); (3) **codice sconto** dietro un link (FC-015); (4) **fatturazione = spedizione**
  di default, con i campi di fatturazione nascosti, non precompilati; (5) **creazione account** spostata alla
  conferma d'ordine (1–2 campi password). Elimina il campo **"Azienda"** dove non serve.
- **Perché funziona.** Baymard: il **42%** dei partecipanti ha scritto nome e cognome nel campo "Nome" almeno una
  volta; con un campo unico solo il **4%** ha esitato (l'**89%** dei siti ha più campi per il nome). Il **30%** si è
  fermato davanti all'"Address Line 2" (lo mostra il **75%** dei siti). Il **24%** dei siti mostra sia spedizione sia
  fatturazione; l'**84%** non rimanda la creazione dell'account. Expedia (Joe Megibow): un campo facoltativo
  "Company" sotto il nome veniva riempito con il nome della **banca**, poi con l'indirizzo della banca, e le carte
  fallivano la verifica dell'indirizzo; eliminato il campo, "overnight there was a step function", **$12 M di
  profitto l'anno**.
- **Come si progetta.**
  - Link "riga 2" in testo 14–15 px subito sotto l'indirizzo, area di tap ≥ 44 px di altezza.
  - Checkbox "L'indirizzo di fatturazione è lo stesso" **già spuntata**; togliendo la spunta il blocco si espande
    sotto, non in una nuova pagina.
  - All'inizio del checkout una riga: "Potrai creare un account alla fine, con un clic".
- **Varianti.** Siti di regali e B2B: fatturazione separata visibile (eccezione indicata da Baymard). Italia B2B:
  P. IVA / codice SDI solo se l'utente sceglie "Fattura aziendale" (toggle).
- **Esempi reali.** Etsy: campo unico "Full name" (esempio positivo Baymard); Lowe's e Zalando.de: fatturazione
  nascosta di default.
- **Evidenza.** FORTE (Baymard, test su larga scala + benchmark). Expedia: PRACTITIONER (aneddoto aziendale riportato
  da ZDNet, nessun dato di test pubblicato).
- **Errori comuni.** Leggere Expedia come "meno campi = più vendite": il meccanismo era **un campo ambiguo che faceva
  fallire il pagamento**. Megibow aggiunge: "We have found 50 or 60 of these kinds of things."
- **Rami.** AF.
- **Fonti.** Baymard *Checkout flow average form fields*; Baymard *Delayed account creation*; ZDNet *Expedia on how
  one extra data field can cost $12m*.

### FC-003 · Una colonna, con una sola eccezione

- **Regola.** Un campo per riga, in una colonna larga 320–480 px su desktop e a tutta larghezza su mobile.
  Unica eccezione: campi brevi e logicamente legati sulla stessa riga (CAP + Città + Provincia; Scadenza + CVC).
- **Perché funziona.** Speero/CXL 2016 (702 partecipanti desktop, 356 vs 346): una colonna completata in **102,3 s**
  contro **117,8 s**, 15,5 s più veloce (**13%**), p = 0,00412. Baymard trova ancora layout multi-colonna estesi nel
  **16%** dei checkout. Lo studio misura il tempo, non la conversione.
- **Come si progetta.** Larghezza del campo proporzionale alla risposta attesa (CAP 6–8 caratteri, CVC 4–5); ordine
  di tab dall'alto in basso senza salti; colonna laterale solo per il riepilogo ordine (FC-014), mai per altri campi.
- **Errori comuni.** Nome e cognome affiancati (vedi FC-002); due colonne di campi per "far stare tutto ATF".
- **Evidenza.** FORTE-medio (un grande studio randomizzato) + CONVENZIONE (NN/g).
- **Rami.** AF, AT.
- **Fonti.** Speero/CXL *Form field usability: single vs multi-column*; NN/g *Website forms usability: top 10
  recommendations*.

### FC-004 · Label sopra il campo, sempre visibile; niente placeholder al posto della label

- **Regola.** Label **sopra** il campo, peso regolare, 14–16 px, distanza 4–8 px dal campo. Il placeholder non
  sostituisce mai la label; se lo usi, solo per un esempio di formato, e mai in campi dove l'esempio può sembrare un
  valore già inserito.
- **Perché funziona.** Penzo (UXmatters 2006, eye-tracking): con label sopra il passaggio label→campo richiede
  **50 ms** e "a single eye movement"; con label a sinistra allineate a sinistra ~**500 ms**; a destra 170–240 ms.
  Label in **grassetto** sopra: da 50 a **80 ms**, senza vantaggi. Baymard mobile (18 siti, >1.000 campi compilati):
  label sopra, perché le label a sinistra troncavano email e numeri di carta e gli utenti cancellavano e
  riscrivevano. NN/g elenca 7 danni del placeholder-come-label: carica la memoria a breve termine, impedisce di
  rivedere le risposte e correggere gli errori, il campo pieno viene saltato ("users' eyes are drawn to empty
  fields") o scambiato per precompilato.
- **Come si progetta.**
  - Label 14–16 px regular, colore testo pieno (contrasto ≥ 4,5:1); campo alto 48–56 px, bordo ≥ 3:1 sul fondo.
  - Floating label solo se la label resta leggibile (≥ 12 px) quando sale e il campo ha un'altezza che lo permette.
  - Testo di aiuto sotto il campo (13–14 px), collegato con `aria-describedby`.
- **Varianti.** Label a sinistra solo quando vuoi **rallentare** su dati poco familiari (Wroblewski) e mai su
  mobile. Landscape mobile: la tastiera lascia il 33% (iPhone 4S) o il 18% (Galaxy S Plus) dello schermo, quindi
  label a sinistra possono servire (Baymard).
- **Evidenza.** PRACTITIONER (Penzo, piccolo studio) + FORTE qualitativo (Baymard mobile) + CONVENZIONE (NN/g).
- **Errori comuni.** Form "minimal" con solo placeholder grigio chiaro; label bold e maiuscole spaziate.
- **Rami.** AF, AT.
- **Fonti.** UXmatters, Penzo *Label placement in forms*; LukeW *Top, right or left aligned form labels*; Baymard
  *Mobile form usability: label position*; NN/g *Placeholders in form fields are harmful*.

### FC-005 · Segna sia gli obbligatori sia i facoltativi

- **Regola.** Asterisco sugli obbligatori **e** "(facoltativo)" scritto per esteso sui facoltativi, accanto alla
  label. Niente frase unica "Tutti i campi sono obbligatori" in testa al form.
- **Perché funziona.** Baymard: solo il **14%** dei siti segnava entrambi nel 2021 (9% nel 2012), il **98%** ha almeno
  un campo facoltativo e l'avviso a livello di pagina viene ignorato. Cabela's: il **66%** degli utenti si è fermato
  del tutto davanti a un blocco di campi promozionali facoltativi nel pagamento; alcuni non hanno trovato i campi
  della carta sotto e hanno abbandonato.
- **Come si progetta.** "(facoltativo)" in 14 px, colore secondario ma ≥ 4,5:1; asterisco con `aria-hidden` più
  `required` sul campo; i facoltativi raggruppati in fondo o dietro un link.
- **Varianti.** Form corti di contatto e iscrizione risentono molto meno del problema (Baymard).
- **Evidenza.** FORTE (qualitativo).
- **Rami.** AF.
- **Fonti.** Baymard *Required and optional form fields*.

### FC-006 · Validazione inline all'uscita dal campo, mai mentre si scrive

- **Regola.** Valida **on blur** (quando l'utente lascia il campo). Togli l'errore **appena** il valore diventa valido,
  anche mentre scrive. Spunta positiva solo sui campi difficili: password, username, email, numero di carta
  (controllo Luhn), IBAN, P. IVA.
- **Perché funziona.** Wroblewski/Etre 2009 (22 utenti, 6 varianti, eye-tracking): **+22%** successo, **−22%** errori,
  **+31%** soddisfazione, **−42%** tempo, **−47%** fissazioni. Sui campi facili (nome, email, CAP) solo il **30–50%**
  vedeva i messaggi, sui difficili l'**80–100%**; la spunta verde sul nome confondeva ("non voleva dire 'corretto'").
  Baymard: il **31–32%** dei siti non ha validazione inline; Etsy mostrava l'errore già al focus, Hayneedle diceva
  "Please Enter Your Full Phone Number" dal primo carattere. Wayfair con il controllo Luhn inline intercetta le
  cifre invertite prima dell'invio.
- **Come si progetta.**
  - Stati del campo: default · focus (bordo 2 px colore d'azione) · valido (icona spunta 16 px a destra, solo campi
    difficili) · errore (bordo e icona rossi + testo sotto) · disabilitato.
  - Mai il solo colore: icona + testo; contrasto ≥ 3:1 per bordi e icone.
  - Bottone di invio sempre attivo; al clic, scroll al primo errore e focus su quel campo.
  - Password: requisiti visibili come checklist che si spunta in tempo reale (unico caso in cui il feedback durante
    la digitazione aiuta).
- **Evidenza.** PRACTITIONER→FORTE (studio controllato piccolo, coerente con test Baymard su larga scala).
- **Errori comuni.** Errore rosso al focus o al primo tasto ("yelling at me"); bottone disabilitato finché il form
  non è valido, che nasconde il motivo del blocco.
- **Rami.** AF.
- **Fonti.** A List Apart, Wroblewski *Inline validation in web forms*; Baymard *Inline form validation*.

### FC-007 · Messaggi di errore: dove, cosa dire, cosa conservare

- **Regola.** Errore sotto il campo, in linguaggio umano, che dice **cosa fare** ("Manca il numero civico"), mai
  solo cosa è sbagliato ("Formato non valido"). Dopo un errore il form conserva tutto ciò che è già stato scritto,
  password esclusa.
- **Perché funziona.** Seckler et al. (CHI 2014, Google Research): form che rispettano le linee guida di usabilità
  hanno il **78%** di invii senza errori al primo tentativo contro il **42%**, e tempi significativamente più bassi.
  Baymard: rimuovere l'errore appena il campo è corretto è una delle tre regole della validazione inline.
- **Come si progetta.**
  - Testo errore 14 px, icona 16 px, `role="alert"` o `aria-live="polite"`; riepilogo in cima solo se gli errori
    sono ≥ 3, con link a ciascun campo.
  - Accetta ogni formato e normalizza tu: spazi nel numero di carta, +39 o 0039 nel telefono, CAP con spazi
    (NN/g, *mobile input checklist*).
  - Errore di pagamento (carta rifiutata, 10% delle cause di abbandono Baymard): messaggio con alternativa
    immediata ("Prova con PayPal o un'altra carta") e i dati di spedizione intatti.
- **Errori comuni.** Reset del form dopo l'errore; codici tecnici ("Error 402"); un solo messaggio generico in
  cima alla pagina.
- **Evidenza.** FORTE (Seckler) + CONVENZIONE (NN/g).
- **Rami.** AF, RC.
- **Fonti.** NN/g *Website forms usability: top 10 recommendations* (Seckler et al. 2014); NN/g *Mobile input
  checklist*; Baymard *Inline form validation*; Baymard *Cart abandonment rate*.

### FC-008 · Tipo di input, autocomplete e autofill: fai scrivere il browser

- **Regola.** Ogni campo ha il `type`, l'`inputmode` e l'attributo `autocomplete` corretti, così il browser
  compila nome, email, telefono, indirizzo e carta con un tap. Niente autocorrezione su nomi, indirizzi ed email.
- **Perché funziona.** Zuko (739 form, 93 M di visualizzazioni): "autofill usage generally correlates with higher
  successful completion rates" (eccetto i form di onboarding). NN/g (*mobile input checklist*, 14 punti): tastiera
  giusta, autocomplete, niente autocorrezione su nomi/indirizzi/email, accettare qualsiasi formato e formattare
  automaticamente telefono e carta.
- **Come si progetta.**
  - `autocomplete`: `name`, `email`, `tel`, `street-address` o `address-line1`, `postal-code`, `address-level2`
    (città), `cc-name`, `cc-number`, `cc-exp`, `cc-csc`, `one-time-code` per gli OTP.
  - `type="email"`, `type="tel"`; `inputmode="numeric"` per CAP, carta e CVC (non `type="number"`, che aggiunge
    frecce e toglie gli zeri iniziali).
  - `autocapitalize="words"` su nome e città, `autocorrect="off"` e `spellcheck="false"` su email e nomi.
  - Tastiere per tipo di dato: dettagli in [mobile.md](./mobile.md) (MO-012).
- **Evidenza.** PRACTITIONER (Zuko, correlazione su dataset grande ma sbilanciato verso finanza e gambling) +
  CONVENZIONE (NN/g).
- **Errori comuni.** `autocomplete="off"` sull'intero form "per sicurezza"; nomi di campo inventati (`fld_17`) che
  il browser non riconosce; campi divisi (giorno/mese/anno, carta in 4 blocchi) che rompono l'autofill.
- **Rami.** AF.
- **Fonti.** Zuko *Benchmarking: about the data*; NN/g *Mobile input checklist*.

### FC-009 · Multi-step: primo passo facile, dati sensibili per ultimi

- **Regola.** Oltre 4–5 campi, spezza in passi da 1–3 domande. Il **primo passo** è una domanda facile, a scelta, con
  un beneficio nella formulazione ("Che obiettivo hai?", "Che tipo di progetto?"), spesso a card illustrate.
  **Email e telefono per ultimi**, quando l'utente ha già investito.
- **Perché funziona.** Venture Harbour (Marcus Taylor): form di consulenza da **0,96% a 8,1%** di lead dopo il passaggio
  a multi-step; un sito di lead finanziari B2C da **11% a 46%**; WhatIsMyComfortZone.com al **53%** di conversione
  "despite asking a lot of questions" (email, nome, telefono, stipendio). Il meccanismo è il piede nella porta:
  piccolo impegno iniziale, poi coerenza e costo già sostenuto. HubSpot conferma che a pesare è il tipo di campo
  più del numero (FC-001).
- **Come si progetta.**
  - Passo 1 nel primo viewport (spesso nell'hero, FC-020): 3–6 card a scelta singola, 2 colonne su mobile, tap
  target ≥ 64 px di altezza, avanzamento automatico al tap (niente "Avanti" per le scelte singole).
  - Passi successivi: titolo-domanda 20–28 px, 1–3 campi, bottone "Avanti" a tutta larghezza su mobile, link
  "Indietro" testuale.
  - Ultimo passo: "Dove ti mandiamo il preventivo?" + email/telefono + riga di rassicurazione sotto il bottone.
  - Salva le risposte a ogni passo (anche parziali) per il recupero.
- **Varianti.** Quiz funnel (Noom: zero navigazione, una domanda per schermata, "Continue" 340×60 a Y 456 su mobile);
  configuratori di prezzo; lead form B2B a 3 passi (servizio → budget/tempi → contatto).
- **Evidenza.** PRACTITIONER (siti dell'autore, prima/dopo non sempre controllati; l'autore vende uno strumento di
  form multi-step, Leadformly). Direzione coerente con la letteratura sul foot-in-the-door.
- **Errori comuni.** Primo passo = "Inserisci la tua email"; passi con un solo campo di testo che allungano senza
  dare il senso di avanzare.
- **Rami.** IP, AF, PE.
- **Fonti.** Venture Harbour *Multi-step lead forms get 300% more conversions*; HubSpot/Zarrella.

### FC-010 · Indicatore di progresso: solo se parte veloce o se i passi sono pochi

- **Regola.** Mostra il progresso solo se (a) i passi sono **≤ 3–4** e li indichi come "Passo 1 di 3", oppure (b) la
  barra **parte veloce** (i primi passi valgono di più). Mai una barra che avanza lentamente all'inizio.
- **Perché funziona.** Conrad et al. 2010 (3.179 rispondenti): abbandono **12,7%** senza indicatore, **14,4%** con
  avanzamento costante, **21,8%** con lento-poi-veloce (p < .001), **11,3%** con veloce-poi-lento. Villar, Callegaro,
  Yang 2013 (meta-analisi di **32 esperimenti** randomizzati): l'indicatore costante "does not significantly help",
  il veloce-poi-lento riduce gli abbandoni, il lento-poi-veloce li aumenta; con un piccolo incentivo la barra
  costante li **aumentava**.
- **Come si progetta.**
  - Barra front-loaded: il primo passo completato vale 25–33% (conta anche "scelta del servizio" o "account creato").
  - Barra sottile (4–6 px) in cima al form, colore d'azione, transizione 300–400 ms.
  - Checkout: step indicator testuale (Spedizione · Pagamento · Conferma) con il passo attuale in grassetto; i passi
    sono 3, non 6.
- **Varianti.** Tecnica DP: barra che parte già al 20–30% prima di qualsiasi risposta (effetto progresso dotato).
- **Evidenza.** FORTE (peer-reviewed + meta-analisi; contesto survey online, trasferibile ai form lunghi).
- **Errori comuni.** "Passo 1 di 9"; percentuale lineare su un form da 20 domande.
- **Rami.** IP, DP.
- **Fonti.** Conrad, Couper, Tourangeau, Peytchev, *The impact of progress indicators on task completion*
  (Interacting with Computers 2010); Villar, Callegaro, Yang, *Where am I? A meta-analysis of experiments on the
  effects of progress indicators for web surveys* (SSCR 2013).

### FC-011 · Il bottone del form dice cosa si riceve

- **Regola.** Etichetta del submit = verbo di ricezione + oggetto specifico, 2–5 parole ("Ricevi il preventivo",
  "Prenota la chiamata gratuita", "Inizia la mia prova di 30 giorni"). Mai "Invia", "Submit", "Registrati" se il
  passo successivo non è una registrazione. Sotto: una riga di rassicurazione formulata come garanzia positiva.
- **Perché funziona.** ContentVerve (Aagaard): "Order information and prices" → "Get information and prices"
  **+14,79%**, **+38,26%** sul sito gemello danese; "Start **your**" → "Start **my** free 30 day trial" **+90%** di CTR
  verso la pagina di pagamento (micro-conversione, n non dichiarato). Jared Spool, *$300 Million Button*: "Register"
  sostituito da "Continue" + "You do not need to create an account to make purchases" → acquirenti **+45%**
  (aneddoto, retailer anonimo). Micro-copy: "100% privacy – we will never spam you" **−18,70%**; "We guarantee 100%
  privacy. Your information will not be shared" **+19,47%** (BettingExpert, ~300 conversioni per test, 96%).
- **Come si progetta.**
  - Bottone alto 48–56 px, a tutta larghezza del form, pieno nel colore d'azione (vedi
    [cta-buttons.md](./cta-buttons.md)).
  - Stato di invio: spinner nel bottone + testo "Invio…" e blocco del doppio invio; conferma entro 100–150 ms dal tap.
  - Riga sotto il bottone ≤ 10 parole, 13–14 px: "Risposta entro 24 ore · nessun impegno". Evita di nominare la
    paura ("spam", "costi nascosti") vicino al form.
- **Evidenza.** PRACTITIONER (test singoli, spesso n non dichiarato). La cifra "Submit = −3%" è **non verificabile**
  (infografica QuickSprout, nessun metodo).
- **Errori comuni.** Copy della CTA dell'hero diverso da quello del submit; "Invia" generico; bottone grigio fino
  alla compilazione.
- **Rami.** CP, RR, AF.
- **Fonti.** ContentVerve (archivio), *10 call-to-action case studies*; ContentVerve *Sign-up privacy policy tests*;
  Center Centre, Spool *The $300 million button*.

### FC-012 · Telefono e CAPTCHA: due costi nascosti

- **Regola.** Telefono **facoltativo** o tolto; se serve davvero, una riga accanto al campo che dice perché ("Solo
  per problemi con la consegna. Mai usato per marketing"). Data di nascita e genere solo se indispensabili. Nessun
  CAPTCHA visibile sul form di conversione: honeypot, controlli invisibili o basati sul rischio.
- **Perché funziona.** Baymard (n = 1.026, 2025): il **14%** non darebbe mai il telefono a un negozio online, il **27%**
  è restio sulla data di nascita, il 14% sul genere; il **39%** dei siti chiede il telefono senza spiegazioni. Gli
  utenti inseriscono numeri finti ("I've learned to type '9999'"), che poi fanno fallire la validazione della carta.
  CAPTCHA: Bursztein et al. (Stanford, >318.000 CAPTCHA + 14 M di eBay): immagine ~**9,8 s**, audio ~**28,4 s**;
  tre persone concordavano sulla soluzione solo nel **71%** dei casi (audio **31%**), peggio per i non madrelingua.
  Moz (Casey Henry, 50 siti, 6 mesi): con CAPTCHA spam −88% ma **159** invii falliti; stima dell'autore fino al
  **3,2%** di conversioni perse.
- **Come si progetta.** Spiegazione 13 px grigio scuro sotto la label "Telefono (facoltativo)"; `type="tel"` con
  prefisso paese preselezionato. Anti-spam: campo honeypot nascosto, tempo minimo di compilazione, verifica lato
  server; challenge visibile solo come fallback dopo un segnale di rischio.
- **Varianti.** Lead form di servizi locali dove la chiamata è il prodotto: telefono obbligatorio ma come **ultimo
  passo** del multi-step (FC-009), con la promessa di quando si verrà richiamati.
- **Evidenza.** FORTE (Baymard quantitativo, Bursztein peer-reviewed); Moz PRACTITIONER (non controllato, i
  "falliti" includono bot). La cifra "campo telefono = −5% di conversione" è **non verificabile**.
- **Errori comuni.** Telefono obbligatorio senza motivo nel checkout; reCAPTCHA a griglia di immagini sul form di
  contatto.
- **Rami.** AF, AU.
- **Fonti.** Baymard *Explain the phone number field*; Bursztein et al., *How good are humans at solving
  CAPTCHAs?* (IEEE S&P 2010); Moz, Henry *CAPTCHAs' effect on conversion rates* (2009).

### FC-013 · Guest checkout come bottone principale; account e password dopo

- **Regola.** Nella schermata di scelta account, l'opzione ospite è un **bottone**, in **cima**, con la parola
  **"ospite"** nell'etichetta ("Continua come ospite"). Account proposto solo nella pagina di conferma. Se c'è una
  password: minimo 6–8 caratteri, nessuna regola di composizione, bottone "Mostra".
- **Perché funziona.** "Site wanted me to create an account" = **18%** delle cause di abbandono (Baymard). Il **47%**
  dei siti con guest checkout non lo rende l'opzione più evidente; il **42%** interrompe l'utente prima o durante il
  checkout per proporre l'account. I 4 errori: etichetta senza la parola "Guest", opzione come link testuale, sotto
  il login, offerta solo dopo l'email. Password: l'**82%** dei siti ha requisiti troppo complessi; per i clienti già
  registrati fino al **19%** di abbandono del checkout dovuto solo al reset della password.
- **Come si progetta.**
  - Tre opzioni impilate: [Continua come ospite] pieno · [Accedi] secondario · link "Pagamento rapido" (FC-017).
  - Pagina di conferma: "Salva i tuoi dati per la prossima volta" + un solo campo password (email già nota).
  - Login: "Accedi con link via email" come alternativa alla password.
- **Esempi reali.** Spool, *$300 Million Button*: "Register" → "Continue" + "You do not need to create an account"
  = acquirenti **+45%** (aneddoto).
- **Evidenza.** FORTE (Baymard qualitativo + benchmark); Spool PRACTITIONER.
- **Errori comuni.** Chiedere email, poi proporre l'account, poi richiedere gli stessi dati ("tell the site twice").
- **Rami.** AF, PC.
- **Fonti.** Baymard *Make guest checkout prominent*; Baymard *Delayed account creation*; Baymard *Password
  requirements and password reset*; Center Centre, Spool *The $300 million button*.

### FC-014 · Totale visibile presto e riepilogo ordine sempre presente

- **Regola.** Spedizione, tasse e commissioni stimate **nel carrello**, prima del checkout, con il totale. Nel
  checkout un riepilogo ordine sempre visibile: colonna destra sticky su desktop, barra comprimibile in cima su
  mobile ("Riepilogo · 87,40 €  ▾").
- **Perché funziona.** Costi extra troppo alti = **40%** delle cause di abbandono, prima voce in assoluto;
  "non riuscivo a vedere o calcolare il totale in anticipo" = **12%** (Baymard). La sorpresa al passo di pagamento
  colpisce chi ha già investito tempo.
- **Come si progetta.**
  - Riepilogo: miniatura 56–64 px, nome, variante, quantità modificabile, prezzo riga; poi subtotale, spedizione
    (o "Gratis" in verde testuale), tasse, **totale 20–24 px bold**.
  - Stimatore spedizione nel carrello con CAP precompilato da geolocalizzazione o dal browser.
  - Soglia di spedizione gratuita come barra: "Mancano 12 € alla spedizione gratuita".
  - Mobile: riepilogo chiuso di default con il totale sempre leggibile nella riga; il bottone di pagamento ripete il
    totale ("Paga 87,40 €").
- **Varianti.** Lead e servizi: "Cosa succede dopo" al posto del riepilogo (3 passi numerati accanto al form).
  Tecnica DP (drip pricing): costi aggiunti nell'ultimo passo; l'abbandono al 40% è il prezzo documentato.
- **Evidenza.** FORTE sulle cause (survey ampia e ripetuta, motivi dichiarati). Le specifiche del riepilogo sono
  raccomandazioni di progetto.
- **Errori comuni.** "Spedizione calcolata al checkout"; riepilogo nascosto su mobile senza totale visibile.
- **Rami.** PR, AF, DP.
- **Fonti.** Baymard *Cart abandonment rate* (motivi di abbandono). Prezzi e ancoraggio in
  [pricing-tables.md](./pricing-tables.md).

### FC-015 · Il campo coupon non deve essere un invito a uscire

- **Regola.** Codice sconto dietro un link testuale ("Hai un codice sconto?") che apre il campo in linea. Meglio
  ancora: sconti applicati automaticamente via URL o account.
- **Perché funziona.** Baymard: il **70%** dei siti ha un campo promo; il **35%** di questi lo mostra aperto di default;
  alcuni partecipanti hanno lasciato il sito per cercare codici. Un campo vuoto ben visibile comunica che esiste
  un prezzo migliore di quello che si sta pagando.
- **Come si progetta.** Link 14 px nel riepilogo, sotto il subtotale; campo + bottone "Applica" sulla stessa riga;
  feedback immediato ("−10% applicato") sostituisce il link. Campagne con codice: parametro `?code=` che lo applica
  e lo mostra già attivo.
- **Varianti.** Tecnica SC: codice già applicato con scadenza visibile nel riepilogo.
- **Evidenza.** FORTE (Baymard qualitativo + benchmark).
- **Rami.** PR, AF.
- **Fonti.** Baymard *Checkout flow average form fields*.

### FC-016 · Fiducia accanto ai campi della carta, non in fondo alla pagina

- **Regola.** Racchiudi i campi della carta in un blocco visivamente distinto (bordo + fondo tinto) con lucchetto,
  "Pagamento sicuro" e 1–2 sigilli riconoscibili **dentro** il blocco. Politica di reso e tempi di consegna in una
  riga accanto al bottone di pagamento.
- **Perché funziona.** "Didn't trust the site with credit card info" = **19%** delle cause di abbandono; resi
  insoddisfacenti 13%; consegna troppo lenta 20% (Baymard). La rassicurazione serve nel punto e nel momento in cui
  nasce l'ansia. Per scelta e riconoscibilità dei sigilli vedi [social-proof-ui.md](./social-proof-ui.md).
- **Come si progetta.**
  - Blocco carta: padding 16–24 px, fondo neutro leggermente più scuro, bordo 1 px; lucchetto 16 px + "Connessione
    cifrata" 13 px in testa al blocco.
  - Sotto il bottone di pagamento: "Reso gratuito entro 30 giorni · Consegna giovedì 19" (dati reali del negozio).
  - Loghi dei circuiti accettati (Visa, Mastercard, PayPal…) 24–32 px, accanto al campo carta.
- **Errori comuni.** Muro di 6–8 badge nel footer; ripetere "non ti faremo spam" vicino al bottone (FC-011).
- **Evidenza.** FORTE sulle cause (Baymard); CONVENZIONE sul posizionamento.
- **Rami.** AU, RR.
- **Fonti.** Baymard *Cart abandonment rate*. Studi sui sigilli in [social-proof-ui.md](./social-proof-ui.md).

### FC-017 · Pagamenti express in cima, prima dei campi

- **Regola.** Apple Pay, Google Pay, PayPal, Shop Pay (quelli che il pubblico usa) come bottoni in **cima** al
  checkout e nel carrello, prima del modulo indirizzo, con un divisore "oppure paga con carta". Su PDP mobile, il
  bottone express accanto o sotto "Aggiungi al carrello".
- **Perché funziona.** Un wallet porta con sé nome, indirizzo e carta: salta la maggior parte dei campi di FC-001.
  Baymard: "Not enough payment methods" = **9%** delle cause di abbandono, carta rifiutata **10%**. Il brevetto
  Amazon 1-Click è scaduto l'11 settembre 2017, quindi il pagamento con un tocco è liberamente replicabile.
- **Come si progetta.** Bottoni express alti 48–56 px, a tutta larghezza su mobile, in griglia 2×2 su desktop;
  stili ufficiali dei wallet (nero/bianco Apple, giallo PayPal); mostra solo i wallet disponibili sul dispositivo.
  Il divisore "oppure" 13 px con linee ai lati.
- **Evidenza.** FORTE sulle cause (Baymard). Nessun dato pubblico verificato sull'aumento da 1-Click o dai wallet:
  ogni cifra del tipo "1-Click ha aumentato le vendite del X%" è **non verificata**. Il layout è una raccomandazione
  di progetto.
- **Errori comuni.** Wallet nascosti al passo 3 dopo l'indirizzo; 8 loghi di pagamento come bottoni.
- **Rami.** AF.
- **Fonti.** Baymard *Cart abandonment rate*; Wikipedia *1-Click* (scadenza brevetto). Bottoni d'acquisto in
  [cta-buttons.md](./cta-buttons.md).

### FC-018 · Indirizzo con autocompletamento

- **Regola.** Un unico campo "Indirizzo" con suggerimenti live che compila via, numero, CAP, città e provincia;
  link "Inserisci manualmente" come alternativa.
- **Perché funziona.** Baymard: il **9%** degli indirizzi inseriti a mano conteneva errori di battitura in un round di
  test; il **55%** dei siti non ha una ricerca automatica completa dell'indirizzo; gli utenti ormai se la aspettano.
  Meno digitazione, meno consegne fallite.
- **Come si progetta.** Suggerimenti dopo 3 caratteri, massimo 5 righe, voce attiva evidenziata, navigabili da
  tastiera (`role="combobox"`); dopo la scelta i campi compilati appaiono sotto, modificabili; campo numero civico
  messo in evidenza se l'API non lo restituisce.
- **Esempi reali.** Wayfair: autocompletamento indirizzo (esempio positivo Baymard).
- **Evidenza.** FORTE (qualitativo).
- **Rami.** AF.
- **Fonti.** Baymard *Automatic address lookup*.

### FC-019 · Lead form o embed di prenotazione: scegli in base al passo successivo

- **Regola.** Se la conversione è **una chiamata**, metti il calendario (Calendly, Cal.com, TidyCal) incorporato
  nella pagina dopo 1–3 domande di qualificazione; se il passo successivo richiede un preventivo o una
  valutazione, usa un form multi-step (FC-009) e prometti un tempo di risposta. Mai un link che porta fuori dal sito
  a una pagina di prenotazione generica.
- **Perché funziona.** Ogni passo e ogni cambio di contesto tra la promessa della CTA e l'azione è attrito (vedi il
  caso Baymard "Get Started" che porta dritto a un form di dati personali: gli utenti premevano "Indietro",
  [cta-buttons.md](./cta-buttons.md)). Un embed fa scegliere data e ora nella stessa pagina, quindi la conversione
  coincide con l'impegno.
- **Come si progetta.**
  - Sequenza: CTA "Prenota la call di 20 minuti" → 2–3 domande (servizio, budget, tempi) → calendario inline →
    nome + email → conferma con invito nel calendario.
  - Embed a tutta larghezza della colonna (≥ 360 px), altezza fissa per evitare layout shift (riserva lo spazio con
    `min-height`), caricato lazy quando entra in vista o al clic sulla CTA.
  - Mostra fuso orario e durata sopra il calendario; prima disponibilità entro 48 ore se possibile.
- **Varianti.** Calendly sostituisce l'intera CTA dell'hero con due bottoni SSO (Google e Microsoft, 224×50 e
  242×50 a Y 453 su 1440): la registrazione è l'azione. Tecnica SC: slot visibili limitati ("3 posti questa
  settimana") solo se reali nella logica dello strumento.
- **Evidenza.** CONVENZIONE (raccomandazione di progetto, nessun test pubblico verificato in queste note).
- **Errori comuni.** Embed caricato al primo paint che pesa sul LCP; calendario senza domande che riempie l'agenda
  di contatti non qualificati.
- **Rami.** AF, IP, SC.
- **Fonti.** Esempi misurati in [examples/](../examples/README.md); Baymard *Consumables subscriptions CTA*
  (archivio) via [cta-buttons.md](./cta-buttons.md).

### FC-020 · Il form nell'hero: quando il primo campo è la headline operativa

- **Regola.** Metti il form (o il suo primo passo) **nel primo viewport** quando l'azione è semplice, a basso rischio e
  il visitatore sa già cosa vuole: ricerca, preventivo con 1–2 dati, email per una prova gratuita, prima domanda di
  un quiz. Per offerte complesse o costose metti nell'hero una CTA che porta al form dopo la prova
  (vedi [above-the-fold.md](./above-the-fold.md), ATF-007).
- **Perché funziona.** Il primo passo nel primo viewport abbassa il costo di partenza al minimo e sfrutta l'impegno
  progressivo (FC-009). Le aziende che testano di più lo usano: Booking mette il form di ricerca come hero.
- **Come si progetta.**
  - Desktop: form in una card nella colonna destra (o al centro sotto la headline), larga 360–480 px, con il bottone
    entro Y ≈ 500 su 900.
  - Mobile: headline ≤ 2 righe, poi direttamente il form; bottone entro Y ≈ 450 su 844.
  - Form inline a un campo: campo + bottone attaccati sulla stessa riga su desktop, impilati a tutta larghezza su
    mobile; micro-copy sopra o sotto ("Gratis per 14 giorni").
  - Prova sociale (rating, numero clienti) subito sotto il form, entro la fold.
- **Esempi reali.** Booking 390×844: form a 3 campi da Y 228, "Cerca" a Y 398, 4 benefit da Y 515. ClickFunnels
  1440: email + "Get Started" 140×48 a Y 510, bottone con raggio solo a destra; "Not ready to get started? Learn
  More" come uscita secondaria. Noom: "Continue" 476×60 a Y 534 su desktop.
- **Evidenza.** CONVENZIONE + osservazione di esempi (non conosciamo il tasso di conversione di queste pagine).
- **Errori comuni.** Form di 6+ campi nell'hero che sembra un muro; form nell'hero per un servizio da 10.000 € a un
  pubblico freddo.
- **Rami.** AF, IP, AT.
- **Fonti.** Esempi misurati in [examples/](../examples/README.md); [above-the-fold.md](./above-the-fold.md).

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "Meno campi = sempre più conversioni" | SEMPLIFICATO | HubSpot (40.000 LP): calo "not as steep as expected"; multi-step con *più* domande convertono di più (Venture Harbour); pesano tipo e sensibilità del campo |
| "Expedia ha tolto un campo e guadagnato 12 M$: quindi taglia i campi" | MECCANISMO SBAGLIATO | Il campo "Company" ambiguo faceva inserire l'indirizzo della banca e falliva la verifica della carta |
| "Imagescape: da 11 a 4 campi = +120%" | FONTE PRIMARIA NON TROVATA | Solo via infografica QuickSprout citata da Unbounce |
| "Il bottone 'Submit' riduce le conversioni del 3%"; "il campo telefono −5%" | NON VERIFICABILE | Stessa infografica, nessun metodo. La reticenza sul telefono è invece verificata: 14% non lo dà mai (Baymard) |
| "Le progress bar riducono sempre l'abbandono" | MITO | Meta-analisi di 32 esperimenti: la barra costante non aiuta, quella lenta all'inizio peggiora (21,8% vs 12,7%) |
| "La validazione mentre si scrive è la migliore" | CONTRADDETTO | Validare on blur; la spunta sui campi facili confonde (Wroblewski), l'errore prematuro irrita (Baymard) |
| "Il placeholder può sostituire la label" | CONTRADDETTO | 7 problemi documentati da NN/g; Baymard mobile |
| "Un rassicurante 'niente spam' aiuta sempre" | FALSO | −18,70% con "we will never spam you"; +19,47% con una garanzia positiva (Aagaard) |
| "Il 1-Click di Amazon ha aumentato le vendite del X%" | NON VERIFICATO | Nessun dato pubblico; verificata solo la scadenza del brevetto (2017) |
| "Abbandono del carrello ~49 studi" | AGGIORNATO | La lista Baymard ora conta 50 studi, media 70,22% |
| "Baymard: +35,26% di conversione con un checkout migliore" | STIMA MODELLATA | È una proiezione di Baymard, non un A/B test misurato |
