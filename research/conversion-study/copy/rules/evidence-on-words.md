# Evidenza sulle parole: test A/B e studi sul wording

Raccolta trasversale di test e studi in cui l'unica variabile, o quella principale, è la scelta delle parole: testo dei
bottoni, headline, oggetti email, pronomi, numeri, lunghezza, leggibilità, framing, norme, scarsità. Ogni scheda riporta
disegno, campione, metrica, risultato e limiti, poi la regola operativa che se ne ricava. Le schede CP-, PE-, SP-, FD- e
CTA-008…CTA-011 restano la fonte per la teoria: qui le citiamo per ID e aggiungiamo solo test, numeri o precisazioni nuove.

Come leggere i numeri. Quasi tutti i test sul copy misurano metriche intermedie (CTR, apertura, clic sul bottone), non
vendite. Gli effetti per singola parola nei dataset grandi sono piccoli (frazioni di punto percentuale); i "+100%" dei
case study arrivano da test singoli, spesso senza n dichiarato. Usa la scala FORTE | PRACTITIONER | CONVENZIONE | MITO.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Esperimenti nell'Upworthy Research Archive (2013-2015) | 32.487 esperimenti, 150.817 bracci, 538.272.878 assegnazioni | [Matias et al. 2021, Scientific Data](https://doi.org/10.1038/s41597-021-00934-7) |
| Test Upworthy probabilmente non randomizzati (cache, 25/6/2013-10/1/2014) | 7.004 test, 22% | [Author Correction 2024](https://doi.org/10.1038/s41597-024-03600-w) |
| CTR per ogni parola negativa in più (headline di lunghezza media, Upworthy) | +2,3% | [Robertson et al. 2023](https://doi.org/10.1038/s41562-023-01538-4) |
| Test di headline su 398 testate: effetto medio delle parole negative | nessun effetto medio, forte eterogeneità | [Banerjee & Urminsky, preprint](https://doi.org/10.31234/osf.io/wzdym_v1) |
| Correlazione vs esperimento sulle stesse 50 variabili linguistiche | direzione opposta nel 20-50% dei casi | [Banerjee & Urminsky, preprint](https://doi.org/10.31234/osf.io/h8wvg_v1) |
| Accuratezza nel prevedere la headline vincente solo dalle parole | 54% (sotto il 60% anche per le coppie più distanti) | [Gligorić et al. 2023](https://doi.org/10.1371/journal.pone.0281682) |
| Almeno una cifra nella headline, effetto sul CTR | +3,6% Washington Post, +5,2% Upworthy | [Peters et al. 2026](https://doi.org/10.1038/s41598-026-77133-0) |
| Nome del destinatario nell'oggetto email | aperture da 9,05% a 10,80%; lead da 0,39% a 0,51% | [Sahni et al. 2018](https://doi.org/10.1287/mksc.2017.1066) (già in PE-009) |
| Email scritte a livello 3ª elementare vs livello universitario | +36% di risposte | [Boomerang 2016](https://blog.boomerangapp.com/2016/02/7-tips-for-getting-more-responses-to-your-emails-with-data/) |
| "Request a quote" → "Request pricing" (Veeam) | CTR da 0,54% a 1,40% (+161,66%) | [VWO/Wingify](https://vwo.com/success-stories/veeam/) |
| Messaggio di reciprocità vs controllo, registro donatori NHS | 1.203 registrazioni in più in 5 settimane; >135.000 utenti per variante | [Behavioural Insights Team 2013](https://assets.publishing.service.gov.uk/media/5a75ae4fe5274a436829925f/Applying_Behavioural_Insights_to_Organ_Donation.pdf) |
| Gain vs loss frame nella prevenzione (93 studi, N = 21.656) | r = 0,03 a favore del gain | [O'Keefe & Jensen 2007](https://doi.org/10.1080/10810730701615198) |

## Metodo: quanto pesano davvero le parole

### EV-001 · Le correlazioni sulle parole ingannano: serve l'esperimento
- **Regola.** Non scegliere parole sulla base di analisi correlazionali ("le headline con X hanno CTR più alto", "le landing sotto 300 parole convertono di più") se non c'è un test randomizzato sulla stessa variabile. Una correlazione su parole è un'ipotesi da testare, mai una regola.
- **Perché funziona.** Il testo che contiene una parola differisce in mille altri modi (argomento, autore, momento, pubblico). Banerjee & Urminsky hanno confrontato stime correlazionali e causali sulle stesse 50 variabili linguistiche in due dataset dove le headline erano state manipolate sperimentalmente: la direzione dell'effetto si inverte nel 20-50% dei casi, e il segno dell'errore non è prevedibile. Vale per CP-065 (Unbounce, correlazionale) e per CTA-011 (dato Unbounce su "free").
- **Come si scrive.** 1) Distingui sempre nel brief "dato correlazionale" da "test A/B". 2) Se il dato è correlazionale, trasformalo in un'ipotesi con una variante sola che cambia solo quella parola. 3) Misura la metrica finale (lead, vendite), non solo il clic.
- **Template.** `esempio nostro` "Ipotesi: sostituire [parola A] con [parola B] nel [blocco] aumenta [metrica finale] perché [meccanismo, ID scheda]. Variante unica, stesso layout, durata ≥ 2 cicli settimanali." · "Fonte del dato: [correlazionale / test singolo / meta-analisi]."
- **Esempi reali.** Unbounce 2020, e-commerce: conversioni più alte sotto 300 parole (correlazione, CP-065). Unbounce, analisi di 20.000 landing su "free" nella CTA (correlazione, numeri in CTA-011).
- **In italiano.** I dati "di settore" che circolano in italiano sono quasi sempre traduzioni di analisi correlazionali americane: in più cambia la lingua, quindi l'incertezza raddoppia.
- **Evidenza.** FORTE. Banerjee & Urminsky (2026), *Correlational estimates of language effects are biased and directionally unpredictable*, PsyArXiv: 7.797 esperimenti Upworthy (45.674 headline) e 153.787 esperimenti su 398 testate (416.009 headline); su 50 costrutti linguistici stime correlazionali e causali divergono di segno nel 20-50% dei casi; le correzioni standard (effetti fissi per piattaforma) non eliminano il bias. [DOI](https://doi.org/10.31234/osf.io/h8wvg_v1) (abstract verificato). Limite: preprint non ancora sottoposto a peer review al momento della verifica.
- **Errori comuni.** Citare "le headline con numeri ottengono il 73% di condivisioni in più" da un'analisi di contenuti pubblicati (correlazione) come se fosse un test.
- **Collegamenti.** CP-065, CP-066, CTA-011, EV-002, EV-012.
- **Fonti.** Banerjee & Urminsky 2026 (preprint OSF).

### EV-002 · Le parole spiegano poco della vittoria di una headline
- **Regola.** Scrivi molte varianti e testale: le regole linguistiche note (parole negative, pronomi, lunghezza) prevedono la variante vincente appena meglio del caso. Per una headline importante prepara almeno 5-10 varianti che cambino l'idea, non solo le parole.
- **Perché funziona.** In un registered report su 24.333 coppie di headline Upworthy confrontabili, un modello con le sole caratteristiche linguistiche indovina la vincente nel 54% dei casi, meno del 60% anche nelle coppie con la differenza di CTR più grande; quadruplicare i dati non migliora l'accuratezza. Gli autori concludono che è un problema intrinsecamente difficile e richiamano Hagar & Diakopoulos (dati Chartbeat): ogni approccio di scrittura ha un impatto "solo marginale". Coerente con CP-017 (Hopkins, Caples: la headline cambia i risultati di multipli, ma per l'idea, non per la parola).
- **Come si scrive.** Varia prima il beneficio, la promessa o l'angolo (CP-017…CP-025); solo dopo, sulla vincente, prova le micro-variabili di wording di questo file.
- **Template.** `esempio nostro` Matrice: 3 angoli (risultato, problema, meccanismo) × 2 forme (dichiarativa, domanda) = 6 varianti; poi 2 micro-varianti sulla vincente (cifra vs parola, "io" vs "noi").
- **Esempi reali.** Upworthy testava fino a più varianti per ogni articolo (150.817 bracci su 32.487 esperimenti, media di oltre 4 per test). [Matias et al. 2021](https://doi.org/10.1038/s41597-021-00934-7).
- **In italiano.** Nessun dataset pubblico paragonabile in italiano: tratta tutti i coefficienti di questo file come direzione, non come entità.
- **Evidenza.** FORTE. Gligorić, Lifchits, West & Anderson (2023), *Linguistic effects on news headline success: Evidence from thousands of online field experiments (Registered Report)*, PLoS ONE 18(3): 5.048 coppie esplorative + 24.333 confermative; accuratezza 54%. [DOI](https://doi.org/10.1371/journal.pone.0281682) (testo completo verificato). Limite: notizie, non landing; metrica CTR.
- **Errori comuni.** Passare un'ora a scegliere tra "scopri" e "trova" prima di aver testato due promesse diverse.
- **Collegamenti.** CP-017, CP-021, CP-024, EV-001, EV-006, `hero`.
- **Fonti.** Gligorić et al. 2023; Matias et al. 2021.

### EV-003 · Gli effetti di una parola sono piccoli: dimensiona il test
- **Regola.** Prima di testare una singola parola calcola se hai traffico sufficiente: per effetti dell'ordine di qualche punto percentuale relativo servono decine di migliaia di visitatori per variante. Con poco traffico testa cambi grandi (offerta, promessa, struttura) e lascia le micro-parole alla convenzione.
- **Perché funziona.** Nei dataset grandi gli effetti di wording sono piccoli: +2,3% di CTR relativo per parola negativa (Robertson 2023, CP-024), +3,6%/+5,2% per una cifra (EV-009), correlazione r = 0,055 tra semplicità e CTR al Washington Post (EV-008). GoodUI riporta che i pattern sul testo del bottone (#85, #88) raggiungono solo il 25,8% e il 28,7% della potenza obiettivo (CTA-007). Un "+90%" su un test singolo (CTA-008) è compatibile con effetti veri molto più piccoli più rumore.
- **Come si scrive.** Usa un calcolatore di dimensione campione con l'effetto minimo che ti interessa (es. +10% relativo sul tasso base); se servono più di 4-6 settimane, non testare la parola.
- **Template.** `esempio nostro` "Tasso base [x%], effetto minimo rilevabile [y% relativo], visitatori per variante necessari [n], traffico settimanale [t] → durata [n/t] settimane."
- **Esempi reali.** BIT ha potuto rilevare differenze piccole tra 8 messaggi solo perché ogni variante ha visto oltre 135.000 persone (EV-005).
- **In italiano.** Su un sito italiano medio il traffico raramente basta: preferisci test sequenziali di cambi forti.
- **Evidenza.** FORTE (dimensioni dell'effetto da Robertson 2023, Peters 2026, Shulman 2024) + PRACTITIONER (GoodUI, riportato in CTA-007).
- **Errori comuni.** Chiudere un test sul bottone dopo 300 conversioni a "96% di confidenza" e dichiararlo una legge (vedi limiti in CTA-010, CTA-011).
- **Collegamenti.** CTA-007, CTA-008, CTA-010, CTA-011, EV-002.
- **Fonti.** [Robertson et al. 2023](https://doi.org/10.1038/s41562-023-01538-4); [Peters et al. 2026](https://doi.org/10.1038/s41598-026-77133-0); [Shulman et al. 2024](https://doi.org/10.1126/sciadv.adn2555); GoodUI via CTA-007.

## Bottoni, CTA e richieste

### EV-004 · Nomina ciò che il visitatore vuole, non la procedura
- **Regola.** Il label del link o bottone deve usare la parola con cui il visitatore descrive ciò che cerca (spesso "prezzo", "prezzi", "costi"), non il nome interno della procedura ("preventivo", "richiesta", "inquiry"). Ricavala da sondaggi on-page o dalle domande ricorrenti.
- **Perché funziona.** Veeam ha chiesto in un sondaggio on-page cosa mancasse e molti hanno risposto "Pricing"; l'azienda non pubblicava prezzi ma aveva un link "Request a quote". Cambiato in "Request pricing", stesso form dietro. È la stessa dinamica di MatchOffice, Sophos e One Call Now già riportati in CTA-007: il visitatore clicca la promessa che corrisponde alla sua domanda (CP-072, CTA-009).
- **Come si scrive.** 1) Raccogli le parole del cliente (RS, sondaggio "Cosa manca in questa pagina?"). 2) Usa il sostantivo più frequente nel label. 3) Mantieni la promessa nella pagina dopo (se scrivi "prezzi", la pagina deve parlare di prezzi).
- **Template.** `esempio nostro` "Richiedi i prezzi" · "Vedi quanto costa per [n] utenti" · "Ricevi il listino" · "Calcola il tuo prezzo" · "Chiedi una quotazione in 24 ore" (solo se "quotazione" è la parola del cliente).
- **Esempi reali.** Veeam Software: "Request a quote" → "Request pricing", CTR verso la pagina di richiesta da 0,54% a 1,40%. [VWO/Wingify](https://vwo.com/success-stories/veeam/) (verificato).
- **In italiano.** "Preventivo" è normale nei servizi locali (idraulico, ristrutturazioni) e lì può essere la parola del cliente; nel software B2B "prezzi" e "costi" sono più vicini alla domanda reale. "Quotazione" suona assicurativo.
- **Evidenza.** PRACTITIONER. Test singolo riportato dal vendor; metrica intermedia (clic), confidenza dichiarata "99,9x%"; nessun dato sui lead finali ("la prossima fase sarebbe aumentare il tasso di invio del form").
- **Errori comuni.** Promettere "prezzi" e far atterrare su un form generico senza prezzi: il clic sale, l'invio crolla.
- **Collegamenti.** CTA-007, CTA-009, CP-072, `primary-button`, `pricing-tiers`, `lead-form`.
- **Fonti.** VWO success story Veeam (2012).

### EV-005 · Il messaggio accanto alla richiesta: test BIT su 1 milione di persone
- **Regola.** La frase che accompagna una richiesta (iscriviti, registrati, dona) va testata in più versioni con frame diversi: reciprocità ("se ne avessi bisogno, lo vorresti?"), perdita concreta, guadagno, norma sociale. Non accoppiare la norma sociale a una foto stock di gruppo.
- **Perché funziona.** BIT, NHS e GOV.UK hanno mostrato 8 varianti della pagina finale dopo il rinnovo della patente o del bollo: oltre un milione di persone, più di 135.000 per variante, 5 settimane. Quasi tutte le varianti hanno battuto il controllo ("Please join the NHS Organ Donor Register"). La vincente è una domanda di reciprocità: "If you needed an organ transplant would you have one? If so please help others." Il frame di perdita ("Three people die every day…") ha fatto significativamente meglio del frame di guadagno ("You could save or transform up to 9 lives"). La norma sociale "Every day thousands of people who see this page decide to register" funzionava da sola ma, con la foto di un gruppo di persone, ha ridotto le registrazioni sotto il controllo.
- **Come si scrive.** Scrivi una variante per meccanismo (RE reciprocità, FD perdita, SP norma, AT incoerenza intenzione-azione) mantenendo uguale la richiesta di base; poi testa insieme.
- **Template.** `esempio nostro` Reciprocità: "Se un giorno ti servisse [aiuto], vorresti trovarlo? Allora [azione]." · Perdita: "Ogni [periodo] [n] persone [conseguenza] perché [mancanza]." · Norma: "Ogni giorno [n] persone che vedono questa pagina scelgono di [azione]." · Coerenza: "Se pensi che [valore], [azione] richiede [n] minuti."
- **Esempi reali.** Testi verbatim delle 8 varianti nel report BIT (pagg. 4-6). [PDF GOV.UK](https://assets.publishing.service.gov.uk/media/5a75ae4fe5274a436829925f/Applying_Behavioural_Insights_to_Organ_Donation.pdf) (verificato).
- **In italiano.** La domanda di reciprocità regge bene in italiano col "tu" ("Se ne avessi bisogno…"); con il "lei" diventa lunga: valuta "Se un giorno servisse a lei…".
- **Evidenza.** FORTE (RCT molto grande, settore pubblico). 1.203 registrazioni in più della vincente rispetto al controllo durante il trial; proiezione BIT di circa 96.000 in un anno. Limiti: risultati preliminari; i messaggi di perdita e guadagno "non sono esattamente equivalenti" (lo dicono gli autori); reciprocità e perdita non differiscono tra loro in modo significativo.
- **Errori comuni.** Dare per scontato che "la norma sociale funziona sempre" (qui ha perso con l'immagine sbagliata); scegliere il guadagno perché "più positivo".
- **Collegamenti.** SP-004, FD (loss aversion), CP-083, EV-026, EV-029, `lead-form`, `hero`.
- **Fonti.** Behavioural Insights Team (2013), *Applying Behavioural Insights to Organ Donation: preliminary results from a randomised controlled trial*; [pagina GOV.UK](https://www.gov.uk/government/publications/organ-donor-registrations-trialling-different-approaches).

### EV-006 · "Free" e "gratis": effetto forte sul prezzo, incerto sulla parola
- **Regola.** Rendi gratuito ciò che può esserlo (prova, spedizione, primo mese) e dillo con chiarezza nel micro-copy o nell'offerta; ma non dare per scontato che la parola "gratis" in un bottone o in un oggetto email alzi le conversioni: testala per settore.
- **Perché funziona.** Il prezzo zero ha un effetto sproporzionato sulla scelta (Shampanier, Mazar & Ariely 2007, citato in FD e RR: quota Hershey's dal 27% al 69% quando il prezzo passa a zero). La parola invece ha effetti misti: Mailchimp, su circa 24 miliardi di email, trova "free" nell'oggetto positivo e significativo solo per alcuni settori, piccolo nel complesso, e da evitare per medicina, retail e viaggi; "freebie" ha un effetto maggiore. Unbounce trova CTA senza "free" mediamente migliori (correlazione, CTA-011). Caples e Hopkins raccomandavano "Free" nei coupon (CP-053).
- **Come si scrive.** Metti "gratis" sull'oggetto concreto ("Prova gratuita di 14 giorni", "Spedizione gratuita") più che come aggettivo generico; nel bottone preferisci il verbo + oggetto (CTA-007) e sposta "gratis" nel micro-copy (CTA-010).
- **Template.** `esempio nostro` Bottone "Inizia la prova di 14 giorni" + micro-copy "Gratis, senza carta" · Bottone "Ricevi la guida" + "PDF gratuito di 32 pagine" · Oggetto "La tua spedizione gratuita scade venerdì".
- **Esempi reali.** Mailchimp, *Subject Line Data: Choose Your Words Wisely* (13/11/2013). [Wayback](https://web.archive.org/web/20170103062830/http://blog.mailchimp.com/subject-line-data-choose-your-words-wisely/) (verificato).
- **In italiano.** "Gratis" è più diretto e colloquiale, "gratuito/a" più formale e adatto a B2B e sanità; "omaggio" suona promozionale da volantino. Nei settori sanitari evita di aprire l'oggetto con "Gratis".
- **Evidenza.** PRACTITIONER. Mailchimp: regressione su campagne USA con ≥ 500 destinatari, open rate standardizzato sullo storico della stessa lista (deviazioni standard, non percentuali); metrica intermedia (apertura); correlazionale (EV-001). Shampanier et al. sono esperimenti di laboratorio e campo (FORTE sul prezzo zero, non sulla parola).
- **Errori comuni.** "GRATIS" in maiuscolo nel bottone di un servizio premium: attira cacciatori di omaggi e abbassa la percezione di valore.
- **Collegamenti.** CP-053, CP-064, CTA-010, CTA-011, FD (prezzo zero), RR, `primary-button`, `guarantee`.
- **Fonti.** Mailchimp 2013; [Shampanier et al. 2007](https://doi.org/10.1287/mksc.1060.0254) (già in FD/RR).

### EV-007 · Email di raccolta: il tono informale vince, e i vincitori invecchiano
- **Regola.** Negli oggetti email testa sempre almeno una variante che sembri scritta da una persona ("Ehi", frase breve in prima persona) contro la variante "da newsletter"; ritesta i vincitori dopo qualche settimana perché l'effetto novità si consuma.
- **Perché funziona.** La campagna Obama 2012 testava fino a 18 varianti di oggetto e testo prima di ogni invio. "The subject lines that worked best were things you might see in your in-box from other people"; "Hey" è stato tra i migliori dell'intera campagna; "I will be outspent" ha battuto 17 varianti e raccolto più di 2,6 milioni di dollari. Anche formati "brutti" (link in testo semplice invece di bottoni, evidenziatura gialla) vincevano. Gli effetti però avevano "a shelf life": "Eventually the novelty wore off, and we had to go back and retest".
- **Come si scrive.** Oggetto di 1-5 parole, prima persona, niente maiuscole promozionali, una sola idea; per i fondi o le scadenze dichiara la posta in gioco in prima persona.
- **Template.** `esempio nostro` "Ehi" · "Ci sono quasi" · "Ho bisogno di te entro venerdì" · "Rischio di non farcela" · "Una domanda veloce" · "[Nome], hai visto questo?"
- **Esempi reali.** Joshua Green, *The Science Behind Those Obama Campaign E-Mails*, Bloomberg Businessweek, 29/11/2012. [Wayback](https://web.archive.org/web/20140101021957/http://www.businessweek.com/articles/2012-11-29/the-science-behind-those-obama-campaign-e-mails) (verificato).
- **In italiano.** "Ehi" funziona in contesti informali; per pubblico professionale "Una domanda veloce" o il nome proprio sono equivalenti meno spiazzanti. Le parolacce leggere, citate nell'articolo come altro successo, in italiano hanno un rischio di registro maggiore.
- **Evidenza.** PRACTITIONER. Dati interni condivisi con un giornalista; n per test non pubblicato; metrica finale (dollari raccolti) solo per "I will be outspent". Contesto politico con lista molto motivata.
- **Errori comuni.** Copiare "Hey" per sempre: il vincitore di oggi è il rumore di fra due mesi.
- **Collegamenti.** CP-055, PE-009, EV-014, EV-016, EM.
- **Fonti.** Bloomberg Businessweek 2012 (via Wayback).

## Headline: cosa dicono i grandi archivi di test

### EV-008 · Parole comuni e frasi semplici: 30.000 test di headline
- **Regola.** Nella headline usa parole di uso quotidiano e sintassi lineare; abbassa il registro "analitico" (nominalizzazioni, preposizioni a catena, termini tecnici). La lunghezza in caratteri da sola non è il problema: lo sono le parole rare.
- **Perché funziona.** Lettori generici, davanti a più headline, saltano quelle complesse e concentrano attenzione sulle semplici (euristica della scrittura semplice). Lo stesso studio mostra che un campione di scrittori professionisti e giornalisti non segue questo schema: chi scrive non legge come chi compra, quindi il giudizio interno sul "suona meglio" è inaffidabile. Collega fluency (FD, CP-065) e CP-064.
- **Come si scrive.** 1) Sostituisci ogni parola che non useresti al telefono con un cliente. 2) Togli nominalizzazioni ("l'ottimizzazione della gestione" → "gestisci meglio"). 3) Non accorciare a forza: il carattere in più conta meno della parola difficile.
- **Template.** `esempio nostro` "[Verbo comune] [risultato] in [tempo]" · "Come [fare X] senza [fastidio]" · "[Numero] [cose] che [risultato]". Controllo: ogni parola della headline compare in una conversazione di bar?
- **Esempi reali.** Washington Post: tutti i test di headline dal 3/3/2021 al 18/12/2022, 8.972 esperimenti e 24.044 headline (7.371 esperimenti dopo esclusioni). Upworthy: 22.664 esperimenti, 105.551 headline. [Shulman, Markowitz & Rogers 2024, Science Advances](https://doi.org/10.1126/sciadv.adn2555) (testo completo verificato via [PMC11152133](https://pmc.ncbi.nlm.nih.gov/articles/PMC11152133/)).
- **In italiano.** L'italiano scritto aziendale abusa di nominalizzazioni e latinismi ("procedere all'attivazione", "fruizione"): sono l'equivalente del "complex" misurato nello studio. Preferisci verbi ("attiva", "usa").
- **Evidenza.** FORTE. Indice di semplicità (parole comuni LIWC, stile analitico, leggibilità, caratteri) correlato al CTR entro ciascun test: Washington Post r(7217) = 0,055, p < 0,001; Upworthy r(22.662) = 0,022, p < 0,001; parole comuni, stile meno analitico e leggibilità associati a CTR più alto, il numero di caratteri no. Esperimento di meccanismo: headline complesse scelte meno (22,2%) del controllo (27,7%). Limiti: effetti piccoli in assoluto (gli autori lo dicono); confronto dentro lo stesso test ma variabili non manipolate una per volta; notizie, metrica CTR.
- **Errori comuni.** Fidarsi del gusto del team: lo studio 4 mostra proprio che i professionisti della scrittura non hanno l'euristica dei lettori.
- **Collegamenti.** CP-065, CP-064, FD (fluency), EV-012, EV-015, `hero`.
- **Fonti.** Shulman, Markowitz & Rogers (2024), *Reading dies in complexity: Online news consumers prefer simple writing*, Science Advances.

### EV-009 · Cifre ("3") battono parole ("tre", "alcuni")
- **Regola.** Quando la headline contiene una quantità, scrivila in cifre arabe ("7 errori", "in 3 giorni"), non in lettere né con quantificatori vaghi ("alcuni", "diversi").
- **Perché funziona.** Le cifre funzionano come segnale di "qui c'è informazione": attirano attenzione e migliorano il ricordo. Nell'esperimento preregistrato i partecipanti scelgono le headline con cifre più di quelle con "several" e anche più di quelle con lo stesso numero scritto in lettere ("three"), quindi l'effetto non è solo precisione. Complementa CP-021 (che riporta un sondaggio di preferenza Conductor, non click).
- **Come si scrive.** Cifra all'inizio o subito dopo il verbo; numero reale e verificabile; non usare "1" come cifra isolata se suona strano.
- **Template.** `esempio nostro` "[N] [errori/modi/passi] per [risultato]" · "[Risultato] in [N] [giorni/minuti]" · "Da [N1] a [N2] [metrica] in [tempo]: come ha fatto [cliente]".
- **Esempi reali.** Analisi dei test di headline di Washington Post e Upworthy: almeno una cifra nella headline = CTR +3,6% e +5,2% a parità di altri fattori. [Peters, Markowitz, Shoots-Reinhard & Ely 2026, Scientific Reports](https://doi.org/10.1038/s41598-026-77133-0) (abstract verificato).
- **In italiano.** Le norme redazionali italiane scrivono in lettere i numeri piccoli ("tre giorni"): nelle headline di vendita deroga e usa le cifre. Separatore delle migliaia col punto ("1.200"), decimali con la virgola.
- **Evidenza.** FORTE. Dati di campo correlazionali entro test (con controlli) + esperimento preregistrato n = 765 che mostra l'effetto causale sulla scelta. Limiti: l'esperimento misura scelta dichiarata in survey, non clic reali; la stima di campo è correlazionale (EV-001).
- **Errori comuni.** Inventare numeri tondi per avere una cifra ("100 clienti"); mettere tre cifre diverse nella stessa headline.
- **Collegamenti.** CP-021, EV-010, EV-020, BN (specificità), `hero`.
- **Fonti.** Peters et al. 2026.

### EV-010 · Pronomi nelle headline: "io" e "lui/lei" sì, "noi" no, "tu" neutro
- **Regola.** In headline e titoli di sezione evita il "noi" aziendale ("Noi ti aiutiamo a…"). Preferisci una persona singola che parla ("Ho perso 3 clienti prima di capire…") o una terza persona concreta ("Come Marta ha…"). Il "tu" non è un acceleratore garantito.
- **Perché funziona.** Nel registered report su 24.333 coppie Upworthy: prima persona singolare associata positivamente al successo (β = 0,24), prima plurale negativamente (β = −0,15), terza persona singolare (β = 0,22) e plurale (β = 0,09) positivamente; seconda persona ("you") senza associazione significativa (β = 0,05, p = 0,044 sopra la soglia preregistrata di 0,001). Va nella stessa direzione di Packard, Moore & McFerran 2018 (CP-055: "I" meglio di "we", "you" poco utile o dannoso nel servizio clienti).
- **Come si scrive.** 1) Cerca nella pagina ogni "noi"/"ci" in headline e sostituisci con il soggetto concreto (il fondatore, il cliente, il prodotto). 2) Tieni il "tu" per istruzioni e benefici nel body, dove serve chiarezza. 3) Storie in terza persona con nome proprio.
- **Template.** `esempio nostro` "Ho [fatto X] per [N anni]: ecco cosa [ho imparato]" · "Come [Nome] ha [risultato] senza [sacrificio]" · "[Nome], [ruolo]: «[frase]»".
- **Esempi reali.** Fig. 1 del paper: variante vincente con CTR 12,3% (articoli, parola negativa, terza persona singolare) contro 5,5% della variante con parola positiva e "you". [Gligorić et al. 2023](https://doi.org/10.1371/journal.pone.0281682) (verificato).
- **In italiano.** L'italiano spesso omette il pronome: il "noi" sta nel verbo ("Abbiamo creato", "Offriamo"). Conta come prima plurale anche senza pronome.
- **Evidenza.** FORTE (registered report, dati randomizzati entro test) per la direzione; entità piccole. Limiti: notizie in inglese; le parole sono confrontate entro coppie di headline ma non manipolate isolatamente.
- **Errori comuni.** Credere al mito "you è la parola più persuasiva" (EV-035) e infilare "tu/tuo" in ogni titolo.
- **Collegamenti.** CP-055, CP-057, EV-018, EV-035, VO.
- **Fonti.** Gligorić et al. 2023; [Packard et al. 2018](https://doi.org/10.1509/jmr.16.0118).

### EV-011 · Parole negative: funzionano nelle news da intrattenimento, non ovunque
- **Regola.** Una parola negativa nella headline ("errore", "sbagliare", "peggiore", "perdere") può alzare il clic, ma solo se il pubblico cerca stimolo; per pubblici che cercano credibilità (B2B, salute, finanza) testa prima il tono neutro o positivo. Mai oltre il moderato.
- **Perché funziona.** CP-024 riporta Robertson et al. 2023 (+2,3% di CTR per parola negativa su Upworthy) e Gligorić 2023 conferma l'associazione (β = 0,18 per le parole di emozione negativa; nessun effetto significativo delle positive). Ma Banerjee & Urminsky, su più di 150.000 test di headline in 398 testate e 5 esperimenti (N = 8.369), trovano effetto medio nullo e forte eterogeneità: chi cerca credibilità legge il negativo come intento manipolativo e clicca meno; chi cerca intrattenimento lo gradisce.
- **Come si scrive.** Pubblico "credibilità": negativo sul problema del cliente, formulato come informazione ("I 3 errori che costano di più nelle dichiarazioni IVA"), non come allarme. Pubblico "intrattenimento": il negativo emotivo può stare in apertura.
- **Template.** `esempio nostro` Informativo: "L'errore più comune in [attività] (e come evitarlo)" · Emotivo: "Il peggior consiglio che abbia mai ricevuto su [tema]" · Neutro di controllo: "Come [fare X] nel modo giusto".
- **Esempi reali.** Upworthy (intrattenimento sociale) mostra il premio del negativo; le 398 testate miste no. [Robertson et al. 2023](https://doi.org/10.1038/s41562-023-01538-4); [Banerjee & Urminsky preprint](https://doi.org/10.31234/osf.io/wzdym_v1) (abstract verificati).
- **In italiano.** "Errore", "sbagli", "smetti di" sono negativi informativi accettati; "disastro", "incubo", "shock" spostano verso il sensazionalismo e, per un pubblico professionale, verso la sfiducia.
- **Evidenza.** FORTE ma con moderatori. Robertson: RCT su ~105.000 varianti, 370 milioni di impression. Banerjee & Urminsky: preprint, campo + esperimenti. Limite comune: CTR verso articoli, non conversione. Boomerang (email, 40 milioni di messaggi) trova che email moderatamente positive o negative ricevono il 10-15% di risposte in più delle neutre, quelle estremamente negative le meno risposte (correlazionale). [Boomerang 2016](https://blog.boomerangapp.com/2016/02/7-tips-for-getting-more-responses-to-your-emails-with-data/) (verificato).
- **Errori comuni.** Copiare lo stile Upworthy su una landing di consulenza fiscale.
- **Collegamenti.** CP-024, CP-083, EM, EV-001, EV-026.
- **Fonti.** Robertson et al. 2023; Banerjee & Urminsky 2026; Gligorić et al. 2023; Boomerang 2016.

### EV-012 · Headline più lunghe e articoli indefiniti: dati che smentiscono il "più corto è meglio"
- **Regola.** Non tagliare la headline solo per farla corta: se le parole in più aggiungono un'informazione concreta (chi, cosa, risultato), la versione più lunga può vincere. Il limite è di leggibilità e di spazio nel layout, non un numero magico di caratteri.
- **Perché funziona.** Gligorić 2023: la lunghezza è associata positivamente al successo della headline (β = 0,07, p < 10⁻⁷); la leggibilità Flesch non ha effetto significativo; l'articolo indefinito ("a/an", generalità) è associato positivamente (β = 0,12). Shulman 2024 trova invece che il numero di caratteri non pesa mentre le parole rare sì (EV-008). Insieme: lunghezza e semplicità sono variabili diverse.
- **Come si scrive.** Scrivi la headline completa (promessa + specifica), poi togli solo le parole che non aggiungono informazione. Su mobile verifica che stia in 3-4 righe.
- **Template.** `esempio nostro` Corta: "Contabilità senza stress" → Lunga informativa: "La contabilità della tua srl chiusa ogni mese entro il giorno 5, senza rincorrere fatture".
- **Esempi reali.** Gligorić et al. 2023, Discussion: le discrepanze sulla lunghezza tra il loro studio e Hagar et al. (Chartbeat) restano da spiegare. [PLoS ONE](https://doi.org/10.1371/journal.pone.0281682) (verificato).
- **In italiano.** L'italiano è più lungo dell'inglese: tradurre una headline di 8 parole ne produce spesso 10-11. Accettalo se il contenuto resta, invece di comprimere con sigle o anglicismi.
- **Evidenza.** FORTE per la direzione su notizie (Upworthy), con risultati non coerenti tra dataset. Limite: effetti piccoli e non manipolati isolatamente.
- **Errori comuni.** Applicare la "regola delle 6 parole" o dei "65 caratteri" a una headline di landing.
- **Collegamenti.** CP-017, CP-066, EV-008, HL (headline), `hero`.
- **Fonti.** Gligorić et al. 2023; Shulman et al. 2024.

### EV-013 · Domande nelle headline e domande retoriche
- **Regola.** Usa la domanda quando il lettore può rispondere "sì" pensando a sé ("Paghi più di 200 € al mese di commissioni?"); evita le domande retoriche generiche ("Vuoi far crescere il tuo business?") e quelle in contesti dove il lettore sa già che lo stai convincendo.
- **Perché funziona.** CP-022 riporta Lai & Farbrot 2014 (domande con riferimento al sé aumentano la lettura) e CP-061 l'effetto delle domande nel dialogo. La letteratura sperimentale sulle domande retoriche esiste da decenni e le studia come stimolo all'elaborazione del messaggio (Petty, Cacioppo & Heesacker 1981, *a cognitive response analysis*; Burnkrant & Howard 1984, effetti sull'elaborazione dell'informazione) e attraverso la persuasion knowledge (Ahluwalia & Burnkrant 2004). Abbiamo verificato titoli e DOI ma non gli abstract: non ne riportiamo i risultati. Il principio operativo che ne deriva in letteratura di settore (la domanda fa pensare, e pensare aiuta solo argomenti forti) va trattato come ipotesi.
- **Come si scrive.** 1) La domanda deve contenere un dato del lettore (cifra, situazione, ruolo). 2) La risposta deve stare nella riga successiva. 3) Se gli argomenti della pagina sono deboli, testa la dichiarativa contro la domanda.
- **Template.** `esempio nostro` "Fatturi più di [cifra] e paghi ancora [costo]?" · "Ti è mai successo di [situazione specifica]?" · "Quanto ti costa [problema] ogni mese? (Calcolalo in 30 secondi)".
- **Esempi reali.** BIT: la domanda "If you needed an organ transplant would you have one? If so please help others" è la variante vincente su oltre un milione di persone (EV-005).
- **In italiano.** Le domande retoriche sono molto usate nella pubblicità italiana e quindi riconosciute come tattica: rendile specifiche o non usarle.
- **Evidenza.** PRACTITIONER/FORTE misto: BIT (RCT grande, ma il frame è reciprocità più che "domanda"); Lai & Farbrot (esperimenti di campo, CP-022); Conductor (CP-022) trova le domande poco preferite nei sondaggi. Risultati della letteratura sulle retoriche: non verificati.
- **Errori comuni.** "Sei pronto a portare il tuo business al livello successivo?" in apertura di hero.
- **Collegamenti.** CP-022, CP-061, EV-005, HL, `hero`, `objection-faq`.
- **Fonti.** [Petty et al. 1981](https://doi.org/10.1037/0022-3514.40.3.432); [Burnkrant & Howard 1984](https://doi.org/10.1037/0022-3514.47.6.1218); [Ahluwalia & Burnkrant 2004](https://doi.org/10.1086/383421); BIT 2013.

## Linguistica della persuasione: repliche e precisazioni

### EV-014 · Nome nell'oggetto email: funziona, ma il saluto esplicito può infastidire
- **Regola.** Inserisci il nome del destinatario nell'oggetto per liste che ti conoscono (clienti, iscritti recenti); non usarlo come "Ciao [Nome]," formale in email a freddo o da mittenti poco familiari. Preferisci la personalizzazione implicita (prodotto visto, città, ruolo) che non dichiara "so chi sei".
- **Perché funziona.** PE-009 riporta Sahni, Wheeler & Chintagunta 2018 (aperture da 9,05% a 10,80%, lead da 0,39% a 0,51%, disiscrizioni da 1,2% a 1,0%). Il quadro va completato con Wattal, Telang, Mukhopadhyay & Boatwright 2012: su oltre 10 milioni di email pubblicitarie inviate a più di 600.000 clienti, la personalizzazione basata sui prodotti (senza dire di usare dati) ha risposta positiva, il saluto personalizzato col nome ha risposta negativa, attenuata quando il cliente conosce bene l'azienda.
- **Come si scrive.** 1) Lista calda: nome nell'oggetto, una volta, all'inizio o alla fine. 2) Lista fredda: personalizza sul contenuto ("Il preventivo per la tua cucina a Bologna"), non sul nome. 3) Controlla la qualità del campo nome (maiuscole, nomi vuoti).
- **Template.** `esempio nostro` Caldo: "[Nome], il tuo accesso scade domani" · "Ecco il piano che hai chiesto, [Nome]". Freddo: "Il [prodotto] che hai guardato è tornato" · "3 idee per [settore] a [città]".
- **Esempi reali.** Mailchimp (circa 24 miliardi di email): nome e cognome insieme nell'oggetto hanno l'effetto positivo più alto; il nome ha effetto negativo sulle aperture nel settore legale. [Mailchimp 2013 via Wayback](https://web.archive.org/web/20170103062830/http://blog.mailchimp.com/subject-line-data-choose-your-words-wisely/) (verificato).
- **In italiano.** "Gentile Mario Rossi" nell'oggetto suona da comunicazione amministrativa; "Mario," seguito dal beneficio è più naturale. In B2B formale il nome con il "lei" nel corpo resta accettabile.
- **Evidenza.** FORTE (Sahni: esperimenti randomizzati con milioni di destinatari in tre aziende) + FORTE/correlazionale (Wattal: modello bayesiano su dati osservazionali di un merchant) + PRACTITIONER (Mailchimp). Limiti: Wattal non è un esperimento; Sahni misura soprattutto aperture e lead.
- **Errori comuni.** "Ciao MARIO" con il campo in maiuscolo; nome inserito anche nell'oggetto di un sollecito di pagamento.
- **Collegamenti.** PE-009, PE-013, EV-007, EV-016, RE.
- **Fonti.** [Sahni et al. 2018](https://doi.org/10.1287/mksc.2017.1066); [Wattal et al. 2012, Information Systems Research](https://doi.org/10.1287/isre.1110.0384) (abstract verificato); Mailchimp 2013.

### EV-015 · Parole difficili fanno sembrare meno intelligenti, nomi facili sembrano migliori
- **Regola.** Scrivi con il lessico più semplice che regge il contenuto: niente sinonimi lunghi "per sembrare esperti". Dai a prodotti, piani e funzioni nomi facili da pronunciare.
- **Perché funziona.** Oppenheimer 2006: aumentare la complessità lessicale di un testo abbassa l'intelligenza attribuita all'autore, indipendentemente dalla qualità del testo; l'effetto passa dalla fluency; anche un font difficile produce lo stesso giudizio negativo. Alter & Oppenheimer 2006: titoli azionari con nomi facili da pronunciare rendono più di quelli con nomi difficili nel breve periodo (in uno studio, 1.000 $ investiti rendono 112 $ in più dopo un giorno di contrattazione). Vedi fluency in FD e CP-065.
- **Come si scrive.** Passa il testo e sostituisci ogni parola lunga con l'equivalente corto ("utilizzare" → "usare", "effettuare" → "fare"); leggi ad alta voce i nomi di prodotto: se esiti, cambiali.
- **Template.** `esempio nostro` Nome di piano: "Base / Pro / Studio" invece di "Essential Plus Advanced". Frase: "Usi [prodotto] per [azione]" invece di "Mediante l'utilizzo di [prodotto] è possibile effettuare [azione]".
- **Esempi reali.** Esperimenti 1-3 di Oppenheimer: versioni "complicate" degli stessi saggi giudicate scritte da autori meno intelligenti. [DOI](https://doi.org/10.1002/acp.1178) (abstract verificato).
- **In italiano.** Il burocratese è la versione italiana della "erudite vernacular": "procedere a", "in data odierna", "provvedere all'invio". Su una landing pesa doppio perché il pubblico lo associa alla pubblica amministrazione.
- **Evidenza.** FORTE (esperimenti di laboratorio, effetto noto e coerente con la letteratura sulla fluency) per i giudizi; PRACTITIONER-trasferibile per la conversione (nessun test di landing). Alter & Oppenheimer: laboratorio + due analisi di dati reali di borsa. Limite: Oppenheimer usa studenti e giudizi di intelligenza, non acquisti.
- **Errori comuni.** Credere che un registro "alto" comunichi competenza; nominare il piano con un acronimo interno.
- **Collegamenti.** CP-065, FD (fluency), EV-008, VO, IT.
- **Fonti.** Oppenheimer (2006), *Consequences of erudite vernacular utilized irrespective of necessity*, Applied Cognitive Psychology (pubblicato online nel 2005, spesso citato come 2006); [Alter & Oppenheimer (2006), PNAS](https://doi.org/10.1073/pnas.0601071103) (abstract verificato).

### EV-016 · Livello di lettura delle email: 3ª elementare, 50-125 parole, 1-3 domande
- **Regola.** Email uno-a-uno e follow-up commerciali: livello di lettura molto basso (frasi corte, parole corte), 50-125 parole, oggetto di 3-4 parole, 1-3 domande nel corpo, tono leggermente caldo.
- **Perché funziona.** Boomerang ha analizzato le email dei suoi utenti, che in un anno avevano chiesto un promemoria di risposta per oltre 40 milioni di messaggi. Le email a livello 3ª elementare hanno avuto il 36% di risposte in più di quelle a livello universitario e il 17% in più di quelle a livello liceo; 50-125 parole hanno superato il 50% di risposta; oggetti di 3-4 parole hanno ricevuto più risposte; 1-3 domande danno il 50% di probabilità di risposta in più rispetto a nessuna domanda, mentre 3 domande battono 8 o più del 20%; un tono leggermente positivo o negativo rende il 10-15% in più del neutro.
- **Come si scrive.** Prima riga: perché scrivi. Seconda: cosa chiedi, con una domanda. Chiudi con una domanda chiusa ("Va bene giovedì alle 10?"). Controlla con un calcolatore Flesch (in italiano Gulpease, vedi IT).
- **Template.** `esempio nostro` Oggetto "Domanda su [tema]" · Corpo: "Ciao [Nome], ho visto [fatto specifico]. Ti farebbe comodo [beneficio] entro [data]? Se sì, ti mando [cosa] domani. Va bene?"
- **Esempi reali.** Boomerang, *7 Tips for Getting More Responses to Your Emails (With Data!)*, 2016. [blog.boomerangapp.com](https://blog.boomerangapp.com/2016/02/7-tips-for-getting-more-responses-to-your-emails-with-data/) (verificato).
- **In italiano.** Gli indici anglosassoni non si applicano all'italiano: usa l'indice Gulpease (vedi IT, VO). Frasi italiane sotto le 15-20 parole per mantenere un livello comparabile.
- **Evidenza.** PRACTITIONER. Grande dataset ma correlazionale (EV-001), email personali e non campagne, metrica "risposta". Non generalizzare alle newsletter.
- **Errori comuni.** Email commerciali di 400 parole con tre paragrafi di presentazione aziendale prima della richiesta.
- **Collegamenti.** CP-065, EV-008, EV-011, RS, `lead-form` (follow-up).
- **Fonti.** Boomerang 2016.

### EV-017 · Nomi di identità ("essere un X"): effetto vero, replicabilità contesa
- **Regola.** Nelle richieste a bassa posta, prova la formulazione con un sostantivo di identità ("Diventa un sostenitore", "Sii tra i fondatori", "Non essere un furbetto") contro il verbo ("Sostieni", "Partecipa", "Non imbrogliare"). Trattala come ipotesi da testare, non come leva sicura.
- **Perché funziona.** CP-058 riporta Bryan et al. 2011 (voto) e Bryan, Master & Walton 2014 (bambini "helper"), e la replica fallita di Gerber et al. 2016. Precisazioni nuove: Gerber et al. trovano anche che entrambe le formulazioni rendono meno di un messaggio di mobilitazione più breve; Bryan, Yeager & O'Brien (2019, PNAS) rispondono che la libertà di scelta di chi replica ("replicator degrees of freedom") può produrre falsi negativi in quel dibattito. Sull'onestà, Bryan, Adams & Monin 2013: "Please don't be a cheater" elimina l'imbroglio osservato con "Please don't cheat" in 3 esperimenti; replica registrata in Giappone (Guo et al. 2020, 768 partecipanti) riuscita.
- **Come si scrive.** Usa il sostantivo quando l'identità è desiderabile per il lettore (sostenitore, membro, fondatore, cliente fedele) e non suona forzato; per scoraggiare un comportamento usa il sostantivo negativo con parsimonia.
- **Template.** `esempio nostro` "Diventa uno dei 100 membri fondatori" · "Sei un [identità]? Questa pagina è per te" · "Entra nel club dei [identità]" · Dissuasione: "Non essere quello che [comportamento]".
- **Esempi reali.** Bryan et al. 2013: istruzioni "cheater" vs "cheating" in contesto faccia a faccia e online privato. [DOI](https://doi.org/10.1037/a0030655) (abstract verificato). Guo et al. 2020, F1000Research. [DOI](https://doi.org/10.12688/f1000research.25573.2) (abstract verificato).
- **In italiano.** Molti sostantivi d'agente suonano innaturali ("diventa un votante", "sii un aiutante"); preferisci quelli d'uso ("socio", "sostenitore", "fondatore", "membro"). "Furbetto" è il sostantivo negativo più naturale.
- **Evidenza.** FORTE ma conteso: esperimenti preregistrati e repliche in entrambe le direzioni; nessun test pubblico su landing commerciali.
- **Errori comuni.** Forzare il sostantivo ovunque ("Sii un acquirente"); credere che valga più di un messaggio semplice e diretto.
- **Collegamenti.** CP-058, SP (identità), AT, EV-019, `primary-button`, `lead-form`.
- **Fonti.** [Gerber et al. 2016](https://doi.org/10.1073/pnas.1513727113); [Bryan, Yeager & O'Brien 2019](https://doi.org/10.1073/pnas.1910951116); Bryan, Adams & Monin 2013; Guo et al. 2020.

### EV-018 · "Perché": la ragione placebo non regge quando la richiesta costa
- **Regola.** Ogni richiesta che costa al lettore (dati, denaro, tempo) va accompagnata da una ragione vera e specifica. Il "perché" vuoto funziona solo per richieste minime e automatiche.
- **Perché funziona.** CP-054 riporta Langer, Blank & Chanowitz 1978 (fotocopiatrice: 94% con ragione reale, 93% con ragione placebo, 60% senza, per 5 pagine; con 20 pagine serve una ragione vera; numeri riportati da [Wikipedia, Automaticity](https://en.wikipedia.org/wiki/Automaticity)). Folkes 1985 (JPSP), con lo stesso paradigma in 4 studi, non replica i risultati di Langer: una ragione "controllabile" ("perché non voglio aspettare") ottiene meno adesione di una "incontrollabile" ("perché mi sento male"), segno di elaborazione cognitiva e non di automatismo.
- **Come si scrive.** Struttura: richiesta + "perché" + ragione che riguarda il lettore o un vincolo esterno credibile. Evita ragioni che mostrano solo il tuo interesse.
- **Template.** `esempio nostro` "Ti chiediamo il numero di telefono perché la consegna richiede un appuntamento con il corriere" · "Chiediamo la carta per evitare account doppi: nessun addebito per 14 giorni" · "Chiudiamo le iscrizioni il [data] perché seguiamo massimo [n] persone".
- **Esempi reali.** Folkes (1985), *Mindlessness or mindfulness: A partial replication and extension of Langer, Blank, and Chanowitz*, JPSP 48(3). [DOI](https://doi.org/10.1037/0022-3514.48.3.600) (abstract verificato).
- **In italiano.** "Perché" e "così" ("così ti chiamiamo solo per la consegna") suonano più naturali di "al fine di"; la ragione deve essere breve, una subordinata sola.
- **Evidenza.** FORTE per l'effetto della ragione reale su richieste che costano; MITO l'idea che "because" sia una parola magica che funziona anche vuota in qualunque contesto (vedi EV-035).
- **Errori comuni.** "Inserisci il telefono perché è necessario"; "Iscriviti perché è il momento giusto".
- **Collegamenti.** CP-054, CP-056, FC (form), CTA-010, EV-035, `lead-form`.
- **Fonti.** Langer et al. 1978 (via CP-054); Folkes 1985.

### EV-019 · Concretezza: aiuta nel servizio, l'effetto "più vero" non replica
- **Regola.** Scrivi in concreto (oggetti, numeri, azioni visibili, nomi) per far sentire ascoltato il cliente nelle risposte, FAQ e pagine di supporto; non aspettarti che la concretezza da sola renda un'affermazione più credibile.
- **Perché funziona.** CP-062 riporta Packard & Berger 2021 (operatori che parlano in concreto → più soddisfazione e acquisti, perché il cliente si sente ascoltato). Sul lato "verità": Hansen & Wänke 2010 trovano che le stesse affermazioni scritte in linguaggio concreto sono giudicate più probabilmente vere, attraverso la maggiore vividezza. La replica preregistrata ad alta potenza di Henderson, Vallée-Tourangeau & Simons 2019 (n = 246 in presenza, n = 220 online) trova effetti molto più piccoli (dz = 0,08 e 0,11, intervalli che includono lo zero): risultati "inconsistent with that of the original study".
- **Come si scrive.** Sostituisci astratti con concreti ("supporto dedicato" → "Giulia ti risponde entro 2 ore"; "soluzioni personalizzate" → "il piano parte dal tuo bilancio 2025"). Per la credibilità usa prove (PF), non stile.
- **Template.** `esempio nostro` "[Persona] ti [azione] entro [tempo]" · "Ricevi [oggetto] con [n] [elementi]" · "Il [giorno] alle [ora] [cosa succede]".
- **Esempi reali.** Henderson et al. (2019), *The Effect of Concrete Wording on Truth Judgements: A Preregistered Replication and Extension of Hansen & Wänke (2010)*, Collabra: Psychology. [DOI](https://doi.org/10.1525/collabra.192) (abstract verificato).
- **In italiano.** Il copy italiano tende all'astratto ("eccellenza", "qualità", "professionalità"): sono le parole meno concrete possibili e non dicono niente.
- **Evidenza.** FORTE per il servizio clienti (Packard & Berger, campo + esperimenti); FORTE la mancata replica sul giudizio di verità.
- **Errori comuni.** Usare la concretezza come trucco retorico al posto della prova ("Garantiamo risultati tangibili").
- **Collegamenti.** CP-062, CP-080, PF, BN, EV-020.
- **Fonti.** [Hansen & Wänke 2010](https://doi.org/10.1177/0146167210386238); Henderson et al. 2019; [Packard & Berger 2021](https://doi.org/10.1093/jcr/ucaa038).

### EV-020 · Numeri precisi: ancore più forti, con un limite di mercato
- **Regola.** Per prezzi negoziabili o preventivi, presenta cifre precise ("4.870 €") invece che tonde ("5.000 €"): vengono percepite più piccole e ancorano le controproposte più vicino. Eccezione: se la domanda supera l'offerta (lista d'attesa, aste al rialzo), il prezzo tondo può far salire le offerte.
- **Perché funziona.** Thomas, Simon & Kadiyali 2010: i compratori sottostimano la grandezza dei prezzi precisi (395.425 $ giudicato minore di 395.000 $); su un campione nazionale di proprietari di casa, disponibilità a pagare più alta con prezzi precisi (364.578 $) che tondi (365.000 $). Leib et al. 2020: in un mercato del venditore (esperimento preregistrato n = 1.809 + 8.278 compravendite ad Amsterdam 2017) i prezzi tondi portano controproposte più alte; aumentare la tondezza di una cifra decimale si associa a +0,6% del prezzo di vendita, 2.099 € in media.
- **Come si scrive.** Mercato del compratore: cifra precisa e motivata ("4.870 €: 38 ore a 120 € + licenze"). Mercato del venditore: cifra tonda, nessuno sconto implicito.
- **Template.** `esempio nostro` "Investimento: [cifra precisa] € ([composizione])" · "Da [cifra precisa] €/mese" · Asta/lista: "Base [cifra tonda] €".
- **Esempi reali.** [Thomas, Simon & Kadiyali 2010, Marketing Science](https://doi.org/10.1287/mksc.1090.0512) (abstract verificato); [Leib, Köbis, Francke, Shalvi & Roskes 2020, Management Science](https://doi.org/10.1287/mnsc.2019.3570) (abstract verificato).
- **In italiano.** Prezzo con punto per le migliaia e simbolo dopo la cifra ("4.870 €"); evita i decimali ",00" su cifre alte, che aggiungono lunghezza senza precisione.
- **Evidenza.** FORTE (esperimenti + dati di mercato immobiliare). Limite: contesto di negoziazione e prezzi alti; per prezzi di listino al dettaglio vedi PR (charm pricing).
- **Errori comuni.** Cifre precise senza spiegazione in un servizio premium, dove possono sembrare calcoli al ribasso.
- **Collegamenti.** PR (anchoring, price format), PT, OF, EV-009, `pricing-tiers`.
- **Fonti.** Thomas et al. 2010; Leib et al. 2020.

## Framing, norme, consenso, scarsità in parole

### EV-021 · Gain vs loss: nessun vincitore generale, decide il contesto
- **Regola.** Non scegliere il frame di perdita ("Smetti di perdere…") per principio: scrivi entrambe le versioni del beneficio principale e testale. Nelle azioni di prevenzione (mantenere, proteggere, abituarsi) parti dal guadagno; quando la perdita è concreta, vicina e riguarda terzi, il frame di perdita può vincere.
- **Perché funziona.** La meta-analisi di O'Keefe & Jensen 2006 (165 effetti, N = 50.780) trova che i messaggi di perdita "are not generally more persuasive" di quelli di guadagno: per la prevenzione il guadagno è leggermente meglio, per la diagnosi precoce non c'è differenza; conta poco se il guadagno è formulato come ottenere il bene o evitare il male. FD riporta già O'Keefe & Jensen 2007 (r = 0,03 per la prevenzione) e Gallagher & Updegraff 2012. Nel campo, invece, BIT (EV-005) trova perdita > guadagno e la lettera fiscale HMRC (EV-022) trova guadagno = perdita: il risultato dipende dal caso.
- **Come si scrive.** Coppia di varianti che differiscono solo nel frame, stessa lunghezza, stessa cifra: "Risparmi 240 € l'anno" vs "Perdi 240 € l'anno". La perdita deve essere specifica e credibile, non catastrofica.
- **Template.** `esempio nostro` Guadagno: "Con [prodotto] [ottieni/risparmi] [cifra] ogni [periodo]" · Perdita: "Senza [prodotto] [perdi/spendi] [cifra] ogni [periodo]" · Perdita per terzi: "Ogni [periodo] [n persone] [conseguenza] perché [mancanza]".
- **Esempi reali.** HMRC: "Paying tax means we all gain from vital public services like the NHS, roads, and schools" e "Not paying tax means we all lose out…": stesso effetto (+1,6% ciascuno). [Hallsworth et al., NBER w20007](https://www.nber.org/system/files/working_papers/w20007/w20007.pdf) (testo verificato).
- **In italiano.** "Perdi" e "stai perdendo" suonano aggressivi in B2B; "lasci sul tavolo", "ti costa" sono perdite più accettabili.
- **Evidenza.** FORTE. O'Keefe & Jensen (2006), Communication Yearbook 30: 165 effetti, N = 50.780 (abstract letto via OCR della scansione PDF dell'autore). [DOI](https://doi.org/10.1207/s15567419cy3001_1); [PDF autore](http://www.dokeefe.net/pub/OKeefeJensen06CY.pdf) (verificato). Limite: messaggi di salute; per acquisti il segno resta da testare.
- **Errori comuni.** "Il frame di perdita è 2 volte più forte" citato da Kahneman e Tversky (riguarda la valutazione di esiti, non la persuasione dei messaggi).
- **Collegamenti.** CP-083, FD (prospect theory, framing), EV-005, EV-022, EV-026.
- **Fonti.** O'Keefe & Jensen 2006, 2007; Hallsworth et al. 2014/2017; BIT 2013.

### EV-022 · Norma descrittiva in parole: "9 su 10" e "sei tra i pochi che…"
- **Regola.** Quando chiedi un'azione che la maggioranza compie già, dillo con una proporzione concreta e un gruppo vicino al lettore ("9 clienti su 10 di [città/settore] rinnovano entro il 15"); per i ritardatari aggiungi la frase di minoranza ("Sei tra i pochi che non hanno ancora…"). Se il comportamento è minoritario, non usare la norma descrittiva.
- **Perché funziona.** Hallsworth, List, Metcalfe & Vlaev: lettere di sollecito HMRC, primo esperimento su 101.471 contribuenti. "Nine out of ten people pay their tax on time" +1,3%; "Nine out of ten people in the UK pay their tax on time" +2,1%; con la frase "You are currently in the very small minority of people who have not paid us yet" +5,1% (£2,367 milioni in più in 23 giorni). Il secondo esperimento (119.527 contribuenti) replica l'effetto della norma di minoranza e trova le norme descrittive più forti di quelle ingiuntive. SP-004 riporta Goldstein et al. 2008 (asciugamani, norma "in questa stanza"), SP-005 la replica di Bohner & Schlüter che non ritrova l'effetto.
- **Come si scrive.** Struttura: [proporzione reale] + [gruppo il più vicino possibile] + [azione] + (per i ritardatari) [posizione di minoranza del lettore]. Usa i numeri veri della tua base clienti.
- **Template.** `esempio nostro` "[N] [clienti] su 10 [azione] entro [tempo]" · "[N] [clienti] su 10 a [città/settore] [azione]. Tu sei tra i pochi che non l'hanno ancora fatto" · "La maggior parte degli studi come il tuo [azione]".
- **Esempi reali.** Testi verbatim delle lettere nel working paper. [NBER w20007](https://www.nber.org/system/files/working_papers/w20007/w20007.pdf) (verificato); versione pubblicata [Journal of Public Economics (2017)](https://doi.org/10.1016/j.jpubeco.2017.02.003).
- **In italiano.** "9 su 10" è naturale e breve; "la stragrande maggioranza" è vago e meno credibile. La frase di minoranza in italiano può suonare accusatoria: in contesti commerciali ammorbidisci ("Ti manca solo questo passo").
- **Evidenza.** FORTE (due esperimenti naturali di campo, >200.000 persone, metrica finale: pagamento). Limite: contesto fiscale con obbligo; in vendita la norma va usata solo se vera.
- **Errori comuni.** Norma descrittiva su un comportamento raro ("Molti non si proteggono…") che normalizza il comportamento sbagliato: è il boomerang di Schultz et al. 2007 (EV-023).
- **Collegamenti.** SP-004, SP-005, SP (norme), EV-005, EV-023, `testimonial-card`, `lead-form`.
- **Fonti.** Hallsworth et al. 2014 (NBER) / 2017 (JPubE).

### EV-023 · Norma media + approvazione: evita il boomerang
- **Regola.** Se mostri al lettore "la media degli altri", aggiungi sempre un segnale di approvazione per chi fa meglio della media (una faccina, "Ottimo", "Sei tra i migliori"): senza, chi sta già sopra la media peggiora.
- **Perché funziona.** Schultz, Nolan, Cialdini, Goldstein & Griskevicius 2007: nel campo, il messaggio descrittivo con il consumo medio del vicinato ha prodotto risparmio nelle famiglie che consumavano molto e un effetto boomerang (aumento dei consumi) in quelle che consumavano poco; aggiungere il messaggio ingiuntivo di approvazione ha eliminato il boomerang.
- **Come si scrive.** Dashboard, report, email di "progresso": confronto con la media + valutazione esplicita per sopra e sotto la media.
- **Template.** `esempio nostro` Sopra la media: "Hai risposto a 42 richieste, la media è 30. Ottimo lavoro: sei nel 20% migliore" · Sotto: "Hai risposto a 18 richieste, la media è 30. Ecco 2 modi per recuperare".
- **Esempi reali.** Schultz et al. (2007), *The constructive, destructive, and reconstructive power of social norms*, Psychological Science. [DOI](https://doi.org/10.1111/j.1467-9280.2007.01917.x) (abstract verificato).
- **In italiano.** "Ottimo lavoro" e "bravo/a" sono naturali in B2C; in B2B usa "sopra la media del tuo settore".
- **Evidenza.** FORTE (esperimento di campo molto citato; ripreso dagli autori nel 2018, Perspectives on Psychological Science, [DOI](https://doi.org/10.1177/1745691617693325)). Limite: consumi energetici; trasferimento a SaaS e retention per analogia.
- **Errori comuni.** Email "Il tuo account è usato meno della media" mandata anche a chi lo usa più della media.
- **Collegamenti.** SP-004, EV-022, RE (retention), `testimonial-card`.
- **Fonti.** Schultz et al. 2007; Schultz et al. 2018.

### EV-024 · Consensi e opt-in: la cornice della frase pesa più del default
- **Regola.** Nelle caselle di consenso (newsletter, aggiornamenti, comunicazioni) formula l'opzione in positivo ("Inviami gli aggiornamenti") con la risposta desiderata nella posizione più facile; evita le doppie negazioni ("Non inviarmi…") che confondono. Il default preselezionato da solo può non bastare.
- **Perché funziona.** Johnson, Bellman & Lohse 2002 (Marketing Letters) mostravano che la combinazione di frase e default cambia drasticamente il consenso; Bellman, Johnson & Lohse 2001 (Communications of the ACM): "Using the right combination of question framing and default answer, an online organization can almost guarantee it will get the consent of nearly every visitor". La replica ad alta potenza di Chandrashekar et al. 2023 (N = 1.920) non ritrova l'effetto default di Johnson et al. 2002 ma trova un effetto di frame enorme: consenso 91,7% con "Notify me about more health surveys" contro 28,9% con la versione negativa "Do NOT notify me…" (OR = 15,61). Il default sulla donazione di organi (Johnson & Goldstein 2003) invece replica: 73,5% con opt-out contro 62,5% con opt-in.
- **Come si scrive.** Etichetta della checkbox = azione positiva in prima persona; testo ≤ 12 parole; una sola idea per casella.
- **Template.** `esempio nostro` "Sì, inviami i nuovi articoli (1 email a settimana)" · "Avvisami quando torna disponibile" · "Voglio ricevere le offerte riservate agli iscritti". Da evitare: "Non desidero non ricevere comunicazioni".
- **Esempi reali.** Chandrashekar et al. (2023), *Defaults versus framing*, Meta-Psychology. [DOI](https://doi.org/10.15626/mp.2022.3108) (testo completo verificato).
- **In italiano.** La doppia negazione è più comune nei moduli italiani ("Non acconsento a non…"); la forma positiva in prima persona è anche più leggibile.
- **Evidenza.** FORTE (replica preregistrata ad alta potenza). Limite: scenari ipotetici online (MTurk); l'effetto frame è enorme anche perché la versione negativa inverte il significato del "sì". La tipologia "trick wording" è un dark pattern (DP).
- **Errori comuni.** Copiare la checkbox preselezionata pensando che basti; confondere chi legge con "deseleziona per non ricevere".
- **Collegamenti.** DP (trick question, preselection), DP-003, DP-004, FC, CT, `lead-form`, `popup`.
- **Fonti.** [Bellman, Johnson & Lohse 2001](https://doi.org/10.1145/359205.359241) (abstract verificato); [Johnson, Bellman & Lohse 2002](https://doi.org/10.1023/a:1015044207315) (metadati verificati); Chandrashekar et al. 2023.

### EV-025 · Parole di pressione: cosa funziona davvero nei test sui dark pattern
- **Regola.** Nei rifiuti e nelle conferme, il wording che pesa è quello che crea confusione o attrito (domanda trabocchetto, informazione nascosta); la vergogna esplicita (confirmshaming) ha effetto modesto e il "devi agire ora" generico non sposta l'acquisto di un servizio costoso. Tag `DP`.
- **Perché funziona.** DP-003, DP-004 e DP-026 riportano Luguri & Strahilevitz 2021: confirmshaming 19,6% vs 14,8% del controllo; scarsità generica 14,3% (non significativa); trick question dal 19,2% al 33,4%. L'abstract aggiunge che le strategie con "loaded language" o effetto bandwagon "worked moderately well", mentre messaggi "must act now" non hanno reso i consumatori più propensi ad acquistare un servizio costoso, e che con i dark pattern il prezzo del servizio è diventato irrilevante.
- **Come si scrive.** Se vuoi un rifiuto meno frequente senza confirmshaming, rendi il "no" neutro ma più lungo da leggere e il "sì" chiaro e specifico ("Sì, attiva la protezione a 8,99 €/mese" / "No, continua senza protezione").
- **Template.** `esempio nostro` `DP` Confirmshaming: "No grazie, preferisco pagare di più" · Neutro: "No, continua senza [beneficio]" · Bandwagon: "La scelta di [N] clienti su 10".
- **Esempi reali.** Luguri & Strahilevitz (2021), *Shining a Light on Dark Patterns*, Journal of Legal Analysis 13(1). [DOI](https://doi.org/10.1093/jla/laaa006) (abstract verificato).
- **In italiano.** "No grazie, non mi interessa risparmiare" è il confirmshaming tipico tradotto: in italiano suona sarcastico e molti lo leggono come una presa in giro del brand.
- **Evidenza.** FORTE (esperimenti su campioni rappresentativi USA). Limite: un solo servizio ipotetico (protezione dati), adesioni dichiarate in uno scenario.
- **Errori comuni.** Puntare su "Ultima occasione!" generico per un servizio caro: nel test non ha mosso nulla.
- **Collegamenti.** DP-003, DP-004, DP-011, DP-026, US, PO, `popup`, `countdown`.
- **Fonti.** Luguri & Strahilevitz 2021.

### EV-026 · Urgenza e scarsità in parole: quantità batte tempo, e serve una scadenza reale
- **Regola.** Se esiste un limite vero, preferisci la formulazione di quantità ("Ultimi 12 posti", "Restano 4 pezzi") a quella di tempo generico ("Offerta limitata"); quando usi il tempo, scrivi la data e l'ora ("Chiude domenica 23 alle 23:59"), mai "solo per poco".
- **Perché funziona.** SC-007 riporta Aggarwal, Jun & Huh 2011 (2 studi: messaggi di quantità limitata più efficaci di quelli di tempo limitato sull'intenzione d'acquisto, soprattutto per brand simbolici, mediazione via competizione tra consumatori). Mailchimp (circa 24 miliardi di email) trova "urgent" e "important" nell'oggetto associati ad aperture molto superiori alla norma della lista, mentre i promemoria e le formule tipo "ultima possibilità" su cose già mandate rendono peggio. Luguri & Strahilevitz: la scarsità generica non è significativa (EV-025).
- **Come si scrive.** Quantità: numero reale + unità + cosa succede dopo. Tempo: giorno + data + ora + cosa cambia dopo la scadenza (prezzo, bonus, chiusura).
- **Template.** `esempio nostro` "Restano [N] posti su [Totale] per [coorte/data]" · "Il prezzo passa da [A] € a [B] € [giorno] [data] alle [ora]" · Oggetto: "Importante: [cosa] entro [giorno]" · `DP` "Solo oggi!" senza data.
- **Esempi reali.** Mailchimp 2013: "People respond to a sense of urgency or importance… Words like 'urgent' and 'important' resulted in open rates that were much higher than normal"; i destinatari "really don't like being told they're missing their last chance to get something they've already been emailed about". [Wayback](https://web.archive.org/web/20170103062830/http://blog.mailchimp.com/subject-line-data-choose-your-words-wisely/) (verificato).
- **In italiano.** "Ultimi posti" e "chiusura iscrizioni" sono formule naturali; "affrettati" e "corri" suonano da televendita.
- **Evidenza.** PRACTITIONER (Mailchimp, correlazionale) + FORTE (Aggarwal et al., intenzione d'acquisto in laboratorio; Luguri, nessun effetto della scarsità generica). Cause legali negli USA contro oggetti email "today only!" su promozioni che proseguivano (riportato da [Jacquard 2025](https://www.jacquard.com/resources/false-urgency-isnt-just-bad-marketing-its-a-legal-risk/), verificato).
- **Errori comuni.** "Offerta limitata" su un prezzo che resta uguale da mesi; reinvii con "ULTIMA POSSIBILITÀ" a chi ha già ignorato tre email.
- **Collegamenti.** SC-007, SC-012, SC-019, DP-011, US, OF, `countdown`, `limited-offer`.
- **Fonti.** Aggarwal et al. 2011 (via SC-007); Mailchimp 2013; Luguri & Strahilevitz 2021; Jacquard 2025.

## Lunghezza, numero di argomenti, emozioni nel testo

### EV-027 · Tre argomenti, non quattro, quando il lettore sa che lo stai convincendo
- **Regola.** In un blocco di benefici sotto la headline, nel sub o nel paragrafo di un annuncio, metti tre affermazioni positive, non quattro o più. Se ne hai di più, spostale in una lista separata e introdotta (specifiche, FAQ) o trasformale in prove.
- **Perché funziona.** Shu & Carlson 2014: quando il consumatore sa che la fonte ha un motivo persuasivo, l'impressione migliora fino alla terza affermazione e peggiora alla quarta, perché la persuasion knowledge rende scettici verso tutte le affermazioni ("charm of three"); l'effetto non c'è con fonti senza motivo persuasivo; il carico cognitivo e la presentazione sequenziale ne modulano il meccanismo. È il contrappeso alla tentazione di elencare tutto.
- **Come si scrive.** Scegli i tre benefici più distintivi (POSITIONING), uno per riga, ordine dal più forte. Prove e dettagli vanno dopo, non come quarto beneficio.
- **Template.** `esempio nostro` "[Beneficio 1]. [Beneficio 2]. [Beneficio 3]." · Bullet hero: "✓ [risultato misurabile] ✓ [riduzione di sforzo] ✓ [riduzione di rischio]".
- **Esempi reali.** Shu & Carlson (2014), *When Three Charms but Four Alarms*, Journal of Marketing. [DOI](https://doi.org/10.1509/jm.11.0504) (abstract verificato).
- **In italiano.** Tre frasi brevi con punto fermo reggono bene; evita la cadenza a tre aggettivi ("semplice, veloce, sicuro") che suona da slogan generico.
- **Evidenza.** FORTE (4 esperimenti, JM). Limite: impressioni e atteggiamenti, non acquisti; il numero ottimale vale per affermazioni dello stesso tipo in uno stesso messaggio, non per una pagina intera.
- **Errori comuni.** Hero con 6 bullet di benefici; il "sette motivi per sceglierci" sopra la piega.
- **Collegamenti.** BN (bullet), CP-064, ATF, `hero`, `benefit-strip`.
- **Fonti.** Shu & Carlson 2014.

### EV-028 · Pagina lunga vs corta: i test vanno in entrambe le direzioni
- **Regola.** La lunghezza giusta è quella che risponde alle obiezioni del visitatore per quel livello di rischio: testa la versione lunga (sales letter) contro la corta, e anche la "corta più efficace" contro sé stessa con contenuto aggiunto in fondo. Non c'è una lunghezza vincente in astratto.
- **Perché funziona.** CP-066 riporta Crazy Egg (pagina lunga +30%) e Unbounce 2020 (e-commerce sotto 300 parole, correlazione). Highrise (37signals, 2011) aggiunge una sequenza istruttiva su uno stesso sito: la "long form sales letter" ha dato +37,5% di iscrizioni nette sull'originale (oltre 42.000 visitatori); poi una "Person Page" molto più corta, con foto grande di un cliente e citazione, ha dato +47% di iscrizioni a pagamento rispetto alla long form; aggiungere più informazioni in fondo alla Person Page ha prodotto un risultato "over 22% worse than the original design".
- **Come si scrive.** 1) Elenca le obiezioni reali (OB, RS). 2) Versione corta: promessa + prova + CTA. 3) Versione lunga: promessa + ogni obiezione con la sua risposta + prova + CTA ripetute. 4) Testa. 5) Non "aggiungere un po'" alla vincente senza testare.
- **Template.** `esempio nostro` Corta: headline → 1 citazione cliente con foto → 3 benefici → CTA. Lunga: headline → lead → problema → meccanismo → 5-8 obiezioni risposte → prove → garanzia → CTA ×3 → P.S.
- **Esempi reali.** 37signals, *Behind the scenes: Highrise marketing site A/B testing* parte 1 e parte 3. [Parte 1](https://signalvnoise.com/posts/2977-behind-the-scenes-highrise-marketing-site-ab-testing-part-1), [Parte 3](https://signalvnoise.com/posts/2991-behind-the-scenes-ab-testing-part-3-final) (verificati).
- **In italiano.** Le sales letter lunghe tradotte dall'inglese suonano spesso da "marketing americano"; nella versione lunga italiana tieni paragrafi corti e intertitoli informativi.
- **Evidenza.** PRACTITIONER. Test singoli dello stesso team; n dichiarato solo per il primo; lo stesso autore avverte "What works for us may not work for you". Le differenze mescolano lunghezza, foto e copy.
- **Errori comuni.** Concludere "le pagine corte vincono" dal secondo test senza vedere che il terzo ha peggiorato aggiungendo contenuto non richiesto.
- **Collegamenti.** CP-066, CP-065, OB, EV-001, EV-029, `testimonial-card`, `featured-testimonial`.
- **Fonti.** 37signals 2011; Conversion Rate Experts (via CP-066).

### EV-029 · Emozioni nel copy di landing: dipende dal settore (dati Unbounce)
- **Regola.** Calibra l'emozione del testo sul settore: nel legale e nella consulenza punta su professionalità e risultati positivi invece che su paura e rabbia; nella cybersecurity il linguaggio della minaccia può aiutare; nell'e-commerce gioia e attesa; nel SaaS la maggior parte delle emozioni non pesa, contano facilità e brevità.
- **Perché funziona.** Unbounce Conversion Benchmark Report 2020 (analisi ML di 34.000 landing, 186 milioni di visite, 19 milioni di conversioni, già in CP-064, CP-065). Dettagli per settore: legale, "some evidence that using negative emotions could correlate with lower conversion rates", e livello di lettura universitario non penalizzante ma conversioni in calo con l'aumentare delle parole; cybersecurity, pagine "127% angrier" del baseline SaaS che "appear to convert more often"; e-commerce, gioia e attesa associate a conversioni più alte, parole di fiducia e negatività talvolta a conversioni più basse ("Insisting on trust probably doesn't work"); SaaS, "no firm evidence of a correlation between most emotions" e conversione, eccetto un po' di attesa; consulenti con il 16% di parole di paura in più del baseline senza relazione positiva con la conversione.
- **Come si scrive.** E-commerce: verbi di anticipazione ("arriva", "apri", "indossa") e garanzie concrete al posto di "fidati di noi". Legale: esito e metodo ("Ti diciamo in 48 ore se il ricorso ha senso"). Cybersecurity: minaccia specifica e reale ("Un ransomware blocca in media…") solo se documentata.
- **Template.** `esempio nostro` E-com: "Ordina oggi, lo apri giovedì" · Legale: "Valutiamo il tuo caso in [tempo], senza impegno" · Security: "[Minaccia specifica] colpisce [chi]: ecco come [prodotto] la blocca".
- **Esempi reali.** Unbounce, *Conversion Benchmark Report* 2020, sezioni Legal, SaaS, Ecommerce, Business Services. [Wayback](https://web.archive.org/web/20210104050820/https://unbounce.com/conversion-benchmark-report/) (verificato).
- **In italiano.** "Affidabilità", "fiducia", "serietà" sono le parole di fiducia più abusate in Italia: il dato e-commerce suggerisce di sostituirle con fatti (reso, tempi, garanzia).
- **Evidenza.** PRACTITIONER, correlazionale (EV-001): sentiment da modello ML proprietario, nessuna manipolazione sperimentale, effetti dichiarati con "some evidence", "appear to".
- **Errori comuni.** Applicare il "fear sells" del legale americano in TV a una landing di studio legale.
- **Collegamenti.** CP-060, CP-064, CP-065, EV-011, EV-001, `guarantee`, `hero`.
- **Fonti.** Unbounce 2020.

### EV-030 · Parole morali-emotive: +20% di diffusione per parola, ma solo dentro il gruppo
- **Regola.** Per contenuti da condividere (post, campagne di causa, newsletter di community) una o due parole morali-emotive ("ingiusto", "vergogna", "dignità", "rispetto") aumentano la diffusione tra chi condivide già i tuoi valori; non aiutano a convincere chi sta fuori dal gruppo e polarizzano.
- **Perché funziona.** Brady, Wills, Jost, Tucker & Van Bavel 2017: su 563.312 messaggi social su tre temi polarizzanti, ogni parola morale-emotiva in più aumentava la diffusione di un fattore del 20%; l'effetto era più forte dentro le reti liberali e conservatrici e più debole tra di esse. Berger & Milkman 2012 (già in EM): contenuti ad alto arousal (stupore, rabbia, ansia) più virali, tristezza meno.
- **Come si scrive.** Usa la parola morale per nominare il valore condiviso, non per attaccare chi è fuori. In landing di vendita è raramente utile; in campagne di brand con posizionamento valoriale sì.
- **Template.** `esempio nostro` "Pagare un artigiano il giusto non è un lusso" · "Nessuno dovrebbe [situazione ingiusta]: per questo [azione]" · "[Valore] vuol dire [fatto concreto]".
- **Esempi reali.** Brady et al. (2017), *Emotion shapes the diffusion of moralized content in social networks*, PNAS. [DOI](https://doi.org/10.1073/pnas.1618923114) (abstract verificato via [PMC5514704](https://pmc.ncbi.nlm.nih.gov/articles/PMC5514704/)).
- **In italiano.** Le parole morali italiane più forti ("vergogna", "schifo") sono anche le più polarizzanti; "giusto", "onesto", "rispetto" sono più sicure per un brand.
- **Evidenza.** FORTE (grande dataset Twitter, correlazionale con controlli;). Limite: diffusione (retweet), non conversione; temi politici.
- **Errori comuni.** Indignazione nel copy di un prodotto qualsiasi per "renderlo virale".
- **Collegamenti.** CP-060, EM, SP (identità di gruppo), EV-011, EV-017.
- **Fonti.** Brady et al. 2017; [Berger & Milkman 2012](https://doi.org/10.1509/jmr.10.0353) (abstract verificato).

### EV-031 · "Non lo faccio" batte "non posso" nei messaggi di autocontrollo
- **Regola.** Nei prodotti di abitudine (dieta, risparmio, fitness, produttività) suggerisci al cliente formule di rifiuto in prima persona come scelta ("Non mangio dolci dopo cena") invece di divieto ("Non posso mangiare dolci"). Vale per onboarding, email di coaching, micro-copy di app.
- **Perché funziona.** Patrick & Hagtvedt 2011: in 4 studi, il frame "I don't" (vs "I can't") aumenta la resistenza alle tentazioni e il comportamento orientato all'obiettivo, quando l'obiettivo è interno; il mediatore è il senso di potere personale (empowerment); dimostrato con scelte reali, intenzioni e uno studio longitudinale di campo.
- **Come si scrive.** Frase in prima persona, presente, con verbo d'identità o abitudine: "Io non [comportamento]", "Io [comportamento positivo] ogni [periodo]".
- **Template.** `esempio nostro` Onboarding: "Scegli la tua regola: «Io non [comportamento]»" · Email: "Ricorda la tua regola: tu non [comportamento]" · Badge: "7 giorni senza [comportamento]".
- **Esempi reali.** Patrick & Hagtvedt (2011), *"I Don't" versus "I Can't": When Empowered Refusal Motivates Goal-Directed Behavior*, Journal of Consumer Research. [DOI](https://doi.org/10.1086/663212) (abstract verificato).
- **In italiano.** "Non lo faccio" e "io non…" sono naturali; "non posso" in italiano suona anche come incapacità, il che rafforza la differenza.
- **Evidenza.** FORTE (esperimenti + campo). Limite: autocontrollo, non acquisto diretto.
- **Errori comuni.** App di dieta che notifica "Non puoi superare 1.800 calorie".
- **Collegamenti.** CP-058, EV-017, PC (post-conversione), RE (retention).
- **Fonti.** Patrick & Hagtvedt 2011.

### EV-032 · "Tu" nei post e nei messaggi di brand: aiuta, ma non per tutti
- **Regola.** Nei post social e nei messaggi brevi di brand usa la seconda persona per far scattare il riferimento a sé; con pubblici molto collettivisti (comunità, famiglia, gruppi) preferisci "noi" inclusivo o la terza persona del gruppo. Misura per piattaforma: il pronome che porta like non è quello che porta condivisioni.
- **Perché funziona.** Cruz, Leonhardt & Pezzuti 2017: un field study su post Facebook reali e due esperimenti mostrano che la presenza di pronomi di seconda persona aumenta coinvolgimento e atteggiamento verso il brand tramite self-referencing, ma solo nei consumatori a basso collettivismo. Labrecque, Swani & Stephen 2020, su 15.788 post Facebook di brand globali in 8 mesi: gli effetti dei cinque tipi di pronome su like, commenti e condivisioni cambiano tra brand edonici e utilitaristici e tra beni e servizi. Insieme a EV-010 (headline, "you" neutro) e CP-055 (servizio clienti), "tu" è contestuale.
- **Come si scrive.** Post: "Tu" + situazione concreta del lettore. Comunità: "Noi che [identità]". Evita di mescolare "tu" e "noi" nella stessa frase breve.
- **Template.** `esempio nostro` "Ti è mai capitato di [situazione]?" · "Noi che [identità] lo sappiamo: [verità]" · "[Nome cliente] ha [risultato]. E tu?".
- **Esempi reali.** Cruz et al. (2017), *Second Person Pronouns Enhance Consumer Involvement and Brand Attitude*, Journal of Interactive Marketing. [DOI](https://doi.org/10.1016/j.intmar.2017.05.001) (abstract verificato). Labrecque et al. (2020), Psychology & Marketing. [DOI](https://doi.org/10.1002/mar.21341) (abstract verificato).
- **In italiano.** Il "tu" sui social è la norma anche per brand premium; il "voi" collettivo ("Voi ci avete chiesto…") è una via intermedia naturale in italiano.
- **Evidenza.** FORTE/misto (campo + esperimenti; dati osservazionali per Labrecque). Limite: engagement, non vendite.
- **Errori comuni.** "Tu" ovunque come se fosse la parola magica (EV-035).
- **Collegamenti.** CP-055, EV-010, EV-035, SP, VO.
- **Fonti.** Cruz et al. 2017; Labrecque et al. 2020.

## Miti sulle parole: schede

### EV-033 · "5 volte più persone leggono la headline" e "8 su 10 leggono solo il titolo"
- **Regola.** Puoi citare Ogilvy come opinione d'esperto ("On the average, five times as many people read the headline as read the body copy"), mai come statistica attuale sul web. La versione "8 su 10 leggono la headline, 2 su 10 il resto" non ha una fonte primaria: non usarla.
- **Perché funziona.** La frase di Ogilvy compare già in *Confessions of an Advertising Man* (1963), cap. 6 "How to Write Potent Copy", sezione "I. Headlines", e viene ripetuta in *Ogilvy on Advertising* (1983, CP-017); secondo CP-017 deriva da ricerche di lettura della stampa non pubblicate come studio, e in ogni caso riguarda annunci stampati. La formula "On average, 8 out of 10 people will read headline copy, but only 2 out of 10 will read the rest" compare in Copyblogger (*How to Write Magnetic Headlines*, archivio 2013) senza fonte e da lì passa a molti libri, che la attribuiscono a Copyblogger stesso.
- **Come si scrive.** Se ti serve l'argomento "la headline conta", usa dati verificabili: Hopkins sui ritorni moltiplicati per il cambio di headline (CP-017) o i test di headline di EV-002, EV-008.
- **Template.** `esempio nostro` "Secondo Ogilvy (1963), cinque volte più persone leggono il titolo rispetto al testo: un'osservazione sulla stampa, che vale come principio, non come misura."
- **Esempi reali.** Ricerca full-text su Open Library: la frase compare nel testo di *Confessions* (ed. digitalizzata `confessionsofadv0000davi`) e, come citazione, in libri successivi. [Open Library search inside](https://openlibrary.org/search/inside?q=%22five%20times%20as%20many%20people%20read%20the%20headline%22) (verificato). Copyblogger 2013: [Wayback](http://web.archive.org/web/20130116112310/http://www.copyblogger.com/magnetic-headlines/) (verificato).
- **In italiano.** Circola come "l'80% legge solo il titolo": stessa leggenda, senza fonte.
- **Evidenza.** MITO come statistica web. CONVENZIONE come principio (la headline decide chi legge).
- **Errori comuni.** Mettere "80% legge solo il titolo" in una proposta a un cliente come dato.
- **Collegamenti.** CP-017, EV-002, EV-008, HL.
- **Fonti.** Ogilvy 1963 e 1983; Copyblogger 2013.

### EV-034 · "Le 12 parole più persuasive secondo Yale"
- **Regola.** Non citare la lista "you, save, money, easy, guarantee, health, proven, safety, discovery, new, love, results" come risultato di Yale né di alcuna università. Usa le singole parole solo dove i test della tua lista lo confermano.
- **Perché funziona.** Mark Liberman (Language Log, 2006) non trova alcuno studio Yale o "University of California" dietro la lista; altre fonti la attribuiscono all'umorista Goodman Ace in una rubrica del *Saturday Review*, ripresa da Denny Hatch in *Method Marketing*, che aggiunge "Free". Copyblogger, nel suo articolo sulle parole persuasive, scrive che lo studio Yale "likely never happened". Dove esistono dati sulle singole parole, sono contrastanti: "free" (EV-006), "you" (EV-010, EV-032), "new" (CP-018, solo opinione di Ogilvy).
- **Come si scrive.** Sostituisci le liste di "power words" con l'analisi del linguaggio dei tuoi clienti (RS) e con test su una parola alla volta (EV-003).
- **Template.** `esempio nostro` Nota per il brief: "Liste di power words: fonte non verificata (EV-034). Parole proposte da [VOC/recensioni], da testare in [blocco]."
- **Esempi reali.** Liberman, *Yale University Researchers Reveal 12 Powerful Words To Increase Your Profits*, Language Log, 11/10/2006. [Wayback](https://web.archive.org/web/20100718155653/http://itre.cis.upenn.edu/~myl/languagelog/archives/003659.html) (verificato). Copyblogger, *persuasive copywriting words*. [copyblogger.com](https://copyblogger.com/persuasive-copywriting-words/) (verificato). La leggenda compare in libri di vendita ("According to a Yale University…") rintracciabili con la ricerca full-text di Open Library (verificato).
- **In italiano.** Circolano traduzioni ("le 12 parole magiche di Yale": tu, risparmio, soldi, facile…): stessa leggenda.
- **Evidenza.** MITO.
- **Errori comuni.** Mettere "garanzia", "provato", "risultati" in ogni frase perché "Yale dice così".
- **Collegamenti.** CP-064, EV-006, EV-010, EV-035, RS.
- **Fonti.** Liberman 2006; Copyblogger.

### EV-035 · "You è la parola più persuasiva" e "because funziona sempre"
- **Regola.** Non trattare "tu/you" e "perché/because" come parole magiche. "Tu" aiuta in alcuni contesti (self-referencing nei post, istruzioni) ed è neutro o negativo in altri (headline di notizie, risposte del servizio clienti); "perché" funziona quando la ragione è vera e la richiesta ha un costo.
- **Perché funziona.** "You is the most persuasive word in the advertising vocabulary" compare in libri di marketing senza fonte (ricerca full-text Open Library) ed è figlio della lista Yale (EV-034). I dati: nessuna associazione significativa di "you" con il successo delle headline Upworthy (EV-010); poco impatto e talvolta effetti negativi del "you" nel servizio clienti, mentre "I" aiuta (Packard et al. 2018, CP-055); effetto positivo solo per consumatori a basso collettivismo nei post (EV-032). Su "because", Langer 1978 (CP-054) riguarda richieste piccole, e la replica di Folkes 1985 trova elaborazione cognitiva, non automatismo (EV-018).
- **Come si scrive.** Scegli il pronome per la funzione (EV-010); motiva ogni richiesta costosa con una ragione reale (EV-018).
- **Template.** `esempio nostro` Controllo in revisione: "Questa frase con «tu» parla di una situazione reale del lettore? Questo «perché» contiene una ragione verificabile?"
- **Esempi reali.** Ricerca Open Library per "you is the most persuasive word": compare in *Hotelmanship* e *The Wow Factor* come affermazione senza riferimento a studi. [Open Library search inside](https://openlibrary.org/search/inside?q=%22you%20is%20the%20most%20persuasive%20word%22) (verificato).
- **In italiano.** In italiano il "tu" spesso non si scrive (è nel verbo): contare i "tu" del testo non dice nulla.
- **Evidenza.** MITO come regola generale; FORTE il quadro contestuale (EV-010, EV-018, EV-032, CP-055).
- **Errori comuni.** Riscrivere ogni frase in seconda persona; aggiungere "perché è importante" a una richiesta di dati.
- **Collegamenti.** CP-054, CP-055, EV-010, EV-018, EV-032, EV-034.
- **Fonti.** Packard et al. 2018; Gligorić et al. 2023; Folkes 1985; Open Library.

### EV-036 · Mehrabian 7-38-55 applicato al copy
- **Regola.** Non usare "solo il 7% della comunicazione passa dalle parole" per sminuire il copy o per giustificare design e video al posto del testo. La formula non riguarda la comunicazione in generale.
- **Perché funziona.** Mehrabian stesso, sul suo sito, scrive che le equazioni sull'importanza relativa di parole e segnali non verbali "were derived from experiments dealing with communications of feelings and attitudes (i.e., like-dislike). Unless a communicator is talking about their feelings or attitudes, these equations are not applicable." La formula ("Total Liking = 7% Verbal Liking + 38% Vocal Liking + 55% Facial Liking") misura il gradimento in messaggi incoerenti, non la persuasione di un testo scritto.
- **Come si scrive.** Per decidere quanto pesa il testo rispetto a immagini o video, testa (CP-072: nell'esperimento Obama tutti i video hanno perso contro tutte le immagini; il bottone era testo).
- **Template.** `esempio nostro` Nota per il cliente: "La regola 7-38-55 vale per i sentimenti espressi a voce in modo incoerente (Mehrabian 1981, pp. 75-80), non per una landing."
- **Esempi reali.** Mehrabian, *"Silent Messages" — A Wealth of Information About Nonverbal Communication*, pagina dell'autore. [kaaj.com](https://www.kaaj.com/psych/smorder.html) (verificato). Wikipedia, *Albert Mehrabian*: "these findings have been misquoted and misinterpreted throughout human communication seminars worldwide". [Wikipedia](https://en.wikipedia.org/wiki/Albert_Mehrabian) (verificato).
- **In italiano.** Molto citata nei corsi di comunicazione italiani come "solo il 7% sono parole": correggila.
- **Evidenza.** MITO (smentito dall'autore stesso).
- **Errori comuni.** "Le parole contano solo il 7%, quindi mettiamo un video al posto del testo".
- **Collegamenti.** CP-072, EV-002, EV-028.
- **Fonti.** Mehrabian 1981 (*Silent Messages*), pagina dell'autore; Wikipedia.

### EV-037 · "Bottone rosso +21%" citato come prova di copy
- **Regola.** Non usare il caso HubSpot/Performable (rosso vs verde, +21%) come esempio di "piccoli cambi che cambiano tutto" nel copy: è un test sul colore, debole, già classificato MITO come generalizzazione in CTA-003. Per i bottoni, la variabile di copy con test pubblici è il testo del label (CTA-007, CTA-008, EV-004).
- **Perché funziona.** CTA-003 riporta circa 2.000 visite, pochi giorni, nessuna significatività pubblicata, e l'ammissione che "green was also in Performable's color scheme". I test sul wording del label che hanno dati pubblici sono altri: MatchOffice, Fitness World, Sophos, One Call Now (CTA-007), Unbounce/Aagaard "my" (CTA-008), Veeam (EV-004), Obama 2008 "Learn More" (CP-072).
- **Come si scrive.** Quando presenti un'idea di test sul bottone, separa sempre colore, contrasto e testo: una variabile alla volta.
- **Template.** `esempio nostro` Ipotesi corretta: "Il label «[verbo di ricezione] + [oggetto]» aumenta il CTR rispetto a «[label attuale]» perché [motivo]. Colore e contrasto invariati."
- **Esempi reali.** HubSpot, *The Button Color A/B Test: Red Beats Green*: "over 2,000 visits", "a few days of traffic", "21% more people clicked on the red button"; nello stesso post gli autori si aspettavano che "the major difference between good and poorly converting pages was the message the page was communicating" e avvertono di non cambiare i bottoni "blindly". [Wayback 2013](http://web.archive.org/web/20131231171944/http://blog.hubspot.com/blog/tabid/6307/bid/20566/The-Button-Color-A-B-Test-Red-Beats-Green.aspx) (verificato).
- **In italiano.** In Italia il caso è spesso riportato come "il bottone rosso converte il 21% in più": stesso mito.
- **Evidenza.** MITO (rimando a CTA-003).
- **Errori comuni.** Proporre "cambiamo colore al bottone" come primo test di una landing che non ha ancora una promessa chiara.
- **Collegamenti.** CTA-002, CTA-003, CTA-007, CTA-008, EV-004, `primary-button`.
- **Fonti.** HubSpot (archivio 2013); CTA-003.

### EV-038 · "Numeri dispari +20%", "domande in headline +X%", "headline di 6 parole"
- **Regola.** Non citare percentuali di lift per caratteristiche di formato delle headline (numero dispari, domanda, lunghezza esatta) senza un link al test originale: le versioni che circolano non hanno una fonte primaria rintracciabile. Usa i dati verificati: cifra vs parola (EV-009), lunghezza (EV-012), domande (EV-013, CP-022).
- **Perché funziona.** Il dato "headline con numeri dispari +20% di CTR" è attribuito a un post Outbrain (circa 2012) che non risulta più online e di cui non abbiamo trovato una copia d'archivio leggibile; lo stesso vale per lo studio Outbrain sui superlativi negativi già segnalato in CP-024. I grandi archivi di test mostrano che le caratteristiche linguistiche prevedono la vincente solo nel 54% dei casi (EV-002) e che le stime correlazionali possono avere il segno sbagliato (EV-001).
- **Come si scrive.** Quando incontri un "+X%" su una regola di formato, chiedi: test o correlazione? quale n? quale metrica? è online? Se una risposta manca, la regola va in "da testare".
- **Template.** `esempio nostro` Checklist fonte: "[Dato] · [Fonte primaria URL] · [Disegno: test / correlazione] · [n] · [Metrica] · [Stato: verificata / non trovata]".
- **Esempi reali.** Gligorić et al. 2023 (accuratezza 54%). [PLoS ONE](https://doi.org/10.1371/journal.pone.0281682). Banerjee & Urminsky (segno opposto nel 20-50% dei casi). [PsyArXiv](https://doi.org/10.31234/osf.io/h8wvg_v1).
- **In italiano.** Le "regole delle headline" tradotte in italiano perdono anche la fonte originale: trattale tutte come ipotesi.
- **Evidenza.** MITO per il dato sui numeri dispari (fonte non trovata: non affermiamo che sia falso, affermiamo che non è verificabile). FORTE la cautela generale (EV-001, EV-002).
- **Errori comuni.** Scegliere "7 errori" invece di "8 errori" per la regola del dispari.
- **Collegamenti.** CP-021, CP-022, CP-024, EV-001, EV-002, EV-009, EV-012, HL.
- **Fonti.** Gligorić et al. 2023; Banerjee & Urminsky 2026; CP-024 (nota Outbrain).

## Miti e citazioni sbagliate

- "Cinque volte più persone leggono la headline" come statistica web: è un'osservazione di Ogilvy sulla stampa (1963, 1983). La versione "8 su 10 leggono il titolo, 2 su 10 il resto" non ha fonte primaria (EV-033).
- "Le 12 parole più persuasive secondo Yale": nessuno studio, lista probabilmente da una rubrica di Goodman Ace (EV-034).
- "You è la parola più persuasiva": nessuna fonte; i dati dicono che dipende dal contesto (EV-010, EV-032, EV-035, CP-055).
- "Because funziona anche senza ragione": vale solo per richieste minime, e la replica di Folkes 1985 non conferma l'automatismo (EV-018).
- Mehrabian 7-38-55 applicato al copy: l'autore stesso lo esclude (EV-036).
- "Bottone rosso +21%": test di colore debole, non di copy (EV-037, CTA-003).
- "Headline con numeri dispari +20%" e "superlativi negativi" Outbrain: fonte non più disponibile, non verificabile (EV-038, CP-024).
- "La prima persona nel bottone dà +90%": un test singolo con metrica intermedia (CTA-008).
- "Il frame di perdita è sempre più forte": la meta-analisi dice di no (EV-021).
- "Nomi di identità («voter») alzano l'affluenza di 11-14 punti": la replica su larga scala trova circa zero; il dibattito è aperto (EV-017, CP-058).
- "Il linguaggio concreto rende le affermazioni più credibili": la replica preregistrata trova effetti molto più piccoli (EV-019).
- "Le parole negative fanno sempre cliccare di più": vero in media su Upworthy, nullo in media su 398 testate, negativo per chi cerca credibilità (EV-011).
- Non verificati in questa ricerca, quindi senza numeri: lift delle emoji negli oggetti email (Experian 2015, pagine non accessibili; l'unico paper trovato, Cohen-Vernik & Pettiette 2023, è correlazionale su quattro concessionarie); dati Phrasee/Jacquard e Klaviyo su singole parole; test pubblici "Join" vs "Subscribe"; effetto della parola "new" oltre l'opinione di Ogilvy (CP-018).

## Fonti verificate

| Autore | Titolo | Anno | Tipo | URL | Stato | Note |
|---|---|---|---|---|---|---|
| Matias, Munger, Le Quéré, Ebersole | The Upworthy Research Archive, a time series of 32,487 experiments in U.S. media | 2021 | Paper (Scientific Data) | https://doi.org/10.1038/s41597-021-00934-7 | verificata | abstract; correzione 2024 su 7.004 test non randomizzati: https://doi.org/10.1038/s41597-024-03600-w |
| Robertson, Pröllochs, Schwarzenegger, Pärnamets, Van Bavel | Negativity drives online news consumption | 2023 | Paper (Nature Human Behaviour) | https://doi.org/10.1038/s41562-023-01538-4 | verificata | abstract |
| Gligorić, Lifchits, West, Anderson | Linguistic effects on news headline success (Registered Report) | 2023 | Paper (PLoS ONE) | https://doi.org/10.1371/journal.pone.0281682 | verificata | testo completo |
| Shulman, Markowitz, Rogers | Reading dies in complexity: Online news consumers prefer simple writing | 2024 | Paper (Science Advances) | https://doi.org/10.1126/sciadv.adn2555 | verificata | testo completo via PMC11152133 |
| Peters, Markowitz, Shoots-Reinhard, Ely | Numerals in news headlines act as an information-gateway signal | 2026 | Paper (Scientific Reports) | https://doi.org/10.1038/s41598-026-77133-0 | verificata | abstract |
| Banerjee, Urminsky | Correlational estimates of language effects are biased and directionally unpredictable | 2026 | Preprint (PsyArXiv) | https://doi.org/10.31234/osf.io/h8wvg_v1 | verificata | abstract; non peer-reviewed |
| Banerjee, Urminsky | Rethinking the Negativity Bias Online | 2026 | Preprint (PsyArXiv) | https://doi.org/10.31234/osf.io/wzdym_v1 | verificata | abstract |
| Banerjee, Urminsky | The Language That Drives Engagement: A Systematic Large-scale Analysis of Headline Experiments | 2025 | Paper (Marketing Science) | https://doi.org/10.1287/mksc.2021.0018 | verificata | solo metadati e prima frase dell'abstract; risultati non letti, non citati |
| Hagar, Diakopoulos | Optimizing Content with A/B Headline Testing: Changing Newsroom Practices | 2019 | Paper (Media and Communication) | https://doi.org/10.17645/mac.v7i1.1801 | verificata | abstract; studio di interviste |
| Sahni, Wheeler, Chintagunta | Personalization in Email Marketing: The Role of Noninformative Advertising Content | 2018 | Paper (Marketing Science) | https://doi.org/10.1287/mksc.2017.1066 | verificata | abstract (già in PE-009) |
| Wattal, Telang, Mukhopadhyay, Boatwright | What's in a "Name"? Impact of Use of Customer Information in E-Mail Advertisements | 2012 | Paper (Information Systems Research) | https://doi.org/10.1287/isre.1110.0384 | verificata | abstract |
| Mailchimp (Neel) | Subject Line Data: Choose Your Words Wisely | 2013 | Blog vendor | https://web.archive.org/web/20170103062830/http://blog.mailchimp.com/subject-line-data-choose-your-words-wisely/ | verificata | Wayback; correlazionale |
| Boomerang | 7 Tips for Getting More Responses to Your Emails (With Data!) | 2016 | Blog vendor | https://blog.boomerangapp.com/2016/02/7-tips-for-getting-more-responses-to-your-emails-with-data/ | verificata | correlazionale, email personali |
| Green, J. (Bloomberg Businessweek) | The Science Behind Those Obama Campaign E-Mails | 2012 | Articolo | https://web.archive.org/web/20140101021957/http://www.businessweek.com/articles/2012-11-29/the-science-behind-those-obama-campaign-e-mails | verificata | Wayback |
| Siroker (Optimizely) | How Obama raised $60 million by running a simple experiment | 2010 | Blog vendor | https://www.optimizely.com/insights/blog/how-obama-raised-60-million-by-running-a-simple-experiment/ | verificata | già in CP-072, CTA-009 |
| VWO / Wingify | How Veeam Software Increased Its CTR Using A/B Testing | 2012 | Case study vendor | https://vwo.com/success-stories/veeam/ | verificata | "Request a quote" → "Request pricing" |
| Behavioural Insights Team | Applying Behavioural Insights to Organ Donation: preliminary results from a randomised controlled trial | 2013 | Report governativo | https://assets.publishing.service.gov.uk/media/5a75ae4fe5274a436829925f/Applying_Behavioural_Insights_to_Organ_Donation.pdf | verificata | testo completo |
| Hallsworth, List, Metcalfe, Vlaev | The Behavioralist As Tax Collector | 2014/2017 | Working paper NBER / Paper (J. Public Economics) | https://www.nber.org/system/files/working_papers/w20007/w20007.pdf | verificata | testo completo NBER; versione JPubE https://doi.org/10.1016/j.jpubeco.2017.02.003 |
| O'Keefe, Jensen | The Advantages of Compliance or the Disadvantages of Noncompliance? (gain vs loss) | 2006 | Capitolo (Communication Yearbook 30) | https://doi.org/10.1207/s15567419cy3001_1 | verificata | abstract letto via OCR del PDF dell'autore http://www.dokeefe.net/pub/OKeefeJensen06CY.pdf |
| O'Keefe, Jensen | Gain-framed vs loss-framed messages for disease prevention | 2007 | Paper (J. Health Communication) | https://doi.org/10.1080/10810730701615198 | verificata | abstract (già in FD) |
| Goldstein, Cialdini, Griskevicius | A Room with a Viewpoint | 2008 | Paper (JCR) | https://doi.org/10.1086/586910 | verificata | abstract (già in SP-004) |
| Schultz, Nolan, Cialdini, Goldstein, Griskevicius | The constructive, destructive, and reconstructive power of social norms | 2007 | Paper (Psychological Science) | https://doi.org/10.1111/j.1467-9280.2007.01917.x | verificata | abstract; Reprise 2018 https://doi.org/10.1177/1745691617693325 |
| Bellman, Johnson, Lohse | On site: to opt-in or opt-out? | 2001 | Paper (Communications of the ACM) | https://doi.org/10.1145/359205.359241 | verificata | abstract |
| Johnson, Bellman, Lohse | Defaults, Framing and Privacy: Why Opting In-Opting Out | 2002 | Paper (Marketing Letters) | https://doi.org/10.1023/a:1015044207315 | verificata | solo metadati |
| Chandrashekar et al. | Defaults versus framing: replications of Johnson & Goldstein (2003) and Johnson, Bellman & Lohse (2002) | 2023 | Paper (Meta-Psychology) | https://doi.org/10.15626/mp.2022.3108 | verificata | testo completo |
| Luguri, Strahilevitz | Shining a Light on Dark Patterns | 2021 | Paper (J. Legal Analysis) | https://doi.org/10.1093/jla/laaa006 | verificata | abstract (dati in DP-003/004/026) |
| Gerber, Huber, Biggers, Hendry | A field experiment shows that subtle linguistic cues might not affect voter behavior | 2016 | Paper (PNAS) | https://doi.org/10.1073/pnas.1513727113 | verificata | abstract |
| Bryan, Yeager, O'Brien | Replicator degrees of freedom allow publication of misleading failures to replicate | 2019 | Paper (PNAS) | https://doi.org/10.1073/pnas.1910951116 | verificata | abstract |
| Bryan, Adams, Monin | When cheating would make you a cheater | 2013 | Paper (JEP: General) | https://doi.org/10.1037/a0030655 | verificata | abstract via Europe PMC |
| Guo, Liu, Yang, Mo, Zhong, Yamada | Stage 2 Registered Report: How subtle linguistic cues prevent unethical behaviors | 2020 | Paper (F1000Research) | https://doi.org/10.12688/f1000research.25573.2 | verificata | abstract |
| Bryan, Master, Walton | "Helping" versus "being a helper" | 2014 | Paper (Child Development) | https://doi.org/10.1111/cdev.12244 | verificata | abstract (già in CP-058) |
| Folkes | Mindlessness or mindfulness: A partial replication and extension of Langer, Blank, and Chanowitz | 1985 | Paper (JPSP) | https://doi.org/10.1037/0022-3514.48.3.600 | verificata | abstract |
| Oppenheimer | Consequences of erudite vernacular utilized irrespective of necessity | 2005/2006 | Paper (Applied Cognitive Psychology) | https://doi.org/10.1002/acp.1178 | verificata | abstract |
| Alter, Oppenheimer | Predicting short-term stock fluctuations by using processing fluency | 2006 | Paper (PNAS) | https://doi.org/10.1073/pnas.0601071103 | verificata | abstract |
| Hansen, Wänke | Truth From Language and Truth From Fit | 2010 | Paper (PSPB) | https://doi.org/10.1177/0146167210386238 | verificata | abstract |
| Henderson, Vallée-Tourangeau, Simons | The Effect of Concrete Wording on Truth Judgements: A Preregistered Replication | 2019 | Paper (Collabra: Psychology) | https://doi.org/10.1525/collabra.192 | verificata | abstract |
| Packard, Berger | How Concrete Language Shapes Customer Satisfaction | 2021 | Paper (JCR) | https://doi.org/10.1093/jcr/ucaa038 | verificata | abstract (già in CP-062) |
| Packard, Moore, McFerran | (I'm) Happy to Help (You) | 2018 | Paper (JMR) | https://doi.org/10.1509/jmr.16.0118 | verificata | abstract (già in CP-055) |
| Thomas, Simon, Kadiyali | The Price Precision Effect: Evidence from Laboratory and Market Data | 2010 | Paper (Marketing Science) | https://doi.org/10.1287/mksc.1090.0512 | verificata | abstract |
| Leib, Köbis, Francke, Shalvi, Roskes | Precision in a Seller's Market: Round Asking Prices Lead to Higher Counteroffers and Selling Prices | 2020 | Paper (Management Science) | https://doi.org/10.1287/mnsc.2019.3570 | verificata | abstract |
| Shu, Carlson | When Three Charms but Four Alarms | 2014 | Paper (Journal of Marketing) | https://doi.org/10.1509/jm.11.0504 | verificata | abstract |
| 37signals (Jamie) | Behind the scenes: Highrise marketing site A/B testing, parte 1 e 3 | 2011 | Blog aziendale | https://signalvnoise.com/posts/2977-behind-the-scenes-highrise-marketing-site-ab-testing-part-1 | verificata | parte 3: https://signalvnoise.com/posts/2991-behind-the-scenes-ab-testing-part-3-final; parte 2 non più online |
| Unbounce | Conversion Benchmark Report 2020 | 2020 | Report vendor | https://web.archive.org/web/20210104050820/https://unbounce.com/conversion-benchmark-report/ | verificata | Wayback; correlazionale |
| Brady, Wills, Jost, Tucker, Van Bavel | Emotion shapes the diffusion of moralized content in social networks | 2017 | Paper (PNAS) | https://doi.org/10.1073/pnas.1618923114 | verificata | abstract via PMC5514704 |
| Berger, Milkman | What Makes Online Content Viral? | 2012 | Paper (JMR) | https://doi.org/10.1509/jmr.10.0353 | verificata | abstract |
| Patrick, Hagtvedt | "I Don't" versus "I Can't" | 2011 | Paper (JCR) | https://doi.org/10.1086/663212 | verificata | abstract |
| Cruz, Leonhardt, Pezzuti | Second Person Pronouns Enhance Consumer Involvement and Brand Attitude | 2017 | Paper (J. Interactive Marketing) | https://doi.org/10.1016/j.intmar.2017.05.001 | verificata | abstract |
| Labrecque, Swani, Stephen | The impact of pronoun choices on consumer engagement actions | 2020 | Paper (Psychology & Marketing) | https://doi.org/10.1002/mar.21341 | verificata | abstract |
| Petty, Cacioppo, Heesacker | Effects of rhetorical questions on persuasion: A cognitive response analysis | 1981 | Paper (JPSP) | https://doi.org/10.1037/0022-3514.40.3.432 | verificata | solo metadati; risultati non letti |
| Burnkrant, Howard | Effects of the use of introductory rhetorical questions versus statements on information processing | 1984 | Paper (JPSP) | https://doi.org/10.1037/0022-3514.47.6.1218 | verificata | solo metadati |
| Ahluwalia, Burnkrant | Answering Questions about Questions | 2004 | Paper (JCR) | https://doi.org/10.1086/383421 | verificata | solo metadati |
| Liberman (Language Log) | Yale University Researchers Reveal 12 Powerful Words To Increase Your Profits | 2006 | Blog accademico | https://web.archive.org/web/20100718155653/http://itre.cis.upenn.edu/~myl/languagelog/archives/003659.html | verificata | Wayback |
| Copyblogger | Persuasive copywriting words; How to Write Magnetic Headlines | 2013–oggi | Blog | https://copyblogger.com/persuasive-copywriting-words/ | verificata | "8 su 10" da Wayback http://web.archive.org/web/20130116112310/http://www.copyblogger.com/magnetic-headlines/ |
| Ogilvy | Confessions of an Advertising Man, cap. 6 "How to Write Potent Copy" | 1963 | Libro | https://openlibrary.org/search/inside?q=%22five%20times%20as%20many%20people%20read%20the%20headline%22 | verificata | ricerca full-text Open Library (ed. digitalizzata confessionsofadv0000davi) |
| Mehrabian | "Silent Messages" (pagina dell'autore) | 1981/2016 | Pagina autore | https://www.kaaj.com/psych/smorder.html | verificata | limiti della formula 7-38-55 |
| Jacquard (Patterson) | False urgency isn't just bad marketing; it's a legal risk | 2025 | Blog vendor | https://www.jacquard.com/resources/false-urgency-isnt-just-bad-marketing-its-a-legal-risk/ | verificata | cause in Washington State su "today only!" |
| Cohen-Vernik, Pettiette | Emoji in Email Subject Lines: A Balancing Act between 'Opens' and 'Opt-Outs' | 2023 | Working paper (SSRN) | https://doi.org/10.2139/ssrn.4515534 | verificata | abstract; nessun numero citato |
| Experian | Emoji email marketing: can a tiny smiley face help boost open rates? | 2015 | Blog vendor | https://www.experian.com/blogs/marketing-forward/2015/07/14/emoji-email-marketing-can-a-tiny-smiley-face-help-boost-open-rates/ | non trovata | 403, nessuna copia Wayback |
| Outbrain | Headline construction and the odd number advantage (attribuzione) | ~2012 | Blog vendor | — | non trovata | nessuna copia accessibile |
| HubSpot (Performable) | The Button Color A/B Test: Red Beats Green | s.d. (archivio 2013) | Blog vendor | http://web.archive.org/web/20131231171944/http://blog.hubspot.com/blog/tabid/6307/bid/20566/The-Button-Color-A-B-Test-Red-Beats-Green.aspx | verificata | Wayback; già in CTA-003 |
| Karmarkar, Tormala | Believe Me, I Have No Idea What I'm Talking About | 2010 | Paper (JCR) | https://doi.org/10.1086/648381 | non trovata | abstract non accessibile; non citato |
