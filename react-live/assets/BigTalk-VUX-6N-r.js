var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from 'react';
import './BigTalk.css';

export interface Voice { quote: string; name: string }

export interface BigTalkProps {
  title?: ReactNode;
  link?: { label: string; href: string };
  /** Five to nine short quotes, up to about 90 letters each. */
  voices?: Voice[];
  /** Balloon colours, used in turn. Six hex digits each. */
  colors?: string[];
  className?: string;
  style?: CSSProperties;
}

const VOICES: Voice[] = [
  { quote: 'I came for a haircut and left with three new friends.', name: 'Ines' },
  { quote: 'My dog now refuses to walk past without going in.', name: 'Tobias' },
  { quote: 'They told me no. They were right.', name: 'Maren' },
  { quote: 'Best twelve minutes of my week, every week.', name: 'Yusuf' },
  { quote: 'I have moved away twice and still come back.', name: 'Clara' },
  { quote: 'Cheaper than therapy, and better coffee.', name: 'Jonas' },
  { quote: 'My mother cried. In a good way!', name: 'Priya' },
  { quote: 'Finally someone who listens before they start.', name: 'Henrik' },
];
const COLORS = ['#ff4a2b', '#2446e6', '#ffc414', '#ff86b4', '#ffffff'];

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
in vec2 at; uniform vec2 uSize, uHalf, uAt, uSquash; uniform float uTurn, uPad; out vec2 vP; void main() { vP = (at * 2. - 1.) * (uHalf + uPad); vec2 q = vP * uSquash; float c = cos(uTurn), s = sin(uTurn); q = vec2(c * q.x - s * q.y, s * q.x + c * q.y) + uAt; gl_Position = vec4(q.x / uSize.x * 2. - 1., 1. - q.y / uSize.y * 2., 0., 1.); }\`;
// One balloon. y grows downwards, lengths are CSS pixels.
const FRAGMENT = \`#version 300 es
precision highp float; in vec2 vP; out vec4 o; uniform sampler2D uText; uniform vec2 uHalf, uLook; uniform vec3 uColor, uRoom; uniform float uTurn, uShadow, uSeed, uSide, uPx;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float body(vec2 p) { float r = uHalf.y * .80; vec2 q = abs(p) - uHalf + r; float box = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; vec2 a = vec2(uSide * uHalf.x * .50, uHalf.y * .62), b = vec2(uSide * uHalf.x * .74, uHalf.y + min(uHalf.y * .42, 30.)); vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.), tail = length(pa - ba * h) - mix(uHalf.y * .30, 2.5, h), k = uHalf.y * .20, m = max(k - abs(box - tail), 0.) / k; return min(box, tail) - m * m * k * .25; }
float tall(vec2 p) { float d = -body(p), R = uHalf.y * .96, t = clamp(d / R, 0., 1.); float h = sqrt(max(1. - (1. - t) * (1. - t), 0.)); float a = atan(p.y / uHalf.y, p.x / uHalf.x), folds = (noise(vec2(a * 13. + uSeed * 9., uSeed)) - .5) * .8 + (noise(vec2(a * 31., uSeed * 3.)) - .5) * .5; h += folds * .10 * smoothstep(.0, .04, t) * exp(-t * 11.); return h * R * .86; }
vec3 room(vec3 r) { float up = -r.y; vec3 c = mix(uRoom * .62, vec3(1.02, 1.03, 1.05), smoothstep(-.5, .9, up)); c *= .62; float key = smoothstep(.36, .20, abs(r.x + .34)) * smoothstep(.26, .12, abs(up - .74)); float strip = smoothstep(.10, .06, abs(r.x - .74)) * smoothstep(.62, .5, abs(up - .05)); return c + vec3(1.7) * key + vec3(.9) * strip; }
void main() {
  float d = body(vP);
  if (uShadow > .5) { float a = smoothstep(uHalf.y * .42, -uHalf.y * .55, d); o = vec4(uRoom * .02 * a, a * .36); return; }
  float flange = 4.5, aa = uPx; if (d > flange + aa) discard; float e = 1.; float h = tall(vP); vec3 n = normalize(vec3(-(tall(vP + vec2(e, 0.)) - tall(vP - vec2(e, 0.))) / (2. * e), -(tall(vP + vec2(0., e)) - tall(vP - vec2(0., e))) / (2. * e), 1.));
  float c = cos(uTurn), s = sin(uTurn); vec3 w = vec3(c * n.x - s * n.y, s * n.x + c * n.y, n.z); vec3 r = reflect(vec3(0., 0., -1.), normalize(w + vec3(uLook * .05, 0.))); float fres = .045 + .75 * pow(1. - n.z, 4.);
  vec3 paint = uColor; float dif = max(dot(w, normalize(vec3(-.42, -.70, .75))), 0.), back = max(dot(w, normalize(vec3(.5, .8, .35))), 0.); vec3 deep = pow(max(uColor, .004), vec3(1.55)); vec3 col = mix(deep, paint, .15 + .85 * n.z) * (.30 + .90 * dif) + paint * back * .20 + uRoom * paint * back * .22;
  vec2 tuv = (vP + n.xy * uHalf.y * .10) / (uHalf * 2.) + .5; vec4 ink = texture(uText, tuv); float inside = step(0., tuv.x) * step(tuv.x, 1.) * step(0., tuv.y) * step(tuv.y, 1.); col = mix(col, ink.rgb * (.55 + .55 * dif), clamp(ink.a * 1.5, 0., 1.) * inside);
  vec3 env = room(r); float word = clamp(ink.a * 1.5, 0., 1.) * inside; col += env * fres * (1. - .9 * word); col += vec3(1.) * smoothstep(1., 2.3, env.r) * .72 * (1. - .8 * word) * smoothstep(.94, .74, n.z);
  if (d > -1.) { float f = smoothstep(-1., 0., d), weld = .72 + .28 * sin(d * 2.4); col = mix(col, uColor * weld * (.55 + .4 * smoothstep(1., -1., vP.y / uHalf.y)), f); }
  col = pow(clamp(col / (1. + col * .10) * 1.06, 0., 1.), vec3(.4545)); float a = smoothstep(flange + aa, flange - aa * .5, d); o = vec4(col * a, a);
}\`;

/* ------------------------------------ Pile ---------------------------------- */

interface Balloon { voice: Voice; color: string; hw: number; hh: number; x: number; y: number; a: number; px: number; py: number; pa: number; vx: number; vy: number; va: number; out: boolean; sq: number; vs: number; side: number; spots: number[]; text: WebGLTexture | null; seed: number }
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rgb = (hex: string) => { const n = parseInt(hex.replace('#', ''), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => (v / 255) ** 2.2) as [number, number, number]; };
/** Every step of the physics takes the same time, however the frames arrive. */
const STEP = 1 / 360;
const FACE = "'Varela Round', 'Arial Rounded MT Bold', Arial, sans-serif";

function pile(root: HTMLElement, stage: HTMLElement, voices: Voice[], colors: string[]) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program); const u = Object.fromEntries(['uSize', 'uHalf', 'uAt', 'uSquash', 'uTurn', 'uPad', 'uText', 'uLook', 'uColor', 'uRoom', 'uShadow', 'uSeed', 'uSide', 'uPx'].map((k) => [k, gl.getUniformLocation(program, k)])) as Record<string, WebGLUniformLocation | null>;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); const place = gl.getAttribLocation(program, 'at'); gl.enableVertexAttribArray(place); gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, held: Balloon | null = null, gx = 0, gy = 0, mx = 0, my = 0, lx = 0, ly = 0, head = 0, rest = 0, room = rgb('#a5dcc6');
  const all: Balloon[] = voices.map((voice, i) => ({ voice, color: colors[i % colors.length] ?? '#ffffff', hw: 100, hh: 50, x: 0, y: -400, a: 0, px: 0, py: 0, pa: 0, vx: 0, vy: 0, va: 0, out: false, sq: 0, vs: 0, side: i % 2 ? 1 : -1, spots: [], text: gl.createTexture(), seed: ((i * 0.618) % 1) + 0.1 }));

  /** Sets the words, and makes every balloon as large as its words need. */
  const letter = () => {
    if (dead || W < 2) return; const size = W < 600 ? 15 : clamp(W * 0.0205, 17, 38), c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true })!; all.forEach((b) => {
      x.setTransform(1, 0, 0, 1, 0, 0); x.font = \`\${size}px \${FACE}\`; const wrap = (max: number) => { const out: string[] = []; let line = ''; for (const w of b.voice.quote.split(/\\s+/)) { const next = line ? \`\${line} \${w}\` : w; if (line && x.measureText(next).width > max) { out.push(line); line = w; } else line = next; } return [...out, line]; }; let max = W < 600 ? W * 0.35 : size * 12.4, lines = wrap(max); for (let i = 0; i < 24; i++) { max *= 0.96; const less = wrap(max); if (less.length > lines.length) break; lines = less; }
      const wide = Math.max(...lines.map((l) => x.measureText(l).width)), tall = lines.length * size * 1.26 + size * 1.25; b.hh = tall / 2 + size * 0.95; b.hw = Math.max(wide / 2 + size * (W < 600 ? 1.05 : 1.5), b.hh * 1.22); const k = Math.min(dpr * 1.25, 2.5); c.width = Math.ceil(b.hw * 2 * k); c.height = Math.ceil(b.hh * 2 * k); x.setTransform(k, 0, 0, k, 0, 0); const [r, g, bl] = rgb(b.color), dark = r * 0.2126 + g * 0.7152 + bl * 0.0722 > 0.24; x.fillStyle = dark ? '#1a1023' : '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = \`\${size}px \${FACE}\`; const top = b.hh - tall / 2 + size * 0.63; lines.forEach((l, i) => x.fillText(l, b.hw, top + i * size * 1.26)); x.font = \`\${size * 0.8}px \${FACE}\`; x.fillText(b.voice.name, b.hw, top + lines.length * size * 1.26 + size * 0.22);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, b.text); const data = x.getImageData(0, 0, c.width, c.height); for (let i = 0; i < data.data.length; i += 4) { const v = dark ? [3, 2, 5] : [255, 255, 255]; data.data[i] = v[0]!; data.data[i + 1] = v[1]!; data.data[i + 2] = v[2]!; } gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, c.width, c.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, data); gl.generateMipmap(gl.TEXTURE_2D); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v);
      const reach = b.hw - b.hh, n = Math.max(1, Math.ceil(reach / (b.hh * 0.42))); b.spots = Array.from({ length: n + 1 }, (_, i) => -reach + (2 * reach * i) / n);
    });
  };

  const lean = (b: Balloon) => 0.42 / ((b.hw * b.hw + b.hh * b.hh) / 3);
  /** Pushes one or two balloons apart at a point. The rest of the overlap is left, because they are soft. */
  const push = (b: Balloon, o: Balloon | null, cx: number, cy: number, nx: number, ny: number, deep: number) => {
    const rb = (cx - b.x) * ny - (cy - b.y) * nx, ro = o ? (cx - o.x) * ny - (cy - o.y) * nx : 0, wb = b === held ? 0.02 : 1, wo = o ? (o === held ? 0.02 : 1) : 0, sum = wb * (1 + rb * rb * lean(b)) + (o ? wo * (1 + ro * ro * lean(o)) : 0), l = (deep * 0.42) / sum;
    b.x += nx * l * wb; b.y += ny * l * wb; b.a += rb * lean(b) * l * wb; if (o) { o.x -= nx * l * wo; o.y -= ny * l * wo; o.a -= ro * lean(o) * l * wo; } const hit = Math.min(deep, 8) * 0.012 * Math.abs(ny); b.vs += hit; if (o) o.vs += hit;
  };
  const step = (dt: number) => {
    const floor = H - clamp(H * 0.045, 18, 44); for (const b of all) {
      if (!b.out && b.y < -b.hh * 2.4 && b.vy <= 0) { b.vx = b.vy = b.va = 0; continue; } b.vy += (b.out ? 1750 : -2100) * dt; b.va += (-Math.sin(b.a) * 190 - b.va * 7) * dt; if (b === held) { b.vx = (gx - b.x) * 14; b.vy = (gy - b.y) * 14; } b.vx *= 1 - 0.7 * dt; b.vy *= 1 - 0.5 * dt; b.px = b.x; b.py = b.y; b.pa = b.a; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt;
    }
    const live = all.filter((b) => b.out || b.y > -b.hh * 2.4); for (let pass = 0; pass < 2; pass++) { live.forEach((b, i) => { const c = Math.cos(b.a), s = Math.sin(b.a), r = b.hh * 0.97; for (const p of b.spots) { const x = b.x + c * p, y = b.y + s * p; if (b.out && y + r > floor) push(b, null, x, floor, 0, -1, y + r - floor); if (x - r < 9) push(b, null, 9, y, 1, 0, r - x + 9); if (x + r > W - 9) push(b, null, W - 9, y, -1, 0, x + r - W + 9); } for (let j = i + 1; j < live.length; j++) { const o = live[j]!; if (Math.hypot(o.x - b.x, o.y - b.y) > b.hw + o.hw + 8 || (!b.out || !o.out)) continue; const oc = Math.cos(o.a), os = Math.sin(o.a), q = o.hh * 0.97; for (const p of b.spots) for (const t of o.spots) { const dx = b.x + c * p - o.x - oc * t, dy = b.y + s * p - o.y - os * t, d = Math.hypot(dx, dy), deep = r + q - d; if (deep > 0 && d > 0.01) push(b, o, b.x + c * p - (dx / d) * (r - deep / 2), b.y + s * p - (dy / d) * (r - deep / 2), dx / d, dy / d, deep); } } }); }
    for (const b of live) { b.vx = (b.x - b.px) / dt; b.vy = (b.y - b.py) / dt; b.va = (b.a - b.pa) / dt; const v = Math.hypot(b.vx, b.vy); if (v > 2600) { b.vx *= 2600 / v; b.vy *= 2600 / v; } if (b.out && b !== held && b.vy < -900) b.vy = -900; if (v < 26 && b !== held) { b.vx *= 0.90; b.vy *= 0.90; b.va *= 0.90; } b.vx *= 0.9985; b.vs += (-b.sq * 420 - b.vs * 15) * dt; b.sq = clamp(b.sq + b.vs * dt, -0.10, 0.17); }
  };

  const draw = () => {
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(u.uSize!, W, H); gl.uniform3f(u.uRoom!, ...room); gl.uniform2f(u.uLook!, lx, ly); gl.uniform1f(u.uPx!, 0.8 / dpr); gl.uniform1i(u.uText!, 0); gl.activeTexture(gl.TEXTURE0);
    for (const b of all) { if (b.y < -b.hh * 2.3) continue; const still = Math.abs(b.sq) < 0.002 ? 0 : b.sq; gl.bindTexture(gl.TEXTURE_2D, b.text); gl.uniform2f(u.uHalf!, b.hw, b.hh); gl.uniform1f(u.uTurn!, b.a); gl.uniform2f(u.uSquash!, 1 + still * 0.75, 1 - still); gl.uniform1f(u.uSeed!, b.seed); gl.uniform1f(u.uSide!, b.side); gl.uniform3f(u.uColor!, ...rgb(b.color)); gl.uniform1f(u.uPad!, b.hh * 0.7); gl.uniform1f(u.uShadow!, 1); gl.uniform2f(u.uAt!, b.x + b.hh * 0.14, b.y + b.hh * 0.30); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.uniform1f(u.uShadow!, 0); gl.uniform2f(u.uAt!, b.x, b.y); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  };
  const reach = () => Math.max(1, root.offsetHeight - stage.clientHeight), goal = () => clamp((-root.getBoundingClientRect().top + stage.clientHeight * 0.30) / (reach() + stage.clientHeight * 0.30));
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = clamp((now - before) / 1000, 0, 0.033); before = now; time += dt; const at = goal(); lx += (mx - lx) * 0.08; ly += (my - ly) * 0.08;
    const n = Math.min(all.length, Math.max(0, Math.ceil(at * (all.length + 0.6) * 1.12 - 0.7))), space = W * (H - head) * 0.86; let used = 0; const stay = new Set<number>(); for (let i = n - 1; i >= 0; i--) { used += all[i]!.hw * all[i]!.hh * 4; if (used > space && stay.size) break; stay.add(i); }
    all.forEach((b, i) => { const want = stay.has(i); if (want && !b.out && b.y < -b.hh * 1.5) { b.out = true; b.x = clamp(W * (0.18 + 0.64 * ((i * 0.618 + 0.32) % 1)), b.hw + 6, W - b.hw - 6); b.y = -b.hh * 1.6; b.a = (b.seed - 0.6) * 0.9; b.vx = (0.6 - b.seed) * 260; b.vy = 380; b.va = (b.seed - 0.6) * 2; } else if (!want && b.out) { b.out = false; if (b === held) held = null; } });
    rest = Math.min(rest + dt, 0.034); while (rest >= STEP) { step(STEP); rest -= STEP; } draw(); wake();
  };
  const wake = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; const from = [W, H] as const; W = w; H = h; dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); if (from[0] > 2) all.forEach((b) => { b.x *= W / from[0]; if (b.out) b.y += H - from[1]; }); const m = getComputedStyle(root).backgroundColor.match(/[\\d.]+/g)?.map(Number) ?? [165, 220, 198]; room = [m[0]!, m[1]!, m[2]!].map((v) => (v / 255) ** 2.2) as [number, number, number]; head = (root.querySelector<HTMLElement>('.bt-head')?.getBoundingClientRect().bottom ?? 0) - stage.getBoundingClientRect().top; letter(); draw(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('bt-fail')), { signal }); root.dataset.live = ''; stage.append(canvas); measure(); const sizes = new ResizeObserver(measure); sizes.observe(stage); void document.fonts.load(\`20px 'Varela Round'\`).catch(() => []).then(letter); document.fonts.addEventListener('loadingdone', letter, { signal });
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; before = performance.now(); wake(); }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); wake(); }, { signal });
  const find = (x: number, y: number) => { for (let i = all.length - 1; i >= 0; i--) { const b = all[i]!, dx = x - b.x, dy = y - b.y, c = Math.cos(b.a), s = Math.sin(b.a); if (b.out && Math.abs(c * dx + s * dy) < b.hw && Math.abs(c * dy - s * dx) < b.hh) return b; } return null; };
  const spot = (e: PointerEvent) => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; }; let ox = 0, oy = 0;
  stage.addEventListener('pointerdown', (e) => { const [x, y] = spot(e); held = find(x, y); if (!held) return; ox = held.x - x; oy = held.y - y; gx = held.x; gy = held.y; held.vs += 1.6; if (e.pointerType === 'mouse') { e.preventDefault(); stage.setPointerCapture(e.pointerId); } root.dataset.held = ''; }, { signal });
  stage.addEventListener('pointermove', (e) => { const [x, y] = spot(e); mx = (x / W - 0.5) * 2; my = (y / H - 0.5) * 2; if (held) { gx = x + ox; gy = Math.min(y + oy, H - held.hh); } else root.toggleAttribute('data-over', !!find(x, y)); }, { signal });
  const drop = () => { held = null; delete root.dataset.held; }; for (const k of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) stage.addEventListener(k, drop, { signal });
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); for (const k of ['live', 'held', 'over']) delete root.dataset[k]; };
}

/* -------------------------------- Component -------------------------------- */

export function BigTalk({ title = 'People do talk', link = { label: 'Read all of it', href: '#voices' }, voices = VOICES, colors = COLORS, className, style }: BigTalkProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), id = useId(), key = JSON.stringify([voices, colors]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); const [v, c] = JSON.parse(key) as [Voice[], string[]]; if (!calm.matches && root.current && stage.current) end = pile(root.current, stage.current, v, c); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('bt-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('bt-fail', finish); finish(); };
  }, [key]);

  return (
    <section ref={root} className={\`bt\${className ? \` \${className}\` : ''}\`} style={style} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="bt-stage">
        <div className="bt-head"><h2 id={\`\${id}t\`}>{title}</h2>{link ? <a href={link.href}>{link.label}</a> : null}</div>
        <ul>{voices.map((v, i) => <li key={v.name + i} style={{ '--bt-color': colors[i % colors.length] } as CSSProperties}><blockquote>{v.quote}</blockquote><cite>{v.name}</cite></li>)}</ul>
      </div>
    </section>
  );
}

export default BigTalk;
`;export{e as default};