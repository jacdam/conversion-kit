# AF · Attrito e architettura della scelta

Schede del ramo `AF` dello [studio sulla conversione](../README.md). Indice generale: [README.md](./README.md). Legenda dei campi e delle sigle nel README dello studio. Le schede citano solo numeri con fonte; "riportato da" indica un dato di seconda mano, "dato vendor" un dato pubblicato da chi vende lo strumento.

**44 schede.**

## Indice

- [AF-001](#architettura-della-scelta-choice-architecture--af-001) Architettura della scelta (choice architecture)
- [AF-002](#effetto-default--af-002) Effetto default
- [AF-003](#opt-out-vs-opt-in-iscrizione-automatica--af-003) Opt-out vs opt-in (iscrizione automatica)
- [AF-004](#add-on-e-opzioni-preselezionate--af-004) Add-on e opzioni preselezionate
- [AF-005](#default-intelligenti-smart-defaults--af-005) Default intelligenti (smart defaults)
- [AF-006](#sovraccarico-di-scelta-choice-overload--af-006) Sovraccarico di scelta (choice overload)
- [AF-007](#ridurre-e-curare-le-opzioni--af-007) Ridurre e curare le opzioni
- [AF-008](#legge-di-hick-hickhyman--af-008) Legge di Hick (Hick–Hyman)
- [AF-009](#partizionare-le-opzioni-partition-dependence--af-009) Partizionare le opzioni (partition dependence)
- [AF-010](#scelta-sequenziale-restringere-per-passi--af-010) Scelta sequenziale (restringere per passi)
- [AF-011](#decision-aids-e-tabelle-di-confronto--af-011) Decision aids e tabelle di confronto
- [AF-012](#raccomandazioni-che-riducono-lo-sforzo--af-012) Raccomandazioni che riducono lo sforzo
- [AF-013](#attrito-come-killer-della-conversione--af-013) Attrito come killer della conversione
- [AF-014](#sludge-e-sludge-audit--af-014) Sludge e sludge audit
- [AF-015](#attrito-buono-qualificazione-e-valore-percepito--af-015) Attrito buono: qualificazione e valore percepito
- [AF-016](#labor-illusion-ed-effort-heuristic--af-016) Labor illusion ed effort heuristic
- [AF-017](#east-easy-attractive-social-timely--af-017) EAST (Easy, Attractive, Social, Timely)
- [AF-018](#numero-di-campi-del-form--af-018) Numero di campi del form
- [AF-019](#il-campo-che-confonde-caso-expedia-company--af-019) Il campo che confonde: caso Expedia "Company"
- [AF-020](#form-multi-step-breadcrumb-technique--af-020) Form multi-step (breadcrumb technique)
- [AF-021](#campi-sensibili-telefono-dati-personali--af-021) Campi sensibili (telefono, dati personali)
- [AF-022](#guest-checkout-il-pulsante-da-300-milioni--af-022) Guest checkout: il "pulsante da 300 milioni"
- [AF-023](#account-forzato-e-password-come-attrito--af-023) Account forzato e password come attrito
- [AF-024](#abbandono-del-carrello-e-le-sue-cause--af-024) Abbandono del carrello e le sue cause
- [AF-025](#velocità-della-pagina-e-conversione--af-025) Velocità della pagina e conversione
- [AF-026](#one-click-e-dati-salvati--af-026) One-click e dati salvati
- [AF-027](#checkout-accelerati-e-wallet-shop-pay-apple-pay-google-pay-paypal--af-027) Checkout accelerati e wallet (Shop Pay, Apple Pay, Google Pay, PayPal)
- [AF-028](#costo-dei-captcha--af-028) Costo dei CAPTCHA
- [AF-029](#social-login-e-registrazione-delegata--af-029) Social login e registrazione delegata
- [AF-030](#digital-nudging--af-030) Digital nudging
- [AF-031](#23-ways-to-nudge-caraban-et-al--af-031) 23 Ways to Nudge (Caraban et al.)
- [AF-032](#design-with-intent-lenti--af-032) Design with Intent (lenti)
- [AF-033](#fogg-behavior-model-b--map--af-033) Fogg Behavior Model (B = MAP)
- [AF-034](#quanto-funzionano-davvero-i-nudge-mertens-2022-vs-maier-2022--af-034) Quanto funzionano davvero i nudge (Mertens 2022 vs Maier 2022)
- [AF-035](#implementation-intentions-piano-quando-e-dove--af-035) Implementation intentions (piano "quando e dove")
- [AF-036](#prompt-e-promemoria-tempestivi-timely--af-036) Prompt e promemoria tempestivi (Timely)
- [AF-037](#autofill-e-dati-precompilati--af-037) Autofill e dati precompilati
- [AF-038](#chiarezza-su-cosa-succede-dopo--af-038) Chiarezza su "cosa succede dopo"
- [AF-039](#trasparenza-del-processo-e-stato-del-sistema--af-039) Trasparenza del processo e stato del sistema
- [AF-040](#paralisi-decisionale-e-rinvio-deferral--af-040) Paralisi decisionale e rinvio (deferral)
- [AF-041](#costo-totale-visibile-in-anticipo--af-041) Costo totale visibile in anticipo
- [AF-042](#metodi-di-pagamento-attesi-e-pagamenti-mobile--af-042) Metodi di pagamento attesi e pagamenti mobile
- [AF-043](#attrito-asimmetrico-facile-entrare-difficile-uscire--af-043) Attrito asimmetrico (facile entrare, difficile uscire)
- [AF-044](#scelta-attiva-forced-choice-vs-default--af-044) Scelta attiva (forced choice) vs default

### Architettura della scelta (choice architecture) · AF-001
- **Tipo:** framework
- **Meccanismo:** Non esiste una presentazione neutra: ordine, default, numero di opzioni, raggruppamento e descrizione delle alternative cambiano cosa viene scelto anche se le opzioni restano identiche. Le persone decidono con razionalità limitata e usano il contesto come scorciatoia.
- **Come si applica:** Tratta ogni pagina decisionale (pricing, checkout, form, configuratore) come un'architettura: decidi in modo esplicito (1) quante opzioni mostrare, (2) quale è il default, (3) in che ordine, (4) come sono raggruppate, (5) quali attributi si confrontano, (6) quanto sforzo serve per scegliere. Johnson et al. (2012) dividono gli strumenti in due famiglie: *strutturare il compito* (cosa presentare: numero di opzioni, default, partizioni, tempi) e *descrivere le opzioni* (come presentarle: attributi, scale, framing).
- **Varianti:** default; riduzione/curatela dell'assortimento; partizioni; decision aids; ordine e posizione; scelta attiva.
- **Esempi reali:** —
- **Evidenza:** Johnson et al. (2012), *Beyond nudges: Tools of a choice architecture*, Marketing Letters — tassonomia "structuring the choice task" vs "describing the choice options". [link](https://doi.org/10.1007/s11002-012-9186-1). Mertens et al. (2022), PNAS — gli interventi di *decision structure* (default, effort, composizione delle opzioni) superano sistematicamente quelli di *decision information* e *decision assistance*. [link](https://pmc.ncbi.nlm.nih.gov/articles/PMC8740589/) (verificato)
- **Quando funziona / quando no:** Effetti più forti dove le preferenze sono deboli o costruite sul momento; deboli dove le preferenze sono forti. Il dato aggregato sui nudge è controverso dopo correzione per publication bias (vedi AF-034).
- **Tipi di sito:** servizi/consulenza · e-commerce · SaaS · info product · personal brand · lead gen locale
- **Tecniche collegate:** AF-002, AF-006, AF-009, AF-011, AF-034, PR-005, FD-007, PR-001
- **Fonti:** Thaler & Sunstein, *Nudge* (2008/2021); [Johnson et al. 2012](https://doi.org/10.1007/s11002-012-9186-1); [Mertens et al. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC8740589/)

### Effetto default · AF-002
- **Tipo:** principio
- **Meccanismo:** L'opzione preselezionata viene scelta molto più spesso perché (a) cambiarla costa sforzo, (b) viene letta come raccomandazione implicita di chi ha progettato la scelta (endorsement), (c) diventa lo status quo da cui deviare è percepito come perdita (endowment). Jachimowicz et al. trovano che default che agiscono via endorsement o endowment sono i più efficaci.
- **Come si applica:**
  - Preseleziona il piano/il pacchetto che vuoi vendere (di solito quello intermedio o annuale).
  - Preimposta quantità, frequenza di abbonamento, durata, opzioni di spedizione e add-on desiderati.
  - Nei form B2B preimposta il valore più probabile (paese, valuta, dimensione azienda) per ridurre sforzo.
  - Rendi il default credibile come raccomandazione ("consigliato per la maggior parte dei clienti").
  - design: vedi design/
- **Varianti:** default "smart" personalizzato (AF-005); opt-out (AF-003); add-on preselezionati (AF-004).
- **Esempi reali:** —
- **Evidenza:** Johnson & Goldstein (2003), *Do Defaults Save Lives?*, Science — nell'esperimento online (n=161) i tassi di consenso alla donazione erano circa il doppio con opt-out (82%) rispetto a opt-in (42%); neutrale ≈ opt-out (79%); tra paesi europei, quelli opt-out superano quelli opt-in di quasi 60 punti percentuali di consenso effettivo. [link](https://www.dangoldstein.com/papers/DefaultsScience.pdf) (verificato). Jachimowicz et al. (2019), *When and why defaults influence decisions: a meta-analysis of default effects*, Behavioural Public Policy — 58 studi, n=73.675, d=0,68 (IC95% 0,53–0,83); più forti in ambito consumer, più deboli in ambito ambientale; alcuni studi nulli e due negativi. [link](https://doi.org/10.1017/bpp.2018.43) (verificato abstract). Replica: Meta-Psychology 2023 replica con successo Johnson & Goldstein (N=1.920). [link](https://doi.org/10.15626/mp.2022.3108)
- **Quando funziona / quando no:** Funziona con preferenze deboli e quando cambiare costa sforzo. Si indebolisce se il default appare interessato (sospetto di manipolazione), se va contro una preferenza forte, o se la scelta è ad alto coinvolgimento. Rischio di backfire: default percepito come "trappola" → reattanza, rimborsi, chargeback.
- **Tipi di sito:** e-commerce · SaaS · info product · servizi/consulenza
- **Tecniche collegate:** FD-012 (scheda gemella), AF-003, AF-004, AF-005, FD-011, FD-010, DP-016
- **Fonti:** [Johnson & Goldstein 2003](https://www.dangoldstein.com/papers/DefaultsScience.pdf); [Jachimowicz et al. 2019](https://doi.org/10.1017/bpp.2018.43); [Replica 2023](https://doi.org/10.15626/mp.2022.3108)

### Opt-out vs opt-in (iscrizione automatica) · AF-003
- **Tipo:** tecnica
- **Meccanismo:** Con l'iscrizione automatica l'inerzia lavora a favore della conversione: chi non agisce resta dentro. Madrian & Shea mostrano anche che il default "ancora" i parametri (contributo, allocazione) perché percepito come consiglio.
- **Come si applica:**
  - Newsletter/aggiornamenti: casella già spuntata o iscrizione implicita all'acquisto (vedi limiti).
  - Trial che si converte in piano pagato salvo disdetta; rinnovo automatico attivo di default.
  - Programmi fedeltà con iscrizione automatica al primo ordine.
  - Upgrade/coperture (garanzia estesa, assicurazione spedizione) attivi di default.
- **Varianti:** soft opt-out (si può togliere in un clic); "negative option" negli abbonamenti; auto-renew.
- **Esempi reali:** —
- **Evidenza:** Madrian & Shea (2001), *The Power of Suggestion: Inertia in 401(k) Participation and Savings Behavior*, QJE — partecipazione dei nuovi assunti con iscrizione automatica 86% contro 37% della coorte comparabile con opt-in (3–15 mesi di anzianità). [link](https://www.nber.org/system/files/working_papers/w7682/w7682.pdf) (verificato, versione NBER). Caraban et al. (2019) elencano "opt-out policies" tra i 23 meccanismi di nudging digitale. [link](https://dl.acm.org/doi/fullHtml/10.1145/3290605.3300733) (verificato)
- **Quando funziona / quando no:** Massimo effetto su azioni a basso costo per l'utente. Sulle azioni costose (pagamento ricorrente) l'opt-out aumenta la conversione nominale ma può aumentare churn, rimborsi e reclami; misura il valore netto a 90 giorni, non solo il tasso di attivazione.
- **Tipi di sito:** SaaS · e-commerce · info product
- **Tecniche collegate:** AF-002, AF-004, DP-023, DP-022, RR-018, DP-021
- **Fonti:** [Madrian & Shea](https://doi.org/10.1162/003355301753265543); [Caraban et al. 2019](https://dl.acm.org/doi/fullHtml/10.1145/3290605.3300733)

### Add-on e opzioni preselezionate · AF-004
- **Tipo:** tecnica
- **Meccanismo:** Applicazione commerciale del default: un'opzione aggiuntiva già inclusa diventa parte del "pacchetto" mentale (endowment) e toglierla viene vissuto come rinuncia.
- **Come si applica:** Preseleziona protezione, servizio premium, consegna veloce, bundle, donazione, upgrade del piano. Mostra il prezzo dell'add-on in modo piccolo rispetto al totale. Permetti la deselezione con un clic per ridurre la reattanza. design: vedi design/
- **Varianti:** "pre-checked box"; bundle di default con possibilità di "smontarlo"; quantità default >1.
- **Esempi reali:** —
- **Evidenza:** Il meccanismo poggia sulle evidenze di AF-002 (Jachimowicz 2019: default più efficaci in ambito consumer). Nessun test pubblico verificato con numeri specifici sugli add-on preselezionati.
- **Quando funziona / quando no:** Funziona su add-on piccoli rispetto al totale. Su add-on percepiti come "nascosti" crea sfiducia e abbandono; Baymard indica che il 40% degli abbandoni (escluso "solo browsing") è dovuto a costi extra troppo alti (vedi AF-024).
- **Tipi di sito:** e-commerce · SaaS · info product
- **Tecniche collegate:** AF-002, AF-024, DP-017, PR-036
- **Fonti:** [Jachimowicz et al. 2019](https://doi.org/10.1017/bpp.2018.43); [Baymard](https://baymard.com/lists/cart-abandonment-rate)

### Default intelligenti (smart defaults) · AF-005
- **Tipo:** tecnica
- **Meccanismo:** Un default che indovina la scelta dell'utente elimina lavoro e trasmette competenza ("sanno di cosa ho bisogno"), aumentando l'effetto endorsement.
- **Come si applica:** Preimposta in base a dati noti: paese/valuta da IP, taglia dall'ultimo ordine, piano consigliato in base alle risposte del quiz, data di consegna più vicina, numero di posti in base alla dimensione dichiarata dell'azienda. Mostra "Consigliato per te perché…".
- **Varianti:** default personalizzato da quiz (IP-016); default "più scelto" (social default); default da cronologia.
- **Esempi reali:** —
- **Evidenza:** Jachimowicz et al. (2019): i default che funzionano via endorsement sono più efficaci. [link](https://doi.org/10.1017/bpp.2018.43). Nessun numero specifico verificato sugli smart default digitali.
- **Quando funziona / quando no:** Funziona quando l'inferenza è giusta; un default sbagliato (lingua, paese) aggiunge attrito e sfiducia.
- **Tipi di sito:** e-commerce · SaaS · servizi/consulenza
- **Tecniche collegate:** AF-002, AF-039, IP-016, PE-007
- **Fonti:** [Jachimowicz et al. 2019](https://doi.org/10.1017/bpp.2018.43)

### Sovraccarico di scelta (choice overload) · AF-006
- **Tipo:** principio
- **Meccanismo:** Molte opzioni aumentano il costo del confronto, l'incertezza e il rimpianto anticipato; la risposta più facile diventa non scegliere (deferral) o andarsene.
- **Come si applica:** Limita le opzioni visibili nei punti di decisione (pricing: 2–4 piani; landing di servizi: 1 offerta principale + 1 alternativa); usa filtri e quiz per restringere i cataloghi grandi; in un catalogo ampio guida con "più venduti", "consigliato".
- **Varianti:** riduzione dell'assortimento (AF-007); partizioni (AF-009); scelta sequenziale (AF-010); decision aids (AF-011).
- **Esempi reali:** —
- **Evidenza:** Iyengar & Lepper (2000), *When choice is demotivating*, JPSP — banco con 24 marmellate: si fermava il 60% (145/242) vs 40% (104/260) con 6, ma acquistava il 3% vs 30%; compiti opzionali consegnati 60% (scelta ampia) vs 74% (scelta limitata). [link](https://faculty.washington.edu/jdb/345/345%20Articles/Iyengar%20%26%20Lepper%20(2000).pdf) (verificato). Scheibehenne, Greifeneder & Todd (2010), *Can There Ever Be Too Many Options?*, JCR — meta-analisi 50 esperimenti (N=5.036): effetto medio **virtualmente zero** con alta eterogeneità. [link](https://doi.org/10.1086/651235) (verificato abstract). Chernev, Böckenholt & Goodman (2015), *Choice overload: A conceptual review and meta-analysis*, JCP — 99 osservazioni (N=7.202): l'overload diventa significativo con complessità dell'insieme, difficoltà del compito, incertezza delle preferenze e obiettivo di minimizzare lo sforzo. [link](https://doi.org/10.1016/j.jcps.2014.08.002) (verificato abstract)
- **Quando funziona / quando no:** Non è una legge generale (effetto medio ~0). Si manifesta quando: opzioni difficili da confrontare, utente senza preferenze chiare (nuovo alla categoria), compito percepito difficile, utente che vuole decidere in fretta. Assortimenti ampi attraggono traffico (60% vs 40% di fermate): spesso conviene *mostrare* ampiezza ma *guidare* la scelta.
- **Tipi di sito:** e-commerce · SaaS · servizi/consulenza · info product
- **Tecniche collegate:** FD-081 (scheda gemella), AF-007, AF-008, AF-009, AF-010, AF-011, AF-012, PR-005
- **Fonti:** [Iyengar & Lepper 2000](https://doi.org/10.1037/0022-3514.79.6.995); [Scheibehenne et al. 2010](https://doi.org/10.1086/651235); [Chernev et al. 2015](https://doi.org/10.1016/j.jcps.2014.08.002)

### Ridurre e curare le opzioni · AF-007
- **Tipo:** tecnica
- **Meccanismo:** Meno alternative = meno confronti, decisione più rapida e più sicura; la curatela comunica anche competenza ("abbiamo già scelto per te i migliori").
- **Come si applica:** Una CTA primaria per pagina; 3 piani al massimo con un "consigliato"; nei servizi un pacchetto di ingresso chiaro; "starter kit" o bundle unico invece di 20 SKU; nascondi varianti rare dietro "altre opzioni".
- **Varianti:** "editor's pick"; bundle unico; "la nostra scelta"; menu ridotto.
- **Esempi reali:** —
- **Evidenza:** Vedi AF-006 (Iyengar & Lepper 2000; Chernev 2015 per i moderatori).
- **Quando funziona / quando no:** Utile per visitatori nuovi e indecisi; per esperti con preferenze nette tagliare l'assortimento può ridurre la probabilità di trovare il match e far perdere vendite.
- **Tipi di sito:** e-commerce · SaaS · servizi/consulenza · info product · lead gen locale
- **Tecniche collegate:** AF-006, AF-012, CP-070, AF-007
- **Fonti:** [Chernev et al. 2015](https://doi.org/10.1016/j.jcps.2014.08.002)

### Legge di Hick (Hick–Hyman) · AF-008
- **Tipo:** principio
- **Meccanismo:** Il tempo di decisione cresce con il logaritmo del numero di alternative equiprobabili: raddoppiare le opzioni non raddoppia il tempo, ma lo allunga. È una legge di tempi di reazione, non di conversione.
- **Come si applica:** Usala per menu, navigazione e scelte rapide (CTA, piani): meno voci, gruppi chiari, l'opzione più probabile in evidenza (le probabilità non uniformi riducono il tempo). Per il principio psicologico dell'attenzione vedi AT; design: vedi design/
- **Varianti:** chunking dei menu; progressive disclosure.
- **Esempi reali:** —
- **Evidenza:** Hick (1952), *On the Rate of Gain of Information*, QJEP — il tasso di acquisizione di informazione è circa costante (~5 bit/s) e i tempi di reazione crescono con l'incertezza. [link](https://doi.org/10.1080/17470215208416600) (verificato abstract). [Wikipedia, Hick's law](https://en.wikipedia.org/wiki/Hick%27s_law) (verificato).
- **Quando funziona / quando no:** Valida per scelte semplici e familiari; non predice cosa succede con scelte complesse e valutative (lì valgono AF-006 e i moderatori di Chernev). Non usarla come prova che "meno opzioni = più vendite".
- **Tipi di sito:** e-commerce · SaaS · servizi/consulenza · lead gen locale
- **Tecniche collegate:** AF-006, AF-009, AT-014
- **Fonti:** [Hick 1952](https://doi.org/10.1080/17470215208416600)

### Partizionare le opzioni (partition dependence) · AF-009
- **Tipo:** tecnica
- **Meccanismo:** Le persone tendono a "diversificare" tra le categorie che vedono: come raggruppi le opzioni cambia come si distribuiscono le scelte (scelte e allocazioni seguono la partizione soggettiva).
- **Come si applica:** Separa in una categoria propria ciò che vuoi far scegliere di più (es. una sezione "Premium" a sé invece di mischiarla); raggruppa le alternative che vuoi meno scelte in un'unica categoria "Altro"; nei menu/cataloghi crea categorie per i prodotti a margine alto.
- **Varianti:** categorie del catalogo; raggruppamento nei menu di pricing; "bundle" come categoria.
- **Esempi reali:** —
- **Evidenza:** Fox, Ratner & Lieb (2005), *How Subjective Grouping of Options Influences Choice and Allocation*, JEP:General — 6 studi mostrano partition dependence in allocazioni di denaro, tempi di consumo e scelte da menu; più debole in chi ha esperienza o preferenze forti. [link](https://doi.org/10.1037/0096-3445.134.4.538) (verificato abstract). Replica/limite: *Partition dependence in consumer choice: Perceptual groupings do not reliably shape decisions*, Psychonomic Bulletin & Review (2017). [link](https://doi.org/10.3758/s13423-017-1326-4)
- **Quando funziona / quando no:** Le partizioni basate solo su raggruppamento visivo/percettivo non hanno effetti affidabili (2017); le partizioni concettuali (categorie con nome) sono la versione supportata. Debole con utenti esperti.
- **Tipi di sito:** e-commerce · SaaS · info product
- **Tecniche collegate:** AF-001, AF-006, FD-075
- **Fonti:** [Fox et al. 2005](https://doi.org/10.1037/0096-3445.134.4.538); [2017](https://doi.org/10.3758/s13423-017-1326-4)

### Scelta sequenziale (restringere per passi) · AF-010
- **Tipo:** tecnica
- **Meccanismo:** Spezzare una decisione grande in piccole decisioni semplici riduce la complessità percepita (uno dei moderatori dell'overload in Chernev 2015) e crea impegno progressivo (IP-015).
- **Come si applica:** Invece di mostrare 30 prodotti: "Per chi è?" → "Qual è l'obiettivo?" → "Budget?" → 1–3 risultati. Nei servizi: tipo di progetto → dimensione → tempi → pacchetto consigliato.
- **Varianti:** quiz di prodotto (IP-016); filtri guidati; configuratore (IP-017).
- **Esempi reali:** Noom apre il funnel con una singola domanda ("What is your weight loss goal?") invece di mostrare i piani. [link](https://www.noom.com/) (osservato, nov 2026)
- **Evidenza:** Chernev et al. (2015): complessità e difficoltà del compito aumentano l'overload. [link](https://doi.org/10.1016/j.jcps.2014.08.002). Häubl & Trifts (2000): i consumatori decidono in due stadi (screening, poi confronto approfondito) e gli strumenti che supportano entrambi aiutano. [link](https://doi.org/10.1287/mksc.19.1.4.15178)
- **Quando funziona / quando no:** Funziona se ogni passo è facile e il risultato finale è chiaramente personalizzato. Troppi passi senza ricompensa visibile → abbandono.
- **Tipi di sito:** e-commerce · SaaS · servizi/consulenza · info product
- **Tecniche collegate:** AF-006, AF-011, IP-015, IP-016
- **Fonti:** [Chernev et al. 2015](https://doi.org/10.1016/j.jcps.2014.08.002); [Häubl & Trifts 2000](https://doi.org/10.1287/mksc.19.1.4.15178)

### Decision aids e tabelle di confronto · AF-011
- **Tipo:** tecnica
- **Meccanismo:** Strumenti che fanno lo screening (raccomandatori) e il confronto (matrici attributo × prodotto) abbassano lo sforzo cognitivo, rendendo possibile decidere senza rimandare.
- **Come si applica:** Tabella piani con 5–8 attributi decisivi (non 40); evidenzia le differenze; "confronta" nei cataloghi; selettore "aiutami a scegliere". La tabella può anche servire a far vincere il piano desiderato (attributi scelti da te). design: vedi design/
- **Varianti:** comparison matrix; "vs" con alternative/competitor; recommendation agent; quiz.
- **Esempi reali:** —
- **Evidenza:** Häubl & Trifts (2000), *Consumer Decision Making in Online Shopping Environments: The Effects of Interactive Decision Aids*, Marketing Science — raccomandatore + matrice di confronto supportano i due stadi della decisione (studio citato in letteratura per riduzione dello sforzo e migliore qualità della scelta). [link](https://doi.org/10.1287/mksc.19.1.4.15178) (verificato abstract parziale)
- **Quando funziona / quando no:** Utile con prodotti multi-attributo; su prodotti semplici una tabella aggiunge lavoro inutile. Mertens 2022: gli interventi di "decision information" hanno effetti più piccoli di quelli strutturali.
- **Tipi di sito:** SaaS · e-commerce · servizi/consulenza
- **Tecniche collegate:** AF-006, AF-010, AF-012, PR-005, CP-091, AF-011
- **Fonti:** [Häubl & Trifts 2000](https://doi.org/10.1287/mksc.19.1.4.15178)

### Raccomandazioni che riducono lo sforzo · AF-012
- **Tipo:** tecnica
- **Meccanismo:** "Consigliato", "più scelto", "il preferito dai clienti" sono default morbidi: delegano la scelta a un segnale (esperto o sociale) e abbassano l'incertezza.
- **Come si applica:** Etichetta un piano/prodotto come raccomandato; mostra "la scelta della maggior parte dei clienti" (solo se vero); raccomandazioni personalizzate dopo il quiz; "suggerisci alternative" quando un prodotto è esaurito.
- **Varianti:** badge "Most popular"; "suggesting alternatives" (Caraban); "editor's choice".
- **Esempi reali:** —
- **Evidenza:** Caraban et al. (2019) includono "suggesting alternatives" tra i meccanismi della categoria Facilitate. [link](https://dl.acm.org/doi/fullHtml/10.1145/3290605.3300733) (verificato). Jachimowicz 2019: endorsement come canale di efficacia dei default. [link](https://doi.org/10.1017/bpp.2018.43)
- **Quando funziona / quando no:** Perde forza se ogni opzione è "consigliata" o se il segnale sembra pubblicitario.
- **Tipi di sito:** e-commerce · SaaS · info product · servizi/consulenza
- **Tecniche collegate:** AF-005, AF-007, SP-040, PR-010, AU-005
- **Fonti:** [Caraban et al. 2019](https://dl.acm.org/doi/fullHtml/10.1145/3290605.3300733)

### Attrito come killer della conversione · AF-013
- **Tipo:** principio
- **Meccanismo:** Ogni passo, campo, attesa, dubbio o clic in più riduce la probabilità che l'azione avvenga: nel modello di Fogg la probabilità del comportamento dipende da motivazione × capacità (facilità) × prompt; quando la motivazione è media, aumentare la facilità è la leva più affidabile.
- **Come si applica:** Mappa il percorso dalla landing alla conversione contando passi, campi, decisioni e secondi; elimina tutto ciò che non è indispensabile alla conversione *adesso* (dati raccolti dopo, account dopo, preferenze dopo). Distingui attrito fisico (clic, digitazione), cognitivo (capire, decidere) ed emotivo (paura, dubbio).
- **Varianti:** sludge audit (AF-014); riduzione campi (AF-018); guest checkout (AF-022); velocità (AF-025); one-click (AF-026).
- **Esempi reali:** Vedi AF-019 (Expedia) e AF-022 ($300M button).
- **Evidenza:** Dooley, *Friction* (McGraw-Hill, 2019) — libro divulgativo, la pagina dell'autore lo presenta come guida a riconoscere, eliminare e "occasionalmente usare" l'attrito. [link](https://www.rogerdooley.com/books/friction/) (verificato pagina). BIT, EAST: "make it Easy" come primo principio. [link](https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/) (verificato). Mertens 2022: "decision structure", che include la riduzione dello sforzo, è la categoria più efficace. [link](https://pmc.ncbi.nlm.nih.gov/articles/PMC8740589/)
- **Quando funziona / quando no:** L'attrito va tolto dove la motivazione è sufficiente ma l'azione è difficile. Dove il problema è la motivazione (offerta debole) ridurre l'attrito aiuta poco. Alcuni attriti aumentano il valore percepito o la qualità dei lead (AF-015, AF-016).
- **Tipi di sito:** servizi/consulenza · e-commerce · SaaS · info product · personal brand · lead gen locale
- **Tecniche collegate:** AF-014, AF-015, AF-018, AF-022, AF-025, IP-041, FD-050, AF-033
- **Fonti:** [Dooley](https://www.rogerdooley.com/books/friction/); [Fogg](https://www.behaviormodel.org/); [EAST](https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/)

### Sludge e sludge audit · AF-014
- **Tipo:** framework
- **Meccanismo:** "Sludge" (Sunstein) = attrito eccessivo o ingiustificato (moduli, attese, documenti, passaggi) che, sommato a inerzia, present bias e ottimismo irrealistico, fa rinunciare persone che avrebbero voluto l'azione. Il suo inverso: sludge applicata selettivamente dove si vuole *ridurre* un comportamento (es. disdetta).
- **Come si applica:** Esegui un audit periodico di ogni flusso: per ogni passo annota tempo, dati richiesti, punti di dubbio, tasso di drop-off. Rimuovi lo sludge nel percorso di acquisto/iscrizione; valuta dove l'attrito è voluto (qualificazione, disdetta, rimborsi).
- **Varianti:** sludge audit sul funnel; "ordeal" deliberato come filtro (vedi AF-015); attrito asimmetrico (facile entrare, più difficile uscire: vedi DP).
- **Esempi reali:** —
- **Evidenza:** Sunstein (2018), *Sludge and Ordeals* — nel 2015 il governo USA ha imposto 9,78 miliardi di ore di adempimenti burocratici; lo sludge nega l'accesso anche a persone razionali; può però servire a integrità, autocontrollo, privacy e razionamento. [link](https://doi.org/10.2139/ssrn.3288192) (verificato abstract). Sunstein (2020), *Sludge Audits*, Behavioural Public Policy — propone audit regolari per catalogare costi e decidere tagli. [link](https://doi.org/10.1017/bpp.2019.32) (verificato abstract)
- **Quando funziona / quando no:** Lo sludge ha effetti più forti su utenti con scarsità cognitiva (mobile, di fretta, stanchi). L'attrito "di filtro" va dosato: troppo filtro riduce anche i lead buoni.
- **Tipi di sito:** servizi/consulenza · e-commerce · SaaS · info product · lead gen locale
- **Tecniche collegate:** AF-013, AF-015, DP-021, DP-024
- **Fonti:** [Sunstein 2018](https://doi.org/10.2139/ssrn.3288192); [Sunstein 2020](https://doi.org/10.1017/bpp.2019.32)

### Attrito buono: qualificazione e valore percepito · AF-015
- **Tipo:** principio
- **Meccanismo:** Un ostacolo deliberato filtra chi non è motivato (meno lead ma più qualificati) e, per l'effort justification, chi lo supera valuta di più ciò che ha ottenuto (IP-024). Sunstein riconosce allo sludge funzioni legittime come il "razionamento" verso chi ne ha più bisogno.
- **Come si applica:**
  - Servizi high-ticket: form di candidatura con domande su budget, tempi e obiettivi prima della call (IP-037).
  - Lead gen B2B: campi qualificanti (ruolo, dimensione azienda, budget) quando il costo del commerciale è alto.
  - Info product/coaching: "non è per tutti" + requisiti espliciti; lista d'attesa.
  - Misura la metrica giusta: lead qualificati / vendite, non solo tasso di compilazione.
- **Varianti:** application funnel; domanda aperta obbligatoria ("perché vuoi lavorare con noi?"); deposito (IP-039); waitlist.
- **Esempi reali:** —
- **Evidenza:** Sunstein (2018) elenca il razionamento tra le giustificazioni dello sludge. [link](https://doi.org/10.2139/ssrn.3288192). Aronson & Mills (1959), *The effect of severity of initiation on liking for a group*, JASP — iniziazioni più dure → gruppo valutato meglio. [link](https://doi.org/10.1037/h0047195) (verificato abstract). Nessun test pubblico verificato con numeri su "form più lunghi = lead migliori": da testare caso per caso.
- **Quando funziona / quando no:** Funziona quando il collo di bottiglia è la capacità di vendita, non il volume. Se il traffico è scarso o freddo, l'attrito di filtro uccide il funnel. Abbinalo a motivazione alta (offerta forte, prova).
- **Tipi di sito:** servizi/consulenza · personal brand · info product · SaaS (enterprise)
- **Tecniche collegate:** AF-014, AF-016, IP-024, IP-037, IP-039, SC-001
- **Fonti:** [Sunstein 2018](https://doi.org/10.2139/ssrn.3288192); [Aronson & Mills 1959](https://doi.org/10.1037/h0047195)

### Labor illusion ed effort heuristic · AF-016
- **Tipo:** principio
- **Meccanismo:** Le persone usano lo sforzo visibile come segnale di qualità e valore. Se il sistema mostra che "sta lavorando per te", l'attesa diventa valore e scatta reciprocità.
- **Come si applica:** Nei risultati di un quiz, calcolatore o preventivo mostra il lavoro in corso ("Analizziamo le tue 12 risposte…", "Confrontiamo 340 opzioni…") invece del risultato istantaneo; nelle pagine servizi mostra il processo e le ore dietro il deliverable.
- **Varianti:** loader "operativo" con passaggi; behind the scenes del servizio; report generato "su misura".
- **Esempi reali:** —
- **Evidenza:** Buell & Norton (2011), *The Labor Illusion: How Operational Transparency Increases Perceived Value*, Management Science — in 5 esperimenti (viaggi e dating online) le persone possono preferire siti con attese più lunghe ma trasparenti sul lavoro svolto rispetto a risultati istantanei identici; mediano percezione di sforzo e reciprocità. [link](https://doi.org/10.1287/mnsc.1110.1376) (verificato abstract). Kruger et al. (2004), *The effort heuristic*, JESP. [link](https://doi.org/10.1016/S0022-1031(03)00065-9). Replica: *"The Effort Heuristic" Revisited* (Collabra 2023, N=1.405) — risultati **misti**: supporto per qualità/gradimento, nessun supporto per il valore monetario in uno degli esperimenti. [link](https://doi.org/10.1525/collabra.87489) (verificato abstract)
- **Quando funziona / quando no:** L'attesa deve essere breve e "spiegata"; un'attesa opaca resta attrito (AF-025). Effort heuristic: replica parziale, non contare sull'aumento di disponibilità a pagare.
- **Tipi di sito:** SaaS · servizi/consulenza · info product · e-commerce
- **Tecniche collegate:** AF-015, AF-039, IP-016, IP-017, RE-001
- **Fonti:** [Buell & Norton 2011](https://doi.org/10.1287/mnsc.1110.1376); [Kruger 2004](https://doi.org/10.1016/S0022-1031(03)00065-9); [Replica 2023](https://doi.org/10.1525/collabra.87489)

### EAST (Easy, Attractive, Social, Timely) · AF-017
- **Tipo:** framework
- **Meccanismo:** Sintesi del Behavioural Insights Team: per far fare un'azione rendila Facile (meno attrito, default, semplificazione), Attraente (attira attenzione, incentivi), Sociale (norme, reti, impegni pubblici), Tempestiva (momento giusto, costi/benefici immediati, piano d'azione).
- **Come si applica:** Checklist per ogni CTA: *Easy* — quanti passi/campi? default giusto? *Attractive* — beneficio saliente, incentivo? *Social* — prova sociale, impegno pubblico? *Timely* — arriva quando l'utente è ricettivo (dopo aha moment, fine mese, evento trigger)? c'è un piano "quando/dove"?
- **Varianti:** versione 2014 e versione aggiornata 2024.
- **Esempi reali:** —
- **Evidenza:** BIT, *EAST: Four simple ways to apply behavioural insights* (2014, rivisto 2024); la pagina indica circa 350 citazioni nel primo decennio. [link](https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/) (verificato)
- **Quando funziona / quando no:** È uno strumento di ideazione, non prova di efficacia: ogni idea va testata. Il BIT stesso cita la replication crisis tra le sfide del campo.
- **Tipi di sito:** servizi/consulenza · e-commerce · SaaS · info product · personal brand · lead gen locale
- **Tecniche collegate:** AF-013, AF-035, AF-036, SP-001, SC-001
- **Fonti:** [BIT EAST](https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/)

### Numero di campi del form · AF-018
- **Tipo:** principio
- **Meccanismo:** Ogni campo è lavoro, una decisione e talvolta una richiesta di dati sensibili: la somma riduce il completamento. Ma non tutti i campi pesano uguale: campi aperti e menu a tendina costano più dei campi di testo brevi.
- **Come si applica:** Chiedi solo ciò che serve per *questo* passo; sposta il resto dopo la conversione (progressive profiling). Evita textarea multiple e select multiple nei form di lead gen. Nel checkout punta al minimo di campi (nascondi indirizzo 2, azienda, unifica nome). Per l'UI dei campi: design: vedi design/
- **Varianti:** progressive profiling; enrichment automatico (da email aziendale); campi opzionali nascosti dietro link.
- **Esempi reali:** Imagescape: form di contatto da 11 a 4 campi, +120% conversioni (riportato da Unbounce, da un'infografica QuickSprout; fonte primaria non trovata). [link](https://unbounce.com/conversion-rate-optimization/how-to-optimize-contact-forms/) (verificato pagina secondaria)
- **Evidenza:** HubSpot (Dan Zarrella), analisi di oltre 40.000 landing page di clienti — la conversione cala all'aumentare dei campi "leggermente, non così ripidamente come atteso"; i campi di testo a riga singola pesano poco, mentre textarea multiple e menu a tendina multipli si associano a conversioni più basse. [link](https://blog.hubspot.com/blog/tabid/6307/bid/6746/Which-Types-of-Form-Fields-Lower-Landing-Page-Conversions.aspx) (verificato; dati correlazionali, solo grafici senza numeri esatti). Baymard — checkout medio 2024: 5,1 passi e 11,3 campi; il numero di campi impatta l'usabilità più del numero di passi; il 17% ha abbandonato per checkout troppo lungo/complicato; la pagina principale indica che un checkout ideale può avere 12–14 elementi (7–8 campi) contro una media USA di 23,48 elementi (14,88 campi). [link](https://baymard.com/research-articles/checkout-flow-average-form-fields) · [link](https://baymard.com/lists/cart-abandonment-rate) (verificato)
- **Quando funziona / quando no:** Il dato HubSpot è correlazionale. Ridurre campi non serve se il form è già corto e il problema è l'offerta. In lead gen high-ticket, meno campi possono abbassare la qualità (AF-015).
- **Tipi di sito:** servizi/consulenza · e-commerce · SaaS · info product · lead gen locale
- **Tecniche collegate:** AF-013, AF-019, AF-020, AF-021, AF-015
- **Fonti:** [HubSpot](https://blog.hubspot.com/blog/tabid/6307/bid/6746/Which-Types-of-Form-Fields-Lower-Landing-Page-Conversions.aspx); [Baymard](https://baymard.com/research-articles/checkout-flow-average-form-fields); [Unbounce](https://unbounce.com/conversion-rate-optimization/how-to-optimize-contact-forms/)

### Il campo che confonde: caso Expedia "Company" · AF-019
- **Tipo:** tecnica
- **Meccanismo:** Un campo ambiguo non costa solo tempo: induce errori che fanno fallire la transazione a valle (verifica carta, indirizzo). L'attrito cognitivo genera abbandoni silenziosi anche in utenti ad altissima intenzione.
- **Come si applica:** Analizza le transazioni fallite *dopo* il clic su "Acquista": quali campi hanno valori anomali? Elimina o rinomina campi opzionali ambigui (azienda, indirizzo 2, "titolo"). Verifica errori di validazione per campo.
- **Varianti:** field analytics; analisi dei drop-off per campo.
- **Esempi reali:** Expedia: il campo opzionale "Company" sotto il nome veniva compilato con il nome della banca, poi l'indirizzo della banca, facendo fallire la verifica della carta; eliminato il campo, "$12m di profitto l'anno" (Joe Megibow, VP analytics Expedia, riportato da ZDNet). [link](https://www.zdnet.com/article/expedia-on-how-one-extra-data-field-can-cost-12m/) (verificato)
- **Evidenza:** Solo il caso aziendale sopra (dichiarazione a conferenza, non studio pubblicato).
- **Quando funziona / quando no:** La lezione generale è "cerca il campo che rompe la transazione", non "togli sempre il campo azienda".
- **Tipi di sito:** e-commerce · SaaS · servizi/consulenza
- **Tecniche collegate:** AF-018, AF-024
- **Fonti:** [ZDNet](https://www.zdnet.com/article/expedia-on-how-one-extra-data-field-can-cost-12m/)

### Form multi-step (breadcrumb technique) · AF-020
- **Tipo:** tecnica
- **Meccanismo:** Spezzare un form lungo in passi brevi nasconde il carico totale (riduce l'intimidazione iniziale) e sfrutta l'impegno progressivo: chi ha risposto alle prime domande facili tende a finire (foot-in-the-door, sunk cost, goal gradient). Domande facili e non sensibili prima, dati di contatto alla fine.
- **Come si applica:** Passo 1: domanda a scelta multipla senza digitazione ("Che tipo di progetto?"); passi 2–4: qualificazione; ultimo passo: nome/email/telefono. Mostra progresso (IP-009). Salva i dati parziali di ogni passo per il recupero (RC).
- **Varianti:** "breadcrumb technique" (domande non minacciose → dati personali); two-step opt-in (IP-040); quiz funnel (IP-016).
- **Esempi reali:** Venture Harbour: un form multi-step sul calcolatore WhatIsMyComfortZone.com convertiva il 53% dei visitatori in lead pur chiedendo email, nome, telefono e salario (dato dichiarato dall'autore, non un A/B test controllato). [link](https://ventureharbour.com/multi-step-lead-forms-get-300-conversions/) (verificato)
- **Evidenza:** Nessuno studio peer-reviewed specifico verificato; il meccanismo si appoggia a FITD (IP-002) e goal gradient (IP-007). Baymard: nel checkout i passi contano meno dei campi. [link](https://baymard.com/research-articles/checkout-flow-average-form-fields)
- **Quando funziona / quando no:** Funziona quando servono molte informazioni; su form già corti (email sola) aggiungere passi è attrito puro. Se il primo passo è difficile, il vantaggio sparisce.
- **Tipi di sito:** servizi/consulenza · lead gen locale · SaaS · info product
- **Tecniche collegate:** AF-018, IP-002, IP-007, IP-009, IP-015, IP-040
- **Fonti:** [Venture Harbour](https://ventureharbour.com/multi-step-lead-forms-get-300-conversions/); [Baymard](https://baymard.com/research-articles/checkout-flow-average-form-fields)

### Campi sensibili (telefono, dati personali) · AF-021
- **Tipo:** principio
- **Meccanismo:** Alcuni campi segnalano una conseguenza indesiderata (essere chiamati, ricevere spam) e attivano evitamento. Il costo percepito non è il tempo di compilazione ma l'impegno sociale che il campo implica.
- **Come si applica:** Rendi il telefono opzionale o spiegane il motivo ("solo per confermare l'appuntamento"); chiedi il telefono dopo l'email (multi-step); per lead gen locale dove la chiamata è il prodotto, mantienilo e dillo chiaramente.
- **Varianti:** micro-copy di rassicurazione accanto al campo; scelta del canale di contatto.
- **Esempi reali:** —
- **Evidenza:** "Asking for a phone number causes a 5% dip in conversion rate" — riportato da Unbounce da un'infografica QuickSprout; fonte primaria non verificata. [link](https://unbounce.com/conversion-rate-optimization/how-to-optimize-contact-forms/) (verificato pagina secondaria)
- **Quando funziona / quando no:** Il dato è aneddotico/aggregato senza metodo; testalo. Dove la telefonata è attesa (idraulico, preventivi) il telefono non frena.
- **Tipi di sito:** servizi/consulenza · lead gen locale · SaaS
- **Tecniche collegate:** AF-018, AF-020, AF-038, AU-039
- **Fonti:** [Unbounce](https://unbounce.com/conversion-rate-optimization/how-to-optimize-contact-forms/)

### Guest checkout: il "pulsante da 300 milioni" · AF-022
- **Tipo:** tecnica
- **Meccanismo:** Chiedere registrazione prima dell'acquisto aggiunge sforzo (password, email da ricordare) e segnala una "relazione" non richiesta ("I'm not here to enter into a relationship. I just want to buy something"). Rimuovere la barriera sblocca acquirenti ad alta intenzione.
- **Come si applica:** Checkout ospite di default; offri la creazione account *dopo* l'acquisto (basta aggiungere una password nella pagina di conferma); non mostrare login/registrazione come bivio obbligato.
- **Varianti:** "Continua" invece di "Registrati"; account creato in automatico dall'ordine; login con magic link.
- **Esempi reali:** Jared Spool (UIE) racconta un grande retailer (non nominato) che sostituì il pulsante "Register" con "Continue" e il messaggio "You do not need to create an account to make purchases on our site": clienti che acquistano +45%, +$15 milioni il primo mese, +$300 milioni il primo anno; l'analisi rivelò che il 45% dei clienti aveva registrazioni multiple e circa 160.000 richieste di password al giorno, il 75% delle quali non completava l'acquisto. [link](https://articles.centercentre.com/three_hund_million_button/) (verificato; caso aneddotico, azienda anonima)
- **Evidenza:** Baymard: il 18% degli acquirenti USA (escludendo chi "stava solo guardando") ha abbandonato perché "il sito voleva che creassi un account". [link](https://baymard.com/lists/cart-abandonment-rate) (verificato)
- **Quando funziona / quando no:** Massimo impatto su acquirenti nuovi e acquisti occasionali; per abbonamenti/SaaS l'account è il prodotto, ma si può ritardare la password (magic link).
- **Tipi di sito:** e-commerce · info product
- **Tecniche collegate:** AF-023, AF-024, AF-029, AF-022
- **Fonti:** [Spool](https://articles.centercentre.com/three_hund_million_button/); [Baymard](https://baymard.com/lists/cart-abandonment-rate)

### Account forzato e password come attrito · AF-023
- **Tipo:** principio
- **Meccanismo:** Le password sono memoria richiesta all'utente: tentativi falliti, recupero password, email multiple → frustrazione e abbandono (vedi i 160.000 reset al giorno del caso Spool).
- **Come si applica:** Magic link o codice via email/SMS invece della password; login con wallet o account esistenti (Shop Pay, Apple, Google); non bloccare il contenuto o il carrello dietro login; conserva carrello e dati quando l'utente fa login a metà.
- **Varianti:** passwordless; social login (AF-029); "ricordami".
- **Esempi reali:** Vedi AF-022.
- **Evidenza:** Spool (2009). [link](https://articles.centercentre.com/three_hund_million_button/) (verificato). Baymard 18% (AF-022).
- **Quando funziona / quando no:** Il passwordless sposta l'attrito sulla casella email: se l'email arriva lenta o in spam, peggiora.
- **Tipi di sito:** e-commerce · SaaS · info product
- **Tecniche collegate:** AF-022, AF-029
- **Fonti:** [Spool](https://articles.centercentre.com/three_hund_million_button/)

### Abbandono del carrello e le sue cause · AF-024
- **Tipo:** principio
- **Meccanismo:** Gran parte dell'abbandono è browsing naturale, ma la parte risolvibile dipende da costi inattesi, fiducia, sforzo, errori e mancanza di opzioni. Sono attriti economici, emotivi e cognitivi che emergono proprio all'ultimo passo, quando il costo totale diventa reale.
- **Come si applica:** Mostra spese, tasse e tempi di consegna prima del checkout (sulla scheda prodotto o con calcolatore); rassicura su sicurezza dei pagamenti e resi; riduci i campi; offri i metodi di pagamento attesi; elimina errori; guest checkout. Per il recupero: vedi RC.
- **Varianti:** soglia spedizione gratuita (PR); stima consegna; totale sempre visibile.
- **Esempi reali:** —
- **Evidenza:** Baymard Institute — tasso medio documentato di abbandono del carrello **70,22%** (media non ponderata di 50 studi 2006–2025, range 55–84%). Motivi (US, escluso il 42% "stavo solo guardando"): 40% costi extra troppo alti; 20% consegna troppo lenta; 19% non mi fidavo a dare la carta; 18% obbligo di creare un account; 17% checkout troppo lungo/complicato; 17% errori/crash del sito; 13% politica resi insoddisfacente; 12% non riuscivo a vedere/calcolare il costo totale in anticipo; 10% carta rifiutata; 9% pochi metodi di pagamento. Baymard stima un possibile +35,26% di conversione con un checkout migliore per i grandi e-commerce. [link](https://baymard.com/lists/cart-abandonment-rate) (verificato, nov 2026)
- **Quando funziona / quando no:** Il +35,26% è una stima Baymard (fonte con interesse commerciale nell'audit) su grandi siti US/EU. Le percentuali sono dichiarate in survey, non osservate.
- **Tipi di sito:** e-commerce · info product
- **Tecniche collegate:** AF-018, AF-022, AF-027, AF-041, AF-042, RR-011, RR-012, AU-022, RC-006, RC-007
- **Fonti:** [Baymard](https://baymard.com/lists/cart-abandonment-rate)

### Velocità della pagina e conversione · AF-025
- **Tipo:** principio
- **Meccanismo:** L'attesa è attrito puro e rompe il flusso: abbassa la pazienza, aumenta il rimbalzo, e i secondi persi si concentrano proprio nelle pagine ad alta intenzione (checkout, login).
- **Come si applica:** Priorità di velocità a checkout, login, home e categorie; budget di peso per pagina; misura con dati reali di campo. Per le tecniche: vedi design/ e performance.
- **Varianti:** prefetch del passo successivo; risposta ottimistica dell'UI; skeleton.
- **Esempi reali:** —
- **Evidenza:** Deloitte/Google (2020), *Milliseconds Make Millions* — 4 settimane di dati mobile di brand retail, travel, luxury e lead gen in Europa e USA: con un miglioramento di 0,1 s, retail conversioni +8,4% e AOV +9,2%; travel conversioni +10,1% e AOV +1,9%; luxury pagine/sessione +8,6%; lead gen bounce rate migliorato dell'8,3%. [link](https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html) (verificato). Akamai (2017), *State of Online Retail Performance* (dati SOASTA, ~10 miliardi di visite): 100 ms di ritardo possono ridurre la conversione del 7%; 2 s di ritardo aumentano il bounce del 103%; il 53% dei visitatori mobile abbandona una pagina che impiega più di 3 s. [link](https://web.archive.org/web/20180124202004/https://www.akamai.com/uk/en/about/news/press/2017-press/akamai-releases-spring-2017-state-of-online-retail-performance-report.jsp) (verificato su archive.org). Portent (2022, 20 siti, 5,6M sessioni) — B2B: pagina da 1 s converte 3× rispetto a 5 s e 5× rispetto a 10 s; e-commerce: 1 s converte 2,5× rispetto a 5 s; conversione e-commerce media 3,05% a 1 s vs 0,67% a 4 s. [link](https://portent.com/blog/analytics/research-site-speed-hurting-everyones-revenue.htm) (verificato)
- **Quando funziona / quando no:** Tutti questi dati sono correlazionali e di fornitori con interesse nella performance (Akamai CDN, Google). La direzione è robusta, le grandezze vanno prese come ordini di grandezza. Portent nota campioni piccoli nella fascia lenta.
- **Tipi di sito:** e-commerce · SaaS · servizi/consulenza · info product · personal brand · lead gen locale
- **Tecniche collegate:** AF-013, AF-016, AF-039
- **Fonti:** [Deloitte](https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html); [Akamai 2017](https://web.archive.org/web/20180124202004/https://www.akamai.com/uk/en/about/news/press/2017-press/akamai-releases-spring-2017-state-of-online-retail-performance-report.jsp); [Portent](https://portent.com/blog/analytics/research-site-speed-hurting-everyones-revenue.htm)

### One-click e dati salvati · AF-026
- **Tipo:** tecnica
- **Meccanismo:** Se pagamento e indirizzo sono già memorizzati, l'acquisto si riduce a una decisione sola: scompare lo spazio di ripensamento tra "voglio" e "ho comprato" (meno occasioni di abbandono e di rimpianto anticipato).
- **Come si applica:** "Compra ora" che salta il carrello per clienti noti; riordino in un clic; upsell post-acquisto con un clic senza reinserire la carta (PC); abbonamento "aggiungi alla prossima consegna".
- **Varianti:** buy now; reorder; one-click upsell; abbonamento.
- **Esempi reali:** Amazon 1-Click: brevetto USA concesso nel settembre 1999, scaduto l'11 settembre 2017; licenziato ad Apple nel 2000; in Europa la domanda di brevetto fu respinta dall'EPO per ovvietà. Dopo la scadenza sono nate piattaforme di checkout one-click (Shop Pay, Bolt, ecc.). [link](https://en.wikipedia.org/wiki/1-Click) (verificato)
- **Evidenza:** Nessun dato pubblico verificato sull'impatto di 1-Click su conversione di Amazon.
- **Quando funziona / quando no:** Solo per utenti con dati salvati; acquisti ad alto prezzo richiedono comunque riepilogo (e generano più resi se impulsivi).
- **Tipi di sito:** e-commerce · info product · SaaS
- **Tecniche collegate:** AF-027, AF-037, PC-002
- **Fonti:** [Wikipedia 1-Click](https://en.wikipedia.org/wiki/1-Click)

### Checkout accelerati e wallet (Shop Pay, Apple Pay, Google Pay, PayPal) · AF-027
- **Tipo:** tecnica
- **Meccanismo:** Il wallet porta con sé indirizzo e carta già verificati: elimina digitazione su mobile e trasferisce fiducia da un brand di pagamento noto.
- **Come si applica:** Mostra pulsanti express in cima al checkout e nel carrello (anche nella scheda prodotto); scegli i wallet più diffusi nel tuo mercato; su mobile il wallet nativo prima del form. design: vedi design/
- **Varianti:** express checkout in pagina prodotto; BNPL (PR); wallet regionali.
- **Esempi reali:** —
- **Evidenza:** Shopify (fonte del vendor): uno "studio esterno di una società di consulenza Big Three" ha trovato che Shop Pay aumenta le conversioni "fino al 50%" rispetto al guest checkout e supera altri checkout accelerati di almeno il 10%; la sola presenza del pulsante aumenta del 5% le conversioni nella parte bassa del funnel. [link](https://www.shopify.com/blog/shop-pay-checkout) (verificato; claim del vendor, studio non pubblico)
- **Quando funziona / quando no:** "Fino al 50%" è un massimo dichiarato dal vendor. Troppi pulsanti di pagamento in alto possono distrarre; l'effetto dipende dalla quota di utenti che hanno già il wallet.
- **Tipi di sito:** e-commerce · info product
- **Tecniche collegate:** AF-024, AF-026, AF-042
- **Fonti:** [Shopify](https://www.shopify.com/blog/shop-pay-checkout)

### Costo dei CAPTCHA · AF-028
- **Tipo:** principio
- **Meccanismo:** Il CAPTCHA è un test fallibile imposto all'utente proprio al momento dell'invio: tempo, errori e senso di sfiducia ("mi trattano da bot") nel punto di massima intenzione.
- **Come si applica:** Usa protezioni invisibili (honeypot, verifica comportamentale, rate limiting) e mostra una sfida solo ai sospetti; mai CAPTCHA audio o testuali difficili su form di conversione.
- **Varianti:** honeypot; CAPTCHA invisibili/score-based; verifica email post-invio.
- **Esempi reali:** —
- **Evidenza:** Bursztein et al. (2010), *How Good Are Humans at Solving CAPTCHAs? A Large Scale Evaluation*, IEEE S&P — tre persone diverse concordavano sulla risposta di un CAPTCHA immagine solo il 71% delle volte in media, e solo il 31% per i CAPTCHA audio; tempo medio intorno ai 9,8 s per le immagini e 28,4 s per l'audio (Mechanical Turk). [link](https://web.stanford.edu/~jurafsky/burszstein_2010_captcha.pdf) (verificato)
- **Quando funziona / quando no:** Lo studio misura difficoltà, non conversione: nessun A/B test verificato con numeri sull'effetto conversione. I CAPTCHA moderni invisibili cambiano il quadro.
- **Tipi di sito:** servizi/consulenza · e-commerce · SaaS · lead gen locale
- **Tecniche collegate:** AF-013, AF-018
- **Fonti:** [Bursztein et al. 2010](https://doi.org/10.1109/SP.2010.31)

### Social login e registrazione delegata · AF-029
- **Tipo:** tecnica
- **Meccanismo:** Riduce la registrazione a un clic usando un'identità già esistente; rimuove password e verifica email.
- **Come si applica:** "Continua con Google/Apple" nei SaaS e nelle community; spiega cosa non verrà pubblicato; offri sempre l'alternativa email.
- **Varianti:** SSO aziendale per B2B; "Sign in with Shop".
- **Esempi reali:** —
- **Evidenza:** Nessun dato indipendente verificato sull'aumento di conversione.
- **Quando funziona / quando no:** Alcuni utenti temono condivisione dati o post sui social: l'effetto è variabile per pubblico. Nel B2B, un login Google personale crea account sbagliati.
- **Tipi di sito:** SaaS · info product · e-commerce
- **Tecniche collegate:** AF-022, AF-023
- **Fonti:** —

### Digital nudging · AF-030
- **Tipo:** framework
- **Meccanismo:** Weinmann, Schneider & vom Brocke definiscono il digital nudging come "l'uso di elementi di interfaccia per guidare il comportamento in ambienti di scelta digitali" (form, schermate): ogni interfaccia che richiede una decisione è un'architettura della scelta, voluta o no.
- **Come si applica:** Processo in 4 fasi suggerito dalla letteratura di digital nudging: (1) definisci l'obiettivo di comportamento, (2) individua i bias/euristiche rilevanti per quell'utente, (3) scegli il nudge (default, framing, prova sociale, progresso, timing), (4) testa in A/B. Per gli elementi UI: design: vedi design/
- **Varianti:** nudge di struttura vs informazione vs assistenza (Mertens 2022).
- **Esempi reali:** —
- **Evidenza:** Weinmann, Schneider & vom Brocke (2016), *Digital Nudging*, Business & Information Systems Engineering. [link](https://link.springer.com/article/10.1007/s12599-016-0453-1) (verificato)
- **Quando funziona / quando no:** Framework concettuale; l'efficacia dei singoli nudge varia molto (AF-034).
- **Tipi di sito:** servizi/consulenza · e-commerce · SaaS · info product · personal brand · lead gen locale
- **Tecniche collegate:** AF-001, AF-031, AF-034
- **Fonti:** [Weinmann et al. 2016](https://doi.org/10.1007/s12599-016-0453-1)

### 23 Ways to Nudge (Caraban et al.) · AF-031
- **Tipo:** framework
- **Meccanismo:** Revisione sistematica HCI: 23 meccanismi di nudging digitale in 6 categorie, che sfruttano 15 bias cognitivi. Utile come catalogo da cui pescare.
- **Come si applica:** Usa le 6 categorie come checklist per ogni pagina:
  - **Facilitate** (status quo/inerzia): default options, opt-out policies, positioning, hiding, suggesting alternatives.
  - **Confront** (fermare un'azione): throttling mindless activity, reminding of the consequences, creating friction, providing multiple viewpoints.
  - **Deceive**: adding inferior alternatives (decoy), biasing the memory of past experiences, placebos, deceptive visualizations.
  - **Social influence**: invoking feelings of reciprocity, leveraging public commitment, enabling social comparisons.
  - **Fear**: make resources scarce, reducing the distance.
  - **Reinforce**: just-in-time prompts, ambient feedback, instigating empathy, subliminal priming.
- **Varianti:** —
- **Esempi reali:** Esempi nella review: stampa fronte-retro di default → −15% di carta (Egebark & Ekström, citato da Caraban). [link](https://dl.acm.org/doi/fullHtml/10.1145/3290605.3300733)
- **Evidenza:** Caraban, Karapanos, Campos & Gonçalves (2019), *23 Ways to Nudge: A Review of Technology-Mediated Nudging in Human-Computer Interaction*, CHI. La review discute anche i limiti: effetti che non durano nel tempo, effetti inattesi e backfire, intrusività e reattanza, timing e intensità, preferenze forti e abitudini consolidate. [link](https://dl.acm.org/doi/fullHtml/10.1145/3290605.3300733) (verificato)
- **Quando funziona / quando no:** Vedi i limiti elencati dagli autori. "Creating friction" è un nudge per *ridurre* comportamenti (es. disdette, acquisti impulsivi): usalo sul percorso opposto alla conversione.
- **Tipi di sito:** servizi/consulenza · e-commerce · SaaS · info product · personal brand · lead gen locale
- **Tecniche collegate:** AF-002, AF-003, AF-012, IP-031, PR-005, SC-001, RE-001
- **Fonti:** [Caraban et al. 2019](https://doi.org/10.1145/3290605.3300733)

### Design with Intent (lenti) · AF-032
- **Tipo:** framework
- **Meccanismo:** Toolkit di Dan Lockton (con Harrison e Stanton): 101 pattern per influenzare il comportamento attraverso il design, organizzati in 8 "lenti" disciplinari: Architectural, Errorproofing, Interaction, Ludic, Perceptual, Cognitive, Machiavellian, Security.
- **Come si applica:** Workshop "lente per lente": per un obiettivo (es. completare il form) passa le carte di ogni lente e genera idee. Pattern utili per la conversione: *partial completion*, *tunnelling*, *choice editing*, *interlock*, *defaults*, *progress*, *feature deletion*, *positioning*, *roadblock* (Architectural/Errorproofing), lente *Ludic* (sfide, livelli, punti), lente *Machiavellian* (pattern di persuasione più aggressivi).
- **Varianti:** carte stampate; eBook gratuito CC BY-NC-SA.
- **Esempi reali:** —
- **Evidenza:** Lockton, Harrison & Stanton, *Design with Intent: 101 patterns for influencing behaviour through design* (v1.0, 2010). [link](https://designwithintent.co.uk/) (verificato, PDF carte)
- **Quando funziona / quando no:** Strumento di ideazione, non di evidenza.
- **Tipi di sito:** servizi/consulenza · e-commerce · SaaS · info product · personal brand · lead gen locale
- **Tecniche collegate:** AF-031, IP-009, IP-027
- **Fonti:** [Design with Intent](https://designwithintent.co.uk/)

### Fogg Behavior Model (B = MAP) · AF-033
- **Tipo:** framework
- **Meccanismo:** Un comportamento avviene quando Motivazione, Abilità (facilità) e Prompt sono presenti nello stesso momento. Se l'azione non avviene, manca uno dei tre: o non c'è il prompt, o l'azione è troppo difficile per la motivazione attuale.
- **Come si applica:** Diagnosi della CTA: c'è un prompt chiaro nel momento giusto? L'azione è abbastanza facile per la motivazione di un visitatore freddo? Se la motivazione è bassa, chiedi un'azione più piccola (micro-impegno, IP-015) invece di spingere la motivazione.
- **Varianti:** "Tiny Habits"; prompt di tipo spark/facilitator/signal.
- **Esempi reali:** —
- **Evidenza:** BJ Fogg, Behavior Model — il sito dichiara oltre 1.900 pubblicazioni accademiche che lo citano. [link](https://www.behaviormodel.org/) (verificato). Nessuna validazione quantitativa del modello in sé verificata.
- **Quando funziona / quando no:** Modello euristico, non predittivo in senso stretto.
- **Tipi di sito:** servizi/consulenza · e-commerce · SaaS · info product · personal brand · lead gen locale
- **Tecniche collegate:** FD-050 (scheda gemella), AF-013, AF-017, IP-015, IP-028
- **Fonti:** [behaviormodel.org](https://www.behaviormodel.org/)

### Quanto funzionano davvero i nudge (Mertens 2022 vs Maier 2022) · AF-034
- **Tipo:** principio
- **Meccanismo:** Nota di evidenza trasversale: la meta-analisi più grande sui nudge trova un effetto medio piccolo-medio, ma dopo correzione per publication bias l'effetto medio quasi sparisce. L'eterogeneità resta: alcuni nudge funzionano, molti no.
- **Come si applica:** Non dare per scontato che una tecnica "da libro" funzioni sul tuo sito: testa ogni nudge; dai priorità agli interventi *strutturali* (default, riduzione sforzo) rispetto a quelli informativi; diffida dei case study con lift enormi (sopravvivenza dei vincitori).
- **Varianti:** —
- **Esempi reali:** —
- **Evidenza:** Mertens, Herberz, Hahnel & Brosch (2022), *The effectiveness of nudging: A meta-analysis of choice architecture interventions across behavioral domains*, PNAS — 200+ studi, 450+ effect size, n=2.149.683: d=0,45 (IC95% 0,39–0,52); interventi di decision structure > information > assistance; cibo fino a 2,5× più reattivo; publication bias "moderata". [link](https://pmc.ncbi.nlm.nih.gov/articles/PMC8740589/) (verificato). Maier, Bartoš, Stanley, Shanks, Harris & Wagenmakers (2022), *No evidence for nudging after adjusting for publication bias*, PNAS — con RoBMA l'effetto combinato scende da d=0,43 a d=0,04 (IC 0,00–0,14); evidenza *contro* un effetto per le categorie "information" e "assistance", evidenza indecisa per "structure"; forte eterogeneità ("alcuni nudge potrebbero essere efficaci"). [link](https://pmc.ncbi.nlm.nih.gov/articles/PMC9351501/) (verificato)
- **Quando funziona / quando no:** Il default (AF-002) ha una propria meta-analisi e repliche (Johnson & Goldstein replicato nel 2023): è tra i nudge più solidi. I nudge informativi sono i più fragili.
- **Tipi di sito:** servizi/consulenza · e-commerce · SaaS · info product · personal brand · lead gen locale
- **Tecniche collegate:** AF-001, AF-002, AF-030, AF-031
- **Fonti:** [Mertens et al. 2022](https://doi.org/10.1073/pnas.2107346118); [Maier et al. 2022](https://doi.org/10.1073/pnas.2200300119)

### Implementation intentions (piano "quando e dove") · AF-035
- **Tipo:** tecnica
- **Meccanismo:** Formulare un piano "se succede X, allora faccio Y" lega l'azione a un momento concreto e la rende automatica, riducendo la distanza tra intenzione e azione.
- **Come si applica:**
  - Dopo la registrazione a webinar/call: "Scegli giorno e ora" + "aggiungi al calendario" (IP-036).
  - Onboarding SaaS: "Quando farai il primo progetto? Oggi / domani / questa settimana" + promemoria a quell'ora.
  - Prova gratuita o corso: chiedi all'utente di bloccare uno slot nel calendario.
  - Ordine/consegna: "Quando sarai a casa per ritirarlo?".
- **Varianti:** prompt data + ora (più efficace di sola data); file .ics; promemoria personalizzati (AF-036).
- **Esempi reali:** —
- **Evidenza:** Milkman, Beshears, Choi, Laibson & Madrian (2011), *Using implementation intentions prompts to enhance influenza vaccination rates*, PNAS — controllo 33,1% vaccinati; prompt a scrivere solo la data +1,5 punti (non significativo); prompt a scrivere data **e ora** +4,2 punti (significativo). [link](https://doi.org/10.1073/pnas.1103170108) (verificato abstract). Gollwitzer & Sheeran (2006), *Implementation Intentions and Goal Achievement: A Meta-analysis*, Advances in Exp. Social Psychology — 94 test indipendenti, d=0,65 sul raggiungimento degli obiettivi. [link](https://doi.org/10.1016/S0065-2601(06)38002-1) (verificato abstract)
- **Quando funziona / quando no:** Funziona se l'utente ha già l'intenzione: non crea motivazione. La specificità (data + ora) conta. La meta-analisi del 2006 precede le correzioni per publication bias moderne: effetto probabilmente sovrastimato.
- **Tipi di sito:** SaaS · info product · servizi/consulenza · lead gen locale
- **Tecniche collegate:** AF-036, IP-036, IP-038, RC-028, RC-029
- **Fonti:** [Milkman et al. 2011](https://doi.org/10.1073/pnas.1103170108); [Gollwitzer & Sheeran 2006](https://doi.org/10.1016/S0065-2601(06)38002-1)

### Prompt e promemoria tempestivi (Timely) · AF-036
- **Tipo:** tecnica
- **Meccanismo:** Il prompt è la componente che più spesso manca (Fogg); un promemoria nel momento in cui l'utente può agire sfrutta il present bias invece di combatterlo. "Just-in-time prompts" è uno dei meccanismi Reinforce di Caraban.
- **Come si applica:** Promemoria prima di webinar/call (24h, 1h, 10 min); notifica nel momento dell'uso (fine trial, credito che scade); email quando l'utente è vicino a un traguardo (IP-007); prompt contestuali in-app. Per il recupero di abbandoni: vedi RC.
- **Varianti:** reminder calendar; SMS; push; email trigger-based.
- **Esempi reali:** —
- **Evidenza:** BIT EAST: "Timely". [link](https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/). Caraban et al. 2019: "just-in-time prompts". [link](https://dl.acm.org/doi/fullHtml/10.1145/3290605.3300733). Milkman 2011 (AF-035): i promemoria con prompt specifico funzionano meglio del promemoria semplice.
- **Quando funziona / quando no:** Troppi promemoria → assuefazione e disiscrizioni (Caraban: intrusività e reattanza).
- **Tipi di sito:** SaaS · info product · servizi/consulenza · lead gen locale · e-commerce
- **Tecniche collegate:** AF-033, AF-035, IP-036, RC-001
- **Fonti:** [EAST](https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/); [Caraban 2019](https://dl.acm.org/doi/fullHtml/10.1145/3290605.3300733)

### Autofill e dati precompilati · AF-037
- **Tipo:** tecnica
- **Meccanismo:** Ogni carattere non digitato è attrito rimosso; i dati precompilati comunicano anche che il processo è "quasi fatto" (endowed progress, IP-008).
- **Come si applica:** Supporta l'autofill del browser (attributi corretti); completa indirizzo da CAP o da ricerca; precompila con i dati già noti (da quiz, da UTM, da login); conferma invece di chiedere ("È ancora mario@…?"). Implementazione: design: vedi design/
- **Varianti:** address lookup; precompilazione da email aziendale; link email con dati già inseriti.
- **Esempi reali:** —
- **Evidenza:** Baymard indica che la maggior parte dei checkout può ridurre gli elementi del form del 20–60%. [link](https://baymard.com/lists/cart-abandonment-rate) (verificato). Nessun test pubblico verificato specifico sull'autofill.
- **Quando funziona / quando no:** Precompilazione errata o invasiva (dati che l'utente non ricorda di aver dato) può generare sfiducia.
- **Tipi di sito:** e-commerce · SaaS · servizi/consulenza · lead gen locale
- **Tecniche collegate:** AF-005, AF-018, AF-026, IP-008
- **Fonti:** [Baymard](https://baymard.com/lists/cart-abandonment-rate)

### Chiarezza su "cosa succede dopo" · AF-038
- **Tipo:** principio
- **Meccanismo:** L'incertezza sulle conseguenze di un clic è attrito emotivo: senza sapere cosa succede, l'utente rimanda. Dire esattamente il passo successivo (e cosa *non* succederà) riduce rischio percepito e ansia.
- **Come si applica:** Sotto la CTA: "Riceverai il PDF via email in 1 minuto. Niente spam."; "Prenoti 20 minuti: nessuna proposta commerciale nella prima call"; "Non ti addebitiamo nulla fino al 14 giorno, ti avvisiamo 3 giorni prima"; nella pagina del form: "3 passi, 2 minuti". Il messaggio del caso Spool ("Non serve creare un account…") è proprio questo.
- **Varianti:** timeline dei passi; micro-copy di rassicurazione; FAQ sul processo.
- **Esempi reali:** Vedi AF-022 (testo del pulsante "Continue").
- **Evidenza:** Spool (2009). [link](https://articles.centercentre.com/three_hund_million_button/). NN/g sottolinea l'ansia generata dalla mancanza di feedback sullo stato del sistema. [link](https://www.nngroup.com/articles/progress-indicators/) (verificato)
- **Quando funziona / quando no:** Solo se la promessa è vera; se il passo successivo è peggiore di quanto detto, i rimborsi e la sfiducia aumentano.
- **Tipi di sito:** servizi/consulenza · e-commerce · SaaS · info product · personal brand · lead gen locale
- **Tecniche collegate:** AF-022, AF-039, RR-001, CP-073, CP-096
- **Fonti:** [Spool](https://articles.centercentre.com/three_hund_million_button/); [NN/g](https://www.nngroup.com/articles/progress-indicators/)

### Trasparenza del processo e stato del sistema · AF-039
- **Tipo:** principio
- **Meccanismo:** "Visibility of system status": sapere dove si è, quanto manca e che il sistema sta lavorando riduce l'ansia e i doppi invii; combinata alla labor illusion (AF-016) può perfino aumentare il valore percepito.
- **Come si applica:** Indicatore "passo 2 di 4" nei flussi; stima dei tempi per attese >10 s; conferme immediate dopo l'invio; stato dell'ordine/progetto dopo l'acquisto (PC). UI: design: vedi design/
- **Varianti:** progress bar (IP-009); messaggi di stato; timeline.
- **Esempi reali:** —
- **Evidenza:** Nielsen Norman Group, *Progress Indicators Make a Slow System Less Insufferable* — se il risultato richiede più di 10 secondi, mostrare una stima del tempo; la mancanza di feedback genera ansia, clic extra e ordini doppi. [link](https://www.nngroup.com/articles/progress-indicators/) (verificato). Buell & Norton 2011 (AF-016).
- **Quando funziona / quando no:** Una barra che si blocca o mente sui tempi fa peggio di nessuna barra.
- **Tipi di sito:** e-commerce · SaaS · servizi/consulenza · info product
- **Tecniche collegate:** AF-016, AF-038, IP-009
- **Fonti:** [NN/g](https://www.nngroup.com/articles/progress-indicators/)

### Paralisi decisionale e rinvio (deferral) · AF-040
- **Tipo:** principio
- **Meccanismo:** Davanti a opzioni equivalenti o difficili da confrontare, la scelta più comoda è "decido dopo": il rinvio è la principale misura di choice overload insieme a rimpianto e insoddisfazione (Chernev 2015). Il "dopo" spesso non arriva.
- **Come si applica:** Chiudi il loop nella stessa sessione: raccomandazione netta, default, garanzia (RR), scadenza (SC), "salva e ricevi via email" per non perdere chi rinvia (RC), opzione "non sono sicuro → aiutami a scegliere".
- **Varianti:** "aiutami a scegliere"; garanzia di cambio piano; prova.
- **Esempi reali:** —
- **Evidenza:** Chernev, Böckenholt & Goodman (2015): satisfaction/confidence, regret, choice deferral e switching likelihood sono misure equivalenti di overload. [link](https://doi.org/10.1016/j.jcps.2014.08.002) (verificato abstract)
- **Quando funziona / quando no:** Una scadenza artificiale contro il rinvio funziona nel breve ma erode fiducia se scoperta.
- **Tipi di sito:** SaaS · e-commerce · servizi/consulenza · info product
- **Tecniche collegate:** AF-006, AF-012, IP-035, SC-001, RR-001, RC-001
- **Fonti:** [Chernev et al. 2015](https://doi.org/10.1016/j.jcps.2014.08.002)

### Costo totale visibile in anticipo · AF-041
- **Tipo:** tecnica
- **Meccanismo:** I costi che compaiono tardi violano l'aspettativa di prezzo formata prima (ancoraggio) e vengono vissuti come perdita/inganno; scatta l'abbandono proprio al momento del pagamento.
- **Come si applica:** Spese di spedizione e tasse stimate sulla scheda prodotto o nel carrello; calcolatore di spedizione per CAP; "prezzo tutto incluso" nei servizi; nessun costo nuovo nell'ultimo passo.
- **Varianti:** prezzo all-inclusive; soglia di spedizione gratuita con barra di progresso (IP-009).
- **Esempi reali:** —
- **Evidenza:** Baymard: 40% abbandona per costi extra troppo alti; 12% per non aver potuto vedere/calcolare il costo totale in anticipo. [link](https://baymard.com/lists/cart-abandonment-rate) (verificato)
- **Quando funziona / quando no:** Il drip pricing (costi mostrati tardi) può aumentare i clic iniziali ma riduce la conversione finale: catalogato in DP.
- **Tipi di sito:** e-commerce · info product · servizi/consulenza
- **Tecniche collegate:** AF-024, DP-018, PR-057, PR-051
- **Fonti:** [Baymard](https://baymard.com/lists/cart-abandonment-rate)

### Metodi di pagamento attesi e pagamenti mobile · AF-042
- **Tipo:** tecnica
- **Meccanismo:** Se il metodo preferito manca, l'utente deve cambiare abitudine o uscire a cercare la carta: un attrito che spesso si traduce in rinvio. Su mobile digitare il numero di carta è particolarmente costoso.
- **Come si applica:** Offri i metodi dominanti del mercato (carte, PayPal, wallet, bonifico istantaneo, BNPL, metodi locali); su mobile wallet nativi in evidenza; salva la carta (con consenso) per gli acquisti successivi.
- **Varianti:** BNPL (PR); pagamento rateale; fattura per B2B.
- **Esempi reali:** —
- **Evidenza:** Baymard: 9% abbandona perché non ci sono abbastanza metodi di pagamento; 10% per carta rifiutata. [link](https://baymard.com/lists/cart-abandonment-rate) (verificato). Akamai 2017: metà dei consumatori naviga su smartphone ma solo uno su cinque completa l'acquisto da telefono. [link](https://web.archive.org/web/20180124202004/https://www.akamai.com/uk/en/about/news/press/2017-press/akamai-releases-spring-2017-state-of-online-retail-performance-report.jsp) (verificato)
- **Quando funziona / quando no:** Troppi loghi di pagamento possono aggiungere rumore; scegli quelli del tuo pubblico.
- **Tipi di sito:** e-commerce · info product · SaaS
- **Tecniche collegate:** AF-024, AF-027, PR-047
- **Fonti:** [Baymard](https://baymard.com/lists/cart-abandonment-rate); [Akamai 2017](https://web.archive.org/web/20180124202004/https://www.akamai.com/uk/en/about/news/press/2017-press/akamai-releases-spring-2017-state-of-online-retail-performance-report.jsp)

### Attrito asimmetrico (facile entrare, difficile uscire) · AF-043
- **Tipo:** tecnica
- **Meccanismo:** Applicazione speculare: l'attrito si rimuove dal percorso di conversione e si aggiunge sul percorso opposto (disdetta, downgrade, rimborso). Caraban elenca "creating friction" tra i nudge Confront per fermare un comportamento.
- **Come si applica:** Iscrizione in 1 clic; disdetta con passaggio di conferma, offerta di pausa/downgrade, survey di uscita (retention flow). Le forme estreme (disdetta solo per telefono, percorsi nascosti) sono catalogate in DP.
- **Varianti:** pausa invece di disdetta; downgrade offer; "save flow".
- **Esempi reali:** —
- **Evidenza:** Caraban et al. 2019: "creating friction". [link](https://dl.acm.org/doi/fullHtml/10.1145/3290605.3300733). Sunstein 2018: lo sludge riduce l'accesso anche per persone razionali. [link](https://doi.org/10.2139/ssrn.3288192)
- **Quando funziona / quando no:** Un save flow con offerta reale (pausa, sconto) recupera; l'ostruzione pura genera chargeback e recensioni negative.
- **Tipi di sito:** SaaS · info product · e-commerce (abbonamenti)
- **Tecniche collegate:** AF-003, AF-014, DP-021, PC-027
- **Fonti:** [Caraban 2019](https://dl.acm.org/doi/fullHtml/10.1145/3290605.3300733); [Sunstein 2018](https://doi.org/10.2139/ssrn.3288192)

### Scelta attiva (forced choice) vs default · AF-044
- **Tipo:** tecnica
- **Meccanismo:** Obbligare a scegliere tra opzioni senza preselezione elimina l'inerzia e produce scelte più "proprie" (più impegno, meno rimpianto); nell'esperimento di Johnson & Goldstein la condizione neutrale (scelta obbligata) dava risultati vicini all'opt-out.
- **Come si applica:** Quando non vuoi rischiare l'effetto "trappola" di un default ma vuoi evitare l'astensione: "Scegli il tuo piano" senza preselezione + raccomandazione evidenziata; "Sì, voglio X / No, preferisco Y" (vedi anche confirmshaming in DP).
- **Varianti:** yes/no esplicito; scelta obbligata con raccomandazione.
- **Esempi reali:** —
- **Evidenza:** Johnson & Goldstein (2003): condizione neutrale 79% vs opt-out 82% (non significativamente diverse) vs opt-in 42%. [link](https://www.dangoldstein.com/papers/DefaultsScience.pdf) (verificato)
- **Quando funziona / quando no:** Utile quando l'opzione desiderata è anche quella che la maggior parte sceglierebbe; aggiunge un passo decisionale (attrito) rispetto al default.
- **Tipi di sito:** SaaS · e-commerce · info product
- **Tecniche collegate:** AF-002, AF-003, DP-026
- **Fonti:** [Johnson & Goldstein 2003](https://www.dangoldstein.com/papers/DefaultsScience.pdf)
