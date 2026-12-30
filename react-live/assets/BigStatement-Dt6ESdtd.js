var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import './BigStatement.css';

/* ---------------------------------- Props --------------------------------- */

export interface Cloth {
  /** A flat photo of a fabric. */
  src: string;
  /** Enlarges the weave. 1 fits the photo to about the height of the screen. */
  scale?: number;
}

export interface BigStatementProps {
  /** The statement, line by line. Short lines work best. */
  lines?: string[];
  /** The fabrics the words are cut from. Every word takes the next one. */
  cloths?: Cloth[];
  /** The fabric underneath. */
  ground?: Cloth;
  /** Colour of the thread. */
  thread?: string;
  text?: ReactNode;
  action?: { label: string; href: string } | null;
  /** Colour of the sentence and the link. */
  ink?: string;
  /** Screens of scrolling for the whole seam. */
  length?: number;
  /** Heading level. */
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=1200&q=80&auto=format&fit=max\`;
const GROUND: Cloth = { src: photo('1770795945883-96c07ae379dc'), scale: 1.1 };
const CLOTHS: Cloth[] = [{ src: photo('1696673022696-f6d89dc9f96b'), scale: 0.62 }, { src: photo('1619459074324-33d5f591c53e'), scale: 0.7 }, { src: photo('1686806372706-07a5f061ba00'), scale: 0.8 }, { src: photo('1619459075136-2b53c6153d4f'), scale: 0.7 }, { src: photo('1705837861201-dd000d929a31'), scale: 0.8 }];
const LINES = ['Wear it out.', 'Bring it in.', 'Take it home.', 'Again.'];

/* --------------------------------- Shaders --------------------------------- */

const HEAD = '#version 300 es\\nprecision highp float;\\nuniform vec2 uSize; uniform float uTime, uDpr, uUnit;';
const NOISE = \`
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float folds(vec2 p) { return noise(p * 1.5 + vec2(uTime * .07, uTime * .025)) + .45 * noise(p * vec2(4.2, 2.4) - vec2(uTime * .06, 0.)); }\`;

const GROUND_VS = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const GROUND_FS = \`\${HEAD}
uniform sampler2D uCloth; uniform float uWeave, uSlide; uniform vec2 uLook; out vec4 o; \${NOISE}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, q = p / uSize.y, e = vec2(.012, 0.); float h = folds(q); vec2 n = vec2(folds(q + e.xy) - h, folds(q + e.yx) - h) / e.x;
  vec3 c = texture(uCloth, (q + n * .006 + vec2(0., uSlide)) / uWeave).rgb; c *= 1.1 + dot(n, vec2(-.16, -.22)) * .9; // slow folds under a low lamp
  c *= .62 + .75 * exp(-dot(q - uLook, q - uLook) * 1.1); o = vec4(c + (hash(gl_FragCoord.xy) - .5) * .02, 1.);
}\`;

/** One letter: a patch of cloth that can lift, flap and lie down. */
const LETTER_VS = \`\${HEAD}
uniform vec4 uRect, uPose; uniform float uShade; out vec2 v; out float vLift; // pose: lift, flap, turn, phase
void main() {
  int c = gl_VertexID / 6, k = gl_VertexID % 6; vec2 g = (vec2(c % 8, c / 8) + vec2(k == 1 || k == 2 || k == 4, k == 2 || k == 4 || k == 5)) / 8.; v = g;
  vec2 m = g - .5, p = m * uRect.zw; float s = sin(uPose.z), co = cos(uPose.z); p = vec2(co * p.x - s * p.y, s * p.x + co * p.y);
  float wave = uPose.y * (.5 + .5 * sin(uTime * 3.4 + uPose.w + g.x * 3.2 + g.y * 2.1)) * smoothstep(-.5, .6, dot(m, vec2(cos(uPose.w), sin(uPose.w)))); // a loose side catches the air
  vLift = uPose.x + wave; p += uRect.xy + uRect.zw * .5; p += uShade > .5 ? vec2(.55, .8) * vLift : (p - uSize * .5) * vLift * .0011 - vec2(.1, .28) * vLift;
  gl_Position = vec4(p.x / uSize.x * 2. - 1., 1. - p.y / uSize.y * 2., 0., 1.);
}\`;
const LETTER_FS = \`\${HEAD}
uniform sampler2D uShape, uCloth; uniform float uShade, uWeave, uSewn, uSpread, uGap; uniform vec4 uRect, uPose; uniform vec3 uThread; in vec2 v; in float vLift; out vec4 o; \${NOISE}
float dist(vec2 u) { return (texture(uShape, u).r - .5) * uSpread; }
void main() {
  vec2 px = v * uRect.zw; float d = dist(v);
  if (uShade > .5) { float soft = 3. + vLift * .55; o = vec4(0., 0., .02, smoothstep(-soft, soft, d) * mix(.72, .34, clamp(vLift / 70., 0., 1.))); return; }
  float fray = (noise(px * .55 + uPose.w * 9.) - .5) * 2.6 + (noise(px * vec2(1.7, .3)) - .5) * 1.5, edge = d + fray * uUnit, a = smoothstep(-.6, .6, edge); if (a < .01) discard;
  vec2 e = 1.6 / uRect.zw, n = vec2(dist(v + vec2(e.x, 0.)) - dist(v - vec2(e.x, 0.)), dist(v + vec2(0., e.y)) - dist(v - vec2(0., e.y))); n = normalize(n + 1e-5);
  float r = uPose.w * .22 - .5; vec2 w = mat2(cos(r), sin(r), -sin(r), cos(r)) * (px + uPose.w * 97.) / uSize.y / uWeave; vec3 c = texture(uCloth, w).rgb;
  float bevel = smoothstep(7. * uUnit, 0., edge), lit = dot(n, normalize(vec2(.5, .85))); c *= 1. + bevel * lit * .42; c = mix(c, c * 1.25 + .06, smoothstep(1.8 * uUnit, 0., edge) * .7);
  c *= 1. + clamp(vec2(dFdx(vLift), -dFdy(vLift)).x * -.9 + dFdy(vLift) * .7, -.45, .45); c *= .97 + .1 * folds(gl_FragCoord.xy / uDpr / uSize.y + 4.);
  // Small stitches run around the edge once the needle has been here
  vec2 ring = texture(uShape, v).gb * 2. - 1., m = v - .5; float turn = fract(atan(m.y, m.x) / 6.2832 + .5), done = step(turn, uSewn * 1.02) * step(.001, uSewn), off = acos(clamp((ring / max(length(ring), .001)).x, -1., 1.)) / 6.2832 * uGap;
  float bar = smoothstep(1.7, .9, off / uUnit) * smoothstep(1.4, 2.4, edge / uUnit) * smoothstep(10.5, 9.2, edge / uUnit), under = smoothstep(3.4, 1.2, off / uUnit) * smoothstep(1., 3., edge / uUnit) * smoothstep(12.5, 9.5, edge / uUnit);
  c *= 1. - under * done * .4; c = mix(c, uThread * (1.12 - off / uUnit * .3), bar * done); o = vec4(c, a);
}\`;

/** The long seam: thick twisted thread, over the cloth and under it in turn. */
const SEAM_VS = \`\${HEAD}
layout(location = 0) in vec4 a; uniform vec2 uShift; out vec2 v;
void main() { v = a.zw; vec2 p = a.xy + uShift; gl_Position = vec4(p.x / uSize.x * 2. - 1., 1. - p.y / uSize.y * 2., 0., 1.); }\`;
const SEAM_FS = \`\${HEAD}
uniform float uSewnTo, uWide, uShade; uniform vec3 uThread; in vec2 v; out vec4 o; \${NOISE}
void main() {
  float s = v.x, y = v.y * uWide, step_ = 44. * uUnit, long_ = 29. * uUnit, k = floor(s / step_), x = s - k * step_ - step_ * .5, thick = 4.1 * uUnit, begin = k * step_;
  if (s > uSewnTo) discard; float grow = clamp((uSewnTo - begin) / step_, 0., 1.), half_ = long_ * .5 * smoothstep(0., .8, grow);
  float bulge = sqrt(max(0., 1. - pow(x / (half_ + .01), 2.))), d = length(vec2(max(abs(x) - half_ + thick, 0.), y));
  if (uShade > .5) { float hole = smoothstep(4.2, 1.5, length(vec2(abs(x) - half_, y)) / uUnit); o = vec4(0., 0., .02, max(smoothstep(thick * 2.1, thick * .4, d) * .6, hole * .8)); return; }
  float r = thick * (.62 + .38 * bulge), a = smoothstep(r + .5, r - .5, d), z = sqrt(max(0., 1. - pow(y / r, 2.))), ply = .5 + .5 * sin((x + y * 1.5) / uUnit * 1.15);
  vec3 c = uThread * (.5 + .55 * z) * (.74 + .4 * ply); c += vec3(1.) * pow(z, 6.) * ply * .24 * bulge; c *= .55 + .45 * bulge; o = vec4(c, a);
}\`;
const NEEDLE_FS = \`\${HEAD}
uniform vec4 uNeedle; uniform vec3 uThread; uniform float uUp; out vec4 o;
float needle(vec2 p, float l, float w) { float t = clamp(p.x / l, 0., 1.); return abs(p.y) - w * mix(1., .12, pow(t, 1.6)) + max(0., max(-p.x, p.x - l)); }
void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr - uNeedle.xy; vec2 q = vec2(dot(p, uNeedle.zw), dot(p, vec2(-uNeedle.w, uNeedle.z))), sh = q - vec2(dot(vec2(6., 9.) * uUp, uNeedle.zw), dot(vec2(6., 9.) * uUp, vec2(-uNeedle.w, uNeedle.z))) * uUnit;
  float l = 118. * uUnit, w = 4.6 * uUnit, d = needle(q, l, w), a = smoothstep(.6, -.6, d), eye = length(max(abs(q - vec2(13., 0.) * uUnit) - vec2(6., 0.) * uUnit, 0.)) - 1.5 * uUnit, shade = smoothstep(5., -5., needle(sh, l, w)) * .5;
  float under = smoothstep(1., -1., (q.x - l * mix(.42, 1.2, uUp)) ); // the tip goes into the cloth
  float g = clamp(q.y / w, -1., 1.); vec3 c = mix(vec3(.38, .42, .48), vec3(1.), smoothstep(-.1, -.5, g) * smoothstep(-1., -.55, g)) * (1. - .45 * smoothstep(.1, 1., g)) + .1; c = mix(c, uThread * .8, smoothstep(.6, -.6, eye));
  a *= under; shade *= (1. - a) * under; o = vec4(c * a, a + shade * (1. - a));
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
function rgb(colour: string): [number, number, number] {
  const x = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); if (!x) return [0, 0, 0];
  x.fillStyle = colour; x.fillRect(0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255];
}

/** Distance to the nearest set pixel, exact, in two passes (Felzenszwalb and Huttenlocher), and which pixel that is. */
function distances(on: (i: number) => boolean, w: number, h: number) {
  const f = new Float64Array(w * h), n = Math.max(w, h), g = new Float64Array(n), at = new Int32Array(n), z = new Float64Array(n + 1), out = new Float64Array(n), from = Int32Array.from(f, (_, i) => i), whose = new Int32Array(n);
  for (let i = 0; i < f.length; i++) f[i] = on(i) ? 0 : 1e12;
  const pass = (start: number, step: number, m: number) => {
    for (let q = 0; q < m; q++) g[q] = f[start + q * step]!;
    let k = 0; at[0] = 0; z[0] = -1e20; z[1] = 1e20;
    for (let q = 1; q < m; q++) { let s = 0; do { const r = at[k]!; s = (g[q]! + q * q - g[r]! - r * r) / (2 * q - 2 * r); } while (s <= z[k]! && --k > -1); k++; at[k] = q; z[k] = s; z[k + 1] = 1e20; }
    k = 0; for (let q = 0; q < m; q++) { while (z[k + 1]! < q) k++; const r = at[k]!; out[q] = (q - r) * (q - r) + g[r]!; whose[q] = from[start + r * step]!; }
    for (let q = 0; q < m; q++) { f[start + q * step] = out[q]!; from[start + q * step] = whose[q]!; }
  };
  for (let x = 0; x < w; x++) pass(x, w, h); for (let y = 0; y < h; y++) pass(y * w, 1, w);
  return { f, from };
}

/** Walks along the outline and gives every edge pixel a place in the row of stitches, as an angle. */
function outline(inside: (i: number) => boolean, w: number, h: number, gap: number) {
  const edge = new Set<number>(), angle = new Float32Array(w * h), steps = [1, w, -1, -w, w + 1, w - 1, -w + 1, -w - 1];
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (inside(i) && !(inside(i - 1) && inside(i + 1) && inside(i - w) && inside(i + w))) edge.add(i); }
  const left = new Set(edge);
  for (const first of edge) { if (!left.delete(first)) continue; const path = [first], far = [0]; let at = first, long = 0;
    for (;;) { const k = steps.findIndex((d) => left.has(at + d)); if (k < 0) break; at += steps[k]!; long += k < 4 ? 1 : 1.414; left.delete(at); path.push(at); far.push(long); }
    const turns = Math.max(1, Math.round(long / gap)); path.forEach((i, n) => { angle[i] = (far[n]! / Math.max(1, long)) * turns * Math.PI * 2; }); }
  return { edge, angle };
}

const EM = 150, PAD = 26, GAP = 7.5; // size of the letter pictures
interface Shape { tex: WebGLTexture; w: number; h: number }
interface Letter { shape: Shape; cloth: number; row: number; x: number; y: number; w: number; h: number; s: number; seed: number; sewn: number }

interface Options { lines: string[]; ground: Cloth; cloths: Cloth[]; thread: string }

function createStatement(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: Options) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' }); if (!gl) return null;
  const build = (vs: string, fs: string) => {
    const program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
    gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The cloth could not be drawn'); return null; }
    const at = new Map<string, WebGLUniformLocation | null>(); return { program, u: (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(program, n)); return at.get(n) ?? null; } };
  };
  const base = build(GROUND_VS, GROUND_FS), patch = build(LETTER_VS, LETTER_FS), seam = build(SEAM_VS, SEAM_FS), steel = build(GROUND_VS, NEEDLE_FS); if (!base || !patch || !seam || !steel) return null;
  const stop = new AbortController(), { signal } = stop, thread = rgb(options.thread), head = stage.querySelector<HTMLElement>('.bs-words')!, foot = stage.querySelector<HTMLElement>('.bs-foot');
  const shapes = new Map<string, Shape>(), seamBuffer = gl.createBuffer(), strip = gl.createVertexArray(), none = gl.createVertexArray();
  let W = 1, H = 1, dpr = 1, unit = 1, frame = 0, before = 0, time = 0, born = -1, p = 0, rush = 0, visible = true, dead = false, letters: Letter[] = [], curve: [number, number, number][] = [], count = 0, face = '';
  const look = { x: 0.8, y: 0.45, tx: 0.8, ty: 0.45, free: true };
  gl.bindVertexArray(strip); gl.bindBuffer(gl.ARRAY_BUFFER, seamBuffer); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);

  /* Fabrics */
  const fabrics = [options.ground, ...options.cloths].map((c) => {
    const f = { tex: null as WebGLTexture | null, scale: c.scale ?? 1, tries: 0 }, img = new Image(); img.crossOrigin = 'anonymous'; img.decoding = 'async';
    img.onload = () => { if (dead) return; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); f.tex = t; run(); };
    img.onerror = () => { if (!dead && f.tries++ < 3) setTimeout(() => { img.src = ''; img.src = c.src; }, 700 * f.tries); }; img.src = c.src; return f;
  });

  /* Letters */
  const pencil = document.createElement('canvas'), pen = pencil.getContext('2d', { willReadFrequently: true })!;
  const cut = (letter: string): Shape => {
    const old = shapes.get(letter); if (old) return old;
    pen.font = face; const w = Math.ceil(pen.measureText(letter).width) + PAD * 2, h = Math.ceil(EM * 1.16) + PAD * 2; pencil.width = w; pencil.height = h; pen.font = face; pen.fillStyle = '#fff'; pen.textBaseline = 'alphabetic'; pen.fillText(letter, PAD, PAD + EM * 0.88);
    const a = pen.getImageData(0, 0, w, h).data, out = distances((i) => a[i * 4 + 3]! > 127, w, h).f, into = distances((i) => a[i * 4 + 3]! <= 127, w, h).f, solid = (i: number) => a[i * 4 + 3]! > 127, { edge, angle } = outline(solid, w, h, GAP), near = distances((i) => edge.has(i), w, h).from, d = new Uint8Array(w * h * 4);
    for (let i = 0; i < w * h; i++) { const t = angle[near[i]!]!; d.set([Math.round(clamp(0.5 + (Math.sqrt(into[i]!) - Math.sqrt(out[i]!)) / (PAD * 2)) * 255), Math.round(127.5 + 127 * Math.cos(t)), Math.round(127.5 + 127 * Math.sin(t)), 255], i * 4); }
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, d);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    const s = { tex, w, h }; shapes.set(letter, s); return s;
  };

  /** Lines fill the width. On a tall screen every line is broken in two. */
  const lay = () => {
    const css = getComputedStyle(head), next = \`\${css.fontWeight} \${EM}px \${css.fontFamily}\`; if (next !== face) { shapes.forEach((s) => gl.deleteTexture(s.tex)); shapes.clear(); face = next; }
    pen.font = face; const wide = (t: string) => pen.measureText(t).width, tall = W / H < 0.8;
    const list = !tall ? options.lines : options.lines.flatMap((l) => { const w = l.split(' '); if (w.length < 2) return [l]; let best = 1, low = Infinity; for (let i = 1; i < w.length; i++) { const m = Math.max(wide(w.slice(0, i).join(' ')), wide(w.slice(i).join(' '))); if (m < low) { low = m; best = i; } } return [w.slice(0, best).join(' '), w.slice(best).join(' ')]; });
    const side = Math.max(16, W * 0.035), room = W - side * 2, top = Math.max(26, H * 0.05), low = foot ? foot.offsetHeight + Math.max(20, H * 0.03) : H * 0.04, free = H - top - low, cap = 0.745;
    const gapOf = (z: number) => z * 0.115, big = Math.min(free * 0.36, room), sizes = list.map((l) => Math.min((room / wide(l)) * EM, big)); let sum = sizes.reduce((s, z) => s + z * cap + gapOf(z), 0); const shrink = Math.min(1, free / sum); sum *= shrink;
    unit = clamp(Math.min(W, H * 1.4) / 1150, 0.55, 1.6); letters = []; let y = top + Math.max(0, (free - sum) / 2), cloth = 0; const mids: [number, number, number][] = [];
    list.forEach((line, row) => {
      const z = sizes[row]! * shrink, k = z / EM, w = wide(line) * k, x0 = row % 2 ? W - side - w : side, line0 = y + z * cap; let word = cloth;
      [...line].forEach((l, i) => { if (l === ' ') { word = ++cloth; return; } const s = cut(l), before_ = wide(line.slice(0, i + 1)) - wide(l); letters.push({ shape: s, cloth: word % options.cloths.length, row, x: x0 + (before_ - PAD) * k, y: line0 - (PAD + EM * 0.88) * k, w: s.w * k, h: s.h * k, s: 0, seed: ((row * 7 + i) * 2.399) % 6.283, sewn: 0 }); });
      cloth++; mids.push([x0, x0 + w, line0 - z * cap * 0.47]); y += z * cap + gapOf(z);
    });
    // The seam: along every line, and round to the next one outside the letters
    const knots: [number, number][] = [[-W * 0.06, mids[0]![2] - 30 * unit]];
    mids.forEach(([a, b, m], i) => { const right = i % 2 === 0, from = right ? a : b, to = right ? b : a, z = 9 * unit; for (let j = 0; j <= 5; j++) knots.push([mix(from, to, j / 5), m + Math.sin(j * 1.9 + i * 2) * z]); if (i < mids.length - 1) { const n = mids[i + 1]!, edge = right ? Math.max(b, n[1]) : Math.min(a, n[0]); knots.push([edge + (right ? 1 : -1) * 13 * unit, (m + n[2]) / 2]); } });
    const last = mids[mids.length - 1]!, way = mids.length % 2 ? 1 : -1, lx = way > 0 ? last[1] : last[0]; knots.push([lx + way * 60 * unit, last[2] - 14 * unit], [lx + way * 150 * unit, last[2] + 6 * unit]);
    curve = []; let far = 0;
    for (let i = 0; i < knots.length - 1; i++) { const [a, b, c, d] = [knots[Math.max(0, i - 1)]!, knots[i]!, knots[i + 1]!, knots[Math.min(knots.length - 1, i + 2)]!], n = Math.max(6, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 7));
      for (let j = 0; j < n; j++) { const t = j / n, f = (q: 0 | 1) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t), x = f(0), yy = f(1), l = curve[curve.length - 1]; if (l) far += Math.hypot(x - l[0], yy - l[1]); curve.push([x, yy, far]); } }
    letters.forEach((l) => { const cx = l.x + l.w / 2, cy = l.y + l.h * 0.5; let near = Infinity; for (const [x, yy, s] of curve) { const d = Math.hypot(x - cx, (yy - cy) * 2.5); if (d < near) { near = d; l.s = s; } } });
    const half = 9 * unit, v = new Float32Array(curve.length * 8);
    curve.forEach(([x, yy, l], i) => { const a = curve[Math.max(0, i - 1)]!, b = curve[Math.min(curve.length - 1, i + 1)]!, dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1; v.set([x - (dy / m) * half, yy + (dx / m) * half, l, 1, x + (dy / m) * half, yy - (dx / m) * half, l, -1], i * 8); });
    count = curve.length * 2; gl.bindBuffer(gl.ARRAY_BUFFER, seamBuffer); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
  };

  const paint = (dt: number) => {
    const age = time - born, total = curve[curve.length - 1]![2], sew = total * clamp((p - 0.04) / 0.88), i0 = curve.findIndex((c) => c[2] >= sew), at = Math.max(1, i0 < 0 ? curve.length - 1 : i0), tip = curve[at]!, back = curve[Math.max(0, at - 6)]!, m = Math.hypot(tip[0] - back[0], tip[1] - back[1]) || 1;
    const use = (q: NonNullable<ReturnType<typeof build>>) => { gl.useProgram(q.program); gl.uniform2f(q.u('uSize'), W, H); gl.uniform1f(q.u('uTime'), time % 900); gl.uniform1f(q.u('uDpr'), dpr); gl.uniform1f(q.u('uUnit'), unit); return q.u; };
    gl.viewport(0, 0, canvas.width, canvas.height); gl.disable(gl.BLEND); gl.bindVertexArray(none); gl.activeTexture(gl.TEXTURE0);
    let u = use(base); gl.bindTexture(gl.TEXTURE_2D, fabrics[0]!.tex); gl.uniform1f(u('uWeave'), fabrics[0]!.scale); gl.uniform1f(u('uSlide'), p * 0.12); gl.uniform2f(u('uLook'), look.x, look.y); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE);
    // Every line comes in from its own side, always against the one above
    const poses = letters.map((l, i) => {
      const way = l.row % 2 ? 1 : -1, first = letters.reduce((s, q) => (q.row === l.row ? Math.min(s, q.s) : s), Infinity) / total, ready = smooth(first - 0.3, first - 0.015, clamp((p - 0.04) / 0.88)), land = clamp((age - 0.15 - l.row * 0.16 - (i % 9) * 0.05) / 1.1), fall = 1 - (1 - (1 - land) ** 3);
      const target = sew > l.s ? 1 : 0; l.sewn = clamp(l.sewn + Math.sign(target - l.sewn) * dt / (target ? 0.75 : 0.35)); const loose = 1 - smooth(0, 0.4, l.sewn), gust = 0.5 + 0.5 * Math.sin(time * 0.9 - l.x / W * 3 + l.row), tilt = Math.sin(l.seed * 3.1);
      const x = l.x + way * (1 - ready) * (W * (l.row ? 0.16 + 0.1 * (l.row % 3) : 0.03)) + way * loose * Math.sin(time * 0.6 + l.row) * 9 * unit + fall * way * W * 0.35 + tilt * loose * 3 * unit, y = l.y + Math.cos(l.seed * 5) * loose * 5 * unit;
      const lift = (3 + loose * (7 + 8 * gust) + fall * 170 + Math.min(1, Math.abs(rush)) * loose * 22) * unit, flap = loose * (13 + 20 * gust + Math.min(1, Math.abs(rush)) * 24) * unit;
      return { l, x, y, lift, flap, turn: (tilt * 0.055 + Math.sin(time * 1.1 + l.seed) * 0.016 + clamp(rush, -1, 1) * way * 0.05) * loose + fall * tilt * 0.9 };
    });
    u = use(patch); gl.uniform1i(u('uCloth'), 1); gl.uniform3f(u('uThread'), ...thread);
    for (const shade of [1, 0]) { gl.uniform1f(u('uShade'), shade); for (const { l, x, y, lift, flap, turn } of poses) { if (x > W * 1.1 || x + l.w < -W * 0.1) continue; const f = fabrics[l.cloth + 1]!; if (!f.tex) continue; gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, f.tex); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, l.shape.tex); gl.uniform1f(u('uWeave'), f.scale); gl.uniform1f(u('uSpread'), (PAD * 2 * l.w) / l.shape.w); gl.uniform1f(u('uGap'), (GAP * l.w) / l.shape.w); gl.uniform1f(u('uSewn'), l.sewn); gl.uniform4f(u('uRect'), x, y, l.w, l.h); gl.uniform4f(u('uPose'), lift, flap, turn, l.seed); gl.drawArrays(gl.TRIANGLES, 0, 384); } }
    u = use(seam); gl.bindVertexArray(strip); gl.uniform1f(u('uSewnTo'), sew); gl.uniform1f(u('uWide'), 9 * unit); gl.uniform3f(u('uThread'), ...thread);
    for (const shade of [1, 0]) { gl.uniform1f(u('uShade'), shade); gl.uniform2f(u('uShift'), shade * 1.5 * unit, shade * 3 * unit); gl.drawArrays(gl.TRIANGLE_STRIP, 0, count); }
    const beat = (sew / (44 * unit)) % 1, up = p > 0.93 ? 1 : 0.5 + 0.5 * Math.cos(beat * 6.283), leave = smooth(0.92, 1, p) * W * 0.4, dx = (tip[0] - back[0]) / m, dy = (tip[1] - back[1]) / m, wag = Math.sin(time * 1.7) * 0.05 * (1 - Math.min(1, Math.abs(rush) * 4));
    u = use(steel); gl.bindVertexArray(none); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform4f(u('uNeedle'), tip[0] + dx * leave, tip[1] + dy * leave, dx * Math.cos(wag) - dy * Math.sin(wag), dy * Math.cos(wag) + dx * Math.sin(wag)); gl.uniform3f(u('uThread'), ...thread); gl.uniform1f(u('uUp'), up); if (clamp(age - 1) > 0) gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.05); before = now; frame = 0; time += dt;
    if (!letters.length || !fabrics.every((f) => f.tex)) return; // asked again when a fabric arrives
    const r = root.getBoundingClientRect(), to = clamp(-r.top / Math.max(1, r.height - H)), old = p;
    if (born < 0 && r.top < H * 0.75) { born = time; root.dataset.begun = ''; }
    p += (to - p) * (1 - Math.exp(-dt * 6)); if (Math.abs(to - p) < 0.0002) p = to; rush += (((p - old) / Math.max(dt, 0.004)) * 3.5 - rush) * (1 - Math.exp(-dt * 8));
    if (look.free) { look.tx = 0.5 * (W / H) + Math.sin(time * 0.35) * 0.35 * (W / H); look.ty = 0.45 + Math.cos(time * 0.27) * 0.2; } const k = 1 - Math.exp(-dt * 2.5); look.x += (look.tx - look.x) * k; look.y += (look.ty - look.y) * k;
    if (born >= 0) paint(dt); run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); lay(); run(); };

  host.append(canvas); root.dataset.live = '';
  stage.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = stage.getBoundingClientRect(); look.free = false; look.tx = (e.clientX - r.left) / H; look.ty = (e.clientY - r.top) / H; }, { signal, passive: true });
  stage.addEventListener('pointerleave', () => { look.free = true; }, { signal });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  canvas.addEventListener('webglcontextlost', () => { dead = true; cancelAnimationFrame(frame); canvas.remove(); delete root.dataset.live; }, { signal });
  document.fonts?.addEventListener('loadingdone', () => { shapes.forEach((s) => gl.deleteTexture(s.tex)); shapes.clear(); lay(); run(); }, { signal }); // a typeface that arrives late
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage);

  return () => { dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); gl.getExtension('WEBGL_lose_context')?.loseContext(); canvas.remove(); delete root.dataset.live; delete root.dataset.begun; };
}

/* -------------------------------- Component -------------------------------- */

export function BigStatement({
  lines = LINES, cloths = CLOTHS, ground = GROUND, thread = '#5ccbff', text = 'We mend jeans, coats and anything else you refuse to give up on. Most repairs take four days.',
  action = { label: 'Send us something', href: '#send' }, ink = '#f6eee0', length = 3.2, as: Tag = 'h2', className, style,
}: BigStatementProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([lines, cloths, ground]);
  useEffect(() => {
    if (calm || !root.current || !stage.current || !host.current || !lines.length || !cloths.length) return;
    return createStatement(root.current, stage.current, host.current, { lines, cloths, ground, thread }) ?? undefined;
    // \`key\` stands for the lines and the fabrics
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, thread, calm]);

  let word = 0;
  return (
    <section ref={root} className={['bs', className].filter(Boolean).join(' ')} style={{ '--bs-ink': ink, '--bs-thread': thread, '--_ground': \`url("\${ground.src}")\`, '--_long': \`\${length * 100 + 100}svh\`, ...style } as CSSProperties}>
      <div ref={stage} className="bs-stage">
        <div ref={host} className="bs-view" aria-hidden="true" />
        <Tag className="bs-words" aria-label={lines.join(' ')}>
          {lines.map((l, i) => <span key={i} aria-hidden="true">{l.split(' ').map((w, k) => <b key={k} style={{ backgroundImage: \`url("\${cloths[word++ % Math.max(1, cloths.length)]?.src}")\` }}>{w}</b>)}</span>)}
        </Tag>
        <div className="bs-foot">{text && <p>{text}</p>}{action && <a href={action.href}>{action.label}</a>}</div>
      </div>
    </section>
  );
}

export default BigStatement;
`;export{e as default};