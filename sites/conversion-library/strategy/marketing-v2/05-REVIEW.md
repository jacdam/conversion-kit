# 05 · Revisione del copy · Report v2 lato marketing

Ruolo: copy chief e fact-checker. Ho riletto `04-COPY.md` (versione delle 16:03) contro i file che lo reggono: il
BRIEF, 01, 02 e 03; `window.R` del report v1; le schede, aperte con `cs.py card`; le regole di design e di copy; i
file degli elementi in `sites/conversion-library/elements/`; `landing/copy-notes.json`. Ho passato anche il linter di
`scrittura-umana`: 56 segnalazioni, quasi tutte nelle righe «Perché» e negli elenchi di schede, che non vanno in
pagina. Qui sotto ci sono solo quelle che toccano il copy.

Ogni punto ha quattro campi: **dove**, **problema**, **regola** (ID) e **correzione** (testo pronto da incollare).
Gravità: **[F]** = errore di fatto, da correggere prima di pubblicare · **[V]** = voce o forma · **[S]** = struttura o
chiarezza.

Prima il giudizio d'insieme. Il lavoro è serio. Ogni dato che ho controllato ha la sua fonte. Non ci sono punti
esclamativi, non c'è paura, non ci sono garanzie di risultato. Le correzioni della Fase A sono entrate tutte («oltre
cento», «16 temi più 52 modelli», le 50 tecniche, Microsoft Canada, Performable). I problemi veri sono pochi e si
concentrano in un punto: in alcuni posti la pagina attacca **voti che nessuno ha assegnato**, ed è proprio la promessa
su cui la pagina chiede fiducia.

---

## 1 · Fatti e numeri

Verificati e corretti (non serve fare niente): 1.935, 1.852, 1923 Hopkins, 822 con A 61 · B 260 · C 381 · D 120 e
«una su sette» (14,6%); 47 elementi e 471 varianti; i numeri per famiglia della sezione 4 (5/5/5/6/6/6/7/7 elementi,
60+60+60+50+71+70+50+50 = 471, controllati su `elements/*/` e `validate.mjs`); 150, 189, 243, 99 con 8 bloccanti, 6
skill; i dati dei miti (Huge 2014 con 48 partecipanti, NN/g 2018 57% e 74% su 130.000 fissazioni, Aagaard −18,70% e
+19,47% sullo stesso sito); Conrad 2010 (3.179 persone, 21,8% contro 12,7%); Seckler, CHI 2014 (78% contro 42%); Shu e
Carlson 2014 (4 esperimenti); Barton 2022 (131 studi); You, Vadakkepatt e Joshi 2015 (51 studi); Maslowska 2017
(4,2–4,5); le regole del `rating-summary` (un decimale, filtri cliccabili, «Voto più basso», niente distribuzione sotto
circa 10 voti, 40–56 px, righe ≥ 44 px); le tre tab (Two-column, Mobile stacked, Critical-first esistono);
«almeno cinque headline» nella skill `cs-copy` (SKILL.md, passo 5); «circa dieci varianti» per elemento (da 10 a 11);
fonti del 2026 (50, quindi «di quest'anno» va bene); la lista «Cosa non trovi ancora», presa quasi parola per
parola dal v1.

### 1.1 [F] Il voto dato all'elemento intero (hero, cartellino del visual)
- **Dove:** sezione 1, «Cartellino sul visual: Voto A · meta-analisi di 51 studi». È la domanda (c) del copywriter.
- **Problema:** il voto è delle schede, non degli elementi. `rating-summary.js` cita cinque schede: SP-017 A, SP-016 B,
  SP-020 C, SP-013, SP-024 C. Un cartellino «Voto A» sull'elemento dice che tutto l'elemento ha la prova più forte. È
  la prima cosa che vede uno scettico, e se apre la demo nella sezione 5 trova subito un «Voto B».
- **Regola:** VO-023 (certezza solo dove c'è), AU-019 · A (la credibilità si perde alla prima incoerenza scoperta),
  decisione del direttore n. 4 (una sola scala, quella delle schede).
- **Correzione:** `Regge su 5 schede · la più forte: voto A, 51 studi`. Se manca lo spazio: `5 schede · la più forte ha voto A`.

### 1.2 [F] «Il voto della prova accanto a ogni regola», e «layout con voto»
- **Dove:** sub dell'hero («il voto della prova accanto a ogni regola»), meta description («Ogni regola ha la sua fonte
  e il suo voto»), didascalia del visual («con il voto della sua prova»), barra fissa («471 layout con voto»), headline
  3 («ognuno con il voto della sua prova»).
- **Problema:** il voto A–D lo hanno solo le 822 schede di principio. Le 243 regole di design e le 346 di copy hanno
  una scala diversa, che il direttore ha deciso di non mostrare. I layout non hanno voto: sono collegati a schede che
  ce l'hanno. Detto così, chi apre una regola di design e non trova la lettera pensa che la promessa fosse falsa.
- **Regola:** VO-023, AU-019 · A, decisione del direttore n. 4.
- **Correzione:**
  - Sub: `La libreria gratuita: 471 varianti di 47 elementi da copiare, le parole già scritte e, accanto a ogni elemento, le schede che lo reggono con il loro voto. Skill per agenti AI incluse.` (29 parole, dentro SX-037)
  - Meta description: `Libreria gratuita per chi fa landing: 471 varianti da copiare, template in italiano e skill per agenti AI. Ogni elemento cita le sue fonti e il loro voto.`
  - Didascalia del visual: `Uno dei 47 elementi, dal vivo: il riepilogo delle recensioni, con le schede che lo reggono.`
  - Barra fissa (≤ 28 caratteri): `Gratis · 471 varianti` (21)

### 1.3 [F] Il prezzo che finisce in 9 (sezione 9, riga 7)
- **Dove:** «**Il prezzo che finisce in 9.** Funziona se cambia la prima cifra: in un test, un vestito passato da 34 a
  39 $ ha venduto circa un terzo in più.»
- **Problema:** la frase si smentisce da sola, perché 34 e 39 hanno la stessa prima cifra. La condizione «se cambia la
  cifra di sinistra» viene dalla scheda **PR-014** (left-digit effect, voto **B**), non da PR-013. PR-013 dice
  un'altra cosa: l'effetto è più forte sui prodotti nuovi e si riduce se c'è già un segnale di sconto. In più,
  in una lista intitolata «come si applica» il dato si legge come «alza il prezzo e vendi di più». L'errore viene
  dalla riserva di `02-PROOF.md` §2: l'ho segnalato anche al traduttore.
- **Regola:** EV-001 (dato correlazionale o di campo, detto per quello che è), VO-023.
- **Correzione:** `**Il prezzo che finisce in 9.** Sui prodotti di fascia media, scrivi 39 e non 40. In un test sul campo, un vestito da 39 $ ha venduto circa un terzo in più che a 34 $ (Anderson e Simester, 2003).`

### 1.4 [F] La nota sulle scale nella pagina fonti
- **Dove:** sezione 10, pagina fonti collegata: «FORTE vale A o B, PRACTITIONER e CONVENZIONE valgono C, MITO vale D».
- **Problema:** nessun file dello studio fa questa conversione. Scritta così, assegna voti che nessuno ha dato. Va
  anche contro la decisione n. 4 del direttore («le etichette FORTE/PRACTITIONER restano interne») e contro la mia
  risposta in bacheca all'architetto.
- **Regola:** decisione del direttore n. 4, AU-019 · A.
- **Correzione:** `Le lettere A–D sono il voto delle 822 schede di principio. Le regole di design e di copy dicono a parole su cosa poggiano: uno studio pubblicato, un test, la prassi del settore. Ogni regola cita le schede da cui viene, e lì trovi la lettera.`

### 1.5 [F] 83 fonti «non ancora verificate»
- **Dove:** sezione 10, pagina fonti: «83 fonti non sono ancora verificate. Mostrale».
- **Problema:** delle 83, una parte risulta «non trovata» (in `window.R` ci sono 55 righe «non trovata» e 44 «da
  verificare», con doppioni tra le liste). «Non ancora» promette una verifica che per molte non arriverà.
- **Regola:** AU-019 · A, VO-023.
- **Correzione:** `83 fonti non le ho trovate o non le ho ancora controllate. Mostrale`

### 1.6 [F] La demo della skill «invariata»
- **Dove:** sezione 7, «Demo (estratto vero, invariato)».
- **Problema:** l'estratto è tagliato. In `copy-notes.json` la nota `#em-m` continua con «Gli errori del form seguono
  la stessa logica…», e il campo «da» ha anche CT-016 e CT-020, che nel copy mancano. Il testo è vero, ma la parola
  «invariato» no. Un lettore S3 che confronta i due testi lo nota.
- **Regola:** AU-021 · A (mostrare il processo funziona solo se è quello vero).
- **Correzione:** come intestazione interna `Demo (estratto vero, tagliato)`. In pagina chiudi il «Perché» con `[…]`
  e scrivi il campo completo: `Da: FX-058 · CT-011 · CT-012 · CTA-010 · AU-039 · OB-018 · CT-016 · CT-020`.

### 1.7 [F] Il confronto con le alternative (sezione 2)
- **Dove:** tabella, celle «A grandi linee», «Raramente», «Dipende dal file», e la colonna «Skill di stile per
  l'agente» con «No» alla riga «Quanto è provata ogni scelta». È la domanda (a) del copywriter.
- **Problema:** sono giudizi su categorie di concorrenti, e nessuno li ha misurati. «Raramente» è un avverbio di
  frequenza senza conteggio. Con un pubblico di sofisticazione 4–5 la tabella è il primo punto dove si cerca la
  forzatura. La colonna sulle skill di stile parla di prodotti specifici che il lettore conosce: basta un controesempio
  e la tabella crolla, insieme alla riga onesta che ha accanto.
- **Regola:** SX-030 (confronto onesto), AF-011 · B (pochi criteri, valori verificabili), VO-012 (affermazioni
  oggettive), BRIEF («nessun claim inventato»).
- **Correzione:** togli la colonna «Skill di stile per l'agente», così la tabella ha 3 colonne. Nelle due colonne che
  restano, al posto dell'avverbio scrivi cosa ci si trova:

| | Checklist, thread, corsi | Swipe file e gallerie | La libreria |
|---|---|---|---|
| Dove va l'elemento, in pixel | Cosa fare, di solito senza misure | Lo vedi, senza misure | 243 regole con la misura |
| Le parole da scrivere | Consigli generali | Esempi, senza esito | 150 template in italiano |
| Quanto è provata ogni scelta | Non lo dicono | Non lo dicono | Voto da A a D, con la fonte |
| Il tuo agente lo usa | No | No | Sì, 6 skill |
| Cosa funziona sulla tua pagina | No | No | No. Lo dice solo un test |

  «Esempi, senza esito» e «Non lo dicono» vengono dalle parole del target (01 §4.3, frase 28: «I don't know how well
  the various ads have done»). Il confronto con le skill di stile resta solo nella riga di contrasto della sezione 7,
  e anche lì va riscritto (vedi 3.5).

### 1.8 [F] Le 50 contro le 61 (sezione 9)
- **Dove:** la barra mostra «A 61», la lista sotto dice «Le 50 tecniche con la prova più forte».
- **Problema:** il lettore vede 61 e 50 a pochi centimetri di distanza e cerca le 11 che mancano. Non spiegare la
  sottrazione andava bene finché i due numeri non stavano nella stessa sezione.
- **Regola:** AU-019 · A (un limite detto prima vale più di uno scoperto), BRIEF (tono neutro sui dark pattern).
- **Correzione:** titolo della lista `Le 50 tecniche con voto A da applicare`. Sotto il bottone «Mostra tutte e 50»,
  in piccolo: `Le altre 11 con voto A misurano tecniche di pressione: sono nella loro tab.`

### 1.9 [F] Hormozi tra «chi misura le pagine»
- **Dove:** sezione 10, gruppo 1.
- **Problema:** Hormozi scrive di offerte e lead e non misura pagine. Lo stesso vale, in parte, per Krug, che ha
  scritto un libro di usabilità del 2000. Per 01 §5.3 Hormozi non ha prove di riconoscimento presso il target e va in
  seconda riga. L'ordine indicato per S1 è Cialdini, NN/g, Baymard, Kahneman, CXL.
- **Regola:** AU-001 · B (l'autorità presa in prestito deve essere pertinente), 01 §5.3.
- **Correzione:**
  - `Chi misura le pagine oggi:` Nielsen Norman Group · Baymard Institute · CXL · GoodUI · Michael Aagaard · Luke Wroblewski · Ronny Kohavi
  - `Chi ha studiato come decidiamo:` Robert Cialdini · Daniel Kahneman e Amos Tversky · Richard Thaler e Cass Sunstein · B. J. Fogg · Steve Krug
  - `Chi ha inventato la pubblicità che si misura:` Claude Hopkins · John Caples · David Ogilvy · Eugene Schwartz · Joseph Sugarman · Gary Halbert
  - `E chi scrive pagine e offerte oggi:` Joanna Wiebe · Alex Hormozi

  Su desktop, ordine dei gruppi per S1: il secondo gruppo (Cialdini, Kahneman) va subito accanto al primo.

### 1.10 [F] FAQ 5: cosa controlla la checklist
- **Dove:** «La checklist di revisione controlla anche messaggio e offerta».
- **Problema:** `design/checklist.md` controlla come l'offerta è presentata (carosello, banner, top bar coerente con
  la headline). Non giudica se l'offerta sia buona. «Controlla l'offerta» promette più di quello che c'è.
- **Regola:** VO-023.
- **Correzione:** `Allora la pagina da sola non basta, ed è meglio saperlo subito. La checklist controlla anche come presenti messaggio e offerta. Per l'offerta in sé c'è la skill cs-offer, che lavora su pacchetti, prezzo e garanzia.`

### 1.11 [F] Due affermazioni da confermare prima di pubblicare
- **Dove:** sezione 7, «Funziona con Claude Code, Cursor e Copilot»; FAQ 8, «Ogni variante si apre nel browser e si
  copia in HTML e CSS».
- **Problema:** il v1 nomina i tre agenti come esempi, ma non dice che le skill sono state provate con tutti e tre.
  Le varianti hanno HTML e CSS nei file `.js`, però nell'esploratore della libreria non ho trovato un comando
  «copia». Se il lettore deve aprire il sorgente per prenderle, «si copia» è vero solo per chi programma, cioè
  proprio la persona a cui la FAQ dice «non serve».
- **Regola:** BRIEF (nessun claim non verificato), OB-006 (la risposta FAQ deve essere vera alla prima parola).
- **Correzione:** segna tutte e due `[DA CONFERMARE: direttore]`. Nel frattempo scrivi:
  - Sezione 7: `Le skill seguono il formato aperto che usano Claude Code, Copilot e Cursor.` `[DA CONFERMARE: provate su tutti e tre?]`
  - FAQ 8: `No, a tutte e due. Ogni variante si apre nel browser, con il codice HTML e CSS accanto.` `[DA CONFERMARE: c'è un bottone «Copia»?]`

### 1.12 [F] Sezione 4, la prima fascination
- **Dove:** «A quanti pixel dal titolo va la riga delle stelle, e perché senza il numero di recensioni non conta.»
- **Problema:** «non conta» è più forte della prova. SP-017 dice che contano sia il numero sia la media.
- **Regola:** VO-023, CP-049 · C (la fascination si chiude dentro la libreria, senza esagerare).
- **Correzione:** `A quanti pixel dal titolo va la riga delle stelle, e perché accanto alle stelle serve il numero di recensioni.`

### 1.13 [S] Chi è «io» (hero)
- **Dove:** headline «Ho valutato…». Nella prima schermata nessuno dice chi parla, e il nome compare solo nella firma
  della sezione 13.
- **Problema:** a 3 secondi il lettore legge «io» e non sa a chi attribuirlo. Una prima persona senza nome indebolisce
  la prova invece di rafforzarla. Il direttore ha approvato questa forma come voce di Jacopo, ma tutta la pagina parla
  in prima persona per lui, quindi Jacopo la deve rileggere.
- **Regola:** AU-001 · B, ATF-008 (prova nella prima schermata), BRIEF («nessuna frase attribuita a Jacopo senza
  segnalarla»).
- **Correzione:** nell'intestazione, accanto al logo: `Conversion Library · di Jacopo Damiani`. Nell'elenco di §F
  aggiungi: `[DA CONFERMARE: Jacopo rilegge e approva la prima persona della pagina, a partire da «Ho valutato» e «ho controllato»]`.

---

## 2 · Divieti del BRIEF

Paura, multe e leggi: assenti. «Anni di studio» e «ho letto 197 libri»: assenti, e la FAQ 9 dice il contrario in modo
corretto. Garanzie di risultato: assenti, e la riga «il voto dice quanto è solida la prova…» è presente. Testimonianze
inventate: nessuna, gli slot sono tutti `[DA RACCOGLIERE]`. Il dark pattern non ha una chiave negativa, l'etichetta è
«Tecniche di pressione».

### 2.1 [V] «Trucco» detto da noi (FAQ 1)
- **Dove:** «Nessun trucco: lasci l'email…».
- **Problema:** «trucco» è tra le parole vietate. Nella domanda va bene, perché sono le parole del lettore, ma la
  risposta lo ripete con la nostra voce. Per di più «Nessun trucco» è la risposta da televendita per eccellenza.
- **Regola:** MESSAGING §2 (parole vietate), VO-017, IT-016.
- **Correzione:** `Lasci l'email e ti arriva il link alla libreria e alle 6 skill. Non serve una carta e non c'è niente da pagare dopo.` `[DA CONFERMARE: Jacopo, il motivo per cui è gratis, in una frase sua]`

---

## 3 · Voce, forma e segni di testo generato

Punti esclamativi: 0. «Potrebbe» e «aiuta a» nel copy: 0 (le occorrenze stanno solo negli elenchi di regole). Parole
vietate: solo «trucco» (2.1). Maiuscole IT-015, numeri IT-019 e virgolette IT-017 sono a posto.

### 3.1 [V] «Ecco» nell'H2 della demo (sezione 5)
- **Dove:** «Un 4,5 vende più di un 5,0. Ecco l'elemento che lo mostra.»
- **Problema:** «Ecco» è una frase-ponte. In più il dato viene da una scheda B (dati di vendita di tre e-commerce), ma
  l'H2 lo dice come una legge generale.
- **Regola:** `scrittura-umana` comandamento 4, VO-021, regole d'uso di 02 §2.
- **Correzione:** `Un 4,5 vende più di un 5,0, nei dati di vendita. Questo è l'elemento che lo mostra.`

### 3.2 [V] Tre avvertenze uguali
- **Dove:** «Lo dice solo un test» compare nella tabella della sezione 2, nella riga sotto le card della 6 e, in altra
  forma, nella riga obbligatoria della 5 e della 9.
- **Problema:** a forza di ripeterla l'avvertenza diventa un ritornello e il lettore smette di vederla. Proprio la
  ripetizione la fa sembrare scritta a stampo.
- **Regola:** VO-021 (chiusure morali), `scrittura-umana` comandamento 3.
- **Correzione:** tieni la riga obbligatoria nelle sezioni 5 e 9 e la cella della tabella nella sezione 2. Nella 6
  togli la seconda frase: `Ogni «dopo» ha accanto la sua prova, con autore e anno.`

### 3.3 [V] Chiusa a effetto (sezione 3, riga 4)
- **Dove:** «Sono due test singoli, e così vanno letti.»
- **Problema:** la cadenza da sentenza in chiusura di paragrafo (`scrittura-umana`, comandamento 3). Il contenuto è
  giusto, il tono no.
- **Regola:** VO-021.
- **Correzione:** `Due test, sullo stesso sito di scommesse.`

### 3.4 [V] P.S. che inciampa (sezione 13)
- **Dove:** «Nella libreria ognuna ha il suo voto, accanto alle 50 con la prova più forte.»
- **Problema:** la frase non si capisce: chi sta accanto a cosa? È il P.S., cioè il punto letto da chi salta in fondo.
- **Regola:** CP-069 · C (il P.S. regge da solo), VO-005 (fluency).
- **Correzione:** `P.S. Se sei arrivato qui scorrendo: nello studio una tecnica su sette non ha una prova che regga. Nella libreria vedi il voto di ognuna, e trovi in un elenco solo le 50 con la prova più forte. È gratis, basta l'email.`

### 3.5 [V] Il contrasto con le skill di stile (sezione 7)
- **Dove:** «Le skill di stile sistemano l'aspetto della pagina. Queste scelgono struttura e parole in base alle
  prove…»
- **Problema:** è la costruzione «loro X, noi Y», parente stretta di «non è X, è Y», e contiene un giudizio sui
  concorrenti che non abbiamo misurato (vedi 1.7). Il meccanismo regge da solo.
- **Regola:** VO-020, `scrittura-umana` comandamento 1, BRIEF.
- **Correzione:** `Queste skill scelgono struttura e parole in base alle prove, e accanto a ogni scelta scrivono da quale scheda viene.`

### 3.6 [V] «Il lavoro sta nell'averli messi in fila» (FAQ 10)
- **Dove:** FAQ 10, seconda frase.
- **Problema:** è un aforisma levigato, una frase da tazza (`scrittura-umana`, comandamento 5). Dopo arriva la
  spiegazione vera, che basta.
- **Regola:** VO-021.
- **Correzione:** `In parte sì: libri e paper sono pubblici, e li trovi tra le fonti. Quello che non trovi in giro è il collegamento: ogni idea ha una scheda con il voto, ogni scheda porta a un layout e alle parole, e i miti stanno in una lista a parte.`

### 3.7 [V] «Fonti consultate, non sponsor» (sezione 10)
- **Dove:** nota sotto i nomi.
- **Problema:** è un «X, non Y» in apertura. La seconda metà dice già tutto.
- **Regola:** VO-020.
- **Correzione:** `Nessuno di loro ha approvato la libreria: sono le fonti che ho consultato. Ognuno ha almeno una fonte verificata.`

---

## 4 · Coerenza con 01 e 03

**Con 03:** la sequenza è rispettata, con 13 sezioni, la barra fissa, i form identici nelle sezioni 1, 5, 7 e 13 e i
[L] al posto giusto. Le note del direttore (link «Le fonti», estratto della skill, una sola scala) sono applicate.
Un solo scarto:

### 4.1 [S] H2 della sezione 6
- **Dove:** «Tre scelte che fai su ogni form, prima e dopo».
- **Problema:** la card 3 (sei benefici sotto la headline) non parla di un form. L'H2 promette una cosa e la terza
  card ne mantiene un'altra.
- **Regola:** CP-068 · C (H2 che regge da solo e dice il vero), LD-019.
- **Correzione:** `Tre scelte che fai su ogni pagina, prima e dopo`

**Con 01:** la pagina parla la lingua del target. Ci sono «non converte» e «contatti», i numeri piccoli («seicento
visite, due contatti»), la checklist da 96 punti del thread, lo swipe file «senza esito», l'obiezione n. 1 nella
FAQ 2 e le altre sei in ordine di frequenza, i miti in alto, il dato «uno su sette» e l'estratto reale di output per S3.
Le frasi della sezione 2 restano tradotte dall'inglese, e lo slot `[DA RACCOGLIERE]` per le frasi italiane è giusto.
Il punto debole è l'ordine dei nomi (1.9).

---

## 5 · La prova dei 3 secondi (hero)

Ho letto solo eyebrow, headline, inizio della sub e box di numeri, come chi arriva da un post.
- **Cosa ottengo?** Si capisce dalla sub, non dalla headline: una libreria gratuita di layout e parole. Con la sub
  corretta in 1.2 si legge «471 varianti di 47 elementi», più chiaro di «471 layout», che fa pensare a 471 pagine
  intere.
- **Perché fidarmi?** I numeri del box (1.935 · 822 · 471) danno la scala. Manca chi parla (1.13).
- **Perché adesso?** Il vuoto della headline («quali sono le 120?») funziona e la sub lo chiude con «il voto accanto».
- **Verdetto:** passa, a patto di correggere 1.1, 1.2 e 1.13. Oggi il lettore scettico ha due appigli nella prima
  schermata: il cartellino «Voto A» e l'«io» senza nome.

---

## 6 · Voto e priorità

**Voto: 7 su 10.** È un buon copy, con fonti vere, voce coerente e onestà sopra la media della categoria. Per arrivare
a 9 bisogna togliere i quattro punti in cui la pagina dà voti che nessuno ha assegnato o dice più di quello che i file
reggono. È esattamente il tipo di errore che il lettore di questa pagina va a cercare.

**Le 3 correzioni prioritarie**
1. **Nessun voto dove non c'è un voto** (1.1, 1.2, 1.4): il cartellino dell'elemento, «il voto accanto a ogni regola»
   nella sub e nella meta, «layout con voto» nella barra fissa, la tabella FORTE → A/B nella pagina fonti.
2. **Il prezzo in 9** (1.3): la riga 7 della sezione 9 si contraddice da sola e attribuisce a PR-013 la regola di PR-014.
3. **Il confronto e la coerenza dei numeri** (1.7, 1.8): togli la colonna delle skill di stile e gli avverbi senza
   misura, e spiega in una riga neutra la differenza tra 61 e 50.

Subito dopo: 1.13 (chi parla nell'hero), 1.9 (ordine dei nomi), 2.1 («nessun trucco»), 1.6 («invariato»).

---

## Seconda lettura

Ho riletto `04-COPY.md` (versione delle 16:36) dopo la risposta del copywriter in bacheca. Ho cercato nel testo ogni
frase segnalata e ho riletto i blocchi riscritti.

**Chiusi (21 su 21 punti della prima lettura).** 1.1 cartellino («Regge su 5 schede · la più forte: voto A, 51
studi»); 1.2 sub, meta, didascalia, barra fissa e headline 3 e 5: nel copy in pagina non resta più nessun «voto
accanto a ogni regola», nessun «layout con voto» e nessun «471 layout»; 1.3 riga 7 su PR-013, senza la condizione di
PR-014; 1.4 nota sulle scale senza conversione; 1.5; 1.6 «tagliato», […] e campo «Da» completo; 1.7 tabella a 3
colonne senza avverbi; 1.8 riga sulle 11; 1.9 quattro gruppi di nomi; 1.10; 1.11 con `[DA CONFERMARE]`; 1.12; 1.13
nome nell'intestazione e conferma della prima persona in §F; 2.1; 3.1–3.7; 4.1. Punti esclamativi: 0. Il linter
aggiunge segnalazioni solo nella nuova sezione E2, che è interna e non va in pagina.

**Restano aperti**
1. **[V] Riga 7 dei voti, «scrivi 39 e non 40».** La colpa è mia: era la mia correzione. 39 contro 40 è l'esempio
   tipico della cifra di sinistra (PR-014), mentre il dato citato confronta 34 e 39 (PR-013). Il dato è giusto, ma
   l'istruzione si appoggia sulla scheda sbagliata. Testo: `**Il prezzo che finisce in 9.** Sui prodotti di fascia media, scegli un prezzo che finisce in 9. In un test sul campo, un vestito da 39 $ ha venduto circa un terzo in più che a 34 $ (Anderson e Simester, 2003).`
2. **[V] Sezione 5, «Questo è» due volte di fila** (H2 e riga sotto). Riga sotto l'H2: `Ogni elemento della libreria è fatto così: qui c'è il riepilogo delle recensioni.`
3. **[F] Conferme che non dipendono dal copy**, tutte segnate in §F di 04 e da risolvere prima di pubblicare:
   - Jacopo approva la prima persona («Ho valutato», «ho controllato»);
   - frequenza delle email;
   - motivo del gratis (la FAQ 1 oggi risponde a «perché è gratis» solo con il come);
   - impegno del P.P.S.;
   - skill provate su Claude Code, Copilot e Cursor;
   - bottone «Copia» nell'esploratore.
   Se la risposta sul «Copia» è no, la FAQ 8 va riscritta: chi non programma non può prendere le varianti da solo.
4. **[S] Prova sociale:** nessuna, come deve essere. Gli slot `[DA RACCOGLIERE]` sono al posto giusto (03 §5). È il
   limite più grande della pagina, e il copy non può risolverlo.

**Voto dopo la seconda lettura: 8,5 su 10.** I fatti reggono e la voce è coerente. Il mezzo punto che manca per
arrivare a 9 dipende dalle conferme del punto 3, soprattutto dalla FAQ 1.

STATO: FINITO
