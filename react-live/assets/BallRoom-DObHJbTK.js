var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './BallRoom.css';

export interface Room {
  /** A photo looking straight down a long room. It must allow use from other sites (CORS). */
  src: string;
  /** Where the lines of the room meet, as parts of the photo. */
  meet: [x: number, y: number];
  /** The far wall as parts of the photo: left, top, right, bottom. */
  wall: [number, number, number, number];
}
export interface BallRoomProps {
  title?: ReactNode;
  text?: ReactNode;
  action?: { label: string; href: string };
  /** The words at the end of the walk. */
  ending?: ReactNode;
  room?: Room;
  /** Colours of the balls. */
  colours?: string[];
  /** 100 to 1200. */
  balls?: number;
  className?: string;
  style?: CSSProperties;
}

const HALL: Room = { src: 'https://images.unsplash.com/photo-1710204326042-1f28992414fb?w=2400&q=82&auto=format&fit=crop', meet: [0.488, 0.64], wall: [0.3205, 0.428, 0.6667, 0.7385] };
const COLOURS = ['#ff4a2e', '#ff8fb8', '#fff1dd', '#1f49e0', '#ffc21f', '#ff4a2e', '#ff8fb8'];

/* ---------------------------------- Drawing --------------------------------- */

// The photo is folded back into the box it was taken in, so rays can travel through the real room
const ROOM = \`uniform sampler2D uPhoto; uniform vec3 uMin, uMax; uniform vec2 uMeet; uniform float uRatio, uTurn;
vec3 room(vec3 from, vec3 d, float lod) {
  vec3 t = max((uMin - from) / d, (uMax - from) / d); float k = min(t.x, min(t.y, t.z)); vec3 h = from + d * k; if (h.z > uTurn) h.z = 2. * uTurn - h.z; h.z = min(h.z, uTurn);
  vec2 uv = uMeet + vec2(h.x / uRatio, -h.y) / -h.z; return pow(textureLod(uPhoto, clamp(uv, .002, .998), lod).rgb, vec3(2.2));
}
vec3 film(vec3 c) { return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }\`;
const BACK_VERTEX = \`#version 300 es
out vec2 vAt; void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2. - 1.; vAt = p; gl_Position = vec4(p, 0., 1.); }\`;
const BACK_FRAGMENT = \`#version 300 es
precision highp float; in vec2 vAt; uniform vec3 uEye; uniform mat3 uLook; uniform vec2 uLens; \${ROOM} out vec4 o;
void main() { o = vec4(film(room(uEye, normalize(uLook * vec3(vAt * uLens, -1.)), 0.)), 1.); }\`;
const BALL_VERTEX = \`#version 300 es
layout(location=0) in vec4 aBall; layout(location=1) in vec4 aPaint; uniform vec3 uEye; uniform mat3 uLook; uniform vec2 uLens; uniform highp int uShadow; out vec3 vRay; out vec2 vQ; flat out vec4 vBall, vPaint;
const float NEAR = .05, FAR = 30.;
void main() {
  vec2 q = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2. - 1.; vec3 p; float r = aBall.w;
  if (uShadow == 1) { float up = max(aBall.y - r + 1., 0.); p = vec3(aBall.x, -.999, aBall.z) + vec3(q.x, 0., q.y) * r * (1.55 + up); r = up; }
  else { vec3 f = normalize(uEye - aBall.xyz), s = normalize(cross(vec3(0, 1, 0), f)), u = cross(f, s); float far = length(uEye - aBall.xyz), grow = far / sqrt(max(far * far - r * r, .01)); p = aBall.xyz + f * r + (s * q.x + u * q.y) * r * min(grow * 1.03, 3.); }
  vec3 v = (p - uEye) * uLook; vRay = p - uEye; vQ = q; vBall = uShadow == 1 ? vec4(aBall.xyz, r) : aBall; vPaint = aPaint; gl_Position = vec4(v.xy / uLens, (-v.z * (FAR + NEAR) - 2. * FAR * NEAR) / (FAR - NEAR), -v.z); if (aBall.w <= 0.) gl_Position = vec4(2., 2., 2., 1.);
}\`;
const BALL_FRAGMENT = \`#version 300 es
precision highp float; in vec3 vRay; in vec2 vQ; flat in vec4 vBall, vPaint; uniform vec3 uEye; uniform mat3 uLook; uniform highp int uShadow; \${ROOM} out vec4 o;
const float NEAR = .05, FAR = 30.;
void main() {
  if (uShadow == 1) { float a = pow(clamp(1. - length(vQ), 0., 1.), 1.4) * .85 * exp(-vBall.w * 3.); o = vec4(0., 0., 0., a); return; }
  vec3 d = normalize(vRay), c = uEye - vBall.xyz; float b = dot(c, d), h = b * b - dot(c, c) + vBall.w * vBall.w; float edge = clamp(.5 + h / max(fwidth(h), 1e-6), 0., 1.); if (edge <= 0.) discard; float t = -b - sqrt(max(h, 0.)); if (t < NEAR) discard;
  vec3 p = uEye + d * t, n = (p - vBall.xyz) / vBall.w, r = reflect(d, n); float depth = -dot(p - uEye, uLook[2]); gl_FragDepth = .5 + .5 * ((FAR + NEAR) / (FAR - NEAR) - 2. * FAR * NEAR / ((FAR - NEAR) * depth));
  // Balls lower in the pile and undersides see less of the room
  float bury = vPaint.a, open = 1. - .66 * bury * (1. - .55 * max(n.y, 0.)), sky = open * (.30 + .70 * smoothstep(-.95, .7, n.y)), f = pow(1. - max(dot(n, -d), 0.), 5.); vec3 paint = pow(vPaint.rgb, vec3(2.2)), light = room(p, normalize(n + vec3(0., .35, 0.)), 7.) * 1.5 + vec3(.30, .28, .26), mirror = room(p, r, 1.2) * mix(open, 1., .25);
  float lamp = pow(max(dot(r, normalize(vec3(-.35, .85, .25))), 0.), 160.); vec3 col = paint * light * sky * 1.25 + mirror * (.085 + .85 * f) * mix(.45, 1., smoothstep(-.45, .2, r.y)) + vec3(1., .95, .85) * lamp * .8 * open; o = vec4(film(col), edge);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => v * v * (3 - 2 * v);

function openRoom(root: HTMLElement, img: HTMLImageElement, { meet, wall }: Room, colours: string[], wanted: number) {
  const stop = new AbortController(), { signal } = stop, stage = root.querySelector<HTMLElement>('.bx-stage')!, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const build = (v: string, f: string) => { const p = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p) || 'The room could not be drawn'); return null; } return { p, u: Object.fromEntries(['uPhoto', 'uMin', 'uMax', 'uMeet', 'uRatio', 'uTurn', 'uEye', 'uLook', 'uLens', 'uShadow'].map((k) => [k, gl.getUniformLocation(p, k)])) }; };
  const back = build(BACK_VERTEX, BACK_FRAGMENT), front = build(BALL_VERTEX, BALL_FRAGMENT); if (!back || !front) return null;
  // One unit is the height of the camera above the floor
  const ratio = img.naturalWidth / img.naturalHeight || 1.5, deep = 1 / (wall[3] - meet[1]), low = [(wall[0] - meet[0]) * ratio * deep, -1, -deep] as const, high = [(wall[2] - meet[0]) * ratio * deep, (meet[1] - wall[1]) * deep, 4] as const, turn = -Math.max((-low[0]) / (meet[0] * ratio), high[0] / ((1 - meet[0]) * ratio), 1 / (1 - meet[1])) * 1.01;
  const narrow = stage.clientWidth < 700, N = Math.round(clamp(wanted, 100, 1200) * (narrow ? 0.62 : 1)), at = new Float32Array(N * 3), was = new Float32Array(N * 3), speed = new Float32Array(N * 3), size = new Float32Array(N), data = new Float32Array(N * 4), paint = new Float32Array(N * 4), pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
  const tints = colours.map((c) => { pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); const q = pen.getImageData(0, 0, 1, 1).data; return [q[0]! / 255, q[1]! / 255, q[2]! / 255] as const; }); for (let i = 0; i < N; i++) { size[i] = 0.125 + Math.random() ** 2.2 * 0.13; const t = tints[i % tints.length]!; paint.set([t[0], t[1], t[2], 0], i * 4); }
  const plain = gl.createVertexArray(), many = gl.createVertexArray(), balls = gl.createBuffer(), dyes = gl.createBuffer(); gl.bindVertexArray(many); for (const [i, b, d, use] of [[0, balls, data, gl.DYNAMIC_DRAW], [1, dyes, paint, gl.DYNAMIC_DRAW]] as const) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, use); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(i, 1); }
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { return null; } gl.generateMipmap(gl.TEXTURE_2D); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v);
  for (const { p, u } of [back, front]) { gl.useProgram(p); gl.uniform3f(u.uMin!, ...low); gl.uniform3f(u.uMax!, ...high); gl.uniform2f(u.uMeet!, ...meet); gl.uniform1f(u.uRatio!, ratio); gl.uniform1f(u.uTurn!, turn); }

  const eye = [0, 0, -1] as [number, number, number], look = new Float32Array(9), lens = [1, 1] as [number, number], mouse = { x: 0, y: 0, sx: 0, sy: 0, vx: 0, vy: 0, at: 0, on: false }, CELL = 0.52, GX = Math.ceil((high[0] - low[0]) / CELL) + 1, GY = 8, GZ = Math.ceil((deep + 1.5) / CELL) + 1, heads = new Int32Array(GX * GY * GZ), next = new Int32Array(N), above = new Float32Array(N);
  let W = 1, H = 1, frame = 0, before = 0, time = 0, spare = 0, live = 0, shot = 0, walk = 0, visible = true, dead = false;
  const goal = () => clamp(-root.getBoundingClientRect().top / Math.max(1, root.offsetHeight - H));
  const drop = (i: number) => { const lane = i % 3, x = (low[0] + high[0]) / 2 + (lane - 1) * 1.3 + (Math.random() - 0.5) * 0.7; at.set([x, high[1] - 0.25, -4.8 - Math.random() * 3.8], i * 3); speed.set([(Math.random() - 0.5) * 1.6, -2.5 - Math.random() * 2, (Math.random() - 0.4) * 1.6], i * 3); };
  const ray = (): [number, number, number] => { const x = mouse.x * lens[0], y = mouse.y * lens[1], d = [0, 1, 2].map((k) => look[k]! * x + look[3 + k]! * y - look[6 + k]!), n = Math.hypot(...d); return [d[0]! / n, d[1]! / n, d[2]! / n]; };

  const settle = (dt: number) => {
    was.set(at); for (let i = 0; i < live; i++) { const a = i * 3; speed[a + 1] = speed[a + 1]! - 9.5 * dt; at[a] = at[a]! + speed[a]! * dt; at[a + 1] = at[a + 1]! + speed[a + 1]! * dt; at[a + 2] = at[a + 2]! + speed[a + 2]! * dt; }
    const cell = (v: number, from: number, n: number) => clamp(((v - from) / CELL) | 0, 0, n - 1); heads.fill(-1); for (let i = 0; i < live; i++) { const a = i * 3, k = cell(at[a]!, low[0], GX) + GX * (cell(at[a + 1]!, -1, GY) + GY * cell(at[a + 2]!, -deep, GZ)); next[i] = heads[k]!; heads[k] = i; }
    above.fill(0);
    for (let turnNo = 0; turnNo < 4; turnNo++) for (let i = 0; i < live; i++) {
      const a = i * 3, r = size[i]!, cx = cell(at[a]!, low[0], GX), cy = cell(at[a + 1]!, -1, GY), cz = cell(at[a + 2]!, -deep, GZ);
      for (let z = Math.max(0, cz - 1); z <= Math.min(GZ - 1, cz + 1); z++) for (let y = Math.max(0, cy - 1); y <= Math.min(GY - 1, cy + 1); y++) for (let x = Math.max(0, cx - 1); x <= Math.min(GX - 1, cx + 1); x++) for (let j = heads[x + GX * (y + GY * z)]!; j >= 0; j = next[j]!) {
        if (j <= i) continue; const b = j * 3, dx = at[b]! - at[a]!, dy = at[b + 1]! - at[a + 1]!, dz = at[b + 2]! - at[a + 2]!, full = r + size[j]!, d2 = dx * dx + dy * dy + dz * dz; if (d2 >= full * full || d2 < 1e-9) continue; const d = Math.sqrt(d2), m = ((full - d) / d) * 0.46; if (!turnNo) { if (dy > 0.25 * d) above[i] = above[i]! + 1; else if (dy < -0.25 * d) above[j] = above[j]! + 1; } at[a] = at[a]! - dx * m; at[a + 1] = at[a + 1]! - dy * m; at[a + 2] = at[a + 2]! - dz * m; at[b] = at[b]! + dx * m; at[b + 1] = at[b + 1]! + dy * m; at[b + 2] = at[b + 2]! + dz * m;
      }
      const ex = at[a]! - eye[0], ey = at[a + 1]! - eye[1] + 0.35, ez = at[a + 2]! - eye[2], e = Math.hypot(ex, ey, ez), room = 0.62 + r; if (e < room && e > 1e-4) { const m = (room - e) / e; at[a] = at[a]! + ex * m; at[a + 2] = at[a + 2]! + ez * m; }
      at[a] = clamp(at[a]!, low[0] + r, high[0] - r); at[a + 1] = Math.max(at[a + 1]!, r - 1); at[a + 2] = clamp(at[a + 2]!, r - deep, 0.6);
    }
    const rub = Math.exp(-dt * 0.9); for (let i = 0; i < live; i++) { const a = i * 3, fall = speed[a + 1]!; for (let k = 0; k < 3; k++) speed[a + k] = clamp((at[a + k]! - was[a + k]!) / dt, -11, 11) * rub; if (at[a + 1]! < size[i]! - 0.995) { if (fall < -1.2) speed[a + 1] = -fall * 0.52; speed[a] = speed[a]! * 0.985; speed[a + 2] = speed[a + 2]! * 0.985; } }
  };
  const push = () => {
    const force = Math.hypot(mouse.vx, mouse.vy); if (!mouse.on || force < 0.05) return; const d = ray(), side = [look[0]!, look[1]!, look[2]!], up = [look[3]!, look[4]!, look[5]!];
    for (let i = 0; i < live; i++) { const a = i * 3, x = at[a]! - eye[0], y = at[a + 1]! - eye[1], z = at[a + 2]! - eye[2], t = x * d[0] + y * d[1] + z * d[2]; if (t < 0.4 || t > 6.5) continue; const near = Math.hypot(x - d[0] * t, y - d[1] * t, z - d[2] * t), reach = 0.2 + t * 0.075; if (near > reach) continue; const s = (1 - near / reach) * 1.5 * Math.min(1, 2.4 / t + 0.35); for (let k = 0; k < 3; k++) speed[a + k] = speed[a + k]! + (side[k]! * mouse.vx + up[k]! * Math.max(0, mouse.vy)) * s; speed[a + 1] = speed[a + 1]! + force * s * 0.55; }
  };

  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; walk += (goal() - walk) * (1 - Math.exp(-dt * 4.5)); mouse.sx += (mouse.x - mouse.sx) * (1 - Math.exp(-dt * 3)); mouse.sy += (mouse.y - mouse.sy) * (1 - Math.exp(-dt * 3));
    const first = Math.round(N * 0.66), due = Math.min(first, Math.floor(first * clamp((time - 0.15) / 3.2))) + Math.floor((N - first) * clamp((walk - 0.12) / 0.55)); let add = Math.min(due - live, 14); while (add-- > 0) drop(live++);
    const w = ease(walk); eye[0] = mouse.sx * 0.28 + Math.sin(time * 0.31) * 0.03; eye[1] = 0.12 + w * 0.12 + Math.sin(time * 0.43) * 0.015 + mouse.sy * 0.06; eye[2] = -0.95 - w * (deep * 0.36); const yaw = -mouse.sx * 0.11, pitch = -0.045 + mouse.sy * 0.04 - w * 0.03, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch); look.set([cy, 0, -sy, sy * sp, cp, cy * sp, sy * cp, -sp, cy * cp]);
    push(); mouse.vx *= Math.exp(-dt * 16); mouse.vy *= Math.exp(-dt * 16); spare = Math.min(spare + dt, 0.034); while (spare >= 1 / 90) { spare -= 1 / 90; settle(1 / 90); }
    for (let i = 0; i < live; i++) paint[i * 4 + 3] = paint[i * 4 + 3]! + (Math.min(1, above[i]! / 2.5) - paint[i * 4 + 3]!) * 0.08;
    for (let i = 0; i < N; i++) data.set([at[i * 3]!, at[i * 3 + 1]!, at[i * 3 + 2]!, i < live ? size[i]! : 0], i * 4);
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.useProgram(back.p); gl.bindVertexArray(plain); for (const { p, u } of [back, front]) { gl.useProgram(p); gl.uniform3f(u.uEye!, ...eye); gl.uniformMatrix3fv(u.uLook!, false, look); gl.uniform2f(u.uLens!, ...lens); } gl.useProgram(back.p); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.useProgram(front.p); gl.bindVertexArray(many); gl.bindBuffer(gl.ARRAY_BUFFER, balls); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data); gl.bindBuffer(gl.ARRAY_BUFFER, dyes); gl.bufferSubData(gl.ARRAY_BUFFER, 0, paint); gl.enable(gl.BLEND); gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_ALPHA); gl.uniform1i(front.u.uShadow!, 1); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.uniform1i(front.u.uShadow!, 0); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    root.style.setProperty('--walk', walk.toFixed(4)); run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { W = stage.clientWidth; H = stage.clientHeight; const wide = Math.max(1, W / H / (ratio * 0.94)), zoom = 0.5 / wide; lens[0] = (zoom * W) / H; lens[1] = zoom; const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(1.9e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('bx-fail')), { signal }); root.dataset.live = ''; measure(); stage.prepend(canvas); const sizes = new ResizeObserver(measure); sizes.observe(stage); const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; before = performance.now(); run(); }); watch.observe(root); document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  const place = (e: PointerEvent) => { const r = stage.getBoundingClientRect(), x = ((e.clientX - r.left) / W) * 2 - 1, y = 1 - ((e.clientY - r.top) / H) * 2, now = performance.now(), dt = clamp((now - mouse.at) / 1000, 0.006, 0.1); if (mouse.on) { mouse.vx = clamp(((x - mouse.x) / dt) * 0.16, -1.4, 1.4); mouse.vy = clamp(((y - mouse.y) / dt) * 0.16, -1.4, 1.4); } mouse.x = x; mouse.y = y; mouse.at = now; mouse.on = true; };
  stage.addEventListener('pointermove', place, { signal }); stage.addEventListener('pointerleave', () => { mouse.on = false; mouse.x = mouse.y = 0; }, { signal });
  // A click throws a ball into the room
  stage.addEventListener('click', (e) => { if (!live || (e.target as HTMLElement).closest('a, button')) return; place(e as PointerEvent); const d = ray(), i = shot++ % Math.min(live, 24); size[i] = 0.3; for (let k = 0; k < 3; k++) { at[i * 3 + k] = eye[k]! + d[k]! * 1.05; speed[i * 3 + k] = d[k]! * 10; } speed[i * 3 + 1] = speed[i * 3 + 1]! + 1.2; }, { signal });
  run();
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); root.style.removeProperty('--walk'); delete root.dataset.live; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function BallRoom({
  title = 'Serious rooms, silly ideas', text = 'A studio for brands that have been quiet for too long.', action = { label: 'See the work', href: '#work' }, ending = 'Come in, nobody is looking', room = HALL, colours = COLOURS, balls = 900, className, style,
}: BallRoomProps) {
  const root = useRef<HTMLElement>(null), img = useRef<HTMLImageElement>(null), id = useId(), key = JSON.stringify({ room, colours, balls });

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current, photo = img.current, set = JSON.parse(key) as { room: Room; colours: string[]; balls: number }; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && el && photo?.complete && photo.naturalWidth) end = openRoom(el, photo, set.room, set.colours, set.balls); };
    begin(); photo?.addEventListener('load', begin); calm.addEventListener('change', begin); el?.addEventListener('bx-fail', finish);
    return () => { photo?.removeEventListener('load', begin); calm.removeEventListener('change', begin); el?.removeEventListener('bx-fail', finish); finish(); };
  }, [key]);

  return (
    <section ref={root} className={\`bx\${className ? \` \${className}\` : ''}\`} style={style} aria-labelledby={\`\${id}t\`}>
      <div className="bx-stage">
        <img ref={img} src={room.src} alt="" crossOrigin="anonymous" onError={again} draggable={false} />
        <div className="bx-words"><h1 id={\`\${id}t\`}>{title}</h1><p>{text}</p><a href={action.href}>{action.label}</a></div>
        <p className="bx-ending">{ending}</p>
      </div>
    </section>
  );
}

export default BallRoom;
`;export{e as default};