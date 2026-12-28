// Any headline works. Type plain text in the heading: it is split into even lines and only shrinks when it has to.
// To choose the lines yourself, wrap each one in a <span>. room() returns the space the words may use, in pixels.
const typed = new WeakMap();
function fitHeadline(h, { lines = 3, room }) {
  if (!typed.has(h)) typed.set(h, { words: h.textContent.trim().split(/\s+/), own: [...h.querySelectorAll(':scope > span')].map((s) => s.textContent.trim().replace(/\s+/g, ' ')).filter(Boolean) });
  h.style.fontSize = '';
  const { words, own } = typed.get(h), css = getComputedStyle(h), cap = parseFloat(css.fontSize), high = (parseFloat(css.lineHeight) || cap * 1.1) / cap, { width, height } = room();
  const pen = fitHeadline.pen ??= document.createElement('canvas').getContext('2d');
  pen.font = `${css.fontStyle} ${css.fontWeight} ${cap}px ${css.fontFamily}`; pen.letterSpacing = css.letterSpacing === 'normal' ? '0px' : css.letterSpacing;
  const long = (t) => pen.measureText(css.textTransform === 'uppercase' ? t.toUpperCase() : t).width, size = (set) => Math.min(cap, (cap * width) / Math.max(...set.map(long)), height / (set.length * high));
  // The most even way to break the words into n lines
  const split = (from, n) => {
    if (n === 1) return [words.slice(from).join(' ')];
    let best = null, least = Infinity;
    for (let i = from + 1; i <= words.length - n + 1; i++) { const set = [words.slice(from, i).join(' '), ...split(i, n - 1)], w = Math.max(...set.map(long)); if (w < least) { least = w; best = set; } }
    return best;
  };
  const ways = Array.from({ length: Math.min(lines, words.length) }, (_, i) => split(0, i + 1)), top = Math.max(...ways.map(size));
  const set = own.length > 1 && size(own) >= top * 0.8 ? own : ways.find((w) => size(w) >= top * 0.94), px = Math.floor(size(set) * 10) / 10;
  h.removeAttribute('aria-label');
  h.replaceChildren(...set.flatMap((t, i) => { const s = document.createElement('span'); s.style.display = 'block'; s.style.whiteSpace = 'nowrap'; s.textContent = t; return i ? [' ', s] : [s]; }));
  h.style.fontSize = `${px}px`;
  return { lines: set, px };
}
