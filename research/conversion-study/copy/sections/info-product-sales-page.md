# Copy sezione per sezione · Info product / sales page (long-form e VSL)

Testi per ogni blocco della sales page long-form definita in [design/blueprints/info-product-sales-page.md](../../design/blueprints/info-product-sales-page.md)
(13 sezioni, obiettivo: acquisto o candidatura) e nel playbook `cs.py playbook info`. Qui il copy fa quasi tutto il
lavoro: la promessa è intangibile, il mercato ha già sentito ogni promessa e il lettore arriva spesso freddo.
Le schede seguono l'ordine Hook → Story → Offer: prima la promessa con un meccanismo, poi la storia e le prove,
infine l'offerta con valore, garanzia, scadenza e P.S.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Pagina riprogettata circa 20 volte più lunga del controllo (Crazy Egg) | +30% rispetto al controllo | [Conversion Rate Experts, *Crazy Egg case study*](https://conversion-rate-experts.com/crazy-egg-case-study/) |
| Regola di lunghezza | "The more expensive the product, the longer the sales page should be"; esempio di long-form "più di 5.000 parole" | [ClickFunnels, *Make a sales page that converts*](https://www.clickfunnels.com/blog/make-a-sales-page-that-converts/) |
| Conversione mediana delle landing di corsi online | 18,3% (education nel complesso 8,4%) | [Unbounce, Conversion Benchmark Report, Education](https://unbounce.com/conversion-benchmark-report/education-conversion-rate/) |
| Lunghezza consigliata per landing education | ~363 parole, la più bassa tra i settori del report | stessa fonte |

Le due righe Unbounce e la regola ClickFunnels non si contraddicono: Unbounce misura soprattutto pagine di
iscrizione a corsi gratuiti o economici; la long-form serve quando il prezzo e lo scetticismo salgono. Per un
front-end sotto 50 € basta una pagina breve o una VSL; per un programma da 500 € in su si scrive lungo
(PS-001, PS-002, CP-066).

### SX-037 · Hero: pre-headline, headline con meccanismo, CTA a due righe
- **Regola.** Pre-headline di qualificazione 6–14 parole ("Per [chi] che [situazione]"). Headline 10–22 parole:
  risultato + tempo + obiezione tolta, o risultato + meccanismo con nome. Sub 15–30 parole: per chi + come. 3 prove
  brevi (≤ 5 parole). CTA con prezzo o costo nel testo o in seconda riga. In VSL: titolo del video con durata ("Guarda
  (7 min)") e bottone a due righe (azione 3–6 parole + costo/rassicurazione 4–10 parole).
- **Perché funziona.** La pre-headline seleziona il lettore (CP-078); la headline con meccanismo risponde a un
  mercato a sofisticazione 3–5 (CP-009, CP-010, CP-013); 4U (CP-019). L'obiezione nella headline ("anche se…")
  anticipa il primo no (CP-074).
- **Come si scrive.** Scegli prima il livello di consapevolezza del traffico (CP-002…CP-006): freddo da social =
  headline storia o problema; caldo da email = offerta e prezzo. Il meccanismo ha un nome breve e concreto. L'obiezione
  è quella che senti più spesso ("anche se non hai un pubblico", "anche se lavori a tempo pieno").
- **Template.** FX-022, FX-007, FX-004 (meccanismo unico), FX-006 (unaware: storia), FX-001 (most aware: offerta +
  prezzo + scadenza), FX-056 (CTA a due righe), FX-060. `esempio nostro`:
  1. Pre "Per traduttori freelance che lavorano ancora a cartella" · headline "Il tuo primo cliente diretto da
     3.000 € in 6 settimane, anche se oggi lavori solo per agenzie".
  2. Meccanismo: "Il Metodo dei 20 Contatti: come i traduttori tecnici trovano clienti diretti senza fare pubblicità".
  3. Bottone VSL "Voglio la mia copia gratuita / Paghi solo 4,90 € di spedizione".
- **Esempi reali.** DotComSecrets: eyebrow di autorità e bottone a due righe con il costo di spedizione; misure nel
  blueprint e in examples/ (riportato da design/examples).
- **In italiano.** "Anche se" è la costruzione naturale per l'obiezione; "senza" va bene ma non abusarne in elenco.
  La pre-headline in corsivo è convenzione americana: in italiano funziona anche in tondo, più sobria.
- **Evidenza.** CONVENZIONE (CP-013, CP-019, CP-078); PRACTITIONER per la lunghezza (CRE, vedi Dati di base).
- **Errori comuni.** Promessa da sofisticazione 1 ("Guadagna di più") in un mercato saturo; headline di 40 parole;
  meccanismo con nome in inglese incomprensibile; scadenza finta nel hero.
- **Collegamenti.** CP-078, CP-013, CP-009, CP-010, CP-019, CP-016, CP-074, CP-002…CP-006; ATF-007, ATF-012,
  CTA-019, PS-005, PS-007; elementi `hero`, `primary-button`, `rating-line`; HL-009, HL-021, HL-027, CT-006.
- **Fonti.** Blueprint info product; CP-copywriting.md.

### SX-038 · Barra di prova
- **Regola.** 3–4 numeri grandi (≤ 6 caratteri) con etichetta ≤ 4 parole: studenti, rating con numero di
  recensioni, anni o edizioni, risultato medio solo se misurato. Tutti dimostrabili.
- **Perché funziona.** Prova sociale aggregata subito dopo la promessa (SP-012 (design), SP-058); numeri precisi
  sono più credibili dei tondi (AU-013).
- **Come si scrive.** Scegli 3–4 numeri che il lettore freddo capisce senza spiegazione; mettili in ordine di forza; ogni numero ha unità e base. Se un numero non è dimostrabile, toglilo invece di arrotondarlo verso l'alto.
- **Template.** FX-100, FX-099, FX-107. `esempio nostro`:
  1. "[N] traduttori iscritti · ★ [4,8] ([N] recensioni) · [N] edizioni dal [anno]".
- **Esempi reali.** Acquisition.com mostra quattro contatori grandi sotto la CTA (riportato dal blueprint).
- **In italiano.** "Studenti" per corsi, "iscritti" per programmi, "partecipanti" per coorti; evita "membri" fuori
  dalle community.
- **Evidenza.** CONVENZIONE; PRACTITIONER sul formato.
- **Errori comuni.** Contare i lead del lead magnet come studenti; rating senza numero di recensioni.
- **Collegamenti.** SP-058, SP-012, AU-013, SP-061; SP-012 (design); elementi `stat-counter`, `rating-summary`; PF-018, PF-022.
- **Fonti.** Blueprint info product sezione 2.

### SX-039 · "Riconosci questa situazione?" (dolore)
- **Regola.** H2 a domanda o in seconda persona (≤ 10 parole); 5–7 sintomi in prima persona del lettore, ciascuno
  8–20 parole, concreti e datati nella giornata; frase ponte ≤ 20 parole verso la storia ("Lo so perché ero lì").
- **Perché funziona.** Il lettore si riconosce prima di essere convinto (EM-035, CP-030); PAS: il problema detto
  meglio di come lo direbbe lui crea fiducia (CP-034, EM-010). La prima persona fa recitare il sintomo al lettore.
- **Come si scrive.** Sintomi da recensioni, forum, interviste (CP-031 review mining, RS-002, RS-005). Un sintomo per riga,
  con un dettaglio sensoriale o numerico ("la terza email di sollecito per una fattura da 180 €").
- **Template.** FX-005, FX-034, FX-036 (frasi ponte), FX-009 (domanda diretta). `esempio nostro`:
  1. "Apri la posta il lunedì e trovi la stessa tariffa a cartella di cinque anni fa."
  2. "Hai un profilo LinkedIn curato, e nessun cliente diretto ti ha mai scritto da lì."
  3. Ponte: "Se ti ritrovi in almeno tre di queste righe, la prossima parte è per te."
- **Esempi reali.** Specifica del blueprint, sezione 3.
- **In italiano.** Seconda persona singolare con verbi al presente; evita "Sei stanco di…?", ormai segnale di
  televendita.
- **Evidenza.** CONVENZIONE (CP-034, CP-030); EM-035 grado C.
- **Errori comuni.** Sintomi generici ("Vuoi di più dalla vita"); 15 righe; agitazione che umilia il lettore.
- **Collegamenti.** CP-030, CP-031, CP-034, EM-010, EM-035, CP-046; PS-005; elementi `fit-qualifier`; LD-004, RS-015.
- **Fonti.** Playbook info §5.2 punto 4.

### SX-040 · Storia del creatore
- **Regola.** 300–600 parole, prima persona, struttura: punto basso concreto (luogo, data, cifra) → tentativi
  falliti (2–3, nominati) → scoperta del meccanismo → primi risultati → perché ne hai fatto un programma. Una pull
  quote ogni circa 150 parole (≤ 15 parole). Foto vera.
- **Perché funziona.** Trasporto narrativo (EM-001), origin story (EM-008), viaggio dell'eroe (EM-007); la
  slippery slide tiene il lettore fino all'offerta (CP-046). I falsi rimedi raccontati preparano il meccanismo
  (CP-087 nemico).
- **Come si scrive.** Inizia in scena, non con "Mi chiamo". Numeri veri e piccoli rendono credibile ("il mio
  primo cliente diretto pagava 420 €"). Ammetti un errore che il lettore sta facendo ora.
- **Template.** FX-033 (lead storia), FX-036, FX-118 (damaging admission). `esempio nostro`:
  1. Apertura "Nel marzo del [anno] ho fatto i conti: 9 anni di traduzioni, 3 agenzie, la stessa tariffa del primo giorno."
  2. Falsi rimedi "Ho rifatto il sito due volte. Ho comprato un corso di personal branding. Ho scritto 60 post su LinkedIn."
  3. Svolta "Poi ho smesso di cercare clienti e ho iniziato a cercare 20 aziende che esportano in Germania."
- **Esempi reali.** Struttura Hook–Story–Offer di Brunson riportata nel blueprint (page-structures.md, PS-005).
- **In italiano.** Il registro confessionale americano ("Ero al verde, piangevo in macchina") va dosato: in
  italiano funziona il dettaglio sobrio e preciso. Niente vittimismo.
- **Evidenza.** FORTE per il trasporto narrativo (EM-001, grado A); CONVENZIONE per l'origin story (EM-008, grado D).
- **Errori comuni.** Storia lunga senza meccanismo; successo raccontato con lusso ostentato; dettagli inventati.
- **Collegamenti.** EM-001, EM-007, EM-008, CP-045, CP-046, CP-047, CP-048, CP-087, CP-077, AU-006; PS-005; elementi `founder-block`; LD-007, LD-021.
- **Fonti.** Blueprint info product sezione 4.

### SX-041 · Il meccanismo
- **Regola.** H2 con il nome del meccanismo (≤ 8 parole); una frase che spiega perché le altre soluzioni falliscono
  (meccanismo del problema, ≤ 30 parole); 3 passi con nome (2–4 parole) e spiegazione (15–30 parole); una prova per
  passo o per l'insieme.
- **Perché funziona.** In un mercato sofisticato si vende il "come" nuovo, non la promessa (CP-013, CP-009, CP-010);
  il perché degli altri fallimenti libera il lettore dalla colpa e dà credibilità (CP-087, EM-012 inversione della colpa).
- **Come si scrive.** Meccanismo del problema prima ("Il problema non sei tu: le agenzie pagano a cartella perché
  vendono volume"), poi meccanismo della soluzione. Passi verificabili, non mistici.
- **Template.** FX-004, FX-073 (nome), FX-031 (lead segreto), FX-016 (segreto e rivelazione), FX-020 (reason-why).
  `esempio nostro`:
  1. "Il Metodo dei 20 Contatti · 1. La lista: 20 aziende che esportano nella tua lingua. 2. Il primo messaggio:
     un errore vero trovato sul loro sito. 3. La proposta: un prezzo a progetto, non a cartella."
  2. Problema: "Le agenzie ti pagano a cartella perché vendono volume. Finché ti presenti come una tariffa, sarai trattato come una tariffa."
- **Esempi reali.** Dottrina in CP-013 (Schwartz, Georgi RMBC CP-043).
- **In italiano.** Evita i nomi pomposi ("Sistema Supremo"); un nome descrittivo con un numero è credibile.
- **Evidenza.** CONVENZIONE (CP-013).
- **Errori comuni.** Meccanismo che è solo una lista di moduli; passi non verificabili; nome registrato ™ falso.
- **Collegamenti.** CP-013, CP-009, CP-010, CP-086, CP-087, EM-012, CP-054; PS-005; elementi `benefit-strip`; BN-001, LD-005.
- **Fonti.** Playbook info §5.2 punto 5.

### SX-042 · Testimonianze di risultato
- **Regola.** 6–12 card: risultato in grassetto con numero e tempo (4–12 parole), citazione 20–60 parole con
  situazione di partenza, nome, città o ruolo, foto; 2–3 video brevi. Almeno 3 card per obiezioni diverse ("non ho
  tempo", "il mio settore è diverso", "non so vendere").
- **Perché funziona.** Testimonianze di trasformazione simili al lettore (SP-035, SP-039, SP-026) aumentano la
  probabilità percepita di riuscita, una leva della Value Equation (PR-065).
- **Come si scrive.** Chiedi agli studenti situazione di partenza, risultato, tempo e obiezione iniziale (FX-094). Edita per il risultato senza cambiare le parole chiave. Ordina: il risultato più simile al lettore medio per primo, l'eccezionale dopo; affianca il dato medio reale se lo hai.
- **Template.** FX-095, FX-105, FX-011 (testimonial come headline), FX-094, FX-093. `esempio nostro`:
  1. Grassetto "Primo cliente diretto alla settimana 4" + [testimonial reale da raccogliere] — [Nome], traduttrice IT>DE, [città].
  2. Obiezione tempo: "[testimonial reale da raccogliere: lavoro a tempo pieno, 3 ore a settimana]".
- **Esempi reali.** Wireframe B del blueprint (testimonianza nel primo schermo).
- **In italiano.** Disclaimer "risultati non tipici" non serve qui come avvertenza: serve come strumento di credibilità
  se affianchi il risultato medio reale ("la maggior parte degli iscritti trova il primo cliente tra la settimana [N] e [N]").
- **Evidenza.** CONVENZIONE (SP-035, CP-076).
- **Errori comuni.** Solo casi eccezionali; screenshot di bonifici; citazioni senza punto di partenza.
- **Collegamenti.** SP-035, SP-039, SP-026, SP-055, CP-076, PR-065; SP-007, SP-010 (design); elementi
  `testimonial-card`, `video-testimonial`, `review-wall`; PF-010, PF-014.
- **Fonti.** Blueprint info product sezione 6.

### SX-043 · Cosa ottieni (value stack)
- **Regola.** H2 4–8 parole; ogni riga: nome del componente in grassetto (2–6 parole), cosa ottieni (10–25 parole,
  beneficio), valore in € tra parentesi allineato a destra. Bonus come righe distinte con nome + perché c'è.
  Totale barrato, poi "Oggi: [prezzo]". Fascination bullets per i moduli (5–9 righe, 8–18 parole).
- **Perché funziona.** La pila crea un'ancora alta prima del prezzo (PR-069, PR-001); i bonus con nome rispondono a
  un ostacolo specifico (PR-071, PR-068); "e non è finita" aumenta il valore percepito (IP-005); fascination
  bullets aprono loop di curiosità (CP-049, CP-047).
- **Come si scrive.** Ogni componente = un ostacolo tolto. Valori in € credibili e giustificabili (prezzo a cui li
  vendi o li hai venduti). Bullet "Come…", "Perché…", "L'errore che…" con riferimento al modulo.
- **Template.** FX-074 (value stack riga per riga), FX-078 (bonus), FX-050 (bullet di contenuto), FX-040, FX-041,
  FX-042, FX-043, FX-075. `esempio nostro`:
  1. "**Modulo 2 · La lista dei 20** — trovi le aziende che esportano nella tua lingua in un pomeriggio (valore [N] €)".
  2. Fascination "Perché il primo messaggio non deve mai parlare di te (modulo 3, lezione 2)".
  3. Bonus "**Bonus · 30 messaggi già scritti** — per non partire dal foglio bianco (valore [N] €)".
- **Esempi reali.** Componente "Value stack" del blueprint; PR-069 (Hormozi, *$100M Offers*).
- **In italiano.** I valori gonfiati ("valore 4.997 €") sono riconosciuti dal pubblico italiano come trucco: tieni
  valori vicini a un prezzo reale e spiega da dove vengono.
- **Evidenza.** CONVENZIONE (PR-069, PR-071); PRACTITIONER per IP-005 (grado B).
- **Errori comuni.** Valori inventati; 20 bonus irrilevanti; moduli descritti con il titolo e basta.
- **Collegamenti.** PR-069, PR-071, PR-068, PR-001, IP-005, CP-049, CP-047; PT-012; elementi `value-stack`, `price-display`; OF-003, OF-004, BN-005.
- **Fonti.** Blueprint info product sezione 7.

### SX-044 · Garanzia con nome
- **Regola.** Nome della garanzia (2–5 parole) + promessa in una frase (≤ 25 parole) + 3 righe di condizioni
  (cosa fai, entro quando, cosa succede) + firma. Accanto al prezzo o subito sotto.
- **Perché funziona.** La garanzia sposta il rischio sul venditore (RR-003, RR-005, RR-009 tassonomia di Hormozi);
  il nome la rende memorabile e la distingue (RR-016); accanto al prezzo riduce l'ansia nel punto di decisione (PT-014).
- **Come si scrive.** Scegli il tipo: incondizionata (semplice), condizionata al lavoro fatto (aumenta l'impegno),
  "meglio del rimborso" (tieni i bonus). Scrivi la procedura in una riga ("Una email entro 30 giorni").
- **Template.** FX-079, FX-080 (condizionata), FX-081 (oltre il rimborso), FX-123 (P.S. garanzia). `esempio nostro`:
  1. "Garanzia dei 20 messaggi · Se mandi i 20 messaggi del modulo 3 e nessuna azienda ti risponde entro 60
     giorni, ti rimborso tutto. Scrivimi con lo screenshot dei messaggi."
  2. Incondizionata: "30 giorni, nessuna domanda. Una email e ti rimborso, i bonus restano a te."
- **Esempi reali.** RR-016, RR-003 nei principi.
- **In italiano.** "Soddisfatti o rimborsati" è logora: dai un nome e una condizione concreta.
- **Evidenza.** CONVENZIONE (RR-003, RR-009, RR-016).
- **Errori comuni.** Condizioni così lunghe che sembrano una trappola; garanzia in fondo alla pagina; rimborso
  "entro 90 giorni lavorativi".
- **Collegamenti.** RR-003, RR-005, RR-009, RR-016, RR-002; PT-014, SP-017 (design), US-016; elementi `guarantee`; OF-017, OF-021.
- **Fonti.** Playbook info §5.1 punto 5.

### SX-045 · Prezzo e piani
- **Regola.** 1 o 2 opzioni (unica soluzione vs rate). Prezzo grande; rate con totale ("3 rate da 175 € · totale
  525 €"); riframe facoltativo ≤ 15 parole (al giorno o contro l'alternativa); CTA 2–6 parole con il prezzo o
  l'azione; micro-copy di pagamento sicuro e accesso immediato (≤ 12 parole).
- **Perché funziona.** Ancora del valore e dell'inazione prima del prezzo (PR-001, PR-081, PR-080); rate con
  sovrapprezzo rendono l'unica soluzione conveniente (PR-048); riframe temporale (PR-025, grado B).
- **Come si scrive.** Presenta il prezzo solo dopo stack e garanzia. Scrivi il prezzo grande, sotto l'alternativa a rate con il totale, poi una riga di riframe concreta (cosa lo ripaga nella vita del lettore). La CTA ripete il prezzo o l'azione; sotto, pagamento sicuro e accesso immediato.
- **Template.** FX-075, FX-076, FX-077, FX-089 (rate), FX-053, FX-069. `esempio nostro`:
  1. "497 € in un'unica soluzione · oppure 3 rate da 175 €" · "Un solo cliente diretto lo ripaga."
  2. CTA "Iscriviti a 497 €" · micro-copy "Pagamento sicuro · accesso al modulo 1 subito".
- **Esempi reali.** Wireframe B del blueprint ("Iscriviti a 497€ o 3 rate da 175€", esempio di studio).
- **In italiano.** "IVA inclusa" per il B2C; per freelance con partita IVA specifica se è deducibile e se emetti
  fattura.
- **Evidenza.** CONVENZIONE (PR-080, PR-001); PRACTITIONER (PR-025).
- **Errori comuni.** Prezzo che appare per la prima volta nel checkout; rate senza totale; riframe "meno di un caffè
  al giorno" ormai consumato.
- **Collegamenti.** PR-001, PR-025, PR-048, PR-080, PR-081, PR-047; PT-005, PT-009, PT-017, CTA-012; elementi
  `price-display`, `pricing-tiers`, `security-seals`; OF-009, OF-030, CT-006.
- **Fonti.** Blueprint info product sezione 9.

### SX-046 · Per chi è / per chi non è
- **Regola.** Due colonne, 4–6 righe ciascuna, 6–16 parole. ✓ situazioni concrete e tempo disponibile; ✕ chi non
  otterrà il risultato (aspettative, tempo, livello). Prima ✕ = l'esclusione che toglie i rimborsi.
- **Perché funziona.** Qualifica e aumenta la desiderabilità (CP-079); l'identità ("sei un traduttore che…") spinge
  la coerenza (IP-033, IP-006 labeling).
- **Come si scrive.** Parti dai motivi di rimborso e dalle domande di chi non era adatto: diventano le righe ✕. Le righe ✓ descrivono situazioni verificabili (anni di esperienza, tempo disponibile, disponibilità a fare il lavoro richiesto).
- **Template.** FX-117, FX-046. `esempio nostro`:
  1. "✓ Traduci da almeno 2 anni e hai una lingua di specializzazione" · "✓ Puoi dedicare 3 ore a settimana per 6 settimane".
  2. "✕ Cerchi un modo per guadagnare senza contattare nessuno" · "✕ Hai appena iniziato a tradurre".
- **Esempi reali.** Specifica del blueprint, sezione 10.
- **In italiano.** Tono diretto senza superiorità.
- **Evidenza.** CONVENZIONE (CP-079).
- **Errori comuni.** Esclusioni finte; righe ✓ che descrivono tutti.
- **Collegamenti.** CP-079, IP-033, IP-006, AF-015; SP-020 (design); elementi `fit-qualifier`; OB-010, OB-011.
- **Fonti.** Playbook info.

### SX-047 · Scarsità reale
- **Regola.** Una riga ≤ 20 parole con il limite vero e il suo motivo (coorte, posti nelle call, bonus a scadenza),
  data e ora esplicite, accanto al prezzo; countdown solo con scadenza vera. Varianti `DP` catalogate a parte.
- **Perché funziona.** L'effetto scadenza concentra le decisioni prima della chiusura (SC-013, grado B); i posti
  limitati sono credibili se c'è un motivo operativo (SC-023); il bonus a scadenza dà un motivo per non rimandare
  senza cambiare il prezzo (SC-031). Il countdown evergreen per utente (SC-017) è efficace e rischioso se scoperto.
- **Come si scrive.** Motivo prima, limite dopo: "Seguo personalmente le call di gruppo: per questo entrano 40
  persone per edizione". La data con giorno della settimana e ora.
- **Template.** FX-083 (scadenza reale con motivo), FX-084 (posti), FX-085 (aumento di prezzo), FX-087 (urgenza
  finta, `DP`, da catalogo), FX-122 (P.S. scadenza). `esempio nostro`:
  1. "Le iscrizioni chiudono domenica [data] alle 23:59. La prossima edizione parte a [mese]."
  2. "40 posti per edizione: le call di gruppo le seguo io, e oltre 40 non riesco a rispondere a tutti."
  3. `DP` timer che riparte a ogni visita: aumenta le vendite nel breve, distrugge la credibilità se notato (vedi US-003).
- **Esempi reali.** Wireframe B del blueprint (top bar con countdown e posti).
- **In italiano.** "Ultimi posti" senza numero non è creduto; il numero e il motivo sì.
- **Evidenza.** PRACTITIONER/FORTE per l'effetto scadenza (SC-013 grado B); CONVENZIONE per i lanci (SC-032).
- **Errori comuni.** Countdown che si resetta; "solo per oggi" ogni giorno; posti limitati in un corso registrato.
- **Collegamenti.** SC-013, SC-017, SC-023, SC-031, SC-032, SC-033, FD-076; US-001, US-002, US-003, US-011, US-012,
  US-014, US-016; elementi `countdown`, `limited-seats`, `limited-offer`, `price-increase`, `pressure-stack`; OF-025, OF-027.
- **Fonti.** Playbook info §5.1 punto 6.

### SX-048 · FAQ (8–12)
- **Regola.** 8–12 domande ≤ 14 parole nelle parole del lettore; risposte 25–80 parole, prima parola = risposta.
  Temi: tempo richiesto, livello, accesso e durata, rimborso, rate, fattura, cosa succede dopo l'acquisto,
  differenza con contenuti gratuiti, "funziona nel mio caso?".
- **Perché funziona.** La FAQ chiude le obiezioni residue a ridosso della CTA (CP-075, CP-074).
- **Come si scrive.** Raccogli le domande da email, commenti e call di vendita delle edizioni precedenti. Metti prima le domande su tempo e 'funziona per me', poi quelle operative (accesso, rate, fattura). Ogni risposta chiude con un fatto o una prova, non con un rimando alla sales page.
- **Template.** FX-109, FX-110, FX-111, FX-112, FX-113, FX-115 ("lo faccio da solo"). `esempio nostro`:
  1. "Quanto tempo serve? — 3 ore a settimana per 6 settimane. Le lezioni durano 15–25 minuti; il resto è scrivere i messaggi."
  2. "Trovo queste cose gratis su YouTube? — In parte sì. Qui hai la sequenza, i 30 messaggi pronti e la mia
     revisione dei tuoi primi 5."
- **Esempi reali.** Specifica del blueprint, sezione 12.
- **In italiano.** Rispondi alla domanda sulla fattura: freelance italiani con partita IVA la fanno sempre.
- **Evidenza.** CONVENZIONE (CP-075).
- **Errori comuni.** Domande da marketing ("È adatto a te?"); risposte che ripetono la sales page.
- **Collegamenti.** CP-075, CP-074, CP-077, AF-038; PT-015; elementi `objection-faq`; OB-006, OB-007.
- **Fonti.** Blueprint info product.

### SX-049 · CTA finale e P.S.
- **Regola.** Riepilogo dello stack in 3 righe (≤ 12 parole ciascuna); prezzo; bottone; chiusura a due strade o
  BYAF (≤ 40 parole); firma. P.S. ≤ 50 parole con la garanzia o la scadenza; P.P.S. facoltativo ≤ 30 parole con una
  testimonianza o un bonus.
- **Perché funziona.** Il P.S. è tra le parti più lette di una lettera (CP-069, dottrina classica); la chiusura a
  due strade rende esplicito il costo dell'inazione (CP-083, PR-081); BYAF ("sei libero di…") riduce la reattanza
  (CP-056, grado C).
- **Come si scrive.** Riassumi lo stack in tre righe (contenuto, bonus, garanzia), rimetti prezzo e bottone, poi la chiusura a due strade: strada 1 = restare come si è, con il suo costo; strada 2 = l'azione, con la garanzia. Firma col nome. Nel P.S. una sola idea: garanzia o scadenza.
- **Template.** FX-121, FX-122, FX-123, FX-124, FX-125, FX-126 (due strade), FX-127, FX-128, FX-130. `esempio nostro`:
  1. Due strade: "Puoi continuare a mandare preventivi alle agenzie e aspettare che alzino la tariffa. Oppure puoi
     scrivere a 20 aziende nelle prossime sei settimane, con la garanzia che, se nessuna risponde, ti rimborso."
  2. P.S. "Se mandi i 20 messaggi e nessuno risponde entro 60 giorni, ti restituisco i 497 €. Il rischio è mio."
- **Esempi reali.** Dottrina del P.S. in CP-069.
- **In italiano.** "P.S." con i punti; firma con nome, non con il brand.
- **Evidenza.** CONVENZIONE (CP-069, CP-056).
- **Errori comuni.** P.S. che introduce un'offerta nuova; chiusura che insulta chi non compra (confirmshaming, vedi FX-135 `DP`).
- **Collegamenti.** CP-069, CP-056, CP-083, CP-070, PR-081; CTA-013, CTA-019; elementi `closing-cta`, `sticky-cta`; CT-010, OF-008.
- **Fonti.** Blueprint info product sezione 13.

## Pagina d'esempio completa (esempio nostro)

**Attività inventata**: *Clienti Diretti*, programma di 6 settimane per traduttori freelance che vogliono clienti
aziendali diretti invece delle agenzie, creato da una traduttrice tecnica inventata (Chiara Ferri). Prezzo 497 €.
Numeri, testimonianze, date e valori tra parentesi quadre sono segnaposto. Circa 1.650 parole: long-form per un
programma da quasi 500 €; con testimonianze e bullet reali al posto dei segnaposto supera le 2.500 (vedi Dati di base).

**Top bar**: Iscrizioni aperte fino a domenica [data] alle 23:59 · [N] posti per edizione · [Iscriviti]

**1 · Hero**
- Pre-headline: Per traduttori freelance che lavorano ancora a cartella
- Headline: Il tuo primo cliente diretto da 3.000 € in 6 settimane, anche se oggi lavori solo per agenzie
- Sub: Un programma pratico per trovare 20 aziende che esportano nella tua lingua e proporti a progetto. 3 ore a settimana.
- Prove: ✓ [N] traduttori iscritti · ✓ ★ [4,8] ([N]) · ✓ Garanzia dei 20 messaggi
- CTA: [Iscriviti a 497 €] · o 3 rate da 175 €
- Testimonianza nel primo schermo: "[Primo cliente diretto alla settimana 4]" — [Nome], traduttrice IT>DE [testimonial reale da raccogliere]

**2 · Barra di prova**
- [N] traduttori iscritti · ★ [4,8] su [N] recensioni · [N] edizioni dal [anno] · [N] lingue rappresentate

**3 · Riconosci questa situazione?**
- Apri la posta il lunedì e trovi la stessa tariffa a cartella di cinque anni fa.
- Un'agenzia ti chiede uno sconto "per il volume" e tu accetti, perché il mese è vuoto.
- Hai un profilo LinkedIn curato, e nessun cliente diretto ti ha mai scritto da lì.
- Sai che le aziende pagano di più. Non sai a chi scrivere, né cosa scrivere.
- Hai provato a mandare il CV a qualche ufficio export. Nessuna risposta.
- Ti dici che il prossimo anno ci provi davvero.
- Se ti ritrovi in almeno tre di queste righe, la prossima parte è per te.

**4 · La mia storia**
- Nel marzo del [anno] ho fatto i conti: 9 anni di traduzioni tecniche dal tedesco, 3 agenzie, la stessa tariffa del primo giorno. Lavoravo bene, consegnavo in anticipo, e il mio reddito era fermo.
- Ho provato quello che provano tutti. Ho rifatto il sito due volte. Ho comprato un corso di personal branding. Ho scritto 60 post su LinkedIn in tre mesi. Risultato: due like di colleghi e un'agenzia nuova che pagava meno delle altre.
- Pull quote: "Mi presentavo come una tariffa. E le aziende mi trattavano come una tariffa."
- La svolta è arrivata per caso. Un cliente di un'agenzia mi ha chiamata direttamente per un errore in un manuale che avevo tradotto io. Non cercava un traduttore: cercava qualcuno che capisse le sue macchine. Gli ho proposto un prezzo a progetto, e l'ha accettato senza trattare.
- Da lì ho smesso di cercare clienti in generale. Ho fatto una lista di 20 aziende della mia provincia che esportano in Germania, ho guardato i loro siti in tedesco e ho scritto a ciascuna con un errore vero e una proposta precisa. In due mesi avevo [N] risposte e [N] clienti [dati reali da raccogliere].
- Pull quote: "Non ho trovato più clienti. Ho trovato i clienti giusti, e ho smesso di chiedere il permesso sul prezzo."
- Ho insegnato il metodo a due colleghe, poi a un gruppo di 12. Quello che leggi qui è la versione che ha funzionato meglio, edizione dopo edizione.
- Una cosa la ammetto subito: devi scrivere a persone che non ti conoscono. Il metodo rende questo lavoro più facile e più breve, ma non lo toglie.

**5 · Il meccanismo**
- H2: Il Metodo dei 20 Contatti
- Il problema: le agenzie ti pagano a cartella perché vendono volume. Finché ti presenti come una tariffa, il prezzo lo decide qualcun altro.
- 1. La lista. 20 aziende che esportano nella tua lingua e hanno contenuti da tradurre. Si trovano in un pomeriggio con tre fonti gratuite.
- 2. Il primo messaggio. Un errore vero trovato sul loro sito o nei loro manuali, detto con garbo, e una domanda. Nessun CV.
- 3. La proposta. Un prezzo a progetto legato al risultato del cliente (un catalogo, un sito, una fiera), non alle cartelle.
- Prova: [risultato aggregato reale delle edizioni precedenti, da raccogliere]

**6 · Testimonianze**
- H2: Cosa è successo a chi l'ha fatto
- [6–12 card: risultato in grassetto con numero e settimana, situazione di partenza, nome, lingua, foto + testimonial reale da raccogliere]
- Card su obiezioni: lavoro a tempo pieno · settore di nicchia · timidezza nello scrivere · lingua poco richiesta
- Risultato medio dichiarato: [la maggior parte degli iscritti riceve la prima risposta tra la settimana N e N: dato reale da raccogliere]
- CTA: [Iscriviti a 497 €]

**7 · Cosa ottieni**
- H2: Tutto quello che c'è nel programma
- **Modulo 1 · Il tuo posizionamento in una riga** — decidi a quali aziende ti rivolgi e perché devono ascoltarti (valore [N] €)
- **Modulo 2 · La lista dei 20** — trovi le aziende giuste in un pomeriggio, con un foglio pronto da compilare (valore [N] €)
- **Modulo 3 · Il primo messaggio** — scrivi 20 messaggi che vengono letti, con la mia revisione dei primi 5 (valore [N] €)
- **Modulo 4 · La call** — cosa chiedere, cosa non dire, come capire il budget senza chiederlo (valore [N] €)
- **Modulo 5 · Il prezzo a progetto** — passi dalla cartella al progetto senza spaventare il cliente (valore [N] €)
- **Modulo 6 · Il secondo progetto** — trasformi il primo cliente in un cliente che torna (valore [N] €)
- **6 call di gruppo con me** — una a settimana, 60 minuti, registrate (valore [N] €)
- Cosa scoprirai:
  - Come trovare in 20 minuti le aziende che hanno appena tradotto male il loro sito (modulo 2)
  - Perché il primo messaggio non deve mai parlare di te (modulo 3, lezione 2)
  - L'errore che fa sembrare cara una tariffa giusta, e la frase che lo evita (modulo 5)
  - Come rispondere a "mandaci un preventivo a cartella" senza perdere il cliente (modulo 5)
  - Cosa scrivere il giorno dopo la consegna per ottenere il secondo progetto (modulo 6)
- E non è finita:
- **Bonus · 30 messaggi già scritti** — per settori diversi, da adattare in 10 minuti (valore [N] €)
- **Bonus · Modelli di proposta a progetto** — 3 modelli in italiano, inglese e tedesco (valore [N] €)
- Valore totale: ~~[N] €~~ · Oggi: 497 €
- CTA: [Iscriviti a 497 €]

**8 · Garanzia**
- Garanzia dei 20 messaggi
- Se mandi i 20 messaggi del modulo 3 e nessuna azienda ti risponde entro 60 giorni, ti rimborso tutto.
- Come: mi scrivi con lo screenshot dei messaggi inviati. Rimborso entro 7 giorni. I bonus restano a te.
- Firma: Chiara Ferri

**9 · Prezzo**
- 497 € in un'unica soluzione · oppure 3 rate mensili da 175 € (totale 525 €)
- Un solo progetto diretto lo ripaga.
- CTA: [Iscriviti a 497 €] · [Scegli le 3 rate]
- Micro-copy: Pagamento sicuro · fattura con la tua partita IVA · accesso al modulo 1 subito

**10 · Per chi è**
- ✓ Traduci da almeno 2 anni e hai una lingua di specializzazione
- ✓ Puoi dedicare 3 ore a settimana per 6 settimane
- ✓ Sei disposto a scrivere a persone che non ti conoscono
- ✓ Vuoi meno clienti, pagati meglio
- ✕ Cerchi un modo per guadagnare senza contattare nessuno
- ✕ Hai appena iniziato a tradurre
- ✕ Vuoi lavorare solo per agenzie, con più volume

**11 · Scarsità**
- Le iscrizioni chiudono domenica [data] alle 23:59. La prossima edizione parte a [mese].
- [N] posti per edizione: le call di gruppo le seguo io, e oltre [N] non riesco a rispondere a tutti.
- [countdown alla data reale]

**12 · FAQ**
- Quanto tempo serve? — 3 ore a settimana per 6 settimane. Le lezioni durano 15–25 minuti; il resto è scrivere e mandare i messaggi.
- Funziona con una lingua poco richiesta? — Sì, spesso meglio: ci sono meno traduttori a scrivere alle stesse aziende. Nella call di benvenuto controlliamo insieme la tua lista.
- Lavoro a tempo pieno, ce la faccio? — Le call sono la sera e restano registrate. [testimonial reale da raccogliere di chi lavorava a tempo pieno].
- Queste cose le trovo gratis su YouTube? — In parte sì. Qui hai la sequenza, i 30 messaggi pronti e la mia revisione dei tuoi primi 5.
- Per quanto tempo ho accesso? — Alle lezioni per sempre, alle call di gruppo per la durata dell'edizione.
- Emetti fattura? — Sì, con la tua partita IVA o il tuo codice fiscale.
- Posso pagare a rate? — Sì, 3 rate mensili da 175 €.
- Cosa succede dopo l'iscrizione? — Ricevi subito l'accesso al modulo 1 e l'invito alla call di benvenuto di [giorno].
- Come funziona il rimborso? — Mi scrivi entro 60 giorni con lo screenshot dei 20 messaggi. Ti rimborso entro 7 giorni.

**13 · CTA finale e P.S.**
- Riepilogo: 6 moduli e 6 call di gruppo · 30 messaggi pronti e 3 modelli di proposta · garanzia dei 20 messaggi
- 497 € · [Iscriviti a 497 €]
- Puoi continuare a mandare preventivi alle agenzie e aspettare che alzino la tariffa. Oppure puoi scrivere a 20 aziende nelle prossime sei settimane, sapendo che, se nessuna risponde, ti rimborso.
- Firma: Chiara
- P.S. Se mandi i 20 messaggi e nessuno risponde entro 60 giorni, ti restituisco i 497 €. Il rischio è mio, non tuo.
- P.P.S. Le iscrizioni chiudono domenica [data] alle 23:59. Dopo, la prossima edizione è a [mese].
