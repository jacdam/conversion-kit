/*
  Shared helper for the homepage explorations: loads the real element files and mounts
  scaled live previews built by CLRender, so each homepage shows actual variants.
  Usage: CLLive.ready.then(() => CLLive.mount(node, 'rating-line', { width: 720 }))
*/
(function () {
  const root = new URL('../', document.baseURI).href;
  const files = ['reviews/rating-line.js', 'reviews/review-card.js', 'people-proof/testimonial-card.js', 'people-proof/case-study.js',
    'signals/logo-bar.js', 'signals/stat-counter.js', 'cta/primary-button.js', 'cta/cta-cluster.js', 'urgency/countdown.js',
    'urgency/stock-indicator.js', 'urgency/announcement-bar.js', 'trust/guarantee.js', 'trust/objection-faq.js', 'trust/comparison.js',
    'offer/pricing-tiers.js', 'offer/value-stack.js', 'offer/order-bump.js', 'capture/hero.js', 'capture/lead-form.js', 'capture/multi-step-form.js'];

  function script(src) {
    return new Promise((res) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = s.onerror = res;
      document.head.appendChild(s);
    });
  }

  const ready = (async () => {
    await script(root + 'assets/icons.js');
    await script(root + 'assets/registry.js');
    await script(root + 'assets/render.js');
    for (const f of files) await script(root + 'elements/' + f);
    return window.CL;
  })();

  function pick(ref) {
    const CL = window.CL;
    if (CL.variantsById[ref]) return CL.variantsById[ref];
    const el = CL.byId[ref];
    if (!el) return null;
    return (el.thumb && CL.variantsById[el.thumb]) || el.variants.find((v) => !v.bleed && !v.dp) || el.variants[0];
  }

  // Renders the variant at `width` CSS px, then scales it to fit the node's width.
  function mount(node, ref, opts) {
    opts = opts || {};
    const v = pick(ref);
    if (!v) return;
    const width = opts.width || 760;
    const html = window.CLRender.doc([v], { theme: opts.theme, autoHeight: false, root });
    const f = document.createElement('iframe');
    f.title = 'Live preview: ' + v.name;
    f.setAttribute('tabindex', '-1');
    f.setAttribute('aria-hidden', 'true');
    f.loading = 'lazy';
    f.srcdoc = html;
    Object.assign(f.style, { position: 'absolute', top: '0', left: '0', width: width + 'px', border: '0', transformOrigin: '0 0', pointerEvents: 'none', display: 'block', background: 'transparent' });
    node.style.position = node.style.position || 'relative';
    node.style.overflow = 'hidden';
    node.appendChild(f);
    const fit = () => {
      const s = node.clientWidth / width;
      if (!s) return;
      const b = f.contentDocument && f.contentDocument.body;
      const h = opts.height ? opts.height / s : (b && b.children.length ? Math.ceil(Math.max(...[...b.children].map((c) => c.getBoundingClientRect().bottom))) : 400);
      f.style.height = h + 'px';
      f.style.transform = 'scale(' + s + ')';
      if (!opts.height) node.style.height = h * s + 'px';
    };
    f.addEventListener('load', () => { fit(); setTimeout(fit, 400); });
    new ResizeObserver(fit).observe(node);
    return v;
  }

  window.CLLive = { ready, mount, pick };
})();
