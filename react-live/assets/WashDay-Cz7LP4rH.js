var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './WashDay.css';

export interface Sheet {
  /** Upright photo. It must allow use from other sites (CORS). */
  src: string;
  alt: string;
  caption: string;
  href: string;
  cloth: string;
  ink: string;
  /** Colour of the stripes along the hem. */
  stripe?: string;
}
export interface WashDayProps {
  title?: ReactNode;
  text?: ReactNode;
  link?: { label: string; href: string };
  /** Four to sixteen. */
  sheets?: Sheet[];
  sky?: string;
  /** 0 is a still day, 1 a fresh one, 2 a storm. */
  wind?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string, w = 900) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=80&auto=format&fit=crop\`;
const SHEETS: Sheet[] = [
  { src: photo('1631803887118-e626f7a7c78d'), alt: 'Two striped umbrellas on a pebble beach', caption: 'Umbrella 14', href: '#', cloth: '#fff8ec', ink: '#143a8c', stripe: '#e8542f' },
  { src: photo('1516483638261-f4dbaf036963'), alt: 'Coloured houses on a cliff above the sea', caption: 'Third floor, no lift', href: '#', cloth: '#ffd23f', ink: '#3a1d00' },
  { src: photo('1534250617995-d16425086b91'), alt: 'Rows of blue umbrellas below an old town', caption: 'Row nine', href: '#', cloth: '#fff8ec', ink: '#143a8c', stripe: '#1f8f8a' },
  { src: photo('1784287747036-25727c8a1ae1'), alt: 'Lunch under white umbrellas by a stone house', caption: 'Lunch took four hours', href: '#', cloth: '#f4b5c0', ink: '#5a0f26' },
  { src: photo('1754300804616-8e84a91fa50d'), alt: 'Swimmers in a clear green bay', caption: 'Cold for a minute', href: '#', cloth: '#fff8ec', ink: '#143a8c', stripe: '#143a8c' },
  { src: photo('1702747891854-506cc3275eb8'), alt: 'A boatman seen from behind on a canal', caption: 'He sang, we paid', href: '#', cloth: '#e8542f', ink: '#fff8ec' },
  { src: photo('1768335700416-e29f71d1789e'), alt: 'The sea seen from a terrace under a pine tree', caption: 'Room with a pine', href: '#', cloth: '#fff8ec', ink: '#143a8c', stripe: '#ffb703' },
  { src: photo('1723962633474-1469f5cf37f4'), alt: 'An ochre house with plants around the door', caption: 'Ring twice', href: '#', cloth: '#9fd3c7', ink: '#0d3b35' },
];

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
layout(location=0) in vec3 aAt; layout(location=1) in vec2 aUv; layout(location=2) in vec3 aNormal; uniform vec2 uSize; out vec2 vUv; out vec3 vN;
void main() { vUv = aUv; vN = aNormal; gl_Position = vec4(aAt.x / uSize.x * 2. - 1., 1. - aAt.y / uSize.y * 2., -aAt.z * .4, 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float; in vec2 vUv; in vec3 vN; uniform sampler2D uPrint; uniform int uKind; uniform float uLoaded; out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec3 c; float a = 1.;
  if (uKind == 0) { // cloth: woven, lit from the top left, glowing where the sun is behind it
    vec3 n = normalize(vN); bool back = !gl_FrontFacing; c = texture(uPrint, vUv).rgb; if (back) c = mix(c, vec3(.93, .93, .95), .3);
    float sun = dot(n, normalize(vec3(-.55, -.5, .68))), fold = 1. - abs(n.z); vec2 t = vUv * vec2(210., 270.), w = abs(fract(t) - .5); float weave = (step(.5, fract((floor(t.x) + floor(t.y)) * .5)) - .5) * .035 * (1. - smoothstep(.3, 1.2, fwidth(t.x) * 2.));
    c *= .5 + .62 * smoothstep(-.35, 1., sun) + weave; c = mix(c, c * c * vec3(1.02, .98, 1.02) + c * .32, fold * .55); c += vec3(1., .93, .75) * .13 * pow(max(sun, 0.), 9.); c *= mix(vec3(.86, .92, 1.06), vec3(1.05, 1.02, .96), smoothstep(0., .9, sun)); 
  } else if (uKind == 1) { // peg
    vec2 p = vUv; float r = abs(p.x - .5) * 2., gap = smoothstep(.10, .16, r) + step(p.y, .36), taper = .94 - .22 * smoothstep(.55, 1., p.y); if (r > taper || gap < .5) discard;
    float grain = .5 + .5 * sin(p.x * 60. + sin(p.y * 7.) * 2.5); c = mix(vec3(.80, .58, .34), vec3(.95, .77, .52), grain * .6 + .4 * hash(floor(gl_FragCoord.xy))) * (.55 + .55 * sqrt(max(1. - pow((r + (p.x < .5 ? -.25 : .1)), 2.), 0.))); if (p.y > .42 && p.y < .52) c = mix(vec3(.45, .48, .52), vec3(.92), .5 + .5 * sin(p.y * 260.));
  } else { float r = vUv.y * 2. - 1., tw = .5 + .5 * sin(vUv.x * 1.1 + r * 1.9); c = mix(vec3(.62, .55, .44), vec3(1., .97, .88), tw) * (.55 + .5 * sqrt(max(1. - r * r, 0.))) * (1. - .25 * r); a = smoothstep(1., .7, abs(r)); }
  a *= uLoaded; o = vec4(c * a, a);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const NX = 15, NY = 19, COUNT = NX * NY, WIDE = 0.78, STEP = 1 / 120;
type Print = Omit<Sheet, 'href' | 'alt'>;
interface Cloth { at: Float32Array; was: Float32Array; normal: Float32Array; print: WebGLTexture | null; shown: number; x: number; y: number }

// Every thread between two points: sideways, down and across
const LINKS: [number, number, number][] = [];
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) for (const [di, dj] of [[1, 0], [0, 1], [1, 1], [-1, 1], [2, 0], [0, 2]] as const) {
  const a = i + di, b = j + dj; if (a >= 0 && a < NX && b < NY) LINKS.push([j * NX + i, b * NX + a, Math.hypot((di / (NX - 1)) * WIDE, dj / (NY - 1))]);
}
const PEGS = [1, NX - 2];

/** The photo with its cloth border, stripes and caption. */
function makePrint(img: HTMLImageElement, s: Print) {
  const c = document.createElement('canvas'), W = (c.width = 780), H = (c.height = 1000), x = c.getContext('2d')!, m = 46, h = 806; x.fillStyle = s.cloth; x.fillRect(0, 0, W, H);
  const r = Math.max((W - 2 * m) / img.naturalWidth, h / img.naturalHeight), w = (W - 2 * m) / r, k = h / r; x.drawImage(img, (img.naturalWidth - w) / 2, (img.naturalHeight - k) * 0.55, w, k, m, m + 20, W - 2 * m, h);
  if (s.stripe) { x.fillStyle = s.stripe; for (const [y, t] of [[H - 34, 14], [H - 14, 5]] as const) x.fillRect(0, y, W, t); }
  x.strokeStyle = 'rgb(0 0 0 / .16)'; x.lineWidth = 2; x.setLineDash([9, 6]); x.strokeRect(13, 13, W - 26, H - 26); x.setLineDash([]);
  x.fillStyle = s.ink; x.textBaseline = 'middle'; let size = 58; do { x.font = \`400 \${size}px Shrikhand, Georgia, serif\`; size -= 3; } while (x.measureText(s.caption).width > W - 2 * m && size > 20); x.fillText(s.caption, m, 914); return c;
}

function hang(root: HTMLElement, stage: HTMLElement, prints: Print[], wind: number) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: true, antialias: true, depth: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The washing could not be drawn'); return null; }
  gl.useProgram(program); const u = Object.fromEntries(['uSize', 'uKind', 'uLoaded'].map((k) => [k, gl.getUniformLocation(program, k)]));
  const links = [...root.querySelectorAll<HTMLElement>('.wd-sheet a')], imgs = links.map((a) => a.querySelector('img')!), heading = root.querySelector<HTMLElement>('.wd-title')!, sky = root.querySelector<HTMLElement>('.wd-sky'), n = prints.length;
  const cloths: Cloth[] = prints.map((_, k) => { const at = new Float32Array(COUNT * 3); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) at.set([(i / (NX - 1) - 0.5) * WIDE * 0.97, j / (NY - 1), Math.sin(i * 0.9 + k * 2) * 0.012 * (j / NY)], (j * NX + i) * 3); return { at, was: at.slice(), normal: new Float32Array(COUNT * 3), print: null, shown: 0, x: 0, y: 0 }; });

  // One mesh for every sheet, filled again before each is drawn
  const mesh = new Float32Array(COUNT * 8), faces = new Uint16Array((NX - 1) * (NY - 1) * 6); for (let j = 0, k = 0; j < NY - 1; j++) for (let i = 0; i < NX - 1; i++) { const a = j * NX + i; faces.set([a, a + NX, a + 1, a + 1, a + NX, a + NX + 1], k); k += 6; }
  const buffer = gl.createBuffer(), index = gl.createBuffer(), extra = gl.createBuffer(), layout = () => { for (const [i, size, from] of [[0, 3, 0], [1, 2, 12], [2, 3, 20]] as const) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, 32, from); } };
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, faces, gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.DYNAMIC_DRAW); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL);
  const sharp = gl.getExtension('EXT_texture_filter_anisotropic');

  let W = 1, H = 1, S = 1, gap = 1, dpr = 1, frame = 0, before = 0, time = 0, spare = 0, born = -1, off = 0, speed = 0, visible = true, dead = false; const mouse = { x: -1e4, y: -1e4, vx: 0, vy: 0, at: 0 }, held = { k: -1, p: 0, far: 0, x: 0, y: 0 };
  const load = (k: number) => {
    const img = imgs[k]!; if (cloths[k]!.print || !img.complete || !img.naturalWidth) return; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, makePrint(img, prints[k]!)); } catch { root.dispatchEvent(new Event('wd-fail')); return; }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 4); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); cloths[k]!.print = t;
  };
  const reach = () => Math.max(1, root.offsetHeight - H), side = () => Math.min(W * 0.05, 60) + (WIDE * S) / 2, far = () => Math.max(0, (n - 1) * gap - (W - 2 * side())), goal = () => clamp(-root.getBoundingClientRect().top / reach()) * far();
  const go = (k: number) => window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + clamp((k * gap + side() - W / 2) / Math.max(1, far())) * reach(), behavior: 'instant' });
  const rope = (x: number) => H * 0.075 + H * 0.045 * (1 - Math.pow((x / W) * 2 - 1, 2)) + Math.sin(time * 1.1 + x * 0.004) * H * 0.0035;

  const move = (c: Cloth, k: number) => {
    const { at, was } = c, gx = c.x / W, gust = wind * (0.55 + 0.45 * Math.sin(time * 0.5 - gx * 2.2) + 0.3 * Math.sin(time * 1.27 - gx * 3.7 + 1)), blow = clamp(-speed / S, -7, 7), n3 = c.normal, mx = (mouse.x - c.x) / S, my = (mouse.y - c.y) / S, near = mx > -0.7 && mx < 0.7 && my > -0.2 && my < 1.3, shove = Math.hypot(mouse.vx, mouse.vy) / S;
    for (let p = 0; p < COUNT; p++) {
      const i = p % NX, j = (p / NX) | 0, a = p * 3, px = at[a]!, py = at[a + 1]!, pz = at[a + 2]!, vx = (px - was[a]!) / STEP, vy = (py - was[a + 1]!) / STEP, vz = (pz - was[a + 2]!) / STEP, low = j / NY, wave = Math.sin(time * 2.7 - i * 0.42 + j * 0.16 + k * 1.9) + 0.6 * Math.sin(time * 4.3 - i * 0.7 - j * 0.23 + k);
      const wx = blow * 0.95 + gust * 1.1, wz = gust * (1.0 + 1.5 * wave) + Math.abs(blow) * 0.55 * wave, push = ((wx - vx) * n3[a]! + (0 - vy) * n3[a + 1]! + (wz - vz) * n3[a + 2]!) * 2.1; let fx = push * n3[a]! + (wx - vx) * (0.35 + 0.5 * low), fy = push * n3[a + 1]! + 6.2 - vy * 0.35, fz = push * n3[a + 2]! - vz * 0.35 - pz * 1.6;
      if (near && shove > 0.02) { const d = Math.exp(-((px - mx) ** 2 + (py - my) ** 2) / 0.022) * clamp(shove, 0, 5); fx += (mouse.vx / S) * d * 3; fy += (mouse.vy / S) * d * 1.5; fz -= d * 26; }
      was[a] = px; was[a + 1] = py; was[a + 2] = pz; at[a] = px + (px - was[a]!) + vx * STEP * 0.995 + fx * STEP * STEP; at[a + 1] = py + vy * STEP * 0.995 + fy * STEP * STEP; at[a + 2] = pz + vz * STEP * 0.995 + fz * STEP * STEP;
    }
    const slope = (rope(c.x + 20) - rope(c.x - 20)) / 40; for (let r = 0; r < 7; r++) {
      for (const [p, q, long] of LINKS) { const a = p * 3, b = q * 3, x = at[b]! - at[a]!, y = at[b + 1]! - at[a + 1]!, z = at[b + 2]! - at[a + 2]!, d = Math.sqrt(x * x + y * y + z * z) || 1e-6; if (q - p === 2 && d > long) continue; const m = ((d - long) / d) * (q - p === 2 || q - p === 2 * NX ? 0.12 : 0.47); at[a] = at[a]! + x * m; at[a + 1] = at[a + 1]! + y * m; at[a + 2] = at[a + 2]! + z * m; at[b] = at[b]! - x * m; at[b + 1] = at[b + 1]! - y * m; at[b + 2] = at[b + 2]! - z * m; }
      for (const p of PEGS) { const x = (p / (NX - 1) - 0.5) * WIDE * 0.955; at[p * 3] = x; at[p * 3 + 1] = x * slope; at[p * 3 + 2] = 0; }
      if (held.k === k) { const a = held.p * 3; at[a] = at[a]! + (clamp(mx, -0.8, 0.8) - at[a]!) * 0.6; at[a + 1] = at[a + 1]! + (clamp(my, 0.05, 1.15) - at[a + 1]!) * 0.6; at[a + 2] = at[a + 2]! + (0.22 - at[a + 2]!) * 0.3; }
    }
  };
  const normals = ({ at, normal }: Cloth) => { for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const p = (j * NX + i) * 3, l = (j * NX + Math.max(0, i - 1)) * 3, r = (j * NX + Math.min(NX - 1, i + 1)) * 3, t = (Math.max(0, j - 1) * NX + i) * 3, b = (Math.min(NY - 1, j + 1) * NX + i) * 3, ax = at[r]! - at[l]!, ay = at[r + 1]! - at[l + 1]!, az = at[r + 2]! - at[l + 2]!, bx = at[b]! - at[t]!, by = at[b + 1]! - at[t + 1]!, bz = at[b + 2]! - at[t + 2]!, x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, d = Math.sqrt(x * x + y * y + z * z) || 1; normal[p] = x / d; normal[p + 1] = y / d; normal[p + 2] = z / d; } };

  const quad = new Float32Array(48), ropeMesh = new Float32Array(66 * 8);
  const draw = () => {
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform2f(u.uSize!, W, H); gl.disable(gl.DEPTH_TEST); gl.uniform1f(u.uLoaded!, 1);
    const thick = Math.max(2.2, H * 0.0036); for (let i = 0; i < 33; i++) { const x = (i / 32) * W, y = rope(x); for (const s of [0, 1]) ropeMesh.set([x, y + (s * 2 - 1) * thick, 0, (x + off) / (thick * 0.75), s, 0, 0, 1], (i * 2 + s) * 8); }
    gl.bindBuffer(gl.ARRAY_BUFFER, extra); gl.bufferData(gl.ARRAY_BUFFER, ropeMesh, gl.DYNAMIC_DRAW); layout(); gl.uniform1i(u.uKind!, 2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 66);
    gl.enable(gl.DEPTH_TEST); cloths.forEach((c) => {
      if (!c.print || c.x < -S * 0.75 || c.x > W + S * 0.75) return; const { at, normal } = c;
      for (let p = 0; p < COUNT; p++) { const a = p * 3, q = p * 8, near = 1 / (1 - clamp(at[a + 2]!, -1, 1) * 0.3); mesh[q] = c.x + at[a]! * S * near; mesh[q + 1] = c.y + at[a + 1]! * S * near; mesh[q + 2] = at[a + 2]!; mesh[q + 3] = (p % NX) / (NX - 1); mesh[q + 4] = ((p / NX) | 0) / (NY - 1); mesh[q + 5] = normal[a]!; mesh[q + 6] = normal[a + 1]!; mesh[q + 7] = normal[a + 2]!; }
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, mesh); layout(); gl.bindTexture(gl.TEXTURE_2D, c.print); gl.uniform1i(u.uKind!, 0); gl.uniform1f(u.uLoaded!, c.shown); gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0);
      gl.disable(gl.DEPTH_TEST); gl.uniform1i(u.uKind!, 1); gl.bindBuffer(gl.ARRAY_BUFFER, extra); const w = S * 0.017, h = S * 0.098;
      for (const p of PEGS) { const x = c.x + at[p * 3]! * S, y = c.y + at[p * 3 + 1]! * S - h * 0.44, tilt = clamp((at[(p + NX * 2) * 3]! - at[p * 3]!) * 2, -0.35, 0.35); [[-1, 0], [1, 0], [-1, 1], [-1, 1], [1, 0], [1, 1]].forEach(([a, b], i) => quad.set([x + a! * w - tilt * (b! - 0.44) * h * -1, y + b! * h, 0, (a! + 1) / 2, b!, 0, 0, 1], i * 8)); gl.bufferData(gl.ARRAY_BUFFER, quad, gl.DYNAMIC_DRAW); layout(); gl.drawArrays(gl.TRIANGLES, 0, 6); }
      gl.enable(gl.DEPTH_TEST);
    });
  };
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; if (born < 0 && cloths.some((c) => c.print)) { born = time; root.dataset.begun = ''; }
    const t = born < 0 ? 0 : clamp((time - born) / 1.7), come = (1 - (1 - (1 - t) ** 4)) * W * 1.15, was = off, to = goal(); off += (to + -come - off) * (born < 0 || t < 1 ? 1 : 1 - Math.exp(-dt * 6.5)); if (born >= 0 && t < 1) off = to - come; speed += (clamp((off - was) / dt, -W * 4, W * 4) - speed) * (1 - Math.exp(-dt * 12)); mouse.vx *= Math.exp(-dt * 14); mouse.vy *= Math.exp(-dt * 14);
    cloths.forEach((c, k) => { c.x = side() + k * gap - off; c.y = rope(c.x) + H * 0.004; if (c.print) c.shown = Math.min(1, c.shown + dt * 3); }); spare = Math.min(spare + dt, STEP * 4);
    while (spare >= STEP) { spare -= STEP; cloths.forEach((c, k) => { if (c.x > -S && c.x < W + S) { normals(c); move(c, k); } }); }
    cloths.forEach((c, k) => { if (c.x > -S && c.x < W + S) normals(c); links[k]!.style.transform = \`translate3d(\${(c.x - (WIDE * S) / 2).toFixed(1)}px, \${c.y.toFixed(1)}px, 0)\`; });
    const p = clamp(off / Math.max(1, far())); heading.style.transform = \`translate3d(\${(-p * Math.max(0, heading.scrollWidth - W + 2 * Math.min(W * 0.05, 60))).toFixed(1)}px, 0, 0)\`; if (sky) sky.style.transform = \`translate3d(\${(-p * 7 + 3.5).toFixed(3)}%, 0, 0) scale(1.14)\`; draw(); run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { W = stage.clientWidth; H = stage.clientHeight; S = Math.min(H * 0.57, (W * 0.74) / WIDE); gap = S * WIDE * 1.13; dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); root.style.setProperty('--sheet', \`\${S}px\`); if (born >= 0) draw(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('wd-fail')), { signal });
  root.dataset.live = ''; stage.querySelector('.wd-list')!.before(canvas); measure(); const all = () => imgs.forEach((_, k) => load(k)); imgs.forEach((img, k) => { img.loading = 'eager'; img.addEventListener('load', () => { void document.fonts.load('400 58px Shrikhand').then(() => { if (!dead) load(k); }); }, { signal }); }); void document.fonts.load('400 58px Shrikhand').then(() => { if (!dead) all(); }, all);
  const sizes = new ResizeObserver(measure); sizes.observe(stage); const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; before = performance.now(); run(); }); watch.observe(root); document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  const place = (e: PointerEvent) => { const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, now = performance.now(), dt = clamp((now - mouse.at) / 1000, 0.004, 0.1); if (mouse.x > -9e3) { mouse.vx = clamp((x - mouse.x) / dt, -3000, 3000); mouse.vy = clamp((y - mouse.y) / dt, -3000, 3000); } mouse.x = x; mouse.y = y; mouse.at = now; };
  stage.addEventListener('pointermove', (e) => { place(e); if (held.k >= 0) held.far = Math.max(held.far, Math.hypot(e.clientX - held.x, e.clientY - held.y)); }, { signal }); stage.addEventListener('pointerleave', () => { mouse.x = -1e4; }, { signal });
  // A mouse can take hold of a sheet and pull it. Fingers scroll the page.
  stage.addEventListener('pointerdown', (e) => { held.far = 0; if (e.pointerType !== 'mouse' || e.button) return; place(e); const k = links.findIndex((a) => a.contains(e.target as Node)); if (k < 0) return; const c = cloths[k]!; let best = 1e9; for (let p = NX * 2; p < COUNT; p++) { const d = Math.hypot(c.x + c.at[p * 3]! * S - mouse.x, c.y + c.at[p * 3 + 1]! * S - mouse.y); if (d < best) { best = d; held.p = p; } } held.k = k; held.x = e.clientX; held.y = e.clientY; root.dataset.held = ''; }, { signal });
  window.addEventListener('pointerup', () => { held.k = -1; delete root.dataset.held; }, { signal }); stage.addEventListener('dragstart', (e) => e.preventDefault(), { signal }); stage.addEventListener('click', (e) => { if (held.far > 6) e.preventDefault(); }, { capture: true, signal });
  root.addEventListener('focusin', (e) => { const k = links.indexOf(e.target as HTMLElement); if (k >= 0 && links[k]!.matches(':focus-visible')) { stage.scrollLeft = 0; go(k); } }, { signal });
  run();
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); for (const el of [...links, heading, sky]) el?.style.removeProperty('transform'); root.style.removeProperty('--sheet'); for (const k of ['live', 'begun', 'held']) delete root.dataset[k]; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function WashDay({
  title = 'Fresh from July', text = 'Eight days, one bag, no plan.', link = { label: 'See the whole trip', href: '#' }, sheets = SHEETS, sky = photo('1774256918598-0fd6b162f65b', 2200), wind = 1, className, style,
}: WashDayProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), id = useId(), list = sheets.slice(0, 16), key = JSON.stringify(list.map(({ src, caption, cloth, ink, stripe }) => ({ src, caption, cloth, ink, stripe })));

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current) end = hang(root.current, stage.current, JSON.parse(key) as Print[], clamp(wind, 0, 2)); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('wd-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('wd-fail', finish); finish(); };
  }, [key, wind]);

  return (
    <section ref={root} className={\`wd\${className ? \` \${className}\` : ''}\`} style={{ '--wd-count': list.length, ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="wd-stage">
        <img className="wd-sky" src={sky} alt="" onError={again} />
        <h2 id={\`\${id}t\`} className="wd-title">{title}</h2>
        <ul className="wd-list">{list.map((s) => <li key={s.src} className="wd-sheet"><a href={s.href} draggable={false} style={{ background: s.cloth, color: s.ink }}><img src={s.src} alt={s.alt} crossOrigin="anonymous" loading="lazy" onError={again} draggable={false} /><span>{s.caption}</span></a></li>)}</ul>
        <div className="wd-foot"><p>{text}</p><a href={link.href}>{link.label}</a></div>
      </div>
    </section>
  );
}

export default WashDay;
`;export{e as default};