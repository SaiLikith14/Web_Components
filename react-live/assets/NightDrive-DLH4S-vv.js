var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from 'react';
import './NightDrive.css';

/* ---------------------------------- Props --------------------------------- */

export interface Beam {
  /** The light it shows. */
  kind: 'low' | 'high' | 'fog';
  name: string;
  /** How far it reaches, in metres. */
  reach: number;
  text: string;
}

export interface NightDriveProps {
  title?: string;
  beams?: Beam[];
  unit?: string;
  action?: { label: string; href: string };
  /** Colour of the light. */
  light?: string;
  /** Photo of a straight road by day. */
  road?: string;
  /** Where the road ends in the photo, from 0 to 1. */
  horizon?: [x: number, y: number];
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const BEAMS: Beam[] = [
  { kind: 'low', name: 'Town', reach: 45, text: 'A flat, even carpet of light. It stops at the horizon, so nobody has to blink.' },
  { kind: 'high', name: 'Forest', reach: 180, text: 'The long throw for empty roads. The next bend shows up six seconds early.' },
  { kind: 'fog', name: 'Fog', reach: 15, text: 'Low and very wide. It slips under the fog instead of lighting it up.' },
];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uRoad; uniform vec2 uSize, uFit, uEnd, uAim; uniform vec3 uMode, uLight; uniform float uDash, uShape, uGone, uPower, uTime; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
// The light of the lamp in a direction, at a distance in metres.
float beam(vec2 a, float z) {
  a -= uAim; float kick = .05 * smoothstep(.02, .2, a.x), low = exp(-a.x * a.x / .3) * smoothstep(-.03, .045, a.y + kick) * 3.6 / (1. + z * z / 420.) + .035 * exp(-dot(a, a) * 2.);
  float high = exp(-a.x * a.x / .085 - a.y * a.y / .05) * 5. / (1. + z * z / 9000.) + exp(-a.x * a.x / .6 - a.y * a.y / .16) * 1.5 / (1. + z * z / 1500.);
  float fog = exp(-a.x * a.x / 1.3) * smoothstep(.0, .09, a.y) * 3.2 / (1. + z * z / 130.); return dot(uMode, vec3(low, high, fog)) * uPower;
}
float edge(float x) { return x > .195 ? .145 + (x - .195) * .448 : x > .07 ? .12 + (x - .07) * .2 : x > .03 ? .06 + (x - .03) * 1.5 : x * 2.; }
vec3 day(vec2 a) { return pow(texture(uRoad, uEnd + a / vec2(uShape, 1.)).rgb, vec3(2.2)); }
void main() {
  vec2 s = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y) / uSize - .5, uv = .5 + s * uFit; vec2 lo = uFit * .5; vec2 mid = clamp(uEnd - vec2(0., uFit.y * (uDash - .67 - .045 * smoothstep(.6, .74, uDash))), lo, 1. - lo); uv = mid + s * uFit * .985; vec2 a = (uv - uEnd) * vec2(uShape, 1.);
  // Two copies of the road grow towards you and take turns.
  float t = fract(uGone / 26.), t2 = fract(t + .5), w = abs(t * 2. - 1.); w = smoothstep(.1, .9, w); vec3 c = mix(day(a / (1. + t * .16)), day(a / (1. + t2 * .16)), w);
  float lum = dot(c, vec3(.3, .55, .15)), above = smoothstep(-.03, -.1, a.y), z = min(1.3 / max(a.y, .004), 8. / max(abs(a.x), .004)), sky = above * smoothstep(.2, .42, lum); float far = above * smoothstep(.62, .2, abs(a.x + a.y * .45 - .1)) * smoothstep(-.02, -.22, a.y - abs(a.x) * .3); z = mix(z, 900., max(sky, far * .9));
  float l = beam(a, z); vec3 night = mix(c, vec3(lum), .6) * vec3(.045, .07, .15) + vec3(.0015, .0025, .006); night += sky * vec3(.004, .009, .026) * (1. + s.y); vec3 lit = night + c * uLight * l * 1.25;
  float mist = uMode.z; vec3 grey = vec3(.045, .055, .075) * (.7 + .5 * noise(vec2(a.x * 3. + uTime * .05, a.y * 6. - uTime * .03))) ; float veil = (1. - exp(-z / 10.)) * mist; lit = mix(lit, grey, veil * .93); lit += mist * uPower * uLight * .11 * exp(-a.x * a.x / 1.1) * smoothstep(-.05, .12, a.y) * exp(-abs(a.y - .16) * 5.) * (.75 + .5 * noise(a * vec2(5., 12.) - vec2(0., uTime * .6)));
  // Posts at the side of the road, from far to near.
  for (int i = 11; i >= 0; i--) { float q = float(i) * 13. + 13. - mod(uGone, 13.); if (q < 1.6 || q > 150.) continue; float k = 3.15 / q, foot = edge(k), size = .98 / q; for (int side = 0; side < 2; side++) { float x = side == 0 ? -k : k; vec2 p = vec2(a.x - x, foot - a.y) / size; vec2 h = vec2(.062, .5); float d = max(abs(p.x) - h.x, abs(p.y - .5) - h.y), aa = fwidth(p.x) * .9; float in_ = smoothstep(aa, -aa, d), glow = beam(vec2(x, foot - size * .75), q), clear_ = exp(-q / 17. * mist); vec3 body = mix(vec3(.75), vec3(.03), smoothstep(.02, .0, abs(p.y - .77 + p.x * .5) - .12)); vec3 col = (night * .3 + body * uLight * beam(vec2(x, foot - size * .5), q) * .85); col = mix(mix(grey, lit, .5), col, clear_); float eye = smoothstep(aa, -aa, max(abs(p.x) - .036, abs(p.y - .77) - .07)); vec3 amber = side == 0 ? vec3(1., .93, .8) : vec3(1., .42, .06); float back_ = min(4.5, glow * (3. + q * .12)) * clear_; col += eye * amber * back_; lit = mix(lit, col, in_); float r = length(vec2(p.x, p.y - .77)) * size; lit += amber * back_ * (.0000022 / (r * r + .000011)) * smoothstep(1.7, 5., q); } }
  // Dust in the beam.
  float ang = atan(a.y - .02, a.x), rad = length(a - vec2(0., .02)); for (int j = 0; j < 3; j++) { float fj = float(j), n = 42. + fj * 17., id = floor(ang / 6.2832 * n), h1 = hash(vec2(id, fj)), h2 = hash(vec2(id, fj + 7.)); float zz = 1. - fract(h1 + uGone * .052); float r = (.03 + .11 * h2) / (zz + .02), d = abs(fract(ang / 6.2832 * n) - .5) * 6.2832 / n * rad; float dash = smoothstep(.0016 / (zz + .2), .0, d) * smoothstep(r * .05 + .004, 0., abs(rad - r)); lit += dash * uLight * min(1.2, beam(a, zz * 14.)) * .5 * step(.45, h2) * (1. - zz); }
  lit *= 1. - .35 * dot(s, s);
  // The dashboard: soft black leather with a seam, lit a little from the road.
  float wide = uSize.x / uSize.y, top = uDash + .5 * s.x * s.x * min(.12, .05 * wide) - .012, y = s.y + .5 - top, e = 1.2 / uSize.y; float grain = noise(gl_FragCoord.xy * .35) * .5 + noise(gl_FragCoord.xy * .16 + 9.) * .5; vec3 hide = vec3(.0062, .0068, .0085) * (.65 + .7 * grain); hide += uLight * uPower * (.03 + .03 * uMode.y) * exp(-y * 46.) * exp(-s.x * s.x * 5.) * (.6 + .8 * grain); float seam = abs(y - .034), stitch = smoothstep(.0016, .0006, seam) * smoothstep(.5, .3, abs(fract(s.x * wide * 58.) - .5) + .1); hide *= 1. - .6 * smoothstep(.004, .0, seam); hide += stitch * vec3(.05, .032, .008); lit = mix(lit, hide, smoothstep(-e, e, y)); lit *= 1. - .5 * smoothstep(.012, .0, -y) * step(y, 0.); lit = 1. - exp(-lit * 1.55); o = vec4(pow(lit, vec3(1. / 2.2)) + (hash(gl_FragCoord.xy) - .5) / 160., 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), KINDS = ['low', 'high', 'fog'];

function createDrive(root: HTMLElement, stage: HTMLElement, host: HTMLElement, metres: HTMLElement, options: { beams: Beam[]; light: string; horizon: [number, number]; length: number; calm: boolean; onBeam: (i: number) => void }) {
  const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!context) return null; const gl: WebGL2RenderingContext = context;
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); gl.deleteShader(s); } gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const names = new Map<string, WebGLUniformLocation | null>(), at = (n: string) => { if (!names.has(n)) names.set(n, gl.getUniformLocation(program, n)); return names.get(n) ?? null; }, tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 22, 26, 255])); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const { beams, calm, onBeam, horizon } = options, N = beams.length, img = host.querySelector('img'), pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; pen.fillStyle = options.light; pen.fillRect(0, 0, 1, 1); const dye = pen.getImageData(0, 0, 1, 1).data; gl.uniform3f(at('uLight'), (dye[0]! / 255) ** 2.2, (dye[1]! / 255) ** 2.2, (dye[2]! / 255) ** 2.2); const stop = new AbortController(), { signal } = stop;
  let W = 1, H = 1, dash = 0.76, frame = 0, before = 0, gone = 4, speed = 7, last = 0, power = 0, shown = -1, picked = 0, reach = beams[0]?.reach ?? 0, ax = 0, ay = 0, tx = 0, ty = 0, loaded = false, rolling = true, visible = false, dead = false; const mode = [0, 0, 0]; mode[KINDS.indexOf(beams[0]?.kind ?? 'low')] = 1;

  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); const foot = root.querySelector<HTMLElement>('.nd-foot')!; dash = clamp(foot.offsetTop / H - 0.055, 0.45, 0.85); const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.7e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); if (!calm) root.style.height = \`\${Math.round(H * (1 + 0.95 * (N - 1) * options.length + 0.3))}px\`; run(); };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; if (!loaded && img?.complete && img.naturalWidth) { loaded = true; try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } catch { /* the road stays dark */ } }
    const r = root.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - H)), i = calm ? picked : clamp(Math.floor(p * N * 0.9999), 0, N - 1); if (i !== shown) { shown = i; onBeam(i); } const beam = beams[i]!, k = calm ? 1 : 1 - Math.exp(-dt * 6.5); let off = 0; KINDS.forEach((q, j) => { const want = q === beam.kind ? 1 : 0; mode[j]! += (want - mode[j]!) * k; off += Math.abs(want - mode[j]!); }); reach += (beam.reach - reach) * k; metres.textContent = String(Math.round(reach)); if (loaded) power += (1 - power) * (calm ? 1 : 1 - Math.exp(-dt * 2.6));
    const want = calm || !rolling ? 0 : beam.kind === 'fog' ? 7 : beam.kind === 'high' ? 19 : 11; speed += (want - speed) * (1 - Math.exp(-dt * 1.6)); if (Math.abs(speed) < 0.01) speed = 0; const run_ = Math.abs(p - last); last = p; if (!calm) gone += speed * dt + (rolling ? Math.min(run_ * 26, 1.2) : 0); ax += (tx - ax) * (1 - Math.exp(-dt * 4)); ay += (ty - ay) * (1 - Math.exp(-dt * 4)); const flick = calm ? 1 : power < 0.9 ? power * (Math.sin(now * 0.05) > -0.4 ? 1 : 0.35) : power;
    const shape = img?.naturalWidth ? img.naturalWidth / img.naturalHeight : 1.5, wide = W / H; gl.uniform2f(at('uSize'), canvas.width, canvas.height); const near = 0.54 + 0.28 * clamp((dash - 0.56) / 0.16); gl.uniform2f(at('uFit'), Math.min(1, wide / shape) * near, Math.min(1, shape / wide) * near); gl.uniform1f(at('uDash'), dash); gl.uniform2f(at('uEnd'), horizon[0], horizon[1]); gl.uniform2f(at('uAim'), ax, ay); gl.uniform3f(at('uMode'), mode[0]!, mode[1]!, mode[2]!); gl.uniform1f(at('uShape'), shape); gl.uniform1f(at('uGone'), gone); gl.uniform1f(at('uPower'), flick); gl.uniform1f(at('uTime'), speed === 0 && !rolling ? 0 : now / 1000 % 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); if (loaded) root.dataset.begun = '';
    if (calm ? !loaded : rolling || speed > 0 || off > 0.002 || power < 0.995 || Math.abs(tx - ax) + Math.abs(ty - ay) > 0.0005) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : ''; addEventListener('scroll', run, { signal, passive: true }); img?.addEventListener('load', run, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); if (!calm) stage.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const b = stage.getBoundingClientRect(); tx = ((e.clientX - b.left) / W - 0.5) * 0.34; ty = clamp((e.clientY - b.top) / H - 0.5, -0.3, 0.3) * 0.12; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root); const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting && img) { img.loading = 'eager'; soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root); const watch = new ResizeObserver(size); watch.observe(stage); watch.observe(root.querySelector('.nd-foot')!); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); for (const k of ['live', 'begun']) delete root.dataset[k]; }; canvas.addEventListener('webglcontextlost', finish);
  return { go(i: number) { if (calm) { picked = i; run(); return; } const r = root.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + ((i + 0.5) / N) * (r.height - H), behavior: 'smooth' }); }, roll(on: boolean) { rolling = on; run(); }, destroy() { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function NightDrive({ title = 'See the bend before it comes', beams = BEAMS, unit = 'm', action = { label: 'Get the lamp', href: '#lamp' }, light = '#fff1d6', road = 'https://images.unsplash.com/photo-1637139498630-9a580b24fa75?w=2000&q=82&auto=format', horizon = [0.49, 0.64], length = 1, className, style }: NightDriveProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), metres = useRef<HTMLSpanElement>(null), drive = useRef<ReturnType<typeof createDrive>>(null), [calm, setCalm] = useState(false), [now, setNow] = useState(0), [rolling, setRolling] = useState(true), key = JSON.stringify([beams, light, horizon]);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (!root.current || !stage.current || !host.current || !metres.current) return; const [list, dye, end] = JSON.parse(key) as [Beam[], string, [number, number]]; setRolling(true);
    drive.current = createDrive(root.current, stage.current, host.current, metres.current, { beams: list, light: dye, horizon: end, length: clamp(length, 0.5, 4), calm, onBeam: setNow });
    return () => { drive.current?.destroy(); drive.current = null; };
  }, [key, road, length, calm]);

  return (
    <section ref={root} className={['nd', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="nd-stage">
        <div ref={host} className="nd-view" aria-hidden="true"><img key={road} src={road} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
        <header><h2>{title}</h2>{action && <a href={action.href}>{action.label}</a>}</header>
        <div className="nd-foot">
          <div className="nd-reach" aria-hidden="true"><span ref={metres}>{beams[0]?.reach}</span> {unit}</div>
          <ul>{beams.map((b, i) => <li key={b.name} data-now={i === now ? '' : undefined}><h3>{b.name}<span>, {b.reach} {unit}</span></h3><p>{b.text}</p></li>)}</ul>
          <div className="nd-keys"><div role="group" aria-label={title}>{beams.map((b, i) => <button key={b.name} type="button" aria-pressed={i === now} onClick={() => drive.current?.go(i)}>{b.name}</button>)}</div><button type="button" className="nd-stop" onClick={() => { drive.current?.roll(!rolling); setRolling(!rolling); }}>{rolling ? 'Pull over' : 'Drive on'}</button></div>
        </div>
      </div>
    </section>
  );
}

export default NightDrive;
`;export{e as default};