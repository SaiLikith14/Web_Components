// One picture, or several while something is done to the component. (npm run dev must be running)
//   GPU=1 node tests/shot.mjs <id> <out.png> [width] [height] [seconds] ["async (p, shot, w) => {...}"]
import { launch } from '../../tools/browser.mjs';
const [id, out, w = 1440, h = 900, s = 1.2, run] = process.argv.slice(2), b = await launch();
const p = await b.newPage({ viewport: { width: +w, height: +h }, hasTouch: +w < 800, reducedMotion: process.env.CALM ? 'reduce' : 'no-preference' });
p.on('pageerror', (e) => console.log('ERROR', e.message)); p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.log('CONSOLE', m.text().slice(0, 400)); });
await p.goto(id.startsWith('http') ? id : `http://127.0.0.1:5280/?c=${id}${process.env.CALM ? "&motion=system" : ""}`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(s * 1000);
const shot = (n) => p.screenshot({ path: out.replace('.png', n ? `-${n}.png` : '.png') });
if (run) await (0, eval)(run)(p, shot, (n) => p.waitForTimeout(n)); else await shot('');
await b.close();
