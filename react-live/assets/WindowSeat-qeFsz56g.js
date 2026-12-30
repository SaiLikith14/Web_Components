var e=`'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './WindowSeat.css';

/** A point on a photo, both numbers from 0 to 1, measured from the top left. */
export type PhotoPoint = [x: number, y: number];
export interface SeatLink { label: string; href: string }
export interface OutsidePhoto {
  src: string; srcSet?: string; alt: string;
  /** The skyline from left to right. The first word stands behind it. Without it the word stands in front. */
  ridge?: PhotoPoint[];
  /** The edge of the water from left to right. Everything below it ripples. */
  shore?: PhotoPoint[];
  /** Where smoke leaves a roof. */
  chimney?: PhotoPoint;
  /** Which part stays in view on narrow screens, 0 (left) to 1 (right). */
  focus?: number;
}
export interface InsidePhoto {
  src: string; srcSet?: string; alt: string;
  /** The glass: left, top, right, bottom, from 0 to 1. This part shows in the small window. */
  pane: [number, number, number, number];
  /** A lamp that switches on when the visitor arrives. */
  lamp?: PhotoPoint;
}
export interface WindowSeatProps {
  outside?: OutsidePhoto;
  inside?: InsidePhoto;
  /** The first word stands behind the mountain, the rest lies on the water. */
  words?: [sky: string, water: string];
  text?: ReactNode;
  brand?: SeatLink | null;
  shortcut?: SeatLink | null;
  /** The label under the small window. */
  peek?: string;
  /** What stands in the room at the end. */
  arrival?: { title: ReactNode; text?: ReactNode; action?: SeatLink };
  /** Screens of scrolling for the way in, 1 to 4. */
  pace?: number;
  /** Colour of the giant words. */
  ink?: string;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => ({ src: \`https://images.unsplash.com/photo-\${id}?w=2000&q=80&auto=format&fit=crop\`, srcSet: [1200, 2000, 2800].map((w) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=80&auto=format&fit=crop \${w}w\`).join(', ') });

const OUTSIDE: OutsidePhoto = {
  ...photo('1768257308832-f6068221eea8'), alt: 'A small red house by the sea, under a mountain with its top in the clouds', focus: 0.42, chimney: [0.362, 0.692],
  ridge: [[0, 0.1], [0.12, 0.09], [0.25, 0.078], [0.307, 0.123], [0.35, 0.16], [0.386, 0.185], [0.43, 0.2], [0.5, 0.204], [0.55, 0.257], [0.586, 0.321], [0.607, 0.348], [0.643, 0.37], [0.686, 0.402], [0.721, 0.412], [0.757, 0.44], [0.771, 0.466], [0.814, 0.504], [0.836, 0.568], [0.864, 0.632], [0.9, 0.675], [0.943, 0.697], [1, 0.7]],
  shore: [[0, 0.787], [0.2, 0.782], [0.3, 0.775], [0.4, 0.769], [0.48, 0.761], [0.482, 0.735], [0.6, 0.73], [0.77, 0.728], [1, 0.722]],
};
const INSIDE: InsidePhoto = { ...photo('1609962526051-011a43a76ec3'), alt: 'The same bay in mist, seen from the kitchen table through a window with red striped curtains', pane: [0.226, 0.14, 0.783, 0.705], lamp: [0.565, 0.15] };

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }\`;

const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uOut, uIn, uMask, uType; uniform vec2 uSize, uLook, uChimney, uLamp; uniform vec4 uMapOut, uMapIn, uBox, uPane; uniform vec3 uInk;
uniform float uTime, uDpr, uCome, uGo, uBehind, uFrame, uRush; out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float cloud(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s; }
float lum(vec3 c) { return dot(c, vec3(.3, .59, .11)); }

vec3 outdoors(vec2 p) {
  vec2 uv = uMapOut.xy + p * uMapOut.zw, still = uv; float t = uTime;
  vec4 m = texture(uMask, uv); float sky = m.r, sea = m.g;
  // Nearer things move further with the pointer
  uv += uLook * mix(mix(.0075, .0125, smoothstep(.5, .8, uv.y)), .002, sky);
  float deep = clamp((uv.y - .72) / .28, 0., 1.);
  vec2 wave = vec2(0.);
  if (sea > .01) { // long swell, small chop, smaller towards the horizon
    vec2 q = vec2(uv.x * 1.5, 1. / (.06 + deep * .5)); float far = mix(.16, 1., deep);
    wave.x = (noise(vec2(q.x * 26. + t * .5, q.y * 9. + t * 1.5)) - .5) * .012 + sin(q.y * 6. + t * 1.4 + q.x * 5.) * .0022;
    wave.y = (noise(vec2(q.x * 12. - t * .4, q.y * 6. + t * 1.1)) - .5) * .008 + sin(q.x * 9. + t * .9) * .0016; wave *= far * sea;
  }
  float lod = max(0., log2(uMapOut.z * float(textureSize(uOut, 0).x) / uDpr));
  vec3 c = textureLod(uOut, uv + wave, lod).rgb;
  if (sea > .01) { float glint = noise(vec2(uv.x * 190. + t * .7, deep * 120. - t * 2.2)) * noise(vec2(uv.x * 70. - t * .5, deep * 60. + t)); c += sea * (smoothstep(.42, .8, glint) * .3 - .02); c *= 1. + sea * (noise(vec2(uv.x * 3. - t * .12, deep * 5. + t * .1)) - .5) * .22; }
  // Light from a gap in the clouds wanders over the rock
  c *= mix(1., mix(.72, 1.22, smoothstep(.34, .64, cloud(uv * vec2(2.4, 1.6) + vec2(-t * .05, t * .012)))), (1. - sky) * (1. - sea));

  // The first word stands in the sky, behind the ridge
  vec2 at = p / uSize; float up = 1. - uCome;
  vec2 one = at + vec2(0., -up * .34 + uGo * .3) + uLook * vec2(-.004, -.003);
  float w = texture(uType, one).r * mix(1., sky, uBehind) * smoothstep(0., .25, uCome) * (1. - smoothstep(.35, .8, uGo));
  float haze = smoothstep(.38, .72, cloud(uv * vec2(3., 5.) + vec2(-t * .055, t * .015)));
  c = mix(c, uInk, w * (1. - haze * .42 * uBehind));

  // Clouds pour over the ridge
  float roll = cloud(uv * vec2(3.4, 6.) + vec2(-t * .045, -t * .02) + cloud(uv * 5. + t * .03) * .7);
  float near = texture(uMask, uv + vec2(0., .0)).b; c = mix(c, vec3(.86, .87, .875), smoothstep(.36, .74, roll) * near * (.82 - w * .55));

  // The other words lie on the water and move with it
  float storm = (1. - uCome) * 7. + uGo * 9. + min(uRush, 1.) * 1.6;
  vec2 roll2 = vec2(noise(vec2(at.x * 5. + t * .3, at.y * 26. - t * 1.1)) - .5, noise(vec2(at.x * 9. - t * .5, at.y * 8. + t * .6)) - .5);
  vec2 two = at + roll2 * vec2(.0075, .012) * (1. + storm) + vec2(sin(at.y * 46. + t * 1.7) * .0009 * (1. + storm), sin(at.x * 10. - t * 1.2) * .0062 * (1. + storm * .3)) + vec2(0., uGo * -.12);
  float f = texture(uType, two).g * smoothstep(.2, .8, uCome) * (1. - smoothstep(.2, .6, uGo));
  float skin = noise(vec2(uv.x * 60. + t * .6, deep * 90. - t * 1.6));
  c = mix(c, uInk * (.9 + .22 * skin), f * (1. - smoothstep(.72, .95, skin) * .5));

  // Smoke from the house
  if (uChimney.x > 0.) {
    vec2 s = (still - uChimney) * vec2(1.5, 1.); float h = -s.y;
    if (h > 0. && h < .24) { float x = s.x - h * .42 - (noise(vec2(h * 16. - t * .55, 2.)) - .5) * h * .5, wide = .0022 + h * .11; float d = exp(-x * x / (wide * wide)) * (.45 + .75 * cloud(vec2(s.x * 40., h * 30. - t * .9))); c = mix(c, vec3(.9, .91, .92), clamp(d, 0., 1.) * smoothstep(.24, .02, h) * smoothstep(0., .004, h) * .72); }
    vec2 g = (still - uChimney - vec2(-.008, .019)) * vec2(1.5, 1.); c += vec3(1., .62, .2) * exp(-dot(g, g) * 26000.) * (.7 + .3 * noise(vec2(t * 2., 1.))) * 1.1; // a light is on
  }
  // At first there is only mist
  float mist = smoothstep(-.25, .35, cloud(at * vec2(2.4, 1.8) + vec2(t * .08, 0.)) + .62 - uCome * 1.5);
  return mix(c, vec3(.83, .845, .85), mist);
}

/** Drops that run down the glass. Returns how far they bend the view, and a glint. */
vec3 rain(vec2 q, float size, float seed) {
  vec2 g = q * vec2(1., .32) * size; float col = floor(g.x), r = hash(vec2(col, seed)); g.y -= uTime * (.12 + r * .22) * 2.2 + r * 9.;
  float row = floor(g.y), k = hash(vec2(col, row + seed)); vec2 f = fract(g) - .5; f.x -= (k - .5) * .55 + sin(q.y * size * 2. + k * 6.) * .06;
  vec2 d = vec2(f.x, f.y * 3.1); float drop = smoothstep(.17, .04, length(d)) * step(.55, k), tail = smoothstep(.07, .0, abs(f.x)) * smoothstep(-.5, 0., -f.y) * smoothstep(.5, .1, -f.y) * step(.55, k);
  return vec3(d * drop, tail * .35 + drop);
}
vec3 indoors(vec2 q, float g) { // q: 0 to 1 inside the window that is opening
  vec2 uv = uMapIn.xy + q * uMapIn.zw; float t = uTime; vec2 in01 = (uv - uPane.xy) / (uPane.zw - uPane.xy);
  float glass = step(0., in01.x) * step(in01.x, 1.) * step(0., in01.y) * step(in01.y, 1.);
  uv += uLook * mix(.004, .012, 1. - glass) * (.4 + g);
  float lod = max(0., log2(uMapIn.z * float(textureSize(uIn, 0).x) / (uBox.z * uDpr)));
  vec3 base = textureLod(uIn, uv, lod).rgb;
  if (glass > .5) {
    vec2 a = in01 * vec2(1.47, 1.); vec3 r = rain(a, 13., 3.) + rain(a + .37, 24., 8.) * .7; float open = smoothstep(.2, .4, lum(textureLod(uIn, uv, 2.).rgb));
    vec2 sway = vec2(noise(uv * 22. + t * .7) - .5, 0.) * .006 * smoothstep(.6, .66, in01.y) * smoothstep(.76, .7, in01.y); // the bay
    base = mix(base, textureLod(uIn, uv - r.xy * .055 + sway, lod).rgb, open);
    float fog = cloud(uv * vec2(4., 7.) + vec2(-t * .06, 0.)); base = mix(base, vec3(.8, .83, .85), open * smoothstep(.4, .75, fog) * smoothstep(.2, .55, in01.y) * smoothstep(.95, .6, in01.y) * .6);
    base += open * (r.z * vec3(.2, .22, .23) * .7 - abs(r.x) * .9);
  } else { // curtains move in the draught
    float red = smoothstep(.04, .2, base.r); base = mix(base, textureLod(uIn, uv + vec2(sin(uv.y * 24. + t * 1.3) * .0022 + sin(uv.y * 9. - t * .8) * .002, 0.), lod).rgb, red);
  }
  if (uLamp.x > 0.) { // someone switches on the lamp
    float on = smoothstep(.72, .76, g) * (1. - .35 * step(.5, hash(vec2(floor(t * 18.), 2.))) * smoothstep(.84, .76, g)); vec2 d = (uv - uLamp - vec2(0., .02)) * vec2(1.5, 1.);
    base += (base * vec3(2.1, 1.25, .5) * exp(-dot(d, d) * 5.) + vec3(1., .58, .2) * (exp(-dot(d, d) * vec3(22.)) * .24 + smoothstep(.17, .1, abs(d.x)) * exp(-pow((uv.y - uLamp.y - .012) / .045, 2.)) * .5)) * on * mix(1., .12, smoothstep(.4, .75, lum(base)));
  }
  base *= 1. - (uSize.x > uSize.y ? .62 * smoothstep(.74, 1., (q.y - .2) / .8 + .1) : .84 * smoothstep(.52, .76, q.y)) * g; // quiet ground for the last words
  return base;
}

void main() {
  vec2 p = gl_FragCoord.xy / uDpr; p.y = uSize.y - p.y;
  vec2 q = (p - uBox.xy) / uBox.zw, edge = max(uBox.xy - p, p - uBox.xy - uBox.zw); float d = max(edge.x, edge.y), g = uGo;
  vec3 c;
  if (d < 0.) { c = indoors(q, g); c *= 1. - .5 * exp(d / (uFrame * .9)) * (1. - g); }
  else {
    c = outdoors(p);
    if (d < uFrame) { // white painted wood
      float cut = abs(edge.x - edge.y), grain = noise(edge.x > edge.y ? p * vec2(.9, .05) : p * vec2(.05, .9)), side = edge.x > edge.y ? (p.x < uBox.x ? .95 : .84) : (p.y < uBox.y ? .8 : 1.);
      vec3 wood = vec3(.95, .945, .93) * side * (.93 + .1 * grain) * (1. - .22 * smoothstep(1.4, 0., cut)) * (1. - .22 * smoothstep(uFrame * .4, 0., abs(d - uFrame * .55)) * step(uFrame * .55, d)); c = mix(c, wood, uCome > .35 ? 1. : smoothstep(.2, .35, uCome));
    } else { vec2 s = max(uBox.xy + vec2(0., 10.) - p, p - uBox.xy - uBox.zw - vec2(0., 18.)); float sd = length(max(s - uFrame, 0.)); c *= 1. - .42 * exp(-sd / 16.) * smoothstep(.2, .5, uCome); }
  }
  if (d < 0.) c = mix(outdoors(p), c, smoothstep(.2, .45, uCome));
  vec2 v = p / uSize - .5; c *= 1. - .16 * smoothstep(.35, .75, length(v));
  o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .028, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

interface Options { outside: OutsidePhoto; inside: InsidePhoto }

function createSeat(root: HTMLElement, stage: HTMLElement, host: HTMLElement, { outside, inside }: Options) {
  const stop = new AbortController(), { signal } = stop, find = <T extends HTMLElement>(q: string) => root.querySelector<T>(q)!;
  const outImg = find<HTMLImageElement>('.ws-out > img'), inImg = find<HTMLImageElement>('.ws-in > img'), box = find('.ws-window'), room = find('.ws-room'), side = find('.ws-side'), top = root.querySelector<HTMLElement>('.ws-top'), spans = Array.from(root.querySelectorAll<HTMLElement>('.ws-word'));
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The photos could not be drawn'); return null; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray());
  const places = new Map<string, WebGLUniformLocation | null>(), u = (name: string) => { if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name)); return places.get(name) ?? null; };

  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, born = -1, at = -1, rush = 0, visible = true, dead = false, small = { x: 0, y: 0, w: 1, h: 1 };
  const look = { x: 0, y: 0, tx: 0, ty: 0 }, ready = [false, false];

  const put = (unit: number, source: TexImageSource, mips: boolean) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, textures[unit]!);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); if (mips) gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };
  const textures = [0, 1, 2, 3].map(() => gl.createTexture()); ['uOut', 'uIn', 'uMask', 'uType'].forEach((n, i) => gl.uniform1i(u(n), i));
  const load = (img: HTMLImageElement, i: number) => { if (ready[i] || !img.complete || !img.naturalWidth) return; try { put(i, img, true); ready[i] = true; } catch { root.dispatchEvent(new Event('ws-fail')); } };

  { // Sky in red, water in green, and in blue the band along the ridge where clouds pour over
    const m = document.createElement('canvas'); m.width = 768; m.height = 512; const c = m.getContext('2d')!; c.fillStyle = '#000'; c.fillRect(0, 0, 768, 512); c.globalCompositeOperation = 'lighter';
    const area = (line: PhotoPoint[], edge: number, color: string) => { c.fillStyle = color; c.beginPath(); c.moveTo(-9, edge); line.forEach(([x, y], i) => { if (!i) c.lineTo(-9, y * 512); c.lineTo(x * 768, y * 512); }); c.lineTo(777, line[line.length - 1]![1] * 512); c.lineTo(777, edge); c.fill(); };
    if (outside.ridge?.length) { c.filter = 'blur(1px)'; area(outside.ridge, -9, '#f00'); c.filter = 'blur(16px)'; c.strokeStyle = '#00f'; c.lineWidth = 46; c.beginPath(); outside.ridge.forEach(([x, y]) => c.lineTo(x * 768, y * 512)); const fade = c.createLinearGradient(0, 0, 768, 0); fade.addColorStop(0, '#00f'); fade.addColorStop(0.5, '#00d'); fade.addColorStop(0.78, '#004'); fade.addColorStop(1, '#000'); c.strokeStyle = fade; c.stroke(); }
    if (outside.shore?.length) { c.filter = 'blur(0.7px)'; area(outside.shore, 521, '#0f0'); }
    put(2, m, false);
  }
  /** The browser lays the words out. This copies them to a picture that the shader can bend. */
  const letter = () => {
    const c2 = document.createElement('canvas'); c2.width = canvas.width; c2.height = canvas.height; const c = c2.getContext('2d')!, r0 = stage.getBoundingClientRect(); c.fillStyle = '#000'; c.fillRect(0, 0, c2.width, c2.height); c.scale(dpr, dpr);
    spans.forEach((e) => {
      const s = getComputedStyle(e), r = e.getBoundingClientRect(); c.font = \`\${s.fontWeight} \${s.fontSize} \${s.fontFamily}\`; if ('letterSpacing' in c) c.letterSpacing = s.letterSpacing; c.fillStyle = e.dataset.on === 'sky' ? '#f00' : '#0f0';
      const m = c.measureText(e.textContent ?? ''); c.fillText(e.textContent ?? '', r.left - r0.left, r.top - r0.top + (r.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent);
    });
    put(3, c2, true);
    c.fillStyle = getComputedStyle(spans[0]!).color; c.fillRect(0, 0, 4, 4); const [r = 0, g = 0, b = 0] = c.getImageData(1, 1, 1, 1).data; gl.uniform3f(u('uInk'), r / 255, g / 255, b / 255);
  };

  const draw = () => {
    const age = born < 0 ? 0 : time - born, come = 1 - Math.pow(1 - clamp(age / 3.4), 2.4), go = ease(clamp((at - 0.05) / 0.72));
    // The way in: the window grows until it is the whole view
    const x = mix(small.x, 0, go), y = mix(small.y, 0, go) + Math.sin(time * 0.7) * 3 * (1 - go), w = mix(small.w, W, go), h = mix(small.h, H, go);
    const [l, t, r, b] = inside.pane, iw = inImg.naturalWidth || 3, ih = inImg.naturalHeight || 2, cover = Math.max(W / iw, H / ih) * 1.03, cw = W / iw / cover, ch = H / ih / cover, cx = clamp((l + r) / 2 - cw / 2, 0, 1 - cw), cy = clamp(1 - ch - 0.015, 0, 1 - ch);
    const ow = outImg.naturalWidth || 3, oh = outImg.naturalHeight || 2, wide = W / H > 1, zoom = Math.max(W / ow, H / oh) * (1.045 + 0.13 * (1 - come) + 0.55 * go * go + 0.008 * Math.sin(time * 0.3)), uw = 1 / ow / zoom, uh = 1 / oh / zoom, fx = outside.focus ?? 0.5;
    const pinX = (small.x + small.w / 2) / W, left = clamp(fx - (W * uw) / 2, 0, 1 - W / ow / Math.max(W / ow, H / oh)), ox = wide ? mix((1 - W * uw) * 0.5, clamp(pinX - W * uw * pinX, 0, 1), go) : clamp(left, 0.004, 1 - W * uw - 0.004), oy = 1 - H * uh - 0.012;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 2000); gl.uniform1f(u('uCome'), come); gl.uniform1f(u('uGo'), go); gl.uniform1f(u('uRush'), rush); gl.uniform1f(u('uBehind'), outside.ridge?.length && wide ? 1 : 0);
    gl.uniform2f(u('uLook'), look.x, look.y); gl.uniform2f(u('uChimney'), outside.chimney?.[0] ?? -1, outside.chimney?.[1] ?? -1); gl.uniform2f(u('uLamp'), inside.lamp?.[0] ?? -1, inside.lamp?.[1] ?? -1);
    gl.uniform4f(u('uMapOut'), ox, oy, uw, uh); gl.uniform4f(u('uMapIn'), mix(l, cx, go), mix(t, cy, go), mix(r - l, cw, go), mix(b - t, ch, go)); gl.uniform4f(u('uPane'), l, t, r, b); gl.uniform4f(u('uBox'), x, y, w, h); gl.uniform1f(u('uFrame'), clamp(small.w * 0.035, 7, 14) * (1 + go * 5));
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    const out = 1 - clamp(go * 5); side.style.opacity = String(out * clamp((age - 1.7) / 0.9)); side.style.transform = \`translate3d(0,\${(18 * (1 - clamp((age - 1.7) / 1.1))).toFixed(1)}px,0)\`; side.style.pointerEvents = out > 0.5 ? '' : 'none';
    box.style.opacity = String(out * clamp((age - 2.2) / 0.8)); box.style.pointerEvents = out > 0.5 ? '' : 'none'; if (top) top.dataset.over = go > 0.45 ? 'room' : 'sea';
    const k = clamp((go - 0.86) / 0.14); room.style.opacity = String(k); room.style.transform = \`translate3d(0,\${((1 - k) * 46).toFixed(1)}px,0)\`; room.style.pointerEvents = k > 0.5 ? '' : 'none';
  };

  const goal = () => { const r = root.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - H)); };
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.05, (now - before) / 1000 || 0.016); before = now; time += dt;
    const to = goal(), was = at; at = at < 0 ? to : at + (to - at) * (1 - Math.exp(-dt * 6)); rush += (Math.abs(at - was) / dt * 1.6 - rush) * (1 - Math.exp(-dt * 6));
    look.x += (look.tx - look.x) * (1 - Math.exp(-dt * 3)); look.y += (look.ty - look.y) * (1 - Math.exp(-dt * 3));
    if (ready[0] && ready[1]) { if (born < 0) { born = time; root.dataset.begun = ''; } draw(); }
    run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => {
    W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return; dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / (W * H)));
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); const a = box.getBoundingClientRect(), b = stage.getBoundingClientRect(); small = { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height }; letter(); if (born >= 0) draw();
  };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('ws-fail')), { signal });
  root.dataset.live = ''; host.append(canvas); gl.clearColor(0.83, 0.845, 0.85, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  [outImg, inImg].forEach((img, i) => { load(img, i); img.addEventListener('load', () => load(img, i), { signal }); });
  const sizes = new ResizeObserver(measure); sizes.observe(stage);
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; before = performance.now(); run(); }); watch.observe(root);
  document.fonts.ready.then(() => { if (!dead) measure(); }); document.fonts.addEventListener('loadingdone', measure, { signal }); document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  stage.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { look.tx = (e.clientX / W - 0.5) * 2; look.ty = (e.clientY / H - 0.5) * 2; } }, { signal });
  const enter = () => window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + (root.offsetHeight - H) * 0.92, behavior: 'smooth' });
  box.addEventListener('click', (e) => { e.preventDefault(); enter(); }, { signal });
  room.addEventListener('focusin', () => { if (goal() < 0.8) enter(); }, { signal });
  side.addEventListener('focusin', () => { if (goal() > 0.1) window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top }); }, { signal });
  run();
  return () => {
    dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext();
    delete root.dataset.live; delete root.dataset.begun; [side, box, room].forEach((e) => e.removeAttribute('style')); if (top) delete top.dataset.over;
  };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function WindowSeat({
  outside = OUTSIDE, inside = INSIDE, words = ['Far', 'from everything'],
  text = 'One red house at the end of the road. Three beds, a wood stove, and the sea on two sides.',
  brand = { label: 'Ytterst', href: '#' }, shortcut = { label: 'Book a week', href: '#' }, peek = 'Look inside',
  arrival = { title: 'Come in. The kettle is on.', text: 'Free weeks from May to September. Sample price: 9,400 kr.', action: { label: 'See free weeks', href: '#' } },
  pace = 2, ink = '#b30d18', className, style,
}: WindowSeatProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), photos = JSON.stringify([outside, inside]), line = words.join('|');

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'); let end: (() => void) | null = null;
    const begin = () => { end?.(); end = null; if (!calm.matches && root.current && stage.current && host.current) { const [o, i] = JSON.parse(photos) as [OutsidePhoto, InsidePhoto]; end = createSeat(root.current, stage.current, host.current, { outside: o, inside: i }); } };
    const fail = () => { end?.(); end = null; }, el = root.current;
    begin(); calm.addEventListener('change', begin); el?.addEventListener('ws-fail', fail);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('ws-fail', fail); end?.(); };
  }, [photos, line, ink]);

  const vars = { '--ws-ink': ink, '--ws-pace': clamp(pace, 1, 4), ...style } as CSSProperties;
  return (
    <section ref={root} className={\`ws\${className ? \` \${className}\` : ''}\`} style={vars}>
      <div ref={stage} className="ws-stage">
        <div className="ws-out"><img src={outside.src} srcSet={outside.srcSet} sizes="max(100vw, 150vh)" alt={outside.alt} crossOrigin="anonymous" fetchPriority="high" onError={again} /></div>
        <div ref={host} className="ws-canvas" aria-hidden="true" />
        {(brand || shortcut) && <div className="ws-top">{brand && <a className="ws-brand" href={brand.href}>{brand.label}</a>}{shortcut && <a className="ws-short" href={shortcut.href}>{shortcut.label}</a>}</div>}
        <h1 className="ws-title"><span className="ws-sky"><span className="ws-word" data-on="sky">{words[0]}</span></span> <span className="ws-sea">{words[1].split(' ').map((w, i) => <span key={i} className="ws-word" data-on="sea">{w}</span>).flatMap((e, i) => (i ? [' ', e] : [e]))}</span></h1>
        <div className="ws-side">{text && <p>{text}</p>}</div>
        <a className="ws-window" href="#ws-room"><span>{peek}</span></a>
        <div className="ws-in"><img src={inside.src} srcSet={inside.srcSet} sizes="max(100vw, 150vh)" alt={inside.alt} crossOrigin="anonymous" onError={again} />
          <div id="ws-room" className="ws-room"><h2>{arrival.title}</h2>{arrival.text && <p>{arrival.text}</p>}{arrival.action && <a className="ws-action" href={arrival.action.href}>{arrival.action.label}</a>}</div>
        </div>
      </div>
    </section>
  );
}

export default WindowSeat;
`;export{e as default};