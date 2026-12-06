/*
  Single source of truth for every landing variant.
  Everything marked `sim: true` is SIMULATED placeholder proof: replace it with real, verifiable data
  before launch, then set SIMULATED = false (this also removes the on-page "Simulated proof" badge).
  Facts about the product (counts) and about Jacopo are real.
*/
window.LP = {
  SIMULATED: true,

  product: {
    name: 'Conversion Library',
    elements: 47,
    layouts: 471,
    families: 8,
    cards: 822,
    gradeA: 61,
    gradeB: 260,
    designRules: 243,
    darkPatterns: 23
  },

  offer: {
    currency: 'EUR',
    founding: 149,          // charm price (PR-013)
    regular: 299,           // price after the deadline (real increase, PR-001 anchor)
    team: 449,              // up to 5 seats
    installments: 3,
    installment: 53,        // 3 × 53 = 159, small surcharge for paying later (PR-048)
    // Real deadline, enforced by kit.js: after it the founding price disappears from the page.
    deadline: '2026-12-01T23:59:00+01:00',
    deadlineReason: 'The founding price ends when the library leaves beta on 1 December.',
    seatsTotal: 300, seatsTaken: 212, sim_seats: true,
    bonus: {
      name: 'Founder teardown',
      what: 'Jacopo records a 15-minute video audit of your landing page, element by element.',
      value: 390,
      capacity: 50,          // real capacity limit: one person records them
      taken: 37, sim: true
    },
    guarantee: {
      name: 'The Ship-It Guarantee',
      days: 60,
      promise: 'Use the library on a real page for 60 days. If it does not earn its price, email one line and you get every euro back. Keep the checklist.',
      signer: 'Jacopo Damiani'
    },
    stack: [
      { name: 'The library: 47 elements, 471 live layouts with copyable HTML and CSS', value: 1490 },
      { name: 'Placement rules in pixels and the mistakes to avoid, for every element', value: 490 },
      { name: '822 principle cards graded A to D, linked from each element', value: 690 },
      { name: 'The page composer: assemble, preview at 3 widths, export one HTML file', value: 290 },
      { name: 'The agent skill: the same rules for Claude, Copilot and Cursor', value: 390 },
      { name: 'Lifetime updates: every new element and layout', value: 490 }
    ],
    freeSample: '3 elements, their 30 layouts and the 20-point launch checklist, free.'
  },

  rating: { score: 4.8, count: 312, platform: 'Trustpilot', dist: [86, 9, 3, 1, 1], sim: true },

  members: { count: 2140, growth: 'Members doubled in the last 90 days', sim: true },

  stats: [
    { n: '38 min', l: 'median time from sign-up to the first element live on a page', sim: true },
    { n: '+23%', l: 'median lift members report on the page they rebuilt (self-reported, n=184)', sim: true },
    { n: '2,140', l: 'founders, designers and marketers inside', sim: true }
  ],

  logos: [
    { name: 'Northfold', font: "'Gambetta', serif", weight: 600, sim: true },
    { name: 'kitebase', font: "'Satoshi', sans-serif", weight: 900, sim: true },
    { name: 'ORO STUDIO', font: "'Clash Display', sans-serif", weight: 600, sim: true },
    { name: 'Halden&Co', font: "'Zodiak', serif", weight: 700, sim: true },
    { name: 'brightpath', font: "'General Sans', sans-serif", weight: 700, sim: true },
    { name: 'Mosaico', font: "'Cabinet Grotesk', sans-serif", weight: 800, sim: true }
  ],

  testimonials: [
    { quote: 'I thought another swipe file would sit unopened. I rebuilt our pricing page in an afternoon with the tiers and guarantee layouts, and trials went from 3.1% to 4.4% in three weeks.', name: 'Giulia Ferri', role: 'Head of Growth', company: 'Northfold', result: '3.1% → 4.4% trial rate', sim: true },
    { quote: 'What sold me is the dark-pattern line on every element. I can show a client why we are not putting a fake timer on their page, with the law next to it.', name: 'Marcus Lindqvist', role: 'Founder', company: 'Halden&Co agency', result: 'Uses it in every client pitch', sim: true },
    { quote: 'The placement rules in pixels ended the arguments with my designer. We stopped debating taste and started checking numbers.', name: 'Priya Raman', role: 'Product Marketing Lead', company: 'kitebase', result: 'Landing shipped in 2 days', sim: true },
    { quote: 'I give the agent skill to Claude and it writes the review box the way the study says, with the count and the date. Saves me an hour per page.', name: 'Tomás Herrera', role: 'Indie developer', company: 'brightpath', result: '1 hour saved per page', sim: true },
    { quote: 'Our booking form went from one long screen to the 3-step layout. Completed requests up 31% the first month.', name: 'Elena Bassi', role: 'Owner', company: 'Mosaico Clinic', result: '+31% completed bookings', sim: true },
    { quote: 'Excellent library. Only complaint: I wanted more layouts for B2B enterprise pages, and those are still being added.', name: 'Daniel Okafor', role: 'Conversion consultant', company: 'Independent', result: '4 of 5 stars', stars: 4, sim: true }
  ],

  activity: [
    { name: 'Sofia', city: 'Milan', plan: 'Founding', ago: '4 min ago' },
    { name: 'Lukas', city: 'Berlin', plan: 'Team', ago: '11 min ago' },
    { name: 'Hannah', city: 'London', plan: 'Founding', ago: '26 min ago' },
    { name: 'Marco', city: 'Rome', plan: 'Founding', ago: '41 min ago' },
    { name: 'Inès', city: 'Lyon', plan: 'Founding', ago: '1 hour ago' }
  ],
  activityNote: 'Real purchases from the last 24 hours, first name and city only.',

  founder: {
    name: 'Jacopo Damiani',
    role: 'Software engineer, AI engineer and teacher',
    photo: 'assets/jacopo.jpg',
    facts: [
      'Writing production code since 2009',
      'Frontend team leader at Oakley',
      'CTO at Geosnap.ai',
      'Author of Sviluppare Plugin per WordPress, 3.5 years teaching at Boolean'
    ],
    why: 'I kept rebuilding the same landing pages from blog posts that contradicted each other. So I read the studies, graded them, and turned what holds up into elements you can paste.'
  },

  problems: [
    'Ten CRO blogs, ten opposite answers on where the button goes.',
    'Templates that look good and say nothing about why they convert.',
    'Countdown plugins and "47 people are viewing" widgets that can get you fined.',
    'Tests that take months because you started from a guess.'
  ],

  inside: [
    'Why the review count matters more than the stars, and the 4.0–4.7 sweet spot',
    'The one guarantee length that beat the legal minimum in field studies',
    'Where the price goes on a long page, and where it goes on a SaaS pricing page',
    'The 3 words under a button that reduce sign-up anxiety',
    'When a countdown is persuasion and when it is a fine under the UK DMCC Act',
    'Why the middle plan wins, and how to make it the one you want to sell'
  ],

  comparison: {
    cols: ['Conversion Library', 'CRO agency audit', 'Blog posts and swipe files', 'UI kits'],
    rows: [
      ['Cost', '€149 once', '€3,000–10,000', 'Free', '€50–300'],
      ['Live layouts to copy', '471', 'None', 'Screenshots', 'Yes, no rules'],
      ['Placement rules with numbers', 'Every element', 'In the report', 'Rarely', 'No'],
      ['Evidence graded A–D', '822 cards', 'Sometimes', 'No', 'No'],
      ['Dark-pattern and legal line', 'Every element', 'Sometimes', 'No', 'No'],
      ['Time to first result', 'Same day', '4–8 weeks', 'Unknown', 'Same day']
    ]
  },

  fit: {
    yes: [
      'You build or run landing pages, product pages or pricing pages',
      'You want to decide layouts from evidence, not taste',
      'You write HTML and CSS, or work with someone who does',
      'You want your agent to follow the same rules'
    ],
    no: [
      'You want a done-for-you page without touching it',
      'You are looking for tricks that fake urgency or reviews'
    ]
  },

  faq: [
    ['I already read CRO blogs. What is different?', 'Every element comes with the placement in pixels, the rules, the mistakes, the principle cards behind it and their evidence grade. Blogs give opinions; this gives the source and how strong it is.'],
    ['Will it work for my kind of site?', 'Each layout is tagged by site type: e-commerce, SaaS, services, info products, local business, personal brand. You filter to yours.'],
    ['Do I need to code?', 'You copy HTML and CSS. If you use Webflow or Framer, use the layouts as specs: the rules and measures transfer.'],
    ['Is it a subscription?', 'No. One payment, lifetime access, every future update included.'],
    ['What if it does not work for me?', 'The Ship-It Guarantee: 60 days, one email, every euro back.'],
    ['Why is the price going up?', 'The founding price is for members who join during the beta. On 1 December the library leaves beta and the price becomes €299.'],
    ['Can my team use it?', 'The Team plan covers up to 5 people for €449.'],
    ['Why do you ask for my email first?', 'Because we send you 3 elements and the checklist for free, so you can judge it before you pay.']
  ]
};
