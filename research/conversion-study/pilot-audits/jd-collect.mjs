#!/usr/bin/env node
// jd collect: gathers the facts an auditor needs from a landing page, as JSON + screenshots.
// Usage: node jd-collect.mjs <url> <slug> <outdir>
import { chromium } from 'playwright';
import fs from 'node:fs';

const [url, slug, outdir] = process.argv.slice(2);
const CHROME = '/Users/jacopodamiani/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-x64/chrome-headless-shell';
const VIEWPORTS = [
  { name: 'mobile', width: 390, height: 664, mobile: true, fold: 600 },
  { name: 'desktop', width: 1366, height: 768, mobile: false, fold: 550 },
];
const out = { url, slug, collectedAt: new Date().toISOString(), viewports: {} };
const browser = await chromium.launch({ executablePath: CHROME });
for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height }, isMobile: vp.mobile, hasTouch: vp.mobile,
    deviceScaleFactor: 2, locale: 'it-IT',
    userAgent: vp.mobile
      ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
      : 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
  });
  const page = await ctx.newPage();
  const t0 = Date.now();
  try { await page.goto(url, { waitUntil: 'load', timeout: 60000 }); } catch { /* keep what loaded */ }
  const loadMs = Date.now() - t0;
  await page.waitForTimeout(3500);
  // close trivial cookie banners (best effort)
  for (const sel of ['button:has-text("Accetta")', 'button:has-text("Accetta tutti")', 'button:has-text("Accept")', '[id*="accept"]:visible']) {
    try { await page.locator(sel).first().click({ timeout: 1200 }); break; } catch {}
  }
  await page.waitForTimeout(800);
  const lcp = await page.evaluate(() => new Promise((res) => {
    let v = 0;
    try { new PerformanceObserver((l) => { for (const e of l.getEntries()) v = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch {}
    setTimeout(() => res(Math.round(v)), 400);
  }));
  const data = await page.evaluate((fold) => {
    const vis = (e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05 && r.width > 2 && r.height > 2; };
    const box = (e) => { const r = e.getBoundingClientRect(); return { y: Math.round(r.top + scrollY), h: Math.round(r.height), w: Math.round(r.width) }; };
    const txt = (e) => (e.innerText || e.getAttribute('aria-label') || e.value || '').replace(/\s+/g, ' ').trim();
    const heads = [...document.querySelectorAll('h1,h2,h3')].filter(vis).map((e) => ({ tag: e.tagName, text: txt(e).slice(0, 160), ...box(e) }));
    const ctas = [...document.querySelectorAll('a[href],button')].filter(vis).map((e) => ({ text: txt(e).slice(0, 70), ...box(e), fixed: (function f(x){ for (; x && x !== document.body; x = x.parentElement) { const p = getComputedStyle(x).position; if (p === 'fixed' || p === 'sticky') return true; } return false; })(e) })).filter((c) => c.text && c.h >= 24 && c.text.length > 1);
    const inputs = [...document.querySelectorAll('input:not([type=hidden]),select,textarea')].filter(vis).map((e) => { const id = e.id; const lab = (id && document.querySelector(`label[for="${CSS.escape(id)}"]`)) || e.closest('label'); return { name: e.name || e.id || e.type, type: e.type || e.tagName.toLowerCase(), label: lab ? txt(lab).slice(0, 60) : '', placeholder: (e.placeholder || '').slice(0, 60), autocomplete: e.getAttribute('autocomplete'), y: box(e).y }; });
    // fold slices of text: 0–1, 1–2, 2–3 screens
    const slice = (a, b) => [...document.querySelectorAll('body *')].filter((e) => vis(e) && e.children.length === 0).filter((e) => { const r = e.getBoundingClientRect(); const y = r.top + scrollY; return y >= a && y < b && txt(e); }).map(txt).join(' | ').slice(0, 2200);
    const vh = innerHeight;
    return {
      title: document.title, desc: document.querySelector('meta[name=description]')?.content || '',
      lang: document.documentElement.lang, vh, pageH: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth,
      heads: heads.slice(0, 60), ctas: ctas.slice(0, 80), inputs,
      screen1: slice(0, vh), screen2: slice(vh, vh * 2), screen3: slice(vh * 2, vh * 3),
      imgsAbove: [...document.images].filter((i) => vis(i) && i.getBoundingClientRect().top < vh).map((i) => ({ alt: i.alt.slice(0, 80), w: Math.round(i.getBoundingClientRect().width), h: Math.round(i.getBoundingClientRect().height) })).slice(0, 25),
    };
  }, vp.fold);
  data.loadMs = loadMs; data.lcp = lcp;
  out.viewports[vp.name] = data;
  await page.screenshot({ path: `${outdir}/${slug}-${vp.name}-atf.png` });
  try { await page.screenshot({ path: `${outdir}/${slug}-${vp.name}-full.png`, fullPage: true }); } catch {}
  await ctx.close();
}
await browser.close();
fs.writeFileSync(`${outdir}/${slug}.json`, JSON.stringify(out, null, 1));
const d = out.viewports.mobile;
console.log(`${slug}: ok · H1 "${(d.heads.find((h) => h.tag === 'H1') || {}).text || '—'}" · ${d.ctas.length} CTA · ${d.inputs.length} campi · pagina ${d.pageH}px`);
