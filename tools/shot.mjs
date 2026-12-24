// Render a component to PNG, optionally after driving it.
//
//   node tools/shot.mjs <index.html> <out.png> [--w 1280] [--h 800] [--wait 900]
//        [--do steps.mjs] [--reduce] [--full] [--touch] [--clip x,y,w,h] [--scale 1]
//
// steps.mjs: export default async (page, shot) => { await page.click('...'); await shot('open'); }
// shot('open') writes <out>-open.png, so one run can capture several states.
import { launch } from './browser.mjs';
import { pathToFileURL } from 'node:url';
import { resolve, dirname } from 'node:path';
import { mkdirSync } from 'node:fs';

const args = process.argv.slice(2);
const flags = {};
const rest = [];
const BOOL = new Set(['reduce', 'full', 'touch']);
for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith('--')) {
    const k = args[i].slice(2);
    flags[k] = BOOL.has(k) ? true : args[++i];
  } else rest.push(args[i]);
}
const [file, out] = rest;
if (!file || !out) {
  console.error('Usage: node tools/shot.mjs <index.html> <out.png> [--w --h --wait --do --reduce --full --touch --clip --scale]');
  process.exit(2);
}
mkdirSync(dirname(resolve(out)), { recursive: true });

const browser = await launch();
let failed = false;
try {
  const page = await browser.newPage({
    viewport: { width: +(flags.w || 1280), height: +(flags.h || 800) },
    deviceScaleFactor: +(flags.scale || 1),
    reducedMotion: flags.reduce ? 'reduce' : 'no-preference',
    hasTouch: !!flags.touch,
    acceptDownloads: true,
  });
  page.on('pageerror', (e) => { failed = true; console.log('PAGE ERROR', e.message); });
  page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE ERROR', m.text()); });
  page.on('download', (d) => console.log('DOWNLOAD', d.suggestedFilename()));
  await page.goto(pathToFileURL(resolve(file)).href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(+(flags.wait || 900));
  const clip = flags.clip && (([x, y, width, height]) => ({ x, y, width, height }))(flags.clip.split(',').map(Number));
  const take = async (path) => { await page.screenshot({ path, fullPage: !!flags.full, ...(clip ? { clip } : {}) }); console.log('wrote', path); };
  if (flags.do) {
    const steps = (await import(pathToFileURL(resolve(flags.do)).href)).default;
    await steps(page, (name) => take(out.replace(/\.png$/i, `-${name}.png`)));
  }
  await take(out);
} finally {
  await browser.close();
}
process.exit(failed ? 1 : 0);
