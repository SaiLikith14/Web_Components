// Opens one React component at six widths: pictures, console errors, sideways overflow, small press targets.
//   GPU=1 node tests/check.mjs hero-sections/liquid-chrome [out folder]      (npm run dev must be running)
// PREVIEW=1 also writes the component's preview.webp. ONLY=1440,390 checks just those widths.
import { mkdirSync, writeFileSync } from 'node:fs';
import { launch } from '../../tools/browser.mjs';
const [id, out = 'shots'] = process.argv.slice(2), slug = id.split('/').pop();
mkdirSync(out, { recursive: true });
const b = await launch(); let bad = 0;
const note = (...a) => { bad++; console.log('CHECK', ...a); };
for (const [w, h] of [[320, 640], [390, 844], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]].filter(([w]) => !process.env.ONLY || process.env.ONLY.split(',').includes(String(w)))) {
  const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 800 });
  p.on('pageerror', (e) => note(w, e.message)); p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) note(w, m.text().slice(0, 300)); });
  await p.goto(`http://127.0.0.1:5280/?c=${id}`); await p.waitForSelector('#root > :not(style)'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(Number(process.env.WAIT) || 1200);
  const r = await p.evaluate(() => ({
    over: document.scrollingElement.scrollWidth - innerWidth,
    small: [...document.querySelectorAll('a, button, input, select')].filter((e) => { const x = (e.closest('label') || e).getBoundingClientRect(); return x.width && x.height < 44; }).map((e) => e.textContent || e.name),
    out: [...document.querySelectorAll('h1, h2, p, a, button, label')].filter((e) => { const x = e.getBoundingClientRect(); return x.width && (x.left < -1 || x.right > innerWidth + 1); }).map((e) => e.textContent.slice(0, 30)),
  }));
  if (r.over > 0) note(w, 'sideways overflow', r.over); if (r.small.length) note(w, 'small targets', r.small); if (r.out.length) note(w, 'outside the window', r.out);
  await p.screenshot({ path: `${out}/${slug}-${w}.png` });
  if (w === 1440 && process.env.PREVIEW) { const c = await p.context().newCDPSession(p), { data } = await c.send('Page.captureScreenshot', { format: 'webp', quality: 84 }); writeFileSync(`components/${id}/preview.webp`, Buffer.from(data, 'base64')); } await p.close();
}
await b.close(); console.log(bad ? `${bad} to look at` : 'clean at six widths');
