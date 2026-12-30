var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './PullTheBow.css';

export interface PullTheBowProps {
  /** Stands on the wrapping paper. */
  title?: ReactNode;
  text?: ReactNode;
  /** Opens the present without scrolling. */
  pull?: string;
  /** What is inside. The photo must allow use from other sites (CORS). \`shift\` moves it to the right, as a part of the width, to make room for the text. */
  photo?: { src: string; alt: string; shift?: number };
  inside?: { title: ReactNode; text: ReactNode; link: { label: string; href: string } };
  /** Six hex digits each. */
  paper?: string;
  ribbon?: string;
  className?: string;
  style?: CSSProperties;
}

const PHOTO = { src: 'https://images.unsplash.com/photo-1541848156497-67cadcfbc7de?w=2400&q=80&auto=format&fit=crop', alt: 'A white and brown dog with one enormous ear standing up', shift: 0.17 };
const INSIDE = { title: 'It’s Radar', text: 'Two years old, house-trained, and he hears the fridge from three streets away.', link: { label: 'Meet him on Saturday', href: '#radar' } };

/* ---------------------------------- Drawing --------------------------------- */

const FLAT = \`#version 300 es
in vec2 at; out vec2 vAt; void main() { vAt = vec2(at.x, 1. - at.y); gl_Position = vec4(at * 2. - 1., 0., 1.); }\`;
// Lengths are CSS pixels
const PAPER = \`#version 300 es
precision highp float; in vec2 vAt; out vec4 o; uniform sampler2D uPhoto, uShade; uniform vec2 uSize, uPhotoAt, uPhotoSize, uLight; uniform vec3 uPaper; uniform float uSeam, uOpen, uTime, uPanel, uZoom;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
// Wrapping paper: soft dents, and a few sharp folds
float fold(vec2 p, vec2 a, vec2 dir, float len) { vec2 d = p - a; float along = dot(d, dir), off = dot(d, vec2(-dir.y, dir.x)) + noise(vec2(along * .02, a.x)) * 9.; return smoothstep(len, len * .3, abs(along)) * exp(-abs(off) / 7.) * 2.6; }
float bumps(vec2 p) { float h = noise(p * .006) * 7. + noise(p * vec2(.011, .021) + 7.) * 3.4; h += fold(p, vec2(.16, .82) * uSize, normalize(vec2(1., .32)), 260.) + fold(p, vec2(.86, .15) * uSize, normalize(vec2(1., -.7)), 300.) + fold(p, vec2(.40, .10) * uSize, normalize(vec2(.3, 1.)), 190.) + fold(p, vec2(.93, .80) * uSize, normalize(vec2(.8, 1.)), 280.); return h; }
vec3 wrap(vec2 p) {
  float e = 1.5, h = bumps(p); vec3 n = normalize(vec3(h - bumps(p + vec2(e, 0.)), h - bumps(p + vec2(0., e)), e * 6.)), l = normalize(vec3(-.45 + uLight.x * .35, -.6 + uLight.y * .3, .8)), r = reflect(vec3(0., 0., -1.), n);
  vec3 c = uPaper * (.74 + .34 * max(dot(n, l), 0.)); float box = smoothstep(.10, .0, abs(r.x + .10 + uLight.x * .12 - (p.y / uSize.y - .5) * .10)) * .5 + smoothstep(.05, 0., abs(r.y + .13 + uLight.y * .10)) * .4; c += vec3(1., .97, .88) * box * .15; c *= 1. - .16 * length((p / uSize - .5) * vec2(1., 1.1)); return c + (noise(p * 1.3) - .5) * .016;
}
vec3 inside(vec2 p) {
  if (p.y > uPanel) return uPaper; vec2 mid = uSize * vec2(.5, .5), q = (mid + (p - mid) / uZoom - uPhotoAt) / uPhotoSize; vec3 c = textureLod(uPhoto, vec2(max(q.x, 0.), q.y), 0.).rgb;
  if (q.x < .06) { vec3 far = textureLod(uPhoto, vec2(.02, clamp(q.y, .04, .96)), 6.).rgb; c = mix(far, c, smoothstep(-.005, .06, q.x)); } return c;
}
void main() {
  vec2 p = vAt * uSize; float d = abs(p.x - uSeam), side = sign(p.x - uSeam), way = max(uSeam, uSize.x - uSeam), go = uOpen * (way + 460.), roll = 14. + go * .085, lean = (vAt.y - .5) * side * uOpen * 90. + sin(vAt.y * 5. + uOpen * 4. + side) * 14. * uOpen, at = go - roll * 1.6 + lean; vec3 c;
  if (uOpen <= 0. || d > at) { c = wrap(p); float s = texture(uShade, vec2(vAt.x, 1. - vAt.y)).r; c *= mix(vec3(1.), vec3(.42, .22, .20), s); if (uOpen > 0.) c *= 1. - .55 * exp(-max(d - at - roll, 0.) / (roll * .8)); }
  else { c = inside(p); c *= 1. - .62 * exp(-max(at - roll - d, 0.) / (roll * 1.1)); }
  if (uOpen > 0.) { float t = (d - at) / roll; if (abs(t) < 1.) { float z = sqrt(1. - t * t), a = asin(t); vec3 back = mix(vec3(.97, .95, .91), uPaper, .16); float run = a * roll + go; float grain = (noise(vec2(run * .02, p.y * .006)) - .5) * .12; c = back * (.42 + .60 * smoothstep(-.9, .7, -t * side * .8 + z * .55 + grain)); c += .20 * smoothstep(.22, .0, abs(t * side + .38 + grain)); c = mix(c, uPaper * (.5 + .4 * z), smoothstep(-.72, -.80, t)); c *= .55 + .45 * smoothstep(0., .5, z); } }
  o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 60.) - .5) * .012, 1.);
}\`;
const RIBBON = \`#version 300 es
precision highp float; in vec3 aAt, aSide, aRun; in vec4 aMore; uniform vec2 uSize; uniform float uShadow; out vec3 vAt3, vSide, vRun; out vec4 vMore;
void main() { vAt3 = aAt; vSide = aSide; vRun = aRun; vMore = aMore; vec3 p = aAt; if (uShadow > .5) { p.xy += vec2(5. + p.z * .42, -8. - p.z * .62); gl_Position = vec4(p.xy / uSize * 2., 0., 1.); } else { float w = 1. - p.z / 2600.; gl_Position = vec4(p.xy / uSize * 2., -p.z / 900. * w, w); } }\`;
// aMore: distance to the cut end, half width, place across from -1 to 1, gathers near the knot
const SATIN = \`#version 300 es
precision highp float; in vec3 vAt3, vSide, vRun; in vec4 vMore; out vec4 o; uniform sampler2D uShade; uniform vec3 uRibbon; uniform vec2 uLight, uView; uniform float uShadow;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
void main() {
  float across = vMore.z, half_ = vMore.y; if (vMore.x < half_ * .8 * (1. - abs(across))) discard; if (uShadow > .5) { o = vec4(1., step(9., vAt3.z), 0., 1.); return; }
  vec3 t = normalize(vRun), s = normalize(vSide), n = normalize(cross(t, s)); bool back = n.z < 0.; if (back) n = -n; float g = vMore.w, pleat = cos(across * 9. + noise(vec2(across * 3., vMore.x * .004)) * 5.) * g; n = normalize(n + s * (pleat * .75 + (noise(vec2(vMore.x * .012, across * 1.4 + 3.)) - .5) * .5));
  vec3 l = normalize(vec3(-.45 + uLight.x * .5, .62 - uLight.y * .4, .75)), v = vec3(0., 0., 1.), h = normalize(l + v); float lit = max(dot(n, l), 0.), th = dot(t, h), hair = pow(max(1. - th * th, 0.), 26.) * smoothstep(-.1, .5, dot(n, l)), wide = pow(max(dot(n, h), 0.), 9.), rim = pow(1. - max(n.z, 0.), 3.);
  vec3 c = uRibbon * (.20 + .72 * lit) * (back ? .60 : 1.); c += mix(uRibbon, vec3(1., .86, .80), .55) * (hair * .42 + wide * .34) * (back ? .35 : 1.); c += uRibbon * rim * .35; c *= 1. - .38 * g * smoothstep(.2, -1., pleat / max(g, .01)); c *= 1. - .22 * smoothstep(.93, .97, abs(across)); c += (noise(vec2(across * half_ * 1.6, vMore.x * .35)) - .5) * .035;
  c *= mix(vec3(1.), vec3(.40, .30, .34), texture(uShade, gl_FragCoord.xy / uView).g * smoothstep(12., 6., vAt3.z)); o = vec4(c, 1.);
}\`;
const BLUR = \`#version 300 es
precision highp float; in vec2 vAt; out vec4 o; uniform sampler2D uFrom; uniform vec2 uStep; void main() { vec2 p = vec2(vAt.x, 1. - vAt.y); vec2 s = vec2(0.); float k = 0.; for (int i = -6; i <= 6; i++) { float w = exp(-float(i * i) / 14.); s += texture(uFrom, p + uStep * float(i)).rg * w; k += w; } o = vec4(s / k, 0., 1.); }\`;

/* ------------------------------------ Bow ----------------------------------- */

type V3 = [number, number, number];
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const rgb = (hex: string): V3 => { const n = parseInt(hex.replace('#', ''), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
const LONG = 64, WIDE = 10, STRIDE = 13, PARTS = 7;

function bow(root: HTMLElement, stage: HTMLElement, look: { paper: string; ribbon: string; shift: number }) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const build = (vertex: string, fragment: string, names: string[]) => {
    const p = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p) || 'The present could not be drawn'); return null; } return { p, u: Object.fromEntries(names.map((k) => [k, gl.getUniformLocation(p, k)])) as Record<string, WebGLUniformLocation | null> };
  };
  const paper = build(FLAT, PAPER, ['uPhoto', 'uShade', 'uSize', 'uPhotoAt', 'uPhotoSize', 'uLight', 'uPaper', 'uSeam', 'uOpen', 'uTime', 'uPanel', 'uZoom']), satin = build(RIBBON, SATIN, ['uSize', 'uRibbon', 'uLight', 'uShadow', 'uShade', 'uView']), blur = build(FLAT, BLUR, ['uFrom', 'uStep']); if (!paper || !satin || !blur) return null;
  const sheet = (p: WebGLProgram) => { const a = gl.createVertexArray(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); const k = gl.getAttribLocation(p, 'at'); gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, 2, gl.FLOAT, false, 0, 0); return a; }, flatA = sheet(paper.p), flatB = sheet(blur.p);
  const row = WIDE + 1, each = (LONG + 1) * row, data = new Float32Array(PARTS * each * STRIDE), order: number[] = []; for (let k = 0; k < PARTS; k++) for (let i = 0; i < LONG; i++) for (let j = 0; j < WIDE; j++) { const a = k * each + i * row + j; order.push(a, a + 1, a + row, a + 1, a + row + 1, a + row); }
  const cloth = gl.createVertexArray(), points = gl.createBuffer(); gl.bindVertexArray(cloth); gl.bindBuffer(gl.ARRAY_BUFFER, points); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW); let off = 0; for (const [name, size] of [['aAt', 3], ['aSide', 3], ['aRun', 3], ['aMore', 4]] as const) { const k = gl.getAttribLocation(satin.p, name); if (k >= 0) { gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, size, gl.FLOAT, false, STRIDE * 4, off); } off += size * 4; } gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(order), gl.STATIC_DRAW); gl.bindVertexArray(null);
  const shade = [0, 1].map(() => ({ t: gl.createTexture(), f: gl.createFramebuffer() })), print = gl.createTexture(), img = root.querySelector<HTMLImageElement>('.pb-photo')!, colour = { paper: rgb(look.paper), ribbon: rgb(look.ribbon) }, button = root.querySelector<HTMLButtonElement>('.pb-pull')!, link = root.querySelector<HTMLElement>('.pb-in a')!;
  let W = 1, H = 1, sw = 1, sh = 1, frame = 0, before = 0, time = 0, printed = false, born = false, start = 0, at = 0, seen = false, visible = false, dead = false, lx = 0, ly = 0, tx = 0, ty = 0;

  const develop = () => { if (printed || !img.complete || !img.naturalWidth) return; gl.bindTexture(gl.TEXTURE_2D, print); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { root.dispatchEvent(new Event('pb-fail')); return; } gl.generateMipmap(gl.TEXTURE_2D); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v); printed = true; };

  /** One length of ribbon: \`line\` is its middle, \`side\` the direction across it, and \`width\` half its width. */
  const lay = (part: number, line: (t: number) => V3, side: (t: number) => V3, width: (t: number) => number, gather: (t: number) => number, cut: 0 | 1 | 2) => {
    const e = 0.004; let k = part * each * STRIDE, run = 0, last = line(0); const spots: { p: V3; r: V3; d: number }[] = [];
    for (let i = 0; i <= LONG; i++) { const t = i / LONG, p = line(t), a = line(Math.max(0, t - e)), b = line(Math.min(1, t + e)), r: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], m = Math.hypot(...r) || 1; run += Math.hypot(p[0] - last[0], p[1] - last[1], p[2] - last[2]); last = p; spots.push({ p, r: [r[0] / m, r[1] / m, r[2] / m], d: run }); }
    spots.forEach(({ p, r, d }, i) => { const t = i / LONG, s = side(t), dot = s[0] * r[0] + s[1] * r[1] + s[2] * r[2], q: V3 = [s[0] - r[0] * dot, s[1] - r[1] * dot, s[2] - r[2] * dot], m = Math.hypot(...q) || 1, w = width(t), g = gather(t), end = cut === 1 ? run - d : cut === 2 ? Math.min(d, run - d) : 1e4; for (let j = 0; j <= WIDE; j++) { const a = (j / WIDE) * 2 - 1, o = a * w / m, cup = -a * a * w * 0.10 * (1 - g); data[k] = p[0] + q[0] * o; data[k + 1] = p[1] + q[1] * o; data[k + 2] = p[2] + q[2] * o + cup; data[k + 3] = q[0] / m; data[k + 4] = q[1] / m; data[k + 5] = q[2] / m; data[k + 6] = r[0]; data[k + 7] = r[1]; data[k + 8] = r[2]; data[k + 9] = end; data[k + 10] = w; data[k + 11] = a; data[k + 12] = g; k += STRIDE; } });
  };

  const draw = () => {
    const upright = W < H * 0.95, unit = upright ? Math.min(W * 0.395, H * 0.27) : Math.min(W * 0.236, H * 0.42), half = unit * 0.20, cx = upright ? 0 : W * 0.19, cy = upright ? -H * 0.10 : -H * 0.06, warm = born ? clamp((time - start) / 1.5) : 0, tied = warm >= 1 ? 1 : 1 - (1 - warm) ** 3 * Math.cos(warm * 7), pull = ease(at / 0.44), slip = clamp((at - 0.40) / 0.26) ** 1.7, open = ease((at - 0.52) / 0.42), big = Math.max(0.001, (1 - pull) * tied), L = unit * big, drag = slip * (W * 1.5 + unit * 2), sway = (k: number) => Math.sin(time * 1.1 + k) * 0.02;
    const flutter = (d: number) => Math.sin(d * 0.012 - at * 60) * 34 * Math.min(1, slip * 4), left = -W / 2 - 60, w0 = W + 120;
    if (upright) lay(0, () => [0, -9e3, 0], () => [1, 0, 0], () => 1, () => 0, 0); else { const fall = slip * (H * 1.35); lay(0, (t) => [cx + flutter(t * H) * 0.5, H / 2 + 60 - t * (H + 120) - fall, 2 + Math.abs(flutter(t * H + 90))], () => [1, 0, 0], () => half, () => 0, 2); }
    lay(1, (t) => [left + t * w0 + drag, cy + flutter(t * W) * 0.6, 5 + slip * 60 + Math.abs(flutter(t * W))], () => [0, 1, 0], () => half, (t) => 0.55 * Math.exp(-Math.abs(left + t * w0 - cx) / (half * 1.1)) * (1 - pull), 2);
    // Two loops that get smaller as the ends are pulled
    [-1, 1].forEach((s, k) => { const turn = s * (0.20 + sway(k * 2)), c = Math.cos(turn), n = Math.sin(turn); lay(2 + k, (t) => { const out = Math.sin(Math.PI * t) ** 0.82, x = s * L * out, y = -Math.sin(2 * Math.PI * t) * L * 0.12 + out * L * 0.04; return [cx + drag + x * c - y * n, cy + x * n + y * c, 16 + L * 0.46 * out * (1 - 0.86 * ease((t - 0.26) / 0.48)) + sway(k) * L]; }, (t) => [-n * 0.9 * s, c * s, s * Math.sin(Math.PI * t) * (0.34 * ease((t - 0.3) / 0.4) - 0.42)], (t) => half * Math.min(1, big * 3) * (0.34 + 0.86 * ease(Math.sin(Math.PI * t) * 1.15)), (t) => Math.exp(-Math.sin(Math.PI * t) * 2.6), 0); });
    // Two ends that get longer
    [-1, 1].forEach((s, k) => { const length = unit * (s < 0 ? 0.92 + pull * 0.7 : 0.84 + pull * 2.6), dir = s < 0 ? -2.18 - pull * 0.2 : -0.98 + pull * 0.62, c = Math.cos(dir), n = Math.sin(dir); lay(4 + k, (t) => { const d = t * length, wave = Math.sin(d / unit * 5.2 + k * 2 + pull * 3) * unit * 0.055 * ease(t * 1.7); return [cx + drag + c * d - n * wave, cy + n * d + c * wave, 10 + (Math.sin(d / unit * 6.5 + k + time * 0.6 + pull * 5) * 0.5 + 0.5) * unit * 0.10 * ease(t * 1.7)]; }, (t) => { const tw = Math.sin(t * 4 + k + pull * 2) * 0.42; return [-n, c, tw]; }, (t) => half * (0.42 + 0.58 * ease(t * 3.4)), (t) => Math.exp(-t * 5.5), 1); });
    { const r = half * (0.72 - pull * 0.3) * Math.min(1, 0.2 + tied); lay(6, (t) => { const a = (t - 0.5) * Math.PI * 1.05; return [cx + drag + sway(1) * 60, cy + Math.sin(a) * r * 1.05, 12 + unit * 0.15 * Math.cos(a) * (1 - pull * 0.8)]; }, () => [1, 0.08, 0], (t) => r * (0.86 + 0.16 * Math.cos((t - 0.5) * 6)), () => 0.5 * (1 - pull), 0); }
    gl.bindBuffer(gl.ARRAY_BUFFER, points); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data); const gone = at > 0.70;
    // Its shadow, softened, then the paper, then the ribbon
    gl.disable(gl.DEPTH_TEST); gl.viewport(0, 0, sw, sh); gl.bindFramebuffer(gl.FRAMEBUFFER, shade[0]!.f); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(satin.p); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null); gl.uniform1i(satin.u.uShade!, 1); gl.uniform2f(satin.u.uSize!, W, H); gl.uniform3f(satin.u.uRibbon!, ...colour.ribbon); gl.uniform2f(satin.u.uLight!, lx, ly); gl.uniform1f(satin.u.uShadow!, 1); gl.bindVertexArray(cloth); if (!gone) gl.drawElements(gl.TRIANGLES, order.length, gl.UNSIGNED_SHORT, 0);
    gl.useProgram(blur.p); gl.bindVertexArray(flatB); gl.activeTexture(gl.TEXTURE1); gl.uniform1i(blur.u.uFrom!, 1); for (const [from, to, x, y] of [[0, 1, 1.1, 0], [1, 0, 0, 1.1]] as const) { gl.bindFramebuffer(gl.FRAMEBUFFER, shade[to]!.f); gl.bindTexture(gl.TEXTURE_2D, shade[from]!.t); gl.uniform2f(blur.u.uStep!, x / sw, y / sh); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(paper.p); gl.bindVertexArray(flatA); gl.bindTexture(gl.TEXTURE_2D, shade[0]!.t); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, print);
    const panel = upright ? H * 0.62 : H + 9, iw = img.naturalWidth || 3, ih = img.naturalHeight || 2, move = upright ? 0 : look.shift, cover = Math.max(W / iw, panel / ih), pw = iw * cover, ph = ih * cover;
    gl.uniform1i(paper.u.uPhoto!, 0); gl.uniform1i(paper.u.uShade!, 1); gl.uniform2f(paper.u.uSize!, W, H); gl.uniform2f(paper.u.uPhotoSize!, pw, ph); gl.uniform2f(paper.u.uPhotoAt!, (W - pw) * (upright ? 0.62 : 0.5) + move * W, (panel - ph) * 0.3); gl.uniform2f(paper.u.uLight!, lx, ly); gl.uniform3f(paper.u.uPaper!, ...colour.paper); gl.uniform1f(paper.u.uSeam!, W / 2 + cx); gl.uniform1f(paper.u.uOpen!, open); gl.uniform1f(paper.u.uTime!, time % 100); gl.uniform1f(paper.u.uPanel!, panel); gl.uniform1f(paper.u.uZoom!, 1.12 - 0.12 * open + 0.006 * Math.sin(time * 0.4)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (!gone) { gl.enable(gl.DEPTH_TEST); gl.useProgram(satin.p); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, shade[0]!.t); gl.uniform1i(satin.u.uShade!, 1); gl.uniform2f(satin.u.uView!, canvas.width, canvas.height); gl.uniform1f(satin.u.uShadow!, 0); gl.bindVertexArray(cloth); gl.drawElements(gl.TRIANGLES, order.length, gl.UNSIGNED_SHORT, 0); }
    root.toggleAttribute('data-pulled', at > 0.30); root.toggleAttribute('data-open', at > 0.80);
  };
  const reach = () => Math.max(1, root.offsetHeight - stage.clientHeight), goal = () => clamp(-root.getBoundingClientRect().top / reach()), go = (k: number, behavior: ScrollBehavior) => window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + reach() * k, behavior });
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; develop(); if (!born && seen) { born = true; start = time; at = goal(); root.dataset.begun = ''; }
    const to = goal(); at += (to - at) * (1 - Math.exp(-dt * 5)); if (Math.abs(to - at) < 2e-4) at = to; lx += (tx - lx) * (1 - Math.exp(-dt * 3)); ly += (ty - ly) * (1 - Math.exp(-dt * 3)); draw(); wake();
  };
  const wake = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; W = w; H = h; const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); sw = Math.max(2, Math.round(W / 4)); sh = Math.max(2, Math.round(H / 4)); shade.forEach(({ t, f }) => { gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, sw, sh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); }); gl.bindFramebuffer(gl.FRAMEBUFFER, null); draw(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('pb-fail')), { signal }); root.dataset.live = ''; img.loading = 'eager'; stage.prepend(canvas); develop(); measure(); const sizes = new ResizeObserver(measure); sizes.observe(stage);
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.3) seen = true; before = performance.now(); wake(); }, { threshold: [0, 0.31] }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); wake(); }, { signal });
  stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); tx = ((e.clientX - r.left) / W - 0.5) * 2; ty = ((e.clientY - r.top) / H - 0.5) * 2; }, { signal }); stage.addEventListener('pointerleave', () => { tx = ty = 0; }, { signal });
  button.addEventListener('click', () => go(1, 'smooth'), { signal }); canvas.addEventListener('click', () => { if (at < 0.3) go(1, 'smooth'); }, { signal }); link.addEventListener('focus', () => { if (link.matches(':focus-visible') && at < 0.8) go(1, 'instant'); }, { signal }); button.addEventListener('focus', () => { if (button.matches(':focus-visible') && at > 0.3) go(0, 'instant'); }, { signal });
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); for (const k of ['live', 'begun', 'pulled', 'open']) delete root.dataset[k]; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function PullTheBow({ title = 'Someone is waiting for you', text = 'We tried to wrap him. He did not hold still.', pull = 'Pull the bow', photo = PHOTO, inside = INSIDE, paper = '#ffc42e', ribbon = '#d4122b', className, style }: PullTheBowProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), id = useId(), key = JSON.stringify({ paper, ribbon, shift: photo.shift ?? 0, src: photo.src });

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current) end = bow(root.current, stage.current, JSON.parse(key) as { paper: string; ribbon: string; shift: number }); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('pb-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('pb-fail', finish); finish(); };
  }, [key]);

  return (
    <section ref={root} className={\`pb\${className ? \` \${className}\` : ''}\`} style={{ '--pb-paper': paper, '--pb-ribbon': ribbon, ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="pb-stage">
        <div className="pb-out"><h2 id={\`\${id}t\`}>{title}</h2><p>{text}</p><button type="button" className="pb-pull">{pull}</button></div>
        <img className="pb-photo" src={photo.src} alt={photo.alt} crossOrigin="anonymous" loading="lazy" onError={again} />
        <div className="pb-in"><h3>{inside.title}</h3><p>{inside.text}</p><a href={inside.link.href}>{inside.link.label}</a></div>
      </div>
    </section>
  );
}

export default PullTheBow;
`;export{e as default};