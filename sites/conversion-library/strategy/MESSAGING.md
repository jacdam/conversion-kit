# MESSAGING · Home della Conversion Library

Copy scritto con la skill `cs-copy` dalla libreria `research/conversion-study/copy/`. Ogni blocco riporta la scheda di
sezione (SX), i template (FX), le regole (HL, LD, BN, PF, OF, OB, CT, VO, IT) e i principi (CP, AU, SP…) da cui
viene. La pagina è in `landing/home.src.html` (build: `landing/build-home.py`).

## 1 · Diagnosi del lettore

- **Chi:** chi costruisce o cura landing e pagine di vendita: founder, marketer, designer, sviluppatori, agenzie.
- **Consapevolezza:** solution aware (CP-004). Sa che esistono consigli, template e audit CRO; non conosce questa
  libreria. → headline = risultato + meccanismo (HL-016), lead breve di 60–150 parole (LD-001), tipo Promise o
  Problem-Solution (LD-009).
- **Sofisticazione:** 4 (CP-010). Ha già sentito "più conversioni" in ogni forma. → la differenza sta nel
  meccanismo: ogni regola ha la sua prova e il suo voto (CP-013, HL-022).
- **Azione unica:** email per l'accesso gratuito (IP-002, A). Niente da comprare.
- **Ansia principale:** "è l'ennesimo swipe file che non aprirò" e "che cosa ne fai della mia email" (OB-018, CT-011).
- **Tipo di pagina:** risorsa gratuita dietro email. Blocchi presi da `sections/saas.md` (hero con signup, prima/dopo,
  funzionalità come benefici, confronto, FAQ, CTA finale), regole di titolo per lead magnet (HL-027, FX-136) e
  gratis (OF-015, IT-021).

## 2 · Voce e tono (VO-001, VO-002, VO-017)

- **Voce:** diretta ma non spavalda · precisa ma non accademica · sicura ma non gridata · in prima persona ma non
  confidenziale.
- **Tono (assi NN/g):** casual più che formale · serio · rispettoso · misurato. Pagina che chiede fiducia: si sceglie
  la credibilità, non la simpatia.
- **Calibrazione sugli esempi reali:** Basecamp 2012 (SW-156, la prova come headline), Mailchimp 2016 (SW-160, comando
  + contatore), Stripe 2012 (SW-159, il pubblico nella headline), Slack 2014 (SW-157, la sub nomina la categoria).
- **Parole nostre:** conversione, tasso di conversione, layout, regola, prova, voto, test, elemento, pagina, copiare,
  misurato, studio.
- **Parole vietate:** segreto, trucco, hack, incredibile, rivoluzionario, definitivo, esplodere, sbloccare,
  potenziare, multa, legge, paura, rischio legale, dark pattern (VO-012, VO-019, IT-016).
- **Regole di forma:** 0 punti esclamativi (VO-015) · niente "potrebbe/aiuta a" nelle promesse (VO-023) · maiuscola
  solo alla prima parola (IT-015) · numeri con il punto per le migliaia e la virgola per i decimali (IT-019) ·
  imperativo alla seconda persona nei bottoni (IT-011).

## 3 · Headline: opzioni (HL-008)

La prima metà è fissata dal cliente: "Ho valutato 822 studi sulla conversione."

| # | Seconda metà | Template / regola | Angolo |
|---|---|---|---|
| 1 | Ecco i 61 che funzionano davvero. | FX-010 numero e lista · HL-005, HL-033 | prova |
| 2 | Solo 61 reggono a ogni prova. | FX-016 rivelazione · CP-023 | curiosità |
| 3 | Solo 61 hanno superato ogni test. Li trovi qui, pronti da copiare. | FX-004 meccanismo · HL-016 | meccanismo |
| 4 | 61 funzionano su ogni pagina. Il resto dipende da te. | FX-018 contrasto · AU-019 | contrasto |
| 5 | Ora so cosa alza le conversioni, e lo puoi copiare stasera. | FX-007 risultato + tempo · HL-001 | risultato |

**Scelta finale (dopo la revisione):** 2, "Solo 61 reggono a ogni prova." (FX-016, HL-035, CP-023). L'opzione 1
prometteva "funzionano davvero": il voto A misura la forza della prova, non un risultato sulla tua pagina (VO-023).
Test: 1 contro 2 solo se 1 viene riformulata senza promessa di risultato.

~~Scelta precedente:~~ 1: numero e promessa nella stessa riga (HL-001, HL-002), corta (HL-003). "Funzionano davvero" = voto A,
meta-analisi o esperimenti replicati: la promessa è vera alla lettera (VO-023). Scartata "alzano il tasso di
conversione": il voto A misura la forza della prova, non un aumento garantito sulla tua pagina. **Varianti di test:** 2 (curiosità) e 3 (meccanismo), angoli diversi.

## 4 · Copy per blocco

### 1 · Hero — SX-024 · FX-010, FX-025, FX-053, FX-058, FX-060 · HL-004, HL-010, CT-004, CT-011, IT-021 · CP-013 (C), IP-002 (A)
Niente eyebrow (il design system del workspace la vieta): la categoria "libreria gratuita" passa nella sub, che è il
posto di riserva previsto da HL-004.
- **Headline:** Ho valutato 822 studi sulla conversione. Ecco i 61 che funzionano davvero.
- **Sub:** Una libreria gratuita di 471 layout da copiare, ognuno con la regola che dice dove va e il voto della prova che lo regge.
- **Label campo:** La tua email
- **CTA:** Mandami la libreria gratis
- **Micro-copy:** Arriva subito · Ti scrivo solo quando aggiungo elementi

### 2 · Barra di prova — SX-025 · FX-027 · PF-018, PF-019, PF-024 · ATF-008, AU-013 (B)
Numeri della libreria (veri), non numeri di clienti: siamo sotto soglia per i contatori di utenti (PF-019).
- 47 elementi · 471 layout · 822 principi con voto · 1.044 schede di design e copy
- **Fondatore (PF-024):** Jacopo Damiani · Scrive codice in produzione dal 2009 · CTO di Geosnap.ai · ex frontend team leader in Oakley

### 3 · Lead — FX-038, FX-036 · LD-001, LD-010, LD-011, LD-014, LD-015 · CP-034 (C)
Promise lead, 3 paragrafi, prima frase ≤ 8 parole.
> Una landing è fatta di scelte.
>
> Dove va il bottone, quante recensioni mostrare, cosa scrivere sotto il campo email, se la pagina deve essere
> lunga o corta. Su ognuna trovi dieci articoli che dicono dieci cose diverse.
>
> Per ognuno ho raccolto le fonti, tra libri, paper e archivi di A/B test, e gli ho dato un voto da A a D.
> Adesso sai da quale regola partire e quanto è provata.

### 4 · Prima / dopo — SX-026 · FX-015, FX-035 · BN-001, BN-003
- **H2:** Cosa cambia quando rifai una pagina
- **Prima:** scegli il layout perché ti piace. **Dopo:** lo scegli perché ha vinto nei test.
- **Prima:** discuti con il designer su dove va il bottone. **Dopo:** apri la regola e controlli la misura.
- **Prima:** scrivi la headline da zero. **Dopo:** parti da un template e da esempi reali che hanno funzionato.

### 5 · Come funziona: l'elemento come esempio — SX-027 · FX-049, FX-047 · BN-001, BN-003 · AT-020 (B), CP-013 (C)
- **H2:** Ogni elemento arriva con tre cose
- **1 · Il layout.** 10 varianti dal vivo, con HTML e CSS da copiare.
- **2 · La regola.** Dove va, quanto è grande, cosa scriverci dentro.
- **3 · La prova.** Lo studio che la regge e il suo voto, da A a D.
- **Didascalia del layout dal vivo (LD-020):** La riga delle stelle, uno dei 47 elementi. Dal vivo, come la trovi nella libreria.

### 6 · Cosa trovi dentro — FX-039, FX-047 · BN-003 · RE-005 (C)
- **H2:** Dentro la libreria
- **47 elementi** in 8 famiglie: recensioni, prove, CTA, urgenza, fiducia, offerta, hero, form.
- **471 layout** dal vivo, da vedere a desktop, tablet e mobile.
- **243 regole di design:** posizione, misure, gerarchia.
- **801 schede di copy:** template in italiano ed esempi reali con la fonte.
- **822 principi** di persuasione, ognuno con il voto della sua prova.
- **Un composer** per montare una pagina ed esportarla in HTML, e una skill per far seguire le stesse regole al tuo agente AI.

### 7 · Esempi da quello che c'è dentro — FX-010, FX-047 · CP-049 (C) · BN-005
Fatti verificati nello studio (design/rules e copy/rules), scritti come beneficio.
- **H2:** Tre cose che scoprirai nella prima ora
- Con 5 recensioni la probabilità d'acquisto sale del 270% rispetto a zero. Dopo la quinta, il guadagno cala in fretta.
- Le stelle tra 4,0 e 4,7 convertono più di un 5,0 pieno.
- «Inizia la **mia** prova» contro «la tua»: +90% di clic in un test.

### 8 · Per chi è — SX-046 · FX-117 · OB-010, OB-011
- **Fa per te se:** costruisci o curi landing, pagine prodotto o pagine prezzi · vuoi scegliere in base a quello che ha vinto nei test · lavori in HTML e CSS, o con qualcuno che lo fa · vuoi che il tuo agente AI scriva pagine con le stesse regole.
- **Non fa per te se:** cerchi una pagina già finita da pubblicare così com'è · vuoi uno stile pronto: i layout sono struttura, lo stile lo decidi tu.

### 9 · Ammissione — FX-118 · OB-012, AU-019 (A)
- Una regola che ha vinto altrove non vince per forza sulla tua pagina. Il voto ti dice da quale partire, e quale test fare per primo.

### 10 · FAQ — SX-034 · FX-109, FX-110 · OB-006, OB-007, OB-018
- **È davvero gratis?** Sì. Lasci l'email, ricevi il link ed entri. Non c'è niente da pagare, né adesso né dopo.
- **Cosa fai con la mia email?** Ti mando il link di accesso, e una mail quando aggiungo elementi nuovi. Ti cancelli con un clic.
- **Leggo già i blog di CRO. Cosa cambia?** Qui ogni regola ha la sua fonte e un voto. Sai quanto è provata prima di usarla.
- **Funziona per il mio tipo di sito?** Sì, se vendi o raccogli contatti online. Ogni layout è etichettato: e-commerce, SaaS, servizi, info product, attività locale, personal brand.
- **Devo saper programmare?** No. Copi HTML e CSS; con Webflow o Framer usi il layout come specifica.
- **Resterà gratis?** Per chi entra adesso, sì.

### 11 · CTA finale — SX-035 · FX-129, FX-053, FX-058 · CT-009, CT-010, LD-024
- **H2:** Parti dalla prossima pagina che devi far convertire
- **Riga:** Apri la checklist, scegli il blocco che ti convince meno e trova la sua regola.
- **CTA e micro-copy:** uguali all'hero.

### 12 · Firma e P.S. — FX-128, FX-121 · LD-025 · CP-069 (C)
- **Firma:** Jacopo Damiani, fondatore della Conversion Library
- **P.S.:** Quando ricevi la mail, rispondimi con il link della tua landing. Ti dico i primi tre elementi che cambierei.

### Sticky mobile — FX-150 · MO-003
- `47 elementi · 471 layout | Mandami la libreria gratis`

### Stati del form — FX-063, FX-064, FX-066 · CT-016, CT-019, CT-020
- **Errore formato:** Controlla l'email: manca la @ o il dominio.
- **Campo vuoto:** Scrivi la tua email per ricevere il link.
- **Invio:** Invio in corso…
- **Successo:** Fatto: il link sta arrivando a [email]. Se non lo vedi tra 5 minuti, controlla in Promozioni.
- **Errore di rete:** Non è partita. Controlla la connessione e riprova.

## 5 · Da raccogliere

- [DA RACCOGLIERE: prime 5–10 testimonianze con nome, ruolo e risultato, appena la libreria è online (PF-003, PF-004)]
- [DA RACCOGLIERE: numero di iscritti, da mostrare solo sopra soglia (PF-018, PF-019)]

## 6 · Test

| Ipotesi | Variante | Metrica | Base |
|---|---|---|---|
| La curiosità batte la prova numerica | headline 2 vs 1 | iscrizioni / visite | HL-035, CP-023 |
| Il meccanismo in headline batte il numero | headline 3 vs 1 | iscrizioni / visite | HL-016, HL-022 |
| La micro-copy sulla frequenza delle mail aiuta | con / senza | iscrizioni / visite | CT-011, OB-018 |

## 7 · Revisione (15 nov 2026)

Correzioni applicate dopo la revisione esterna, tutte nella pagina:
- Headline → opzione 2 (VO-023). Ripresa nella CTA finale: "Parti dai 61 che reggono a ogni prova" (SX-035, CT-010).
- Un solo nome per gli 822: "studi" (VO-021). Tolto "più di 1.200 fonti" (non verificato: le fonti con URL sono 1.178).
- Prima/dopo con misure e nessuna promessa di vittoria (SX-026, BN-005).
- Titoli di "Come funziona" come benefici, non nomi di feature (SX-027, BN-003).
- FAQ: tolta "Resterà gratis?" (contraddiceva "nessun piano a pagamento"); prima parola = risposta (OB-006).
- Blocco fondatore in prima persona, 60 parole, con impegno verificabile (PF-024).
- Visual del hero su desktop: un layout vero della libreria (ATF-009); demo nel body: la recensione critica con risposta.
- Layout: liste a righe al posto delle card arrotondate, fatti senza blocchi scuri, nessun elemento disegnato.
