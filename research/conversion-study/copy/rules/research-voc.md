# Ricerca sul linguaggio del cliente: VOC, review mining, interviste, message testing

Questo file spiega come si trovano le parole prima di scrivere: dove cercarle, come estrarle, come codificarle, quante
fonti servono, come trasformarle in headline, bullet e risposte alle obiezioni, e come verificare un messaggio prima
di un A/B test. La teoria è già nelle schede CP-030 (voice of customer), CP-031 (review mining, caso Beachway),
CP-032 (Jobs to be Done e 4 forze), CP-043 (RMBC): qui non si ripete, si dà la procedura, lo script, il foglio di
calcolo, i numeri sul campione e gli errori di metodo.

Regola di fondo per tutto il file: si copiano **frasi letterali**, con la fonte accanto, e si riassume il meno
possibile. Le sintesi del copywriter sono la cosa che la ricerca deve sostituire.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Recensioni lette nel caso Beachway (6 libri Amazon), tempo | "more than 500 reviews", "maybe 2 or 3 hours" | [Copyhackers 2014](https://copyhackers.com/2014/10/amazon-review-mining/) |
| Headline da recensione vs controllo (Beachway) | ">400% more clicks" sul bottone, ">20% more lead-gen form submits" alla pagina dopo | [Copyhackers 2014](https://copyhackers.com/2014/10/amazon-review-mining/) |
| Saturazione dei temi in interviste in profondità (60 interviste, 2 paesi) | entro le prime 12; metatemi già a 6 | [Guest, Bunce, Johnson 2006, Field Methods](https://doi.org/10.1177/1525822X05279903) |
| Code saturation vs meaning saturation (25 interviste) | 9 interviste vs 16–24 | [Hennink, Kaiser, Marconi 2017, QHR](https://doi.org/10.1177/1049732316665344) |
| Revisione sistematica di 23 studi sulla saturazione | 9–17 interviste, 4–8 focus group (popolazioni omogenee) | [Hennink & Kaiser 2022, Soc Sci Med](https://doi.org/10.1016/j.socscimed.2021.114523) |
| Pattern in interviste switch JTBD | "often within 5 to 8 interviews for a given job" | [jobstobedone.org](https://jobstobedone.org/switch-interview/) |
| Finestra di memoria per le interviste switch | switch avvenuto negli ultimi 30–90 giorni | [jobstobedone.org](https://jobstobedone.org/switch-interview/) |
| Risposte utili in un sondaggio qualitativo CRO | 100–200 (oltre 200 le risposte si ripetono) | [CXL, Birkett 2015](https://cxl.com/blog/customer-surveys/) |
| Usability test: problemi trovati con 5 utenti | 85% (con L = 31% per utente) | [Nielsen 2000](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/) |
| Sondaggio ai non acquirenti (Monthly1K): email a 30.000, acquisti | 30 (0,1%); sondaggio a chi ha aperto e cliccato senza comprare | [Kagan 2013](https://okdork.com/2013/10/14/how-to-use-surveys-to-get-insane-results/) |
| Learn Visual Studio, headline e sub riscritte con i dati del sondaggio | +9,2% conversioni ai corsi; variante successiva +66,3% clic sulla CTA | [CXL, Havice 2020](https://cxl.com/blog/voice-of-customer/) |

## Fonti e raccolta

### RS-001 · Mappa delle fonti: dove sta il linguaggio del cliente

- **Regola.** Prima di scrivere una pagina che vende, raccogli frasi da **almeno 3 tipi di fonte** di questa lista,
  scegliendo per prime quelle in cui il cliente scrive senza che tu gli abbia fatto una domanda: (1) recensioni di
  concorrenti e prodotti adiacenti; (2) forum, Reddit, gruppi Facebook, commenti YouTube; (3) ticket di supporto,
  chat, email in arrivo; (4) registrazioni di call di vendita; (5) sondaggi post-acquisto e on-site; (6) interviste.
  Le fonti 1–4 dicono come parla il mercato; le fonti 5–6 dicono perché i tuoi clienti hanno comprato.
- **Perché funziona.** Il messaggio va "rubato" ai potenziali clienti, non inventato (CP-030, Wiebe: "Instead of
  writing your message, steal it", [Copyhackers](https://copyhackers.com/2014/10/amazon-review-mining/)). Le fonti
  spontanee non hanno il bias della domanda: nessuno ha suggerito le parole. Le fonti sollecitate servono a
  completare ciò che manca (ansie, alternative considerate, momento della decisione: CP-032).
- **Come si scrive.**
  1. Scrivi le 4 domande di Wiebe in quest'ordine: chi è il pubblico; quale risultato vuole da te; quali soluzioni
     usa oggi; dove si trovano online quelle soluzioni (Copyhackers, sezione "Ask Yourself These Questions").
  2. Per ogni soluzione attuale, annota il posto dove se ne parla (libri → Amazon; app → App Store/Google Play;
     software → G2, Capterra; locali e servizi → Google Maps, TripAdvisor, Trustpilot; tutto → Reddit).
  3. Fissa un budget di tempo per fonte (2–3 ore per le recensioni, come nel caso Beachway).
  4. Raccogli nel foglio di RS-003, una riga per frase.
- **Template.** Schema di partenza (`esempio nostro`, per un corso online di contabilità per freelance):
  - Pubblico: freelance in regime forfettario al primo anno.
  - Risultato: fare da soli dichiarazione e fatture senza paura di errori.
  - Soluzioni attuali: commercialista, gruppi Facebook di forfettari, video YouTube, libri su Amazon.it, app di
    fatturazione.
  - Dove: recensioni Amazon.it dei manuali sul forfettario, recensioni App Store/Google Play delle app di
    fatturazione, gruppi Facebook, r/commercialisti o thread italiani su Reddit, commenti ai video più visti.
- **Esempi reali.** Beachway: pubblico = persone con dipendenze e famiglie; soluzioni = libri, AA, pastore, preghiera;
  fonti = recensioni Amazon e AAGrapevine.com ([Copyhackers 2014](https://copyhackers.com/2014/10/amazon-review-mining/)).
  Flow (app di task): Wiebe ha letto le recensioni Google Play di Flow e di Asana prima di riscrivere la descrizione
  (stessa fonte).
- **In italiano.** Il mercato italiano ha meno recensioni testuali per prodotto di quello americano: allarga ad
  Amazon.it + Amazon.com per lo stesso tipo di prodotto (per le motivazioni, non per le parole), a Trustpilot Italia,
  alle recensioni Google dei concorrenti locali e ai gruppi Facebook, che in Italia sono spesso più vivi di Reddit.
  Raccogli le frasi italiane così come sono scritte, con dialettismi ed errori: saranno ripulite solo in fase di copy.
- **Evidenza.** CONVENZIONE (dottrina della conversion copywriting) + PRACTITIONER (casi Beachway, Flow).
- **Errori comuni.** Cercare solo recensioni di prodotti identici al tuo (Wiebe: "You are NOT trying to find reviews
  for products exactly like yours"); fermarsi alle recensioni a 5 stelle del proprio prodotto.
- **Collegamenti.** CP-030, CP-031, CP-032, RS-002, RS-003, RS-005, RS-011.
- **Fonti.** Wiebe, *Amazon review mining for copywriting* (Copyhackers, 2014).

### RS-002 · Review mining passo passo

- **Regola.** Leggi le recensioni **una per una** (non i riassunti delle piattaforme), dalla più utile alla meno
  utile, partendo da quelle a **2–4 stelle**, poi 1 e 5. Copia le frasi senza riscriverle. Fermati quando le ultime
  30–50 recensioni lette non aggiungono codici nuovi al foglio (saturazione pratica, RS-013).
- **Perché funziona.** Le recensioni intermedie contengono insieme il beneficio desiderato e il difetto che delude:
  sono le più ricche di aspettative e obiezioni. Le negative dei concorrenti dicono cosa promettere (CP-031). Wiebe:
  "When you go through user reviews one by one, what's really important to your prospects rises to the top"
  ([Copyhackers](https://copyhackers.com/2014/10/amazon-review-mining/)).
- **Come si scrive.**
  1. Elenca 5–10 prodotti (tuoi, concorrenti, adiacenti). Per ognuno apri la pagina recensioni ordinata per utilità.
  2. Per ogni recensione chiediti: c'è un **dolore**? un **desiderio/risultato**? un'**obiezione o paura**? una
     **descrizione del prima/dopo**? un **paragone con alternative**? una **parola insolita**?
  3. Copia la frase intera nella colonna giusta del foglio (RS-003), con link e stelle.
  4. Segna con un asterisco le frasi "ben dette" (il suggerimento di Havice per il message mining, [CXL](https://cxl.com/blog/voice-of-customer/)).
  5. Ogni 50 recensioni, conta quante righe nuove hai aggiunto per codice: quando scendono quasi a zero, cambia
     fonte o fermati.
- **Template.** Checklist di lettura per una recensione (`esempio nostro`):
  - Cosa voleva ottenere? → colonna Risultato
  - Cosa la frustrava prima? → Dolore
  - Cosa temeva o cosa l'ha delusa? → Obiezione/Ansia
  - Cosa ha provato prima? → Alternative
  - Quale frase useresti come headline così com'è? → asterisco
- **Esempi reali.** Recensioni Asana su Google Play lette da Wiebe: lamentele su lentezza, mancanza di modalità
  offline, sottotask e widget, che sono diventate domande al team e punti della descrizione di Flow ([Copyhackers 2014](https://copyhackers.com/2014/10/amazon-review-mining/)).
  Beachway: la frase di un recensore "If you think you need rehab, you do" è diventata la headline vincente (CP-031).
- **In italiano.** Su Amazon.it le recensioni lunghe sono più rare: alza il numero di prodotti invece del numero di
  recensioni per prodotto. Le recensioni tradotte automaticamente (etichetta "Tradotto da…") vanno escluse dal
  linguaggio: tienile solo per i temi.
- **Evidenza.** PRACTITIONER (procedura di Copyhackers, singoli casi senza dati di significatività pubblicati).
- **Errori comuni.** Usare un tool di sintesi automatica e copiare la sintesi (perdi le parole); leggere solo le prime
  20 recensioni "più utili" (spesso tutte simili); scartare le recensioni sgrammaticate.
- **Collegamenti.** CP-031, CP-030, RS-001, RS-003, RS-004, RS-013, RS-015.
- **Fonti.** Copyhackers 2014; CXL, Havice, *Use Voice-of-Customer Research to Boost Conversions* (2020).

### RS-003 · Il foglio VOC: colonne, codici, conteggi

- **Regola.** Un solo foglio di calcolo, **una riga per frase**, con queste colonne minime: ID · Frase letterale ·
  Fonte (URL) · Tipo di fonte · Stelle/segmento · Codice (tema) · Categoria (dolore / risultato / obiezione / trigger /
  alternativa / linguaggio) · Intensità (1–3) · Asterisco · Uso possibile (headline, bullet, FAQ, CTA, garanzia).
  Alla fine, una tabella pivot per categoria × codice con il conteggio.
- **Perché funziona.** La codifica trasforma centinaia di frasi in pochi temi contabili, mantenendo il dato grezzo
  (CXL: "Code the data… while still keeping the raw data", [Birkett 2015](https://cxl.com/blog/customer-surveys/)).
  Il conteggio per tema dà l'ordine dei messaggi in pagina (Kagan ha riordinato la landing secondo la frequenza delle
  ragioni di non acquisto, [okdork](https://okdork.com/2013/10/14/how-to-use-surveys-to-get-insane-results/)).
- **Come si scrive.**
  1. Prima passata: leggi tutto e scrivi 8–15 codici provvisori (parole brevi: "paura errori", "costo
     commercialista", "tempo").
  2. Seconda passata: assegna un codice a ogni riga; aggiungi, unisci o elimina codici (CXL: "it's totally fine to
     tweak, add and eliminate codes").
  3. Intensità: 1 = menzione, 2 = lamentela esplicita, 3 = emozione forte o costo concreto ("ho pagato 300 € di
     multa").
  4. Pivot: per ogni categoria ordina i codici per conteggio × intensità media. I primi 3–4 per categoria vanno in
     pagina (Havice: "grab the top three or four messages from each", [CXL](https://cxl.com/blog/voice-of-customer/)).
- **Template.** Intestazione da copiare (`esempio nostro`):

  | ID | Frase letterale | Fonte | Tipo | Segmento | Codice | Categoria | Int. | ★ | Uso |
  |---|---|---|---|---|---|---|---|---|---|
  | 041 | "ogni anno a giugno vado in ansia per l'F24" | URL recensione | Amazon.it | 3 stelle | ansia scadenze | dolore | 3 | ★ | headline |

- **Esempi reali.** Wiebe usa tre tabelle (motivazioni, paure, esperienze) e pubblica un modello modificabile
  ([Copyhackers 2014](https://copyhackers.com/2014/10/amazon-review-mining/)); Havice usa un documento con colonne
  bisogni/desideri, dolori, esitazioni ([CXL 2020](https://cxl.com/blog/voice-of-customer/)).
- **In italiano.** Tieni la colonna "Frase letterale" nella lingua originale e aggiungi una colonna "Resa italiana"
  solo per fonti straniere. Le espressioni regionali o colloquiali vanno segnate: spesso sono le frasi migliori per
  headline di brand informali, inutilizzabili per brand formali.
- **Evidenza.** CONVENZIONE (analisi qualitativa tematica, procedura CXL) + PRACTITIONER.
- **Errori comuni.** Una colonna "riassunto" al posto della frase; codici troppo larghi ("prezzo") che nascondono
  obiezioni diverse ("caro" vs "non so cosa pago" vs "costi nascosti").
- **Collegamenti.** CP-030, RS-002, RS-012, RS-015.
- **Fonti.** CXL, Birkett, *6 Ways You're Messing Up Customer Surveys* (2015); Havice su CXL (2020); Copyhackers
  2014; Kagan, *How One Survey Created Insane Results* (2013).

### RS-004 · Cosa estrarre dalle recensioni: le sei categorie che diventano copy

- **Regola.** Ogni frase raccolta deve cadere in una di sei categorie, ognuna con un posto preciso nella pagina:
  **trigger** (cosa è successo prima della ricerca) → lead e headline; **dolore** → problema/agitazione; **risultato
  desiderato** → headline, sub, bullet; **obiezione/ansia** → FAQ, micro-copy, garanzia; **alternative** → sezione
  confronto e differenziazione; **linguaggio** (parole ricorrenti, metafore) → tutto il copy e le parole chiave.
- **Perché funziona.** Le categorie ricalcano le 4 forze JTBD (push = trigger e dolore, pull = risultato, anxiety =
  obiezione, habit = alternative attuali: CP-032) e i quattro aspetti VOC di Griffin & Hauser: bisogni nelle parole del
  cliente, raggruppati, ordinati per priorità, segmentati ([Griffin & Hauser 1993, Marketing Science](https://doi.org/10.1287/mksc.12.1.1),
  riassunto da [CXL](https://cxl.com/blog/voice-of-customer/)).
- **Come si scrive.** Per ogni categoria la domanda di filtro (`esempio nostro`):
  - Trigger: "Che cosa è cambiato il giorno in cui ha cercato una soluzione?"
  - Dolore: "Che cosa gli costava (soldi, tempo, figura, sonno)?"
  - Risultato: "Come descrive la vita dopo, con le sue parole?"
  - Obiezione: "Che cosa temeva sarebbe andato storto?"
  - Alternative: "Che cosa ha usato o considerato prima?"
  - Linguaggio: "Quale parola usa che io non avrei usato?"
- **Template.** Destinazione in pagina (`esempio nostro`): trigger → prima frase del lead; dolore top 3 → blocco
  "ti riconosci?"; risultato top 3 → bullet del hero; obiezione top 4 → FAQ + riga sotto il bottone; alternativa top
  2 → tabella "noi vs fai-da-te vs commercialista"; linguaggio → glossario di parole da usare in MESSAGING.md.
- **Esempi reali.** Kagan, ragioni di non acquisto per frequenza: "I'm afraid", "Will this work in my country", "How
  will I know that this will work", "I've failed before, what's different this time"; sono diventate risposte in
  pagina e la sezione "Failure Olympics" ([okdork 2013](https://okdork.com/2013/10/14/how-to-use-surveys-to-get-insane-results/)).
- **In italiano.** Le obiezioni italiane sul digitale includono spesso fiducia nel pagamento e paura della "fregatura":
  annotale ma ricorda CTA-011 (non nominare la paura vicino al bottone): l'obiezione si risolve con un fatto, non
  ripetendo la parola.
- **Evidenza.** CONVENZIONE (Griffin & Hauser per la struttura VOC, peer-reviewed; mappatura sulle sezioni = pratica
  di conversion copywriting).
- **Errori comuni.** Mettere le obiezioni solo in FAQ (vanno anche accanto alla CTA, CP-073); usare il linguaggio del
  cliente solo nei testimonial e non nelle headline.
- **Collegamenti.** CP-030, CP-032, CP-073, CP-074, RS-003, RS-015, OB- (obiezioni, file objections-faq.md).
- **Fonti.** Griffin & Hauser, *The Voice of the Customer*, Marketing Science 12(1), 1993; CXL 2020; Kagan 2013.

### RS-005 · Forum e Reddit: la "Sales Safari" in pratica

- **Regola.** Nei forum cerca i thread in cui qualcuno **chiede aiuto** o **racconta un problema**, non le discussioni
  generiche; leggi tutto il thread, risposte comprese. Raccogli: la domanda esatta, le parole del titolo, le soluzioni
  proposte dagli altri, le obiezioni a quelle soluzioni. Almeno 20 thread pertinenti per segmento.
- **Perché funziona.** Chi scrive a sconosciuti per chiedere aiuto ha un dolore abbastanza forte da esporsi. Alex
  Hillman racconta che gli studenti del metodo Sales Safari (Amy Hoy) scartavano proprio questi post come "people
  complaining", mentre erano il dato da cercare: "People go on the internet to complain about things because something
  hurts" ([Stacking the Bricks, EP42](https://stackingthebricks.com/podcast/ep42-what-is-sales-safari-with-eteinne-garbugli/)).
- **Come si scrive.**
  1. Trova le comunità: subreddit, gruppi Facebook, forum di settore, sezioni commenti di blog e YouTube, Quora.
  2. Cerca con parole di dolore + tema ("non riesco", "aiuto", "consiglio", "chi ha provato", "vale la pena",
     "alternativa a").
  3. Per ogni thread copia: titolo, frase del problema, 1–3 risposte più votate, eventuali "io ho provato X e…".
  4. Codifica come RS-003; aggiungi la colonna "domanda posta" (diventa FAQ e headline a domanda, CP-022).
- **Template.** Query di ricerca (`esempio nostro`): `site:reddit.com "[categoria]" "consiglio"`, `"[concorrente]"
  "alternativa"`, `"[problema]" "qualcuno ha provato"`, `"[categoria]" "ne vale la pena"`.
- **Esempi reali.** Wiebe indica tra le fonti AAGrapevine.com, oltre ai siti di recensioni, per il caso Beachway
  ([Copyhackers 2014](https://copyhackers.com/2014/10/amazon-review-mining/)).
- **In italiano.** In Italia molti dibattiti stanno in gruppi Facebook chiusi e in forum verticali (motori, genitori,
  fisco, casa): la ricerca Google con `site:` funziona solo sui forum aperti. Per i gruppi chiusi chiedi l'accesso e
  annota solo frasi, non nomi.
- **Evidenza.** CONVENZIONE (metodo Sales Safari, descritto dagli autori; nessun dato di conversione pubblico).
- **Errori comuni.** Leggere solo il primo post; copiare le risposte degli esperti (linguaggio da esperto, non da
  cliente).
- **Collegamenti.** CP-030, CP-022, RS-001, RS-003, RS-015.
- **Fonti.** Stacking the Bricks, *EP42 – What is Sales Safari? with Étienne Garbugli* (Hillman); Copyhackers 2014.

## Sondaggi

### RS-006 · Sondaggio post-acquisto: le domande che danno copy

- **Regola.** Invia entro **pochi giorni dall'acquisto** un sondaggio di **4–8 domande aperte** ai nuovi clienti al
  primo acquisto. Le domande coprono, in quest'ordine: trigger, problema, alternative, ragione della scelta, esitazioni,
  domande rimaste senza risposta. La domanda d'oro, da tenere anche da sola: "Qual è la cosa che per poco non ti ha
  fatto comprare da noi?".
- **Perché funziona.** Chi ha appena comprato ricorda ancora l'attrito; CXL sconsiglia di sondare chi ha comprato da 6
  mesi o più perché "they'll probably have forgotten everything" ([Birkett 2015](https://cxl.com/blog/customer-surveys/)).
  Le domande aperte danno parole, le chiuse danno solo percentuali ("limited range questions produce limited range
  answers", stessa fonte).
- **Come si scrive.** Elenco ordinato (adattato da CXL e Havice):
  1. Quando hai capito che ti serviva un prodotto/servizio come il nostro? (trigger)
  2. Quale problema ti risolve? (dolore)
  3. Hai considerato alternative? Quali? (alternative)
  4. Che cosa ti ha convinto che fosse la scelta giusta? Perché noi e non altri? (pull)
  5. Quali dubbi o esitazioni avevi prima di comprare? (ansia)
  6. Quali domande avevi a cui non hai trovato risposta? (FAQ mancanti)
  7. Qual è la cosa che per poco non ti ha fermato? (obiezione decisiva)
  8. C'è altro che vuoi dirci? (linguaggio libero)
- **Template.** Versione italiana (`esempio nostro`):
  - "Che cosa stava succedendo quando hai iniziato a cercare [categoria]?"
  - "Che cosa usavi prima? Che cosa non andava?"
  - "Che cosa ti ha quasi fatto rinunciare?"
  - "Se dovessi consigliarci a un amico, che cosa gli diresti, con le tue parole?"
  - "C'era una domanda a cui il sito non rispondeva?"
- **Esempi reali.** CXL raccomanda quasi le stesse domande e riporta le due "golden questions" di Karl Blanks
  (Conversion Rate Experts): "What's the one thing that nearly stopped you buying from us?" e "What was your biggest
  fear or concern about using us?" ([CXL 2015](https://cxl.com/blog/customer-surveys/)). Havice: "When did you realize
  you needed a product/service like ours?", "Did you consider any alternatives…?", "What concerns or hesitations did
  you have…?" ([CXL 2020](https://cxl.com/blog/voice-of-customer/)).
- **In italiano.** Dai del tu in sondaggi B2C anche se il sito usa il lei? No: mantieni il registro del brand. "Che
  cosa ti ha quasi fatto non comprare?" è grammaticalmente corretto ma pesante; "Che cosa ti ha quasi fatto
  rinunciare?" è più naturale.
- **Evidenza.** CONVENZIONE + PRACTITIONER (casi CXL; Learn Visual Studio con risultati in RS-015).
- **Errori comuni.** Scale da 1 a 5 al posto delle domande aperte; sondare clienti di lunga data per ottimizzare
  l'acquisto; 15 domande (abbandono a metà).
- **Collegamenti.** CP-030, CP-073, PC-029, RS-007, RS-008, RS-012, CT-028 (domanda sulla thank-you page).
- **Fonti.** CXL, Birkett 2015; CXL, Havice 2020.

### RS-007 · Sondaggio on-site e exit: una domanda, al momento giusto

- **Regola.** On-site chiedi **una domanda** (al massimo due) sulla pagina che vuoi migliorare, mostrata a chi ha già
  dato un segnale di interesse (tempo, scroll, intento di uscita dal checkout). Set base di Kaushik: scopo della visita,
  compito completato sì/no, perché no.
- **Perché funziona.** La domanda contestuale cattura l'ostacolo mentre accade. Kaushik propone tre domande ("What is
  the purpose of your visit to our website today?", "Were you able to complete your task today?", "If you were not
  able to complete your task today, why not?") e raccomanda di lasciare aperta la terza: "Let the customers talk"
  ([Kaushik](https://www.kaushik.net/avinash/the-three-greatest-survey-questions-ever/)). CP-073 suggerisce di scoprire
  le ansie con un sondaggio sulla pagina stessa.
- **Come si scrive.**
  - Pagina prodotto/prezzi, dopo 30–60 s: "Che cosa ti impedisce di [azione] oggi?"
  - Checkout, exit-intent: "Ti manca qualcosa per completare l'ordine?" (aperta)
  - Thank-you page: "Che cosa ti ha quasi fatto rinunciare?" (CT-028)
  - Pagina di arrivo da ads: "Che cosa stavi cercando quando sei arrivato qui?"
- **Template.** (`esempio nostro`) "Una domanda veloce: che cosa ti frena dal prenotare oggi?"; "Che informazione ti
  manca per decidere?"; "Hai trovato quello che cercavi? Se no, che cosa mancava?".
- **Esempi reali.** CXL mostra un sondaggio Qualaroo che chiede agli acquirenti appena prima di uscire che cosa per
  poco non li ha fatti comprare ([CXL 2020](https://cxl.com/blog/voice-of-customer/)); Learn Visual Studio ha usato
  un sondaggio on-site con 200 risposte per segmentare i visitatori (59,0% principianti) e scoprire che il 69,7% (su
  119 risposte) cercava il primo lavoro da sviluppatore (stessa fonte).
- **In italiano.** Le domande dirette tradotte ("Cosa ti impedisce di acquistare?") suonano come un rimprovero; aggiungi
  un preambolo breve ("Una domanda veloce:") e usa verbi più morbidi ("frena", "manca").
- **Evidenza.** PRACTITIONER (Kaushik, casi CXL) + CONVENZIONE.
- **Errori comuni.** Sondaggio all'arrivo, prima di qualsiasi interazione; risposte a scelta multipla con le opzioni
  che il team si aspetta.
- **Collegamenti.** CP-073, PO-003, PO-005, RS-006, RS-008; elemento `popup`.
- **Fonti.** Kaushik, *The Three Greatest Survey Questions Ever*; CXL, Havice 2020.

### RS-008 · Chi sondare e chi intervistare

- **Regola.** Scegli il campione in base alla decisione da migliorare: per l'acquisto, **nuovi acquirenti** (ultimi
  30–90 giorni) **e** **interessati che non hanno comprato**; per la retention, clienti frequenti; per l'upsell, chi
  spende di più. Escludi dal campione sull'acquisto i clienti di lunga data e i clienti ripetuti.
- **Perché funziona.** Kagan ha ottenuto le risposte utili sondando chi aveva aperto e cliccato l'email senza
  comprare, "it was WHO I surveyed that proved to be the most helpful"; poi ha eliminato chi non voleva comprare
  ([okdork 2013](https://okdork.com/2013/10/14/how-to-use-surveys-to-get-insane-results/)). JTBD: intervistare chi è
  passato a una nuova soluzione negli ultimi 30–90 giorni, "including people who almost switched and didn't"
  ([jobstobedone.org](https://jobstobedone.org/switch-interview/)).
- **Come si scrive.**

  | Obiettivo | Chi | Quando |
  |---|---|---|
  | Migliorare la landing / l'offerta | nuovi clienti al primo acquisto + interessati non acquirenti | entro 30–90 giorni |
  | Capire l'abbandono del checkout | chi ha avviato il checkout senza finire | entro 24–72 ore |
  | Headline per traffico freddo | non clienti del segmento (panel, recensioni concorrenti) | qualsiasi |
  | Retention, upsell | clienti frequenti, alto valore | periodico |

- **Template.** Email di invito (`esempio nostro`): "Oggetto: Una domanda (non stai per ricevere un'offerta) · Ciao
  [nome], hai guardato [prodotto] ma non l'hai preso. Va benissimo. Ci aiuti a capire perché? Sono 3 domande, 2 minuti.
  [link]".
- **Esempi reali.** Kagan, quattro domande ai non acquirenti, compresa una scherzosa ("Should we make our support
  sumo do a dance video?") ([okdork 2013](https://okdork.com/2013/10/14/how-to-use-surveys-to-get-insane-results/)).
- **In italiano.** "Non stai per ricevere un'offerta" o "nessuna vendita" nell'oggetto riduce la diffidenza verso le
  email commerciali: è un'ipotesi da testare, non un dato.
- **Evidenza.** PRACTITIONER (Kagan) + CONVENZIONE (CXL, JTBD).
- **Errori comuni.** Sondare solo chi è iscritto alla newsletter (i più fedeli); unire acquirenti e non acquirenti in
  un'unica analisi.
- **Collegamenti.** CP-032, RS-006, RS-009, RS-013.
- **Fonti.** Kagan 2013; jobstobedone.org *How to Run a Switch Interview*; CXL, Birkett 2015.

## Interviste

### RS-009 · Intervista switch (JTBD): copione e linguaggio da catturare

- **Regola.** Intervista **one-to-one di 45–90 minuti** con chi è passato a una soluzione (la tua o di altri) negli
  **ultimi 30–90 giorni**, ricostruendo la **linea del tempo** dal primo pensiero all'acquisto. Si chiedono eventi, non
  opinioni. Le frasi che descrivono le 4 forze (spinta, attrazione, ansia, abitudine) si trascrivono parola per parola.
- **Perché funziona.** Un cliente cambia quando "Push + Pull > Anxiety + Habit" ([jobstobedone.org, Four Forces](https://jobstobedone.org/the-four-forces/));
  ansia e abitudine sono le forze che il cliente nomina meno e che bloccano la maggior parte delle vendite (CP-032).
  Moesta e Spiek: "Never feed the customer your words. If they say 'I just got fed up,' that phrase is gold… The
  customer's language becomes your positioning, your copy" ([Switch interview](https://jobstobedone.org/switch-interview/)).
- **Come si scrive.** Copione (adattato dai 6 passi di jobstobedone.org):
  1. Apertura da documentarista: "Ricostruiamo esattamente com'è andata; i dettagli noiosi sono quelli che mi
     servono."
  2. Primo pensiero: "Quando hai iniziato a pensarci la prima volta? Dov'eri? Che cosa era appena successo?"
  3. Ricerca passiva: "Che cosa hai notato in quel periodo? Ne hai parlato con qualcuno?"
  4. Evento scatenante: "Che cosa ti ha fatto passare dal pensarci al cercare davvero?"
  5. Ricerca attiva: "Che cosa hai confrontato? Che cosa hai scartato e perché?"
  6. Decisione: "Che cosa ti preoccupava il giorno prima di comprare?" (ansia) "Che cosa ti faceva restare con la
     soluzione vecchia?" (abitudine)
  7. Dopo: "Il primo giorno di uso, che cosa hai pensato?"
  Tecniche: fare il finto ingenuo, collegare male i punti di proposito (l'intervistato corregge con la storia vera),
  intervistare in due (uno conduce, uno annota forze e buchi della linea del tempo) ([jobstobedone.org](https://jobstobedone.org/switch-interview/)).
- **Template.** Griglia per la sintesi (`esempio nostro`): Primo pensiero [data, frase] · Evento [frase] · Spinta [frasi]
  · Attrazione [frasi] · Ansia [frasi] · Abitudine [frasi] · Alternative [nomi] · Frase da headline [★].
- **Esempi reali.** jobstobedone.org indica come esempio l'intervista sul materasso di *Competing Against Luck*
  (Christensen et al. 2016, [Open Library](https://openlibrary.org/works/OL26488605W)) e l'archivio JTBD Radio
  ([Switch interview](https://jobstobedone.org/switch-interview/)).
- **In italiano.** Gli intervistati italiani tendono a dare giudizi ("è un ottimo prodotto"); riporta la conversazione
  sugli eventi con "e poi che cosa hai fatto?". Registra solo con consenso esplicito; trascrivi in italiano parlato,
  senza correggere.
- **Evidenza.** CONVENZIONE (metodo degli autori; nessun dato di conversione pubblico, come notato in CP-032).
- **Errori comuni.** Intervistare i clienti più contenti invece dei "switcher" recenti; chiedere "quali feature
  vorresti?"; riassumere in diretta invece di trascrivere.
- **Collegamenti.** CP-032, CP-030, RS-008, RS-010, RS-013, RS-015.
- **Fonti.** jobstobedone.org, *How to Run a Switch Interview* e *The Four Forces of Progress* (Moesta & Spiek);
  Moesta & Engle, *Demand-Side Sales 101* (2020, [Open Library](https://openlibrary.org/works/OL22373615W)).

### RS-010 · Mom Test: domande che non producono bugie gentili

- **Regola.** Nelle interviste di scoperta non presentare la tua idea e non chiedere previsioni. Chiedi **fatti
  specifici del passato** ("L'ultima volta che è successo, che cosa hai fatto?"), **costi già sostenuti** ("Quanto ti è
  costato? Che cosa hai provato a usare?") e **comportamenti** ("Mi fai vedere come lo fai oggi?"). Ogni frase come
  "lo comprerei" o "ottima idea" va scartata dal foglio VOC.
- **Perché funziona.** Fitzpatrick: le persone mentono per gentilezza quando parli della tua idea; il libro è
  sottotitolato "how to talk to customers & learn if your business is a good idea when everyone is lying to you"
  ([momtestbook.com](https://www.momtestbook.com/)). Le regole operative del libro (vita del cliente invece della tua
  idea, passato specifico invece di previsioni) si citano qui come pratica: il testo non è stato riletto in questa
  verifica. Havice sullo stesso punto: chi dice di cucinare sano ogni sera, se gli chiedi la cena
  della settimana scorsa, racconta pizza surgelata e asporto ([Copyhackers 2022](https://copyhackers.com/2022/03/what-is-an-open-ended-question/)).
- **Come si scrive.** Coppie domanda cattiva → buona (`esempio nostro`):
  - "Useresti un'app per le fatture?" → "Come hai fatto l'ultima fattura? Quanto tempo ci hai messo?"
  - "Quanto pagheresti?" → "Quanto spendi oggi per risolvere questo? Con chi?"
  - "Ti piace questa headline?" → (non chiederlo: fai un message test, RS-011)
  - "Sarebbe utile se…?" → "Qual è stata l'ultima volta che questo problema ti ha fatto perdere soldi o tempo?"
  - "Lo consiglieresti?" → "Ne hai parlato con qualcuno? Che cosa gli hai detto?"
- **Template.** Domande d'apertura (`esempio nostro`): "Raccontami l'ultima volta che [problema] è successo."; "Che cosa
  hai provato finora?"; "Che cosa non ha funzionato?"; "Chi altro è coinvolto quando decidi?"; "Che cosa succede se
  non lo risolvi?".
- **Esempi reali.** Il libro è usato nel curriculum di Harvard, UCL, Seedcamp e Shopify secondo l'autore
  ([momtestbook.com](https://www.momtestbook.com/)).
- **In italiano.** La cortesia italiana amplifica il problema ("bellissimo, complimenti"): ignora i complimenti e
  torna ai fatti. Evita il condizionale nelle domande ("useresti", "compreresti"): è il segnale di una domanda sul
  futuro.
- **Evidenza.** CONVENZIONE (manuale di customer development; il bias di previsione è coerente con la letteratura su
  intenzioni e comportamenti, non citata qui con numeri).
- **Errori comuni.** Usare le interviste per "validare" la headline; contare i "lo comprerei" come domanda di mercato.
- **Collegamenti.** CP-030, RS-009, RS-011, RS-014.
- **Fonti.** Fitzpatrick, *The Mom Test* (2014, [Open Library](https://openlibrary.org/works/OL23982116W),
  [momtestbook.com](https://www.momtestbook.com/)); Chow/Havice su Copyhackers 2022.

### RS-011 · Mining di call di vendita, chat e ticket

- **Regola.** Raccogli **20–50 trascrizioni** di call di vendita (soprattutto quelle perse) e **100–200 ticket o chat**
  pre-vendita degli ultimi 3–6 mesi. Estrai: domande che i prospect fanno prima di comprare, obiezioni con le parole
  esatte, momenti in cui il venditore "vince" (la frase che risolve il dubbio), parole che il prospect usa per descrivere il
  problema.
- **Perché funziona.** Le domande pre-vendita sono le FAQ che il sito non ha (CXL: chiedere "Which questions did you
  have, but couldn't find answers to?", [Birkett 2015](https://cxl.com/blog/customer-surveys/)); le obiezioni nelle
  call sono le stesse che il lettore della landing non può fare ad alta voce (CP-074). Wiebe cita le trascrizioni delle
  conversazioni con i clienti come fonte primaria, quando esistono (Copyhackers 2014, esempio Groove).
- **Come si scrive.**
  1. Esporta chat e ticket con tag "pre-vendita" o dalla pagina prezzi.
  2. Cerca le parole "ma", "però", "non so se", "quanto", "come funziona", "e se" (inizio tipico delle obiezioni).
  3. Per le call: segna il minuto dell'obiezione e la risposta del venditore che ha funzionato; quella risposta è una
     bozza di FAQ o di bullet.
  4. Codifica come RS-003 con categoria "obiezione" o "domanda".
- **Template.** Riga di sintesi (`esempio nostro`): Obiezione letterale · Frequenza · Risposta del venditore che ha
  risolto · Dove va in pagina (FAQ / riga sotto CTA / garanzia / tabella confronto).
- **Esempi reali.** Kagan: le domande dei non acquirenti ("Will this work in my country") sono diventate risposte in
  pagina in ordine di frequenza ([okdork 2013](https://okdork.com/2013/10/14/how-to-use-surveys-to-get-insane-results/)).
- **In italiano.** In Italia molta pre-vendita passa da WhatsApp e telefono: chiedi al team di annotare per due
  settimane le domande ricevute, parola per parola, in un foglio condiviso.
- **Evidenza.** CONVENZIONE + PRACTITIONER (Kagan).
- **Errori comuni.** Leggere solo i ticket post-vendita (problemi di prodotto, non di decisione); far sintetizzare le
  obiezioni al venditore ("dicono che costa troppo") invece di copiarle.
- **Collegamenti.** CP-074, OB- (objections-faq.md), RS-003, RS-004, RS-015.
- **Fonti.** CXL, Birkett 2015; Copyhackers 2014; Kagan 2013.

## Message testing

### RS-012 · Message test prima dell'A/B test: chiarezza, rilevanza, valore, differenza

- **Regola.** Prima di pubblicare una headline o una pagina importante, mostra il testo a **15–30 persone del
  pubblico target** (non clienti affezionati) e chiedi, sezione per sezione: che cos'è e che cosa fa? è per te? lo
  vorresti? perché questo e non l'alternativa? che cosa non è chiaro o non è credibile? Correggi un livello alla volta,
  nell'ordine.
- **Perché funziona.** Wynter scompone il messaggio in chiarezza, rilevanza, valore, differenziazione, più l'attrito
  trasversale, e li tratta come livelli in ordine: "Buyers cannot judge value until they understand the offer"
  ([Wynter, B2B Message Layers](https://wynter.com/post/b2b-message-layers-framework-wynter)). Il test risponde in
  giorni dove un A/B test richiede settimane di traffico. Wynter raccomanda 15 risposte come minimo e 30 come valore
  consigliato per un message test ([Wynter, Message testing](https://wynter.com/products/message-testing)).
- **Come si scrive.** Domande per livello (`esempio nostro`, ricalcate sulle domande Wynter):
  1. Chiarezza: "In una frase, che cosa offre questa pagina?" (aperta, poi confronta con la tua one-liner)
  2. Rilevanza: "Quanto ti riguarda, da 1 a 5? Perché?"
  3. Valore: "Quale beneficio ti interessa di più? Quale meno?"
  4. Differenza: "Che cosa usi oggi al posto di questo? Perché dovresti cambiare?"
  5. Attrito: "Che cosa ti lascia un dubbio o non ti sembra credibile?"
  Annota le risposte nel foglio VOC: diventano nuovo linguaggio.
- **Template.** Registro della revisione (`esempio nostro`): Livello fallito · Citazione dei rispondenti · Ipotesi ·
  Modifica · Risultato al ritest.
- **Esempi reali.** Wynter riporta che Cognism, dopo aver testato i messaggi delle pagine demo e home con buyer del
  proprio ICP, ha ottenuto +43% e +40,22% di conversione (caso del vendor, [Wynter](https://wynter.com/products/message-testing)).
- **In italiano.** I panel B2B in lingua italiana sono piccoli: in alternativa usa clienti persi, contatti LinkedIn del
  segmento o il panel del cliente, con incentivi. Testa il testo italiano, non la versione inglese da tradurre dopo.
- **Evidenza.** PRACTITIONER (framework e casi del vendor, senza gruppo di controllo pubblicato).
- **Errori comuni.** Chiedere "ti piace?"; testare con il team interno; correggere differenziazione e valore quando
  la gente non ha ancora capito che cosa vendi.
- **Collegamenti.** CP-030, RS-010, RS-013, RS-014, VH- e ATF- (regole di design sopra la piega).
- **Fonti.** Wynter, *B2B Message Layers framework*; Wynter, *B2B Message Testing* (pagina prodotto).

### RS-013 · Quante interviste, quante risposte, quanti tester

- **Regola.** Usa questi ordini di grandezza e fermati quando le ultime 2–3 unità non aggiungono codici nuovi:
  **interviste in profondità 9–17** per segmento omogeneo (≈ 12 come pianificazione); **interviste switch** 5–8 per
  vedere i primi pattern; **sondaggio qualitativo** 100–200 risposte; **message test** 15–30; **preference test**
  100–200. Raddoppia il campione se i segmenti sono diversi (ruoli, paesi, livelli di esperienza): la saturazione si
  misura per segmento.
- **Perché funziona.** Guest, Bunce e Johnson (60 interviste): "saturation occurred within the first twelve
  interviews, although basic elements for metathemes were present as early as six" ([Field Methods 2006](https://doi.org/10.1177/1525822X05279903)).
  Hennink, Kaiser e Marconi: code saturation a 9 interviste, ma "16 to 24 interviews were needed to reach meaning
  saturation" ([QHR 2017](https://doi.org/10.1177/1049732316665344)). La revisione di 23 studi trova 9–17 interviste
  o 4–8 focus group, per popolazioni omogenee e obiettivi stretti ([Soc Sci Med 2022](https://doi.org/10.1016/j.socscimed.2021.114523)).
  CXL: 100–200 risposte, oltre le quali "the answers tend to get repetitive" ([Birkett 2015](https://cxl.com/blog/customer-surveys/)).
  JTBD: pattern "often within 5 to 8 interviews" ([jobstobedone.org](https://jobstobedone.org/switch-interview/)).
  Wynter: message test 15 minimo, 30 consigliato ([Wynter](https://wynter.com/products/message-testing)); Lyssna:
  preference test "100-200 participants" ([Lyssna](https://www.lyssna.com/guides/preference-testing-guide/)).
- **Come si scrive.** Procedura a ondate (Wynter la descrive per la ricerca B2B, [Wynter, sample size](https://wynter.com/post/a-good-sample-size-for-qualitative-research)):
  1. Prima ondata: 6 interviste o 50 risposte. Codifica.
  2. Seconda ondata: altre 4–6 interviste o 50 risposte. Segna per ogni unità se ripete, approfondisce o porta un tema
     nuovo.
  3. Fermati quando un'ondata intera non cambia la lista dei primi 3–4 temi per categoria.
- **Template.** Log di saturazione (`esempio nostro`): Unità · Data · Temi ripetuti · Temi approfonditi · Temi nuovi ·
  Cambia la top 4? (sì/no).
- **Esempi reali.** Beachway: 500+ recensioni in 2–3 ore bastavano per trovare la headline (CP-031); Learn Visual
  Studio: 200 risposte on-site per segmentare (RS-007).
- **In italiano.** Nei mercati italiani di nicchia è normale non arrivare a 100 risposte: CXL ammette che "10 responses
  is better than zero" ([Birkett 2015](https://cxl.com/blog/customer-surveys/)); compensa con recensioni di prodotti
  adiacenti anche in inglese (solo per i temi).
- **Evidenza.** FORTE per la saturazione delle interviste (studi empirici e revisione sistematica, con il limite delle
  popolazioni omogenee); PRACTITIONER per i numeri dei sondaggi CRO e dei test dei vendor.
- **Errori comuni.** Usare "5 utenti" (Nielsen) come regola per le interviste di messaggio (vedi RS-018); dichiarare
  la saturazione senza log.
- **Collegamenti.** RS-003, RS-009, RS-012, RS-014, RS-018.
- **Fonti.** Guest, Bunce, Johnson 2006; Hennink, Kaiser, Marconi 2017; Hennink & Kaiser 2022; CXL 2015;
  jobstobedone.org; Wynter; Lyssna.

### RS-014 · Five-second test e preference test sulle parole

- **Regola.** Usa il **five-second test** per la headline e il hero: mostri la schermata per 5 secondi, poi chiedi
  "Che cosa offre questa pagina? Per chi è? Che cosa faresti adesso?". Usa il **preference test** solo per scegliere
  tra 2–3 headline già buone e **chiedi sempre il perché**. Nessuno dei due sostituisce l'A/B test sulla conversione:
  servono a scartare le varianti confuse prima.
- **Perché funziona.** Lyssna: il five-second test verifica se l'utente capisce "What your product or service does,
  Who it's designed for, What makes it valuable or different, What action they should take next" ([Lyssna, five
  second testing](https://www.lyssna.com/guides/five-second-testing-guide/)); è lo stesso ordine di chiarezza e
  rilevanza di RS-012. Il preference test dice quale variante piace e perché, ma la preferenza dichiarata non è la
  conversione: Lyssna stessa consiglia di seguire con test di usabilità o A/B ([preference testing](https://www.lyssna.com/guides/preference-testing-guide/)).
- **Come si scrive.**
  - Five-second: 1 schermata, 5 s, 3 domande aperte; conta quante risposte alla prima domanda coincidono con la tua
    one-liner (obiettivo di pratica: la maggioranza).
  - Preference: varianti che differiscono **solo** nel testo; ordine casuale; domanda finale "Perché hai scelto
    questa?".
  - Inserisci le risposte nel foglio VOC: le parole con cui le persone riassumono la pagina sono candidati per la
    sub-headline.
- **Template.** (`esempio nostro`) "Hai visto questa pagina per 5 secondi. In una frase, che cosa vende?"; "A chi pensi
  che sia rivolta?"; "Quale delle due frasi ti farebbe continuare a leggere? Perché?".
- **Esempi reali.** Lyssna elenca headline, hero, email header e ads come casi d'uso del five-second test (stessa
  fonte).
- **In italiano.** Le headline italiane sono più lunghe: in 5 secondi un lettore ne legge meno parole. Se la risposta
  coincide solo con la prima metà della headline, la seconda metà non lavora.
- **Evidenza.** CONVENZIONE (metodo di UX research; nessun dato di validità predittiva sulla conversione trovato).
- **Errori comuni.** Usare il preference test per decidere il prezzo o la CTA; varianti che cambiano testo e immagine
  insieme.
- **Collegamenti.** RS-012, RS-013, ATF- (above-the-fold), HL- (headlines.md).
- **Fonti.** Lyssna, *Five second testing guide* (2023); Lyssna, *Preference testing guide* (2023).

## Dalla ricerca al copy

### RS-015 · Trasformare le frasi del cliente in headline, bullet, obiezioni e CTA

- **Regola.** Ogni blocco della pagina nasce da righe del foglio VOC e porta accanto il loro ID. Procedura: per ogni
  categoria prendi i 3–4 codici in cima (RS-003), scegli per ognuno **la frase letterale più specifica** (con numero,
  oggetto concreto o immagine), poi applica il minimo di editing: taglia, cambia la persona, non sostituire le parole
  chiave del cliente con sinonimi "di marketing".
- **Perché funziona.** Le parole del cliente rispecchiano il modo in cui il lettore pensa al problema, quindi sono
  riconosciute (CP-030). Nel caso Beachway la headline vincente è una frase di recensione quasi intatta (CP-031). In
  Learn Visual Studio la sub-headline ha usato parole ricorrenti dei clienti ("practical exercises", "step-by-step
  roadmap") e il primo test, che diceva per chi erano le lezioni e il risultato, ha dato +9,2% di conversioni ai corsi;
  la variante successiva +66,3% di clic sulla CTA principale ([CXL, Havice 2020](https://cxl.com/blog/voice-of-customer/)).
- **Come si scrive.** Mappa di trasformazione (`esempio nostro`):

  | Categoria VOC | Diventa | Editing ammesso |
  |---|---|---|
  | Risultato (top 1) | Headline | togli "io", porta al "tu" o all'impersonale |
  | Dolore + trigger | Pre-headline o prima frase del lead | lascia la frase com'è, tra virgolette se citazione |
  | Risultati 2–4 | Bullet | aggiungi il "come" (meccanismo) dopo i due punti |
  | Obiezioni top 4 | FAQ (domanda = frase del cliente) + riga sotto CTA | domanda letterale, risposta tua |
  | Alternative | Tabella confronto, sezione "perché non…" | nomi reali delle alternative citate |
  | Parole ricorrenti | Glossario in MESSAGING.md | nessuno |
  | Frasi ★ dei clienti | Testimonial (con permesso) | nessuno |

  Esempio di trasformazione (`esempio nostro`): frase VOC "ogni anno a giugno vado in ansia per l'F24" → pre-headline
  "Ogni giugno, la stessa ansia per l'F24?" → headline (risultato top) "Fai il forfettario da solo, senza paura di
  sbagliare" → riga sotto CTA dall'obiezione top "E se sbaglio i calcoli?" → "Ogni modello ha i controlli automatici
  delle cifre".
- **Template.** (`esempio nostro`)
  - Headline: "[Risultato con le parole del cliente], [senza + dolore con le sue parole]"
  - Pre-headline: "[Frase-dolore letterale]?"
  - Bullet: "[Risultato del cliente]: [come lo ottieni]"
  - FAQ: "[Obiezione letterale]?" → "[Fatto] + [prova] + [garanzia]"
  - CTA: verbo + l'oggetto con il nome usato dal cliente ("Scarica i modelli", non "Scarica le risorse")
- **Esempi reali.** Beachway: "If you think you need rehab, you do." contro "Your Addiction Ends Here" (CP-031);
  Monthly1K: le paure dei non acquirenti in ordine di frequenza sono diventate l'ordine della pagina e la sezione
  "Failure Olympics" ([okdork 2013](https://okdork.com/2013/10/14/how-to-use-surveys-to-get-insane-results/)).
- **In italiano.** Le frasi spontanee italiane hanno spesso dialettismi, iperboli ("un incubo", "mi sono fatto il
  sangue amaro") e anglicismi del settore: tienili se il pubblico li usa davvero, togli solo gli errori ortografici.
  Il passaggio dall'"io" della recensione al "tu" della headline è il punto in cui si rischia il tono da televendita:
  rileggi ad alta voce.
- **Evidenza.** PRACTITIONER (casi Copyhackers e CXL, singoli test senza replica pubblicata) + CONVENZIONE.
- **Errori comuni.** "Migliorare" la frase del cliente fino a renderla generica; usare il linguaggio del cliente solo
  nei testimonial.
- **Collegamenti.** CP-030, CP-031, CP-074, RS-003, RS-004, HL- (headlines.md), BN- (benefits-bullets.md), OB-
  (objections-faq.md), CT-001.
- **Fonti.** CXL, Havice 2020; Copyhackers 2014; Kagan 2013.

### RS-016 · Codifica con sticky notes e affinity diagram

- **Regola.** Quando le frasi sono più di 150 o il team deve allinearsi, stampa o copia ogni frase su una nota
  (fisica o digitale), raggruppa **in silenzio** per somiglianza, dai un nome a ogni gruppo **dopo** averlo formato,
  poi ordina i gruppi per frequenza e intensità. I nomi dei gruppi diventano i codici del foglio VOC (RS-003).
- **Perché funziona.** L'affinity diagram organizza osservazioni in "distinct clusters" in tre passi: generare le
  note, raggrupparle in temi, dare priorità ai gruppi ([NN/g, Krause & Pernice 2024](https://www.nngroup.com/articles/affinity-diagram/)).
  Griffin & Hauser confrontano proprio le carte di affinità di gruppo con una tecnica basata sull'ordinamento fatto dai
  clienti per strutturare la gerarchia dei bisogni ([Marketing Science 1993](https://doi.org/10.1287/mksc.12.1.1)).
- **Come si scrive.**
  1. Una nota = una frase letterale + ID (non sintesi).
  2. Raggruppa senza parlare (riduce l'influenza di chi parla per primo).
  3. Nome del gruppo = una frase al modo del cliente ("Ho paura di sbagliare i calcoli"), non un'etichetta astratta
     ("Ansia").
  4. Conta note per gruppo; il conteggio va nel foglio.
- **Template.** Nomi di gruppo in prima persona (`esempio nostro`): "Non ho tempo di studiare il fisco"; "Il
  commercialista costa più di quanto mi fa risparmiare"; "Non capisco cosa pago".
- **Esempi reali.** NN/g descrive affinity diagram fisici e virtuali come metodo standard di sintesi della ricerca UX
  ([NN/g 2024](https://www.nngroup.com/articles/affinity-diagram/)).
- **In italiano.** Nominare i gruppi in prima persona italiana produce già bozze di headline e di FAQ.
- **Evidenza.** CONVENZIONE (metodo standard UX e QFD).
- **Errori comuni.** Gruppi con nomi da slide ("Pricing", "UX"); note con interpretazioni invece di citazioni.
- **Collegamenti.** RS-003, RS-004, RS-015.
- **Fonti.** NN/g *Affinity Diagramming* (2024); Griffin & Hauser 1993.

### RS-017 · Ricerca nel metodo RMBC: il brief prima del copy

- **Regola.** Chiudi la ricerca con un **brief di 1–2 pagine** prima di scrivere qualsiasi blocco: pubblico e
  consapevolezza; top 3 dolori, risultati, obiezioni (con ID VOC); meccanismo del problema e della soluzione; prove
  disponibili; offerta; parole da usare ed evitare. Il copy si scrive solo da questo documento. Nel workspace il brief
  corrisponde a `strategy/MESSAGING.md` e `strategy/SITE-STRATEGY.md`.
- **Perché funziona.** RMBC (Research, Mechanism, Brief, Copy) di Stefan Georgi mette la ricerca prima di meccanismo,
  brief e scrittura (CP-043). Georgi si presenta come "Creator of the RMBC Method" ([stefanpaulgeorgi.com](https://www.stefanpaulgeorgi.com/));
  il sito del metodo non era raggiungibile in verifica (errore 522), come già annotato in CP-043, quindi i dettagli
  del metodo qui sono di pratica e non citati dalla fonte.
- **Come si scrive.** Indice del brief (`esempio nostro`):
  1. Lettore: chi, livello di consapevolezza, trigger tipico (RS-004)
  2. Dolori: 3 frasi VOC con ID
  3. Risultati desiderati: 3 frasi VOC con ID
  4. Obiezioni: 4 frasi VOC con ID e risposta
  5. Meccanismo: perché il problema esiste, perché la soluzione funziona (CP-013)
  6. Prove: dati, casi, testimonial reali disponibili
  7. Offerta: cosa, prezzo, garanzia (OFFER.md)
  8. Glossario: parole del cliente da usare, parole da evitare
- **Template.** Riga del brief (`esempio nostro`): "Obiezione 1 (VOC-041, 23 menzioni): «e se sbaglio i calcoli?» →
  Risposta: controlli automatici + revisione del modello + rimborso 30 giorni."
- **Esempi reali.** Nessun brief RMBC pubblico verificato.
- **In italiano.** Tieni le frasi VOC nel brief in italiano originale anche se il copywriter lavora in inglese: la
  traduzione dopo perde le parole del cliente.
- **Evidenza.** CONVENZIONE (metodo commerciale, fonte primaria non raggiungibile).
- **Errori comuni.** Brief scritto prima della ricerca; brief senza ID delle frasi (diventa opinione).
- **Collegamenti.** CP-043, CP-013, CP-030, RS-003, RS-015.
- **Fonti.** stefanpaulgeorgi.com (homepage, verificata); thermbcmethod.com (non raggiungibile, errore 522).

### RS-018 · MITO: "5 utenti bastano" applicato alla ricerca di messaggio

- **Regola.** Non usare la regola dei 5 utenti di Nielsen per dimensionare interviste di messaggio, sondaggi o message
  test. Vale per i **test di usabilità iterativi** con un design, non per scoprire temi di motivazione in un mercato né
  per scegliere tra headline.
- **Perché funziona.** Nielsen ricava il 5 da una curva in cui ogni utente trova in media il 31% dei problemi di
  usabilità; con 5 utenti si trova circa l'85%, e servono 15 utenti per trovarli quasi tutti, da dividere in 3 test
  iterativi da 5 ([Nielsen 2000](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/)). Per
  metriche quantitative Nielsen stesso raccomanda circa 20 utenti ([NN/g 2006](https://www.nngroup.com/articles/quantitative-studies-how-many-users/)).
  La ricerca di messaggio cerca temi e linguaggio in popolazioni eterogenee: gli studi sulla saturazione indicano 9–17
  interviste per segmento omogeneo e fino a 16–24 per la meaning saturation (RS-013).
- **Come si scrive.** Usa questa tabella di scelta (`esempio nostro`, numeri da RS-013):

  | Domanda | Metodo | Ordine di grandezza |
  |---|---|---|
  | Il form si usa senza errori? | usability test | 5 per iterazione |
  | Perché comprano / non comprano? | interviste | 9–17 per segmento |
  | Quali parole usano? | review mining + sondaggio | centinaia di recensioni, 100–200 risposte |
  | La headline si capisce? | message test / five-second | 15–30 |
  | Quale di due headline preferiscono? | preference test | 100–200 |
  | Quale converte? | A/B test | calcolo della potenza |

- **Template.** Non applicabile.
- **Esempi reali.** Nielsen: "Elaborate usability tests are a waste of resources. The best results come from testing
  no more than 5 users and running as many small tests as you can afford" ([Nielsen 2000](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/)).
- **In italiano.** La regola circola in italiano come "bastano 5 utenti" senza il contesto dell'usabilità.
- **Evidenza.** MITO (come regola per la ricerca di messaggio). La regola originale resta valida nel suo ambito.
- **Errori comuni.** Cinque interviste a clienti amici e una headline decisa da lì.
- **Collegamenti.** RS-012, RS-013, RS-014.
- **Fonti.** Nielsen, *Why You Only Need to Test with 5 Users* (2000); Nielsen, *Quantitative Studies: How Many Users
  to Test?* (2006).

### RS-019 · MITO: "Chiedi ai clienti che cosa vogliono" e "lo comprerei" come prova

- **Regola.** Le risposte a domande sul futuro ("compreresti?", "quanto pagheresti?", "ti piace questa headline?") non
  sono dati sul linguaggio né sulla domanda: non vanno nel foglio VOC e non decidono la headline. Al loro posto: fatti
  passati (RS-010), comportamento osservato, message test strutturato (RS-012) e A/B test.
- **Perché funziona.** Fitzpatrick costruisce *The Mom Test* sul fatto che le persone dicono ciò che fa piacere quando
  parli della tua idea ("when everyone is lying to you", [momtestbook.com](https://www.momtestbook.com/)). Havice:
  "humans are notorious for doing one thing and saying another" e l'esempio della cena "sana" che diventa pizza
  surgelata ([Copyhackers 2022](https://copyhackers.com/2022/03/what-is-an-open-ended-question/)). Wynter separa
  esplicitamente il message test (che cosa capisce e crede il lettore) dal preference test (quale vince), e nessuno dei
  due sostituisce la conversione ([Wynter](https://wynter.com/products/message-testing)).
- **Come si scrive.** Filtro sul foglio VOC (`esempio nostro`): elimina le righe con condizionale ("comprerei",
  "userei", "sarebbe bello"), con giudizi sulla tua idea ("ottima idea") o con richieste di feature non legate a un
  episodio raccontato.
- **Template.** Non applicabile.
- **Esempi reali.** Wynter, pagina prodotto: "You ask three loyal customers what they think. They tell you it's great.
  Your pipeline doesn't care what your loyal customers think." ([Wynter](https://wynter.com/products/message-testing)).
- **In italiano.** Il condizionale di cortesia è frequente nelle risposte italiane: filtralo anche quando la frase
  sembra un fatto ("io lo userei tutti i giorni").
- **Evidenza.** MITO (come metodo di ricerca di messaggio); CONVENZIONE per l'alternativa.
- **Errori comuni.** Sondaggio "Quale di queste 5 headline ti piace di più?" a una lista di clienti.
- **Collegamenti.** RS-010, RS-012, RS-014, RS-018.
- **Fonti.** Fitzpatrick, *The Mom Test*; Copyhackers 2022; Wynter.

## Miti e citazioni sbagliate

- **"Bastano 5 utenti."** Vale per l'usabilità iterativa, non per la ricerca di messaggio: RS-018.
- **"La saturazione arriva sempre a 12 interviste."** Guest et al. trovano 12 in uno studio con donne di due paesi
  dell'Africa occidentale; Hennink et al. separano code saturation (9) da meaning saturation (16–24); la revisione del
  2022 dà 9–17 per popolazioni omogenee. Usa 12 come stima di pianificazione per segmento, non come quota: RS-013.
- **"Chiedi ai clienti che cosa vogliono."** Le domande sul futuro producono bugie gentili: RS-010, RS-019.
- **"Il review mining dà +400%."** Il >400% di Beachway è sui clic del bottone in un singolo test del vendor; sui form
  della pagina successiva il dato è >20% (CP-031, [Copyhackers](https://copyhackers.com/2014/10/amazon-review-mining/)). Non è un effetto atteso.
- **"Le 4 forze sono di Christensen."** Il diagramma delle forze è di Bob Moesta e Chris Spiek; jobstobedone.org
  segnala che è "frequently (mis)attributed" ([Four Forces](https://jobstobedone.org/the-four-forces/)).

## Fonti verificate

| Autore | Titolo | Anno | Tipo | URL | Stato | Note |
|---|---|---|---|---|---|---|
| Wiebe, J. (Copyhackers) | Amazon review mining for copywriting | 2014 | articolo + caso | https://copyhackers.com/2014/10/amazon-review-mining/ | verificata | Beachway, 500+ recensioni, >400% clic |
| Chow, M. (Copyhackers) | What's an open-ended question? | 2022 | articolo | https://copyhackers.com/2022/03/what-is-an-open-ended-question/ | verificata | citazioni Havice, thank-you page |
| Havice, J. (CXL) | Use Voice-of-Customer Research to Boost Conversions | 2020 (agg. 2024) | articolo + caso | https://cxl.com/blog/voice-of-customer/ | verificata | LVS +9,2%, +66,3% |
| Birkett, A. (CXL) | 6 Ways You're Messing Up Customer Surveys | 2015 (agg. 2022) | articolo | https://cxl.com/blog/customer-surveys/ | verificata | 100–200 risposte, domande Blanks |
| Niggulis, O. (CXL) | Everything You Need To Know About Designing Valuable Customer Surveys | 2014 | articolo | https://cxl.com/blog/qualitative-surveys/ | verificata | segmenti da sondare |
| Kagan, N. | How One Survey Created Insane Results | 2013 | caso | https://okdork.com/2013/10/14/how-to-use-surveys-to-get-insane-results/ | verificata | 30.000 email, 30 acquisti |
| Kaushik, A. | The Three Greatest Survey Questions Ever | 2007 | articolo | https://www.kaushik.net/avinash/the-three-greatest-survey-questions-ever/ | verificata | 3 domande |
| Moesta, B.; Spiek, C. | How to Run a Switch Interview | corrente | guida | https://jobstobedone.org/switch-interview/ | verificata | 30–90 giorni, 45–90 min, 5–8 interviste |
| Moesta, B.; Spiek, C. | The Four Forces of Progress | corrente | guida | https://jobstobedone.org/the-four-forces/ | verificata | Push + Pull > Anxiety + Habit |
| Spiek, C. (JTBD Radio) | Unpacking the Progress Making Forces Diagram | — | podcast + trascrizione | https://jobstobedone.org/radio/unpacking-the-progress-making-forces-diagram/ | verificata | 80% rumore |
| Moesta, B.; Engle, G. | Demand-Side Sales 101 | 2020 | libro | https://openlibrary.org/works/OL22373615W | verificata (esistenza) | — |
| Christensen, C. et al. | Competing Against Luck | 2016 | libro | https://openlibrary.org/works/OL26488605W | verificata (esistenza) | intervista materasso |
| Fitzpatrick, R. | The Mom Test | 2014 | libro | https://www.momtestbook.com/ | verificata (sito) | testo del libro non riletto |
| Guest, G.; Bunce, A.; Johnson, L. | How Many Interviews Are Enough? | 2006 | paper (Field Methods) | https://doi.org/10.1177/1525822X05279903 | verificata (abstract) | 12; metatemi a 6 |
| Hennink, M.; Kaiser, B.; Marconi, V. | Code Saturation Versus Meaning Saturation | 2017 | paper (QHR) | https://doi.org/10.1177/1049732316665344 | verificata (abstract) | 9 vs 16–24 |
| Hennink, M.; Kaiser, B. | Sample sizes for saturation in qualitative research: a systematic review | 2022 | revisione sistematica | https://doi.org/10.1016/j.socscimed.2021.114523 | verificata (abstract) | 9–17 interviste, 4–8 FG |
| Griffin, A.; Hauser, J. | The Voice of the Customer | 1993 | paper (Marketing Science) | https://doi.org/10.1287/mksc.12.1.1 | verificata (abstract) | QFD, affinity charts |
| Nielsen, J. | Why You Only Need to Test with 5 Users | 2000 | articolo | https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ | verificata | L = 31%, 85% |
| Nielsen, J. | Quantitative Studies: How Many Users to Test? | 2006 | articolo | https://www.nngroup.com/articles/quantitative-studies-how-many-users/ | verificata | 20 utenti |
| Krause, R.; Pernice, K. (NN/g) | Affinity Diagramming | 2024 | articolo | https://www.nngroup.com/articles/affinity-diagram/ | verificata | 3 passi |
| Wynter | B2B Message Layers framework | corrente | articolo vendor | https://wynter.com/post/b2b-message-layers-framework-wynter | verificata | chiarezza → differenziazione |
| Wynter | B2B Message Testing | corrente | pagina prodotto | https://wynter.com/products/message-testing | verificata | 15 min, 30 consigliati; Cognism +43% |
| Wynter | A good sample size for qualitative research | corrente | articolo vendor | https://wynter.com/post/a-good-sample-size-for-qualitative-research | verificata | ondate, ~15 |
| Lyssna | Five second testing guide | 2023 | guida | https://www.lyssna.com/guides/five-second-testing-guide/ | verificata | 4 domande di chiarezza |
| Lyssna | Preference testing guide | 2023 | guida | https://www.lyssna.com/guides/preference-testing-guide/ | verificata | 100–200 partecipanti |
| Hillman, A. (Stacking the Bricks) | EP42 – What is Sales Safari? | — | podcast + trascrizione | https://stackingthebricks.com/podcast/ep42-what-is-sales-safari-with-eteinne-garbugli/ | verificata | metodo di Amy Hoy |
| Georgi, S. | Homepage (RMBC) | corrente | sito | https://www.stefanpaulgeorgi.com/ | verificata | "Creator of the RMBC Method" |
| Georgi, S. | The RMBC Method | — | sito | https://www.thermbcmethod.com/ | non trovata | errore 522 |
| Hotjar | Post-purchase survey questions | — | articolo | https://www.hotjar.com/blog/post-purchase-survey-questions/ | non trovata | redirect a Contentsquare, Wayback 404 |
