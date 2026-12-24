// Writes the exact colours, fonts and sizes of a component into its prompt.md,
// so an AI agent can rebuild it without guessing.
//
//   node tools/values.mjs <category | component folder> [more folders]
//
// The section is measured from index.html in a real browser and replaces the old one on every run.
import { launch } from './browser.mjs';
import { pathToFileURL } from 'node:url';
import { resolve, join, basename } from 'node:path';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const folders = process.argv.slice(2).flatMap((t) => {
  const p = existsSync(t) ? t : join('components', t);
  if (existsSync(join(p, 'index.html'))) return [p];
  return readdirSync(p).map((d) => join(p, d)).filter((d) => existsSync(join(d, 'index.html')));
});
if (!folders.length) { console.error('Nothing to measure.'); process.exit(2); }

const browser = await launch();
const context = await browser.newContext({ reducedMotion: 'reduce' });
const queue = [...folders];

async function measure(folder, width, height) {
  const page = await context.newPage();
  await page.setViewportSize({ width, height });
  await page.goto(pathToFileURL(resolve(folder, 'index.html')).href, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 6000))]));
  await page.waitForTimeout(500);
  const out = await page.evaluate(() => {
    const cx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const hex = (c) => {
      cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = cx.getImageData(0, 0, 1, 1).data;
      const h = '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('');
      return a === 255 ? h : `${h} at ${Math.round(a / 2.55)}%`;
    };
    const rules = [];
    const walk = (list) => { for (const r of list) { if (r.selectorText) rules.push(r); else if (r.cssRules && !/print/.test(r.conditionText || '')) walk(r.cssRules); } };
    for (const s of document.styleSheets) if (!s.href) walk(s.cssRules);
    const rootStyle = getComputedStyle(document.documentElement);
    const decl = {};
    for (const r of rules) if (r.selectorText === ':root') for (const n of r.style) if (n.startsWith('--')) decl[n] ??= rootStyle.getPropertyValue(n).trim();
    // What each colour is used for, read from the rules that use it.
    const uses = (name) => {
      const u = new Set();
      for (const r of rules) {
        if (r.selectorText === ':root' || !r.cssText.includes(`var(${name})`)) continue;
        for (const part of r.cssText.slice(r.cssText.indexOf('{') + 1, -1).split(';')) {
          const [prop, ...v] = part.split(':');
          if (!v.join(':').includes(`var(${name})`)) continue;
          const p = prop.trim(), state = /:hover|:active/.test(r.selectorText) ? 'hover' : '';
          const on = r.selectorText === 'body' ? 'page background' : /^(background|background-color|background-image)$/.test(p) ? 'fills' : p === 'color' ? 'text' : /border|outline|shadow/.test(p) ? (/outline/.test(p) ? 'focus ring' : /shadow/.test(p) ? 'shadow' : 'lines') : p === 'stroke' || p === 'fill' ? 'drawing' : '';
          if (r.selectorText === 'body' && p === 'color') u.add('text'); else if (on) u.add(state && on !== 'page background' ? 'hover' : on);
        }
      }
      return [...u].slice(0, 3);
    };
    const colours = [];
    for (const [n, v] of Object.entries(decl)) {
      if (!CSS.supports('color', v)) continue;
      const u = uses(n);
      colours.push({ name: n, hex: hex(v), uses: u });
    }
    const visible = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getBoundingClientRect().width > 4;
    const type = (e) => {
      const s = getComputedStyle(e), z = parseFloat(s.fontSize), ls = parseFloat(s.letterSpacing) || 0, lh = parseFloat(s.lineHeight);
      return { size: Math.round(z * 10) / 10, family: s.fontFamily.split(',')[0].replace(/["']/g, ''), weight: s.fontWeight, stretch: s.fontStretch, track: Math.round((ls / z) * 1000) / 1000, lead: lh ? Math.round((lh / z) * 100) / 100 : 'normal', upper: s.textTransform === 'uppercase', color: hex(s.color) };
    };
    const heads = [...document.querySelectorAll('main *, section *')].filter((e) => visible(e) && !e.closest('svg, [aria-hidden="true"]') && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim().length > 1)).sort((a, b) => parseFloat(getComputedStyle(b).fontSize) - parseFloat(getComputedStyle(a).fontSize));
    const paras = [...document.querySelectorAll('main p, section p')].filter((e) => visible(e) && !e.closest('[role="status"]') && e.textContent.trim().length > 24);
    const btn = document.querySelector('[data-primary]') || [...document.querySelectorAll('main button, section button')].find((e) => visible(e) && !e.querySelector('img') && e.textContent.trim() && getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)');
    let button = null;
    if (btn && visible(btn)) {
      const s = getComputedStyle(btn), r = btn.getBoundingClientRect();
      button = { ...type(btn), text: btn.textContent.trim().replace(/\s+/g, ' ').slice(0, 40), h: Math.round(btn.offsetHeight), r: s.borderRadius.replace(/\.\d+/g, ""), pad: s.paddingLeft.replace(/\.\d+/g, ""), bg: s.backgroundColor === 'rgba(0, 0, 0, 0)' ? '' : hex(s.backgroundColor), wide: r.width > innerWidth * 0.8 };
    }
    const sec = document.querySelector('main > section, main > div, body > section') || document.body, cs = getComputedStyle(sec);
    return { colours, head: heads[0] && { ...type(heads[0]), text: heads[0].innerText.trim().replace(/\s+/g, ' ').slice(0, 48) }, body: paras[0] && type(paras[0]), button, pad: [cs.paddingTop, cs.paddingLeft].map((x) => Math.round(parseFloat(x))), minH: Math.round(sec.getBoundingClientRect().height) };
  });
  await page.close();
  return out;
}

const words = (t) => `${t.family}, ${t.size}px, weight ${t.weight}${t.stretch !== '100%' ? `, width ${t.stretch}` : ''}, line height ${t.lead}, letter spacing ${t.track ? `${t.track}em` : '0'}${t.upper ? ', capitals' : ''}`;

async function work(folder) {
  const [d, m] = await Promise.all([measure(folder, 1440, 900), measure(folder, 390, 844)]);
  const lines = ['## Exact values', '', 'Match these values. They were measured from the finished component.', '', '**Colours**', ''];
  const seen = new Set();
  for (const c of d.colours) {
    const role = c.name.replace(/^--[a-z0-9]+-/, '').replace(/-/g, ' ');
    const line = `- \`${c.hex}\` ${role}${c.uses.length ? ` (${c.uses.join(', ')})` : ''}`;
    if (!seen.has(line)) lines.push(line);
    seen.add(line);
  }
  lines.push('', '**Type and sizes**', '');
  if (d.head) lines.push(`- Largest words ("${d.head.text}") at 1440px wide: ${words(d.head)}. At 390px wide: ${m.head ? m.head.size : d.head.size}px.`);
  if (d.body) lines.push(`- Body text: ${words(d.body)}, in \`${d.body.color}\`.`);
  if (d.button) lines.push(`- Main button "${d.button.text}": ${d.button.h}px tall, corners ${d.button.r}, side padding ${d.button.pad}, ${d.button.size}px at weight ${d.button.weight}, \`${d.button.color}\`${d.button.bg ? ` on \`${d.button.bg}\`` : ''}${m.button && m.button.wide && !d.button.wide ? '. Full width on phones' : ''}.`);
  lines.push('');
  const file = join(folder, 'prompt.md'), nl = '\n';
  let md = readFileSync(file, 'utf8').replace(/\r\n/g, nl).replace(/## Exact values\n[\s\S]*?(?=\n## |$)/, '').replace(/\n{3,}/g, '\n\n');
  const at = ['## Interaction', '## Accessibility and fallbacks', '## Content'].map((h) => md.indexOf('\n' + h)).find((i) => i > 0);
  md = at ? md.slice(0, at + 1) + lines.join(nl) + nl + md.slice(at + 1) : md.trimEnd() + nl + nl + lines.join(nl);
  writeFileSync(file, md.trimEnd() + nl);
  console.log(basename(folder), d.colours.length, 'colours', d.head ? '' : 'NO HEADLINE', d.button ? '' : 'NO BUTTON');
}
await Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) await work(queue.shift()); }));
await browser.close();
