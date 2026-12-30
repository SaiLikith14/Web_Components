var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import './HoloCollectible.css';

/* ---------------------------------- Props --------------------------------- */

export interface Creature {
  /** Where the iridescence starts on the colour wheel, 0 to 1. */
  hue?: number;
  /** Length of the horn, 0 (none) to 1.4. */
  horn?: number;
  /** Width of the body, 0.8 to 1.2. */
  girth?: number;
  /** Gold marks on the wing cases, 0 to 1. */
  spots?: number;
}

export interface HoloCollectibleProps {
  name?: string;
  /** Small text opposite the name, for example "07 / 24". */
  number?: string;
  /** Up to three short facts under the name. */
  facts?: { label: string; value: string }[];
  /** What the back of the card says. */
  children?: ReactNode;
  /** The beetle behind the glass. Ignored when \`image\` is set. */
  creature?: Creature;
  /** Your own picture in the window instead. Another domain must allow it with CORS. */
  image?: string;
  /** Describes the picture or the creature for screen readers. */
  alt?: string;
  /** Strength of the rainbow in the foil, 0 to 2. */
  foil?: number;
  /** How deep the space behind the window is, 0.2 to 1.4. */
  depth?: number;
  /** Largest tilt in degrees under the pointer. */
  tilt?: number;
  /** Colour of the card stock. */
  stock?: string;
  onFlip?: (showsBack: boolean) => void;
  className?: string;
  style?: CSSProperties;
}

/* --------------------------------- Shaders -------------------------------- */

const VERTEX = \`#version 300 es
in vec2 p; out vec2 vUv; void main() { vUv = p; gl_Position = vec4(p, 0., 1.); }\`;

// The card is the plane z = 0, one unit to each side and 1.4 up and down. The eye really moves around it,
// so what lies behind the window shifts, and the foil sends another colour to every place.
const FRAGMENT = \`#version 300 es
precision highp float;
in vec2 vUv;
uniform vec3 uEye, uStock;
uniform vec4 uBug; // hue, horn, girth, spots
uniform float uBack, uFoil, uDepth, uHasImage, uImageRatio, uPx;
uniform sampler2D uImage;
out vec4 outColor;

const vec3 LIGHT = normalize(vec3(-.45, .8, .9));
const vec3 BUG = vec3(0., .3, -.2);
const float SIZE = .74;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float egg(vec3 p, vec3 r) { float a = length(p / r), b = length(p / (r * r)); return a * (a - 1.) / max(b, 1e-4); }
float rod(vec3 p, vec3 a, vec3 b, float r, float s) { vec3 q = p - a, d = b - a; float h = clamp(dot(q, d) / dot(d, d), 0., 1.); return length(q - d * h) - mix(r, s, h); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }

/* A beetle, facing up. Returns the distance and what it is: 1 wing cases, 2 chest and head, 3 legs and horn. */
vec2 beetle(vec3 p) {
  float side = p.x;
  p.x = abs(p.x);
  float w = uBug.z;
  vec3 e = p - vec3(0., -.24, .02);
  float d = egg(e, vec3(.45 * w, .6, .3));
  float across = asin(clamp(e.x / (.45 * w * sqrt(max(1. - e.y * e.y / .36, .02))), -1., 1.));
  d += .007 * smoothstep(.2, .0, abs(sin(across * 9.))) * smoothstep(.62, .3, abs(e.y)) + .02 * exp(-p.x * p.x * 2600.);
  vec2 r = vec2(d, 1.);
  float c = egg(p - vec3(0., .41, .01), vec3(.36 * w, .2, .23)) + .006 * smoothstep(.02, 0., abs(p.y - .3));
  c = smin(c, egg(p - vec3(0., .64, -.02), vec3(.17, .14, .12)), .03);
  c = smin(c, length(p - vec3(.13, .69, .03)) - .042, .012);
  if (c < r.x) r = vec2(c, 2.);
  float h = uBug.y, l = 1e3;
  if (h > .02) {
    vec3 a = vec3(0., .72, .04), b = vec3(0., .72 + .22 * h, .1 + .16 * h), t = vec3(0., .72 + .36 * h, .12 + .4 * h);
    l = smin(rod(p, a, b, .055, .036), rod(p, b, t, .036, .026), .03);
    l = smin(l, rod(p, t, t + vec3(.085, .07, .08) * h, .026, .009), .02);
  }
  l = min(l, rod(p, vec3(.26 * w, .46, -.06), vec3(.56, .6, .02), .05, .034));
  l = min(l, rod(p, vec3(.56, .6, .02), vec3(.68, .92, -.1), .034, .018));
  l = min(l, rod(p, vec3(.68, .92, -.1), vec3(.6, 1.1, -.14), .014, .008));
  l = min(l, rod(p, vec3(.34 * w, .14, -.08), vec3(.7, .12, .04), .05, .034));
  l = min(l, rod(p, vec3(.7, .12, .04), vec3(.92, -.14, -.12), .034, .017));
  l = min(l, rod(p, vec3(.92, -.14, -.12), vec3(.98, -.34, -.15), .014, .008));
  l = min(l, rod(p, vec3(.3 * w, -.1, -.1), vec3(.64, -.4, .03), .052, .034));
  l = min(l, rod(p, vec3(.64, -.4, .03), vec3(.74, -.82, -.12), .034, .017));
  l = min(l, rod(p, vec3(.74, -.82, -.12), vec3(.68, -1.02, -.15), .014, .008));
  l = min(l, rod(p, vec3(.1, .74, .0), vec3(.3, .9, .08), .012, .009));
  l = min(l, length(p - vec3(.32, .915, .09)) - .032);
  if (l < r.x) r = vec2(l, 3.);
  return r;
}
vec2 scene(vec3 p) { vec2 r = beetle((p - BUG) / SIZE); r.x *= SIZE * .7; return r; }
vec3 normal(vec3 p) {
  const vec2 e = vec2(1., -1.) * .0016;
  return normalize(e.xyy * scene(p + e.xyy).x + e.yyx * scene(p + e.yyx).x + e.yxy * scene(p + e.yxy).x + e.xxx * scene(p + e.xxx).x);
}

/* Light split by fine grooves: the path difference picks the wavelength, and several orders add up. */
vec3 spectrum(float w) { vec3 x = (w - vec3(.64, .54, .45)) / vec3(.075, .065, .05); return exp(-x * x); }
vec3 grating(vec2 groove, vec3 v, float pitch) {
  float u = abs(dot((v + LIGHT).xy, groove)) * pitch;
  vec3 c = vec3(0.);
  for (float n = 1.; n < 6.; n++) c += spectrum(u / n) / (.6 + n * .4);
  return c;
}

vec3 room(vec3 d) {
  float top = smoothstep(.35, .8, d.y + .25 * d.x), strip = smoothstep(.05, .0, abs(d.x + .48) - .1) * smoothstep(-.6, .1, d.y);
  return vec3(.05, .055, .06) + vec3(1.25) * top * smoothstep(-.1, .5, d.z) + vec3(1.1) * strip + vec3(.22) * smoothstep(-.2, -.9, d.y);
}
vec3 film(float x) { return .5 + .5 * cos(6.2832 * (x + vec3(0., .33, .62))); }

vec3 shell(vec3 p, vec3 rd, float id) {
  vec3 n = normal(p), v = -rd, q = (p - BUG) / SIZE;
  float facing = max(dot(n, v), 0.), lit = max(dot(n, LIGHT), 0.);
  vec3 r = reflect(rd, n), c = film(uBug.x + (1. - facing) * .42 + q.y * .07 + (id == 2. ? .1 : 0.));
  c = pow(c, vec3(2.4));
  float gold = 0.;
  if (id == 3.) c = mix(vec3(.3, .29, .28), c, .3);
  if (id == 1. && uBug.w > .01) {
    vec2 g = vec2(abs(q.x) * 7.4, q.y * 5.4 + .4), f = fract(g) - .5;
    float on = smoothstep(.3, .24, length(f)) * step(.45, hash(floor(g) + 3.)) * step(floor(g).x, 2.);
    gold = on * uBug.w;
    c = mix(c, vec3(1., .66, .2), gold);
  }
  float rim = pow(1. - facing, 4.);
  vec3 o = vec3(.55, .33, .07) * gold * (.35 + lit) + c * (.02 + .2 * lit) * (id == 3. ? .3 : 1.) + mix(c, vec3(1.), .07 + rim * .55) * room(r) * (1. + rim);
  o += vec3(1.) * pow(max(dot(r, LIGHT), 0.), 90.) * 1.6;
  return o;
}

vec3 cover(vec2 p, vec3 v) { // the picture prop, fitted to the window
  vec2 q = p / vec2(.88, .98) * .5 + .5;
  float ratio = .88 / .98;
  vec2 s = uImageRatio > ratio ? vec2(ratio / uImageRatio, 1.) : vec2(1., uImageRatio / ratio);
  vec3 c = pow(texture(uImage, (q - .5) * s * .92 + .5).rgb, vec3(2.2));
  float l = dot(c, vec3(.3, .6, .1));
  vec2 g = normalize(vec2(sin(p.y * 5. + p.x * 2.), cos(p.x * 4.)));
  return c + grating(g, v, 1.5) * uFoil * .5 * smoothstep(.08, .7, l);
}

void main() {
  vec2 p = vUv * vec2(1., 1.4);
  if (uBack > .5) p.x = -p.x;
  vec3 at = vec3(p, 0.), rd = normalize(at - uEye), v = -rd;
  float cardEdge = box(p, vec2(1., 1.4), .1), win = box(p - vec2(0., .34), vec2(.9, .97), .05);
  vec3 c;

  // Foil: rings of grooves with an engraved line pattern
  vec2 q = p - vec2(0., .34);
  float a = atan(q.y, q.x), wave = length(q) * 22. + sin(a * 12.) * 1.2;
  vec2 groove = normalize(vec2(cos(a + .5 * sin(wave)), sin(a + .5 * sin(wave))));
  float line = smoothstep(.0, .5, abs(fract(wave * .8) - .5));
  float sheen = pow(max(1. - abs(dot(reflect(rd, vec3(0., 0., 1.)), normalize(vec3(.35, .55, -.0))) - .12), 0.), 9.);
  vec3 foil = vec3(.2, .205, .21) + vec3(.55) * sheen + grating(groove, v, 1.9 + .5 * line) * uFoil * .95;
  foil *= .72 + .28 * line;

  if (uBack > .5) {
    // The back: the burst fills the card, with a dark field for the text
    float field = box(p, vec2(.84, 1.24), .05);
    vec3 inner = uStock + foil * .035 * smoothstep(.35, .5, abs(fract(wave * .4) - .5));
    c = mix(inner, foil, smoothstep(-uPx, uPx, field));
  } else {
    c = mix(uStock, foil, smoothstep(-uPx, uPx, box(p, vec2(.92, 1.33), .06)));
    // Fine foil line round the window
    c = mix(c, foil * 1.25, 1. - smoothstep(.0, uPx * 1.5, abs(win) - .008));
    if (win < 0.) {
      if (uHasImage > .5) {
        vec3 hit = at + rd * (uDepth * .25 / max(-rd.z, .2));
        c = cover(hit.xy - vec2(0., .34), v);
      } else {
        // Into the box: back wall or side walls, whichever comes first
        float tb = uDepth / max(-rd.z, .05);
        vec2 lim = vec2(.9, .97) , ts = (sign(rd.xy) * lim - q) / (rd.xy + sign(rd.xy) * 1e-4);
        float t = min(tb, min(ts.x, ts.y));
        vec3 h = at + rd * t; vec2 b = h.xy - vec2(0., .28);
        float far = length(b), ang = atan(b.y, b.x);
        if (t == tb) {
          float ray = floor(ang / 6.2832 * 180.), alt = mod(ray, 2.);
          vec2 g = normalize(vec2(cos(ang + (alt - .5) * .9), sin(ang + (alt - .5) * .9)));
          vec3 split = grating(g, v, 1.5 + alt * .35);
          split = mix(vec3(dot(split, vec3(.33))), split, .62);
          c = uStock * .8 + split * uFoil * (.2 - .11 * alt) * smoothstep(.1, .9, far);
          float sh = 1., s = .05; // the shadow of the beetle
          for (int i = 0; i < 18; i++) { float d = scene(h + LIGHT * s).x; sh = min(sh, 7. * d / s); s += clamp(d, .03, .14); if (sh < .02) break; }
          c *= .16 + .84 * clamp(sh, 0., 1.);
        } else {
          c = uStock * .7 + vec3(.03) * smoothstep(.02, .0, abs(fract(h.z * 9.) - .5) - .47) * uFoil;
          c *= smoothstep(-uDepth, 0., h.z) * .7 + .3;
        }
      }
    }
    if (uHasImage < .5) {
      // The beetle, which may also stand in front of the frame
      float t = max((.42 - uEye.z) / rd.z, 0.), end = (-.62 - uEye.z) / rd.z, id = 0., near = 1.;
      vec3 pos = uEye;
      for (int i = 0; i < 84; i++) {
        vec3 s = uEye + rd * t; vec2 r = scene(s);
        if (r.x < near) { near = r.x; pos = s; id = r.y; }
        if (r.x < .0008 || t > end) break;
        t += r.x;
      }
      float cov = clamp(1. - (near - .0008) / (uPx * .9), 0., 1.);
      if (pos.z < 0. && win > 0.) cov = 0.;
      if (cov > 0.) c = mix(c, shell(pos, rd, id), cov);
    }
  }
  // Varnish: one soft window of light sliding over everything
  vec3 r = reflect(rd, vec3(0., 0., 1.));
  float g0 = r.x * .8 + r.y * .55 + p.x * .35 + p.y * .2 - .42;
  c += vec3(.03) * smoothstep(.17, .13, abs(g0)) + vec3(.03) * smoothstep(.03, .015, abs(g0 - .24));
  c = c * (1. + c * .12) / (1. + c * .42);
  outColor = vec4(pow(max(c, 0.), vec3(1. / 2.2)), 1.);
}\`;

/* ------------------------------- The machinery ----------------------------- */

type Vec3 = [number, number, number];

function linear(color: string): Vec3 {
  const c = document.createElement('canvas');
  c.width = c.height = 1;
  const g = c.getContext('2d', { willReadFrequently: true });
  if (!g) return [0, 0, 0];
  g.fillStyle = color;
  g.fillRect(0, 0, 1, 1);
  const [r = 0, gr = 0, b = 0] = g.getImageData(0, 0, 1, 1).data;
  return [r, gr, b].map((v) => (v / 255) ** 2.2) as Vec3;
}

function compile(gl: WebGL2RenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error('HoloCollectible:', gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

interface Look { hue: number; horn: number; girth: number; spots: number; foil: number; depth: number; tilt: number; stock: string; image?: string }
interface Scene { flip: () => void; refresh: () => void; stop: () => void }

const EYE = 4.6;

function createScene(root: HTMLElement, body: HTMLElement, host: HTMLElement, read: () => Look, onSide: (back: boolean) => void, onFail: () => void): Scene {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  const program = gl && compile(gl);
  const off = new AbortController(), { signal } = off;

  // Angles in degrees. \`y\` keeps counting, so the card can be spun round and round.
  const now = { x: 0, y: 0 }, speed = { x: 0, y: 0 }, aim = { x: 0, y: 0 };
  let turns = 0, frame = 0, last = 0, seen = false, ready = false, greet = 0;
  let drag: { id: number; x: number; y: number; from: number; far: number; t: number } | null = null;
  let texture: WebGLTexture | null = null, picture = '', ratio = 1;

  let draw = () => {};
  if (gl && program) {
    host.append(canvas);
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, 'p');
    gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
    const at = (n: string) => gl.getUniformLocation(program, n);
    const u = { eye: at('uEye'), stock: at('uStock'), bug: at('uBug'), back: at('uBack'), foil: at('uFoil'), depth: at('uDepth'), has: at('uHasImage'), ratio: at('uImageRatio'), px: at('uPx') };
    draw = () => {
      if (gl.isContextLost() || !canvas.width) return;
      const s = read(), rx = (now.x * Math.PI) / 180, ry = (now.y * Math.PI) / 180, back = Math.cos(ry) < 0;
      // Where the viewer is, seen from the card
      const flip = back ? -1 : 1, ex = -Math.sin(ry) * Math.cos(rx) * EYE * flip, ey = Math.sin(rx) * EYE, ez = Math.abs(Math.cos(ry) * Math.cos(rx)) * EYE;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform3f(u.eye, ex, ey, Math.max(ez, 0.3));
      gl.uniform3fv(u.stock, linear(s.stock));
      gl.uniform4f(u.bug, s.hue, s.horn, s.girth, s.spots);
      gl.uniform1f(u.back, back ? 1 : 0);
      gl.uniform1f(u.foil, s.foil);
      gl.uniform1f(u.depth, s.depth);
      gl.uniform1f(u.has, texture && picture ? 1 : 0);
      gl.uniform1f(u.ratio, ratio);
      gl.uniform1f(u.px, 2 / canvas.width);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    canvas.addEventListener('webglcontextlost', () => { canvas.style.display = 'none'; onFail(); }, { signal });
  } else onFail();

  function loadPicture() {
    const src = read().image ?? '';
    if (!gl || src === picture) return;
    picture = src;
    if (!src) { wake(); return; }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (signal.aborted || picture !== src) return;
      texture ??= gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      ratio = img.naturalWidth / img.naturalHeight;
      wake();
    };
    img.onerror = () => { if (picture === src) { picture = ''; console.warn('HoloCollectible: the picture did not load. Does its server allow CORS?'); wake(); } };
    img.src = src;
  }

  const pose = () => {
    body.style.transform = \`rotateX(\${now.x.toFixed(2)}deg) rotateY(\${now.y.toFixed(2)}deg)\`;
    root.style.setProperty('--hc-lean', String((Math.sin((now.y * Math.PI) / 180)).toFixed(3)));
  };
  function measure() {
    const w = root.clientWidth, dpr = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2);
    const cw = Math.round(Math.min(w * dpr, 1100)), ch = Math.round(cw * 1.4);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  }

  function tick(t: number) {
    frame = 0;
    const dt = Math.min((t - last) / 1000, 1 / 30);
    last = t;
    if (greet > 0 && !drag) { greet -= dt; aim.y = Math.sin(greet * 2.1) * 16 * Math.min(1, greet); aim.x = Math.cos(greet * 1.7) * 7 * Math.min(1, greet); }
    const goal = turns * 180 + aim.y;
    if (!drag) { speed.y += ((goal - now.y) * 62 - speed.y * 10.5) * dt; now.y += speed.y * dt; }
    speed.x += ((aim.x - now.x) * 62 - speed.x * 10.5) * dt; now.x += speed.x * dt;
    pose(); draw();
    // Nothing moves any more: stop until something happens
    const rest = !drag && greet <= 0 && Math.abs(goal - now.y) < 0.02 && Math.abs(aim.x - now.x) < 0.02 && Math.hypot(speed.x, speed.y) < 0.05;
    if (!rest && seen && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function wake() {
    if (calm.matches) { now.x = 0; now.y = turns * 180; greet = 0; pose(); draw(); return; }
    if (!frame && seen && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); }
  }
  const setSide = (n: number) => { const was = turns & 1; turns = n; if ((n & 1) !== was) onSide(Boolean(n & 1)); };

  root.addEventListener('pointermove', (e) => {
    if (calm.matches) return;
    greet = 0;
    const b = root.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    if (drag) {
      const go = ((e.clientX - drag.x) / b.width) * 170, t = performance.now(), next = drag.from + go;
      speed.y = speed.y * 0.6 + ((next - now.y) / Math.max((t - drag.t) / 1000, 0.008)) * 0.4;
      now.y = next; drag.t = t; drag.far = Math.max(drag.far, Math.hypot(e.clientX - drag.x, e.clientY - drag.y));
      aim.x = -y * read().tilt;
    } else if (e.pointerType === 'mouse') { aim.y = x * 2 * read().tilt; aim.x = -y * 2 * read().tilt; }
    wake();
  }, { signal });
  root.addEventListener('pointerleave', () => { if (!drag) { aim.x = aim.y = 0; wake(); } }, { signal });
  root.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || calm.matches) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, from: now.y, far: 0, t: performance.now() };
    speed.y = 0; greet = 0; wake();
  }, { signal });
  const drop = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const moved = drag.far > 8;
    drag = null; aim.x = aim.y = 0;
    if (moved) {
      swallow = performance.now();
      if (Math.abs(speed.y) > 1400) speed.y = Math.sign(speed.y) * 1400;
      setSide(Math.round((now.y + speed.y * 0.18) / 180));
    }
    wake();
  };
  let swallow = 0;
  addEventListener('pointerup', drop, { signal });
  addEventListener('pointercancel', drop, { signal });
  // The press that ends a drag is not a press on the button
  root.addEventListener('click', (e) => { if (performance.now() - swallow < 250) { e.stopPropagation(); e.preventDefault(); } }, { signal, capture: true });
  document.addEventListener('visibilitychange', wake, { signal });
  calm.addEventListener('change', wake, { signal });

  const sizes = new ResizeObserver(() => { measure(); draw(); });
  sizes.observe(root);
  const sight = new IntersectionObserver(([e]) => {
    seen = Boolean(e?.isIntersecting);
    if (seen && !ready) { ready = true; greet = calm.matches ? 0 : 3.4; } // it shows once what it can do
    wake();
  }, { threshold: 0.25 });
  sight.observe(root);
  measure(); pose(); loadPicture(); draw();

  return {
    flip() { greet = 0; aim.y = 0; setSide(turns + 1); wake(); },
    refresh() { loadPicture(); if (!frame) draw(); },
    stop() {
      cancelAnimationFrame(frame);
      off.abort(); sizes.disconnect(); sight.disconnect();
      if (gl) { gl.deleteTexture(texture); gl.deleteProgram(program); gl.getExtension('WEBGL_lose_context')?.loseContext(); }
      canvas.remove();
    },
  };
}

/* -------------------------------- Component -------------------------------- */

const FACTS = [{ label: 'Length', value: '58 mm' }, { label: 'Home', value: 'Old oak' }, { label: 'Awake', value: 'Night' }];

export function HoloCollectible({
  name = 'Vesper Horn', number = '07 / 12', facts = FACTS, children = 'Turn the card slowly and the shell changes colour.', creature, image, alt, foil = 1, depth = 0.7, tilt = 24, stock = '#0b0c0d', onFlip, className, style,
}: HoloCollectibleProps) {
  const root = useRef<HTMLElement>(null), body = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene | null>(null);
  const [back, setBack] = useState(false);
  const [flat, setFlat] = useState(false);
  const { hue = 0.3, horn = 1, girth = 1, spots = 0 } = creature ?? {};

  const look = useRef<Look>({ hue, horn, girth, spots, foil, depth, tilt, stock, image });
  const told = useRef(onFlip);
  useEffect(() => { told.current = onFlip; }, [onFlip]);
  useEffect(() => {
    look.current = { hue, horn, girth, spots, foil, depth, tilt, stock, image };
    scene.current?.refresh();
  }, [hue, horn, girth, spots, foil, depth, tilt, stock, image]);

  useEffect(() => {
    if (!root.current || !body.current || !host.current) return;
    scene.current = createScene(root.current, body.current, host.current, () => look.current, (b) => { setBack(b); told.current?.(b); }, () => setFlat(true));
    return () => { scene.current?.stop(); scene.current = null; };
  }, []);

  return (
    <article ref={root} className={['hc', className].filter(Boolean).join(' ')} style={{ '--hc-stock': stock, '--hc-fit': Math.max(0.56, Math.min(1, 17 / name.length)).toFixed(3), ...style } as CSSProperties}>
      <div ref={body} className="hc-body">
        <div ref={host} className="hc-print" data-flat={flat || undefined} role="img" aria-label={alt ?? name}>
          {flat && image && <img src={image} alt="" />}
        </div>
        <div className="hc-face" aria-hidden={back}>
          <div className="hc-head">
            <h3 className="hc-name">{name}</h3>
            {number && <p className="hc-number">{number}</p>}
          </div>
          {facts.length > 0 && <dl className="hc-facts">{facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>}
        </div>
        <div className="hc-face hc-back" aria-hidden={!back}>
          <p className="hc-back-name" aria-hidden="true">{name}</p>
          <div className="hc-story">{children}</div>
        </div>
      </div>
      <button type="button" className="hc-turn" aria-pressed={back} aria-label={\`Turn over: \${name}\`} onClick={() => scene.current?.flip()} />
    </article>
  );
}

export default HoloCollectible;
`;export{e as default};