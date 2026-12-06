# Voce, tono, leggibilità e revisione

Come deve suonare il copy: la voce (stabile) e il tono (che cambia con la situazione), quanto deve essere facile da
leggere e come si misura, quanto concreto, quali parole e costruzioni togliere (marketese, gergo aziendale, tic dei
testi generati da LLM), come si rivede un testo prima di pubblicarlo. Le schede teoriche sono CP-055 (pronomi),
CP-059 (certezza), CP-062 (concretezza), CP-063 (Luntz), CP-064 (power words), CP-065 (leggibilità), CP-067
(marketese), CP-080…CP-082 (ripetizione, rima, metafore), CP-088/EM-013 (umorismo), CP-089 (tono conversazionale),
EM-036 (concretezza e vividezza): qui ci sono soglie, liste e procedure. Le regole specifiche dell'italiano stanno in
`italian.md` (IT); i test sulle singole parole in `evidence-on-words.md` (EV); struttura del testo in `leads-body.md` (LD).

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Quattro dimensioni del tono | formale–casual, serio–divertente, rispettoso–irriverente, misurato–entusiasta | [NN/g, The Four Dimensions of Tone of Voice](https://www.nngroup.com/articles/tone-of-voice-dimensions/) |
| Fiducia spiega la raccomandazione | la fiducia spiega in media il 52% della varianza della disponibilità a raccomandare; la simpatia aggiunge l'8% | [NN/g, The Impact of Tone of Voice on Users' Brand Perception](https://www.nngroup.com/articles/tone-voice-users/) |
| Tono giocoso nelle assicurazioni | più simpatico (+0,3 su 5) ma meno affidabile (−0,3 su 5), nessun aumento di raccomandazione | [NN/g, tone-voice-users](https://www.nngroup.com/articles/tone-voice-users/) |
| Tono casual in banca | più simpatico (+0,7), più affidabile (+0,3), più raccomandato (+0,4) su scala 5 | [NN/g, tone-voice-users](https://www.nngroup.com/articles/tone-voice-users/) |
| Riscrittura non promozionale | linguaggio oggettivo +27% di usabilità; conciso +58%; combinato +124%; riscrittura reale di pagine Sun +159% | [Morkes & Nielsen 1997](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/) |
| Livello di lettura e conversione (Unbounce 2024) | pagine a livello 5ª–7ª classe USA convertono all'11,1%, +56% rispetto a 8ª–9ª; livello professionale 5,3% | [Unbounce CBR 2024](https://unbounce.com/conversion-benchmark-report/) |
| Parole difficili (Unbounce 2024) | correlazione −24,3% tra parole di 3+ sillabe e conversione (era −15% nel 2020) | [Unbounce CBR 2024](https://unbounce.com/conversion-benchmark-report/) |
| Eccezione finanza | servizi finanziari unico settore in cui il linguaggio più complesso può aiutare | [Unbounce CBR 2024](https://unbounce.com/conversion-benchmark-report/) |
| Parole difficili → autore giudicato meno intelligente | 5 esperimenti, effetto mediato dalla fluency | [Oppenheimer 2006, DOI](https://doi.org/10.1002/acp.1178) |
| Concretezza → giudizio di verità | 4 esperimenti (Hansen & Wänke 2010); replica preregistrata con effetto piccolo e non significativo (dz = 0,08 e 0,11) | [Hansen & Wänke 2010](https://doi.org/10.1177/0146167210386238) · [Replica 2019](https://doi.org/10.1525/collabra.192) |
| Concretezza dell'operatore → acquisti | più soddisfazione, intenzione e acquisti; >1.000 interazioni reali | [Packard & Berger 2021, DOI](https://doi.org/10.1093/jcr/ucaa038) |
| Gergo → resistenza | gergo riduce la fluency anche con definizioni fornite; N = 650 | [Shulman et al. 2020](https://doi.org/10.1177/0261927X20902177) · [Bullock et al. 2019](https://doi.org/10.1177/0963662519865687) |
| "Delve" e parole da LLM | ≥13,5% degli abstract PubMed 2024 elaborati da LLM; 379 "style words" in eccesso | [Kobak et al. 2025, Science Advances](https://doi.org/10.1126/sciadv.adt3813) |
| Aggettivi da LLM nelle peer review | "commendable" ×9,8, "meticulous" ×34,7, "intricate" ×11,2 in ICLR 2024; 6,5–16,9% di testo modificato da LLM | [Liang et al. 2024, arXiv 2403.07183](https://arxiv.org/abs/2403.07183) |
| Copy creduto scritto da AI | meno passaparola positivo e fedeltà per messaggi emotivi; effetto attenuato per messaggi fattuali (7 esperimenti preregistrati) | [Kirk & Givi 2025, J. Business Research](https://doi.org/10.1016/j.jbusres.2024.114984) · [preprint](https://osf.io/preprints/psyarxiv/fq9d7) |
| Gulpease | 89 + (300 × frasi − 10 × lettere) / parole; < 80 difficile con licenza elementare, < 60 con licenza media, < 40 con diploma | [Wikipedia IT, Indice Gulpease](https://it.wikipedia.org/wiki/Indice_Gulpease) (Lucisano & Piemontese 1988) |
| GOV.UK | scrivere per un'età di lettura di 9 anni; frasi di circa 25 parole comprensibili a tutti con parole comuni | [GOV.UK, Writing for GOV.UK (archivio 2022)](https://web.archive.org/web/2022/https://www.gov.uk/guidance/content-design/writing-for-gov-uk) |

## Voce e tono

### VO-001 · Voce fissa, tono variabile: definisci entrambi prima di scrivere
- **Regola.** Ogni progetto ha una voce in 3–4 tratti (aggettivi + "ma non": "diretta ma non brusca") e una matrice
  di tono per almeno 5 situazioni: pagina di vendita, errore, conferma, email di recupero, supporto. La voce non cambia
  da una pagina all'altra; il tono sì, secondo lo stato del lettore.
- **Perché funziona.** Le style guide pubbliche distinguono così: Mailchimp "You have the same voice all the time, but
  your tone changes"; Atlassian "Tone is how we express Atlassian's voice, and it should change depending on the
  situation". Coerenza della voce = riconoscibilità; tono adattato = empatia (EM-035).
- **Come si scrive.** 1) Tre tratti di voce dalla personalità del brand (DESIGN.md/MESSAGING.md). 2) Per ogni tratto,
  una frase "sì" e una "no" (esempio). 3) Tabella situazione → stato probabile del lettore → posizione sulle 4
  dimensioni NN/g (VO-002). 4) Una lista di 10 parole del brand e 10 vietate (VO-017).
- **Template.** `esempio nostro`
  `Voce: [tratto 1] ma non [eccesso 1]; [tratto 2] ma non [eccesso 2]; [tratto 3] ma non [eccesso 3].`
  `Situazione: [errore di pagamento] · Lettore: [preoccupato] · Tono: serio, rispettoso, misurato, formale medio.`
  `Sì: "[frase di esempio]" · No: "[frase da evitare]".`
- **Esempi reali.** Mailchimp: "We are plainspoken… We are genuine… We are translators… Our humor is dry"
  ([Mailchimp Content Style Guide](https://styleguide.mailchimp.com/voice-and-tone/)). Atlassian: "Bold, Optimistic,
  Practical, with a wink", con indicazioni su quando essere "less bold" (apprensione, confusione, rabbia)
  ([Atlassian Design](https://atlassian.design/foundations/content/voice-tone/)). Shopify Polaris: "Be real, but not
  too tough or overly familiar" e il formato "X ma non Y" ([Polaris, archivio 2023](https://web.archive.org/web/2023/https://polaris.shopify.com/content/voice-and-tone)).
- **In italiano.** Il registro (tu/lei/voi) fa parte della voce e si decide una volta sola per tutto il sito (vedi IT).
  "Ma non" è il formato più utile anche in italiano: "informale ma non amicone".
- **Evidenza.** CONVENZIONE (style guide di Mailchimp, Atlassian, Shopify). Il legame tono → percezione è misurato da
  NN/g (VO-002).
- **Errori comuni.** Voce definita con aggettivi che vanno bene per tutti ("autentica, innovativa, umana"); tono
  scherzoso anche negli errori di pagamento; voce cambiata a ogni copywriter.
- **Collegamenti.** CP-089, EM-035, VO-002, VO-003, MESSAGING.md del progetto.
- **Fonti.** Mailchimp, Atlassian, Shopify Polaris (URL sopra).

### VO-002 · Il tono sulle 4 dimensioni NN/g, scelto per la fiducia
- **Regola.** Posiziona ogni pagina su 4 assi (formale–casual, serio–divertente, rispettoso–irriverente,
  misurato–entusiasta). Per pagine che vendono qualcosa di rischioso (soldi, salute, sicurezza, B2B costoso) scegli
  il punto che massimizza la fiducia, non la simpatia: casual sì, irriverente e scherzoso no.
- **Perché funziona.** Nello studio NN/g (100 utenti USA nella parte quantitativa, coppie di testi identici tranne il
  tono) la fiducia spiega in media il 52% della varianza della disponibilità a raccomandare, la simpatia solo l'8% in
  più. Il tono giocoso dell'assicurazione "Alpha" era più simpatico ma meno affidabile e non più raccomandato; la
  banca casual "Delta" vinceva su tutti e tre gli indicatori.
- **Come si scrive.** 1) Scrivi la stessa frase chiave in 2 toni (es. serio-casual vs serio-formale). 2) Testa con 5
  utenti o un panel (Wynter, RS-) chiedendo "di chi ti fideresti di più?". 3) Usa l'umorismo solo dove il rischio
  percepito è basso (EM-013).
- **Template.** `esempio nostro` Messaggio "il pagamento non è andato a buon fine" in tre toni:
  `Formale-serio: "Il pagamento non è stato autorizzato. Verifica i dati della carta o usa un altro metodo."`
  `Casual-serio: "La banca non ha autorizzato il pagamento. Controlla i dati o prova un'altra carta."`
  `Casual-scherzoso (evitare qui): "Ops, la carta ha fatto i capricci!"`
- **Esempi reali.** Esempi testati da NN/g: "You'll find that our ALPHA car insurance customers are a happy bunch…" (più
  simpatico, meno affidabile) vs "Your lifestyle, driving habits, and policy management preferences are just a few of
  the many factors…" ([NN/g](https://www.nngroup.com/articles/tone-voice-users/)).
- **In italiano.** Casual in italiano vuol dire "tu", frasi brevi, niente burocratese; non vuol dire slang. In banca,
  assicurazioni e sanità il "tu" casual è ormai comune nei brand digitali, ma l'irriverenza resta un rischio.
- **Evidenza.** PRACTITIONER. NN/g 2016, studio qualitativo + survey di 100 utenti su 4 coppie di pagine fittizie
  ([link](https://www.nngroup.com/articles/tone-voice-users/)); differenze riportate su scala 5 punti (es. Alpha −0,3 di
  fiducia, Delta +0,3 di fiducia e +0,4 di raccomandazione). Campione piccolo e solo statunitense.
- **Errori comuni.** "Rendilo più divertente" come richiesta di default; tono entusiasta che sembra marketese (VO-015).
- **Collegamenti.** CP-088, CP-089, EM-013, VO-001, VO-003, AU-, `hero`.
- **Fonti.** Moran (2016), NN/g, [tone-voice-users](https://www.nngroup.com/articles/tone-voice-users/); Moran (2016), NN/g, [tone-of-voice-dimensions](https://www.nngroup.com/articles/tone-of-voice-dimensions/).

### VO-003 · Umorismo: dove sì, dove no, quanto
- **Regola.** Massimo una battuta per sezione e mai nella promessa principale, nel prezzo, nella garanzia, negli
  errori o nelle pagine di settori a rischio alto. L'umorismo va dove serve attenzione (headline di email, popup,
  404, onboarding, micro-copy di attesa).
- **Perché funziona.** Meta-analisi Eisend (2009, EM-013): l'umorismo aumenta attenzione e atteggiamento verso
  l'annuncio, ma riduce la credibilità della fonte. Lo studio NN/g sul tono conferma il costo in fiducia nelle
  categorie serie (VO-002). Mailchimp: "forced humor can be worse than none at all".
- **Come si scrive.** 1) Scrivi prima la versione seria e chiara. 2) Aggiungi l'umorismo solo se la frase resta chiara
  anche togliendo la battuta. 3) Umorismo sul problema o sulla situazione, mai sul lettore. 4) Fallo leggere a qualcuno
  del pubblico: se deve spiegarlo, toglilo.
- **Template.** `esempio nostro`
  `404: "Questa pagina non c'è più. Le scarpe invece sì: [link]."`
  `Attesa: "Stiamo calcolando il preventivo. Ci vuole meno di un caffè."`
  `Popup di uscita (tono leggero): "Prima di andare: il 10% resta valido fino a domenica."`
- **Esempi reali.** Mailchimp Content Style Guide: "Mailchimp has a sense of humor, so feel free to be funny when it's
  appropriate and when it comes naturally to you… If you're unsure, keep a straight face"
  ([styleguide.mailchimp.com](https://styleguide.mailchimp.com/voice-and-tone/)).
- **In italiano.** I giochi di parole intraducibili vanno riscritti da zero, non tradotti. L'ironia italiana tende al
  sarcasmo: sul web di vendita suona aggressiva.
- **Evidenza.** FORTE per l'effetto medio (Eisend 2009, 369 correlazioni, [Springer](https://link.springer.com/article/10.1007/s11747-008-0096-y), riportato in EM-013);
  PRACTITIONER per il costo in fiducia nelle categorie serie (NN/g 2016).
- **Errori comuni.** Battuta nel bottone; umorismo nei messaggi di errore di pagamento; umorismo per riempire un copy
  senza prove.
- **Collegamenti.** CP-088, EM-013, VO-002, PO-, `popup`.
- **Fonti.** Eisend (2009); NN/g (2016); Mailchimp Content Style Guide.

### VO-004 · Pronomi: "tu" al lettore, "io" nelle risposte, "noi" con parsimonia
- **Regola.** Nelle pagine di vendita rivolgiti al lettore con "tu" (o "lei", vedi IT) al presente. Nelle interazioni
  uno-a-uno (chat, email di supporto, risposte a obiezioni firmate) usa "io" invece di "noi". Regola di densità:
  non più di un "tu/ti/tuo" ogni 2 frasi in media nel body; il beneficio conta più del pronome.
- **Perché funziona.** Caples: "Use present tense, second person… Keep hammering at the reader with—you—you—you"
  (*Tested Advertising Methods*, cap. 11). Packard, Moore & McFerran (2018, CP-055): gli operatori che dicono "I"
  invece di "we" sono percepiti più empatici e attivi, con effetti su soddisfazione e acquisti; "you" ha effetti
  piccoli o negativi nelle interazioni di servizio. Packard & Berger (2020): canzoni con più pronomi di seconda persona
  (in posizione di oggetto) piacciono e vendono di più, perché fanno pensare a qualcuno della propria vita
  ([DOI](https://doi.org/10.1177/0956797620902380)).
- **Come si scrive.** 1) Trasforma la terza persona ("I clienti ottengono") in seconda ("Ottieni"). 2) Nelle risposte di
  supporto e nelle email del fondatore, "Ti rispondo io" e firma con nome. 3) Togli "noi" dalle frasi che parlano di
  te stesso senza beneficio ("Noi crediamo che…"). 4) Conta i "noi" della pagina: se superano i "tu", riscrivi.
- **Template.** `esempio nostro`
  `Da: "I nostri clienti risparmiano in media 3 ore" → A: "Risparmi in media 3 ore a settimana".`
  `Da: "Il nostro team ti contatterà" → A: "Ti chiamo io entro domani alle 12. Marco".`
  `Da: "Noi crediamo nella qualità" → A: "Ogni pezzo lo controlliamo a mano prima della spedizione".`
- **Esempi reali.** Caples (cap. 11): "Don't say, 'A man will feel well dressed in a Brooks Brothers suit.' Say, 'You
  feel well dressed in a Brooks Brothers suit.'" GOV.UK: "Address the user as 'you' where possible."
- **In italiano.** In italiano il soggetto si omette: "Risparmi tempo" è già seconda persona; non serve "tu risparmi".
  Il verbo coniugato porta la persona, quindi la densità di "tu" espliciti è naturalmente più bassa che in inglese.
- **Evidenza.** FORTE per "I" vs "we" nelle interazioni di servizio (Packard et al. 2018, 5 studi, [DOI](https://doi.org/10.1509/jmr.16.0118))
  e per i pronomi di seconda persona nei prodotti culturali (Packard & Berger 2020, N = 4.200 canzoni + 2.921
  partecipanti); CONVENZIONE per il "you" nel copy di vendita (Caples, GOV.UK).
- **Errori comuni.** "Tu" in ogni frase fino a suonare aggressivo; passare da "tu" a "voi" nella stessa pagina; "noi"
  istituzionale nelle email del fondatore.
- **Collegamenti.** CP-055, CP-089, VO-001, IT-, CT-.
- **Fonti.** Caples, *Tested Advertising Methods*, cap. 11, [archive.org](https://archive.org/details/tested-advertising-methods);
  Packard, Moore & McFerran (2018); Packard & Berger (2020); GOV.UK (archivio 2022).

## Leggibilità e fluency

### VO-005 · Facile da leggere = più credibile: la fluency
- **Regola.** A parità di contenuto scegli sempre la parola più comune e la costruzione più semplice. Una parola
  difficile si tiene solo se è il termine che il cliente usa (VOC) o se non ha un sinonimo esatto.
- **Perché funziona.** Oppenheimer (2006): in 5 esperimenti testi resi più complessi fanno giudicare l'autore meno
  intelligente, a prescindere dalla qualità del testo; l'effetto passa per la fluency di elaborazione; anche un font
  difficile produce lo stesso effetto. Alter & Oppenheimer (2009): stimoli più fluenti (anche linguisticamente) vengono
  giudicati più veri e più gradevoli in molti domini. Ogilvy racconta di aver sostituito "obsolete" con
  "old-fashioned" perché la maggioranza delle lettrici non conosceva la parola.
- **Come si scrive.** 1) Passa il testo con una lista di sostituzioni (VO-016). 2) Per ogni parola di 4+ sillabe
  chiediti se il cliente la userebbe al telefono. 3) Tieni il termine tecnico se è quello che il cliente cerca su Google
  (es. "bonifico istantaneo"), ma spiegalo la prima volta.
- **Template.** `esempio nostro` Sostituzioni: `effettuare → fare` · `usufruire → usare` · `implementare → attivare,
  mettere` · `ottimizzare → migliorare (di quanto?)` · `problematica → problema` · `tempistiche → tempi` ·
  `procedere all'acquisto → comprare` · `in data odierna → oggi`.
- **Esempi reali.** Ogilvy, *Ogilvy on Advertising*, cap. 7: "I once wrote that Dove made soap 'obsolete,' only to
  discover that the majority of housewives did not know what the word meant. I had to change it to 'old-fashioned.'"
- **In italiano.** Il burocratese è il nemico specifico dell'italiano (vedi IT): nominalizzazioni, passivi,
  "si informa che". Le parole "dotte" sono spesso latinismi lunghi che il Gulpease penalizza.
- **Evidenza.** FORTE. Oppenheimer (2006), *Applied Cognitive Psychology* 20(2), [DOI](https://doi.org/10.1002/acp.1178)
  (abstract verificato); Alter & Oppenheimer (2009), *Personality and Social Psychology Review* 13(3),
  [DOI](https://doi.org/10.1177/1088868309341564) (abstract verificato).
- **Errori comuni.** Scegliere parole "importanti" per sembrare premium; tradurre letteralmente termini di settore
  inglesi senza verificare che il pubblico li capisca.
- **Collegamenti.** CP-065, CP-080, VO-006, VO-011, VO-016, IT-.
- **Fonti.** Oppenheimer (2006); Alter & Oppenheimer (2009); Ogilvy (1983).

### VO-006 · Livello di lettura: obiettivo e misura (inglese)
- **Regola.** Per pagine B2C e lead gen punta a Flesch Reading Ease ≥ 60 (8ª–9ª classe USA) e idealmente ≥ 70–80
  (5ª–7ª). Per B2B tecnico accetta 50–60. Misura sempre il testo della pagina intera, non solo la headline.
  Eccezioni documentate: servizi finanziari, medicina e business services, dove la complessità non pesa o aiuta.
- **Perché funziona.** Unbounce 2024: le landing a livello 5ª–7ª classe convertono all'11,1%, il 56% in più delle pagine
  a livello 8ª–9ª e più del doppio delle pagine a livello professionale (5,3%); correlazione −24,3% tra numero di
  parole difficili (3+ sillabe) e conversione. Unbounce 2020 (34.000 landing, 186 milioni di visite): "almost every
  industry we studied benefits from short, straightforward language"; nonprofit: passare da livello college a circa 7ª
  classe "parallels a rise in median conversion rates of around 2 percentage points".
- **Come si scrive.** 1) Incolla il testo in un calcolatore Flesch (Hemingway, Readable, Yoast). 2) Se sei sotto
  l'obiettivo, accorcia le frasi (LD-014) prima di cambiare parole. 3) Poi sostituisci le parole di 3+ sillabe non
  necessarie. 4) Ricalcola. Formula: 206,835 − 1,015 × (parole/frasi) − 84,6 × (sillabe/parole).
- **Template.** `esempio nostro` Riga per il brief: `Obiettivo leggibilità: Flesch ≥ [70] · media parole/frase ≤ [15] ·
  parole 3+ sillabe ≤ [10]% · eccezioni: [termini tecnici ammessi]`.
- **Esempi reali.** Tabella Flesch di riferimento: 90–100 "5th grade, very easy"; 60–70 "plain English"; 30–50
  "college"; Reader's Digest circa 65, Time circa 52 ([Wikipedia, Flesch–Kincaid](https://en.wikipedia.org/wiki/Flesch%E2%80%93Kincaid_readability_tests)).
- **In italiano.** Le formule Flesch non si applicano direttamente all'italiano: usa Gulpease (VO-009) o la Flesch
  adattata da Vacca e Franchina. I tool inglesi danno punteggi falsati sui testi italiani.
- **Evidenza.** PRACTITIONER. Correlazioni su grandi dataset di un vendor, non esperimenti: Unbounce CBR 2024
  ([unbounce.com](https://unbounce.com/conversion-benchmark-report/)) e CBR 2020
  ([archivio](http://web.archive.org/web/20210104050820/https://unbounce.com/conversion-benchmark-report/)). Nel 2020
  Unbounce segnala che in business services e medicina la difficoltà del testo non riduce la conversione; nel 2024 che
  i servizi finanziari sono l'unico settore dove più complessità può aiutare.
- **Errori comuni.** Inseguire il punteggio con frasi a mitraglia; misurare solo i primi paragrafi; leggere la
  correlazione come causa (pagine semplici sono anche spesso offerte semplici).
- **Collegamenti.** CP-065, PS-, LD-014, VO-005, VO-009, EV-.
- **Fonti.** Unbounce (2020, 2024); Kincaid et al. (1975), [DOI](https://doi.org/10.21236/ADA006655).

### VO-007 · Leggibilità su mobile: il testo difficile costa di più
- **Regola.** Sulle pagine con molto traffico mobile, le sezioni difficili (specifiche, condizioni, confronti) vanno
  semplificate o spezzate più che su desktop: frasi ≤ 20 parole, paragrafi ≤ 4 righe a 390 px, tabelle trasformate in
  liste.
- **Perché funziona.** NN/g 2016 (276 partecipanti): la comprensione su mobile è pari al desktop per testi facili, ma i
  testi difficili vengono letti più lentamente su mobile (circa 30 ms in più per parola): il lettore paga in tempo e
  sforzo, e su una landing chi fatica esce.
- **Come si scrive.** 1) Identifica le sezioni con Flesch basso. 2) Scrivi una versione mobile più corta o una lista.
  3) Usa disclosure progressiva (accordion) per i dettagli, lasciando visibile la conclusione.
- **Template.** `esempio nostro` `Conclusione visibile: "Rimborso in 3 giorni lavorativi." · Dettaglio in accordion:
  "Come funziona il rimborso"`.
- **Esempi reali.** NN/g, *Reading Content on Mobile Devices*: articoli facili in media 404 parole a livello 8ª classe,
  difficili 988 parole a livello 12ª ([nngroup.com](https://www.nngroup.com/articles/mobile-content/)).
- **In italiano.** Le parole italiane lunghe vanno a capo più spesso nelle colonne strette: verifica l'hyphenation
  (`hyphens: auto` con `lang="it"`).
- **Evidenza.** PRACTITIONER. Moran (2016), NN/g, studio su 276 partecipanti ([nngroup.com](https://www.nngroup.com/articles/mobile-content/)).
- **Errori comuni.** Copiare il testo desktop su mobile senza riscrittura; nascondere la conclusione dentro l'accordion.
- **Collegamenti.** CP-065, MO-, LD-015, VO-006.
- **Fonti.** NN/g (2016).

### VO-008 · Concretezza: nomi di cose, numeri, azioni visibili
- **Regola.** Ogni affermazione di beneficio deve contenere almeno uno tra: un oggetto nominato, un numero con unità, un
  tempo, un luogo, un'azione che si vede. Test: se non si può fotografare o misurare, è astratto.
- **Perché funziona.** Packard & Berger (2021, CP-062): operatori che parlano in modo concreto producono clienti più
  soddisfatti, più disposti a comprare e che comprano di più, perché il cliente deduce che è stato ascoltato.
  Hansen & Wänke (2010): le stesse affermazioni sembrano più vere scritte in modo concreto, per maggiore vividezza;
  una replica preregistrata (2019) ha trovato però un effetto molto più piccolo e non significativo, quindi il vantaggio
  "verità" va considerato debole, quello su ascolto e soddisfazione più solido.
- **Come si scrive.** 1) Sottolinea ogni aggettivo valutativo (ottimo, efficiente, innovativo). 2) Sostituiscilo con il
  fatto che lo giustifica. 3) Specchia i dettagli del cliente (prodotto, data, problema esatto) nelle risposte di
  supporto, nelle FAQ e nelle email di follow-up.
- **Template.** `esempio nostro`
  `Da "spedizioni rapide" → "ordini entro le 15, arriva domani"`.
  `Da "assistenza eccellente" → "risponde una persona in media in 4 minuti, dalle 8 alle 20"`.
  `Da "materiali di qualità" → "lana merino 19,5 micron, cucita a Biella"`.
  `Da "gestiamo il tuo rimborso" → "ti riaccreditiamo 49 € sulla carta che termina con 4512 entro venerdì"`.
- **Esempi reali.** Esempio usato in CP-062: "Ti rimborsiamo entro 3 giorni sul conto" vs "gestiamo i rimborsi in modo
  efficiente". Ogilvy: "Tell your reader what your product will do for him or her, and tell it with specifics" (cap. 7).
- **In italiano.** L'italiano commerciale ama gli aggettivi astratti in coppia ("qualità e professionalità",
  "serietà e competenza"): sono il primo taglio da fare.
- **Evidenza.** FORTE per il contesto di servizio (Packard & Berger 2021, *JCR* 47(5), [DOI](https://doi.org/10.1093/jcr/ucaa038), 5 studi);
  debole per il giudizio di verità (Hansen & Wänke 2010, [DOI](https://doi.org/10.1177/0146167210386238); replica
  preregistrata Collabra 2019, dz = 0,08 e 0,11, [DOI](https://doi.org/10.1525/collabra.192)).
- **Errori comuni.** Numeri falsi o arrotondati in modo sospetto ("100% dei clienti"); dettagli concreti irrilevanti che
  allungano senza aiutare.
- **Collegamenti.** CP-026, CP-062, EM-036, BN-, PF-, VO-016.
- **Fonti.** Packard & Berger (2021); Hansen & Wänke (2010); replica Collabra (2019); Ogilvy (1983).

### VO-009 · Leggibilità in italiano: Gulpease
- **Regola.** Per testi italiani misura il Gulpease: obiettivo ≥ 60 per pagine rivolte al grande pubblico (leggibili
  con la licenza media), ≥ 80 per testi che devono capire tutti (servizi pubblici, sanità di base, micro-copy), 50–60
  accettabile per B2B specialistico. Sotto 40 il testo è difficile anche per chi ha il diploma.
- **Perché funziona.** Il Gulpease (GULP, Università di Roma "La Sapienza", 1988) è tarato sull'italiano e usa la lunghezza
  delle parole in lettere invece delle sillabe; considera lunghezza delle parole e delle frasi. Stesso meccanismo di
  fluency di VO-005.
- **Come si scrive.** Formula: 89 + (300 × numero di frasi − 10 × numero di lettere) / numero di parole. Tool:
  corrige.it e simili. 1) Calcola. 2) Se basso, accorcia le frasi: è la leva più forte (coefficiente 300). 3) Poi
  sostituisci le parole lunghe.
- **Template.** `esempio nostro` `Obiettivo Gulpease: ≥ [60] su body; ≥ [80] su micro-copy e form · Parole/frase ≤ [18]`.
- **Esempi reali.** Soglie riportate da [Wikipedia IT, Indice Gulpease](https://it.wikipedia.org/wiki/Indice_Gulpease):
  sotto 80 difficile per chi ha la licenza elementare, sotto 60 per la licenza media, sotto 40 per il diploma superiore.
- **In italiano.** Dettagli su registro, burocratese e lessico di base in IT; qui solo la misura.
- **Evidenza.** CONVENZIONE (indice validato sull'italiano: Lucisano & Piemontese, *Scuola e città* 39(3), 1988,
  pp. 110–124, riportato da Wikipedia IT). Nessun dato pubblico che leghi Gulpease e conversione: l'evidenza sulla
  conversione è quella inglese (VO-006).
- **Errori comuni.** Usare la Flesch inglese su testo italiano; inseguire il punteggio con frasi telegrafiche.
- **Collegamenti.** CP-065, VO-006, IT-.
- **Fonti.** Lucisano & Piemontese (1988); Wikipedia IT; Vacca & Franchina (1972) per la Flesch italiana ([Wikipedia IT, Formula di Flesch](https://it.wikipedia.org/wiki/Formula_di_Flesch)).

### VO-010 · Gergo: anche gli esperti preferiscono il linguaggio semplice
- **Regola.** Ogni termine di settore deve superare due test: lo usa il cliente (nelle recensioni, nelle chiamate, nelle
  ricerche)? Ha un equivalente comune? Se il cliente non lo usa, sostituiscilo; se lo usa ma non tutti lo capiscono,
  spiegalo in 6–10 parole alla prima occorrenza. Massimo 1 termine non spiegato per sezione.
- **Perché funziona.** Shulman et al. (2020) e Bullock et al. (2019), stesso esperimento N = 650: il gergo riduce la
  fluency di elaborazione anche quando le definizioni sono fornite, abbassa l'interesse e aumenta la resistenza alla
  persuasione. NN/g: i professionisti esperti vogliono informazioni chiare e senza gergo inutile; per il web usare meno
  del 50% delle parole di un testo stampato.
- **Come si scrive.** 1) Estrai tutti i termini tecnici. 2) Confrontali con le parole del cliente (review mining, RS-).
  3) Sostituisci o spiega. 4) Nel B2B, tieni i termini che il buyer usa per cercare e confrontare (sono anche keyword).
- **Template.** `esempio nostro` `[Termine] ([spiegazione in 6–10 parole]).` → `"Sottomurazione (lo strato che blocca
  l'umidità che sale dal pavimento)"`.
- **Esempi reali.** GOV.UK: "Do not use formal or long words when easy or short ones will do" e la lista "words to avoid"
  (VO-016) ([archivio 2022](https://web.archive.org/web/2022/https://www.gov.uk/guidance/content-design/writing-for-gov-uk)).
  NN/g, *Plain Language Is for Everyone, Even Experts* (Loranger 2017, [nngroup.com](https://www.nngroup.com/articles/plain-language-experts/)).
- **In italiano.** Gli anglicismi di settore (lead, funnel, onboarding) vanno tenuti solo se il pubblico li usa (vedi
  IT); in B2C quasi mai.
- **Evidenza.** FORTE per il meccanismo (Shulman et al. 2020, *Journal of Language and Social Psychology*,
  [DOI](https://doi.org/10.1177/0261927X20902177); Bullock et al. 2019, *Public Understanding of Science*,
  [DOI](https://doi.org/10.1177/0963662519865687), contesto scientifico); PRACTITIONER per il web (NN/g).
- **Errori comuni.** Spiegare termini che il pubblico esperto conosce (sembra di parlare a principianti: NN/g lo nota
  come rischio); gergo interno dell'azienda (nomi di reparti, codici di piano).
- **Collegamenti.** CP-030, CP-065, RS-, VO-005, VO-016.
- **Fonti.** Shulman et al. (2020); Bullock et al. (2019); Loranger (2017), NN/g.

### VO-011 · Voce attiva e verbi al posto dei nomi
- **Regola.** Nel copy di vendita almeno il 90% delle frasi in forma attiva con soggetto chiaro; i passivi solo quando
  l'agente è irrilevante o sgradevole da nominare (es. "il pagamento è stato rifiutato" va bene se non vuoi dire "la tua
  banca"). Sostituisci le nominalizzazioni con verbi ("effettuare una verifica" → "verificare").
- **Perché funziona.** Le frasi attive sono più corte e più facili (fluency, VO-005). Orwell, regola iv: "Never use the
  passive where you can use the active". Mailchimp e GOV.UK lo impongono nelle style guide.
- **Come si scrive.** 1) Cerca "viene/vengono", "è stato", "si effettua", "-zione" seguito da "di". 2) Chiediti chi fa
  l'azione. 3) Metti chi fa all'inizio, preferibilmente "tu" o il prodotto.
- **Template.** `esempio nostro`
  `Da "La consegna viene effettuata entro 48 ore" → "Ti consegniamo entro 48 ore"`.
  `Da "È prevista la possibilità di recesso" → "Puoi annullare quando vuoi"`.
  `Da "L'attivazione del servizio avviene" → "Il servizio si attiva"`.
- **Esempi reali.** Mailchimp: "Use active voice. Avoid passive voice." ([styleguide.mailchimp.com](https://styleguide.mailchimp.com/voice-and-tone/));
  GOV.UK: "Use the active rather than passive voice. This will help us write concise, clear content."
- **In italiano.** Il passivo e il "si" impersonale sono la firma del burocratese italiano; il "si" passivante ("si
  consiglia") va riscritto con un soggetto ("ti consigliamo").
- **Evidenza.** CONVENZIONE (Orwell 1946, [Orwell Foundation](https://www.orwellfoundation.com/the-orwell-foundation/orwell/essays-and-other-works/politics-and-the-english-language/);
  Mailchimp; GOV.UK). Nessun A/B test isolato.
- **Errori comuni.** Passivi negli errori ("È stato riscontrato un errore") che nascondono la soluzione; trasformare tutto
  in imperativi aggressivi.
- **Collegamenti.** CP-089, VO-005, VO-012, CT-.
- **Fonti.** Orwell (1946); Mailchimp; GOV.UK.

## Marketese e parole da togliere

### VO-012 · Togli il marketese: affermazioni oggettive al posto delle lodi
- **Regola.** Nessun superlativo o aggettivo valutativo senza un fatto nella stessa frase. Conta gli aggettivi
  valutativi (migliore, leader, unico, eccezionale, rivoluzionario, innovativo, straordinario): massimo 1 ogni 150
  parole, e solo se dimostrato subito dopo.
- **Perché funziona.** Morkes & Nielsen (1997): la versione "oggettiva" della stessa pagina ha dato il 27% di usabilità
  in più rispetto al controllo promozionale; gli autori ipotizzano che "questioning the credibility of promotional
  statements may distract users from processing the meaning". Ogilvy: "Stay away from superlatives like 'Our product
  is the best in the world.' Gallup calls this Brag and Boast. It convinces nobody."
- **Come si scrive.** 1) Evidenzia ogni aggettivo valutativo. 2) Per ognuno chiediti: "lo posso dimostrare con un
  numero, un nome, un test?". 3) Se sì, scrivi il fatto e togli l'aggettivo. 4) Se no, togli tutto.
- **Template.** `esempio nostro`
  `Da "Il miglior servizio clienti del settore" → "Rispondiamo in media in 4 minuti. 4,8 su 5 da 2.300 recensioni".`
  `Da "Tecnologia rivoluzionaria" → "Il sensore misura 200 volte al secondo; quelli comuni 10".`
  `Da "Leader di mercato" → "Lo usano 1.400 studi dentistici in Italia".`
- **Esempi reali.** Controllo "marketese" nello studio NN/g: "Nebraska is filled with internationally recognized
  attractions that draw large crowds of people every year, without fail." Versione oggettiva: stessi dati, senza
  "internationally recognized" e "without fail" ([NN/g](https://www.nngroup.com/articles/how-users-read-on-the-web/)).
- **In italiano.** I superlativi assoluti in -issimo ("velocissimo", "convenientissimo") e "di altissima qualità" sono il
  marketese italiano tipico.
- **Evidenza.** PRACTITIONER. Morkes & Nielsen (1997), 51 utenti, sito turistico, misura di usabilità (non di
  conversione): concisa +58%, scansionabile +47%, oggettiva +27%, combinata +124%; in un altro progetto la riscrittura di
  pagine Sun ha dato +159% ([nngroup.com](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/)).
  Vedi CP-067.
- **Errori comuni.** Togliere i superlativi e lasciare il vuoto (nessun fatto al loro posto); confondere "oggettivo" con
  "freddo".
- **Collegamenti.** CP-026, CP-067, VO-008, VO-013, PF-.
- **Fonti.** Morkes & Nielsen (1997); Nielsen (1997); Ogilvy (1983), cap. 7.

### VO-013 · Taglia metà delle parole (concisione)
- **Regola.** La prima stesura si accorcia del 25–50% in revisione, senza perdere nessun fatto. Obiettivo operativo: la
  versione finale ha circa metà delle parole che useresti in un testo stampato equivalente.
- **Perché funziona.** Nello studio Morkes & Nielsen la versione concisa, "with about half the word count as the control
  condition", ha dato il 58% di usabilità in più. NN/g raccomanda "half the word count (or less) than conventional
  writing" e, per il web, "fewer than 50% of the words you would use in a printed publication". Sugarman, Axiom 14:
  "In the editing process, you refine your copy to express exactly what you want to express with the fewest words."
- **Come si scrive.** Ordine dei tagli: 1) frasi che ripetono la headline; 2) introduzioni ("In questa pagina
  scoprirai"); 3) aggettivi e avverbi; 4) frasi su di te senza beneficio; 5) doppioni ("semplice e facile"); 6) cautele
  inutili ("in un certo senso"). Orwell, regola iii: "If it is possible to cut a word out, always cut it out."
- **Template.** `esempio nostro` `Da "Il nostro obiettivo è quello di fornire ai nostri clienti soluzioni che siano in
  grado di semplificare la gestione quotidiana" (20 parole) → "Ti semplifichiamo la gestione di tutti i giorni" (8)`.
- **Esempi reali.** Paragrafo "concise" dello studio: "In 1996, six of the best-attended attractions in Nebraska were
  Fort Robinson State Park, Scotts Bluff National Monument…" ([NN/g](https://www.nngroup.com/articles/how-users-read-on-the-web/)).
- **In italiano.** Gli sprechi tipici italiani: "al fine di" (per), "nel caso in cui" (se), "è possibile" (puoi),
  "andare a + infinito" ("andiamo a vedere" → "vediamo"), "un attimino".
- **Evidenza.** PRACTITIONER (Morkes & Nielsen 1997, usabilità; NN/g Loranger 2017); CONVENZIONE (Sugarman, Orwell).
  Il taglio non va confuso con l'accorciamento della pagina: per prodotti complessi una pagina lunga può vincere (LD-018).
- **Errori comuni.** Tagliare i fatti invece delle parole; stile telegrafico senza verbi.
- **Collegamenti.** CP-067, LD-018, VO-012, VO-027.
- **Fonti.** Morkes & Nielsen (1997); Sugarman (2006), cap. 17; Orwell (1946).

### VO-014 · Le "landing page words": verbi gonfiati da sostituire
- **Regola.** Vietati in headline, sub e CTA, salvo test che li premi: sbloccare, liberare (il potenziale), potenziare,
  elevare, rivoluzionare, trasformare (senza oggetto concreto), ottimizzare (senza numero), sfruttare, abilitare,
  "portare al livello successivo", "esperienza senza interruzioni", "soluzioni" (come sostantivo vago), "ecosistema".
  Ogni verbo del beneficio deve descrivere un'azione che il cliente farebbe o vedrebbe.
- **Perché funziona.** Sono parole che "real people don't use" (Marketing Examples, CP-064) e che il lettore riconosce
  come pubblicità, attivando lo scetticismo (marketese, VO-012). Sono anche parole che i modelli linguistici usano in
  eccesso (VO-019) e quindi segnalano testo generico.
- **Come si scrive.** 1) Cerca la lista nel testo. 2) Per ogni occorrenza chiediti "cosa fa concretamente il cliente?".
  3) Scrivi quel verbo.
- **Template.** `esempio nostro`
  `"Sblocca il potenziale del tuo team" → "Il tuo team chiude i ticket in metà tempo"`.
  `"Eleva la tua esperienza di acquisto" → "Trovi la taglia giusta al primo ordine"`.
  `"Soluzioni innovative per il tuo business" → "Fatture elettroniche in 2 clic, anche dal telefono"`.
- **Esempi reali.** Marketing Examples: "Unlock, unleash, enhance, exceed, empower, supercharge… Real people don't use
  them" ([marketingexamples.com](https://marketingexamples.com/copywriting/tips), riportato in CP-064). GOV.UK vieta
  "empower", "leverage", "deliver" per concetti astratti, "foster", "robust" (VO-016).
- **In italiano.** I calchi più diffusi: "potenziare", "efficientare", "implementare", "massimizzare", "a 360 gradi",
  "valore aggiunto", "eccellenza".
- **Evidenza.** CONVENZIONE (Marketing Examples, GOV.UK). Nessun A/B test pubblico che isoli questi verbi.
- **Errori comuni.** Sostituirli con sinonimi altrettanto vaghi ("migliorare la tua vita").
- **Collegamenti.** CP-064, CP-067, VO-012, VO-016, VO-019, HL-, CT-.
- **Fonti.** Marketing Examples; GOV.UK (archivio 2022).

### VO-015 · Entusiasmo: la misura giusta
- **Regola.** Massimo 1 punto esclamativo per pagina (0 nelle pagine B2B e nei settori a rischio), mai nelle headline
  di prezzo o garanzia. L'entusiasmo si esprime con il fatto ("venduto in 3 giorni"), non con la punteggiatura o le
  maiuscole.
- **Perché funziona.** Nella dimensione "entusiasta–misurato" dello studio NN/g il tono entusiasta e informale ha
  aumentato la simpatia ma, nelle categorie serie, ridotto la fiducia (VO-002). Il marketese è in larga parte
  entusiasmo non dimostrato (VO-012).
- **Come si scrive.** 1) Cerca "!" e maiuscolo. 2) Sostituisci con il dato. 3) Lascia l'esclamativo solo dove il
  lettore lo direbbe (conferma di un ordine, messaggio di benvenuto).
- **Template.** `esempio nostro` `"Offerta incredibile!!!" → "-30% fino a domenica"` · `"Grazie!" (thank-you page) → ok`.
- **Esempi reali.** GOV.UK sulle maiuscole: "DO NOT USE BLOCK CAPITALS FOR LARGE AMOUNTS OF TEXT. IT'S HARD TO READ."
  Ogilvy: "Capital letters are extremely difficult to read" (cap. 7).
- **In italiano.** I doppi e tripli esclamativi sono più frequenti nel copy italiano delle PMI: vanno tolti tutti.
- **Evidenza.** CONVENZIONE; PRACTITIONER per l'effetto del tono (NN/g 2016).
- **Errori comuni.** Entusiasmo forzato in email di recupero ("Ehi! Hai dimenticato qualcosa!!").
- **Collegamenti.** CP-089, VO-002, VO-012.
- **Fonti.** NN/g (2016); GOV.UK; Ogilvy (1983).

### VO-016 · Lista di sostituzione (plain language)
- **Regola.** Ogni progetto ha una lista di sostituzioni "parola → alternativa" di almeno 20 voci, applicata con cerca e
  sostituisci in revisione. Parti dalla lista GOV.UK e aggiungi il gergo del settore e le parole vietate del brand.
- **Perché funziona.** Le parole lunghe, astratte o burocratiche riducono la fluency (VO-005) e sono correlate a meno
  conversioni (VO-006). Una lista rende la revisione meccanica e ripetibile.
- **Come si scrive.** 1) Copia la lista base. 2) Aggiungi parole dal corpus del cliente: quelle che il cliente usa
  restano (VOC). 3) Applica. 4) Ricontrolla il senso: alcune parole hanno usi legittimi ("deliver" per le pizze, dice
  GOV.UK).
- **Template.** `esempio nostro` Lista base italiana:
  `effettuare → fare` · `usufruire → usare` · `procedere a → [verbo]` · `al fine di → per` · `nel caso in cui → se` ·
  `in merito a → su` · `qualora → se` · `implementare → introdurre, attivare` · `problematica → problema` ·
  `tempistica → tempi, quando` · `funzionalità → funzione` · `soluzione → [cosa è]` · `ottimale → migliore (per chi?)` ·
  `garantire → [promessa concreta]` · `a 360 gradi → completo (cosa include?)` · `sinergia → [chi lavora con chi]` ·
  `customer care → assistenza` · `step → passo` · `focalizzarsi → concentrarsi` · `mission → [cosa fate]`.
- **Esempi reali.** GOV.UK "words to avoid": "agenda… use 'plan'", "collaborate, use 'work with'", "deliver… pizzas,
  post and services are delivered - not abstract concepts like improvements", "empower, use 'allow'", "facilitate, say
  something specific", "leverage… use 'influence' or 'use'", "robust (unless talking about a sturdy object)"
  ([GOV.UK A to Z, archivio 2022](https://web.archive.org/web/2022/https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style)).
- **In italiano.** La lista italiana va integrata con quella di IT; utile anche il Vocabolario di base di De Mauro come
  riferimento per le parole comuni (vedi IT).
- **Evidenza.** CONVENZIONE (GOV.UK, governo britannico; "Plain English is mandatory for all of GOV.UK").
- **Errori comuni.** Sostituire termini che il cliente usa per cercare; lista mai aggiornata.
- **Collegamenti.** CP-065, VO-005, VO-010, VO-014, IT-, RS-.
- **Fonti.** GOV.UK Style guide A to Z, "Words to avoid".

### VO-017 · Parole del brand e parole vietate: il lessico controllato
- **Regola.** MESSAGING.md elenca 10–20 parole "nostre" (quelle del cliente e del posizionamento) e 10–20 vietate;
  tutte le pagine le rispettano. Per i nomi di offerta, piani e problema si testano almeno 2 alternative con il pubblico
  prima di scegliere.
- **Perché funziona.** Luntz (CP-063): conta "what people hear", e il nome scelto inquadra la decisione (framing
  lessicale, FD-). La ripetizione coerente degli stessi termini aumenta familiarità e credibilità (CP-080).
- **Come si scrive.** 1) Estrai dalle recensioni e dalle interviste i termini ricorrenti (RS-). 2) Scegli il nome del
  problema, del metodo e del risultato. 3) Vieta i sinonimi in concorrenza (se il prodotto si chiama "piano", non
  chiamarlo anche "abbonamento" e "pacchetto"). 4) Testa i nomi con un panel o un sondaggio a scelta.
- **Template.** `esempio nostro` `Problema: "[parola del cliente]" (non "[parola nostra]")` · `Metodo: "[nome]"` ·
  `Risultato: "[parola]"` · `Vietate: [lista]`.
- **Esempi reali.** Luntz, caso "death tax" vs "estate tax" riportato in CP-063 (Wikipedia, [Frank Luntz](https://en.wikipedia.org/wiki/Frank_Luntz)).
- **In italiano.** Decidi una volta tra italiano e inglese per ogni termine ("abbonamento" o "membership"), poi non
  alternare.
- **Evidenza.** CONVENZIONE (Luntz); FORTE per la ripetizione (CP-080).
- **Errori comuni.** Variare i sinonimi per "eleganza" (in un sito di vendita confonde; è anche un tic da LLM, VO-021).
- **Collegamenti.** CP-063, CP-080, CP-086, RS-, VO-016, VO-021.
- **Fonti.** Luntz (2007), *Words That Work*.

### VO-018 · Frasi fatte del copy italiano da evitare
- **Regola.** Vietate in qualsiasi blocco, salvo citazione di un cliente: "a 360 gradi", "chiavi in mano" (se non è
  letterale), "qualità e professionalità", "esperienza pluriennale" (dì quanti anni), "siamo leader", "al vostro
  servizio", "non perdere questa occasione", "imperdibile", "offerta unica", "il partner ideale", "su misura per te"
  (se non c'è personalizzazione reale), "a portata di clic", "tutto ciò di cui hai bisogno".
- **Perché funziona.** Sono generiche (passano il "swap test": vanno bene per qualsiasi concorrente, VO-027) e
  promozionali (VO-012). Il lettore le salta.
- **Come si scrive.** 1) Cerca la lista. 2) Sostituisci con il fatto ("esperienza pluriennale" → "dal 2004, 3.100
  impianti installati"). 3) Se non c'è un fatto, la frase non serve.
- **Template.** `esempio nostro` `"Professionalità e cortesia" → "Arriviamo all'ora detta. Se tardiamo più di 15 minuti,
  l'uscita non la paghi"`.
- **Esempi reali.** Nessuna fonte di test: lista nostra costruita sui principi di VO-012 e VO-016.
- **In italiano.** È la scheda italiana per eccellenza; IT può aggiungere le espressioni settoriali.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** Sostituirle con varianti ("professionalità e passione").
- **Collegamenti.** CP-026, CP-067, VO-012, VO-027, IT-.
- **Fonti.** Principi di Morkes & Nielsen (1997) e GOV.UK; lista nostra.

## AI-slop: i tic dei testi generati

### VO-019 · Lessico da LLM: le parole che segnalano testo generato
- **Regola.** In revisione cerca e sostituisci le parole che i modelli linguistici usano in eccesso. Inglese: delve,
  underscore, showcase, intricate, meticulous, commendable, pivotal, realm, tapestry, testament, crucial, foster,
  bolster, garner, landscape (astratto), "navigate the complexities". Italiano (equivalenti tipici, lista nostra):
  "approfondire" usato come riempitivo, "cruciale", "fondamentale", "panorama", "ecosistema", "sinergia", "tassello",
  "un vero e proprio", "a tutto tondo", "nel cuore di", "intrinseco", "testimonianza di". Soglia: zero in headline, sub e
  CTA; massimo 1 ogni 300 parole nel body.
- **Perché funziona.** Kobak et al. (2025): su oltre 15 milioni di abstract PubMed, dopo ChatGPT è esploso l'uso di
  "style words" (delves, underscores, showcasing, potential, crucial…); almeno il 13,5% degli abstract 2024 è passato per
  un LLM, fino al 40% in alcuni sottogruppi; 379 parole di stile in eccesso nel 2024, il 66% verbi. Liang et al. (2024):
  nelle peer review di ICLR 2024 "commendable", "meticulous" e "intricate" sono diventate 9,8, 34,7 e 11,2 volte più
  probabili. Kirk & Givi (2025, 7 esperimenti preregistrati): quando i consumatori credono che un messaggio emotivo sia
  scritto da un'AI, passaparola positivo e fedeltà calano, per minore autenticità percepita; l'effetto si attenua per i
  messaggi fattuali. Quindi il lessico da LLM costa soprattutto nelle parti emotive (storia, lettera del fondatore,
  email personali).
- **Come si scrive.** 1) Tieni la lista come regex di revisione. 2) Sostituisci con il verbo concreto ("delve into" →
  "vediamo"; "cruciale" → di' perché conta). 3) Rileggi le parti emotive ad alta voce (VO-027): se suonano da comunicato,
  riscrivile a mano.
- **Template.** `esempio nostro`
  `Da "Approfondiamo insieme il panorama in continua evoluzione del fisco" → "Le 3 regole fiscali che cambiano a gennaio".`
  `Da "Un tassello fondamentale della tua strategia" → "Ti porta il 30% delle vendite"`.
  `Da "Nel cuore delle Dolomiti" → "A 1.400 metri, 20 minuti da Cortina"`.
- **Esempi reali.** Esempi di abstract reali 2023 citati da Kobak et al.: "By meticulously delving into the intricate web
  connecting […] and […], this comprehensive chapter takes a deep dive…"; "A comprehensive grasp of the intricate
  interplay between […] and […] is pivotal…" ([arXiv 2406.07016](https://arxiv.org/abs/2406.07016)). Elenco "AI
  vocabulary" curato dai redattori di Wikipedia ([Wikipedia:Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)).
- **In italiano.** Le liste inglesi non si traducono parola per parola: l'italiano generato ha i suoi tic (vedi sopra e
  IT). Il criterio resta: parola astratta, solenne, non necessaria.
- **Evidenza.** FORTE per la sovra-rappresentazione lessicale (Kobak et al. 2025, *Science Advances*,
  [DOI](https://doi.org/10.1126/sciadv.adt3813); Liang et al. 2024, [arXiv 2403.07183](https://arxiv.org/abs/2403.07183)) e
  per il costo della percezione di autorialità AI sui messaggi emotivi (Kirk & Givi 2025, *Journal of Business Research*,
  [DOI](https://doi.org/10.1016/j.jbusres.2024.114984); abstract del [preprint](https://osf.io/preprints/psyarxiv/fq9d7)
  verificato). Nessun studio pubblico misura direttamente la conversione di landing con o senza questo lessico. Juzek &
  Ward (2024) indicano il RLHF come causa probabile dell'eccesso di "delve" ([arXiv 2412.11385](https://arxiv.org/abs/2412.11385)).
- **Errori comuni.** Cercare solo "delve" e lasciare la struttura generica; sostituire con sinonimi altrettanto solenni.
- **Collegamenti.** CP-064, VO-014, VO-020, VO-021, VO-027.
- **Fonti.** Kobak, González-Márquez, Horvát & Lause (2025); Liang et al. (2024); Kirk & Givi (2025); Juzek & Ward (2024); Wikipedia.

### VO-020 · Strutture da LLM: parallelismi negativi, triadi, em-dash
- **Regola.** Nel testo finale: massimo 1 costruzione "non è X, è Y" / "non solo X, ma anche Y" per pagina; nessuna
  triade aggettivale ritmata ("semplice, veloce e sicuro") se non ci sono davvero tre fatti con prova; massimo 1 trattino
  lungo (—) ogni 200 parole, e mai con spazi attorno in funzione di virgola; nessuna frase finale "riassuntiva" a ogni
  paragrafo.
- **Perché funziona.** La guida dei redattori di Wikipedia documenta, con esempi reali, che gli LLM abusano di
  "negative parallelisms" ("Not only … but …", "It is not just …, it's …"), della "rule of three" ("adjective,
  adjective, adjective") per far sembrare completa un'analisi superficiale, e degli em-dash "in a formulaic, pat way,
  often mimicking 'punched up' sales-like writing". Sono segnali riconoscibili dal lettore e, per Kirk & Givi (VO-019),
  la percezione di testo da AI riduce l'efficacia dei messaggi emotivi.
- **Come si scrive.** 1) Cerca "non è", "non solo", "—", gruppi di tre aggettivi con "e" finale. 2) Per i parallelismi:
  tieni solo l'affermazione positiva con il fatto. 3) Per le triadi: tieni l'elemento con la prova più forte o
  trasforma in lista con numeri. 4) Per gli em-dash: sostituisci con punto, virgola, due punti o parentesi.
- **Template.** `esempio nostro`
  `Da "Non è solo un software, è un partner per la tua crescita" → "Il software ti segnala ogni fattura scaduta il giorno dopo"`.
  `Da "Semplice, veloce e sicuro" → "Si attiva in 4 minuti. I dati restano su server in Italia"`.
  `Da "La nostra pasta — fatta a mano — è unica" → "La nostra pasta è tirata a mano, 40 kg al giorno"`.
- **Esempi reali.** Esempi reali dalla pagina Wikipedia: "This choice of language is not only dismissive but also
  unnecessarily harsh"; "Preserving this endemic species is vital not only for ecological diversity but also for…"; la
  triade "debate about authenticity, consent, and the psychological effects…"
  ([Wikipedia:Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)).
- **In italiano.** L'em-dash non è tipografia italiana corrente per gli incisi: in italiano si usa la lineetta (–) con
  spazi o le virgole (vedi IT). Un testo italiano pieno di "—" è un segnale doppio (traduzione + generazione).
- **Evidenza.** CONVENZIONE (osservazione editoriale con esempi, non studio quantitativo; la pagina avverte che i segni
  vanno usati in combinazione e non da soli). L'effetto sulla conversione non è misurato.
- **Errori comuni.** Sostituire "non solo… ma anche" con "oltre a… anche" (stessa struttura); togliere tutte le liste da
  tre anche quando i fatti sono tre.
- **Collegamenti.** CP-081, VO-019, VO-021, LD-012.
- **Fonti.** Wikipedia, *Signs of AI writing* (consultata 2026); Kirk & Givi (2025).

### VO-021 · Altri tic: enfasi sull'importanza, variazione elegante, chiusure morali
- **Regola.** Togli: 1) frasi che gonfiano l'importanza ("rappresenta una svolta", "segna un punto di svolta",
  "testimonia l'impegno"); 2) sinonimi a rotazione per lo stesso oggetto (il prodotto chiamato in 4 modi); 3) frasi di
  chiusura che riassumono o moralizzano il paragrafo ("In definitiva, la qualità fa la differenza"); 4) apertura con
  scenario generico ("Nel mondo frenetico di oggi", "In un'epoca in cui").
- **Perché funziona.** Wikipedia documenta come tic tipici "Undue emphasis on significance, legacy, and broader trends"
  ("stands/serves as", "is a testament/reminder", "a pivotal/vital role", "evolving landscape") e la "elegant variation"
  dovuta alla penalità di ripetizione. Nel copy di vendita la ripetizione dello stesso nome aiuta (CP-080, VO-017); i
  preamboli generici sono le aperture "ovvie" che Ogilvy e Caples indicano come causa di non lettura (LD-010).
- **Come si scrive.** 1) Leggi l'ultima frase di ogni paragrafo: se si può togliere senza perdere un fatto, toglila.
  2) Scegli un solo nome per prodotto, metodo e problema. 3) Cancella la prima frase se è un'osservazione sul mondo.
- **Template.** `esempio nostro`
  `Da "Nel mondo frenetico di oggi, trovare tempo per cucinare è una sfida" → "Ceni alle 21 e non hai voglia di cucinare"`.
  `Da "Questo traguardo testimonia il nostro impegno verso l'eccellenza" → (cancella)`.
- **Esempi reali.** Esempio Wikipedia: "the temple stands as a counter-symbol, emphasizing unity, togetherness, and
  transcendent faith" ([Wikipedia:Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)).
  Caples, esempio di apertura da evitare: "This is an age of beauty ... charm ... style" (*Tested Advertising Methods*,
  cap. 9 "How to write the first paragraph").
- **In italiano.** Tic italiani: "In un panorama in continua evoluzione", "Nell'era digitale", "Non è un caso che",
  "Ecco perché" a fine paragrafo, "Insomma," come riassunto.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** Sostituire il preambolo con una domanda retorica generica ("Ti sei mai chiesto…?").
- **Collegamenti.** CP-080, LD-010, VO-017, VO-019, VO-020.
- **Fonti.** Wikipedia (2026); Caples, cap. 9.

### VO-022 · Usare un LLM per il copy: cosa fargli fare e cosa no
- **Regola.** Usa l'LLM per: varianti di headline e CTA da testare, riassunti di VOC, controllo di coerenza, ricerca di
  obiezioni, prima stesura di sezioni fattuali (FAQ, specifiche). Non usarlo senza riscrittura per: storia, lettera del
  fondatore, email personali, testimonial (mai generati: sono falsi). Dopo ogni bozza generata applica VO-019…VO-021 e
  la revisione VO-026.
- **Perché funziona.** Kirk & Givi (2025): l'effetto negativo della percezione di autorialità AI è forte sui messaggi
  emotivi e si attenua per quelli fattuali e quando l'AI ha solo editato il testo. Le parti fattuali tollerano meglio
  l'aiuto; quelle emotive no.
- **Come si scrive.** 1) Dai al modello il materiale vero (VOC, dati, prove) e chiedi varianti, non "scrivi una landing".
  2) Vieta nel prompt la lista di VO-019 e le strutture di VO-020. 3) Riscrivi a mano le frasi emotive. 4) Verifica ogni
  numero e nome: i modelli inventano.
- **Template.** `esempio nostro` Prompt di vincolo:
  `"Usa solo i fatti di questo elenco. Frasi sotto 18 parole. Nessun 'non è X, è Y', nessuna triade di aggettivi, nessun
  trattino lungo, nessuna di queste parole: [lista]. Dammi 10 varianti di headline diverse per tipo (promessa, domanda,
  numero, storia)."`
- **Esempi reali.** Kirk & Givi, abstract: l'effetto "is attenuated for factual (vs. emotional) messages… when an AI
  only edits the communication" ([preprint](https://osf.io/preprints/psyarxiv/fq9d7)).
- **In italiano.** I modelli scrivono un italiano più formale e più lungo del necessario e calcano l'inglese
  ("fare la differenza", "al prossimo livello"): controlla con il Gulpease (VO-009) e IT.
- **Evidenza.** FORTE per l'effetto di autorialità percepita (Kirk & Givi 2025, 7 esperimenti preregistrati,
  [DOI](https://doi.org/10.1016/j.jbusres.2024.114984)); CONVENZIONE per il flusso di lavoro.
- **Errori comuni.** Pubblicare testimonial o numeri generati; chiedere "rendilo più persuasivo" (aumenta il marketese).
- **Collegamenti.** VO-019, VO-020, VO-021, VO-026, PF-, RS-.
- **Fonti.** Kirk & Givi (2025).

## Parole che spingono: certezza, figure, emozioni

### VO-023 · Certezza nelle affermazioni principali, cautele nelle note
- **Regola.** Headline, sub, bullet di beneficio e CTA non contengono "potrebbe", "forse", "aiuta a", "contribuisce a",
  "può migliorare". Ciò che è dimostrato si afferma al presente; i limiti reali vanno in una frase separata vicino alla
  prova o nelle note, non diluiti nella promessa.
- **Perché funziona.** Pezzuti, Leonhardt & Warren (2021, CP-059): messaggi con parole di certezza ricevono più like,
  commenti e condivisioni, mediati dal potere percepito della fonte. Le cautele multiple riducono anche la fluency
  (VO-005).
- **Come si scrive.** 1) Cerca i modali e i verbi di attenuazione. 2) Se il fatto è dimostrato, togli l'attenuazione.
  3) Se non è dimostrato, cambia la promessa con una più piccola ma certa. 4) Metti il limite in una frase sua ("Funziona
  su pelli normali e grasse. Su pelli molto secche serve anche la crema B.").
- **Template.** `esempio nostro`
  `Da "Può aiutarti a ridurre i costi" → "Riduce i costi di spedizione del 12% in media (dati 2025, 340 negozi)"`.
  `Da "Potresti vedere risultati già dopo qualche settimana" → "I primi risultati si vedono in 3–4 settimane"`.
- **Esempi reali.** Esempio CP-059 e GOV.UK sull'obbligo legale: "If you're talking about a legal requirement, use
  'must'" ([archivio 2022](https://web.archive.org/web/2022/https://www.gov.uk/guidance/content-design/writing-for-gov-uk)).
- **In italiano.** Il condizionale di cortesia ("potremmo offrirle") è frequente nel B2B italiano: nei benefici va tolto,
  nelle richieste al cliente può restare.
- **Evidenza.** FORTE (Pezzuti et al. 2021, *Journal of Interactive Marketing* 53, [DOI](https://doi.org/10.1016/j.intmar.2020.06.005);
  contesto social, non landing).
- **Errori comuni.** Certezza su affermazioni non dimostrabili (rischio legale e di rimborsi); togliere le cautele anche
  dove sono parte dell'offerta (condizioni della garanzia).
- **Collegamenti.** CP-059, BN-, OF-, VO-008.
- **Fonti.** Pezzuti, Leonhardt & Warren (2021).

### VO-024 · Figure retoriche: rima, ripetizione, metafore, con misura
- **Regola.** Usa rima o allitterazione solo per slogan, claim di sezione e nomi (massimo 1–2 per pagina); ripeti la
  promessa principale con le stesse parole 3–4 volte nella pagina (headline, metà, chiusura, P.S.); usa metafore solo se
  il pubblico le capisce senza spiegazione e mai per spiegare il meccanismo tecnico, dove serve il fatto.
- **Perché funziona.** McGlone & Tofighbakhsh (2000, CP-081): gli aforismi in rima sono giudicati più veri delle stesse
  frasi senza rima. Ripetizione → illusory truth effect, meta-analisi su 51 studi (CP-080, Dechêne et al. 2010). Per le
  metafore l'evidenza è mista: Ogilvy sconsiglia le analogie ("Gallup has found that they are widely misunderstood"); in
  recensioni di prodotti edonici il linguaggio figurato migliora gli atteggiamenti, in quelli utilitari no (Kronrod &
  Danziger 2013).
- **Come si scrive.** 1) Definisci la frase-promessa canonica. 2) Ripetila identica in 3–4 punti. 3) Se usi una metafora,
  tienila in prodotti edonici (cibo, viaggi, moda) e nelle parti emotive; nei prodotti utilitari (software, assicurazioni)
  usa il fatto.
- **Template.** `esempio nostro`
  `Claim in rima per un prodotto edonico: "Cotto a legna, servito a tavola in 10 minuti".`
  `Ripetizione: headline "Fatture in 2 clic" → sezione 3 "Per questo bastano 2 clic" → chiusura "2 clic, ogni mese".`
- **Esempi reali.** McGlone & Tofighbakhsh: "What sobriety conceals, alcohol reveals" vs "…unmasks" (CP-081). Ogilvy, caso
  della crema: "Just as plants require moisture, so too does your skin… readers don't complete the equation" (cap. 7).
- **In italiano.** La rima in italiano è facile e rischia di sembrare filastrocca: limitarla ai claim. Le metafore
  calcistiche e militari ("fare goal", "conquistare il mercato") sono frasi fatte.
- **Evidenza.** FORTE per ripetizione (Dechêne et al. 2010, [DOI](https://doi.org/10.1177/1088868309352251)) e rima
  ([DOI](https://doi.org/10.1111/1467-9280.00282)); FORTE ma contestuale per il linguaggio figurato (Kronrod & Danziger
  2013, *JCR* 40(4), [DOI](https://doi.org/10.1086/671998), su recensioni dei consumatori); CONVENZIONE per il consiglio di
  Ogilvy.
- **Errori comuni.** Metafore miste; giochi di parole che costringono a rileggere; ripetizione con sinonimi (perde
  l'effetto, VO-017).
- **Collegamenti.** CP-080, CP-081, CP-082, VO-017, VO-021.
- **Fonti.** McGlone & Tofighbakhsh (2000); Dechêne et al. (2010); Kronrod & Danziger (2013); Ogilvy (1983).

### VO-025 · Emozioni nelle parole: speranza ed eccitazione per tenere, ansia dosata, niente tristezza
- **Regola.** Nelle sezioni che devono trattenere (lead, benefici, storia) usa parole di speranza, eccitazione,
  anticipazione; l'ansia solo nel paragrafo del problema e subito seguita dalla soluzione; evita parole tristi o
  rassegnate. L'emozione viene dopo chiarezza e lunghezza: prima sistema leggibilità e numero di parole (VO-006).
- **Perché funziona.** Berger, Moe & Schweidel (2023, CP-060): su 600.000 sessioni di lettura, "anxious, exciting, and
  hopeful language holds attention while sad language discourages it". Unbounce 2020: "our analysis didn't show as strong
  a relationship between emotions and conversion rates as it does with reading ease or word count".
- **Come si scrive.** 1) Nel paragrafo del problema: una frase di ansia concreta ("la multa arriva a 90 giorni"). 2) Subito
  la speranza concreta ("ma si evita con un controllo da 10 minuti"). 3) Elimina parole come "purtroppo", "rassegnarsi",
  "triste", "deludente" fuori dalle citazioni dei clienti.
- **Template.** `esempio nostro` `[Ansia concreta in 1 frase]. [Speranza concreta in 1 frase con tempo o numero].`
- **Esempi reali.** Unbounce 2020 per settore: per l'e-commerce "joy and anticipation are likely the best emotions to
  infuse into copy" ([archivio](http://web.archive.org/web/20210104050820/https://unbounce.com/conversion-benchmark-report/)).
- **In italiano.** Il registro emotivo italiano sopporta meno l'enfasi: "speranza" si scrive con fatti futuri
  ("da lunedì") più che con aggettivi.
- **Evidenza.** FORTE per l'attenzione (Berger, Moe & Schweidel 2023, *Journal of Marketing*,
  [DOI](https://doi.org/10.1177/00222429231152880)); PRACTITIONER e debole per la conversione (Unbounce, correlazioni con
  lessico EmoLex).
- **Errori comuni.** Riempire la pagina di parole emotive dalle liste di "power words" (Unbounce stesso sconsiglia lo
  "stuffing"); paura senza via d'uscita (EM-011).
- **Collegamenti.** CP-060, CP-064, EM-011, LD-004, VO-006.
- **Fonti.** Berger, Moe & Schweidel (2023); Unbounce (2020).

## Revisione

### VO-026 · Revisione in 6 passaggi (checklist)
- **Regola.** Nessun copy va in pagina senza 6 passaggi separati, in quest'ordine: 1) struttura (lead giusto per il
  traffico, ordine delle domande, sottotitoli che raccontano: LD-009, LD-017, LD-019); 2) "E quindi?" su ogni frase di
  beneficio (CP-029); 3) concretezza e prove (ogni affermazione ha un fatto: VO-008, VO-012); 4) taglio del 25–50%
  (VO-013; base: Morkes & Nielsen, [NN/g](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/)); 5) lessico (sostituzioni, parole vietate, tic da LLM: VO-016, VO-019…VO-021); 6) lettura ad alta voce e
  misura di leggibilità (VO-006, VO-009, VO-027).
- **Perché funziona.** Ogni passaggio cerca un tipo di errore diverso; farli insieme li fa saltare. Sugarman descrive la
  revisione come la fase in cui si fa la differenza tra copy normale e copy che vende (cap. 17); Halbert propone la
  lettura ad alta voce ripetuta finché il testo è "completely smooth".
- **Come si scrive.** Stampa o esporta il testo; un passaggio per volta; segna le modifiche; dopo il passaggio 6 lascia
  il testo almeno qualche ora e rileggi.
- **Template.** `esempio nostro` Checklist da incollare nel documento:
  `[ ] Lead coerente con la consapevolezza del traffico` · `[ ] Solo sottotitoli = storia completa` · `[ ] Ogni beneficio
  passa "E quindi?"` · `[ ] Ogni affermazione ha numero/nome/prova` · `[ ] Parole −25% almeno` · `[ ] 0 parole vietate`
  · `[ ] ≤ 1 "non è X, è Y"; 0 triadi decorative; ≤ 1 — ogni 200 parole` · `[ ] Gulpease ≥ [obiettivo] / Flesch ≥
  [obiettivo]` · `[ ] Letto ad alta voce senza inciampi` · `[ ] Tutti i numeri verificati con fonte`.
- **Esempi reali.** Sugarman, Axiom 14 (cap. 17) e Halbert, *Boron Letters* cap. 22 (lettura ad alta voce).
- **In italiano.** Aggiungi un passaggio di controllo su accordi, accenti e apostrofi (errori frequenti: "qual'è", "un
  pò"), registro tu/lei coerente (IT).
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** Revisione solo ortografica; revisione fatta subito dopo la scrittura.
- **Collegamenti.** CP-029, LD-009, LD-017, LD-019, VO-006…VO-021, VO-027, VO-028.
- **Fonti.** Sugarman (2006), cap. 17; Halbert, *Boron Letters*, cap. 22.

### VO-027 · Lettura ad alta voce e "swap test"
- **Regola.** Due test finali obbligatori. 1) Lettura ad alta voce dell'intero testo: ogni punto in cui si inciampa,
  si rallenta o si riprende fiato a metà frase viene riscritto, poi si rilegge da capo. 2) Swap test: sostituisci il nome
  del brand con quello del concorrente principale; ogni frase che resta vera va riscritta con un fatto specifico del
  brand (o tolta).
- **Perché funziona.** Halbert: "when you read your copy out loud… you will verbally stumble over all the places that are
  not smooth. Then, of course, what you do, is rewrite the rough spots and read the copy out loud again" (CP-089). Lo swap
  test applica la differenziazione (CP-091, CP-094) a livello di frase: le frasi intercambiabili non danno al lettore una
  ragione per scegliere.
- **Come si scrive.** 1) Leggi con un timer: se una frase non si dice in un fiato, spezzala. 2) Per lo swap test usa cerca
  e sostituisci sul nome; evidenzia le frasi rimaste vere. 3) Per ognuna aggiungi un fatto che solo tu puoi dire (numero,
  metodo con nome, persona, luogo, garanzia diversa).
- **Template.** `esempio nostro` `Frase che passa lo swap: "Qualità e assistenza al primo posto" → riscritta: "Ogni
  caldaia la installa uno dei nostri 6 tecnici, non un subappalto; il numero di Marco te lo diamo il giorno stesso"`.
- **Esempi reali.** Halbert, *The Boron Letters*, cap. 22 ([archive.org](https://archive.org/details/the-boron-letters-gary-c.-halbert)).
- **In italiano.** La lettura ad alta voce smaschera subito il burocratese e i calchi; leggere con l'accento del pubblico
  (registro regionale) aiuta per i servizi locali.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** Leggere a mente "a voce alta"; fare lo swap test solo sulla headline.
- **Collegamenti.** CP-089, CP-091, CP-094, VO-018, VO-026.
- **Fonti.** Halbert (1984), *The Boron Letters*.

### VO-028 · Test "E quindi?" e la scala feature → beneficio → risultato
- **Regola.** Ogni frase che descrive una caratteristica deve arrivare, nella stessa frase o nella successiva, al
  beneficio e possibilmente al risultato misurabile. Chiedi "e quindi?" finché la risposta è una cosa che il cliente
  vuole (tempo, soldi, sicurezza, status, sollievo); fermati lì, non oltre.
- **Perché funziona.** Il cliente compra risultati, non caratteristiche (CP-028, CP-029, CP-090); Ogilvy: "Tell your reader
  what your product will do for him or her".
- **Come si scrive.** 1) Scrivi la feature. 2) "E quindi?" → beneficio. 3) "E quindi?" → risultato con numero o scena.
  4) Tieni feature + risultato nella stessa frase per i lettori tecnici; solo risultato per i lettori emotivi.
- **Template.** `esempio nostro`
  `Feature: "Batteria da 5.000 mAh" → E quindi? "Dura due giorni" → E quindi? "Esci il venerdì e torni domenica senza caricatore".`
  `Feature: "Report automatico" → "Non lo compili tu" → "Recuperi il venerdì pomeriggio"`.
- **Esempi reali.** Ogilvy, cap. 7 ("Don't write essays. Tell your reader what your product will do for him or her, and
  tell it with specifics").
- **In italiano.** Nessun adattamento specifico.
- **Evidenza.** CONVENZIONE (CP-028, CP-029).
- **Errori comuni.** Fermarsi al beneficio generico ("risparmi tempo"); salire troppo ("vivi meglio").
- **Collegamenti.** CP-028, CP-029, CP-090, BN-, VO-008.
- **Fonti.** Ogilvy (1983).

### VO-029 · Usare le style guide pubbliche come base, non come voce
- **Regola.** Per regole meccaniche (numeri, date, maiuscole, link, errori, accessibilità) adotta una style guide
  pubblica come base e scrivi solo le eccezioni del brand. Basi utili: Mailchimp Content Style Guide (voce, tono,
  grammatica, accessibilità), GOV.UK (plain language, A–Z), Shopify Polaris (voce "X ma non Y", errori, linguaggio
  d'azione), Atlassian Design (voce e tono per situazione). Per l'italiano integra con IT.
- **Perché funziona.** Le guide pubbliche condensano anni di test e revisioni; partire da lì evita di reinventare le
  convenzioni e lascia la decisione di brand solo alla voce (VO-001).
- **Come si scrive.** 1) Scegli una guida base per il progetto. 2) Elenca le 10–20 deviazioni del brand. 3) Allega la
  matrice di tono (VO-001, VO-002) e la lista di sostituzioni (VO-016).
- **Template.** `esempio nostro` `Base: [Mailchimp/GOV.UK/Polaris]. Deviazioni: 1) Registro "tu" ovunque tranne
  [pagine legali]. 2) Numeri sempre in cifre. 3) Prezzi con "€" dopo la cifra e spazio ("49 €"). 4) [..]`.
- **Esempi reali.** Shopify Polaris, "Voice guidelines": "Avoid words that generalize success like 'every,' 'all,' and
  'most'" e "Be specific when explaining benefits without making things sound better than they are"; tra i "Don't":
  "Oversell or overpromise. Create a new campaign and you could double your sales this holiday season."
  ([Polaris, archivio 2023](https://web.archive.org/web/2023/https://polaris.shopify.com/content/voice-and-tone)).
  Mailchimp: "Write positively. Use positive language rather than negative language."
- **In italiano.** Non esiste una guida pubblica italiana equivalente di un grande brand digitale verificata in questo
  lavoro; IT raccoglie le fonti italiane (Accademia della Crusca, guide della PA).
- **Evidenza.** CONVENZIONE (style guide aziendali e governative).
- **Errori comuni.** Copiare la voce di Mailchimp (umorismo secco) in un brand che non ce l'ha; style guide scritta e
  mai applicata in revisione.
- **Collegamenti.** VO-001, VO-016, VO-026, CT-, IT-.
- **Fonti.** Mailchimp; GOV.UK; Shopify Polaris; Atlassian Design System.

### VO-030 · Leggere le parole del cliente prima di scegliere le proprie
- **Regola.** Prima di scrivere voce e lessico, raccogli almeno 50–100 frasi testuali dei clienti (recensioni, chat,
  interviste, sondaggi) e usa le loro parole per problema, risultato e obiezioni. Le parole del brand (VO-017) devono
  essere un sottoinsieme di quelle del cliente, salvo il nome del metodo e del prodotto.
- **Perché funziona.** Il lettore riconosce il proprio linguaggio (concretezza percepita come ascolto, Packard & Berger
  2021, VO-008); Unbounce nota che le pagine di app che usano "customers' own words" evitano il gergo e hanno il testo più
  semplice del settore SaaS. Metodo dettagliato in RS- (CP-030, CP-031).
- **Come si scrive.** 1) Estrai frasi testuali. 2) Raggruppa per tema. 3) Sottolinea le parole ricorrenti. 4) Scrivi
  headline e lead usando almeno 2–3 di quelle parole testuali.
- **Template.** `esempio nostro` `Cliente: "non riesco mai a staccare il venerdì" → headline: "Stacca il venerdì alle 17
  (e il lunedì ritrovi tutto in ordine)"`.
- **Esempi reali.** Unbounce 2020, SaaS: "promoting apps using customers' own words lets SaaS marketers avoid jargon,
  engage casually, and score downloads" ([archivio](http://web.archive.org/web/20210104050820/https://unbounce.com/conversion-benchmark-report/)).
- **In italiano.** Le recensioni italiane contengono molto dialetto e gergo locale: utile per i servizi locali, da
  normalizzare per i siti nazionali.
- **Evidenza.** PRACTITIONER (Unbounce, osservazione su dataset); FORTE per il meccanismo dell'ascolto percepito (Packard &
  Berger 2021).
- **Errori comuni.** Usare le parole del cliente solo nei testimonial; prendere frasi da un solo canale.
- **Collegamenti.** CP-030, CP-031, RS-, VO-008, VO-017.
- **Fonti.** Unbounce (2020); Packard & Berger (2021).

## Miti e citazioni sbagliate

- **"Scrivi per un livello di quinta elementare e converti di più, sempre."** Il dato Unbounce (11,1% vs 5,3%, [CBR 2024](https://unbounce.com/conversion-benchmark-report/)) è una
  correlazione su landing di clienti Unbounce, non un esperimento; nel 2020 business services e medicina non
  mostravano penalità per i testi difficili e nel 2024 i servizi finanziari premiavano un linguaggio più complesso
  (VO-006). Il "grade level" americano non si traduce in classi italiane: per l'italiano si usa il Gulpease (VO-009).
- **"Il testo concreto viene creduto più vero" (Hansen & Wänke 2010).** Il risultato originale esiste, ma una replica
  preregistrata ad alta potenza (Collabra 2019, N ≈ 470) ha trovato effetti molto più piccoli e non significativi. Il
  vantaggio della concretezza più solido è sulla percezione di ascolto e sugli acquisti in contesti di servizio
  (Packard & Berger 2021, VO-008).
- **"Testo conciso, scansionabile e oggettivo converte il 124% in più."** Lo studio Morkes & Nielsen 1997 ([NN/g](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/)) misura
  usabilità (tempo, errori, memoria, soddisfazione) su 51 utenti in un sito turistico, non conversioni. Il +159% viene da
  un altro progetto (riscrittura di pagine Sun) citato nello stesso articolo.
- **"Usa le power words e aumenti la conversione."** Unbounce stesso, che pubblica liste di parole per emozione,
  avverte che "stuffing them on your landing pages misses the mark" e che le emozioni pesano meno di leggibilità e
  lunghezza (VO-025, CP-064).
- **"Il tono divertente piace e quindi vende."** NN/g 2016: il tono giocoso dell'assicurazione era più simpatico ma
  meno affidabile e non più raccomandato; la fiducia spiega molta più varianza della simpatia (VO-002).
- **"I lettori non si accorgono se il copy è scritto da un'AI."** Il lessico da LLM è misurabile su scala (Kobak et al.
  2025; Liang et al. 2024), e quando il lettore crede che un messaggio emotivo sia scritto da un'AI, passaparola e fedeltà
  calano (Kirk & Givi 2025). Non esiste però un test pubblico che misuri la conversione di una landing con e senza tic da
  LLM (VO-019).
- **"L'em-dash è prova di testo generato."** No da solo: la guida di Wikipedia avverte che i segni vanno valutati in
  combinazione; molti autori umani usano il trattino lungo (VO-020).
- **"Usa sempre il 'tu'."** Packard, Moore & McFerran (2018) trovano che nelle interazioni di servizio "you" ha effetti
  piccoli o negativi, mentre "I" al posto di "we" migliora i risultati (VO-004). Per l'italiano la scelta tu/lei è anche
  di settore (IT).

## Fonti verificate

| Autore | Titolo | Anno | Tipo | URL | Stato | Note |
|---|---|---|---|---|---|---|
| Moran, K. (NN/g) | The Four Dimensions of Tone of Voice | 2016 | Articolo NN/g | https://www.nngroup.com/articles/tone-of-voice-dimensions/ | verificata | 4 dimensioni |
| Moran, K. (NN/g) | The Impact of Tone of Voice on Users' Brand Perception | 2016 | Studio NN/g | https://www.nngroup.com/articles/tone-voice-users/ | verificata | 100 utenti; fiducia 52% della varianza; casi Alpha/Delta |
| Morkes, J. & Nielsen, J. | Concise, SCANNABLE, and Objective: How to Write for the Web | 1997 | Studio NN/g | https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/ | verificata | 51 utenti; +27% oggettivo; +124%; +159% |
| Nielsen, J. | How Users Read on the Web | 1997 | Articolo NN/g | https://www.nngroup.com/articles/how-users-read-on-the-web/ | verificata | Marketese "detested" |
| Loranger, H. (NN/g) | Plain Language Is for Everyone, Even Experts | 2017 | Articolo NN/g | https://www.nngroup.com/articles/plain-language-experts/ | verificata | <50% delle parole del testo stampato |
| Moran, K. (NN/g) | Reading Content on Mobile Devices | 2016 | Studio NN/g | https://www.nngroup.com/articles/mobile-content/ | verificata | 276 partecipanti; testi difficili più lenti su mobile |
| Unbounce | Conversion Benchmark Report 2024 | 2024 | Report vendor | https://unbounce.com/conversion-benchmark-report/ | verificata | 11,1% vs 5,3%; −24,3% parole difficili; finanza eccezione |
| Unbounce | Conversion Benchmark Report 2020 | 2020 | Report vendor | http://web.archive.org/web/20210104050820/https://unbounce.com/conversion-benchmark-report/ | verificata (archivio) | 34.000 landing, 186 mln visite; nonprofit +2 punti; emozioni meno importanti |
| Oppenheimer, D. M. | Consequences of erudite vernacular utilized irrespective of necessity: problems with using long words needlessly | 2006 | Paper (Applied Cognitive Psychology) | https://doi.org/10.1002/acp.1178 | verificata | Abstract via OpenAlex; 5 esperimenti |
| Alter, A. L. & Oppenheimer, D. M. | Uniting the Tribes of Fluency to Form a Metacognitive Nation | 2009 | Rassegna (PSPR) | https://doi.org/10.1177/1088868309341564 | verificata | Abstract |
| Hansen, J. & Wänke, M. | Truth From Language and Truth From Fit | 2010 | Paper (PSPB) | https://doi.org/10.1177/0146167210386238 | verificata | 4 esperimenti |
| (Collabra: Psychology, Registered Report) | The Effect of Concrete Wording on Truth Judgements: A Preregistered Replication and Extension of Hansen & Wänke | 2019 | Replica preregistrata | https://doi.org/10.1525/collabra.192 | verificata | dz = 0,08 e 0,11, non significativo |
| Packard, G. & Berger, J. | How Concrete Language Shapes Customer Satisfaction | 2021 | Paper (JCR) | https://doi.org/10.1093/jcr/ucaa038 | verificata | 5 studi, >1.000 interazioni |
| Packard, G., Moore, S. G. & McFerran, B. | (I'm) Happy to Help (You) | 2018 | Paper (JMR) | https://doi.org/10.1509/jmr.16.0118 | verificata | Via CP-055 |
| Packard, G. & Berger, J. | Thinking of You: How Second-Person Pronouns Shape Cultural Success | 2020 | Paper (Psychological Science) | https://doi.org/10.1177/0956797620902380 | verificata | 4.200 canzoni + 2.921 partecipanti |
| Shulman, H. C., Dixon, G., Bullock, O. M. & Colón Amill, D. | The Effects of Jargon on Processing Fluency, Self-Perceptions, and Scientific Engagement | 2020 | Paper (J. Language and Social Psychology) | https://doi.org/10.1177/0261927X20902177 | verificata | N = 650 |
| Bullock, O. M., Colón Amill, D., Shulman, H. C. & Dixon, G. | Jargon as a barrier to effective science communication | 2019 | Paper (Public Understanding of Science) | https://doi.org/10.1177/0963662519865687 | verificata | Stesso campione |
| Kobak, D., González-Márquez, R., Horvát, E.-Á. & Lause, J. | Delving into LLM-assisted writing in biomedical publications through excess vocabulary | 2025 | Paper (Science Advances) | https://doi.org/10.1126/sciadv.adt3813 | verificata | ≥13,5% abstract 2024; 379 style words; preprint arXiv 2406.07016 |
| Liang, W. et al. | Monitoring AI-Modified Content at Scale: A Case Study on the Impact of ChatGPT on AI Conference Peer Reviews | 2024 | Paper (arXiv/ICML) | https://arxiv.org/abs/2403.07183 | verificata | 6,5–16,9%; commendable ×9,8, meticulous ×34,7, intricate ×11,2 |
| Liang, W. et al. | Mapping the Increasing Use of LLMs in Scientific Papers | 2024 | Preprint arXiv | https://arxiv.org/abs/2404.01268 | verificata | 950.965 paper; fino al 17,5% in informatica |
| Juzek, T. S. & Ward, Z. B. | Why Does ChatGPT "Delve" So Much? Exploring the Sources of Lexical Overrepresentation in Large Language Models | 2024 | Preprint arXiv | https://arxiv.org/abs/2412.11385 | verificata | 21 parole focali; RLHF come possibile causa |
| Kirk, C. P. & Givi, J. | The AI-authorship effect: Understanding authenticity, moral disgust, and consumer responses to AI-generated marketing communications | 2025 | Paper (J. Business Research) | https://doi.org/10.1016/j.jbusres.2024.114984 | verificata | Abstract letto sul preprint https://osf.io/preprints/psyarxiv/fq9d7 ; 7 esperimenti |
| Wikipedia (WikiProject AI Cleanup) | Wikipedia:Signs of AI writing | 2026 | Guida editoriale | https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing | verificata | Parallelismi negativi, rule of three, em-dash, AI vocabulary |
| Pezzuti, T., Leonhardt, J. M. & Warren, C. | Certainty in Language Increases Consumer Engagement on Social Media | 2021 | Paper (J. Interactive Marketing) | https://doi.org/10.1016/j.intmar.2020.06.005 | verificata | Via CP-059 |
| Berger, J., Moe, W. & Schweidel, D. | What Holds Attention? Linguistic Drivers of Engagement | 2023 | Paper (J. Marketing) | https://doi.org/10.1177/00222429231152880 | verificata | Via CP-060 |
| McGlone, M. S. & Tofighbakhsh, J. | Birds of a Feather Flock Conjointly (?): Rhyme as Reason in Aphorisms | 2000 | Paper (Psychological Science) | https://doi.org/10.1111/1467-9280.00282 | verificata | Via CP-081 |
| Dechêne, A. et al. | The Truth About the Truth | 2010 | Meta-analisi (PSPR) | https://doi.org/10.1177/1088868309352251 | verificata | 51 studi |
| Kronrod, A. & Danziger, S. | "Wii Will Rock You!" The Use and Effect of Figurative Language in Consumer Reviews of Hedonic and Utilitarian Consumption | 2013 | Paper (JCR) | https://doi.org/10.1086/671998 | verificata | Abstract: effetto solo su prodotti edonici |
| Eisend, M. | A meta-analysis of humor in advertising | 2009 | Meta-analisi (JAMS) | https://link.springer.com/article/10.1007/s11747-008-0096-y | verificata | Via EM-013 |
| Lucisano, P. & Piemontese, M. E. | GULPEASE: una formula per la predizione della difficoltà dei testi in lingua italiana (Scuola e città 39(3), pp. 110–124) | 1988 | Paper | https://it.wikipedia.org/wiki/Indice_Gulpease | verificata (secondaria) | Formula e soglie riportate da Wikipedia IT |
| Wikipedia IT | Formula di Flesch (adattamento Vacca–Franchina) | — | Enciclopedia | https://it.wikipedia.org/wiki/Formula_di_Flesch | verificata | 206 − 0,65 S − P (1972) |
| Wikipedia EN | Flesch–Kincaid readability tests | — | Enciclopedia | https://en.wikipedia.org/wiki/Flesch%E2%80%93Kincaid_readability_tests | verificata | Formula e tabella punteggi |
| Mailchimp | Content Style Guide: Voice and Tone | 2023 | Style guide | https://styleguide.mailchimp.com/voice-and-tone/ | verificata | Voce vs tono; umorismo; voce attiva |
| Atlassian | Voice and tone | — | Design system | https://atlassian.design/foundations/content/voice-tone/ | verificata | Bold, Optimistic, Practical with a wink |
| Shopify | Polaris: Voice and tone | 2023 | Design system | https://web.archive.org/web/2023/https://polaris.shopify.com/content/voice-and-tone | verificata (archivio) | Pagina attuale reindirizzata; regole "X ma non Y" |
| GOV.UK (GDS) | Writing for GOV.UK | 2022 | Guida governativa | https://web.archive.org/web/2022/https://www.gov.uk/guidance/content-design/writing-for-gov-uk | verificata (archivio) | Età di lettura 9 anni; "you"; voce attiva |
| GOV.UK (GDS) | A to Z of GOV.UK style: Words to avoid | 2022 | Guida governativa | https://web.archive.org/web/2022/https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style | verificata (archivio) | Lista "words to avoid" |
| Orwell, G. | Politics and the English Language | 1946 | Saggio | https://www.orwellfoundation.com/the-orwell-foundation/orwell/essays-and-other-works/politics-and-the-english-language/ | verificata | Sei regole |
| Ogilvy, D. | Ogilvy on Advertising | 1983 | Libro | https://archive.org/details/ogilvy-david-ogilvy-on-advertising-2013-1985-knopf-doubleday-publishing-group-vi | verificata | Cap. 7: obsolete/old-fashioned, superlativi, analogie, maiuscole |
| Caples, J. | Tested Advertising Methods | 1997 | Libro | https://archive.org/details/tested-advertising-methods | verificata | Cap. 11: seconda persona |
| Halbert, G. | The Boron Letters | 1984 | Libro | https://archive.org/details/the-boron-letters-gary-c.-halbert | verificata | Cap. 22: lettura ad alta voce |
| Sugarman, J. | The Adweek Copywriting Handbook | 2006 | Libro | https://archive.org/details/the-adweek-copywriting-handbook-the-ultimate-guide-to-joseph-sugarman | verificata | Axiom 14, cap. 17 |
| Marketing Examples (Dry, H.) | Copywriting tips | — | Guida practitioner | https://marketingexamples.com/copywriting/tips | verificata (via CP-064) | "Real people don't use them" |
| Luntz, F. | Words That Work | 2007 | Libro | https://openlibrary.org/works/OL8699630W | verificata (metadati, via CP-063) | Framing lessicale |
| Kincaid, J. P. et al. | Derivation of New Readability Formulas for Navy Enlisted Personnel | 1975 | Report DTIC | https://doi.org/10.21236/ADA006655 | verificata | Abstract |
