var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './Matchboxes.css';

export interface Matchbox {
  name: string;
  text: ReactNode;
  link: { label: string; href: string };
  /** The label of the box, wide format. It must allow use from other sites (CORS). */
  photo: string;
  /** Colour of the cardboard and the match heads, as six hex digits. */
  color?: string;
}
export interface MatchboxesProps {
  title?: ReactNode;
  /** Two to eight. */
  boxes?: Matchbox[];
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=1400&h=924&q=80&auto=format&fit=crop\`;
const BOXES: Matchbox[] = [
  { name: 'The Last Diner', text: 'A new sign, a new menu, and the same waitress since 1988.', link: { label: 'See the diner', href: '#diner' }, photo: photo('1712669079274-57e5de8aca9e'), color: '#b3202c' },
  { name: 'Lido Azzurro', text: 'Two hundred umbrellas, one shade of blue. It took us a month to pick it.', link: { label: 'See the lido', href: '#lido' }, photo: photo('1498558518643-e15396efbf68'), color: '#1c4fa8' },
  { name: 'Blue Note Cellar', text: 'Posters, tickets and a door you will still not find.', link: { label: 'See the cellar', href: '#cellar' }, photo: photo('1511192336575-5a79af67a629'), color: '#b5651d' },
  { name: 'One Lobster', text: 'A restaurant with a single dish. The website has a single page.', link: { label: 'See the restaurant', href: '#lobster' }, photo: photo('1523275033438-8c0a9239935b'), color: '#e0a11b' },
];

/* ---------------------------------- Drawing --------------------------------- */

const GAP = 1.78;
const VERTEX = \`#version 300 es
in vec2 at; void main() { gl_Position = vec4(at * 2. - 1., 0., 1.); }\`;
// One unit is the length of a box. y is up, z comes towards the viewer.
const FRAGMENT = \`#version 300 es
precision highp float; precision highp sampler2DArray; out vec4 o;
uniform sampler2DArray uLabels; uniform vec3 uColor[8], uFlame, uEye; uniform float uOpen[8], uCount, uTime, uPower, uZoom, uDpr, uLean; uniform vec2 uSize, uMid;
const float GAP = \${GAP.toFixed(2)};
const vec3 DOWN = vec3(0., -.8575, -.5145), UP = vec3(0., .5145, -.8575);
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float box(vec3 p, vec3 b) { vec3 q = abs(p) - b; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.); }
int which(float x) { return int(clamp(floor(x / GAP + .5), 0., uCount - 1.)); }
vec3 local(vec3 p, int i) { float k = float(i), a = (mod(k, 2.) * 2. - 1.) * -.075 + sin(k * 2.7) * .03; p -= vec3(k * GAP, .086, sin(k * 1.9) * .05); float c = cos(a), s = sin(a); return vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z); }
// x: distance, y: 0 table, 1 sleeve, 2 tray, 3 stick, 4 head
vec2 scene(vec3 p) {
  int i = which(p.x); vec3 q = local(p, i); vec2 r = vec2(p.y, 0.); float all = box(q - vec3(uOpen[i] * .5, 0., 0.), vec3(.5 + uOpen[i] * .5, .09, .335)); if (all > .12) { r.x = min(r.x, all); return r; }
  float s = max(box(q, vec3(.492, .078, .322)) - .008, -box(q, vec3(.7, .076, .318))); if (s < r.x) r = vec2(s, 1.);
  vec3 t = q - vec3(uOpen[i], -.006, 0.); float d = max(box(t, vec3(.480, .064, .308)) - .003, -box(t - vec3(0., .02, 0.), vec3(.470, .070, .298))); if (d < r.x) r = vec2(d, 2.);
  for (int k = 0; k < 2; k++) { float layer = float(k), z = t.z + layer * .018, id = clamp(floor(z / .037 + .5), -7., 7.), j = hash(vec2(id + 20., layer + float(i) * 7.)) - .5; vec3 m = vec3(t.x - .02 - j * .03, t.y + .030 - layer * .034 - j * .006, z - id * .037 + j * .010 * t.x); d = box(m, vec3(.40, .0115, .0115)) - .002; if (d < r.x) r = vec2(d, 3.); m.x -= .40; m.x *= .62; d = (length(m) - .0215) * .8; if (d < r.x) r = vec2(d, 4.); }
  return r;
}
vec3 normal(vec3 p) { vec2 e = vec2(.0012, 0.); return normalize(vec3(scene(p + e.xyy).x - scene(p - e.xyy).x, scene(p + e.yxy).x - scene(p - e.yxy).x, scene(p + e.yyx).x - scene(p - e.yyx).x)); }
float shadow(vec3 p, vec3 to, float far) { float t = .012, s = 1.; for (int i = 0; i < 26; i++) { vec3 q = p + to * t; if (q.y > .20 || t > far) break; float d = scene(q).x; s = min(s, 9. * d / t); if (s < .01) break; t += clamp(d, .007, .06); } return smoothstep(0., 1., s); }
float close(vec3 p) { float a = scene(p + vec3(0., .03, 0.)).x / .03, b = scene(p + vec3(0., .08, 0.)).x / .08; return clamp(.35 + .35 * a + .30 * b, 0., 1.); }
vec2 screen(vec3 w) { vec3 d = w - uEye; float z = dot(d, DOWN); return uMid + vec2(d.x, -dot(d, UP)) * uZoom / z; }

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; vec2 v = px - uMid; vec3 ray = normalize(DOWN * uZoom + vec3(1., 0., 0.) * v.x - UP * v.y); float t = (.20 - uEye.y) / ray.y; vec2 h = vec2(1., 0.); vec3 p;
  for (int i = 0; i < 70; i++) { p = uEye + ray * t; h = scene(p); if (h.x < .0007) break; float edge = abs(p.x - (floor(p.x / GAP) + .5) * GAP) + .05; t += min(h.x * .92, edge); }
  vec3 n = h.y < .5 ? vec3(0., 1., 0.) : normal(p), base; float gloss = .12, hard = 24.; int i = which(p.x); vec3 q = local(p, i), color = uColor[i];
  if (h.y < .5) { float plank = floor(p.z / .62 + 40.), run = p.x + hash(vec2(plank, 3.)) * 9., g = noise(vec2(run * 1.6, p.z * 26. + noise(vec2(run * 1.2, p.z * 3.)) * 5.)), pore = noise(vec2(run * 9., p.z * 190.)); base = mix(vec3(.115, .050, .026), vec3(.27, .130, .062), g * .75 + .25 * noise(vec2(run * .7, plank * 5.))) * (.72 + .4 * pore); float gap = abs(fract(p.z / .62) - .5) * .62; base *= smoothstep(.307, .301, gap) * .85 + .15; n = normalize(vec3((noise(p.xz * 3.) - .5) * .05, 1., (g - .5) * .07 + (pore - .5) * .05)); gloss = .85 * (.5 + .5 * g); hard = 90.; }
  else if (h.y < 1.5) {
    if (n.y > .8) { vec2 a = vec2(q.x + .5, q.z / .66 + .5), b = (a - vec2(.028, .042)) / vec2(.944, .916); vec3 card = vec3(.88, .81, .66); float inn = step(0., b.x) * step(b.x, 1.) * step(0., b.y) * step(b.y, 1.); base = card * (.94 + .08 * noise(q.xz * 160.)); if (inn > .5) { vec3 c = texture(uLabels, vec3(b, float(i))).rgb; base = mix(c, c * c * 1.1, .35) * (.95 + .10 * noise(q.xz * 220.)); } float rub = min(min(a.x, 1. - a.x), min(a.y, 1. - a.y) * .66); base = mix(base, vec3(.80, .74, .64), smoothstep(.016, .002, rub + (noise(q.xz * 34.) - .5) * .024) * .8); gloss = .30; hard = 40.; }
    else if (abs(n.z) > .6 && abs(q.y) < .052) { vec2 g = q.xy * 118.; g.x += mod(floor(g.y), 2.) * .5; base = vec3(.075, .036, .028) * (.6 + .9 * smoothstep(.42, .2, length(fract(g) - .5))); base = mix(base, vec3(.30, .20, .16), smoothstep(.72, .86, noise(vec2(q.x * 7., q.y * 120.))) * .55); }
    else base = mix(color, vec3(.7, .62, .5), .12) * (.9 + .15 * noise(q.xy * 90.));
  }
  else if (h.y < 2.5) base = (n.y > .5 && q.y > .02 ? vec3(.74, .67, .54) : mix(color, vec3(.72, .64, .50), .72)) * (.9 + .15 * noise(q.xz * 120.));
  else if (h.y < 3.5) base = vec3(.80, .60, .36) * (.75 + .4 * noise(vec2(q.x * 9., q.z * 260.)));
  else { base = color * (.75 + .5 * noise(q.xz * 420.)); gloss = .10; }
  base = pow(base, vec3(1.5));
  vec3 to = uFlame - p; float far = length(to); to /= far; vec3 half_ = normalize(to - ray); float fall = uPower / (.16 + far * far * 1.75), lit = max(dot(n, to), 0.) * (fall > .02 ? shadow(p + n * .002, to, far) : 0.), ao = close(p); vec3 fire = vec3(1., .60, .27);
  vec3 c = base * fire * lit * fall * 1.75; c += base * vec3(.10, .15, .30) * ao * (.30 + .5 * max(n.y, 0.)) * .42; c += fire * pow(max(dot(n, half_), 0.), hard) * gloss * fall * min(lit * 4., 1.) * .20; c += base * fire * fall * ao * .13;
  // The burning match, and what it does to the air
  vec2 f = screen(uFlame - vec3(0., .10, 0.)), d = px - f; float unit = uZoom / 3.1, live = min(uPower, 1.); vec2 dir = normalize(vec2(.60, .80)); float along = dot(d, dir), off = dot(d, vec2(-dir.y, dir.x)), thick = unit * .0125; if (along > -unit * .02) { float in_ = smoothstep(thick + .8, thick - .8, abs(off)); vec3 wood = vec3(.62, .40, .19) * (.55 + .45 * smoothstep(1., -1., off / thick)) * (.35 + 1.5 * exp(-along / (unit * .32))); wood = mix(vec3(.02, .014, .012) + vec3(.9, .22, .03) * smoothstep(.62, .9, noise(d * .22 + uTime)) * live, wood, smoothstep(.09, .16, along / unit + (noise(d * .3) - .5) * .03)); c = mix(c, wood, in_ * step(0., along + unit * .01)); } float head = length(d / vec2(1., 1.15)) - thick * 1.7; c = mix(c, vec3(.03, .015, .012) + vec3(1., .30, .05) * live * .5, smoothstep(.8, -.8, head));
  vec2 g = d / unit; float up = -g.y, tall = .30 * (.86 + .14 * sin(uTime * 7.3) * sin(uTime * 3.1)) * live, y = up / max(tall, .001); float bend = uLean * y * y * .20 + (noise(vec2(up * 7. - uTime * 3.2, uTime * .6)) - .5) * .07 * y; float x = abs(g.x - bend), w = .058 * sqrt(clamp(y + .16, 0., 1.)) * pow(clamp(1. - y, 0., 1.), .62) * 1.55; float body = smoothstep(w, w * .55, x) * step(-.16, y) * step(y, 1.) * live, core = smoothstep(w * .72, 0., x) * smoothstep(1., .25, y) * live;
  vec3 burn = mix(vec3(1.7, .46, .05), vec3(2.9, 2.2, 1.15), core); burn = mix(vec3(.10, .24, 1.0), burn, smoothstep(-.02, .26, y + core * .12)); c = mix(c, burn, body * mix(.6, 1., smoothstep(.0, .35, y))); float halo = length(g - vec2(bend * .4, -.10)); c += fire * live * (.34 * exp(-halo * 7.5) + .085 * exp(-halo * 2.2)) * min(uPower, 1.5);
  c = c / (1. + c * .32) * 1.18; c = pow(max(c, 0.), vec3(.4545 * 1.12)); c += (hash(gl_FragCoord.xy + fract(uTime) * 60.) - .5) * .022; o = vec4(c, 1.);
}\`;

// Softens the stairs along the edges
const SMOOTH = \`#version 300 es
precision highp float; out vec4 o; uniform sampler2D uPicture; uniform vec2 uPixel;
void main() {
  vec2 p = gl_FragCoord.xy * uPixel; vec3 w = vec3(.3, .59, .11), m = texture(uPicture, p).rgb; float a = dot(texture(uPicture, p + uPixel * vec2(-1., -1.)).rgb, w), b = dot(texture(uPicture, p + uPixel * vec2(1., -1.)).rgb, w), c = dot(texture(uPicture, p + uPixel * vec2(-1., 1.)).rgb, w), d = dot(texture(uPicture, p + uPixel).rgb, w), e = dot(m, w), low = min(e, min(min(a, b), min(c, d))), high = max(e, max(max(a, b), max(c, d)));
  if (high - low < max(.035, high * .10)) { o = vec4(m, 1.); return; }
  vec2 dir = vec2(-((a + b) - (c + d)), (a + c) - (b + d)); float least = 1. / (min(abs(dir.x), abs(dir.y)) + max((a + b + c + d) * .03, .008)); dir = clamp(dir * least, -8., 8.) * uPixel;
  vec3 near = .5 * (texture(uPicture, p + dir * -.1667).rgb + texture(uPicture, p + dir * .1667).rgb), wide = near * .5 + .25 * (texture(uPicture, p - dir * .5).rgb + texture(uPicture, p + dir * .5).rgb); float l = dot(wide, w); o = vec4(l < low || l > high ? near : wide, 1.);
}\`;

/* ----------------------------------- Table ---------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const DISTANCE = 3.1, LIFT = 0.42;

function table(root: HTMLElement, stage: HTMLElement, colors: string[]) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const build = (fragment: string) => { const p = gl.createProgram(); gl.bindAttribLocation(p, 0, 'at'); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); if (gl.getProgramParameter(p, gl.LINK_STATUS)) return p; console.error(gl.getProgramInfoLog(p) || 'The table could not be drawn'); return null; };
  const program = build(FRAGMENT), soft = build(SMOOTH); if (!program || !soft) return null; const picture = gl.createTexture(), frameOf = gl.createFramebuffer(), uPixel = gl.getUniformLocation(soft, 'uPixel'); gl.useProgram(soft); gl.uniform1i(gl.getUniformLocation(soft, 'uPicture'), 1);
  gl.useProgram(program); const u = Object.fromEntries(['uLabels', 'uColor', 'uFlame', 'uEye', 'uOpen', 'uCount', 'uTime', 'uPower', 'uZoom', 'uDpr', 'uLean', 'uSize', 'uMid'].map((k) => [k, gl.getUniformLocation(program, k)]));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const cards = [...root.querySelectorAll<HTMLElement>('.mb-card')], imgs = cards.map((c) => c.querySelector('img')!), n = cards.length, done = imgs.map(() => false), open = new Float32Array(8), LW = 1200, LH = 792;
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, gl.createTexture()); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 11, gl.RGBA8, LW, LH, n); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D_ARRAY, a, v);
  gl.uniform1f(u.uCount!, n); gl.uniform3fv(u.uColor!, new Float32Array(Array.from({ length: 8 }, (_, i) => { const c = parseInt((colors[i] ?? '#a33').replace('#', ''), 16); return [(c >> 16 & 255) / 255, (c >> 8 & 255) / 255, (c & 255) / 255]; }).flat()));
  let W = 1, H = 1, frame = 0, before = 0, time = 0, born = false, start = 0, at = 0, on = -1, seen = false, visible = false, dead = false, lean = 0, moved = -99, fx = 0.3, fz = 0.4, wx = 0, wy = 0;

  const develop = () => imgs.forEach((img, i) => { if (done[i] || !img.complete || !img.naturalWidth) return; const c = document.createElement('canvas'); c.width = LW; c.height = LH; const s = Math.max(LW / img.naturalWidth, LH / img.naturalHeight), w = img.naturalWidth * s, h = img.naturalHeight * s; c.getContext('2d')!.drawImage(img, (LW - w) / 2, (LH - h) / 2, w, h); try { gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, LW, LH, 1, gl.RGBA, gl.UNSIGNED_BYTE, c); } catch { root.dispatchEvent(new Event('mb-fail')); return; } gl.generateMipmap(gl.TEXTURE_2D_ARRAY); done[i] = true; });
  const view = () => { const upright = W < H * 0.95; return { upright, px: upright ? W * 0.68 : Math.min(W * 0.43, H * 0.70), mx: upright ? W * 0.40 : W * 0.54, my: upright ? H * 0.42 : H * 0.44 }; };
  /** Where a point of the window lies on the table, at the height of the flame. */
  const onTable = (x: number, y: number, height: number) => { const { px, mx, my } = view(), f = px * DISTANCE, vx = x - mx, vy = y - my, rx = vx, ry = -0.8575 * f - 0.5145 * vy, rz = -0.5145 * f + 0.8575 * vy, ex = at * GAP, ey = 0.8575 * DISTANCE, ez = 0.5145 * DISTANCE, t = (height - ey) / ry; return [ex + rx * t, ez + rz * t] as const; };

  const draw = (dt: number) => {
    const { upright, px, mx, my } = view(), age = time - start, strike = born ? clamp(age / 0.18) * (1 + 1.5 * Math.exp(-age * 4.5)) : 0, flicker = 1 + 0.05 * Math.sin(time * 11) * Math.sin(time * 4.3) + 0.035 * Math.sin(time * 23), free = time - moved < 2.5 && !upright, home = [at * GAP + (upright ? 0.16 : 0.30) + Math.sin(time * 0.7) * 0.03, (upright ? 0.46 : 0.42) + Math.sin(time * 0.9) * 0.02] as const, [gx, gz] = free ? onTable(wx, wy + px * 0.1, LIFT) : home, k = 1 - Math.exp(-dt * (free ? 9 : 4.5)), ox = fx; fx += (gx - fx) * k; fz += (gz - fz) * k; lean += (clamp((ox - fx) / Math.max(dt, 0.004) * 0.9, -1.2, 1.2) - lean) * (1 - Math.exp(-dt * 6));
    for (let i = 0; i < n; i++) { const to = born && age > 0.7 ? 0.36 * ease(1.35 - Math.abs(at - i) * 2.4) : 0; open[i]! += (to - open[i]!) * (1 - Math.exp(-dt * 5)); }
    gl.viewport(0, 0, canvas.width, canvas.height); gl.bindFramebuffer(gl.FRAMEBUFFER, frameOf); gl.useProgram(program); gl.uniform2f(u.uSize!, W, H); gl.uniform1f(u.uDpr!, canvas.width / W); gl.uniform2f(u.uMid!, mx, my); gl.uniform1f(u.uZoom!, px * DISTANCE); gl.uniform3f(u.uEye!, at * GAP, 0.8575 * DISTANCE, 0.5145 * DISTANCE); gl.uniform3f(u.uFlame!, fx, LIFT, fz); gl.uniform1f(u.uPower!, strike * flicker); gl.uniform1f(u.uLean!, lean); gl.uniform1f(u.uTime!, time % 500); gl.uniform1fv(u.uOpen!, open); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.useProgram(soft); gl.uniform2f(uPixel, 1 / canvas.width, 1 / canvas.height); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    const now = born && age > 0.35 && Math.abs(at - Math.round(at)) < 0.36 ? Math.round(at) : -1; if (now !== on) { on = now; cards.forEach((c, i) => c.toggleAttribute('data-on', i === on)); }
  };
  const reach = () => Math.max(1, root.offsetHeight - stage.clientHeight), goal = () => clamp(-root.getBoundingClientRect().top / reach()) * (n - 1), go = (k: number, behavior: ScrollBehavior) => window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + (reach() * k) / Math.max(1, n - 1), behavior });
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; develop(); if (!born && seen && (done[Math.round(goal())] || time > 4)) { born = true; start = time; at = goal(); fx = at * GAP + 0.3; root.dataset.begun = ''; }
    const raw = goal(), step = Math.floor(raw), to = step + ease((raw - step - 0.12) / 0.76) * 0.85 + (raw - step) * 0.15; at += (to - at) * (1 - Math.exp(-dt * 5)); if (Math.abs(to - at) < 2e-4) at = to; draw(dt); wake();
  };
  const wake = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; W = w; H = h; const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(1.7e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, picture); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v); gl.bindFramebuffer(gl.FRAMEBUFFER, frameOf); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, picture, 0); gl.activeTexture(gl.TEXTURE0); draw(0); };
  const under = (e: MouseEvent) => { const r = stage.getBoundingClientRect(), [x, z] = onTable(e.clientX - r.left, e.clientY - r.top, 0.17), k = Math.round(x / GAP); return k >= 0 && k < n && Math.abs(x - k * GAP) < 0.52 && Math.abs(z) < 0.38 ? k : -1; };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('mb-fail')), { signal }); root.dataset.live = ''; imgs.forEach((i) => { i.loading = 'eager'; }); stage.prepend(canvas); measure(); const sizes = new ResizeObserver(measure); sizes.observe(stage);
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.3) seen = true; before = performance.now(); wake(); }, { threshold: [0, 0.31] }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); wake(); }, { signal });
  stage.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = stage.getBoundingClientRect(); wx = e.clientX - r.left; wy = e.clientY - r.top; moved = time; canvas.style.cursor = under(e) >= 0 ? 'pointer' : ''; }, { signal }); stage.addEventListener('pointerleave', () => { moved = -99; }, { signal });
  canvas.addEventListener('click', (e) => { const k = under(e); if (k < 0) return; if (k === on) cards[k]!.querySelector('a')!.click(); else go(k, 'smooth'); }, { signal });
  root.addEventListener('focusin', (e) => { const el = e.target as HTMLElement, k = cards.findIndex((c) => c.contains(el)); if (k >= 0 && el.matches(':focus-visible')) go(k, 'instant'); }, { signal });
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); cards.forEach((c) => c.removeAttribute('data-on')); for (const k of ['live', 'begun']) delete root.dataset[k]; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function Matchboxes({ title = 'Places we helped light up', boxes = BOXES, className, style }: MatchboxesProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), id = useId(), list = boxes.slice(0, 8), key = JSON.stringify(list.map((b) => [b.color ?? '#a3222b', b.photo]));

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current) end = table(root.current, stage.current, (JSON.parse(key) as [string, string][]).map(([c]) => c)); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('mb-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('mb-fail', finish); finish(); };
  }, [key]);

  return (
    <section ref={root} className={\`mb\${className ? \` \${className}\` : ''}\`} style={{ '--mb-boxes': list.length, ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="mb-stage">
        <h2 id={\`\${id}t\`}>{title}</h2>
        <ul>{list.map((b) => (
          <li key={b.name} className="mb-card">
            <img src={b.photo} alt="" crossOrigin="anonymous" loading="lazy" onError={again} />
            <div><h3>{b.name}</h3><p>{b.text}</p><a href={b.link.href}>{b.link.label}</a></div>
          </li>
        ))}</ul>
      </div>
    </section>
  );
}

export default Matchboxes;
`;export{e as default};