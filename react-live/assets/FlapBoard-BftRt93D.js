var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from 'react';
import './FlapBoard.css';

/* ---------------------------------- Props --------------------------------- */

export interface BoardRow {
  /** Five characters at most, such as a time. */
  time: string;
  /** Seven characters fit on every screen. */
  name: string;
  /** Shown on the lowest row while this one is chosen. Thirteen characters at most. */
  detail: string;
  src: string;
  alt: string;
  /** The point of the photo that stays in view, from 0 to 1. */
  focus?: [x: number, y: number];
}

export interface FlapBoardProps {
  /** Thirteen characters at most. */
  title?: string;
  /** Three to six rows. */
  rows?: BoardRow[];
  action?: { label: string; href: string };
  /** Colours of the flaps, the letters and the chosen row. */
  colors?: [flap: string, letters: string, chosen: string];
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=1400&q=78&auto=format\`;
const ROWS: BoardRow[] = [
  { time: '21:40', name: 'Paris', detail: 'Gate 3 £59', src: photo('1766773549088-62b781012d36'), alt: 'A red café on a street corner with the Eiffel Tower lit up behind it', focus: [0.5, 0.6] },
  { time: '22:05', name: 'Naples', detail: 'Gate 11 £74', src: photo('1632851853275-7882469dfe99'), alt: 'Coloured houses on a steep hill above a blue bay full of boats', focus: [0.62, 0.5] },
  { time: '22:30', name: 'Agadir', detail: 'Gate 8 £96', src: photo('1695020967001-17d36eaf6a31'), alt: 'A white off-road car on orange sand', focus: [0.6, 0.42] },
  { time: '22:55', name: 'Geneva', detail: 'Gate 2 £68', src: photo('1758135695313-c240fb1b03ea'), alt: 'A wooden hut in a meadow below snowy mountains', focus: [0.5, 0.55] },
  { time: '23:20', name: 'Vegas', detail: 'Gate 14 £390', src: photo('1765211003784-a82564cb8d3d'), alt: 'A cream coloured old car on a desert road in front of red rocks', focus: [0.36, 0.5] },
  { time: '23:45', name: 'Tokyo', detail: 'Gate 5 £620', src: photo('1547981609-ad4e1dde4d41'), alt: 'A wide crossing between bright signs on a rainy night', focus: [0.42, 0.5] },
];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float; precision highp sampler2DArray;
uniform sampler2D uCells; uniform sampler2DArray uGlyphs, uPhotos; uniform vec3 uFlap, uInk, uHot; uniform vec4 uArea; uniform vec2 uSize, uGrid, uLight; uniform float uDpr; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 card(int code, vec2 cell, vec2 q) { // what is printed on a flap
  if (code > 127) return texture(uPhotos, vec3((cell + q - uArea.xy) / uArea.zw, float(code - 128))).rgb; float g = hash(cell); vec3 c = uFlap * (.93 + .14 * g); int l = code & 63; if (l == 0) return c; return mix(c, code > 63 ? uHot : uInk, texture(uGlyphs, vec3(q, float(l))).r);
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, one = uSize / uGrid, at = px / one, cell = floor(at), q = at - cell; vec4 d = texelFetch(uCells, ivec2(cell), 0) * 255.; int from = int(d.r + .5), to = int(d.g + .5); float t = d.b / 255., a = t * 3.14159, k = max(abs(cos(a)), .001), v = q.y;
  float y = (v - .5) * one.y, lit = 1., fine = clamp(one.x / 56., .5, 1.), pic = from > 127 || to > 127 ? 1. : 0.; vec3 c;
  if (v < .5) { float e = .5 - (.5 - v) / k; if (t < .5 && e > 0.) { c = card(from, cell, vec2(q.x, e)); lit = mix(1., .42, t * 2.) + .5 * smoothstep(.16, .0, abs(t - .12)) * step(.01, t); } else { c = card(to, cell, q); lit = mix(.45, 1., smoothstep(0., .7, t)); } }
  else { float e = .5 + (v - .5) / k; if (t >= .5 && e < 1.) { c = card(to, cell, vec2(q.x, e)); lit = mix(1.38, 1., smoothstep(.5, 1., t)); } else { c = card(from, cell, q); lit = 1. - .6 * smoothstep(.1, .5, t) * smoothstep(1.05, .5, v); } }
  c *= lit * mix(1.07, .93, v); c *= 1. - mix(.75, .5, pic) * smoothstep(1.3 * fine, .3 * fine, abs(y)); c += .05 * smoothstep(1.4, .4, abs(y - 1.9 * fine)); // the gap between the halves
  vec2 b = abs(q - .5) * one - one * .5 + (1.2 - .5 * pic) * fine + 3. * fine; float r = length(max(b, 0.)) + min(max(b.x, b.y), 0.) - 3. * fine; vec2 pin = vec2(abs(q.x - .5) * one.x - one.x * .5 + mix(2.2, .4, pic) * fine, y); float hinge = max(pin.x * -1. - 1.8, abs(pin.y) - one.y * mix(.055, .03, pic)); float out_ = max(smoothstep(-.5, .6, r), smoothstep(.6, -.4, hinge)); c = mix(c, uFlap * .2, out_ * mix(1., .8, pic));
  vec2 l = (px - uLight) / max(uSize.x, uSize.y); c *= .78 + .34 * exp(-dot(l, l) * 3.4); o = vec4(c + (hash(gl_FragCoord.xy) - .5) * .012, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const LETTERS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.,-+&/!?\\'£€$%()#ÄÖÜÉÈÇÑØÅ';
const TEXT = 14, GW = 96, GH = 138;
interface Cell { from: number; to: number; t: number; plan: number[]; wait: number; goal: number; peek: number; }

function createBoard(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { title: string; rows: BoardRow[]; colors: [string, string, string]; length: number; calm: boolean; tell: (i: number) => void }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The board could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); host.append(canvas); const at = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(program, n)); return at.get(n) ?? null; }; gl.uniform1i(u('uCells'), 0); gl.uniform1i(u('uGlyphs'), 1); gl.uniform1i(u('uPhotos'), 2);
  const { rows, calm } = options, n = rows.length, stop = new AbortController(), { signal } = stop, imgs = Array.from(host.querySelectorAll('img')), done = rows.map(() => false), buttons = Array.from(stage.querySelectorAll('button')), pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, state = gl.createTexture(), glyphs = gl.createTexture(); let shots = gl.createTexture();
  const dye = (c: string) => { pen.setTransform(1, 0, 0, 1, 0, 0); pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255] as const; }; gl.uniform3f(u('uFlap'), ...dye(options.colors[0])); gl.uniform3f(u('uInk'), ...dye(options.colors[1])); gl.uniform3f(u('uHot'), ...dye(options.colors[2]));
  let W = 1, H = 1, dpr = 1, cols = 25, lines = 11, tall = false, top = 3, area = { x: 14, y: 0, w: 11, h: 11 }, pw = 1, ph = 1, frame = 0, before = 0, visible = false, dead = false, active = -1, chosen = 0, idle = 2; let cells: Cell[] = [], data = new Uint8Array(4); const light = { x: 0, y: 0, tx: 0, ty: 0 };

  const code = (l: string) => Math.max(0, LETTERS.indexOf(l)); const say = (text: string, col: number) => code(Array.from(text.toUpperCase())[col] ?? ' ');
  /** What a flap should show while row \`i\` is chosen. */
  const wanted = (c: number, i: number) => {
    const x = c % cols, y = Math.floor(c / cols); if (x >= area.x && x < area.x + area.w && y >= area.y && y < area.y + area.h) return done[i] ? 128 + i : 0; if (x < 1 || x >= TEXT) return 0; const k = x - 1;
    if (y === top - 2) return say(options.title, k); if (y >= top && y < top + n) { const r = rows[y - top]!, l = k < 5 ? say(r.time, k) : k > 5 ? say(r.name, k - 6) : 0; return l && y - top === i ? l + 64 : l; } if (y === top + n + 1) return say(rows[i]!.detail, k); return 0;
  };
  const plan = (c: number, goal: number, wait: number) => { const q = cells[c]!; q.goal = goal; q.wait = wait; q.plan = []; if (goal < 128 && (goal & 63) && ((q.to & 63) !== (goal & 63))) { const hops = 2 + Math.floor(Math.random() * 5), base = goal & 63; for (let h = hops; h > 0; h--) q.plan.push(((base - h - 1 + 62) % 62) + 1 + (goal & 64)); } q.plan.push(goal); };
  const change = (i: number) => { const old = active < 0 ? 0 : active; active = i; options.tell(i); buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); cells.forEach((q, c) => { const goal = wanted(c, i); if (goal === q.goal && !q.peek) return; q.peek = 0; const x = c % cols, y = Math.floor(c / cols), inside = goal > 127 || q.to > 127; plan(c, goal, inside ? (tall ? (area.y + area.h - 1 - y) * 0.05 + Math.abs(x - cols / 2) * 0.012 : (x - area.x) * 0.045 + Math.abs(y - top - i) * 0.035) + Math.random() * 0.07 : (x * 0.018 + Math.random() * 0.05) * (old === i ? 2 : 1)); if (calm) { q.from = q.to = goal; q.plan = []; q.wait = 0; } }); };

  const letter = () => { const css = getComputedStyle(buttons[0] ?? stage), family = getComputedStyle(stage).getPropertyValue('--_face') || css.fontFamily; gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, glyphs); pen.canvas.width = GW; pen.canvas.height = GH; Array.from(LETTERS).forEach((l, i) => { pen.setTransform(1, 0, 0, 1, 0, 0); pen.fillStyle = '#000'; pen.fillRect(0, 0, GW, GH); pen.fillStyle = '#fff'; pen.textAlign = 'center'; pen.textBaseline = 'alphabetic'; pen.font = \`600 132px \${family}\`; const cap = pen.measureText('H').actualBoundingBoxAscent, w = pen.measureText(l).width; pen.translate(GW / 2, GH / 2 + cap / 2); pen.scale(Math.min(1.12, 84 / w), 1); pen.fillText(l, 0, 0); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, GW, GH, 1, gl.RED, gl.UNSIGNED_BYTE, pen.canvas); }); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); run(); };
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, glyphs); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 6, gl.R8, GW, GH, 64); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, gl.CLAMP_TO_EDGE);
  const upload = () => {
    const i = imgs.findIndex((m, k) => !done[k] && m.complete && m.naturalWidth && !m.dataset.failed); if (i < 0) return; const m = imgs[i]!, a = m.naturalWidth / m.naturalHeight, w = Math.max(pw, ph * a), h = w / a, [fx, fy] = rows[i]!.focus ?? [0.5, 0.5]; // one photo a frame
    try { pen.canvas.width = pw; pen.canvas.height = ph; pen.setTransform(1, 0, 0, 1, 0, 0); pen.drawImage(m, clamp(pw / 2 - fx * w, pw - w, 0), clamp(ph / 2 - fy * h, ph - h, 0), w, h); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D_ARRAY, shots); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, pw, ph, 1, gl.RGBA, gl.UNSIGNED_BYTE, pen.canvas); done[i] = true; if (i === active) change(i); } catch { m.dataset.failed = ''; }
  };
  const size = () => {
    const w0 = stage.clientWidth, h0 = stage.clientHeight; if (w0 === W && h0 === H && cells.length) return; W = Math.max(1, w0); H = Math.max(1, h0); tall = W / H < 1.05; dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); const need = n + 7;
    if (tall) { const h = Math.min((W / TEXT) * 1.45, H / (need + 7)); lines = Math.round(H / h); cols = Math.max(TEXT, Math.round(W / (h * 0.69))); const p = lines - need; area = { x: 0, y: 0, w: cols, h: p }; top = p + 3; if (p > 9) { area.h = p + 1; top = p + 4; } } else { lines = Math.max(need, 12); cols = Math.max(TEXT + 6, Math.round(W / ((H / lines) * 0.7))); area = { x: TEXT, y: 0, w: cols - TEXT, h: lines }; top = Math.floor((lines - need) / 2) + 3; }
    const cw = W / cols, ch = H / lines, scale = Math.min(dpr, 1400 / Math.max(area.w * cw, area.h * ch)); pw = Math.round(area.w * cw * scale); ph = Math.round(area.h * ch * scale); gl.activeTexture(gl.TEXTURE2); gl.deleteTexture(shots); shots = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, shots); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.RGBA8, pw, ph, n); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, gl.CLAMP_TO_EDGE); done.fill(false);
    cells = Array.from({ length: cols * lines }, () => ({ from: 0, to: 0, t: 0, plan: [], wait: 0, goal: 0, peek: 0 })); data = new Uint8Array(cols * lines * 4); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, state); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cols, lines, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
    for (const [k, v] of [['--_top', top * ch], ['--_row', ch], ['--_left', cw], ['--_wide', cw * (TEXT - 1)], ['--_foot', (top + n + 2) * ch]] as const) stage.style.setProperty(k, \`\${v}px\`); light.x = light.tx = W * 0.6; light.y = light.ty = H * 0.25; if (!calm) root.style.height = \`\${Math.round(H * (1 + n * 0.62 * options.length))}px\`; const now = active; active = -1; if (now >= 0) change(now); run();
  };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; upload(); const r = root.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - H)), goal = calm ? chosen : clamp(Math.floor(p * n * 0.9999), 0, n - 1); if (goal !== active && (active >= 0 || r.top < H * 0.55)) change(goal);
    idle -= dt; if (idle < 0 && !calm && active >= 0) { idle = 0.25 + Math.random() * 1.1; const q = cells[Math.floor(Math.random() * cells.length)]!; if (!q.plan.length && q.t === 0 && q.goal > 127) { q.plan.push(q.goal); } } // now and then one turns by itself
    cells.forEach((q, c) => {
      if (q.peek > 0) { q.peek -= dt; if (q.peek <= 0) { q.peek = 0; plan(c, wanted(c, active), 0); } }
      if (q.wait > 0) q.wait -= dt; else if (q.t > 0 || q.plan.length) { if (q.t === 0) { q.to = q.plan.shift()!; q.t = 0.001; } q.t += dt / (q.to > 127 || q.from > 127 ? 0.26 : q.plan.length ? 0.075 : 0.17); if (q.t >= 1) { q.t = 0; q.from = q.to; } }
      const o = c * 4; data[o] = q.from; data[o + 1] = q.t > 0 ? q.to : q.from; data[o + 2] = Math.min(255, q.t * q.t * 255);
    });
    light.x += (light.tx - light.x) * (1 - Math.exp(-dt * 3)); light.y += (light.ty - light.y) * (1 - Math.exp(-dt * 3)); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, state); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, cols, lines, gl.RGBA, gl.UNSIGNED_BYTE, data); gl.uniform2f(u('uSize'), W, H); gl.uniform2f(u('uGrid'), cols, lines); gl.uniform4f(u('uArea'), area.x, area.y, area.w, area.h); gl.uniform2f(u('uLight'), light.x, light.y); gl.uniform1f(u('uDpr'), dpr); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (root.dataset.begun === undefined) root.dataset.begun = ''; if (!calm || done.some((d, k) => !d && !imgs[k]!.dataset.failed)) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : '';
  buttons.forEach((b, i) => b.addEventListener('click', () => { if (calm) { chosen = i; run(); return; } const r = root.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + ((i + 0.5) / n) * (r.height - H), behavior: 'smooth' }); }, { signal }));
  stage.addEventListener('pointermove', (e) => { const b = stage.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; light.tx = x; light.ty = y; if (calm || active < 0 || e.pointerType !== 'mouse') return; const cx = Math.floor((x / W) * cols), cy = Math.floor((y / H) * lines), c = cy * cols + cx, q = cells[c]; if (!q || q.goal < 128 || q.peek > 0 || q.plan.length || q.t > 0) return; const other = (active + 1) % n; if (!done[other] || other === active) return; plan(c, 128 + other, 0); q.peek = 0.9; }, { signal, passive: true });
  document.fonts.addEventListener('loadingdone', letter, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); imgs.forEach((m) => m.addEventListener('load', run, { signal }));
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { imgs.forEach((m) => { m.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); size(); letter();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); delete root.dataset.live; delete root.dataset.begun; };
  canvas.addEventListener('webglcontextlost', finish);
  return () => { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

const COLORS: [string, string, string] = ['#1b1c1f', '#f3f1ea', '#ffc71f'];

export function FlapBoard({ title = 'Last flights', rows = ROWS, action = { label: 'Pack a bag', href: '#book' }, colors = COLORS, length = 1, className, style }: FlapBoardProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false), [active, setActive] = useState(0);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([title, rows, colors]);
  useEffect(() => {
    if (!rows.length || !root.current || !stage.current || !host.current) return;
    return createBoard(root.current, stage.current, host.current, { title, rows, colors, length: clamp(length, 0.5, 4), calm, tell: setActive });
    // \`key\` stands for the title, the rows and the colours
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);

  return (
    <section ref={root} className={['fb', className].filter(Boolean).join(' ')} style={{ '--_flap': colors[0], '--_letters': colors[1], '--_chosen': colors[2], ...style } as CSSProperties}>
      <div ref={stage} className="fb-stage">
        <div ref={host} className="fb-view">{rows.map((r) => <img key={r.src} src={r.src} alt={r.alt} crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} />)}</div>
        <h2>{title}</h2>
        <ul>{rows.map((r, i) => <li key={r.name}><button type="button" aria-pressed={i === 0}><span>{r.time}</span> <span>{r.name}</span> <span>{r.detail}</span></button></li>)}</ul>
        <p className="fb-now" aria-live="polite">{rows[active]?.name}, {rows[active]?.detail}</p>
        {action && <a href={action.href}>{action.label}</a>}
      </div>
    </section>
  );
}

export default FlapBoard;
`;export{e as default};