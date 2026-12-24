// Checks that the shared themes in themes.js are safe on every section.
//
//   node tools/themes-check.mjs [category | category/slug ...]            colours only, takes a second
//   node tools/themes-check.mjs [category | category/slug ...] --layout   also loads each themed section at 390 and 1280
//
// Colours: any two tokens that were readable together (4.5:1) must still be readable in every theme.
// Layout: no sideways scrolling and no button text spilling out that was not there in the original.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
await import('../themes.js');
const { THEMES, apply } = globalThis.SectionThemes;

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'components');
const args = process.argv.slice(2), names = args.filter((a) => !a.startsWith('--'));
const ids = (names.length ? names : readdirSync(root))
  .flatMap((n) => (n.includes('/') ? [n] : readdirSync(join(root, n)).map((s) => `${n}/${s}`)))
  .filter((id) => existsSync(join(root, id, 'index.html')));

// Relative luminance of an oklch token
const COLOUR = /(--[\w-]+)\s*:\s*oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*\)\s*;?/g;
function light(l, c, h) {
  const a = c * Math.cos((h * Math.PI) / 180), b = c * Math.sin((h * Math.PI) / 180);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3, M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3, S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clip = (v) => Math.min(1, Math.max(0, v));
  return 0.2126 * clip(4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S) + 0.7152 * clip(-1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S) + 0.0722 * clip(-0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S);
}
const tokens = (code) => {
  const out = new Map();
  for (const r of code.matchAll(/:root[^{]*\{([^}]*)\}/g)) for (const m of r[1].matchAll(COLOUR)) out.set(m[1], light(m[3] ? m[2] / 100 : Number(m[2]), Number(m[4]), Number(m[5])));
  return out;
};
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

let bad = 0;
const sources = new Map(ids.map((id) => [id, readFileSync(join(root, id, 'index.html'), 'utf8')]));
for (const [id, code] of sources) {
  const before = tokens(code), list = [...before.keys()];
  for (const key of Object.keys(THEMES)) {
    const after = tokens(apply(code, key).code);
    const lost = [];
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const was = ratio(before.get(list[i]), before.get(list[j])), now = ratio(after.get(list[i]), after.get(list[j]));
      if (was >= 4.5 && now < 4.4) lost.push(`${list[i]} on ${list[j]} ${was.toFixed(1)} to ${now.toFixed(1)}`);
    }
    if (lost.length) { bad++; console.log(`CONTRAST ${id} in ${key}: ${lost.join('; ')}`); }
  }
}
console.log(`${ids.length} sections, ${Object.keys(THEMES).length} themes, ${bad} with weaker contrast`);

if (args.includes('--layout')) {
  const { launch } = await import('./browser.mjs');
  const browser = await launch(), context = await browser.newContext({ reducedMotion: 'reduce' });
  const work = [...sources.keys()], found = [];
  const look = (page) => page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > innerWidth) out.push(`scrolls sideways (${document.documentElement.scrollWidth}px)`);
    for (const el of document.querySelectorAll('button, a[href]')) {
      if (el.closest('svg') || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || getComputedStyle(el).display === 'inline') continue;
      const r = el.getBoundingClientRect();
      if (r.width < 2) continue;
      const words = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n; (n = words.nextNode());) {
        if (!n.data.trim() || !n.parentElement.checkVisibility() || getComputedStyle(n.parentElement).position === 'absolute') continue;
        const range = document.createRange(); range.selectNodeContents(n);
        const t = range.getBoundingClientRect();
        if (t.width && (t.left < r.left - 2 || t.right > r.right + 2)) { out.push(`"${el.textContent.trim().replace(/\s+/g, ' ').slice(0, 24)}" spills`); break; }
      }
    }
    return out;
  });
  async function check(id) {
    const page = await context.newPage();
    // Photos do not decide the layout, so they are left out: quicker, and kind to the image host.
    await page.route(/images\.unsplash\.com/, (r) => r.abort());
    const url = pathToFileURL(join(root, id, 'index.html')).href;
    let body = '';
    await page.route(url, (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body }));
    const seen = new Set();
    for (const key of ['', ...Object.keys(THEMES)]) {
      body = key ? apply(sources.get(id), key).code : sources.get(id);
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 4000))]));
      for (const width of [1280, 390]) {
        await page.setViewportSize({ width, height: width === 390 ? 844 : 800 });
        await page.waitForTimeout(200);
        for (const p of await look(page)) {
          const line = `${width}: ${p.replace(/\(\d+px\)/, '').trim()}`;
          if (!key) seen.add(line); else if (!seen.has(line)) found.push(`LAYOUT ${id} in ${key} at ${width}: ${p}`);
        }
      }
    }
    await page.close();
  }
  await Promise.all([0, 1, 2].map(async () => { while (work.length) { const id = work.shift(); await check(id).catch((e) => found.push(`FAILED ${id}: ${e.message.split('\n')[0]}`)); } }));
  await browser.close();
  console.log(found.sort().join('\n') || 'Layout holds in every theme');
  bad += found.length;
}
process.exitCode = bad ? 1 : 0;
