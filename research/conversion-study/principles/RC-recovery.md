# RC · Recupero

Schede del ramo `RC` dello [studio sulla conversione](../README.md). Indice generale: [README.md](./README.md). Legenda dei campi e delle sigle nel README dello studio. Le schede citano solo numeri con fonte; "riportato da" indica un dato di seconda mano, "dato vendor" un dato pubblicato da chi vende lo strumento.

**31 schede.**

## Indice

- [RC-001](#exit-intent-offer--rc-001) Exit-intent offer
- [RC-002](#timing-dei-popup-ritardo-e-pagine-viste--rc-002) Timing dei popup: ritardo e pagine viste
- [RC-003](#spin-to-win-e-popup-gamificati--rc-003) Spin-to-win e popup gamificati
- [RC-004](#popup-a-due-step-yesno-click-to-open--rc-004) Popup a due step (yes/no, click-to-open)
- [RC-005](#popup-incentivo-countdown-e-segmentazione-del-pubblico--rc-005) Popup: incentivo, countdown e segmentazione del pubblico
- [RC-006](#email-di-carrello-abbandonato--rc-006) Email di carrello abbandonato
- [RC-007](#timing-della-sequenza-di-carrello-abbandonato--rc-007) Timing della sequenza di carrello abbandonato
- [RC-008](#incentivo-nel-recupero-vs-allenare-ad-abbandonare--rc-008) Incentivo nel recupero vs "allenare ad abbandonare"
- [RC-009](#sms-di-carrello-abbandonato--rc-009) SMS di carrello abbandonato
- [RC-010](#browse-abandonment--rc-010) Browse abandonment
- [RC-011](#retargeting-generico-vs-dinamico-stadio-della-decisione--rc-011) Retargeting: generico vs dinamico (stadio della decisione)
- [RC-012](#retargeting-effetto-causale-frequenza-e-tempismo--rc-012) Retargeting: effetto causale, frequenza e tempismo
- [RC-013](#back-in-stock-avvisami-quando-torna-disponibile--rc-013) Back-in-stock (avvisami quando torna disponibile)
- [RC-014](#avviso-di-calo-prezzo--rc-014) Avviso di calo prezzo
- [RC-015](#promemoria-wishlist-e-salvati-per-dopo--rc-015) Promemoria wishlist e "salvati per dopo"
- [RC-016](#winback-dei-clienti-persi--rc-016) Winback dei clienti persi
- [RC-017](#flusso-di-cancellazione-con-offerte-di-salvataggio-save-flow--rc-017) Flusso di cancellazione con offerte di salvataggio (save flow)
- [RC-018](#dunning-e-churn-involontario--rc-018) Dunning e churn involontario
- [RC-019](#targeting-delle-azioni-di-retention-per-sensibilità-non-per-rischio--rc-019) Targeting delle azioni di retention per sensibilità, non per rischio
- [RC-020](#re-engagement-degli-iscritti-inattivi--rc-020) Re-engagement degli iscritti inattivi
- [RC-021](#downsell-dopo-unobiezione--rc-021) Downsell dopo un'obiezione
- [RC-022](#sequenza-di-urgenza-a-scadenza-chiusura-lancio--rc-022) Sequenza di urgenza a scadenza (chiusura lancio)
- [RC-023](#replay-del-webinar-con-scadenza--rc-023) Replay del webinar con scadenza
- [RC-024](#speed-to-lead-tempo-di-risposta-ai-lead--rc-024) Speed-to-lead (tempo di risposta ai lead)
- [RC-025](#missed-call-text-back-richiamata-via-sms-automatica--rc-025) Missed-call text back (richiamata via SMS automatica)
- [RC-026](#numero-e-cadenza-dei-follow-up--rc-026) Numero e cadenza dei follow-up
- [RC-027](#lead-nurturing-sequenze-drip--rc-027) Lead nurturing (sequenze drip)
- [RC-028](#promemoria-lasciato-a-metà-zeigarnik-vs-ovsiankina--rc-028) Promemoria "lasciato a metà" (Zeigarnik vs Ovsiankina)
- [RC-029](#promemoria-in-framing-di-perdita--rc-029) Promemoria in framing di perdita
- [RC-030](#promemoria-con-social-proof-e-scarsità--rc-030) Promemoria con social proof e scarsità
- [RC-031](#push-notification-e-chat-proattiva--rc-031) Push notification e chat proattiva

### Exit-intent offer · RC-001
- **Tipo:** tecnica
- **Meccanismo:** intercetta il visitatore nel momento in cui segnala l'uscita (movimento del cursore verso la barra, back su mobile). È l'ultima occasione di presentare un incentivo o un'alternativa a basso impegno (lead magnet, coupon) a chi altrimenti andrebbe perso del tutto: si sfrutta la loss aversion sul "lasciare qualcosa sul tavolo".
- **Come si applica:** mostrarla solo a chi non ha già convertito; offrire qualcosa di diverso dall'offerta principale (sconto primo ordine, guida, preventivo rapido, salvataggio carrello via email); su pagine prodotto/checkout puntare al recupero del carrello; su blog a un content upgrade coerente con l'articolo. Design: vedi design/.
- **Varianti:** exit-intent con sconto, con lead magnet, con "salva il carrello", con domanda ("Cosa ti ha fermato?"), con content gating B2B.
- **Esempi reali:** OptinMonster riporta casi cliente: Scott Wyden Imagery "ha recuperato il 21% dei carrelli abbandonati" con exit-intent; Storyly "+80% di conversioni sul form Contact Sales" con exit-intent + content gating; Christmas Lite Show "quasi il 30% dei visitatori convertiti in quattro settimane" **[dato vendor, case study]**. [link](https://optinmonster.com/exit-intent-popup-examples/)
- **Evidenza:** Wisepops (2026), *Popup benchmark* — gli exit-intent convertono in media al **3,94%**, sotto landing (4,72%) e scroll (5,37%); top 10% exit: 19,20% **[dato vendor]** (verificato). [link](https://wisepops.com/blog/popup-stats)
- **Quando funziona / quando no:** il tasso medio è basso perché il pubblico è per definizione già in uscita e poco motivato; il valore sta nel recupero incrementale, non nel CVR. Su mobile il "segnale di uscita" è impreciso. Le testimonianze vendor non hanno gruppo di controllo.
- **Tipi di sito:** e-commerce · info product · SaaS · servizi/consulenza · personal brand
- **Tecniche collegate:** RC-002, RC-003, RC-004, FD-005, IP-019, RE-005
- **Fonti:** [Wisepops 2026](https://wisepops.com/blog/popup-stats); [OptinMonster esempi exit-intent](https://optinmonster.com/exit-intent-popup-examples/); [OptinMonster Exit-Intent](https://optinmonster.com/features/exit-intent/)

### Timing dei popup: ritardo e pagine viste · RC-002
- **Tipo:** principio
- **Meccanismo:** un'offerta che arriva dopo che la pagina ha già costruito valore viene letta come pertinente (contesto); un popup immediato interrompe prima che esista interesse e viene chiuso per riflesso. Più pagine viste = intento dichiarato.
- **Come si applica:** non mostrare il popup a 0 secondi; partire da 6-15 s o dalla seconda pagina vista; calibrare sul tempo medio di permanenza della pagina specifica (Sumo suggerisce di partire dal time on page di Analytics). Mostrare l'offerta sulle pagine dove il contenuto la giustifica.
- **Varianti:** delay a tempo, delay a pagine viste, trigger a scroll %, trigger su click (on-demand), trigger su evento custom.
- **Esempi reali:** Sumo cita un popup su una pagina prodotto ebook, mostrato dopo 15 secondi, che offriva il primo capitolo gratis e convertiva al 38,4% **[dato vendor, singolo esempio]**.
- **Evidenza:** Wisepops (2026) — ritardo 11-15 s: **6,45%**; 6-10 s: 5,98%; 1-5 s: 5,93%; 0 s: **4,16%**; 16-20 s: 2,95%; 21-30 s: **1,53%**. Ritardo di 2 pagine: **9,84%**; 1 pagina: 7,87%; 3 pagine: 4,74%. Trigger su click: 54,42%; scroll: 5,37% **[dato vendor]** (verificato). [link](https://wisepops.com/blog/popup-stats) · Sumo (≈2017-2019, ~2 miliardi di popup) — CVR medio **3,09%**, top 10% **9,28%**; solo l'8% dei popup top-10% appariva entro 0-4 secondi **[dato vendor]** (verificato via archive.org). [link](https://web.archive.org/web/2019/https://sumo.com/stories/pop-up-statistics)
- **Quando funziona / quando no:** i ritardi lunghi convertono meno anche perché molti visitatori se ne sono già andati (survivorship: il denominatore cambia). I dati sono correlazionali tra campagne diverse, non A/B dello stesso popup. Il trigger "click" converte di più perché è auto-selezione (chi clicca vuole l'offerta).
- **Tipi di sito:** e-commerce · info product · personal brand · SaaS
- **Tecniche collegate:** RC-001, RC-004, PE-023, IP-002
- **Fonti:** [Wisepops 2026](https://wisepops.com/blog/popup-stats); [Sumo via archive.org](https://web.archive.org/web/2019/https://sumo.com/stories/pop-up-statistics)

### Spin-to-win e popup gamificati · RC-003
- **Tipo:** tecnica
- **Meccanismo:** trasforma lo scambio "email in cambio di sconto" in un gioco: incertezza del premio (ricompensa variabile), sensazione di aver "vinto" (endowment sul premio), costo percepito del dare l'email ridotto dal divertimento. Il premio vinto genera poi urgenza a usarlo.
- **Come si applica:** ruota o gratta-e-vinci in cui ogni spicchio è un premio reale (sconti diversi, spedizione gratuita); chiedere l'email (e/o telefono) per "girare"; mostrare il codice vinto con scadenza breve; collegare il codice a un'email di promemoria. Design: vedi design/.
- **Varianti:** ruota della fortuna, gratta e vinci, slot, quiz con premio, "apri la scatola".
- **Esempi reali:** —
- **Evidenza:** Wisepops (2026) — popup spin-to-win **29,99%** di conversione contro **4,04%** dei popup tradizionali; top 10% gamificati 59,18% **[dato vendor]** (verificato). [link](https://wisepops.com/blog/popup-stats)
- **Quando funziona / quando no:** forte in e-commerce B2C con margini che reggono lo sconto; rischio di lista "cacciatori di sconto" con basso valore successivo (il dato vendor misura iscrizioni, non ricavi). Incongruente per brand premium, B2B e servizi professionali.
- **Tipi di sito:** e-commerce · info product
- **Tecniche collegate:** RC-002, RC-008, FD-069, FD-010, SC-007, SC-016
- **Fonti:** [Wisepops 2026](https://wisepops.com/blog/popup-stats)

### Popup a due step (yes/no, click-to-open) · RC-004
- **Tipo:** tecnica
- **Meccanismo:** il primo passo è una micro-scelta a costo zero ("Sì, voglio la guida"); il form arriva solo dopo. Il piccolo impegno iniziale aumenta la probabilità di completare (consistenza, foot-in-the-door) e fa sentire il form come una scelta propria. OptinMonster lo giustifica citando l'effetto Zeigarnik, che però non regge alla meta-analisi (vedi RC-028).
- **Come si applica:** pulsante o link nel contenuto ("Scarica il PDF") che apre il form; oppure popup con domanda sì/no prima del campo email; il secondo step ripete il beneficio scelto. Design: vedi design/.
- **Varianti:** MonsterLinks (click-to-open), yes/no popup, multi-step con domanda di segmentazione (es. "Per chi stai comprando?").
- **Esempi reali:** OptinMonster cita CodeInWP "+1000%" e Bulkly "+134% trial" con MonsterLinks **[dato vendor, testimonianza senza metodo]**. [link](https://optinmonster.com/monsterlinks/)
- **Evidenza:** Wisepops (2026) — popup multi-step **5,17%** contro **4,62%** single-step (+12%) **[dato vendor]** (verificato). [link](https://wisepops.com/blog/popup-stats)
- **Quando funziona / quando no:** il guadagno medio misurato è modesto (+12%); i numeri a tre/quattro cifre dei vendor sono casi isolati. Ogni step in più è anche un punto di abbandono: il secondo step deve essere breve.
- **Tipi di sito:** e-commerce · info product · SaaS · personal brand · servizi/consulenza
- **Tecniche collegate:** RC-002, RC-028, IP-002, IP-001, IP-015
- **Fonti:** [OptinMonster MonsterLinks](https://optinmonster.com/monsterlinks/); [Wisepops 2026](https://wisepops.com/blog/popup-stats)

### Popup: incentivo, countdown e segmentazione del pubblico · RC-005
- **Tipo:** tecnica
- **Meccanismo:** un incentivo concreto (sconto) rende lo scambio chiaro; un countdown aggiunge urgenza; parlare solo ai nuovi visitatori rende il messaggio pertinente (un "benvenuto" a chi è già cliente stona).
- **Come si applica:** popup di benvenuto solo per nuovi visitatori con sconto primo ordine; countdown reale legato alla validità del codice; messaggi diversi per visitatori di ritorno (es. "riprendi da dove eri rimasto"); targeting per sorgente UTM (messaggio coerente con l'annuncio).
- **Varianti:** sconto %, spedizione gratuita, regalo; countdown sessione; targeting UTM, geo, pagina.
- **Esempi reali:** —
- **Evidenza:** Wisepops (2026) — con sconto **7,45%** vs senza 4,60%; con countdown **12,84%** vs 4,73%; solo nuovi visitatori **8,30%**, solo ritorno 5,09%, nessun targeting 4,60%; targeting UTM 5,84% vs 4,51%; tasso medio e-commerce 6,88%, B2B 2,01% **[dato vendor]** (verificato). [link](https://wisepops.com/blog/popup-stats)
- **Quando funziona / quando no:** dati osservazionali: le campagne con countdown sono spesso promozioni a tempo, già più attrattive. In B2B il popup rende un terzo rispetto all'e-commerce.
- **Tipi di sito:** e-commerce · info product · SaaS
- **Tecniche collegate:** RC-002, RC-003, SC-007, SC-016, PE-003
- **Fonti:** [Wisepops 2026](https://wisepops.com/blog/popup-stats)

### Email di carrello abbandonato · RC-006
- **Tipo:** tecnica
- **Meccanismo:** promemoria su un'intenzione già espressa: riduce la dimenticanza (attenzione limitata), riattiva l'endowment ("il *tuo* carrello") e offre un canale per rimuovere l'obiezione che ha bloccato l'acquisto.
- **Come si applica:** trigger su carrello o checkout iniziato con email nota; 1ª email semplice con prodotto, immagine, link diretto al carrello ripristinato; 2ª con risposta alle obiezioni (spedizione, resi, recensioni); 3ª con alternativa o richiesta di feedback; incentivo solo se serve (vedi RC-008). Personalizzare l'oggetto con nome e prodotto.
- **Varianti:** carrello vs checkout abbandonato; con/senza sconto; con raccomandazioni; con social proof del prodotto.
- **Esempi reali:** —
- **Evidenza:** Klaviyo (2026), *Omnichannel Benchmark Report* (oltre 110.000 clienti) — il flusso carrello abbandonato ha il **revenue per recipient più alto di tutti i flussi**: **$6,77** email (top 10%: $13,70), **$4,48** SMS (top 10%: $8,69); click rate email **6%** (top 10%: 11,3%) contro 6,5% del welcome **[dato vendor]** (verificato). [link](https://www.klaviyo.com/blog/abandoned-cart-benchmarks) · Klaviyo — conversione media delle email automatiche di carrello abbandonato **3,55%** vs 0,10% della campagna media **[dato vendor]** (verificato). [link](https://www.klaviyo.com/blog/browse-abandonment-email) · Omnisend — carrello abbandonato, welcome e browse abandonment insieme generano **l'87% degli ordini da automazioni** **[dato vendor]** (verificato). [link](https://www.omnisend.com/blog/email-marketing-statistics/) · Baymard — tasso medio di abbandono del carrello **70,22%** (media di 50 studi 2006-2025, range 55-84%) (verificato). [link](https://baymard.com/lists/cart-abandonment-rate)
- **Quando funziona / quando no:** funziona solo per chi ha lasciato l'email prima dell'abbandono (catturarla presto nel checkout). Il RPR non è incrementale: parte di quegli acquisti sarebbe avvenuta comunque. Il 42% di chi abbandona dice "stavo solo guardando" (Baymard): per questi conta il promemoria, non lo sconto.
- **Tipi di sito:** e-commerce · info product · SaaS (checkout self-serve)
- **Tecniche collegate:** RC-007, RC-008, RC-009, RC-010, FD-010, AF-024, AF-022
- **Fonti:** [Klaviyo benchmark carrello 2026](https://www.klaviyo.com/blog/abandoned-cart-benchmarks); [Klaviyo browse](https://www.klaviyo.com/blog/browse-abandonment-email); [Omnisend statistiche](https://www.omnisend.com/blog/email-marketing-statistics/); [Baymard](https://baymard.com/lists/cart-abandonment-rate)

### Timing della sequenza di carrello abbandonato · RC-007
- **Tipo:** tecnica
- **Meccanismo:** l'intenzione decade rapidamente; il primo promemoria deve arrivare mentre il prodotto è ancora "in testa", ma non così presto da sembrare sorveglianza. I messaggi successivi possono alzare la pressione (incentivo, scarsità).
- **Come si applica:** Klaviyo suggerisce: 1ª email **2-4 ore** dopo l'abbandono, semplice e amichevole; 2ª **24-48 ore** dopo, più commerciale o con offerta personalizzata; sequenza tipica a 3 messaggi (email 2-4 h → SMS con sconto a 24 h → messaggio finale a 48 h con alternative o richiesta di feedback).
- **Varianti:** canale scelto per "channel affinity"; quiet hours; sequenza breve (2) per prodotti d'impulso, più lunga per carrelli di valore.
- **Esempi reali:** —
- **Evidenza:** Klaviyo, *12 abandoned cart email best practices* — raccomandazione 2-4 h per la prima email, 24-48 h per la seconda **[raccomandazione vendor, non test pubblicato]** (verificato). [link](https://www.klaviyo.com/blog/abandoned-cart-email) · Klaviyo benchmark 2026 — sequenza tipo a 3 messaggi (verificato). [link](https://www.klaviyo.com/blog/abandoned-cart-benchmarks)
- **Quando funziona / quando no:** la regola diffusa "prima email entro 1 ora" non trova oggi conferma nelle fonti Klaviyo consultate, che indicano 2-4 h: va testata. Nessuno studio indipendente controllato trovato sul timing ottimale.
- **Tipi di sito:** e-commerce · info product
- **Tecniche collegate:** RC-006, RC-009, RC-022
- **Fonti:** [Klaviyo best practice](https://www.klaviyo.com/blog/abandoned-cart-email); [Klaviyo benchmark](https://www.klaviyo.com/blog/abandoned-cart-benchmarks)

### Incentivo nel recupero vs "allenare ad abbandonare" · RC-008
- **Tipo:** principio
- **Meccanismo:** lo sconto nel recupero alza il tasso di completamento, ma se è prevedibile insegna ai clienti (soprattutto ricorrenti) che abbandonare paga: diventa un prezzo di riferimento più basso e una strategia di attesa.
- **Come si applica:** prima email senza sconto; incentivo solo dalla 2ª-3ª e solo per segmenti selezionati (carrelli di valore alto, primo acquisto, abbandoni dovuti al costo di spedizione); preferire incentivi non di prezzo (spedizione gratuita, regalo, estensione resi); limitare la frequenza per profilo; mai sconto automatico ai clienti abituali.
- **Varianti:** sconto progressivo; spedizione gratuita (Baymard: il 40% di chi abbandona, esclusi i "solo guardando", cita costi extra troppo alti); omaggio; sconto solo su carrelli oltre soglia.
- **Esempi reali:** —
- **Evidenza:** Klaviyo (2026) — "gli sconti possono lavorarti contro insegnando agli acquirenti ad aspettare uno sconto prima di comprare"; consiglia di incentivare solo i carrelli di valore alto **[raccomandazione vendor]** (verificato). [link](https://www.klaviyo.com/blog/abandoned-cart-benchmarks) · Baymard — cause di abbandono escluso "just browsing": costi extra 40%, consegna lenta 20%, sfiducia sulla carta 19%, obbligo account 18%, checkout lungo 17% (verificato). [link](https://baymard.com/lists/cart-abandonment-rate)
- **Quando funziona / quando no:** non ho trovato studi accademici indipendenti che quantifichino l'effetto di "addestramento" sugli abbandoni; resta un rischio logico e una raccomandazione vendor. Lo sconto è più giustificato quando la causa d'abbandono è il prezzo/costo extra.
- **Tipi di sito:** e-commerce · info product · SaaS
- **Tecniche collegate:** RC-006, RC-017, PR-004, PR-002, DP-034
- **Fonti:** [Klaviyo](https://www.klaviyo.com/blog/abandoned-cart-benchmarks); [Baymard](https://baymard.com/lists/cart-abandonment-rate)

### SMS di carrello abbandonato · RC-009
- **Tipo:** tecnica
- **Meccanismo:** canale più intrusivo e immediato dell'email; letto quasi subito, quindi adatto a promemoria brevi a ridosso dell'abbandono o come secondo tocco dopo un'email ignorata.
- **Come si applica:** consenso SMS raccolto nel popup o nel checkout; 1 SMS breve con link diretto al carrello; eventuale incentivo; rispettare quiet hours; non duplicare lo stesso messaggio su email e SMS nello stesso momento.
- **Varianti:** SMS come primo tocco per chi ha affinità SMS; MMS con immagine prodotto; conversazionale (risposta a un operatore).
- **Esempi reali:** —
- **Evidenza:** Klaviyo (2026) — RPR SMS carrello **$4,48** (top 10%: $8,69); click rate **10,3%** (top 10%: 18,5%) **[dato vendor]** (verificato). [link](https://www.klaviyo.com/blog/abandoned-cart-benchmarks) · Omnisend (2026) — SMS automatici convertono allo **0,77%** contro **0,12%** delle campagne SMS; CTR medio SMS automatici 20,34% **[dato vendor]** (verificato). [link](https://www.omnisend.com/blog/sms-marketing-statistics/)
- **Quando funziona / quando no:** costo per messaggio più alto dell'email; RPR medio inferiore all'email nel dato Klaviyo. Fastidio alto se troppi messaggi.
- **Tipi di sito:** e-commerce · lead gen locale
- **Tecniche collegate:** RC-006, RC-007, RC-024
- **Fonti:** [Klaviyo](https://www.klaviyo.com/blog/abandoned-cart-benchmarks); [Omnisend SMS](https://www.omnisend.com/blog/sms-marketing-statistics/)

### Browse abandonment · RC-010
- **Tipo:** tecnica
- **Meccanismo:** chi ha visto un prodotto senza aggiungerlo ha un intento più debole ma reale; un promemoria pertinente (lo stesso prodotto, alternative, contenuti che rispondono ai dubbi) può spostarlo verso un'intenzione più forte.
- **Come si applica:** trigger su visualizzazione prodotto di un iscritto identificato; tono "di consiglio" più che di pressione; includere benefici, recensioni, confronto con alternative; segmentare per numero di visite allo stesso prodotto e per cliente/nuovo.
- **Varianti:** browse di categoria; browse ripetuto (2+ visite allo stesso prodotto); browse con contenuto educativo per prodotti complessi.
- **Esempi reali:** —
- **Evidenza:** Klaviyo — browse abandonment converte allo **0,96%**, 9,6 volte la campagna media (0,10%), sotto il carrello abbandonato (3,55%) ma con open rate più alto **[dato vendor]** (verificato). [link](https://www.klaviyo.com/blog/browse-abandonment-email) · Klaviyo (2026) — click rate medio browse abandonment 5,6%; nel settore hardware & home improvement 6,5% contro 6,4% del carrello **[dato vendor]** (verificato). [link](https://www.klaviyo.com/blog/abandoned-cart-benchmarks)
- **Quando funziona / quando no:** più utile con cataloghi ampi, prezzi alti e prodotti che richiedono educazione (Klaviyo). Rischio di sembrare sorveglianza se troppo rapido o insistente.
- **Tipi di sito:** e-commerce
- **Tecniche collegate:** RC-006, RC-013, PE-015, PE-010
- **Fonti:** [Klaviyo browse](https://www.klaviyo.com/blog/browse-abandonment-email); [Klaviyo benchmark](https://www.klaviyo.com/blog/abandoned-cart-benchmarks)

### Retargeting: generico vs dinamico (stadio della decisione) · RC-011
- **Tipo:** principio
- **Meccanismo:** all'inizio della ricerca le preferenze sono astratte (construal level alto) e un annuncio di brand/categoria funziona meglio; quando le preferenze si sono ristrette, l'annuncio con il prodotto esatto visto diventa efficace.
- **Come si applica:** segmentare il pubblico di retargeting per segnali di stadio: chi ha visitato solo home/categorie → creatività generica di brand o di categoria; chi ha confrontato, letto recensioni, aggiunto al carrello → annuncio dinamico del prodotto visto.
- **Varianti:** retargeting di categoria, dinamico con prodotto, dinamico con alternative, sequenziale (generico → specifico).
- **Esempi reali:** esperimento su un'azienda di viaggi online (Lambrecht & Tucker).
- **Evidenza:** Lambrecht & Tucker (2013), *When Does Retargeting Work? Information Specificity in Online Advertising*, Journal of Marketing Research 50(5) — esperimento di campo: gli annunci dinamici sono **in media meno efficaci** degli equivalenti generici; smettono di sottoperformare quando il comportamento indica preferenze già evolute (es. visita a siti di recensioni). (verificato su abstract) [link](https://doi.org/10.1177/002224371305000508)
- **Quando funziona / quando no:** contraddice l'idea "più personalizzato = meglio". Lo studio riguarda un settore (viaggi) con ricerca prolungata; in prodotti d'impulso lo stadio può contare meno.
- **Tipi di sito:** e-commerce · SaaS · info product · servizi/consulenza
- **Tecniche collegate:** RC-012, FD-028, PE-007
- **Fonti:** [Lambrecht & Tucker 2013 (DOI)](https://doi.org/10.1177/002224371305000508); [SSRN 1795105](https://doi.org/10.2139/ssrn.1795105)

### Retargeting: effetto causale, frequenza e tempismo · RC-012
- **Tipo:** principio
- **Meccanismo:** il retargeting ricorda il sito a chi lo ha già visitato; l'effetto è massimo subito dopo la visita e decresce col tempo; l'esposizione precoce rende più efficaci le successive (complementarità).
- **Come si applica:** concentrare budget e frequenza nei primi giorni dopo la visita; finestre di retargeting brevi per prodotti a decisione rapida; misurare con holdout (gruppo di controllo) e non con i last-click, perché molti utenti retargetizzati sarebbero tornati comunque.
- **Varianti:** finestre 1-7-30 giorni; frequency cap; esclusione dei convertiti.
- **Esempi reali:** esperimento con un venditore online di prodotti per la casa (Sahni et al.); campagna di un retailer online misurata con Ghost Ads (Johnson et al.).
- **Evidenza:** Sahni, Narayanan, Kalyanam (2016/2019), *An Experimental Investigation of the Effects of Retargeted Advertising: The Role of Frequency and Timing* — esperimento randomizzato: il retargeting fa tornare il **14,6% di utenti in più** entro 4 settimane; il **33%** dell'effetto della prima settimana avviene il primo giorno; l'effetto in settimana 2 è più alto se in settimana 1 c'era esposizione. (verificato su abstract) [link](https://doi.org/10.2139/ssrn.2852484) · Johnson, Lewis, Nubbemeyer (2017), *Ghost Ads* — retargeting display: **+17,2% visite** al sito e **+10,5% acquisti**. (verificato su abstract) [link](https://doi.org/10.2139/ssrn.2620078)
- **Quando funziona / quando no:** l'effetto incrementale reale è dell'ordine del 10-17%, molto meno di quanto suggerisce l'attribuzione last-click. Frequenza molto alta: nessun dato verificato qui sul punto di saturazione.
- **Tipi di sito:** e-commerce · SaaS · info product · lead gen locale
- **Tecniche collegate:** RC-011, FD-015, RC-012, RC-019
- **Fonti:** [Sahni et al. SSRN](https://doi.org/10.2139/ssrn.2852484); [Johnson et al. SSRN](https://doi.org/10.2139/ssrn.2620078)

### Back-in-stock (avvisami quando torna disponibile) · RC-013
- **Tipo:** tecnica
- **Meccanismo:** l'utente ha espresso desiderio per un bene che non poteva avere: la scarsità vissuta ne aumenta il valore percepito e la notifica arriva con intento altissimo e auto-dichiarato. Bonus: si raccoglie l'email anche da chi non può comprare ora.
- **Come si applica:** pulsante "Avvisami" sulle varianti esaurite (email/SMS/push); notifica immediata al rientro con quantità limitate dichiarate se vere; ordinare l'invio (prima chi si è iscritto prima) per non esaurire subito; usare il volume di richieste per decidere i riassortimenti.
- **Varianti:** pre-order; "lista d'attesa"; notifica a scaglioni.
- **Esempi reali:** —
- **Evidenza:** Omnisend — le email back-in-stock hanno il **tasso di conversione più alto tra le automazioni (6,46%)**; in un altro anno 59,19% open e 5,34% conversione; invii back-in-stock aumentati 4x anno su anno **[dato vendor]** (verificato). [link](https://www.omnisend.com/blog/email-marketing-statistics/)
- **Quando funziona / quando no:** dipende da quanto spesso si va in rottura di stock e da quanto il prodotto è insostituibile. Se il rientro tarda mesi l'intento evapora.
- **Tipi di sito:** e-commerce
- **Tecniche collegate:** RC-014, RC-015, SC-001, SC-028
- **Fonti:** [Omnisend statistiche email](https://www.omnisend.com/blog/email-marketing-statistics/)

### Avviso di calo prezzo · RC-014
- **Tipo:** tecnica
- **Meccanismo:** l'utente ha già scelto il prodotto ma il prezzo era sopra la sua soglia; l'avviso trasforma la differenza in un "guadagno" percepito (prezzo di riferimento = prezzo visto prima) e crea urgenza se il calo è temporaneo.
- **Come si applica:** opzione "avvisami se cala" sulla pagina prodotto o trigger automatico per chi ha visto/aggiunto al carrello o in wishlist; mostrare prezzo precedente e nuovo; indicare la durata del prezzo se limitata.
- **Varianti:** soglia di prezzo scelta dall'utente; calo su prodotti in wishlist o carrello; calo su prodotti visti.
- **Esempi reali:** —
- **Evidenza:** nessun benchmark indipendente o vendor con numeri verificato in questa sessione.
- **Quando funziona / quando no:** funziona per categorie confrontate sul prezzo; può danneggiare chi ha appena pagato il prezzo pieno (rimorso dell'acquirente, richieste di rimborso della differenza).
- **Tipi di sito:** e-commerce · SaaS (promo piano annuale)
- **Tecniche collegate:** RC-013, RC-015, PR-004, PR-002, FD-007, PR-001
- **Fonti:** —

### Promemoria wishlist e "salvati per dopo" · RC-015
- **Tipo:** tecnica
- **Meccanismo:** salvare è un micro-impegno e un segnale di intento; il promemoria riattiva la memoria e un evento (calo prezzo, poche scorte, nuovi colori) dà la ragione per tornare ora.
- **Come si applica:** consentire il salvataggio con un clic (e chiedere email solo lì); promemoria legati a eventi reali (stock basso, prezzo, ritorno in magazzino); riepiloghi periodici della wishlist; condivisione della wishlist (regali).
- **Varianti:** wishlist pubblica/regalo; "salva carrello per dopo"; board stile Pinterest.
- **Esempi reali:** —
- **Evidenza:** nessun numero verificato in questa sessione.
- **Quando funziona / quando no:** le wishlist abbassano l'attrito ma possono diventare un modo di rimandare all'infinito: il valore viene dal promemoria con motivo, non dal salvataggio in sé.
- **Tipi di sito:** e-commerce
- **Tecniche collegate:** RC-013, RC-014, IP-001, IP-015, FD-010
- **Fonti:** —

### Winback dei clienti persi · RC-016
- **Tipo:** tecnica
- **Meccanismo:** i clienti persi conoscono già il prodotto (costi di apprendimento azzerati); la probabilità di riconquista cresce con la forza della prima relazione. Un prezzo di riacquisizione basso funziona come soglia d'ingresso; dopo il rientro si può tornare a prezzi normali.
- **Come si applica:** segmentare per durata/valore della prima relazione e per motivo dell'abbandono; offerta di rientro più generosa per i clienti storici; prezzo ridotto per il rientro e poi pieno; messaggio su cosa è cambiato (nuove funzioni, problema risolto).
- **Varianti:** email "ci manchi"; offerta prezzo di rientro; "abbiamo sistemato X"; win-back dopo cancellazione abbonamento.
- **Esempi reali:** —
- **Evidenza:** Thomas, Blattberg, Fox (2004), *Recapturing Lost Customers*, JMR 41(1) — la strategia di prezzo ottimale nel loro caso è un **prezzo di riacquisizione basso e prezzi più alti dopo il rientro**. (verificato su abstract) [link](https://doi.org/10.1509/jmkr.41.1.31.25086) · Kumar, Bhagwat, Zhang (2015), *Regaining "Lost" Customers*, Journal of Marketing 79(4) — più forte la relazione nella prima vita del cliente, più probabile che accetti l'offerta di win-back; motivo dell'abbandono e natura dell'offerta influenzano riacquisizione, durata e profittabilità della seconda vita. (verificato su abstract) [link](https://doi.org/10.1509/jm.14.0107)
- **Quando funziona / quando no:** chi se n'è andato per un problema di servizio va affrontato sul problema, non solo sul prezzo (Kumar et al.). Win-back aggressivi ripetuti ricreano il problema dell'"allenare" al ricatto della cancellazione.
- **Tipi di sito:** SaaS · e-commerce · servizi/consulenza · info product
- **Tecniche collegate:** RC-017, RC-018, PC-027
- **Fonti:** [Thomas et al. 2004](https://doi.org/10.1509/jmkr.41.1.31.25086); [Kumar et al. 2015](https://doi.org/10.1509/jm.14.0107)

### Flusso di cancellazione con offerte di salvataggio (save flow) · RC-017
- **Tipo:** tecnica
- **Meccanismo:** al momento della cancellazione si chiede il motivo e si propone l'alternativa che risponde a quel motivo (sconto per "costa troppo", pausa per "non lo uso ora", piano ridotto). Lo status quo e la loss aversion ("perderai i tuoi dati/storico") lavorano a favore della permanenza.
- **Come si applica:** survey a scelta singola sul motivo → offerta mirata: sconto una tantum, pausa con durata di default breve (es. 1 mese) estendibile, downgrade a piano "lite", estensione trial, contatto col supporto; ricordare cosa si perde; conferma finale chiara.
- **Varianti:** offerte adattive per segmento; piani nascosti mostrati solo in cancellazione; passaggio di seat in team.
- **Esempi reali:** —
- **Evidenza:** Churnkey (2025), *State of Retention* (quasi 3 milioni di sessioni di cancellazione) — tasso di accettazione per tipo di offerta: **sconto 53,9%**, **pausa 19,2%**, cambio piano 6,7%, altro 20,2%; motivi di cancellazione 2024: budget 32,97%, uso poco frequente 30,6%, aspettative non rispettate 8,63% **[dato vendor]** (verificato). [link](https://churnkey.co/reports/state-of-retention-2025) · Recurly — "il 38% dei consumatori preferisce mettere in pausa piuttosto che cancellare"; dove è stata offerta la pausa, uso della pausa +337% e 3 su 4 sono tornati entro mesi **[dato vendor, State of Subscriptions 2026]** (verificato). [link](https://recurly.com/research/churn-rate-benchmarks/)
- **Quando funziona / quando no:** Churnkey osserva che pause lunghe aumentano dispute e cancellazioni subito dopo; consiglia sconti contenuti prima di quelli più generosi. "Budget" spesso nasconde insoddisfazione sul valore. Vedi RC-019 sul targeting.
- **Tipi di sito:** SaaS · info product (membership) · e-commerce (abbonamenti)
- **Tecniche collegate:** RC-016, RC-018, RC-019, FD-011, FD-005, DP-021
- **Fonti:** [Churnkey 2025](https://churnkey.co/reports/state-of-retention-2025); [Recurly](https://recurly.com/research/churn-rate-benchmarks/)

### Dunning e churn involontario · RC-018
- **Tipo:** tecnica
- **Meccanismo:** parte del churn non è una scelta: carta scaduta, fondi insufficienti, blocco antifrode. Il cliente vuole restare; serve solo togliere attrito al pagamento.
- **Come si applica:** retry automatici intelligenti sui soft decline (non sui hard decline); account updater; email e SMS di dunning con link diretto all'aggiornamento carta senza login; muro di pagamento in-app; chiedere una carta di backup; tono di servizio ("il tuo pagamento non è andato a buon fine"), non di minaccia.
- **Varianti:** pre-dunning (carta in scadenza); pagamento parziale; periodo di grazia; contatto al referente billing.
- **Esempi reali:** Stripe abilita Smart Retries di default sui nuovi account (documentazione).
- **Evidenza:** Churnkey (2025) — su oltre mille aziende, churn volontario mensile intorno al **7%**, involontario intorno all'**1%**; recuperato il **70%** del churn involontario rilevato; con sole email e SMS di dunning recupero medio **42%** **[dato vendor]** (verificato). [link](https://churnkey.co/reports/state-of-retention-2025) · Recurly — mediana churn annuo involontario nel cohort ARPC $250+ 0,18%; Digital Media involontario 1,59% **[dato vendor]** (verificato). [link](https://recurly.com/research/churn-rate-benchmarks/)
- **Quando funziona / quando no:** maggiore impatto in B2C a basso prezzo e su carte di debito; retry eccessivi sono penalizzati dai circuiti (Churnkey riporta limiti di retry Visa/Mastercard).
- **Tipi di sito:** SaaS · info product · e-commerce (abbonamenti)
- **Tecniche collegate:** RC-017, AF-013
- **Fonti:** [Churnkey 2025](https://churnkey.co/reports/state-of-retention-2025); [Recurly](https://recurly.com/research/churn-rate-benchmarks/); [Stripe Smart Retries](https://docs.stripe.com/billing/revenue-recovery/smart-retries)

### Targeting delle azioni di retention per sensibilità, non per rischio · RC-019
- **Tipo:** principio
- **Meccanismo:** i clienti più a rischio di abbandono non sono necessariamente quelli che reagiscono all'intervento; mirare per "uplift" (chi cambia comportamento se contattato) invece che per probabilità di churn.
- **Come si applica:** test randomizzati con gruppo di controllo sulle campagne di retention/winback; modellare la differenza di risposta tra trattati e non trattati; concentrare incentivi sui segmenti con uplift positivo; escludere chi resterebbe comunque o chi reagisce male al contatto.
- **Varianti:** uplift modeling; holdout permanenti; offerte adattive.
- **Esempi reali:** due esperimenti di campo (Ascarza).
- **Evidenza:** Ascarza (2018), *Retention Futility: Targeting High-Risk Customers Might Be Ineffective*, JMR — combinando due esperimenti di campo e machine learning, i clienti a più alto rischio non sono necessariamente i migliori target; conviene mirare in base alla sensibilità all'intervento. (verificato su abstract) [link](https://doi.org/10.2139/ssrn.2759170)
- **Quando funziona / quando no:** richiede volumi sufficienti per test con controllo. Vale anche per sconti nei recuperi carrello (RC-008).
- **Tipi di sito:** SaaS · e-commerce · info product
- **Tecniche collegate:** RC-008, RC-016, RC-017
- **Fonti:** [Ascarza SSRN](https://doi.org/10.2139/ssrn.2759170)

### Re-engagement degli iscritti inattivi · RC-020
- **Tipo:** tecnica
- **Meccanismo:** gli iscritti che non aprono da mesi abbassano la deliverability e nascondono il vero pubblico; una sequenza di riattivazione con domanda esplicita ("vuoi ancora ricevere?") e un motivo per tornare recupera una parte e pulisce il resto.
- **Come si applica:** definire inattività (es. nessuna apertura/click in N mesi, considerando che le aperture sono inaffidabili); 2-3 email: valore/novità, offerta o contenuto migliore, "ultima email" con scelta frequenza/argomenti; sopprimere chi non risponde.
- **Varianti:** preference center; riduzione frequenza; cambio canale (SMS, push).
- **Esempi reali:** —
- **Evidenza:** nessun numero indipendente verificato in questa sessione. Klaviyo (2026) dichiara che il welcome flow ha click rate più alto (6,5%) del carrello, a indicare che i primi giorni dopo l'iscrizione sono il momento di maggiore engagement **[dato vendor]** (verificato). [link](https://www.klaviyo.com/blog/abandoned-cart-benchmarks)
- **Quando funziona / quando no:** la "ultima email" con perdita esplicita è un loss frame: Karlan et al. non trovano differenze tra framing guadagno/perdita nei promemoria (RC-029). Non riattivare iscritti di anni fa senza consenso fresco: danneggia la reputazione del mittente.
- **Tipi di sito:** e-commerce · info product · personal brand · SaaS
- **Tecniche collegate:** RC-016, RC-029, PC-007
- **Fonti:** [Klaviyo benchmark](https://www.klaviyo.com/blog/abandoned-cart-benchmarks)

### Downsell dopo un'obiezione · RC-021
- **Tipo:** framework
- **Meccanismo:** quando il "no" riguarda prezzo o impegno, una versione ridotta (meno funzioni, pagamento rateale, prova gratuita) mantiene la relazione e cattura valore dal cliente che altrimenti uscirebbe. Funziona anche per contrasto con l'offerta appena rifiutata.
- **Come si applica:** dopo rifiuto dell'offerta principale o al tentativo di uscita dal checkout: proporre rate, piano più leggero, trial o versione "fai da te"; il downsell deve togliere qualcosa di riconoscibile (non solo prezzo più basso, per non svalutare l'offerta piena).
- **Varianti:** Hormozi elenca quattro tipi di downsell: *Payment Plans*, *Free Trials*, *Feature Downsells* (e downsell generico).
- **Esempi reali:** —
- **Evidenza:** Hormozi, *$100M Money Models* (2025) — classifica le offerte in **attraction, upsell, downsell, continuity**; nella sezione downsell: payment plans, free trials, feature downsells (verificato sull'indice del corso Acquisition.com). [link](https://www.acquisition.com/training/money/context) · Nessun dato quantitativo verificato.
- **Quando funziona / quando no:** se il downsell è troppo vicino all'offerta piena cannibalizza le vendite; va mostrato solo dopo il rifiuto.
- **Tipi di sito:** info product · SaaS · servizi/consulenza · e-commerce
- **Tecniche collegate:** RC-017, PC-002, PC-003, PC-030, FD-066, IP-003, RE-013
- **Fonti:** [Acquisition.com, Money Models](https://www.acquisition.com/training/money/context)

### Sequenza di urgenza a scadenza (chiusura lancio) · RC-022
- **Tipo:** tecnica
- **Meccanismo:** una scadenza reale trasforma il "lo farò poi" in decisione: la procrastinazione si risolve solo quando l'opzione sta per sparire (loss aversion + scarsità temporale). Gran parte di chi è interessato agisce all'ultimo.
- **Come si applica:** lancio con apertura e chiusura carrello; email più frequenti nelle ultime 24-48 ore (es. "chiude stanotte", "ultime 3 ore"); ricordare cosa si perde (bonus, prezzo); scadenza mantenuta davvero.
- **Varianti:** chiusura carrello; bonus che scade prima della chiusura; aumento di prezzo programmato; open/close ricorrente.
- **Esempi reali:** —
- **Evidenza:** la quota di vendite nelle ultime 24 ore di un lancio è spesso citata da Jeff Walker e ConvertKit/Kit, ma **non ho trovato una pagina con il dato verificabile** (URL Kit consultati in 404): non riportare percentuali finché non si trova la fonte.
- **Quando funziona / quando no:** funziona solo se la scadenza è credibile; riaprire subito dopo la chiusura distrugge l'effetto per i lanci successivi. Gli unsubscribe aumentano con la frequenza.
- **Tipi di sito:** info product · personal brand · servizi/consulenza (posti limitati) · e-commerce (promo)
- **Tecniche collegate:** RC-023, SC-007, SC-016, SC-011, FD-005
- **Fonti:** —

### Replay del webinar con scadenza · RC-023
- **Tipo:** tecnica
- **Meccanismo:** chi si è iscritto ma non ha partecipato ha già un micro-impegno; il replay disponibile solo per poco crea una seconda finestra d'urgenza e recupera la parte di iscritti assenti.
- **Come si applica:** email a tutti gli iscritti subito dopo la diretta con link al replay; scadenza esplicita (24-72 h); per gli assenti, riassunto dei punti chiave + offerta; per i presenti che non hanno comprato, risposte alle obiezioni emerse in Q&A.
- **Varianti:** replay con timestamp; replay con bonus fast-action; evergreen con scadenza individuale.
- **Esempi reali:** —
- **Evidenza:** nessun dato verificato in questa sessione.
- **Quando funziona / quando no:** se il replay è sempre disponibile l'urgenza sparisce; scadenze individuali "evergreen" finte sono scoperte facilmente.
- **Tipi di sito:** info product · SaaS · servizi/consulenza · personal brand
- **Tecniche collegate:** RC-022, IP-001, IP-015, SC-007, SC-016
- **Fonti:** —

### Speed-to-lead (tempo di risposta ai lead) · RC-024
- **Tipo:** principio
- **Meccanismo:** l'interesse di chi compila un form è massimo nei minuti successivi; dopo, si raffredda, si distrae o contatta un concorrente. Chi risponde per primo spesso definisce il quadro della scelta.
- **Come si applica:** routing immediato dei lead (non batch giornalieri); chiamata o messaggio entro minuti; auto-risposta con prossimo passo e link di prenotazione; reperibilità nelle fasce in cui arrivano i form.
- **Varianti:** chiamata immediata; SMS automatico + chiamata; booking istantaneo nel form; callback programmato.
- **Esempi reali:** —
- **Evidenza:** Oldroyd, McElheran, Elkington (2011), *The Short Life of Online Sales Leads*, HBR — audit di **2.241 aziende USA**: il 37% ha risposto entro un'ora, il 24% oltre 24 ore, il **23% mai**; tempo medio di risposta **42 ore**. Studio su **1,25 milioni di lead** (29 aziende B2C, 13 B2B): chi tentava il contatto entro un'ora aveva **quasi 7 volte** più probabilità di qualificare il lead rispetto a chi aspettava anche solo un'ora in più, e **oltre 60 volte** rispetto a chi aspettava 24 ore o più. (verificato su copia archive.org) [link](https://hbr.org/2011/03/the-short-life-of-online-sales-leads) · Lead Response Management Study (Oldroyd/MIT con dati InsideSales.com, 6 aziende, oltre 15.000 lead e 100.000 tentativi) — le probabilità di contatto calano di oltre **10 volte** dopo la prima ora; quelle di qualificazione di oltre 6 volte; **21 volte** meno probabilità di qualificare rispondendo a 30 minuti invece che a 5; 4 volte meno tra 5 e 10 minuti. (verificato) [link](https://www.leadresponsemanagement.org/lrm_study)
- **Quando funziona / quando no:** dati osservazionali (le aziende veloci possono essere migliori anche in altro); lo studio LRM è promosso da un vendor di software per call center. Effetto più forte quando il lead ha contattato più fornitori.
- **Tipi di sito:** lead gen locale · servizi/consulenza · SaaS (B2B)
- **Tecniche collegate:** RC-025, RC-026, FD-037, RE-001
- **Fonti:** [HBR 2011](https://hbr.org/2011/03/the-short-life-of-online-sales-leads); [copia archive.org](http://web.archive.org/web/2012/http://hbr.org/2011/03/the-short-life-of-online-sales-leads/ar/1); [LRM Study](https://www.leadresponsemanagement.org/lrm_study)

### Missed-call text back (richiamata via SMS automatica) · RC-025
- **Tipo:** tecnica
- **Meccanismo:** una chiamata persa è un lead caldo che chiamerà il concorrente successivo; un SMS immediato ("Ciao, ti sei perso noi? Come possiamo aiutarti?") applica lo speed-to-lead anche quando nessuno può rispondere.
- **Come si applica:** numero con inoltro su piattaforma che invia SMS entro pochi secondi dalla chiamata non risposta; testo con nome attività, domanda aperta e link di prenotazione; passaggio a un operatore o richiamata.
- **Varianti:** SMS con link di booking; WhatsApp Business; risponditore AI.
- **Esempi reali:** —
- **Evidenza:** nessun dato specifico verificato; il razionale si appoggia agli studi di RC-024.
- **Quando funziona / quando no:** molto utile per artigiani, studi, cliniche, servizi locali con telefono come canale principale. Non funziona su numeri fissi che non ricevono SMS.
- **Tipi di sito:** lead gen locale · servizi/consulenza
- **Tecniche collegate:** RC-024, RC-009
- **Fonti:** [HBR 2011](https://hbr.org/2011/03/the-short-life-of-online-sales-leads)

### Numero e cadenza dei follow-up · RC-026
- **Tipo:** principio
- **Meccanismo:** molti prospect non rispondono per distrazione, non per disinteresse; più tentativi distanziati aumentano il contatto, ma l'efficacia per tentativo cala e oltre una certa soglia può peggiorare l'esito.
- **Come si applica:** cadenza definita (es. stesso giorno, +1, +3, +7, +14) alternando canali; ogni follow-up con un motivo nuovo (contenuto, caso, domanda); messaggio di chiusura ("chiudo la pratica?").
- **Varianti:** sequenze multicanale; breakup email; nurture a lungo termine.
- **Esempi reali:** —
- **Evidenza:** LRM Study — dopo **20 ore**, ulteriori tentativi di chiamata hanno un impatto negativo sulla probabilità di contatto. (verificato) [link](https://www.leadresponsemanagement.org/lrm_study) · La statistica diffusa "l'80% delle vendite avviene dopo il 5° follow-up" (spesso attribuita a "National Sales Executive Association" o Marketing Donut) **non è verificabile**: nessuna fonte primaria trovata, la pagina Marketing Donut citata ora è un sito di casinò. **Non usarla.**
- **Quando funziona / quando no:** la cadenza ottimale dipende da canale e ciclo di vendita; gli studi disponibili sono su chiamate a lead web.
- **Tipi di sito:** servizi/consulenza · lead gen locale · SaaS
- **Tecniche collegate:** RC-024, RC-027
- **Fonti:** [LRM Study](https://www.leadresponsemanagement.org/lrm_study)

### Lead nurturing (sequenze drip) · RC-027
- **Tipo:** framework
- **Meccanismo:** chi non è pronto a comprare oggi lo sarà dopo; una sequenza di contenuti utili mantiene la marca presente (mere exposure), costruisce fiducia e reciprocità e porta il lead verso il momento di acquisto.
- **Come si applica:** welcome sequence con promessa mantenuta (il lead magnet); 3-7 email che risolvono problemi del pubblico e mostrano casi; CTA leggere progressive (contenuto → caso → call/demo/offerta); segmentazione per interesse dichiarato o comportamento (click).
- **Varianti:** drip a tempo; sequenze comportamentali (click su argomento X → ramo X); newsletter evergreen.
- **Esempi reali:** —
- **Evidenza:** Omnisend — automazioni = circa il 2% degli invii ma il 30% dei ricavi email; 16x ricavi per invio rispetto alle campagne; "uno su tre di chi clicca un messaggio automatico compra, contro uno su 18 per le campagne" **[dato vendor]** (verificato). [link](https://www.omnisend.com/blog/email-marketing-statistics/) · Klaviyo (2026) — welcome flow con click rate medio 6,5% (top 10%: 13,3%) **[dato vendor]** (verificato). [link](https://www.klaviyo.com/blog/abandoned-cart-benchmarks)
- **Quando funziona / quando no:** le metriche vendor confrontano automazioni (pubblici già interessati) con campagne a tutta la lista: non è un effetto causale della sequenza.
- **Tipi di sito:** servizi/consulenza · SaaS · info product · personal brand · e-commerce
- **Tecniche collegate:** RC-020, RC-026, PC-007, RE-001, FD-015
- **Fonti:** [Omnisend](https://www.omnisend.com/blog/email-marketing-statistics/); [Klaviyo](https://www.klaviyo.com/blog/abandoned-cart-benchmarks)

### Promemoria "lasciato a metà" (Zeigarnik vs Ovsiankina) · RC-028
- **Tipo:** principio
- **Meccanismo:** l'idea popolare è che i compiti interrotti si ricordino meglio (Zeigarnik). La meta-analisi recente non trova questo vantaggio di memoria, ma trova una tendenza generale a **riprendere** i compiti interrotti (effetto Ovsiankina). Quindi: non contare sul fatto che l'utente "se ne ricordi", ma rendere facile riprendere.
- **Come si applica:** "riprendi da dove eri rimasto" con stato salvato (carrello, form, onboarding, quiz); barra di avanzamento che mostra il compito iniziato; promemoria con link che riporta esattamente al punto di interruzione.
- **Varianti:** form multi-step con salvataggio; checkout salvato; onboarding a checklist.
- **Esempi reali:** —
- **Evidenza:** Ghibellini & Meier (2025), *Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects*, Humanities and Social Sciences Communications — **nessun vantaggio di memoria** per i compiti incompiuti (Zeigarnik non universale, difficile da replicare); **tendenza generale a riprendere** i compiti interrotti (Ovsiankina). (verificato su abstract) [link](https://doi.org/10.1057/s41599-025-05000-w)
- **Quando funziona / quando no:** i vendor che giustificano i popup a due step con lo Zeigarnik usano un effetto non replicato; il meccanismo valido è la ripresa, che richiede coinvolgimento nel compito.
- **Tipi di sito:** e-commerce · SaaS · info product · lead gen locale
- **Tecniche collegate:** RC-004, RC-006, PC-021, IP-008
- **Fonti:** [Ghibellini & Meier 2025](https://doi.org/10.1057/s41599-025-05000-w)

### Promemoria in framing di perdita · RC-029
- **Tipo:** principio
- **Meccanismo:** la loss aversion suggerisce che "stai perdendo X" motivi più di "puoi ottenere X". Nei promemoria, però, ciò che conta di più è ricordare l'obiettivo e l'incentivo; il frame perdita/guadagno non sempre fa differenza.
- **Come si applica:** nei promemoria (carrello, scadenza, rinnovo) citare sempre l'obiettivo dell'utente e il beneficio concreto; testare il frame di perdita ("il tuo sconto scade", "perderai i progressi") contro il frame di guadagno invece di darlo per scontato; non moltiplicare i promemoria tardivi.
- **Varianti:** "non perdere"; "il tuo carrello sta per essere svuotato"; "i tuoi punti scadono".
- **Esempi reali:** tre banche (Karlan et al.).
- **Evidenza:** Karlan, McConnell, Mullainathan, Zinman (2016), *Getting to the Top of Mind: How Reminders Increase Saving*, Management Science 62(12) — esperimenti di campo con tre banche: i promemoria aumentano il raggiungimento degli obiettivi; i messaggi che citano **obiettivo e incentivo** sono i più efficaci; **framing guadagno vs perdita non ha effetti significativamente diversi**; nessun effetto additivo dei promemoria tardivi extra. (verificato su abstract) [link](https://doi.org/10.1287/mnsc.2015.2296)
- **Quando funziona / quando no:** contesto risparmio, non e-commerce; ma è uno dei pochi test controllati sul contenuto dei promemoria. La perdita può contare di più quando c'è un bene già "posseduto" (punti, carrello, progressi).
- **Tipi di sito:** e-commerce · SaaS · info product · servizi/consulenza
- **Tecniche collegate:** RC-022, RC-028, FD-005, FD-010
- **Fonti:** [Karlan et al. 2016](https://doi.org/10.1287/mnsc.2015.2296)

### Promemoria con social proof e scarsità · RC-030
- **Tipo:** tecnica
- **Meccanismo:** un promemoria puro ricorda; uno con prova sociale ("molto acquistato questa settimana", recensioni) riduce il dubbio, e uno con scarsità reale ("ne restano 3") alza il costo dell'attesa.
- **Come si applica:** nelle email di recupero inserire rating e una recensione del prodotto nel carrello; stock reale basso o prezzo temporaneo; numero di persone che lo stanno guardando solo se il dato è reale.
- **Varianti:** recensione in evidenza; badge "best seller"; stock basso; "prezzo valido fino a".
- **Esempi reali:** —
- **Evidenza:** nessun test controllato verificato in questa sessione per le email di recupero. Klaviyo cita personalizzazione e prova sociale come best practice **[raccomandazione vendor]**. [link](https://www.klaviyo.com/blog/abandoned-cart-email) · Baymard: il 19% di chi abbandona (esclusi i "solo guardando") non si fidava del sito con la carta (verificato). [link](https://baymard.com/lists/cart-abandonment-rate)
- **Quando funziona / quando no:** la fiducia è un motivo d'abbandono documentato, quindi la prova sociale ha un bersaglio; la scarsità inventata è riconoscibile e riduce la fiducia.
- **Tipi di sito:** e-commerce · info product
- **Tecniche collegate:** RC-006, SP-001, SC-001, AU-022, AU-011
- **Fonti:** [Klaviyo](https://www.klaviyo.com/blog/abandoned-cart-email); [Baymard](https://baymard.com/lists/cart-abandonment-rate)

### Push notification e chat proattiva · RC-031
- **Tipo:** tecnica
- **Meccanismo:** canali a bassa latenza che raggiungono l'utente nel momento giusto: push per promemoria (carrello, back-in-stock, calo prezzo) a chi ha già dato il permesso; chat proattiva per intercettare un dubbio sul sito prima dell'uscita.
- **Come si applica:** chiedere il permesso push dopo un momento di valore (non al primo accesso) e spiegando cosa si riceverà; usare push per eventi personali, non promozioni generiche; chat proattiva su pagine di alta intenzione (prezzi, checkout) con messaggio specifico ("Domande sulla spedizione?").
- **Varianti:** web push, app push, chat proattiva umana, chatbot, chat attivata su tempo/scroll.
- **Esempi reali:** —
- **Evidenza:** Omnisend — automazioni push con click-to-conversion **22,88%** a livello globale **[dato vendor]** (verificato). [link](https://www.omnisend.com/blog/email-marketing-statistics/) · Intercom: nessun dato di conversione nella pagina consultata (solo dati di supporto, es. 78% dei responsabili supporto vuole un approccio più proattivo) **[dato vendor]**. [link](https://www.intercom.com/blog/proactive-support/)
- **Quando funziona / quando no:** le richieste di permesso push premature vengono rifiutate e su iOS l'opt-in non si ripropone facilmente. Le affermazioni diffuse sull'aumento di conversione da chat proattiva non sono state verificate qui.
- **Tipi di sito:** e-commerce · SaaS · servizi/consulenza
- **Tecniche collegate:** RC-013, RC-014, RC-024
- **Fonti:** [Omnisend](https://www.omnisend.com/blog/email-marketing-statistics/); [Intercom](https://www.intercom.com/blog/proactive-support/)
