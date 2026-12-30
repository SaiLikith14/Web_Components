// Brings README.md up to date with the library: the counts, the category pictures and the list of sections.
// Run after build.mjs: node tools/readme.mjs            Add --cover to take docs/cover.jpg again as well.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const LIVE = 'https://sailikith14.github.io/Web_Components/';
// The section whose picture stands for its category, and one line about the category.
const FACES = {
  'react': ['window-seat', 'Scroll-driven sections in React and TypeScript, two files each'],
  'illustrated-heroes': ['forest', 'A dark forest, mini golf, a watch, a hotel lift, made with ChatGPT'],
  'navbars': ['18-shrink-on-scroll', 'Mega menus, docks, command palettes, a pixel menu'],
  'hero-sections': ['58-same-seat-four-seasons', 'A tree through its year, a city at night, neon to bend, a sea for every hour'],
  'cards': ['26-never-spill', 'A page that curls, a wheel of drinks, photos that drip and roll'],
  'feature-sections': ['04-photo-hotspots', 'Magnifiers, mixers and sliders you can try'],
  'pricing-sections': ['05-swing-tags', 'Sliders, receipts, seat steppers, a token machine'],
  'testimonials': ['03-sticky-wall', 'Voice notes, sticky notes, postcards, a map'],
  'cta-sections': ['05-free-samples', 'Sign here, scratch here, slide to start'],
  'footers': ['15-keyboard-keys', 'A departures board, a playable piano, a fold-out map'],
};

globalThis.window = {};
await import(pathToFileURL(join(root, 'library.js')).href);
const { categories } = window.LIBRARY;
const total = categories.reduce((n, c) => n + c.items.length, 0);

const react = categories.find((c) => c.id === 'react')?.items.length ?? 0;
// Links to the files of one section. The path of a React preview ends in ?c=<category>/<name>, which is also its folder.
const files = (i) => {
  if (i.path.startsWith('components/')) return `[code](${i.path}), [prompt](components/${i.id}/prompt.md)`;
  const folder = i.path.startsWith('react-live/') && 'react/components/' + i.path.split('?c=')[1];
  return folder ? `[code](${folder}), [prompt](${folder}/prompt.md)` : `[code](${i.path}), [prompt](${LIVE}#${i.id})`;
};

const cell = (c) => {
  const [slug, line] = FACES[c.id] ?? [c.items[0].id.split('/')[1], ''];
  const pic = c.items.find((i) => i.id === c.id + '/' + slug).thumb;
  if (!existsSync(join(root, pic))) throw new Error(`no picture: ${pic}`);
  return `<td width="50%" valign="top"><a href="${LIVE}#${c.id}"><img src="${pic}" alt="${c.title}: ${c.items.find((i) => i.id === c.id + '/' + slug).title}"></a><br><b><a href="${LIVE}#${c.id}">${c.title}</a></b> (${c.items.length})<br>${line}</td>`;
};
const rows = [];
for (let i = 0; i < categories.length; i += 2) rows.push(`<tr>\n${categories.slice(i, i + 2).map(cell).join('\n')}\n</tr>`);

const list = categories.map((c) => `<details>
<summary><b>${c.title}</b> (${c.items.length})</summary>

| Section | What it is | Files |
| --- | --- | --- |
${c.items.map((i) => `| [${i.title}](${LIVE}#${i.id}) | ${i.summary.replaceAll('|', '\\|')} | ${files(i)} |`).join('\n')}

</details>`).join('\n\n');

const parts = { total: `${total}`, cats: `${categories.length}`, react: `${react}`, html: `${total - react}`, wall: `\n<table>\n${rows.join('\n')}\n</table>\n`, list: `\n${list}\n` };
let text = readFileSync(join(root, 'README.md'), 'utf8');
for (const [name, value] of Object.entries(parts)) {
  const find = new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`, 'g');
  if (!find.test(text)) throw new Error(`README.md has no ${name} marker`);
  text = text.replace(find, (_, a, b) => a + value + b);
}
writeFileSync(join(root, 'README.md'), text);
console.log(`README.md: ${total} sections in ${categories.length} categories`);

if (process.argv.includes('--cover')) {
  const { launch } = await import('./browser.mjs');
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 2 });
  await page.goto(pathToFileURL(join(root, 'docs', 'cover.html')).href, { waitUntil: 'networkidle' });
  await page.evaluate((n) => { document.querySelector('[data-count]').textContent = n; return document.fonts.ready; }, total);
  await page.screenshot({ path: join(root, 'docs', 'cover.jpg'), type: 'jpeg', quality: 88 });
  await browser.close();
  console.log('docs/cover.jpg taken');
}
