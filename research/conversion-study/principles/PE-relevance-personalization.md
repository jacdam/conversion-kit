# PE · Pertinenza e personalizzazione

Schede del ramo `PE` dello [studio sulla conversione](../README.md). Indice generale: [README.md](./README.md). Legenda dei campi e delle sigle nel README dello studio. Le schede citano solo numeri con fonte; "riportato da" indica un dato di seconda mano, "dato vendor" un dato pubblicato da chi vende lo strumento.

**25 schede.**

## Indice

- [PE-001](#message-match-annuncio--headline--pe-001) Message match (annuncio ↔ headline)
- [PE-002](#dynamic-text-replacement-dtr--pe-002) Dynamic Text Replacement (DTR)
- [PE-003](#segmentazione-per-sorgente-di-traffico--pe-003) Segmentazione per sorgente di traffico
- [PE-004](#persuasion-profiling-kaptein--pe-004) Persuasion profiling (Kaptein)
- [PE-005](#cta-personalizzate-hubspot-smart-cta--pe-005) CTA personalizzate (HubSpot smart CTA)
- [PE-006](#targeting-psicologico-tratti-di-personalità--pe-006) Targeting psicologico (tratti di personalità)
- [PE-007](#messaggi-su-misura-tailoring-quanto-vale-davvero--pe-007) Messaggi su misura (tailoring): quanto vale davvero
- [PE-008](#effetto-di-autoreferenza--pe-008) Effetto di autoreferenza
- [PE-009](#nome-nelloggetto-email-e-personalizzazione-non-informativa--pe-009) Nome nell'oggetto email (e personalizzazione "non informativa")
- [PE-010](#riconoscimento-del-visitatore-di-ritorno--pe-010) Riconoscimento del visitatore di ritorno
- [PE-011](#targeting-per-livello-di-consapevolezza-schwartz--pe-011) Targeting per livello di consapevolezza (Schwartz)
- [PE-012](#pertinenza-e-coinvolgimento-elm--pe-012) Pertinenza e coinvolgimento (ELM)
- [PE-013](#effetto-cocktail-party--pe-013) Effetto cocktail party
- [PE-014](#linguaggio-per-te-e-focus-sul-lettore--pe-014) Linguaggio "per te" e focus sul lettore
- [PE-015](#raccomandazioni-personalizzate--pe-015) Raccomandazioni personalizzate
- [PE-016](#auto-segmentazione-in-home-sono-un--pe-016) Auto-segmentazione in home ("Sono un…")
- [PE-017](#landing-per-persona-lookalike-pages--pe-017) Landing per persona (lookalike pages)
- [PE-018](#personalizzazione-via-quiz--pe-018) Personalizzazione via quiz
- [PE-019](#paradosso-privacypersonalizzazione-creepy--pe-019) Paradosso privacy–personalizzazione ("creepy")
- [PE-020](#adattamento-culturale-e-localizzazione--pe-020) Adattamento culturale e localizzazione
- [PE-021](#pagine-abm-account-based--pe-021) Pagine ABM (account-based)
- [PE-022](#video-personalizzati--pe-022) Video personalizzati
- [PE-023](#personalizzazione-contestuale-tempo-meteo-luogo-dispositivo--pe-023) Personalizzazione contestuale (tempo, meteo, luogo, dispositivo)
- [PE-024](#personalizzazione-del-momento-dinvio--pe-024) Personalizzazione del momento d'invio
- [PE-025](#prezzi-personalizzati-e-dinamici--pe-025) Prezzi personalizzati e dinamici

### Message match (annuncio ↔ headline) · PE-001
- **Tipo:** principio
- **Meccanismo:** Il visitatore arriva con un'aspettativa creata dall'annuncio/link. Se la headline usa le stesse parole e la stessa promessa, il visitatore si rassicura di essere nel posto giusto e prosegue; se no, la discontinuità è percepita come errore o bait-and-switch.
- **Come si applica:** Headline che riprende parola per parola la promessa dell'annuncio (keyword, offerta, numero); stessa immagine/visual del creativo; una landing per gruppo di annunci o per promessa. Controllare il match anche per email, post social e link di partner.
- **Varianti:** match visivo (design: vedi design/); match dell'offerta; match del tono.
- **Esempi reali:** Oli Gardner (Unbounce) ha cliccato 300 annunci a pagamento e contato quanti avevano landing focalizzate con headline coerenti; da qui lo slogan "98% dei tuoi annunci sono uno spreco" (osservazione informale, non uno studio). [Unbounce](https://unbounce.com/ppc/poor-message-match/) (verificato).
- **Evidenza:** Definizione e razionale: [Unbounce glossary](https://unbounce.com/conversion-glossary/definition/message-match/) (verificato). Per un test con DTR vedi PE-002.
- **Quando funziona / quando no:** Sempre rilevante per traffico a pagamento; meno per traffico diretto/brand.
- **Tipi di sito:** tutti (soprattutto lead gen locale, SaaS, e-commerce con paid)
- **Tecniche collegate:** PE-002, PE-003, AT-014, AF-007
- **Fonti:** [Unbounce](https://unbounce.com/conversion-glossary/definition/message-match/)

### Dynamic Text Replacement (DTR) · PE-002
- **Tipo:** tecnica
- **Meccanismo:** Inserire nella landing la parola cercata/cliccata (via parametro URL) massimizza il message match per molte keyword con una sola pagina.
- **Come si applica:** Parametro UTM o custom (`?kw=…`) letto dalla pagina e inserito in headline/CTA con default sensato; limitare a una parola/porzione di frase per non rompere la grammatica; whitelist per evitare testo arbitrario.
- **Varianti:** DKI negli annunci + DTR in pagina; sostituzione di verbo, località, settore.
- **Esempi reali:** Campaign Monitor: variante con verbo dinamico in headline ("create"/"design"/"send"… dalla query) vs statico, test di 77 giorni (31/10/2017–16/1/2018), +31,4% conversioni a trial, oltre 100 conversioni per variante. [Unbounce](https://unbounce.com/landing-page-examples/built-using-unbounce/dynamic-text-a-b-test/) (verificato; case vendor). Guida: [Unbounce DKI/DTR](https://unbounce.com/ppc/keyword-insertion-and-dynamic-text-replacement/).
- **Evidenza:** Case vendor sopra.
- **Quando funziona / quando no:** Con keyword sgrammaticate o maiuscole errate la pagina sembra automatica. Non sostituisce una landing dedicata per intenti molto diversi.
- **Tipi di sito:** SaaS · lead gen locale · e-commerce · servizi/consulenza
- **Tecniche collegate:** PE-001, PE-003, PE-009
- **Fonti:** [Unbounce DTR test](https://unbounce.com/landing-page-examples/built-using-unbounce/dynamic-text-a-b-test/)

### Segmentazione per sorgente di traffico · PE-003
- **Tipo:** tecnica
- **Meccanismo:** Sorgenti diverse portano intenti e livelli di consapevolezza diversi (search = problema esplicito; social = interruzione; email = relazione; referral = fiducia prestata). Messaggio e offerta adattati alla sorgente aumentano la pertinenza percepita.
- **Come si applica:** Landing o varianti per: search brand, search non-brand, social freddo, retargeting, partner/affiliato ("Benvenuto lettore di X"), email. Per social freddo più narrazione ed emozione (EM), per search più risposta diretta.
- **Varianti:** landing per partner/podcast con codice; varianti per campagna.
- **Esempi reali:** HubSpot consiglia di personalizzare le CTA anche per visitatori anonimi in base a località, dispositivo, sorgente di referral o lingua. [HubSpot](https://blog.hubspot.com/marketing/personalized-calls-to-action-convert-better-data) (verificato).
- **Evidenza:** Vedi PE-005 (HubSpot smart CTA, dato vendor).
- **Quando funziona / quando no:** Moltiplica le pagine da mantenere; iniziare dalle 2–3 sorgenti più grandi.
- **Tipi di sito:** tutti
- **Tecniche collegate:** PE-001, PE-011, PE-012
- **Fonti:** [HubSpot](https://blog.hubspot.com/marketing/personalized-calls-to-action-convert-better-data)

### Persuasion profiling (Kaptein) · PE-004
- **Tipo:** principio
- **Meccanismo:** Le persone rispondono in modo molto diverso alle stesse strategie di influenza (scarsità, autorità, prova sociale…): per molti individui una strategia efficace *in media* ha effetto *negativo*. Stimare quale principio funziona per ciascuno e usarlo in modo coerente aumenta l'efficacia.
- **Come si applica:** Testare i principi (autorità vs prova sociale vs scarsità) per segmento o individuo; memorizzare la risposta (click/conversione) per utente loggato o cookie; mostrare in seguito il principio che ha funzionato. Versione "esplicita": chiedere preferenze/tratti in un breve questionario.
- **Varianti:** profilazione implicita (comportamentale) vs esplicita (questionario); bandit multi-armed per utente.
- **Esempi reali:** —
- **Evidenza:** Kaptein & Eckles (2012), *Heterogeneity in the effects of online persuasion*, Journal of Interactive Marketing — 2 esperimenti con esposizioni ripetute: grande variazione individuale; per molti partecipanti l'effetto stimato di una strategia è negativo anche se in media è significativamente positivo; la variazione è stabile su tre sessioni a una settimana di distanza; misure di personalità (es. need for cognition) ne spiegano poca. [doi](https://doi.org/10.1016/j.intmar.2012.02.002) (verificato, abstract). Kaptein, Markopoulos, de Ruyter & Aarts (2015), *Personalizing persuasive technologies: explicit and implicit personalization using persuasion profiles*, IJHCS. [doi](https://doi.org/10.1016/j.ijhcs.2015.01.004) (verificato, metadati; risultati numerici non letti, ScienceDirect bloccato). Kaptein et al. (2012), *Adaptive persuasive systems*, ACM TiiS. [doi](https://doi.org/10.1145/2209310.2209313) (metadati).
- **Quando funziona / quando no:** Serve volume e identificazione ripetuta dell'utente; su landing a visita singola è applicabile solo per segmento.
- **Tipi di sito:** e-commerce · SaaS
- **Tecniche collegate:** PE-006, PE-007, FD-049
- **Fonti:** [Kaptein & Eckles 2012](https://doi.org/10.1016/j.intmar.2012.02.002); [Kaptein et al. 2015](https://doi.org/10.1016/j.ijhcs.2015.01.004)

### CTA personalizzate (HubSpot smart CTA) · PE-005
- **Tipo:** tecnica
- **Meccanismo:** Una CTA che corrisponde alla fase del percorso del visitatore (nuovo, lead, cliente) e ai suoi interessi è più pertinente di una CTA unica.
- **Come si applica:** Visitatore nuovo → CTA a basso impegno (risorsa); lead noto → demo/trial; cliente → upgrade/referral. Usare lifecycle stage o liste del CRM; per anonimi: località, dispositivo, sorgente, lingua.
- **Varianti:** CTA per settore; CTA per pagina visitata in precedenza.
- **Esempi reali:** —
- **Evidenza:** HubSpot: analizzando oltre 330.000 CTA in sei mesi, le CTA personalizzate convertono il 202% meglio delle CTA di base. [HubSpot blog](https://blog.hubspot.com/marketing/personalized-calls-to-action-convert-better-data) (verificato; dato vendor, osservazionale: le CTA personalizzate sono usate da clienti più evoluti e su pubblici già noti, quindi non è un effetto causale).
- **Quando funziona / quando no:** Il 202% è un confronto osservazionale con forte bias di selezione; aspettarsi lift molto minori in un A/B.
- **Tipi di sito:** SaaS · servizi/consulenza · info product
- **Tecniche collegate:** PE-003, PE-010, PE-011
- **Fonti:** [HubSpot](https://blog.hubspot.com/marketing/personalized-calls-to-action-convert-better-data)

### Targeting psicologico (tratti di personalità) · PE-006
- **Tipo:** principio
- **Meccanismo:** Messaggi allineati ai tratti di personalità del destinatario (es. estroversione → "sii al centro della festa"; introversione → "goditi un momento per te") sono più persuasivi.
- **Come si applica:** Creare 2 versioni del copy per i tratti più rilevanti (estroversione, apertura) e distribuirle per segmento/pubblico pubblicitario che li approssima (interessi, lookalike). Sul sito: quiz che stima preferenze e adatta il messaggio.
- **Varianti:** copy per valori (sicurezza vs avventura); copy per stile cognitivo.
- **Esempi reali:** —
- **Evidenza:** Matz, Kosinski, Nave & Stillwell (2017), *Psychological targeting as an effective approach to digital mass persuasion*, PNAS — su circa 3,5 milioni di persone raggiunte da annunci Facebook, gli appelli allineati a estroversione o apertura hanno prodotto fino al 40% di click in più e fino al 50% di acquisti in più rispetto ad annunci non allineati. [PMC5715760](https://pmc.ncbi.nlm.nih.gov/articles/PMC5715760/) (verificato). Critica: Eckles, Gordon & Johnson (2018), *Field studies of psychologically targeted ads face threats to internal validity*, PNAS — la consegna algoritmica degli annunci di Facebook può confondere i risultati. [PubMed 29777091](https://pubmed.ncbi.nlm.nih.gov/29777091/) (verificato, titolo). Hirsh, Kang & Bodenhausen (2012), *Personalized persuasion*, Psychological Science — messaggi adattati ai tratti più efficaci. [doi](https://doi.org/10.1177/0956797611436349) (verificato, abstract).
- **Quando funziona / quando no:** Validità interna dei test sul campo contestata (Eckles et al.). Il targeting per tratti è oggi limitato dalle piattaforme.
- **Tipi di sito:** e-commerce · info product
- **Tecniche collegate:** PE-004, PE-018
- **Fonti:** [Matz et al. 2017](https://doi.org/10.1073/pnas.1710966114); [Eckles et al. 2018](https://doi.org/10.1073/pnas.1805363115); [Hirsh et al. 2012](https://doi.org/10.1177/0956797611436349)

### Messaggi su misura (tailoring): quanto vale davvero · PE-007
- **Tipo:** principio
- **Meccanismo:** I messaggi costruiti sulle caratteristiche individuali (bisogni, barriere, fase) sono elaborati di più e percepiti come rilevanti.
- **Come si applica:** Personalizzare sui fattori che cambiano la decisione (barriera principale, obiettivo, fase), non solo su dati demografici cosmetici.
- **Varianti:** tailoring su barriere; su fase di cambiamento; su obiettivo.
- **Esempi reali:** —
- **Evidenza:** Noar, Benac & Harris (2007), *Does tailoring matter? Meta-analytic review of tailored print health behavior change interventions*, Psychological Bulletin — effetto medio ponderato r = 0,074; moderatori: tipo di confronto, comportamento, popolazione, numero di contatti, numero e tipo di concetti teorici su cui si personalizza, uso di demografici. [PubMed 17592961](https://pubmed.ncbi.nlm.nih.gov/17592961/) (verificato, abstract).
- **Quando funziona / quando no:** Effetto reale ma piccolo: la personalizzazione non è una bacchetta magica. Cresce con più contatti e personalizzazione su variabili teoricamente rilevanti.
- **Tipi di sito:** tutti
- **Tecniche collegate:** PE-004, PE-006, PE-018
- **Fonti:** [Noar et al. 2007](https://doi.org/10.1037/0033-2909.133.4.673)

### Effetto di autoreferenza · PE-008
- **Tipo:** principio
- **Meccanismo:** Le informazioni messe in relazione con il sé vengono codificate e ricordate meglio; il sé funziona da schema sovraordinato. Nel copy, l'autoreferenza aumenta l'elaborazione del messaggio.
- **Come si applica:** Seconda persona ("tu", "il tuo negozio"); domande che portano il lettore a pensare alla propria situazione ("Quante ore hai perso questa settimana in…?"); esempi tarati sull'ICP; strumenti che producono un risultato su di lui (RE-009).
- **Varianti:** "pensa all'ultima volta che…"; self-assessment.
- **Esempi reali:** —
- **Evidenza:** Rogers, Kuiper & Kirker (1977), *Self-reference and the encoding of personal information*, JPSP — gli aggettivi valutati con compito di autoreferenza sono ricordati meglio che con compiti strutturali, fonemici o semantici. [doi](https://doi.org/10.1037/0022-3514.35.9.677) (verificato, abstract). Symons & Johnson (1997), *The self-reference effect in memory: a meta-analysis*, Psychological Bulletin — conferma la superiorità mnemonica dell'autoreferenza vs codifica semantica e riferita ad altri. [PubMed 9136641](https://pubmed.ncbi.nlm.nih.gov/9136641/) (verificato). Burnkrant & Unnava (1995), *Effects of self-referencing on persuasion*, Journal of Consumer Research — l'autoreferenza aumenta l'elaborazione e la persuasione *quando gli argomenti sono forti*; combinata con altre variabili che aumentano l'elaborazione l'effetto si attenua o si inverte. [doi](https://doi.org/10.1086/209432) (verificato, abstract).
- **Quando funziona / quando no:** Con argomenti deboli, più elaborazione = più contro-argomenti: l'autoreferenza peggiora.
- **Tipi di sito:** tutti
- **Tecniche collegate:** PE-009, PE-013, RE-009, EM-023
- **Fonti:** [Rogers et al. 1977](https://doi.org/10.1037/0022-3514.35.9.677); [Burnkrant & Unnava 1995](https://doi.org/10.1086/209432)

### Nome nell'oggetto email (e personalizzazione "non informativa") · PE-009
- **Tipo:** tecnica
- **Meccanismo:** Il proprio nome cattura l'attenzione (effetto cocktail party, PE-013) e, anche se non dà informazioni sul prodotto, aumenta lo sforzo con cui si elabora il resto del messaggio.
- **Come si applica:** Nome del destinatario nell'oggetto e nell'apertura delle email; nelle landing per lead noti ("Marco, ecco la tua proposta"); nel nome del file/report personalizzato.
- **Varianti:** nome dell'azienda (B2B); città; nome del prodotto posseduto.
- **Esempi reali:** —
- **Evidenza:** Sahni, Wheeler & Chintagunta (2018), *Personalization in email marketing: the role of noninformative advertising content*, Marketing Science — esperimenti randomizzati con milioni di destinatari: il nome nell'oggetto aumenta la probabilità di apertura del 20% (dal 9,05% al 10,80%), i lead di vendita del 31% (dallo 0,39% allo 0,51%) e riduce le disiscrizioni del 17% (dall'1,2% all'1,0%); effetti simili in altre due aziende. [doi](https://doi.org/10.1287/mksc.2017.1066) (verificato, abstract).
- **Quando funziona / quando no:** L'effetto può diminuire con l'abitudine (novità). Nomi sbagliati/mal formattati ("Ciao MARIO ROSSI") danneggiano.
- **Tipi di sito:** tutti (email)
- **Tecniche collegate:** PE-008, PE-013, PE-022, RE-004
- **Fonti:** [Sahni et al. 2018](https://doi.org/10.1287/mksc.2017.1066)

### Riconoscimento del visitatore di ritorno · PE-010
- **Tipo:** tecnica
- **Meccanismo:** Riconoscere chi torna ("Bentornato") e ripartire da dove si era fermato riduce lo sforzo, segnala attenzione e sfrutta l'effetto del compito interrotto (voglia di completare).
- **Come si applica:** Mostrare prodotti visti di recente, carrello salvato, "continua da dove eri rimasto" (corsi, configuratori, preventivi), CTA diversa per chi è già lead (PE-005). Non ripetere il pitch introduttivo a chi lo ha già visto.
- **Varianti:** banner "bentornato"; progress bar persistente; offerta di ritorno.
- **Esempi reali:** —
- **Evidenza:** Nessuna verificata in questo lavoro.
- **Quando funziona / quando no:** Con dispositivi condivisi o cookie scaduti può risultare invadente o errato; vedi PE-019 (privacy).
- **Tipi di sito:** e-commerce · SaaS · info product
- **Tecniche collegate:** PE-005, PE-019, RC-006, IP-001, IP-015
- **Fonti:** —

### Targeting per livello di consapevolezza (Schwartz) · PE-011
- **Tipo:** framework
- **Meccanismo:** Il messaggio deve partire dal livello di consapevolezza del lettore: inconsapevole, consapevole del problema, della soluzione, del prodotto, pienamente consapevole. Un messaggio al livello sbagliato è irrilevante (troppo avanti o troppo indietro).
- **Come si applica:** Mappare le sorgenti di traffico ai livelli (es. social freddo = problema; search comparativa = soluzione/prodotto; retargeting = pienamente consapevole) e adattare headline e lunghezza: più consapevole → più corta e diretta all'offerta. Dettaglio nel branch CP.
- **Varianti:** awareness ladder per contenuti; landing diverse per livello.
- **Esempi reali:** —
- **Evidenza:** Schwartz (1966), *Breakthrough Advertising*. [Open Library](https://openlibrary.org/works/OL2625224W) (verificato, metadati).
- **Quando funziona / quando no:** Framework di copywriter, non testato empiricamente, ma molto usato.
- **Tipi di sito:** tutti
- **Tecniche collegate:** PE-003, EM-010, CP-002
- **Fonti:** [Breakthrough Advertising](https://openlibrary.org/works/OL2625224W)

### Pertinenza e coinvolgimento (ELM) · PE-012
- **Tipo:** principio
- **Meccanismo:** Quando il messaggio è personalmente rilevante (alto coinvolgimento) le persone elaborano gli argomenti (via centrale): la qualità degli argomenti conta di più. Con basso coinvolgimento contano gli indizi periferici (testimonial famosi, estetica, numero di argomenti).
- **Come si applica:** Per pubblici coinvolti (acquisti costosi, B2B) puntare su argomenti forti, specifici e verificabili; per pubblici poco coinvolti, indizi rapidi (prova sociale, volti noti, design). Aumentare la rilevanza personale (PE-008) solo se gli argomenti sono forti.
- **Varianti:** —
- **Esempi reali:** —
- **Evidenza:** Petty, Cacioppo & Schumann (1983), *Central and peripheral routes to advertising effectiveness: the moderating role of involvement*, Journal of Consumer Research — la qualità degli argomenti influisce di più sotto alto coinvolgimento; l'endorser (celebrità sportive vs persone comuni) conta di più sotto basso coinvolgimento. [doi](https://doi.org/10.1086/208954) (verificato, abstract).
- **Quando funziona / quando no:** Modello molto citato; alcune critiche sulla falsificabilità, ma i risultati base sono robusti.
- **Tipi di sito:** tutti
- **Tecniche collegate:** PE-008, AU-001, SP-001
- **Fonti:** [Petty et al. 1983](https://doi.org/10.1086/208954)

### Effetto cocktail party · PE-013
- **Tipo:** principio
- **Meccanismo:** Anche quando l'attenzione è altrove, stimoli personalmente rilevanti (soprattutto il proprio nome) "bucano" il filtro attentivo.
- **Come si applica:** Nome, città, azienda, settore o ruolo del visitatore nei punti di primo sguardo (oggetto email, headline per lead noti, notifiche). Anche parole-identità ("Per dentisti", "Per chi ha un e-commerce Shopify").
- **Varianti:** nome del settore in headline; località.
- **Esempi reali:** —
- **Evidenza:** Cherry (1953), *Some experiments on the recognition of speech, with one and with two ears*, JASA. [doi](https://doi.org/10.1121/1.1907229) (verificato, metadati). Moray (1959), *Attention in dichotic listening: affective cues and the influence of instructions*, QJEP. [doi](https://doi.org/10.1080/17470215908416289) (verificato, metadati). Numeri non estratti.
- **Quando funziona / quando no:** Il fenomeno è stato descritto in ascolto dicotico; il trasferimento al testo è per analogia (supportato da PE-009).
- **Tipi di sito:** tutti
- **Tecniche collegate:** PE-009, PE-014, PE-016
- **Fonti:** [Cherry 1953](https://doi.org/10.1121/1.1907229); [Moray 1959](https://doi.org/10.1080/17470215908416289)

### Linguaggio "per te" e focus sul lettore · PE-014
- **Tipo:** tecnica
- **Meccanismo:** Copy centrato sul lettore ("tu", "per te") invece che sull'azienda ("noi", "la nostra missione") attiva autoreferenza (PE-008) e rende il beneficio immediatamente rilevante.
- **Come si applica:** Rapporto "tu/noi" a favore del "tu" nelle sezioni chiave; CTA in prima persona del lettore ("Voglio la mia guida") da testare; trasformare le caratteristiche in benefici per lui.
- **Varianti:** "il tuo piano"; "scelto per te"; "consigliato per [ruolo]".
- **Esempi reali:** —
- **Evidenza:** Vedi PE-008. CTA in prima persona: test noti online, non verificati in questo lavoro.
- **Quando funziona / quando no:** "Per te" su contenuti chiaramente generici suona falso.
- **Tipi di sito:** tutti
- **Tecniche collegate:** PE-008, EM-006, CP-055, PE-014
- **Fonti:** —

### Raccomandazioni personalizzate · PE-015
- **Tipo:** tecnica
- **Meccanismo:** Suggerimenti basati su comportamento o profilo riducono il costo di ricerca e aumentano la pertinenza percepita. Contenuti percepiti come rilevanti e autoreferenziali attirano attenzione e vengono usati come aiuto alla decisione.
- **Come si applica:** "Spesso acquistati insieme", "visti di recente", "consigliati per te", "per il tuo [modello/taglia/piano]"; raccomandazioni in email post-acquisto; sulla home per visitatori di ritorno.
- **Varianti:** collaborative filtering; regole manuali; raccomandazioni da quiz (PE-018).
- **Esempi reali:** —
- **Evidenza:** Tam & Ho (2006), *Understanding the impact of web personalization on user information processing and decision outcomes*, MIS Quarterly — esperimento di laboratorio e studio sul campo: rilevanza del contenuto, autoreferenza e specificità dell'obiettivo influenzano attenzione, processi cognitivi e decisioni; gli utenti trovano utili i contenuti personalizzati come aiuto alla decisione. [doi](https://doi.org/10.2307/25148757) (verificato, abstract).
- **Quando funziona / quando no:** Raccomandazioni ovvie o già acquistate irritano; con pochi dati, regole manuali battono gli algoritmi.
- **Tipi di sito:** e-commerce · info product · SaaS
- **Tecniche collegate:** PE-010, PE-018, PE-019
- **Fonti:** [Tam & Ho 2006](https://doi.org/10.2307/25148757)

### Auto-segmentazione in home ("Sono un…") · PE-016
- **Tipo:** tecnica
- **Meccanismo:** Far scegliere al visitatore il proprio profilo (ruolo, settore, obiettivo) lo porta subito al messaggio rilevante, è un micro-impegno (IP) e rende il visitatore attivo.
- **Come si applica:** Sezione o bivio in alto: "Sei un [privato] / [azienda] / [professionista]?" con pagine dedicate; ricordare la scelta per le visite successive; adattare prova sociale (clienti simili) e CTA.
- **Varianti:** selettore di settore; tab per caso d'uso; menu "Soluzioni per…".
- **Esempi reali:** GetUplift per PowerUp Toys ha aggiunto in home sezioni per i diversi tipi di cliente e un instradamento a "tutti i prodotti" con offerte per persone diverse, all'interno del test che ha portato +95% vendite (case vendor). [getuplift.co](https://getuplift.co/emotional-marketing-case-study-for-an-ecommerce-brand/) (verificato).
- **Evidenza:** Solo case vendor (effetto non isolato).
- **Quando funziona / quando no:** Troppe opzioni rallentano; i profili devono essere quelli con cui il visitatore si identifica davvero.
- **Tipi di sito:** SaaS · servizi/consulenza · e-commerce
- **Tecniche collegate:** PE-003, PE-017, PE-018, IP-015
- **Fonti:** [GetUplift PowerUp](https://getuplift.co/emotional-marketing-case-study-for-an-ecommerce-brand/)

### Landing per persona (lookalike pages) · PE-017
- **Tipo:** tecnica
- **Meccanismo:** Pagine quasi identiche ma con headline, esempi, immagini e prova sociale specifici per ogni persona/settore aumentano la pertinenza e il message match per campagne segmentate.
- **Come si applica:** Template comune; per ogni persona cambiare headline (problema specifico), 3 benefici, screenshot/caso d'uso, testimonianza di un cliente dello stesso settore, FAQ. Ottime anche per SEO ("software X per dentisti").
- **Varianti:** pagine per settore, per ruolo, per città (lead gen locale), per caso d'uso.
- **Esempi reali:** Teamwork (GetUplift): landing strategiche per i clienti più preziosi → +172% iscrizioni da quelle pagine (case vendor). [getuplift.co](https://getuplift.co/comparison-pages-case-study/) (verificato).
- **Evidenza:** Solo case vendor.
- **Quando funziona / quando no:** Pagine che cambiano solo il nome del settore (contenuto sottile) non convincono e rischiano penalizzazioni SEO.
- **Tipi di sito:** SaaS · servizi/consulenza · lead gen locale
- **Tecniche collegate:** PE-001, PE-016, PE-021
- **Fonti:** [GetUplift Teamwork](https://getuplift.co/comparison-pages-case-study/)

### Personalizzazione via quiz · PE-018
- **Tipo:** tecnica
- **Meccanismo:** Un quiz unisce micro-impegni (IP), autoreferenza (PE-008), curiosità per il risultato e personalizzazione esplicita: il risultato "per te" rende pertinente l'offerta successiva. È anche raccolta dati per il persuasion profiling esplicito (PE-004).
- **Come si applica:** 5–10 domande facili e interessanti; risultato con etichetta personale ("Il tuo profilo è…"), spiegazione e prodotto/piano consigliato; email per ricevere il risultato completo (opzionale o prima del risultato: trade-off).
- **Varianti:** quiz prodotto (skincare, integratori); assessment B2B; calcolatore; funnel a sondaggio lungo.
- **Esempi reali:** Noom ha un funnel a quiz prima dell'offerta (URL /lp/survey esistente; contenuto non analizzato in questo lavoro). [noom.com](https://www.noom.com/lp/survey/weightLossGoal). GetUplift cita un "quiz flow" tra i test per Upright (case vendor). [getuplift.co](https://getuplift.co/conversion-optimization-case-study/) (verificato).
- **Evidenza:** Nessun test pubblico con numeri isolati verificato.
- **Quando funziona / quando no:** Il risultato deve sembrare davvero personale; se tutti ricevono lo stesso prodotto, l'effetto si perde quando l'utente se ne accorge.
- **Tipi di sito:** e-commerce · info product · SaaS · servizi/consulenza
- **Tecniche collegate:** PE-004, PE-008, PE-015, PE-016, RE-009, IP-001, IP-015
- **Fonti:** —

### Paradosso privacy–personalizzazione ("creepy") · PE-019
- **Tipo:** principio
- **Meccanismo:** La personalizzazione aumenta la pertinenza ma, se il consumatore si accorge che i dati sono stati raccolti in modo nascosto, si sente vulnerabile e reagisce con meno click (reattanza). Strategie di fiducia (brand affidabile, trasparenza) attenuano l'effetto.
- **Come si applica:** Rendere visibile e motivata la fonte del dato ("Perché hai visto X", "In base alla tua scelta di…"); preferire dati dichiarati (quiz, preferenze: PE-018) ai dati inferiti; non mostrare dettagli che l'utente non sa di aver condiviso (es. posizione precisa, visite passate su altri siti).
- **Varianti:** personalizzazione "dichiarata" vs "implicita"; centro preferenze.
- **Esempi reali:** —
- **Evidenza:** Aguirre, Mahr, Grewal, de Ruyter & Wetzels (2015), *Unraveling the personalization paradox: the effect of information collection and trust-building strategies on online advertisement effectiveness*, Journal of Retailing. [doi](https://doi.org/10.1016/j.jretai.2014.09.005) (verificato, metadati; abstract non leggibile, ScienceDirect bloccato: la sintesi "raccolta occulta → più vulnerabilità → meno click; la fiducia mitiga" è quella nota del paper, numeri non verificati).
- **Quando funziona / quando no:** Più forte con dati sensibili (salute, finanze) e brand poco noti.
- **Tipi di sito:** tutti
- **Tecniche collegate:** PE-010, PE-015, PE-018, FD-045
- **Fonti:** [Aguirre et al. 2015](https://doi.org/10.1016/j.jretai.2014.09.005)

### Adattamento culturale e localizzazione · PE-020
- **Tipo:** principio
- **Meccanismo:** Ciò che appare bello, usabile e credibile dipende dal contesto culturale (densità di informazione, colori, gerarchia, tono). Interfacce e messaggi adattati alla cultura migliorano prestazioni e percezione.
- **Come si applica:** Localizzare non solo la lingua ma: valuta, formati di data/numero, metodi di pagamento locali, prova sociale locale (clienti, recensioni del paese), riferimenti culturali, densità dei contenuti. Usare traduttori madrelingua e copy adattato (transcreation).
- **Varianti:** varianti per paese; adattamento per dimensioni culturali (es. Hofstede) come ipotesi da testare.
- **Esempi reali:** —
- **Evidenza:** Reinecke & Bernstein (2011), *Improving performance, perceived usability, and aesthetics with culturally adaptive user interfaces*, ACM TOCHI — la maggioranza dei partecipanti internazionali ha preferito la versione adattata culturalmente; utenti più veloci del 22%, meno click e meno errori, e la versione adattata è stata giudicata più facile da usare. [doi](https://doi.org/10.1145/1970378.1970382) (verificato, abstract).
- **Quando funziona / quando no:** Le dimensioni di Hofstede sono medie nazionali e rischiano stereotipi: usarle come ipotesi.
- **Tipi di sito:** e-commerce · SaaS · info product
- **Tecniche collegate:** PE-003, PE-023, EM-038
- **Fonti:** [Reinecke & Bernstein 2011](https://doi.org/10.1145/1970378.1970382)

### Pagine ABM (account-based) · PE-021
- **Tipo:** tecnica
- **Meccanismo:** Una pagina costruita per un singolo account (logo, nome, problemi del suo settore, casi simili, proposta specifica) massimizza la pertinenza e segnala impegno (reciprocità: RE-010).
- **Come si applica:** Per i 20–100 account target: pagina 1:1 con nome azienda in headline, 2–3 problemi specifici, caso di un cliente simile, contatto diretto del commerciale, CTA a una call; link inviato in outreach.
- **Varianti:** 1:1, 1:few (per segmento), 1:many (per settore: PE-017).
- **Esempi reali:** Mutiny, case Genesis: oltre 20 pagine ABM 1:1 create in un giorno, 3× il tasso di prenotazione meeting in outbound, −80% tempo di creazione asset (case vendor). [mutinyhq.com](https://www.mutinyhq.com/case-studies/how-genesis-built-an-enterprise-abm-program-with-a-team-of-two) (verificato).
- **Evidenza:** Solo case vendor.
- **Quando funziona / quando no:** Solo con ticket alti e lista di account definita.
- **Tipi di sito:** SaaS · servizi/consulenza (B2B)
- **Tecniche collegate:** PE-017, PE-022, RE-010, RE-016
- **Fonti:** [Mutiny](https://www.mutinyhq.com/case-studies/how-genesis-built-an-enterprise-abm-program-with-a-team-of-two)

### Video personalizzati · PE-022
- **Tipo:** tecnica
- **Meccanismo:** Un video registrato per una persona (nome, sito, problema) combina cocktail party (PE-013), sforzo visibile (reciprocità, RE-004) e presenza umana (fiducia).
- **Come si applica:** Video di 30–90 secondi per lead caldi, nuovi clienti o account ABM; mostrare lo schermo con il *loro* sito/dato; miniatura con il loro nome/logo; una sola CTA.
- **Varianti:** video 1:1 manuale (Loom, Bonjoro, Vidyard); video personalizzati in automatico (nome/logo inseriti).
- **Esempi reali:** Bonjoro, Vidyard: vendor con claim di performance non verificati in questo lavoro (pagina case Bonjoro 404).
- **Evidenza:** Nessuna verificata.
- **Quando funziona / quando no:** Il video automatico "finto personale" viene riconosciuto rapidamente; il manuale non scala.
- **Tipi di sito:** servizi/consulenza · SaaS · info product (high-ticket)
- **Tecniche collegate:** RE-004, PE-009, PE-021
- **Fonti:** —

### Personalizzazione contestuale (tempo, meteo, luogo, dispositivo) · PE-023
- **Tipo:** tecnica
- **Meccanismo:** Il contesto del momento rende alcune offerte più rilevanti (pioggia → ombrelli/consegna; sera → cena; inverno → riscaldamento) e la geolocalizzazione rende vicina e concreta l'offerta locale.
- **Come si applica:** Città nella headline per lead gen locale ("Idraulico a Bologna, in 60 minuti"); offerte per stagione/meteo; orari e disponibilità reali per il servizio locale; contenuti diversi per mobile (azione immediata, click-to-call) e desktop (approfondimento). Valuta e lingua corrette (PE-020).
- **Varianti:** IP geolocation; regole per orario; trigger meteo per campagne.
- **Esempi reali:** —
- **Evidenza:** Nessuno studio verificato in questo lavoro.
- **Quando funziona / quando no:** La geolocalizzazione IP sbaglia spesso (VPN, mobile): prevedere un fallback e la possibilità di cambiare città; dettagli troppo precisi diventano "creepy" (PE-019).
- **Tipi di sito:** lead gen locale · e-commerce
- **Tecniche collegate:** PE-003, PE-019, PE-020, PE-024
- **Fonti:** —

### Personalizzazione del momento d'invio · PE-024
- **Tipo:** tecnica
- **Meccanismo:** Raggiungere la persona quando è disponibile e nel momento del bisogno aumenta la probabilità di attenzione e azione.
- **Come si applica:** Send-time optimization per email; trigger comportamentali (dopo l'abbandono, dopo l'uso di una funzione, a fine trial) al posto di invii a calendario; promemoria basati sui cicli di consumo (riordino).
- **Varianti:** email triggerate; push; SMS di promemoria.
- **Esempi reali:** —
- **Evidenza:** Nessun numero verificato in questo lavoro.
- **Quando funziona / quando no:** Il trigger comportamentale (pertinenza) conta più dell'orario.
- **Tipi di sito:** e-commerce · SaaS · info product
- **Tecniche collegate:** PE-023, RC-006, RC-001
- **Fonti:** —

### Prezzi personalizzati e dinamici · PE-025
- **Tipo:** tecnica
- **Meccanismo:** Adattare prezzo o offerta al segmento (disponibilità a pagare, canale, fase) cattura più valore. Se percepito, un prezzo diverso per lo stesso prodotto viola il senso di equità e genera rabbia.
- **Come si applica:** Preferire forme accettate: sconti per segmenti (studenti, non profit), offerte per nuovi clienti, coupon per canale, prezzi regionali (parità di potere d'acquisto), bundle diversi per persona; dynamic pricing su domanda (viaggi, eventi).
- **Varianti:** PPP pricing; offerta per visitatore di ritorno; prezzo per volume.
- **Esempi reali:** —
- **Evidenza:** Nessuna verificata in questo lavoro (dettaglio nel branch PR).
- **Quando funziona / quando no:** Se i clienti confrontano i prezzi tra loro e scoprono differenze arbitrarie, il danno di fiducia supera il guadagno.
- **Tipi di sito:** e-commerce · SaaS · info product
- **Tecniche collegate:** PE-019, PR-057, PR-051
- **Fonti:** —
