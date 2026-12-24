// node build-navpages.cjs [number prefixes]  Replaces the sample page in each navbar. Safe to run again.
const fs = require('fs'), path = require('path');
const pages = require('./navpages.cjs');
const R = require('path').join(__dirname, '..', 'components', 'navbars') + '/';
const PH = path.join(__dirname, 'photos');
const REF = '?utm_source=component_library&amp;utm_medium=referral';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const set = (n) => JSON.parse(fs.readFileSync(path.join(PH, n + '.json'), 'utf8').replace(/^\uFEFF/, ''));

// Drop every rule whose selectors all start with .demo-, also inside @media.
function clean(css) {
  let out = '', i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) { out += css.slice(i); break; }
    let depth = 1, j = open + 1;
    while (depth) { const c = css[j++]; if (c === '{') depth++; else if (c === '}') depth--; }
    const head = css.slice(i, open), sel = head.replace(/\/\*[\s\S]*?\*\//g, '').trim();
    const body = css.slice(open + 1, j - 1);
    if (sel.startsWith('@media')) {
      const inner = clean(body);
      if (inner.trim()) out += head + '{' + inner + '}';
    } else if (sel.split(',').every((s) => /^\.demo-/.test(s.trim()))) {
      out += head.replace(/\/\*[^*]*[Dd]emo[^*]*\*\//g, '').replace(sel, '').replace(/[ \t]+$/, '');
    } else out += head + '{' + body + '}';
    i = j;
  }
  return out.replace(/\n{3,}/g, '\n\n');
}

for (const slug of Object.keys(pages)) {
  if (process.argv.length > 2 && !process.argv.slice(2).includes(slug.slice(0, 2))) continue;
  const p = pages[slug], f = R + slug + '/index.html';
  let t = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
  // Out with the old page
  t = t.replace(/\n*\/\* sample page: start[\s\S]*?sample page: end \*\/\n*/, '\n');
  t = t.replace(/<style>([\s\S]*?)<\/style>/g, (m, css) => (css.includes(':root') ? '<style>' + clean(css).trimEnd() + '\n</style>' : m));
  const used = new Map();
  const photo = (s) => s.replace(/\{\{img:([\w-]+):(\d+):(\d+)(?::([^}]*))?\}\}/g, (_, n, i, w, a) => {
    const x = set(n)[i];
    if (!x) throw new Error(`${slug}: no photo ${n} ${i}`);
    used.set(x.user, x.by.trim());
    const pos = x.focus && x.focus !== '50% 50%' ? ` style="object-position: ${x.focus}"` : '';
    return `<img src="https://images.unsplash.com/${x.id}?w=${w}&amp;q=80&amp;auto=format&amp;fit=crop" alt="${esc(x.alt)}"${pos}${a ? ' ' + a : ''}>`;
  });
  const body = photo(p.html);
  const people = [...used].map(([u, by]) => `<a href="https://unsplash.com/@${u}${REF}">${esc(by)}</a>`);
  const list = people.length > 1 ? people.slice(0, -1).join(', ') + ' and ' + people.at(-1) : people[0];
  const credit = [p.note, people.length ? `Photos on <a href="https://unsplash.com/${REF}">Unsplash</a> by ${list}.` : ''].filter(Boolean).join(' ');
  const foot = credit ? `\n  <p class="demo-credit">${credit}</p>` : '';
  const main = `<!-- sample page: start. Everything up to "sample page: end" stands in for your own page; delete it, and the matching block in the CSS. -->
<main class="demo-page" id="main" tabindex="-1">${body}${foot}${p.after || ''}
</main>
<!-- sample page: end -->`;
  t = t.replace(/(?:<!--(?:(?!-->)[\s\S])*-->\s*)?<main class="demo-page"[\s\S]*?<\/main>(?:\s*<!-- sample page: end -->)?/, () => main);
  const box = p.raw ? '' : `
.demo-page { max-width: ${p.max}; margin-inline: auto; padding: ${p.pad}; }`;
  const wide = p.raw ? '' : `
@media (min-width: 768px) { .demo-page { padding: ${p.wide};${p.left ? ` width: auto; margin-left: ${p.left};` : ''} } }${p.xl ? `
@media (min-width: 1024px) { .demo-page { padding: ${p.xl}; } }` : ''}`;
  const css = `
/* sample page: start. It stands in for your own page; delete up to "sample page: end". */
.demo-page { width: 100%; box-sizing: border-box; }
.demo-page *, .demo-page *::after { box-sizing: border-box; }
.demo-page:focus { outline: none; }
.demo-page :where(h1, h2, p, ul, figure, table) { margin: 0; padding: 0; list-style: none; min-width: 0; }
.demo-page :where(h1, h2) { overflow-wrap: break-word; text-wrap: balance; }
.demo-page :where(img) { display: block; width: 100%; object-fit: cover; }
.demo-page :where(a) { color: inherit; text-underline-offset: 4px; }
.demo-page :where(a, button, [tabindex="0"]):focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }${box}${wide}
${p.css.trim()}
.demo-credit { margin-top: 48px; font-size: 0.9375rem; line-height: 1.6; }
/* sample page: end */
</style>`;
  // Goes at the end of the main stylesheet (the one that holds :root)
  const at = t.indexOf('</style>', t.indexOf(':root'));
  t = t.slice(0, at).trimEnd() + '\n' + css + t.slice(at + 8);
  if (people.length && !t.includes('href="https://images.unsplash.com"')) t = t.replace('<link href="https://fonts.googleapis.com/css2', '<link rel="preconnect" href="https://images.unsplash.com">\n<link href="https://fonts.googleapis.com/css2').replace(/(<link rel="stylesheet" href="https:\/\/fonts\.googleapis)/, (m) => (t.includes('images.unsplash.com">') ? m : '<link rel="preconnect" href="https://images.unsplash.com">\n' + m));
  fs.writeFileSync(f, t);
  const left = t.split('\n').filter((l) => /demo-(block|article|rest)/.test(l) && !p.css.includes(l.trim().split(/[ {]/)[0])).length;
  console.log(slug, people.length, 'photographers', left ? `LEFTOVERS ${left}` : '', (t.match(/<main/g) || []).length === 1 ? '' : 'MAIN COUNT');
}
