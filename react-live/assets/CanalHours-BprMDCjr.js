var e=`'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './CanalHours.css';

/** Windows that stand in rows and columns on one front. All numbers are parts of the photo, from 0 to 1. */
export interface WindowGrid {
  /** Left and right edge of every column. */
  columns: [left: number, right: number][];
  /** Top and bottom of every row, measured at the first column. */
  rows: [top: number, bottom: number][];
}
export interface StreetPhoto {
  src: string; srcSet?: string; alt: string;
  /** Where the houses meet the sky, from left to right. */
  roofline: [x: number, y: number][];
  /** Where the houses meet the water, at the left and at the right edge. Leave it out for a street without water. */
  water?: [left: number, right: number];
  windows: WindowGrid[];
  /** The height at which rows of windows run level, and how steeply they fall towards it. For a photo taken straight on use slope 0. */
  vanish?: { level: number; slope: number };
  /** Narrow screens travel along the street, from this point to that one. */
  walk?: [from: number, to: number];
}
export interface Moment { hour: number; title: string; text?: ReactNode }
export interface CanalHoursProps {
  photo?: StreetPhoto;
  /** Two to five moments, from early to late. Hours run from 6 to 24, such as 17.5 for half past five. */
  moments?: Moment[];
  action?: { label: string; href: string } | null;
  /** 24-hour clock, or 12-hour. */
  clock?: 24 | 12;
  /** Screens of scrolling, 2 to 6. */
  pace?: number;
  className?: string;
  style?: CSSProperties;
}

const src = (w: number) => \`https://images.unsplash.com/photo-1459679749680-18eb1eb37418?w=\${w}&q=80&auto=format&fit=crop\`;
const k = (n: number) => n / 1500, v = (n: number) => n / 1000;
const grid = (columns: [number, number][], rows: [number, number][]): WindowGrid => ({ columns: columns.map(([a, b]) => [k(a), k(b)]), rows: rows.map(([a, b]) => [v(a), v(b)]) });

const CANAL: StreetPhoto = {
  src: src(2000), srcSet: [1200, 2000, 2800].map((w) => \`\${src(w)} \${w}w\`).join(', '), alt: 'A row of tall old canal houses in red, brown and white brick, with their reflection in the water', water: [0.815, 0.765], walk: [0.2, 0.62], vanish: { level: 0.76, slope: 0.825 },
  roofline: ([[0, 104], [185, 170], [362, 226], [364, 200], [430, 212], [446, 190], [462, 184], [480, 212], [552, 256], [554, 338], [600, 348], [655, 374], [686, 378], [686, 338], [722, 340], [738, 314], [752, 346], [790, 372], [791, 398], [806, 392], [828, 420], [850, 418], [884, 412], [928, 388], [966, 502], [996, 500], [1034, 432], [1080, 452], [1150, 492], [1152, 460], [1160, 400], [1168, 450], [1176, 512], [1230, 542], [1276, 522], [1300, 530], [1346, 530], [1364, 548], [1420, 538], [1436, 598], [1500, 604]] as const).map(([x, y]) => [k(x), v(y)]),
  windows: [
    grid([[2, 45], [62, 111], [127, 171]], [[165, 243], [266, 346], [366, 442], [468, 545], [573, 666], [700, 784]]),
    grid([[202, 243], [255, 294], [308, 344]], [[222, 294], [314, 386], [405, 474], [498, 568], [591, 681], [706, 785]]),
    grid([[380, 419], [438, 480], [499, 533]], [[297, 347], [370, 431], [470, 561], [588, 669], [693, 758]]),
    grid([[565, 594], [607, 636], [648, 674]], [[415, 462], [475, 531], [547, 628], [650, 702], [724, 760]]),
    grid([[697, 717], [727, 749], [758, 778]], [[401, 437], [470, 523], [548, 602], [627, 693], [722, 757]]),
    grid([[793, 808], [819, 833]], [[486, 515], [536, 570], [593, 641], [672, 719]]),
    grid([[849, 863], [873, 886]], [[492, 524], [550, 594], [611, 656], [676, 725]]),
    grid([[903, 917], [924, 937], [943, 957]], [[494, 529], [550, 588], [612, 651], [675, 717], [745, 770]]),
    grid([[978, 993], [1003, 1016]], [[578, 606], [618, 643], [656, 684]]),
    grid([[1083, 1095], [1099, 1110], [1114, 1125], [1129, 1140]], [[519, 551], [569, 608], [620, 660], [678, 724]]),
    grid([[1176, 1183], [1189, 1196], [1208, 1216], [1222, 1230]], [[562, 584], [600, 628], [642, 668], [696, 722]]),
    grid([[1244, 1250], [1256, 1262], [1277, 1284], [1290, 1296]], [[588, 612], [624, 648], [662, 690], [706, 730]]),
    grid([[1330, 1336], [1342, 1348], [1366, 1371], [1377, 1382], [1398, 1403], [1409, 1414]], [[588, 608], [622, 642], [656, 678], [694, 716]]),
  ],
};
const MOMENTS: Moment[] = [
  { hour: 7, title: 'Quiet at seven.', text: 'Mist on the water, one bicycle, and the bakery downstairs already open.' },
  { hour: 17.4, title: 'Gold at half past five.', text: 'Every home faces west. The evening sun comes in all the way to the back wall.' },
  { hour: 20.3, title: 'Slow at eight.', text: 'Boats go home. The brick stays warm for another hour.' },
  { hour: 23.2, title: 'Yours by eleven.', text: 'Eleven homes on the Oosterkade, ready in spring. Sample price: from 485,000 euro.' },
];

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }\`;

const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto, uSky, uLights; uniform vec2 uSize, uWater; uniform vec4 uMap; uniform float uTime, uDpr, uHour, uMoon; out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float cloud(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s; }
float lum(vec3 c) { return dot(c, vec3(.3, .59, .11)); }
float hump(float a, float b, float c, float x) { return smoothstep(a, b, x) * (1. - smoothstep(b, c, x)); }

void main() {
  vec2 p = gl_FragCoord.xy / uDpr; p.y = uSize.y - p.y; vec2 uv = uMap.xy + p * uMap.zw; float t = uTime, H = uHour;
  float dawn = 1. - smoothstep(5.4, 7., H), dark = smoothstep(19.6, 22., H), night = max(dawn, dark), gold = hump(13., 17.5, 20.6, H), dusk = hump(18.2, 20.3, 22., H) + hump(5.2, 6.2, 7.4, H) * .7, plain = clamp(1. - gold - dusk - night, 0., 1.);
  float line = mix(uWater.x, uWater.y, uv.x), below = uWater.x > 0. ? smoothstep(-.0015, .0015, uv.y - line) : 0., deep = clamp((uv.y - line) / .22, 0., 1.);
  vec2 wave = vec2(0.);
  if (below > 0.) { float q = 1. / (.09 + deep * .6); wave = vec2((noise(vec2(uv.x * 34. + t * .35, q * 11. + t * 1.3)) - .5) * .0105 + sin(q * 9. + t * 1.2) * .0014, (noise(vec2(uv.x * 14. - t * .3, q * 7. + t)) - .5) * .0075) * mix(.25, 1., deep) * below; }
  vec2 at = uv + wave; float l = max(0., log2(uMap.z * float(textureSize(uPhoto, 0).x) / uDpr));
  vec3 raw = textureLod(uPhoto, at, l).rgb; float open = texture(uSky, uv).r * (1. - below);
  open *= smoothstep(-.12, .02, raw.b - raw.r) * smoothstep(.36, .56, lum(raw)); // chimneys and white gables stay

  open = max(open, texture(uSky, uv + vec2(0., .018)).r * (1. - below)); // well above the roofs there is only sky

  // The walls: one photo, four lights
  vec3 c = min(raw, vec3(mix(1., .82, max(night, plain)))); float g = lum(c);
  vec3 day = mix(vec3(g), c, .8) * vec3(.9, 1.01, 1.13), warm = c * vec3(1.08, .98, .86) * 1.03, blue = mix(vec3(g), c, .62) * vec3(.42, .42, .62), late = mix(vec3(g), c, .45) * vec3(.085, .115, .21);
  // Evening: the shadow of the other side climbs up the fronts
  float climb = mix(line + .1, .12, smoothstep(17.6, 20.2, H)) + (noise(vec2(uv.x * 9., 2.)) - .5) * .05 + step(.5, noise(vec2(uv.x * 14., 6.))) * .035, shade = smoothstep(climb - .02, climb + .02, below > 0. ? 2. * line - uv.y : uv.y) * smoothstep(17.6, 18.2, H) * (1. - dawn);
  vec3 wall = day * plain + warm * (gold + dusk); wall = mix(wall, blue, max(shade, dusk * dawn)); wall = mix(wall, late, night);
  wall *= 1. + (cloud(vec2(uv.x * 2.2 - t * .06, uv.y + t * .02)) - .48) * .75 * (1. - night) * (1. - shade); // clouds pass

  // The sky, drifting
  vec2 drift = vec2(-t * .0045, 0.); float f1 = fract(t * .03), f2 = fract(t * .03 + .5); vec2 s0 = vec2(uv.x, min(uv.y, .36));
  vec3 air = mix(textureLod(uPhoto, s0 + vec2(.05 * (f1 - .5), 0.), l + 1.).rgb, textureLod(uPhoto, s0 + vec2(.05 * (f2 - .5), 0.), l + 1.).rgb, abs(f1 * 2. - 1.));
  float puff = cloud(uv * vec2(2.6, 6.) + drift * 6. + cloud(uv * 4. + t * .01) * .6), low = smoothstep(.0, .62, uv.y);
  vec3 sky = mix(mix(vec3(.60, .74, .88), vec3(.90, .92, .92), low), air, .55); sky = mix(sky, vec3(.97, .97, .96), smoothstep(.45, .8, puff) * .6);
  sky = mix(sky, mix(air * vec3(.86, .9, 1.02), vec3(1., .76, .46), low * .75) + vec3(.16, .07, 0.) * smoothstep(.42, .8, puff), gold);
  sky = mix(sky, mix(mix(vec3(.12, .17, .40), vec3(.62, .36, .52), smoothstep(0., .34, uv.y)), vec3(1., .52, .24), smoothstep(.2, .58, uv.y)) + vec3(.55, .16, .1) * smoothstep(.45, .75, puff) * smoothstep(.02, .4, uv.y), clamp(dusk, 0., 1.));
  vec3 deepSky = mix(vec3(.012, .022, .065), vec3(.075, .1, .2), low) + vec3(.03, .035, .06) * smoothstep(.45, .8, puff);
  if (night > .01) { vec2 sp = uv * vec2(1.5, 1.) * 120., i = floor(sp), f = fract(sp) - .5; float h = hash(i); f -= (vec2(hash(i + 3.), hash(i + 9.)) - .5) * .7; deepSky += step(.9, h) * exp(-dot(f, f) * 190.) * (.45 + .55 * sin(t * (1. + h * 4.) + h * 60.)) * (1. - low) * .95;
    vec2 m = (uv - vec2(.9, .57 - uMoon * .12)) * vec2(1.5, 1.); float md = length(m); deepSky += vec3(1., .94, .8) * (smoothstep(.0245, .0225, md) * (.78 + .3 * noise(m * 90. + 5.)) + exp(-md * 20.) * .24 + exp(-md * 6.) * .08) * uMoon; }
  sky = mix(sky, deepSky, night); c = mix(wall, sky, open);

  // Lamps behind the windows, their glow on the bricks, and both in the water
  vec3 lamp = vec3(0.);
  if (below < .5) { vec3 w = textureLod(uLights, uv, 0.).rgb, halo = textureLod(uLights, uv, 4.).rgb * .5 + textureLod(uLights, uv, 6.).rgb * .7; float inside = .2 + .72 * smoothstep(.03, .85, g); lamp = w * inside * mix(.4, 1.08, max(night, dusk * .8)) + halo * .32 * max(night, shade) * (1. - open * .8) * (.25 + g * 1.6); }
  else { for (float i = 0.; i < 7.; i++) { float j = (i + hash(gl_FragCoord.xy)) / 7.; vec2 m = vec2(uv.x + wave.x * (1.6 + j * 1.5), 2. * line - uv.y + (j - .5) * .055 * (.3 + deep) + wave.y * 2.); lamp += textureLod(uLights, m, 1.5 + deep * 1.5).rgb; }
    lamp = lamp / 7. * (.45 + .95 * noise(vec2(uv.x * 40. + t * .4, (1. / (.09 + deep * .6)) * 13. + t * 1.4))) * 1.15 * max(night, dusk * .7);
    float path = exp(-pow((uv.x + wave.x * 6. - .9) * 34., 2.)); lamp += vec3(1., .94, .8) * path * uMoon * night * smoothstep(.5, .85, noise(vec2(uv.x * 60., uv.y * 190. - t * 2.))) * .5; }
  c += lamp;

  // Morning mist lies on the water
  float early = (1. - smoothstep(7.2, 10.5, H)) * (1. - dawn * .75), veil = cloud(vec2(uv.x * 3.2 - t * .05, uv.y * 9. + t * .03)) * exp(-pow((uv.y - line + .03) / .13, 2.));
  c = mix(c, vec3(.83, .86, .88), clamp(veil * 1.35, 0., .82) * early);
  if (below > .5) c += smoothstep(.62, .92, noise(vec2(uv.x * 150. + t, uv.y * 420. - t * 2.)) * noise(vec2(uv.x * 50. - t * .6, uv.y * 160. + t)) * 1.7) * .22 * (1. - night) * (1. - shade);
  vec2 e = p / uSize - .5; c *= 1. - .2 * smoothstep(.35, .8, length(e)); float tall = step(uSize.x, uSize.y); c *= 1. - mix(.58, .74, tall) * smoothstep(mix(.2, .08, tall), mix(.5, .34, tall), e.y); c *= 1. - mix(.16, .42, tall) * smoothstep(mix(-.18, -.26, tall), -.5, e.y) * (1. - night);
  o = vec4(c + (hash(gl_FragCoord.xy + fract(t) * 61.) - .5) * .03, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const LAMPS = [[255, 186, 92], [255, 168, 74], [255, 206, 132], [255, 150, 60], [255, 222, 170]] as const;

interface Pane { x: number; y: number; w: number; h: number; fall: number; on: number; off: number; glow: number; seen: number; color: readonly [number, number, number]; tv: boolean }

/** Every window gets its own evening: when the lamp goes on, and when it goes off. */
function panes({ windows, vanish = { level: 0.5, slope: 0 } }: StreetPhoto): Pane[] {
  const list: Pane[] = []; let n = 0; const random = () => { const s = Math.sin(++n * 91.7) * 43758.5; return s - Math.floor(s); };
  for (const { columns, rows } of windows) for (const [top, bottom] of rows) columns.forEach(([l, r]) => { const fall = (vanish.level - top) * vanish.slope, y = top + (l - columns[0]![0]) * fall, on = 18.6 + random() * 3.2, tv = random() > 0.9; list.push({ x: l, y, w: r - l, h: bottom - top, fall, on: random() > 0.86 ? 99 : on, off: 5.6 + random() * 1.2, glow: 0, seen: -1, color: tv ? [150, 190, 255] : LAMPS[Math.floor(random() * LAMPS.length)]!, tv }); });
  return list;
}

interface Options { photo: StreetPhoto; hours: number[]; clock: 24 | 12 }

function createCanal(root: HTMLElement, stage: HTMLElement, host: HTMLElement, { photo, hours, clock }: Options) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The photo could not be drawn'); return null; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray());
  const places = new Map<string, WebGLUniformLocation | null>(), u = (name: string) => { if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name)); return places.get(name) ?? null; };
  const img = root.querySelector<HTMLImageElement>('.ch-photo')!, dial = root.querySelector<HTMLElement>('.ch-clock')!, scenes = Array.from(root.querySelectorAll<HTMLElement>('.ch-moment')), all = panes(photo), textures = [0, 1, 2].map(() => gl.createTexture());
  ['uPhoto', 'uSky', 'uLights'].forEach((n, i) => gl.uniform1i(u(n), i));
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, born = -1, at = -1, ready = false, visible = true, dead = false, shown = '', near = -1, map = { x: 0, y: 0, w: 1, h: 1 };
  const hand = { x: -1, y: -1, dx: 0, tx: 0 };

  const put = (unit: number, source: TexImageSource) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, textures[unit]!); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };
  const load = () => { if (ready || !img.complete || !img.naturalWidth) return; try { put(0, img); ready = true; } catch { root.dispatchEvent(new Event('ch-fail')); } };
  const paper = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d')!; x.fillStyle = '#000'; x.fillRect(0, 0, w, h); return x; };
  { const c = paper(1024, 683); c.filter = 'blur(1.2px)'; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-9, -9); photo.roofline.forEach(([x, y]) => c.lineTo(x * 1024, y * 683 + 3)); c.lineTo(1033, photo.roofline[photo.roofline.length - 1]![1] * 683); c.lineTo(1033, -9); c.fill(); put(1, c.canvas); }
  const board = paper(1024, 683);
  /** Paints the windows that are lit. Only when one of them has changed. */
  const light = () => {
    if (all.every((w) => Math.abs(w.glow - w.seen) < 0.004)) return; board.fillStyle = '#000'; board.fillRect(0, 0, 1024, 683);
    for (const w of all) { w.seen = w.glow; if (w.glow < 0.01) continue; const [r, g, b] = w.color; const x = w.x * 1024, y = w.y * 683, a = w.w * 1024, h = w.h * 683, d = w.w * w.fall * 683, tone = (s: number) => \`rgb(\${r * w.glow * s} \${g * w.glow * s} \${b * w.glow * s})\`, lampAt = w.on % 1 > 0.5 ? 0.25 : 0.75, fill = board.createRadialGradient(x + a * lampAt, y + h * 0.32, 0, x + a * lampAt, y + h * 0.4, h * 0.95); // a lamp on one side of the room
      fill.addColorStop(0, tone(1.15)); fill.addColorStop(0.35, tone(0.82)); fill.addColorStop(1, tone(0.42)); board.fillStyle = fill; board.beginPath(); board.moveTo(x, y); board.lineTo(x + a, y + d); board.lineTo(x + a, y + h + d * 0.8); board.lineTo(x, y + h); board.fill(); }
    put(2, board.canvas);
  };
  put(2, board.canvas);

  const tell = (h: number) => {
    const m = Math.floor((((h % 24) + 24) % 24) * 60), hh = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0'), now = clock === 12 ? \`\${hh % 12 || 12}:\${mm}\` : \`\${String(hh).padStart(2, '0')}:\${mm}\`;
    if (now !== shown) { shown = now; dial.textContent = now; }
  };
  const draw = (dt: number) => {
    const age = time - born, n = hours.length - 1, come = 1 - Math.pow(1 - clamp(age / 3.2), 3), s = clamp((at - 0.04) / 0.9) * n, i = Math.min(n - 1, Math.floor(s)), f = s - i, rest = clamp((f - 0.16) / 0.68), e = rest * rest * (3 - 2 * rest);
    const hour = mix(5.3, mix(hours[i]!, hours[i + 1]!, e), come) + ((Math.sin(time * 0.12) * 0.5 + 0.5) * 4) / 60, zoom = 1.05 + 0.1 * (1 - come) + 0.05 * (at < 0 ? 0 : at), iw = img.naturalWidth, ih = img.naturalHeight, cover = Math.max(W / iw, H / ih) * zoom, uw = 1 / iw / cover, uh = 1 / ih / cover, walk = photo.walk ?? [0.5, 0.5], half = (W * uw) / 2;
    hand.dx += (hand.tx - hand.dx) * (1 - Math.exp(-dt * 3));
    map = { x: clamp(mix(walk[0], walk[1], clamp(at)) - half + hand.dx * 0.008, 0, 1 - half * 2), y: clamp(1 - H * uh - 0.008, 0, 1), w: uw, h: uh }; if (half > 0.45) map.x = clamp(0.5 - half + hand.dx * 0.008, 0, 1 - half * 2);
    // Lamps
    near = -1; if (hand.x >= 0) { let best = 0.03; const hx = map.x + hand.x * uw, hy = map.y + hand.y * uh; all.forEach((w, q) => { const dx = Math.max(w.x - hx, 0, hx - w.x - w.w), dy = Math.max(w.y - hy, 0, hy - w.y - w.h), d = Math.hypot(dx * 1.5, dy); if (d < best) { best = d; near = q; } }); }
    all.forEach((w, q) => { const lit = hour > w.on || hour < w.off || q === near ? 1 : 0, flick = w.tv && lit ? 0.62 + 0.38 * Math.sin(time * 5 + q) * Math.sin(time * 8.3 + q * 2) : 1; w.glow += (lit * flick - w.glow) * (1 - Math.exp(-dt * (w.tv ? 14 : 9))); if (w.glow < 0.003) w.glow = 0; });
    light(); tell(hour);
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 2000); gl.uniform1f(u('uHour'), hour); gl.uniform1f(u('uMoon'), clamp((hour - 20.4) / 2.6)); gl.uniform2f(u('uWater'), photo.water?.[0] ?? -1, photo.water?.[1] ?? -1); gl.uniform4f(u('uMap'), map.x, map.y, map.w, map.h);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const now = Math.round(s); scenes.forEach((x, q) => { const on = q === now && Math.abs(s - q) < 0.34 && age > 1.1 ? 'on' : q < s ? 'past' : 'next'; if (x.dataset.at !== on) x.dataset.at = on; });
  };

  const goal = () => { const r = root.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - H)); };
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.05, (now - before) / 1000 || 0.016); before = now; time += dt; const to = goal(); at = at < 0 ? to : at + (to - at) * (1 - Math.exp(-dt * 5));
    if (ready) { if (born < 0) { born = time; root.dataset.begun = ''; } draw(dt); }
    run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return; dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.8e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); if (born >= 0) draw(0); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('ch-fail')), { signal });
  root.dataset.live = ''; host.append(canvas); gl.clearColor(0.02, 0.03, 0.08, 1); gl.clear(gl.COLOR_BUFFER_BIT); measure(); load(); img.addEventListener('load', load, { signal });
  const sizes = new ResizeObserver(measure); sizes.observe(stage);
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; before = performance.now(); run(); }); watch.observe(root);
  document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); hand.x = e.clientX - r.left; hand.y = e.clientY - r.top; if (e.pointerType === 'mouse') hand.tx = (hand.x / W - 0.5) * 2; }, { signal });
  stage.addEventListener('pointerleave', () => { hand.x = -1; hand.tx = 0; }, { signal });
  const last = scenes[scenes.length - 1]; last?.addEventListener('focusin', () => { if (goal() < 0.9) window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + (root.offsetHeight - H) * 0.98, behavior: 'smooth' }); }, { signal });
  run();
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); delete root.dataset.live; delete root.dataset.begun; scenes.forEach((x) => delete x.dataset.at); };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src: a, srcset: b } = img; img.srcset = ''; img.src = a; img.srcset = b; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function CanalHours({ photo = CANAL, moments = MOMENTS, action = { label: 'See the homes', href: '#' }, clock = 24, pace = 4, className, style }: CanalHoursProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), key = JSON.stringify({ photo, hours: moments.map((m) => m.hour), clock } satisfies Options);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const begin = () => { end?.(); end = !calm.matches && root.current && stage.current && host.current ? createCanal(root.current, stage.current, host.current, JSON.parse(key) as Options) : null; }, fail = () => { end?.(); end = null; };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('ch-fail', fail);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('ch-fail', fail); end?.(); };
  }, [key]);

  const name = (h: number) => { const m = Math.round(h * 60) % 1440, hh = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0'); return clock === 12 ? \`\${hh % 12 || 12}:\${mm} \${hh < 12 ? 'am' : 'pm'}\` : \`\${String(hh).padStart(2, '0')}:\${mm}\`; };
  return (
    <section ref={root} className={\`ch\${className ? \` \${className}\` : ''}\`} style={{ '--ch-pace': clamp(pace, 2, 6), ...style } as CSSProperties}>
      <div ref={stage} className="ch-stage">
        <img className="ch-photo" src={photo.src} srcSet={photo.srcSet} sizes="max(100vw, 150vh)" alt={photo.alt} crossOrigin="anonymous" onError={again} />
        <div ref={host} className="ch-canvas" aria-hidden="true" />
        <p className="ch-clock" aria-hidden="true" />
        <div className="ch-moments">
          {moments.map((m, i) => (
            <div key={i} className="ch-moment">
              <p className="ch-hour">{name(m.hour)}</p>
              <h2 aria-label={m.title}>{m.title.split(' ').map((w, q) => <span key={q} aria-hidden="true"><i style={{ '--i': q } as CSSProperties}>{w}</i></span>).flatMap((e, q) => (q ? [' ', e] : [e]))}</h2>
              <div className="ch-more">{m.text && <p>{m.text}</p>}{action && i === moments.length - 1 && <a href={action.href}>{action.label}</a>}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CanalHours;
`;export{e as default};