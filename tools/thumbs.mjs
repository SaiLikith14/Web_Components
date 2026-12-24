// Takes the preview picture of each component for the viewer's front page.
// Run: node tools/thumbs.mjs <category | category/slug> ...   Only changed ones are redone; add --all to redo every one.
import { launch } from './browser.mjs';
import { readdirSync, readFileSync, statSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), all = args.includes('--all');
const names = args.filter((a) => !a.startsWith('--'));
const cats = readdirSync(join(root, 'components'));
// The first and the eighth section on the front page are double size, and get a second, taller picture.
const featured = JSON.parse(readFileSync(join(root, 'featured.json'), 'utf8')), big = [featured[0], featured[7]];
const todo = (names.length ? names : cats)
  .flatMap((n) => (n.includes('/') ? [n] : readdirSync(join(root, 'components', n)).map((s) => `${n}/${s}`)))
  .filter((id) => {
    const src = join(root, 'components', id, 'index.html'), out = join(root, 'thumbs', id + '.webp');
    return existsSync(src) && (all || !existsSync(out) || (big.includes(id) && !existsSync(out.replace('.webp', '-big.webp'))) || statSync(out).mtimeMs < statSync(src).mtimeMs);
  });

const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
async function shoot(id) {
  const page = await ctx.newPage();
  await page.goto(pathToFileURL(join(root, 'components', id, 'index.html')).href);
  await page.evaluate(() => document.fonts.ready);
  if (id.startsWith('footers/')) await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForFunction(() => [...document.images].every((i) => i.loading === 'lazy' || i.complete), null, { timeout: 12000 }).catch(() => console.log(id, 'photos were slow'));
  await page.waitForTimeout(2500);
  const missing = await page.evaluate(() => [...document.images].filter((i) => { const r = i.getBoundingClientRect(); return r.width && r.top < innerHeight && r.bottom > 0 && !i.naturalWidth; }).length);
  if (missing) console.log(id, missing, 'photos missing');
  const y = await page.evaluate(() => scrollY);
  const cdp = await ctx.newCDPSession(page);
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'webp', quality: 82, clip: { x: 0, y, width: 1440, height: 900, scale: 0.75 }, captureBeyondViewport: false });
  const out = join(root, 'thumbs', id + '.webp');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, Buffer.from(data, 'base64'));
  if (big.includes(id)) {
    await page.setViewportSize({ width: 1440, height: 1024 });
    await page.waitForTimeout(1500);
    const tall = await cdp.send('Page.captureScreenshot', { format: 'webp', quality: 82, clip: { x: 0, y: 0, width: 1440, height: 1024, scale: 1 }, captureBeyondViewport: false });
    writeFileSync(out.replace('.webp', '-big.webp'), Buffer.from(tall.data, 'base64'));
  }
  await page.close();
}
// Three pages at a time
const queue = [...todo];
await Promise.all([0, 1, 2].map(async () => { while (queue.length) await shoot(queue.shift()); }));
await browser.close();
console.log(`${todo.length} pictures taken`);
