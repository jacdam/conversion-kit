# Audit · fiscozen.it

**Pagina:** home di https://www.fiscozen.it · **Tipo:** SaaS/servizio (gestione Partita IVA) · **Obiettivo:** lead — consulenza fiscale gratuita / registrazione · **Dati:** rilievo strumentale del 20/11/2026 su mobile 390×664 e desktop 1366×768 (vedi appendice). Niente screenshot né analytics: dove servirebbe l'occhio o il dato di traffico, lo dico.

## Verdetto

**Voto: B.** È una pagina costruita da chi fa CRO di mestiere, e si vede. Il punto di forza n.1 è l'**above the fold mobile**: in 664 px ci stanno H1 di promessa ("Mai stato così semplice gestire la Partita IVA", y 85), due CTA da 46 px di altezza (y 239 e 295) e un badge recensioni (img "Recensioni Fiscozen", 346×36). È il pattern raccomandato da ATF-001 (regole design, base NN/g: +102% di visione appena sopra la fold) eseguito quasi alla lettera, con LCP a 480 ms.

Il problema n.1 è **l'ultimo miglio su mobile**: la pagina è lunga 6.014 px, l'unico form (email, y 5009) sta all'83% dello scroll, e **nessuna CTA è fissa** (`fixed:false` su tutte e 9). Tra "Iniziamo" (y 3973) e "Consulenza gratuita" (y 5111) ci sono ~1.100 px di sole recensioni senza azione possibile. Non è A perché la raccolta del lead dipende interamente dalla volontà di scorrere fino in fondo.

## Le 3 leve

**1. Barra CTA sticky su mobile.** Aggiungere una barra fissa in basso con la CTA primaria, che compare quando la CTA dell'hero esce dalla vista e apre il form sul posto (bottom sheet), non uno scroll. Scheda **MO-003** (regole design/mobile): GrowthRock, test su PDP mobile >3.000 ordini/variante, barra sticky con drawer → +5,2% ordini (98% sig.); GoodUI pattern #41 "Sticky CTA", 29 test, il pattern di bottone più replicato del loro database. Dove: tutta la fascia mobile da y ~700 a y 5111, oggi priva di azione persistente.

**2. Un'etichetta primaria sola, ripetuta, con rassicurazione.** Oggi la stessa azione ha quattro nomi: "Parla con noi" (y 239, 1552, 3342), "Iniziamo" (y 3973), "Consulenza gratuita" (y 5111), più due "Scopri di più". Scheda **CP-080** (voto **A**, Hasher/Goldstein/Toppino 1977; meta-analisi Dechêne et al. 2010): la promessa ripetuta con le stesse parole è giudicata più vera; **AF-007** (voto C): una CTA primaria per pagina. E vicino alla CTA dell'hero manca il microcopy che dice cosa succede dopo il clic — mi chiamano? è gratis? — **RR-029** (voto B, GoodUI #11) e **FD-030** avversione all'ambiguità (voto B, Heath & Tversky): "Consulenza gratuita, senza impegno — ti richiamiamo noi" sotto il bottone a y 239. Da verificare a occhio quale sia oggi la CTA visivamente dominante.

**3. Testimonianze specifiche al posto delle generiche.** Il muro recensioni (y 4148–4438 mobile) è fatto di titoli come "top!", "Tutto perfetto", "Senza pensieri", "Ottima esperienza". Scheda **SP-035** (voto B, CXL: "your testimonials need to counter actual objections"): le testimonianze devono smontare obiezioni reali — costo vs commercialista tradizionale, "funziona per il mio regime?", paura di sbagliare con l'Agenzia delle Entrate — con situazione iniziale e risultato. Tre recensioni-obiezione ben scelte valgono più di venti elogi. In più **PR-079** (NN/g, Loranger 2013): in home non compare nessun prezzo né "a partire da" (solo il link "Prezzi" nel nav desktop); un'ancora di prezzo prima del form ridurrebbe l'ansia residua.

## Lettura sezione per sezione

**Hero.** "Mai stato così semplice gestire la Partita IVA" è chiara su categoria e beneficio (CP-015, soddisfatta) ma senza elemento differenziante o numero. Il numero forte c'è, ma tre schermi sotto: "Apertura della tua Partita IVA in meno di 72 ore" (y 1169 mobile). Portare "72 ore" nell'hero sfrutterebbe CP-026/AU-013 (specificità) nel punto più visto. Nota tecnica: **meta description vuota** su entrambe le viewport — snippet in SERP lasciato a Google.

**Prova.** Molto presidiata: badge recensioni ATF (SP-046, ben fatto), "Sì, anche in TV" (y 674, autorità mainstream), "+80 professionisti", "Rispondono persone vere" (AU-033, leva giusta per un servizio fiscale). Il limite è la genericità delle recensioni (leva 3).

**Offerta.** I benefici sono concreti e ben sequenziati: 72 ore, commercialista dedicato, app con fatture elettroniche, dichiarazione inclusa ("Compilata e inviata. Anche la dichiarazione è inclusa", y 3518). Manca solo il prezzo (PR-079).

**Obiezioni.** Gestite implicitamente dai benefici ("persone vere" risponde alla paura del chatbot). Non risultano FAQ né garanzie esplicite nei dati raccolti — da verificare a occhio se esistano sotto forma grafica.

**CTA.** Altezze 46–50 px, conformi al minimo touch (MO-002: ≥44 px). Problemi: etichette incoerenti (leva 2), nessuna sticky mobile (leva 1). Eccezione: "Diventa commercialista partner" (140×67) è un'audience diversa, correttamente relegata al fondo.

**Form.** Esemplare per attrito: un campo email ("La tua email") + checkbox privacy (AF-018, soddisfatta). Difetti minori: `label` vuota (solo placeholder) e `autocomplete` assente — costano digitazione su mobile (regole design/forms).

**Mobile.** Load 1.245 ms, LCP 480 ms: eccellente. ATF perfetta. Il desktop ha il nav fisso con "Consulenza gratuita" sempre visibile (y 12, fixed); il mobile no — ed è lì che serve di più.

## Appendice: fatti misurati

| Metrica | Mobile 390×664 | Desktop 1366×768 |
|---|---|---|
| Title | Fiscozen - La Partita IVA, semplice | idem |
| Meta description | **vuota** | **vuota** |
| Altezza pagina | 6.014 px | 5.397 px |
| H1 | "Mai stato così semplice gestire la Partita IVA" (y 85) | idem (y 110) |
| CTA ATF | "Parla con noi" (y 239, 326×46), "Come funziona" (y 295) | "Parla con noi"/"Come funziona" (y 272) + nav fisso con "Consulenza gratuita" |
| CTA fisse | 0 su 9 | 6 (nav) |
| Form | email (y 5009) + checkbox privacy (y 5078); label vuota, autocomplete assente | email (y 4583) + checkbox (y 4652) |
| Prova ATF | img "Recensioni Fiscozen" 346×36 | idem 450×47 |
| Recensioni | ~20 titoli generici, y 4148–4438 | y 3982–4162 |
| Load / LCP | 1.245 ms / 480 ms | 1.293 ms / 432 ms |
| Prezzo in pagina | assente | assente (solo link nav "Prezzi") |

## Limiti di questo audit

- Giudizio basato solo su dati strumentali (DOM, posizioni, testi): niente valutazione visiva di gerarchia, colore, immagini; i punti segnalati "da verificare a occhio" vanno controllati su screenshot.
- Nessun dato di analytics: non so il tasso di conversione reale, le fonti di traffico né dove avviene il drop-off. Le tre leve sono ipotesi da A/B test, non certezze.
- Il rilievo copre la sola home; il funnel dopo il clic ("Parla con noi" → ?) non è stato ispezionato.
- Le schede citate hanno voti di evidenza A–D: MO-003 e SP-035 si basano su test di practitioner, non su studi replicati; CP-080 è l'unica leva con base A.
