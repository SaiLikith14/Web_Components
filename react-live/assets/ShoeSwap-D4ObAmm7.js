var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './ShoeSwap.css';

/* ---------------------------------- Props --------------------------------- */

export interface ShoeVersion {
  /** One short word, shown very large. */
  name: string;
  text?: ReactNode;
  price?: string;
  /** A photo of the material, filled from edge to edge. */
  src: string;
  /** Colour of the wall. The type is dark, so keep it bright. */
  wall: string;
  /** Colour of the sole. */
  sole?: string;
  /** Size of the material on the shoe. 1 is normal, 2 is twice as large. */
  size?: number;
  /** From 0, dull like cloth, to 1, shiny like foil. */
  shine?: number;
  /** From 0, cut clean, to 1, sticking out over the edge like fur or flowers. */
  fluff?: number;
}

export interface ShoePhoto {
  /** A white or light product, seen from the side. With a transparent background, no outline is needed. */
  src: string;
  alt: string;
  /** Points around the product, "x,y x,y", where the photo is 1000 wide. */
  outline?: string;
  /** Points along the upper edge of the sole, from left to right. What is below keeps its own colour. */
  sole?: string;
  /** Points around a part that stays white, such as the laces. */
  keep?: string;
}

export interface ShoeSwapProps {
  title?: ReactNode;
  action?: { label: string; href: string };
  shoe?: ShoePhoto;
  /** Three to six versions. */
  versions?: ShoeVersion[];
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const SHOE: ShoePhoto = {
  src: 'https://images.unsplash.com/photo-1625860191460-10a66c7384fb?rect=1014,1951,2028,1520&w=1600&q=85&auto=format',
  alt: 'A low sneaker with a flat sole, seen from the side',
  outline: '774,46 790,48 800,56 806,69 820,87 837,114 841,128 845,132 855,149 862,156 863,161 871,170 886,193 905,231 909,234 914,235 918,239 921,247 927,251 935,261 954,310 954,316 947,324 950,328 950,333 927,352 914,357 910,361 907,361 869,380 863,385 860,385 848,392 835,397 817,408 811,409 770,428 636,492 591,516 588,516 575,525 544,540 512,559 507,560 440,594 433,599 412,608 403,616 395,617 390,621 387,621 381,625 377,625 371,630 357,634 352,638 347,638 339,644 331,647 321,648 311,654 306,655 302,660 296,660 290,663 281,664 264,671 256,672 244,678 234,678 221,685 212,685 206,689 201,689 197,694 184,692 170,696 162,696 158,698 144,699 139,701 92,702 81,698 75,699 59,690 39,657 39,653 34,645 36,637 36,625 31,619 29,619 31,613 38,606 38,595 36,587 37,581 40,577 39,573 53,551 57,550 61,544 71,541 79,533 90,528 96,521 101,520 115,511 122,504 125,504 131,500 135,495 140,495 148,490 201,448 207,445 217,432 235,417 242,406 258,390 259,383 263,378 273,371 278,371 281,367 283,359 298,345 306,343 313,339 318,333 320,325 334,311 349,305 353,301 356,293 370,279 376,274 383,274 388,269 390,259 405,243 415,238 419,234 419,231 417,229 418,226 432,210 447,204 451,200 465,192 484,186 494,185 509,172 517,173 530,182 543,187 551,186 574,189 618,187 624,184 640,182 657,175 666,174 672,169 678,168 690,161 711,142 726,121 730,112 737,104 757,71 758,67 762,63 767,52',
  sole: '20,614 34,618 80,628 200,592 420,486 700,340 800,293 908,240 960,214',
  keep: '205,442 236,436 262,412 300,380 350,338 392,304 428,262 470,222 527,186 505,160 440,192 405,232 340,298 270,362 235,405',
};
const material = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=1024&h=1024&fit=crop&q=80&auto=format\`;
const VERSIONS: ShoeVersion[] = [
  { name: 'Denim', text: 'Cut from old jeans. Softer than you remember.', price: '€140', src: material('1645859610425-f0f4177df5f0'), wall: '#ff8a3c', sole: '#fff3dc', size: 0.8 },
  { name: 'Roses', text: 'Four hundred small roses, sewn on by hand.', price: '€390', src: material('1581938165093-050aeb5ef218'), wall: '#8fd3a4', sole: '#ffffff', size: 0.62, fluff: 1 },
  { name: 'Gold', text: 'Goat leather under real leaf. It wears off nicely.', price: '€260', src: material('1656055449419-9db540f8f1e2'), wall: '#ff6350', sole: '#fff6e8', size: 0.9, shine: 0.75 },
  { name: 'Tiger', text: 'Printed plush. No tiger was asked.', price: '€180', src: material('1763888450871-83dcf5ac42c9'), wall: '#74c5f7', sole: '#2a2523', size: 0.95, fluff: 0.7 },
  { name: 'Foil', text: 'The one that people stop you for.', price: '€220', src: material('1603847734787-9e8a3f3e9d60'), wall: '#ffdc3d', sole: '#ff6fae', size: 0.85, shine: 1 },
];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uShoe, uMask, uSoft, uA, uB; uniform vec3 uWallA, uWallB, uSoleA, uSoleB, uLookA, uLookB; uniform vec4 uPlace; uniform vec2 uSize, uHand, uTurn; uniform float uDpr, uTime, uFront, uLift, uTall; out vec4 o;
const vec2 E = vec2(.004, 0.); const float LEAN = -.47;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float lum(vec3 c) { return dot(c, vec3(.3, .55, .15)); }
vec2 gx, gy; // how fast the picture runs over the screen, so that the sharp front leaves no specks
vec3 look(sampler2D m, vec2 uv, float size) { return textureGrad(m, uv, gx / size, gy / size).rgb; }
vec3 see(sampler2D m, vec2 uv, float k) { return textureGrad(m, uv, gx * k, gy * k).rgb; }
vec4 wear(sampler2D m, vec3 how, vec3 sole, vec2 uv, vec2 s) { // the shoe in one material; how = size, shine, fluff
  vec2 soft = texture(uSoft, uv).rg, q = uv * vec2(1., uTall); q = mat2(cos(LEAN), sin(LEAN), -sin(LEAN), cos(LEAN)) * q;
  vec2 round = vec2(texture(uSoft, uv + E.xy).g - texture(uSoft, uv - E.xy).g, texture(uSoft, uv + E.yx).g - texture(uSoft, uv - E.yx).g) * 9.; // the shoe is round towards its edges
  vec2 cut = vec2(see(uShoe, uv + E.xy * .5, 2.).g - see(uShoe, uv - E.xy * .5, 2.).g, see(uShoe, uv + E.yx * .5, 2.).g - see(uShoe, uv - E.yx * .5, 2.).g) * 5.; // seams and folds
  vec2 mv = q / how.x + round * .07 + cut * .02 + uHand * how.y * .05; vec3 c = look(m, mv, how.x * 1.4); float h = lum(c); vec2 d = vec2(.004, 0.);
  vec2 grain = vec2(lum(look(m, mv + d.xy, how.x)) - lum(look(m, mv - d.xy, how.x)), lum(look(m, mv + d.yx, how.x)) - lum(look(m, mv - d.yx, how.x)));
  vec3 mask = see(uMask, uv, 1.); grain *= mask.g * (1. - mask.b); float out_ = how.z * (.14 + .34 * h) * smoothstep(.02, .3, mask.g), a = mix(mask.r, smoothstep(.47 - out_, .55 - out_, soft.r), step(.01, how.z) * mask.g);
  vec3 photo = see(uShoe, uv, 1.); float raw = lum(photo), shade = smoothstep(.52, .98, raw); shade = mix(.35, 1.12, shade);
  if (how.z > 0.) shade = mix(shade, .9, (1. - mask.r));
  vec3 n = normalize(vec3(-round * 1.5 - cut * 1.6 - grain * mix(.3, 1.15, how.y), 1.)), l = normalize(vec3(-.45 + uHand.x * 1.6, -.75 + uHand.y * 1.2, .75)); float light = max(0., dot(n, l)), spec = pow(max(0., dot(n, normalize(l + vec3(0, 0, 1)))), mix(12., 60., how.y));
  vec3 cloth = pow(c, vec3(1.12 + how.y * .7)) * (.36 + .86 * light) * shade * 1.12; cloth += how.y * spec * mix(vec3(1.), c, .35) * 1.1 + how.y * .22 * smoothstep(.35, .9, sin((q.x + n.x * .5 + uHand.x * .4) * 9. + uTime * .5)) * c; cloth *= 1. - .16 * smoothstep(.75, 1.3, lum(cloth));
  vec3 rubber = sole * mix(.5, 1.06, smoothstep(.55, .97, raw)) * (.72 + .4 * light) + .05 * spec, white = vec3(1., .985, .96) * mix(.4, 1.05, smoothstep(.5, .97, raw));
  c = mix(rubber, cloth, mask.g); c = mix(c, white, mask.b * mask.r); return vec4(c, a);
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, r = px - uPlace.xy; r.y += uLift; r = mat2(uTurn.x, -uTurn.y, uTurn.y, uTurn.x) * r / uPlace.z; vec2 uv = vec2(.5 + r.x, .5 + r.y / uTall);
  float edge = uFront + (uSize.y * .5 - px.y) * .22, next = smoothstep(.75, -.75, px.x - edge); vec3 wall = mix(uWallA, uWallB, next);
  vec2 g = (px - vec2(uPlace.x, uPlace.w)) / uPlace.z; wall *= mix(1., .94, smoothstep(-.02, .02, g.y + .035)) * (1. + .05 * (1. - px.y / uSize.y));
  float high = uLift / uPlace.z, wide = .43 - high * .5, sh = exp(-pow(length(g / vec2(wide, .035 + high * .12)), 2.) * 1.5) * (.62 - high * 1.4); vec2 t = g + vec2(.27, -.004); sh = max(sh, exp(-pow(length(t / vec2(.17, .014 + high * .1)), 2.)) * (.7 - high * 3.)); wall *= 1. - max(0., sh) * vec3(.72, .8, .82);
  vec3 c = wall; gx = dFdx(uv); gy = dFdy(uv);
  if (uv.x > -.02 && uv.x < 1.02 && uv.y > -.04 && uv.y < 1.04) {
    float rag = (textureLod(uB, uv * 1.4, 3.).g - .5) * uPlace.z * .07, k = smoothstep(1.5, -1.5, px.x - edge + rag); vec4 s; if (k <= 0.) s = wear(uA, uLookA, uSoleA, uv, px); else if (k >= 1.) s = wear(uB, uLookB, uSoleB, uv, px); else s = mix(wear(uA, uLookA, uSoleA, uv, px), wear(uB, uLookB, uSoleB, uv, px), k);
    c = mix(c, s.rgb, s.a);
  }
  o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .014, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
type Points = [number, number][];
const points = (s?: string): Points => (s ?? '').trim().split(/\\s+/).filter(Boolean).map((p) => p.split(',').map(Number) as [number, number]);

/** Where the shoe is (red), where the material goes (green) and what stays white (blue), and a soft copy that tells how far the edge is. */
function cutOut(img: HTMLImageElement, shoe: ShoePhoto) {
  const w = 1024, h = Math.round((w * img.naturalHeight) / img.naturalWidth), k = w / 1000, layer = (draw: (c: CanvasRenderingContext2D) => void) => { const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; c.canvas.width = w; c.canvas.height = h; draw(c); return c.getImageData(0, 0, w, h).data; };
  const path = (c: CanvasRenderingContext2D, p: Points) => { c.beginPath(); p.forEach(([x, y], i) => { const [a, b] = p[(i + 1) % p.length]!; c.quadraticCurveTo(x * k, y * k, ((x + a) / 2) * k, ((y + b) / 2) * k); }); c.closePath(); };
  const line = points(shoe.outline), sole = points(shoe.sole), keep = points(shoe.keep);
  const whole = layer((c) => { if (line.length < 3) { c.drawImage(img, 0, 0, w, h); return; } path(c, line); c.fill(); c.globalCompositeOperation = 'destination-out'; c.lineWidth = 5; c.stroke(); });
  const upper = layer((c) => { if (sole.length < 2) { c.fillRect(0, 0, w, h); return; } c.beginPath(); c.moveTo(-9, -9); c.lineTo(-9, sole[0]![1] * k); sole.forEach(([x, y]) => c.lineTo(x * k, y * k)); c.lineTo(w + 9, sole[sole.length - 1]![1] * k); c.lineTo(w + 9, -9); c.fill(); }), white = layer((c) => { if (keep.length > 2) { path(c, keep); c.fill(); } });
  const mask = new Uint8Array(w * h * 4); for (let i = 0; i < w * h; i++) { mask[i * 4] = whole[i * 4 + 3]!; mask[i * 4 + 1] = upper[i * 4 + 3]!; mask[i * 4 + 2] = white[i * 4 + 3]!; mask[i * 4 + 3] = 255; }
  const sw = 256, sh = Math.round(h / 4), small = new Float32Array(sw * sh); for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) { let s = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) s += whole[(Math.min(h - 1, y * 4 + j) * w + x * 4 + i) * 4 + 3]!; small[y * sw + x] = s / 4080; }
  const blur = (from: Float32Array, r: number) => { let a = from; for (let n = 0; n < 6; n++) { const b = new Float32Array(sw * sh), dx = n % 2 ? 0 : 1, len = dx ? sw : sh, other = dx ? sh : sw; for (let j = 0; j < other; j++) { const at = (i: number) => { const q = clamp(i, 0, len - 1); return dx ? j * sw + q : q * sw + j; }; let s = 0; for (let i = -r; i <= r; i++) s += a[at(i)]!; for (let i = 0; i < len; i++) { b[at(i)] = s / (2 * r + 1); s += a[at(i + r + 1)]! - a[at(i - r)]!; } } a = b; } return a; };
  const near = blur(small, 1), far = blur(small, 8), soft = new Float32Array(sw * sh * 2); for (let i = 0; i < sw * sh; i++) { soft[i * 2] = near[i]!; soft[i * 2 + 1] = far[i]!; }
  return { mask, w, h, soft, sw, sh };
}

function createSwap(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { shoe: ShoePhoto; versions: ShoeVersion[]; length: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The shoe could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas);
  const places = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(program, n)); return places.get(n) ?? null; }; ['uShoe', 'uMask', 'uSoft', 'uA', 'uB'].forEach((n, i) => gl.uniform1i(u(n), i));
  const paint = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, rgb = (c: string) => { paint.fillStyle = c; paint.fillRect(0, 0, 1, 1); const d = paint.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255] as const; };
  const { versions, calm } = options, count = versions.length, walls = versions.map((v) => rgb(v.wall)), soles = versions.map((v) => rgb(v.sole ?? '#fff')), stop = new AbortController(), { signal } = stop, base = host.querySelector('img')!, names = Array.from(stage.querySelectorAll<HTMLElement>('.sw-names > li')), buttons = Array.from(stage.querySelectorAll<HTMLButtonElement>('.sw-pick button')), imgs = buttons.map((b) => b.querySelector('img')!), tex: (WebGLTexture | null)[] = versions.map(() => null);
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, ready = false, visible = false, dead = false, at = 0, chosen = 0, enter = 0, active = -1, tall = 0.75;
  const hand = { x: 0, y: 0, tx: 0, ty: 0 };

  const flat = (unit: number, t: WebGLTexture | null, wrap: number, min: number) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, wrap); };
  const upload = () => { // one picture a frame
    if (!ready) {
      if (!base.complete || !base.naturalWidth || base.dataset.failed) return;
      try { const m = cutOut(base, options.shoe); tall = m.h / m.w; flat(0, gl.createTexture(), gl.CLAMP_TO_EDGE, gl.LINEAR_MIPMAP_LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, base); gl.generateMipmap(gl.TEXTURE_2D); flat(1, gl.createTexture(), gl.CLAMP_TO_EDGE, gl.LINEAR_MIPMAP_LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, m.w, m.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, m.mask); gl.generateMipmap(gl.TEXTURE_2D); flat(2, gl.createTexture(), gl.CLAMP_TO_EDGE, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, m.sw, m.sh, 0, gl.RG, gl.FLOAT, m.soft); ready = true; } catch { base.dataset.failed = ''; }
      return;
    }
    const i = imgs.findIndex((m, k) => !tex[k] && m.complete && m.naturalWidth && !m.dataset.failed); if (i < 0) return; const t = gl.createTexture(); flat(3, t, gl.MIRRORED_REPEAT, gl.LINEAR_MIPMAP_LINEAR);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgs[i]!); gl.generateMipmap(gl.TEXTURE_2D); tex[i] = t; } catch { imgs[i]!.dataset.failed = ''; gl.deleteTexture(t); }
  };
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); if (!calm) root.style.height = \`\${Math.round(H * (1 + (count - 1) * 0.8 * options.length))}px\`; run(); };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.04); before = now; frame = 0; time += dt; upload(); if (!ready || !tex[0]) { run(); return; }
    if (root.dataset.begun === undefined) root.dataset.begun = ''; const b = root.getBoundingClientRect(), p = clamp(-b.top / Math.max(1, b.height - H)) * (count - 1);
    if (calm) { at = tex[chosen] ? chosen : at; enter = 1; } else { const i = Math.floor(p), f = clamp((p - i - 0.2) / 0.6), to = i + f * f * (3 - 2 * f); at += (to - at) * (1 - Math.exp(-dt * 9)); if (Math.abs(to - at) < 0.0005) at = to; enter = Math.min(1, enter + dt / 1.1); const k = 1 - Math.exp(-dt * 5); hand.x += (hand.tx - hand.x) * k; hand.y += (hand.ty - hand.y) * k; }
    const i = clamp(Math.floor(at), 0, count - 1), j = Math.min(count - 1, i + 1), f = at - i, slant = 0.22, front = -H * slant * 0.6 + f * (W + H * slant * 1.2), wide = W / H < 0.85, s = wide ? Math.min(W * 1.02, H * 0.72) : Math.min(W * 0.64, H * 1.04), x = W * (wide ? 0.5 : 0.555), floor = H * (wide ? 0.6 : 0.77), land = 1 - enter, drop = calm ? 0 : Math.exp(-enter * 7) * Math.abs(Math.cos(enter * 9)) * H * 0.7, hop = Math.sin(Math.PI * f) * s * 0.085, angle = calm ? 0 : land * -0.12 + Math.sin(Math.PI * f) * 0.09 + Math.sin(2 * Math.PI * f) * -0.06 + hand.x * 0.05 + Math.sin(time * 0.9) * 0.006;
    const now_ = Math.round(at); if (now_ !== active) { active = now_; buttons.forEach((q, k) => q.setAttribute('aria-pressed', String(k === active))); }
    names.forEach((n, k) => { const l = (y: number) => \`\${(front + (H / 2 - y) * slant).toFixed(1)}px \${y.toFixed(1)}px\`; n.style.visibility = k === i || (k === j && f > 0) ? 'visible' : 'hidden'; n.style.clipPath = f <= 0 ? '' : k === j ? \`polygon(-9999px 0, \${l(0)}, \${l(H)}, -9999px \${H}px)\` : \`polygon(\${l(0)}, 99999px 0, 99999px \${H}px, \${l(H)})\`; });
    const a = tex[i] ? i : 0, c = tex[j] ? j : a; gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, tex[a]!); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, tex[c]!); const how = (k: number) => [versions[k]!.size ?? 1, versions[k]!.shine ?? 0, versions[k]!.fluff ?? 0] as const;
    gl.uniform3f(u('uWallA'), ...walls[i]!); gl.uniform3f(u('uWallB'), ...walls[j]!); gl.uniform3f(u('uSoleA'), ...soles[i]!); gl.uniform3f(u('uSoleB'), ...soles[j]!); gl.uniform3f(u('uLookA'), ...how(a)); gl.uniform3f(u('uLookB'), ...how(c)); gl.uniform1f(u('uTall'), tall);
    gl.uniform4f(u('uPlace'), x, floor - s * tall * 0.44, s, floor); gl.uniform2f(u('uTurn'), Math.cos(angle), Math.sin(angle)); gl.uniform1f(u('uLift'), hop + drop); gl.uniform2f(u('uSize'), W, H); gl.uniform2f(u('uHand'), hand.x + (calm ? 0 : 0.12 * Math.sin(time * 0.6)), hand.y); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 600); gl.uniform1f(u('uFront'), f <= 0 ? -1e5 : front); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!calm || tex.some((t, k) => !t && !imgs[k]!.dataset.failed)) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }

  root.dataset.live = calm ? 'calm' : '';
  buttons.forEach((q, i) => q.addEventListener('click', () => { if (calm) { chosen = i; run(); return; } const b = root.getBoundingClientRect(); scrollTo({ top: scrollY + b.top + (i / Math.max(1, count - 1)) * (b.height - H), behavior: 'smooth' }); }, { signal }));
  stage.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = stage.getBoundingClientRect(); hand.tx = (e.clientX - r.left) / W - 0.5; hand.ty = (e.clientY - r.top) / H - 0.5; }, { signal, passive: true });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { [base, ...imgs].forEach((i) => { i.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); delete root.dataset.live; delete root.dataset.begun; names.forEach((n) => { n.style.clipPath = n.style.visibility = ''; }); };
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

export function ShoeSwap({ title = 'One shoe. Wear it in anything.', action = { label: 'Order a pair', href: '#order' }, shoe = SHOE, versions = VERSIONS, length = 1, className, style }: ShoeSwapProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([shoe, versions.map((v) => [v.src, v.wall, v.sole, v.size, v.shine, v.fluff])]);
  useEffect(() => {
    if (!versions.length || !root.current || !stage.current || !host.current) return;
    return createSwap(root.current, stage.current, host.current, { shoe, versions, length: clamp(length, 0.5, 4), calm });
    // \`key\` stands for the photos and the look of each version
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);

  return (
    <section ref={root} className={['sw', className].filter(Boolean).join(' ')} style={{ '--_wall': versions[0]?.wall, ...style } as CSSProperties}>
      <div ref={stage} className="sw-stage">
        <div ref={host} className="sw-view"><img src={shoe.src} alt={shoe.alt} crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
        <div className="sw-head"><h2>{title}</h2>{action && <a href={action.href}>{action.label}</a>}</div>
        <ul className="sw-names">{versions.map((v) => <li key={v.name}><h3>{v.name}</h3><p>{v.text} {v.price && <b>{v.price}</b>}</p></li>)}</ul>
        <div className="sw-pick" role="group" aria-label="Material">{versions.map((v, i) => <button key={v.name} type="button" aria-label={v.name} aria-pressed={i === 0}><img src={v.src} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></button>)}</div>
      </div>
    </section>
  );
}

export default ShoeSwap;
`;export{e as default};