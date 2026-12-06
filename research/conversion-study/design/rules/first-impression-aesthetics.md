# Prima impressione ed estetica

Come si forma il giudizio nei primi millisecondi, perché la bellezza aumenta l'usabilità percepita e la credibilità,
e come essere distintivi senza perdere conversione. Prefisso ID: `FI`.

Legenda forza: **FORTE** · **PRACTITIONER** · **CONVENZIONE** · **MITO** (vedi [above-the-fold.md](./above-the-fold.md)).

## Linea del tempo del giudizio

| Tempo | Cosa succede | Fonte | Forza |
|---|---|---|---|
| 17 ms | La complessità visiva influenza già l'appeal | Tuch et al. 2012 | FORTE |
| 50 ms | Giudizio di appeal visivo stabile (r = .97 con 500 ms) | Lindgaard et al. 2006 | FORTE |
| 500 ms | Appeal ≈ visione illimitata (r = .98) | Lindgaard 2006 | FORTE |
| 4 s | L'11% degli utenti mobile ha già iniziato a scorrere | MOVR 2015 via CXL | PRACTITIONER |
| 10 s | Picco del rischio di abbandono: la value proposition deve arrivare qui | Liu et al. 2010 / NN/g | FORTE |
| 30 s | Il rischio si appiattisce: chi resta, resta minuti | Liu et al. 2010 / NN/g | FORTE |

---

### FI-001 · I primi 50 ms decidono l'appeal: progetta la "silhouette" della pagina

- **Regola.** La pagina deve risultare piacevole e ordinata **prima di essere letta**: verifica la prima schermata
  sfocata (blur 8–12 px) o vista per mezzo secondo. Devono emergere 3 masse al massimo: headline, visual, CTA.
- **Perché funziona.** Lindgaard et al. (2006, *Behaviour & IT*): i giudizi di appeal dati dopo 50 ms correlano
  r = .97 con quelli dati dopo 500 ms; quelli a 500 ms correlano r = .98 con la visione libera. Tuch et al. (2012):
  complessità e prototipicità agiscono già a **17 ms**. Il giudizio di appeal condiziona poi usabilità e credibilità
  percepite (FI-004, FI-006).
- **Come si progetta.** "Squint test" (Unbounce CCD) o blur in Figma; la CTA deve restare visibile come macchia
  di colore isolata; non più di 2 pesi di grigio dominanti nello sfondo; immagine hero con un solo soggetto.
- **Errori comuni.** Usare i 50 ms come se l'utente avesse già capito l'offerta: in 50 ms non si legge una headline.
- **Evidenza.** FORTE.
- **Rami.** AT, FD.
- **Fonti.** Lindgaard, Fernandes, Dudek, Brown (2006), DOI 10.1080/01449290500330448; Tuch et al. (2012),
  DOI 10.1016/j.ijhcs.2012.06.003; Unbounce CCD (squint test).

### FI-002 · Layout prototipico, identità distintiva

- **Regola.** **Struttura convenzionale** per la categoria (logo in alto a sinistra, nav in alto, hero con
  headline + CTA, prova vicino alla CTA, prezzi dove ci si aspetta), **distintività** affidata a tipografia, colore,
  art direction, copy e una sola "mossa firma".
- **Perché funziona.** Tuch et al. 2012 (Google/Università di Basilea; 119 screenshot, n = 59 e n = 82): "i siti con
  bassa complessità visiva e alta prototipicità sono stati percepiti come molto attraenti"; un design non familiare
  è giudicato più brutto "anche se semplice". Jakob's law (Nielsen): gli utenti passano la maggior parte del tempo su
  altri siti e si aspettano che il tuo funzioni allo stesso modo.
- **Come si progetta.** Separare due livelli: **interazione** (posizioni, pattern, comportamento: convenzionali)
  e **espressione** (font display, palette, fotografia, illustrazione, micro-copy, motion: proprietari). La mossa
  firma (vedi `.github/copilot-instructions.md` §1) va dentro un componente convenzionale: per esempio una headline
  tipograficamente estrema, non una navigazione nascosta.
- **Esempi reali.** Liquid Death: tipografia e tono estremi, struttura e-commerce standard. Ridge: condensato
  66 px e foto scura, top bar e nav classiche. Gymshark: font proprietario "Plaak", griglia prodotto standard.
- **Errori comuni.** Navigazioni sperimentali, scroll-jacking, CTA in posizioni insolite "per essere originali".
- **Evidenza.** FORTE (Tuch 2012) + CONVENZIONE (Jakob's law).
- **Rami.** FD, AF, AU.
- **Fonti.** Tuch et al. 2012 (preprint Google Research 38315.pdf); Google Research blog *Users love simple and
  familiar designs*; NN/g *End of web design* (Jakob's law); Laws of UX.

### FI-003 · Complessità visiva bassa o media, mai alta

- **Regola.** Nel primo viewport mantieni la complessità **bassa o media**: limita colori saturi (1 d'accento + 1–2
  di supporto), allineamenti (2–3 assi verticali), famiglie (2), stili di immagine (1).
- **Perché funziona.** Reinecke et al. (CHI 2013; 450 siti, 548 volontari; esperimento appeal 242 partecipanti di
  34 paesi): "un'alta complessità visiva produce il calo maggiore di appeal, mentre i siti a bassa complessità sono
  apprezzati quanto quelli a complessità media". La colorfulness ha un ruolo **minore**. Chi ha più di 45 anni
  preferisce complessità ancora più bassa. Complessità ≠ quantità di informazione: un ATF denso ma ordinato
  (Booking) resta a complessità media.
- **Come si progetta.** Densità ordinata (ATF-003): griglia rigorosa, spaziatura su scala (4/8 px), gerarchia di
  3 livelli tipografici, immagini con la stessa temperatura e lo stesso trattamento.
- **Varianti.** Target senior o istruito (B2B finanza, sanità): complessità bassa e colore contenuto. Target giovane
  DTC: si può spingere sul colore, non sulla complessità.
- **Evidenza.** FORTE.
- **Rami.** AT, FD.
- **Fonti.** Reinecke, Yeh, Miratrix et al., CHI 2013, *Predicting users' first impressions of website aesthetics
  with a quantification of perceived visual complexity and colorfulness*; Rosenholtz et al. 2007 (clutter).

### FI-004 · Effetto estetica-usabilità: la bellezza rende la pagina "più facile"

- **Regola.** Investi sulla qualità estetica dei componenti di conversione (form, tabella prezzi, checkout): un
  componente bello viene percepito come più usabile e più affidabile.
- **Perché funziona.** Kurosu & Kashimura (CHI 1995, 26 layout di ATM): correlazione estetica–usabilità apparente
  r = .59. Tractinsky, Katz, Ikar (2000, n = 132): r = .66 prima dell'uso, **.71 dopo l'uso**; l'estetica ha
  influenzato l'usabilità percepita dopo l'uso, l'usabilità reale no. Soddisfazione post uso ↔ estetica r = .87.
- **Sfumatura.** Hassenzahl & Monk (2010), rassegna di 15 articoli e 25 correlazioni: valori molto variabili, il
  legame passa da una valutazione complessiva. È un bias di percezione robusto, non una legge con effetto fisso.
- **Come si progetta.** Form con spaziatura generosa, label chiare, stati curati; tabella prezzi con allineamenti
  perfetti e tipografia numerica (cifre tabulari); checkout con lo stesso livello di cura della home.
- **Errori comuni.** Hero curatissimo e form di contatto di default del CMS.
- **Evidenza.** FORTE (con riserva sulla misura dell'effetto).
- **Rami.** FD, AU, AF.
- **Fonti.** Kurosu & Kashimura 1995, DOI 10.1145/223355.223680; Tractinsky et al. 2000, *What is beautiful is
  usable*; Hassenzahl & Monk 2010, DOI 10.1080/07370024.2010.500139; Laws of UX *Aesthetic-usability effect*.

### FI-005 · Credibilità visiva: il "design look" è il primo criterio dichiarato

- **Regola.** La prima schermata deve sembrare di un'organizzazione **reale, professionale e attiva**: qualità
  tipografica, nessun errore, contatti e identità visibili, promozioni contenute.
- **Perché funziona.** Fogg et al. (Stanford / Consumer WebWatch 2002; 2.684 partecipanti, 2.440 commenti):
  il "design look" compare nel **46,1%** dei commenti sulla credibilità (finanza 54,6%, e-commerce 46,2%),
  la struttura dell'informazione nel 28,5%. Le privacy policy, dichiarate importanti, compaiono in meno dell'1%.
- **Come si progetta.** Applica le 10 linee guida Stanford come checklist visiva ATF: indirizzo/telefono o
  contatto nel header o nel footer visibile; volti e nomi veri; credenziali ed affiliazioni; data di
  aggiornamento; nessun refuso; un solo messaggio promozionale per schermata.
- **Errori comuni.** Citare "il 46% giudica dal design": è la quota di **commenti** che menzionano il design.
- **Evidenza.** FORTE (campione grande, misura dichiarativa).
- **Rami.** AU, FD.
- **Fonti.** Fogg, Soohoo, Danielson et al., *How do people evaluate a web site's credibility?* (2002, archivio
  consumerwebwatch.org); Stanford *Guidelines for Web Credibility*.

### FI-006 · Un ordine evidente vince sulla novità

- **Regola.** In caso di dubbio tra un layout innovativo e uno più leggibile, scegli quello leggibile e sposta la
  novità sul livello espressivo.
- **Perché funziona.** Combinazione di FI-002 e FI-003: la novità alza la complessità percepita e abbassa la
  prototipicità, entrambe penalizzate nei primi 50 ms. NN/g (zigzag layout): "layout prevedibili aiutano a leggere
  e scansionare in modo efficiente".
- **Evidenza.** FORTE (inferenza da più studi).
- **Rami.** FD, AT.
- **Fonti.** Tuch 2012; Reinecke 2013; NN/g *Zigzag image-text layouts*.

### FI-007 · Fluidità percettiva: ciò che si legge facilmente sembra più vero e più gradevole

- **Regola.** Massimizza la facilità di lettura degli elementi di conversione: alto contrasto, font leggibili per
  il testo, frasi brevi, numeri formattati. Riserva la difficoltà (font display estremi) a una parola o una riga.
- **Perché funziona.** Gli studi sulla fluidità di elaborazione (Reber & Schwarz 1999; Song & Schwarz 2008; rassegna
  Alter & Oppenheimer 2009) mostrano che ciò che si elabora facilmente viene giudicato più vero, più piacevole e
  meno faticoso. Dettagli e numeri in [imagery-color-type.md](./imagery-color-type.md).
- **Evidenza.** FORTE (letteratura di psicologia cognitiva); applicazione alla conversione per inferenza.
- **Rami.** FD, CP.
- **Fonti.** vedi imagery-color-type.md, sezione tipografia.

### FI-008 · Bellezza come leva di valore percepito (prezzo)

- **Regola.** Per offerte premium o high ticket, la qualità estetica della pagina deve essere coerente con il
  prezzo: art direction curata, fotografia propria, tipografia con carattere.
- **Perché funziona.** Lo stesso meccanismo di FI-004 (alone estetico) applicato al valore: il visitatore usa la
  qualità della pagina come indizio della qualità dell'offerta. Nel dataset Stanford il design pesa di più nei
  settori dove la qualità è difficile da verificare (finanza 54,6%).
- **Evidenza.** CONVENZIONE con supporto indiretto FORTE (Stanford, Tractinsky). Non abbiamo trovato A/B test
  pubblici che isolino l'estetica sul prezzo accettato.
- **Rami.** PR, AU.
- **Fonti.** Fogg et al. 2002; Tractinsky et al. 2000.

## Come essere distintivi senza perdere conversione

| Livello | Convenzionale (non toccare) | Distintivo (spingere) |
|---|---|---|
| Posizioni | logo, nav, carrello, CTA sotto la headline, prezzo vicino al bottone | — |
| Pattern | form, tabella prezzi, FAQ, recensioni | stile grafico dei componenti |
| Tipografia | testo corrente leggibile, ≥ 16 px | font display, scala estrema, maiuscoletto, condensato |
| Colore | un colore d'azione riservato ai bottoni | palette di brand, sfondi, trattamento delle foto |
| Immagini | prodotto, risultato, persone vere | art direction, grana, illustrazione proprietaria |
| Motion | feedback di stato, transizioni brevi | un solo momento hero memorabile |
| Copy | headline chiara con il beneficio | tono di voce, micro-copy, eyebrow |

## Miti

| Affermazione | Stato |
|---|---|
| "Gli utenti decidono se comprare in 50 ms" | MITO: in 50 ms si forma l'appeal visivo |
| "Bello = usabile, sempre" | PARZIALE: correlazione robusta ma variabile (Hassenzahl & Monk 2010) |
| "Più originale è il layout, più si ricorda il brand" | NON SUPPORTATO: bassa prototipicità peggiora l'appeal iniziale (Tuch 2012) |
| "Il colore è la leva estetica più forte" | FALSO: la complessità pesa più della colorfulness (Reinecke 2013) |
