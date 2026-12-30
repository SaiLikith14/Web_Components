var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './BeerMats.css';

/* ---------------------------------- Props --------------------------------- */

export interface MatStep {
  /** One short word, printed large on the mat. */
  word: string;
  title: string;
  text?: ReactNode;
  /** A sentence on the back, which shows when the mat is turned over. */
  back?: string;
  /** Colours of the mat and its print. */
  colors?: [mat: string, print: string];
}

export interface BeerMatsProps {
  title?: ReactNode;
  action?: { label: string; href: string };
  /** Three or four steps. */
  steps?: MatStep[];
  /** Small print along the edge of every mat. */
  edge?: string;
  /** A photo of a table top, taken from above. */
  table?: string;
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const STEPS: MatStep[] = [
  { word: 'Sit', title: 'Grab a table', text: 'Tuesdays from seven. Up to six of you, dogs count as half.', back: 'Scotland’s national animal is the unicorn.', colors: ['#e5482d', '#fff0d2'] },
  { word: 'Sign', title: 'Name your team', text: 'Puns are welcome. We have heard the one about Quizzy Rascal.', back: 'An octopus has three hearts.', colors: ['#f4b62f', '#3a1410'] },
  { word: 'Guess', title: 'Argue quietly', text: 'Forty questions, one pencil, and somebody’s uncle.', back: 'A day on Venus is longer than its year.', colors: ['#17644c', '#ffe3a3'] },
  { word: 'Gloat', title: 'Win the tab', text: 'First place drinks free. Last place picks the music.', back: 'Bananas are berries. Strawberries are not.', colors: ['#f3e6cb', '#c22f1d'] },
];
const TABLE = 'https://images.unsplash.com/photo-1576092762791-dd9e2220abd1?w=2000&q=80&auto=format';
const FALLBACK: [string, string][] = [['#e5482d', '#fff0d2'], ['#f4b62f', '#3a1410'], ['#17644c', '#ffe3a3'], ['#f3e6cb', '#c22f1d']];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float; precision highp sampler2DArray;
uniform sampler2D uTable; uniform sampler2DArray uPrint; uniform vec2 uSize; uniform vec3 uEye, uAim, uLamp; uniform float uDpr, uTableTall; uniform vec3 uC[4], uU[4], uV[4], uN[4], uEdge[4]; out vec4 o;
const float F = 2., TH = .045; const vec3 L = vec3(-.38, .52, .77);
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float shade(vec3 p, int self) { // how much lamp light arrives
  float s = 1.; for (int i = 0; i < 4; i++) { if (i == self || uC[i].z > 50.) continue; float d = dot(L, uN[i]); if (abs(d) < .05) continue; float t = dot(uC[i] - p, uN[i]) / d; if (t < .004) continue; float r = length(p + L * t - uC[i]), b = .03 + t * .3; s *= 1. - (.74 / (1. + t * .35)) * (1. - smoothstep(1. - b, 1. + b, r)); } return s;
}
float lamp(vec3 p) { return .26 + 1.02 * exp(-dot(p.xy - uLamp.xy, p.xy - uLamp.xy) * uLamp.z); }
vec4 mats(vec3 rd, float pix) {
  float best = 1e5; int id = -1; vec3 hit = vec3(0); float face = 0.;
  for (int i = 0; i < 4; i++) {
    vec3 q = uEye - uC[i]; float b = dot(q, rd); if (uC[i].z > 50. || dot(q, q) - b * b > 1.05) continue;
    vec3 a = vec3(dot(q, uU[i]), dot(q, uV[i]), dot(q, uN[i])), w = vec3(dot(rd, uU[i]), dot(rd, uV[i]), dot(rd, uN[i]));
    float t = ((w.z < 0. ? TH : -TH) - a.z) / w.z; vec2 h = a.xy + w.xy * t; if (dot(h, h) < 1.) { if (t < best) { best = t; id = i; face = w.z < 0. ? 1. : -1.; hit = vec3(h, 0); } continue; }
    float A = dot(w.xy, w.xy), B = dot(a.xy, w.xy), D = B * B - A * (dot(a.xy, a.xy) - 1.); if (D < 0.) continue; t = (-B - sqrt(D)) / A; float z = a.z + w.z * t; if (abs(z) < TH && t < best) { best = t; id = i; face = 0.; hit = a + w * t; }
  }
  if (id < 0) return vec4(0); vec3 p = uEye + rd * best, c, n = uN[id];
  if (face == 0.) { n = uU[id] * hit.x + uV[id] * hit.y; float an = atan(hit.y, hit.x); c = uEdge[id] * (.8 + .3 * noise(vec2(an * 60., hit.z * 90.))) * (.66 + .3 * step(.0, hit.z)); }
  else {
    n *= face; float r = length(hit.xy), lod = log2(max(1., best * pix * 384. / max(.2, abs(dot(n, rd))))) - .35; vec2 uv = hit.xy * vec2(.5, face * .5) + .5; c = textureLod(uPrint, vec3(uv.x, 1. - uv.y, float(id) + (face > 0. ? 0. : 4.)), max(0., lod)).rgb;
    vec2 g = hit.xy + float(id) * 7.; float fibre = noise(g * vec2(90., 34.)) * .5 + noise(g * vec2(30., 110.)) * .5, worn = smoothstep(.93, 1., r + (noise(g * 14.) - .5) * .06); c *= .93 + .14 * fibre; c = mix(c, vec3(.83, .74, .6), worn * .55); // soft, handled board
    float ring = abs(length(hit.xy - vec2(.2, -.16)) - .56 - .012 * noise(g * 5.)); c *= 1. - .13 * smoothstep(.03, .008, ring) * smoothstep(.25, .6, noise(g * 2.3)); // somebody's glass
  }
  float s = shade(p, id), l = max(0., dot(n, L)); c = pow(c, vec3(2.2)) * (.14 + 1.06 * l * s) * lamp(p) * vec3(1.08, 1., .9); c += vec3(1., .85, .6) * pow(max(0., dot(reflect(rd, n), L)), 18.) * .07 * s; return vec4(c, 1.);
}
void main() {
  vec3 fw = normalize(uAim - uEye), ri = normalize(cross(fw, vec3(0, 0, 1))), up = cross(ri, fw); vec2 px = gl_FragCoord.xy; float H = uSize.y * uDpr, pix = 1. / (F * H); vec2 m = vec2(uSize.x * uDpr, H) * .5;
  vec3 rd = normalize(fw * F + ri * (px.x - m.x) / H + up * (px.y - m.y) / H), p = uEye - rd * uEye.z / rd.z; vec2 uv = p.xy * .098 + vec2(.5, .46); vec3 c = texture(uTable, vec2(uv.x, 1. - uv.y * (1. / uTableTall))).rgb; c *= c; float g = dot(c, vec3(.3, .6, .1));
  c = mix(vec3(g), c, 1.1) * vec3(.74, .58, .48); float wet = 0.; for (int i = 0; i < 3; i++) { vec2 q = vec2(float(i) * 3.7 - 3.1, i == 1 ? 1.75 : -1.5 + float(i) * .2); float d = length(p.xy - q); wet = max(wet, smoothstep(.055, .02, abs(d - .52)) * smoothstep(.2, .7, noise(p.xy * 2. + float(i) * 4.))); } c *= 1. - .3 * wet;
  float s = shade(p, -1); vec3 n = normalize(vec3((noise(p.xy * vec2(3., 26.)) - .5) * .05, (g - .1) * .1, 1.)); c *= (.2 + .95 * s) * lamp(p); c += vec3(1., .72, .42) * pow(max(0., dot(reflect(rd, n), normalize(vec3(-.12, .62, .78)))), 60.) * (.055 + .22 * wet) * mix(.5, 1., s); // varnish
  vec4 a = vec4(0); for (int i = 0; i < 4; i++) { vec2 j = vec2(i == 0 ? -.375 : i == 1 ? .125 : i == 2 ? .375 : -.125, i == 0 ? -.125 : i == 1 ? -.375 : i == 2 ? .125 : .375); a += mats(normalize(fw * F + ri * (px.x + j.x - m.x) / H + up * (px.y + j.y - m.y) / H), pix); } a *= .25;
  c = c * (1. - a.a) + a.rgb; c = sqrt(clamp(c, 0., 1.)); o = vec4(c + (hash(px) - .5) * .014, 1.);
}\`;

/* ---------------------------------- Prints --------------------------------- */

type Paint = CanvasRenderingContext2D;
const P = 768;

function fit(g: Paint, text: string, family: string, wide: number, top: number) { g.font = \`400 100px \${family}\`; const w = g.measureText(text).width; const px = Math.min(top, (wide / w) * 100); g.font = \`400 \${px}px \${family}\`; return px; }

function print(g: Paint, step: MatStep, i: number, count: number, edge: string, family: string, back: boolean) {
  const [mat, ink] = step.colors ?? FALLBACK[i % 4]!, c = P / 2; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = back ? ink : mat; g.fillRect(0, 0, P, P); g.fillStyle = g.strokeStyle = back ? mat : ink; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  if (back) {
    g.lineWidth = 7; g.beginPath(); g.arc(c, c, c * 0.9, 0, 7); g.stroke(); const words = (step.back ?? step.title).split(' '), lines: string[] = ['']; for (const w of words) { const l = lines[lines.length - 1]!; if (l && (l + w).length > 12) lines.push(w); else lines[lines.length - 1] = l ? \`\${l} \${w}\` : w; }
    let size = Math.min(104, 470 / lines.length); g.font = \`400 \${size}px \${family}\`; const wide = Math.max(...lines.map((l) => g.measureText(l).width)); if (wide > 580) { size *= 580 / wide; g.font = \`400 \${size}px \${family}\`; } lines.forEach((l, k) => g.fillText(l, c, c + size * 0.34 + (k - (lines.length - 1) / 2) * size * 1.04)); return;
  }
  g.save(); g.translate(c, c); // every mat has its own pattern
  if (i % 4 === 0) { g.globalAlpha = 0.16; for (let k = 0; k < 18; k++) { g.rotate(Math.PI / 9); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, c * 0.78, -Math.PI / 36, Math.PI / 36); g.fill(); } }
  else if (i % 4 === 1) { g.lineWidth = 13; g.globalAlpha = 0.17; for (let k = 1; k < 9; k++) { g.beginPath(); g.arc(0, 0, k * 34, 0, 7); g.stroke(); } }
  else if (i % 4 === 2) { g.globalAlpha = 0.17; for (let y = -8; y < 9; y++) for (let x = -8; x < 9; x++) { const px = x * 44 + (y % 2) * 22, py = y * 38; if (Math.hypot(px, py) < c * 0.74) { g.beginPath(); g.arc(px, py, 11, 0, 7); g.fill(); } } }
  else { g.globalAlpha = 0.17; g.beginPath(); g.arc(0, 0, c * 0.78, 0, 7); g.clip(); g.rotate(-0.5); for (let k = -8; k < 9; k++) g.fillRect(-c, k * 48, P, 22); }
  g.restore(); g.save(); g.translate(c, c); g.lineWidth = 6; g.beginPath(); g.arc(0, 0, c * 0.78, 0, 7); g.stroke(); g.font = \`400 40px \${family}\`;
  const text = \`\${edge}  •  \${i + 1} of \${count}  •  \`, around = Math.max(1, Math.floor((2 * Math.PI * c * 0.84) / g.measureText(text).width)), line = text.repeat(around), full = g.measureText(line).width; let at = 0; for (const ch of line) { const w = g.measureText(ch).width; g.save(); g.rotate(((at + w / 2) / full) * Math.PI * 2 - 1.1); g.fillText(ch, 0, -c * 0.83); g.restore(); at += w; }
  g.rotate(-0.1); const size = fit(g, step.word, family, c * 1.38, 330); g.lineJoin = 'round'; g.lineWidth = size * 0.15; g.strokeStyle = mat; g.strokeText(step.word, 0, size * 0.35); g.fillText(step.word, 0, size * 0.35); g.restore();
}

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function createMats(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { steps: MatStep[]; edge: string; length: number; calm: boolean }) {
  if (options.calm && (stage.clientWidth < 900 || stage.clientWidth / innerHeight < 1.05)) return () => {}; // a plain list reads better there
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The table could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas);
  const places = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(program, n)); return places.get(n) ?? null; }; gl.uniform1i(u('uTable'), 0); gl.uniform1i(u('uPrint'), 1);
  const { calm } = options, steps = options.steps.slice(0, 4), n = steps.length, stop = new AbortController(), { signal } = stop, img = host.querySelector('img')!, items = Array.from(stage.querySelectorAll<HTMLElement>('.bm-steps > li')), turns = Array.from(stage.querySelectorAll<HTMLButtonElement>('.bm-turn')), g = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; g.canvas.width = g.canvas.height = P;
  const mats = steps.map((_, i) => ({ f: calm ? 1 : 0, on: calm, side: 0, flip: 0, lift: 0, over: false, x: 0, y: 0, z: 0, rest: [-0.16, 0.1, -0.07, 0.19][i]! })), buf = { c: new Float32Array(12), u: new Float32Array(12), v: new Float32Array(12), n: new Float32Array(12), e: new Float32Array(12) };
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, visible = false, dead = false, ready = false, stack = false, dist = 12, aimY = 0, top = -1, dirty = true; const TILT = 0.5;

  const prints = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, prints); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.floor(Math.log2(P)) + 1, gl.RGBA8, P, P, 8); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, gl.CLAMP_TO_EDGE);
  const press = () => {
    const family = getComputedStyle(stage.querySelector('h2')!).fontFamily; gl.activeTexture(gl.TEXTURE1);
    steps.forEach((s, i) => { for (const back of [false, true]) { print(g, s, i, n, options.edge, family, back); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i + (back ? 4 : 0), P, P, 1, gl.RGBA, gl.UNSIGNED_BYTE, g.canvas); } const d = g; d.setTransform(1, 0, 0, 1, 0, 0); d.fillStyle = '#d9c4a0'; d.fillRect(0, 0, 1, 1); const [r, gr, b] = d.getImageData(0, 0, 1, 1).data; buf.e.set([r! / 255, gr! / 255, b! / 255], i * 3); });
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY); dirty = true; run();
  };
  const upload = () => {
    if (ready || !img.complete || !img.naturalWidth || img.dataset.failed) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { img.dataset.failed = ''; return; }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.MIRRORED_REPEAT); ready = true;
  };
  const spot = (i: number) => stack ? [[-0.16, 0.12], [0.18, -0.06], [-0.1, -0.14], [0.05, 0.05]][i]! : [(i - (n - 1) / 2) * 2.42, [0.14, -0.1, 0.1, -0.06][i]!];
  const size = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); stack = W < 900 || W / H < 1.05; root.dataset.table = stack ? 'stack' : 'row';
    const unit = stack ? Math.min(W * 0.4, H * 0.188) : Math.min(W / (n * 2.42 + 0.3), H * 0.215); dist = (2 * H) / unit; aimY = stack ? -0.32 : -0.12; if (!calm) root.style.height = \`\${Math.round(H * (1 + n * 0.55 * options.length))}px\`; dirty = true;
    const at = project; turns.forEach((b, i) => { const [x, y] = spot(i) as [number, number], [px, py] = at(x, y, 0.05); b.style.left = \`\${px}px\`; b.style.top = \`\${py}px\`; b.style.width = \`\${unit * 1.96}px\`; b.style.height = \`\${unit * 1.96 * Math.cos(TILT)}px\`; }); run();
  };
  const eye = () => [0, aimY - Math.sin(TILT) * dist, Math.cos(TILT) * dist] as const;
  const project = (x: number, y: number, z: number): [number, number] => { const e = eye(), dy = y - e[1], dz = z - e[2], fw = dy * Math.sin(TILT) - dz * Math.cos(TILT), up = dy * Math.cos(TILT) + dz * Math.sin(TILT); return [W / 2 + (2 * H * x) / fw, H / 2 - (2 * H * up) / fw]; };

  const pose = (i: number) => {
    const m = mats[i]!, [sx, sy] = spot(i) as [number, number], lay = 0.05 + (stack ? i * 0.095 : 0), fx = sx * 0.35 + (i % 2 ? -2.4 : 2.4), fy = -dist * 0.62, len = Math.hypot(sx - fx, sy - fy), tx = sx - ((sx - fx) / len) * 0.8, ty = sy - ((sy - fy) / len) * 0.8, a = clamp(m.f / 0.5), b = clamp((m.f - 0.5) / 0.5), slide = 1 - (1 - b) ** 3;
    const wob = a < 1 ? 0.34 : 0.26 * (1 - b) ** 2, turn = a < 1 ? m.f * 14 : 7 + 26 * (1 - (1 - b) ** 1.6), x = (a < 1 ? fx + (tx - fx) * a : tx + (sx - tx) * slide), y = (a < 1 ? fy + (ty - fy) * a : ty + (sy - ty) * slide), hop = Math.sin(m.flip * Math.PI);
    m.x = x; m.y = y; m.z = lay + (a < 1 ? (1 - a) * 3.4 + a * (1 - a) * 3 + Math.sin(wob) * a : Math.sin(wob) + Math.abs(Math.sin(b * Math.PI * 2)) * (1 - b) ** 2 * 0.24) + hop * 1.25 + m.lift * 0.16;
    let nx = Math.cos(turn) * Math.sin(wob), ny = Math.sin(turn) * Math.sin(wob) - m.lift * 0.16; const q = Math.hypot(nx, ny, 1); nx /= q; ny /= q; const nz = 1 / q, spin = m.rest + (1 - (a * 0.62 + 0.38 * slide)) * (i % 2 ? 9 : -9);
    let ux = nz, uz = -nx; const k = Math.hypot(ux, uz); ux /= k; uz /= k; const vx = ny * uz, vy = nz * ux - nx * uz, vz = -ny * ux, c = Math.cos(spin), s = Math.sin(spin), U = [ux * c + vx * s, vy * s, uz * c + vz * s], V = [vx * c - ux * s, vy * c, vz * c - uz * s], N = [nx, ny, nz], e = m.flip * m.flip * (3 - 2 * m.flip) * Math.PI, ce = Math.cos(e), se = Math.sin(e);
    buf.c.set(m.f <= 0.001 ? [0, 0, 99] : [m.x, m.y, m.z], i * 3); buf.u.set(U, i * 3); buf.v.set(V.map((w, j) => w * ce + N[j]! * se), i * 3); buf.n.set(N.map((w, j) => w * ce - V[j]! * se), i * 3);
  };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; upload(); if (!ready) { if (!img.dataset.failed) run(); return; } if (root.dataset.begun === undefined) root.dataset.begun = '';
    const r = root.getBoundingClientRect(), p = calm ? 1 : clamp(-r.top / Math.max(1, r.height - H)); let moving = false, last = -1;
    mats.forEach((m, i) => {
      if (!calm) m.on = r.top < H * 0.35 && p >= (i / n) * 0.92 - 0.001 && (!i || mats[i - 1]!.f > 0.3); if (m.on) last = i; if (!m.on) m.side = 0; const f = clamp(m.f + (m.on ? dt / 1.35 : -dt / 0.5)), flip = clamp(m.flip + Math.sign(m.side - m.flip) * (calm ? 1 : dt / 0.62), Math.min(m.flip, m.side), Math.max(m.flip, m.side)), lift = m.lift + ((m.over && m.f === 1 ? 1 : 0) - m.lift) * (1 - Math.exp(-dt * 11));
      if (f !== m.f || flip !== m.flip || Math.abs(lift - m.lift) > 0.0006) moving = true; m.f = f; m.flip = flip; m.lift = lift; const down = String(f > 0.42 && m.on); if (items[i] && items[i]!.dataset.on !== down) items[i]!.dataset.on = down;
    });
    if (last !== top) { top = last; items.forEach((q, i) => { q.dataset.top = String(i === top); }); }
    if (moving || dirty) {
      dirty = false; for (let i = 0; i < 4; i++) if (i < n) pose(i); else buf.c.set([0, 0, 99], i * 3); const e = eye();
      gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTableTall'), img.naturalHeight / img.naturalWidth); gl.uniform3f(u('uEye'), ...e); gl.uniform3f(u('uAim'), 0, aimY, 0); gl.uniform3f(u('uLamp'), 0, stack ? 0.2 : 0.1, stack ? 0.09 : 0.024); gl.uniform3fv(u('uC[0]'), buf.c); gl.uniform3fv(u('uU[0]'), buf.u); gl.uniform3fv(u('uV[0]'), buf.v); gl.uniform3fv(u('uN[0]'), buf.n); gl.uniform3fv(u('uEdge[0]'), buf.e); gl.drawArrays(gl.TRIANGLES, 0, 3); run();
    }
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : '';
  turns.forEach((b, i) => {
    const m = mats[i]; if (!m) return; b.addEventListener('click', () => { if (m.f < 1) return; m.side = m.side ? 0 : 1; b.setAttribute('aria-pressed', String(!!m.side)); run(); }, { signal });
    for (const [name, on] of [['pointerenter', true], ['pointerleave', false], ['focus', true], ['blur', false]] as const) b.addEventListener(name, (e) => { if ('pointerType' in e && (e as PointerEvent).pointerType !== 'mouse') return; m.over = on; run(); }, { signal });
  });
  addEventListener('scroll', run, { signal, passive: true }); img.addEventListener('load', run, { signal }); document.fonts.addEventListener('loadingdone', press, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; dirty = true; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) { dirty = true; run(); } else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { img.loading = 'eager'; soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); press(); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); for (const k of ['live', 'begun', 'table']) delete root.dataset[k]; items.forEach((q) => { delete q.dataset.on; delete q.dataset.top; }); };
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

export function BeerMats({ title = 'How quiz night works', action = { label: 'Save us a table', href: '#book' }, steps = STEPS, edge = 'The Crooked Pint', table = TABLE, length = 1, className, style }: BeerMatsProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const list = steps.slice(0, 4), key = JSON.stringify([list.map((s) => [s.word, s.title, s.back, s.colors]), edge, table]);
  useEffect(() => {
    if (!list.length || !root.current || !stage.current || !host.current) return;
    return createMats(root.current, stage.current, host.current, { steps: list, edge, length: clamp(length, 0.5, 4), calm });
    // \`key\` stands for the prints and the table
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);

  return (
    <section ref={root} className={['bm', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="bm-stage">
        <div ref={host} className="bm-view" aria-hidden="true"><img src={table} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
        <h2>{title}</h2>
        <ol className="bm-steps" style={{ '--_n': list.length } as CSSProperties}>{list.map((s, i) => <li key={s.title}>
          <span className="bm-flat" aria-hidden="true" style={{ background: (s.colors ?? FALLBACK[i]!)[0], color: (s.colors ?? FALLBACK[i]!)[1] }}>{s.word}</span>
          <div><h3>{s.title}</h3>{s.text && <p>{s.text}</p>}</div>
          {s.back && <button type="button" className="bm-turn" aria-pressed="false" aria-label={\`Turn over mat \${i + 1}. The back says: \${s.back}\`} />}
        </li>)}</ol>
        {action && <a href={action.href}>{action.label}</a>}
      </div>
    </section>
  );
}

export default BeerMats;
`;export{e as default};