var e=`'use client';

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './PhotoPath.css';

/* ---------------------------------- Props --------------------------------- */

export interface PathPhoto {
  src: string;
  srcSet?: string;
  alt: string;
  caption?: ReactNode;
  /** Width divided by height of the frame. The photo is cropped to it. */
  ratio?: number;
  /** Width of the frame. 100 is about the height of the screen. */
  size?: number;
  /** Height of the middle of the frame on the screen, from 0 (top) to 1 (bottom). */
  at?: number;
  /** Space before the frame, in the unit of size. May be negative, to let frames overlap. */
  gap?: number;
  /** How near it hangs, -1 (far, slow) to 1 (near, fast). Near photos cover the track, far ones lie under it. */
  depth?: number;
  /** The part of the photo to keep in view, from 0 to 1. */
  focus?: [x: number, y: number];
  /** What moves in the photo while nobody scrolls. */
  life?: 'wind' | 'water' | 'aurora';
  /** For a photo taken through a window: the glass, as left, top, right and bottom parts of the photo. The land outside then rushes by. */
  pane?: [left: number, top: number, right: number, bottom: number];
}

export interface PathStop {
  /** Large words. Every string is one line. */
  words: string[];
  /** Small line above the words. */
  label?: string;
  text?: ReactNode;
  /** Colour of the sky here. It melts into the next one along the way. */
  ground: string;
  /** Colour of the type on that ground. */
  ink: string;
  weather?: 'snow';
  photos: PathPhoto[];
}

export interface PhotoPathProps {
  stops?: PathStop[];
  brand?: { label: string; href: string } | null;
  /** The link at the top right. */
  shortcut?: { label: string; href: string } | null;
  /** The button at the last stop. */
  action?: { label: string; href: string; note?: string } | null;
  hint?: string;
  /** Pixels of path for one pixel of scrolling. Above 1 travels faster. */
  speed?: number;
  /** The railway track that is laid as you go. */
  track?: boolean;
  /** Colour of the lamp at the head of the track. */
  lamp?: string;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => ({ src: \`https://images.unsplash.com/photo-\${id}?w=1600&q=76&auto=format&fit=max\`, srcSet: [800, 1600, 2200].map((w) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=76&auto=format&fit=max \${w}w\`).join(', ') });
const STOPS: PathStop[] = [
  {
    label: 'Friday, 18:10', words: ['Leave', 'after work'], text: 'Bring one bag. Your bed is made, and the first bend comes before the soup does.', ground: '#e5a336', ink: '#1f1204',
    photos: [
      { ...photo('1622812071948-7d326f2d03ff'), alt: 'A long red and white train leaning into a bend above a forest', caption: 'The first bend', ratio: 1.42, size: 96, at: 0.47, gap: 12, depth: 0.3, life: 'wind', focus: [0.4, 0.5] },
      { ...photo('1728228694312-9e230bb9cee0'), alt: 'Birch trees with yellow leaves', caption: 'Birches, for an hour', ratio: 0.78, size: 38, at: 0.66, gap: 14, depth: -0.5, life: 'wind' },
    ],
  },
  {
    label: '21:40', words: ['Dinner with', 'the fjords'], text: 'Every seat in the dining car faces the water. In June it is still light at dessert.', ground: '#1f3a42', ink: '#e9f3ef',
    photos: [
      { ...photo('1603270504031-4344a08b28b6'), alt: 'Red seats beside a train window, with green hills outside', caption: 'Car four, any seat', ratio: 1.5, size: 74, at: 0.4, gap: 12, depth: 0.4, pane: [0.325, 0.285, 0.742, 0.75] },
      { ...photo('1500207132533-4ffb1049612f'), alt: 'A small boat on a still fjord under low cloud', caption: 'The last ferry', ratio: 0.8, size: 42, at: 0.62, gap: 10, depth: -0.5, life: 'water', focus: [0.5, 0.5] },
      { ...photo('1554140781-33058d9962b9'), alt: 'Red cabins on rocks below a steep mountain', caption: 'Lights on at ten', ratio: 1.5, size: 88, at: 0.45, gap: 9, depth: 0.3, life: 'water' },
    ],
  },
  {
    label: 'Saturday, 07:25', words: ['Wake up', 'in snow'], text: 'We let you sleep through the border. Coffee comes to the door when you raise the blind.', ground: '#edf4fc', ink: '#17222e', weather: 'snow',
    photos: [
      { ...photo('1707056331578-88ea0f1bafac'), alt: 'Three reindeer walking past a snowy forest', caption: 'They have right of way', ratio: 1.5, size: 82, at: 0.42, gap: 10, depth: 0.3, focus: [0.3, 0.6] },
      { ...photo('1521930651981-dceaf670cc58'), alt: 'Two reindeer crossing a white plain', caption: 'Nothing else for miles', ratio: 1.5, size: 66, at: 0.6, gap: 8, depth: -0.4 },
    ],
  },
  {
    label: 'Saturday, 22:00', words: ['Stay for', 'the lights'], text: 'Two nights in a cabin at the end of the line, and a seat home on Monday.', ground: '#04120f', ink: '#dcf8e8', weather: 'snow',
    photos: [{ ...photo('1792442454185-fbe1a58474b4'), alt: 'Green northern lights over a lit wooden shelter in a snowy forest', caption: 'End of the line', ratio: 1.5, size: 122, at: 0.47, gap: 12, depth: 0.15, life: 'aurora' }],
  },
];

/* --------------------------------- Shaders --------------------------------- */

const NOISE = \`
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }\`;
const HEAD = '#version 300 es\\nprecision highp float;\\nuniform vec2 uSize; uniform float uTime, uRush, uDpr;';

const FULL_VS = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;

/** One long sky lies along the path. Lamp light falls on it. */
const SKY_FS = \`\${HEAD}
uniform sampler2D uSky; uniform vec2 uSpan, uLampAt; uniform vec3 uLamp; out vec4 o; \${NOISE}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
  float drift = noise(p / uSize.y * 1.6 + vec2(uTime * .05 + uSpan.x * 3., uTime * .03)) - .5;
  vec3 c = texture(uSky, vec2(uSpan.x + (p.x + drift * uSize.y * .3) * uSpan.y, .5)).rgb;
  float light = dot(c, vec3(.3, .59, .11));
  c *= 1. + drift * .1; c += uLamp * exp(-length(p - uLampAt) / (uSize.y * .13)) * mix(.5, .16, light);
  o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .028, 1.);
}\`;

/** A photo is a sheet that bows when the path moves. */
const PHOTO_VS = \`\${HEAD}
uniform vec4 uRect; out vec2 v;
void main() {
  int c = gl_VertexID / 6, k = gl_VertexID % 6; vec2 g = vec2(c % 12, c / 12) + vec2(k == 1 || k == 2 || k == 4, k == 2 || k == 4 || k == 5);
  v = g / vec2(12., 16.); vec2 p = uRect.xy + v * uRect.zw; float bow = 1. - pow(v.y * 2. - 1., 2.), s = clamp(uRush, -1.6, 1.6);
  p.x += s * bow * uRect.w * .13; p.y += (v.y - .5) * uRect.w * abs(s) * .05 * sin(v.x * 3.1416); // the middle hangs behind
  gl_Position = vec4(p.x / uSize.x * 2. - 1., 1. - p.y / uSize.y * 2., 0., 1.);
}\`;
const PHOTO_FS = \`\${HEAD}
uniform sampler2D uPhoto; uniform vec4 uMap, uPane; uniform float uOpen, uLife, uTravel; uniform vec2 uTouch; uniform float uHot; in vec2 v; out vec4 o; \${NOISE}
void main() {
  if (v.y > uOpen + .0001) discard; // the blind goes down
  vec2 d = v - uTouch, uv = uMap.xy + (v - .5) * uMap.zw; float near = exp(-dot(d, d) * 14.) * uHot;
  uv -= d * near * .16 * uMap.zw + (1. - uOpen) * vec2(0., .12);
  if (uLife > .5 && uLife < 1.5) { float w = noise(uv * 3.5 + vec2(uTime * .4, 0.)); uv += vec2(sin(uTime * 1.2 + uv.y * 8. + w * 5.), .4 * cos(uTime + uv.x * 7. + w * 4.)) * .0042 * smoothstep(.95, .3, uv.y) * (.3 + w); }
  if (uLife > 1.5 && uLife < 2.5) { float w = smoothstep(.63, .95, uv.y); uv.x += (sin(uv.y * 150. - uTime * 2.1) * .6 + sin(uv.y * 63. + uTime * 1.3 + uv.x * 9.)) * .0045 * w; uv.y += sin(uv.x * 26. + uTime * 1.1 + uv.y * 40.) * .003 * w; }
  float sky = smoothstep(.62, .3, uv.y); if (uLife > 2.5) uv.x += (noise(vec2(uv.x * 3.5 + uTime * .11, uTime * .16)) - .5) * .085 * smoothstep(.5, .08, uv.y);
  vec2 split = vec2(uRush * .0022 * uMap.z, 0.);
  vec3 c = vec3(texture(uPhoto, uv + split).r, texture(uPhoto, uv).g, texture(uPhoto, uv - split).b);
  if (uPane.z > 0.) { // the land outside the window rushes past
    vec2 half_ = (uPane.zw - uPane.xy) * .5, q = abs(uv - uPane.xy - half_) * vec2(1.5, 1.), h = half_ * vec2(1.5, 1.); float r = .05, e = length(max(q - h + r, 0.)) - r, inside = smoothstep(.002, -.004, e);
    if (inside > 0.) { vec3 s = vec3(0.); float far = (uv.y - uPane.y) / (uPane.w - uPane.y), jit = hash(gl_FragCoord.xy), run = uTravel * mix(.12, 1., far * far), blur = mix(.02, .2, far * far);
      for (int i = 0; i < 12; i++) { float x = uv.x + run + (float(i) + jit) / 12. * blur, w = (uPane.z - uPane.x) * .8, m = abs(mod(x, 2. * w) - w); s += texture(uPhoto, vec2(uPane.x + (uPane.z - uPane.x) * .1 + m, clamp(uv.y, uPane.y + .012, uPane.w - .02))).rgb; }
      s /= 12.; s += vec3(.9, 1., .95) * .06 * smoothstep(.06, 0., abs(fract((uv.x + uv.y * .4) * 2.2) - .5)); c = mix(c, s, inside); }
  }
  if (uLife > 2.5) { float ray = noise(vec2(uv.x * 9. + uTime * .3, uTime * .25)) * .6 + noise(vec2(uv.x * 23. - uTime * .4, 4.)) * .4, green = smoothstep(.05, .4, c.g - c.r); c *= 1. + green * sky * (ray * 1.5 - .5); c += vec3(1., .42, .1) * smoothstep(.25, .8, c.r - c.b) * .22 * (noise(vec2(uTime * 3.5, 2.)) - .4); }
  c *= 1. + near * .14; o = vec4(c, 1.);
}\`;

/** Two rails and their sleepers, laid just ahead of the lamp. */
const TRACK_VS = \`\${HEAD}
layout(location = 0) in vec4 a; uniform float uShift; out vec2 v;
void main() { v = a.zw; gl_Position = vec4((a.x - uShift) / uSize.x * 2. - 1., 1. - a.y / uSize.y * 2., 0., 1.); }\`;
const TRACK_FS = \`\${HEAD}
uniform float uHead, uWide; uniform vec3 uInk, uLamp; in vec2 v; out vec4 o; \${NOISE}
void main() {
  float back = uHead - v.x, t = abs(v.y) * uWide, step_ = uWide * 1.05, cell = floor(v.x / step_), along = abs(fract(v.x / step_) - .5) * step_, aa = .8 / uDpr;
  float rail = smoothstep(aa, -aa, abs(t - uWide * .56) - max(.9, uWide * .055)) * step(0., back);
  float lands = clamp((uHead + uWide * 9. - (cell + .5) * step_) / (uWide * 7. * (.6 + .8 * hash(vec2(cell, 3.)))), 0., 1.); // sleepers fall into place first
  float grow = lands * lands * (3. - 2. * lands), tie = smoothstep(aa, -aa, along - uWide * .1) * smoothstep(aa, -aa, t - uWide * .92 * grow) * step(.02, lands) * .55;
  float glow = exp(-max(back, 0.) / (uWide * 9.)) * step(0., back), a = max(rail, tie);
  float dash = smoothstep(uWide * 6., 0., abs(mod(back - uTime * uWide * 26., uWide * 130.) - uWide * 6.)) * rail; // a gleam runs along the rails
  o = vec4(mix(uInk, uLamp, max(glow, dash)), a * (.78 + .22 * glow));
}\`;

const LAMP_FS = \`\${HEAD}
uniform vec2 uLampAt; uniform vec3 uLamp; uniform vec3 uFlake; uniform float uSnow, uWide, uScroll; out vec4 o; \${NOISE}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, d = p - uLampAt; float r = length(d) / uWide, f = .92 + .08 * noise(vec2(uTime * 6., 1.));
  float core = smoothstep(.62, .42, r), halo = exp(-r * .62) * .8 * f; vec4 c = vec4(mix(uLamp, vec3(1.), core * .7), max(core, halo));
  float s = 0.; if (uSnow > .01) for (int k = 0; k < 4; k++) { float z = 1. + float(k) * .7, size = uSize.y / (4. + 2.5 * float(k)); vec2 q = p + vec2(uScroll / z - uTime * 14. / z + sin(uTime * .5 + float(k) * 2. + p.y * .006) * 16., -uTime * (95. / z)); q += float(k) * 71.;
    vec2 i = floor(q / size), g = fract(q / size) - .5, at = (vec2(hash(i + float(k)), hash(i + 9.)) - .5) * .8; float w = size * (.016 + .022 * hash(i + 4.)); vec2 e = (g - at) * size; e.x /= 1. + min(abs(uRush) * 5., 7.); s += smoothstep(w, w * .25, length(e)) * step(.35, hash(i + 2.)) * (.95 - .15 * float(k)); }
  s = min(s, 1.) * uSnow; o = uSnow > .01 ? vec4(uFlake, s) : c;
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
type RGB = [number, number, number];

/** Any CSS colour to numbers from 0 to 1. */
function reader() {
  const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d', { willReadFrequently: true });
  return (colour: string): RGB => { if (!x) return [0, 0, 0]; x.clearRect(0, 0, 1, 1); x.fillStyle = colour; x.fillRect(0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255]; };
}
/** Colours are mixed in OKLab, so amber reaches blue without turning grey or green. */
const lab = (c: RGB): RGB => {
  const [r, g, b] = c.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)) as RGB;
  const l = Math.cbrt(0.4122 * r + 0.5363 * g + 0.0515 * b), m = Math.cbrt(0.2119 * r + 0.6807 * g + 0.1074 * b), s = Math.cbrt(0.0883 * r + 0.2817 * g + 0.63 * b);
  return [0.2105 * l + 0.7936 * m - 0.0041 * s, 1.978 * l - 2.4286 * m + 0.4506 * s, 0.0259 * l + 0.7828 * m - 0.8087 * s];
};
const rgb = ([L, a, b]: RGB): RGB => {
  const l = (L + 0.3963 * a + 0.2158 * b) ** 3, m = (L - 0.1056 * a - 0.0639 * b) ** 3, s = (L - 0.0895 * a - 1.2915 * b) ** 3;
  return [4.0767 * l - 3.3077 * m + 0.231 * s, -1.2685 * l + 2.6098 * m - 0.3413 * s, -0.0042 * l - 0.7034 * m + 1.7076 * s].map((v) => clamp(v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)) as RGB;
};

interface Box { x: number; y: number; w: number; h: number }
interface Shot { p: PathPhoto; el: HTMLElement; img: HTMLImageElement; tex: WebGLTexture | null; box: Box; open: number; hot: number; tx: number; ty: number }
interface Text { el: HTMLElement; letters: HTMLElement[]; x: number; w: number; come: number }

function createPath(root: HTMLElement, stage: HTMLElement, host: HTMLElement, stops: PathStop[], options: { speed: number; track: boolean; lamp: string }) {
  const stop = new AbortController(), { signal } = stop, read = reader(), lamp = read(options.lamp);
  const grounds = stops.map((s) => lab(read(s.ground))), inks = stops.map((s) => read(s.ink));
  const panes = Array.from(stage.querySelectorAll<HTMLElement>('.pp-stop'));
  const texts: Text[] = panes.map((e) => { const el = e.querySelector<HTMLElement>('.pp-say')!; return { el, letters: Array.from(el.querySelectorAll<HTMLElement>('.pp-words i')), x: 0, w: 0, come: 0 }; });
  const shots: Shot[] = panes.flatMap((e, k) => Array.from(e.querySelectorAll<HTMLElement>('.pp-photo'), (el, i) => ({ p: stops[k]!.photos[i]!, el, img: el.querySelector('img')!, tex: null, box: { x: 0, y: 0, w: 1, h: 1 }, open: 0, hot: 0, tx: 0.5, ty: 0.5 })));
  const top = stage.querySelector<HTMLElement>('.pp-top'), hint = stage.querySelector<HTMLElement>('.pp-hint');
  let W = 1, H = 1, U = 1, dpr = 1, long = 1, at = -1, rush = 0, time = 0, born = -1, frame = 0, before = 0, visible = true, dead = false, edges: [number, number][] = [], curve: [number, number, number][] = [], strip = 0, laid = 0;

  /* The picture */
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  const made = new Map<string, { program: WebGLProgram; u: (n: string) => WebGLUniformLocation | null }>(); let ready = false;
  const build = (name: string, vs: string, fs: string) => {
    const program = gl!.createProgram();
    for (const [type, code] of [[gl!.VERTEX_SHADER, vs], [gl!.FRAGMENT_SHADER, fs]] as const) { const s = gl!.createShader(type)!; gl!.shaderSource(s, code); gl!.compileShader(s); gl!.attachShader(program, s); gl!.deleteShader(s); }
    gl!.linkProgram(program); if (!gl!.getProgramParameter(program, gl!.LINK_STATUS)) { console.error(name, gl!.getProgramInfoLog(program)); return false; }
    const at_ = new Map<string, WebGLUniformLocation | null>();
    made.set(name, { program, u: (n) => { if (!at_.has(n)) at_.set(n, gl!.getUniformLocation(program, n)); return at_.get(n) ?? null; } }); return true;
  };
  const sky = gl?.createTexture() ?? null, rails = gl?.createBuffer() ?? null, vao = gl?.createVertexArray() ?? null, empty = gl?.createVertexArray() ?? null;
  if (gl && build('sky', FULL_VS, SKY_FS) && build('photo', PHOTO_VS, PHOTO_FS) && build('track', TRACK_VS, TRACK_FS) && build('lamp', FULL_VS, LAMP_FS)) {
    ready = true; gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE); host.append(canvas); root.dataset.drawn = '';
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, rails); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  }
  const smoothTexture = () => { gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE); gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE); };
  const upload = (s: Shot) => {
    if (!gl || !ready || s.tex || !s.img.complete || !s.img.naturalWidth) return;
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s.img); } catch { gl.deleteTexture(t); return; } // a photo from a server without CORS stays a normal image
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); smoothTexture(); s.tex = t; s.el.dataset.drawn = '';
  };
  shots.forEach((s) => s.img.addEventListener('load', () => { upload(s); run(); }, { signal }));

  /** Puts everything along the path, left to right. */
  const lay = () => {
    let x = Math.max(W * 0.045, 20); const firsts: number[] = [], lasts: number[] = [], knots: [number, number][] = [[-W * 0.3, H * 0.86]];
    stops.forEach((s, k) => {
      const t = texts[k]!, last = k > 0 && k === stops.length - 1; if (k) x += U * 40;
      const say = () => { t.x = x; t.w = t.el.offsetWidth; x += t.w; const h = t.el.offsetHeight, y = Math.max(76, (H * 0.9 - h) * 0.5); t.el.style.top = \`\${Math.round(y)}px\`; const low = clamp(y + h + U * 6, H * 0.85, H * 0.95); knots.push([t.x - U * 3, low], [t.x + Math.min(t.w * 0.8, U * 42), low]); }; // the track stays below the text
      firsts[k] = x; if (!last) say(); // the last stop shows its photos first, so the journey ends at the words
      let inside = 0; for (let q = 0; q < k; q++) inside += stops[q]!.photos.length;
      s.photos.forEach((p, i) => {
        const b = shots[inside + i]!.box, r = p.ratio ?? 1.5; b.w = (p.size ?? 70) * U; b.h = Math.min(b.w / r, H * 0.74); b.w = b.h * r; x += (p.gap ?? 8) * U; b.x = last && !i ? x -= (p.gap ?? 8) * U : x; b.y = clamp((p.at ?? 0.5) * H - b.h / 2, 76, H - b.h - 58); x += b.w;
        // Under near photos the track hides, over far ones it shows. It never runs through a caption.
        if ((p.depth ?? 0) > 0) knots.push([b.x - U, b.y + b.h * 0.8], [b.x + b.w * 0.6, b.y + b.h * 0.7]); else knots.push([b.x + b.w * 0.55, b.y + b.h * 0.3], [b.x + b.w + U, b.y + b.h * 0.5]);
      });
      if (last) { x += U * 24; say(); } lasts[k] = x;
    });
    long = Math.max(x + Math.max(W * 0.05, 20), W + 1); knots.push([long + W * 0.3, H * 0.8]);
    edges = stops.slice(1).map((_, k) => [lasts[k]! - U * 34, firsts[k + 1]! - U * 2]);
    root.style.height = \`\${Math.round((long - W) / options.speed + H)}px\`;
    // One smooth line through all knots, with its length along the way
    curve = []; let far = 0;
    for (let i = 0; i < knots.length - 1; i++) {
      const [a, b, c, d] = [knots[Math.max(0, i - 1)]!, knots[i]!, knots[i + 1]!, knots[Math.min(knots.length - 1, i + 2)]!], n = Math.max(8, Math.round((c[0] - b[0]) / 14)), ma = ((c[1] - a[1]) / (c[0] - a[0])) * (c[0] - b[0]) * 0.8, mb = ((d[1] - b[1]) / (d[0] - b[0])) * (c[0] - b[0]) * 0.8;
      for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t, px = mix(b[0], c[0], t), py = (2 * t3 - 3 * t2 + 1) * b[1] + (t3 - 2 * t2 + t) * ma + (3 * t2 - 2 * t3) * c[1] + (t3 - t2) * mb, l = curve[curve.length - 1]; if (l) far += Math.hypot(px - l[0], py - l[1]); curve.push([px, py, far]); }
    }
    if (!gl || !ready) return;
    const wide = Math.max(9, U * 1.5), v = new Float32Array(curve.length * 8);
    curve.forEach(([px, py, l], i) => { const p = curve[Math.max(0, i - 1)]!, q = curve[Math.min(curve.length - 1, i + 1)]!, dx = q[0] - p[0], dy = q[1] - p[1], m = Math.hypot(dx, dy) || 1, nx = -dy / m, ny = dx / m; v.set([px + nx * wide, py + ny * wide, l, 1, px - nx * wide, py - ny * wide, l, -1], i * 8); });
    strip = curve.length * 2; gl.bindBuffer(gl.ARRAY_BUFFER, rails); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
    const n = 2048, d = new Uint8Array(n * 4); for (let i = 0; i < n; i++) d.set([...rgb(groundAt((i / (n - 1)) * long)).map((c) => Math.round(c * 255)), 255], i * 4);
    gl.bindTexture(gl.TEXTURE_2D, sky); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, n, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); smoothTexture();
  };
  /** Which stop is here, as a number that slides from one to the next. */
  const place = (x: number) => { let k = 0; edges.forEach(([a, b], i) => { if (x > a) { const t = clamp((x - a) / (b - a)); k = i + t * t * (3 - 2 * t); } }); return k; };
  const between = (list: RGB[], k: number): RGB => { const i = Math.min(list.length - 1, Math.floor(k)), a = list[i]!, b = list[Math.min(list.length - 1, i + 1)]!, t = k - i; return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; };
  const groundAt = (x: number) => between(grounds, place(x));
  const pointAt = (x: number) => { let a = 0, b = curve.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (curve[m]![0] < x) a = m; else b = m; } const p = curve[a]!, q = curve[b]!, t = clamp((x - p[0]) / Math.max(0.001, q[0] - p[0])); return [mix(p[0], q[0], t), mix(p[1], q[1], t), mix(p[2], q[2], t)] as const; };

  const paint = (dt: number) => {
    const age = born < 0 ? 0 : time - born, come = 1 - (1 - clamp(age / 2.4)) ** 4, X = at - (1 - come) * W * 0.55, mid = X + W / 2, snowing = clamp(stops.reduce((s, q, k) => s + (q.weather === 'snow' ? clamp(1 - Math.abs(place(X + W * 0.6) - k)) : 0), 0));
    // Words
    texts.forEach((t, k) => {
      const x = t.x - X, on = x < W && x + t.w > -W * 0.2; if (t.el.dataset.on !== String(on)) t.el.dataset.on = String(on);
      t.el.style.transform = \`translate3d(\${x.toFixed(1)}px,0,0)\`;
      const last = k === texts.length - 1 && at > long - W - 2;
      t.come = clamp(t.come + dt * (born >= 0 && (x < W * 0.8 || last) ? 1 : x > W ? -9 : 0), 0, 2.2);
      if (on) t.letters.forEach((e, i) => { const q = clamp((t.come - i * 0.045) / 0.85), z = (1 - q) ** 4, lean = clamp(rush, -1.5, 1.5) * (0.35 + 0.65 * Math.abs(Math.sin(i * 7.3 + k))); e.style.transform = \`translate3d(\${(lean * 0.05).toFixed(3)}em,\${(z * 1.15).toFixed(3)}em,0) rotate(\${(z * 14).toFixed(2)}deg) skewX(\${(lean * 9).toFixed(2)}deg)\`; });
      t.el.style.setProperty('--_say', clamp(t.come - 0.55).toFixed(3));
    });
    // Photos
    const order = shots.map((s) => {
      const depth = s.p.depth ?? 0, x = s.box.x - X + (s.box.x + s.box.w / 2 - mid) * depth * 0.14, seen = x < W * 1.1 && x + s.box.w > -W * 0.1;
      if (born >= 0 && x < W * 0.94) s.open = clamp(s.open + dt / 1.35); else if (x > W * 1.05) s.open = 0;
      s.el.style.transform = \`translate3d(\${x.toFixed(1)}px,\${s.box.y.toFixed(1)}px,0)\`; s.el.style.width = \`\${s.box.w.toFixed(1)}px\`; s.el.style.setProperty('--_h', \`\${s.box.h.toFixed(1)}px\`); s.el.style.setProperty('--_open', (s.open).toFixed(3));
      if (s.el.dataset.on !== String(seen)) s.el.dataset.on = String(seen);
      return { s, x, seen, depth };
    });
    if (top) { const ink = Math.round(place(X + W * 0.09)), right = Math.round(place(X + W * 0.94)); top.style.setProperty('--_left', stops[ink]!.ink); top.style.setProperty('--_right', stops[right]!.ink); }
    if (hint) hint.style.opacity = String(clamp(1 - at / (W * 0.12)) * clamp(age - 1.6));
    if (!gl || !ready) { stage.style.backgroundColor = \`rgb(\${rgb(groundAt(mid)).map((v) => Math.round(v * 255)).join(' ')})\`; if (born < 0) born = time; return; }

    const go = at / Math.max(1, long - W), headX = X + W * mix(0.62, 0.8, go), head = pointAt(clamp(headX, -W * 0.3, long + W * 0.28)); laid = born < 0 ? head[2] : head[2] - (1 - come) * W * 0.4;
    const spot: [number, number] = options.track ? [head[0] - X, head[1]] : [-9999, -9999], wide = Math.max(9, U * 1.5);
    const use = (name: string) => { const p = made.get(name)!; gl.useProgram(p.program); gl.uniform2f(p.u('uSize'), W, H); gl.uniform1f(p.u('uTime'), time % 900); gl.uniform1f(p.u('uRush'), rush); gl.uniform1f(p.u('uDpr'), dpr); return p.u; };
    gl.viewport(0, 0, canvas.width, canvas.height); gl.activeTexture(gl.TEXTURE0); gl.disable(gl.BLEND); gl.bindVertexArray(empty);
    let u = use('sky'); gl.bindTexture(gl.TEXTURE_2D, sky); gl.uniform2f(u('uSpan'), X / long, 1 / long); gl.uniform2f(u('uLampAt'), ...spot); gl.uniform3f(u('uLamp'), ...lamp); gl.drawArrays(gl.TRIANGLES, 0, 3);
    const sheets = (near: boolean) => {
      u = use('photo'); gl.bindVertexArray(empty);
      for (const { s, x, seen, depth } of order) {
        if (!seen || !s.tex || s.open <= 0 || depth > 0 !== near) continue;
        const { w, h, y } = s.box, iw = s.img.naturalWidth, ih = s.img.naturalHeight, f = s.p.focus ?? [0.5, 0.5], ease = 1 - (1 - s.open) ** 4, zoom = 1.13 + 0.03 * Math.sin(time * 0.24 + s.box.x) + (1 - ease) * 0.45 - s.hot * 0.03, k = Math.max(w / iw, h / ih) * zoom, mw = w / (k * iw), mh = h / (k * ih), slide = clamp((x + w / 2 - W / 2) / W, -1, 1) * -0.05 * mw;
        gl.uniform4f(u('uRect'), x, y, w, h); gl.uniform4f(u('uMap'), clamp(f[0] - slide, mw / 2, 1 - mw / 2), clamp(f[1], mh / 2, 1 - mh / 2), mw, mh); gl.uniform1f(u('uOpen'), ease); gl.uniform1f(u('uHot'), s.hot); gl.uniform2f(u('uTouch'), s.tx, s.ty);
        gl.uniform4f(u('uPane'), ...(s.p.pane ?? [0, 0, 0, 0])); gl.uniform1f(u('uLife'), ['', 'wind', 'water', 'aurora'].indexOf(s.p.life ?? '')); gl.uniform1f(u('uTravel'), time * 0.16 + at / W * 0.7);
        gl.bindTexture(gl.TEXTURE_2D, s.tex); gl.drawArrays(gl.TRIANGLES, 0, 12 * 16 * 6);
      }
    };
    sheets(false); gl.enable(gl.BLEND);
    if (options.track) { u = use('track'); gl.bindVertexArray(vao); gl.uniform1f(u('uShift'), X); gl.uniform1f(u('uHead'), laid); gl.uniform1f(u('uWide'), wide); gl.uniform3f(u('uInk'), ...between(inks, Math.round(place(X + W * 0.45)))); gl.uniform3f(u('uLamp'), ...lamp); gl.drawArrays(gl.TRIANGLE_STRIP, 0, strip); }
    const air = (at_: [number, number], snow: number) => { u = use('lamp'); gl.bindVertexArray(empty); gl.uniform2f(u('uLampAt'), ...at_); gl.uniform3f(u('uLamp'), ...lamp); gl.uniform1f(u('uSnow'), snow); const day = between(grounds, place(mid))[0]; gl.uniform3f(u('uFlake'), mix(1, 0.7, day), mix(1, 0.78, day), mix(1, 0.88, day)); gl.uniform1f(u('uWide'), wide); gl.uniform1f(u('uScroll'), X); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    if (options.track) air(spot, 0);
    gl.disable(gl.BLEND); sheets(true); gl.enable(gl.BLEND);
    if (snowing > 0.01) air([-9999, -9999], snowing);
    if (born < 0 && (shots[0]?.tex || time > 1.5)) { born = time; root.dataset.begun = ''; }
  };

  const where = () => { const r = root.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - H)) * (long - W); };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.05), to = where(), old = at; before = now; frame = 0; time += dt;
    at += (to - at) * (1 - Math.exp(-dt * 5.5)); if (Math.abs(to - at) < 0.05) at = to;
    rush += (clamp((at - old) / Math.max(dt, 0.004) / (W * 1.6), -2, 2) - rush) * (1 - Math.exp(-dt * 8));
    shots.forEach((s) => { s.hot += ((s.el.dataset.hot === '' ? 1 : 0) - s.hot) * (1 - Math.exp(-dt * 6)); });
    paint(dt); run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }
  const size = () => {
    const part = long > 1 && at > 0 ? at / (long - W) : 0; W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); U = Math.min(H, W * 1.6) / 100; dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.4e6 / (W * H)));
    stage.style.setProperty('--_u', \`\${U.toFixed(2)}px\`); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); lay(); at = at < 0 ? where() : part * (long - W); paint(0); run();
  };

  root.dataset.live = ''; shots.forEach(upload);
  shots.forEach((s) => {
    s.el.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = s.el.getBoundingClientRect(); s.tx = (e.clientX - r.left) / s.box.w; s.ty = (e.clientY - r.top) / s.box.h; s.el.dataset.hot = ''; }, { signal, passive: true });
    s.el.addEventListener('pointerleave', () => { delete s.el.dataset.hot; }, { signal });
  });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  canvas.addEventListener('webglcontextlost', () => { ready = false; canvas.remove(); delete root.dataset.drawn; shots.forEach((s) => { s.tex = null; delete s.el.dataset.drawn; }); }, { signal });
  // Someone who tabs to a link further on is taken there
  stage.addEventListener('focusin', (e) => { const k = panes.findIndex((p) => p.contains(e.target as Node)), t = texts[k]; stage.scrollLeft = 0; if (t && (t.x - at < 0 || t.x + t.w - at > W)) scrollTo({ top: scrollY + root.getBoundingClientRect().top + clamp(t.x - W * 0.1, 0, long - W) / options.speed }); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }, { rootMargin: '15%' }); seen.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); document.fonts?.ready.then(() => { if (!dead) size(); });

  return () => {
    dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); gl?.getExtension('WEBGL_lose_context')?.loseContext(); canvas.remove();
    delete root.dataset.live; delete root.dataset.drawn; delete root.dataset.begun; root.style.height = ''; stage.style.backgroundColor = '';
    shots.forEach((s) => { s.el.removeAttribute('style'); delete s.el.dataset.on; delete s.el.dataset.drawn; }); texts.forEach((t, k) => { t.el.removeAttribute('style'); t.el.style.color = stops[k]!.ink; t.letters.forEach((l) => l.removeAttribute('style')); });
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

export function PhotoPath({
  stops = STOPS, brand = { label: 'Norrsken Sleeper', href: '#' }, shortcut = { label: 'Timetable', href: '#timetable' },
  action = { label: 'Book a berth', href: '#book', note: 'Sample price: from $189, breakfast included' }, hint = 'Scroll to depart',
  speed = 1.15, track = true, lamp = '#ffb14a', className, style,
}: PhotoPathProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (calm || !root.current || !stage.current || !host.current || !stops.length) return;
    return createPath(root.current, stage.current, host.current, stops, { speed: clamp(speed, 0.3, 4), track, lamp });
  }, [stops, speed, track, lamp, calm]);

  return (
    <section ref={root} className={['pp', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="pp-stage">
        <div ref={host} className="pp-view" aria-hidden="true" />
        <div className="pp-top" style={{ '--_left': stops[0]?.ink, '--_right': stops[0]?.ink } as CSSProperties}>
          {brand && <a className="pp-brand" href={brand.href}>{brand.label}</a>}
          {shortcut && <a className="pp-short" href={shortcut.href}>{shortcut.label}</a>}
        </div>
        {stops.map((s, k) => {
          const Tag = k === 0 ? 'h1' : 'h2';
          return (
            <div key={k} className="pp-stop" style={{ '--_ground': s.ground, '--_ink': s.ink } as CSSProperties}>
              <div className="pp-say" style={{ color: s.ink }}>
                {s.label && <p className="pp-label">{s.label}</p>}
                <Tag className="pp-words" aria-label={s.words.join(' ')}>
                  {s.words.map((line, q) => <span key={q} aria-hidden="true">{line.split(' ').map((w, i) => <Fragment key={i}>{i > 0 && ' '}<b>{[...w].map((l, n) => <i key={n}>{l}</i>)}</b></Fragment>)}</span>)}
                </Tag>
                {s.text && <p className="pp-text">{s.text}</p>}
                {k === stops.length - 1 && action && <div className="pp-act"><a className="pp-go" href={action.href}>{action.label}</a>{action.note && <small>{action.note}</small>}</div>}
              </div>
              {s.photos.map((p, i) => (
                <figure key={i} className="pp-photo" style={{ '--_ratio': p.ratio ?? 1.5 } as CSSProperties}>
                  <img src={p.src} srcSet={p.srcSet} sizes="(max-width: 760px) 130vw, 75vw" alt={p.alt} crossOrigin="anonymous" decoding="async" fetchPriority={k === 0 && i === 0 ? 'high' : 'auto'} style={{ objectPosition: p.focus && \`\${p.focus[0] * 100}% \${p.focus[1] * 100}%\` }} onError={again} />
                  {p.caption && <figcaption>{p.caption}</figcaption>}
                </figure>
              ))}
            </div>
          );
        })}
        {hint && <span className="pp-hint" aria-hidden="true">{hint}</span>}
      </div>
    </section>
  );
}

export default PhotoPath;
`;export{e as default};