# Blueprint · Lead gen locale (servizio sul territorio)

**Obiettivo:** telefonata (primario) o richiesta di preventivo (secondario). Esempi: idraulico, elettricista,
dentista, studio legale, centro estetico, impresa edile. **Traffico:** Google Ads locali, Google Maps, ricerca
"[servizio] + [città]", spesso con urgenza. **Dispositivo:** prevalentemente mobile. Unbounce 2024 sul settore
legale: **88%** di traffico mobile e tasso di conversione mobile (**21%**) superiore al desktop (15,9%), unico
settore con il divario invertito; servizi professionali: mobile **−40%** rispetto al desktop. La pagina va
progettata mobile-first con click-to-call sticky e form corto ([mobile.md](../rules/mobile.md)).

## ATF mobile (390×844), progettato per primo

```
Y 0   ┌────────────────────────────────┐
      │ 🟢 Aperti ora · arriviamo in 60'│ 32px, verde, dato vero e dinamico
Y 32  │ LOGO              ☎ 06 1234567  │ 56px, numero cliccabile visibile
Y 88  │ ★★★★★ 4,9 Google · 286 recensioni│ 14px con logo Google
Y 116 │ Headline 32px, 3 righe           │
      │ "Idraulico a Roma Nord,          │  servizio + zona = message match
      │  in 60 minuti, prezzo fisso"     │
Y 236 │ ✓ Preventivo prima di iniziare   │ 16px, 3 righe
      │ ✓ Nessun costo di uscita         │
      │ ✓ Garanzia 2 anni sul lavoro     │
Y 340 │ [■■■ ☎ Chiama ora ■■■]           │ 60px, piena larghezza, colore d'azione
Y 412 │ [   Richiedi preventivo  ]       │ 52px outline → form in 2 passi
Y 476 │ Risposta in 10 minuti, 8–20      │ 13px
Y 508 │ ┌────────────────────────────┐   │
      │ │ ▓ foto vera del tecnico    │   │  furgone con logo, divisa: prova di realtà
      │ │ ▓ "Marco, 18 anni di       │   │
      │ │ ▓  esperienza"             │   │
Y 700 │ └────────────────────────────┘   │
      │ ┌── sticky bottom 64px ──────┐   │
      │ │ [■ ☎ Chiama ■] [WhatsApp]  │   │  sempre visibile
      └────────────────────────────────┘
```

## ATF desktop (1440×900)

```
Y 0   │ 🟢 Aperti ora · Pronto intervento 24/7 a Roma Nord            ☎ 06 1234567 (grande) │
Y 36  │ LOGO      Servizi  Zone  Prezzi  Recensioni               [■ ☎ 06 1234567 ■]       │
Y 100 ├───────────────────────────────────────────┬──────────────────────────────────────┤
Y 140 │ ★★★★★ 4,9 Google (286)                    │ ┌──────────────────────────────────┐ │
Y 168 │ Headline 52px: servizio + zona + promessa │ │ Preventivo gratuito in 10 minuti │ │
Y 300 │ Sub: prezzo fisso, preventivo prima       │ │ Che problema hai?                │ │
Y 360 │ ✓ ✓ ✓  3 garanzie                         │ │ (○ Perdita) (○ Scarico) (○ Caldaia)│ │  passo 1: tap, non testo
Y 450 │ [■ ☎ Chiama ora 06 1234567 ■]             │ │ CAP [ 00135 ]                    │ │
Y 520 │ foto tecnico + furgone                    │ │ [■■ Continua → ■■]               │ │  passo 2: nome + telefono
      │                                           │ │ 🔒 Nessuno spam, solo il preventivo│ │
Y 640 │                                           │ └──────────────────────────────────┘ │
      │ logo associazioni · certificazioni · "Dal 2006"                                  │
Y 900 └──────────────────────────────────────────────────────────────────────────────────┘
```

## Sequenza della pagina

| # | Sezione | Specifiche |
|---|---|---|
| 1 | Hero | sopra |
| 2 | Servizi | 6 card con icona e "da 79 €": prezzo indicativo riduce l'ansia |
| 3 | Come funziona | 3 passi: chiami → preventivo → intervento |
| 4 | Recensioni Google | 6 recensioni vere con nome, data, stelle, link al profilo; widget con totale |
| 5 | Zone servite | mappa statica + elenco quartieri (anche per SEO locale) |
| 6 | Prima/dopo | 3–6 foto di lavori reali |
| 7 | Chi siamo | foto del team vero, anni, certificazioni |
| 8 | FAQ | prezzi, tempi, garanzia, pagamento |
| 9 | CTA finale | chiama + form |
| 10 | Footer NAP | nome, indirizzo, telefono identici al profilo Google; P.IVA |

## Componenti chiave

**Form multi-step.** Passo 1 = domanda facile a scelta con tile da 48–56 px (foot-in-the-door); passo 2 = nome e
telefono con `type=tel` e `autocomplete`; niente email obbligatoria. Vedi [forms-checkout.md](../rules/forms-checkout.md).

**Click-to-call.** `<a href="tel:+39061234567">`, testo con numero visibile su desktop e "Chiama ora" su mobile;
tracciare il clic come conversione. Orari visibili accanto al bottone; fuori orario sostituire con "Lascia il
numero, ti richiamiamo alle 8".

## Varianti di test prioritarie
1. Sticky bottom con Chiama + WhatsApp vs solo Chiama.
2. Prezzi indicativi visibili vs nascosti.
3. Form a 2 passi vs form unico con 3 campi.
4. Stato "Aperti ora / arriviamo in X minuti" vs assente.
