var e=`'use client';

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './LongZoom.css';

/* ---------------------------------- Props --------------------------------- */

export interface ZoomScene {
  src: string;
  srcSet?: string;
  alt: string;
  /** Two short lines. The first stands top left, the second bottom right. */
  words: [string, string];
  text?: ReactNode;
  /** Distance in metres. The counter runs from one scene to the next. */
  distance?: number;
  /** The point to dive into, from 0 to 1 across and down the photo. */
  focus?: [x: number, y: number];
  /** For a round subject on black, such as a planet or a cup: its centre and radius, as parts of the photo's width and height (radius: of the width). It is then shown whole. */
  disc?: { x: number; y: number; r: number };
  /** A thin blue atmosphere, or steam. For scenes with a disc. */
  air?: 'glow' | 'steam';
  /** What moves in the photo while nobody scrolls: drifting clouds, cloud shadows, leaves in a breeze, or the glow and smoke of a fire. */
  life?: 'clouds' | 'shadows' | 'breeze' | 'heat';
}

export interface LongZoomProps {
  scenes?: ZoomScene[];
  brand?: { label: string; href: string } | null;
  /** The link at the top right. */
  shortcut?: { label: string; href: string } | null;
  /** The button in the last scene. */
  action?: { label: string; href: string; note?: string } | null;
  hint?: string;
  /** How much scrolling one scene takes, in screens. */
  pace?: number;
  /** How far each dive goes. 4 is gentle, 9 is steep. */
  depth?: number;
  locale?: string;
  /** Colour of the type. */
  ink?: string;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => ({ src: \`https://images.unsplash.com/photo-\${id}?w=1920&q=78&auto=format&fit=max\`, srcSet: [1080, 1920, 2560].map((w) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=78&auto=format&fit=max \${w}w\`).join(', ') });
const SCENES: ZoomScene[] = [
  { ...photo('1614730321146-b6fa6a46bcb4'), alt: 'The whole Earth, seen from space', words: ['Every cup', 'starts up here'], text: 'Look for the warm band around the middle. Nearly all the coffee in the world grows inside it.', distance: 29000000, disc: { x: 0.5, y: 0.5, r: 0.228 }, air: 'glow' },
  { ...photo('1705588213112-228617132463'), alt: 'Mountain ridges under rows of cloud', words: ['Down through', 'the weather'], text: 'Warm days, cold nights, and rain when it should. A bean that grows slowly grows sweet.', distance: 11000, life: 'clouds', focus: [0.62, 0.5] },
  { ...photo('1582040603328-c218c5e079d0'), alt: 'Planted rows curling around a hill, from above', words: ['Rows that follow', 'the hill'], text: 'Planted by hand along the slope, so the soil stays when the rain comes.', distance: 300, life: 'shadows', focus: [0.52, 0.52] },
  { ...photo('1586095516671-d085ff58cdd4'), alt: 'Ripe red coffee cherries on a branch', words: ['Picked only', 'when red'], text: 'One tree, up to eight visits. The green ones wait for next week.', distance: 0.6, life: 'breeze', focus: [0.55, 0.5] },
  { ...photo('1602697990675-d13b8153a405'), alt: 'Roasted coffee beans, very close', words: ['Twelve minutes', 'of fire'], text: 'Long enough to wake the sugar. Short enough to still taste the hill.', distance: 0.02, life: 'heat', focus: [0.5, 0.53] },
  { ...photo('1615464637805-16154b4d5ea1'), alt: 'A cup of coffee on black, seen from above', words: ['And down', 'to you'], text: 'Roasted on Monday, in your kitchen by Thursday.', distance: 0, disc: { x: 0.49, y: 0.515, r: 0.245 }, air: 'steam' },
];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;

const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uA, uB;
uniform vec4 uMapA, uMapB; // the photo point in the middle, and photo per pixel
uniform vec4 uDisc;        // radius of A and B in pixels (0: none), glow of A, steam of B
uniform vec2 uSize; uniform float uZoomA, uZoomB, uMix, uRush, uTime, uTurnA, uTurnB, uDpr, uTravel, uSky; uniform vec2 uLife, uLook;
out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float cloud(vec2 p) { return noise(p) * .53 + noise(p * 2.1 + 7.) * .27 + noise(p * 4.3 + 3.) * .14 + noise(p * 9.) * .06; }
vec2 turn(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
float lum(vec3 c) { return dot(c, vec3(.3, .59, .11)); }
/** Moves the photo point: what makes a still photo breathe. */
vec2 stir(sampler2D t, vec4 map, vec2 p, float disc, float life, bool globe) {
  vec2 uv = map.xy + p * map.zw;
  if (globe) { // the flat picture of the Earth is laid over a ball, and the ball turns
    vec2 q = p / disc; float rr = dot(q, q);
    if (rr < 1.) { float z = sqrt(1. - rr), a = (.3 * sin(uTime * .16) + uLook.x * .22) * uSky, ca = cos(a), sa = sin(a); vec3 n = vec3(q.x * ca + z * sa, q.y, z * ca - q.x * sa); q = n.z > 0. ? n.xy : normalize(n.xy) * (1. - .12 * -n.z); uv = map.xy + mix(p, q * disc, 1. - smoothstep(.9, 1., rr) * .5) * map.zw; }
  } else if (disc > 0.) { // the coffee keeps turning in its cup
    uv = map.xy + turn(p, (.55 * sin(uTime * .22) + .12 * sin(uTime * .61)) * smoothstep(.84, .55, length(p) / disc)) * map.zw;
  } else {
    float near = lum(textureLod(t, uv, 6.).rgb) - .4; uv += uLook * near * vec2(.022, .016); // bright parts lie a little closer
    if (life > 2.5 && life < 3.5) { float w = noise(uv * 3. + vec2(uTime * .35, 0.)); uv += vec2(sin(uTime * 1.3 + uv.y * 7. + w * 5.), cos(uTime * 1.05 + uv.x * 6. + w * 4.) * .7) * .0062 * (.35 + w); }
  }
  return uv;
}
vec3 take(sampler2D t, vec2 uv, float disc, float lod) {
  vec3 c = textureLod(t, uv, lod).rgb;
  if (disc > 0.) { vec2 e = smoothstep(vec2(0.), vec2(.05), uv) * smoothstep(vec2(1.), vec2(.95), uv); c = max(c - .012, 0.) * e.x * e.y; } // black goes on for ever
  return c;
}
/** Weather and light over the finished photo. */
vec3 breathe(vec3 c, sampler2D t, vec2 uv, float life, float lod) {
  if (life < .5) return c;
  if (life < 1.5) { // clouds: the bright parts stream sideways, in two waves that take turns
    float m = smoothstep(.34, .72, lum(textureLod(t, uv, 3.).rgb)), f1 = fract(uTime * .07), f2 = fract(uTime * .07 + .5); vec2 way = vec2(.085, -.012);
    vec3 s = mix(textureLod(t, uv + way * (f1 - .5), lod).rgb, textureLod(t, uv + way * (f2 - .5), lod).rgb, abs(f1 * 2. - 1.));
    float high = smoothstep(.56, .86, cloud(uv * vec2(3.2, 7.) + vec2(-uTime * .085, uTime * .012)));
    return mix(mix(c, s, m), vec3(1., .93, .88), high * .42);
  }
  if (life < 2.5) return c * mix(.42, 1.14, smoothstep(.36, .6, cloud(uv * vec2(2.6, 2.) + vec2(-uTime * .075, uTime * .03))));
  if (life < 3.5) return c * (.9 + .3 * noise(uv * 3. + vec2(uTime * .4, uTime * .17)));
  float fire = noise(vec2(uTime * 1.7, 3.)) * .5 + noise(vec2(uTime * 4.1, 8.)) * .3; // heat
  c *= .56 + .4 * fire + .42 * noise(uv * 2.4 + vec2(uTime * .25, -uTime * .5)); c += vec3(1., .36, .06) * lum(c) * fire * .5;
  float x = uv.x + (noise(vec2(uv.y * 3. + uTime * .3, 1.)) - .5) * .3, wisp = pow(1. - abs(noise(vec2(x * 5., uv.y * 2.4 + uTime * .45)) * 2. - 1.), 6.);
  return c + vec3(.8, .66, .55) * wisp * cloud(uv * 3. + vec2(0., uTime * .4)) * .34;
}
float stars(vec2 p, float stretch) {
  float s = 0.;
  for (int k = 0; k < 3; k++) {
    float size = 46. + float(k) * 34.; vec2 q = turn(p, .002 * uTime) * (1. + stretch * .0) + uLook * (6. + float(k) * 7.) + float(k) * 37., i = floor(q / size), f = fract(q / size) - .5;
    float h = hash(i + float(k) * 9.); vec2 at = (vec2(hash(i + 3.), hash(i + 7.)) - .5) * .7, d = (f - at) * size, away = normalize(p + .001);
    float along = dot(d, away), across = dot(d, vec2(-away.y, away.x));
    s += step(.62, h) * (.35 + .65 * hash(i + 5.)) * (.7 + .3 * sin(uTime * (1. + h * 3.) + h * 40.)) * exp(-(across * across + along * along / (1. + stretch * stretch * 60.)) / (.35 + h * .7));
  }
  return s;
}
void main() {
  vec2 p = gl_FragCoord.xy / uDpr - uSize * .5; p.y = -p.y;
  float grain = hash(gl_FragCoord.xy + fract(uTime) * 61.), la = max(0., log2(uMapA.z * float(textureSize(uA, 0).x) / uDpr)), lb = max(0., log2(uMapB.z * float(textureSize(uB, 0).x) / uDpr));
  vec3 a = vec3(0.), b = vec3(0.), sum = vec3(0.); float r = length(p);
  vec2 pa = turn(p, uTurnA), pb = turn(p, uTurnB), sa = stir(uA, uMapA, pa, uDisc.x, uLife.x, uDisc.z > 0.), sb = stir(uB, uMapB, pb, uDisc.y, uLife.y, false);
  for (int i = 0; i < 8; i++) { // streaks towards the middle while you fall, red first and blue last
    float k = float(i) / 7., s = (float(i) + grain) * .021 * uRush; vec3 w = mix(vec3(1.), vec3(1.3 - .6 * k, 1., .7 + .6 * k), min(1., uRush));
    a += w * take(uA, sa - pa * s * uMapA.zw, uDisc.x, la); b += w * take(uB, sb - pb * s * uMapB.zw, uDisc.y, lb); sum += w;
  }
  a = breathe(a / sum, uA, sa, uLife.x, la); b = breathe(b / sum, uB, sb, uLife.y, lb);
  if (uDisc.z > 0.) a += vec3(.86, .92, 1.) * stars(p, uRush) * smoothstep(uDisc.x * 1., uDisc.x * 1.12, r) * uSky;
  if (uDisc.x > 0.) { float e = r - uDisc.x, day = smoothstep(-1.15, .35, dot(p / uDisc.x, vec2(-.5, -.72))); // the sun stands at the upper left
    a *= mix(1., .1 + .95 * day, uDisc.z * (1. - uMix)); a += vec3(.28, .5, 1.) * uDisc.z * (.12 + .88 * day) * (exp(-max(e, 0.) / (uDisc.x * .035)) * .4 * smoothstep(-uDisc.x * .16, 0., e) + exp(-abs(e) / (uDisc.x * .22)) * .07); }
  if (uDisc.w > 0.) {
    vec2 q = p / uDisc.y; float x = q.x + (noise(vec2(q.y * 1.3 + uTime * .16, 4.)) - .5) * .7;
    float wisp = pow(1. - abs(noise(vec2(x * 2.4, q.y * .9 + uTime * .22)) * 2. - 1.), 5.) * cloud(vec2(x * 1.6, q.y + uTime * .3));
    b += vec3(1., .95, .88) * wisp * uDisc.w * .5 * smoothstep(.75, .1, abs(q.x)) * smoothstep(-1.9, -.5, q.y) * smoothstep(.8, -.1, q.y);
  }
  // The next photo comes through a tear in the mist
  vec2 rim = p / (uSize * .5); float ragged = cloud(p / min(uSize.x, uSize.y) * 3.2 / max(uZoomB, .28) + 9.) - .5;
  float d = length(rim) / uZoomB + ragged * (uDisc.y > 0. ? .55 : 1.2), reach = mix(uDisc.y > 0. ? .92 : .72, 2.7, smoothstep(.5, 1., uZoomB) * smoothstep(.3, 1., uZoomB));
  float m = smoothstep(reach, reach - .62, d) * uMix;
  if (uDisc.y <= 0.) { float e = max(abs(rim.x), abs(rim.y)) / uZoomB; m *= smoothstep(1., .7, e + ragged * .35 - smoothstep(.72, 1., uZoomB) * .55); }
  float veil = smoothstep(.12, .62, uMix * uZoomB * 1.6) * (1. - m);
  vec3 mist = textureLod(uA, uMapA.xy, 7.).rgb * (.7 + .7 * cloud(p / uSize.y * 2.6 / uZoomB + uTime * .03));
  a = mix(a, mist, veil * (uDisc.x > 0. ? .25 : .6));
  vec3 c = mix(a, b, m);
  // Drops and dust rush past
  float ray = atan(p.y, p.x) * 26., cell = floor(ray), spot = hash(vec2(cell, 4.)), far = fract(log(r / uSize.y + .02) * .55 - uTravel * (.8 + spot) + spot * 7.);
  c += vec3(1., .96, .9) * smoothstep(.5, .0, abs(fract(ray) - .5) * (1.4 + r / uSize.y * 7.)) * smoothstep(.0, .12, far) * smoothstep(.34, .12, far) * step(.45, spot) * smoothstep(.12, .5, r / uSize.y) * min(uRush, 1.6) * .3;
  vec2 v = p / uSize; c *= 1. - .5 * smoothstep(.32, .78, length(v * vec2(.95, 1.05)));
  c *= 1. - .3 * smoothstep(.1, .5, abs(v.y)) - .52 * smoothstep(.16, .46, v.y) * smoothstep(.25, -.35, v.x); // quiet corners for the type
  c = mix(c, c * c * (3. - 2. * c), .28); // a little more depth in the shadows
  o = vec4(c + (grain - .5) * .035, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Kilometres, metres and centimetres, whatever reads best. */
function counter(locale: string) {
  const f = (unit: string, digits: number) => new Intl.NumberFormat(locale, { style: 'unit', unit, maximumFractionDigits: digits, minimumFractionDigits: digits });
  const km = f('kilometer', 0), km1 = f('kilometer', 1), m = f('meter', 0), cm = f('centimeter', 0), mm = f('millimeter', 0);
  return (d: number) => (d <= 0 ? m.format(0) : d >= 2e4 ? km.format(d / 1000) : d >= 1000 ? km1.format(d / 1000) : d >= 2 ? m.format(d) : d >= 0.02 ? cm.format(d * 100) : mm.format(d * 1000));
}

interface Options { scenes: ZoomScene[]; depth: number; locale: string }

function createZoom(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: Options) {
  const { scenes, depth } = options, n = scenes.length, stop = new AbortController(), { signal } = stop, say = counter(options.locale);
  const panes = Array.from(stage.querySelectorAll<HTMLElement>('.lz-scene')), pics = panes.map((e) => e.querySelector('img')!), reads = stage.querySelector<HTMLElement>('.lz-far'), hint = stage.querySelector<HTMLElement>('.lz-hint');
  const parts = panes.map((e) => ({ words: Array.from(e.querySelectorAll<HTMLElement>('.lz-word'), (w) => ({ el: w, letters: Array.from(w.querySelectorAll<HTMLElement>('i')) })), foot: e.querySelector<HTMLElement>('.lz-foot') }));
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, born = -1, at = -1, rush = 0, visible = true, dead = false, shown = '';
  const look = { x: 0, y: 0, tx: 0, ty: 0 };

  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  let program: WebGLProgram | null = null; const places = new Map<string, WebGLUniformLocation | null>(), textures: (WebGLTexture | null)[] = pics.map(() => null);
  const u = (name: string) => { if (!places.has(name)) places.set(name, gl!.getUniformLocation(program!, name)); return places.get(name) ?? null; };
  if (gl) {
    program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
    gl.linkProgram(program);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); gl.uniform1i(u('uB'), 1); host.append(canvas); }
    else { console.error(gl.getProgramInfoLog(program) || 'The photos could not be drawn'); program = null; }
  }
  /** Photos go to the graphics card one by one, as they arrive. */
  const upload = (i: number) => {
    const img = pics[i];
    if (!gl || !program || !img || textures[i] || !img.complete || !img.naturalWidth) return;
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { gl.deleteTexture(t); return; } // a photo from a server without CORS
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    textures[i] = t; root.dataset.drawn = '';
  };
  pics.forEach((img, i) => { img.addEventListener('load', () => { upload(i); run(); }, { signal }); });

  /** Where photo i lies when it is z times its resting size. */
  const lay = (i: number, z: number) => {
    const s = scenes[i]!, img = pics[i]!, iw = img.naturalWidth || 3, ih = img.naturalHeight || 2;
    if (s.disc) { const r = Math.min(W * 0.41, H * 0.315), k = (r / (s.disc.r * iw)) * z; return { x: s.disc.x, y: s.disc.y, w: 1 / (iw * k), h: 1 / (ih * k), r: r * z }; }
    const k = Math.max(W / iw, H / ih), [fx, fy] = s.focus ?? [0.5, 0.5], hx = W / (2 * k * iw), hy = H / (2 * k * ih), cx = clamp(fx, hx, 1 - hx), cy = clamp(fy, hy, 1 - hy), q = z > 1 ? 1 / z : 1;
    return { x: mix(fx, cx, q), y: mix(fy, cy, q), w: 1 / (iw * k * z), h: 1 / (ih * k * z), r: 0 };
  };

  const paint = () => {
    const i = Math.min(n - 1, Math.floor(at)), f = at - i, j = Math.min(n - 1, i + 1), age = born < 0 ? 0 : time - born, come = 1 - Math.pow(1 - clamp(age / 2.8), 4), swell = 1.02 + 0.02 * Math.sin(time * 0.35), za = Math.pow(depth, f) * swell * (scenes[0]!.disc && i === 0 ? mix(0.03, 1, come) : mix(1.5, 1, come)), zb = Math.pow(depth, f - 1) * swell, show = smooth(0.1, 0.42, f);
    if (gl && program && textures[i]) {
      if (born < 0) { born = time; root.dataset.begun = ''; }
      const a = lay(i, za), b = lay(j, zb), hasB = j !== i && !!textures[j];
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, textures[i]!); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, textures[hasB ? j : i]!);
      const last = j === i, mx = look.x * 14, my = look.y * 14, closer = last ? 1 : 1.6 - 0.6 * f; // the last scene is drawn as "next", at rest
      const A = last ? lay(i, swell) : a, B = last ? lay(i, swell) : b;
      gl.uniform4f(u('uMapA'), A.x + mx * A.w, A.y + my * A.h, A.w, A.h); gl.uniform4f(u('uMapB'), B.x + mx * B.w * closer, B.y + my * B.h * closer, B.w, B.h);
      gl.uniform4f(u('uDisc'), A.r, B.r, scenes[i]!.air === 'glow' ? 1 : 0, scenes[j]!.air === 'steam' && B.r ? (last ? 1 : smooth(0.55, 1, f)) : 0);
      gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 600); gl.uniform1f(u('uRush'), clamp(Math.max(rush, (1 - come) * 2.4 * Number(age < 2.8)), 0, 2.8)); gl.uniform1f(u('uTravel'), at * 5 + come * 1.5); gl.uniform1f(u('uSky'), 1 - smooth(0.05, 0.5, f)); gl.uniform2f(u('uLook'), look.x, look.y);
      const kinds = ['', 'clouds', 'shadows', 'breeze', 'heat']; gl.uniform2f(u('uLife'), Math.max(0, kinds.indexOf(scenes[i]!.life ?? '')), Math.max(0, kinds.indexOf(scenes[j]!.life ?? '')));
      gl.uniform1f(u('uZoomA'), last ? 1 : za); gl.uniform1f(u('uZoomB'), last ? 1 : zb); gl.uniform1f(u('uMix'), last ? 1 : hasB ? show : 0);
      gl.uniform1f(u('uTurnA'), scenes[i]!.disc ? f * 0.5 : (1 - 1 / za) * 0.09); gl.uniform1f(u('uTurnB'), last ? 0 : (zb - 1) * 0.12);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } else if (gl) { gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); }
    // The words hang in the same air: they come up to you and pass by
    panes.forEach((pane, k) => {
      const d = k === 0 && born >= 0 && at < 0.1 ? at - 0.42 * (1 - clamp((time - born - 0.7) / 2)) : at - k, near = 1 - smooth(0.16, 0.42, Math.abs(d)), on = near > 0.001, pic = pics[k]!, { words, foot } = parts[k]!;
      if (pane.dataset.on !== String(on)) pane.dataset.on = String(on);
      const plain = !(gl && program && textures[k]);
      if (plain || pic.style.opacity !== '') { // without WebGL the photos themselves fade and grow
        const o = !plain ? '' : String(k === 0 && d <= 0 ? 1 : d < -1 || d > 1 ? 0 : d < 0 ? smooth(-0.75, -0.25, d) : 1);
        pic.style.opacity = o; pic.style.transform = plain ? \`scale(\${Math.max(1, 1 + d * 1.4)})\` : '';
      }
      if (!on) { words.forEach((e) => { e.el.style.opacity = '0'; }); if (foot) foot.style.opacity = '0'; return; }
      const s = Math.pow(depth, d * 0.55);
      words.forEach(({ el, letters }, q) => {
        const way = q ? 1 : -1, m = letters.length;
        el.style.opacity = '1'; el.style.transform = \`translate3d(\${(way * d * W * 0.1).toFixed(1)}px,\${(way * d * H * 0.16).toFixed(1)}px,0) scale(\${s.toFixed(4)})\`;
        letters.forEach((e, g) => { // every letter keeps its own time
          const late = (q ? 0.35 + (0.65 * g) / m : (0.65 * g) / m) * 0.16, x = d < 0 ? 1 - clamp((d + 0.42 - late) / 0.24) : 0, out = d > 0 ? clamp((d - 0.05 - (0.16 - late) * 0.5) / 0.27) : 0, rnd = Math.sin(g * 12.9 + q * 78.2 + k * 37.7), ease = x * x * x;
          const bob = Math.sin(time * 0.9 + g * 0.55 + q * 2) * 0.012;
          e.style.transform = \`translate3d(\${(out * out * way * (0.5 + rnd * 0.4) * 1.6).toFixed(3)}em,\${(ease * 1.05 + bob + out * out * (rnd * 1.1 + way * 0.5)).toFixed(3)}em,0) rotate(\${(ease * 16 + out * out * rnd * 38).toFixed(2)}deg) scale(\${(1 - ease * 0.35 + out * out * 0.9).toFixed(3)})\`;
          e.style.opacity = (Math.min(1 - x * x, 1 - out * out * out)).toFixed(3);
        });
      });
      if (foot) { foot.style.opacity = near.toFixed(3); foot.style.transform = \`translate3d(0,\${(d * -90).toFixed(1)}px,0)\`; }
    });
    if (reads) {
      const x = scenes[i]!.distance, y = scenes[j]!.distance;
      const text = x === undefined || y === undefined ? '' : say(Math.exp(mix(Math.log(x + 0.001), Math.log(y + 0.001), f)) - 0.001 > 0.0005 ? Math.exp(mix(Math.log(x + 0.001), Math.log(y + 0.001), f)) - 0.001 : 0);
      if (text !== shown) reads.textContent = shown = text;
    }
    if (hint) hint.style.opacity = String(1 - smooth(0.02, 0.12, at));
  };

  /** Scroll position to story time, with a rest at every scene. */
  const where = () => {
    const r = root.getBoundingClientRect(), t = clamp(-r.top / Math.max(1, r.height - H)) * (n - 1), i = Math.min(n - 2, Math.floor(t)), f = t - i;
    return n < 2 ? 0 : i + mix(f, f * f * f * (f * (f * 6 - 15) + 10), 0.72);
  };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.05); before = now; frame = 0; time += dt;
    const to = where(), old = at;
    at = at < 0 ? to : at + (to - at) * (1 - Math.exp(-dt * 5)); if (Math.abs(to - at) < 0.0002) at = to;
    rush += (Math.abs(at - old) / Math.max(dt, 0.004) * 2.2 - rush) * (1 - Math.exp(-dt * 9));
    look.x += (look.tx - look.x) * (1 - Math.exp(-dt * 3)); look.y += (look.ty - look.y) * (1 - Math.exp(-dt * 3));
    paint(); run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }

  const size = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.4e6 / (W * H)));
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); at = at < 0 ? where() : at; paint(); run();
  };
  root.dataset.live = '';
  pics.forEach((_, i) => upload(i));
  stage.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { look.tx = (e.clientX / W) * 2 - 1; look.ty = (e.clientY / H) * 2 - 1; } }, { signal, passive: true });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  canvas.addEventListener('webglcontextlost', () => { program = null; canvas.remove(); delete root.dataset.drawn; }, { signal });
  // Someone who tabs into a scene is taken there
  stage.addEventListener('focusin', (e) => { const k = panes.findIndex((p) => p.contains(e.target as Node)); if (k >= 0 && Math.abs(at - k) > 0.3) scrollTo({ top: scrollY + root.getBoundingClientRect().top + ((root.offsetHeight - H) * k) / (n - 1) }); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }, { rootMargin: '20%' });
  seen.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage);

  return () => {
    dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame);
    gl?.getExtension('WEBGL_lose_context')?.loseContext(); canvas.remove(); delete root.dataset.live; delete root.dataset.drawn; delete root.dataset.begun;
    panes.forEach((p, k) => { delete p.dataset.on; pics[k]!.removeAttribute('style'); parts[k]!.words.forEach((e) => { e.el.removeAttribute('style'); e.letters.forEach((l) => l.removeAttribute('style')); }); parts[k]!.foot?.removeAttribute('style'); });
  };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/** One element per letter, grouped by word so that lines break only between words. */
const letters = (line: string) => line.split(' ').map((w, i) => <Fragment key={i}>{i > 0 && ' '}<b>{[...w].map((l, k) => <i key={k}>{l}</i>)}</b></Fragment>);

/* -------------------------------- Component -------------------------------- */

export function LongZoom({
  scenes = SCENES, brand = { label: 'Low Orbit Coffee', href: '#' }, shortcut = { label: 'Order beans', href: '#order' },
  action = { label: 'Order the first bag', href: '#order', note: 'Sample price: 250 g for $14' }, hint = 'Scroll to fall',
  pace = 1.5, depth = 6, locale = 'en-US', ink = '#fff6e8', className, style,
}: LongZoomProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (calm || !root.current || !stage.current || !host.current || scenes.length < 2) return;
    return createZoom(root.current, stage.current, host.current, { scenes, depth: clamp(depth, 2, 12), locale });
  }, [scenes, depth, locale, calm]);

  return (
    <section ref={root} className={['lz', className].filter(Boolean).join(' ')} style={{ '--lz-ink': ink, '--_long': \`\${(scenes.length - 1) * pace * 100 + 100}svh\`, ...style } as CSSProperties}>
      <div ref={stage} className="lz-stage">
        <div ref={host} className="lz-view" aria-hidden="true" />
        <div className="lz-top">
          {brand && <a className="lz-brand" href={brand.href}>{brand.label}</a>}
          {shortcut && <a href={shortcut.href}>{shortcut.label}</a>}
        </div>
        {scenes.map((s, i) => {
          const Tag = i === 0 ? 'h1' : 'h2';
          return (
            <div key={i} className="lz-scene">
              <img src={s.src} srcSet={s.srcSet} sizes="100vw" alt={s.alt} crossOrigin="anonymous" decoding="async" fetchPriority={i === 0 ? 'high' : 'auto'} onError={again} data-disc={s.disc ? '' : undefined} />
              <Tag className="lz-words" aria-label={s.words.join(' ')}>{s.words.map((w, q) => <span key={q} className="lz-word" aria-hidden="true">{letters(w)}</span>)}</Tag>
              <div className="lz-foot">
                {s.text && <p>{s.text}</p>}
                {i === scenes.length - 1 && action && <><a className="lz-go" href={action.href}>{action.label}</a>{action.note && <small>{action.note}</small>}</>}
              </div>
            </div>
          );
        })}
        <div className="lz-meter" aria-hidden="true"><span className="lz-far" /></div>
        {hint && <span className="lz-hint" aria-hidden="true">{hint}</span>}
      </div>
    </section>
  );
}

export default LongZoom;
`;export{e as default};