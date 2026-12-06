# Audit · studiodentisticobertonisergio.it

**Cliente:** Studio Dentistico Dr. Sergio Bertoni, Pavia (singolo professionista, reperibilità 24h, visite domiciliari, riceve anche a Cava Manara e Giovenzano).
**Obiettivo della pagina:** far prenotare una visita (telefonata o appuntamento).
**Base dell'audit:** misurazioni automatiche del 20/11/2026 su mobile 390×664 e desktop 1366×768 (titoli, testi dei primi 3 schermi, pulsanti, immagini, tempi di caricamento) + lo studio di conversione interno (schede citate con sigla e grado di evidenza A–D, dove A è la prova più solida). Non ho visto gli screenshot: dove serve l'occhio lo dichiaro.

---

## Verdetto

**Voto: D** (scala A–E: A = pagina che fa il suo lavoro; E = pagina che lavora contro di te).

**Il problema n.1: la pagina parla del dentista, non fa prenotare il paziente.** Chi cerca "dentista Pavia" ha spesso già deciso di andare dal dentista: sta solo scegliendo *chi* chiamare. In quel momento contano tre cose: un numero di telefono immediato, un motivo per fidarsi (recensioni), la conferma di essere nel posto giusto (zona, disponibilità). Sulla pagina misurata, su mobile **il numero di telefono non compare in nessun pulsante nei primi 3 schermi** (il "Tel. 0382 422272" è stato rilevato solo nel footer desktop, a 2.705 px dall'alto, cioè in fondo); **non esiste nessun form** (zero campi rilevati su entrambi i dispositivi); il titolo in pagina è "DENTISTA DR.BERTONI" e il secondo schermo mobile è la biografia ("Sergio Bertoni | laurea in Medicina e Chirurgia | Università degli Studi di Pavia"). È l'ordine inverso rispetto al playbook per servizi locali sanitari (studio, cap. 7 "Lead generation locale": prima servizio+zona+disponibilità, poi azione immediata, poi prove).

Perché non E: la base tecnica è sana (caricamento 0,5 s, LCP 536 ms mobile — ottimo), il title SEO è corretto ("Dentista Pavia - 24H"), e i veri punti di forza esistono già nei contenuti (24h, domicilio, 25+ anni). Il materiale c'è; è messo nell'ordine sbagliato.

---

## Le 3 leve

**1. Telefono cliccabile sempre visibile + un modo per prenotare.**
Oggi l'unico recapito misurato è nel footer desktop; su mobile, nei pulsanti dei primi 3 schermi, non c'è. Per un paziente con mal di denti alle 22 il percorso deve essere: apre la pagina → tocca il numero → chiama. Serve una barra fissa su mobile con "Chiama ora · 0382 422272" e, in alternativa, un form breve di richiamo (nella lead gen locale il telefono come campo è atteso e accettato). La reperibilità 24h — il vostro argomento più raro — oggi è un'iconcina da 60×60 px al secondo schermo, non una promessa in testa alla pagina.
*Schede: AU-010 Contatti visibili (C), RC-024 Speed-to-lead (B: rispondere entro minuti moltiplica la probabilità di contatto), AF-021 Telefono nella lead gen locale (C), FD-050 Fogg (C: motivazione c'è, manca la facilità e l'innesco). Dove: barra fissa mobile + primo schermo.*

**2. Il primo schermo deve dire cosa ottiene il paziente, non chi è il dottore.**
Il title ("Dentista Pavia - 24H") promette la cosa giusta; l'H1 in pagina ("DENTISTA DR.BERTONI") la butta via: chi arriva da Google trova meno informazione di quella su cui ha cliccato. L'H1 risulta inoltre spezzato lettera per lettera nei dati (D | E | N | T…), segno di un'animazione del template: da verificare a occhio, ma su una pagina medica la leggibilità immediata vale più dell'effetto. Riscrittura proposta: **"Dentista a Pavia, reperibile 24 ore su 24"** + riga sotto con "Visite anche a domicilio · Cava Manara e Giovenzano" + i due pulsanti (Chiama / Prenota). I pulsanti attuali sopra la piega sono alti 30 px: sotto il minimo di 44 px per il tocco su mobile (regola cta-buttons.md, WCAG 2.5.5).
*Schede: PE-001 Message match (C), CP-026 Specificità (C), CP-078 Eyebrow con la zona (C), AT-002 Salienza sul CTA (B). Dove: H1, sottotitolo, pulsanti hero.*

**3. Prove che contano per un paziente, non credenziali autoreferenziali.**
Nei dati misurati non c'è una sola recensione, stella o parola di un paziente. Ci sono invece "150+ Corsi Frequentati", "Vice Presidente in Carica", "Visiona il Curriculum": credenziali vere ma scritte dal punto di vista del medico. Un paziente si fida delle recensioni Google locali (media + numero, con link al profilo) e di foto reali di studio e dottore. Le credenziali restano, ma in seconda fila e tradotte ("25 anni di pazienti a Pavia" invece di "25+ Anni di Servizio"). Il lorem ipsum residuo nel footer segnalato in briefing non compare nei testi misurati (i primi 3 schermi): **da verificare a occhio** su tutto il footer — se presente va rimosso subito, perché un dettaglio trascurato abbassa il giudizio sull'intera competenza percepita (effetto alone/corno).
*Schede: SP-062 Rating Google di terze parti (C), SP-046 Stelle vicino al CTA (C), AU-030 Foto reali, non stock (C), FD-019 Effetto alone (B). Dove: primo schermo (stelle) + sezione dedicata con 3–4 recensioni con nome e quartiere (SP-039).*

---

## Lettura sezione per sezione

**Hero.** H1 autoreferenziale e animato lettera per lettera; sottotitolo "Da oltre venticinque anni ci occupiamo dei nostri sorrisi…" (refuso: i sorrisi sono dei pazienti, non "nostri" — da correggere, FD-019). Due CTA da 30 px ("Approfondisci" / "Prenota Visita"): la prima è un invito debole che compete con la seconda. Un solo CTA primario + telefono.

**Prova.** Loghi UniPV e AIO sopra la piega: buoni segnali di autorità, ma senza spiegazione. Contatori "150+ Corsi / 25+ Anni": il secondo è utile (AU-008, C), il primo non significa nulla per un paziente. Recensioni: assenti. È il buco più grande della pagina.

**Offerta.** L'elenco prestazioni (igiene, endodonzia, implantologia…) è un menù, non un'offerta. Manca il primo passo esplicito: cosa succede alla prima visita, quanto costa o se è gratuita, tempi per un appuntamento. Anche solo "Prima visita con preventivo scritto" ridurrebbe l'ambiguità (FD-030, B).

**Obiezioni.** Nessuna FAQ misurata: dolore, costi, pagamenti rateali, urgenze notturne (come funziona davvero il 24h?) restano senza risposta sulla pagina.

**CTA.** "Fissa Appuntamento" ricorre (hero, metà pagina, menu desktop) ma non è mai accompagnato dal numero; su mobile nessun elemento fisso. Nessun form in tutto il sito misurato.

**Mobile.** Pagina 3.940 px (~6 schermi): accettabile. Velocità ottima. Problemi: niente telefono toccabile in alto, target da 30 px, biografia al secondo schermo al posto dell'azione.

---

## Appendice: fatti misurati

| Dato | Mobile 390×664 | Desktop 1366×768 |
|---|---|---|
| Title | Dentista Pavia - 24H - Bertoni Sergio | idem |
| Meta description | presente, coerente (24h, domicilio, zone) | idem |
| H1 | DENTISTA DR.BERTONI (y 65) | idem (y 77) |
| Altezza pagina | 3.940 px | 2.873 px |
| CTA sopra la piega | Approfondisci, Prenota Visita (30×104 px, y 223) | idem (y 211) |
| CTA totali | 5 (incl. cookie) | 12 (incl. menu fisso, footer) |
| Telefono | **non rilevato in alcun CTA** | solo footer, y 2.705 ("Tel. 0382 422272") |
| Campi form | **0** | **0** |
| Primi schermi | 1: H1+sub+2 CTA · 2: badge 24h/domicilio/cure + biografia · 3: Curriculum/Appuntamento | 1: idem · 2: biografia + prestazioni · 3: menu + contatori (150+ Corsi, 25+ Anni) |
| Immagini ATF | logo, 3 icone 60 px, 4 badge 165 px (UniPV, AIO, Corsi, 25+ Anni) | idem |
| Load / LCP | 531 ms / 536 ms | 478 ms / 408 ms |
| Lang | it-it | it-it |

---

## Limiti di questo audit

- Giudizio basato su dati strutturati, **senza screenshot**: qualità delle foto, contrasti, resa dell'animazione dell'H1 e il lorem ipsum nel footer sono da verificare a occhio.
- Nessun dato di traffico o conversione reale (Analytics, Search Console, telefonate): le priorità sono fondate sull'evidenza delle schede, non su numeri del sito.
- Misurazione su homepage sola; pagine interne (Prestazioni, Dove Siamo) non analizzate.
- Nessuna stima di impatto percentuale: le schede citate indicano direzione ed evidenza (A–D), non promesse di risultato.
- Le schede grado C sono pratiche consolidate ma con prove limitate: da trattare come ipotesi forti, idealmente verificate dopo l'implementazione contando le telefonate.
