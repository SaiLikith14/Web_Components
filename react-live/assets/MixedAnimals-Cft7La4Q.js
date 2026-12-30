var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode, type SyntheticEvent } from 'react';
import './MixedAnimals.css';

/* ---------------------------------- Props --------------------------------- */

export interface MixedAnimal {
  /** The name in three pieces, one for each part of the face. */
  name: [top: string, middle: string, bottom: string];
  src: string;
  alt: string;
  /** The point between the eyes in the photo, from 0 to 1. */
  eyes: [x: number, y: number];
  /** How much larger than the page the photo is, across and down. */
  zoom?: [x: number, y: number];
  /** Colour of the page with the name. */
  color?: string;
}

export interface MixedAnimalsProps {
  title?: string;
  text?: ReactNode;
  button?: string;
  /** Three to eight animals that look straight into the camera. */
  animals?: MixedAnimal[];
  /** The animals at the start, for the top, the middle and the bottom. */
  start?: [number, number, number];
  className?: string;
  style?: CSSProperties;
}

const url = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=1500&q=82&auto=format\`;
const ANIMALS: MixedAnimal[] = [
  { name: ['Go', 'ril', 'la'], src: url('1692092433090-6e70f1602b1b'), alt: 'A gorilla', eyes: [0.485, 0.47], zoom: [1.5, 1.62], color: '#ffc62e' },
  { name: ['Al', 'pa', 'ca'], src: url('1575231792603-9ddd4742bba6'), alt: 'An alpaca', eyes: [0.51, 0.385], zoom: [1.4, 1.66], color: '#ff7a59' },
  { name: ['Kan', 'ga', 'roo'], src: url('1614398306313-aa5a4c465e9e'), alt: 'A kangaroo', eyes: [0.5, 0.42], zoom: [1.46, 1.6], color: '#7fd1ae' },
  { name: ['Ti', 'ge', 'r'], src: url('1640957507202-6e5ad7cd3365'), alt: 'A tiger', eyes: [0.5, 0.335], zoom: [1.02, 1.02], color: '#8fc7ff' },
];

/* ---------------------------------- Shader --------------------------------- */

const TALL = 1.25, CUTS = [0, 0.275, 0.53, 1] as const, STEPS = 24;
const VERTEX = \`#version 300 es
precision highp float;
layout(location = 0) in vec4 aAt; // way along the page, x, z, lean
uniform vec2 uSize, uMid; uniform vec4 uRow; uniform float uPage, uLift; uniform highp int uPart; out vec2 vUv; out float vLean;
void main() {
  float down = float(gl_VertexID & 1); vec3 p; vLean = aAt.w;
  if (uPart == 2) { vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1); vUv = mix(uRow.xy, uRow.zw, q); p = vec3(vUv, 0.); }
  else { vUv = vec2(aAt.x, mix(uRow.x, uRow.y, down)); p = vec3(aAt.y, (vUv.y - .5) * \${TALL}, aAt.z + uLift); }
  float w = 1. - p.z / 4.6; vec2 s = uMid + p.xy * uPage / w; gl_Position = vec4((s.x / uSize.x * 2. - 1.) * w, (1. - s.y / uSize.y * 2.) * w, (uPart == 2 ? 0. : -p.z * .5) * w, w);
}\`;
const FRAGMENT = \`#version 300 es
precision highp float;
in vec2 vUv; in float vLean; uniform sampler2D uPhoto, uWords; uniform highp int uPart; uniform vec4 uRow, uFit, uShade; uniform vec3 uColor; uniform float uCell, uPage, uCells, uDark; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float box(vec2 p, vec2 h, float r) { vec2 b = abs(p) - h + r; return length(max(b, 0.)) + min(max(b.x, b.y), 0.) - r; }
void main() {
  float px = 1. / uPage;
  if (uPart == 2) { // the ground shadow, then the wire
    if (uCell < .5) { float d = box(vUv - vec2(0., .035), vec2(1., \${(TALL / 2).toFixed(4)}), .03); float a = .42 * smoothstep(.11, -.05, d) + .3 * smoothstep(.02, -.01, d); float e = box(vUv, vec2(1.012, \${(TALL / 2 + 0.012).toFixed(4)}), .025); vec3 c = vec3(.12, .09, .2) * (.8 + .4 * noise(vUv * 300.)); float b = smoothstep(px, -px, e); o = vec4(c * b, max(b, a * uDark)); return; }
    float n = 26., y = (vUv.y / \${TALL} + .5) * n, k = fract(y) - .5; float row = floor(y); if (row < 0. || row >= n) discard; vec2 q = vec2(vUv.x / .043, k * 1.); float a = 0.; vec3 c = vec3(0.); for (int j = 0; j < 2; j++) { float m = q.y + (j == 0 ? -.13 : .13) + .05 * q.x; float r = .075, d = abs(m) - r; float in_ = smoothstep(.02, -.02, d) * smoothstep(1.02, .98, abs(q.x)); float t = m / r, arch = sqrt(max(0., 1. - q.x * q.x)); vec3 metal = vec3(.2) + .55 * pow(max(0., 1. - abs(t + .25)), 1.6) + .5 * pow(max(0., 1. - abs(q.x + .3) * 1.7), 3.); c = mix(c, metal * (.45 + .6 * arch), in_); a = max(a, in_); } float sh = smoothstep(.34, .1, abs(q.y - .1)) * smoothstep(1.25, .7, abs(q.x)) * .35; o = vec4(c * a, max(a, sh)); return;
  }
  float u = vUv.x, v = (vUv.y - .5) * \${TALL}, y0 = (uRow.x - .5) * \${TALL}, y1 = (uRow.y - .5) * \${TALL}; bool front = uPart == 0; vec2 c0 = vec2(.5, (y0 + y1) * .5), h = vec2(.5, (y1 - y0) * .5 - .0022); float d = box(vec2(u, v) - c0, h, .016); if (d > 0.) discard;
  float holes = (vUv.y * 26.), hk = fract(holes) - .5; if (box(vec2(u - .028, hk / 26. * \${TALL}), vec2(.011, .014), .004) < 0.) { o = vec4(vec3(.1, .08, .15), 1.); return; }
  vec3 paper = vec3(.985, .975, .95) * (.975 + .04 * noise(vec2(u, v) * 420.)), c;
  if (front) { vec2 uv = uFit.xy + (vec2(u, vUv.y * \${TALL}) - vec2(.5, .45)) / uFit.zw; c = texture(uPhoto, uv).rgb; c = mix(paper, c, smoothstep(.054 - px, .054 + px, u) * smoothstep(.978 + px, .978 - px, u) * smoothstep(-.022 + px, -.022 - px, max(-v - \${TALL / 2}, v - \${TALL / 2}))); }
  else { c = uColor * (.97 + .05 * noise(vec2(u, v) * 420.)); float q = 1. - u; vec2 w = vec2((mod(uCell, 3.) + q) / 3., (floor(uCell / 3.) + clamp((vUv.y - uRow.x) / (uRow.y - uRow.x), 0., 1.)) / uCells); c = mix(c, vec3(.09, .06, .16), texture(uWords, w).r * .96); }
  vec3 n = vec3(-sin(vLean), 0., cos(vLean)); if (!front) n = -n; float lit = .55 + .52 * max(0., dot(n, normalize(vec3(-.38, .0, .92)))); c *= lit; c *= 1. - .38 * exp(-max(0., u - .03) * 17.) ; c += .05 * pow(max(0., dot(n, normalize(vec3(.3, 0., .95)))), 40.);
  c *= 1. - uShade.z * smoothstep(uShade.x + uShade.w, uShade.x - uShade.w * .3, u); o = vec4(c, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), PI = Math.PI, wrap = (i: number, n: number) => ((i % n) + n) % n;
interface Flight { page: number; a: number; v: number; wait: number; held: boolean; }

function createBook(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { animals: MixedAnimal[]; start: number[]; calm: boolean; onTurn: (row: number, page: number) => void }) {
  const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, depth: true, powerPreference: 'high-performance' });
  if (!context) return null; const gl: WebGL2RenderingContext = context;
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The book could not be drawn'); return null; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const places = new Map<string, WebGLUniformLocation | null>(), at = (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(program, n)); return places.get(n) ?? null; }; gl.uniform1i(at('uPhoto'), 0); gl.uniform1i(at('uWords'), 1); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL);
  const { animals, calm } = options, N = animals.length, stop = new AbortController(), { signal } = stop, imgs = [...host.querySelectorAll('img')], pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, words = gl.createTexture(), jobs = new Set(animals.map((_, i) => i)), curve = new Float32Array((STEPS + 1) * 8), dyes = animals.map((a) => { pen.fillStyle = a.color ?? '#ffc62e'; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255] as const; }), fits = animals.map(() => [0.5, 0.5, 1, 1] as [number, number, number, number]);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, curve.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.activeTexture(gl.TEXTURE0); const photos = animals.map(() => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([60, 52, 72, 255])); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); return t; });
  let W = 1, H = 1, P = 300, cx = 0, cy = 0, frame = 0, before = 0, visible = false, dead = false, begun = false, small = false; const pages = options.start.map((s) => s + N * 2), flights: Flight[][] = [[], [], []];

  function write() { const c = 512, g = pen, css = getComputedStyle(root.querySelector('h2')!); g.canvas.width = c * 3; g.canvas.height = N * 220; g.fillStyle = '#000'; g.fillRect(0, 0, c * 3, N * 220); g.fillStyle = '#fff'; g.textAlign = 'right'; g.textBaseline = 'alphabetic'; animals.forEach((a, i) => a.name.forEach((t, r) => { const band = (CUTS[r + 1]! - CUTS[r]!) * TALL * c, sy = 220 / band; g.save(); g.translate((r + 1) * c, i * 220); g.scale(1, sy); g.font = \`\${css.fontWeight} 100px \${css.fontFamily}\`; const m = g.measureText(t), up = m.actualBoundingBoxAscent, tall = up + m.actualBoundingBoxDescent, px = 100 * Math.min(2.4, (band * 0.76) / tall, (c * (small ? 0.4 : 0.84)) / m.width); g.font = \`\${css.fontWeight} \${px}px \${css.fontFamily}\`; g.fillText(t, -c * 0.085, band / 2 + ((up - tall / 2) * px) / 100); g.restore(); })); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, words); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, g.canvas); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); run(); }
  function size() { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3e6 / (W * H))), tall = W / H < 1.35 && W < 768; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); if (tall !== small) { small = tall; write(); } P = Math.min(tall ? W * 0.64 : W * 0.44, (H * 0.88) / TALL); cx = tall ? W - P - W * 0.035 : W / 2; cy = H * 0.485; for (const [k, v] of [['--_p', P], ['--_cx', cx], ['--_cy', cy]] as const) root.style.setProperty(k, \`\${v}px\`); run(); }
  const upload = (i: number) => { const img = imgs[i], a = animals[i]!; if (!img?.complete || !img.naturalWidth) return false; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, photos[i]!); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { return true; } gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); const [zx, zy] = a.zoom ?? [1.3, 1.3]; fits[i] = [a.eyes[0], a.eyes[1], zx, (zy * img.naturalHeight) / img.naturalWidth]; return true; };

  /** Bends a page: \`a\` is 0 on the right side and half a turn on the left. */
  const bend = (a: number, v: number) => { const c = -Math.sin(a) * 0.75 - clamp(v * 0.07, -0.6, 0.6) * Math.sin(a); let x = 0, z = 0, reach = 0; for (let i = 0; i <= STEPS; i++) { const u = i / STEPS, lean = a + c * (u - 0.25) * 1.2; curve.set([u, x, z, lean, u, x, z, lean], i * 8); if (Math.abs(x) > Math.abs(reach)) reach = x; x += Math.cos(lean) / STEPS; z = Math.max(0, z + Math.sin(lean) / STEPS); } return reach; };
  const draw = (row: number, front: boolean, animal: number, lift: number, shade: [number, number]) => { gl.bufferSubData(gl.ARRAY_BUFFER, 0, curve); gl.uniform1i(at('uPart'), front ? 0 : 1); gl.uniform4f(at('uRow'), CUTS[row]!, CUTS[row + 1]!, 0, 0); gl.uniform1f(at('uLift'), lift); gl.uniform4f(at('uShade'), shade[0], 1, shade[1], 0.09); if (front) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, photos[animal]!); gl.uniform4f(at('uFit'), ...fits[animal]!); } else { gl.uniform3f(at('uColor'), ...dyes[animal]!); gl.uniform1f(at('uCell'), animal * 3 + row); } gl.drawArrays(gl.TRIANGLE_STRIP, 0, (STEPS + 1) * 2); };

  const go = (row: number, to: number, wait = 0) => { const list = flights[row]!, now = pages[row]!; if (to === now) return; const up = to > now; for (let p = up ? now : now - 1, i = 0; up ? p < to : p >= to; p += up ? 1 : -1, i++) { const has = list.find((f) => f.page === p); if (has) { has.held = false; has.wait = 0; } else list.push({ page: p, a: up ? 0 : PI, v: 0, wait: wait + i * 0.13, held: false }); } pages[row] = to; if (calm) list.length = 0; options.onTurn(row, wrap(to, N)); run(); };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; let busy = jobs.size > 0; for (const i of jobs) if (upload(i)) { jobs.delete(i); break; } if (!begun && !jobs.size) { begun = true; root.dataset.begun = ''; }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform2f(at('uSize'), W, H); gl.uniform2f(at('uMid'), cx, cy); gl.uniform1f(at('uPage'), P); gl.uniform1f(at('uCells'), N); gl.uniform1f(at('uDark'), 1); gl.disable(gl.DEPTH_TEST); gl.uniform1i(at('uPart'), 2); gl.uniform1f(at('uCell'), 0); gl.uniform4f(at('uRow'), -1.5, -1.05, 1.5, 1.05); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.enable(gl.DEPTH_TEST);
    for (let row = 0; row < 3; row++) {
      const list = flights[row]!, n = pages[row]!; for (let i = list.length - 1; i >= 0; i--) { const f = list[i]!; if (f.held) { busy = true; continue; } if (f.wait > 0) { f.wait -= dt; busy = true; continue; } const goal = f.page < n ? PI : 0; f.v += ((goal - f.a) * 34 - f.v * 8.6) * dt; f.a += f.v * dt; if (f.a > PI) { f.a = PI; f.v *= -0.2; } if (f.a < 0) { f.a = 0; f.v *= -0.2; } if (Math.abs(goal - f.a) < 0.004 && Math.abs(f.v) < 0.05) list.splice(i, 1); else busy = true; }
      const right = list.length ? Math.max(...list.map((f) => f.page)) + 1 : n, left = list.length ? Math.min(...list.map((f) => f.page)) : n; let sr: [number, number] = [0, 0], sl: [number, number] = [0, 0]; for (const f of list) { const r = bend(f.a, f.v), dim = 0.5 * Math.min(1, Math.sin(clamp(f.a, 0, PI)) * 3); if (r > 0 && r > sr[0] - 0.05) sr = [r + 0.07 * Math.sin(f.a), Math.max(sr[1], dim)]; if (r < 0 && -r > sl[0] - 0.05) sl = [-r + 0.02, Math.max(sl[1], dim * 0.75)]; }
      bend(0, 0); draw(row, true, wrap(right, N), 0, sr); bend(PI, 0); draw(row, false, wrap(left, N), 0, sl);
      for (const f of list) { bend(f.a, f.v); const front = Math.cos(f.a) > 0, lift = 0.002 + 0.0012 * (front ? right - f.page : f.page - left + 1); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); draw(row, true, wrap(f.page, N), lift, [0, 0]); gl.cullFace(gl.FRONT); draw(row, false, wrap(f.page + 1, N), lift, [0, 0]); gl.disable(gl.CULL_FACE); }
    }
    gl.disable(gl.DEPTH_TEST); gl.uniform1i(at('uPart'), 2); gl.uniform1f(at('uCell'), 1); gl.uniform4f(at('uRow'), -0.056, -TALL / 2, 0.056, TALL / 2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); if (busy) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = ''; document.fonts.addEventListener('loadingdone', write, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); imgs.forEach((q) => q.addEventListener('load', run, { signal }));
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(stage); const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { imgs.forEach((q) => { q.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root); const watch = new ResizeObserver(size); watch.observe(stage); size(); write();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); for (const k of ['live', 'begun']) delete root.dataset[k]; };
  canvas.addEventListener('webglcontextlost', finish);
  return {
    turn(row: number, by: number) { go(row, pages[row]! + by); },
    mix(turns: number) { for (let r = 0; r < 3; r++) go(r, pages[r]! + turns * N + 1 + Math.floor(Math.random() * (N - 1)), r * 0.1); },
    /** Holds a page and moves it with the finger. */
    hold(row: number, x: number): ((x: number | null, speed?: number) => void) | null {
      if (calm) return null; const list = flights[row]!, n = pages[row]!, side = x > cx, page = side ? n : n - 1; let f = list.find((q) => q.page === page); if (!f) { f = { page, a: side ? 0 : PI, v: 0, wait: 0, held: true }; list.push(f); } const mine = f; mine.held = true; mine.wait = 0; run(); const grab = Math.max(0.35, Math.abs(x - cx) / P);
      return (to, speed = 0) => { if (to !== null) { const a = Math.acos(clamp((to - cx) / P / grab, -1, 1)); mine.v = 0; mine.a = a; run(); return; } mine.held = false; mine.v = clamp(-speed * 5, -9, 9); const over = mine.a - speed * 0.5 > PI / 2; if (over !== mine.page < pages[row]!) { pages[row] = over ? mine.page + 1 : mine.page; options.onTurn(row, wrap(pages[row]!, N)); } run(); };
    },
    destroy() { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

const PARTS = ['top', 'middle', 'bottom'] as const;

export function MixedAnimals({ title = 'Nobody has seen this one yet', text = 'Turn the pages, or let the book decide.', button = 'Mix again', animals = ANIMALS, start = [2, 0, 1], className, style }: MixedAnimalsProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), book = useRef<ReturnType<typeof createBook>>(null), dragged = useRef(false), [calm, setCalm] = useState(false), [now, setNow] = useState<number[]>(start), key = JSON.stringify([animals, start]);
  const name = now.map((a, r) => animals[wrap(a, animals.length)]!.name[r]!).join('').toLowerCase().replace(/^./, (c) => c.toUpperCase());
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (!root.current || !stage.current || !host.current) return; const [list, first] = JSON.parse(key) as [MixedAnimal[], number[]]; setNow(first); const el = root.current, b = createBook(el, stage.current, host.current, { animals: list, start: first, calm, onTurn: (r, p) => setNow((n) => n.map((v, i) => (i === r ? p : v))) }); book.current = b; if (!b) return;
    let timer = 0; const seen = new IntersectionObserver(([e]) => { if (!e?.isIntersecting) return; seen.disconnect(); if (calm) return; const wait = () => { timer = window.setTimeout(() => (el.dataset.begun === '' ? b.mix(1) : wait()), 350); }; wait(); }, { threshold: 0.55 }); seen.observe(stage.current);
    return () => { clearTimeout(timer); seen.disconnect(); b.destroy(); book.current = null; };
  }, [key, calm]);
  const press = (row: number) => (e: PointerEvent<HTMLButtonElement>) => {
    dragged.current = false; if (e.button) return; const box = stage.current!.getBoundingClientRect(), x0 = e.clientX - box.left; let move: ReturnType<NonNullable<ReturnType<typeof createBook>>['hold']> = null, last = x0, t = e.timeStamp, speed = 0; const stop = new AbortController(), { signal } = stop;
    addEventListener('pointermove', (q) => { const x = q.clientX - box.left; if (!move) { if (Math.abs(x - x0) < 7) return; dragged.current = true; move = book.current?.hold(row, x0) ?? null; } speed = speed * 0.6 + ((x - last) / Math.max(1, q.timeStamp - t)) * 0.4; last = x; t = q.timeStamp; move?.(x); }, { signal });
    for (const k of ['pointerup', 'pointercancel'] as const) addEventListener(k, () => { move?.(null, speed); stop.abort(); }, { signal });
  };

  return (
    <section ref={root} className={['ma', className].filter(Boolean).join(' ')} style={style}>
      <header><div><h2>{title}</h2>{text && <p>{text}</p>}</div><button type="button" className="ma-mix" onClick={() => book.current?.mix(1)}>{button}</button></header>
      <div ref={stage} className="ma-stage">
        <div ref={host} className="ma-view" aria-hidden="true">{animals.map((a) => <figure key={a.src}><img src={a.src} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" draggable={false} onError={again} /><figcaption>{a.name.join('')}</figcaption></figure>)}</div>
        <div className="ma-turn">{PARTS.map((p, r) => <div key={p} style={{ '--_t': CUTS[r], '--_b': CUTS[r + 1] } as CSSProperties}>{([['Previous', -1], ['Next', 1]] as const).map(([w, by]) => <button key={w} type="button" aria-label={\`\${w} \${p} part\`} onPointerDown={press(r)} onClick={() => { if (dragged.current) dragged.current = false; else book.current?.turn(r, by); }} />)}</div>)}</div>
      </div>
      <p className="ma-name" aria-live="polite">{name}</p>
    </section>
  );
}

export default MixedAnimals;
`;export{e as default};