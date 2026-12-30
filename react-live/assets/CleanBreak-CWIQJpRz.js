var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './CleanBreak.css';

export interface Project {
  /** One or two short words, printed on the glass. */
  name: string;
  text: ReactNode;
  link: { label: string; href: string };
  /** Wide photo. It must allow use from other sites (CORS). \`at\` is what stays in view, such as "50% 80%". */
  photo: { src: string; at?: string };
  /** Colour of the name. */
  ink?: string;
  /** Where the glass is hit, 0 to 1 from the left and from the top. */
  hit?: [x: number, y: number];
}
export interface CleanBreakProps {
  title?: ReactNode;
  /** Two to eight. */
  projects?: Project[];
  /** Screens of scrolling for each project, 0.8 to 2.5. */
  pace?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=2200&q=80&auto=format&fit=crop\`;
const PROJECTS: Project[] = [
  { name: 'Paseo', text: 'A primary school that children can find from across town.', link: { label: 'See the school', href: '#paseo' }, photo: { src: photo('1578344147728-e2ad1d7a66eb') }, hit: [0.62, 0.42] },
  { name: 'Fiesta', text: 'Five shops, five owners, one wall they all agreed on.', link: { label: 'See the shops', href: '#fiesta' }, photo: { src: photo('1550633072-2aa1cdc7011b') }, hit: [0.3, 0.36] },
  { name: 'Polka', text: 'A concert hall with six hundred windows and no echo.', link: { label: 'See the hall', href: '#polka' }, photo: { src: photo('1505515888495-c1897b0b5740') }, ink: '#14202e', hit: [0.7, 0.5] },
  { name: 'Level 3', text: 'The only car park in the country with a waiting list.', link: { label: 'See the car park', href: '#level' }, photo: { src: photo('1602718689815-7f8e70afe40f') }, ink: '#14202e', hit: [0.44, 0.4] },
];

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
layout(location=0) in vec4 aAt; layout(location=1) in vec4 aInfo; layout(location=2) in vec2 aSide; uniform float uWide, uBreak, uZoom; uniform vec2 uHit; uniform highp int uFlat; out vec2 vUv; out vec3 vN; out float vEdge, vFar; flat out float vKind, vSeed;
const float EYE = 1.75;
float rnd(float s) { return fract(sin(s * 91.345 + 4.1) * 47453.55); }
mat3 spin(vec3 k, float a) { float c = cos(a), s = sin(a), t = 1. - c; return mat3(t*k.x*k.x+c, t*k.x*k.y+s*k.z, t*k.x*k.z-s*k.y, t*k.x*k.y-s*k.z, t*k.y*k.y+c, t*k.y*k.z+s*k.x, t*k.x*k.z+s*k.y, t*k.y*k.z-s*k.x, t*k.z*k.z+c); }
void main() {
  vUv = vec2(aAt.x / uWide, aAt.y); vEdge = aInfo.x; vKind = aInfo.y; vSeed = aInfo.w; vN = vec3(0., 0., 1.); vec2 mid = vec2(uWide, 1.) * .5;
  if (uFlat == 1) { vUv = (vUv - .5) / uZoom + .5; vFar = 9.; gl_Position = vec4(aAt.x / uWide * 2. - 1., 1. - aAt.y * 2., .999, 1.); return; }
  float s = aInfo.w, far = length(aAt.zw - uHit); vFar = far; float t = clamp((uBreak - .2 - far * .26) / .56, 0., 1.), go = t * t * (1.6 - .6 * t); vec2 out_ = normalize(aAt.zw - uHit + (vec2(rnd(s), rnd(s + 7.)) - .5) * .2);
  mat3 turn = spin(normalize(vec3(rnd(s + 1.) - .5 + out_.y, rnd(s + 2.) - .5 - out_.x, (rnd(s + 3.) - .5) * .8)), go * (1.2 + rnd(s + 4.) * 5.)); vec3 p = turn * vec3(aAt.xy - aAt.zw, aInfo.z);
  p += vec3(aAt.zw + out_ * go * (.10 + .75 * rnd(s + 5.)), go * (.15 + 1.05 * rnd(s + 6.) * rnd(s + 6.))); p.y += 1.5 * t * t * t * (.6 + .8 * rnd(s + 8.)) + .45 * t * t; float near = EYE / max(EYE - p.z, .08); vec2 q = mid + (p.xy - mid) * near;
  vN = turn * (aInfo.y > 1.5 ? vec3(aSide, 0.) : vec3(0., 0., 1.)); gl_Position = vec4((q.x / uWide * 2. - 1.), 1. - q.y * 2., .5 - p.z * .35, 1.);
}\`;
const FRAGMENT = \`#version 300 es
precision highp float; in vec2 vUv; in vec3 vN; in float vEdge, vFar; flat in float vKind, vSeed; uniform sampler2D uPane; uniform float uBreak, uWide, uLight, uDim; uniform highp int uFlat; out vec4 o;
void main() {
  float glide = vUv.x * uWide + vUv.y * .55, sheen = exp(-pow((glide - uLight) / .16, 2.)) * .13 + exp(-pow((glide - uLight - .34) / .045, 2.)) * .10;
  if (uFlat == 1) { o = vec4(texture(uPane, vUv).rgb * uDim + sheen * uDim, 1.); return; }
  float grown = smoothstep(0., .2, uBreak) * 1.7, crack = smoothstep(grown, grown - .06, vFar); vec3 n = normalize(vN); vec2 tilt = (fract(vec2(vSeed * .731, vSeed * .417)) - .5) * .012 * crack; vec3 c = texture(uPane, vUv + tilt).rgb;
  if (vKind > 1.5) { o = vec4(mix(c, vec3(.80, .96, .93), .62) * (.55 + .6 * abs(n.x + n.y * .6)) + .12, 1.); if (crack < .5) discard; return; }
  if (vKind > .5) { float k = pow(clamp(dot(-n, normalize(vec3(-.3, -.6, .75))), 0., 1.), 14.); o = vec4(c * .42 + vec3(.05, .07, .07) + k * .5, 1.); return; }
  float flash = pow(clamp(dot(n, normalize(vec3(-.32, -.5, .8))), 0., 1.), 26.), lit = .62 + .38 * clamp(n.z, 0., 1.), px = fwidth(vEdge), line = 1. - smoothstep(px * .4, px * 1.7, vEdge), dark = (1. - smoothstep(px * 1.6, px * 4., vEdge)) * .3;
  c = c * lit + sheen * (1. - crack) + (fract(vSeed * .531) - .5) * .09 * crack + flash * .75 * smoothstep(0., .06, 1. - n.z); c *= 1. - dark * crack; c = mix(c, vec3(.93, 1., .98), line * crack * .85); o = vec4(c, 1.);
}\`;

/* ----------------------------------- Glass ---------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const THICK = 0.011;
interface Glass { data: Float32Array; count: number; hit: [number, number] }

type Dot = [x: number, y: number];

/** Glass breaks along lines that run out from the hit, crossed by a few rings: small splinters near it, long ones far away. */
function shatter(wide: number, hx: number, hy: number, spokes: number): Glass {
  const hit: Dot = [hx * wide, hy], reach = Math.hypot(Math.max(hit[0], wide - hit[0]), Math.max(hy, 1 - hy)) * 1.25, rings = [0.035, 0.1, 0.2, 0.36, 0.6, 1], out: number[] = [], jitter = (v: number) => (Math.random() - 0.5) * v; let seed = 0;
  const lines = Array.from({ length: spokes }, (_, k) => { let a = ((k + jitter(0.75)) / spokes) * Math.PI * 2; return rings.map((q, m): Dot => { a += jitter(m ? 0.34 / spokes * 2 : 0); const d = q * reach * (m === 5 ? 1 : 1 + jitter(0.5)); return [hit[0] + Math.cos(a) * d, hit[1] + Math.sin(a) * d]; }); });
  const add = (x: number, y: number, cx: number, cy: number, edge: number, kind: number, z: number, nx = 0, ny = 0) => out.push(x, y, cx, cy, edge, kind, z, seed, nx, ny), mix = (a: Dot, b: Dot, f: number): Dot => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  const piece = (shape: Dot[]) => {
    let cell = shape; for (const [axis, at, sign] of [[0, 0, -1], [0, wide, 1], [1, 0, -1], [1, 1, 1]] as const) { const side = (p: Dot) => (p[axis] - at) * sign, cut: Dot[] = []; cell.forEach((p, k) => { const q = cell[(k + 1) % cell.length]!, s = side(p), e = side(q); if (s <= 0) cut.push(p); if (s * e < 0) cut.push(mix(p, q, s / (s - e))); }); cell = cut; if (cell.length < 3) return; }
    let cx = 0, cy = 0; for (const [p, q] of cell) { cx += p / cell.length; cy += q / cell.length; } seed++;
    cell.forEach(([p, q], k) => { const [a, b] = cell[(k + 1) % cell.length]!, long = Math.hypot(a - p, b - q) || 1, nx = (b - q) / long, ny = -(a - p) / long, z = -THICK; add(cx, cy, cx, cy, 1, 0, 0); add(p, q, cx, cy, 0, 0, 0); add(a, b, cx, cy, 0, 0, 0); add(cx, cy, cx, cy, 1, 1, z); add(a, b, cx, cy, 0, 1, z); add(p, q, cx, cy, 0, 1, z); for (const [e, f, g] of [[p, q, 0], [a, b, 0], [a, b, z], [p, q, 0], [a, b, z], [p, q, z]] as const) add(e, f, cx, cy, 0, 2, g, nx, ny); });
  };
  lines.forEach((line, k) => {
    const next = lines[(k + 1) % spokes]!; piece([hit, line[0]!, next[0]!]);
    for (let m = 0; m < rings.length - 1; m++) { const a = line[m]!, b = line[m + 1]!, c = next[m + 1]!, d = next[m]!; if (m > 1 && Math.random() < 0.6) { const e = mix(b, c, 0.35 + Math.random() * 0.3); piece([a, b, e]); piece([a, e, d]); piece([d, e, c]); } else if (Math.random() < 0.5) { piece([a, b, c]); piece([a, c, d]); } else { piece([a, b, d]); piece([d, b, c]); } }
  });
  return { data: new Float32Array(out), count: out.length / 10, hit };
}

type Pane = Pick<Project, 'name' | 'ink' | 'hit'> & { at?: string };

function hangGlass(root: HTMLElement, stage: HTMLElement, panes: Pane[]) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The glass could not be drawn'); return null; }
  gl.useProgram(program); const u = Object.fromEntries(['uWide', 'uBreak', 'uZoom', 'uHit', 'uFlat', 'uLight', 'uDim'].map((k) => [k, gl.getUniformLocation(program, k)])); gl.depthFunc(gl.LEQUAL);
  const cards = [...root.querySelectorAll<HTMLElement>('.cb-card')], imgs = cards.map((c) => c.querySelector('img')!), n = panes.length, prints: (WebGLTexture | null)[] = panes.map(() => null), hits = panes.map((p) => p.hit ?? [0.55, 0.42] as [number, number]), glass: (Glass | null)[] = panes.map(() => null), arrays = panes.map(() => ({ vao: gl.createVertexArray(), buffer: gl.createBuffer() })), sheet = { vao: gl.createVertexArray(), buffer: gl.createBuffer() };
  const fill = ({ vao, buffer }: { vao: WebGLVertexArrayObject; buffer: WebGLBuffer }, data: Float32Array) => { gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); for (const [i, size, from] of [[0, 4, 0], [1, 4, 16], [2, 2, 32]] as const) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, 40, from); } };
  let W = 1, H = 1, frame = 0, before = 0, time = 0, at = 0, born = -1, light = 0.4, aim = 0.4, on = -1, visible = false, seen = false, dead = false;

  // The photo and its name become one print, so that the word breaks with the glass
  const print = (k: number) => {
    const img = imgs[k]!, p = panes[k]!; if (!img.complete || !img.naturalWidth) return; const c = document.createElement('canvas'), scale = Math.min(window.devicePixelRatio || 1, 2, 2400 / Math.max(W, H)); c.width = Math.round(W * scale); c.height = Math.round(H * scale); const x = c.getContext('2d')!, r = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight), w = c.width / r, h = c.height / r, [ax, ay] = (p.at ?? '50% 50%').split(' ').map((v) => parseFloat(v) / 100); x.drawImage(img, (img.naturalWidth - w) * (ax ?? 0.5), (img.naturalHeight - h) * (ay ?? 0.5), w, h, 0, 0, c.width, c.height);
    x.fillStyle = p.ink ?? '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; const font = (s: number) => \`800 \${s}px 'Host Grotesk', 'Arial Black', Arial, sans-serif\`; x.font = font(100); x.letterSpacing = '-3.5px'; const m = x.measureText(p.name), size = Math.min((c.width * 0.94 * 100) / m.width, c.height * 0.72); x.font = font(size); x.letterSpacing = \`\${(-0.035 * size).toFixed(1)}px\`; const q = x.measureText(p.name); x.fillText(p.name, c.width / 2 - 0.0175 * size, c.height * (W < H ? 0.4 : 0.46) + (q.actualBoundingBoxAscent - q.actualBoundingBoxDescent) / 2);
    const t = prints[k] ?? gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); } catch { root.dispatchEvent(new Event('cb-fail')); return; } gl.generateMipmap(gl.TEXTURE_2D); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v); prints[k] = t;
  };
  const cut = (k: number) => { const g = shatter(W / H, hits[k]![0], hits[k]![1], W < 700 ? 13 : 19); glass[k] = g; fill(arrays[k]!, g.data); };
  const reach = () => Math.max(1, root.offsetHeight - H), goal = () => clamp(-root.getBoundingClientRect().top / reach()) * (n - 1);
  const go = (k: number, smooth = false) => window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + (reach() * clamp(k, 0, n - 1)) / (n - 1), behavior: smooth ? 'smooth' : 'instant' });

  const flat = (k: number, zoom: number, dim: number) => { const t = prints[k]; if (!t) return; gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u.uFlat!, 1); gl.uniform1f(u.uZoom!, zoom); gl.uniform1f(u.uDim!, dim); gl.bindVertexArray(sheet.vao); gl.drawArrays(gl.TRIANGLES, 0, 6); };
  const broken = (k: number, amount: number) => { const t = prints[k], g = glass[k]; if (!t || !g) return; gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u.uFlat!, 0); gl.uniform1f(u.uBreak!, amount); gl.uniform2f(u.uHit!, ...g.hit); gl.bindVertexArray(arrays[k]!.vao); gl.drawArrays(gl.TRIANGLES, 0, g.count); };
  const draw = () => {
    const come = born < 0 ? 0 : clamp((time - born) / 1.9), k = Math.min(n - 1, Math.floor(at + 1e-4)), f = at - k, amount = clamp((f - 0.26) / 0.7); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0.05, 0.06, 0.07, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.uniform1f(u.uWide!, W / H); gl.uniform1f(u.uLight!, light);
    if (come < 1 && k === 0 && amount <= 0) { broken(0, 1 - (1 - (1 - come) ** 2.2)); } else if (amount <= 0) flat(k, 1, 1); else { flat(k + 1, 1.14 - 0.14 * amount, 0.42 + 0.58 * amount * amount); gl.clear(gl.DEPTH_BUFFER_BIT); if (amount < 1) broken(k, amount); }
    const now = clamp(Math.round(at + 0.02), 0, n - 1); if (now !== on) { on = now; cards.forEach((c, i) => { if (i === now) c.dataset.on = ''; else delete c.dataset.on; }); }
  };
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; if (born < 0 && seen && prints[0]) { born = time; at = goal(); root.dataset.begun = ''; }
    const to = goal(); at += (to - at) * (1 - Math.exp(-dt * 6)); if (Math.abs(to - at) < 3e-4) at = to; light += (aim + Math.sin(time * 0.4) * 0.35 - light) * (1 - Math.exp(-dt * 2.2)); draw(); run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  let later = 0; const measure = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h || (w === W && h === H)) return; W = w; H = h; const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); const a = W / H; fill(sheet, new Float32Array([[0, 0], [a, 0], [a, 1], [0, 0], [a, 1], [0, 1]].flatMap(([x, y]) => [x!, y!, 0, 0, 1, 0, 0, 0, 0, 0]))); panes.forEach((_, k) => cut(k)); clearTimeout(later); later = window.setTimeout(() => { if (!dead) panes.forEach((_, k) => print(k)); }, prints.some(Boolean) ? 160 : 0); if (born >= 0) draw(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('cb-fail')), { signal }); root.dataset.live = ''; stage.prepend(canvas); const ready = document.fonts.load("800 100px 'Host Grotesk'").catch(() => []); void ready.then(() => { if (dead) return; measure(); imgs.forEach((img, k) => { img.loading = 'eager'; img.addEventListener('load', () => print(k), { signal }); }); });
  document.fonts.addEventListener('loadingdone', () => { if (W > 1) panes.forEach((_, k) => print(k)); }, { signal }); const sizes = new ResizeObserver(() => { void ready.then(() => { if (!dead) measure(); }); }); sizes.observe(stage); const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.3) seen = true; before = performance.now(); run(); }, { threshold: [0, 0.31] }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); aim = (e.clientX - r.left) / H; }, { signal });
  // A click hits the glass right there and moves on to the next project
  stage.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) return; const k = Math.round(at); if (k >= n - 1 || Math.abs(at - k) > 0.2) return; const r = stage.getBoundingClientRect(); hits[k] = [(e.clientX - r.left) / W, (e.clientY - r.top) / H]; cut(k); go(k + 1, true); }, { signal });
  root.addEventListener('focusin', (e) => { const k = cards.findIndex((c) => c.contains(e.target as Node)); if (k >= 0 && (e.target as HTMLElement).matches(':focus-visible')) go(k); }, { signal });
  return () => { dead = true; stop.abort(); clearTimeout(later); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); cards.forEach((c) => delete c.dataset.on); for (const k of ['live', 'begun']) delete root.dataset[k]; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function CleanBreak({ title = 'Recent work', projects = PROJECTS, pace = 1.4, className, style }: CleanBreakProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), id = useId(), list = projects.slice(0, 8), key = JSON.stringify(list.map(({ name, ink, hit, photo: p }) => ({ name, ink, hit, at: p.at, src: p.src })));

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current) end = hangGlass(root.current, stage.current, JSON.parse(key) as Pane[]); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('cb-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('cb-fail', finish); finish(); };
  }, [key]);

  return (
    <section ref={root} className={\`cb\${className ? \` \${className}\` : ''}\`} style={{ '--cb-room': clamp(pace, 0.8, 2.5) * (list.length - 1), ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="cb-stage">
        <h2 id={\`\${id}t\`}>{title}</h2>
        <ul>{list.map((p, i) => (
          <li key={p.name} className="cb-card">
            <img src={p.photo.src} alt="" crossOrigin="anonymous" loading={i > 1 ? 'lazy' : 'eager'} onError={again} style={{ objectPosition: p.photo.at }} />
            <div><h3>{p.name}</h3><p>{p.text}</p><a href={p.link.href}>{p.link.label}</a></div>
          </li>
        ))}</ul>
      </div>
    </section>
  );
}

export default CleanBreak;
`;export{e as default};