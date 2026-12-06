(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal: each variant animates its signature entrance once, when it enters the viewport.
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }),
    { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => (reduce ? el.classList.add('is-in') : io.observe(el)));

  // Direction filter.
  const btns = [...document.querySelectorAll('[data-filter]')];
  btns.forEach((b) =>
    b.addEventListener('click', () => {
      const f = b.dataset.filter;
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      document.querySelectorAll('[data-style][data-variant]').forEach((v) => (v.hidden = f !== 'all' && v.dataset.style !== f));
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
    })
  );

  // Midnight: light follows the pointer along borders.
  document.querySelectorAll('.mn-spot').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', e.clientX - r.left + 'px');
      el.style.setProperty('--my', e.clientY - r.top + 'px');
    });
    el.addEventListener('pointerleave', () => { el.style.removeProperty('--mx'); el.style.removeProperty('--my'); });
  });

  // Count-up for figures marked data-count (runs once on reveal).
  const fmt = (n, d) => n.toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
  document.querySelectorAll('[data-count]').forEach((el) => {
    const end = parseFloat(el.dataset.count);
    const dec = (el.dataset.count.split('.')[1] || '').length;
    const pre = el.dataset.pre || '';
    if (reduce) return;
    const host = el.closest('[data-reveal]');
    el.textContent = pre + fmt(0, dec);
    const run = () => {
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 1400);
        el.textContent = pre + fmt(end * (1 - Math.pow(1 - p, 4)), dec);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    new MutationObserver((_, mo) => { if (host.classList.contains('is-in')) { mo.disconnect(); run(); } }).observe(host, { attributes: true, attributeFilter: ['class'] });
  });

  // Lead forms: validation on blur, clears as soon as valid, summary-free (3 fields), success state.
  document.querySelectorAll('form[data-lead]').forEach((form) => {
    const root = form.closest('[data-variant]');
    const done = root.querySelector('[data-done]');
    const fields = [...form.querySelectorAll('input')];
    const msg = (el) => {
      const v = el.value.trim();
      if (el.required && !v) return el.dataset.req;
      if (!v) return '';
      if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return el.dataset.bad;
      if (el.type === 'tel' && v.replace(/[^0-9]/g, '').length < 9) return el.dataset.bad;
      return '';
    };
    const show = (el, m) => {
      const wrap = el.closest('.fld');
      el.setAttribute('aria-invalid', m ? 'true' : 'false');
      wrap.dataset.state = m ? 'bad' : el.value.trim() ? 'good' : '';
      wrap.querySelector('.fld-err').textContent = m || '';
    };
    fields.forEach((el) => {
      el.addEventListener('blur', () => { if (el.value.trim() || el.dataset.touched) show(el, msg(el)); el.dataset.touched = 1; });
      el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true' && !msg(el)) show(el, ''); });
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = fields.filter((el) => { const m = msg(el); show(el, m); return m; });
      if (bad.length) { bad[0].focus(); return; }
      const btn = form.querySelector('[type="submit"]');
      const label = btn.innerHTML;
      btn.disabled = true;
      btn.setAttribute('aria-busy', 'true');
      btn.textContent = 'Sending…';
      setTimeout(() => {
        btn.disabled = false;
        btn.removeAttribute('aria-busy');
        btn.innerHTML = label;
        form.hidden = true;
        done.hidden = false;
        done.focus();
      }, 700);
    });
    root.querySelectorAll('[data-reset]').forEach((b) =>
      b.addEventListener('click', () => {
        form.reset();
        fields.forEach((el) => { delete el.dataset.touched; show(el, ''); });
        done.hidden = true;
        form.hidden = false;
        fields[0].focus();
      })
    );
  });
})();
