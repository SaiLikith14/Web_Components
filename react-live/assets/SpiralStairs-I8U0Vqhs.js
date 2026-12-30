var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from 'react';
import './SpiralStairs.css';

/* ---------------------------------- Props --------------------------------- */

export interface Landing {
  /** Number of the stair this part belongs to. */
  step: number;
  title: string;
  text: string;
}

export interface SpiralStairsProps {
  title?: string;
  text?: string;
  /** Three to six parts, from the top down. */
  landings?: Landing[];
  /** Number of stairs down to the floor. */
  steps?: number;
  /** Stands on the floor, at the end. */
  end?: { title: string; text?: string; action?: { label: string; href: string } };
  /** Word beside the number. */
  unit?: string;
  /** How far one part scrolls, in screen heights. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const LANDINGS: Landing[] = [
  { step: 41, title: 'The keeper slept here', text: 'One bed, one lamp, one window. The window faced the wrong way, so he learned the sea by ear.' },
  { step: 104, title: 'Oil came up by hand', text: 'Forty litres every evening, in two cans. The left hand always arrived first.' },
  { step: 163, title: 'The storm of 1899', text: 'Nobody climbed for nine days. The light never went out, and nobody has said who kept it.' },
  { step: 222, title: 'Listen to the wall', text: 'Put an ear against the stone and you hear waves, even at low tide.' },
];

/* The photo of the stairs repeats: this much larger and this much turned, it fits onto itself. */
const PHOTO = '1550611344-9603469a9e9a', EYE = [0.385, 0.4972] as const, AGAIN = 1.86, TURN = (5 * Math.PI) / 180, OUTER = 0.325, STAR = 0.09375, FLOORS = 5;

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uStairs, uFloor; uniform vec2 uSize, uEye, uPhoto; uniform float uDpr, uScale, uZoom, uTurn, uTime, uBlur, uDepth; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 stairs(vec2 c, float zoom) { // c: distance from the eye, in widths of the photo
  float r = length(c) + 1e-6, k = log(\${AGAIN}), base = (log(r) - log(\${OUTER})) / k - zoom; vec3 sum = vec3(0.); float all = 0.; float near = min(ceil(-base - .5) - 1., \${FLOORS}. - 2.);
  for (int i = 0; i < 3; i++) { float m = near + float(i); bool last = m >= \${FLOORS}. - .01; if (m > \${FLOORS}. + .01) continue; float q = base + m, w = smoothstep(.11, -.11, q) * (last ? 1. : smoothstep(-1.11, -.89, q)); if (w < .002) continue;
    float a = \${TURN.toFixed(5)} * m, s = pow(\${AGAIN}, m - zoom); mat2 t = mat2(cos(a), sin(a), -sin(a), cos(a)); vec2 d = t * c * s, uv = vec2(\${EYE[0]}, \${EYE[1]}) + d * vec2(1., uPhoto.x / uPhoto.y); vec2 g = c * s; vec3 p = textureGrad(uStairs, uv, vec2(s / (uScale * uDpr), 0.), vec2(0., s / (uScale * uDpr) * uPhoto.x / uPhoto.y)).rgb;
    if (last) { vec2 f = d / (2. * \${STAR}) + .5; float inside = smoothstep(.98, .8, length(d) / \${STAR}); if (inside > 0.) p = mix(p, textureGrad(uFloor, f, vec2(s / (uScale * uDpr) / (2. * \${STAR}), 0.), vec2(0., s / (uScale * uDpr) / (2. * \${STAR}))).rgb, inside); }
    sum += p * p * w; all += w; }
  return sum / max(all, .001);
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, c = (p - uEye) / uScale; float a = uTurn; c = mat2(cos(a), sin(a), -sin(a), cos(a)) * c; vec3 s = vec3(0.); int n = uBlur > .004 ? 6 : 1; float j = hash(gl_FragCoord.xy + fract(uTime));
  for (int i = 0; i < n; i++) { float k = n == 1 ? 0. : (float(i) + j) / 6. - .5; float b = k * uBlur * .5; s += stairs(mat2(cos(b), sin(b), -sin(b), cos(b)) * c, uZoom + k * uBlur); } s /= float(n);
  vec2 v = p - uEye; float r = length(v) / min(uSize.x, uSize.y), ang = atan(v.y, v.x); // The lamp of the lighthouse turns above.
  float beam = pow(.5 + .5 * cos(ang - uTime * .55 + log(r + .05) * .5), 13.) * smoothstep(.06, .5, r) * (1. - uDepth * .75); s *= .72 + beam * 1.7; s += beam * vec3(.05, .036, .012);
  s *= mix(vec3(1.06, .98, .88), vec3(.72, .92, 1.25), smoothstep(0., .75, uDepth) * smoothstep(.0, .5, r)); s *= 1.12 - .55 * smoothstep(.35, 1.25, r); s += exp(-r * 13.) * vec3(.10, .13, .16) * (1. - uDepth);
  s = 1. - exp(-s * 1.45); o = vec4(pow(s, vec3(1. / 2.05)) + (j - .5) / 255., 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function createStairs(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { screens: number; calm: boolean; onProgress: (p: number) => void }) {
  const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!context) return null; const gl: WebGL2RenderingContext = context;
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); gl.deleteShader(s); } gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const names = new Map<string, WebGLUniformLocation | null>(), at = (n: string) => { if (!names.has(n)) names.set(n, gl.getUniformLocation(program, n)); return names.get(n) ?? null; };
  const { calm, screens, onProgress } = options, photos = [...host.querySelectorAll('img')], ready = photos.map(() => false), stop = new AbortController(), { signal } = stop; photos.forEach((_, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 22, 26, 255])); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT], [gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v); }); gl.uniform1i(at('uStairs'), 0); gl.uniform1i(at('uFloor'), 1);
  const wide = gl.getExtension('EXT_texture_filter_anisotropic'); let W = 1, H = 1, scale = 1, deep = 7, frame = 0, before = 0, time = 0, go = 0, shown = 0, old = 0, entry = calm ? 1 : 0, visible = false, dead = false;

  const load = () => photos.forEach((img, i) => { if (ready[i] || !img.complete || !img.naturalWidth) return; ready[i] = true; gl.activeTexture(gl.TEXTURE0 + i); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (wide) gl.texParameterf(gl.TEXTURE_2D, wide.TEXTURE_MAX_ANISOTROPY_EXT, 4); } catch { ready[i] = false; } if (i === 0) gl.uniform2f(at('uPhoto'), img.naturalWidth, img.naturalHeight); });
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))), phone = W < 768; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); scale = Math.max(W * 0.92, H * 1.5); const star = Math.min(W * (phone ? 0.4 : 0.21), H * 0.36); deep = FLOORS + Math.log(star / (scale * 0.0405)) / Math.log(AGAIN); gl.uniform2f(at('uSize'), W, H); gl.uniform2f(at('uEye'), W * (phone ? 0.5 : 0.66), H * (phone ? 0.35 : 0.5)); gl.uniform1f(at('uDpr'), dpr); gl.uniform1f(at('uScale'), scale); root.style.height = \`\${H * (1 + screens)}px\`; read(); run(); };
  const read = () => { const b = root.getBoundingClientRect(); go = clamp(-b.top / Math.max(1, b.height - H)); onProgress(go); };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; load(); if (!calm) time += dt; if (ready[0]) entry = Math.min(1, entry + dt / 2.2); shown = calm ? go : shown + (go - shown) * (1 - Math.exp(-dt * 7));
    const ease = 1 - (1 - entry) ** 3, zoom = shown * deep - (1 - ease) * 1.6, v = clamp((zoom - old) / Math.max(dt, 0.004) * 0.012, -0.22, 0.22); old = zoom; gl.uniform1f(at('uZoom'), zoom); gl.uniform1f(at('uTurn'), Math.PI - TURN * FLOORS + (deep - zoom) * (calm ? 0 : 0.62) + (calm ? 0 : Math.sin(time * 0.3) * 0.012)); gl.uniform1f(at('uTime'), calm ? 2 : time); gl.uniform1f(at('uBlur'), calm ? 0 : Math.abs(v)); gl.uniform1f(at('uDepth'), shown); gl.drawArrays(gl.TRIANGLES, 0, 3); if (ready[0]) root.dataset.begun = ''; if (!calm || !ready[0] || !ready[1]) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : ''; addEventListener('scroll', () => { read(); run(); }, { passive: true, signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); for (const img of photos) img.addEventListener('load', run, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(stage); const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { for (const img of photos) img.loading = 'eager'; soon.disconnect(); } }, { rootMargin: '150% 0px' }); soon.observe(root); const watch = new ResizeObserver(size); watch.observe(stage); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.height = ''; delete root.dataset.live; delete root.dataset.begun; }; canvas.addEventListener('webglcontextlost', finish);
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

export function SpiralStairs({ title = '257 steps down to the star', text = 'Mind your head. The rail is on the right.', landings = LANDINGS, steps = 257, end = { title: 'You are down', text: 'Now try it upwards. The door is open from April to October.', action: { label: 'Plan your climb', href: '#visit' } }, unit = 'Step', length = 1.3, className, style }: SpiralStairsProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), [calm, setCalm] = useState(false), [step, setStep] = useState(0), count = landings.length, gap = steps / (count + 1) / 2;
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (!root.current || !stage.current || !host.current) return;
    return createStairs(root.current, stage.current, host.current, { screens: (count + 2) * length, calm, onProgress: (p) => setStep(Math.round(clamp(p / 0.95) * steps)) }) ?? undefined;
  }, [count, length, steps, calm]);
  const down = step >= steps - gap * 0.35, on = down ? count + 1 : landings.reduce((best, l, i) => (Math.abs(l.step - step) < Math.min(gap, Math.abs((landings[best - 1]?.step ?? -1e9) - step)) ? i + 1 : best), 0), first = step < Math.min(gap * 0.6, (landings[0]?.step ?? 1e9) - gap);
  const src = (q: string) => \`https://images.unsplash.com/photo-\${PHOTO}?\${q}&q=82&auto=format\`, mark = (i: number) => ({ 'data-on': on === i && !(i === 0 && !first) ? '' : undefined });

  return (
    <section ref={root} className={['ss', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="ss-stage">
        <div ref={host} className="ss-view" aria-hidden="true"><img src={src('w=2600')} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /><img src={src('rect=1435,1161,924,924&w=1000')} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
        <div className="ss-part" {...mark(0)}><h2>{title}</h2><p>{text}</p></div>
        {landings.map((l, i) => <div key={l.step} className="ss-part" {...mark(i + 1)}><h3>{l.title}</h3><p>{l.text}</p></div>)}
        <div className="ss-part" {...mark(count + 1)}><h3>{end.title}</h3>{end.text && <p>{end.text}</p>}{end.action && <a href={end.action.href}>{end.action.label}</a>}</div>
        <div className="ss-count" aria-hidden="true"><span>{unit}</span> <b>{step}</b></div>
      </div>
    </section>
  );
}

export default SpiralStairs;
`;export{e as default};