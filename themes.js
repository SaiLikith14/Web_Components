// Shared themes. One set of colours and fonts that can be put on every section.
// Works on the source text of a component: it rewrites the :root tokens and the font link, nothing else.
// Each colour keeps its brightness (relative luminance), so text stays as readable as it was. Used by viewer.js and tools/themes-check.mjs.
(() => {
  // hue and strength for the main colour, a second colour, and the greys
  const THEMES = {
    ink: { name: 'Ink', main: [265, 0.012], second: [265, 0.03], grey: [265, 0.004], display: 'Geist', text: 'Geist' },
    forest: { name: 'Forest', main: [156, 0.12], second: [88, 0.14], grey: [140, 0.008], display: 'Familjen Grotesk', text: 'Figtree' },
    clay: { name: 'Clay', main: [38, 0.16], second: [215, 0.09], grey: [50, 0.01], display: 'Bricolage Grotesque', text: 'Hanken Grotesk' },
    harbour: { name: 'Harbour', main: [255, 0.16], second: [60, 0.15], grey: [250, 0.008], display: 'Schibsted Grotesk', text: 'Schibsted Grotesk' },
    berry: { name: 'Berry', main: [5, 0.17], second: [170, 0.1], grey: [350, 0.008], display: 'Young Serif', text: 'Albert Sans' },
  };
  const FONTS = {
    'Geist': ['wght@400..900', 'sans-serif'],
    'Familjen Grotesk': ['wght@400..700', 'sans-serif'],
    'Figtree': ['wght@400..900', 'sans-serif'],
    'Bricolage Grotesque': ['opsz,wght@12..96,400..800', 'sans-serif'],
    'Hanken Grotesk': ['wght@400..900', 'sans-serif'],
    'Schibsted Grotesk': ['wght@400..900', 'sans-serif'],
    'Young Serif': ['', 'serif'],
    'Albert Sans': ['wght@400..900', 'sans-serif'],
  };
  const GREY = 0.036; // tokens weaker than this count as greys

  // oklch to linear sRGB, to hex, and the strongest colour a screen can show at a given lightness and hue
  function linear(l, c, h) {
    const a = c * Math.cos((h * Math.PI) / 180), b = c * Math.sin((h * Math.PI) / 180);
    const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3, M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3, S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
    return [4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S, -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S, -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S];
  }
  const fits = (l, c, h) => linear(l, c, h).every((v) => v > -0.0005 && v < 1.0005);
  function cap(l, c, h) {
    if (fits(l, c, h)) return c;
    let lo = 0, hi = c;
    for (let i = 0; i < 14; i++) { const mid = (lo + hi) / 2; if (fits(l, mid, h)) lo = mid; else hi = mid; }
    return lo;
  }
  const hex = (l, c, h) => '#' + linear(l, c, h).map((v) => {
    const s = Math.min(1, Math.max(0, v));
    return Math.round(255 * (s <= 0.0031308 ? 12.92 * s : 1.055 * s ** (1 / 2.4) - 0.055)).toString(16).padStart(2, '0');
  }).join('');
  // Two hues with the same oklch lightness are not equally bright to a contrast check, so lightness is
  // nudged until the new colour is exactly as bright as the old one.
  const bright = (l, c, h) => { const [r, g, b] = linear(l, c, h).map((v) => Math.min(1, Math.max(0, v))); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  function match(target, c, h) {
    let lo = 0, hi = 1;
    for (let i = 0; i < 20; i++) { const mid = (lo + hi) / 2; if (bright(mid, cap(mid, c, h), h) < target) lo = mid; else hi = mid; }
    return [lo, cap(lo, c, h), h];
  }
  const apart = (a, b) => Math.abs(((a - b + 540) % 360) - 180);

  const COLOUR = /oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(\s*\/\s*[\d.]+%?)?\s*\)/g;
  const roots = (code) => [...code.matchAll(/:root[^{]*\{([^}]*)\}/g)];

  // The hue the component leans on most: strong colours count more.
  function leading(code) {
    const bins = new Map();
    for (const r of roots(code)) for (const m of r[1].matchAll(COLOUR)) {
      const c = Number(m[3]), h = Number(m[4]);
      if (c < GREY) continue;
      const k = Math.round(h / 30) % 12;
      const b = bins.get(k) || { w: 0, h: 0 };
      b.w += c; b.h += c * h; bins.set(k, b);
    }
    const top = [...bins.values()].sort((a, b) => b.w - a.w)[0];
    return top ? top.h / top.w : null;
  }

  function apply(code, key) {
    const t = THEMES[key];
    if (!t) return { code, changes: [], fonts: [] };
    const lead = leading(code);
    const changes = [], fonts = new Map();
    const swap = (l, c, h) => {
      const [hue, strong] = c < GREY ? t.grey : apart(h, lead) > 55 ? t.second : t.main;
      return match(bright(l, c, h), Math.min(c, strong), hue);
    };
    const block = (body) => body.replace(/(--[\w-]+)(\s*:\s*)([^;]+)(;?)/g, (all, name, sep, value, end) => {
      // Fonts: display tokens take the display face, code faces and handwriting stay
      if (/-font/.test(name) && !/var\(/.test(value)) {
        const first = value.split(',')[0].trim().replace(/["']/g, '');
        if (/mono|code|hand|script|pixel|term|jp/i.test(name) || /monospace|cursive/.test(value)) return all;
        const face = /display|head|title|serif/i.test(name) ? t.display : t.text;
        fonts.set(first, face);
        return `${name}${sep}"${face}", ${FONTS[face][1]}${end}`;
      }
      let changed = false;
      const next = value.replace(COLOUR, (m, l, pct, c, h, alpha) => {
        const [nl, nc, nh] = swap(pct ? l / 100 : Number(l), Number(c), Number(h));
        changed = true;
        if (!alpha) changes.push([name, hex(nl, nc, nh)]);
        return `oklch(${Number((nl * 100).toFixed(2))}% ${Number(nc.toFixed(3))} ${nh}${alpha || ''})`;
      });
      return changed ? `${name}${sep}${next}${end}` : all;
    });
    let out = code.replace(/(:root[^{]*\{)([^}]*)(\})/g, (_, a, body, z) => a + block(body) + z);

    // The font link: drop the faces that were replaced, add the theme's
    out = out.replace(/(https:\/\/fonts\.googleapis\.com\/css2\?)([^"']+)/, (_, base, query) => {
      const amp = query.includes('&amp;') ? '&amp;' : '&';
      const kept = query.split(/&amp;|&/).filter((q) => q.startsWith('family=')).filter((q) => !fonts.has(decodeURIComponent(q.slice(7).split(':')[0].replace(/\+/g, ' '))));
      const added = [...new Set(fonts.values())].map((f) => 'family=' + f.replace(/ /g, '+') + (FONTS[f][0] ? ':' + FONTS[f][0] : ''));
      return base + [...kept, ...added, 'display=swap'].join(amp);
    });
    return { code: out, changes, fonts: [...fonts] };
  }

  // What to put above a prompt so an agent builds the section in this theme
  function prompt(text, code, key) {
    const t = THEMES[key];
    if (!t) return text;
    const { changes, fonts } = apply(code, key);
    const seen = new Map(changes);
    const list = [...seen].slice(0, 24).map(([n, v]) => `- \`${n}\`: ${v}`).join('\n');
    const face = [...new Set(fonts.map((f) => f[1]))].join(' and ');
    return `# Use the ${t.name} theme\n\nBuild the section below with these colours and fonts. Where the text further down names another colour or typeface, this list wins. Keep the layout, sizes and behaviour as described.\n\n${list}\n${face ? `- Fonts: ${face}, from Google Fonts\n` : ''}\n---\n\n${text}`;
  }

  globalThis.SectionThemes = { THEMES, apply, prompt, hex };
})();
