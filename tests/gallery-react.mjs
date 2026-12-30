// The React sections in the gallery: row, live preview, both copy buttons, prompt, and that an HTML section still works.
//   GPU=1 node tests/gallery-react.mjs [address] [folder for pictures]     PART=1/2 checks the first half of the sections, PART=2/2 the second
import { readFileSync, readdirSync } from 'node:fs';
import { launch } from '../tools/browser.mjs';
const [at = 'http://127.0.0.1:5173/', out = 'local'] = process.argv.slice(2), b = await launch(); let bad = 0; const ok = (yes, what) => { if (!yes) bad++; console.log(yes ? 'ok   ' : 'WRONG', what); };
setTimeout(() => { console.log('WRONG took too long'); process.exit(1); }, 85000);
const c = await b.newContext({ viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] }), p = await c.newPage(), errors = [];
p.on('pageerror', (e) => errors.push(e.message)); const clip = () => p.evaluate(() => navigator.clipboard.readText());
await p.goto(at); await p.waitForTimeout(4500); await p.screenshot({ path: `${out}/gallery-home.png` });
const items = await p.evaluate(() => LIBRARY.categories.find((x) => x.id === 'react').items);
await p.goto(at + '#react'); await p.waitForTimeout(900); await p.screenshot({ path: `${out}/gallery-react.png`, fullPage: true });
ok(await p.locator('.grid .tile').count() === items.length, `${items.length} React sections in the list`);
const [part, of] = (process.env.PART || '1/1').split('/').map(Number), size = Math.ceil(items.length / of);
for (const i of items.slice((part - 1) * size, part * size)) {
  await p.evaluate((h) => { location.hash = h; }, i.id); await p.waitForFunction((t) => document.querySelector('#title').textContent === t && document.querySelector('#code').textContent.length > 500, i.title);
  const folder = 'react/components/' + i.path.split('c=')[1], names = readdirSync(folder), tsx = names.find((n) => n.endsWith('.tsx') && n !== 'demo.tsx'), css = names.find((n) => n.endsWith('.css') && n !== 'demo.css'), same = (a, f) => a.replace(/\r/g, '') === readFileSync(`${folder}/${f}`, 'utf8').replace(/\r/g, '');
  await p.click('#copy-code'); await p.waitForTimeout(120); const one = same(await clip(), tsx); let two = await p.locator('#copy-css').isHidden(); if (css) { await p.click('#copy-css'); await p.waitForTimeout(120); two = same(await clip(), css); } await p.click('#copy-prompt'); await p.waitForTimeout(120); const three = same(await clip(), 'prompt.md');
  const f = p.frames().find((x) => x.url().includes(i.path.split('c=')[1])); let live = false; try { await f.waitForSelector('#root section, #root nav, #root header, #root canvas, #root > :not(style)', { timeout: 9000 }); live = true; } catch { /* reported below */ }
  ok(one && two && three && live, `${i.title}: .tsx ${one}, .css ${two}, prompt ${three}, live ${live}`);
}
await p.evaluate(() => { location.hash = 'react/window-seat'; }); await p.waitForTimeout(6000); await p.screenshot({ path: `${out}/gallery-one.png` });
const html = await p.evaluate(() => LIBRARY.categories.find((x) => x.id === 'navbars').items[0].id); await p.evaluate((h) => { location.hash = h; }, html); await p.waitForTimeout(900); await p.click('#copy-code'); await p.waitForTimeout(150);
ok((await clip()).trim().toLowerCase().startsWith('<!doctype') && await p.locator('#copy-css').isHidden(), 'an HTML section still copies as one page');
await p.setViewportSize({ width: 390, height: 844 }); await p.evaluate(() => { location.hash = 'react/long-zoom'; }); await p.waitForTimeout(2500); await p.screenshot({ path: `${out}/gallery-phone.png` });
ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no sideways overflow on a phone'); ok(!errors.length, `no page errors ${errors.slice(0, 3)}`);
await b.close(); console.log(bad ? `${bad} wrong` : 'gallery fine'); process.exit(bad ? 1 : 0);
