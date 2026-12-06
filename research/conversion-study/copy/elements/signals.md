# Elementi · Segnali di fiducia e popolarità (EL-013…EL-018)

Copy degli elementi della famiglia `signals` di `sites/conversion-library/`: loghi clienti, stampa, contatori aggregati,
righe di popolarità, notifiche di attività, badge. Sono elementi corti: l'errore tipico è l'etichetta generica
("Si fidano di noi") che spreca l'unico spazio di testo. Il lavoro di copy è scegliere **chi**, **quanti**, **quando** e
**dove** in meno di 60 caratteri. Regole di layout: `.github/skills/conversion-elements/references/signals.md`,
`design/rules/social-proof-ui.md`, `design/rules/urgency-scarcity-ui.md`. Segnaposto: PF-018, PF-022, CT-011, OF-027, IT-014, IT-019.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Loghi di clienti noti ricordati più di quelli poco noti | p = 0,009; prima fissazione media 8,3 s | riportato da CXL Institute, [Social proof research study](https://cxl.com/research-study/social-proof/) |
| Nome e reputazione nei commenti sulla credibilità | 14,1% | riportato dal riferimento `signals.md` (Fogg et al. 2002, Stanford) |
| Riga "comprato" sotto il bottone (NYX) | +43% CTR sul bottone, transazioni raddoppiate; "visto" +32% CTR, +33% transazioni | riportato da VWO, [NYX Professional Makeup](https://wingify.com/success-stories/nyx-professional-makeup-social-proof/) |
| Widget di visualizzazioni su 400 schede (Decathlon UK) | +2,4% transazioni | riportato da VWO, [Decathlon](https://wingify.com/success-stories/decathlon-social-proof/) |
| Riga di popolarità (Hunter Boots) | +9% conversione UK; alternare due metriche +2% UK, +1% US | riportato da VWO, [Hunter Boots](https://wingify.com/success-stories/hunter-boots-value-social-proof/) |
| Classifica top-5 mostrata al ristorante | +13–18% domanda dei piatti in classifica | riportato da Cai, Chen & Fang, [NBER w13516 / AER 2009](https://www.nber.org/papers/w13516) |
| Messaggi di attività su ~11.000 shop | 313 su 264 siti; 29 ingannevoli su 20 | riportato da Mathur et al., [Dark Patterns at Scale](https://arxiv.org/abs/1907.07032) |

### EL-013 · Customer logo bar (`logo-bar`)
- **Regola.** Slot di testo e limiti:
  - **etichetta**: ≤ 45 caratteri, verbo d'uso + chi usa + (numero), mai "Si fidano di noi"
    (`Lo usano i team operations di`, `Le buste paga di 1.900+ aziende europee girano su Tallyhand, tra cui`).
  - **didascalia per logo** (variante industry-captions): settore + dimensione/città ≤ 28 caratteri (`Fisioterapia · 6 sedi`).
  - **metrica per logo** (with-metric): valore ≤ 6 caratteri + unità ≤ 22 (`−32% tempo di onboarding`); titolo
    `Cosa hanno misurato dopo il passaggio`.
  - **citazione per logo** (card-wall): ≤ 90 caratteri + nome e ruolo.
  - **etichetta di qualificazione** (dark-band): ≤ 55 caratteri che dice cosa il logo prova (`Revisioni di sicurezza superate in 30 aziende regolamentate, tra cui`).
- **Perché funziona.** Riconoscere un nome noto trasferisce reputazione (SP-037, AU-014); la didascalia di settore applica la
  somiglianza (SP-039) e per le nicchie la popolarità locale pesa di più (SP-030). Il verbo d'uso specifico dice cosa provano
  i loghi: usare, comprare, superare una verifica, tornare.
- **Come si scrive.** 1) Verbo concreto ("usano", "pagano con", "hanno spedito con", "sono tornati per un secondo
  progetto") invece di "si fidano". 2) Chi, se il compratore è un ruolo (team finance, studi dentistici). 3) Numero totale
  se supera di molto i loghi mostrati ("1.900+ aziende, tra cui"). 4) Se i loghi non sono noti, aggiungi settore o metrica:
  un logo sconosciuto senza didascalia non prova nulla. Formula: FX-101.
- **Template.**
  - etichetta: `Lo usano i team operations di` · `Scelto da 640 gruppi alberghieri` · `In vendita in 420 negozi indipendenti, tra cui` · `Abbiamo costruito negozi Shopify Plus per` (`esempio nostro`)
  - con numero: `Le buste paga di 1.900+ aziende europee girano su [prodotto], tra cui` (`esempio nostro`)
  - con risultato: `Cosa hanno misurato i clienti dopo il passaggio` + `Halden · −32% tempo di onboarding` (`esempio nostro`)
  - qualificazione: `Clienti tornati per un secondo progetto` · `Revisioni di sicurezza superate in 30 aziende regolamentate` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: riga di sei loghi in scala di grigi con etichetta d'uso.
    - media: barra nell'hero, ultima riga sopra la piega, con numero totale.
    - alta: loghi con metrica o citazione accanto alla CTA (la barra diventa argomento).
    - `DP` loghi di aziende che hanno solo provato il prodotto, ex clienti, o partner di un evento presentati come clienti.
      Effetto: prende in prestito reputazione (SP-037); backfire: il buyer B2B verifica, e un logo falso scoperto azzera
      la credibilità dell'intera barra (AU-014).
- **Esempi reali.** Notion: barra "The most ambitious companies run on Notion" a Y 557 su mobile 390 px, come ultima riga
  dell'hero (riportato dal riferimento `signals.md`).
- **In italiano.** "Trusted by" tradotto "Si fidano di noi" è il calco più diffuso e più vuoto IT-014; "Scelto da" va bene
  solo con un numero. "Tra cui" chiude l'etichetta in modo naturale prima dei loghi. Nomi d'azienda nella forma del
  marchio, senza "S.p.A.".
- **Evidenza.** PRACTITIONER/ricerca su ricordo e attenzione, non conversione: loghi noti ricordati di più p = 0,009 e prima
  fissazione 8,3 s (riportato da CXL Institute); 14,1% di commenti su nome e reputazione (Fogg et al. 2002, riportato dal
  riferimento). CONVENZIONE sull'etichetta d'uso specifica.
- **Errori comuni.** "I nostri partner" (non dice nulla); loghi colorati che competono con la CTA; dodici loghi sconosciuti
  senza didascalia; etichetta in inglese su sito italiano.
- **Collegamenti.** SP-037, SP-001, SP-039, SP-030, AU-014; design SP-011 (design), ATF-006; FX-101, FX-107; PF-018, PF-019, IT-022;
  elementi `hero`, `case-study`, `press-bar`.
- **Fonti.** CXL Institute *Social proof research study*; Baymard *Ways to instill trust*.

### EL-014 · Press bar ("Come visto su") (`press-bar`)
- **Regola.** Slot di testo e limiti:
  - **etichetta**: ≤ 25 caratteri, il verbo dice il tipo di copertura (`Ne hanno scritto`, `Recensito su`, `Consigliato da`,
    `Ascoltato e visto su`). "Come visto su" solo se è davvero uscito un pezzo.
  - **testata + data/sezione**: `Corriere Torino · marzo 2025`, `Libri dell'anno 2024`.
  - **citazione di stampa** (quote-cards, single-quote): ≤ 25 parole, + testata, autore, data.
  - **verdetto breve** (masthead-quote-row): ≤ 5 parole sotto la testata (`Il miglior SPF minerale del 2025`).
  - **premio** (awards): anno + nome del premio + ente, ≤ 40 caratteri.
  - **broadcast** (tv-radio): trasmissione, canale, episodio e durata.
  - **ritaglio locale**: titolo dell'articolo verbatim + `Leggi l'articolo`.
- **Perché funziona.** Autorità per associazione con una fonte terza (SP-048, AU-003, AU-004) e verificabilità (AU-014). Le
  citazioni tengono l'attenzione più a lungo, i soli loghi si ricordano un po' di più (CXL): logo nell'hero, citazioni a
  metà pagina vicino all'offerta.
- **Come si scrive.** 1) Il verbo che corrisponde alla copertura reale. 2) Una data o una sezione per ogni testata: rende
  verificabile. 3) Citazioni con un giudizio specifico, non "interessante startup". 4) Per radio/TV/podcast: il nome della
  puntata, perché il logo del canale da solo può voler dire uno spot comprato. Formula: FX-102.
- **Template.**
  - etichetta: `Ne hanno scritto` · `Recensito su` · `Consigliato da` · `Ascoltato e visto su` · `Premiato da` (`esempio nostro`)
  - citazione: `"La migliore ciotola di ramen mangiata quest'anno a nord del fiume." — City Eater, Jo Marsh, ott 2025` (`esempio nostro` di struttura)
  - vicino alla CTA del libro: `Ordina il libro · 14,90 € — Consigliato da [testata] e [podcast]` (`esempio nostro`)
  - locale: `Il Resto del Carlino · 14 giugno 2025 · "L'idraulico che risponde al telefono alle 7" vince il premio Artigiano dell'anno · Leggi l'articolo` (`esempio nostro`)
  - premio: `2025 · Miglior piccolo hotel · [Nome del premio]` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: striscia sottile sotto l'hero con etichetta e testate.
    - media: testata + verdetto di 5 parole nell'hero.
    - alta: una citazione grande che fa da headline di sezione accanto all'offerta.
    - `DP` "Come visto su" per un comunicato stampa ripreso, un logo TV perché si è comprato uno spazio, una citazione tagliata
      fino a ribaltarne il senso. Effetto: autorità presa in prestito (AU-003, grado D già di suo); backfire: claim
      ingannevole verificabile in un clic (AU-014).
- **Esempi reali.** Ozpolat et al.: esperimento sul campo su oltre 250.000 transazioni in 493 negozi, un sigillo aumenta il
  completamento, troppi lo abbassano (riportato dal riferimento). CXL: soli loghi ricordati moderatamente più di loghi +
  citazioni, p = 0,0953 (riportato da CXL Institute).
- **In italiano.** "As featured in" → "Ne hanno scritto" suona naturale; "Come visto in TV" è da televendita e abbassa il
  posizionamento IT-016. Nomi delle testate in corsivo nel testo corrente, in tondo nella striscia. Date in parole
  ("marzo 2025").
- **Evidenza.** PRACTITIONER: menzioni stampa tra le prove più ricordate (riportato da CXL); 14,1% nome e reputazione (Fogg et
  al. 2002 riportato dal riferimento); AU-003 "As seen in" ha grado D nello studio (evidenza debole sull'effetto di
  conversione).
- **Errori comuni.** Etichetta "As seen in" su sito italiano; testate senza data; dieci loghi di siti minori; citazione senza
  autore.
- **Collegamenti.** SP-048, AU-003, AU-004, SP-021, AU-014; design SP-011 (design); FX-102, FX-106; PF-022, IT-017; elementi `logo-bar`,
  `badge`, `security-seals`, `hero`.
- **Fonti.** CXL Institute; Baymard *Ways to instill trust*; Stanford *Web Credibility Guidelines*.

### EL-015 · Aggregate stat counter (`stat-counter`)
- **Regola.** Slot di testo e limiti:
  - **numero**: ≤ 8 caratteri (`10.400+`, `97,1%`, `4,2 mln`), preciso se è un dato puntuale, arrotondato per difetto se cresce.
  - **etichetta**: ≤ 32 caratteri, cosa conta il numero e per chi (`aziende seguite`, `rinnovano dopo il terzo mese`).
  - **base/periodo**: ≤ 50 caratteri sotto o accanto (`da 1.287 piccole imprese dal gennaio 2022`).
  - **frase di norma locale** (local-norm): ≤ 140 caratteri (`1 studio dentistico su 5 a Milano manda i richiami con Toothline: 214 studi`).
  - **norma dinamica** (dynamic-norm): titolo ≤ 90 caratteri con "sempre più" + trend `6 → 41 negozi nuovi al mese`.
  - **milestone** (barra): ≤ 70 caratteri + data + link ≤ 30 caratteri.
  - **contatore di risultato** (outcome): cifra + etichetta di risultato + mediana o base.
- **Perché funziona.** Conteggi sociali e norme descrittive (SP-032, SP-004), più forti quando sono locali o in crescita
  (SP-007, norma dinamica). Il numero preciso con base è più credibile (AU-013). Il contatore di risultato ("4,2 mln
  recuperati") sposta la prova da "quanti" a "cosa ottengono".
- **Come si scrive.** 1) Massimo 4 numeri, uno per obiezione (scala, soddisfazione, fedeltà, risultato). 2) Etichetta che si
  capisce senza il numero. 3) Se i numeri assoluti sono modesti, scrivi la norma dinamica o locale invece del totale
  (SP-031). 4) Un dato di fedeltà (rinnovi, clienti che tornano) vale più di un dato di volume per servizi ricorrenti.
  Formula: FX-100, FX-107.
- **Template.**
  - riga di quattro: `10.400+ aziende seguite · NPS 81 · 97,1% rinnovi annui · 12.000+ partecipanti ai workshop` (`esempio nostro`)
  - norma locale: `1 studio dentistico su 5 nell'area di [città] manda i richiami con [prodotto]. Sono 214 studi, dalla poltrona singola alle cliniche con 9 riuniti.` (`esempio nostro`)
  - norma dinamica: `Ogni mese più librerie indipendenti mettono il catalogo online con Shelfwise: da 6 a 41 nuove al mese, nov 2024–ott 2025` (`esempio nostro`)
  - risultato: `4.218.560 € recuperati in fatture non pagate · da 1.287 piccole imprese dal gennaio 2022 · tempo mediano 34 giorni` (`esempio nostro`)
  - editoriale: `Dal 2009 abbiamo montato 11.904 cucine in Lombardia. 7 nuovi clienti su 10 l'anno scorso sono arrivati su consiglio di un vicino.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: numeri dentro il testo (pagina chi siamo, lettera di vendita).
    - media: riga di quattro sotto la CTA dell'hero.
    - alta: un numero gigante accanto all'H1 + prezzo nella CTA (`Iscriviti a 89 € · 38.612 freelance iscritti dal 2021`).
    - `DP` numeri tondi inventati ("10.000+ clienti soddisfatti"), totali che includono gli account gratuiti mai attivi, count-up
      che parte da un valore gonfiato. Effetto: norma descrittiva apparente; backfire: i numeri tondi e senza base sono
      quelli che chi è scettico scarta come stime (AU-013).
- **Esempi reali.** Acquisition.com: quattro contatori a 40 px a Y 639 su desktop (10,000 Businesses Advised · 81 NPS ·
  97.1% Retention · 12,000 Participants) (riportato dal riferimento). Sparkman & Walton 2017: la norma dinamica ha
  raddoppiato gli ordini senza carne (riportato dal riferimento). Muchnik et al. 2013: un segnale positivo iniziale ha
  aumentato i voti positivi successivi del 32% (riportato dal riferimento).
- **In italiano.** `mln` e `mila` nei numeri grandi in testo corrente ("4,2 mln di ordini"), cifre complete nei contatori
  IT-019. "NPS" va spiegato a un pubblico non tecnico ("81 su 100 ci consiglierebbero" è più chiaro, se coerente con il
  dato). Percentuali con la virgola.
- **Evidenza.** Ricerca: norma "di questa stanza" 49,3% contro 37,2% dell'appello standard (Goldstein, Cialdini &
  Griskevicius 2008, come riportato da Bohner & Schlüter, la cui replica è stata più debole; riportato dal riferimento);
  norma dinamica raddoppia (Sparkman & Walton 2017, SP-007 grado B). CONVENZIONE sulla scelta dei 4 numeri.
- **Errori comuni.** "Anni di esperienza" come unico numero; quattro numeri sulla stessa cosa; etichette in maiuscolo
  illeggibili; count-up lento che mostra 0 a chi scorre veloce.
- **Collegamenti.** SP-032, SP-004, SP-007, SP-036, SP-031, AU-013; design SP-012 (design), MM-014; FX-100, FX-107; PF-018, PF-019, IT-019, IT-022;
  elementi `avatar-counter`, `case-study`, `announcement-bar`, `hero`.
- **Fonti.** Goldstein, Cialdini & Griskevicius 2008; Sparkman & Walton 2017; NN/g *Social proof in UX*.

### EL-016 · Inline popularity line (`popularity-line`)
- **Regola.** Slot di testo e limiti:
  - **numero + verbo + periodo**: ≤ 55 caratteri, verbo d'acquisto quando è possibile (`128 persone l'hanno comprato nelle ultime 24 ore`).
    Il verbo vale: "comprato" ha battuto "visto" nel test NYX.
  - **classifica** (most-bought): `N° 2 più comprato in Scarpe trail questa settimana`, ≤ 50 caratteri, con categoria e periodo.
  - **prenotazioni** (icon-tag): `Prenotato 23 volte questa settimana`.
  - **salvataggi** (saved): `3.400 persone hanno salvato il divano Alder`.
  - **iscrizioni** (course): `187 UX designer iscritti a ottobre`.
  - **sulla card**: numero + `comprati questa settimana`, ≤ 28 caratteri.
  Tono neutro: niente punti esclamativi, niente rosso allarme.
- **Perché funziona.** Il comportamento degli altri nel momento della scelta (SP-032, SC-020) e la classifica (SP-029); il
  periodo recente lo rende attuale. Vicino al bottone è l'ultima informazione prima del clic. Il verbo più vicino all'acquisto
  è la prova più forte (test NYX).
- **Come si scrive.** 1) Verbo: comprato > prenotato > iscritto > salvato > visto. Scegli il più forte che hai a volume
  sufficiente. 2) Periodo breve se il numero regge ("ultime 24 ore"), lungo se è basso ("questo mese"). 3) Categoria o
  segmento ("UX designer") se il prodotto è di nicchia. 4) Mostrala solo sui prodotti che sono davvero popolari: se compare
  ovunque si legge come rumore. Formula: FX-100.
- **Template.**
  - sotto il bottone: `128 persone l'hanno comprato nelle ultime 24 ore` · `3.000+ comprati nell'ultimo mese` · `412 venduti questa settimana` (`esempio nostro`)
  - classifica: `N° 2 più comprato in Scarpe trail questa settimana` (`esempio nostro`)
  - servizi/corsi: `Prenotato 23 volte questa settimana` · `187 UX designer iscritti a ottobre` (`esempio nostro`)
  - acquisti ponderati: `3.400 persone hanno salvato il divano Alder` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: `3.400 persone l'hanno salvato` (salvataggi, nessun tempo).
    - media: `3.000+ comprati nell'ultimo mese`.
    - alta: `128 persone l'hanno comprato nelle ultime 24 ore`, alternata ogni 5 s con `214 l'hanno nel carrello ora` (pattern
      Hunter Boots con due metriche reali).
    - `DP` numero generato al caricamento: `97 persone l'hanno comprato nell'ultima ora!` con `Math.random()`. Effetto: imita
      SC-020; backfire: Mathur ha trovato 38 messaggi di alta domanda su 47 mostrati staticamente a prescindere dal prodotto
      (riportato dal riferimento; DP-012), e il numero che cambia a ogni ricarica si scopre subito.
- **Esempi reali.** NYX: "comprato" ha aumentato il CTR del bottone del 43% e raddoppiato le transazioni; "visto" +32% CTR e
  +33% transazioni (riportato da VWO). Decathlon UK, widget visualizzazioni su 400 schede: +2,4% transazioni (riportato da
  VWO). Hunter Boots: +9% conversione UK; alternare due metriche +2% UK e +1% US (riportato da VWO).
- **In italiano.** "l'hanno comprato" con l'accordo del participio al genere del prodotto ("l'hanno comprata" per una
  borsa) IT-030: nei template dinamici prevedi le due forme o usa la forma impersonale `comprati 128 volte nelle ultime 24 ore`.
  "Best seller" è accettato, "più venduto" è più chiaro.
- **Evidenza.** PRACTITIONER (test singoli VWO/AB Tasty): +43% CTR e transazioni ×2 (NYX), +2,4% (Decathlon), +9% (Hunter
  Boots), tutti riportati da VWO. SC-020 grado B nello studio.
- **Errori comuni.** Riga su ogni prodotto; "visto da" quando hai i dati d'acquisto; numeri bassi ("2 persone l'hanno
  comprato questo mese"); rosso e punto esclamativo.
- **Collegamenti.** SP-032, SC-020, SP-028, SP-029, SP-059, DP-012; design SP-013 (design), US-007; FX-100, FX-086; PF-018, OF-027,
  IT-019; elementi `badge`, `stock-indicator`, `primary-button`, `activity-toast`.
- **Fonti.** VWO *NYX*; VWO *Decathlon*; VWO *Hunter Boots*.

### EL-017 · Live activity toast (`activity-toast`)
- **Regola.** Slot di testo e limiti (un toast = una riga + un tempo):
  - **chi**: nome + città (`Marta da Torino`) o ruolo + città (`Daniel, commercialista a Bologna`) o forma anonima
    (`Qualcuno a Copenaghen`), ≤ 32 caratteri.
  - **cosa**: verbo al passato + oggetto preciso, ≤ 40 caratteri (`ha comprato lo Starter Kit`, `ha attivato la prova gratuita`).
  - **quando**: tempo relativo ≤ 14 caratteri (`2 ore fa`, `14 min fa`), mai oltre 24 ore.
  - **fonte** (verified): `Verificato da [strumento]` / `ordine confermato`.
  - **totale** (aggregate, webinar): `27 persone hanno prenotato un tavolo oggi` / `342 iscritti finora`.
  - **feed statico**: titolo `Ordini recenti` + `Aggiornato alle 10:42`.
  - **toast recensione**: stelle + citazione ≤ 60 caratteri + nome, città, piattaforma.
  - **chiudi**: `Chiudi` (aria-label), ricordato per la sessione.
- **Perché funziona.** Attività visibile = altri stanno comprando qui, ora (SP-033, SP-001); la città vicina rafforza il
  legame recensioni-vendite (Forman et al. 2008, nota del riferimento; SP-039). Funziona soprattutto per brand poco noti,
  dove "qualcuno compra qui" toglie il primo dubbio.
- **Come si scrive.** 1) Solo eventi veri con volume costante (diversi all'ora); con volumi bassi usa il totale del giorno.
  2) Oggetto preciso (nome del prodotto o del piano), non "un prodotto". 3) Privacy: nome + città o ruolo + città.
  4) Ritmo: primo dopo 5–10 s, 4–8 s a schermo, massimo 3–5 per sessione (dal riferimento). 5) In pagine B2B usa
  l'evento che conta (prova attivata, upgrade), non la visita. Formula: FX-108, FX-071.
- **Template.**
  - acquisto: `Marta da Torino ha comprato lo Starter Kit · 2 ore fa` (`esempio nostro`)
  - B2B: `Chiara, titolare di studio a Bologna, è passata al piano Team · 41 min fa` (`esempio nostro`)
  - webinar: `Una HR manager di Padova si è iscritta alla sessione di giovedì · 342 iscritti finora · 6 min fa` (`esempio nostro`)
  - aggregato: `27 persone hanno prenotato un tavolo all'Osteria Nove oggi` (`esempio nostro`)
  - anonimo con prodotto: `Qualcuno a Bergamo ha comprato il Merino Crew blu · 25 min fa` (`esempio nostro`)
  - recensione: `★★★★☆ "Prezzo onesto, un po' in ritardo ma hanno avvisato." Imran, Lecco · Google` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: feed statico in pagina, `Ordini recenti · aggiornato alle 10:42`.
    - media: toast in basso a sinistra con nome, città, prodotto, tempo, chiudibile.
    - alta: toast con miniatura del prodotto e link alla scheda, rotazione regolare fino a 5 per sessione.
    - `DP` toast inventati: `nomi[rand()] + " da " + città[rand()] + " ha comprato " + rand(1,59) + " min fa"`, ogni 5 s, senza
      limite né chiudi. Effetto: dichiarato dai vendor (Proof "+15% in meno di 15 minuti", ProveSource "83% di conversioni in
      più" tra chi interagisce: selection bias, riportati dal riferimento); backfire: catalogato (DP-013), stessi nomi che si
      ripetono, eventi di giorni prima, plugin che "crea ordini falsi" documentati da Mathur 2019.
- **Esempi reali.** Mathur et al. 2019 (~53.000 schede prodotto, ~11.000 negozi): 313 messaggi di attività su 264 siti, 29
  ingannevoli su 20, 22 fornitori terzi (riportato da Mathur et al., arXiv). La forma integrata e controllata (widget
  Decathlon) ha misurato +1,5–3,3% (riportato dal riferimento).
- **In italiano.** `da Torino` per la provenienza, `a Torino` per il luogo di lavoro: "Marta da Torino" è naturale, "Marta di
  Torino" suona arcaico IT-020. Il tempo relativo con "fa": `14 min fa`. Accordo di genere: prepara "si è iscritto/a" o usa
  forma neutra `nuova iscrizione da Padova`.
- **Evidenza.** PRACTITIONER debole: dati d'effetto solo da vendor (SP-033, grado C); +1,5–3,3% per la forma integrata
  (Decathlon, riportato dal riferimento). FORTE sulla diffusione dei falsi (Mathur 2019).
- **Errori comuni.** Toast sopra la CTA o il form; ogni 5 secondi; "Qualcuno ha comprato qualcosa"; eventi di 3 giorni fa;
  toast nel checkout.
- **Collegamenti.** SP-033, DP-013, SP-059, SP-039, SP-001; design SP-014 (design), PO-015, MM-003; FX-108, FX-071; PF-018, PF-029, CT-020,
  IT-030; elementi `popularity-line`, `avatar-counter`, `sticky-cta`.
- **Fonti.** Mathur et al. *Dark Patterns at Scale* (CSCW 2019); Proof; TrustPulse.

### EL-018 · Popularity badge (`badge`)
- **Regola.** Slot di testo e limiti:
  - **etichetta**: 1–3 parole, ≤ 18 caratteri, maiuscoletto o pill (`Più scelto`, `Più venduto`, `Novità`, `Scelta del libraio`).
  - **dato a supporto** (pricing-tier): ≤ 30 caratteri (`Scelto dal 62% degli studi`).
  - **classifica** (rank): `N° 1 più venduto in Lampade da scrivania · ottobre 2025`.
  - **premio** (seal): anno + livello + nome del premio + riga di giuria ≤ 90 caratteri.
  - **leader di categoria**: nome del badge come rilasciato dalla piattaforma + categoria + stagione.
  - **scelta dello staff** (editorial-pick): `Scelta dello staff · Hana, libraia` + motivazione ≤ 30 parole.
  Un badge per gruppo di scelta.
- **Perché funziona.** La classifica di popolarità aumenta la domanda soprattutto in chi sceglie di rado (SP-028, SP-029; Cai,
  Chen & Fang); nel pricing "Più scelto" orienta (SP-040). La scelta firmata da un esperto è prova d'autorità diversa dalla
  prova dei pari (SP-042). Se tutto ha un badge, nessun badge funziona (Baymard).
- **Come si scrive.** 1) Una parola di popolarità + un dato quando lo hai ("Scelto dal 62%"). 2) Classifiche con ambito e
  periodo. 3) Premi con anno ed ente, mai solo "Premiato". 4) "Novità" e "Più venduto" sono diversi: non metterli insieme
  sulla stessa card se non hai i dati di entrambi. Formula nomi dei piani e "più scelto": FX-092.
- **Template.**
  - pill: `Più venduto` · `Più scelto` · `Novità` · `Top 3 in Maglieria` · `Il più ordinato` (`esempio nostro`)
  - pricing: `Più scelto · dal 62% degli studi` (`esempio nostro`)
  - classifica: `N° 1 più venduto in Lampade da scrivania · ottobre 2025` (`esempio nostro`)
  - premio: `2025 · Oro · Great Taste Awards — giudicato alla cieca da 500 chef e buyer` (`esempio nostro` di struttura)
  - staff pick: `Scelta dello staff · Hana, libraia — "Il romanzo che ho messo in mano a più persone quest'autunno."` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: tag testuale in maiuscoletto dopo il nome.
    - media: pill in alto a sinistra sulla card realmente più venduta.
    - alta: badge sul piano centrale del pricing con dato (`Scelto dal 62%`), unito a un'ancora di prezzo.
    - `DP` "Più venduto" o "Più scelto" senza dati di vendita, o sul piano più caro per spingerlo. Effetto: orienta come un vero
      badge (SP-040); backfire: è un claim di popolarità falso e, messo su metà del catalogo, smette di funzionare (Baymard).
- **Esempi reali.** Cai, Chen & Fang, *AER* 2009 (esperimento sul campo randomizzato in una catena di ristoranti di Pechino):
  mostrare la top-5 ne ha aumentato la domanda del 13–18%, di più nei clienti occasionali, con soddisfazione maggiore
  (riportato da NBER w13516). Sorensen 2007: entrare nella classifica dei best seller del NYT ha dato una spinta modesta al
  libro medio, molto maggiore agli esordienti (riportato dal riferimento).
- **In italiano.** "Bestseller" va scritto attaccato o "più venduto"; "Best choice" o "Top pick" in inglese su sito italiano
  sembrano importati IT-022. "Consigliato" è più debole di "Più scelto" perché non dice da chi; "Consigliato da Hana" sì.
- **Evidenza.** FORTE (esperimento sul campo randomizzato): +13–18% (Cai, Chen & Fang 2009). PRACTITIONER: badge su troppi
  prodotti smettono di funzionare (riportato da Baymard, *Badge UI*).
- **Errori comuni.** Tre badge sulla stessa card; badge "Offerta" che compete con "Più scelto"; "Premiato" senza ente; badge
  in inglese.
- **Collegamenti.** SP-028, SP-040, SP-029, AU-004, SP-042, DP-012; design SP-015 (design), PT-002; FX-092, FX-106; PF-018, PF-022,
  IT-015; elementi `pricing-tiers`, `popularity-line`, `press-bar`.
- **Fonti.** Cai, Chen & Fang (NBER w13516 / AER 2009); Baymard *Badge UI*.

## Miti e citazioni sbagliate

- "I popup di attività aumentano le conversioni del 15%" (o dell'83%): sono dati di vendor senza studio collegato e, nel
  secondo caso, misurati solo tra chi interagisce (riportato dal riferimento).
- "Come visto su" funziona sempre: AU-003 ha evidenza debole (grado D) e una testata non verificabile è un rischio.
- "Più numeri metti, più convinci": un numero basso danneggia (SP-031); quattro numeri sulla stessa cosa sono rumore.
