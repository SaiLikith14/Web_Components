var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './ByTheScoop.css';

/* ---------------------------------- Props --------------------------------- */

export interface ScoopPlan {
  name: string;
  /** With its currency, such as £3. */
  price: string;
  /** One short sentence. */
  text?: ReactNode;
  /** The scoop that this price adds: its colour, a second colour that runs through it, and the colour of the bits in it. */
  scoop: { color: string; swirl?: string; bits?: string };
}

export interface ConePhoto {
  /** An empty cone that stands upright on a plain ground. */
  src: string;
  srcSet?: string;
  /** Middle of the opening, half its width, and where the cone ends. All are parts of the photo's width, also the vertical ones. */
  opening: [x: number, y: number, half: number];
  foot: number;
}

export interface ByTheScoopProps {
  title?: ReactNode;
  text?: ReactNode;
  action?: { label: string; href: string };
  /** Two or three prices, from small to large. */
  plans?: ScoopPlan[];
  cone?: ConePhoto;
  /** Colour of the type. */
  color?: string;
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const url = (w: number) => \`https://images.unsplash.com/photo-1559703248-dcaaec9fab78?w=\${w}&q=82&auto=format\`;
const CONE: ConePhoto = { src: url(1400), srcSet: [1000, 1400, 2000].map((w) => \`\${url(w)} \${w}w\`).join(', '), opening: [0.495, 0.42, 0.165], foot: 1.08 };
const PLANS: ScoopPlan[] = [
  { name: 'One scoop', price: '£3', text: 'For adults, in public.', scoop: { color: '#f794ac', swirl: '#e04571' } },
  { name: 'Two scoops', price: '£5', text: 'For when it’s sunny.', scoop: { color: '#fbeecb', bits: '#3a1c10' } },
  { name: 'Three scoops', price: '£6.50', text: 'For a good reason. Or none.', scoop: { color: '#c9d99c', swirl: '#a3bf68', bits: '#62802f' } },
];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto; uniform vec3 uPlace, uC[3], uColor[3], uSwirl[3]; uniform vec4 uBits[3]; uniform vec2 uSize; uniform float uDpr, uTall, uR, uSquash[3], uSpin, uLand, uFoot; out vec4 o;
float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + 1.), f.x), f.y), f.z); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
vec3 local(vec3 p, int i) { p -= uC[i]; p /= uR; p.xz /= 1. + uSquash[i] * .5; p.y /= 1. - uSquash[i]; float a = uSpin + float(i) * 2.1, c = cos(a), s = sin(a); p.xz = mat2(c, s, -s, c) * p.xz; return p; }
float scoop(vec3 p, int i, bool fine) {
  float id = float(i) * 9.7 + 4.4, w = noise(p * 2.2 + id); float d = length(p * vec3(1., 1.05, 1.)) - .96 - (w - .5) * .1; vec3 q = vec3(p.x * 2.2, p.y * 8.5 + w * 3.4 + p.x * 1.4, p.z * 2.2); float drag = noise(q + id); d -= (drag - .5) * .07; // pulled by the spoon
  float a = atan(p.z, p.x), lump = noise(vec3(cos(a) * 3.1, sin(a) * 3.1, id)), ring = length(vec2(length(p.xz) - .84, (p.y + .5 + .13 * lump) * 1.15)) - .13 - .17 * lump; d = smin(d, ring, .13); d = max(d, -.86 - p.y); // the ragged skirt
  if (fine) { d -= (noise(p * vec3(12., 19., 12.) + id) - .5) * .024 + (noise(p * 40.) - .5) * .013 + smoothstep(.62, .8, noise(q * vec3(1.6, 1.4, 1.6) + 4.)) * -.018; } return d * .62;
}
float map(vec3 p, bool fine, out int id) { float b = 1e3; id = 0; for (int i = 0; i < 3; i++) { vec3 g = p - uC[i]; if (dot(g, g) > uR * uR * 2.4) { b = min(b, (length(g) - uR * 1.35)); continue; } float d = scoop(local(p, i), i, fine) * uR; if (d < b) { b = d; id = i; } } return b; }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, p = (px - uPlace.xy) / uPlace.z, uv = clamp(p, vec2(0.), vec2(1., uTall)); float away = max(length(p - uv), 0.), pix = 1. / (uPlace.z * uDpr);
  vec3 c = textureGrad(uPhoto, vec2(uv.x, uv.y / uTall), vec2(pix * (1. + away * 60.), 0.), vec2(0., pix * (1. + away * 60.))).rgb; float cone = smoothstep(-.1, .15, c.r - c.b);
  c *= mix(1., mix(1., .42 + .58 * smoothstep(0., .15, p.y + uC[0].y - uR * .82), cone), uLand); vec4 a = vec4(0); bool close = false; for (int i = 0; i < 3; i++) close = close || length(vec2(p.x, -p.y) - uC[i].xy) < uR * 1.45;
  if (close) {
    const float T = .17; mat2 tilt = mat2(cos(T), sin(T), -sin(T), cos(T)); vec3 rd = vec3(0., 0., -1.); vec3 ro = vec3(p.x, -p.y, uR * 1.5); float t = 0., m = 1e3, near = 0.; int id; bool hit = false;
    for (int s = 0; s < 44; s++) { float d = map(ro + rd * t, false, id); if (d < m) { m = d; near = t; } if (d < pix * .5) { hit = true; break; } t += d; if (t > uR * 3.) break; }
    float cover = hit ? 1. : smoothstep(1.3, .1, m / pix); if (cover > 0.) { if (!hit) t = near;
      vec3 q = ro + rd * t; int z; float e = max(pix * .9, uR * .006); vec2 k = vec2(1, -1); vec3 n = normalize(k.xyy * map(q + k.xyy * e, true, z) + k.yyx * map(q + k.yyx * e, true, z) + k.yxy * map(q + k.yxy * e, true, z) + k.xxx * map(q + k.xxx * e, true, z)); vec3 l = local(q, id), L = normalize(vec3(-.62, .62, .55));
      vec3 col = uColor[id]; float w = noise(l * vec3(1.6, 2.6, 1.6) + float(id) * 3. + noise(l * 3.) * 1.2); col = mix(col, uSwirl[id], smoothstep(.36, .74, w) * .85); col *= .93 + .14 * noise(l * 24.);
      if (uBits[id].a > 0.) { vec3 g = l * 4.2 + float(id) * 5., f = floor(g); for (int x = 0; x < 8; x++) { vec3 b = f + vec3(x & 1, (x >> 1) & 1, x >> 2) - step(fract(g), vec3(.5)); float r = hash(b); vec3 v = g - b - .5 - (vec3(hash(b + 3.), hash(b + 5.), hash(b + 8.)) - .5) * .5; v.xy = mat2(cos(r * 9.), sin(r * 9.), -sin(r * 9.), cos(r * 9.)) * v.xy; vec3 h = abs(v) - vec3(.2, .055, .16) * (.4 + r * .9); col = mix(col, uBits[id].rgb, smoothstep(.03, -.02, max(h.x, max(h.y, h.z))) * step(.3, r)); } }
      float occ = 1.; for (int i = 0; i < 3; i++) if (i != id) { vec3 g = uC[i] - q; float D = length(g); occ *= 1. - .8 * clamp(dot(n, g / D) * .5 + .5, 0., 1.) * uR * uR / (D * D); vec3 u = g - L * dot(g, L); if (dot(g, L) > 0.) occ *= mix(.52, 1., smoothstep(uR * .55, uR * 1.15, length(u))); }
      float crease = clamp(map(q + n * uR * .09, false, z) / (uR * .05), 0., 1.), dif = clamp((dot(n, L) + .32) / 1.32, 0., 1.); vec3 lin = col * col, amb = mix(vec3(.2, .34, .4), vec3(.62, .78, .86), n.y * .5 + .5) * .66;
      vec3 s = lin * (dif * vec3(1.2, 1.13, 1.02) * mix(.3, 1., occ) + amb * mix(.45, 1., occ)) * mix(.7, 1., crease); s += lin * uColor[id] * .34 * (1. - dif) + vec3(1.) * pow(max(0., dot(n, normalize(L + vec3(0, 0, 1)))), 46.) * .16 * occ; a = vec4(sqrt(s), cover);
    }
  }
  c = mix(c, a.rgb, a.a); o = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5) - .5) * .01, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const GAP = 1.2;

function createCone(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { plans: ScoopPlan[]; cone: ConePhoto; length: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The ice cream could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const places = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(program, n)); return places.get(n) ?? null; };
  const { cone, calm } = options, plans = options.plans.slice(0, 3), n = plans.length, stop = new AbortController(), { signal } = stop, img = host.querySelector('img')!, items = Array.from(stage.querySelectorAll<HTMLElement>('.bs-plans > li')), buttons = items.map((i) => i.querySelector('button')!), head = stage.querySelector<HTMLElement>('.bs-head')!, R = cone.opening[2] * 1.13;
  const paint = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, dye = (c: string) => { paint.fillStyle = c; paint.fillRect(0, 0, 1, 1); const d = paint.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255]; }, colors = new Float32Array(9), swirls = new Float32Array(9), bits = new Float32Array(12);
  plans.forEach((p, i) => { colors.set(dye(p.scoop.color), i * 3); swirls.set(dye(p.scoop.swirl ?? p.scoop.color), i * 3); if (p.scoop.bits) bits.set([...dye(p.scoop.bits), 1], i * 4); }); gl.uniform3fv(u('uColor[0]'), colors); gl.uniform3fv(u('uSwirl[0]'), swirls); gl.uniform4fv(u('uBits[0]'), bits);
  const balls = plans.map(() => ({ h: calm ? 0 : 9, v: 0, s: 0, sv: 0, on: false })), lean = { x: 0, t: 0 };
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, ready = false, chosen = calm ? n - 1 : 0, active = -1, place = { x: 0, y: 0, w: 1 };

  const upload = () => {
    if (ready || !img.complete || !img.naturalWidth || img.dataset.failed) return; gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { img.dataset.failed = ''; return; }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); ready = true; root.dataset.begun = '';
  };
  const middle = (i: number) => cone.opening[1] - R * 0.5 - i * R * GAP; // of a scoop, in parts of the photo's width
  const size = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.9e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height);
    const tall = W / H < 0.95, top = middle(n - 1) - R * 1.1, room = tall ? head.offsetTop + head.offsetHeight + 14 : H * 0.05, w = tall ? Math.min((H - room) * 1.02 / (cone.foot - top), W * 1.32) : (H * 0.92 - room) / (cone.foot - top); place = { w, x: (tall ? W * 0.3 : W * 0.55) - cone.opening[0] * w, y: room - top * w };
    root.dataset.tall = String(tall); items.forEach((q, i) => { q.style.left = \`\${place.x + (cone.opening[0] + R * 1.42) * w}px\`; q.style.top = \`\${place.y + middle(i) * w}px\`; q.style.height = \`\${R * GAP * w}px\`; }); if (!calm) root.style.height = \`\${Math.round(H * (1 + (n - 1) * 0.7 * options.length + 0.25))}px\`; run();
  };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; upload(); if (!ready) { if (!img.dataset.failed) run(); return; } if (!calm) time += dt;
    const r = root.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - H)); if (!calm) chosen = r.top > H * 0.4 ? -1 : Math.min(n - 1, Math.floor(p * n * 0.999));
    if (chosen !== active) { active = chosen; items.forEach((q, i) => { q.dataset.on = String(i === active); q.dataset.in = String(i <= active); buttons[i]!.setAttribute('aria-pressed', String(i === active)); }); }
    balls.forEach((b, i) => {
      b.on = i <= chosen; if (calm) { b.h = b.on ? 0 : 9; return; }
      if (b.on) { const under = balls[i - 1]; if (b.h > 6) b.h = 6; if (b.h > 0 && (!under || under.h < 0.6)) { b.v -= 34 * dt; b.h += b.v * dt; if (b.h <= 0) { b.h = 0; for (let j = 0; j <= i; j++) balls[j]!.sv += Math.min(3.4, -b.v * 0.21) * 0.62 ** (i - j); b.v = 0; } } } else if (b.h < 9) { b.v = Math.min(26, Math.max(0, b.v) + 60 * dt); b.h = Math.min(9, b.h + b.v * dt); if (b.h >= 9) b.v = 0; }
      const half = dt / 2; for (let s = 0; s < 2; s++) { b.sv += (-b.s * 210 - b.sv * 9.5) * half; b.s = clamp(b.s + b.sv * half, -0.2, 0.26); }
    });
    lean.x += (lean.t - lean.x) * (1 - Math.exp(-dt * 4)); const at = new Float32Array(9), squash = new Float32Array(3); let sink = 0;
    for (let i = 0; i < 3; i++) { const b = balls[i]; if (!b) { at.set([99, 99, 0], i * 3); continue; } const sway = calm ? 0 : (Math.sin(time * 1.1 + i * 0.5) * 0.012 + lean.x * 0.05) * i * R * 1.6; sink += b.s * R * 0.75; at.set([cone.opening[0] + sway + [0, 0.012, -0.008][i]! * 0.6, -(middle(i) - b.h * R) - sink, 0], i * 3); squash[i] = b.s; }
    gl.uniform3f(u('uPlace'), place.x, place.y, place.w); gl.uniform3fv(u('uC[0]'), at); gl.uniform1fv(u('uSquash[0]'), squash); gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTall'), img.naturalHeight / img.naturalWidth); gl.uniform1f(u('uR'), R); gl.uniform1f(u('uSpin'), calm ? 0 : lean.x * 0.7 + Math.sin(time * 0.35) * 0.12); gl.uniform1f(u('uLand'), balls[0] ? clamp(1 - balls[0].h * 1.4) : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); if (!calm) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : '';
  buttons.forEach((q, i) => q.addEventListener('click', () => { if (calm) { chosen = i; run(); return; } const b = root.getBoundingClientRect(); scrollTo({ top: scrollY + b.top + ((i + 0.5) / n) * (b.height - H), behavior: 'smooth' }); }, { signal }));
  stage.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') lean.t = (e.clientX - stage.getBoundingClientRect().left) / W - 0.5; }, { signal, passive: true });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); img.addEventListener('load', run, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { img.loading = 'eager'; soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); watch.observe(head); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); for (const k of ['live', 'begun', 'tall']) delete root.dataset[k]; items.forEach((q) => { q.removeAttribute('style'); delete q.dataset.on; delete q.dataset.in; }); };
  canvas.addEventListener('webglcontextlost', finish);
  return () => { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function ByTheScoop({ title = 'Pay by the scoop', text = 'Same cone, same smile. You only choose how high.', action = { label: 'See today’s flavours', href: '#flavours' }, plans = PLANS, cone = CONE, color = '#0d1b45', length = 1, className, style }: ByTheScoopProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const list = plans.slice(0, 3), key = JSON.stringify([list.map((p) => p.scoop), cone]);
  useEffect(() => {
    if (!list.length || !root.current || !stage.current || !host.current) return;
    return createCone(root.current, stage.current, host.current, { plans: list, cone, length: clamp(length, 0.5, 4), calm });
    // \`key\` stands for the scoops and the cone
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);

  return (
    <section ref={root} className={['bs', className].filter(Boolean).join(' ')} style={{ '--_type': color, ...style } as CSSProperties}>
      <div ref={stage} className="bs-stage">
        <div ref={host} className="bs-view" aria-hidden="true"><img src={cone.src} srcSet={cone.srcSet} sizes="(min-width: 960px) 50vw, 130vw" alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
        <div className="bs-head"><h2>{title}</h2>{text && <p>{text}</p>}</div>
        <ul className="bs-plans">{list.map((p) => <li key={p.name}><button type="button"><strong>{p.price}</strong><span>{p.name}</span>{p.text && <small>{p.text}</small>}</button></li>)}</ul>
        {action && <a href={action.href}>{action.label}</a>}
      </div>
    </section>
  );
}

export default ByTheScoop;
`;export{e as default};