# Elementi · Recensioni e rating (EL-001…EL-006)

Copy degli elementi della famiglia `reviews` di `sites/conversion-library/` (ordine di `elements/manifest.js`).
Per ogni elemento: gli slot di testo che le varianti contengono, cosa deve dire ciascuno e quanto può essere lungo
(già calcolato con il +15–30% dell'italiano sull'inglese), le formule da riempire e le varianti per livello di pressione.
Le regole di layout stanno nel riferimento `.github/skills/conversion-elements/references/reviews.md` e in
`design/rules/social-proof-ui.md`: qui si citano, non si ripetono. Le regole copy dell'altra chat sono segnaposto
tra parentesi quadre (PF-016, PF-020 prova, CT-020 CTA e micro-copy, IT-019, IT-029 italiano, VO-012 voce, RS-002, RS-004 ricerca VOC).

Convenzione per tutti gli elementi di questa famiglia: il testo delle recensioni è del cliente e non si riscrive.
Quello che scriviamo noi sono le cornici: etichette, conteggi, titoli di sezione, filtri, richieste, risposte.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Probabilità d'acquisto da 0 a 5 recensioni | +270% | riportato da Spiegel Research Center, [How Online Reviews Influence Sales](https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/) |
| Fascia di rating con probabilità d'acquisto massima | 4,0–4,7 | riportato da Spiegel Research Center (stessa pagina) |
| Effetto del badge "acquirente verificato" | +15% probabilità d'acquisto | riportato da Spiegel Research Center (stessa pagina) |
| Acquirenti USA che non comprano senza recensioni | 45% (8.153 intervistati) | riportato da PowerReviews, [The Ever-Growing Power of Reviews 2023](https://www.powerreviews.com/power-of-reviews-2023/) |
| Utenti che cercano attivamente le recensioni negative | 53% | riportato da Baymard, [Respond to negative user reviews](https://baymard.com/research-articles/respond-to-negative-user-reviews) |
| Coerenza con le altre recensioni come primo fattore di fiducia | 56% | riportato da BrightLocal, [Local Consumer Review Survey](https://www.brightlocal.com/research/local-consumer-review-survey/) |
| Widget Trustpilot grande al posto del badge piccolo | +58,29% acquisti, significatività 99%, 2 mesi | riportato da VWO, [Express Watches](https://wingify.com/success-stories/express-watches/) |

## Regole di formato comuni (italiano)

- Decimali con la virgola e migliaia con il punto: `4,6 (1.284)`, mai `4.6 (1,284)`. Lo spazio fine prima di "%"
  non si usa nel web: `68%`.
- "su 5" e non "di 5": `4,6 su 5`. "recensioni" se c'è testo, "valutazioni" se sono solo stelle IT-019, IT-029.
- Date relative ("3 settimane fa") fino a 30 giorni, poi data breve "12 ott 2026" IT-020.
- Nomi: nome + iniziale del cognome + città ("Giulia R. · Milano"). "Cliente" o le sole iniziali tolgono la prova.

### EL-001 · Rating line (`rating-line`)
- **Regola.** Slot di testo e limiti:
  - **valore**: media con un decimale, virgola italiana (`4,6`). Mai arrotondata per eccesso.
  - **conteggio**: numero intero + sostantivo, ≤ 22 caratteri (`1.284 valutazioni`, `312 recensioni`, `da 860 pazienti`).
    Il sostantivo dice chi ha votato quando lo si sa (pazienti, studenti, clienti verificati): più concreto di "recensioni".
  - **piattaforma** (variante platform/eyebrow/multi): nome della piattaforma + parola di fiducia della piattaforma stessa,
    ≤ 28 caratteri (`4,8 su Google`, `Eccellente · 4,7 su 5 su Trustpilot`).
  - **affermazione accessoria** (variante pill): ≤ 30 caratteri, solo se il numero è reale (`40.000+ clienti`).
  - **citazione** (variante headline-quote): una frase del cliente ≤ 70 caratteri con un risultato + attribuzione ≤ 32 caratteri.
  - **distribuzione** (variante distribution-mini): una riga ≤ 80 caratteri con le cinque percentuali.
  - **aria-label** delle stelle: `Valutazione 4,6 su 5`.
  L'intera riga sta in ≤ 45 caratteri visibili (escluse citazione e distribuzione) e resta su una riga a 390 px.
- **Perché funziona.** È la prova più economica e la prima letta: volume e valenza insieme (SP-017), la fascia sotto il 5
  è più credibile (SP-016), i primi 5 voti spostano di più (SP-015). Il sostantivo specifico ("pazienti") applica la
  concretezza (CP-026, CP-062) e la somiglianza ("persone come te"). Vicino alla CTA riduce l'ansia nell'ultimo istante (CP-073).
- **Come si scrive.** 1) Prendi media e conteggio veri dalla fonte (piattaforma o database ordini). 2) Scegli il sostantivo
  più specifico che puoi difendere. 3) Se il voto è di una piattaforma, nominala con la sua parola ("Eccellente" per
  Trustpilot). 4) Se c'è spazio, aggiungi un risultato del cliente, non un aggettivo. 5) Niente punti esclamativi, niente
  "amato da". Formula di base: FX-099; contatore accessorio: FX-100; attribuzione della citazione: FX-097.
- **Template.**
  - valore + conteggio: `4,6 (1.284 valutazioni)` · `4,8 · 312 recensioni su Google` · `4,7 da 860 pazienti` · `4,9 · media di 1.906 recensioni verificate` (tutti `esempio nostro`)
  - eyebrow sopra l'H1: `4,8 su Google · 312 recensioni` · `Valutato 4,7 su 5 da 418 studenti` (`esempio nostro`)
  - attaccato alla CTA: `4,7 da 860 pazienti · prima visita in 48 ore` · `Scelto da 2.300 studi · 4,6 su Capterra` (`esempio nostro`)
  - rating + citazione: `4,7 · 418 recensioni — "9 clienti nuovi nel primo mese." Giulia R., titolare di studio` (`esempio nostro`)
  - distribuzione mini: `68% cinque stelle · 18% quattro · 7% tre · 3% due · 4% una` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: `4,6 (1.284)` — solo dato, per pagine premium e B2B.
    - media: `4,7 da 860 pazienti · leggi le recensioni` — dato + soggetto + invito.
    - alta: `4,8 · 1.200 ordini questo mese` — dato + popolarità recente (solo se il conteggio mensile è vero, vedi EL-016).
    - `DP` arrotondamento/troncamento: `★★★★★ 5,0 · Valutato eccellente` senza conteggio né link. Effetto: nessun dato
      pubblico di uplift; backfire documentato: il 5,0 perfetto rientra nella zona "troppo bello per essere vero" (SP-016)
      e senza conteggio "una quota sostanziale" non si fida della media (Baymard). Vedi DP-014.
- **Esempi reali.** Pattern Amazon: stelle, media in grassetto, conteggio tra parentesi, tutto un link; su mobile sopra la
  foto prodotto (riportato dal riferimento `conversion-elements/references/reviews.md`).
- **In italiano.** "valutazioni" è più lungo di "ratings" del 50%: su card prodotto usa solo il numero tra parentesi.
  "Recensioni verificate" regge; "recensioni certificate" promette un ente terzo che di solito non c'è. Evita "amato da",
  calco di "loved by" IT-014, IT-022. Formato numerico italiano obbligatorio: `1,284` in Italia si legge "uno virgola due".
- **Evidenza.** FORTE su volume e valenza (SP-017, meta-analisi); PRACTITIONER/ricerca su +270% da 0 a 5 recensioni e picco
  4,0–4,7 (riportato da Spiegel Research Center); 45% non compra senza recensioni (riportato da PowerReviews 2023);
  CONVENZIONE sul sostantivo specifico al posto di "recensioni" (nessun test pubblico isolato).
- **Errori comuni.** Media senza conteggio; formato numerico inglese su pagina italiana; "5/5" arrotondato; aggettivi al
  posto del dato ("Clienti entusiasti!"); conteggio aziendale applicato a un prodotto nuovo senza dirlo.
- **Collegamenti.** SP-015, SP-016, SP-017, SP-014, SP-001, CP-026, CP-062, CP-073, DP-014; design SP-001 (design),
  SP-002 (design), ATF-008; FX-099, FX-100, FX-097; PF-018, PF-020, CT-008, IT-019; elementi `rating-summary`, `third-party-widget`, `primary-button`, `hero`.
- **Fonti.** Spiegel Research Center; Baymard, *User perception of product ratings*; PowerReviews 2023 (vedi `files/src/elements.md`).

### EL-002 · Review card (`review-card`)
- **Regola.** Slot di testo e limiti:
  - **titolo della recensione**: scritto dal cliente; nel modulo di raccolta si chiede "Riassumi in una frase", ≤ 70 caratteri.
    È l'estratto che si scansiona: deve contenere un fatto (`Macina in 20 secondi, silenzioso in un bilocale`).
  - **testo**: del cliente, troncato dopo 4–5 righe con `Leggi tutto`.
  - **riga meta**: `Nome I. · Città · data · ✓ Acquisto verificato`, ≤ 60 caratteri.
  - **attributi strutturati**: etichetta ≤ 18 caratteri + valore ≤ 12 (`Taglia acquistata: M`, `Usato da: 6 settimane`).
  - **badge**: `Acquisto verificato` / `Lavoro verificato` / `Studente verificato` (≤ 22 caratteri), solo se legato a un ordine.
  - **voto utile**: `Ti è stata utile? Sì (23) · No`.
  - **risposta del titolare**: etichetta `Risposta di Nome, ruolo · data` + testo 40–90 parole.
  - **etichetta "critica"** (variante reverse): `La recensione critica più utile`, ≤ 40 caratteri.
- **Perché funziona.** Ogni pezzo risponde a un dubbio: nome = persona vera (SP-055), data = ancora vero (SP-023), badge =
  ha comprato (SP-019), risposta = qualcuno ascolta (SP-022). Le negative con risposta aumentano la credibilità (SP-020) e
  la risposta specifica è un damaging admission controllato (CP-077).
- **Come si scrive.** Le parti nostre sono quattro: le domande del modulo che generano titolo e attributi, le etichette, il
  badge e la risposta. Risposta del titolare in 4 mosse (FX-104): 1) ringrazia nominando il problema preciso; 2) ammetti
  il fatto senza scuse generiche; 3) di' cosa hai cambiato, con un dato o una data; 4) offri un contatto nominale. Niente
  "Ci dispiace per l'inconveniente". Richiesta di recensione che fa nascere titoli specifici: FX-103.
- **Template.**
  - domanda del modulo per il titolo: `Riassumi la tua esperienza in una frase` · `Cosa diresti a un amico che sta per comprarlo?` · `Cosa è cambiato dopo [N settimane]?` (`esempio nostro`)
  - badge: `✓ Acquisto verificato` · `✓ Intervento verificato` · `✓ Ha frequentato il corso` (`esempio nostro`)
  - etichetta risposta: `Risposta di Marco, titolare · 31 ott 2026` (`esempio nostro`)
  - risposta a una 2 stelle: `Grazie Marco, ha ragione: siamo arrivati con due ore di ritardo e nessuno l'ha avvisata. Da novembre ogni tecnico manda un SMS con l'orario aggiornato appena accumula 30 minuti di ritardo. Se le serve qualcosa sulla caldaia, mi scriva a luca@… e la richiamo io.` (`esempio nostro`)
  - riga meta: `Sofia M. · Torino · 5 giorni fa · ✓ Acquisto verificato · Taglia M` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: card compatta senza titolo evidenziato, solo testo e meta (sidebar, carrello).
    - media: titolo in grassetto + attributi + utile (default della scheda prodotto).
    - alta: recensione critica in evidenza con risposta (variante reverse) messa accanto al prezzo: smonta l'obiezione più
      diffusa (FX-105).
    - `DP` badge verificato su recensioni non legate a un ordine, o recensioni scritte dallo staff con nome di fantasia.
      Effetto: l'acquirente verificato vale +15% (riportato da Spiegel), quindi il falso sfrutta lo stesso meccanismo;
      backfire: il mercato delle recensioni false è misurato (DP-014) e quando emerge la fiducia crolla su tutte le recensioni.
- **Esempi reali.** Layout Amazon: riga recensore, stelle + titolo in grassetto, "Recensito in Italia il…", "Acquisto
  verificato", voti utili (riportato dal riferimento). L’87% dei siti non risponde alle recensioni critiche
  (riportato da Baymard).
- **In italiano.** Nella risposta del titolare decidi il registro: **lei** per servizi alla persona over 40 e B2B
  tradizionale, **tu** per e-commerce consumer e brand giovani; mai mescolarli nella stessa risposta IT-001, IT-007. "Acquisto
  verificato" è lo standard Amazon.it ed è già riconosciuto. Evita "Gentile cliente": usa il nome.
- **Evidenza.** PRACTITIONER: badge verificato +15% (riportato da Spiegel 2017); BrightLocal 2026 indica come fattori di
  fiducia pubblicata nell'ultimo mese 44%, risposta del titolare 37%, nome del recensore 35%, e il 74% legge solo
  recensioni degli ultimi 3 mesi (riportato da BrightLocal); Baymard: 53% cerca le negative, 37% apprezza le risposte del
  sito. FORTE su risposte del titolare e rating (SP-022, Proserpio & Zervas, grado B nello studio).
- **Errori comuni.** Nome "Cliente" o iniziali; data nascosta; risposta copia-incolla uguale per tutti; risposta difensiva
  che contesta il cliente; titolo generico ("Ottimo") perché il modulo non chiede un fatto.
- **Collegamenti.** SP-019, SP-022, SP-023, SP-020, SP-055, SP-051, CP-077, DP-014, DP-015; design SP-004 (design),
  SP-002 (design); FX-103, FX-104, FX-105, FX-097; PF-020, PF-023, PF-028, RS-004, IT-029; elementi `rating-summary`, `photo-reviews`, `testimonial-card`.
- **Fonti.** Spiegel Research Center; BrightLocal *Local Consumer Review Survey*; Baymard *Respond to negative user reviews*.

### EL-003 · Rating summary (`rating-summary`)
- **Regola.** Slot di testo e limiti:
  - **titolo di sezione**: ≤ 30 caratteri; o neutro (`Recensioni dei clienti`) o con presa di posizione onesta
    (`Tutte le recensioni, anche le altre`).
  - **valore grande**: `4,4` + `su 5`.
  - **base del conteggio**: ≤ 45 caratteri, `Su 1.284 valutazioni` · `612 valutazioni · 284 con testo` · `da 948 acquirenti verificati`.
  - **etichette delle barre**: `5 stelle`… `1 stella` (singolare!) con percentuale o conteggio.
  - **chip filtro attivo**: `Recensioni da 2 stelle ×`, ≤ 28 caratteri.
  - **ordinamento**: `Più utili` (default) · `Più recenti` · `Voto più basso` · `Voto più alto`.
  - **temi** (variante themes): parola-tema ≤ 14 caratteri + conteggio (`Comodità 212`).
  - **sotto-punteggi** (variante subscores): aspetto ≤ 16 caratteri + voto.
  - **% consiglio** (variante fit): `92% lo consiglierebbe`.
  - **stato pochi voti** (variante few): titolo `Prime recensioni` + nota ≤ 120 caratteri che spiega da quando e che si
    mostrano tutte.
  - **azione secondaria**: `Scrivi una recensione` / `L'hai comprato? Recensiscilo`.
- **Perché funziona.** La distribuzione è la parte più usata della sezione (riportato da Baymard) e rende credibile un 4,4
  mostrando che le negative ci sono (SP-016, SP-020). Le 1 stella pesano più delle 5 (SP-013): permettere di trovarle
  subito è ciò che chi scansiona cerca. I temi trasformano il volume in consenso specifico (SP-024).
- **Come si scrive.** 1) Titolo che promette completezza, non entusiasmo. 2) Base del conteggio con chi ha votato. 3) Etichette
  barre in italiano corretto (1 stella / 2 stelle). 4) Temi estratti dal testo delle recensioni con le parole dei clienti
  (CP-031, RS-002), non con le parole del brand. 5) Nello stato "pochi voti", la data di lancio e la promessa di trasparenza
  sostituiscono la distribuzione.
- **Template.**
  - titolo: `Recensioni dei clienti` · `Cosa dicono 948 acquirenti` · `Tutte le recensioni, anche le altre` · `Recensioni, tutte` (`esempio nostro`)
  - base: `Su 1.284 valutazioni` · `326 recensioni di ospiti verificati · ultima 3 giorni fa` · `389 recensioni di studenti dal 2023` (`esempio nostro`)
  - temi: `Ne parlano: Comodità 212 · Taglia giusta 148 · Spedizione 96 · Cuciture 31` (`esempio nostro`)
  - pochi voti: `Prime recensioni · 4,6 da 7 acquirenti. In vendita dal 3 ottobre 2026: le mostriamo tutte, anche quella da 3 stelle.` (`esempio nostro`)
  - consiglio + vestibilità: `92% lo consiglierebbe · Vestibilità: regolare (71%)` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: header in una riga con media, conteggio e barre (listing denso).
    - media: due colonne classiche con filtri e "Più utili".
    - alta (critica in primo piano): `Partiamo dalle critiche: 35 recensioni da 3 stelle o meno. Ecco cosa dicono.` per acquisti
      ad alto scrutinio (corsi, coaching, B2B): la damaging admission come argomento di vendita (CP-077).
    - `DP` distribuzione filtrata: mostrare solo 4–5 stelle o barre non cliccabili. Effetto: nessun uplift pubblico; backfire:
      solo 5 stelle nella prima schermata e niente distribuzione fanno concludere che sono false (riportato dal riferimento).
- **Esempi reali.** Layout Microsoft Store come riferimento di Baymard: media grande a sinistra, barre-filtro a destra
  (riportato dal riferimento). Home Depot con filtri nascosti in un accordion: li usava l'11% (riportato da Baymard).
- **In italiano.** "1 stella", "2 stelle": molte librerie traducono "1 stelle". "Più utili" è la traduzione standard di "Most
  helpful". "Voto più basso" è più chiaro di "Valutazione crescente" IT-014. "Ospiti" per hotel, "pazienti" per sanità.
- **Evidenza.** PRACTITIONER: 95% usa le recensioni, la distribuzione è la funzione più usata, il 90% di chi cerca un voto
  prova a cliccare le barre ma solo il 61% dei siti le rende cliccabili, il 43% dei top 60 e-commerce non mostra la
  distribuzione (riportato da Baymard). FORTE sull'asimmetria delle 1 stella (SP-013, Chevalier & Mayzlin).
- **Errori comuni.** "1 stelle"; titolo entusiasta ("I nostri clienti ci adorano"); temi con parole di marketing
  ("Qualità premium"); "Scrivi una recensione" più forte della CTA d'acquisto.
- **Collegamenti.** SP-017, SP-016, SP-020, SP-013, SP-024, CP-031, CP-077; design SP-003 (design), SP-002 (design);
  FX-099, FX-118; PF-017, PF-020, RS-004, IT-019; elementi `rating-line`, `review-card`, `objection-faq`.
- **Fonti.** Baymard *Ratings distribution summary*; Baymard *Respond to negative user reviews*; Spiegel Research Center.

### EL-004 · Photo reviews (`photo-reviews`)
- **Regola.** Slot di testo e limiti:
  - **titolo della striscia**: ≤ 28 caratteri (`Recensioni con foto`, `Foto dei clienti`).
  - **link al totale**: `Vedi tutte le 56 foto` o tessera finale `+48 foto`.
  - **titolo di banda/sezione** (varianti grid, band, video): ≤ 50 caratteri, dice chi ha scattato e dove
    (`Fotografato da chi l'ha comprato`).
  - **riga di prova sotto il titolo**: ≤ 90 caratteri con numero di foto, provenienza e verifica (`1.940 foto da 63 paesi, tutte da ordini verificati`).
  - **didascalia per foto**: nome + attributo utile ≤ 32 caratteri (`Naomi, taglia 44`, `Chloe · 8 settimane d'uso`).
  - **durata video**: `0:38 · sottotitoli`.
  - **filtro**: `Solo recensioni con foto (56)`.
  - **invito UGC** (variante social): hashtag + `Taggaci per comparire qui`, ≤ 40 caratteri.
  - **shop the look**: titolo `Compra il look` + citazione del cliente ≤ 70 caratteri.
- **Perché funziona.** Le foto dei clienti provano luce, misure e resa reale che lo studio non prova (SP-025) e rendono
  visibile la somiglianza (SP-039). L'attributo nella didascalia (taglia, settimane d'uso) è la specificità che serve alla
  decisione (CP-026). Il "non ritoccato" dichiarato protegge l'autenticità (SP-059).
- **Come si scrive.** 1) Titolo che dice chi ha fatto le foto. 2) Conteggio reale. 3) Una didascalia con il dato che risponde
  al dubbio della categoria (taglia per abbigliamento, stanza/luce per arredo, tempo d'uso per cosmetica, giorni di lavoro
  per ristrutturazioni). 4) Nell'email post-acquisto chiedi la foto con un'istruzione precisa (FX-103):
  "Una foto alla luce del giorno, dove lo usi".
- **Template.**
  - titolo: `Recensioni con foto` · `Foto dei clienti, non ritoccate` · `Indossato da oltre 1.200 clienti · 214 foto` · `Fotografato da chi l'ha comprato` (`esempio nostro`)
  - didascalia: `Naomi, porta la 44` · `Imran · pelle grassa · 6 settimane` · `Bagno rifatto · 9 giorni lavorativi` (`esempio nostro`)
  - richiesta nella mail: `Ci mandi una foto? Alla luce del giorno, dove lo usi davvero. Le pubblichiamo così come arrivano.` (`esempio nostro`)
  - invito social: `#ImpastatoConFarinaViva · Taggaci per comparire qui` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: striscia di miniature con `Vedi tutte le 56 foto`.
    - media: griglia con titolo-conteggio (`Indossato da oltre 1.200 clienti`).
    - alta: `Compra il look` con prodotti taggati e `Aggiungi alla borsa` accanto alla foto: la prova diventa CTA.
    - `DP` foto da catalogo o di influencer pagati spacciate per foto clienti. Effetto: nessun dato pubblico; backfire:
      perde proprio il valore di "vero" per cui si guarda la UGC (il 77% si fida delle immagini degli utenti,
      riportato da PowerReviews) ed è recensione falsa (DP-014).
- **Esempi reali.** Pattern Amazon "Recensioni con immagini" come striscia di miniature quadrate in testa alle recensioni,
  ultima tessera "+48" (riportato dal riferimento).
- **In italiano.** Le taglie vanno in sistema italiano (44, 46) o EU per scarpe (39); "size 10" non significa nulla al
  lettore italiano IT-035. "UGC" non va mai a schermo. "Foto reali" è debole: "non ritoccate" dice cosa garantisci.
- **Evidenza.** PRACTITIONER (survey): 73% considera foto e video dei clienti, 77% si fida delle immagini degli utenti,
  60% le usa per prodotti mai comprati (riportato da PowerReviews 2023); il 34% dei siti non permette di caricare foto
  (riportato da Baymard); foto o video allegati sono fattore di fiducia per il 36% (riportato da BrightLocal 2026).
  Nessun A/B pubblico verificato isola l'effetto della galleria.
- **Errori comuni.** Didascalie vuote o solo nome; taglie straniere; titolo promozionale ("La community che ci ama");
  foto che si aprono senza la recensione collegata.
- **Collegamenti.** SP-025, SP-053, SP-059, SP-039, CP-026; design SP-005 (design); FX-103, FX-097; PF-027, IT-022;
  elementi `review-card`, `before-after`, `video-testimonial`.
- **Fonti.** Baymard *Allow reviewers to upload images*; PowerReviews 2023; BrightLocal.

### EL-005 · Third-party review widget (`third-party-widget`)
- **Regola.** Slot di testo e limiti (molti sono imposti dalla piattaforma e non si riscrivono):
  - **parola di fiducia**: quella della piattaforma (`Eccellente`, `Ottimo` su Trustpilot italiano).
  - **punteggio + conteggio**: `TrustScore 4,8 · 1.932 recensioni` / `4,9 su Google (212)`.
  - **link al profilo**: ≤ 40 caratteri, verbo + piattaforma (`Leggi tutte le recensioni su Trustpilot`, `Leggi su Google Maps`).
  - **recenza** (variante google): `Ultima recensione 2 giorni fa`.
  - **intro della barra** (variante excellent-line): ≤ 24 caratteri (`I nostri clienti dicono`).
  - **estratti nel slider**: 2–3, ciascuno ≤ 90 caratteri, dal profilo pubblico.
  - **badge G2/Capterra**: nome del premio e stagione così come rilasciati (`Leader · Autunno 2026 · Mid-Market`).
- **Perché funziona.** Porta sulla pagina una fonte che il brand non controlla e che si può verificare (AU-014, SP-062).
  Gli acquirenti DTC sono "estremamente scettici" delle recensioni ospitate dal sito (riportato da Baymard). La stessa
  prova vicino alla CTA e al prezzo agisce nel momento del dubbio (SP-046).
- **Come si scrive.** Il copy nostro è solo cornice: intro, link e la riga che lega il widget all'azione. Formula: dato della
  piattaforma + verbo di verifica ("Leggi", "Controlla"). Non scrivere aggettivi tuoi accanto al punteggio della
  piattaforma: il punteggio vale perché non è tuo.
- **Template.**
  - intro: `I nostri clienti dicono` · `Cosa dicono di noi su Trustpilot` · `Valutati dai clienti, non da noi` (`esempio nostro`)
  - link: `Leggi tutte le 1.932 recensioni su Trustpilot` · `Controlla su Google Maps` · `Vedi il profilo su G2` (`esempio nostro`)
  - sotto la CTA: `Prova 30 notti · Eccellente su Trustpilot, 2.019 recensioni` (`esempio nostro`)
  - accanto al totale del carrello: `4,8 · 12.450 recensioni su Trustpilot · reso entro 60 giorni` (`esempio nostro`)
  - servizio locale: `4,9 su Google (212) · ultima recensione 2 giorni fa` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: badge a piè di pagina da 64 px con punteggio e link.
    - media: micro TrustBox sotto la CTA dell'hero.
    - alta: badge grande con punteggio, conteggio e link ripetuto accanto a prezzo e carrello (pattern Express Watches).
    - `DP` replica disegnata a mano: `★ Valutato Eccellente · 5,0` senza conteggio, link o profilo. Effetto: sfrutta lo
      stesso segnale di terza parte; backfire: il punteggio non coincide con il profilo pubblico, viola i termini del
      marchio della piattaforma ed è prova sociale falsa (DP-014, DP-015).
- **Esempi reali.** Express Watches: widget Trustpilot più grande al posto del badge piccolo su tutte le schede prodotto,
  +58,29% acquisti al 99% di significatività in 2 mesi (riportato da VWO). Seller ratings negli annunci Google: circa +2%
  CTR (riportato da Google Ads Help, citato nel riferimento).
- **In italiano.** Trustpilot.it localizza le parole di fiducia: usa quelle del widget ufficiale, non tradurle tu. Le
  stagioni dei badge G2 restano spesso in inglese ("Fall 2026"): lasciale come rilasciate, è un marchio IT-022.
- **Evidenza.** PRACTITIONER: +58,29% acquisti (riportato da VWO, Express Watches); ~+2% CTR con seller ratings (riportato da
  Google Ads Help); CONVENZIONE sulla verificabilità come leva (AU-014).
- **Errori comuni.** Aggettivi del brand accanto al punteggio esterno; link assente; badge solo nel footer a 24 px;
  traduzione fai-da-te della parola di fiducia che non coincide con il profilo.
- **Collegamenti.** SP-062, AU-014, SP-059, SP-046, AU-004, DP-014, DP-015; design SP-006 (design), SP-001 (design);
  FX-099; PF-016, PF-020, CT-008; elementi `rating-line`, `security-seals`, `primary-button`.
- **Fonti.** VWO *Express Watches*; Baymard *User reviews on DTC sites*; NN/g *Trustworthiness in Web Design*.

### EL-006 · Review wall (`review-wall`)
- **Regola.** Slot di testo e limiti:
  - **titolo della sezione**: ≤ 55 caratteri, numero + chi + "con parole loro" o tema ricorrente
    (`412 team finance, con parole loro`).
  - **header di consenso** (variante stats-header): frase ≤ 70 caratteri + 3–4 contatori-tema
    (`612 · parlano di comodità tutto il giorno`).
  - **tab tema** (variante topics): parola ≤ 14 caratteri + conteggio; titolo-filtro ≤ 45 caratteri
    (`Cerca una recensione su quello che ti preoccupa`).
  - **card**: testo originale ≤ 280 caratteri visibili, nome, handle o foto, data, fonte (`X`, `Google`, `LinkedIn`, `email`).
  - **etichette**: `Pausa`, `Mostra altri`, `Vedi tutte le 530`.
  - **CTA sotto il muro**: una, coerente con la CTA primaria (vedi EL-019).
- **Perché funziona.** Prova il volume e il consenso: "tutti dicono X" è il primo fattore di fiducia (56%, riportato da
  BrightLocal; SP-024). Più nomi diversi che ripetono lo stesso beneficio applicano la ripetizione (CP-080) senza che sia il
  brand a ripetere. Il risultato specifico in testa batte la lode generica (CP-076).
- **Come si scrive.** 1) Scegli il beneficio che ritorna più spesso (review mining, CP-031, RS-004) e fallo diventare il
  titolo. 2) Ordina le card: prima quelle con numero o tempo, poi quelle emotive, una critica o mista visibile. 3) Non
  riscrivere le citazioni: tagliale con "[…]" se serve. 4) Etichetta ogni fonte. 5) Chiudi con la CTA e una riga di
  passaggio ("Fai come loro" è debole: meglio ripetere il risultato: `Chiudi il mese in 2 giorni`).
- **Template.**
  - titolo: `412 team finance, con parole loro` · `Cosa scrivono gli sviluppatori di Patchwork` · `Scelto da oltre 9.000 bar indipendenti` · `Messaggi dall'ultima edizione del corso` (`esempio nostro`)
  - header di consenso: `4,6 da 2.380 recensioni. Ecco cosa torna più spesso.` + `612 parlano di comodità · 418 di zero vesciche · 97 della taglia` (`esempio nostro`)
  - filtro per obiezione: `Cerca una recensione su quello che ti preoccupa: Configurazione 38 · Assistenza 41 · Prezzo 22 · Migrazione 25` (`esempio nostro`)
  - CTA sotto il muro: `Prova Patchwork sulla tua pipeline` + micro-copy `Gratis 14 giorni, nessuna carta` (`esempio nostro`; FX-053, FX-060)
  - Varianti per livello di pressione:
    - bassa: tre colonne editoriali con citazioni grandi e fonte (hotel, ristoranti, editori).
    - media: muro masonry con titolo-numero e `Mostra altri`.
    - alta: screenshot di messaggi grezzi (WhatsApp, email, Slack) con risultato in euro: prova emotiva e sociale insieme,
      tipica dei corsi.
    - `DP` muro di card anonime o identiche ("Prodotto fantastico!"), marquee veloce non fermabile, testimonial riusati tra
      prodotti. Effetto: nessun dato pubblico; backfire: un muro di lodi vaghe "fa danno" (riportato dal riferimento) e il
      riuso è prova falsa (DP-014).
- **Esempi reali.** Testimonial vicino all'acquisto: +34%, più in basso nella pagina nessun effetto rilevabile (riportato da
  VWO, *WikiJob*). Testimonial con foto ricordati significativamente meglio, p = 0,0035 (riportato da CXL Institute,
  eye-tracking).
- **In italiano.** I post in inglese su pagina italiana: lasciali in lingua originale con traduzione sotto in corsivo solo se
  il pubblico non legge l'inglese; mai tradotti al posto dell'originale IT-035. "Wall of love" non va a schermo: "Cosa dicono
  di noi" è il minimo, meglio il titolo con numero e categoria.
- **Evidenza.** Nessun A/B pubblico verificato per i muri di recensioni (SP-054, grado D). A supporto: 56% coerenza come
  primo fattore (riportato da BrightLocal 2026); p = 0,0035 per testimonial con foto (riportato da CXL); +34% testimonial
  vicino all'acquisto (riportato da VWO WikiJob). Valutazione complessiva: CONVENZIONE.
- **Errori comuni.** Titolo "Wall of love" o "I nostri clienti ci adorano"; citazioni ripulite fino a sembrare scritte dal
  marketing; nessuna fonte o data; nessuna CTA dopo.
- **Collegamenti.** SP-054, SP-024, SP-055, SP-059, SP-039, CP-076, CP-080, CP-031; design SP-004 (design), SP-002 (design),
  SP-007 (design), SP-008 (design); FX-096, FX-097, FX-105, FX-053, FX-060; PF-012, PF-030, RS-015, IT-029; elementi `testimonial-card`,
  `closing-cta`, `pricing-tiers`.
- **Fonti.** BrightLocal; CXL Institute *Social proof*; VWO *WikiJob*.

## Miti e citazioni sbagliate

- "Più è alta la media, più si vende": la probabilità d'acquisto ha il picco fra 4,0 e 4,7 e cala verso 5,0 (riportato da
  Spiegel Research Center; SP-016).
- "Il muro di recensioni aumenta le conversioni del X%": nessun numero pubblico verificato (SP-054, grado D).
- "Le recensioni negative vanno nascoste": il 53% le cerca (riportato da Baymard) e le negative con risposta aumentano la
  credibilità (SP-020).
