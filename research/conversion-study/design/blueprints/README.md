# Blueprint di pagina

Specifiche di pagina complete per tipo di sito, con l'above the fold disegnato per desktop (1440×900, area utile
progettata per 1366×768) e mobile (390×844, area utile 390×664). Ogni blueprint applica le regole di
[rules/](../rules/) e ne cita gli ID.

| File | Tipo di sito | Obiettivo di conversione |
|---|---|---|
| [services-consulting.md](./services-consulting.md) | Servizi B2B, consulenza, agenzia | Call di scoperta prenotata |
| [ecommerce-pdp.md](./ecommerce-pdp.md) | Product page e-commerce / DTC | Aggiunta al carrello e acquisto |
| [saas.md](./saas.md) | Homepage SaaS + landing per traffico a pagamento | Trial o demo |
| [info-product-sales-page.md](./info-product-sales-page.md) | Corso, programma, libro, high ticket (long-form e VSL) | Acquisto o application |
| [local-lead-gen.md](./local-lead-gen.md) | Servizio locale (idraulico, dentista, studio legale) | Telefonata o preventivo |
| [personal-brand.md](./personal-brand.md) | Persona come business (consulente, speaker, creator) | Contatto, newsletter, prenotazione |

## Convenzioni dei wireframe

```
┌───┐  contenitore / card          [■ CTA ■]  bottone primario pieno
│   │                              [ CTA ]    bottone secondario (outline o tinta)
└───┘                              ★★★★★      rating
▓▓▓▓  immagine / video             ░░░░       testo corrente
────  separatore                   ⌄          sezione successiva che "sbircia" (ATF-006)
Y 000 = distanza dall'alto del viewport in px CSS
```

Le misure sono **specifiche di progetto** di questo studio, ricavate dalle regole e dagli esempi misurati in
[examples/](../examples/README.md); dove un numero viene da una fonte, la regola citata riporta la fonte.

## Struttura comune a tutti i blueprint

1. Contesto: traffico, consapevolezza, scrutinio dell'offerta (decide lunghezza e posizione della richiesta, ATF-007, ATF-012).
2. ATF desktop: wireframe + tabella elementi (posizione, dimensione, peso visivo, priorità).
3. ATF mobile: wireframe + ordine degli elementi.
4. Sequenza di sezioni della pagina, con funzione e regole.
5. Componenti chiave con specifiche.
6. Varianti di test da provare per prime.
7. Checklist rapida (rimanda a [checklist.md](../checklist.md)).
