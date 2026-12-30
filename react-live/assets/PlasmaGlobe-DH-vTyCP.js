var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './PlasmaGlobe.css';

/* ---------------------------------- Props --------------------------------- */

export interface PlasmaGlobeProps {
  title?: string;
  text?: ReactNode;
  action?: { label: string; href: string };
  /** Colours of the lightning, near the middle and near the glass. */
  colors?: [inner: string, outer: string];
  /** Photo of the table top, seen from above. */
  table?: string;
  className?: string;
  style?: CSSProperties;
}

const TABLE = 'https://images.unsplash.com/photo-1525947088131-b701cd0f6dc3?w=2000&q=80&auto=format';
const COLORS: [string, string] = ['#6a5cff', '#ff4f9a'];
const BOLTS = 13;

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
/* Lengths are in radii of the globe, with its middle at 0 and y pointing down. */
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uTable; uniform vec2 uSize, uMid; uniform float uDpr, uR, uTime, uOn, uSurge; uniform vec4 uBolt[\${BOLTS}]; uniform vec4 uTouch; uniform vec3 uInner, uOuter; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y) * 2. - 1.; }
float wander(vec2 p) { return noise(p) * .58 + noise(p * 2.3 + 7.) * .28 + noise(p * 5.1 + 3.) * .14; }
vec3 bolts(vec2 p) {
  vec3 sum = vec3(0.); float r = length(p); for (int i = 0; i < \${BOLTS}; i++) {
    vec4 b = uBolt[i]; float far = length(b.xy); vec2 e = b.xy / max(far, .001); float t = dot(p, e) / max(far, .06), s = float(i) * 17.3, flick = .82 + .18 * sin(uTime * 23. + s) * sin(uTime * 7.1 + s * 2.); vec2 z = p - b.xy; float spot = dot(z, z); sum += uOuter * b.w * (.0030 / (spot + .0022) + .0042 / (spot + .05)) * flick; if (t < .02 || t > 1.12) continue; float side = dot(p, vec2(-e.y, e.x));
    // The path bends in the middle and is fixed at both ends.
    float hold = sin(3.1416 * clamp(t, 0., 1.)); float path = (wander(vec2(t * 2.6 - uTime * .55, s + uTime * .32)) * .42 * (.35 + .65 * far) ) * hold; float d = abs(side - path), body = smoothstep(1.03, .97, t) * smoothstep(.05, .16, r) * b.w; float thin = mix(.0075, .0034, t) * (1. + uSurge);
    float line = thin / (d + .0022), haze = .010 / (d * d * 9. + .035);
    // It splits into two or three near the glass.
    float cut = .42 + .22 * fract(s * .37); if (t > cut) { float u = (t - cut) / (1. - cut); for (int k = 0; k < 2; k++) { float g = k == 0 ? 1. : -1., bend = path + g * u * (.10 + .10 * fract(s * .71 + float(k) * .4)) * (.4 + .6 * far) + wander(vec2(t * 5. - uTime * .8, s + 40. + float(k) * 9.)) * .10 * u; float q = abs(side - bend); line += .55 * thin / (q + .0022) * smoothstep(0., .06, u) * (1. - .55 * u); haze += .003 / (q * q * 9. + .02) * (1. - .5 * u); } }
    haze *= smoothstep(.02, .45, t) * smoothstep(1.10, .80, t) * exp(-d * d * 14.); line *= smoothstep(1.12, 1.02, t); vec3 tone = mix(uInner, uOuter, smoothstep(.62, 1., t)); sum += (tone * line * .75 + vec3(1., .86, .96) * min(line * line * .10, 1.3) + tone * haze * .30) * body * flick; }
  return sum; }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, p = (px - uMid) / uR; float r = length(p), aa = 1.5 / (uR * uDpr), beat = .92 + .08 * sin(uTime * 11.) * sin(uTime * 3.7); float power = uOn * beat * (1. + uSurge * .9); vec3 glow = mix(uInner, uOuter, .38), c = vec3(0.);
  float edge = 1.22; // Where wall and table meet.
  if (p.y < edge) { float n = noise(p * 1.3 + 4.) * .5 + .5; c = vec3(.0045, .0035, .009) + glow * power * .058 / (1. + pow(r * .78, 2.4)) * (.82 + .18 * n); c *= 1. - .5 * smoothstep(edge - .5, edge, p.y); }
  else { // The table: a photo laid flat, with light and mirror image of the globe on it.
    float deep = .34 / (p.y - edge + .16); vec2 at = vec2(p.x * deep * .55, deep * 1.1); vec3 wood = pow(texture(uTable, at + .5).rgb, vec3(2.2)); vec2 g = vec2(p.x, (p.y - 1.50) * 2.6); float light = 1. / (.5 + dot(g, g) * .34); c = wood * glow * power * light * 3.6 + wood * .012; vec2 m = vec2(p.x + noise(vec2(p.x * 7., p.y * 60.)) * .02, (p.y - 1.56) * 1.5); float mirror = exp(-dot(m, m) * 2.8); c += glow * mirror * power * .11 * (.5 + wood.g * 9.); c *= 1. - .92 * smoothstep(1.3, .72, length((p - vec2(0., 1.47)) * vec2(1.35, 4.6))); }
  // The foot: black plastic with one ring of light.
  float half_ = mix(.40, .66, smoothstep(.90, 1.46, p.y)) + .02 * smoothstep(1.40, 1.44, p.y), base = smoothstep(aa, -aa, abs(p.x) - half_) * smoothstep(-aa, aa, p.y - .84) * smoothstep(aa, -aa, p.y - 1.50 - .085 * sqrt(max(0., 1. - pow(p.x / .68, 2.)))); if (base > 0.) { float u = p.x / half_, n = sqrt(max(0., 1. - u * u)); vec3 b = vec3(.006, .005, .009) + glow * power * (.16 * pow(max(0., 1. - (p.y - .84) * 1.5), 3.) * (.25 + .75 * n)); b += vec3(.30, .32, .40) * .10 * exp(-pow((u + .62) / .10, 2.)) + glow * .10 * power * exp(-pow((u - .80) / .08, 2.)); float line = p.y - 1.36 - .07 * n; b *= 1. - .7 * exp(-pow(line / .012, 2.)); b += uOuter * .5 * power * exp(-pow((line - .035) / .006, 2.)) * (.3 + .7 * n); c = mix(c, b, base); }
  // Inside the glass.
  if (r < 1. + aa * 2.) { float k = min(r, 1.), z = sqrt(max(0., 1. - k * k)), rim = pow(1. - z, 3.2); vec3 v = c * .55 * (1. - .4 * rim) + glow * power * (.012 + .04 * exp(-r * 2.6)); v += bolts(p * (1. + .05 * k * k)) * power;
    vec2 s = p - vec2(0., .22); float stem = smoothstep(aa * 2., -aa * 2., abs(p.x) - .055 - .05 * smoothstep(.55, 1., p.y)) * step(.1, p.y); v = mix(v, vec3(.010, .008, .014) + glow * power * .22 * pow(max(0., 1. - abs(p.x + .02) / .06), 2.) * exp(-p.y * 1.3), stem);
    float ball = r / .15; if (ball < 1.) { float h = sqrt(1. - ball * ball); v = mix(v, (uOuter * .75 + vec3(.22, .08, .14)) * (.18 + 1.05 * h * h) * power + vec3(1., .85, .9) * .8 * pow(max(0., dot(vec3(p / .15, h), normalize(vec3(-.4, -.6, .7)))), 22.), smoothstep(1., .92, ball)); } v += uOuter * power * .055 / (r * r * 6. + .10);
    // A finger on the glass: everything gathers there.
    vec2 q = p - uTouch.xy; float f = dot(q, q); v += (uOuter * .5 + vec3(1., .75, .85) * .5) * uTouch.w * power * (.010 / (f + .006) + .018 / (f + .09));
    // Reflections: two windows of the room, bent by the glass, and the bright rim.
    vec3 nrm = vec3(p, z); vec2 w = (p - vec2(-.44, -.55)) * mat2(.86, .5, -.5, .86); w.y += w.x * w.x * .75; float win = smoothstep(.25, .20, abs(w.x)) * smoothstep(.062, .046, abs(w.y)); v += vec3(.62, .72, 1.) * win * (.05 + .10 * smoothstep(-.06, .06, -w.y)); vec2 y = (p - vec2(.58, .52)) * mat2(.74, -.67, .67, .74); v += vec3(.6, .5, 1.) * .045 * smoothstep(.17, .02, abs(y.x)) * smoothstep(.035, .0, abs(y.y - y.x * y.x * .8)); v += glow * power * rim * .42 + vec3(.55, .62, .9) * rim * .035 * (1.3 - p.y); v += uInner * smoothstep(.965, .99, r) * .20 * power; c = mix(c, v, smoothstep(1. + aa, 1. - aa, r) * (1. - base * smoothstep(.86, .95, p.y))); }
  else c += glow * power * .045 * exp(-(r - 1.) * 5.);
  c *= 1. - .25 * smoothstep(.6, 1.3, length((px / uSize - .5) * vec2(1.1, 1.))); c = c * (1. + c * .35) / (1. + c * .62); o = vec4(pow(max(c, 0.), vec3(1. / 2.2)) + (hash(gl_FragCoord.xy + fract(uTime)) - .5) / 110., 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function createGlobe(root: HTMLElement, host: HTMLElement, spot: HTMLElement, options: { colors: [string, string]; calm: boolean }) {
  const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!context) return null; const gl: WebGL2RenderingContext = context;
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); gl.deleteShader(s); } gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const names = new Map<string, WebGLUniformLocation | null>(), at = (n: string) => { if (!names.has(n)) names.set(n, gl.getUniformLocation(program, n)); return names.get(n) ?? null; };
  const { calm } = options, img = host.querySelector('img')!, stop = new AbortController(), { signal } = stop, pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([60, 50, 46, 255])); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT], [gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.uniform1i(at('uTable'), 0);
  (['uInner', 'uOuter'] as const).forEach((n, i) => { pen.fillStyle = options.colors[i]!; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; gl.uniform3f(at(n), (d[0]! / 255) ** 2.2, (d[1]! / 255) ** 2.2, (d[2]! / 255) ** 2.2); });
  let W = 1, H = 1, R = 1, frame = 0, before = 0, time = 4, on = calm ? 1 : 0, surge = 0, loaded = false, visible = false, dead = false, held = 0, warm = 0; const mid = { x: 0, y: 0 }, hand = { x: 0, y: 0, on: false }, touch = { x: 0.7, y: -0.5 };
  // Each bolt has its own place on the glass and wanders around it.
  const seeds = Array.from({ length: BOLTS }, (_, i) => { const y = 1 - ((i + 0.5) / BOLTS) * 1.72, a = i * 2.39996; return { a, y, pull: 0, x: 0, v: 0, first: true }; }), data = new Float32Array(BOLTS * 4);

  const size = () => { W = Math.max(1, root.clientWidth); H = Math.max(1, root.clientHeight); const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.7e6 / (W * H))), a = root.getBoundingClientRect(), b = spot.getBoundingClientRect(); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); R = Math.min(b.width / 2, b.height / 2.62); mid.x = b.left - a.left + b.width / 2; mid.y = b.top - a.top + R * 1.03; gl.uniform2f(at('uSize'), W, H); gl.uniform1f(at('uDpr'), dpr); gl.uniform1f(at('uR'), R); gl.uniform2f(at('uMid'), mid.x, mid.y); run(); };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; if (!loaded && img.complete && img.naturalWidth) { loaded = true; try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } catch { /* The table stays plain. */ } }
    if (!calm) { time += dt; warm += dt; on = warm < 0.9 ? (Math.sin(warm * 41) > 0.25 - warm ? warm * 0.9 : 0.05) : Math.min(1, on + dt * 1.6); } surge *= Math.exp(-dt * 2.6);
    // The hand counts on the glass and a little outside it. Farther away the nearest point of the glass is used, but only for the button.
    let hx = (hand.x - mid.x) / R, hy = (hand.y - mid.y) / R; const far = Math.hypot(hx, hy), wish = hand.on && !calm ? 1 : 0; if (far > 0.985) { hx *= 0.985 / far; hy *= 0.985 / far; } held += (wish - held) * (1 - Math.exp(-dt * (wish ? 9 : 3))); const k = 1 - Math.exp(-dt * 12); if (wish) { touch.x += (hx - touch.x) * k; touch.y += (hy - touch.y) * k; }
    seeds.forEach((s, i) => { const a = s.a + time * 0.13 * (i % 2 ? 1 : -0.7) + Math.sin(time * 0.31 + i) * 0.5, y = clamp(s.y + Math.sin(time * 0.23 + i * 1.7) * 0.2, -0.7, 0.985), q = Math.sqrt(1 - y * y); let x = Math.cos(a) * q, v = -y; const z = Math.sin(a) * q, gap = Math.hypot(x - touch.x, v - touch.y), pull = held * clamp(1.55 - gap * 0.85 - (i % 3) * 0.16); const jit = 0.035 + (i % 4) * 0.012; x += (touch.x + Math.cos(i * 2.1 + time * 3) * jit - x) * pull; v += (touch.y + Math.sin(i * 1.3 + time * 2.6) * jit - v) * pull; const m = Math.hypot(x, v); if (m > 0.985) { x *= 0.985 / m; v *= 0.985 / m; } if (v > 0.62 && Math.abs(x) < 0.42) v = 0.62; if (s.first || calm) { s.x = x; s.v = v; s.first = false; } else { const e = 1 - Math.exp(-dt * 14); s.x += (x - s.x) * e; s.v += (v - s.v) * e; } data.set([s.x, s.v, z, clamp(0.55 + 0.45 * z * 0.6 + 0.2) * (1 - held * 0.55 * (1 - pull)) * (1 + 0.15 * pull)], i * 4); });
    gl.uniform4fv(at('uBolt'), data); gl.uniform4f(at('uTouch'), touch.x, touch.y, 0, held); gl.uniform1f(at('uTime'), time); gl.uniform1f(at('uOn'), on); gl.uniform1f(at('uSurge'), surge); gl.drawArrays(gl.TRIANGLES, 0, 3); root.dataset.begun = ''; if (!calm) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : ''; img.addEventListener('load', run, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const reach = (e: PointerEvent) => { const b = root.getBoundingClientRect(); hand.x = e.clientX - b.left; hand.y = e.clientY - b.top; hand.on = Math.hypot(hand.x - mid.x, hand.y - mid.y) < R * 1.12 || !!(e.target as Element).closest?.('.pg-go'); };
  root.addEventListener('pointermove', reach, { signal }); root.addEventListener('pointerdown', (e) => { reach(e); if (hand.on) surge = 1; }, { signal }); root.addEventListener('pointerleave', () => { hand.on = false; }, { signal }); root.addEventListener('pointerup', (e) => { if (e.pointerType === 'touch') hand.on = false; }, { signal }); root.addEventListener('pointercancel', () => { hand.on = false; }, { signal });
  root.addEventListener('focusin', (e) => { const t = e.target as Element; if (!t.matches('.pg-go:focus-visible')) return; const a = root.getBoundingClientRect(), b = t.getBoundingClientRect(); hand.x = b.left - a.left + b.width / 2; hand.y = b.top - a.top + b.height / 2; hand.on = true; }, { signal }); root.addEventListener('focusout', () => { hand.on = false; }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root); const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { img.loading = 'eager'; soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root); const watch = new ResizeObserver(size); watch.observe(root); watch.observe(spot); size();
  function finish() { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); delete root.dataset.live; delete root.dataset.begun; } canvas.addEventListener('webglcontextlost', finish);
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

export function PlasmaGlobe({ title = 'Please touch the science', text = 'Two hundred experiments, all of them switched on. Open every day until six.', action = { label: 'Get tickets', href: '#tickets' }, colors = COLORS, table = TABLE, className, style }: PlasmaGlobeProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), spot = useRef<HTMLDivElement>(null), [calm, setCalm] = useState(false), key = colors.join();
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => { if (!root.current || !host.current || !spot.current) return; const [a = COLORS[0], b = COLORS[1]] = key.split(/,(?![^(]*\\))/); return createGlobe(root.current, host.current, spot.current, { colors: [a, b], calm }) ?? undefined; }, [key, table, calm]);

  return (
    <section ref={root} className={['pg', className].filter(Boolean).join(' ')} style={style}>
      <div ref={host} className="pg-view" aria-hidden="true"><img src={table} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
      <div className="pg-words"><h2>{title}</h2>{text && <p>{text}</p>}{action && <a className="pg-go" href={action.href}>{action.label}</a>}</div>
      <div ref={spot} className="pg-spot" aria-hidden="true" />
    </section>
  );
}

export default PlasmaGlobe;
`;export{e as default};