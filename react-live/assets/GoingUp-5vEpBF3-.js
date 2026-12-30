var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './GoingUp.css';

export interface Floor {
  /** One or two characters for the floor, such as 1, 12 or B. */
  floor: string;
  /** One short word for the service. */
  name: string;
  text: ReactNode;
  link?: { label: string; href: string };
  /** Wide photo of the room. It must allow use from other sites (CORS). */
  photo: string;
}
export interface GoingUpProps {
  title?: ReactNode;
  /** Two to six. */
  floors?: Floor[];
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string, w = 2000) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=80&auto=format&fit=crop\`;
const LOBBY = photo('1659399905423-4e0e4ddf6283', 2800);
const FLOORS: Floor[] = [
  { floor: '1', name: 'Ideas', text: 'We read everything about your trade first. Then we suggest one thing, not ten.', link: { label: 'How we start', href: '#ideas' }, photo: photo('1463143296037-46790ff95a7e') },
  { floor: '2', name: 'Print', text: 'Books, posters and packaging, proofed by hand on our own tables.', link: { label: 'See the printed work', href: '#print' }, photo: photo('1591285687558-632ddc5e026a') },
  { floor: '3', name: 'Sound', text: 'Theme tunes, voices, and the small noise your app makes when it is done.', link: { label: 'Listen to some', href: '#sound' }, photo: photo('1636226570637-3fbda7ca09dc') },
  { floor: '4', name: 'Film', text: 'From a six second loop to a full evening. We bring the ladder.', link: { label: 'Watch the films', href: '#film' }, photo: photo('1612544409025-e1f6a56c1152') },
];

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
in vec2 at; out vec2 vAt; void main() { vAt = vec2(at.x, 1. - at.y); gl_Position = vec4(at * 2. - 1., 0., 1.); }\`;
// Lengths are pixels of the lobby photo at 1560 by 2065
const FRAGMENT = \`#version 300 es
precision highp float; in vec2 vAt; out vec4 o; uniform sampler2D uLobby, uRoom, uSigns; uniform vec2 uSize, uMid, uRoomMid, uRoomSize; uniform vec3 uGlow; uniform vec2 uOpen, uPos, uLamp; uniform float uScale, uCells, uIn, uTime;
const vec2 PHOTO = vec2(1560., 2065.);
float grain(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float box(vec2 p, vec4 b) { vec2 d = abs(p - (b.xy + b.zw) * .5) - (b.zw - b.xy) * .5; return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
vec3 lobby(vec2 p) { return texture(uLobby, p / PHOTO).rgb; }
void main() {
  vec2 px = vAt * uSize, p = uMid + (px - uSize * .5) / uScale; float x = p.x; bool own = x > 0. && x < PHOTO.x; vec3 c = lobby(p); float line = 1. / uScale;
  vec2 q = vec2(own ? x : abs(mod(x + PHOTO.x, PHOTO.x * 2.) - PHOTO.x), p.y); int lift = q.x < 780. ? 0 : 1; float open = own ? uOpen[lift] : 0., seam = lift == 0 ? 443.5 : 1116.5; vec4 hole = lift == 0 ? vec4(196., 641., 670., 1744.) : vec4(887., 645., 1364., 1746.);
  float in_ = 1. - smoothstep(-line, line, box(q, hole));
  if (open > 0. && in_ > 0.) {
    float wide = q.x < seam ? seam - hole.x : hole.z - seam, side = q.x < seam ? -1. : 1., from = q.x - side * open * wide; bool leaf = side < 0. ? from < seam : from > seam; vec3 room = texture(uRoom, (px - uRoomMid) / uRoomSize + .5).rgb; float gap = open * wide - abs(q.x - seam); 
    room *= mix(.62 + .38 * smoothstep(0., 90., gap), 1., uIn); room *= mix(smoothstep(-40., 160., q.y - hole.y) * .5 + .5, 1., uIn); vec3 door = lobby(vec2(from, q.y)); door *= 1. - .55 * smoothstep(26., 0., abs(from - seam)) * open; door += uGlow * .22 * smoothstep(60., 0., abs(from - seam)) * open; c = mix(c, leaf ? door : room, in_);
  }
  if (own) {
    float spill = smoothstep(1740., 1800., q.y) * exp(-abs(q.x - (hole.x + hole.z) * .5) / 260.) * exp(-(q.y - 1740.) / 420.); c += c * uGlow * spill * open * 3.2; float d = max(box(q, hole), 0.); c += (c + .02) * uGlow * exp(-d / 46.) * open * .9 * (1. - in_);
    vec2 bulb = lift == 0 ? vec2(347., 499.) : vec2(1087., 497.); float left = length(q - bulb), right = length(q - bulb - vec2(117.5, 0.)), near_ = min(left, right), on = uLamp[lift]; c += vec3(1., .72, .36) * on * (smoothstep(25., 19., near_) * .5 + .34 * exp(-near_ / 34.) + .12 * exp(-near_ / 150.)); c *= mix(1., .62, (1. - on) * smoothstep(25., 21., near_));
  }
  vec4 sign_ = lift == 0 ? vec4(379., 472., 433., 527.) : vec4(1119., 471., 1172., 525.); vec2 s = (q - sign_.xy) / (sign_.zw - sign_.xy); if (s.x > 0. && s.x < 1. && s.y > 0. && s.y < 1.) { float cell = clamp(uPos[lift] + s.y - .5 + .5, .0, uCells); if (!own && x < 0. || !own) s.x = 1. - s.x; float ink = texture(uSigns, vec2(s.x, (cell) / uCells)).r; c = vec3(.012, .02, .03) + vec3(.62, .93, 1.) * ink * 1.1; }
  float wall = 1. - .30 * smoothstep(.25, .85, length((vAt - vec2(.5, .45)) * vec2(1.05, .95))); c *= mix(wall, 1., uIn); c *= 1. - uIn * .82 * smoothstep(1.15, 0., length((vAt - vec2(-.05, 1.02)) * vec2(.95, 1.1))); if (uSize.x < uSize.y) c *= 1. - uIn * .62 * smoothstep(.58, .86, vAt.y);
  o = vec4(c + (grain(gl_FragCoord.xy + fract(uTime) * 60.) - .5) * .014, 1.);
}\`;

/* ------------------------------------ Lift ---------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => { const t = clamp(v); return t * t * t * (t * (t * 6 - 15) + 10); };
const FACE = "700 88px 'Reem Kufi'";
const DOORS = [[433, 196, 670], [1125.5, 887, 1364]] as const;

function ride(root: HTMLElement, stage: HTMLElement, labels: string[]) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The lift could not be drawn'); return null; }
  gl.useProgram(program); const u = Object.fromEntries(['uLobby', 'uRoom', 'uSigns', 'uSize', 'uMid', 'uRoomMid', 'uRoomSize', 'uGlow', 'uOpen', 'uPos', 'uLamp', 'uScale', 'uCells', 'uIn', 'uTime'].map((k) => [k, gl.getUniformLocation(program, k)])); gl.uniform1i(u.uLobby!, 0); gl.uniform1i(u.uRoom!, 1); gl.uniform1i(u.uSigns!, 2);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); const place = gl.getAttribLocation(program, 'at'); gl.enableVertexAttribArray(place); gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0);
  const cards = [...root.querySelectorAll<HTMLElement>('.gu-card')], keys = [...root.querySelectorAll<HTMLElement>('.gu-panel button')], imgs = [root.querySelector<HTMLImageElement>('.gu-lobby')!, ...cards.map((c) => c.querySelector('img')!)], prints: (WebGLTexture | null)[] = imgs.map(() => null), glow = imgs.map(() => [0.5, 0.45, 0.4]), n = cards.length, signs = gl.createTexture();
  let W = 1, H = 1, frame = 0, before = 0, time = 0, born = false, at = 0, on = -1, seen = false, visible = false, dead = false, px = 0, py = 0, tx = 0, ty = 0;

  const settle = (edge: number) => { gl.generateMipmap(gl.TEXTURE_2D); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, edge], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v); };
  const hang = () => imgs.forEach((img, i) => { if (prints[i] || !img.complete || !img.naturalWidth) return; const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, t); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d')!; x.drawImage(img, 0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data; glow[i] = [d[0]! / 160 + 0.1, d[1]! / 160 + 0.08, d[2]! / 160 + 0.06]; } catch { root.dispatchEvent(new Event('gu-fail')); return; } settle(i ? gl.CLAMP_TO_EDGE : gl.MIRRORED_REPEAT); prints[i] = t; });
  const paint = () => { const c = document.createElement('canvas'), many = labels.length; c.width = 128; c.height = 128 * many; const x = c.getContext('2d')!; x.fillStyle = '#000'; x.fillRect(0, 0, 128, c.height); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = FACE; labels.forEach((l, i) => { const m = x.measureText(l); x.fillText(l, 64, i * 128 + 64 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2, 112); }); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, signs); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); settle(gl.CLAMP_TO_EDGE); };

  const draw = () => {
    // Out of one room, across the lobby, into the other lift
    const k = Math.min(n - 1, Math.floor(at + 1e-4)), f = clamp(at - k), first = k === 0, out = first ? 0 : 1 - ease(f / 0.44), into = first ? ease((f - 0.10) / 0.82) : ease((f - 0.52) / 0.46), now = !first && f < 0.5 ? k : k + 1, lift = (now - 1) % 2, push = now === k ? out : into, step = first ? clamp((f - 0.04) / 0.5) : now === k ? 1 - clamp((f - 0.14) / 0.28) : clamp((f - 0.46) / 0.26), open = ease(step), upright = W < H * 0.95, door = DOORS[lift]!;
    const wide = upright ? Math.max(W / 720, H / 1850) : Math.max(H / 1190, W / 2500), close = Math.max(W / (door[2] - door[1]), H / 1103) * 1.05, z = push, scale = wide * (close / wide) ** z, slip = z <= 0 ? 0 : (1 - wide / scale) / (1 - wide / close), lean = first ? 0 : ease((f - 0.3) / 0.4), pair = k % 2 ? [0, 1] : [1, 0], pan = first ? DOORS[0][0] : DOORS[pair[0]!]![0] + (DOORS[pair[1]!]![0] - DOORS[pair[0]!]![0]) * lean, restX = upright ? pan : 780 + (pan - 780) * 0.12, restY = upright ? H / wide / 2 - 110 : 1190 / 2 - 55 + (H / wide - 1190) / 2, holeY = 1193 - (upright ? 0 : 120), midX = restX + (door[0] - restX) * slip + px * 10 * (1 - z), midY = restY + (holeY - restY) * slip + py * 7 * (1 - z);
    const img = imgs[now]!, iw = img.naturalWidth || 3, ih = img.naturalHeight || 2, creep = 1.03 + 0.05 * (1 - z) + 0.012 * Math.sin(time * 0.35), cover = Math.max(W / iw, H / ih) * creep, mx = (W / 2 + (door[0] - midX) * scale) * (1 - z) + (W / 2 - px * W * 0.008) * z, my = (H / 2 + (1193 - midY) * scale) * (1 - z) * 0.6 + H / 2 * (1 - (1 - z) * 0.6) - py * H * 0.006 * z;
    // Each lift shows the floor it is passing
    const stops = [0, 1].map((l) => { const target = now - ((now - 1) % 2 === l ? 0 : 1), last = Math.max(0, target - 2); if ((now - 1) % 2 !== l) { const next = target + 2; return first ? 0 : now === k && next === k + 1 ? target + (next - target) * ease((f - 0.02) / 0.46) : target; } return first ? last + (target - last) * ease((f - 0.0) / 0.12) : target; }), lamp = [0, 1].map((l) => (l === lift ? clamp(open * 3) : 0));
    gl.viewport(0, 0, canvas.width, canvas.height); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, prints[0]!); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, prints[now] ?? prints[0]!); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, signs);
    gl.uniform2f(u.uSize!, W, H); gl.uniform2f(u.uMid!, midX, midY); gl.uniform1f(u.uScale!, scale); gl.uniform2f(u.uRoomMid!, mx, my); gl.uniform2f(u.uRoomSize!, iw * cover, ih * cover); gl.uniform3f(u.uGlow!, ...(glow[now] as [number, number, number])); gl.uniform2f(u.uOpen!, lift ? 0 : open, lift ? open : 0); gl.uniform2f(u.uPos!, clamp(stops[0]!, 0, n), clamp(stops[1]!, 0, n)); gl.uniform2f(u.uLamp!, lamp[0]!, lamp[1]!); gl.uniform1f(u.uCells!, labels.length); gl.uniform1f(u.uIn!, z * z); gl.uniform1f(u.uTime!, time % 100); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    root.toggleAttribute('data-in', z > 0.06); const inside = z > 0.86 ? now : 0; if (inside !== on) { on = inside; cards.forEach((c, i) => c.toggleAttribute('data-on', i + 1 === on)); } keys.forEach((b, i) => { const lit = i + 1 === now && (z > 0.02 || !first); if (b.hasAttribute('data-lit') !== lit) b.toggleAttribute('data-lit', lit); });
  };
  const reach = () => Math.max(1, root.offsetHeight - stage.clientHeight), goal = () => clamp(-root.getBoundingClientRect().top / reach()) * n, go = (k: number, behavior: ScrollBehavior = 'smooth') => window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + (reach() * k) / n, behavior });
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; hang(); if (!born && seen && prints[0]) { born = true; at = goal(); root.dataset.begun = ''; }
    const to = goal(); at += (to - at) * (1 - Math.exp(-dt * 5)); if (Math.abs(to - at) < 3e-4) at = to; px += (tx - px) * (1 - Math.exp(-dt * 3)); py += (ty - py) * (1 - Math.exp(-dt * 3)); if (prints[0]) draw(); run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; W = w; H = h; const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); if (born) draw(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('gu-fail')), { signal }); root.dataset.live = ''; imgs.forEach((i) => { i.loading = 'eager'; }); stage.prepend(canvas); measure(); paint(); const sizes = new ResizeObserver(measure); sizes.observe(stage); void document.fonts.load(FACE).catch(() => []).then(() => { if (!dead) paint(); }); document.fonts.addEventListener('loadingdone', paint, { signal });
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.3) seen = true; before = performance.now(); run(); }, { threshold: [0, 0.31] }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); tx = ((e.clientX - r.left) / W - 0.5) * 2; ty = ((e.clientY - r.top) / H - 0.5) * 2; }, { signal }); stage.addEventListener('pointerleave', () => { tx = ty = 0; }, { signal });
  keys.forEach((b, i) => b.addEventListener('click', () => go(i + 1), { signal })); canvas.addEventListener('click', () => { if (at < 0.05) go(1); }, { signal });
  root.addEventListener('focusin', (e) => { const el = e.target as HTMLElement, k = cards.findIndex((c) => c.contains(el)); if (k >= 0 && el.matches(':focus-visible')) go(k + 1, 'instant'); }, { signal });
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); cards.forEach((c) => c.removeAttribute('data-on')); keys.forEach((b) => b.removeAttribute('data-lit')); for (const k of ['live', 'begun', 'in']) delete root.dataset[k]; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function GoingUp({ title = 'Which floor?', floors = FLOORS, className, style }: GoingUpProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), id = useId(), list = floors.slice(0, 6), key = JSON.stringify(list.map((f) => [f.floor, f.photo]));

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current) end = ride(root.current, stage.current, ['L', ...(JSON.parse(key) as [string, string][]).map(([f]) => f)]); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('gu-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('gu-fail', finish); finish(); };
  }, [key]);

  return (
    <section ref={root} className={\`gu\${className ? \` \${className}\` : ''}\`} style={{ '--gu-room': 1.5 * list.length, ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="gu-stage">
        <img className="gu-lobby" src={LOBBY} alt="" crossOrigin="anonymous" loading="lazy" onError={again} />
        <h2 id={\`\${id}t\`}>{title}</h2>
        <ul>{list.map((f) => (
          <li key={f.floor} className="gu-card">
            <img src={f.photo} alt="" crossOrigin="anonymous" loading="lazy" onError={again} />
            <div><h3>{f.name}</h3><p>{f.text}</p>{f.link ? <a href={f.link.href}>{f.link.label}</a> : null}</div>
          </li>
        ))}</ul>
        <div className="gu-panel" role="group" aria-label="Floors">{list.map((f) => <button key={f.floor} type="button"><b>{f.floor}</b><span>{f.name}</span></button>)}</div>
      </div>
    </section>
  );
}

export default GoingUp;
`;export{e as default};