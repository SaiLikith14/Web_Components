// Would it survive someone else's words? Puts new plain text in the heading, the way a real user would, and measures.
//
//   node tools/words.mjs <category | component folder> [more] [--sheet file.jpg] [--heading h2] [--keep]
//
// Each component is opened with a normal and a long headline on a laptop and a phone. Reports words that leave the
// screen, sit on a control or on other text, shrink below 26px, or push the main button out of view.
// --sheet saves the pictures: canvas headlines must be judged by eye. --keep also shows the original words first.
import { launch } from './browser.mjs';
import { pathToFileURL } from 'node:url';
import { resolve, join, basename } from 'node:path';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const args = process.argv.slice(2), take = (f) => { const i = args.indexOf(f); return i < 0 ? null : args.splice(i, 2)[1]; };
const sheet = take('--sheet'), tag = take('--heading') || 'h1', keep = args.includes('--keep');
const folders = args.filter((a) => !a.startsWith('--')).flatMap((t) => { const p = existsSync(t) ? t : join('components', t); return existsSync(join(p, 'index.html')) ? [p] : readdirSync(p).map((d) => join(p, d)).filter((d) => existsSync(join(d, 'index.html'))); });
const WORDS = [...(keep ? [null] : []), 'Fresh bread every morning', 'Crème brûlée, made to order every day'], SIZES = [[1280, 800], [390, 844]];
const browser = await launch(), context = await browser.newContext();
const jobs = folders.flatMap((folder) => WORDS.flatMap((words) => SIZES.map(([width, height]) => ({ folder, words, width, height, bad: [] })))), queue = [...jobs];
async function run(job) {
  const { folder, words, width, height, bad } = job, page = await context.newPage(), url = pathToFileURL(resolve(folder, 'index.html')).href;
  await page.setViewportSize({ width, height });
  page.on('pageerror', (e) => bad.push(`script error: ${e.message}`));
  if (words) await page.route(url, (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body: readFileSync(join(folder, 'index.html'), 'utf8').replace(new RegExp(`<${tag}([^>]*)>[\\s\\S]*?</${tag}>`), (_, a) => `<${tag}${a.replace(/ aria-label="[^"]*"/, '')}>${words}</${tag}>`) }));
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every((i) => i.loading === 'lazy' || i.complete), null, { timeout: 6000 }).catch(() => {});
  await page.waitForTimeout(2600);
  bad.push(...(await page.evaluate(({ tag, words, width, height }) => {
    const out = [], h = document.querySelector(tag); if (!h) return [`no ${tag}`];
    const range = document.createRange(), boxes = [], walk = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) if (n.data.trim()) { range.selectNodeContents(n); boxes.push(...range.getClientRects()); }
    if (words && h.textContent.replace(/\s+/g, ' ').trim() !== words) out.push(`the words became "${h.textContent.replace(/\s+/g, ' ').trim()}"`);
    if (!boxes.length) return [...out, 'no visible words'];
    const L = Math.min(...boxes.map((b) => b.left)), R = Math.max(...boxes.map((b) => b.right)), T = Math.min(...boxes.map((b) => b.top)), B = Math.max(...boxes.map((b) => b.bottom)), px = parseFloat(getComputedStyle(h).fontSize);
    if (L < 4 || R > width - 4) out.push(`words run ${Math.round(L)} to ${Math.round(R)} of ${width}`);
    const trim = boxes[0].height * 0.16;
    if (tag === 'h1' && (T + trim < 0 || B - trim > height)) out.push(`words run ${Math.round(T)} to ${Math.round(B)} of ${height} high`);
    if (px < 26) out.push(`words shrink to ${Math.round(px)}px`);
    const main = document.querySelector('[data-primary]'), m = main?.getBoundingClientRect();
    if (tag === 'h1' && width === 1280 && m && (m.bottom > height + 1 || m.right > width + 1)) out.push('main button out of view');
    for (const el of h.closest('section, header, main').querySelectorAll('button, input, a, p, label, output')) {
      if (h.contains(el) || el.contains(h) || el.closest('svg') || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
      // Letters rarely fill their line box, so a small overlap of boxes is not a clash
      const hit = boxes.find((b) => Math.min(b.right, r.right) - Math.max(b.left, r.left) > 6 && Math.min(b.bottom - b.height * 0.2, r.bottom) - Math.max(b.top + b.height * 0.2, r.top) > 6);
      if (hit) { out.push(`words touch ${el.tagName.toLowerCase()} "${(el.textContent || el.name || '').trim().replace(/\s+/g, ' ').slice(0, 30)}"`); break; }
    }
    return out;
  }, { tag, words, width, height })));
  if (sheet) job.shot = (await page.screenshot({ type: 'jpeg', quality: 80 })).toString('base64');
  await page.close();
}
await Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) await run(queue.shift()); }));
let clean = 0;
for (const folder of folders) {
  const mine = jobs.filter((j) => j.folder === folder), notes = mine.flatMap((j) => j.bad.map((b) => `${j.width} "${(j.words || 'own words').slice(0, 11)}": ${b}`));
  if (!notes.length) clean++;
  console.log(`${notes.length ? 'CHECK' : 'ok   '} ${basename(folder)}${notes.map((n) => '\n        ' + n).join('')}`);
}
console.log(`${clean} of ${folders.length} clean`);
if (sheet) {
  const page = await context.newPage(), per = WORDS.length; await page.setViewportSize({ width: per * 620 + 20, height: 900 });
  await page.setContent(`<style>body{margin:10px;font:600 15px system-ui;display:grid;gap:10px}div{display:grid;grid-template-columns:repeat(${per},440px 160px);gap:8px;align-items:start}p{grid-column:1/-1;margin:0}img{width:100%;display:block}</style>${folders.map((f) => `<div><p>${basename(f)}</p>${jobs.filter((j) => j.folder === f).map((j) => `<img src="data:image/jpeg;base64,${j.shot}">`).join('')}</div>`).join('')}`);
  await page.screenshot({ path: sheet, type: 'jpeg', quality: 82, fullPage: true });
}
await browser.close();
process.exit(clean === folders.length ? 0 : 1);
