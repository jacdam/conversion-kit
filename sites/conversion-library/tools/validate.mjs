#!/usr/bin/env node
/*
  Validates element files against AUTHORING.md and the conversion study.
  Usage: node tools/validate.mjs [element-id ...]   (no args = all files in the manifest)
*/
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STUDY = path.resolve(ROOT, '../../research/conversion-study');
export const FAMILIES = ['reviews', 'people-proof', 'signals', 'cta', 'urgency', 'trust', 'offer', 'capture'];

export function loadStudy() {
  const grades = {};
  const names = {};
  for (const line of fs.readFileSync(path.join(STUDY, 'principles/DIGEST.md'), 'utf8').split('\n')) {
    const m = line.match(/^- `([A-Z]{2}-\d{3})` \*\*(.+?)\*\*.*`([ABCD])`\s*$/);
    if (m) {
      grades[m[1]] = m[3];
      names[m[1]] = m[2];
    }
  }
  const designRules = new Set();
  const rulesDir = path.join(STUDY, 'design/rules');
  for (const f of fs.readdirSync(rulesDir)) {
    for (const m of fs.readFileSync(path.join(rulesDir, f), 'utf8').matchAll(/^### ([A-Z]{2,3}-\d{3}) ·/gm)) designRules.add(m[1]);
  }
  return { grades, names, designRules };
}

export function loadElements(only) {
  const manifestCtx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'elements/manifest.js'), 'utf8'), manifestCtx);
  const files = manifestCtx.window.CL_MANIFEST;
  const elements = [];
  const missing = [];
  const CL = { element: (d) => elements.push(d) };
  for (const f of files) {
    const p = path.join(ROOT, 'elements', f);
    if (!fs.existsSync(p)) {
      missing.push(f);
      continue;
    }
    if (only && only.length && !only.includes(path.basename(f, '.js'))) continue;
    try {
      vm.runInNewContext(fs.readFileSync(p, 'utf8'), { CL }, { filename: f });
      elements[elements.length - 1].__file = f;
    } catch (e) {
      elements.push({ __file: f, __error: e.message });
    }
  }
  return { files, elements, missing };
}

const ICONS = path.join(ROOT, 'node_modules/@phosphor-icons/core/assets');
const PHOTOS = new Set(fs.readFileSync(path.join(ROOT, 'assets/photos/list.txt'), 'utf8').split('\n').filter(Boolean).map((l) => l.split(' ')[0]));
const BANNED = /\b(lorem|ipsum|revolutioni[sz]e|seamless(ly)?|unlock|elevate)\b/i;

function check(el, study, seenVariant) {
  const errs = [];
  const warns = [];
  if (el.__error) return { errs: ['syntax/runtime: ' + el.__error], warns };
  const fileId = path.basename(el.__file, '.js');
  if (el.id !== fileId) errs.push(`id "${el.id}" does not match filename "${fileId}"`);
  if (!FAMILIES.includes(el.family)) errs.push('bad family ' + el.family);
  if (el.__file.split('/')[0] !== el.family) errs.push('file folder does not match family');
  for (const k of ['name', 'summary', 'what', 'placement', 'evidence']) if (!el[k]) errs.push('missing ' + k);
  for (const [k, min] of [['rules', 5], ['principles', 3], ['use', 2], ['avoid', 2], ['mistakes', 2], ['checklist', 1], ['designRules', 1]]) {
    if (!Array.isArray(el[k]) || el[k].length < min) errs.push(`${k}: need ≥ ${min}`);
  }
  for (const p of el.principles || []) {
    if (!study.grades[p.id]) errs.push(`principle ${p.id} not in DIGEST.md`);
    else if (study.grades[p.id] !== p.grade) errs.push(`principle ${p.id} grade ${p.grade} ≠ DIGEST ${study.grades[p.id]}`);
  }
  for (const r of el.designRules || []) if (!study.designRules.has(r)) errs.push(`design rule ${r} not in design/rules`);
  const vs = el.variants || [];
  if (vs.length < 8) errs.push(`only ${vs.length} variants (need 8-10+)`);
  if (el.thumb && !vs.some((v) => v.id === el.thumb)) errs.push('thumb ' + el.thumb + ' is not a variant id');
  if (vs[0] && vs[0].dp) errs.push('first variant must not be DP');
  if (vs.filter((v) => v.dp).length > 2) warns.push('more than 2 DP variants');
  const prefixes = new Map();
  const text = JSON.stringify(el);
  if (BANNED.test(text.replace(/"dp":"[^"]*"/g, ''))) warns.push('banned word: ' + text.match(BANNED)[0]);
  for (const v of vs) {
    const tag = `variant ${v.id || '?'}`;
    if (!v.id || !v.name || !v.html) errs.push(tag + ': needs id, name, html');
    if (v.id && !v.id.startsWith(el.id + '-')) errs.push(tag + ': id must start with ' + el.id + '-');
    if (v.id && seenVariant.has(v.id)) errs.push(tag + ': duplicate id');
    seenVariant.add(v.id);
    const css = v.css || '';
    const flat = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@(media|supports|container)[^{]*\{/g, '');
    for (const m of flat.matchAll(/([^{}]+)\{/g)) {
      for (const sel of m[1].split(',').map((s) => s.trim()).filter(Boolean)) {
        if (/^(from|to|\d|@)/.test(sel)) continue;
        if (!/^[.#[*:]/.test(sel) && !/^\.cl-/.test(sel)) errs.push(`${tag}: selector "${sel}" must start with a scoped class`);
      }
    }
    if (/(^|[},\s])(body|html|:root)\b/.test(css)) errs.push(tag + ': global selector in css');
    if (/#[0-9a-f]{3,8}\b/i.test(css.replace(/#fff\b|#ffffff\b|#000\b|#000000\b/gi, ''))) warns.push(tag + ': hard-coded hex colour');
    const classes = [...css.matchAll(/\.([a-z][\w-]*)/gi)].map((m) => m[1]).filter((c) => !c.startsWith('cl-'));
    const pref = new Set(classes.map((c) => c.split('-')[0]));
    for (const p of pref) {
      if (prefixes.has(p) && prefixes.get(p) !== v.id) errs.push(`${tag}: class prefix "${p}" also used by ${prefixes.get(p)}`);
      prefixes.set(p, v.id);
    }
    if (/<img\b|url\(\s*['"]?https?:/i.test(v.html + css)) errs.push(tag + ': no raw <img> or external images; use {{photo:name}}');
    if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(v.html.replace(/[★☆✓✔×→←↑↓·]/g, ''))) warns.push(tag + ': possible emoji');
    if (v.js && /document\.body\.(addEventListener|innerHTML)/.test(v.js)) warns.push(tag + ': body-wide JS');
    // Skin kit v2 (see AUTHORING.md): real photos, Phosphor icons, no hard-coded faces, no glyph icons.
    const both = v.html + css;
    if (/style="[^"]*--h:\s*\d/.test(v.html)) warns.push(tag + ': old hue placeholder (--h); use {{photo:name}}');
    if (/class="cl-(photo|product)"[^>]*>\s*<\/div>/.test(v.html)) warns.push(tag + ': empty cl-photo/cl-product; put {{photo:name}} inside');
    if (/"(Archivo|Newsreader|Bricolage|Public Sans|JetBrains)/.test(css)) warns.push(tag + ': hard-coded font family; use --font-display / --font-text / --font-mono');
    if (/[★☆✓✔✕✗→←↑↓]/.test(v.html.replace(/<script[\s\S]*?<\/script>/g, '')) || /content:\s*"[✓✔★→]/.test(css)) warns.push(tag + ': glyph used as icon; use {{icon:name}}');
    if (/font:\s*[89]00\b/.test(css) && !/is-loud|data-dp/.test(both)) warns.push(tag + ': weight 800/900; the skins top out at 700');
    for (const m of both.matchAll(/\{\{photo:([a-z0-9-]+)/g)) if (!PHOTOS.has(m[1])) errs.push(tag + ': unknown photo ' + m[1]);
    for (const m of both.matchAll(/\{\{icon:([a-z0-9-]+)(?::([a-z]+))?\}\}/g)) {
      const w = m[2] || 'light';
      if (!fs.existsSync(path.join(ICONS, w, w === 'regular' ? m[1] + '.svg' : m[1] + '-' + w + '.svg'))) errs.push(tag + ': unknown icon ' + m[0]);
    }
  }
  return { errs, warns };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const only = process.argv.slice(2);
  const study = loadStudy();
  const { elements, missing } = loadElements(only);
  const seen = new Set();
  let bad = 0;
  let variants = 0;
  for (const el of elements) {
    const { errs, warns } = check(el, study, seen);
    variants += (el.variants || []).length;
    const label = (el.id || el.__file) + ` (${(el.variants || []).length} variants)`;
    if (!errs.length && !warns.length) console.log('✓ ' + label);
    else {
      if (errs.length) bad++;
      console.log((errs.length ? '✗ ' : '! ') + label);
      errs.forEach((e) => console.log('    error: ' + e));
      warns.forEach((w) => console.log('    warn:  ' + w));
    }
  }
  if (!only.length && missing.length) console.log(`\n${missing.length} manifest files not written yet: ${missing.join(', ')}`);
  console.log(`\n${elements.length} elements, ${variants} variants, ${bad} with errors`);
  process.exit(bad ? 1 : 0);
}
