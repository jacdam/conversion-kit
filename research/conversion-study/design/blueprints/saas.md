# Blueprint · SaaS (homepage + landing per traffico a pagamento)

**Obiettivo:** trial self-serve (PLG) o demo (sales-led). **Due pagine diverse:**
- **Homepage**: pubblico misto e già informato (Wynter: l'88% dei CMO B2B arriva alla call conoscendo già il
  fornitore; solo il 9% parte da Google). Navigazione completa, più percorsi, validazione.
- **Landing di campagna**: un solo obiettivo, navigazione rimossa, message match con l'annuncio (attention ratio
  1:1, convenzione Unbounce; [visual-hierarchy-attention.md](../rules/visual-hierarchy-attention.md)).

Benchmark (Unbounce 2024, 41.000 pagine, correlazione): fascia di parole efficace per SaaS **250–725**; pagine con
leggibilità da quinta-settima elementare convertono all'**11,1%** vs 5,3% di quelle con linguaggio professionale.

Esempi misurati: HubSpot (CTA primaria 220×68 arancio + "Get a demo" ghost, 15 parole ATF, nessuna prova);
Notion (CTA 156×38, logo bar sotto il hero); Calendly (SSO Google/Microsoft come CTA); Linear (UI di prodotto
come visual, nessuna CTA piena nel hero). Sono marchi con domanda esistente: il blueprint qui sotto è per un SaaS
che deve ancora convincere ([examples/](../examples/README.md)).

## ATF homepage desktop (1440×900)

```
Y 0   ┌──────────────────────────────────────────────────────────────────────────────┐
      │ ▸ Nuovo: integrazione con HubSpot — scopri →            announcement 36px    │
Y 36  │ LOGO  Prodotto▾ Soluzioni▾ Prezzi Clienti Risorse▾      Accedi [■ Prova gratis ■]│ 64
Y 100 ├──────────────────────────────────────────────────────────────────────────────┤
Y 140 │  ★★★★★ 4,7 su G2 · 1.200 recensioni   (eyebrow di prova, 14px)               │
Y 172 │  Headline 60px, 2 righe, centrata o sinistra                                 │
      │  "Chiudi il mese contabile in 3 giorni, non in 10"                           │
Y 316 │  Sub 20px, 2 righe: per chi + come                                           │
Y 388 │  [ email di lavoro          ][■■ Inizia gratis ■■]   oppure  [ G Google ]    │  56px, form inline
Y 452 │  Gratis 14 giorni · nessuna carta · setup in 5 minuti                13px    │
Y 500 │ ┌──────────────────────────────────────────────────────────────────────────┐ │
      │ │ ▓▓▓▓▓▓▓▓▓▓▓▓▓ SCREENSHOT REALE DEL PRODOTTO (dashboard con dati) ▓▓▓▓▓▓▓▓ │ │  1120px w
      │ │ ▓▓▓▓  callout animato su una metrica: "−7 giorni"  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │ │  bordo, ombra lieve
Y 860 │ └──────────────────────────────────────────────────────────────────────────┘ │  ← il bordo superiore
Y 900 └──────────────────────────────────────────────────────────────────────────────┘    dello screenshot è il peek
```

Logo bar subito dopo lo screenshot (Y ~880–960), 6–8 loghi, "Usato da 3.400 team finanziari" con numero vero.

Alternativa sales-led: al posto del form inline, due bottoni: **[■ Prenota una demo ■]** (primario) +
**[ Guarda il tour di 2 min ]** (secondario outline con icona play). La demo è l'obiettivo, il tour è l'uscita per
chi non è pronto.

## ATF landing di campagna desktop (navigazione rimossa)

```
Y 0   │ LOGO (non cliccabile o ancora al top)                         Prezzi da 29€/mese │ 64
Y 64  ├──────────────────────────────────────┬───────────────────────────────────────┤
Y 120 │ Headline che ripete l'annuncio 52px  │ ┌───────────────────────────────────┐ │
      │ Sub 19px                             │ │ Inizia la prova gratuita          │ │
Y 280 │ ✓ beneficio 1  (risultato numerico)  │ │ [ email di lavoro              ]  │ │
      │ ✓ beneficio 2  (tempo)               │ │ [ azienda                       ]  │ │
      │ ✓ beneficio 3  (obiezione gestita)   │ │ [■■■ Crea il mio account ■■■]     │ │  form card,
Y 400 │ ┌─────────────────────────────────┐  │ │ Nessuna carta · annulli quando vuoi│ │  encapsulation
      │ │ "Citazione con risultato" foto,  │  │ └───────────────────────────────────┘ │
      │ │ nome, ruolo, logo                │  │ ★★★★★ G2 4,7  Capterra 4,8  badge     │
Y 560 │ └─────────────────────────────────┘  │                                       │
      │ logo logo logo logo logo             │ ▓ screenshot ridotto del prodotto ▓   │
Y 900 └──────────────────────────────────────┴───────────────────────────────────────┘
```

## ATF mobile (homepage)

```
Y 0   │ ▸ Nuovo: integrazione HubSpot  │ 32
Y 32  │ LOGO            Accedi   ☰     │ 56
Y 104 │ ★★★★★ 4,7 G2 · 1.200 recensioni│
Y 132 │ Headline 34px, 3 righe         │
Y 264 │ Sub 17px, 3 righe              │
Y 348 │ [ email di lavoro           ]  │ 52
Y 408 │ [■■■ Inizia gratis ■■■]        │ 52, piena larghezza
Y 468 │ [ G  Continua con Google ]     │ 48, outline
Y 528 │ Gratis 14 giorni · nessuna carta│
Y 564 │ ┌────────────────────────────┐ │
      │ │ ▓ screenshot mobile reale ▓│ │  ritagliato su una metrica, non la dashboard intera
```

## Sequenza della homepage

| # | Sezione | Specifiche |
|---|---|---|
| 1 | Hero | sopra |
| 2 | Logo bar + numero clienti | 6–8 loghi |
| 3 | Problema → risultato | 3 card "prima / dopo" con numeri |
| 4 | Funzionalità come benefici | 3–5 blocchi zigzag con screenshot reali e titolo-beneficio (layer-cake: ogni H2 deve funzionare da solo) |
| 5 | Caso cliente con video | 1 video 60–90 s + 3 numeri |
| 6 | Integrazioni | griglia di loghi, ricerca |
| 7 | Confronto con l'alternativa | "Noi vs foglio Excel / vs concorrente" |
| 8 | Prezzi (anteprima) | 3 piani, toggle annuale, link alla pagina prezzi ([pricing-tables.md](../rules/pricing-tables.md)) |
| 9 | Sicurezza e compliance | badge SOC 2 / GDPR se veri, uptime |
| 10 | Testimonianze | wall di 6–9 card con foto e ruolo |
| 11 | FAQ | 6–8 |
| 12 | CTA finale | ripete il form inline del hero con un motivo ("Chiudi il prossimo mese in 3 giorni") |

Landing di campagna: hero → prova → 3 benefici → come funziona in 3 passi → caso cliente → FAQ → form ripetuto.
5–7 schermate, 250–725 parole.

## Componenti chiave

**Form inline email + bottone.** Campo e bottone stessa altezza (52–56 px), bottone attaccato (radius solo
esterno, come ClickFunnels: `0 8px 8px 0`) o con gap 8 px; su mobile impilati. Placeholder ≠ label: label
nascosta accessibile + placeholder esempio ("nome@azienda.it").

**Screenshot di prodotto.** Interfaccia reale con dati plausibili e coerenti con la headline; un callout
(cerchio o etichetta) sulla metrica promessa; bordo 1 px + ombra corta; su mobile un ritaglio della parte che
dimostra la promessa, non la dashboard intera ridotta e illeggibile.

## Varianti di test prioritarie
1. Form inline nel hero vs bottone che apre una pagina di signup.
2. SSO Google come CTA primaria vs email.
3. Screenshot statico vs mini demo interattiva/video loop silenzioso.
4. Eyebrow di prova (G2) sopra la headline vs riga di prova sotto la CTA.
