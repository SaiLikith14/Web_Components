var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './StruckGold.css';

export interface Award {
  /** Name of the award. It also runs around the edge of the medal. */
  name: string;
  /** Up to five characters, struck large in the middle: a year or a number. */
  mark: string;
  /** Who gave it and what for. */
  text?: ReactNode;
}
export interface StruckGoldProps {
  title?: ReactNode;
  /** Two to eight. */
  awards?: Award[];
  /** The room behind the medal, and a room full of lights that the gold reflects. Both must allow use from other sites (CORS). */
  rooms?: { behind: string; reflected: string };
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string, w: number) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=80&auto=format&fit=crop\`;
const AWARDS: Award[] = [
  { name: 'Site of the Year', mark: '2026', text: 'The Tessel Awards, for Morrow Bank' },
  { name: 'Best Use of Sound', mark: '2025', text: 'Northern Web Prize, for Halden Museum' },
  { name: 'Studio to Watch', mark: '2024', text: 'Plainview Magazine' },
  { name: 'People’s Choice', mark: '2023', text: 'The Tessel Awards, for Tern Ferries' },
];
const ROOMS = { behind: photo('1775845612778-260b68ffd3c4', 2200), reflected: photo('1783185191247-c7d7e53e7797', 1400) };

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
in vec2 at; out vec2 vAt; void main() { vAt = vec2(at.x, 1. - at.y); gl_Position = vec4(at * 2. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float; in vec2 vAt; out vec4 o; uniform sampler2D uRoom, uLights, uFace; uniform vec2 uSize, uCover; uniform vec3 uPlace; uniform mat3 uTurn; uniform float uShift, uGlint, uFine; uniform int uTaps;
const float THICK = .075, EYE = 4.2;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 room(vec3 d, float rough) { vec2 uv = vec2(atan(d.x, d.z) * .42 + .5, .47 - asin(clamp(d.y, -1., 1.)) * .50); vec3 c = textureLod(uLights, uv, 2.4 + rough * 5.6).rgb; c = pow(c, vec3(1.9)) * 2.7; c += vec3(1.5, 1.35, 1.1) * pow(max(dot(d, normalize(vec3(-.45, .62, .64))), 0.), mix(420., 16., rough)) * mix(3.2, .55, rough); c += vec3(1., .5, .4) * pow(max(dot(d, normalize(vec3(.9, -.15, .35))), 0.), mix(60., 8., rough)) * .5; return c; }
vec3 gold(vec3 n, vec3 v, float rough, float dip, float matte) { vec3 r = reflect(v, n), base = vec3(1., .77, .39); float f = pow(1. - max(dot(-v, n), 0.), 5.); vec3 c = room(r, rough) * mix(base, vec3(1., .95, .85), f); c = mix(c, room(n, 1.) * base * base, rough * .38); vec3 frost = vec3(1., .80, .46) * (.20 + 1.15 * pow(clamp(dot(n, normalize(vec3(-.35, .5, .8))), 0., 1.), 1.6)); c = mix(c, frost, matte * .62); return c * mix(.34, 1., dip); }
vec4 medal(vec2 p) {
  vec3 eye = vec3(0., 0., EYE), ray = normalize(vec3(p, 0.) - eye); if (length(p) > 1.16) return vec4(0.); vec3 a = eye * uTurn, d = ray * uTurn; float best = 1e9; int hit = 0; vec3 at = vec3(0.);
  for (int s = -1; s <= 1; s += 2) { float t = (float(s) * THICK - a.z) / d.z; vec3 q = a + d * t; if (t > 0. && t < best && dot(q.xy, q.xy) < 1. && float(s) * d.z < 0.) { best = t; hit = s; at = q; } }
  float A = dot(d.xy, d.xy), B = dot(a.xy, d.xy), C = dot(a.xy, a.xy) - 1., disc = B * B - A * C; if (disc > 0.) { float t = (-B - sqrt(disc)) / A; vec3 q = a + d * t; if (t > 0. && t < best && abs(q.z) < THICK) { best = t; hit = 2; at = q; } } if (hit == 0) return vec4(0.);
  vec3 n; float rough, dip, matte = 0.;
  if (hit == 2) { float g = atan(at.y, at.x) * 90., slope = cos(g * 1.) * .55; vec2 out_ = normalize(at.xy); n = normalize(vec3(out_ + vec2(-out_.y, out_.x) * slope, smoothstep(.6, 1., abs(at.z) / THICK) * sign(at.z) * .7)); rough = .34; dip = .55 + .45 * sin(g) * .5 + .2; }
  else { float s = float(hit); vec2 q = vec2(at.x, at.y * s), uv = q * vec2(.5, -.5) + .5; vec4 f = textureLod(uFace, uv, uFine); vec2 g = (f.rg - .5) * 5.2; n = normalize(vec3(g.x, -g.y * s, s)); float raised = smoothstep(.18, .5, f.b); matte = raised; rough = mix(.10, .52, raised); dip = clamp(.62 + (f.b - f.a) * 1.6 + raised * .25, 0., 1.); }
  vec3 w = uTurn * n; return vec4(gold(w, ray, rough, dip, matte), 1.);
}
void main() {
  vec2 uv = (vAt - .5) * uCover + .5; uv.y += uShift; vec3 c = textureLod(uRoom, uv, 1.6).rgb; c = c * .82; vec2 px = vAt * uSize, p = (px - uPlace.xy) / uPlace.z; p.y = -p.y; float left = smoothstep(.75, .0, vAt.x); c *= 1. - .45 * left * step(uSize.y * .95, uSize.x); if (uSize.x < uSize.y * .95) c *= mix(1., .3, smoothstep(.62, .88, vAt.y)); c *= mix(.30, 1., smoothstep(.75, 1.75, length(p - vec2(.06, -.12)))); 
  vec4 sum = vec4(0.); float one = 1. / uPlace.z; for (int i = 0; i < 4; i++) { if (i >= uTaps) break; vec2 j = uTaps == 1 ? vec2(0.) : vec2(float(i & 1) - .5 + (i > 1 ? .25 : 0.) - .125, float(i >> 1) - .5 + ((i & 1) == 1 ? -.25 : 0.) + .125) * .5; sum += medal(p + j * one); } sum /= float(uTaps);
  vec3 m = sum.rgb; m = m / (1. + m * .34) * 1.22; c = pow(c, vec3(2.2)) * (1. - sum.a) + m; c = pow(max(c, 0.), vec3(1. / 2.2)); o = vec4(c + (hash(gl_FragCoord.xy) - .5) * .012, 1.);
}\`;

/* ------------------------------------ Mint ---------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => v * v * v * (v * (v * 6 - 15) + 10);
const FACE = 'Oranienbaum', SIDE = 1024;

/** Draws one face as heights and turns it into slopes, so that the light finds every edge. */
function strike(award: Award): Uint8Array {
  const c = document.createElement('canvas'); c.width = c.height = SIDE; const x = c.getContext('2d', { willReadFrequently: true })!, M = SIDE / 2, ring = (r: number, w: number) => { x.lineWidth = w; x.beginPath(); x.arc(M, M, r, 0, 7); x.stroke(); }; x.fillStyle = '#000'; x.fillRect(0, 0, SIDE, SIDE); x.strokeStyle = x.fillStyle = '#fff'; ring(M - 14, 28);
  for (let i = 0; i < 120; i++) { const a = (i / 120) * Math.PI * 2; x.beginPath(); x.arc(M + Math.cos(a) * (M - 48), M + Math.sin(a) * (M - 48), 7, 0, 7); x.fill(); } ring(M - 178, 4);
  x.textAlign = 'center'; x.textBaseline = 'middle'; const words = award.name.toUpperCase(), full = 2 * Math.PI * (M - 116), turnFor = (size: number) => { x.font = \`\${size}px '\${FACE}', Georgia, serif\`; return [...words].map((l) => x.measureText(l).width + size * 0.13); };
  let size = 96, widths = turnFor(size), long = widths.reduce((s, w) => s + w, 0); if (long > full * 0.86) { size *= (full * 0.86) / long; widths = turnFor(size); long = widths.reduce((s, w) => s + w, 0); } let a = -long / 2; [...words].forEach((l, i) => { const w = widths[i]!, t = (a + w / 2) / (M - 116); x.save(); x.translate(M, M); x.rotate(t); x.fillText(l, 0, -(M - 116)); x.restore(); a += w; });
  { const gap = 2 * Math.PI - long / (M - 116); if (gap > 0.5) for (const s of [-1, 0, 1]) { x.save(); x.translate(M, M); x.rotate(Math.PI + s * Math.min(0.24, gap / 5)); x.translate(0, -(M - 116)); x.beginPath(); for (let k = 0; k < 10; k++) { const r = (k % 2 ? 0.42 : 1) * (s ? 18 : 27), t = (k * Math.PI) / 5 - Math.PI / 2; x.lineTo(Math.cos(t) * r, Math.sin(t) * r); } x.fill(); x.restore(); } }
  // Two laurel branches, tied at the bottom
  for (const s of [-1, 1]) { x.lineWidth = 7; x.beginPath(); for (let i = 0; i <= 30; i++) { const t = Math.PI / 2 - s * (0.10 + (i / 30) * 2.25); x.lineTo(M + Math.cos(t) * 262, M + Math.sin(t) * 262); } x.stroke(); for (let i = 0; i < 13; i++) { const t = Math.PI / 2 - s * (0.26 + (i / 12) * 2.08), long_ = 62 - i * 1.6; for (const out of [-1, 1]) { x.save(); x.translate(M + Math.cos(t) * 262, M + Math.sin(t) * 262); x.rotate(t - (s * Math.PI) / 2 + out * s * 0.55 * -1); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(long_ * 0.45, -long_ * 0.30, long_, 0); x.quadraticCurveTo(long_ * 0.45, long_ * 0.30, 0, 0); x.fill(); x.restore(); } } }
  const mark = award.mark.slice(0, 5); x.font = \`200px '\${FACE}', Georgia, serif\`; const wide = x.measureText(mark).width, big = Math.min(250, (200 * 380) / wide); x.font = \`\${big}px '\${FACE}', Georgia, serif\`; const q = x.measureText(mark); x.textBaseline = 'alphabetic'; x.fillText(mark, M, M - 6 + (q.actualBoundingBoxAscent - q.actualBoundingBoxDescent) / 2);

  const d = x.getImageData(0, 0, SIDE, SIDE).data, n = SIDE * SIDE; let sharp = new Float32Array(n); for (let i = 0; i < n; i++) sharp[i] = d[i * 4]! / 255;
  const soften = (from: Float32Array<ArrayBuffer>, r: number, times: number) => { let a_ = from.slice(), b_ = new Float32Array(n); for (let k = 0; k < times; k++) for (let pass = 0; pass < 2; pass++) { const step = pass ? SIDE : 1, line = pass ? 1 : SIDE; for (let j = 0; j < SIDE; j++) { const at = j * line; let sum = 0; for (let i = -r; i <= r; i++) sum += a_[at + clamp(i, 0, SIDE - 1) * step]!; for (let i = 0; i < SIDE; i++) { b_[at + i * step] = sum / (2 * r + 1); sum += a_[at + Math.min(SIDE - 1, i + r + 1) * step]! - a_[at + Math.max(0, i - r) * step]!; } } [a_, b_] = [b_, a_]; } return a_; };
  sharp = soften(sharp, 1, 2); const round = soften(sharp, 4, 3), wide_ = soften(sharp, 14, 2), out = new Uint8Array(n * 4), h = (i: number) => sharp[i]! * 2.2 + round[i]! * 9;
  for (let yy = 0; yy < SIDE; yy++) for (let xx = 0; xx < SIDE; xx++) { const i = yy * SIDE + xx, gx = h(yy * SIDE + Math.max(0, xx - 1)) - h(yy * SIDE + Math.min(SIDE - 1, xx + 1)), gy = h(Math.max(0, yy - 1) * SIDE + xx) - h(Math.min(SIDE - 1, yy + 1) * SIDE + xx), noise = Math.random(); out[i * 4] = clamp(127.5 + gx * 62 + noise - 0.5, 0, 255); out[i * 4 + 1] = clamp(127.5 + gy * 62 + noise - 0.5, 0, 255); out[i * 4 + 2] = (sharp[i]! * 0.4 + round[i]! * 0.6) * 255; out[i * 4 + 3] = wide_[i]! * 255; }
  return out;
}

function mint(root: HTMLElement, stage: HTMLElement, awards: Award[]) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The medal could not be drawn'); return null; }
  gl.useProgram(program); const u = Object.fromEntries(['uRoom', 'uLights', 'uFace', 'uSize', 'uCover', 'uPlace', 'uTurn', 'uShift', 'uFine', 'uTaps'].map((k) => [k, gl.getUniformLocation(program, k)])); gl.uniform1i(u.uRoom!, 0); gl.uniform1i(u.uLights!, 1); gl.uniform1i(u.uFace!, 2);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); const place = gl.getAttribLocation(program, 'at'); gl.enableVertexAttribArray(place); gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0);
  const cards = [...root.querySelectorAll<HTMLElement>('.sg-card')], imgs = [root.querySelector<HTMLImageElement>('.sg-behind')!, root.querySelector<HTMLImageElement>('.sg-lights')!], hung = [false, false], n = awards.length, faces: (WebGLTexture | null)[] = awards.map(() => null);
  let W = 1, H = 1, frame = 0, before = 0, time = 0, born = -1, at = 0, on = -1, ready = false, seen = false, visible = false, dead = false, fall = 1.7, drop = 0, toss = 0, speed = 0, hop = 0, lift = 0, tx = 0, ty = 0, px = 0, py = 0;

  const smooth = (t: WebGLTexture | null, edge: number) => { gl.generateMipmap(gl.TEXTURE_2D); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, edge], [gl.TEXTURE_WRAP_T, edge]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v); return t; };
  const hang = () => imgs.forEach((img, i) => { if (hung[i] || !img.complete || !img.naturalWidth) return; const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { root.dispatchEvent(new Event('sg-fail')); return; } smooth(t, i ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE); hung[i] = true; });
  const face = (k: number) => { if (k < 0 || k >= n || faces[k]) return faces[k] ?? null; const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SIDE, SIDE, 0, gl.RGBA, gl.UNSIGNED_BYTE, strike(awards[k]!)); return (faces[k] = smooth(t, gl.CLAMP_TO_EDGE)); };

  const draw = () => {
    const k = Math.floor(at + 1e-4), f = at - k, half = (k + ease(clamp((f - 0.1) / 0.8))), upright = W < H * 0.95, R = upright ? Math.min(W * 0.44, H * 0.26) : Math.min(H * 0.41, W * 0.27), cx = upright ? W / 2 : W * 0.70, cy = (upright ? H * 0.40 : H * 0.5) - (fall + lift) * H * 0.75 - Math.sin(Math.PI * clamp((f - 0.1) / 0.8)) * R * 0.16 + Math.sin(time * 0.9) * 5;
    const flip = half * Math.PI * 3 + toss + fall * 7 + Math.sin(time * 0.7) * 0.07 + py * 0.30, yaw = Math.sin(time * 0.53) * 0.16 + px * 0.42, roll = Math.sin(half * Math.PI) * 0.12, [sf, cf, sy, cyw, sr, cr] = [Math.sin(flip), Math.cos(flip), Math.sin(yaw), Math.cos(yaw), Math.sin(roll), Math.cos(roll)];
    // Turn = tilt to the pointer, then the flip around the level axis
    const a = [cyw, 0, sy, 0, 1, 0, -sy, 0, cyw], b = [1, 0, 0, 0, cf, -sf, 0, sf, cf], c = [cr, -sr, 0, sr, cr, 0, 0, 0, 1], times = (m: number[], q: number[]) => [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => m[i * 3]! * q[j]! + m[i * 3 + 1]! * q[3 + j]! + m[i * 3 + 2]! * q[6 + j]!)), turn = times(c, times(a, b)), now = clamp(Math.round(half), 0, n - 1);
    gl.viewport(0, 0, canvas.width, canvas.height); gl.activeTexture(gl.TEXTURE2); const t = face(now); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t); const w = imgs[0]!.naturalWidth || 3, h = imgs[0]!.naturalHeight || 2, s = Math.max(W / w, H / h) * 1.1; gl.uniform2f(u.uCover!, W / s / w, H / s / h); gl.uniform1f(u.uShift!, (n > 1 ? at / (n - 1) - 0.5 : 0) * 0.06); gl.uniform2f(u.uSize!, W, H); gl.uniform3f(u.uPlace!, cx, cy, R); gl.uniformMatrix3fv(u.uTurn!, true, turn); const dpr = canvas.width / W; gl.uniform1f(u.uFine!, Math.max(0, Math.log2(SIDE / (2 * R * dpr)) - (dpr < 1.6 ? 0.5 : 0))); gl.uniform1i(u.uTaps!, dpr < 1.6 ? 4 : 2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (now !== on) { on = now; cards.forEach((card, i) => { if (i === now) card.dataset.on = ''; else delete card.dataset.on; }); }
  };
  const reach = () => Math.max(1, root.offsetHeight - H), goal = () => clamp(-root.getBoundingClientRect().top / reach()) * (n - 1), go = (k: number) => window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + (reach() * k) / Math.max(1, n - 1), behavior: 'smooth' });
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; hang(); const lit = hung[0] && hung[1]; if (born < 0 && seen && lit && ready) { born = time; at = goal(); face(Math.round(at)); root.dataset.begun = ''; }
    const to = goal(); at += (to - at) * (1 - Math.exp(-dt * 6)); if (Math.abs(to - at) < 3e-4) at = to; px += (tx - px) * (1 - Math.exp(-dt * 4)); py += (ty - py) * (1 - Math.exp(-dt * 4));
    if (born >= 0) { drop += (-fall * 38 - drop * 7.5) * dt; fall += drop * dt; }
    if (hop || lift > 0) { hop -= 3.6 * dt; lift += hop * dt; toss += speed * dt; if (lift <= 0) { lift = 0; hop = 0; const whole = Math.PI * 2; toss -= Math.round(toss / whole) * whole; } } else toss *= Math.exp(-dt * 7);
    if (lit && ready) { draw(); if (born >= 0 && time - born > 1.6 && Math.abs(at - Math.round(at)) < 0.02) { const next = [Math.round(at) + 1, Math.round(at) - 1].find((k) => k >= 0 && k < n && !faces[k]); if (next !== undefined) face(next); } } run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; W = w; H = h; const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); if (born >= 0) draw(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('sg-fail')), { signal }); root.dataset.live = ''; imgs.forEach((i) => { i.loading = 'eager'; }); stage.prepend(canvas); measure(); const sizes = new ResizeObserver(measure); sizes.observe(stage);
  void document.fonts.load(\`100px '\${FACE}'\`).catch(() => []).then(() => { ready = true; }); document.fonts.addEventListener('loadingdone', () => { faces.forEach((t) => gl.deleteTexture(t)); faces.fill(null); }, { signal });
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.3) seen = true; before = performance.now(); run(); }, { threshold: [0, 0.31] }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); tx = ((e.clientX - r.left) / W - 0.5) * 2; ty = ((e.clientY - r.top) / H - 0.5) * 2; }, { signal }); stage.addEventListener('pointerleave', () => { tx = ty = 0; }, { signal });
  // A click tosses the medal. It turns twice and lands on the same side.
  stage.addEventListener('click', () => { if (lift > 0 || born < 0) return; hop = 1.0; speed = (Math.PI * 4) / (2 / 3.6); }, { signal });
  stage.addEventListener('keydown', (e) => { const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!by) return; e.preventDefault(); go(clamp(Math.round(goal()) + by, 0, n - 1)); }, { signal });
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); cards.forEach((c) => delete c.dataset.on); for (const k of ['live', 'begun']) delete root.dataset[k]; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function StruckGold({ title = 'Things we won', awards = AWARDS, rooms = ROOMS, className, style }: StruckGoldProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), id = useId(), list = awards.slice(0, 8), key = JSON.stringify([list.map(({ name, mark }) => ({ name, mark })), rooms]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current) end = mint(root.current, stage.current, (JSON.parse(key) as [Award[]])[0]); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('sg-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('sg-fail', finish); finish(); };
  }, [key]);

  return (
    <section ref={root} className={\`sg\${className ? \` \${className}\` : ''}\`} style={{ '--sg-room': 1.2 * (list.length - 1), ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="sg-stage" tabIndex={0} role="group" aria-labelledby={\`\${id}t\`}>
        <img className="sg-behind" src={rooms.behind} alt="" crossOrigin="anonymous" loading="lazy" onError={again} />
        <img className="sg-lights" src={rooms.reflected} alt="" crossOrigin="anonymous" loading="lazy" onError={again} />
        <h2 id={\`\${id}t\`}>{title}</h2>
        <ul>{list.map((a) => <li key={a.name + a.mark} className="sg-card"><h3>{a.name}</h3><p>{a.text ? <>{a.text}, </> : null}{a.mark}</p></li>)}</ul>
      </div>
    </section>
  );
}

export default StruckGold;
`;export{e as default};