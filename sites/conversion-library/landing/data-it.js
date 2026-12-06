/*
  Italian layer for the landing variants. Load after data.js and before kit.js:
    <script src="data.js"></script><script src="data-it.js"></script><script src="kit.js"></script>
  Numbers, prices, dates and the SIMULATED flags stay in data.js (single source); this file only
  replaces words. Simulated proof stays simulated: replace it with real data before launch.
*/
(function () {
  const LP = window.LP;
  const o = LP.offer;
  LP.locale = 'it-IT';

  o.deadlineReason = 'Il prezzo fondatori finisce il 1° dicembre, quando la libreria esce dalla beta.';
  o.bonus.name = 'Revisione del fondatore';
  o.bonus.what = 'Jacopo registra un video di 15 minuti sulla tua landing, elemento per elemento.';
  o.guarantee.name = 'Garanzia “Mettila online”';
  o.guarantee.promise = 'Usa la libreria su una pagina vera per 60 giorni. Se non ti ripaga, scrivimi una riga e ti ridò ogni euro. La checklist resta a te.';
  const stackIt = [
    'La libreria: 47 elementi, 471 layout dal vivo con HTML e CSS da copiare',
    'Le regole di posizionamento in pixel e gli errori da evitare, per ogni elemento',
    '822 schede di principi con voto da A a D, collegate a ogni elemento',
    'Il composer: monti la pagina, la provi a 3 larghezze, esporti un file HTML',
    'La skill per agenti: le stesse regole per Claude, Copilot e Cursor',
    'Aggiornamenti a vita: ogni nuovo elemento e ogni nuovo layout'
  ];
  o.stack.forEach((s, i) => (s.name = stackIt[i]));
  o.freeSample = '3 elementi, i loro 30 layout e la checklist di lancio in 20 punti, gratis.';

  LP.members.growth = 'Membri raddoppiati negli ultimi 90 giorni';
  const statsIt = [
    'il tempo mediano dall’iscrizione al primo elemento online su una pagina',
    'l’aumento mediano dichiarato dai membri sulla pagina rifatta (dato autodichiarato, n=184)',
    'founder, designer e marketer già dentro'
  ];
  LP.stats.forEach((s, i) => (s.l = statsIt[i]));
  LP.stats[1].n = '+23%';
  LP.stats[2].n = LP.members.count.toLocaleString('it-IT');

  const tIt = [
    ['Pensavo fosse l’ennesimo swipe file da non aprire mai. Ho rifatto la pagina prezzi in un pomeriggio con i layout dei piani e della garanzia, e in tre settimane le prove sono passate dal 3,1% al 4,4%.', 'Head of Growth', 'prove dal 3,1% al 4,4%'],
    ['Mi ha convinto la linea del dark pattern su ogni elemento. Posso far vedere a un cliente perché sulla sua pagina non mettiamo un timer finto, con la legge scritta lì accanto.', 'Founder', 'La usa in ogni proposta ai clienti'],
    ['Le regole in pixel hanno chiuso le discussioni con il mio designer. Abbiamo smesso di litigare sui gusti e abbiamo iniziato a controllare i numeri.', 'Product Marketing Lead', 'Landing online in 2 giorni'],
    ['Do la skill a Claude e lui scrive il box recensioni come dice lo studio, con il numero e la data. Mi risparmia un’ora a pagina.', 'Sviluppatore indipendente', 'Un’ora risparmiata a pagina'],
    ['Il form di prenotazione era una schermata unica e lunga, l’abbiamo rifatto con il layout a 3 passi. Richieste completate +31% il primo mese.', 'Titolare', '+31% di prenotazioni completate'],
    ['Libreria ottima. Unico appunto: volevo più layout per le pagine B2B enterprise, e sono ancora in arrivo.', 'Consulente di conversione', '4 stelle su 5']
  ];
  LP.testimonials.forEach((t, i) => { t.quote = tIt[i][0]; t.role = tIt[i][1]; t.result = tIt[i][2]; });
  LP.testimonials[1].company = 'agenzia Halden&Co';
  LP.testimonials[5].company = 'Indipendente';
  LP.testimonials[4].company = 'Studio Mosaico';

  const ago = ['4 min fa', '11 min fa', '26 min fa', '41 min fa', '1 ora fa'];
  const city = { Milan: 'Milano', Rome: 'Roma', London: 'Londra', Lyon: 'Lione', Berlin: 'Berlino' };
  LP.activity.forEach((a, i) => { a.ago = ago[i]; a.city = city[a.city] || a.city; a.plan = a.plan === 'Founding' ? 'Fondatori' : a.plan; });
  LP.activityNote = 'Acquisti veri delle ultime 24 ore, solo nome e città.';

  LP.founder.role = 'Ingegnere del software, AI engineer e docente';
  LP.founder.facts = [
    'Scrive codice in produzione dal 2009',
    'Frontend team leader in Oakley',
    'CTO di Geosnap.ai',
    'Autore di “Sviluppare Plugin per WordPress”, tre anni e mezzo di insegnamento in Boolean'
  ];
  LP.founder.why = 'Rifacevo sempre le stesse landing partendo da articoli che si contraddicevano. Allora ho letto gli studi, li ho valutati e ho trasformato quello che regge in elementi da incollare.';

  LP.problems = [
    'Dieci blog di CRO, dieci risposte opposte su dove va il bottone.',
    'Template belli da vedere che non dicono niente sul perché convertono.',
    'Plugin di countdown e widget “47 persone stanno guardando” che ti possono costare una multa.',
    'Test che durano mesi perché sei partito da un’ipotesi a caso.'
  ];
  LP.inside = [
    'Perché il numero di recensioni conta più delle stelle, e la fascia d’oro tra 4,0 e 4,7',
    'La durata della garanzia che negli esperimenti sul campo ha battuto il minimo di legge',
    'Dove va il prezzo in una pagina lunga, e dove va in una pagina prezzi SaaS',
    'Le 3 parole sotto un bottone che abbassano l’ansia di iscriversi',
    'Quando un countdown è persuasione e quando è una multa con il DMCC Act inglese',
    'Perché vince il piano di mezzo, e come farci finire quello che vuoi vendere'
  ];

  LP.comparison = {
    cols: ['Conversion Library', 'Audit di un’agenzia CRO', 'Articoli e swipe file', 'UI kit'],
    rows: [
      ['Costo', '149 € una volta', '3.000–10.000 €', 'Gratis', '50–300 €'],
      ['Layout dal vivo da copiare', '471', 'Nessuno', 'Screenshot', 'Sì, senza regole'],
      ['Regole di posizionamento con i numeri', 'Ogni elemento', 'Nel report', 'Di rado', 'No'],
      ['Evidenza con voto A–D', '822 schede', 'A volte', 'No', 'No'],
      ['Linea del dark pattern e della legge', 'Ogni elemento', 'A volte', 'No', 'No'],
      ['Tempo al primo risultato', 'In giornata', '4–8 settimane', 'Non si sa', 'In giornata']
    ]
  };

  LP.fit = {
    yes: [
      'Costruisci o gestisci landing, pagine prodotto o pagine prezzi',
      'Vuoi scegliere i layout in base alle prove, non ai gusti',
      'Scrivi HTML e CSS, o lavori con qualcuno che lo fa',
      'Vuoi che il tuo agente segua le stesse regole'
    ],
    no: [
      'Vuoi una pagina chiavi in mano senza metterci le mani',
      'Cerchi trucchi per fingere urgenza o recensioni'
    ]
  };

  LP.faq = [
    ['Leggo già i blog di CRO. Cosa cambia?', 'Ogni elemento arriva con la posizione in pixel, le regole, gli errori, le schede dei principi che lo reggono e il voto della loro evidenza. I blog ti danno opinioni; qui hai la fonte e quanto è solida.'],
    ['Funziona per il mio tipo di sito?', 'Ogni layout è etichettato per tipo di sito: e-commerce, SaaS, servizi, info product, attività locale, personal brand. Filtri e vedi i tuoi.'],
    ['Devo saper programmare?', 'Copi HTML e CSS. Se usi Webflow o Framer, usa i layout come specifiche: regole e misure valgono uguale.'],
    ['È un abbonamento?', 'No. Paghi una volta, accesso a vita, ogni aggiornamento futuro incluso.'],
    ['E se con me non funziona?', 'Garanzia “Mettila online”: 60 giorni, una mail, ti ridò ogni euro.'],
    ['Perché il prezzo sale?', 'Il prezzo fondatori è per chi entra durante la beta. Il 1° dicembre la libreria esce dalla beta e il prezzo diventa 299 €.'],
    ['Può usarla il mio team?', 'Il piano Team copre fino a 5 persone, a 449 €.'],
    ['Perché mi chiedi prima la mail?', 'Perché ti mando gratis 3 elementi e la checklist, così giudichi prima di pagare.']
  ];

  /* Lead generation only: the library is the lead magnet, nothing is sold on this page. */
  LP.leadOnly = true;
  LP.comparison.rows[0][1] = 'Gratis';
  LP.activityNote = 'Iscrizioni vere delle ultime 24 ore, solo nome e città.';
  LP.comparison.rows[5][1] = 'Stasera';
  o.freeSample = 'Accesso completo e gratuito: 47 elementi, 471 layout, 822 schede.';
  LP.fit.no = [
    'Vuoi una pagina chiavi in mano senza metterci le mani',
    'Cerchi trucchi per fingere urgenza o recensioni'
  ];
  LP.faq = [
    ['È davvero gratis? Dov’è il trucco?', 'Nessun trucco e nessuna carta di credito. La libreria è il modo in cui mi faccio conoscere: se ti è utile, un giorno forse lavoreremo insieme. Se no, te la tieni lo stesso.'],
    ['Perché mi chiedi l’email?', 'Perché la libreria sta in un’area riservata e l’accesso arriva con un link personale. Ti scrivo anche quando aggiungo elementi nuovi, circa due volte al mese. Ti cancelli con un clic.'],
    ['Leggo già i blog di CRO. Cosa cambia?', 'Ogni elemento arriva con la posizione in pixel, le regole, gli errori, le schede dei principi che lo reggono e il voto della loro evidenza. I blog ti danno opinioni; qui hai la fonte e quanto è solida.'],
    ['Funziona per il mio tipo di sito?', 'Ogni layout è etichettato per tipo di sito: e-commerce, SaaS, servizi, info product, attività locale, personal brand. Filtri e vedi i tuoi.'],
    ['Devo saper programmare?', 'Copi HTML e CSS. Se usi Webflow o Framer, usa i layout come specifiche: regole e misure valgono uguale.'],
    ['Resterà gratis?', 'Chi entra adesso tiene l’accesso gratuito, anche se un giorno la libreria diventerà a pagamento.'],
    ['Può usarla il mio team?', 'Sì. Ognuno lascia la sua email e riceve il suo accesso.']
  ];

  LP.str = {
    rated: (s) => 'Voto ' + String(s).replace('.', ',') + ' su 5',
    reviewsOn: (n, p) => n + ' recensioni su ' + p,
    join: (n) => 'Unisciti a <strong>' + n + '</strong> membri',
    logosLabel: 'Team che usano la libreria', outOf5: (n) => n + ' stelle su 5', verified: 'Membro verificato',
    starsN: (n) => n + (n === 1 ? ' stella' : ' stelle'),
    bonusLead: 'Bonus finché ci sono posti:', totalValue: 'Valore totale', compareLabel: 'Tabella di confronto', feature: 'Voce',
    fitYes: 'Fa per te se', fitNo: 'Non fa per te se', days: 'giorni', regularPrice: (p) => 'Prezzo pieno ' + p,
    oneOff: 'pagamento unico, accesso a vita',
    installments: (n, x) => 'oppure ' + n + ' rate da ' + x + '. Circa 0,41 € al giorno per un anno.',
    cdLabel: 'Il prezzo fondatori finisce tra', cdUnits: ['g', 'h', 'm', 's'],
    seats: (l, t, b) => '<strong>' + l + ' su ' + t + '</strong> posti fondatori rimasti. ' + b + ' revisioni del fondatore rimaste, perché Jacopo le registra una per una.',
    capLabel: 'La tua email per il campione gratuito', capPh: 'nome@azienda.it', capBtn: 'Mandami 3 elementi gratis',
    capWhy: ' Te lo mandiamo per email perché la libreria completa è dietro un login. Niente spam, ti cancelli con un clic.',
    buyBtn: 'Accedi alla libreria', buyFor: ' a ', buyMicro: 'Garanzia di 60 giorni. Accesso immediato. IVA inclusa.',
    dayN: (d) => d + (d === 1 ? ' giorno' : ' giorni'),
    errEmail: 'Controlla l’email: serve una @ e un dominio, tipo nome@azienda.it.', errEmpty: 'Scrivi la tua email per ricevere il campione gratuito.',
    thanks: (v, p) => '<strong>Inviato a ' + v + '.</strong> Apri la mail di Jacopo e clicca il link: dentro ci sono i tuoi 3 elementi. Nel frattempo <button type="button" class="k-link" data-checkout>guarda la libreria completa a ' + p + '</button>.',
    co: {
      close: 'Chiudi il checkout', progress: 'Avanzamento del checkout', steps: ['Email', 'Piano', 'Pagamento'], h1: 'Parti dalla tua email',
      p1: 'Ci serve per creare il tuo accesso, perché la libreria sta in un’area riservata.', email: 'Email', errEmail: 'Scrivi un’email valida, tipo nome@azienda.it.',
      next: 'Continua', h2: 'Scegli il piano', solo: 'Solo', soloSub: '1 persona', team: 'Team', teamSub: 'Fino a 5 persone',
      bump: '<strong>Aggiungi il Copy Pack a 29 €.</strong> 140 righe di headline, CTA e microcopy dallo studio, ordinate per elemento. Quasi tutti i membri lo aggiungono.',
      toPay: 'Vai al pagamento', h3: 'Pagamento', lock: 'Pagamento sicuro con Stripe. I dati della carta non passano dai nostri server.', card: 'Numero della carta',
      exp: 'Scadenza', cvc: 'CVC', expPh: 'MM / AA', pay: 'Paga e accedi', guarantee: (g) => g.name + ': ' + g.days + ' giorni, una mail, ti ridò ogni euro.',
      h4: 'Sei dentro.', p4: 'Il link di accesso sta arrivando a <strong class="k-em"></strong>. Poi, in quest’ordine:',
      after: ['Apri la checklist e scegli la pagina da sistemare per prima.', 'Trova il suo elemento nel catalogo e copia il layout adatto al tuo sito.', 'Manda a Jacopo l’indirizzo della pagina per la tua revisione del fondatore.'],
      closeBtn: 'Chiudi', sim: 'Checkout simulato: non viene addebitato nulla.',
      total: (plan, bump, t) => plan + (bump ? ' + Copy Pack' : '') + ': <strong>' + t + '</strong>, IVA inclusa',
      confirming: 'Conferma con la banca in corso…'
    },
    toastLabel: 'Acquisti recenti', toast: (a) => '<strong>' + a.name + ' da ' + a.city + '</strong> ha scelto il piano ' + a.plan,
    toastHide: 'Nascondi le notifiche di acquisto', lifetime: 'a vita', access: 'Accedi',
    exitH: 'Porta via 3 elementi', exitP: 'La riga di rating, la garanzia e la CTA con microcopy, ciascuno con 10 layout e le sue regole. Gratis, per email.',
    exitBtn: 'Mandameli', noThanks: 'No, grazie', close: 'Chiudi',
    techShow: (n) => 'Mostra le ' + n + ' tecniche di questa pagina', techHide: 'Nascondi le tecniche', techShowAgain: 'Mostra le tecniche di questa pagina',
    simBadge: 'Prove simulate: da sostituire prima del lancio',
    stickyLead: 'La libreria, gratis', stickyBtn: 'Entra gratis',
    sheetH: 'Entra nella libreria', sheetP: 'Lascia l’email: ti arriva subito il link di accesso. Gratis, senza carta di credito.'
  };
  Object.assign(LP.str, {
    capLabel: 'La tua email', capBtn: 'Mandami l’accesso gratis',
    capWhy: ' Ti arriva subito il link, perché la libreria sta in un’area riservata. Niente carta di credito, niente spam, ti cancelli con un clic.',
    errEmpty: 'Scrivi la tua email per ricevere l’accesso.',
    thanks: (v) => '<strong>Fatto: il link è in viaggio verso ' + v + '.</strong> Se tra 5 minuti non lo vedi, guarda in Promozioni o Spam.<br><br><strong>Un passo in più:</strong> rispondi a quella mail con il link della tua landing. Le prime 50 persone ricevono una mia revisione video di 15 minuti.',
    toast: (a) => '<strong>' + a.name + ' da ' + a.city + '</strong> ha appena preso l’accesso',
    techShow: (n) => 'Mostra le ' + n + ' tecniche', techShowAgain: 'Mostra le tecniche', simBadge: 'Prove simulate',
    exitH: 'Prima di andare: la libreria è gratis', exitP: '47 elementi, 471 layout e le regole di ognuno. Lascia l’email e ti mando il link.', exitBtn: 'Mandami il link'
  });
})();
