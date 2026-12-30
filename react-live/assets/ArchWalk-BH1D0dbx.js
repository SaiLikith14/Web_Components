var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './ArchWalk.css';

/* ---------------------------------- Props --------------------------------- */

interface Words { title: string; text?: ReactNode; action?: { label: string; href: string } }

export interface ArchWalkProps {
  /** Stands beside the ring at the start. */
  opening?: Words;
  /** Stands inside the ring at the end. */
  closing?: Words;
  /** Colours of the walls, one after another. Repeats when there are fewer than seven. */
  walls?: string[];
  /** Colour of the ring: gold, silver, copper, or any other. */
  metal?: string;
  /** Photo of a sky, with the horizon at the bottom. */
  sky?: string;
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const OPENING: Words = { title: 'Hammered by hand, once', text: 'Nine hundred small blows, and no two rings alike.' };
const CLOSING: Words = { title: 'Yours next?', action: { label: 'Book a fitting', href: '#fitting' } };
const WALLS = ['#f0694f', '#f28a6a', '#f4b36c', '#e56b86', '#b25a9b', '#6d62b8', '#3f7fc4'];
const SKY = 'https://images.unsplash.com/photo-1612251557267-4d2ef64bccb5?w=1800&q=80&auto=format';

/* --------------------------------- Shaders -------------------------------- */

const VERTEX = \`#version 300 es
out vec2 vUv; void main() { vUv = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.; gl_Position = vec4(vUv * 2. - 1., 0., 1.); }\`;
const SCENE = \`#version 300 es
precision highp float;
uniform sampler2D uSky; uniform vec2 uSize, uMid; uniform vec3 uWalls[7], uMetal; uniform float uCam, uRing, uSpin; out vec4 o;
const float GAP = 2.5, DEEP = .62, HALF = 1., SPRING = 1.35, HIGH = 3.5, R = .45; const vec3 SUN = vec3(-.5735, .7374, -.3568);
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
bool hollow(vec2 p) { return p.y < SPRING ? abs(p.x) < HALF : length(vec2(p.x, p.y - SPRING)) < HALF; }
vec3 sky(vec3 d) { float up = max(d.y, 0.); vec2 uv = vec2(.5 + atan(d.x, abs(d.z) + .001) * .42, 1. - clamp(up * 1.15 + .02, 0., .98)); vec3 c = pow(texture(uSky, uv).rgb, vec3(2.2)); return mix(c, vec3(1., .93, .88), .35 * exp(-up * 9.)) * 1.15; }
// The walls are flat slabs with a doorway, so every hit can be worked out exactly.
float walls(vec3 a, vec3 d, int most, out vec3 n, out int id) {
  float best = 1e5; id = -1; n = vec3(0.); float s = d.z >= 0. ? 1. : -1.; if (abs(d.z) < 1e-4) d.z = 1e-4 * s; float k = s > 0. ? floor((a.z - DEEP) / GAP) + 1. : floor(a.z / GAP); if (s > 0.) k = max(k, 0.); else k = min(k, 6.);
  for (int i = 0; i < most; i++) { if (k < 0. || k > 6.) break; float z0 = k * GAP, in_ = ((s > 0. ? z0 : z0 + DEEP) - a.z) / d.z, out_ = ((s > 0. ? z0 + DEEP : z0) - a.z) / d.z; vec3 p = a + d * max(in_, 0.); if (p.y < 0.) break;
    if (in_ > 0. && p.y < HIGH && !hollow(p.xy)) { best = in_; n = vec3(0., 0., -s); id = int(k); break; }
    if (p.y >= HIGH) { if (d.y < 0.) { float t = (HIGH - a.y) / d.y; if (t > in_ && t < out_) { best = t; n = vec3(0., 1., 0.); id = int(k); break; } } }
    else { float t = 1e5; vec3 m = vec3(0.); if (abs(d.x) > 1e-5) { float q = ((d.x > 0. ? HALF : -HALF) - a.x) / d.x; if (q > max(in_, 0.) && q < out_ && a.y + d.y * q < SPRING) { t = q; m = vec3(-sign(d.x), 0., 0.); } } vec2 oc = vec2(a.x, a.y - SPRING); float A = dot(d.xy, d.xy), B = dot(oc, d.xy), C = dot(oc, oc) - HALF * HALF, D = B * B - A * C; if (D > 0. && A > 1e-8) { float q = (-B + sqrt(D)) / A; vec2 h = oc + d.xy * q; if (q > max(in_, 0.) && q < out_ && q < t && h.y >= 0.) { t = q; m = vec3(-h / HALF, 0.); } } if (t < 1e4) { best = t; n = m; id = int(k); break; } }
    k += s; }
  return best;
}
vec3 local(vec3 p) { p -= vec3(0., 1.18, uRing); float c = cos(uSpin), s = sin(uSpin); p.xz = mat2(c, s, -s, c) * p.xz; return p; }
float band(vec3 p) { vec2 q = vec2(length(p.xy) - R, p.z); vec2 b = abs(q) - vec2(.016, .098); return length(max(b, 0.)) + min(max(b.x, b.y), 0.) - .02; }
float ring(vec3 a, vec3 d, int steps) { vec3 c = a - vec3(0., 1.18, uRing); float b = dot(c, d), h = b * b - dot(c, c) + .27; if (h < 0.) return -1.; h = sqrt(h); float t = max(-b - h, .001), end = -b + h; for (int i = 0; i < steps; i++) { float e = band(local(a + d * t)); if (e < .0009) return t; t += e; if (t > end) return -1.; } return -1.; }
vec3 turnBack(vec3 n) { float c = cos(uSpin), s = sin(uSpin); n.xz = mat2(c, -s, s, c) * n.xz; return n; }
vec3 light(vec3 p, vec3 n, int id, bool rich) {
  vec3 m; int q; float sun = max(0., dot(n, SUN)); if (sun > 0.) { if (walls(p + n * .002, SUN, 3, m, q) < 1e4) sun = 0.; else if (rich && ring(p + n * .002, SUN, 26) > 0.) sun = 0.; }
  vec3 c = id < 0 ? vec3(.9, .74, .66) : uWalls[id]; vec3 near = uWalls[clamp(int(floor(p.z / GAP + .6)), 0, 6)]; float open = p.z > 6. * GAP + DEEP ? 1. : .0; float low = clamp(p.y / 1.6, 0., 1.), corner = id < 0 && p.z > -.6 && p.z < 6. * GAP + DEEP + .6 ? smoothstep(0., .5, min(abs(mod(p.z, GAP)), abs(mod(p.z - DEEP, GAP)))) : 1.; vec3 fill = mix(vec3(.5, .55, .72) * mix(.55, .95, low), near * .55 + .14, id < 0 ? .4 : .42 * (1. - low) + .12); fill = mix(fill, vec3(.75, .8, .95), open); if (n.y < -.3) fill = mix(fill, vec3(.75, .5, .42), .6); fill *= mix(.62, 1., corner) * mix(.68, 1., smoothstep(0., .45, p.y + (id < 0 ? 1. : 0.)));
  if (rich) c *= .94 + .1 * noise(vec2(p.x + p.z, p.y) * 5.) + .06 * noise(vec2(p.x - p.z, p.y) * 60.); return c * (fill * .92 + vec3(1.5, 1.32, 1.06) * sun);
}
vec3 look(vec3 a, vec3 d, int most, bool rich, out float t, out vec3 n, out int id) { t = walls(a, d, most, n, id); float f = d.y < -1e-4 ? -a.y / d.y : 1e5; if (f < t) { t = f; n = vec3(0., 1., 0.); id = -1; } if (t > 120.) { t = 1e5; return sky(d); } vec3 p = a + d * t, c = light(p, n, id, rich); return mix(c, sky(vec3(d.x, .02, d.z)), 1. - exp(-t * t * .00065)); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y); vec3 a = vec3(0., 1.18, uCam), d = normalize(vec3((px - uMid * uSize) / uSize.y * vec2(1., -1.) * 1.1, 1.)); float t; vec3 n; int id; vec3 c = look(a, d, 8, true, t, n, id); float r = ring(a, d, 70);
  if (r > 0. && r < t) {
    vec3 p = a + d * r, l = local(p), e = vec3(.0012, 0., 0.); vec3 m = normalize(vec3(band(l + e.xyy) - band(l - e.xyy), band(l + e.yxy) - band(l - e.yxy), band(l + e.yyx) - band(l - e.yyx))); vec2 s = vec2(atan(l.y, l.x) * 7., l.z * 15. + (dot(l.xy, m.xy) < 0. ? 40. : 0.)), i = floor(s); float near = 9.; vec2 dent = vec2(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = i + vec2(x, y); g.x = mod(g.x + 22., 44.) - 22.; vec2 at = i + vec2(x, y) + .5 + .42 * (vec2(hash(g), hash(g + 9.1)) * 2. - 1.) - s; float w = dot(at, at); if (w < near) { near = w; dent = at; } }
    vec2 round_ = normalize(l.xy); float flat_ = smoothstep(.6, .95, abs(dot(m.xy, round_))); m = normalize(m + (vec3(-round_.y, round_.x, 0.) * dent.x + vec3(0., 0., 1.) * dent.y) * .30 * flat_ * (dot(l.xy, m.xy) < 0. ? .3 : 1.)); m = turnBack(m); if (dot(m, d) > 0.) m = normalize(m - 1.05 * dot(m, d) * d); vec3 f = reflect(d, m); float t2; vec3 n2; int id2; vec3 g = look(p + m * .003, f, 4, false, t2, n2, id2); g = mix(vec3(dot(g, vec3(.3, .5, .2))), g, .38); float again_ = ring(p + m * .006, f, 24); if (again_ > 0.) g = uMetal * .45; float fres = pow(1. - max(0., dot(m, -d)), 5.); float shade = 1.; vec3 u; int v; if (walls(p, SUN, 3, u, v) < 1e4) shade = .15; c = g * mix(uMetal, vec3(1.), fres) * 1.12 + vec3(1.6, 1.4, 1.1) * shade * pow(max(0., dot(f, SUN)), 90.) + uMetal * .05;
  } else if (id < 0 && t < 1e4) { vec3 p = a + d * t, f = vec3(d.x, -d.y, d.z); float w = noise(p.xz * vec2(3., 1.5)) - .5; f.xz += w * .012; f = normalize(f); float t2; vec3 n2; int id2; vec3 g = look(p + vec3(0., .002, 0.), f, 5, false, t2, n2, id2); float h = ring(p, f, 40); if (h > 0. && h < t2) { vec3 q = local(p + f * h); g = uMetal * (.35 + .9 * smoothstep(-.3, .5, q.y)); } float fres = .1 + .7 * pow(1. - max(0., -d.y), 4.); c = mix(c, g, fres); }
  c = c * (1.02 + .18 * c) / (1. + .42 * c); o = vec4(pow(max(c, 0.), vec3(1. / 2.2)), 1.);
}\`;
/* Smooths the edges in a second pass. */
const SMOOTH = \`#version 300 es
precision highp float;
in vec2 vUv; uniform sampler2D uFrom; uniform vec2 uPx; out vec4 o;
float l(vec2 d) { return dot(texture(uFrom, vUv + d * uPx).rgb, vec3(.3, .59, .11)); }
void main() { float a = l(vec2(-1., -1.)), b = l(vec2(1., -1.)), c = l(vec2(-1., 1.)), d = l(vec2(1.)), m = l(vec2(0.)), lo = min(m, min(min(a, b), min(c, d))), hi = max(m, max(max(a, b), max(c, d))); vec2 g = vec2(-((a + b) - (c + d)), (a + c) - (b + d)); float r = max((a + b + c + d) * .03, .008); g = clamp(g / (min(abs(g.x), abs(g.y)) + r), -8., 8.) * uPx; vec3 A = .5 * (texture(uFrom, vUv + g * (1. / 3. - .5)).rgb + texture(uFrom, vUv + g * (2. / 3. - .5)).rgb), B = A * .5 + .25 * (texture(uFrom, vUv - g * .5).rgb + texture(uFrom, vUv + g * .5).rgb); float k = dot(B, vec3(.3, .59, .11)); vec3 e = k < lo || k > hi ? A : B; o = vec4(e + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5) - .5) / 255., 1.); }\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (v: number) => { const x = clamp(v); return x * x * (3 - 2 * x); }, mix = (a: number, b: number, t: number) => a + (b - a) * t;

function createWalk(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { walls: string[]; metal: string; length: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!context) return () => {}; const gl: WebGL2RenderingContext = context;
  const build = (code: string) => { const p = gl.createProgram(); for (const [type, src] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, code]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); const seen = new Map<string, WebGLUniformLocation | null>(); return { p, ok: !!gl.getProgramParameter(p, gl.LINK_STATUS), at: (n: string) => { if (!seen.has(n)) seen.set(n, gl.getUniformLocation(p, n)); return seen.get(n) ?? null; } }; };
  const scene = build(SCENE), smooth = build(SMOOTH); if (!scene.ok || !smooth.ok) return () => {}; host.append(canvas); gl.bindVertexArray(gl.createVertexArray());
  const pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, ink = (c: string) => { pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; return [0, 1, 2].map((k) => (d[k]! / 255) ** 2.2); }, texture = (unit: number) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([90, 160, 225, 255])); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  const sky = texture(0), sheet = texture(1), buffer = gl.createFramebuffer(), img = host.querySelector('img'), { calm } = options, stop = new AbortController(), { signal } = stop; gl.useProgram(scene.p); gl.uniform1i(scene.at('uSky'), 0); gl.uniform3fv(scene.at('uWalls[0]'), Array.from({ length: 7 }, (_, i) => ink(options.walls[i % options.walls.length] ?? '#f0694f')).flat()); gl.uniform3f(scene.at('uMetal'), ...(ink(options.metal) as [number, number, number])); gl.useProgram(smooth.p); gl.uniform1i(smooth.at('uFrom'), 1);
  let W = 1, H = 1, w = 1, h = 1, frame = 0, before = 0, pos = 0, spin = 0.5, push = 0, lean = 0, leanTo = 0, loaded = false, visible = false, dead = false;

  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.5e6 / (W * H))); w = canvas.width = Math.round(W * dpr); h = canvas.height = Math.round(H * dpr); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, sheet); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, buffer); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sheet, 0); if (!calm) root.style.height = \`\${Math.round(H * (1 + 2.6 * options.length))}px\`; run(); };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; if (!loaded && img?.complete && img.naturalWidth) { loaded = true; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sky); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); } catch { /* a plain blue sky stays */ } }
    const r = root.getBoundingClientRect(), goal = calm ? 0 : clamp(-r.top / Math.max(1, r.height - H)), old = pos; pos += (goal - pos) * (1 - Math.exp(-dt * 6)); push += ((pos - old) / Math.max(dt, 0.001) * 5 - push) * (1 - Math.exp(-dt * 4)); lean += (leanTo - lean) * (1 - Math.exp(-dt * 3)); if (!calm) spin += dt * (0.42 + push);
    const wide = W / H, tall = wide < 0.95, end = 0.45 / (0.55 * Math.min(1.12, wide * 0.9)), walk = ease(pos / 0.86), start = tall ? 3.5 : 2.55, far = 20.4, cam = mix(-4.3, far - end, walk), ringAt = Math.min(cam + mix(start, start * 0.92, walk), far) + Math.sin(now * 0.0007) * (calm ? 0 : 0.03), face = ease((pos - 0.66) / 0.24), turns = Math.round(spin / Math.PI) * Math.PI, turn = mix(spin, turns, face); if (face >= 1) spin = turns; root.dataset.at = pos < 0.1 ? 'start' : pos > 0.88 ? 'end' : 'way';
    gl.bindFramebuffer(gl.FRAMEBUFFER, buffer); gl.viewport(0, 0, w, h); gl.useProgram(scene.p); gl.uniform2f(scene.at('uSize'), w, h); gl.uniform2f(scene.at('uMid'), mix(tall ? 0.5 : 0.66, 0.5, ease((pos - 0.1) / 0.5)) + lean * 0.012 * (1 - face), mix(tall ? 0.36 : 0.5, 0.5, ease((pos - 0.4) / 0.4))); gl.uniform1f(scene.at('uCam'), cam); gl.uniform1f(scene.at('uRing'), ringAt); gl.uniform1f(scene.at('uSpin'), turn + lean * 0.5 * (1 - face)); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.useProgram(smooth.p); gl.uniform2f(smooth.at('uPx'), 1 / w, 1 / h); gl.drawArrays(gl.TRIANGLES, 0, 3); if (loaded || !img) root.dataset.begun = ''; if (!calm) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : ''; img?.addEventListener('load', run, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); if (!calm) stage.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') leanTo = (e.clientX / W) * 2 - 1; }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root); const watch = new ResizeObserver(size); watch.observe(stage); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); for (const k of ['live', 'begun', 'at']) delete root.dataset[k]; }; canvas.addEventListener('webglcontextlost', finish);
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

export function ArchWalk({ opening = OPENING, closing = CLOSING, walls = WALLS, metal = '#ffc56b', sky = SKY, length = 1, className, style }: ArchWalkProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), [calm, setCalm] = useState(false), key = JSON.stringify(walls);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (!root.current || !stage.current || !host.current) return;
    return createWalk(root.current, stage.current, host.current, { walls: JSON.parse(key) as string[], metal, length: clamp(length, 0.5, 4), calm });
  }, [key, metal, sky, length, calm]);
  const words = (w: Words) => <>{w.text && <p>{w.text}</p>}{w.action && <a href={w.action.href}>{w.action.label}</a>}</>;

  return (
    <section ref={root} className={['aw', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="aw-stage">
        <div ref={host} className="aw-view" aria-hidden="true"><img key={sky} src={sky} alt="" crossOrigin="anonymous" decoding="async" onError={again} /></div>
        <div className="aw-open"><h1>{opening.title}</h1>{words(opening)}</div>
        <div className="aw-close"><h2>{closing.title}</h2>{words(closing)}</div>
      </div>
    </section>
  );
}

export default ArchWalk;
`;export{e as default};