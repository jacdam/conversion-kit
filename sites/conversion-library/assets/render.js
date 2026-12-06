/*
  Builds the full HTML document rendered inside each preview iframe and in the composer export.

  Macros available in variant html (and css for photo urls):
    {{icon:name}}          Phosphor icon, weight chosen by the skin (light / duotone / thin)
    {{icon:name:weight}}   forced weight (regular, bold, fill, light, thin, duotone)
    {{photo:name}}         <img> from assets/photos (see assets/photos/list.txt), lazy, with alt from data-alt
    {{photo:name|alt text}} same with alt text
*/
(function () {
  const FONTS = [
    'https://api.fontshare.com/v2/css?f[]=switzer@400,401,500,600,700&display=swap',
    'https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap',
    'https://api.fontshare.com/v2/css?f[]=boska@400,401,500,501,700&display=swap',
    'https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap',
    'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap'
  ];
  const SKIN_WEIGHT = { light: 'light', dark: 'duotone', elegant: 'thin' };
  const PHOTO_SIZE = { f: [900, 1125], s: [1400, 933], p: [1000, 1000] };

  function base() {
    return new URL('.', document.baseURI).href;
  }

  function icon(name, weight, skin) {
    const set = (window.CL_ICONS || {})[name];
    const w = weight || SKIN_WEIGHT[skin] || 'light';
    const inner = set && (set[w] || set.light || set.regular);
    if (!inner) return '<span class="cl-icon" data-missing="' + name + '"></span>';
    return '<span class="cl-icon" aria-hidden="true"><svg viewBox="0 0 256 256" fill="currentColor" focusable="false">' + inner + '</svg></span>';
  }

  function photo(spec, root) {
    const [name, alt] = spec.split('|');
    const size = PHOTO_SIZE[name[0]] || [1200, 900];
    return (
      '<img src="' + root + 'assets/photos/' + name + '.webp" srcset="' + root + 'assets/photos/' + name + '-sm.webp ' + size[0] / 2 + 'w, ' + root + 'assets/photos/' + name + '.webp ' + size[0] + 'w" sizes="(min-width: 900px) 50vw, 100vw" width="' +
      size[0] + '" height="' + size[1] + '" alt="' + (alt || '').replace(/"/g, '&quot;') + '" loading="lazy" decoding="async">'
    );
  }

  function expand(str, skin, root) {
    return String(str || '')
      .replace(/\{\{icon:([a-z0-9-]+)(?::([a-z]+))?\}\}/g, (_, n, w) => icon(n, w, skin))
      .replace(/\{\{photo:([^}]+)\}\}/g, (_, spec) => photo(spec, root))
      .replace(/\{\{photo-url:([a-z0-9-]+)\}\}/g, (_, n) => root + 'assets/photos/' + n + '.webp');
  }

  const ALIAS = { default: 'light', editorial: 'elegant', loud: 'light' };
  const skinOf = (s) => ALIAS[s] || (SKIN_WEIGHT[s] ? s : 'light');

  // Each block carries its own skin, so a composed page can mix light, dark and elegant sections.
  function blockMarkup(v, skin, root) {
    const s = skinOf(v.skin || skin);
    const inner = expand(v.html.trim(), s, root);
    return '<div class="cl-skin' + (v.bleed ? '' : ' cl-stage') + '" data-theme="' + s + '" data-reveal>' + inner + '</div>';
  }

  function scripts(list) {
    return list
      .filter((v) => v.js)
      .map((v) => '<script>(function(){\n' + v.js + '\n})();<\/script>')
      .join('\n');
  }

  // Shared runtime inside each preview: one entrance per block, pointer light on dark cards.
  const RUNTIME =
    '<script>(function(){var d=document.documentElement;d.classList.add("cl-js");var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;' +
    'var bs=[].slice.call(document.querySelectorAll("[data-reveal]"));' +
    'if(rm||!("IntersectionObserver" in window)){bs.forEach(function(b){b.classList.add("is-in")})}else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-in");io.unobserve(e.target)}})},{threshold:.12});bs.forEach(function(b){io.observe(b)});setTimeout(function(){bs.forEach(function(b){b.classList.add("is-in")})},2500)}' +
    'document.addEventListener("pointermove",function(e){var c=e.target.closest&&e.target.closest(".cl-spot");if(!c)return;var r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")});' +
    '})();<\/script>';

  function doc(variants, opts) {
    opts = opts || {};
    const skin = skinOf(opts.theme);
    const root = opts.root || base();
    const theme = ' data-theme="' + skin + '"';
    const css = variants.map((v) => '/* ' + v.id + ' */\n' + expand(v.css || '', skinOf(v.skin || skin), root)).join('\n\n');
    const resize = opts.autoHeight
      ? '<script>(function(){var id=' +
        JSON.stringify(opts.frameId || '') +
        ';function send(){parent.postMessage({clFrame:id,h:document.documentElement.scrollHeight},"*")}new ResizeObserver(send).observe(document.body);addEventListener("load",send);send();})();<\/script>'
      : '';
    const tokens = opts.inlineTokens ? '<style>' + opts.inlineTokens + '</style>' : '<link rel="stylesheet" href="' + root + 'assets/tokens.css">';
    return (
      '<!doctype html><html lang="en"' +
      theme +
      ' class="cl-root"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<link rel="preconnect" href="https://api.fontshare.com" crossorigin><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
      FONTS.map((f) => '<link rel="stylesheet" href="' + f + '">').join('') +
      tokens +
      '<style>' +
      css +
      '</style></head><body class="cl-root"' +
      theme +
      '>' +
      variants.map((v) => blockMarkup(v, skin, root)).join('\n') +
      RUNTIME +
      scripts(variants) +
      resize +
      '</body></html>'
    );
  }

  function snippet(v, skin) {
    const s = skinOf(skin);
    let out = '<!-- ' + v.id + ' · skin "' + s + '": wrap in <div data-theme="' + s + '"> and load assets/tokens.css -->\n' + expand(v.html.trim(), s, '') + '\n';
    if (v.css) out += '\n<style>\n' + expand(v.css.trim(), s, '') + '\n</style>\n';
    if (v.js) out += '\n<script>\n' + v.js.trim() + '\n<\/script>\n';
    return out;
  }

  window.CLRender = { doc, snippet, expand, icon, skinOf, FONTS, SKINS: ['light', 'dark', 'elegant'] };
})();
