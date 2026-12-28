// node mk.cjs <src...>  Builds index.html, prompt.md and meta.json from a short source file.
const fs = require('fs'), path = require('path');
const ROOT = require('path').join(__dirname, '..', 'components') + '/';
const PH = path.join(__dirname, 'photos');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const REF = '?utm_source=component_library&amp;utm_medium=referral';
const set = (n) => JSON.parse(fs.readFileSync(path.join(PH, n + '.json'), 'utf8').replace(/^\uFEFF/, ''));
const url = (p, w, extra = '') => `https://images.unsplash.com/${p.id}?w=${w}&amp;q=80&amp;auto=format&amp;fit=crop${extra}`;
for (const src of process.argv.slice(2)) {
  const parts = {};
  let cur;
  for (const line of fs.readFileSync(src, 'utf8').split(/\r?\n/)) {
    const h = line.match(/^=== (\w+)$/);
    if (h) { cur = h[1]; parts[cur] = []; } else parts[cur].push(line);
  }
  for (const k in parts) parts[k] = parts[k].join('\n').trim();
  const m = eval('(' + parts.meta + ')');
  const p = m.p, hero = m.dir.startsWith('hero'), cta = m.dir.startsWith('cta'), faq = m.dir.startsWith('faq'), feat = faq || m.dir.startsWith('feature');
  const kind = hero ? 'hero' : cta ? 'call to action' : faq ? 'FAQ' : feat ? 'features' : 'cards';
  const THREE = m.three ? `https://cdn.jsdelivr.net/npm/three@${m.three}/build/three.module.min.js` : '';
  const photo = (s) => s
    // {{img:set:index:width:extra attributes}}
    .replace(/\{\{img:([\w-]+):(\d+):(\d+)(?::([^}]*))?\}\}/g, (_, n, i, w, a) => {
      const x = set(n)[i];
      if (!x) throw new Error(`${src}: no photo ${n} ${i}`);
      const pos = x.focus && x.focus !== '50% 50%' && !/style=/.test(a || '') ? ` style="object-position:${x.focus}"` : '';
      return `<img src="${url(x, w)}" alt="${esc(x.alt)}"${pos}${a ? ' ' + a : ''}>`;
    })
    .replace(/\{\{three\}\}/g, () => THREE)
    // {{arrow:left}}  {{by:set:index}}  {{unsplash}}
    .replace(/\{\{arrow:(\w+)\}\}/g, (_, d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${{ left: 'M19 12H5m6-6-6 6 6 6', right: 'M5 12h14m-6-6 6 6-6 6', up: 'M12 19V5m-6 6 6-6 6 6', down: 'M12 5v14m6-6-6 6-6-6' }[d]}"/></svg>`)
    .replace(/\{\{by:([\w-]+):(\d+)\}\}/g, (_, n, i) => `<a href="https://unsplash.com/@${set(n)[i].user}${REF}">${esc(set(n)[i].by.trim())}</a>`)
    .replace(/\{\{unsplash\}\}/g, `<a href="https://unsplash.com/${REF}">Unsplash</a>`)
    .replace(/\{\{credit:([\w-]+)(?::([\d,]+))?\}\}/g, (_, n, idx) => {
      const all = set(n), used = idx ? idx.split(',').map((i) => all[i]) : all;
      const people = [...new Map(used.map((x) => [x.user, x])).values()].map((x) => `<a href="https://unsplash.com/@${x.user}${REF}">${esc(x.by.trim())}</a>`);
      const list = people.length > 1 ? people.slice(0, -1).join(', ') + ' and ' + people.at(-1) : people[0];
      return `${used.length > 1 ? 'Photos' : 'Photo'} on <a href="https://unsplash.com/${REF}">Unsplash</a> by ${list}.`;
    });
  const end = parts.css.indexOf('\n}') + 2;
  const root = parts.css.slice(0, end), css = parts.css.slice(end).trim();
  const imgs = /images\.unsplash|\{\{img:/.test(parts.html + parts.js);
  const fonts = m.fonts.map((f) => 'family=' + f.replace(/ /g, '+')).join('&amp;');
  const names = m.fonts.map((f) => f.split(':')[0]);
  const retry = imgs ? `
  // Photos that drop on a shaky connection get two more tries.
  const again = (img) => {
    const n = Number(img.dataset.tries || 0);
    if (n > 1) return;
    img.dataset.tries = n + 1;
    setTimeout(() => { img.src = img.src; }, 600 * (n + 1));
  };
  root.addEventListener('error', (e) => { if (e.target.tagName === 'IMG') again(e.target); }, true);
  root.querySelectorAll('img').forEach((img) => { if (img.complete && !img.naturalWidth && img.src) again(img); });
` : '';
  const js = parts.js.replace(/^\{\{kit:(\w+)\}\}$/gm, (_, k) => fs.readFileSync(path.join(__dirname, 'kits', k + '.js'), 'utf8').replaceAll('\r\n', '\n').trim()).split('\n').map((l) => (l ? '  ' + l : l)).join('\n');
  const out = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${m.title} ${kind} for ${esc(m.brand)}</title>
<meta name="description" content="${esc(m.summary)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${imgs ? '<link rel="preconnect" href="https://images.unsplash.com">\n' : ''}<link href="https://fonts.googleapis.com/css2?${fonts}&amp;display=swap" rel="stylesheet">
${THREE ? `<link rel="modulepreload" href="${THREE}" crossorigin>\n` : ''}<style>
/* Hallmark · ${kind} · custom · component scope · signature: ${m.sig} */
/* Hallmark · pre-emit critique: ${m.crit} */
${[...(m.live ? [`waive 26b · ${m.live}`] : []), ...(m.waive || [])].map((w) => `/* Hallmark · ${w} */\n`).join('')}${root}

html, body { margin: 0; overflow-x: clip; }
body { background: var(--${p}-bg); color: var(--${p}-ink); font-family: var(--${p}-font); -webkit-font-smoothing: antialiased; }

.${p} { box-sizing: border-box; min-height: ${m.min || (cta ? 'min(100svh, 860px)' : feat ? 'min(100svh, 900px)' : '100svh')}; background: var(--${p}-bg); color: var(--${p}-ink); font-family: var(--${p}-font); font-size: 1.0625rem; line-height: 1.45; }
.${p} *, .${p} *::before, .${p} *::after { box-sizing: border-box; }
.${p} :where(h1, h2, h3, p, ul, ol, dl, dd, figure, blockquote, fieldset, legend, pre) { margin: 0; padding: 0; border: 0; min-width: 0; }
.${p} :where(h1, h2, h3) { text-wrap: balance; }
.${p} :where(p, li) { text-wrap: pretty; }
.${p} [hidden] { display: none; }
.${p} :focus-visible { outline: 3px solid var(--${p}-focus); outline-offset: 3px; }${feat ? `
.${p} :is(button, summary):active { translate: 0 1px; }
.${p} button:disabled { cursor: default; translate: none; }` : ''}${m.touch ? `
.${p} ::selection { background: var(--${p}-ink); color: var(--${p}-bg); }
.${p} :is(button, a) { transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1), background-color 160ms ease, color 160ms ease; }
.${p} button:active { transform: scale(0.97); }
@media (prefers-reduced-motion: reduce) { .${p} :is(button, a) { transition: none; } }` : ''}

${css}
</style>
</head>
<body>
<main>
${photo(parts.html).split('\n').map((l) => (l ? '  ' + l : l)).join('\n')}
</main>
<script>
(() => {
  const root = document.querySelector('.${p}');
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  root.dataset.js = '';

${photo(js)}
${retry}})();
</script>
</body>
</html>
`;
  const dir = ROOT + m.dir + '/';
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dir + 'index.html', out);
  const slug = path.basename(m.dir);
  const deps = names.map((f) => `Google Fonts: ${f}`).concat(imgs ? ['Unsplash photos'] : [], m.three ? ['three.js ' + m.three] : []);
  fs.writeFileSync(dir + 'meta.json', JSON.stringify({ number: Number(slug.slice(0, 2)), slug, title: m.title, brand: m.brand, style: m.style, difficulty: m.diff, summary: m.summary, interaction: m.interaction, dependencies: deps, genre: m.genre }, null, 2) + '\n');
  const d = m.doc;
  const depText = `Plain HTML, CSS and JavaScript in one file. ${names.join(' and ')} ${names.length > 1 ? 'come' : 'comes'} from Google Fonts${imgs ? ', and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page' : ''}. ${m.three ? `three.js ${m.three} is imported from jsDelivr by the script; in a project with a bundler, install the \`three\` package and import it from there. If it cannot load, the page stays complete without the 3D scene. No other library and no build step.` : 'No libraries or build step.'}`;
  const integ = `Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the \`${p}\` class prefix so styles cannot leak. ${imgs ? 'Replace the sample photos, names and links with real ones, through the project\'s image component if it has one, and check the crop of each new photo.' : `Replace the sample text and data with real content${feat ? '.' : ', and connect the main button to the real flow.'}`} In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.`;
  const md = `# ${m.title}\n\n${d.what}\n\n## Composition\n\n${d.comp}\n\n## Art direction\n\n${d.art}\n\n## Interaction\n\n${d.inter}\n\n## Accessibility and fallbacks\n\n${d.acc}\n\n## Content\n\n${d.content}\n\n## Dependencies\n\n${depText}\n\n## Integrating into an existing codebase\n\n${integ}\n\n## Acceptance checks\n\n${d.accept.map((x) => '- ' + x).join('\n')}\n`;
  fs.writeFileSync(dir + 'prompt.md', md);
  // Syntax check of the script
  try { new Function(out.match(/<script>([\s\S]*)<\/script>/)[1]); } catch (e) { console.log('SYNTAX', slug, e.message); }
  const words = md.split(/\s+/).length, sw = m.summary.split(' ').length;
  console.log(slug, out.split('\n').length, 'lines, prompt', words, sw > 20 ? `SUMMARY ${sw} WORDS` : '');
}
