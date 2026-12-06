# 03 · Architettura del messaggio · Report v2 lato marketing

Ruolo: architetto del messaggio. Versione 2: rivista dopo `01-AUDIENCE.md`, `02-PROOF.md` e le risposte del
direttore e del copy chief in `BOARD.md`. Cosa è cambiato rispetto alla bozza 1: §7 in fondo.

Fonte del contenuto: report v1 (`research/conversion-study/report/index.html`, dati in `window.R`), numeri di
`BRIEF.md` con le correzioni del copy chief, formule di `02-PROOF.md`, segmenti e parole di `01-AUDIENCE.md`.
Metodo: `cs-conversion-strategy` (playbook `info` e `common`), `cs-copy` (schede SX di
`copy/sections/info-product-sales-page.md` e `saas.md`), blueprint `design/blueprints/saas.md` e
`info-product-sales-page.md`, regole di design `page-structures.md` (PS-004, PS-011), `above-the-fold.md`,
`forms-checkout.md`, skill `conversion-elements` (nomi degli elementi tra apici inversi).

Nota sugli ID: `CP-013 · C` = scheda di principio con il suo voto; `ATF-…`, `FC-…`, `PS-…`, `CTA-…` = regole di
design; `SX-…` = schede di sezione del copy; `EV-…` = regole di copy sulle parole. Dove una sigla esiste in due
cataloghi (es. `SP-002`) è scritto "regola di design" o "scheda".

---

## 0 · Diagnosi

- **Tipo di pagina:** landing di lead generation con lead magnet (PS-011). Dalla sales page info product prende la
  sequenza e la lunghezza (lettore scettico, mercato sofisticato), senza prezzo, stack in euro, garanzia, scarsità.
- **Azione unica:** email in cambio dell'accesso gratuito a **libreria + skill** (il direttore conferma che le skill
  sono incluse). CTA: "Mandami la libreria gratis".
- **Lettore primario:** S1, freelance e piccole agenzie che fanno landing per clienti (01 §3). Secondario con molto
  peso: S3, chi costruisce pagine con agenti AI (in parte coincide con S1). S2 (founder) servito dal blocco miti, S4
  (copywriter) da template ed esempi.
- **Consapevolezza:** solution aware (CP-004 · C) per S1, S3, S4; problem aware (CP-005) per S2.
  **Sofisticazione 4–5** (CP-010 · C, CP-011): "+300%" e "checklist da 96 punti" li hanno già visti. La pagina vende
  il **meccanismo** (ogni regola con la sua prova e il suo voto, e l'agente che cita la scheda), non una promessa più
  grande (CP-013 · C). Una sola idea per tutta la pagina (CP-012).
- **Ansia principale (FW-001 MECLABS):** "è l'ennesima checklist o swipe file generico che non apro" (obiezione n. 1
  in 01 §6, prima ancora del timore per l'email). Seconda: "una regola che ha vinto altrove non vale per la mia
  pagina". Il pubblico è il più sensibile al dono che sembra un'esca (RE-018 · C). Risposta: far vedere la cosa
  presto (demo), mostrare le fonti, dire i limiti (AU-019 · A, AU-021 · A).
- **Coinvolgimento (FD-002 · B, ELM):** azione gratuita ma lettore scettico. Form subito per chi è già convinto
  (FC-020), argomentazione completa per gli altri, stesso form ripetuto (PS-011 punto 5, PS-004).

---

## 1 · Messaggio centrale e pilastri

**Messaggio centrale (una frase):**
> Per ogni elemento della tua landing, la libreria ti dà il layout da copiare, le parole e il voto della prova che
> lo sostiene, e il tuo agente AI lavora con le stesse regole citando da dove vengono.

È una formula di lavoro, non la headline. Tiene insieme i tre pezzi che le alternative del lettore (checklist,
swipe file, corsi CRO, skill di stile) non hanno insieme: **pronto da usare, fonte, voto**.

**Pilastri (4), nell'ordine in cui compaiono in pagina:**

| # | Pilastro | Cosa dice | Prova (formule di 02) | Schede |
|---|---|---|---|---|
| P1 | **Sai quanto fidarti** | Ogni tecnica ha un voto sulla forza della prova; i miti sono segnati come tali | "Nello studio, una tecnica su sette non ha una prova che regga" (120 su 822); oltre cento miti e numeri famosi controllati alla fonte; 50 tecniche con la prova più forte | AU-019 · A, CP-023 · B, AU-013 · B |
| P2 | **Pronto da copiare** | Prendi un layout e le parole, non una teoria | 47 elementi in 471 varianti; 150 template in italiano; 243 regole con la misura; checklist di 99 controlli | RE-005 · C, AT-020 · B, RR-014 · B |
| P3 | **Il tuo agente lavora con le stesse regole** | Le skill fanno scegliere struttura e parole in base alle prove, e scrivono l'ID della scheda accanto a ogni scelta | 6 skill, incluse; di punta `conversion-elements` (design) e `cs-copy` (copy) | AU-021 · A, CP-013 · C, CP-086 · C |
| P4 | **Puoi controllare tutto** | Dal pixel o dalla parola si risale alla fonte originale | 1.935 fonti, 1.852 trovate e controllate; la più vecchia è del 1923 | AU-001 · B, CP-027 · C |

Perché questo ordine (cambiato rispetto alla bozza 1): 01 §5.1 mette al primo posto i miti e il "una su sette".
Sono il gancio che risponde all'obiezione n. 1 ("ennesima checklist"). P2 è il beneficio che fa lasciare l'email.
P3 risponde al dolore più intenso e recente della ricerca ("vibe coded landing pages", 01 §4.6). P4 è la prova di
tutto il resto e serve a chi verifica: va dopo, non in apertura.

---

## 2 · Mappa delle sezioni (13)

Schema di base: PS-011 (lead gen: hero con form → cosa ottieni → prova → obiezioni → argomentazione → form
ripetuto → FAQ + CTA finale) sullo scheletro a 13 passi del playbook `common` (rilevanza → promessa → prova rapida →
problema → meccanismo → benefici → prova profonda → offerta → rischio → obiezioni → motivo per agire ora → azione →
dopo il clic). Ritmo prova, beneficio, CTA, ripeti (PS-004).

Legenda CTA: **[F]** = form email completo (campo + "Mandami la libreria gratis" + micro-copy), sempre identico
(CP-080 · A, SX-035); **[L]** = bottone che porta al form più vicino; **[S]** = barra fissa su mobile.

| # | Sezione | Domanda del lettore | Modulo | Pilastro | CTA |
|---|---|---|---|---|---|
| 1 | Hero | Cos'è, è per me, cosa devo fare? | form email + box di numeri (mini) | tutti | **[F]** |
| 2 | Traffico sì, contatti no | Perché quello che ho provato non basta? | lista (situazioni) + confronto | — | — |
| 3 | Hai sentito dire / la fonte dice | Cosa sto sbagliando senza saperlo? | lista (miti) + citazione (dato grande) | P1 | [L] |
| 4 | Dentro la libreria | Cosa ricevo, concretamente? | griglia esempi + box di numeri | P2 | [L] |
| 5 | Un elemento aperto | Com'è fatto un elemento? | demo | P1, P2 | **[F]** |
| 6 | Tre scelte, prima e dopo | Cosa cambia su una pagina vera? | prima/dopo | P1, P2 | — |
| 7 | Il tuo agente, con le stesse regole | Funziona col modo in cui lavoro? | card skill + demo (estratto di output) | P3 | **[F]** |
| 8 | Come è stato costruito | Da dove viene tutto questo? | timeline del metodo | P4 | — |
| 9 | I voti | Cosa vuol dire A, B, C, D? Quali reggono? | tab + lista | P1 | [L] |
| 10 | Le fonti | Posso controllare? | barra di ricerca con lista consultabile | P4 | — |
| 11 | Per chi è, per chi no, cosa manca | È adatto a me? Dov'è il trucco? | confronto (due colonne) + lista | — | — |
| 12 | Domande | Le ultime obiezioni | FAQ | — | — |
| 13 | Chiusura | Ok, cosa faccio e cosa succede dopo? | form email + timeline (dopo il clic) | P1–P3 | **[F]** |
| — | Barra fissa (mobile) | — | form email in bottom sheet | — | **[S]** |

Quattro form completi (1, 5, 7, 13), tre ancore (3, 4, 9). La barra fissa compare quando il form del hero esce
dallo schermo e si nasconde quando un altro form è visibile o dopo l'iscrizione (elemento `sticky-cta`; nel v0 era
IP-040 · D, da testare contro la sola ripetizione inline). Nessun form dentro le sezioni 8–10: lì il lettore sta
verificando, non va interrotto. Nessun form dentro i miti: prima si dà, poi si chiede (RE-018 · C).

### Dettaglio per sezione

#### 1 · Hero
- **Scopo:** in 5 secondi (ATF-014): cos'è (libreria di elementi di conversione + skill per agenti), per chi (chi
  fa landing), cosa la distingue (il voto della prova), cosa fare (email).
- **Dal v1:** "Posizionamento in una riga" del v1, **tradotto**: soggetto non più "due skill" ma "la libreria, con le
  skill"; "in base alle prove, non ai gusti" resta come idea.
- **Struttura (SX-037 e SX-024 adattate):**
  1. eyebrow 6–14 parole di qualificazione + "Gratis" (CP-078 · C): per chi costruisce landing, per sé o per i
     clienti;
  2. headline 10–22 parole con risultato e meccanismo (SX-037, CP-016 · C, CP-013 · C). Vincolo del direttore: Jacopo
     vuole una prima metà del tipo "Ho valutato N … sulla conversione"; N = "1.935 fonti" o "822 tecniche", **mai
     "822 studi"**. Alternative ammesse;
  3. sub 15–30 parole: layout + parole + voto della prova + agente;
  4. form: un campo con label visibile, bottone "Mandami la libreria gratis", micro-copy ≤ 10 parole in positivo su
     cosa arriva e quando. **Niente "niente spam"** (regola di design FC-011, test Aagaard; regola 7 di
     `inline-capture`);
  5. sotto il form, box di numeri a 3 (`stat-counter-row`, SX-038): **1.935 fonti · 822 tecniche con voto · 471
     layout**. Prende il posto del rating che non c'è (ATF-008);
  6. visual (ATF-009): l'elemento della demo (sezione 5) ritagliato, con il cartellino del voto. Niente mockup
     generico.
- **Elementi:** `hero`, `inline-capture` (`inline-capture-fused` su desktop, `inline-capture-stacked-mobile`),
  `stat-counter`.
- **Schede:** CP-078 · C, CP-016 · C, CP-013 · C, IP-002 · A (primo passo piccolo), FD-076 · B (la ragione della
  richiesta), AF-018 · C (un campo), AU-013 · B (numeri precisi); regole FC-020, ATF-001, ATF-002, ATF-008, ATF-009.
- **CTA:** [F].

#### 2 · Traffico sì, contatti no
- **Scopo:** il lettore si riconosce prima di essere convinto (SX-039), e capisce perché le soluzioni che ha già
  provato non bastano (falsi rimedi, playbook `info` passo 4).
- **Dal v1:** niente di diretto (il v1 parlava al marketing interno). **Nuovo**, dalle parole di 01 §4: "il sito non
  converte", "non arrivano contatti", numeri in stile loro ("600 visite, 2 contatti"), "il cliente chiede perché",
  le pagine fatte con l'agente che sembrano tutte uguali. Dalla tabella "Pubblici" del v1 si prende il dolore di S1
  (giustificare le scelte al cliente).
- **Modulo:** **lista** di 4–5 situazioni in seconda persona, 8–20 parole ciascuna (SX-039), poi **confronto** corto
  "cosa hai già provato": checklist e thread · swipe file e gallerie · corso CRO · skill di stile per l'agente ·
  la libreria. Criteri, 4–5 righe (AF-011 · B: pochi attributi): ti dice dove va l'elemento · ti dà le parole · ti
  dice quanto è provato · lo usi subito · lo usa il tuo agente. Una riga onesta in cui l'alternativa vince (SX-030,
  AU-019 · A): un test A/B sulla **tua** pagina dice più di qualsiasi regola, se hai il traffico per farlo.
- **Schede:** SX-039, CP-034 · C (PAS, agitazione corta), EM-009 · C, AF-011 · B, AU-019 · A, SX-030.
- **Divieto:** niente prezzi di agenzie o corsi (non verificati). Nessun "pagine che non sembrano fatte con l'AI"
  come promessa (01 §6: fase 5, lo promettono tutti). Si dice il meccanismo.
- **CTA:** nessuna.

#### 3 · Hai sentito dire / la fonte dice
- **Scopo:** dare valore subito, prima dell'email (RE-001 · B), e chiudere l'obiezione "ennesima checklist" con
  fatti che il lettore non ha letto altrove. Il blocco che leggono tutti e quattro i segmenti (01 §5.1).
- **Dal v1:** "I miti smontati" e l'idea "Il mito della settimana", **ripresi**; "Il dato in apertura", **ripreso**
  come chiusura della sezione. Numero dei miti **corretto**: "oltre cento miti e numeri famosi controllati alla
  fonte", mai "135" o "144" (02 §1.3, copy chief).
- **Modulo:** **lista** a due colonne per riga ("hai sentito dire" barrato → "la fonte dice", con autore e anno in
  chiaro, ID della scheda nel link). Quattro righe, formule di 02 §2:
  1. "il bottone rosso converte di più" → conta il contrasto (dato 13, regole CTA-002, CTA-003; formula corretta
     del copy chief: "test Performable pubblicato da HubSpot");
  2. "gli utenti non scorrono" → quasi tutti scorrono (Huge 2014, 48 partecipanti), e la prima schermata pesa
     ancora il 57% del tempo (NN/g 2018) (dati 14 e 1, da tenere insieme);
  3. "8 secondi, meno di un pesce rosso" → formula del copy chief (dato 15);
  4. dato vero che sorprende: "niente spam" sotto il form, −18,7% di iscrizioni in un test di Aagaard (dato 2,
     PRACTITIONER: "in un test").
  Poi **citazione** in formato dato grande: "Nello studio, una tecnica su sette non ha una prova che regga" (120 su
  822). Riserva: "il 4,5 vende più del 5,0" è usato nella demo, non qui.
- **Schede:** CP-023 · B (curiosità chiusa subito), AU-019 · A, RE-001 · B, RE-018 · C.
- **CTA:** [L] dopo la citazione: "Mandami la libreria gratis" → form della sezione 5.

#### 4 · Dentro la libreria
- **Scopo:** rendere tangibile il dono in 10 secondi di scansione (RE-005 · C).
- **Dal v1:** "Libreria visiva", "Lo strato design", "Lo strato copy" e la tabella "Asset", **tradotti** da asset
  interni a cose che il lettore riceve. Le liste per tema del v1 diventano numeri.
- **Modulo:** **griglia esempi**: 8 tessere, una per famiglia del catalogo (recensioni, persone e risultati, segnali
  di prova, CTA, urgenza, fiducia, prezzo e offerta, hero e form), ognuna con miniatura reale + nome + numero di
  varianti. H3 che reggono da soli (CP-068 · C, SX-027). Sotto, **box di numeri** a 4: **47 elementi · 471 varianti
  · 150 template in italiano · 99 controlli di revisione**. Poi 5–7 fascination (CP-049 · C), ognuna chiusa dentro la
  libreria. Esempi di tema: dove va la recensione rispetto al bottone; perché tre benefici convincono e il quarto
  insospettisce (dato 8, EV-027); quando un countdown abbassa la fiducia.
- **Per S4:** una tessera o una riga dedicata a "189 esempi di copy vero, ognuno con la fonte" e ai template in
  italiano (01 §5.1 punto 6).
- **Elementi:** `stat-counter`, `benefit-strip`.
- **Schede:** RE-005 · C, AT-020 · B, AU-013 · B, CP-049 · C, CP-068 · C, SX-043 (senza valori in euro), SX-027.
- **CTA:** [L].

#### 5 · Un elemento aperto (demo)
- **Scopo:** provare prima di iscriversi (RR-014 · B). 01 §5.1 punto 3: "un esempio vivo per ogni regola" è una
  richiesta esplicita del target.
- **Dal v1:** l'asset "versione annotata della landing", **tradotto** in un caso solo.
- **Elemento scelto:** `rating-summary` con il dato "un 4,5 vende più di un 5,0" (scheda SP-016 · B, regola di
  design SP-002, più SP-017 · A: accanto alla media va il numero delle recensioni). Scelto al posto di
  `inline-capture` della bozza 1 per non ripetere il dato "niente spam" già usato nella sezione 3, e perché mostra
  un voto A. Proposta del traduttore in bacheca.
- **Modulo:** **demo**: variante live con 2–3 varianti a tab → regole con le misure → parole pronte → schede con il
  voto → fonte. Su mobile impilata. I numeri delle recensioni nell'esempio sono finti per costruzione e vanno
  etichettati "esempio" in pagina (traduttore).
- **Schede:** RR-014 · B, AT-020 · B, AU-021 · A, CP-013 · C, SP-016 · B, SP-017 · A.
- **CTA:** [F] subito sotto. Gancio di testo: "Ne restano 46" (elementi), senza tono di debito (RE-018 · C).

#### 6 · Tre scelte, prima e dopo
- **Scopo:** far vedere il salto su una pagina vera senza promettere risultati.
- **Dal v1:** "Prova sul campo" e l'idea "Prima e dopo dal vivo", **ripresi**.
- **Modulo:** **prima/dopo**, 3 coppie (SX-026: "prima" ≤ 12 parole, "dopo" ≤ 12 parole), sempre nella forma "in uno
  studio X ha fatto Y", mai "farai +Y%":
  1. barra di un form lungo: "Passo 1 di 6" lineare → pochi passi, il primo già pesante (dato 6, regola FC-010,
     abbandono 21,8% contro 12,7%);
  2. errori del form: messaggio generico in cima → errore accanto al campo che dice come correggere (dato 7, regola
     FC-007, 78% contro 42% di invii giusti al primo tentativo);
  3. benefici: elenco di sei → tre (dato 8, EV-027).
  Le coppie del traduttore su "niente spam" e sulle recensioni sono già usate nelle sezioni 3 e 5.
- **Schede:** EM-009 · C, SX-026, AU-019 · A.
- **CTA:** nessuna.

#### 7 · Il tuo agente, con le stesse regole
- **Scopo:** per S3 e per la parte di S1 che lavora con Claude Code, Cursor, Copilot: "funziona col mio flusso?". È
  anche il secondo motivo per lasciare l'email: le skill sono incluse.
- **Dal v1:** "Le due skill" e "Le skill di supporto", **tradotti**. Una frase su cos'è una skill (dal v1: "un
  pacchetto di istruzioni e riferimenti che un agente AI carica quando serve"). Le descrizioni in inglese copiate
  dai file **tagliate** (01 §5.2).
- **Modulo:** **card skill**: 2 card grandi (design: `conversion-elements`; copy: `cs-copy`), ognuna con "cosa
  chiedi all'agente → cosa ti restituisce"; 4 card piccole (strategia, offerta, funnel, revisione), una riga
  ciascuna. Poi **demo** statica: un estratto reale di output dell'agente con gli ID e i voti accanto alle scelte
  (01 §5.1 punto 5: "il numero 6 skill non lo colpisce, la prova sì"). Il nome tecnico della skill in piccolo, come
  etichetta.
- **Contrasto da dire:** le skill di stile correggono l'aspetto, queste scelgono struttura e parole in base alle
  prove e citano la scheda (01, S3). Formula da evitare: "pagine che non sembrano fatte con l'AI".
- **Schede:** AU-021 · A, CP-013 · C, CP-086 · C, SX-027.
- **Asset:** `[DA RACCOGLIERE: estratto reale di una sessione dell'agente con le schede citate]`. La landing attuale
  ne ha già uno (le note di copy di `home-copy.html`): da riusare se il direttore lo approva.
- **CTA:** [F].

#### 8 · Come è stato costruito
- **Scopo:** dare l'entità del lavoro senza diventare accademici; prepara voti e fonti.
- **Dal v1:** "Come è stato costruito" (quattro strati che si citano per ID), "Le regole che hanno guidato il
  lavoro", "Come è stato prodotto", "Cosa non è". **Ripresi, tagliati e tradotti** (vedi §3).
- **Modulo:** **timeline del metodo** a 5 passi, testo base 02 §5 con le correzioni del copy chief:
  1. raccogliere (quasi duemila fonti, dal 1923); 2. ridurre ogni idea a una scheda con il voto (822); 3. togliere
  quello che non regge ("i numeri famosi che abbiamo incontrato li abbiamo riportati alla fonte"); 4. tradurre in
  pagina (243 regole, 6 pagine tipo, 801 schede di copy, 47 elementi); 5. metterlo in mano agli agenti (6 skill).
  Un numero grande per passo. In coda la riga onesta (AU-019 · A): molte fonti sono state lette attraverso estratti,
  abstract e fonti secondarie dichiarate; "verificata" vuol dire trovata e controllata, non letta per intero.
- **Schede:** AU-021 · A, AU-019 · A, CP-086 · C (se esiste un nome vero del metodo: `[DA DECIDERE]`), SX-041.
- **CTA:** nessuna.

#### 9 · I voti
- **Scopo:** "cosa vuol dire A, B, C, D, e quali reggono?". Prova del pilastro P1.
- **Dal v1:** "Dalle fonti ai principi", "Schede per ramo e voto della prova", "I 61 principi con voto A".
  **Ripresi e tradotti**: nomi dei temi in italiano piano, sigle fuori dalla vista.
- **Modulo:**
  1. legenda dei 4 voti, testo di 02 §3, con la riga obbligatoria "Il voto dice quanto è solida la prova, non quanto
     crescerà la tua pagina";
  2. barra unica A 61 · B 260 · C 381 · D 120 sulle 822;
  3. **tab** per i **16 temi** con la barra A/B/C/D di ciascuno, più una tab a parte "52 modelli completi" (MECLABS,
     LIFT, Fogg…). Totale visibile: 822. Su mobile un selettore al posto delle tab. Il tema delle tecniche di
     pressione resta nelle tab con etichetta neutra, solo con la barra, senza elenco;
  4. **lista** "Le 50 tecniche con la prova più forte": nome + come si applica in una riga, 6–8 visibili, "Mostra
     tutte". Le 11 schede A del tema pressione **non** sono nella lista (copy chief, 02 §6). In pagina non si spiega
     la sottrazione.
- **Una sola scala visibile** (risposta al traduttore): A–D per tutto. Le regole di design e di copy, quando
  compaiono in pagina (demo, prima/dopo), mostrano la scala a parole convertita: FORTE ≈ A/B, PRACTITIONER ≈ C,
  CONVENZIONE ≈ C, MITO ≈ D. La tabella di corrispondenza sta nella pagina fonti. `[DA VERIFICARE: copy chief, se la
  conversione FORTE → "A/B" regge come etichetta]`.
- **Schede:** AU-019 · A, AU-013 · B, CP-068 · C.
- **CTA:** [L] dopo la lista.

#### 10 · Le fonti
- **Scopo:** "posso controllare?". Prova del pilastro P4 e risposta a chi diffida dei consigli senza fonte.
- **Dal v1:** sezione "Le fonti" (ricerca, filtri per gruppo e stato, "Mostra altre"), **ripresa** e semplificata
  secondo 02 §4.3. Dati da `window.R.general/design/copy`.
- **Decisione (risposta a traduttore e audience):** **in pagina un modulo di ricerca corto; la lista completa in una
  pagina fonti collegata.** 1.935 righe dentro la pagina sono attrito prima del form (01 §5.3).
- **Modulo in pagina:** **barra di ricerca con lista consultabile**:
  1. box di numeri: 1.935 fonti · 1.852 trovate e controllate · la più vecchia del 1923;
  2. nomi noti in testo, non loghi (i loghi suggeriscono un'affiliazione che non c'è), in tre gruppi di 02 §4.1,
     ordine per S1 da 01 §5.3: prima "chi misura le pagine oggi" e "chi ha studiato come decidiamo" (Cialdini,
     Nielsen Norman Group, Baymard, Kahneman, CXL…), poi "chi ha inventato la pubblicità che si misura" (Hopkins,
     Caples, Ogilvy, Schwartz…). Hormozi in seconda riga, Ariely escluso dalla vetrina. Formula: "ognuno ha almeno una
     fonte verificata", non "tutte verificate";
  3. campo di ricerca con placeholder "Cerca un autore o un tema: Cialdini, checkout, headline"; chip "Nomi noti";
     mostra le prime 5 righe (titolo, autore, anno, tipo, apri) e il link "Vedi tutte le 1.935 fonti".
- **Pagina fonti collegata:** ricerca, un filtro Tipo fuso in parole semplici, filtro Area (persuasione e offerta ·
  design · copy), 5 campi per riga, solo verificate di default con la riga "83 fonti non ancora verificate:
  mostrale", contatore che cambia con i filtri, tabella di corrispondenza delle scale. Niente filtro per anno,
  niente codici dei rami, niente priorità di estrazione.
- **Schede:** AU-001 · B (fonti consultate, mai presentate come approvazione), AU-013 · B, CP-027 · C, AU-019 · A.
- **CTA:** nessuna.

#### 11 · Per chi è, per chi no, cosa manca
- **Scopo:** qualificare (CP-079 · C) e rispondere a "dov'è il trucco" ammettendo i limiti (AU-019 · A).
- **Dal v1:** tabella "Pubblici", **tradotta** in situazioni in seconda persona per S1–S4. "Cosa non c'è ancora",
  **ripreso** quasi intero: nessun test su traffico reale, nessuna testimonianza (la libreria non è ancora uscita),
  dati dietro paywall non usati, nessun test A/B italiano sul copy (le regole sull'italiano sono convenzioni).
- **Modulo:** **confronto** a due colonne: è per te se… 4–6 righe (S1 per primo) / non è per te se… 3–4 righe
  (SX-046), per esempio chi cerca una pagina finita senza metterci mano, o chi ha già il traffico e un programma di
  test. Sotto, **lista** "Cosa non trovi ancora", 3–4 righe.
- **Elementi:** `fit-qualifier`.
- **Schede:** CP-079 · C, AU-019 · A, AU-018 · B (un po' di negativo rende credibile il resto), SX-046.
- **CTA:** nessuna.

#### 12 · Domande
- **Scopo:** chiudere le obiezioni residue nelle parole del lettore (CP-075 · D, pratica senza prova solida:
  dichiarata).
- **Modulo:** **FAQ** a fisarmonica, 9 domande ≤ 14 parole, risposte 25–80 parole, la prima parola è la risposta
  (SX-048, SX-034). Ordine dalle obiezioni per frequenza di 01 §6, con "perché gratis" in testa (RE-018 · C):
  1. Perché è gratis? Dov'è il trucco?
  2. È l'ennesima checklist? (risposta: voto, fonte, layout pronto; rimando alla demo)
  3. Una regola che ha vinto altrove vale per la mia pagina? (il voto misura la prova, non il tuo risultato; parti
     dalle più forti e testa le incerte)
  4. Non ho traffico per fare test: serve lo stesso? (01 §4.6: è lo spazio esatto della libreria)
  5. E se il problema è il traffico o l'offerta? (risposta onesta: allora la pagina non basta; la checklist ha voci
     sull'offerta)
  6. Le pagine verranno tutte uguali? (le varianti sono struttura, lo stile resta tuo)
  7. Cosa fai con la mia email? Quante email mando? (dire frequenza e motivo ha più che raddoppiato l'opt-in nel
     caso GiveDirectly, PS-011) `[DA CONFERMARE: Jacopo, frequenza delle email]`
  8. Devo saper programmare? Serve un agente AI?
  9. Perché non trovo questa roba gratis online? (dal v1: il sapere grezzo è pubblico; il valore è nella struttura,
     nei voti e nel metodo)
- **Divieti:** niente "chi entra ora tiene l'accesso gratis" (non confermato, direttore). Niente costo né giorni.
- **Elementi:** `objection-faq`.
- **Schede:** CP-075 · D, AF-038 · C (cosa succede dopo), RE-018 · C, AU-019 · A, SX-048.
- **CTA:** nessuna dentro; la chiusura segue.

#### 13 · Chiusura
- **Scopo:** "ok, e adesso?". Ripete la promessa nel punto di decisione e dice cosa succede dopo il clic.
- **Modulo:** **form email** identico al hero + **timeline** del dopo-clic in 3 passi (ricevi l'email con l'accesso →
  apri la libreria o installa le skill → parti dall'elemento che ti serve). Sopra, riepilogo in 3 righe ≤ 12 parole
  (SX-049) su P1, P2, P3. P.S. ≤ 50 parole (CP-069 · C) firmato Jacopo, sul dato "una su sette" o su un mito; ogni
  impegno personale ("rispondo io", "guardo la tua landing") va segnato `[DA CONFERMARE: Jacopo]` (direttore).
- **Elementi:** `closing-cta`, `inline-capture`.
- **Schede:** CP-080 · A, IP-002 · A, FD-076 · B, AF-038 · C, CP-069 · C, SX-035, SX-049.
- **CTA:** [F].

### Dopo il clic (fuori pagina, a `cs-funnel`)
Pagina di grazie con un solo passo successivo (PC-001 · C), proposta dal v0: "rispondi con l'URL della tua
landing" `[DA CONFERMARE: Jacopo]`, che serve anche a raccogliere le prime prove (§5). Email di benvenuto con
l'accesso.

---

## 3 · Cosa tagliare e cosa tradurre dal report v1

| Parte del v1 | Decisione | Motivo |
|---|---|---|
| Titolo "Due skill per costruire landing…" e "brief interno per il responsabile marketing" | **Tradotto** | Il v1 parla a chi deve promuovere lo studio, il v2 a chi lo usa. Soggetto: la libreria con le skill. |
| Costo (circa 1.290 $) e tempo (circa 3 giorni) | **Tagliati** | Decisione del direttore: veri ma fuori dai file dello studio. Per il target "fatto in 3 giorni con l'AI" sarebbe un argomento contro (01 §5.2). L'entità del lavoro si mostra con fonti, schede e voti. |
| Percorsi di file e `build_report.py` | **Tagliati** | Rumore. "Nessun numero è scritto a mano" diventa una riga sotto i box: "i numeri di questa pagina sono contati dai file dello studio". |
| Nomi tecnici delle skill | **Tradotti, nome in piccolo** | Titolo della card = cosa fa; il nome resta come etichetta per chi usa agenti (S3 apre i file). |
| Descrizioni delle skill in inglese | **Tagliate** | Illeggibili per S1 e S2 (01 §5.2). Una riga in italiano per skill. |
| Sigle dei rami e ID delle schede nei titoli | **Tradotti**; gli ID restano nei link e nella demo | Nella demo dimostrano il meccanismo "risali alla fonte"; altrove sono gergo. |
| "822 schede in 16 rami" | **Corretto** | 16 temi più 52 modelli completi (copy chief, direttore). |
| "I 61 principi con voto A" | **Tradotto in "50 tecniche con la prova più forte"** | 11 delle 61 sono del tema pressione: in una lista "come si applica" diventerebbero istruzioni (02 §6). |
| "135 miti di design, 9 di copy" | **Tradotto in "oltre cento miti e numeri famosi controllati alla fonte"** | Righe con ripetizioni; solo una parte è etichettata falsa (02 §1.3). |
| Sezione "Per il marketing" | **Tagliata** come sezione, contenuti **riciclati** | Interna. Posizionamento → hero; pubblici → sezioni 2 e 11; dato in apertura → 3; miti → 3; prima/dopo → 6. |
| "Le regole che hanno guidato il lavoro" | **Tradotte** | Legenda dei voti (9) e passo 3 della timeline (8). |
| Wayback, Open Library, Crossref, OpenAlex; validatori | **Tagliati i nomi**, una riga di concetto | 01 §5.2: a S3 interessa una riga, agli altri niente. |
| Grafico rami × voti completo | **Ridotto**: barra unica + tab per tema | Il grafico intero interessa a chi fa ricerca (01 §5.2). |
| Liste di regole per tema, blueprint, checklist, screenshot | **Ridotti a numeri** (sezioni 4 e 8) | Sono il contenuto della libreria, non della pagina. |
| Filtro "stato" delle fonti | **Spostato** nella pagina fonti, chiuso di default | Trasparenza sì, primo piano no. |
| "Cosa non c'è ancora" | **Ripreso** quasi intero (11) | È la prova di onestà più forte che abbiamo (AU-019 · A). |
| "Il sapere grezzo è pubblico…" | **Ripreso** in FAQ 9 | Disinnesca l'obiezione dell'esperto. |
| Dan Ariely e gli studi ritrattati per nome | **Fuori dalla vetrina** | Tono serio, niente polemica (02 §1.2, §4.1). La scheda lo dice, la pagina no. |

---

## 4 · Above the fold

Regole: ATF-001 (budget della fold: su iPhone 390×844 il viewport utile con le barre di Safari è circa 390×664,
quindi headline, sub, CTA e una prova entro 600 px; su desktop circa 650–700 px utili), ATF-002 (value proposition
completa), ATF-005 (messaggio a sinistra su desktop), ATF-006 (si vede l'inizio della sezione dopo), ATF-008 (prova
in prima schermata), FC-020 (form nel primo viewport: bottone entro Y ≈ 450 su mobile, Y ≈ 500 su desktop). Modello:
blueprint SaaS "ATF mobile" e "landing di campagna".

### Mobile 390×844, una colonna

```
Y 0    │ Logo testuale (nessun menu: una sola azione)                            │ 48
Y 64   │ Eyebrow: per chi fa landing, per sé o per i clienti · Gratis            │ 1 riga
Y 92   │ Headline 30–32 px, massimo 3 righe                                      │
Y 210  │ Sub 16–17 px, 2–3 righe: layout + parole + voto della prova + agente    │
Y 300  │ [ La tua email                                     ]  52 px, label visibile
Y 360  │ [■■■ Mandami la libreria gratis ■■■]  52 px, piena larghezza
Y 420  │ Micro-copy ≤ 10 parole: cosa arriva e quando, in positivo
Y 456  │ 1.935 fonti · 822 tecniche con voto · 471 layout   (box di numeri, 3 colonne)
Y 540  │ ┌ inizio del visual: rating-summary con il cartellino del voto ┐ (continua sotto la fold)
```
Ordine: eyebrow → headline → sub → campo → bottone → micro-copy → numeri → visual. Bottone entro Y ≈ 410, prova entro
560. Il visual entra nella fold e prosegue sotto (ATF-006: niente falso fondo). La barra fissa appare solo quando il
form del hero esce dallo schermo.

### Desktop 1440×900, due colonne

```
Y 0    │ Logo                                         Link "Le fonti" (ancora alla 10) │ 64
Y 120  │ SINISTRA (≈ 600 px)                          │ DESTRA (≈ 560 px)
       │ Eyebrow                                      │ L'elemento della demo, statico:
Y 150  │ Headline 52–60 px, 2–3 righe                 │ rating-summary con il cartellino
Y 330  │ Sub 19–20 px, 2 righe                        │ (voto, regola, fonte), ritagliato
Y 420  │ [ email          ][ Mandami la libreria gratis ]  56 px, fusi │ sulla parte che dimostra
Y 486  │ Micro-copy                                   │
Y 540  │ Box di numeri: 1.935 · 822 con voto · 471    │
Y 700  │ ── bordo superiore della sezione 2 visibile ──
```
Ordine di lettura: eyebrow → headline → sub → form → numeri, poi l'occhio va al visual. Form fuso
(`inline-capture-fused`), bottone entro Y ≈ 450–500. Unico link nell'intestazione: "Le fonti", perché è la prova che
il lettore scettico cerca per prima (PS-011: ancora dal hero). `[DA DECIDERE: direttore, tenerlo o togliere ogni
navigazione (PS-019 Gardner)]`.

---

## 5 · Piano della prova sociale assente

La libreria non è uscita: niente testimonianze, rating, loghi, numero di iscritti. Non si simula niente: i dati
`sim: true` del v0 non vanno ripresi. Regola 5 di `stat-counter`: nessun contatore sotto una soglia credibile.

### Cosa la sostituisce adesso

| Prova sostitutiva | Dove | Schede | Perché regge con questo pubblico |
|---|---|---|---|
| **Trasparenza dei voti e dei miti** ("una su sette senza prova", miti con la fonte) | 3, 9 | AU-019 · A, CP-023 · B | Chi dice "questo non è provato" è più credibile di chi dice "tutto funziona". Primo punto di 01 §5.1. |
| **Demo** (un elemento aperto fino alla fonte; un estratto reale dell'agente) | hero, 5, 7 | RR-014 · B, AT-020 · B, AU-021 · A | Il lettore giudica la cosa, non le opinioni sulla cosa. S3 vuole vedere il file. |
| **Numeri precisi e controllabili** (1.935, 822, 471) | hero, 4, 8, 10 | AU-013 · B, SX-038 | Precisi, e la sezione 10 permette di contarli. |
| **Autorità delle fonti** (nomi noti in testo) | 10, e una riga in 8 | AU-001 · B | Prova presa in prestito: il lettore conosce i nomi. Sempre "fonti consultate", mai approvazione. |
| **Ammissione dei limiti** | 8, 11, 12 | AU-019 · A, AU-018 · B | Toglie "dov'è il trucco". |
| **La pagina stessa** (costruita con le regole che descrive) | una riga in 13 | CP-027 · C | `[DA VERIFICARE: direttore, la pagina v2 dichiarerà le schede che applica come la landing attuale?]` |

### Dove andranno le prove quando arrivano

| Slot | Posizione | Formato | Condizione | Schede |
|---|---|---|---|---|
| `[DA RACCOGLIERE: numero di iscritti]` | sotto il form del hero, al posto di "471 layout" nel box (che resta nella 4) | `avatar-counter` o `popularity-line`, norma locale ("N freelance e agenzie") | solo sopra una soglia credibile per la categoria | SP-038 · C, SP-032 · C |
| `[DA RACCOGLIERE: 3–6 testimonianze d'uso]` (nome, ruolo, cosa ha cambiato su una pagina, permesso scritto) | nuova sezione tra 6 e 7; una accanto al form della 13 (prova vicino alla decisione) | `testimonial-card`: frase in grassetto 4–10 parole + citazione 15–40 (SX-033); almeno 3 su obiezioni diverse | da 3 in su, almeno una con un limite | SP-035 · C, SP-059 · B, AU-018 · B |
| `[DA RACCOGLIERE: un caso prima/dopo con numeri misurati]` | quarta coppia della sezione 6 | `before-after` o `case-study`, con periodo, traffico e metrica | solo con un test vero | SP-034 · C, SX-028, AU-016 · D |
| `[DA RACCOGLIERE: loghi di agenzie e aziende che la usano]` | sotto il hero su desktop, dopo la 4 su mobile | `logo-bar`, solo nomi riconoscibili (regola di design SP-011) | permesso scritto, almeno 5 | SP-001 · B |
| `[DA RACCOGLIERE: menzioni di terzi]` | in testa alla 10 | `press-bar` | solo menzioni reali | AU-001 · B |
| `[DA RACCOGLIERE: output reali dell'agente da utenti]` | sezione 7, accanto all'estratto nostro | demo / `featured-testimonial` | con permesso | AU-021 · A, SP-035 · C |

Come raccoglierle (a `cs-funnel`): la pagina di grazie chiede l'URL della landing del lettore (produce i casi
prima/dopo); email dopo 7 giorni con una sola domanda ("quale elemento hai usato e dove?") e richiesta di permesso
esplicita. Schede: PC-001 · C, PC-018 · D (tempistica della richiesta), SP-015 · B (le prime 5 recensioni pesano di
più).

---

## 6 · Domande aperte

- `[DA CONFERMARE: Jacopo]` Frequenza e contenuto delle email dopo l'iscrizione (FAQ 7, micro-copy del form).
- `[DA CONFERMARE: Jacopo]` Impegni personali nel P.S. e nella pagina di grazie ("rispondi con l'URL").
- `[DA DECIDERE: direttore]` Link "Le fonti" nell'intestazione desktop; pagina fonti separata (proposta qui: sì).
- `[DA DECIDERE]` Nome del metodo nella sezione 8 (CP-086 · C), solo se ne esiste uno vero.
- `[DA VERIFICARE: copy chief]` Conversione della scala FORTE/PRACTITIONER/CONVENZIONE/MITO in A–D per le etichette.
- `[DA RACCOGLIERE]` Estratto reale di output dell'agente per la sezione 7.

---

## 7 · Cosa è cambiato rispetto alla bozza 1

1. **Miti in alto** (da 9 a 3) e nuova sezione 2 "Traffico sì, contatti no" con le parole del target; il "dato che
   apre" non è più una sezione a sé ma la chiusura dei miti. Motivo: 01 §5.1 e obiezione n. 1.
2. **Skill in alto** (da 10 a 7) con un form: sono incluse nell'accesso gratuito (direttore) e il dolore "vibe coded"
   è il più intenso (01 §4.6). Aggiunto l'estratto reale di output dell'agente.
3. **Fonti:** modulo corto in pagina, lista completa in una pagina collegata (02 §4.3, 01 §5.3). Nomi in testo, in
   tre gruppi, ordine per S1.
4. **Numeri corretti:** "oltre cento miti" al posto di 144; "16 temi più 52 modelli"; lista delle "50 tecniche con la
   prova più forte" al posto dei 61 (copy chief).
5. **Demo:** `rating-summary` (4,5 > 5,0) al posto di `inline-capture`, per non ripetere "niente spam".
6. **Prima/dopo:** tre coppie dai dati 6, 7, 8 di 02 (barra del form, errori, tre benefici).
7. **Una sola scala visibile** (A–D), con la corrispondenza nella pagina fonti.
8. **Costo e tempo** tagliati del tutto, anche dalla FAQ (direttore). Tolta la FAQ "accesso gratis per sempre".
9. **Segmento primario** S1 scritto nella diagnosi; FAQ riordinata sulle obiezioni per frequenza di 01.
10. **Box del hero:** "1.935 fonti · 822 tecniche con voto · 471 layout" (i numeri che 01 indica come quelli che
    contano).

STATO: FINITO
