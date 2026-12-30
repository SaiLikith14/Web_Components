var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './PinBadges.css';

/* ---------------------------------- Props --------------------------------- */

export interface Badge {
  src: string;
  alt: string;
  name: string;
  /** One short sentence, which shows when the badge is touched. */
  text?: string;
  /** The round part of the photo that is printed: its middle and its radius. All are parts of the photo's width, also the vertical one. */
  crop: [x: number, y: number, radius: number];
}

export interface PinBadgesProps {
  title?: ReactNode;
  /** The line below the title, until a badge is touched. */
  text?: ReactNode;
  action?: { label: string; href: string };
  /** Five to nine badges. */
  badges?: Badge[];
  /** A photo of fur, wool or cloth. */
  ground?: string;
  /** Colour of the type. */
  color?: string;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=1000&q=80&auto=format\`;
const BADGES: Badge[] = [
  { name: 'Miso', text: 'Bites. Politely.', src: photo('1629740067905-bd3f515aa739'), alt: 'A small curly dog on green', crop: [0.495, 0.58, 0.3] },
  { name: 'Captain', text: 'Owns more shirts than you.', src: photo('1647179924662-13b7bc73a886'), alt: 'A grey dog in a shirt with stars on yellow', crop: [0.47, 0.69, 0.44] },
  { name: 'Domino', text: 'Has never been late for dinner.', src: photo('1561037404-61cd46aa615b'), alt: 'A black and white dog on pink', crop: [0.6, 0.325, 0.31] },
  { name: 'Reginald', text: 'Is not angry. That is his face.', src: photo('1517423440428-a5a00ad493e8'), alt: 'A black pug in a striped shirt on red', crop: [0.5, 0.6, 0.48] },
  { name: 'Biscuit', text: 'Knows what you did with the last sausage.', src: photo('1594592237655-9f7e51330b93'), alt: 'A golden dog on blue', crop: [0.515, 0.8, 0.42] },
  { name: 'Noodle', text: 'Runs the front desk.', src: photo('1698949654875-544ecfef27ac'), alt: 'A small sandy dog on yellow', crop: [0.52, 0.73, 0.33] },
  { name: 'Duke', text: 'Afraid of one particular bin.', src: photo('1562317305-58a17fe2c09e'), alt: 'A brown dog on light blue', crop: [0.467, 0.33, 0.29] },
  { name: 'Rusty', text: 'Will tell everybody.', src: photo('1658959600607-a5290e5e0951'), alt: 'A rough-haired red dog on bright blue', crop: [0.43, 1, 0.38] },
  { name: 'Pepper', text: 'One ear for you, one for the fridge.', src: photo('1724367281416-cf18867ad712'), alt: 'A black and tan dog that tilts its head on grey', crop: [0.49, 0.44, 0.42] },
];
const GROUND = 'https://images.unsplash.com/photo-1615569707541-5ace6aa2ce3a?w=2000&q=78&auto=format';
/* Where the badges are pinned: across, down, and radius. */
const WIDE: [number, number, number][] = [[0.105, 0.23, 0.18], [0.31, 0.16, 0.145], [0.52, 0.14, 0.125], [0.72, 0.17, 0.155], [0.9, 0.31, 0.175], [0.14, 0.73, 0.2], [0.375, 0.86, 0.15], [0.59, 0.86, 0.135], [0.83, 0.76, 0.205]];
const TALL: [number, number, number][] = [[0.2, 0.105, 0.195], [0.55, 0.08, 0.155], [0.86, 0.165, 0.18], [0.5, 0.255, 0.18], [0.15, 0.295, 0.15], [0.23, 0.765, 0.215], [0.67, 0.745, 0.19], [0.88, 0.9, 0.17], [0.5, 0.915, 0.18]];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float; precision highp sampler2DArray;
uniform sampler2D uGround; uniform sampler2DArray uPrints; uniform vec4 uB[9], uM[9]; uniform vec2 uSize, uLight; uniform float uDpr, uTall; uniform int uCount; out vec4 o;
float box(vec2 p, vec2 c, vec2 b, float s) { vec2 d = abs(p - c) - b; return smoothstep(s, -s, max(d.x, d.y)); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, push = vec2(0); float dark = 1.;
  for (int i = 0; i < uCount; i++) { vec2 g = px - uB[i].xy; g.x /= max(abs(cos(uM[i].z)), .12); float R = uB[i].z, d = length(g) / R; if (d > 2.2) continue; push += g / max(d, .2) / R * R * .085 * exp(-pow((d - 1.02) * 5., 2.)) - uM[i].xy * R * .16 * smoothstep(1.7, .7, d); vec2 s = g - vec2(.10, .16) * R; dark *= 1. - .6 * smoothstep(1.3, .72, length(s) / R); dark *= 1. - .42 * smoothstep(1.1, .97, d); }
  float cover = max(uSize.x, uSize.y / uTall); vec2 uv = ((px - push) - uSize * .5) / vec2(cover, cover * uTall) + .5; vec3 c = texture(uGround, uv).rgb; float hair = dot(c, vec3(.33)); c = pow(c, vec3(1.3)) * vec3(1.24, 1.2, 1.16); c *= mix(vec3(.42, .36, .4), vec3(1), dark);
  for (int i = 0; i < uCount; i++) {
    vec2 g = (px - uB[i].xy) / uB[i].z; float k = uM[i].z, co = cos(k), a = max(abs(co), .04); g.x /= a; float d = length(g), aa = 1.4 / (uB[i].z * uDpr) / a; if (d > 1.04) continue; vec2 tilt = uM[i].xy;
    vec3 n = vec3(g * .62 + tilt * .5, 1.); float rim = smoothstep(.9, 1., d); n.xy += normalize(g + 1e-5) * (rim * rim * 2.6); n.x += sin(k) * 1.2; n = normalize(n); vec3 r = reflect(vec3(0, 0, -1), n); vec2 e = r.xy / (1. + r.z) - uLight * .22, L = normalize(vec2(-.55, -.8)); vec3 m;
    if (co > 0.) {
      float turn = uB[i].w; vec2 q = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * g; m = texture(uPrints, vec3(q * .5 * (1. - .035 * (1. - d * d)) + .5, float(i))).rgb; m *= 1.02 + .12 * dot(n.xy, L) * 1.6; m = mix(m, m * .42, rim * smoothstep(.35, -.7, dot(normalize(g + 1e-5), L)) * .9);
      vec2 w = mat2(.94, .34, -.34, .94) * (e - vec2(-.31, -.36)); float glass = box(w, vec2(-.062, 0.), vec2(.052, .1), .012) + box(w, vec2(.062, 0.), vec2(.052, .1), .012); m += vec3(1., .99, .97) * (glass * .62 + .26 * smoothstep(.45, 1., d) * smoothstep(.1, .75, dot(normalize(g + 1e-5), L)) + .12 * smoothstep(.25, .9, dot(normalize(g + 1e-5), -L)) * smoothstep(.8, .97, d)); // a window in the lacquer
    } else { float t = dot(n.xy, vec2(.6, -.8)); m = vec3(.62, .62, .64) + .3 * sin(t * 9. + d * 5.); m *= mix(1., .55, smoothstep(.76, .8, d) * smoothstep(.88, .84, d)); m = mix(m, vec3(.9), smoothstep(.035, .015, abs(g.y - .02)) * step(abs(g.x), .62)); }
    float over = smoothstep(.62, .86, hair) * smoothstep(.93, 1.02, d) * .75 * smoothstep(.3, 1., abs(co)); // a few hairs lie on the edge
    c = mix(c, m, smoothstep(1. + aa * .5, 1. - aa * .5, d) * (1. - over));
  }
  o = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5) - .5) * .012, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const P = 640;

function createBadges(root: HTMLElement, host: HTMLElement, options: { badges: Badge[]; calm: boolean; pick: (i: number) => void }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The badges could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const places = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(program, n)); return places.get(n) ?? null; }; gl.uniform1i(u('uGround'), 0); gl.uniform1i(u('uPrints'), 1);
  const { badges, calm, pick } = options, n = badges.length, stop = new AbortController(), { signal } = stop, ground = host.querySelector('img')!, items = Array.from(root.querySelectorAll<HTMLButtonElement>('.pb-list button')), imgs = items.map((b) => b.querySelector('img')!), copy = root.querySelector<HTMLElement>('.pb-copy')!, done = imgs.map(() => false), g = document.createElement('canvas').getContext('2d')!; g.canvas.width = g.canvas.height = P;
  const pins = badges.map((_, i) => ({ x: 0, y: 0, vx: 0, vy: 0, r: 10, hx: 0, hy: 0, u: 0, v: 0, tx: 0, ty: 0, angle: [-0.12, 0.09, -0.06, 0.1, -0.08, 0.07, 0.12, -0.1, 0.05][i]!, rest: 0, spin: 0, spun: 0, out: !calm, moved: false })); pins.forEach((p) => { p.rest = p.angle; });
  let W = 0, H = 0, dpr = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, ready = false, start = -1, hold = -1, y0 = scrollY; const hand = { x: 0, y: 0, dx: 0, dy: 0, sx: 0, sy: 0, far: false, lx: 0, ly: 0, tx: 0, ty: 0 }, text = { l: 0, t: 0, r: 0, b: 0 };

  const prints = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, prints); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.floor(Math.log2(P)) + 1, gl.RGBA8, P, P, n); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, gl.CLAMP_TO_EDGE);
  const upload = () => {
    if (!ready && ground.complete && ground.naturalWidth && !ground.dataset.failed) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ground); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.MIRRORED_REPEAT); ready = true; } catch { ground.dataset.failed = ''; } return; }
    const i = imgs.findIndex((m, k) => !done[k] && m.complete && m.naturalWidth && !m.dataset.failed); if (i < 0) return; const m = imgs[i]!, w = m.naturalWidth, [x, y, r] = badges[i]!.crop; // one photo a frame
    try { g.fillStyle = '#888'; g.fillRect(0, 0, P, P); g.drawImage(m, (x - r) * w, (y - r) * w, r * 2 * w, r * 2 * w, 0, 0, P, P); gl.activeTexture(gl.TEXTURE1); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, P, P, 1, gl.RGBA, gl.UNSIGNED_BYTE, g.canvas); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); done[i] = true; } catch { m.dataset.failed = ''; }
  };
  const size = () => {
    const w = Math.max(1, root.clientWidth), h = Math.max(1, root.clientHeight), fresh = w !== W || h !== H; W = w; H = h; dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); const b = root.getBoundingClientRect(), c = copy.getBoundingClientRect(); Object.assign(text, { l: c.left - b.left, t: c.top - b.top, r: c.right - b.left, b: c.bottom - b.top });
    if (fresh) { const tall = W / H < 0.95, spots = tall ? TALL : WIDE, unit = tall ? Math.min(W, H * 0.52) : Math.min(H, W * 0.62); pins.forEach((p, i) => { const s = spots[i]!; p.r = s[2] * unit; p.hx = s[0] * W; p.hy = s[1] * H; if (calm) { p.x = p.hx; p.y = p.hy; } else if (p.out) { const a = Math.atan2(p.hy - H / 2, p.hx - W / 2), far = Math.hypot(W, H) * 0.5 + p.r * 2.5; p.x = W / 2 + Math.cos(a) * far; p.y = H / 2 + Math.sin(a) * far; } const q = items[i]!; q.style.width = q.style.height = \`\${p.r * 2}px\`; }); if (calm) for (let k = 0; k < 90; k++) part(); } run();
  };
  /** Keeps badges off each other, the text and the edge. */
  const part = () => {
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = pins[i]!, b = pins[j]!; if (a.out !== b.out) continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, gap = a.r + b.r + 6 - d; if (gap <= 0) continue; const nx = dx / d, ny = dy / d, ma = i === hold ? 0 : j === hold ? 1 : b.r ** 2 / (a.r ** 2 + b.r ** 2), mb = 1 - ma; a.x -= nx * gap * ma; a.y -= ny * gap * ma; b.x += nx * gap * mb; b.y += ny * gap * mb; const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (v < 0) { a.vx += nx * v * 1.5 * ma; a.vy += ny * v * 1.5 * ma; b.vx -= nx * v * 1.5 * mb; b.vy -= ny * v * 1.5 * mb; a.tx += nx * v * 0.0006; b.tx -= nx * v * 0.0006; } }
    pins.forEach((p, i) => { if (p.out || i === hold) return; const cx = clamp(p.x, text.l, text.r), cy = clamp(p.y, text.t, text.b), dx = p.x - cx, dy = p.y - cy, d = Math.hypot(dx, dy), gap = p.r + 10 - d; if (gap > 0) { if (d < 1) { const up = p.y < (text.t + text.b) / 2 ? -1 : 1; p.y += up * Math.min(gap, 14); p.vy += up * 60; } else { p.x += (dx / d) * gap * 0.5; p.y += (dy / d) * gap * 0.5; p.vx *= 0.9; p.vy *= 0.9; } } });
  };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; upload(); if (!ready) { if (!ground.dataset.failed) run(); return; } if (!calm) time += dt; if (root.dataset.begun === undefined) root.dataset.begun = ''; if (start < 0) start = time;
    if (!calm) {
      const sy = clamp(scrollY - y0, -90, 90); y0 = scrollY; for (let s = 0; s < 2; s++) { const h = dt / 2; pins.forEach((p, i) => { if (p.out && done[i] && time - start > 0.1 + i * 0.09) p.out = false; if (p.out) return; if (i === hold) { const vx = (hand.x + hand.dx - p.x) * 24, vy = (hand.y + hand.dy - p.y) * 24; p.vx = vx; p.vy = vy; } else { p.vx += ((p.hx - p.x) * 34 - p.vx * 7.5) * h; p.vy += ((p.hy - p.y) * 34 - p.vy * 7.5 - sy * 34 * (0.5 + (i % 3) * 0.4)) * h; } p.x += p.vx * h; p.y += p.vy * h; }); part(); }
      pins.forEach((p, i) => { const e = 1 - Math.exp(-dt * 8); p.tx += (clamp(p.vx / 1600, -0.6, 0.6) + Math.sin(time * 0.7 + i * 1.7) * 0.05 - p.tx) * e; p.ty += (clamp(p.vy / 1600, -0.6, 0.6) + Math.cos(time * 0.6 + i * 2.1) * 0.05 - p.ty) * e; p.angle += (p.rest + clamp(p.vx / 2600, -0.5, 0.5) - p.angle) * e; p.spin += (p.spun - p.spin) * (1 - Math.exp(-dt * 4.6)); }); hand.lx += (hand.tx - hand.lx) * (1 - Math.exp(-dt * 5)); hand.ly += (hand.ty - hand.ly) * (1 - Math.exp(-dt * 5));
    }
    const B = new Float32Array(36), M = new Float32Array(36); pins.forEach((p, i) => { const r = done[i] ? p.r : 0.001; B.set([p.x, p.y, r, p.angle], i * 4); M.set([p.tx, p.ty, p.spin, 0], i * 4); items[i]!.style.transform = \`translate3d(\${(p.x - p.r).toFixed(1)}px, \${(p.y - p.r).toFixed(1)}px, 0)\`; });
    gl.uniform4fv(u('uB[0]'), B); gl.uniform4fv(u('uM[0]'), M); gl.uniform1i(u('uCount'), n); gl.uniform2f(u('uSize'), W, H); gl.uniform2f(u('uLight'), hand.lx, hand.ly); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTall'), ground.naturalHeight / ground.naturalWidth); gl.drawArrays(gl.TRIANGLES, 0, 3); if (!calm || done.some((d, i) => !d && !imgs[i]!.dataset.failed)) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) { before = t - 16; y0 = scrollY; } tick(t); }); }

  root.dataset.live = '';
  const where = (e: PointerEvent) => { const b = root.getBoundingClientRect(); hand.x = e.clientX - b.left; hand.y = e.clientY - b.top; hand.tx = hand.x / W - 0.5; hand.ty = hand.y / H - 0.5; };
  root.addEventListener('pointermove', where, { signal, passive: true });
  items.forEach((q, i) => {
    const p = pins[i]!; q.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && hold < 0) pick(i); }, { signal }); q.addEventListener('focus', () => pick(i), { signal });
    q.addEventListener('click', () => { pick(i); if (!hand.far && !calm) p.spun += Math.PI * 2; hand.far = false; run(); }, { signal }); if (calm) return;
    q.addEventListener('pointerdown', (e) => { if (e.button) return; where(e); hand.far = false; hand.sx = hand.x; hand.sy = hand.y; if (e.pointerType !== 'mouse') return; q.setPointerCapture(e.pointerId); hold = i; hand.dx = p.x - hand.x; hand.dy = p.y - hand.y; pick(i); }, { signal });
    q.addEventListener('pointermove', (e) => { if (hold !== i) return; where(e); if (Math.hypot(hand.x - hand.sx, hand.y - hand.sy) > 6) hand.far = true; }, { signal });
    const up = () => { if (hold !== i) return; hold = -1; if (hand.far) { p.hx = clamp(p.x + p.vx * 0.16, p.r * 0.5, W - p.r * 0.5); p.hy = clamp(p.y + p.vy * 0.16, p.r * 0.5, H - p.r * 0.5); if (p.hx > text.l && p.hx < text.r && p.hy > text.t && p.hy < text.b) p.hy = p.hy < (text.t + text.b) / 2 ? text.t - p.r : text.b + p.r; } }; // it stays where it is pinned
    q.addEventListener('pointerup', up, { signal }); q.addEventListener('pointercancel', up, { signal });
  });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); ground.addEventListener('load', run, { signal }); imgs.forEach((m) => m.addEventListener('load', run, { signal }));
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }, { threshold: 0.12 }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { [ground, ...imgs].forEach((m) => { m.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(root); watch.observe(copy); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); delete root.dataset.live; delete root.dataset.begun; items.forEach((q) => q.removeAttribute('style')); };
  canvas.addEventListener('webglcontextlost', finish);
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

export function PinBadges({ title = 'Our regulars', text = 'Good dogs only. Touch one to say hello.', action, badges = BADGES, ground = GROUND, color = '#2b1230', className, style }: PinBadgesProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false), [picked, setPicked] = useState(-1), list = badges.slice(0, 9), one = list[picked];
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([list.map((b) => [b.src, b.crop]), ground]);
  useEffect(() => {
    if (!list.length || !root.current || !host.current) return;
    return createBadges(root.current, host.current, { badges: list, calm, pick: setPicked });
    // \`key\` stands for the photos
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, calm]);

  return (
    <section ref={root} className={['pb', className].filter(Boolean).join(' ')} style={{ '--_type': color, ...style } as CSSProperties}>
      <div ref={host} className="pb-view" aria-hidden="true"><img src={ground} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
      <div className="pb-copy">
        <h2>{title}</h2>
        <p aria-live="polite">{one ? <><strong>{one.name}.</strong> {one.text}</> : text}</p>
        {action && <a href={action.href}>{action.label}</a>}
      </div>
      <ul className="pb-list">{list.map((b) => <li key={b.src}><button type="button" aria-label={b.name}><span><img src={b.src} alt={b.alt} crossOrigin="anonymous" loading="lazy" decoding="async" draggable={false} style={{ width: \`\${50 / b.crop[2]}%\`, transform: \`translateX(\${b.crop[0] * -100}%)\`, marginTop: \`\${50 - (b.crop[1] / b.crop[2]) * 50}%\` }} onError={again} /></span></button></li>)}</ul>
    </section>
  );
}

export default PinBadges;
`;export{e as default};