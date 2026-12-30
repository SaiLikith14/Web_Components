var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './LongReceipt.css';

/* ---------------------------------- Props --------------------------------- */

export interface ReceiptItem {
  /** Printed on the receipt, three or four letters fit best. */
  label: string;
  value: number;
  /** The full name, shown beside the receipt when the row is chosen. */
  name?: string;
  /** A short remark, shown with it. */
  note?: string;
}

export interface ReceiptPhoto {
  src: string;
  srcSet?: string;
  alt: string;
  /** CSS object-position, the part that stays in view. */
  position?: string;
}

export interface LongReceiptProps {
  title?: string;
  text?: ReactNode;
  /** Five to twelve rows, in the order they are printed. */
  items?: ReceiptItem[];
  /** The first line on the receipt. */
  shop?: string;
  /** The word before the sum. */
  total?: string;
  /** The last line on the receipt. */
  thanks?: string;
  /** Currency code and language for the numbers. */
  currency?: string;
  locale?: string;
  photo?: ReceiptPhoto;
  /** Colour of the highlighter. */
  highlight?: string;
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const url = (w: number) => \`https://images.unsplash.com/photo-1792655421196-1dbf8d3e4773?w=\${w}&q=80&auto=format\`;
const TABLE: ReceiptPhoto = { src: url(1800), srcSet: [1200, 1800, 2600].map((w) => \`\${url(w)} \${w}w\`).join(', '), alt: 'A cup of coffee with a milk leaf on a brown table, from above', position: '30% 50%' };
const YEAR: ReceiptItem[] = [
  { label: 'Jan', name: 'January', value: 96.2, note: 'New year, same order.' }, { label: 'Feb', name: 'February', value: 84, note: 'A short month.' }, { label: 'Mar', name: 'March', value: 101.4, note: 'Two deadlines.' }, { label: 'Apr', name: 'April', value: 92.8, note: 'It rained.' }, { label: 'May', name: 'May', value: 88.2, note: 'Often with cake.' }, { label: 'Jun', name: 'June', value: 71.6, note: 'Too warm for a flat white.' },
  { label: 'Jul', name: 'July', value: 43, note: 'Two weeks at the sea.' }, { label: 'Aug', name: 'August', value: 38.4, note: 'The café was on holiday too.' }, { label: 'Sep', name: 'September', value: 97, note: 'Back at the desk.' }, { label: 'Oct', name: 'October', value: 118.6, note: 'One for the way home.' }, { label: 'Nov', name: 'November', value: 126.4, note: 'Dark at four.' }, { label: 'Dec', name: 'December', value: 109.2, note: 'Paid for the whole office once.' },
];

/* ---------------------------------- Shader --------------------------------- */

const STEPS = 96;
const VERTEX = \`#version 300 es
precision highp float;
layout(location = 0) in vec4 aAt; // y, height above the table, lean, way along the paper
uniform vec2 uSize; uniform vec4 uBox; uniform highp int uPart; out vec2 vP; out float vS, vLean, vHigh;
void main() {
  if (uPart == 2) { vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1); vP = mix(uBox.xy, uBox.zw, q); vS = vLean = vHigh = 0.; gl_Position = vec4(vP.x / uSize.x * 2. - 1., 1. - vP.y / uSize.y * 2., 0., 1.); return; }
  float side = (gl_VertexID & 1) == 0 ? -1. : 1., wide = uBox.z * .5, z = aAt.y, D = uSize.y * 1.8; vec2 p = vec2(uBox.x, aAt.x); vS = aAt.w; vLean = aAt.z; vHigh = z;
  if (uPart == 0) { float soft = 26. + z * .4; vP = vec2(side * (wide + soft), wide); p += vec2(side * (wide + soft) + 14. + z * .45, 18. + z * .5); vLean = soft; } else { vP = vec2(side * wide, wide); vec2 c = uSize * .5; p.x += side * wide; p = c + (p - c) / max(.3, 1. - z / D); }
  gl_Position = vec4(p.x / uSize.x * 2. - 1., 1. - p.y / uSize.y * 2., 0., 1.);
}\`;
const FRAGMENT = \`#version 300 es
precision highp float;
in vec2 vP; in float vS, vLean, vHigh; uniform sampler2D uPrint; uniform vec2 uSize, uPaper; uniform vec4 uBox, uMark; uniform vec3 uInk; uniform highp int uPart; uniform float uLong, uTime, uBusy; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float box(vec2 p, vec2 h, float r) { vec2 b = abs(p) - h + r; return length(max(b, 0.)) + min(max(b.x, b.y), 0.) - r; }
void main() {
  if (uPart == 0) { float d = abs(vP.x) - vP.y; float top = uLong - vS; o = vec4(0., 0., 0., .46 * smoothstep(vLean, -vLean, d) * smoothstep(24., 130., top)); return; }
  if (uPart == 1) {
    float y = uLong - vS, x = vP.x + vP.y; vec2 uv = vec2(x / uPaper.x, y / uPaper.y); float tooth = abs(fract(x / 9.) - .5) * 9., px = max(fwidth(y), .01), a = smoothstep(0., px, y - tooth) * smoothstep(0., 1., vP.y - abs(vP.x)); if (a <= 0.) discard;
    float lean = vLean + .05 * sin(x / uPaper.x * 3.1) ; vec3 n = vec3(0., -sin(lean), cos(lean)); bool back = n.z < 0.; float lit = .60 + .46 * max(0., dot(back ? -n : n, normalize(vec3(-.3, -.42, .86)))); vec3 c = vec3(.985, .978, .955) * lit; c *= .985 + .03 * noise(vec2(x, y) * .9); c *= .97 + .03 * smoothstep(0., uPaper.x * .1, x);
    if (!back) { float line = floor(y / 1.6); float ink = texture(uPrint, uv).r * (.86 + .14 * step(.12, hash(vec2(floor(x / 1.6), line)))) * (.93 + .07 * noise(vec2(x * .4, 3.))); float mark = uMark.z * smoothstep(1.5, -1.5, box(vec2(x - uPaper.x * .5 - 3. * sin(y * .2), y - uMark.x - 2. * sin(x * .017)), vec2(uPaper.x * .46 * uMark.w, uMark.y), 5.)) * (.86 + .14 * noise(vec2(x * .02, y * .7))); c *= mix(vec3(1.), uInk, mark); c = mix(c, vec3(.1, .1, .14) * (.6 + .5 * lit), ink * .93); } else c *= .9;
    float slot = smoothstep(26., 0., vS); c *= 1. - .5 * slot; o = vec4(c * a, a); return;
  }
  // the printer: a dark plastic case with a steel edge for tearing
  vec2 mid = (uBox.xy + uBox.zw) * .5, h = vec2((uBox.z - uBox.x) * .5 - 14., (uBox.w - uBox.y) * .5), p = vP - vec2(mid.x, uBox.y + 14.); float tall = uBox.w - uBox.y; float d = box(vP - vec2(mid.x, uBox.y + 14. + tall), vec2(h.x, tall), 20.);
  float a = smoothstep(.7, -.7, d), sh = .4 * smoothstep(14., -6., d); vec3 c = vec3(.085, .085, .095); c += .5 * exp(-pow((p.y - 3.) / 3., 2.)) * vec3(.6, .62, .66); c *= .9 + .2 * hash(floor(vP * 1.4)); c += .035 * smoothstep(60., 0., p.y); c += .05 * smoothstep(.0, 1., noise(vec2(p.x * .006 + 3., p.y * .02)));
  float wide = uPaper.x * .5 + 12., in_ = smoothstep(1., -1., abs(p.x) - wide); float gap = in_ * smoothstep(1., -1., abs(p.y - 15.) - 5.); c = mix(c, vec3(.012), gap); float blade = in_ * smoothstep(1., -1., abs(p.y - 24.5) - 4.5 + step(p.y, 24.5) * abs(fract(p.x / 9.) - .5) * 5.); vec3 steel = vec3(.42, .43, .46) + .38 * noise(vec2(p.x * .015, 1.)) + .1 * noise(vec2(p.x * .5, p.y)); c = mix(c, steel, blade);
  float led = length(p - vec2(min(h.x - 26., uSize.x - mid.x - 16.), 21.)); float on = mix(.45, 1., uBusy * step(.5, fract(uTime * 7.)) + (1. - uBusy)); c = mix(c, vec3(.35, 1., .55) * on, smoothstep(4.2, 3.2, led)); c += vec3(.1, .5, .22) * on * exp(-led * led / 90.) * .7; o = vec4(c * a, max(a, sh * (1. - a)));
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

interface Parts { root: HTMLElement; stage: HTMLElement; host: HTMLElement; words: HTMLElement; sum: HTMLElement; note: HTMLElement; ruler: HTMLElement; }

function createReceipt({ root, stage, host, words, sum, note, ruler }: Parts, options: { items: ReceiptItem[]; shop: string; total: string; thanks: string; money: Intl.NumberFormat; plain: Intl.NumberFormat; highlight: string; length: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The receipt could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const places = new Map<string, WebGLUniformLocation | null>(), at = (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(program, n)); return places.get(n) ?? null; }; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const { items, calm, money, plain } = options, stop = new AbortController(), { signal } = stop, pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, print = gl.createTexture(), curve = new Float32Array((STEPS + 1) * 8), all = items.reduce((a, b) => a + b.value, 0), most = Math.max(...items.map((q) => q.value), 0.01);
  pen.fillStyle = options.highlight; pen.fillRect(0, 0, 1, 1); const dye = pen.getImageData(0, 0, 1, 1).data; gl.uniform3f(at('uInk'), dye[0]! / 255, dye[1]! / 255, dye[2]! / 255); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, curve.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  let W = 1, H = 1, dpr = 1, wide = 400, long = 700, cx = 0, slot = 0, row = 40, first = 100, pos = 0, speed = 0, shown = 0, frame = 0, before = 0, time = 0, visible = false, dead = false, chosen = -1, last = -2, swipe = 0; const hand = { x: 0, t: 0 };

  /** Prints the whole receipt once, on a flat sheet. */
  const write = () => {
    const css = getComputedStyle(ruler), k = Math.min(dpr * 1.35, 2400 / long, 2), g = pen, family = css.fontFamily, m = wide * 0.07, f = clamp(row * 0.5, 12, 21), end = first + items.length * row; g.canvas.width = Math.round(wide * k); g.canvas.height = Math.round(long * k); g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, wide, long); g.fillStyle = '#fff'; g.textBaseline = 'middle';
    const fit = (t: string, weight: number, px: number, room: number) => { g.font = \`\${weight} \${px}px \${family}\`; const w = g.measureText(t).width; if (w > room) g.font = \`\${weight} \${(px * room) / w}px \${family}\`; }, dash = (y: number) => { for (let x = m; x < wide - m; x += 9) g.fillRect(x, y, 5, 1.6); };
    g.textAlign = 'center'; fit(options.shop.toUpperCase(), 700, f * 1.45, wide - 2 * m); g.fillText(options.shop.toUpperCase(), wide / 2, first - f * 2.1); dash(first - f * 0.75); g.font = \`500 \${f}px \${family}\`; const left = Math.max(...items.map((q) => g.measureText(q.label.toUpperCase()).width)) + f * 0.9, right = Math.max(...items.map((q) => g.measureText(plain.format(q.value)).width)) + f * 0.9, room = wide - 2 * m - left - right;
    items.forEach((q, i) => { const y = first + (i + 0.5) * row; g.textAlign = 'left'; g.fillText(q.label.toUpperCase(), m, y); g.textAlign = 'right'; g.fillText(plain.format(q.value), wide - m, y); const h = Math.min(row * 0.5, 22), w = Math.max(2, (q.value / most) * room); g.beginPath(); g.roundRect(m + left, y - h / 2, w, h, [0, 3, 3, 0]); g.fill(); });
    dash(end + f * 0.5); const y = end + f * 2.2; g.textAlign = 'right'; fit(money.format(all), 700, f * 1.9, wide * 0.55); g.fillText(money.format(all), wide - m, y); g.textAlign = 'left'; g.font = \`700 \${f * 1.15}px \${family}\`; g.fillText(options.total.toUpperCase(), m, y); dash(end + f * 3.7); g.textAlign = 'center'; fit(options.thanks, 500, f, wide - 2 * m); g.fillText(options.thanks, wide / 2, end + f * 4.9);
    gl.bindTexture(gl.TEXTURE_2D, print); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, g.canvas); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE);
  };
  const size = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); const tall = W / H < 0.95, was = long > 0 ? pos / long : 0; wide = tall ? Math.min(W * 0.86, 620) : clamp(W * 0.4, 330, 640); cx = tall ? W / 2 : W - wide / 2 - Math.max(48, W * 0.075); slot = H - clamp(H * 0.09, 46, 90);
    const top = tall ? words.offsetTop + words.offsetHeight + 18 : H * 0.035, room = slot - top; first = clamp(room * 0.17, 82, 128); row = clamp((room - first) / (items.length + 3.3), 17, 52); const f = clamp(row * 0.5, 12, 21); long = first + items.length * row + f * 6.4; if (!calm) root.style.height = \`\${Math.round(H * (1 + 2.4 * options.length))}px\`; pos = was * long; write(); run();
  };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; if (!calm) time += dt; const r = root.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - H)), early = clamp((H * 0.7 - r.top) / (H * 0.7)), begin = first * 0.96, half = row / 2;
    let goal = begin * early + clamp(p / 0.9) * (long - begin); if (goal > first && goal < long - 2) goal = first + Math.round((goal - first) / half) * half; goal = Math.min(goal, long); if (calm) pos = long; else { speed += ((goal - pos) * 190 - speed * 24) * dt; pos += speed * dt; pos = clamp(pos, 0, long + 6); }
    hand.x += (hand.t - hand.x) * (1 - Math.exp(-dt * 4)); let y = slot + 14, z = 0; const n = STEPS, sway = calm ? 0.02 : 0.02 + Math.sin(time * 0.9) * 0.014 + hand.x * 0.05 + clamp(speed * 0.00005, -0.03, 0.05), c = clamp(wide * 0.075, 20, 38), spots: number[] = [];
    for (let i = 0; i <= n; i++) { const q = i / n, s = pos * (1 - (1 - q) * (1 - q)), next = pos * (1 - (1 - Math.min(1, q + 1 / n)) ** 2), lean = sway + sway * 1.5 * (s / long) + 2.5 * Math.exp(-(pos - s) / c); curve.set([y, z, lean, s, y, z, lean, s], i * 8); spots.push(s, y); y -= Math.cos(lean) * (next - s); z += Math.sin(lean) * (next - s); }
    let hit = -1; if (chosen >= 0) { const s = pos - (first + (chosen + 0.5) * row); if (s > row * 0.3) hit = chosen; } swipe += ((hit >= 0 ? 1 : 0) - swipe) * (calm ? 1 : 1 - Math.exp(-dt * 11)); const printed = clamp((pos - first) / row, 0, items.length), whole = Math.floor(printed + 0.25), so = items.slice(0, whole).reduce((a, b) => a + b.value, 0); shown += (so - shown) * (calm ? 1 : 1 - Math.exp(-dt * 14)); if (Math.abs(so - shown) < 0.006) shown = so;
    const value = money.format(hit >= 0 ? items[hit]!.value : shown); if (sum.textContent !== value) sum.textContent = value; if (hit !== last) { last = hit; if (hit >= 0) { const q = items[hit]!; note.textContent = \`\${q.name ?? q.label}\${q.note ? \`. \${q.note}\` : ''}\`; } root.dataset.row = hit >= 0 ? '' : 'no'; }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bufferSubData(gl.ARRAY_BUFFER, 0, curve); gl.uniform2f(at('uSize'), W, H); gl.uniform2f(at('uPaper'), wide, long); gl.uniform1f(at('uLong'), pos); gl.uniform1f(at('uTime'), time); gl.uniform1f(at('uBusy'), Math.abs(speed) > 12 ? 1 : 0); gl.uniform4f(at('uMark'), first + ((chosen < 0 ? 0 : chosen) + 0.5) * row, row * 0.43, hit >= 0 ? 1 : 0, swipe);
    gl.uniform1i(at('uPart'), 2); gl.uniform4f(at('uBox'), cx - wide / 2 - 62, slot - 14, cx + wide / 2 + 62, H + 2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.uniform4f(at('uBox'), cx, 0, wide, 0); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, Math.round((H - slot + 0) * dpr), canvas.width, canvas.height); gl.uniform1i(at('uPart'), 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, (STEPS + 1) * 2); gl.scissor(0, Math.round((H - slot - 15) * dpr), canvas.width, canvas.height); gl.uniform1i(at('uPart'), 1); gl.drawArrays(gl.TRIANGLE_STRIP, 0, (STEPS + 1) * 2); gl.disable(gl.SCISSOR_TEST);
    root.dataset.begun = ''; seat = spots; if (!calm || Math.abs(swipe - (hit >= 0 ? 1 : 0)) > 0.01) run();
  };
  let seat: number[] = [];
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  const pick = (e: PointerEvent) => { const b = stage.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; hand.t = (x / W - 0.5) * 2; let next = -1; if (Math.abs(x - cx) < wide / 2 && y < slot) for (let i = 2; i < seat.length; i += 2) if (seat[i + 1]! <= y) { const a = seat[i - 1]!, q = (a - y) / Math.max(0.01, a - seat[i + 1]!), s = seat[i - 2]! + (seat[i]! - seat[i - 2]!) * q, k = Math.floor((pos - s - first) / row); if (k >= 0 && k < items.length) next = k; break; } if (next !== chosen) { if (chosen < 0 || next < 0) swipe = next < 0 ? 0 : 0; else swipe = 0.25; chosen = next; } run(); };
  root.dataset.live = calm ? 'calm' : ''; stage.addEventListener('pointermove', pick, { signal, passive: true }); stage.addEventListener('pointerdown', pick, { signal, passive: true }); stage.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { chosen = -1; hand.t = 0; run(); } }, { signal });
  document.fonts.addEventListener('loadingdone', size, { signal }); const family = getComputedStyle(ruler).fontFamily; Promise.all([500, 700].map((w) => document.fonts.load(\`\${w} 20px \${family}\`))).then(() => { if (!dead) size(); }, () => {}); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root); const watch = new ResizeObserver(size); watch.observe(stage); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); sum.textContent = money.format(all); for (const q of ['live', 'begun', 'row']) delete root.dataset[q]; };
  canvas.addEventListener('webglcontextlost', finish);
  return () => { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function LongReceipt({ title = 'Just one coffee', text = 'One a day, to take away. This is the whole year.', items = YEAR, shop = 'Corner Coffee', total = 'Total', thanks = 'See you tomorrow', currency = 'EUR', locale = 'en-IE', photo = TABLE, highlight = '#ffe23d', length = 1, className, style }: LongReceiptProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), words = useRef<HTMLDivElement>(null), sum = useRef<HTMLSpanElement>(null), note = useRef<HTMLParagraphElement>(null), table = useRef<HTMLTableElement>(null);
  const [calm, setCalm] = useState(false), money = new Intl.NumberFormat(locale, { style: 'currency', currency }), all = items.reduce((a, b) => a + b.value, 0);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([title, items, shop, total, thanks, currency, locale, highlight]);
  useEffect(() => {
    if (!root.current || !stage.current || !host.current || !words.current || !sum.current || !note.current || !table.current || !items.length) return;
    return createReceipt({ root: root.current, stage: stage.current, host: host.current, words: words.current, sum: sum.current, note: note.current, ruler: table.current }, { items, shop, total, thanks, money, plain: new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), highlight, length: clamp(length, 0.5, 4), calm });
    // \`key\` stands for the texts and the numbers
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);

  return (
    <section ref={root} className={['lr', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="lr-stage">
        <img className="lr-photo" src={photo.src} srcSet={photo.srcSet} sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" alt={photo.alt} style={{ objectPosition: photo.position }} loading="lazy" decoding="async" onError={again} />
        <div ref={words} className="lr-words">
          <h2>{title}</h2>
          <p className="lr-sum" aria-hidden="true"><span ref={sum}>{money.format(all)}</span></p>
          <div className="lr-lines">{text && <p className="lr-text">{text}</p>}<p ref={note} className="lr-note" aria-hidden="true" /></div>
        </div>
        <div ref={host} className="lr-view" aria-hidden="true" />
        <table ref={table} className="lr-table"><caption>{shop}</caption><tbody>{items.map((q) => <tr key={q.label}><th scope="row">{q.name ?? q.label}</th><td>{money.format(q.value)}</td></tr>)}</tbody><tfoot><tr><th scope="row">{total}</th><td>{money.format(all)}</td></tr></tfoot></table>
      </div>
    </section>
  );
}

export default LongReceipt;
`;export{e as default};