var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './CollectionWall.css';

/* ---------------------------------- Props --------------------------------- */

export interface WallItem {
  /** One short name, up to about 7 letters. */
  name: string;
  detail?: ReactNode;
  href: string;
  src: string;
  srcSet?: string;
  alt: string;
  /** Colour of the backdrop in the photo. */
  ground: string;
  /** Colour of the type on it. */
  ink: string;
  /** Middle of the face and half its width, as parts of the photo: x and y from the top left, then the half width as a part of the photo's width. */
  face: [x: number, y: number, half: number];
  /** The tip of the nose. It moves most when the head turns. */
  nose?: [x: number, y: number];
}

export interface CollectionWallProps {
  title?: ReactNode;
  text?: ReactNode;
  action?: { label: string; href: string };
  items?: WallItem[];
  /** Stands before the name on the label that appears when you point at a tile. */
  meet?: string;
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  /** How far the heads turn. 1 is normal, 0 keeps them still. */
  turn?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => ({ src: \`https://images.unsplash.com/photo-\${id}?w=900&q=78&auto=format&fit=max\`, srcSet: [500, 900, 1400].map((w) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=78&auto=format&fit=max \${w}w\`).join(', ') });
const DARK = '#2b1020', CREAM = '#fff3e2';
const DOGS: WallItem[] = [
  { name: 'Elvis', detail: 'Four years old. Arrives overdressed.', href: '#elvis', ...photo('1647179924662-13b7bc73a886'), alt: 'A grey Weimaraner in a shirt with stars', ground: '#d3a40a', ink: DARK, face: [0.45, 0.47, 0.4], nose: [0.18, 0.46] },
  { name: 'Moose', detail: 'Five months. Growing into those ears.', href: '#moose', ...photo('1786967516723-40b1b3333bbb'), alt: 'A grey puppy with wide eyes', ground: '#62b4c6', ink: DARK, face: [0.47, 0.5, 0.33], nose: [0.47, 0.63] },
  { name: 'Frank', detail: 'Seven. Short legs, long walks.', href: '#frank', ...photo('1773710982462-c48b93f4525c'), alt: 'A black and tan dachshund looking up', ground: '#d0021b', ink: CREAM, face: [0.47, 0.38, 0.33], nose: [0.78, 0.37] },
  { name: 'Dot', detail: 'Two. Knows eleven tricks.', href: '#dot', ...photo('1561037404-61cd46aa615b'), alt: 'A black and white terrier with folded ears', ground: '#efd3c8', ink: DARK, face: [0.6, 0.42, 0.19], nose: [0.595, 0.56] },
  { name: 'Yuki', detail: 'Three. Brings his own weather.', href: '#yuki', ...photo('1736196674354-b5e918a64644'), alt: 'A white Samoyed smiling with its tongue out', ground: '#0d0d10', ink: CREAM, face: [0.5, 0.46, 0.34], nose: [0.49, 0.53] },
  { name: 'Toast', detail: 'Ten weeks. All ears.', href: '#toast', ...photo('1537151608828-ea2b11777ee8'), alt: 'A corgi puppy with very large ears', ground: '#dd672f', ink: DARK, face: [0.5, 0.37, 0.24], nose: [0.445, 0.395] },
  { name: 'Olive', detail: 'Eleven. Would like the good chair.', href: '#olive', ...photo('1664654714399-2a3dc72d75a6'), alt: 'An old black dog with a grey muzzle', ground: '#f1f1f2', ink: DARK, face: [0.48, 0.35, 0.27], nose: [0.49, 0.42] },
  { name: 'Pip', detail: 'Six. Small dog, large opinions.', href: '#pip', ...photo('1629740067905-bd3f515aa739'), alt: 'A small fluffy dog sitting on green', ground: '#8cc275', ink: DARK, face: [0.5, 0.37, 0.21], nose: [0.52, 0.37] },
  { name: 'Rosa', detail: 'Five. Has never met a stranger.', href: '#rosa', ...photo('1637211474672-100c8d149802'), alt: 'A brown and white Australian shepherd', ground: '#cba8b5', ink: DARK, face: [0.37, 0.42, 0.21], nose: [0.355, 0.6] },
  { name: 'Bruno', detail: 'Eight. Swims first, asks later.', href: '#bruno', ...photo('1562317305-58a17fe2c09e'), alt: 'A chocolate Labrador on blue', ground: '#56b2e6', ink: DARK, face: [0.44, 0.42, 0.17], nose: [0.325, 0.49] },
  { name: 'Rusty', detail: 'Four. Listens to every word.', href: '#rusty', ...photo('1739391262319-f3659f52bdfa'), alt: 'A red dog with a white blaze', ground: '#050505', ink: CREAM, face: [0.5, 0.47, 0.33], nose: [0.5, 0.61] },
  { name: 'Bean', detail: 'One. Has not seen your lunch.', href: '#bean', ...photo('1493723258571-01372f1c5e04'), alt: 'A brown dog peeking over the edge', ground: '#f6fafd', ink: DARK, face: [0.5, 0.74, 0.44], nose: [0.5, 0.92] },
];

/* --------------------------------- Shaders --------------------------------- */

const VERTEX = \`#version 300 es
uniform vec4 uRect; uniform vec2 uSize; out vec2 vAt;
void main() { vec2 k = vec2(gl_VertexID & 1, gl_VertexID >> 1); vAt = k; vec2 p = (uRect.xy + k * uRect.zw) / uSize; gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0., 1.); }\`;
const TILE = \`#version 300 es
precision highp float; in vec2 vAt; uniform sampler2D uPhoto; uniform vec4 uMap; uniform vec3 uFace, uGround; uniform vec2 uNose, uLook; uniform float uTall, uRoll, uNear, uShow, uTime; out vec4 o;
void main() {
  vec2 scale = vec2(1., uTall) / uFace.z, q = (uMap.xy + vAt * uMap.zw - uFace.xy) * scale; // the face is a circle of radius 1 around 0
  q.x *= 1. - .012 * sin(uTime) * smoothstep(1., 2.4, q.y); // breath
  float d = length(q * vec2(1., .9)), near = smoothstep(2.1, .5, d);
  vec2 neck = q - vec2(0., 1.1); float a = -uRoll * near, c = cos(a), s = sin(a); q = mat2(c, s, -s, c) * neck + vec2(0., 1.1);
  q *= 1. - .09 * uNear * near;
  float dome = max(0., 1. - dot(q, q) / 2.4); vec2 n = q - uNose; float tip = max(0., 1. - dot(n, n) / .62);
  q -= uLook * (.3 * dome * dome + .17 * tip * tip);
  vec2 uv = uFace.xy + q / scale; if (uv.y < 0.) uv.y *= -.22; // above the photo its backdrop is stretched
  o = vec4(mix(uGround, texture(uPhoto, uv).rgb, uShow), 1.);
}\`;
const BALL = \`#version 300 es
precision highp float; in vec2 vAt; uniform mat3 uTurn; uniform vec2 uSquash; uniform float uEdge; out vec4 o;
float hash(vec3 p) { p = fract(p * vec3(.1031, .11369, .13787)); p += dot(p, p.yzx + 19.19); return fract((p.x + p.y) * p.z); }
float noise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); vec2 e = vec2(0, 1); return mix(mix(mix(hash(i), hash(i + e.yxx), f.x), mix(hash(i + e.xyx), hash(i + e.yyx), f.x), f.y), mix(mix(hash(i + e.xxy), hash(i + e.yxy), f.x), mix(hash(i + e.xyy), hash(i + 1.), f.x), f.y), f.z); }
void main() {
  vec2 w = (vAt - .5) * 5., q = w / uSquash; float r = length(q), shade = smoothstep(1.55, .55, length(q - vec2(.42, .62))) * .34;
  vec3 n = vec3(q / max(r, 1.), sqrt(max(0., 1. - r * r))), p = uTurn * n; float felt = noise(p * 26.) * .6 + noise(p * 61.) * .4, body = smoothstep(uEdge, -uEdge, r - 1. + felt * .05);
  float near = 9.; vec3 from = vec3(1., 0., 0.);
  if (r < 1.1) for (int i = 1; i <= 40; i++) { float t = float(i) * .15708; vec3 to = vec3(.75 * cos(t) + .25 * cos(3. * t), .75 * sin(t) - .25 * sin(3. * t), .866 * sin(2. * t)), e = to - from, g = p - from; near = min(near, length(g - e * clamp(dot(g, e) / dot(e, e), 0., 1.))); from = to; }
  vec3 c = mix(vec3(.74, .87, .1), vec3(.9, 1., .3), felt); c = mix(c, vec3(.4, .5, .03), smoothstep(.17, .1, near) * .55); c = mix(c, vec3(.97, .97, .9), smoothstep(.105, .075, near));
  float light = dot(n, normalize(vec3(-.45, -.72, .62))); c *= .42 + .68 * smoothstep(-.55, .95, light); c += vec3(.3, .34, .08) * pow(1. - n.z, 3.) * max(0., light + .3);
  o = vec4(c * body, body + shade * (1. - body));
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const TALL = [1.34, 1.55, 1.42, 1.65, 1.3], START = [0.62, 0.92, 0.7, 0.84], NARROW = [0.55, 0.7], DRIFT = [0.1, -0.08, 0.12, -0.1];
interface Tile { x: number; y: number; w: number; h: number; col: number; row: number; map: [number, number, number, number]; lx: number; ly: number; vx: number; vy: number; near: number; show: number; text: number; texture: WebGLTexture | null }

function createWall(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { items: WallItem[]; length: number; turn: number }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const build = (code: string) => {
    const p = gl.createProgram(); for (const [type, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, code]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p) || 'The wall could not be drawn'); return null; }
    const places = new Map<string, WebGLUniformLocation | null>(); return { p, u: (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(p, n)); return places.get(n) ?? null; } };
  };
  const wall = build(TILE), toy = build(BALL); if (!wall || !toy) return () => {};
  gl.bindVertexArray(gl.createVertexArray()); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); host.append(canvas);

  const stop = new AbortController(), { signal } = stop, { items } = options, cells = Array.from(stage.querySelectorAll<HTMLElement>('.cw-tile')), imgs = cells.map((e) => e.querySelector('img')!), head = stage.querySelector<HTMLElement>('.cw-head')!;
  const grounds = items.map((t) => { const p = document.createElement('canvas').getContext('2d')!; p.fillStyle = t.ground; p.fillRect(0, 0, 1, 1); const d = p.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255] as const; });
  const tiles: Tile[] = items.map(() => ({ x: 0, y: 0, w: 1, h: 1, col: 0, row: 0, map: [0, 0, 1, 1], lx: 0, ly: 0, vx: 0, vy: 0, near: 0, show: 0, text: 0, texture: null }));
  let W = 1, H = 1, dpr = 1, n = 4, tall: number[] = [], travel = 1, low = 0, frame = 0, before = 0, time = 0, born = -1, at = -1, visible = false, dead = false, held = 0;
  const hand = { x: 0, y: 0, in: false }, ball = { x: 0, y: 0, vx: 0, vy: 0, r: 30, sx: 1, sy: 1, turn: [1, 0, 0, 0, 1, 0, 0, 0, 1] };

  /** Enlarges a photo until the face fills its share of the tile, and sets the head below the text. */
  const fit = (i: number) => {
    const t = tiles[i]!, d = items[i]!, img = imgs[i]!, iw = img.naturalWidth || 2, ih = img.naturalHeight || 3, k = Math.max((0.36 * t.w) / (d.face[2] * iw), t.w / iw, t.h / (ih * 1.5)), w = iw * k, h = ih * k, half = d.face[2] * w;
    const x = clamp(t.w / 2 - d.face[0] * w, t.w - w, 0), y = clamp(Math.max(t.h * 0.62, t.text + half * 1.12) - d.face[1] * h, t.h - h, h * 0.5); t.map = [-x / w, -y / h, t.w / w, t.h / h];
  };
  const from = (c: number) => Math.max((n === 2 ? NARROW : START)[c]!, low / H);
  const size = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    n = W < 720 ? 2 : W < 1100 ? 3 : 4; tall = Array.from({ length: n }, () => 0); ball.r = clamp(W * 0.028, 24, 46);
    tiles.forEach((t, i) => {
      t.col = i % n; t.row = Math.floor(i / n); const x = Math.round((t.col * W) / n); t.x = x; t.w = Math.round(((t.col + 1) * W) / n) - x; t.h = Math.round(t.w * TALL[(t.row * 2 + t.col * 3) % 5]!); tall[t.col]! += t.h;
      const s = cells[i]!.style; s.width = \`\${t.w}px\`; s.height = \`\${t.h}px\`;
    });
    tiles.forEach((t, i) => { const last = cells[i]!.querySelector<HTMLElement>('p') ?? cells[i]!.querySelector('h3')!; t.text = last.offsetTop + last.offsetHeight; fit(i); });
    low = head.offsetHeight - 8; travel = tall.reduce((s, h, c) => s + Math.max(from(c) * H + h - H, 0.3 * H), 0) / n; root.style.height = \`\${Math.round(H + travel * options.length)}px\`; run();
  };
  /** Top of a column at a part of the scroll. Every column ends flush with the bottom of the screen, so each has its own speed. */
  const top = (c: number, p: number) => from(c) * H * (1 - p) + (H - tall[c]!) * p + Math.sin(p * Math.PI) * DRIFT[c]! * H;
  const roll = (dx: number, dy: number, spin: number) => {
    const m = ball.turn, by = (a: number, b: number, v: number) => { const c = Math.cos(v), s = Math.sin(v); for (let k = 0; k < 3; k++) { const p = m[a * 3 + k]!, q = m[b * 3 + k]!; m[a * 3 + k] = p * c + q * s; m[b * 3 + k] = q * c - p * s; } };
    by(0, 2, dx / ball.r); by(1, 2, dy / ball.r); by(1, 0, spin);
  };

  const play = (dt: number) => {
    const { r } = ball, ox = ball.x, oy = ball.y; held -= dt;
    if (hand.in && held > 0) { // on a spring behind the pointer
      ball.vx += ((hand.x + r * 1.25 - ball.x) * 190 - ball.vx * 17) * dt; ball.vy += ((hand.y + r * 1.25 - ball.y) * 190 - ball.vy * 17) * dt;
    } else { // on its own it bounces for ever
      ball.vy += H * 2.3 * dt; const f = 1 - dt * 0.5; if (Math.abs(ball.vx) > W * 0.24) ball.vx *= f; else ball.vx = (ball.vx < 0 ? -1 : 1) * W * 0.2;
      if (ball.y > H - r && ball.vy > 0) { ball.y = H - r; ball.vy = -H * (1.55 + 0.35 * Math.sin(time * 1.7)); ball.sx = 1.22; ball.sy = 0.76; }
      if ((ball.x < r && ball.vx < 0) || (ball.x > W - r && ball.vx > 0)) { ball.vx *= -0.9; ball.sx = 0.8; ball.sy = 1.18; }
    }
    ball.x += ball.vx * dt; ball.y += ball.vy * dt; const k = 1 - Math.exp(-dt * 13); ball.sx += (1 - ball.sx) * k; ball.sy += (1 - ball.sy) * k;
    roll(ball.x - ox, ball.y - oy, (ball.vx / W) * dt * 5);
  };

  const paint = (dt: number) => {
    const age = time - born, tileUnit = tiles[0]!.w, offsets = tall.map((_, c) => top(c, at)); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(wall.p); gl.uniform2f(wall.u('uSize'), W, H);
    head.style.translate = \`0 \${(-at * travel * 0.55).toFixed(1)}px\`; head.style.visibility = at > 0.6 ? 'hidden' : '';
    tiles.forEach((t, i) => {
      const come = 1 - clamp((age - 0.25 - t.col * 0.11) / 1.1), y = Math.round(offsets[t.col]! + come * come * come * H * 0.6); offsets[t.col]! += t.h; t.y = y; cells[i]!.style.transform = \`translate(\${t.x}px, \${y}px)\`;
      const d = items[i]!, fx = t.x + ((d.face[0] - t.map[0]) / t.map[2]) * t.w, fy = y + ((d.face[1] - t.map[1]) / t.map[3]) * t.h, over = hand.in && hand.x >= t.x && hand.x < t.x + t.w && hand.y >= y && hand.y < y + t.h;
      const dx = (ball.x - fx) / (tileUnit * 0.6), dy = (ball.y - fy) / (tileUnit * 0.6), far = Math.sqrt(1 + dx * dx + dy * dy), stiff = 70 + ((i * 37) % 60), damp = 10 + (i % 3) * 2; // each has its own temper
      t.vx += (((dx / far) * options.turn - t.lx) * stiff - t.vx * damp) * dt; t.vy += (((dy / far) * options.turn - t.ly) * stiff - t.vy * damp) * dt; t.lx += t.vx * dt; t.ly += t.vy * dt; t.near += ((over ? 1 : 0) - t.near) * (1 - Math.exp(-dt * 7));
      if (y > H || y + t.h < 0) return;
      if (t.texture) t.show = Math.min(1, t.show + dt * 3);
      gl.bindTexture(gl.TEXTURE_2D, t.texture); const nose = d.nose ?? d.face, r = d.face[2], ratio = imgs[i]!.naturalHeight / (imgs[i]!.naturalWidth || 1) || 1;
      gl.uniform4f(wall.u('uRect'), t.x, y, t.w, t.h); gl.uniform4f(wall.u('uMap'), ...t.map); gl.uniform3f(wall.u('uFace'), ...d.face); gl.uniform3f(wall.u('uGround'), ...grounds[i]!); gl.uniform2f(wall.u('uNose'), (nose[0]! - d.face[0]) / r, ((nose[1]! - d.face[1]) * ratio) / r); gl.uniform2f(wall.u('uLook'), t.lx, t.ly * 0.8);
      gl.uniform1f(wall.u('uTall'), ratio); gl.uniform1f(wall.u('uRoll'), t.lx * 0.09 + t.near * (i % 2 ? 0.17 : -0.17) * options.turn); gl.uniform1f(wall.u('uNear'), t.near); gl.uniform1f(wall.u('uShow'), t.show); gl.uniform1f(wall.u('uTime'), time * 1.9 + i * 1.7); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });
    const { r } = ball; gl.useProgram(toy.p); gl.uniform2f(toy.u('uSize'), W, H); gl.uniform4f(toy.u('uRect'), ball.x - r * 2.5, ball.y - r * 2.5, r * 5, r * 5); gl.uniformMatrix3fv(toy.u('uTurn'), false, ball.turn); gl.uniform2f(toy.u('uSquash'), ball.sx, ball.sy); gl.uniform1f(toy.u('uEdge'), 1 / (r * dpr)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const upload = () => { // one photo a frame
    const i = tiles.findIndex((t, k) => !t.texture && imgs[k]!.complete && imgs[k]!.naturalWidth && !imgs[k]!.dataset.failed); if (i < 0) return; const img = imgs[i]!, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { img.dataset.failed = ''; gl.deleteTexture(t); return; }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.MIRRORED_REPEAT); tiles[i]!.texture = t; fit(i);
  };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.033); before = now; frame = 0; time += dt;
    if (born < 0) { born = time; root.dataset.begun = ''; ball.x = W * 0.72; ball.y = -H * 0.5; ball.vx = -W * 0.24; }
    const box = root.getBoundingClientRect(), to = clamp(-box.top / Math.max(1, box.height - H)); if (at < 0) at = to; const step = (to - at) * (1 - Math.exp(-dt * 11)); at += step; if (held <= 0) ball.vy -= step * travel * 2.2; ball.vy = clamp(ball.vy, -H * 2.4, H * 2.4);
    upload(); play(dt); paint(dt); run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }

  root.dataset.live = '';
  const point = (e: PointerEvent) => { const r = stage.getBoundingClientRect(); hand.x = e.clientX - r.left; hand.y = e.clientY - r.top; };
  stage.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; point(e); hand.in = !(e.target as Element).closest('.cw-head a'); held = hand.in ? 2.2 : 0; }, { signal, passive: true });
  stage.addEventListener('pointerleave', () => { hand.in = false; held = 0; }, { signal });
  stage.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') return; point(e); ball.vx = (hand.x - ball.x) * 1.8; ball.vy = (hand.y - ball.y) * 1.8 - H * 0.6; }, { signal, passive: true }); // a tap throws it
  stage.addEventListener('focusin', (e) => { // a tile that gets keyboard focus is brought to the middle
    const el = e.target as HTMLElement, i = cells.findIndex((c) => c.contains(el)); if (!el.matches(':focus-visible')) return; let p = 0;
    if (i >= 0) { const t = tiles[i]!, above = tiles.reduce((s, o) => s + (o.col === t.col && o.row < t.row ? o.h : 0), 0) + t.h / 2; let best = Infinity; for (let k = 0; k <= 60; k++) { const off = Math.abs(top(t.col, k / 60) + above - H / 2); if (off < best) { best = off; p = k / 60; } } }
    const box = root.getBoundingClientRect(); requestAnimationFrame(() => scrollTo({ top: scrollY + box.top + p * (box.height - H), behavior: 'instant' }));
  }, { signal });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { imgs.forEach((i) => { i.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); size(); document.fonts?.addEventListener('loadingdone', size, { signal });

  const end = () => {
    if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height');
    delete root.dataset.live; delete root.dataset.begun; head.style.translate = head.style.visibility = ''; cells.forEach((c) => { c.style.width = c.style.height = c.style.transform = ''; });
  };
  canvas.addEventListener('webglcontextlost', end);
  return () => { end(); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function CollectionWall({ title = 'Who is coming home with you?', text = 'Twelve dogs at Fernhill are looking for their person. One of them is already looking at you.', action = { label: 'Plan a visit', href: '#visit' }, items = DOGS, meet = 'Meet', length = 1, turn = 1, className, style }: CollectionWallProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify(items.map((t) => [t.src, t.ground, t.face, t.nose]));
  useEffect(() => {
    if (calm || !items.length || !root.current || !stage.current || !host.current) return;
    return createWall(root.current, stage.current, host.current, { items, length: clamp(length, 0.5, 4), turn: clamp(turn, 0, 1.4) });
    // \`key\` stands for the items
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, turn, calm]);

  return (
    <section ref={root} className={['cw', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="cw-stage">
        <div className="cw-head">
          <h2>{title}</h2>
          <div>{text && <p>{text}</p>}{action && <a href={action.href}>{action.label}</a>}</div>
        </div>
        <div ref={host} className="cw-view" aria-hidden="true" />
        <ul className="cw-wall">
          {items.map((t) => (
            <li key={t.src} className="cw-tile" style={{ color: t.ink, '--_ground': t.ground, '--_ink': t.ink } as CSSProperties}>
              <a href={t.href}>
                <h3>{t.name}</h3>
                {t.detail && <p>{t.detail}</p>}
                <img src={t.src} srcSet={t.srcSet} sizes="(min-width: 1100px) 45vw, (min-width: 720px) 60vw, 90vw" alt={t.alt} crossOrigin="anonymous" loading="lazy" decoding="async" style={{ objectPosition: \`\${t.face[0] * 100}% \${t.face[1] * 100}%\` }} onError={again} />
                {meet && <span aria-hidden="true">{meet} {t.name}</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CollectionWall;
`;export{e as default};