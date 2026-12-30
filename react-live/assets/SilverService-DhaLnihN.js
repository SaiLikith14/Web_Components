var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './SilverService.css';

/* ---------------------------------- Props --------------------------------- */

export interface Course {
  name: string;
  /** One or two short sentences. */
  text?: ReactNode;
  /** A photo of a round plate, taken from straight above. */
  src: string;
  srcSet?: string;
  alt: string;
  /** Middle of the plate from the left and from the top, and half its width, each as a part of the photo from 0 to 1. */
  plate: [x: number, y: number, radius: number];
  /** Steam rises when the cover is lifted. */
  hot?: boolean;
}

export interface SilverServiceProps {
  title?: ReactNode;
  action?: { label: string; href: string };
  /** Three to six courses. */
  courses?: Course[];
  /** A photo of a bright room, which shines in the silver. */
  room?: string;
  /** Colours of the tablecloth and the type. */
  colors?: [cloth: string, type: string];
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => ({ src: \`https://images.unsplash.com/photo-\${id}?w=1800&q=80&auto=format\`, srcSet: [1000, 1800, 2600].map((w) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=80&auto=format \${w}w\`).join(', ') });
const COURSES: Course[] = [
  { name: 'Weddings', text: 'Six courses for two hundred, all hot at the same minute.', ...photo('1499715217757-2aa48ed7e593'), alt: 'A black plate with small colourful starters', plate: [0.486, 0.475, 0.3] },
  { name: 'Long lunches', text: 'We bring the food and take the watches.', ...photo('1640621462208-c0bbe5c22427'), alt: 'A grey plate with small red and green peppers', plate: [0.489, 0.494, 0.277] },
  { name: 'Dinner at home', text: 'Your kitchen, our cook, nobody washes up.', ...photo('1599731316520-e9578fea922a'), alt: 'A pale ribbed plate with a baked dish and herbs', plate: [0.498, 0.497, 0.264], hot: true },
  { name: 'Cake at your desk', text: 'Every weekday at a quarter past three.', ...photo('1705991706295-4a506071cf34'), alt: 'A small golden cake on a black plate', plate: [0.491, 0.541, 0.192], hot: true },
  { name: 'Birthdays', text: 'Any age, any theme. Yes, also that one.', ...photo('1695295415959-d273e6245791'), alt: 'A plate full of small decorated biscuits', plate: [0.5, 0.494, 0.145] },
];
const ROOM = 'https://images.unsplash.com/photo-1634389312178-50613e56acda?w=1200&q=78&auto=format';

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto, uRoom; uniform vec4 uPlate, uShape; uniform vec3 uCloth, uCover; uniform vec2 uSize, uHand; uniform float uDpr, uTime, uSteam, uTurn, uRoomTall; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7; a *= .5; } return s; }
vec3 cloth(vec2 px) {
  float weave = noise(px * vec2(.16, 1.1)) * .5 + noise(px * vec2(1.1, .16) + 9.) * .5, u = min(uSize.x, uSize.y); vec2 q = px / u; float wave = fbm(q * 1.7 + 2.), lit = 1.04 - .2 * length(q - vec2(.5, .3)) * .7;
  vec2 fold = vec2(px.x - uPlate.x - u * .02, px.y - uPlate.y) / u; float a = fold.x + .01 * (noise(vec2(q.y * 5., 1.)) - .5), b = fold.y + .01 * (noise(vec2(q.x * 5., 7.)) - .5), crease = exp(-a * a * 9000.) * .16 - exp(-pow(a + .014, 2.) * 5000.) * .13 + exp(-b * b * 9000.) * .16 - exp(-pow(b - .014, 2.) * 5000.) * .13; // it was folded in the cupboard
  return uCloth * (lit + (wave - .5) * .3 + (weave - .5) * .17 + crease);
}
vec3 mirror(vec3 n, vec3 under) {
  vec3 r = 2. * n.z * n - vec3(0, 0, 1); vec2 s = r.xy / (1. + max(r.z, -.72)); s *= .74 / (1. + .42 * length(s)); vec2 uv = .5 + vec2(s.x, s.y / max(.6, uRoomTall)) * .5 + uHand * .16; vec3 room = texture(uRoom, uv).rgb, sky = textureLod(uRoom, uv, 5.).rgb; room = mix(room, sky, .12); room = mix(vec3(dot(room, vec3(.3, .55, .15))), room, .62);
  room = pow(room, vec3(1.25)) * 1.5; return mix(room, under * .72, smoothstep(-.3, -.95, r.z) * .85) * vec3(1., .975, .945);
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, sun = normalize(vec2(-.6, -.8)); vec3 c = cloth(px);
  vec2 g = (px - uPlate.xy) / uPlate.z; float r = length(g); // the plate
  float sh = smoothstep(1.32, .82, length(g + sun * .11)) * .5 + smoothstep(1.06, .95, length(g + sun * .03)) * .4; c *= 1. - sh * .8;
  if (uShape.w > 0.) { float t = uTurn; vec2 q = mat2(cos(t), sin(t), -sin(t), cos(t)) * g; vec3 p = texture(uPhoto, uShape.xy + q * uShape.z * vec2(1., uShape.w) * .985).rgb; p *= 1.06 + .1 * dot(g, sun); c = mix(c, p, smoothstep(1., 1. - 2.2 / uPlate.z / uDpr, r)); }
  float lift = uPlate.w; vec2 k = (px - uCover.xy) / uCover.z, away = -sun * (.05 + lift * .75); float d = length(k), ds = length(k - away), soft = .04 + lift * .5; // the cover
  c *= 1. - (1. - smoothstep(1. - soft, 1. + soft, ds)) * mix(.62, .3, lift);
  if (uSteam > 0.) { vec2 q = g * vec2(1.1, .8); float w = fbm(vec2(q.x * 2.4 + .8 * fbm(q * 2. + uTime * .16), q.y * 2. + uTime * .55)); c = mix(c, vec3(.97, .96, .95), smoothstep(.42, .85, w) * uSteam * smoothstep(1.25, .1, length(g * vec2(1., .72) + vec2(0., .25)))); }
  if (d < 1.01) {
    vec2 u = k / max(d, 1e-4); vec3 under = uCloth * (.8 + .3 * fbm(k * 3.)), n; float dark = 1.;
    if (d > .925) { float t = clamp((d - .962) / .038, -1., 1.); n = normalize(vec3(u * t * .95, sqrt(max(.02, 1. - t * t * .9)))); dark = mix(.62, 1., smoothstep(-1., -.6, t)); }
    else if (d < .115) { float t = d / .115; n = normalize(vec3(u * t, sqrt(max(.02, 1. - t * t)))); }
    else { n = normalize(vec3(k * .93, sqrt(max(.03, 1. - d * d * .97)) * 1.05)); float ring = smoothstep(.02, .0, abs(d - .8)); n = normalize(n + vec3(u * ring * .3 * sin((d - .8) * 220.), 0.)); n.xy += (vec2(noise(k * 5.), noise(k * 5. + 8.)) - .5) * .022; n = normalize(n); dark = mix(.45, 1., smoothstep(.112, .17, d)) * mix(1., .8, smoothstep(.86, .925, d)); }
    vec3 m = mirror(n, under) * dark; vec3 h = normalize(vec3(sun + uHand * -.8, 1.)); m += vec3(1., .98, .93) * (pow(max(0., dot(n, normalize(h + vec3(0, 0, 1)))), 420.) * 1.6 + pow(max(0., dot(n, h)), 26.) * .16); c = mix(c, m, smoothstep(1.002, .996, d));
  }
  o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .016, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (v: number) => v * v * (3 - 2 * v);

function createService(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { courses: Course[]; cloth: string; length: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The table could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas);
  const places = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(program, n)); return places.get(n) ?? null; }; gl.uniform1i(u('uPhoto'), 0); gl.uniform1i(u('uRoom'), 1);
  const paint = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; paint.fillStyle = options.cloth; paint.fillRect(0, 0, 1, 1); const dye = paint.getImageData(0, 0, 1, 1).data; gl.uniform3f(u('uCloth'), dye[0]! / 255, dye[1]! / 255, dye[2]! / 255);
  const { courses, calm } = options, count = courses.length, stop = new AbortController(), { signal } = stop, items = Array.from(stage.querySelectorAll<HTMLElement>('.sv-courses > li')), room = host.querySelector('img')!, imgs = [...items.map((i) => i.querySelector('img')!), room], buttons = Array.from(stage.querySelectorAll<HTMLButtonElement>('.sv-menu button')), tex: (WebGLTexture | null)[] = imgs.map(() => null);
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, at = 0, lift = 0, enter = 0, active = -1, steam = 0, clank = 0, chosen = 0, was = 0;
  const hand = { x: 0, y: 0, tx: 0, ty: 0 };

  const upload = () => { // one photo a frame
    const i = imgs.findIndex((m, k) => !tex[k] && m.complete && m.naturalWidth && !m.dataset.failed); if (i < 0) return; const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgs[i]!); } catch { imgs[i]!.dataset.failed = ''; gl.deleteTexture(t); return; }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.MIRRORED_REPEAT); tex[i] = t;
  };
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); if (!calm) root.style.height = \`\${Math.round(H * (1 + (count - 1) * 0.95 * options.length))}px\`; run(); };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; upload(); if (!tex[0] || !tex[count]) { run(); return; }
    if (!calm) time += dt; if (root.dataset.begun === undefined) root.dataset.begun = ''; const b = root.getBoundingClientRect(), p = clamp(-b.top / Math.max(1, b.height - H)) * (count - 1);
    if (calm) { at = chosen; lift = 1; } else {
      at += clamp((p - at) * (1 - Math.exp(-dt * 8)), -dt * 1.5, dt * 1.5); if (Math.abs(p - at) < 0.0005) at = p; enter = Math.min(1, enter + dt / 1.9);
      const f = at - Math.floor(at), open = f < 0.48 ? 1 - ease(clamp((f - 0.12) / 0.28)) : ease(clamp((f - 0.54) / 0.34)); lift = Math.min(open, ease(clamp((enter - 0.42) / 0.58)));
      if (lift < 0.012 && was >= 0.012) clank = 1; was = lift; clank *= Math.exp(-dt * 9); const k = 1 - Math.exp(-dt * 4); hand.x += (hand.tx - hand.x) * k; hand.y += (hand.ty - hand.y) * k;
    }
    const i = clamp(Math.floor(at + 0.5), 0, count - 1), course = courses[i]!, show = lift > 0.62 ? i : -1; if (show !== active) { active = show; items.forEach((q, j) => { q.dataset.on = String(j === active); }); } buttons.forEach((q, j) => { const on = String(j === i); if (q.getAttribute('aria-pressed') !== on) q.setAttribute('aria-pressed', on); });
    steam += ((course.hot && lift > 0.1 ? 0.24 + 0.5 * (1 - lift) : 0) - steam) * (1 - Math.exp(-dt * (lift > 0.1 ? 1.4 : 8)));
    const tall = W / H < 0.85, R = tall ? Math.min(W * 0.41, H * 0.225) : Math.min(H * 0.41, W * 0.27), x = W * (tall ? 0.5 : 0.69), y = H * (tall ? 0.37 : 0.5), swing = clank * Math.sin(time * 70) * 0.012, cr = R * (1.075 + 0.42 * lift), cx = x + lift * R * (tall ? 1.5 : 1.02) + swing * R, cy = y - lift * R * (tall ? 0.35 : 1.12) + (calm ? 0 : Math.sin(time * 0.8) * lift * R * 0.025), img = imgs[i]!, t = tex[i];
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t ?? tex[0]!); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[count]!);
    gl.uniform4f(u('uPlate'), x, y, R, lift); gl.uniform4f(u('uShape'), course.plate[0], course.plate[1], course.plate[2], t ? img.naturalWidth / img.naturalHeight : 0); gl.uniform3f(u('uCover'), cx, cy, cr); gl.uniform2f(u('uSize'), W, H); gl.uniform2f(u('uHand'), hand.x + (calm ? 0 : 0.08 * Math.sin(time * 0.4)) + lift * 0.5, hand.y + lift * -0.3); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 600); gl.uniform1f(u('uSteam'), calm ? 0 : steam); gl.uniform1f(u('uTurn'), calm ? 0 : (1 - lift) * 0.5 + time * 0.012); gl.uniform1f(u('uRoomTall'), room.naturalHeight / room.naturalWidth); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!calm || tex.some((q, j) => !q && !imgs[j]!.dataset.failed)) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }

  root.dataset.live = calm ? 'calm' : '';
  buttons.forEach((q, i) => q.addEventListener('click', () => { if (calm) { chosen = i; run(); return; } const b = root.getBoundingClientRect(); scrollTo({ top: scrollY + b.top + (i / Math.max(1, count - 1)) * (b.height - H), behavior: 'smooth' }); }, { signal }));
  stage.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = stage.getBoundingClientRect(); hand.tx = (e.clientX - r.left) / W - 0.5; hand.ty = (e.clientY - r.top) / H - 0.5; }, { signal, passive: true });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { imgs.forEach((i) => { i.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); delete root.dataset.live; delete root.dataset.begun; items.forEach((q) => { delete q.dataset.on; }); };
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

const COLORS: [string, string] = ['#2140c4', '#fff4de'];

export function SilverService({ title = 'What are we cooking for?', action = { label: 'Plan a menu', href: '#menu' }, courses = COURSES, room = ROOM, colors = COLORS, length = 1, className, style }: SilverServiceProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([courses.map((c) => [c.src, c.plate, c.hot]), room, colors[0]]);
  useEffect(() => {
    if (!courses.length || !root.current || !stage.current || !host.current) return;
    return createService(root.current, stage.current, host.current, { courses, cloth: colors[0], length: clamp(length, 0.5, 4), calm });
    // \`key\` stands for the photos and the cloth
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);

  return (
    <section ref={root} className={['sv', className].filter(Boolean).join(' ')} style={{ '--_cloth': colors[0], '--_type': colors[1], ...style } as CSSProperties}>
      <div ref={stage} className="sv-stage">
        <div ref={host} className="sv-view" aria-hidden="true"><img src={room} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
        <h2>{title}</h2>
        <ul className="sv-courses">{courses.map((c) => <li key={c.name}><span className="sv-plate"><img src={c.src} srcSet={c.srcSet} sizes="(min-width: 720px) 80vw, 160vw" alt={c.alt} crossOrigin="anonymous" loading="lazy" decoding="async" style={{ width: \`\${51 / c.plate[2]}%\`, translate: \`\${c.plate[0] * -100}% \${c.plate[1] * -100}%\` }} onError={again} /></span><h3>{c.name}</h3>{c.text && <p>{c.text}</p>}</li>)}</ul>
        <div className="sv-foot">
          <div className="sv-menu" role="group" aria-label="Occasion">{courses.map((c, i) => <button key={c.name} type="button" aria-pressed={i === 0}>{c.name}</button>)}</div>
          {action && <a href={action.href}>{action.label}</a>}
        </div>
      </div>
    </section>
  );
}

export default SilverService;
`;export{e as default};