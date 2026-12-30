var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './PetrolPump.css';

/* ---------------------------------- Props --------------------------------- */

export interface Reading {
  /** A whole number. */
  value: number;
  /** Number of wheels, at most 7. Empty places show a zero. */
  wheels?: number;
  label: string;
  text?: ReactNode;
}

export interface PetrolPumpProps {
  title?: string;
  /** One to four key figures. */
  readings?: Reading[];
  /** Button that runs the counters once more. */
  again?: string;
  /** Photo of the painted metal. */
  metal?: string;
  /** Colours of the wheels: paper, ink, and the last wheel. */
  wheels?: [paper: string, ink: string, last: string];
  /** Seconds until the counters stand still. */
  seconds?: number;
  className?: string;
  style?: CSSProperties;
}

const READINGS: Reading[] = [
  { value: 48210, wheels: 6, label: 'Punctures mended', text: 'Most of them on a Monday morning.' },
  { value: 1936, wheels: 6, label: 'Bikes saved from the skip', text: 'Every one of them is on the road again.' },
  { value: 27, wheels: 6, label: 'Years on the same corner', text: 'With the same kettle, too.' },
];
const WHEELS: [string, string, string] = ['#f4ecd8', '#15140f', '#c8281c'];

/* ---------------------------------- Shader --------------------------------- */

const ROWS = 4, MOST = 7;
const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uMetal, uDigits; uniform vec2 uSize, uFit, uEye; uniform float uDpr; uniform vec4 uBox[\${ROWS}]; uniform float uCount[\${ROWS}], uTurn[\${ROWS * MOST}], uFast[\${ROWS * MOST}]; uniform vec3 uPaper, uInk, uLast; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float box(vec2 p, vec2 h, float r) { vec2 b = abs(p) - h + r; return length(max(b, 0.)) + min(max(b.x, b.y), 0.) - r; }
vec3 paint(vec2 p) { return pow(texture(uMetal, (p / uSize - .5) * uFit + .5).rgb, vec3(2.2)); }
vec3 chrome(float a, float g) { float s = sin(a); vec3 c = mix(vec3(.05, .06, .07), vec3(.75, .82, .88), smoothstep(-.1, .9, s)); c = mix(c, vec3(.42, .36, .28), smoothstep(.0, -.55, s) * .8); c += pow(max(0., cos(a - 2.1)), 30.) * 1.1; return c * (.85 + .3 * g); }
void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; vec3 c = paint(p); float relief = dot(paint(p + vec2(1.2, 1.4)) - c, vec3(.4)); c *= 1. + clamp(relief * 1.6, -.35, .35); vec2 q = p / uSize; float glow = 1.12 - .55 * length((q - vec2(.36, .2)) * vec2(.9, .8)); c *= glow; 
  for (int r = 0; r < \${ROWS}; r++) { vec4 b = uBox[r]; if (b.z < 1.) continue; vec2 h = b.zw * .5, m = b.xy + h, a = p - m; float rim = clamp(b.w * .085, 7., 17.), rad = rim * 1.1, d = box(a, h, rad), out_ = d - rim;
    if (out_ > 0.) { c *= 1. - .5 * smoothstep(rim * 2.2, 0., box(a - vec2(rim * .3, rim * .7), h + rim, rad + rim)); continue; }
    float aa = 1. / uDpr;
    if (d > 0.) { float k = d / rim; vec2 g = normalize(vec2(box(a + vec2(.5, 0.), h, rad) - box(a - vec2(.5, 0.), h, rad), box(a + vec2(0., .5), h, rad) - box(a - vec2(0., .5), h, rad))); float bend = (k - .5) * 2.; float tilt = -g.y * bend * .9 - g.x * bend * .5; vec3 s = chrome(1.1 + tilt * 2.4, noise(p * vec2(.03, .5))); s *= smoothstep(0., .14, k) * smoothstep(1.02, .88, k) * .75 + .25; c = mix(c, s, smoothstep(aa, -aa, out_)); continue; }
    float n = uCount[r], w = b.z / n, x = p.x - b.x, i = clamp(floor(x / w), 0., n - 1.), u = x / w - i, v = clamp(a.y / h.y, -1., 1.), ang = asin(v * .94), side = min(u, 1. - u) * w; int id = r * \${MOST} + int(i); float turn = uTurn[id], fast = min(uFast[id], 1.6); bool last = i > n - 1.5;
    float ink = 0.; for (int j = 0; j < 13; j++) { float at = turn + ang * .86 + (float(j) - 6.5 + hash(p + float(j))) / 13. * fast, cell = mod(floor(at + .5), 10.), f = at + .5 - floor(at + .5); ink += texture(uDigits, vec2((u - .5) * 1.12 + .5, (cell + f) / 10.)).r; } ink /= 13.;
    vec3 body = last ? uLast : uPaper, mark = last ? uPaper : uInk; float dirt = noise(vec2(x * .02 + i * 7., turn * 3. + ang * 5.)) * .5 + noise(vec2(x * .35, (turn + ang * .86) * 40.)) * .5; body *= .86 + .2 * dirt; vec3 s = mix(body, mark, ink * (.93 + .07 * dirt)); float lit = pow(max(0., cos(ang + .18)), 1.15); s *= .06 + 1.02 * lit; s += vec3(.9, .95, 1.) * .1 * pow(max(0., cos(ang + .62)), 40.);
    float gap = max(1.3, w * .018); s *= mix(.12, 1., smoothstep(gap * .4, gap * 1.5, side)); s *= 1. - .35 * smoothstep(gap * 6., gap, u * w); // the slot between two wheels, one throws a shadow on the next
    float inner = -box(a - vec2(0., 0.), h, rad); s *= .38 + .62 * smoothstep(0., rim * 1.5, inner); s *= 1. - .55 * smoothstep(h.y * .5, 0., p.y - b.y - 1.) ;
    vec2 g = a / h; float sheen = smoothstep(.02, 0., abs(g.x * h.x / h.y * .42 + g.y + .1 - uEye.x * .5) - .26) * .055 + smoothstep(.02, 0., abs(g.x * h.x / h.y * .42 + g.y - .62 - uEye.x * .5) - .07) * .045; s += sheen * vec3(.85, .95, 1.); s += .02 * smoothstep(.62, .95, noise(p * .09 + 3.)); c = s; }
  // Four screws hold the plate.
  vec2 e = min(p, uSize - p); float edge = clamp(uSize.x * .018, 15., 26.); vec2 sc = vec2(p.x < uSize.x * .5 ? edge : uSize.x - edge, p.y < uSize.y * .5 ? edge : uSize.y - edge), z = (p - sc) / (edge * .4); float zr = length(z); c *= 1. - .5 * smoothstep(1.9, .9, length(z - vec2(.2, .4))); if (zr < 1.05) { float th = hash(floor(sc)) * 3.; vec2 y = vec2(cos(th) * z.x + sin(th) * z.y, -sin(th) * z.x + cos(th) * z.y); vec3 s = vec3(.5, .51, .5) * (.55 + .5 * dot(z, vec2(-.5, -.75)) * smoothstep(.5, 1., zr) + .3); s *= mix(.16, 1., smoothstep(.1, .17, abs(y.y))); c = mix(c, s, smoothstep(1.05, .92, zr)); }
  c = pow(c, vec3(1. / 2.2)); o = vec4(c + (hash(gl_FragCoord.xy) - .5) / 255., 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), places = (r: Reading) => clamp(Math.max(r.wheels ?? 0, String(Math.round(r.value)).length), 1, MOST);

/** Where each wheel stands. A wheel turns on while the one to its right goes from nine to zero. */
function wheel(value: number, place: number) { const p = 10 ** place, low = place === 0 ? value % 10 : Math.floor(value / p) % 10; if (place === 0) return low; const rest = (value % p) / p, start = 1 - 1 / p; return low + (rest > start ? (rest - start) * p : 0); }

function createPump(root: HTMLElement, host: HTMLElement, options: { readings: Reading[]; colors: [string, string, string]; seconds: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!context) return null; const gl: WebGL2RenderingContext = context;
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); gl.deleteShader(s); } gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const names = new Map<string, WebGLUniformLocation | null>(), at = (n: string) => { if (!names.has(n)) names.set(n, gl.getUniformLocation(program, n)); return names.get(n) ?? null; }, texture = (unit: number, repeat: boolean) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(unit ? [0, 0, 0, 255] : [142, 196, 186, 255])); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v); }; texture(0, false); texture(1, true); gl.uniform1i(at('uMetal'), 0); gl.uniform1i(at('uDigits'), 1);
  const { readings, calm, seconds } = options, list = readings.slice(0, ROWS), img = host.querySelector('img'), pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, stop = new AbortController(), { signal } = stop; (['uPaper', 'uInk', 'uLast'] as const).forEach((n, i) => { pen.fillStyle = options.colors[i]!; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; gl.uniform3f(at(n), (d[0]! / 255) ** 2.2, (d[1]! / 255) ** 2.2, (d[2]! / 255) ** 2.2); });
  const turns = new Float32Array(ROWS * MOST), fast = new Float32Array(ROWS * MOST), boxes = new Float32Array(ROWS * 4), counts = new Float32Array(ROWS).fill(1), shown = new Array<number>(ROWS).fill(0); let W = 1, H = 1, frame = 0, before = 0, began = calm ? 0 : -1, eye = 0, eyeTo = 0, loaded = false, fresh = true, visible = false, close = false, dead = false;

  const digits = () => { const g = pen, css = getComputedStyle(root.querySelector('h2')!), w = 192, h = 288; g.canvas.width = w; g.canvas.height = h * 10; g.fillStyle = '#000'; g.fillRect(0, 0, w, h * 10); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = \`\${css.fontWeight} 200px \${css.fontFamily}\`; const m = g.measureText('0'), up = m.actualBoundingBoxAscent, scale = 206 / up; for (let i = 0; i < 10; i++) { g.save(); g.translate(w / 2, h * i + h / 2 + 103); g.scale(Math.min(scale * 1.0, 158 / m.width), scale); g.fillText(String(i), 0, 0); g.restore(); } gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, g.canvas); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); fresh = true; run(); };
  const size = () => { W = Math.max(1, root.clientWidth); H = Math.max(1, root.clientHeight); const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))), a = root.getBoundingClientRect(); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(at('uSize'), W, H); gl.uniform1f(at('uDpr'), dpr); [...root.querySelectorAll('.pp-window')].slice(0, ROWS).forEach((el, i) => { const b = el.getBoundingClientRect(); boxes.set([b.left - a.left, b.top - a.top, b.width, b.height], i * 4); counts[i] = places(list[i]!); }); gl.uniform4fv(at('uBox[0]'), boxes); gl.uniform1fv(at('uCount[0]'), counts); fresh = true; run(); };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.05); before = now; frame = 0; if (!loaded && img?.complete && img.naturalWidth) { loaded = true; gl.activeTexture(gl.TEXTURE0); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } catch { /* plain paint stays */ } fresh = true; }
    if (began < 0 && close && loaded) began = now; const t = began < 0 ? 0 : (now - began) / 1000; let busy = false;
    list.forEach((r, i) => { const k = calm ? 1 : clamp((t - i * 0.25) / seconds), e = k >= 1 ? 1 : 1 - (1 - k) ** 4, old = shown[i]!, goal = Math.round(r.value) * e, v = goal; shown[i] = v; if (k < 1 && began >= 0) busy = true; const n = places(r); for (let w = 0; w < n; w++) { const place = n - 1 - w, id = i * MOST + w; turns[id] = wheel(v, place); fast[id] = calm ? 0 : Math.abs(v - old) / 10 ** place; } });
    eye += (eyeTo - eye) * (1 - Math.exp(-dt * 5)); if (busy || fresh || Math.abs(eyeTo - eye) > 0.002) { fresh = busy; const shape = img?.naturalWidth ? img.naturalWidth / img.naturalHeight : 1.5, wide = W / H; gl.uniform2f(at('uFit'), Math.min(1, wide / shape), Math.min(1, shape / wide)); gl.uniform2f(at('uEye'), eye, 0); gl.uniform1fv(at('uTurn[0]'), turns); gl.uniform1fv(at('uFast[0]'), fast); gl.drawArrays(gl.TRIANGLES, 0, 3); if (loaded) root.dataset.begun = ''; run(); } else if (!loaded || (began < 0 && close)) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = ''; img?.addEventListener('load', run, { signal }); document.fonts.addEventListener('loadingdone', () => { digits(); size(); }, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); if (!calm) root.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; eyeTo = (e.clientX / W) * 2 - 1; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; close = !!e && e.intersectionRatio > 0.4; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }, { threshold: [0, 0.41] }); seen.observe(root); const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting && img) { img.loading = 'eager'; soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root); const watch = new ResizeObserver(size); watch.observe(root); digits(); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); delete root.dataset.live; delete root.dataset.begun; }; canvas.addEventListener('webglcontextlost', finish);
  return { again() { if (calm) return; shown.fill(0); began = performance.now(); fresh = true; run(); }, destroy() { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
}

/** A photo that did not arrive is asked for again, three times at most. */
function retry(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function PetrolPump({ title = 'No petrol sold here since we took over', readings = READINGS, again = 'Run it again', metal = 'https://images.unsplash.com/photo-1673924978031-f8d8d96cada4?w=2000&q=82&auto=format', wheels = WHEELS, seconds = 4.5, className, style }: PetrolPumpProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), pump = useRef<ReturnType<typeof createPump>>(null), [calm, setCalm] = useState(false), key = JSON.stringify([readings.map(({ value, wheels: w }) => ({ value, wheels: w, label: '' })), wheels]);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (!root.current || !host.current) return; const [list, colors] = JSON.parse(key) as [Reading[], [string, string, string]];
    pump.current = createPump(root.current, host.current, { readings: list, colors, seconds: clamp(seconds, 0.5, 20), calm });
    return () => { pump.current?.destroy(); pump.current = null; };
  }, [key, metal, seconds, calm]);

  return (
    <section ref={root} className={['pp', className].filter(Boolean).join(' ')} style={style}>
      <div ref={host} className="pp-view" aria-hidden="true"><img key={metal} src={metal} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={retry} /></div>
      <header><h2>{title}</h2>{!calm && <button type="button" onClick={() => pump.current?.again()}>{again}</button>}</header>
      <dl>{readings.slice(0, ROWS).map((r) => <div key={r.label}><dd className="pp-window" style={{ '--_n': places(r) } as CSSProperties}><span>{Math.round(r.value).toLocaleString('en-GB')}</span></dd><dt>{r.label}{r.text && <small>{r.text}</small>}</dt></div>)}</dl>
    </section>
  );
}

export default PetrolPump;
`;export{e as default};