# Audit · carnielgplmetano.it

**Cliente:** Autofficina Carniel, Carbonera (TV) — installazione e manutenzione impianti GPL e metano, centro autorizzato Landirenzo, certificata UNI ISO 9001.
**Obiettivo della pagina:** generare una chiamata o una richiesta di preventivo.
**Base dell'analisi:** rilevazione automatica del 20/11/2026 su mobile (390×664) e desktop (1366×768) — posizioni, testi e dimensioni degli elementi — più il catalogo di tecniche di conversione del nostro studio (ogni affermazione cita la scheda, con grado di evidenza A–D). Dove servirebbe vedere la pagina a occhio, lo scriviamo.

## Verdetto

Il sito presenta l'officina ma non le fa squillare il telefono. È una vetrina istituzionale: su mobile il numero di telefono compare per la prima volta a 5.570 px su 6.583 di pagina — l'ultimo 15% — e non esiste alcun bottone "Chiama" né un form (zero campi rilevati su entrambe le viewport). Per un servizio locale, dove chi cerca ha già deciso *cosa* e sta scegliendo *chi*, questa è la singola causa più probabile di dispersione (playbook lead gen locale §7; MO-014, evidenza practitioner). Nel frattempo l'asset più forte — centro autorizzato Landirenzo + ISO 9001, raro tra le officine — è sepolto a tre quarti di pagina, mentre in alto il visitatore trova una frase autoreferenziale ("un vero punto di riferimento nel settore"). Infine, i segni di fretta — refuso "HAI BISOGONO" proprio nella CTA finale, card servizi duplicate, foto stock — abbassano il giudizio sull'intera officina per effetto corno (FD-019, grado B): il visitatore non distingue tra la cura del sito e la cura del suo impianto a gas. Voto complessivo: **D** (4/10) — fondamenta vere (autorità, servizi chiari, pagina veloce: LCP ~1,9 s), esecuzione che le spreca.

## Le 3 leve

1. **Telefono dove sta il pollice.** Numero cliccabile (`tel:`) nell'header mobile e barra sticky in basso con [Chiama ora] + [Preventivo], orari di risposta accanto (MO-014; AU-010). Oggi la chiamata — l'obiettivo dichiarato — richiede di scorrere ~8 schermate.
2. **L'autorità in cima, con una promessa specifica.** Headline tipo "Impianti GPL e metano a Treviso — centro autorizzato Landirenzo, certificati ISO 9001" al posto di "un vero punto di riferimento" (CP-015, CP-026; AU-004 via playbook §7.2; PE-001 per chi arriva da ricerca "impianto GPL Treviso"). I badge Landirenzo/ISO vicino alla prima CTA, non in una sezione a y≈4.900.
3. **Pulizia che vende.** Correggere "HAI BISOGONO", eliminare le card duplicate (IMPIANTI GPL E METANO compare due volte, RISPARMIO/AMBIENTE/QUALITA' duplicate su entrambe le viewport), sostituire le foto stock (`car-mechanic-g142912400_1920`, `toolbox-...`) con foto vere di officina, titolare e lavori (FD-019 effetto corno; AU-030). Costo quasi nullo, rimuove il freno di credibilità su tutto il resto.

## Lettura sezione per sezione

**Hero.** H1 "AUTOFFICINA CARNIEL" + H2 descrittivo troncato nella rilevazione ("…manutenzi"): da verificare a occhio se il taglio è solo del rilevatore o visibile. La prima schermata mobile contiene solo nome, frase istituzionale e il titolo della prima card: nessuna CTA, nessun telefono, nessuna prova. Manca la risposta alle tre domande della value proposition — cosa, per chi, perché voi (CP-015, FW-001: clarity bassa). La parola "PREVENTIVO" esiste già nel menu: va trasformata in bottone nell'hero.

**Prova e certificazioni.** Landirenzo + UNI ISO 9001 compaiono nel testo "Chi siamo" (desktop, ~2ª schermata) e in una sezione dedicata a y 4.931 mobile / 3.311 desktop. È prova vera e verificabile — esattamente ciò che il playbook locale mette al punto 2 dell'ordine di pagina — ma arriva dopo la decisione, non prima. Assenti del tutto: recensioni Google con numero e stelle (SP-046, SP-062, grado A/B), anni di attività ("dal 19xx", AU-008), foto reali di team e lavori (AU-030).

**Offerta.** Sei servizi elencati con descrizioni generiche ("servizio preciso e puntuale") e due card identiche. Nessun prezzo, fascia o "a partire da", nessuna indicazione di tempi: per un confronto locale è uno svantaggio diretto (PR-079, AF-041 costo totale in anticipo). Anche solo "installazione GPL da X €, 1 giornata" cambierebbe la qualificazione delle chiamate.

**Obiezioni.** Esiste una pagina FAQS nel menu, ma in home nessuna obiezione trova risposta: durata dell'impianto, garanzia sul lavoro, compatibilità con la propria auto, revisione bombole. Portare 3–4 FAQ in home vicino alla CTA finale (CP-075) e formulare una garanzia di servizio esplicita (RR-034).

**CTA e telefono.** In 6.583 px mobile ci sono due "SCOPRI DI PIÙ" (y 2.653 e 3.383), un "CONTATTI" a y 5.680 e il blocco finale col refuso. Nessun bottone è fisso (`fixed: false` su tutti), il telefono è testo in un H3, non un link rilevato come azione. Da verificare a occhio se il numero è almeno tappabile. È l'inverso di MO-014: "numero solo in fondo" è letteralmente l'errore comune citato dalla regola.

**Mobile.** Pagina da ~10 schermate con prima azione utile alla 4ª. Velocità buona (load 1,7 s, LCP 1,9 s): il problema non è tecnico, è di architettura persuasiva. Il logo above-the-fold ha alt vuoto (dettaglio SEO/accessibilità). Meta description assente su entrambe le viewport: Google compone lo snippet da solo — occasione persa per il message match in SERP (PE-001).

## Appendice: fatti misurati

| Fatto | Mobile (390×664) | Desktop (1366×768) |
|---|---|---|
| Altezza pagina | 6.583 px (~9,9 schermate) | 4.478 px (~5,8) |
| Title / meta description | "Home - Autofficina Carniel" / **vuota** | idem |
| Prima menzione telefono (+39 0422445266) | H3 a y 5.570 (84,6% pagina) | H3 a y 3.891 (86,9%) |
| CTA rilevate | 4, prima a y 2.653; nessuna fixed | 12 (8 voci menu), prima post-hero a y 1.703 |
| Form / input | 0 | 0 |
| Refuso | "HAI BISOGONO DI MAGGIORI INFORMAZIONI?" y 5.500 | idem, y 3.801 |
| Card duplicate | "IMPIANTI GPL E METANO" ×2 (y 615, 807); RISPARMIO/AMBIENTE/QUALITA' ×2 | "IMPIANTI GPL E METANO" ×2 stesso y; idem punti di forza |
| Immagini | 1 above-the-fold, alt vuoto | file stock: `car-mechanic-g142912400_1920`, `toolbox-g4d862fd57_1920` |
| Performance | load 1.678 ms, LCP 1.916 ms | load 1.536 ms, LCP 1.816 ms |
| Certificazioni nel testo | sezione CERTIFICAZIONI y 4.931 | "centro autorizzato LANDIRENZO e officina certificata UNI ISO 9001" in Chi siamo; sezione y 3.311 |

Schede citate: MO-014 (click-to-call, practitioner) · FD-019 (effetto alone/corno, B) · CP-015 (value proposition, —) · CP-026 (specificità) · PE-001 (message match) · AU-008/009/010/013/030 (autorità e realtà locale) · SP-046/SP-062 (rating Google, A/B) · PR-079 (prezzo vs "contattaci") · AF-041 (costo anticipato) · RR-034 (garanzia di servizio) · CP-075 (FAQ) · FW-001 (MECLABS) · playbook "Lead generation locale" §7.

## Limiti di questo audit

- Analisi basata su dati strutturali (posizioni, testi, dimensioni), **senza screenshot**: contrasto, qualità delle foto, leggibilità reale e l'eventuale troncatura dell'H2 sono "da verificare a occhio".
- Nessun dato di traffico o analytics: i problemi indicati sono ipotesi ad alta probabilità fondate su evidenze di letteratura e benchmark, non misure sul sito. Le priorità andrebbero confermate con i dati di chiamate e visite.
- Esaminata la sola home page: le pagine Preventivo, FAQS e Contatti non sono state rilevate.
- Nessuna stima numerica di miglioramento: le fonti citate non permettono di promettere percentuali su questo sito.
