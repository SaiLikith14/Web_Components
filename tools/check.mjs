// Layout and error sweep for components.
//
//   node tools/check.mjs <category | component folder> [more folders] [--hero | --cta | --feature]
//
// Every component is loaded at 7 widths. Reports script errors, sideways overflow,
// a missing [data-js] flag, clipped, wrapped or covered buttons and touch targets under 44px on phones.
// --hero also checks that h1 and [data-primary] are fully visible without scrolling at
// 1280x800 and 1440x900, and that the desktop hero does not scroll. --cta does the same with h2.
// --feature checks h2 and covered buttons only: a feature section may be taller than the screen.
import { launch } from './browser.mjs';
import { pathToFileURL } from 'node:url';
import { resolve, join, basename } from 'node:path';
import { existsSync, readdirSync } from 'node:fs';

const args = process.argv.slice(2);
const hero = args.includes('--hero') ? 'h1' : args.includes('--cta') || args.includes('--feature') ? 'h2' : '', feature = args.includes('--feature');
const targets = args.filter((a) => !a.startsWith('--'));
const folders = targets.flatMap((t) => {
  const p = existsSync(t) ? t : join('components', t);
  if (existsSync(join(p, 'index.html'))) return [p];
  return readdirSync(p).map((d) => join(p, d)).filter((d) => existsSync(join(d, 'index.html')));
});
if (!folders.length) { console.error('Nothing to check.'); process.exit(2); }

const SIZES = [[320, 640], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080]];
const browser = await launch();
// One context, so fonts are downloaded once and cached for every page after that.
const context = await browser.newContext();
let bad = 0;
// Four pages at a time: quick, without starving the animations being measured.
const jobs = folders.flatMap((folder) => SIZES.map(([width, height]) => ({ folder, width, height, problems: [] })));
const queue = [...jobs];
async function run({ folder, width, height, problems }) {
    const page = await context.newPage();
    await page.setViewportSize({ width, height });
    page.on('pageerror', (e) => problems.push(`${width}: script error: ${e.message}`));
    await page.goto(pathToFileURL(resolve(folder, 'index.html')).href, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => document.fonts.ready);
    // Photos get up to 6 seconds: a slow connection should not hold up every measurement.
    await page.waitForFunction(() => [...document.images].every((i) => i.loading === 'lazy' || i.complete), null, { timeout: 6000 }).catch(() => {});
    await page.waitForTimeout(500);
    const found = await page.evaluate(({ hero, feature, width, height }) => {
      const out = [];
      const de = document.documentElement;
      if (de.scrollWidth > width) out.push(`overflow ${de.scrollWidth}px`);
      if (!document.querySelector('[data-js]')) out.push('no [data-js]');
      const seen = (el) => {
        // checkVisibility also looks at ancestors, so items in a closed menu are skipped.
        const r = el.getBoundingClientRect();
        return r.width > 1 && r.height > 1 && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
      };
      const name = (el) => (el.getAttribute('aria-label') || el.textContent || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 30);
      for (const el of document.querySelectorAll('button, a[href]')) {
        if (!seen(el) || el.closest('svg')) continue;
        const r = el.getBoundingClientRect();
        // Measure the visible words, not the box: decorations may stick out, text may not.
        const words = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let spill = false;
        for (let n; !spill && (n = words.nextNode());) {
          if (!n.data.trim() || !seen(n.parentElement)) continue;
          const range = document.createRange();
          range.selectNodeContents(n);
          const t = range.getBoundingClientRect();
          spill = getComputedStyle(n.parentElement).position !== 'absolute' && (t.left < r.left - 2 || t.right > r.right + 2);
        }
        // The middle of a button must belong to the button, or presses land on whatever covers it.
        const x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2;
        const top = !hero || x < 0 || y < 0 || x > width || y > height ? null : document.elementFromPoint(x, y);
        if (top && !el.contains(top) && !top.contains(el)) out.push(`covered "${name(el)}" by ${top.className || top.tagName}`);
        if (spill && getComputedStyle(el).display !== 'inline') out.push(`clipped "${name(el)}"`);
        // Seat maps and other sets of 40 or more buttons cannot reach 44px on a phone; WCAG 2.5.8 asks for 24px.
        const set = el.closest('[role="group"]'), least = set && set.querySelectorAll('button').length >= 40 ? 23.9 : 43.5;
        if (width <= 390 && el.tagName === 'BUTTON' && (r.height < least || r.width < least)) out.push(`small target "${name(el)}" ${Math.round(r.width)}x${Math.round(r.height)}`);
      }
      if (hero && ((width === 1280 && height === 800) || (width === 1440 && height === 900))) {
        const inView = (r) => r.top >= -1 && r.left >= -1 && r.bottom <= height + 1 && r.right <= width + 1;
        const h1 = document.querySelector(hero), cta = document.querySelector('[data-primary]');
        if (!h1) out.push(`no ${hero}`); else if (!inView(h1.getBoundingClientRect())) out.push(`${hero} not fully in view`);
        if (feature) return out;
        if (!cta) out.push('no [data-primary]'); else if (!inView(cta.getBoundingClientRect())) out.push('primary action not fully in view');
        // A section that pins a stage while it scrolls is tall on purpose.
        const pinned = [...document.querySelectorAll('section > *')].some((x) => getComputedStyle(x).position === 'sticky');
        if (de.scrollHeight > height && !pinned) out.push(`desktop section scrolls (${de.scrollHeight}px tall)`);
      }
      return out;
    }, { hero, feature, width, height });
    problems.push(...found.map((f) => `${width}: ${f}`));
    await page.close();
}
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await run(queue.shift()); }));
for (const folder of folders) {
  const problems = jobs.filter((j) => j.folder === folder).flatMap((j) => j.problems);
  if (problems.length) bad++;
  console.log(`${problems.length ? 'CHECK' : 'ok   '} ${basename(folder)}${problems.map((p) => '\n        ' + p).join('')}`);
}
await browser.close();
console.log(`${folders.length - bad} of ${folders.length} clean`);
process.exit(bad ? 1 : 0);
