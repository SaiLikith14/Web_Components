var e=`'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type ReactNode, type SyntheticEvent } from 'react';
import './FourFridays.css';

export interface Stem {
  name: string;
  /** One flower on black. */
  photo: { src: string; ratio: number; /** where the stem begins */ root: [x: number, y: number]; /** left, top, right, bottom of what is used */ box: [number, number, number, number]; /** height of the whole photo, 1 is the height of the flower bed */ size: number; /** turns the head upright, in radians */ tilt?: number; /** how bright the black is, 0 to 0.2 */ black?: number };
  /** Height of the stem, 0.3 to 0.9. */
  tall: number;
  green: string;
}
export interface Plan { id: string; label: string; price: string; /** Which of the stems arrive, counted from 0. */ stems: number[] }
export interface FourFridaysProps {
  title?: ReactNode;
  text?: ReactNode;
  stems?: Stem[];
  plans?: Plan[];
  button?: string;
  thanks?: ReactNode;
  note?: ReactNode;
  /** Receives the address and the plan. Reject or throw to show an error. */
  onSubscribe?: (email: string, plan: Plan) => void | Promise<void>;
  className?: string;
  style?: CSSProperties;
}

const url = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=1500&q=82&auto=format&fit=crop\`;
const STEMS: Stem[] = [
  { name: 'Tulip', tall: 0.62, green: '#4f8a3a', photo: { src: url('1775693258195-785b879b9e60'), ratio: 0.75, root: [0.458, 0.424], box: [0.3, 0.19, 0.6, 0.428], size: 1.2, black: 0.03 } },
  { name: 'Rose', tall: 0.57, green: '#3f6b3c', photo: { src: url('1615500012412-a1bb591e3a28'), ratio: 0.6667, root: [0.392, 0.68], box: [0.28, 0.33, 0.65, 0.69], size: 1.2, tilt: 0.13, black: 0.12 } },
  { name: 'Lily', tall: 0.35, green: '#47793a', photo: { src: url('1776372447943-c348355bc7f7'), ratio: 0.6667, root: [0.588, 0.75], box: [0.05, 0.08, 0.96, 0.765], size: 0.66, tilt: 0.1, black: 0.075 } },
  { name: 'Aster', tall: 0.6, green: '#5a7d4c', photo: { src: url('1643050361853-46ce8613ab7e'), ratio: 0.5625, root: [0.527, 0.965], box: [0.18, 0.62, 0.78, 0.975], size: 1.02, black: 0.02 } },
];
const PLANS: Plan[] = [
  { id: 'weekly', label: 'Every Friday', price: '€18 each', stems: [0, 1, 2, 3] },
  { id: 'fortnightly', label: 'Every other Friday', price: '€20 each', stems: [0, 2] },
  { id: 'monthly', label: 'One Friday a month', price: '€24 each', stems: [1] },
];

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto; uniform vec2 uSize, uRoot; uniform vec4 uBox; uniform vec3 uGreen, uWall; uniform float uDpr, uBase, uLong, uBend, uWave, uSeed, uScale, uRatio, uTilt, uBlack, uBloom, uShade, uTime; uniform int uPass; out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float mid(float s) { return uBase + uBend * s * s + sin(s * 4.2 + uSeed) * uSize.y * .009 * s; }
float slope(float s) { return (2. * uBend * s + cos(s * 4.2 + uSeed) * 4.2 * uSize.y * .009 * s) / uLong; }
vec4 over(vec4 a, vec4 b) { return b + a * (1. - b.a); }
void main() {
  vec2 p = vec2(gl_FragCoord.x, uDpr * uSize.y - gl_FragCoord.y) / uDpr; float H = uSize.y;
  if (uPass == 0) { // the wall, with a window's light on it
    vec2 q = p / uSize; float glow = exp(-dot((q - vec2(.42, .34)) * vec2(1.1, 1.5), (q - vec2(.42, .34)) * vec2(1.1, 1.5)) * 3.4); vec3 c = uWall * (.62 + 1.15 * glow); vec2 e = min(q, 1. - q); float inside = smoothstep(0., .3, q.x) * smoothstep(0., .2, q.y);
    c += (noise(p * .9) - .5) * .012; o = vec4(mix(uWall, c, inside), 1.); return;
  }
  float soft = uPass == 1 ? H * .016 : 1.; if (uPass == 1) p -= vec2(H * .055, H * .045);
  vec4 all = vec4(0.); float base = H + 24., s = (base - p.y) / uLong;
  // Leaves first, they stand behind
  for (int k = 0; k < 2; k++) {
    float f = float(k), at = .2 + .24 * f + .08 * hash(vec2(uSeed, f)), side = mod(f + floor(uSeed), 2.) < 1. ? 1. : -1.; vec2 a = vec2(mid(at), base - at * uLong), d = p - a; float turn = side * (.42 + .12 * sin(uTime * .7 + uSeed + f)) + slope(at) + uBend / uLong * .5, c = cos(turn), n = sin(turn);
    vec2 q = vec2(d.x * c + d.y * n, d.x * n * -1. + d.y * c); float len = H * (.27 - .05 * f) * uBloom, v = -q.y / len; if (v < 0. || v > 1.) continue; q.x -= side * v * v * H * .035; float w = H * .021 * pow(sin(3.1416 * pow(v, .8)), .85), x = q.x / max(w, .5), cover = smoothstep(w + soft, w - soft, abs(q.x));
    vec3 g = uGreen * (.34 + .5 * v + .38 * (1. - abs(x + .35 * side))) * (1. - .3 * exp(-abs(x) * 14.)) * (.88 + .24 * noise(vec2(x * 7., v * 60.))); all = over(all, vec4(g, 1.) * cover);
  }
  if (s > -.05 && s < 1.01) { float w = H * .0062 * (1.25 - .35 * s), x = (p.x - mid(s)) * cos(atan(slope(s))), r = x / w, cover = smoothstep(w + soft, w - soft, abs(x)); vec3 g = uGreen * (.30 + .78 * pow(max(1. - (r + .3) * (r + .3), 0.), .6)) + vec3(.9, 1., .8) * .22 * exp(-pow((r + .35) * 4., 2.)); g *= .9 + .2 * noise(vec2(r * 2., p.y * .12)); all = over(all, vec4(g, 1.) * cover); }
  // The head is the photo, without its black, turned the way the stem leans
  vec2 a = vec2(mid(1.), base - uLong), d = p - a; float t = atan(slope(1.)) + uTilt * -1. + uBend / uLong * .35, c = cos(t), n = sin(t); vec2 q = vec2(d.x * c + d.y * n, -d.x * n + d.y * c) / (uScale * H * (.55 + .45 * uBloom)); vec2 uv = uRoot + vec2(q.x / uRatio, q.y);
  vec2 e = smoothstep(vec2(0.), vec2(.03, .02), uv - uBox.xy) * smoothstep(vec2(0.), vec2(.03, .012), uBox.zw - uv); float in_ = e.x * e.y;
  if (in_ > 0.) { vec3 k = uPass == 1 ? textureLod(uPhoto, uv, 5.).rgb : texture(uPhoto, uv).rgb; float m = max(k.r, max(k.g, k.b)), cover = smoothstep(uBlack, uBlack + (uPass == 1 ? .3 : .085), m) * in_; k = max(k - uBlack * .55, 0.) / (1. - uBlack * .55); all = over(all, vec4(k * 1.06, 1.) * cover); }
  if (uPass == 1) all = vec4(0., 0., 0., all.a * .46); o = all * uShade;
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
type Look = Omit<Stem, 'name'>;
interface Bed { pick: (stems: number[]) => void; bow: () => void; end: () => void }

function growBed(root: HTMLElement, bed: HTMLElement, looks: Look[], first: number[]): Bed | null {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The flowers could not be drawn'); return null; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const places = new Map<string, WebGLUniformLocation | null>(), u = (name: string) => { if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name)); return places.get(name) ?? null; };
  const colour = (css: string) => { const c = document.createElement('canvas').getContext('2d')!; c.fillStyle = css; c.fillRect(0, 0, 1, 1); const d = c.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255] as const; };
  const imgs = [...root.querySelectorAll<HTMLImageElement>('.ff-still img')], greens = looks.map((l) => colour(l.green)), wall = colour(getComputedStyle(root).backgroundColor), pics: (WebGLTexture | null)[] = looks.map(() => null), n = looks.length;
  const plant = looks.map(() => ({ up: 0, vu: 0, lean: 0, vl: 0 })), pointer = { x: -1e4, y: 0, v: 0, at: 0 }; let chosen = new Set(first), pad = 0, W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, born = -1, bowed = -9, picked = -9, visible = false, seen = false, dead = false;
  const load = (i: number) => {
    const img = imgs[i]; if (!img || pics[i] || !img.complete || !img.naturalWidth) return; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { root.dispatchEvent(new Event('ff-fail')); return; }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); pics[i] = t;
  };
  const xOf = (i: number) => pad + (0.5 + ((i + 0.5) / n - 0.5) * 0.94) * (W - pad), size = () => Math.min(H, ((W - pad) / n) * 3.55);
  const draw = () => {
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 3000); gl.uniform3f(u('uWall'), ...wall); gl.disable(gl.BLEND); gl.uniform1i(u('uPass'), 0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.BLEND);
    for (const pass of [1, 2]) looks.forEach((l, i) => {
      const s = plant[i]!, t = pics[i]; if (!t || s.up < 0.015) return; const { photo: f } = l; gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u('uPass'), pass); gl.uniform1f(u('uBase'), xOf(i)); gl.uniform1f(u('uLong'), Math.max(4, H * l.tall * s.up)); gl.uniform1f(u('uBend'), s.lean * H * l.tall); gl.uniform1f(u('uSeed'), i * 1.9 + 0.4); gl.uniform1f(u('uScale'), (f.size * size()) / H); gl.uniform1f(u('uRatio'), f.ratio); gl.uniform2f(u('uRoot'), ...f.root); gl.uniform4f(u('uBox'), ...f.box); gl.uniform1f(u('uTilt'), f.tilt ?? 0); gl.uniform1f(u('uBlack'), f.black ?? 0.04); gl.uniform3f(u('uGreen'), ...greens[i]!); gl.uniform1f(u('uBloom'), clamp(s.up, 0, 1.1)); gl.uniform1f(u('uShade'), clamp(s.up * 5)); gl.drawArrays(gl.TRIANGLES, 0, 3);
    });
  };
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; if (seen && born < 0 && pics.some(Boolean)) { born = time; picked = time; root.dataset.begun = ''; }
    pointer.v *= Math.exp(-dt * 9); let order = 0;
    looks.forEach((l, i) => {
      const s = plant[i]!, on = born >= 0 && chosen.has(i) && !!pics[i], wait = on ? order++ * 0.15 : 0, want = on && time - picked > wait ? 1 : on ? s.up : 0; s.vu += ((want - s.up) * (want ? 34 : 60) - s.vu * (want ? 6.2 : 13)) * dt; s.up = Math.max(0, s.up + s.vu * dt);
      const height = H * l.tall * s.up, away = xOf(i) + s.lean * height - pointer.x, near = Math.exp(-Math.pow(away / (W * 0.075), 2)) * (pointer.y > H - height - H * 0.24 ? 1 : 0), breeze = (Math.sin(time * 0.55 + i * 1.3) * 0.05 + Math.sin(time * 1.37 + i * 2.1) * 0.018) * (0.6 + 0.4 * Math.sin(time * 0.21)), bow = time - bowed < 1.15 ? 0.46 * Math.sin((clamp((time - bowed - i * 0.07) / 0.95) * Math.PI)) : 0;
      s.vl += ((breeze + bow + (i - (n - 1) / 2) * 0.012 - s.lean) * 30 - s.vl * 3.1 + near * pointer.v * 46 + s.vu * Math.sin(i * 2.4 + 1) * 0.9) * dt; s.lean = clamp(s.lean + s.vl * dt, -0.62, 0.62);
    });
    draw(); run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { W = canvas.clientWidth; H = canvas.clientHeight; pad = W - bed.clientWidth; if (!W || !H) return; dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(1.9e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); draw(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('ff-fail')), { signal });
  root.dataset.live = ''; bed.prepend(canvas); measure(); imgs.forEach((img, i) => { load(i); img.addEventListener('load', () => load(i), { signal }); });
  const sizes = new ResizeObserver(measure); sizes.observe(bed); const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.35) seen = true; before = performance.now(); run(); }, { threshold: [0, 0.36] }); watch.observe(bed); document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  root.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, t = performance.now(), dt = clamp((t - pointer.at) / 1000, 0.004, 0.1); if (pointer.x > -9e3) pointer.v = clamp(pointer.v + ((x - pointer.x) / W / dt) * 0.16, -1.6, 1.6); pointer.x = x; pointer.y = e.clientY - r.top; pointer.at = t; }, { signal }); root.addEventListener('pointerleave', () => { pointer.x = -1e4; }, { signal });
  return {
    pick: (stems) => { chosen = new Set(stems); picked = time; }, bow: () => { bowed = time; },
    end: () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); delete root.dataset.live; delete root.dataset.begun; },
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

export function FourFridays({
  title = 'Flowers on Friday', text = 'Cut in the morning, at your door before supper. Choose how often.', stems = STEMS, plans = PLANS, button = 'Send me flowers',
  thanks = 'Thank you. Look out for us on Friday.', note = 'Stop whenever you like.', onSubscribe, className, style,
}: FourFridaysProps) {
  const root = useRef<HTMLElement>(null), bed = useRef<HTMLDivElement>(null), engine = useRef<Bed>(null), [at, setAt] = useState(0), [state, setState] = useState<'ready' | 'busy' | 'done' | 'failed'>('ready'), id = useId();
  const plan = plans[Math.min(at, plans.length - 1)]!, picked = useRef(plan.stems), key = JSON.stringify(stems.map(({ photo, tall, green }) => ({ photo, tall, green })));
  useEffect(() => { picked.current = plan.stems; engine.current?.pick(plan.stems); }, [plan]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current, looks = JSON.parse(key) as Look[];
    const finish = () => { engine.current?.end(); engine.current = null; }, begin = () => { finish(); if (!calm.matches && root.current && bed.current) engine.current = growBed(root.current, bed.current, looks, picked.current); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('ff-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('ff-fail', finish); finish(); };
  }, [key]);

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); if (state === 'busy') return; const email = String(new FormData(e.currentTarget).get('email') ?? ''); setState('busy');
    try { await onSubscribe?.(email, plan); setState('done'); engine.current?.bow(); } catch { setState('failed'); }
  };

  return (
    <section ref={root} className={\`ff\${className ? \` \${className}\` : ''}\`} style={{ '--ff-count': stems.length, ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div className="ff-words">
        <h2 id={\`\${id}t\`}>{title}</h2><p>{text}</p>
        <form onSubmit={send}>
          <fieldset><legend>How often</legend>{plans.map((p, i) => <label key={p.id}><input type="radio" name={\`\${id}p\`} checked={i === at} onChange={() => setAt(i)} /><span>{p.label}</span><b>{p.price}</b></label>)}</fieldset>
          <div className="ff-send"><label htmlFor={\`\${id}e\`}>Email</label><input id={\`\${id}e\`} name="email" type="email" required autoComplete="email" placeholder="you@example.com" /><button type="submit" disabled={state === 'busy'}>{state === 'busy' ? 'Sending' : button}</button></div>
          <p className="ff-note" role="status">{state === 'done' ? thanks : state === 'failed' ? 'That did not work. Please try again.' : note}</p>
        </form>
      </div>
      <div ref={bed} className="ff-bed" aria-hidden="true">
        <div className="ff-still">{stems.map((s, i) => <span key={s.name} data-on={plan.stems.includes(i) || undefined}><img src={s.photo.src} alt="" crossOrigin="anonymous" onError={again} style={{ objectPosition: \`\${s.photo.root[0] * 100}% \${((s.photo.box[1] + s.photo.box[3]) / 2) * 100}%\` }} /></span>)}</div>
      </div>
    </section>
  );
}

export default FourFridays;
`;export{e as default};