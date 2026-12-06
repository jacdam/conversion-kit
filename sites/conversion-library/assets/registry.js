/*
  Registry for the conversion element library.
  Element files call CL.element({...}). See AUTHORING.md for the schema.
*/
(function () {
  const families = [
    { id: 'reviews', name: 'Reviews & ratings', blurb: 'Stars, review cards, distributions, customer photos, third-party widgets.' },
    { id: 'people-proof', name: 'People & results', blurb: 'Testimonials, featured quotes, video, case studies, avatar counters.' },
    { id: 'signals', name: 'Proof signals', blurb: 'Logo bars, big numbers, popularity lines, activity toasts, badges.' },
    { id: 'cta', name: 'Calls to action', blurb: 'Buttons, CTA clusters, inline capture, sticky bars, closing blocks.' },
    { id: 'urgency', name: 'Urgency & scarcity', blurb: 'Countdowns, time-limited offers, stock, seats, top bars, pressure stacks.' },
    { id: 'trust', name: 'Trust & risk reversal', blurb: 'Guarantees, security seals, founder blocks, fit qualifiers, FAQ, comparisons.' },
    { id: 'offer', name: 'Price & offer', blurb: 'Pricing tiers, price display, value stacks, payment plans, order bumps.' },
    { id: 'capture', name: 'Hero, forms & overlays', blurb: 'Above-the-fold blocks, lead forms, multi-step forms, popups, slide-ins.' }
  ];

  const CL = {
    families,
    elements: [],
    byId: {},
    variantsById: {},
    element(def) {
      if (!def || !def.id || this.byId[def.id]) {
        console.warn('[CL] invalid or duplicate element', def && def.id);
        return;
      }
      def.variants = def.variants || [];
      def.variants.forEach((v, i) => {
        v.element = def.id;
        v.index = i + 1;
        if (this.variantsById[v.id]) console.warn('[CL] duplicate variant id', v.id);
        this.variantsById[v.id] = v;
      });
      this.elements.push(def);
      this.byId[def.id] = def;
    },
    load(files, done) {
      let i = 0;
      const next = () => {
        if (i >= files.length) return done();
        const s = document.createElement('script');
        s.src = 'elements/' + files[i++];
        s.onload = next;
        s.onerror = () => {
          console.error('[CL] failed to load', s.src);
          next();
        };
        document.head.appendChild(s);
      };
      next();
    }
  };

  window.CL = CL;
})();
