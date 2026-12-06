import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/*
  Assembles style-lab/index.html from template.html and blocks/*.html, expanding two macros:
  <x-icon name="shield-check" w="light" class="size-5"></x-icon>  -> inline Phosphor SVG (aria-hidden)
  <x-img name="marta" w="1200" h="1797" alt="..." class="..." sizes="..." eager></x-img> -> <picture> AVIF + WebP
*/
const dir = dirname(fileURLToPath(import.meta.url));
const ICONS = join(dir, '..', 'node_modules', '@phosphor-icons', 'core', 'assets');
const attrs = (s) => Object.fromEntries([...s.matchAll(/([a-z-]+)(?:="([^"]*)")?/g)].map((m) => [m[1], m[2] ?? '']));

const icon = (_, a) => {
  const { name, w = 'regular', class: cls = '' } = attrs(a);
  const file = join(ICONS, w, w === 'regular' ? `${name}.svg` : `${name}-${w}.svg`);
  if (!existsSync(file)) throw new Error(`Missing icon ${name} (${w})`);
  return readFileSync(file, 'utf8')
    .trim()
    .replace('<svg ', `<svg aria-hidden="true" focusable="false" class="${cls}" `);
};

const img = (_, a) => {
  const o = attrs(a);
  const sizes = o.sizes || '(min-width: 768px) 40vw, 100vw';
  const lazy = 'eager' in o ? 'fetchpriority="high"' : 'loading="lazy"';
  const style = o.pos ? ` style="object-position:${o.pos}"` : '';
  return `<picture class="contents"><source type="image/avif" srcset="img/${o.name}-1200.avif 1200w" sizes="${sizes}"><img src="img/${o.name}-720.webp" srcset="img/${o.name}-720.webp 720w, img/${o.name}-1200.webp 1200w" sizes="${sizes}" width="${o.w}" height="${o.h}" alt="${o.alt}" ${lazy} decoding="async" class="${o.class || ''}"${style}></picture>`;
};

const expand = (html) =>
  html.replace(/<x-icon\s([^>]*)><\/x-icon>/g, icon).replace(/<x-img\s([^>]*)><\/x-img>/g, img);

const blocks = readdirSync(join(dir, 'blocks'))
  .filter((f) => f.endsWith('.html'))
  .sort()
  .map((f) => readFileSync(join(dir, 'blocks', f), 'utf8'))
  .join('\n');
const html = expand(readFileSync(join(dir, 'template.html'), 'utf8').replace('<!-- BLOCKS -->', blocks));
writeFileSync(join(dir, 'index.html'), html);
console.log('style-lab/index.html written');
