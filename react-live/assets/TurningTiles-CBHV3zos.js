var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './TurningTiles.css';

/* ---------------------------------- Props --------------------------------- */

export interface TilePhoto {
  src: string;
  alt: string;
  /** The part of the photo to paint: left, top, width and height, from 0 to 1. */
  crop?: [left: number, top: number, width: number, height: number];
  /** Everything brighter than this stays white, from 0 to 1. */
  white?: number;
}

export interface TurningTilesProps {
  /** Two or three short words. */
  title?: string;
  text?: ReactNode;
  action?: { label: string; href: string };
  /** One dark thing on a brighter, plain background. */
  photo?: TilePhoto;
  /** Colours of the glaze, the paint and the border. */
  colors?: [glaze: string, paint: string, border: string];
  /** How many tiles stand on top of each other on a wide screen. */
  rows?: number;
  className?: string;
  style?: CSSProperties;
}

const ROOSTER: TilePhoto = { src: 'https://images.unsplash.com/photo-1609620348316-a006a93e5e6f?w=1400&q=82&auto=format', alt: 'The head of a rooster, painted in blue on white tiles', crop: [0.16, 0.02, 0.8, 0.98], white: 0.4 };

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPaint, uState; uniform vec2 uSize, uGrid, uLight; uniform float uTile, uDpr, uTime; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float cells(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 g = vec2(x, y); float d = length(g + vec2(hash(i + g), hash(i + g + 7.3)) - f); if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
vec4 state(vec2 c) { return texelFetch(uState, ivec2(clamp(c, vec2(0), uGrid - 1.)), 0); }
vec2 inside(vec2 px, vec2 c, vec2 st) { vec2 q = px - (c + .5) * uTile; float s = sin(st.x), k = cos(st.x); return vec2(k * q.x + s * q.y, -s * q.x + k * q.y) / (1. + st.y * .16); }
float edge(vec2 q) { float h = uTile * .5 - uTile * .011, r = uTile * .02; vec2 b = abs(q) - h + r; return length(max(b, 0.)) + min(max(b.x, b.y), 0.) - r; }
float window(vec2 p) { // the light of a window with a few leaves in front of it
  vec2 w = (p - uLight) * vec2(1., .86); w.x += w.y * .16; vec2 a = abs(w); float pane = smoothstep(.2, .185, a.x) * smoothstep(.27, .255, a.y); vec2 bar = abs(fract(vec2(w.x / .2 + .5, w.y / .18 + .5)) - .5); pane *= smoothstep(.478, .455, bar.x) * smoothstep(.48, .455, bar.y); return pane * (.8 + .3 * noise(w * 5. + vec2(uTime * .15, 0.)));
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, home = floor(px / uTile), best = home, at = vec2(0); float up = -1., shade = 0.; vec2 st = vec2(0);
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 c = home + vec2(x, y); if (c.x < 0. || c.y < 0. || c.x >= uGrid.x || c.y >= uGrid.y) continue; vec2 s = state(c).xy; vec2 q = inside(px, c, s); if (edge(q) < 0. && s.y + .001 * float(x == 0 && y == 0) > up) { up = s.y; best = c; at = q; st = s; } }
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 c = home + vec2(x, y); if (c.x < 0. || c.y < 0. || c.x >= uGrid.x || c.y >= uGrid.y) continue; vec2 s = state(c).xy; if (s.y > up + .02) { float l = s.y * uTile * .16, d = edge(inside(px - vec2(l * .8, l * 1.3), c, s)); shade = max(shade, .62 * smoothstep(l * 1.1, -l * .8, d) * min(1., s.y * 3.)); } }
  vec3 c;
  if (up < 0.) { float g = noise(px * .5) * .5 + noise(px * 1.7) * .5; vec2 f = abs(fract(px / uTile) - .5); bool joint = max(f.x, f.y) > .487; c = joint ? vec3(.66, .64, .6) * (.8 + .3 * g) : vec3(.4, .375, .34) * (.7 + .5 * g) * (.8 + .3 * sin(px.y * .9 + 3. * noise(px * .05))); }
  else {
    float h = uTile * .5, d = edge(at), id = hash(best), id2 = hash(best + 3.7); vec2 mural = (best + .5) * uTile + at; vec4 paint = textureLod(uPaint, mural / uSize, 0.); float e = exp(d / (uTile * .022));
    vec2 wave = vec2(noise(at * .045 + id * 50.) - .5, noise(at * .045 + id2 * 50. + 9.) - .5), fine = vec2(noise(at * .16 + id * 20.) - .5, noise(at * .16 + id2 * 20. + 4.) - .5); vec2 lean = (vec2(id, id2) - .5) * .085; float s = sin(st.x), k = cos(st.x); vec2 rim = abs(at.x) > abs(at.y) ? vec2(sign(at.x), 0.) : vec2(0., sign(at.y)); vec2 n = lean + wave * .1 + fine * .025 + rim * e * .5; n = vec2(k * n.x - s * n.y, s * n.x + k * n.y); n += st.y * vec2(s, k) * .14;
    c = paint.rgb; c *= .955 + .075 * id; c = mix(c, c * vec3(.93, .97, 1.02), .6 * noise(at * .03 + id * 9.)); float craze = smoothstep(.045, .0, cells(at / uTile * 9. + id * 40.)); c *= 1. - craze * .075; float pit = step(.9965, hash(floor(at * .7) + id * 77.)); c *= 1. - .35 * pit;
    vec3 l = normalize(vec3(uLight - px / uSize.y, .8)); float lit = dot(normalize(vec3(n * vec2(1.6, 1.6), 1.)), l); c *= .62 + .46 * clamp(lit, 0., 1.2); vec2 p = px / uSize.y; c += window(p + n * vec2(1.1) - fine * .02) * .17; c += .05 * smoothstep(.5, 1., noise(p * 2. + n * 9.)); c = mix(c, c * .72, smoothstep(-uTile * .012, 0., d)); c *= 1. + st.y * .06;
  }
  c *= 1. - shade; vec2 v = px / uSize - .5; c *= 1.04 - .3 * dot(v, v); o = vec4(c + (hash(gl_FragCoord.xy) - .5) * .01, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), Q = Math.PI / 2;
const chance = (i: number) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
interface Tile { a: number; v: number; goal: number; wait: number; next: number; back: number; }

function createWall(root: HTMLElement, host: HTMLElement, title: HTMLElement, foot: HTMLElement, options: { photo: TilePhoto; colors: [string, string, string]; rows: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The tiles could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const place = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!place.has(n)) place.set(n, gl.getUniformLocation(program, n)); return place.get(n) ?? null; }; gl.uniform1i(u('uPaint'), 0); gl.uniform1i(u('uState'), 1);
  const { photo, calm, colors } = options, stop = new AbortController(), { signal } = stop, img = host.querySelector('img')!, pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, paint = gl.createTexture(), grid = gl.createTexture(); let W = 1, H = 1, dpr = 1, tile = 100, cols = 1, lines = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, start = calm ? 9 : 0, idle = 5, over = -1, tiles: Tile[] = [], data = new Float32Array(4), sketch: HTMLCanvasElement | null = null; const light = { x: 0.47, y: 0.62, tx: 0.47, ty: 0.62 };
  const dye = (c: string) => { pen.setTransform(1, 0, 0, 1, 0, 0); pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); return pen.getImageData(0, 0, 1, 1).data; }, glaze = dye(colors[0]), blue = dye(colors[1]);

  /** Repaints the photo in four washes of one colour, with darker lines where the light changes. */
  const draw = () => {
    if (sketch || !img.complete || !img.naturalWidth || img.dataset.failed) return; const [l, t, w, h] = photo.crop ?? [0, 0, 1, 1], iw = img.naturalWidth, ih = img.naturalHeight, cw = 900, ch = Math.round((900 * h * ih) / (w * iw)), c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d', { willReadFrequently: true })!;
    try { g.filter = 'blur(1.6px)'; g.drawImage(img, l * iw, t * ih, w * iw, h * ih, 0, 0, cw, ch); g.filter = 'none'; const d = g.getImageData(0, 0, cw, ch), v = d.data, lum = new Float32Array(cw * ch); for (let i = 0; i < lum.length; i++) lum[i] = (v[i * 4]! * 0.3 + v[i * 4 + 1]! * 0.59 + v[i * 4 + 2]! * 0.11) / 255; const white = photo.white ?? 0.6;
      for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) { const i = y * cw + x, wob = Math.sin(x * 0.05 + Math.sin(y * 0.031) * 3) * 0.018 + Math.sin(y * 0.083 + x * 0.021) * 0.014 + (chance(i % 9973) - 0.5) * 0.03, k = clamp((white - lum[i]! + wob) / white), e = x > 2 && y > 2 && x < cw - 3 && y < ch - 3 ? Math.hypot(lum[i + 2]! - lum[i - 2]!, lum[i + cw * 2]! - lum[i - cw * 2]!) : 0; let a = 0; for (const [at, add] of [[0.1, 0.2], [0.34, 0.24], [0.56, 0.26], [0.78, 0.24]] as const) a += clamp((k - at) / 0.035) * add; a = Math.min(1, a + clamp((e - 0.055) * 4.5) * 0.9); const fade = Math.min(x / 90, y / 60, (cw - 1 - x) / 130 + Math.max(0, (y / ch - 0.6) * 2.4)); v[i * 4] = blue[0]!; v[i * 4 + 1] = blue[1]!; v[i * 4 + 2] = blue[2]!; v[i * 4 + 3] = a * clamp(fade) * 255; } g.putImageData(d, 0, 0); sketch = c; } catch { img.dataset.failed = ''; }
  };
  const compose = () => {
    const css = getComputedStyle(title), k = Math.min(dpr, 2600 / Math.max(W, H)), g = pen, tall = W / H < 0.95; g.canvas.width = Math.round(W * k); g.canvas.height = Math.round(H * k); g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = colors[0]; g.fillRect(0, 0, W, H); const deep = colors[1], warm = colors[2], b = tile, floor = (lines - 1) * b;
    for (let x = 0; x < cols; x++) { const f = x % 2; g.save(); g.translate(x * b, floor); g.beginPath(); g.rect(0, 0, b, b); g.clip(); if (f) { g.translate(b, 0); g.scale(-1, 1); } for (const [r, c] of [[0.98, deep], [0.8, colors[0]], [0.72, warm], [0.5, colors[0]], [0.42, deep], [0.2, colors[0]]] as const) { g.fillStyle = c; g.beginPath(); g.arc(0, b, b * r, 0, 7); g.fill(); } g.fillStyle = deep; for (let p = 0; p < 5; p++) { g.save(); g.translate(0, b); g.rotate(-(p + 0.5) * (Q / 5)); g.beginPath(); g.ellipse(b * 0.61, 0, b * 0.075, b * 0.035, 0, 0, 7); g.fill(); g.restore(); } g.beginPath(); g.arc(b, 0, b * 0.24, 0, 7); g.fill(); g.fillStyle = warm; g.beginPath(); g.arc(b, 0, b * 0.13, 0, 7); g.fill(); g.restore(); }
    g.fillStyle = deep; g.fillRect(0, floor + b * 0.012, W, b * 0.045); const bottom = Math.floor(Math.min(floor - b * 0.1, foot.offsetTop - 6) / b) * b; if (tall && sketch) g.fillRect(0, bottom - b * 0.06, W, b * 0.045); if (sketch) { const a = sketch.width / sketch.height, rw = tall ? W * 1.06 : W * 0.58, rh = tall ? bottom - H * 0.31 : floor - b * 0.16, w = Math.min(rw, rh * a), h = w / a; g.drawImage(sketch, tall ? (W - w) / 2 : W - w, tall ? bottom - h : floor - h, w, h); }
    const words = title.textContent?.trim().split(/\\s+/) ?? []; g.font = \`\${css.fontWeight} 100px \${css.fontFamily}\`; const room = tall ? W * 0.9 : W * 0.46, wide = Math.max(...words.map((q) => g.measureText(q).width), 1), px = Math.min((room / wide) * 100, ((tall ? H * 0.3 : floor * 0.7) / words.length) * 1.12); g.font = \`\${css.fontWeight} \${px}px \${css.fontFamily}\`; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; const left = tall ? W * 0.05 : Math.max(20, W * 0.034), top = tall ? H * 0.03 : floor * 0.06; words.forEach((q, i) => { const y = top + px * (0.82 + i * 0.86); g.fillStyle = deep; g.fillText(q, left, y); });
    const d = g.getImageData(0, 0, g.canvas.width, g.canvas.height), v = d.data, w = d.width; for (let i = 0; i < v.length; i += 4) { const x = (i / 4) % w, y = (i / 4 - x) / w, stroke = Math.sin(x * 0.012 + Math.sin(y * 0.021) * 2.2 + y * 0.004) * 0.5 + Math.sin(y * 0.15 + Math.sin(x * 0.01) * 5) * 0.28 + (chance((i / 4) % 7919) - 0.5) * 0.25, thin = 0.13 + 0.12 * stroke; for (let q = 0; q < 3; q++) v[i + q] = v[i + q]! + (glaze[q]! - v[i + q]!) * thin; } g.putImageData(d, 0, 0); // the brush leaves lighter and darker strokes
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, paint); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, g.canvas); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); if (root.dataset.begun === undefined && (sketch || img.dataset.failed)) root.dataset.begun = '';
  };
  const size = () => {
    W = Math.max(1, root.clientWidth); H = Math.max(1, root.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.2e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); const tall = W / H < 0.95; cols = Math.max(3, Math.round(W / (H / (tall ? Math.max(options.rows * 1.4, 9) : options.rows)))); tile = W / cols; lines = Math.ceil(H / tile - 0.25); const had = tiles.length === cols * lines;
    if (!had) { tiles = Array.from({ length: cols * lines }, (_, i) => { const q = start < 1 ? (1 + Math.floor(chance(i + 3) * 3)) * Q : 0; return { a: q, v: 0, goal: q, wait: 0, next: 0, back: 0 }; }); data = new Float32Array(cols * lines * 4); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, grid); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, cols, lines, 0, gl.RGBA, gl.FLOAT, null); for (const q of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, q, gl.NEAREST); if (start > 1) start = 9; } compose(); run();
  };
  const turn = (i: number, goal: number, wait = 0) => { const t = tiles[i]; if (!t) return; t.next = goal; t.wait = wait || 1e-4; };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; if (!sketch && !img.dataset.failed) { draw(); if (sketch) compose(); else if (!img.dataset.failed) { run(); return; } } if (!calm) { time += dt; const was = start; start += dt; if (was < 0.7 && start >= 0.7) tiles.forEach((_, i) => { const x = i % cols, y = Math.floor(i / cols); turn(i, Math.PI * 2, 0.02 + (x / cols) * 0.9 + (y / lines) * 0.45 + chance(i + 90) * 0.35); }); idle -= dt; if (idle < 0) { idle = 0.7 + Math.random() * 1.6; const i = Math.floor(Math.random() * tiles.length), t = tiles[i]!; if (Math.abs(t.v) < 0.01 && !t.wait) turn(i, t.goal + Math.PI * 2); } }
    light.x += (light.tx - light.x) * (1 - Math.exp(-dt * 2.4)); light.y += (light.ty - light.y) * (1 - Math.exp(-dt * 2.4));
    tiles.forEach((t, i) => { if (t.wait > 0) { t.wait -= dt; if (t.wait <= 0) { t.wait = 0; t.goal = t.next; } } if (t.back > 0) { t.back -= dt; if (t.back <= 0) { t.back = 0; t.goal = Math.ceil(t.goal / (Math.PI * 2) - 0.01) * Math.PI * 2; } } if (!calm) { t.v += ((t.goal - t.a) * 58 - t.v * 12.5) * dt; t.a += t.v * dt; } const o = i * 4; data[o] = t.a % (Math.PI * 2); data[o + 1] = Math.min(1, Math.abs(Math.sin(t.a * 2)) * 0.8 + Math.min(0.5, Math.abs(t.v) * 0.05)); });
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, grid); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, cols, lines, gl.RGBA, gl.FLOAT, data); gl.uniform2f(u('uSize'), W, H); gl.uniform2f(u('uGrid'), cols, lines); gl.uniform2f(u('uLight'), light.x * (W / H) + Math.sin(time * 0.2) * 0.03, light.y); gl.uniform1f(u('uTile'), tile); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time); gl.drawArrays(gl.TRIANGLES, 0, 3); if (!calm) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = ''; const which = (e: PointerEvent) => { const b = root.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; light.tx = clamp(0.47 - (x / W - 0.5) * 0.35); light.ty = 0.62 - (y / H - 0.5) * 0.25; return Math.floor(y / tile) * cols + Math.floor(x / tile); };
  root.addEventListener('pointermove', (e) => { const i = which(e); if (i === over) return; over = i; const t = tiles[i]; if (calm || start < 3 || !t || t.wait || e.pointerType !== 'mouse' || (e.target as Element).closest('a')) return; if (t.back <= 0 && Math.abs(t.goal - t.a) < 0.5) t.goal += Q; t.back = 0.9; }, { signal, passive: true });
  root.addEventListener('click', (e) => { if (calm || start < 3 || (e.target as Element).closest('a')) return; const i = which(e as PointerEvent), cx = i % cols, cy = Math.floor(i / cols); tiles.forEach((t, k) => { t.back = 0; turn(k, (Math.floor(t.goal / (Math.PI * 2) + 0.01) + 1) * Math.PI * 2, 0.01 + Math.hypot((k % cols) - cx, Math.floor(k / cols) - cy) * 0.075); }); }, { signal });
  document.fonts.addEventListener('loadingdone', size, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); img.addEventListener('load', run, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root); const watch = new ResizeObserver(size); watch.observe(root); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); delete root.dataset.live; delete root.dataset.begun; };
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

const COLORS: [string, string, string] = ['#f3f3ec', '#173f9e', '#eaa21a'];

export function TurningTiles({ title = 'Fired twice', text = 'Hand painted tiles. They will outlive your kitchen.', action = { label: 'Order a sample tile', href: '#sample' }, photo = ROOSTER, colors = COLORS, rows = 7, className, style }: TurningTilesProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), head = useRef<HTMLHeadingElement>(null), foot = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([title, photo, colors]);
  useEffect(() => {
    if (!root.current || !host.current || !head.current || !foot.current) return;
    return createWall(root.current, host.current, head.current, foot.current, { photo, colors, rows: clamp(rows, 4, 14), calm });
    // \`key\` stands for the title, the photo and the colours
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, rows, calm]);

  return (
    <section ref={root} className={['tt', className].filter(Boolean).join(' ')} style={{ '--_glaze': colors[0], '--_paint': colors[1], '--_border': colors[2], ...style } as CSSProperties}>
      <div ref={host} className="tt-view"><img src={photo.src} alt={photo.alt} crossOrigin="anonymous" decoding="async" fetchPriority="high" onError={again} /></div>
      <h1 ref={head}>{title}</h1>
      <div ref={foot} className="tt-foot">{text && <p>{text}</p>}{action && <a href={action.href}>{action.label}</a>}</div>
    </section>
  );
}

export default TurningTiles;
`;export{e as default};