var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from 'react';
import './NightRoad.css';

/* ---------------------------------- Props --------------------------------- */

export interface RoadStep {
  time: string;
  title: string;
  text: string;
}

export interface NightRoadProps {
  title?: string;
  /** Three to five steps. */
  steps?: RoadStep[];
  photo?: RoadPhoto;
  /** How far the section scrolls while the light drives, in screen heights. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

export interface RoadPhoto {
  src: string;
  /** Points along the road: place in the photo from 0 to 1, size of the light, and 0 where the road is hidden. */
  road: [x: number, y: number, size: number, seen: number][];
  /** Where on the road the steps are, from 0 (start) to 1 (end). */
  stops: number[];
}

const STEPS: RoadStep[] = [
  { time: '21:00', title: 'Picked', text: 'We wait until the grapes are cool and firm. Then forty hands go in with lamps.' },
  { time: '22:30', title: 'Packed', text: 'Straight into crates, between the rows. Nothing is washed, waxed or stored.' },
  { time: '02:00', title: 'Driven', text: 'One van, one road. No warehouse on the way, so there is nowhere to wait.' },
  { time: '06:40', title: 'Delivered', text: 'On your doorstep before the coffee is ready, with the dew still on.' },
];
const PHOTO: RoadPhoto = {
  src: 'https://images.unsplash.com/photo-1770027217960-a0a09e423b77?w=2800&q=84&auto=format', stops: [0.1, 0.44, 0.81, 1],
  road: [[1, 0.589, 0.8, 1], [0.96, 0.576, 0.8, 1], [0.927, 0.565, 0.75, 1], [0.89, 0.552, 0.7, 1], [0.862, 0.544, 0.6, 1], [0.848, 0.543, 0.55, 0], [0.808, 0.549, 0.5, 0], [0.796, 0.551, 0.5, 1], [0.733, 0.559, 0.55, 1], [0.667, 0.564, 0.6, 1], [0.6, 0.57, 0.65, 1], [0.533, 0.577, 0.7, 1], [0.467, 0.585, 0.75, 1], [0.427, 0.591, 0.8, 1], [0.393, 0.599, 0.85, 1], [0.37, 0.611, 0.88, 1], [0.354, 0.633, 0.92, 1], [0.352, 0.655, 0.95, 1], [0.36, 0.68, 1, 1], [0.363, 0.7, 1.05, 1], [0.353, 0.72, 1.1, 1], [0.327, 0.736, 1.12, 1], [0.293, 0.746, 1.15, 1], [0.26, 0.75, 1.15, 1], [0.227, 0.746, 1.15, 1], [0.208, 0.733, 1.1, 1], [0.207, 0.714, 1.05, 1], [0.217, 0.694, 1, 1], [0.237, 0.669, 0.9, 1], [0.26, 0.644, 0.85, 1], [0.28, 0.629, 0.8, 1], [0.298, 0.618, 0.7, 0.4], [0.333, 0.59, 0.6, 0], [0.373, 0.562, 0.5, 0], [0.385, 0.541, 0.45, 1], [0.36, 0.528, 0.42, 1], [0.332, 0.523, 0.4, 1]],
};

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
/* uRoad holds, for every place in the photo, the nearest point of the road (r) and the distance to it (g). */
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto, uRoad; uniform vec2 uSize, uAhead; uniform vec4 uRect, uHead; uniform float uDpr, uTime, uGo, uDone, uLoad, uShape, uFoot; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float wave(float x) { float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(hash(vec2(i, 3.)), hash(vec2(i + 1., 3.)), f); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, uv = (px - uRect.xy) / uRect.zw; vec3 c = pow(texture(uPhoto, clamp(uv, .001, .999)).rgb, vec3(2.2)); float l = dot(c, vec3(.3, .55, .15)); vec2 road = texture(uRoad, uv).rg; float d = road.g;
  // Ahead of the van the road is dark. Its light is taken out of the photo and given back when the van has passed.
  float passed = smoothstep(uDone + .003, uDone - .006, road.r), close = smoothstep(.085, .012, d); vec3 cold = vec3(.50, .64, .95) * (l / (1. + l * 14.) * .85 + .001); vec3 dark = mix(c * .42, cold, close);
  float run = wave(road.r * 46. - uTime * 1.5) * .6 + wave(road.r * 130. - uTime * 3.6) * .4, core = smoothstep(.016, .002, d); vec3 lit = c * mix(1., .62 + .95 * run, core) * (1. + .25 * core);
  float land = smoothstep(.30, .40, uv.y); vec3 sky = c * mix(.62, 1.05, uGo); vec3 ground = mix(dark, lit, passed * close + (1. - close) * smoothstep(.0, 1., uGo) * .55); c = mix(sky, ground, land);
  // The headlights sweep over the rows of vines.
  vec2 q = (uv - uHead.xy) * vec2(uShape, 1.), a = uAhead; float r = length(q); vec2 f = q - a * .045 * uHead.z; vec3 raw = pow(texture(uPhoto, clamp(uv, .001, .999)).rgb, vec3(2.2)); float pool = exp(-dot(f, f) * 340. / (uHead.z * uHead.z)); float cone = smoothstep(.72, .98, dot(q / max(r, .0001), a)) * exp(-r * 15. / uHead.z) * smoothstep(.0, .012, r); c += raw / (.10 + l) * vec3(1., .80, .50) * (pool * .16 + cone * .30) * uHead.w;
  float s = .0042 * uHead.z; vec2 n = vec2(-a.y, a.x) * s * .75; float lamp = s * s / (dot(q - n, q - n) + s * s * .22) + s * s / (dot(q + n, q + n) + s * s * .22); c += vec3(1., .86, .62) * (lamp * .42 + .0016 * uHead.z / (r * r + .004) * .22) * uHead.w; c += vec3(1., .5, .2) * .0010 / (d * d + .004) * passed * .10 * land;
  // Stars, the red lamp on the tower, and the morning.
  float up = 1. - land; vec2 g = floor(uv * vec2(260., 173.)), h = fract(uv * vec2(260., 173.)) - .5; float star = step(.985, hash(g)) * smoothstep(.30, .05, length(h)) * smoothstep(.27, .12, uv.y) * (.5 + .5 * sin(uTime * (1. + hash(g + 5.) * 2.) + hash(g + 9.) * 6.28)); c += vec3(.8, .9, 1.) * star * .34 * (1. - smoothstep(.55, 1., uGo));
  float morning = smoothstep(.62, 1., uGo); vec2 e = (uv - vec2(.83, .365)) * vec2(uShape * .62, 1.); float clear = smoothstep(.012, .05, l) * smoothstep(.40, .33, uv.y); c += (vec3(1., .42, .16) * exp(-abs(e.y) * 9.) + vec3(.9, .32, .30) * exp(-abs(e.y) * 4.) * .35) * exp(-e.x * e.x * 1.6) * morning * .62 * clear * up; c += raw * vec3(1., .66, .46) * morning * .55 * land * smoothstep(.95, .35, uv.y);
  vec2 t = (uv - vec2(.279, .222)) * vec2(uShape, 1.); c += vec3(1., .10, .14) * .00012 / (dot(t, t) + .00016) * (.35 + .65 * smoothstep(-.2, .6, sin(uTime * 1.9))) * .32;
  vec2 y = px / uSize; c *= 1. - .30 * smoothstep(.35, .0, y.y) * (1. - morning * .3); c *= 1. - .86 * smoothstep(uFoot - .10, uFoot + .16, y.y); c *= smoothstep(1., .93, uv.y); c *= uLoad; c = c * (1. + c * .1) / (1. + c * .24); o = vec4(pow(max(c, 0.), vec3(1. / 2.2)) + (hash(gl_FragCoord.xy + fract(uTime)) - .5) / 120., 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function createRoad(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { photo: RoadPhoto; length: number; calm: boolean; onStep: (i: number) => void }) {
  const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!context) return null; const gl: WebGL2RenderingContext = context;
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); gl.deleteShader(s); } gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const names = new Map<string, WebGLUniformLocation | null>(), at = (n: string) => { if (!names.has(n)) names.set(n, gl.getUniformLocation(program, n)); return names.get(n) ?? null; };
  const { photo, length, calm, onStep } = options, { stops } = photo, img = host.querySelector('img')!, signs = [...stage.querySelectorAll<HTMLElement>('.nr-sign')], stop = new AbortController(), { signal } = stop; for (let i = 0; i < 2; i++) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([10, 12, 18, 255])); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v); } gl.uniform1i(at('uPhoto'), 0); gl.uniform1i(at('uRoad'), 1);
  let W = 1, H = 1, shape = 1.5, frame = 0, before = 0, time = calm ? 6 : 0, go = 0, shown = 0, light = calm ? 1 : 0, step = -1, loaded = false, visible = false, dead = false, foot = 1; const list = stage.querySelector('ol')!, low = Math.max(...photo.road.map((p) => p[1])) + 0.035; const cam = { x: -1, tx: 0, ty: 0, mx: 0, my: 0 };

  // A smooth line through the points, cut into equal pieces.
  type Spot = [number, number, number, number]; const raw: Spot[] = [], line: Spot[] = [], COUNT = 160; { const p = photo.road, get = (i: number) => p[clamp(i, 0, p.length - 1)]!; for (let i = 0; i < p.length - 1; i++) for (let j = 0; j < 10; j++) { const t = j / 10, a = get(i - 1), b = get(i), c = get(i + 1), e = get(i + 2), mix = (k: 0 | 1 | 2 | 3) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + e[k]) * t * t * t); raw.push([mix(0), mix(1), mix(2), clamp(mix(3))]); } raw.push([...get(p.length - 1)]); }
  const lay = () => { const far = [0]; for (let i = 1; i < raw.length; i++) far.push(far[i - 1]! + Math.hypot((raw[i]![0] - raw[i - 1]![0]) * shape, raw[i]![1] - raw[i - 1]![1])); const total = far[far.length - 1]!; line.length = 0; for (let i = 0, j = 0; i <= COUNT; i++) { const want = (i / COUNT) * total; while (j < raw.length - 2 && far[j + 1]! < want) j++; const a = raw[j]!, b = raw[j + 1]!, t = clamp((want - far[j]!) / Math.max(1e-6, far[j + 1]! - far[j]!)); line.push([0, 1, 2, 3].map((k) => a[k]! + (b[k]! - a[k]!) * t) as Spot); }
    const w = 480, h = Math.round(w / shape), data = new Float32Array(w * h * 2); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const px = ((x + 0.5) / w) * shape, py = (y + 0.5) / h; let best = 9, where = 0; for (let i = 0; i < COUNT; i++) { const a = line[i]!, b = line[i + 1]!, ax = a[0] * shape, dx = b[0] * shape - ax, dy = b[1] - a[1], t = clamp(((px - ax) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy + 1e-9)), ex = px - ax - dx * t, ey = py - a[1] - dy * t, q = ex * ex + ey * ey; if (q < best) { best = q; where = (i + t) / COUNT; } } data[(y * w + x) * 2] = where; data[(y * w + x) * 2 + 1] = Math.sqrt(best); }
    gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, w, h, 0, gl.RG, gl.FLOAT, data); };
  const spot = (t: number): Spot => { const f = clamp(t) * COUNT, i = Math.min(COUNT - 1, Math.floor(f)), a = line[i]!, b = line[i + 1]!; return [0, 1, 2, 3].map((k) => a[k]! + (b[k]! - a[k]!) * (f - i)) as Spot; };
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(at('uSize'), W, H); gl.uniform1f(at('uDpr'), dpr); root.style.height = calm ? '' : \`\${H * (1 + length)}px\`; foot = list.getBoundingClientRect().top - stage.getBoundingClientRect().top; gl.uniform1f(at('uFoot'), foot / H); cam.x = -1; read(); run(); };
  /** The van waits a moment at every stop. */
  const read = () => { const b = root.getBoundingClientRect(); go = calm ? 1 : clamp(-b.top / Math.max(1, (b.height - H) * 0.94)); };
  const drive = (v: number) => { const n = stops.length, f = clamp(v) * n, i = Math.min(n - 1, Math.floor(f)), from = i ? stops[i - 1]! : 0.015, t = clamp((f - i) / 0.72), e = t * t * (3 - 2 * t); return from + (stops[i]! - from) * e; };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; if (!loaded && img.complete && img.naturalWidth) { loaded = true; shape = img.naturalWidth / img.naturalHeight; gl.activeTexture(gl.TEXTURE0); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } catch { finish(); return; } gl.uniform1f(at('uShape'), shape); lay(); } if (!loaded) { run(); return; }
    if (!calm) time += dt; light = Math.min(1, light + dt / 1.2); shown = calm ? 1 : shown + (go - shown) * (1 - Math.exp(-dt * 5)); const done = calm ? 1 : drive(shown), p = spot(done), a = spot(done - 0.006), b = spot(done + 0.006), dx = (b[0] - a[0]) * shape, dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1;
    // The camera comes a little closer. On a tall screen it travels with the van.
    const h = Math.max(H, W / shape) * (1.06 + 0.05 * shown), w = h * shape, k = cam.x < 0 || calm ? 1 : 1 - Math.exp(-dt * 3.2), aim = calm ? 0.36 : w > W * 1.35 ? p[0] : 0.5 + (p[0] - 0.5) * 0.35; cam.x = cam.x < 0 ? aim : cam.x + (aim - cam.x) * k; cam.mx += (cam.tx - cam.mx) * (1 - Math.exp(-dt * 3)); const left = clamp(W / 2 - cam.x * w - cam.mx * 14, W - w, 0), top = Math.min((H - h) * (w > W * 1.35 ? 0.5 : 0.86), foot - low * h); // The road stays above the list.
    gl.uniform4f(at('uRect'), left, top, w, h); gl.uniform4f(at('uHead'), p[0], p[1], p[2], p[3]); gl.uniform2f(at('uAhead'), dx / m, dy / m); gl.uniform1f(at('uTime'), time); gl.uniform1f(at('uGo'), shown); gl.uniform1f(at('uDone'), done); gl.uniform1f(at('uLoad'), light * light * (3 - 2 * light)); gl.drawArrays(gl.TRIANGLES, 0, 3);
    signs.forEach((s, i) => { const q = spot(stops[i] ?? 1), x = left + q[0] * w, y = top + q[1] * h; s.style.transform = \`translate(\${clamp(x, 44, W - 44).toFixed(1)}px, \${y.toFixed(1)}px)\`; s.toggleAttribute('data-on', done >= (stops[i] ?? 1) - 0.012 && x > -20 && x < W + 20); }); const n = calm ? -1 : Math.min(stops.length - 1, Math.floor(shown * stops.length)); if (n !== step) { step = n; onStep(n); } root.dataset.begun = ''; if (!calm) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : ''; img.addEventListener('load', run, { signal }); addEventListener('scroll', () => { read(); run(); }, { passive: true, signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); document.fonts.addEventListener('loadingdone', size, { signal }); if (!calm) stage.addEventListener('pointermove', (e) => { cam.tx = e.clientX / W - 0.5; }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(stage); const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { img.loading = 'eager'; soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root); const watch = new ResizeObserver(size); watch.observe(stage); size();
  function finish() { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.height = ''; delete root.dataset.live; delete root.dataset.begun; onStep(-1); } canvas.addEventListener('webglcontextlost', finish);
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

export function NightRoad({ title = 'Picked tonight, yours by morning', steps = STEPS, photo = PHOTO, length = 3.4, className, style }: NightRoadProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), [calm, setCalm] = useState(false), [step, setStep] = useState(-1), count = steps.length, key = JSON.stringify(photo);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (!root.current || !stage.current || !host.current) return; const p = JSON.parse(key) as RoadPhoto, stops = p.stops.length === count ? p.stops : Array.from({ length: count }, (_, i) => (i + 1) / count);
    return createRoad(root.current, stage.current, host.current, { photo: { ...p, stops }, length, calm, onStep: setStep }) ?? undefined;
  }, [key, count, length, calm]);

  return (
    <section ref={root} className={['nr', className].filter(Boolean).join(' ')} style={{ '--_n': count, ...style } as CSSProperties}>
      <div ref={stage} className="nr-stage">
        <div ref={host} className="nr-view" aria-hidden="true"><img src={photo.src} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
        <h2>{title}</h2>
        <div className="nr-signs" aria-hidden="true">{steps.map((s) => <span key={s.time + s.title} className="nr-sign"><b>{s.time}</b></span>)}</div>
        <ol>{steps.map((s, i) => <li key={s.time + s.title} data-on={i === step ? '' : undefined} data-past={i < step ? '' : undefined}><time>{s.time}</time><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
      </div>
    </section>
  );
}

export default NightRoad;
`;export{e as default};