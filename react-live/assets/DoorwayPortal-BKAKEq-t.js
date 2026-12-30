var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import './DoorwayPortal.css';

/* ---------------------------------- Props --------------------------------- */

export interface DoorwayPortalProps {
  /** One word in capitals. "|" is the door and stands for the letter I. "/" is where the word may break on narrow screens. */
  word?: string;
  /** The same word for screen readers and search engines. */
  label?: string;
  lead?: ReactNode;
  /** The button that opens the door and walks through it. */
  enter?: string;
  /** A plain link for people in a hurry. Pass null for none. */
  skip?: { label: string; href: string } | null;
  /** What waits on the other side. */
  inside?: { title: ReactNode; text?: ReactNode; action?: { label: string; href: string } };
  /** Your own content on the other side, for example a form. It replaces text and action. */
  children?: ReactNode;
  back?: string;
  onEnter?: () => void;
  /** Colour of the dark room. */
  room?: string;
  /** Colour of the letters and the door. */
  paint?: string;
  /** Strength of the wind, 0 to 2. */
  wind?: number;
  className?: string;
  style?: CSSProperties;
}

/* ---------------------------------- Shaders -------------------------------- */

const SUN = 'const vec3 SUN = vec3(.42, .25, -1.);';
const NOISE = \`
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }\`;

const FULL = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 1., 1.); }\`;

/* Sky, two rows of hills and the far end of the meadow */
const SKY = \`#version 300 es
precision highp float;
uniform vec4 uView; uniform vec2 uSize; out vec4 o; \${SUN} \${NOISE}
void main() {
  vec3 d = vec3((gl_FragCoord.x - uView.x) / uView.z, (gl_FragCoord.y - uView.y) / uView.z, -1.);
  float e = d.y, a = d.x, sun = max(0., dot(normalize(d), normalize(SUN)));
  vec3 c = mix(vec3(1., .83, .6), vec3(.62, .82, .8), smoothstep(.02, .34, e)); c = mix(c, vec3(.27, .6, .7), smoothstep(.28, .85, e));
  float cl = noise(vec2(a * 2.2 + 3., e * 13.)) * .6 + noise(vec2(a * 6., e * 34.)) * .4;
  c = mix(c, vec3(1., .93, .82), smoothstep(.5, .85, cl) * smoothstep(.06, .2, e) * .75);
  c += vec3(1., .72, .36) * (pow(sun, 14.) * .26 + pow(sun, 420.) * .5) + vec3(.5, .5, .4) * smoothstep(.9991, .99945, sun);
  float far = .075 + .035 * sin(a * 2.6 + .7) + .014 * sin(a * 7.3), near = .028 + .026 * sin(a * 3.4 + 3.4) + .007 * noise(vec2(a * 46., 1.));
  float w = fwidth(e) * 1.2;
  c = mix(c, mix(vec3(.55, .7, .62), vec3(.98, .8, .55), pow(sun, 7.) * .7), smoothstep(far + w, far - w, e));
  c = mix(c, mix(vec3(.27, .45, .3), vec3(.86, .7, .36), pow(sun, 9.) * .6), smoothstep(near + w, near - w, e));
  c = mix(c, mix(vec3(.5, .6, .24), vec3(.95, .82, .4), pow(sun, 6.) * .7), smoothstep(w, -w, e + .003));
  if (e < -.003) c *= .84 + .3 * noise(vec2(a / -e * .7, .5 / -e)) * smoothstep(-.004, -.03, e);
  o = vec4(mix(c, vec3(.16, .3, .1), smoothstep(-.02, -.3, e)), 1.);
}\`;

/* Grass: every blade comes from its number, nothing is stored */
const BLADES = \`#version 300 es
precision highp float;
uniform vec4 uProj; uniform vec3 uEye; uniform float uTime, uWind, uSpread, uCount, uDoor; uniform highp int uFlower;
out vec3 vCol; out vec2 vUv; \${SUN} \${NOISE}
uvec4 pcg(uvec4 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z; v ^= v >> 16u; v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z; return v; }
void main() {
  vec4 rnd = vec4(pcg(uvec4(gl_InstanceID, uFlower, 7, gl_InstanceID * 3 + 11)) >> 8u) / 16777216.; float r1 = rnd.x, r2 = rnd.y, r3 = rnd.z, r4 = rnd.w;
  float u = (float(gl_InstanceID) + r1) / uCount, deep = uFlower == 1 ? .8 + 13. * u * u : .12 + 38. * pow(u, 2.3);
  vec2 p = vec2((r2 * 2. - 1.) * (.9 + uSpread * deep), -deep);
  float trail = abs(p.x - .22 * sin(deep * .55) * smoothstep(1., 5., deep)), path = smoothstep(uDoor * .5, uDoor * 1.4 + .25, trail);
  float tall = (.2 + .34 * r3) * mix(.27, 1., path) * (1. + .35 * noise(p * .8));
  float gust = noise(p * vec2(.55, .4) + vec2(uTime * .55, uTime * .3)) * 2. - .7, sway = (gust * .5 + sin(uTime * 2.1 + r1 * 6.3 + p.x * 2.) * .1) * uWind;
  vec3 base = vec3(p.x, 0., p.y), pos; float haze = smoothstep(4., 24., deep);
  vec3 light = normalize(SUN), look = normalize(base + vec3(0., .4, 0.) - uEye); float back = pow(max(0., dot(look, light)), 3.);
  if (uFlower == 1) {
    vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; float size = (.017 + .017 * r4) * (1. + deep * .05) * step(.4, path), H = tall + .09;
    pos = base + vec3(sway * H * .9 + (r1 - .5) * .1, H, 0.) + vec3((q.x * cos(r2 * 6.) - q.y * sin(r2 * 6.)) * size, (q.x * sin(r2 * 6.) + q.y * cos(r2 * 6.)) * size * (.5 + .45 * r3), 0.); vUv = q;
    vCol = r3 < .55 ? vec3(.93, .24, .12) : r3 < .8 ? vec3(1., .95, .84) : vec3(1., .74, .16); vCol *= .82 + back * .6;
  } else {
    float t = float(gl_VertexID >> 1) / 4., side = float(gl_VertexID & 1) * 2. - 1., turn = (r4 - .5) * 2.4, lean = (r1 - .5) * .7 + sway;
    float wide = (.0062 + .0014 * deep) * (1. - t * t * .96);
    pos = base + vec3(lean * tall * t * t + side * wide * cos(turn), tall * t * (1. - .18 * lean * lean * t), side * wide * sin(turn) + (r2 - .5) * .2 * t * t * tall); vUv = vec2(side, t);
    vec3 low = vec3(.055, .15, .055), high = mix(vec3(.34, .52, .13), vec3(.68, .7, .25), r3 * .75 + gust * .22);
    vCol = mix(low, high, t * t * .6 + t * .4) + vec3(.62, .47, .1) * back * t * (.75 + r4 * .7); vCol = mix(vCol, mix(vec3(.5, .6, .24), vec3(.95, .82, .4), back * .7), haze * .85);
  }
  vec3 v = pos - uEye;
  gl_Position = vec4(uProj.x * v.x - uProj.z * v.z, uProj.y * v.y - uProj.w * v.z, -v.z * 1.0013 - .02, -v.z);
}\`;
const BLADE = \`#version 300 es
precision highp float; in vec3 vCol; in vec2 vUv; uniform highp int uFlower; out vec4 o;
void main() {
  if (uFlower == 1) { float r = length(vUv), a = atan(vUv.y, vUv.x), edge = .86 + .1 * sqrt(abs(cos(a * 2.))); if (r > edge) discard; o = vec4(mix(vCol * vec3(.3, .22, .2), vCol * (.72 + .36 * r + .1 * abs(cos(a * 2.))), smoothstep(.1, .3, r)), 1.); }
  else o = vec4(vCol * (.93 + .07 * vUv.x), 1.);
}\`;

/* The door leaf (a box) and its two knobs */
const LEAF = \`#version 300 es
precision highp float;
uniform vec4 uProj; uniform vec3 uEye; uniform float uDoor, uOpen; uniform highp int uKnob; out vec3 vPos, vNor, vSee;
const vec2 Q[6] = vec2[](vec2(0), vec2(1, 0), vec2(1), vec2(0), vec2(1), vec2(0, 1));
void main() {
  vec3 p, n; vec2 q = Q[gl_VertexID % 6];
  if (uKnob == 0) {
    int f = gl_VertexID / 6; vec2 c = q; float s = float(f & 1);
    if (f < 2) { p = vec3(c, s); n = vec3(0, 0, s * 2. - 1.); } else if (f < 4) { p = vec3(s, c); n = vec3(s * 2. - 1., 0, 0); } else { p = vec3(c.x, s, c.y); n = vec3(0, s * 2. - 1., 0); }
    p = vec3(p.x * (uDoor - .012) + .006, p.y * 1.988 + .006, p.z * .055 - .06);
  } else {
    int cell = gl_VertexID / 6; float u = (float(cell % 14) + q.x) / 14. * 6.28319, v = (float((cell / 14) % 8) + q.y) / 8. * 3.14159; float s = cell / 112 == 0 ? 1. : -1.;
    n = vec3(cos(u) * sin(v), cos(v), sin(u) * sin(v)); p = vec3(uDoor * .86, .98, -.0325 + s * .072) + n * vec3(.036, .036, .03);
  }
  vPos = p; float c = cos(uOpen), s = sin(uOpen); // the hinge is on the left, the door opens away from us
  vec3 w = vec3(p.x * c + p.z * s - uDoor * .5, p.y, -p.x * s + p.z * c); vNor = vec3(n.x * c + n.z * s, n.y, -n.x * s + n.z * c);
  vec3 v = w - uEye; vSee = v; gl_Position = vec4(uProj.x * v.x - uProj.z * v.z, uProj.y * v.y - uProj.w * v.z, -v.z * 1.0013 - .02, -v.z);
}\`;
const WOOD = \`#version 300 es
precision highp float; in vec3 vPos, vNor, vSee; uniform vec3 uPaint; uniform float uDoor, uOpen; uniform highp int uKnob; out vec4 o; \${SUN}
float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
void main() {
  vec3 n = normalize(vNor), l = normalize(SUN), see = normalize(vSee); float day = smoothstep(.0, .6, uOpen);
  if (uKnob == 1) { vec3 r = reflect(see, n); float k = smoothstep(.1, .9, dot(r, l)); o = vec4(mix(vec3(.2, .11, .04), vec3(.95, .7, .3), .25 + .5 * smoothstep(-.4, .9, r.y)) + vec3(1., .8, .45) * k * day, 1.); return; }
  float shade = 1.;
  if (abs(vPos.z + .0325) > .026) { // raised frames around two sunken panels
    vec2 c = vec2(vPos.x - uDoor * .5, vPos.y), half1 = vec2(uDoor * .5 - .105, .4); float d = min(box(c - vec2(0, .55), half1), box(c - vec2(0, 1.42), vec2(half1.x, .44)));
    vec2 g = vec2(dFdx(d), dFdy(d)); float rim = smoothstep(.03, .02, abs(d + .012)); g = normalize(g + 1e-6);
    shade = 1. - .05 * step(d, -.03) + rim * dot(g, normalize(vec2(-.5, .85))) * -.2;
  }
  float face = max(0., dot(n, l)), room = .5 + .5 * max(0., n.z);
  vec3 c = uPaint * shade * (room * .93 + vec3(1., .8, .52) * face * day * 1.1 + vec3(.3, .38, .16) * max(0., -n.z) * day);
  o = vec4(mix(c, c * vec3(.82, .9, .7), smoothstep(.5, 0., vPos.y) * day * .35), 1.);
}\`;

/* The dark room: a plaster wall, a wooden floor and the light that comes in */
const ROOM = \`#version 300 es
precision highp float;
uniform vec4 uView; uniform vec3 uEye, uRoom; uniform float uDoor, uOpen, uTime, uWind, uReach; out vec4 o; \${SUN} \${NOISE}
void main() {
  vec3 d = vec3((gl_FragCoord.x - uView.x) / uView.z, (gl_FragCoord.y - uView.y) / uView.z, -1.);
  float w = uDoor * .5, s = sin(uOpen), c = cos(uOpen), gap = s * uDoor / (abs(c) + s + .25);
  vec3 p = uEye + d * uEye.z, warm = vec3(1., .74, .42), col;
  if (p.y >= 0.) {
    float px = uEye.z / uView.z, e = max(abs(p.x) - w, p.y - 2.), hole = smoothstep(-px, px, e);
    float grain = noise(p.xy * 9.) * .5 + noise(p.xy * 31.) * .3 + noise(p.xy * 95.) * .2, r = length(vec2(max(abs(p.x) - w, 0.), max(p.y - 2., 0.)));
    col = uRoom * (.74 + .34 * grain) * (1. - .32 * smoothstep(1.2, 4.5, abs(p.x)));
    col += uRoom * warm * gap * (exp(-r * 2.6) * 1.6 + exp(-p.y * 1.7) * exp(-abs(p.x + .25) * .8) * 1.5);
    float frame = smoothstep(.075 + px, .075 - px, e); // the door frame, with light on its inner edge
    col = mix(col, uRoom * .5 + warm * exp(-max(e, 0.) * 70.) * (.1 + gap * .9), frame);
    col *= 1. - .35 * exp(-p.y * 26.) * (1. - frame);
    o = vec4(col, 1.) * hole;
    return;
  }
  p = uEye + d * (uEye.y / -d.y);
  float board = p.x / .19, id = floor(board), along = p.z * .55 + hash(vec2(id, 3.)) * 7., fw = fwidth(board);
  float seam = smoothstep(.035 + fw, .0, abs(fract(board) - .5) * -1. + .5), end = smoothstep(.012 + fwidth(along), 0., abs(fract(along) - .5) * -1. + .5);
  float grain = noise(vec2(p.x * 90., p.z * 3.5 + id * 9.)) * .6 + noise(vec2(p.x * 28., p.z * 1.4 + id * 5.)) * .4;
  vec3 wood = uRoom * (.62 + .3 * hash(vec2(id, floor(along))) + .38 * grain) * (1. - .55 * max(seam, end));
  float soft = .012 + p.z * .035, x = p.x + SUN.x * p.z, y = SUN.y * p.z;
  float lit = smoothstep(-w - soft, -w + soft, x) * smoothstep(w + soft, w - soft, x), den = c - SUN.x * s;
  if (den > .001) lit *= smoothstep(uDoor - soft * 2., uDoor + soft * 2., (x + w) / den); // what the open door still hides
  float blades = noise(vec2(x * 24. + sin(uTime * 1.3 + p.z * 2.) * uWind * .7, p.z * 1.6 - uTime * .2)) ; // grass in front of the sun
  lit *= mix(1., smoothstep(.12, .62, blades), smoothstep(1.7, .1, p.z) * .55);
  lit *= smoothstep(uReach, uReach * .45, p.z); // the light may have to end before the text
  float r = length(vec2(max(abs(p.x) - w, 0.), p.z));
  col = wood * (.7 + warm * gap * 2.2 * exp(-r * 1.3)) + (wood * 3. + .12) * vec3(1., .84, .58) * lit * 1.3;
  col += warm * gap * .22 * exp(-abs(p.x) * 5. / (1. + p.z)) * exp(-p.z * .7); // a dull reflection of the opening
  o = vec4(col, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const linear = (css: string) => {
  const g = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!g) return [0.2, 0.12, 0.08];
  g.fillStyle = css; g.fillRect(0, 0, 1, 1);
  return Array.from(g.getImageData(0, 0, 1, 1).data.slice(0, 3), (v) => v / 255);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => { const x = Math.max(0, Math.min(1, t)); return x * x * x * (x * (x * 6 - 15) + 10); };

interface Live { room: string; paint: string; wind: number }
interface Hooks { fail: () => void; arrive: (inside: boolean) => void }

function createDoor(root: HTMLElement, word: HTMLElement, gap: HTMLElement, host: HTMLElement, live: { current: Live }, hooks: Hooks) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const stop = new AbortController(), signal = stop.signal, calm = matchMedia('(prefers-reduced-motion: reduce)');
  const program = (vs: string, fs: string) => {
    const p = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p) || 'The door could not be drawn'); return null; }
    const at = new Map<string, WebGLUniformLocation | null>();
    return { use: () => gl.useProgram(p), u: (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(p, n)); return at.get(n) ?? null; } };
  };
  const sky = program(FULL, SKY), grass = program(BLADES, BLADE), leaf = program(LEAF, WOOD), room = program(FULL, ROOM);
  if (!sky || !grass || !leaf || !room) { gl.getExtension('WEBGL_lose_context')?.loseContext(); return null; }
  host.append(canvas); gl.bindVertexArray(gl.createVertexArray());

  const D = 4.2; // how far you stand from the door; the door is 2 high
  let reach = 9, W = 1, H = 1, dpr = 1, U = 200, doorX = 0, base = 0, doorW = 0.7, colors = { room: [0, 0, 0], paint: [1, 1, 1], key: '' };
  let frame = 0, before = 0, time = 4, visible = true, dead = false, slow = 0, quality = 1;
  let open = 0.1, turn = 0, eager = false, walk = 0, goal = 0, near = 0;
  const look = { x: 0, y: 0, tx: 0, ty: 0 };

  const size = () => {
    word.style.transform = '';
    const r = root.getBoundingClientRect(), g = gap.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height); U = Math.max(1, g.height / 2); doorX = g.left - r.left + g.width / 2; base = g.bottom - r.top; doorW = g.width / U;
    const text = root.querySelector('.dp-foot > p')?.getBoundingClientRect(), drop = text ? Math.max(0.1, (text.top - r.top - base) / U) : 9;
    reach = text && text.right - r.left > doorX - W * 0.27 ? (D * drop) / (1.02 + drop) : 9; // the light stops before it reaches the text
    dpr = Math.min(devicePixelRatio || 1, 1.6, Math.sqrt(3.2e6 / (W * H))) * quality;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    word.style.transformOrigin = \`\${doorX - (word.offsetLeft)}px \${base - word.offsetTop}px\`;
  };

  const draw = () => {
    const key = live.current.room + live.current.paint;
    if (key !== colors.key) colors = { room: linear(live.current.room), paint: linear(live.current.paint), key };
    const t = smooth(walk), f = U * D, eyeX = look.x * (1 - t), eyeY = mix(1.02 + look.y, 1.16, t) + Math.sin(walk * Math.PI * 5) * 0.018 * Math.sin(walk * Math.PI), eyeZ = mix(D, -2.6, t);
    // While you stand still the wall is a fixed window; on the way the view turns to the middle
    const turnIn = smooth(walk * 1.15), px = mix(doorX + eyeX * U, W / 2, turnIn), py = mix(base - eyeY * U, H * 0.56, turnIn);
    const lens = mix(f, Math.max(f, W * 0.62), turnIn);
    const view = [px * dpr, (H - py) * dpr, lens * dpr] as const, proj = [(2 * lens) / W, (2 * lens) / H, (2 * px) / W - 1, 1 - (2 * py) / H] as const;
    const inRoom = eyeZ > 0.03, wind = live.current.wind;
    gl.viewport(0, 0, canvas.width, canvas.height); gl.disable(gl.SCISSOR_TEST); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT);
    if (inRoom) { // outside is drawn only where the door lets you see it
      const s = lens / eyeZ, x = px + (-doorW / 2 - eyeX) * s, w = doorW * s, bottom = py + eyeY * s, h = 2 * s;
      gl.enable(gl.SCISSOR_TEST); gl.scissor(Math.floor((x - 2) * dpr), Math.floor((H - bottom - 2) * dpr), Math.ceil((w + 4) * dpr), Math.ceil((h + 4) * dpr));
    }
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    sky.use(); gl.uniform4f(sky.u('uView'), ...view, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.DEPTH_TEST);
    leaf.use(); gl.uniform4f(leaf.u('uProj'), ...proj); gl.uniform3f(leaf.u('uEye'), eyeX, eyeY, eyeZ); gl.uniform1f(leaf.u('uDoor'), doorW); gl.uniform1f(leaf.u('uOpen'), open); gl.uniform3f(leaf.u('uPaint'), ...(colors.paint as [number, number, number]));
    if (inRoom) { gl.uniform1i(leaf.u('uKnob'), 0); gl.drawArrays(gl.TRIANGLES, 0, 36); gl.uniform1i(leaf.u('uKnob'), 1); gl.drawArrays(gl.TRIANGLES, 0, 1344); }
    grass.use(); gl.uniform4f(grass.u('uProj'), ...proj); gl.uniform3f(grass.u('uEye'), eyeX, eyeY, eyeZ); gl.uniform1f(grass.u('uTime'), time); gl.uniform1f(grass.u('uWind'), wind); gl.uniform1f(grass.u('uDoor'), doorW);
    const wide = (W / lens) * 0.62, blades = Math.round((W < 700 ? 15000 : 30000) * quality);
    gl.uniform1f(grass.u('uSpread'), wide); gl.uniform1i(grass.u('uFlower'), 0); gl.uniform1f(grass.u('uCount'), blades); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 10, blades);
    gl.uniform1i(grass.u('uFlower'), 1); gl.uniform1f(grass.u('uCount'), 1500); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 1500);
    if (inRoom) {
      gl.disable(gl.SCISSOR_TEST); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      room.use(); gl.uniform4f(room.u('uView'), ...view, 0); gl.uniform3f(room.u('uEye'), eyeX, eyeY, eyeZ); gl.uniform3f(room.u('uRoom'), ...(colors.room as [number, number, number])); gl.uniform1f(room.u('uReach'), reach); gl.uniform1f(room.u('uDoor'), doorW); gl.uniform1f(room.u('uOpen'), open); gl.uniform1f(room.u('uTime'), time); gl.uniform1f(room.u('uWind'), wind);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    // The letters are painted on the wall, so they grow with it
    if (walk <= 0) word.style.transform = '';
    else if (inRoom) { const s = lens / eyeZ / U; word.style.transform = \`translate(\${px - eyeX * U * s - doorX}px,\${py + eyeY * U * s - base}px) scale(\${s})\`; }
    word.style.visibility = inRoom && eyeZ > 0.5 ? '' : 'hidden';
  };

  const tick = (now: number) => {
    const gone = (now - before) / 1000, dt = Math.min(gone, 1 / 20);
    before = now; frame = 0; time += dt;
    // A slow graphics card gets fewer pixels and fewer blades
    if (gone < 0.2) slow = slow * 0.95 + gone * 0.05;
    if (slow > 0.03 && quality > 0.55 && walk === 0) { quality *= 0.8; slow = 0.016; size(); }
    const ease = 1 - Math.exp(-dt * 5);
    look.x += (look.tx - look.x) * ease; look.y += (look.ty - look.y) * ease;
    const want = goal || walk > 0.02 ? 1.72 : eager ? 1.08 : 0.56 + near * 0.4 + Math.sin(time * 0.6) * 0.035;
    turn = (turn + (want - open) * (goal ? 9 : 14) * dt) * Math.exp(-(goal ? 4.4 : 5.2) * dt); open += turn * dt;
    if (walk !== goal) { const next = walk + Math.sign(goal - walk) * (dt / 2.7); walk = goal ? Math.min(1, next) : Math.max(0, next); if (walk === goal) hooks.arrive(goal === 1); }
    draw(); run();
  };
  const run = () => { if (!frame && visible && !dead && !document.hidden && !calm.matches) frame = requestAnimationFrame((t) => { if (!before || t - before > 500) before = t; tick(t); }); };
  const still = () => { cancelAnimationFrame(frame); frame = 0; open = goal ? 1.72 : 0.85; walk = goal; look.x = look.y = 0; draw(); };
  const refresh = () => { if (dead) return; size(); if (calm.matches) still(); else { draw(); run(); } };

  root.addEventListener('pointermove', (e) => {
    const r = root.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    look.tx = Math.max(-1, Math.min(1, (x - doorX) / (W * 0.6))) * 0.62; look.ty = Math.max(-1, Math.min(1, (y - H / 2) / H)) * -0.22;
    near = Math.max(0, 1 - Math.hypot(x - doorX, (y - base + U) * 0.6) / (W * 0.4));
  }, { signal, passive: true });
  root.addEventListener('pointerleave', () => { look.tx = look.ty = near = 0; }, { signal });
  calm.addEventListener('change', refresh, { signal });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  canvas.addEventListener('webglcontextlost', () => { dead = true; cancelAnimationFrame(frame); canvas.remove(); word.style.transform = word.style.visibility = ''; hooks.fail(); }, { signal });
  document.fonts?.addEventListener('loadingdone', refresh, { signal }); void document.fonts?.ready.then(refresh);
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } });
  seen.observe(root);
  const watch = new ResizeObserver(refresh); watch.observe(root); watch.observe(gap);

  return {
    refresh: () => { if (calm.matches && !dead) draw(); },
    eager: (v: boolean) => { eager = v; },
    go(inside: boolean) { goal = inside ? 1 : 0; if (dead || calm.matches) { if (!dead) still(); hooks.arrive(inside); } else run(); },
    destroy() {
      dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame);
      gl.getExtension('WEBGL_lose_context')?.loseContext(); canvas.remove(); word.style.transform = word.style.visibility = '';
    },
  };
}

/* -------------------------------- Component -------------------------------- */

export function DoorwayPortal({
  word = 'OUT/S|DE', label = 'Outside', lead = 'Your desk will still be there on Monday. Forty meadows, one hut in each, no signal in most.',
  enter = 'Go through', skip = { label: 'Just show me the dates', href: '#dates' },
  inside = { title: 'Smell that?', text: 'Huts are free from Friday. Bring boots and one good book.', action: { label: 'Pick a weekend', href: '#dates' } },
  children, back = 'Back indoors', onEnter, room = '#3d2417', paint = '#f6e9d2', wind = 1, className, style,
}: DoorwayPortalProps) {
  const root = useRef<HTMLElement>(null), letters = useRef<HTMLHeadingElement>(null), gap = useRef<HTMLButtonElement>(null), host = useRef<HTMLDivElement>(null), title = useRef<HTMLHeadingElement>(null), button = useRef<HTMLButtonElement>(null);
  const door = useRef<ReturnType<typeof createDoor>>(null), live = useRef<Live>({ room, paint, wind });
  const [place, setPlace] = useState<'room' | 'way' | 'meadow'>('room'), [flat, setFlat] = useState(false);
  useEffect(() => { live.current = { room, paint, wind }; door.current?.refresh(); }, [room, paint, wind]);

  useEffect(() => {
    if (!root.current || !letters.current || !gap.current || !host.current) return;
    door.current = createDoor(root.current, letters.current, gap.current, host.current, live, { fail: () => setFlat(true), arrive: (v) => setPlace(v ? 'meadow' : 'room') });
    setFlat(!door.current);
    return () => { door.current?.destroy(); door.current = null; };
  }, [word]);

  const went = useRef(false);
  useEffect(() => {
    if (place === 'meadow') { went.current = true; title.current?.focus({ preventScroll: true }); }
    else if (place === 'room' && went.current) { went.current = false; button.current?.focus({ preventScroll: true }); }
  }, [place]);

  const go = (v: boolean) => { if (place === 'way') return; if (v) onEnter?.(); if (!door.current) { setPlace(v ? 'meadow' : 'room'); return; } setPlace('way'); door.current.go(v); };
  const lines = word.split('/'), count = (s: string) => [...s].reduce((n, c) => n + (c === '|' ? 0.92 : 1), 0);
  const vars = { '--dp-room': room, '--dp-paint': paint, '--_all': count(lines.join('')), '--_most': Math.max(...lines.map(count)), '--_lines': lines.length, ...style } as CSSProperties;

  return (
    <section ref={root} className={['dp', className].filter(Boolean).join(' ')} style={vars} data-place={place} data-flat={flat || undefined}
      onKeyDown={(e) => { if (e.key === 'Escape' && place === 'meadow') go(false); }}>
      <div ref={host} className="dp-view" aria-hidden="true" />
      <div className="dp-room" inert={place !== 'room'}>
        <h2 ref={letters} className="dp-word">
          <span className="dp-sr">{label}</span>
          {lines.map((line, i) => (
            <span key={i} className="dp-line" aria-hidden="true">
              {[...line].map((c, k) => c === '|'
                ? <button key={k} ref={gap} type="button" className="dp-door" tabIndex={-1} onClick={() => go(true)} onPointerEnter={() => door.current?.eager(true)} onPointerLeave={() => door.current?.eager(false)} />
                : <span key={k}>{c}</span>)}
            </span>
          ))}
        </h2>
        <div className="dp-foot">
          <p>{lead}</p>
          <div className="dp-do">
            {skip && <a href={skip.href}>{skip.label}</a>}
            <button ref={button} type="button" onClick={() => go(true)} onPointerEnter={() => door.current?.eager(true)} onPointerLeave={() => door.current?.eager(false)} onFocus={() => door.current?.eager(true)} onBlur={() => door.current?.eager(false)}>{enter}</button>
          </div>
        </div>
      </div>
      <div className="dp-inside" inert={place !== 'meadow'}>
        <h3 ref={title} tabIndex={-1}>{inside.title}</h3>
        {children ?? <>{inside.text && <p>{inside.text}</p>}{inside.action && <a className="dp-main" href={inside.action.href}>{inside.action.label}</a>}</>}
        <button type="button" className="dp-back" onClick={() => go(false)}>{back}</button>
      </div>
    </section>
  );
}

export default DoorwayPortal;
`;export{e as default};