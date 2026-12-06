# Audit · fabbromonza.eu

**Pagina analizzata:** homepage (https://www.fabbromonza.eu/cms/), sito WordPress di un fabbro pronto intervento a Monza.
**Obiettivo di conversione:** la telefonata (338 168 9649) per le emergenze e il preventivo via WhatsApp con foto della serratura.
**Base dati:** rilevazione automatica del 20/11/2026 su mobile 390×664 e desktop 1366×768. Niente screenshot: dove serve l'occhio lo segnalo.

## Verdetto

**Il problema n.1: chi arriva dal telefono con la porta bloccata non trova niente da premere.** Su mobile il primo schermo (664 px utili) contiene logo, menu e banner cookie. Il numero compare come testo a 826 px, cioè **sotto** la prima schermata. Non esiste un bottone fisso "Chiama ora": gli unici elementi fissi sono "Impostazioni" e "Accetto" dei cookie. La regola MO-014 (click-to-call per servizi urgenti) dice il contrario: bottone `tel:` in barra fissa in basso e numero visibile nel primo schermo, perché nei servizi urgenti il mobile è dove si decide (Unbounce, *Conversion Benchmark Report*: nel legale, altro settore d'emergenza, il mobile converte più del desktop).

**Voto: D.** Non E perché gli ingredienti ci sono: numero vero, promessa 24h/365, preventivo gratuito via WhatsApp, P.IVA e nome del titolare ("Il Fabbro sig. Pietro"). Ma sono sepolti: il preventivo WhatsApp è un titolo di testo a 4.594 px (~7 schermi di scorrimento), non un link. La pagina è lunga 8.765 px, fatta di 54 heading in maiuscolo usati come testo, senza una recensione, una stella o una foto di lavoro. E su mobile il contenuto principale appare a 3,5 s — oltre il limite di 2,5 s (ATF-013).

## Le 3 leve

**1. Bottone "Chiama ora" fisso in basso su mobile + numero nel primo schermo.**
Barra fissa con due bottoni: **[📞 Chiama ora]** pieno + **[WhatsApp]** a contorno, sotto "Attivi 24h/365". Link `tel:+393381689649` e `wa.me/393381689649`. In alto, entro i primi 664 px: "Fabbro a Monza, arrivo 24h su 24" + numero cliccabile.
*Perché:* MO-014 (click-to-call, evidenza practitioner — Unbounce) e ATF-007/ATF-001 (CTA sempre nella prima schermata — NN/g, *Scrolling and Attention*, 2018: ciò che sta appena sopra la piega è guardato il doppio di ciò che sta appena sotto). Oggi il primo "tasto" utile è a 826 px.
*Dove:* barra fissa y = fondo viewport (~600–664 su mobile); numero in header, sopra i 300 px.

**2. Prova sociale vera: stelle Google + foto dei lavori.**
In pagina non c'è una sola recensione o foto di cantiere: solo autodichiarazioni ("Affidabilità e Onestà", y 4.449). Chiedere la recensione Google dopo ogni intervento e mettere in alto "★ media reale · N recensioni Google" cliccabile verso la scheda, più 3–4 foto di porte aperte e serrature sostituite scattate dal sig. Pietro.
*Perché:* SP-046 (stelle vicino alla CTA, voto B — GoodUI pattern #6, 7 test, +3,1%), SP-062 (rating di terze parti, voto B — Google Ads Help), AU-030 (foto reali, voto B — NN/g eyetracking: le foto vere vengono guardate, le generiche ignorate). Il playbook "lead generation locale" mette le recensioni come leva n.1 per gli artigiani.
*Dove:* riga stelle subito sotto la headline nel primo schermo (ATF-008); foto lavori al posto dell'attuale muro di titoli tra y 3000 e 4300.

**3. Dimezzare il testo e trasformare il preventivo WhatsApp in un percorso di 2 tocchi.**
La promessa migliore della pagina — *"Preventivi Gratuiti. Mandate la foto della serratura via WhatsApp… in pochi minuti avrete il preventivo"* — è nascosta a 4.594 px ed è solo testo. Portarla nel secondo schermo come bottone verde `wa.me` con messaggio precompilato. Il resto: spostare i ~20 link-città ("Fabbro Barlassina", "Fabbro Lazzate"…) in una pagina separata e riscrivere i titoli urlati in frasi corte.
*Perché:* FD-016 (fluidità di elaborazione, voto A: frasi brevi e semplici risultano più credibili), AF-041 (Baymard: il 40% abbandona per costi non chiari) e RC-024 (speed-to-lead, voto A — Oldroyd et al., *HBR* 2011: contattare un lead entro un'ora moltiplica per ~7 la probabilità di qualificarlo): rispondere al WhatsApp in minuti vale più di qualunque modifica grafica.
*Dove:* blocco WhatsApp entro y ≈ 1.300 (secondo schermo mobile), ripetuto prima del footer.

## Lettura sezione per sezione

**Hero (mobile, 0–664 px).** Banner-immagine con alt "Fabbro Monza – SOS 24h/365 giorni – chiama 3381689649" (y 137), nome sito, menu, cookie banner fisso in basso (bottoni a y 601). La promessa c'è ma il numero non è un bottone, e il banner cookie occupa il fondo dello schermo proprio dove andrebbe la barra di chiamata (MO-015). L'H1 "FABBRO A MONZA" è a y 1.078: fuori dalla prima schermata.

**Prova.** Assente. In più compaiono due P.IVA diverse nel secondo schermo (04366210161 e 03204460137) — da chiarire: a un cliente diffidente sembrano un errore. I pagamenti accettati (contanti, bancomat, carte — y 5.307–5.545) sono un buon segnale: meritano di salire.

**Offerta.** "Preventivi gratuiti", "Trasparenza totale con prezzi preventivati prima degli interventi" (y 4873): è la cosa giusta da dire (AF-041), detta troppo in basso. Nessuna fascia di prezzo indicativa (il playbook locale suggerisce prezzi o fasce, PR-063).

**Obiezioni.** Gestite solo con domande retoriche ("Hai bisogno di un Fabbro a Monza onesto?"). Mancano le due risposte che un cliente in emergenza cerca: *in quanto arrivi?* e *quanto costa l'uscita?*. Nessuna FAQ, nessuna garanzia sul lavoro (RR-034).

**CTA-telefono.** Il numero appare 4 volte nel testo (y 826, 4.625, 5.225, più il fisso 039 5788156 a 5.184) ma mai come bottone evidente, mai fisso. Se i numeri sono dentro immagini anziché link `tel:` — da verificare a occhio — è l'errore classico di MO-014.

**Mobile.** Pagina da 8.765 px contro i 5.013 del desktop; caricamento 3,6 s (desktop: 1,3 s). Su desktop il menu occupa due righe con 18 voci in maiuscolo (y 375–426): da ridurre a 5–6.

## Appendice: fatti misurati

| Misura | Mobile 390×664 | Desktop 1366×768 |
|---|---|---|
| Title | "Fabbro Monza - SOS 24h/365 giorni – chiama 3381689649" | idem |
| Altezza pagina | 8.765 px (~13 schermi) | 5.013 px |
| Load / LCP | 3.643 ms / 3.492 ms | 1.348 ms / 536 ms |
| Heading totali | 54 (1 H1, molti H3 usati come paragrafi) | analoghi |
| Posizione H1 | y 1.078 (sotto la piega) | y 824 (sotto la piega) |
| Primo numero di telefono | testo a y 826 | testo nel primo schermo |
| CTA fisse | solo cookie ("Impostazioni", "Accetto", y 601) | solo cookie |
| Bottone chiamata / WhatsApp | assente (WhatsApp = titolo testo a y 4.594) | assente (y 2.786) |
| Campi form | 0 | 0 |
| Recensioni / stelle / foto lavori | 0 | 0 |
| Immagini primo schermo | banner logo 390×111 + 2 minori | banner 956×273 + 3 thumbnail servizi |
| Link città in pagina | ~20 ("Fabbro Barlassina"… y 5.715–6.526) | analoghi |
| P.IVA mostrate | 2 diverse (04366210161, 03204460137) | idem |

## Limiti di questo audit

- Giudico da dati strutturati, non da screenshot: colori, contrasto, leggibilità reale e se i numeri sono immagini o link `tel:` sono **da verificare a occhio**.
- Nessun dato di traffico o chiamate reali: le priorità vanno confermate osservando da dove arrivano i clienti (Google, mappe, passaparola).
- Analizzata solo la homepage; le pagine interne di servizio non sono state misurate.
- Le evidenze citate (voti A–D) provengono da studi su altri settori e mercati: indicano la direzione, non garantiscono percentuali su questo sito. Nessun numero di miglioramento è promesso.
