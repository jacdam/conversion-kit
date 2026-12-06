# Formule: offerta, garanzia, urgenza

Template da riempire per i blocchi che presentano l'offerta: nome, value stack, prezzo in parole, bonus, garanzia,
scadenze, scarsità, rate, order bump, upsell e nomi dei piani. La teoria sta in PR-, RR-, SC- e CP-; qui ci sono le
parole. Le schede di urgenza e scarsità danno varianti per livello di pressione: **bassa** (informa), **media**
(spinge con un motivo), **alta** (perdita esplicita, finestra corta), **DP** (tecnica di pressione catalogata come
dark pattern, con effetto e backfire noti). Tutti i template sono `esempio nostro` salvo dove indicata una fonte.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Countdown timer trovati su ~11K siti e-commerce | 393 istanze su 361 siti | [Mathur et al. 2019, Princeton](https://webtransparency.cs.princeton.edu/dark-patterns/) (verificato) |
| Messaggi "tempo limitato" senza scadenza | 88 istanze su 84 siti | [Mathur et al. 2019](https://webtransparency.cs.princeton.edu/dark-patterns/) (verificato) |
| Messaggi di stock basso | 632 istanze su 581 siti (il pattern più diffuso) | [Mathur et al. 2019](https://webtransparency.cs.princeton.edu/dark-patterns/) (verificato) |
| Carrelli abbandonati per costi extra troppo alti (escluso "stavo solo guardando") | 40% | [Baymard, 2026](https://baymard.com/lists/cart-abandonment-rate) (verificato) |
| Abbandoni per politica di reso insoddisfacente | 13% | [Baymard, 2026](https://baymard.com/lists/cart-abandonment-rate) (verificato) |
| Reso a pagamento: calo della spesa successiva presso quel retailer | −75/100% entro due anni | Bower & Maxham 2012, riportato in RR-011 |
| Zappos: spedizione e reso gratuiti negli USA, resi entro 60 giorni | policy attuale | [zappos.com](https://www.zappos.com/c/shipping-and-returns) (verificato) |

### FX-073 · Nome dell'offerta
- **Regola.** L'offerta ha un nome proprio di 2–6 parole che contiene almeno due di questi elementi: risultato,
  tempo, pubblico, formato, meccanismo. Il nome deve poter stare da solo in un bottone, in un oggetto email e in una
  fattura.
- **Perché funziona.** Un nome trasforma un elenco di servizi in un oggetto unico e non confrontabile riga per riga
  con il concorrente (PR-070, CP-086); rende ricordabile il meccanismo (CP-013) e permette di ripeterlo (CP-080).
- **Come si scrive.** Parti dal risultato misurabile, aggiungi tempo o formato, poi il pubblico se serve a
  qualificare. Evita sigle e nomi astratti ("Programma Evolution"). Leggilo ad alta voce in una telefonata: se devi
  spiegarlo, è sbagliato.
- **Template.**
  - `[Risultato] in [N] [giorni/settimane]` → "Sito nuovo in 10 giorni" (`esempio nostro`)
  - `Il metodo [Nome] per [pubblico]` → "Il metodo Cassa Piena per ristoratori" (`esempio nostro`)
  - `[Formato] [risultato] per [pubblico]` → "Sprint di conversione per e-commerce Shopify" (`esempio nostro`)
  - `[Numero] [unità] per [risultato]` → "6 settimane per il primo cliente" (`esempio nostro`)
  - `[Pubblico] + [formato] + [anno o stagione]` → "Bootcamp Commercialisti 2027" (`esempio nostro`)
  - `[Problema] Zero` / `[Problema] Stop` (per sofisticazione alta, CP-010)
  - `Pacchetto [livello]: [cosa contiene in 3 parole]`
- **Esempi reali.** —
- **In italiano.** I nomi in inglese ("Growth Sprint") reggono nel digitale B2B; nel locale e nel B2C maturo
  suonano presi in prestito. Maiuscola solo sulla prima parola o sui nomi propri ("Sito nuovo in 10 giorni"); il
  maiuscolo a ogni parola è un calco dall'inglese (IT-015).
- **Evidenza.** CONVENZIONE (Hormozi, *$100M Offers*, modulo naming, PR-070; nessun dato quantitativo).
- **Errori comuni.** Nome che descrive il venditore e non il risultato; nome diverso tra pagina, checkout ed email;
  superlativi nel nome ("Definitivo", "Supremo").
- **Collegamenti.** PR-070, PR-066, CP-086, CP-013, CP-080; OF-002; elementi `value-stack`, `pricing-tiers`, `hero`.
- **Fonti.** Hormozi, *$100M Offers* (2021), sezione naming (indice in PR-070).

### FX-074 · Value stack riga per riga
- **Regola.** Ogni riga dello stack: nome del componente (2–5 parole) + cosa ottiene il cliente (6–14 parole) +
  valore in cifra precisa. 4–7 righe, poi "Valore totale", poi il prezzo reale. Il componente principale va per
  primo, i bonus dopo, la garanzia sotto la CTA.
- **Perché funziona.** Il totale fa da àncora interna prima che arrivi il prezzo (PR-001, PR-069); valori precisi
  spostano di più la stima rispetto ai tondi (AU-013, PT-012); aggiungere pezzi prima della decisione segue il
  "that's-not-all" (IP-005, RE-014).
- **Come si scrive.** Scrivi il risultato del componente, non il formato ("Sai cosa dire alla prima telefonata",
  non "Modulo 3: script"). Il valore deve essere difendibile: prezzo di listino reale, costo dell'alternativa, ore
  risparmiate × tariffa. Togli le righe che nessuno pagherebbe da sole.
- **Template.**
  - `[Nome componente] — [cosa puoi fare dopo] · valore € [cifra]`
  - `[Nome componente]: [risultato concreto] in [tempo]. (Da solo costa € [cifra].)`
  - `Incluso: [componente] che ti evita [problema]. Valore € [cifra]`
  - `Bonus [n]: [nome] — [perché serve proprio a chi compra questo]. € [cifra]`
  - Riga totale: `Valore totale: € [somma]` → `Oggi: € [prezzo]` → `oppure [N] rate da € [rata]`
  - Riga di chiusura: `Tutto questo, più [garanzia], a € [prezzo].`
  - Compilato: "Audit della pagina prodotto — sai quali 5 cose cambiare per prime · valore € 690" (`esempio nostro`)
  - Compilato: "Template email carrello (3 messaggi) — li incolli in Klaviyo e partono stasera · valore € 240"
    (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** Il punto mediano o il trattino lungo come separatore; cifra con il punto delle migliaia e
  l'euro prima della cifra con spazio ("€ 1.290") o dopo ("1.290 €"), ma sempre uguale in tutta la pagina (IT-023).
- **Evidenza.** CONVENZIONE: nessuno studio controllato sul value stack (PR-069, PT-012); il meccanismo
  dell'àncora precisa è FORTE (Janiszewski & Uy 2008, in PT-012).
- **Errori comuni.** Sei righe da "€ 497" uguali; valori gonfiati che nessuno crede; prezzo mostrato prima del
  totale; componenti descritti per formato ("12 video").
- **Collegamenti.** PR-069, PR-001, PR-071, IP-005, RE-014, AU-013; PT-012, PT-014; OF-004, OF-005, BN-005; elementi
  `value-stack`, `price-display`.
- **Fonti.** Brunson, *DotCom Secrets* (2015), capitolo sull'offer stack (in PR-069); PT-012.

### FX-075 · Ancoraggio del prezzo in parole
- **Regola.** Prima del prezzo metti in pagina una cifra più alta e pertinente, scritta in parole o numeri: il
  listino precedente, il prezzo del servizio fatto su misura, il costo del problema. L'àncora va nella stessa
  schermata del prezzo, 1–2 frasi prima.
- **Perché funziona.** Chi non ha un prezzo di riferimento adotta il primo numero plausibile che vede (PR-001,
  PR-004); il confronto con un'àncora rende il prezzo un risparmio (PR-002).
- **Come si scrive.** Àncora → ponte → prezzo. L'àncora deve essere vera e verificabile (listino, preventivo tipo,
  costo orario). Il ponte spiega perché il prezzo è più basso (formato, volume, lancio).
- **Template.**
  - `Un [servizio equivalente] su misura costa tra € [min] e € [max]. [Offerta] costa € [prezzo] perché [motivo].`
  - `Il listino è € [prezzo pieno]. Fino a [data] è € [prezzo] per [motivo vero: lancio, prima coorte].`
  - `Un'ora di [professionista] costa in media € [tariffa]. Qui hai [N] ore di lavoro già fatto per € [prezzo].`
  - `Ogni mese senza [risultato] ti costa circa € [stima]. Il percorso costa € [prezzo], una volta.`
  - `Per la stessa cosa in agenzia pagheresti € [cifra]. Noi lavoriamo su [formato] e la porti a casa a € [prezzo].`
  - Compilato: "Una consulenza SEO da agenzia parte da € 2.500. L'audit fai-da-te con video costa € 290 perché lo
    applichi tu." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "A partire da" va bene per l'àncora alta, non per il prezzo dell'offerta (abbassa la fiducia
  se il prezzo cresce in checkout, PR-029).
- **Evidenza.** FORTE sul meccanismo (PR-001, PR-002 grado A); CONVENZIONE sulla formulazione.
- **Errori comuni.** Prezzo "di listino" mai praticato (DP-034, reference price fittizio); àncora che non c'entra
  col prodotto; àncora sotto il prezzo invece che prima.
- **Collegamenti.** PR-001, PR-002, PR-004, PR-081, DP-034; PT-007; OF-012, OF-013; elementi `price-display`, `value-stack`.
- **Fonti.** Card PR-001, PR-002 e DP-034 dello studio.

### FX-076 · Riframe del prezzo (al giorno, per uso)
- **Regola.** Accanto al prezzo pieno, una sola riformulazione in unità più piccola: al giorno, al mese, per uso,
  per persona, per cliente acquisito. Riformula su un'unità che il lettore usa già per pensare il valore.
- **Perché funziona.** Pennies-a-day: dividere il prezzo per un'unità piccola lo fa confrontare con spese banali
  (PR-025, Gourville 1998); la metrica di prezzo giusta lega il costo al beneficio (PR-087).
- **Come si scrive.** Prezzo pieno in grande, riframe in piccolo sotto. Confronta con una spesa quotidiana solo se
  il pubblico è B2C; nel B2B usa ore o clienti.
- **Template.**
  - `€ [prezzo annuo] l'anno. Sono € [prezzo/365] al giorno, meno di [spesa quotidiana].`
  - `€ [prezzo] per [N] utilizzi: € [prezzo/N] a [uso].`
  - `€ [prezzo] al mese per tutto il team. Con [N] persone sono € [prezzo/N] a testa.`
  - `Si ripaga con [N] [clienti/ore/ordini] in più.`
  - `€ [prezzo] una volta. Lo usi per [anni] anni: € [prezzo/mesi] al mese.`
  - Compilato: "€ 89 l'anno, cioè 24 centesimi al giorno." (`esempio nostro`)
  - Compilato: "Si ripaga con 2 coperti in più al mese." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Meno di un caffè al giorno" è logoro: usa una spesa del pubblico specifico (un abbonamento,
  un pieno, una ricarica). Centesimi in cifre ("24 centesimi"), non "0,24 €" se vuoi farli sembrare pochi.
- **Evidenza.** PRACTITIONER/FORTE sul meccanismo (Gourville 1998 peer-reviewed, numeri non letti; PR-025).
- **Errori comuni.** Tre riformulazioni diverse sulla stessa pagina; riformulare un prezzo già piccolo; nascondere
  il prezzo pieno (diventa DP-019, hidden information).
- **Collegamenti.** PR-025, PR-087, PR-044, DP-019; PT-009; OF-010; elementi `price-display`, `pricing-tiers`.
- **Fonti.** Gourville (1998), *Pennies-a-Day*, JCR 24(4), [doi](https://doi.org/10.1086/209517) (metadati, in PR-025).

### FX-077 · Confronto con l'alternativa costosa
- **Regola.** Nomina l'alternativa che il cliente sta davvero valutando (assumere, agenzia, fai-da-te, non fare
  nulla) con il suo costo o il suo difetto in una riga, poi la tua offerta in una riga parallela. Massimo 3
  alternative.
- **Perché funziona.** Il prezzo si giudica per confronto (PR-004); se non dai tu il termine di paragone, il
  lettore usa il più economico. Le alternative di Dunford (CP-092) sono quelle che il buyer pesa.
- **Come si scrive.** Stessa struttura sintattica per ogni riga, così il confronto si legge a colpo d'occhio:
  `[Alternativa]: [costo] + [difetto]`. La tua riga per ultima.
- **Template.**
  - `Assumere un [ruolo]: € [stipendio] l'anno, [mesi] per trovarlo. [Offerta]: € [prezzo], si parte [quando].`
  - `Agenzia: € [cifra], [N] mesi, report che non leggi. Noi: € [prezzo], [N] settimane, [risultato].`
  - `Fai da te: gratis, ma [ore] ore e [rischio]. Con [offerta]: [ore] ore tue, [risultato].`
  - `Non fare niente: [costo mensile dell'inazione] al mese, ogni mese.`
  - `Un [prodotto premium] costa € [cifra]. Il nostro fa [stessa funzione] a € [prezzo] perché [motivo].`
  - Compilato: "Un commerciale junior: 32.000 € l'anno più 4 mesi di inserimento. Il servizio di prospezione:
    1.200 € al mese, da lunedì." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** Evita "a differenza della concorrenza": nomina la categoria ("le agenzie", "i gestionali da
  installare"), non il marchio, salvo pagine "vs".
- **Evidenza.** CONVENZIONE (CP-091, CP-092; PR-081).
- **Errori comuni.** Alternative di comodo che nessuno considera; numeri del concorrente inventati; confronto in
  tabella con 20 righe quando bastano 3.
- **Collegamenti.** CP-091, CP-092, PR-004, PR-081; SP-019 (design); FX-119; OF-012, OB-015; elementi `comparison`.
- **Fonti.** Dunford, *Obviously Awesome* (2019), in CP-092.

### FX-078 · Bonus: nome + valore + perché
- **Regola.** Ogni bonus ha tre parti: nome proprio (2–5 parole), valore in cifra, una frase che dice perché
  serve proprio a chi compra l'offerta principale (di solito toglie l'ostacolo successivo). Massimo 3–4 bonus.
- **Perché funziona.** Il bonus aggiunge valore senza toccare il prezzo di riferimento (PR-040, PR-071); se
  risolve l'obiezione successiva, abbassa il rischio percepito (PR-068).
- **Come si scrive.** Elenca gli ostacoli che il cliente incontra dopo l'acquisto; ogni bonus ne rimuove uno.
  Se c'è una scadenza sul bonus, deve essere vera (SC-031).
- **Template.**
  - `Bonus [n] · [Nome] (valore € [cifra]) — perché [ostacolo] è il punto dove di solito ci si ferma.`
  - `[Nome]: [risultato]. Lo aggiungiamo perché chi [compra X] ci chiede sempre [Y].`
  - `In regalo con [offerta]: [nome], per [usarlo quando]. Da solo costa € [cifra].`
  - `Solo per chi entra entro [data vera]: [bonus], perché [motivo: posti nella call, tempo del docente].`
  - `Bonus d'azione rapida: [nome], ai primi [N] iscritti. Dopo, non c'è più.` (pressione media)
  - Compilato: "Bonus 2 · Revisione della prima email (valore € 150) — perché la prima email è quella che non
    parte mai." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "In omaggio" o "incluso" suonano più seri di "GRATIS!" nei servizi professionali; "gratis"
  regge nell'e-commerce (PR-032).
- **Evidenza.** CONVENZIONE (Hormozi, PR-071); bonus vs sconto: Mishra & Mishra 2011, preferenza dipende dalla
  categoria (PR-040, abstract verificato).
- **Errori comuni.** Bonus scollegati dall'offerta ("ebook motivazionale"); più bonus dell'offerta; bonus che
  valgono più del prodotto (segnale di prodotto debole).
- **Collegamenti.** PR-071, PR-040, PR-068, SC-031, RE-014; PT-012; OF-006, BN-001; elementi `value-stack`.
- **Fonti.** Hormozi, *$100M Offers* (in PR-071); Mishra & Mishra 2011, [doi](https://doi.org/10.1509/jmkr.48.1.196).

### FX-079 · Garanzia incondizionata
- **Regola.** Una frase con: durata in giorni (in cifra), cosa deve fare il cliente (una azione), cosa riceve
  (rimborso pieno), e l'assenza di domande. Sotto la CTA e nella sezione garanzia, con lo stesso nome.
- **Perché funziona.** Sposta il rischio dal compratore al venditore (RR-001, RR-002); le MBG aumentano
  intenzione d'acquisto e disponibilità a pagare (Suwelack et al. 2011); finestre più lunghe aumentano gli acquisti
  più dei resi (RR-010, Janakiraman et al. 2016).
- **Come si scrive.** Durata → azione → esito → tempo del rimborso. Togli i "se". Dai un nome se la garanzia è il
  differenziatore (RR-016).
- **Template.**
  - `[N] giorni per provarlo. Se non ti convince, scrivi a [email] e ti rimborsiamo tutto. Senza domande.`
  - `Soddisfatto o rimborsato per [N] giorni: basta una email, il rimborso parte entro [N] giorni lavorativi.`
  - `Provalo per [N] giorni. Se non fa per te, lo rimandi gratis e ti restituiamo l'intero importo.`
  - `La garanzia [Nome]: [N] giorni, rimborso completo, nessun modulo da compilare.`
  - `Paghi solo se resti. Per [N] giorni puoi chiedere indietro i soldi con un clic dall'area clienti.`
  - Compilato: "60 giorni per provarlo. Se non ti convince scrivi a ciao@studio.it e ti rimborsiamo tutto,
    senza domande." (`esempio nostro`)
- **Esempi reali.** Zappos: spedizione e reso gratuiti negli USA, resi entro 60 giorni in condizioni nuove
  ([zappos.com](https://www.zappos.com/c/shipping-and-returns), verificato). L.L.Bean ha avuto per decenni un reso
  illimitato, ristretto nel 2018 a un anno con prova d'acquisto per gli abusi
  ([Wikipedia, L.L.Bean](https://en.wikipedia.org/wiki/L.L.Bean), verificato).
- **In italiano.** "Soddisfatti o rimborsati" è formula così nota da essere quasi invisibile: aggiungi il numero di
  giorni e l'azione ("basta una email"). Il recesso di 14 giorni è un obbligo di legge nelle vendite a distanza: se
  la garanzia è 14 giorni, il lettore la legge come nulla in più (IT-024).
- **Evidenza.** FORTE (Suwelack, Hogreve & Hoyer 2011; Janakiraman et al. 2016 meta-analisi; RR-002, RR-010).
- **Errori comuni.** Garanzia nascosta nelle condizioni; "salvo eccezioni"; durata diversa tra pagina e checkout;
  durata minima di legge presentata come regalo.
- **Collegamenti.** RR-001, RR-002, RR-010, RR-011, RR-016, AU-044; PT-014, SP-017 (design), US-016; FX-123;
  OF-017, OF-019; elementi `guarantee`.
- **Fonti.** Suwelack et al. 2011, [repec](https://ideas.repec.org/a/eee/jouret/v87y2011i4p462-478.html);
  Janakiraman et al. 2016, [repec](https://ideas.repec.org/a/eee/jouret/v92y2016i2p226-235.html); Zappos; Wikipedia.

### FX-080 · Garanzia condizionata sul risultato
- **Regola.** "Se fai [azioni misurabili] e non ottieni [risultato misurabile] entro [tempo], [rimedio]." Le
  condizioni sono le azioni che portano al risultato, scritte in modo che il cliente sappia se le ha fatte.
- **Perché funziona.** Promette il risultato, non il prodotto (RR-003, RR-004); le condizioni filtrano chi non si
  impegna e aumentano la probabilità di successo; la garanzia diventa parte della prova (PR-082).
- **Come si scrive.** Metti in fila: azioni (2–4), risultato (numero), tempo, rimedio (rimborso, mese gratis,
  lavoro extra). Le condizioni devono essere quelle del metodo, non trappole.
- **Template.**
  - `Se segui le [N] lezioni e fai gli esercizi, e in [N] giorni non [risultato], ti rimborsiamo.`
  - `Se in [N] mesi non ottieni almeno [numero] [unità], ti restituiamo il [compenso/canone] di quei mesi.`
  - `Fai [azione 1], [azione 2] e [azione 3]. Se dopo [tempo] [risultato] non è arrivato, continuiamo gratis finché
    non arriva.`
  - `Garanzia [N] [unità]: se non arrivano, paghi solo [parte].`
  - `Ti mostriamo [risultato] entro [tempo] o non paghi la seconda rata.`
  - Compilato: "Se pubblichi 3 post a settimana con i nostri modelli e in 90 giorni non arrivano almeno 10
    richieste di preventivo, ti rimborsiamo il corso." (`esempio nostro`)
- **Esempi reali.** Domino's: dal 1973 consegna entro 30 minuti o pizza gratis, poi $3 di sconto dal 1987,
  ritirata nel 1993 dopo cause per incidenti dei fattorini ([Wikipedia, Domino's](https://en.wikipedia.org/wiki/Domino%27s),
  verificato). Mostra la forza della promessa misurabile e il suo backfire operativo.
- **In italiano.** Scrivi le condizioni in elenco puntato breve, non in un paragrafo legale. "Ti rimborsiamo"
  batte "verrà effettuato il rimborso" (VO-011).
- **Evidenza.** CONVENZIONE (Hormozi, RR-004, RR-009 non verificati sul libro); Hogreve & Gremler 2009 rassegna di
  109 articoli sulle garanzie di servizio (RR-004).
- **Errori comuni.** Condizioni impossibili da dimostrare ("se hai applicato tutto correttamente"); risultato
  vago; garanzia che costa più del margine.
- **Collegamenti.** RR-003, RR-004, RR-009, PR-082; PT-014; FX-081; OF-019, OF-020; elementi `guarantee`, `fit-qualifier`.
- **Fonti.** RR-004; Wikipedia, Domino's.

### FX-081 · Garanzia oltre il rimborso
- **Regola.** Il cliente può chiedere il rimborso e tenere qualcosa (i bonus, i materiali, il lavoro fatto), oppure
  riceve più di quanto ha pagato. Una frase per il rimborso, una per cosa resta, una per il motivo.
- **Perché funziona.** Rende il rischio negativo per il compratore (RR-005, RR-006): anche nel caso peggiore ci
  guadagna. Funziona come segnale costoso di fiducia nel prodotto (AU-020), ma oltre una certa generosità diventa
  poco credibile (Boulding & Kirmani 1993, in RR-006).
- **Come si scrive.** Rimborso → cosa resta → perché lo fai ("perché siamo sicuri che…" è debole; meglio un motivo
  di costo o di dati: "su [N] clienti l'hanno chiesto in [N]", solo se vero).
- **Template.**
  - `Se non ti serve, ti rimborsiamo e tieni [bonus/materiali]. È il nostro modo di dire grazie per averlo provato.`
  - `Rimborso completo entro [N] giorni, e il [componente] resta tuo.`
  - `Se non ottieni [risultato], ti restituiamo [importo] e ti paghiamo [extra] per il tempo perso.`
  - `Rimborso doppio: se [condizione misurabile] non succede, ti diamo indietro il doppio.` (pressione alta)
  - `Restituisci il prodotto e tieni [accessorio/ricarica] in regalo.`
  - Compilato: "Se dopo 30 giorni il gestionale non ti fa risparmiare almeno 4 ore a settimana, ti rimborsiamo e
    l'importazione dei dati che abbiamo fatto resta tua." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** Il "rimborso doppio" suona da televendita in quasi tutti i settori italiani; usalo solo dove
  il registro è già da direct response.
- **Evidenza.** CONVENZIONE (RR-005, RR-006: nessuno studio controllato); Boulding & Kirmani 1993 sulla credibilità
  delle garanzie generose, [doi](https://doi.org/10.1086/209337) (abstract, in RR-006).
- **Errori comuni.** Generosità senza motivo (sembra truffa); garanzia oltre il rimborso su prodotti a margine
  basso; condizioni nascoste che la svuotano.
- **Collegamenti.** RR-005, RR-006, AU-020, SP-016; FX-079, FX-080; OF-022; elementi `guarantee`.
- **Fonti.** RR-005, RR-006.

### FX-082 · Garanzia di servizio (tempi, prezzo fisso)
- **Regola.** Garantisci un processo: tempi di consegna, prezzo fisso, numero di revisioni, risposta entro N ore.
  Ogni garanzia ha una cifra e un rimedio se viene mancata.
- **Perché funziona.** Nei servizi il rischio percepito sta nel processo (ritardi, extra, sparizione del
  fornitore) più che nel risultato finale (RR-034, Hart 1988); un prezzo fisso toglie l'ansia del preventivo che
  cresce (PR-063).
- **Come si scrive.** Elenca le 3 paure tipiche del settore (ritardo, costi extra, silenzio) e scrivi una garanzia
  per ciascuna, con rimedio.
- **Template.**
  - `Consegna entro [N] giorni lavorativi. Per ogni giorno di ritardo ti scontiamo [importo/percentuale].`
  - `Prezzo fisso: € [prezzo], scritto nel preventivo. Se serve di più, lo paghiamo noi.`
  - `[N] revisioni incluse. Se non basta, lavoriamo finché il risultato non è quello concordato.`
  - `Rispondiamo entro [N] ore lavorative. Se non succede, il mese è gratis.`
  - `Lavoriamo finché non ottieni [risultato], senza costi aggiuntivi.`
  - Compilato: "Preventivo a prezzo chiuso. Se il cantiere sfora, la differenza è nostra." (`esempio nostro`)
  - Compilato: "Ti richiamiamo entro 2 ore lavorative dalla tua richiesta." (`esempio nostro`)
- **Esempi reali.** Domino's "30 minuti o pizza gratis" (1973–1993) è una garanzia di servizio sui tempi
  ([Wikipedia](https://en.wikipedia.org/wiki/Domino%27s), verificato).
- **In italiano.** Nel locale e nell'edilizia "prezzo chiuso" e "preventivo bloccato" sono le espressioni
  correnti; "prezzo fisso" è più neutro e funziona online.
- **Evidenza.** CONVENZIONE (Hart 1988, HBR, [link](https://hbr.org/1988/07/the-power-of-unconditional-service-guarantees),
  incipit verificato; RR-034).
- **Errori comuni.** Garanzia sui tempi senza rimedio; "massima puntualità" senza numero; promettere tempi che
  l'operatività non regge (il caso Domino's mostra il costo).
- **Collegamenti.** RR-034, RR-024, PR-063, AU-021; PT-014; FX-120; OF-020, OB-018; elementi `guarantee`,
  `benefit-strip`.
- **Fonti.** Hart 1988; RR-034.

### FX-083 · Scadenza reale con motivo
- **Regola.** Scadenza con data e ora esplicite + il motivo vero in una frase. Scrivila uguale ovunque compaia
  (hero, sotto la CTA, email, barra). Finestre corte e nominate battono "tempo limitato".
- **Perché funziona.** Le scadenze riducono la procrastinazione, e quelle brevi più di quelle lunghe (SC-012, Shu &
  Gneezy 2010); il picco di azione arriva a ridosso della chiusura (SC-013); il motivo rende credibile la scadenza
  (CP-054, Langer 1978).
- **Come si scrive.** Data → ora → cosa succede dopo → perché. Il motivo è operativo (inizio coorte, fine stagione,
  chiusura del lotto), non "perché siamo generosi".
- **Template.**
  - **Bassa.** `Le iscrizioni chiudono il [giorno] [data] alle [ora]. Il corso parte il [data].`
  - **Bassa.** `Prezzo di lancio fino al [data]. Poi torna a € [prezzo pieno].`
  - **Media.** `Hai tempo fino a [giorno] alle [ora]: dopo chiudiamo per preparare la classe di [mese].`
  - **Media.** `Ordina entro [ora] e lo spediamo oggi.` (cut-off reale, SC-035)
  - **Alta.** `Chiude stasera alle 23:59. Il prossimo gruppo parte a [mese], al prezzo pieno.`
  - **Alta.** `Ultime [N] ore. Dopo, la pagina si chiude e [bonus] sparisce.`
  - Compilato: "Le iscrizioni chiudono domenica 6 dicembre alle 23:59: lunedì mandiamo i kit ai partecipanti."
    (`esempio nostro`)
- **Esempi reali.** L.L.Bean, banner globale: "15% off your purchase… Use code GLOBAL15. Ends Tuesday, November 17,
  2026" ([global.llbean.com](https://global.llbean.com/), verificato il 15/11/2026): scadenza con giorno della
  settimana e data.
- **In italiano.** Usa il formato "domenica 6 dicembre, ore 23:59"; evita "h 23:59" e "entro e non oltre" (sa di
  bando pubblico). "Mezzanotte" è ambiguo: scrivi 23:59.
- **Evidenza.** FORTE sul meccanismo delle scadenze (Shu & Gneezy 2010, SC-012; Aggarwal & Vaidyanathan 2003 in
  US-002); PRACTITIONER sulla parola ("today" > "now" su tema a bassa emozione, Taylor, in US-002).
- **Errori comuni.** "Offerta a tempo limitato" senza data; data diversa tra pagina ed email; scadenza riaperta il
  giorno dopo (uccide la scadenza successiva).
- **Collegamenti.** SC-012, SC-013, SC-043, SC-035, CP-054, CP-084; US-001, US-002, US-016; FX-122, FX-147; OF-025,
  CT-006; elementi `countdown`, `limited-offer`, `announcement-bar`.
- **Fonti.** Shu & Gneezy 2010, [doi](https://doi.org/10.1509/jmkr.47.5.933); US-002; L.L.Bean.

### FX-084 · Scarsità di posti e capacità
- **Regola.** Indica il numero di posti, perché è limitato (tempo del docente, capacità del team, macchinari) e
  quanti ne restano, solo se il dato è reale e aggiornato. Per i servizi scrivi la capacità per mese o trimestre.
- **Perché funziona.** Per le esperienze la scarsità dovuta all'offerta pesa più di quella da domanda (Barton et al.
  2022, SC-004, SC-023); i limiti di capacità segnalano qualità e attenzione individuale (SC-025).
- **Come si scrive.** Numero totale → motivo → posti rimasti → cosa succede quando finiscono (lista d'attesa,
  prossima data).
- **Template.**
  - **Bassa.** `Seguiamo [N] clienti al mese, perché ogni progetto ha un referente dedicato.`
  - **Bassa.** `Gruppi da [N] persone, per correggere i lavori di tutti.`
  - **Media.** `[N] posti per la classe di [mese]. Ne restano [n].`
  - **Media.** `Prendiamo [N] nuovi progetti a trimestre. Per [trimestre] ne mancano [n].`
  - **Alta.** `Ultimi [n] posti. Quando finiscono si apre la lista d'attesa per [mese].`
  - **DP.** Contatore di posti che scende a schema fisso o non scende mai (vedi FX-087).
  - Compilato: "Lavoriamo con 4 studi nuovi al mese. Per gennaio ne resta uno." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Posti limitati" da solo non dice niente: dai la cifra. "Numero chiuso" è un'espressione
  scolastica, va bene per corsi e masterclass.
- **Evidenza.** FORTE sul meccanismo per le esperienze (Barton, Zlatevska & Oppewal 2022, δ = 0,60 supply vs 0,21
  demand, in SC-023); B2B e alto rischio possono rispondere male (SC-040).
- **Errori comuni.** Posti "limitati" in un prodotto digitale infinito; contatore fermo da mesi; scarsità in B2B
  enterprise dove il ciclo d'acquisto è lungo (US-015).
- **Collegamenti.** SC-023, SC-025, SC-004, SC-006, SC-040; US-011, US-014, US-015; OF-027; elementi `limited-seats`.
- **Fonti.** Barton et al. 2022 (in SC-004, SC-023).

### FX-085 · Aumento di prezzo annunciato
- **Regola.** Data dell'aumento + prezzo attuale + prezzo nuovo + motivo dell'aumento + cosa conserva chi compra
  prima (blocco del prezzo).
- **Perché funziona.** Rende il prezzo attuale un affare rispetto a un riferimento futuro (PR-053, SC-042) e fa
  leva sull'avversione alla perdita; il blocco del prezzo per chi entra prima aggiunge un vantaggio duraturo
  (RR-024).
- **Come si scrive.** L'aumento deve avvenire davvero alla data scritta. Il motivo può essere: nuovi moduli,
  costi, fine del lancio, più domanda.
- **Template.**
  - **Bassa.** `Dal [data] il prezzo passa da € [attuale] a € [nuovo], perché aggiungiamo [cosa].`
  - **Media.** `Fino al [data] € [attuale]. Dal [data] € [nuovo]. Chi entra prima mantiene € [attuale] per sempre.`
  - **Media.** `Ultimo mese a € [attuale]/mese: dal [data] i nuovi abbonamenti costano € [nuovo].`
  - **Alta.** `Domani il prezzo sale a € [nuovo]. Oggi è ancora € [attuale].`
  - **DP.** "Il prezzo aumenterà presto" senza data né importo, ripetuto per mesi.
  - Compilato: "Dal 1° febbraio il piano Studio passa da 39 a 49 € al mese perché entra la fatturazione
    elettronica. Chi si abbona prima resta a 39 €." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Per sempre" è una promessa forte: usa "finché resti abbonato" se il blocco vale solo per
  abbonamenti attivi.
- **Evidenza.** CONVENZIONE: nessun test pubblico verificato specifico (PR-053, SC-042).
- **Errori comuni.** Aumento annunciato e poi rinviato; nuovo prezzo non coerente con il valore aggiunto;
  "price lock" che poi non viene rispettato al rinnovo.
- **Collegamenti.** PR-053, SC-042, RR-024, PR-004; US-012; OF-029; elementi `price-increase`, `announcement-bar`.
- **Fonti.** PR-053, SC-042.

### FX-086 · Stock limitato
- **Regola.** Mostra il numero reale di pezzi solo sotto una soglia (es. ≤ 5) e lega lo stock a un motivo
  (lotto, edizione, produzione artigianale, stagione). Accanto al pulsante d'acquisto.
- **Perché funziona.** La disponibilità bassa aumenta il valore percepito (SC-001, SC-019) e riduce l'elaborazione
  delle recensioni (Wrabel et al. 2022, in SC-019); il limite per cliente segnala domanda (SC-024).
- **Come si scrive.** Numero → contesto (taglia, colore, lotto) → cosa succede dopo (riassortimento sì/no, data).
- **Template.**
  - **Bassa.** `Disponibile. Spedito in 24 ore.` (nessuna scarsità quando lo stock è ampio)
  - **Bassa.** `Lotto di [N] pezzi, numerati a mano.`
  - **Media.** `Ne restano [n] nella taglia [M].`
  - **Media.** `Edizione di [N] pezzi. Non la ristampiamo.`
  - **Alta.** `Ultimo pezzo in [colore]. Il prossimo arrivo è a [mese].`
  - **Alta.** `Max [N] a persona: le scorte di questo lotto sono poche.` (SC-024)
  - **DP.** Stock che scende a schema fisso o generato a caso: 17 istanze ingannevoli su 17 siti in Mathur 2019,
    16 con decremento a schema fisso, 8 con plugin terzi (DP-012).
  - Compilato: "Ne restano 3 nella taglia 42. Il prossimo lotto esce dal laboratorio a marzo." (`esempio nostro`)
- **Esempi reali.** Formulazioni qualificate imposte dalla CMA a Booking.com: "Solo 2 camere rimaste sul nostro
  sito", "Solo 1 camera rimasta a questo prezzo" (in US-018, [Booking.com undertakings](https://assets.publishing.service.gov.uk/media/5c5ab0e140f0b676b3222ab9/Booking.com_B_V_undertakings.pdf)).
- **In italiano.** "Ne restano 3" è più naturale di "Solo 3 rimasti" (calco da "Only 3 left").
- **Evidenza.** FORTE sulla diffusione (Mathur et al. 2019, 632 istanze su 581 siti); efficacia mista (OECD 2022,
  in DP-012: alcuni studi positivi, altri nulli o negativi).
- **Errori comuni.** "Pochi pezzi" su tutto il catalogo; stock basso che non cambia mai; scarsità su commodity
  rifornibile ogni giorno.
- **Collegamenti.** SC-019, SC-024, SC-026, SC-034, DP-012; US-004, US-005, US-014, US-018; OF-027; elementi
  `stock-indicator`.
- **Fonti.** Mathur et al. 2019, [arXiv](https://arxiv.org/abs/1907.07032); CMA; SC-019.

### FX-087 · Urgenza finta (DP)
- **Regola.** Tecnica di pressione: scadenza, timer o messaggio d'urgenza che non corrisponde a un evento reale
  (timer che si azzera, "solo oggi" ogni giorno, "ultimo avviso" ripetuto). Catalogata con le formule più usate,
  l'effetto e il backfire misurati.
- **Perché funziona.** Sfrutta lo stesso meccanismo della scadenza vera (SC-012, SC-043): riduce il tempo di
  confronto e aumenta l'acquisto d'impulso (Sin et al. 2022, effetto piccolo, in DP-012). Funziona finché il
  visitatore non vede il reset; quando lo vede, la scarsità attesa si rompe (SC-037) e la fiducia cala (DP-052).
- **Come si scrive.** Le forme catalogate sono quattro: timer evergreen per sessione che si resetta, "tempo
  limitato" senza data, "solo per oggi" permanente, email di "ultima possibilità" seguite da altre.
- **Template.**
  - **DP · timer reset.** `L'offerta scade tra [mm:ss]` (timer per sessione che riparte al refresh)
  - **DP · senza data.** `Offerta a tempo limitato: approfittane ora.`
  - **DP · ogni giorno.** `Solo per oggi: [sconto]%.` (stessa offerta da settimane)
  - **DP · ultimo avviso.** Oggetto: `Ultimo avviso: la tua offerta scade` (seguito da "Ultimissima possibilità")
  - **DP · finta proroga.** `Su richiesta, abbiamo prolungato di 24 ore.` (proroga pianificata in partenza)
  - **DP · saldo permanente.** `Era € [àncora mai praticata], ora € [prezzo]` (DP-034, DP-035)
- **Esempi reali.** Mathur et al. 2019: 393 countdown su 361 siti, 157 istanze ingannevoli su 140 siti (reset con
  offerta ancora valida o offerta valida dopo la scadenza); 88 "tempo limitato" senza scadenza su 84 siti
  ([Princeton](https://webtransparency.cs.princeton.edu/dark-patterns/), verificato).
- **In italiano.** Le formule italiane più viste sono "Solo per oggi", "Ultime ore!", "Affrettati", "Offerta
  lampo": sono così diffuse che il lettore le scarta come rumore.
- **Evidenza.** FORTE sulla diffusione (Mathur 2019). Efficacia: evidenza mista sulle offerte a tempo
  (Ahmetoglu et al. 2014, riportato da OECD 2022); Huck & Wallace 2015 in laboratorio, offerte a tempo e drip
  pricing tra i frame con la maggiore perdita di welfare per il consumatore, 22% (riportato da OECD 2022, in
  DP-010). Backfire: con la ripetizione cala la credibilità della scarsità (SC-036, SC-037); DITP & DGCCRF 2021:
  un finto annuncio con urgenza, scarsità e notifiche false ha portato il 12,7% dei visitatori a tentare l'acquisto
  di un prodotto inesistente (riportato da OECD 2022, in DP-045).
- **Errori comuni.** (come tecnica) timer visibilmente uguale per tutti i visitatori a ogni visita; data scaduta
  ancora in pagina; urgenza su prodotti a ciclo d'acquisto lungo, dove produce solo uscite.
- **Collegamenti.** DP-010, DP-011, DP-034, DP-035, DP-045, DP-052, SC-036, SC-037, SC-017; US-003, US-017,
  US-018; FX-083; OF-025, OF-026; elementi `countdown`, `pressure-stack`.
- **Fonti.** Mathur et al. 2019, [arXiv](https://arxiv.org/abs/1907.07032); OECD 2022, *Dark commercial
  patterns*, [doi](https://doi.org/10.1787/44f5e846-en) (in DP-010, DP-045).

### FX-088 · Costo dell'attesa
- **Regola.** Quantifica cosa perde il lettore per ogni settimana o mese in cui rimanda: soldi, clienti, ore,
  stagione. Una cifra stimata con il suo calcolo visibile, poi il prezzo.
- **Perché funziona.** Le perdite pesano più dei guadagni equivalenti (CP-083); il costo dell'inazione fa da àncora
  contro il prezzo (PR-081); rende la scadenza personale anche senza scarsità esterna.
- **Come si scrive.** Parti da un dato del lettore (input in calcolatore o media di settore dichiarata), mostra il
  calcolo in una riga, chiudi con il confronto.
- **Template.**
  - `Ogni mese con [problema] costa circa € [stima] ([calcolo in una riga]).`
  - `Se aspetti [mesi], hai perso [numero] [clienti/ore]. Il servizio costa meno di [frazione] di quella cifra.`
  - `Rimandare a [stagione] significa partire quando [la domanda] è già finita.`
  - `[N] ore a settimana spese su [compito] sono [N×52] ore l'anno. A € [tariffa] fanno € [totale].`
  - `Il prezzo resta quello. Quello che cambia è quante [richieste] perdi nel frattempo.`
  - Compilato: "Rispondi ai preventivi in 2 giorni invece che in 2 ore? Con 30 richieste al mese ne perdi
    probabilmente un terzo. Lo strumento costa 29 € al mese." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** Evita il tono catastrofico ("Ogni giorno che passa stai perdendo soldi!"): una cifra calcolata
  convince più di un punto esclamativo (VO-015).
- **Evidenza.** CONVENZIONE (PR-081: nessun test specifico); loss framing nel copy CP-083 (evidenza mista).
- **Errori comuni.** Stime gonfiate senza calcolo; costo dell'attesa senza prezzo vicino; "ogni secondo conta".
- **Collegamenti.** PR-081, CP-083, IP-017; FX-127; OF-012, OB-024; elementi `closing-cta`, `comparison`.
- **Fonti.** PR-081, CP-083.

### FX-089 · Rate e piani di pagamento
- **Regola.** Accanto al prezzo pieno: numero di rate × importo, e il totale se c'è un sovrapprezzo. La rata in
  piccolo sotto o accanto al prezzo, mai al suo posto senza totale.
- **Perché funziona.** Le rate abbassano il dolore di pagare e la barriera d'ingresso (PR-044, PR-047); l'accesso
  al BNPL aumenta la spesa totale anche per chi non ha vincoli di liquidità (Di Maggio et al. 2022, in PR-047).
- **Come si scrive.** Prezzo pieno → "oppure" → N rate da € X → condizioni in una riga (interessi, carta, senza
  pratiche).
- **Template.**
  - `€ [prezzo] oppure [N] rate da € [rata], senza interessi.`
  - `Paghi in [N] rate mensili da € [rata] con [Klarna/Scalapay/PayPal]. Nessuna pratica di finanziamento.`
  - `€ [rata] al mese per [N] mesi (totale € [totale]).` (piano interno con sovrapprezzo, PR-048)
  - `Paga la prima rata oggi, la seconda tra 30 giorni, dopo aver visto [risultato].`
  - `Acconto € [importo], saldo alla consegna.` (servizi, RR-026)
  - Compilato: "1.200 € oppure 3 rate da 400 €, senza interessi." (`esempio nostro`)
  - Compilato: "In un'unica soluzione 990 €. In 6 rate: 6 × 179 € (totale 1.074 €)." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Senza interessi" e "a tasso zero" sono le formule attese; "Paga in 3 rate" con il logo del
  fornitore è il pattern standard nell'e-commerce italiano.
- **Evidenza.** FORTE sull'effetto del BNPL sulla spesa (Di Maggio, Katz & Williams 2022, NBER, abstract
  verificato, in PR-047); CONVENZIONE sulla formulazione.
- **Errori comuni.** Mostrare solo la rata (DP-040, DP-019); sovrapprezzo nascosto; rate su prodotti sotto i 50 €.
- **Collegamenti.** PR-047, PR-048, PR-044, RR-026, DP-040; PT-017; FX-111; OF-030; elementi `price-display`.
- **Fonti.** Di Maggio et al. 2022, [NBER](https://www.nber.org/papers/w30508).

### FX-090 · Order bump
- **Regola.** Checkbox nel checkout, sopra il pulsante di pagamento: titolo di 3–6 parole con verbo in prima
  persona, prezzo, una o due frasi su perché serve con l'acquisto principale. Prezzo del bump ≤ 30–50% del
  carrello (convenzione).
- **Perché funziona.** Il cliente ha già deciso: aggiungere un complemento costa poco sforzo (PR-073, PC-003); il
  prezzo piccolo accanto a quello grande sembra minore (contrasto, PR-001).
- **Come si scrive.** Titolo-azione ("Sì, aggiungi…") → cosa è → perché ora (prezzo solo qui, si usa insieme) →
  prezzo. Casella non preselezionata.
- **Template.**
  - `☐ Sì, aggiungi [prodotto] a € [prezzo]. [Perché serve con l'acquisto principale].`
  - `☐ Aggiungi [complemento] (€ [prezzo] invece di € [prezzo pieno], solo in questo ordine).`
  - `☐ Voglio anche [risultato extra]: [prodotto], € [prezzo].`
  - `☐ Proteggi [prodotto] per [N] anni: € [prezzo].`
  - `☐ Spedizione prioritaria: arriva [giorno] invece di [giorno]. + € [prezzo]`
  - Compilato: "☐ Sì, aggiungi il pacco di 3 filtri di ricambio a 12 € (in negozio 19 €). Li cambi ogni 2 mesi."
    (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Sì, voglio anche…" è la forma più naturale; "Aggiungi al mio ordine" funziona per prodotti
  fisici.
- **Evidenza.** CONVENZIONE (Brunson, *DotCom Secrets*; nessun dato verificato, PR-073, PC-003). La versione
  preselezionata è DP-016 (preselection, grado A) e DP-017 (sneak into basket: 7 istanze su 7 siti in Mathur 2019).
- **Errori comuni.** Bump scollegato dall'acquisto; casella già spuntata; bump che costa più del prodotto.
- **Collegamenti.** PR-073, PC-003, PR-074, DP-016, DP-017; FC-014; OF-032, CT-030; elementi `order-bump`.
- **Fonti.** PR-073; Mathur et al. 2019 ([Princeton](https://webtransparency.cs.princeton.edu/dark-patterns/)).

### FX-091 · Upsell one-click
- **Regola.** Pagina subito dopo il pagamento: conferma che l'ordine è andato a buon fine (prima riga), poi
  un'offerta sola, legata a ciò che ha appena comprato, con un clic per accettare (carta già salvata) e un link
  per rifiutare in testo chiaro.
- **Perché funziona.** Nel momento dopo l'acquisto l'impegno è massimo (IP-001) e lo sforzo di pagare è zero
  (PC-002); l'offerta che completa l'acquisto riduce il rimorso (PC-005).
- **Come si scrive.** Conferma ordine → "Prima di andare" → offerta (cosa, perché ora, prezzo solo qui) → bottone
  → rifiuto neutro.
- **Template.**
  - Riga 1: `Ordine confermato. Ti abbiamo mandato la ricevuta a [email].`
  - Titolo: `Prima di chiudere: vuoi [risultato successivo]?`
  - Corpo: `Chi compra [prodotto] di solito poi cerca [complemento]. Qui lo aggiungi a € [prezzo] invece di € [pieno],
    senza reinserire la carta.`
  - Bottone: `Sì, aggiungilo al mio ordine`
  - Rifiuto: `No, grazie, vai al mio ordine` (vedi FX-134)
  - Downsell dopo il rifiuto: `Capito. Vuoi solo [versione ridotta] a € [prezzo]?` (RC-021)
  - Compilato: "Ordine confermato. Vuoi anche la sessione di setup di 45 minuti? Chi l'ha fatta è operativo in un
    giorno. 79 € invece di 120 €, con un clic." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Con un clic" e "senza reinserire la carta" sono le rassicurazioni che contano; "OTO" e "one-time
  offer" non si usano in pagina.
- **Evidenza.** CONVENZIONE (PC-002: nessun test indipendente verificato; Hormozi, *$100M Money Models*).
- **Errori comuni.** Non confermare l'ordine prima dell'upsell (il cliente teme che il pagamento non sia passato);
  catena di 4 upsell; rifiuto nascosto.
- **Collegamenti.** PC-002, PC-005, PR-074, RC-021, IP-001; FX-066, FX-068, FX-134; OF-033, CT-025; elementi
  `primary-button`.
- **Fonti.** PC-002.

### FX-092 · Nomi dei piani e "più scelto"
- **Regola.** Nomi dei piani di 1–2 parole che dicono per chi è il piano (fase, dimensione, uso), non metalli o
  gemme. Badge sul piano target: 1–3 parole, con un motivo vero (più venduto, consigliato per chi…).
- **Perché funziona.** Il nome per destinatario aiuta l'auto-selezione (PR-008, PR-085); il badge sul piano
  centrale usa social proof e effetto compromesso (PR-007, PR-009, PR-010, SP-040).
- **Come si scrive.** Scegli un asse (dimensione del team, volume, fase) e nomina tutti i piani su quell'asse.
  Sotto ogni nome, una riga "Per chi…" di 4–8 parole.
- **Template.**
  - Nomi per fase: `Inizio` / `Crescita` / `Scala`
  - Nomi per destinatario: `Freelance` / `Studio` / `Azienda`
  - Nomi per uso: `Essenziale` / `Completo` / `Su misura`
  - Riga sotto il nome: `Per chi [situazione] e vuole [risultato].`
  - Badge: `Il più scelto` · `Consigliato` · `Scelto da [N]% dei clienti` (solo se vero)
  - Badge qualificato: `Il più scelto dagli studi con 3–10 persone`
  - Compilato: "Studio · Per chi ha 2–10 persone e fattura ogni mese." (`esempio nostro`)
- **Esempi reali.** Basecamp nomina i piani per destinatario ("Freelancer", "Pro", "Pro Plus") e mette "Not sure?
  Start here" sul piano Pro ([basecamp.com/pricing](https://basecamp.com/pricing), verificato il 15/11/2026).
- **In italiano.** "Il più scelto" è più naturale di "Il più popolare" (calco da "Most popular"). "Pro" e
  "Business" restano comprensibili.
- **Evidenza.** CONVENZIONE: nessun test pubblico verificato sul badge "più scelto" (PR-010, SP-040; GoodUI #134,
  effetti non pubblici); effetto compromesso FORTE come meccanismo (PR-007).
- **Errori comuni.** Bronze/Silver/Gold; badge "Più popolare" sul piano più caro senza dati; nomi diversi tra
  pricing e checkout.
- **Collegamenti.** PR-007, PR-008, PR-009, PR-010, PR-085, SP-028, SP-040; PT-001, PT-002, PT-013, SP-015 (design);
  OF-002; elementi `pricing-tiers`, `badge`, `billing-toggle`.
- **Fonti.** PR-010, SP-040; Basecamp.

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "Una garanzia più lunga fa aumentare i resi" | MITO | La leniency sul tempo riduce i resi e aumenta gli acquisti (Janakiraman et al. 2016, in RR-010) |
| "I countdown aumentano le conversioni del 332%" | CITAZIONE SBAGLIATA | Prima/dopo di un'intera campagna, non un A/B isolato (Taylor 2014, in US-018) |
| "Mathur 2019 dimostra che le dark pattern convertono" | CITAZIONE SBAGLIATA | Misura la diffusione, non l'effetto (US-018) |
| "La scarsità funziona sempre" | MITO | Evidenza mista: nulla su abbonamenti, C2C e sola bassa disponibilità (US-018, DP-012) |
| "L.L.Bean garantisce ancora il reso a vita" | SUPERATO | Dal 2018 reso entro un anno con prova d'acquisto ([Wikipedia](https://en.wikipedia.org/wiki/L.L.Bean)) |
