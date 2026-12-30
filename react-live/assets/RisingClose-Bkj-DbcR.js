var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './RisingClose.css';

/* ---------------------------------- Props --------------------------------- */

export interface ClosePhoto { src: string; srcSet?: string; alt: string }
export interface CloseColumn {
  heading: string;
  text?: ReactNode;
  links?: { label: string; href: string }[];
}

export interface RisingCloseProps {
  /** Dusted on the dough in cocoa. Up to about 16 letters. Two lines on tall screens. */
  title?: string;
  /** Three short columns under the title. */
  columns?: CloseColumn[];
  /** The last line, for example the copyright. */
  legal?: ReactNode;
  /** The photo that the dough rises over. */
  photo?: ClosePhoto;
  /** What swells in that photo: the middle and half the width of each loaf, as parts of the photo. */
  loaves?: [x: number, y: number, half: number][];
  /** A close picture of dough. It gives the panel its skin. */
  dough?: string;
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const shot = (id: string, w: number, more = '&fit=max') => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=78&auto=format\${more}\`;
const PHOTO: ClosePhoto = { src: shot('1581886020291-33855d6eaf3c', 1600), srcSet: [900, 1600, 2400].map((w) => \`\${shot('1581886020291-33855d6eaf3c', w)} \${w}w\`).join(', '), alt: 'Rows of round loaves rising in a white tiled bakery' };
const LOAVES: [number, number, number][] = [[0.57, 0.79, 0.18], [0.223, 0.757, 0.16], [0.33, 0.93, 0.2], [0.8, 0.94, 0.2], [0.79, 0.66, 0.16], [0.48, 0.63, 0.145], [0.18, 0.6, 0.145], [0.95, 0.79, 0.15], [0.635, 0.54, 0.12], [0.88, 0.53, 0.12], [0.38, 0.52, 0.125], [0.11, 0.5, 0.11], [0.52, 0.45, 0.105], [0.31, 0.44, 0.1]];
const DOUGH = shot('1568567663699-3eb161fb40be', 1800, '&h=1200&fit=crop&crop=focalpoint&fp-x=0.52&fp-y=0.47&fp-z=2.1');
const COLUMNS: CloseColumn[] = [
  { heading: 'Come by', text: 'Vismarkt 14, Ghent. Tuesday to Sunday, from six until the shelves are empty.' },
  { heading: 'Look around', links: [{ label: 'Our bread', href: '#bread' }, { label: 'Baking classes', href: '#classes' }, { label: 'For restaurants', href: '#restaurants' }] },
  { heading: 'Say hello', links: [{ label: 'hello@example.com', href: 'mailto:hello@example.com' }, { label: 'Order for tomorrow', href: '#order' }, { label: 'Work with us', href: '#jobs' }] },
];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float; const int POKES = 32; const int LOAVES = 16;
uniform sampler2D uPhoto, uDough, uStamp; uniform vec4 uMap, uPlace, uPoke[POKES], uLoaf[LOAVES]; uniform vec2 uSize, uGrain; uniform float uDpr, uTime, uTop, uCurve, uScale, uShape, uHas; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float edge(float x) { float k = x / uSize.x * 2. - 1.; return uTop + uCurve * k * k + (noise(vec2(x / uSize.x * 3.4, uTime * .22)) - .5) * uSize.y * .035; }
float lumps(vec2 p) { return noise(p * 1.7 + 4.) * .8 + noise(p * 4.3 + 3.) * .2; }
float skin(vec2 p) { return dot(texture(uDough, p).rgb, vec3(.3, .5, .2)); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; float H = uSize.y, top = edge(px.x), d = px.y - top; vec3 c;
  if (d < 1.) { // the bakery, where every loaf swells
    vec2 v = uMap.xy + px / uSize * uMap.zw;
    for (int i = 0; i < LOAVES; i++) { vec4 l = uLoaf[i]; if (l.z <= 0.) break; vec2 q = v - l.xy, e = q / (l.z * vec2(1.15, uShape)); float f = max(0., 1. - dot(e, e)); vec2 foot = l.xy + vec2(0., l.z * uShape * .42); v = mix(v, foot + (v - foot) * (1. - l.w), f * f); }
    c = texture(uPhoto, v).rgb; c *= 1. - .62 * exp(d / H * 13.) * vec3(.75, .92, 1.);
    for (int i = 0; i < 3; i++) { float k = float(i), z = 16. + k * 11.; vec2 s = px / H * z + vec2(sin(uTime * .3 + px.y / H * 3. + k) * .8, -uTime * (.32 + k * .13)), n = floor(s), g = fract(s) - .5 - (vec2(hash(n + 2. + k), hash(n + 6.)) - .5) * .7; c += vec3(1., .97, .9) * step(.88, hash(n + k * 7.)) * exp(-dot(g, g) * mix(500., 1500., hash(n + 4.))) * .55; } // flour in the air
  }
  if (d > -1.) {
    vec2 p = (px - vec2(uSize.x * .5, uTop)) / uScale, u = p / H; float e = 1.5 / H; // the dough and all that is on it grow together
    vec2 slope = vec2(0.); float low = 0.;
    float R = H * .24, k = clamp(d / R, 0., 1.), arc = sqrt(1. - (1. - k) * (1. - k)), lean = min((1. - k) / max(arc, .16), 3.); slope += vec2(-(edge(px.x + 2.) - top) * .5, 1.) * lean * .62;
    float b = lumps(u); slope += vec2(lumps(u + vec2(.02, 0.)) - b, lumps(u + vec2(0., .02)) - b) / .02 * .1; slope += vec2(px.x / uSize.x - .5, u.y * .5) * -.42; // a big round body
    vec2 a = u * uGrain + .5; float s = skin(a); vec2 st = vec2(e * 1.5, 0.); slope += vec2(skin(a + st * uGrain.x) - s, skin(a + st.yx * uGrain.y) - s) / 1.5 * H * .0017 * 1.3 * uHas;
    slope += (vec2(noise(u * 230.), noise(u * 230. + 40.)) - .5) * .13; // fine skin
    for (int i = 0; i < POKES; i++) { vec4 t = uPoke[i]; if (t.w <= 0.) continue; vec2 g = (p - t.xy) / t.w; float r = dot(g, g); if (r > 9.) continue; float f = exp(-r * 1.6), rim = exp(-r * .6); slope += t.z * g * (3.2 * f - .5 * rim) * 1.7; low += t.z * f; }
    vec2 at = (p - uPlace.xy) / uPlace.zw + .5, q = vec2(1.6) / uPlace.zw; vec2 m = texture(uStamp, at).rg; slope -= vec2(texture(uStamp, at + vec2(q.x, 0.)).r - texture(uStamp, at - vec2(q.x, 0.)).r, texture(uStamp, at + vec2(0., q.y)).r - texture(uStamp, at - vec2(0., q.y)).r) * 1.35;
    vec3 n = normalize(vec3(-slope, 1.)); float light = dot(n, normalize(vec3(-.42, -.62, .66)));
    vec3 body = mix(vec3(.86, .81, .725), vec3(.91, .87, .8), smoothstep(.25, .75, b)); body *= mix(1., .9 + .13 * smoothstep(.45, .95, s), uHas);
    for (int i = 0; i < 3; i++) { float z = 34. + float(i) * 38.; vec2 w = u * z + float(i) * 7.3, cell = floor(w), g = (fract(w) - .5 - (vec2(hash(cell + 3.), hash(cell + 9.)) - .5) * .5) * vec2(1., .7 + hash(cell + 5.)); float v = hash(cell); body = mix(body, vec3(.6, .42, .25), step(.8, v) * smoothstep(.08 + .15 * fract(v * 37.), .03, length(g)) * (.15 + .4 * fract(v * 91.))); } // bran
    float flour = smoothstep(.42, .72, noise(u * vec2(3., 4.4) + 20.) * .55 + noise(u * 13.) * .22 + noise(u * 60.) * .13 + noise(u * 260.) * .16); body = mix(body, vec3(.965, .95, .92), flour * .62); body *= .95 + .08 * noise(u * 46.);
    float dust = noise(u * 240.) * .55 + noise(u * 520.) * .45, cocoa = smoothstep(.36, .62, m.r + (dust - .5) * .38), stray = 0.;
    for (int i = 0; i < 2; i++) { vec2 w = u * (150. + float(i) * 95.) + float(i) * 3.7, cell = floor(w); float v = hash(cell); stray = max(stray, step(1. - .5 * smoothstep(.0, .55, m.g), v) * smoothstep(.36, .16, length(fract(w) - .5 - (vec2(hash(cell + 3.), hash(cell + 9.)) - .5) * .5)) * .8); } // a little falls beside the letters
    cocoa = max(cocoa, stray * step(.004, m.g) * (1. - cocoa));
    body = mix(body, mix(vec3(.2, .085, .035), vec3(.36, .17, .075), dust), cocoa * .97);
    vec3 shade = mix(vec3(.44, .33, .26), vec3(.86, .805, .74), smoothstep(-.35, .45, light)); shade = mix(shade, vec3(1.05, 1.035, 1.01), smoothstep(.38, .95, light));
    shade *= mix(vec3(.66, .6, .55), vec3(1.), smoothstep(0., .3, k + (noise(u * 9.) - .5) * .05)); // it turns away at the rim
    vec3 g = body * shade; g *= 1. - vec3(.1, .2, .3) * clamp(low, 0., 1.2); g += vec3(1., .93, .8) * pow(max(0., dot(n, normalize(vec3(-.21, -.31, .93)))), 34.) * .07 * (1. - cocoa);
    g *= 1. - .16 * smoothstep(.55, 1.05, px.y / H) * abs(px.x / uSize.x - .5); c = mix(c, g, smoothstep(-1., 1.2, d));
  }
  o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .02, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const POKES = 32, SPREAD = 16;
interface Poke { x: number; y: number; size: number; push: number; age: number; life: number }

/** Softens a picture of one value per pixel: three quick box blurs look like a real one. */
function soften(a: Float32Array, w: number, h: number, r: number) {
  const b = new Float32Array(a.length), pass = (s: Float32Array, t: Float32Array, n: number, m: number, along: number, across: number) => { const k = 1 / (2 * r + 1); for (let j = 0; j < m; j++) { const o = j * across; let v = 0; for (let i = -r; i <= r; i++) v += s[o + clamp(i, 0, n - 1) * along]!; for (let i = 0; i < n; i++) { t[o + i * along] = v * k; v += s[o + Math.min(n - 1, i + r + 1) * along]! - s[o + Math.max(0, i - r) * along]!; } } };
  for (let i = 0; i < 3; i++) { pass(a, b, w, h, 1, w); pass(b, a, h, w, w, 1); } return a;
}

function createClose(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { title: string; loaves: [number, number, number][]; dough: string; length: number }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The dough could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas);
  const places = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(program, n)); return places.get(n) ?? null; };
  gl.uniform1i(u('uDough'), 1); gl.uniform1i(u('uStamp'), 2);
  const stop = new AbortController(), { signal } = stop, img = stage.querySelector<HTMLImageElement>('.rc-photo')!, head = stage.querySelector<HTMLElement>('h2')!, foot = stage.querySelector<HTMLElement>('.rc-foot')!;
  const texture = (unit: number, source?: TexImageSource) => {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); const wrap = unit === 2 ? gl.CLAMP_TO_EDGE : gl.MIRRORED_REPEAT; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    if (source) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } else { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([unit === 2 ? 0 : 205, unit === 2 ? 0 : 190, unit === 2 ? 0 : 165, 255])); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); }
    return t;
  };
  texture(0); texture(1); const stampTexture = texture(2);
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, at = -1, speed = 0, ready = false, skin = 0, visible = false, dead = false, end = 0, curve = 0, wait = 0, place = [0, 0, 1, 1];
  const pokes: Poke[] = [], hand = { x: 0, y: 0, in: false }, grown = options.loaves.map(() => 0), data = new Float32Array(POKES * 4), loafData = new Float32Array(SPREAD * 4);

  const showPhoto = () => { if (!ready && img.complete && img.naturalWidth) { try { texture(0, img); } catch { /* a server without CORS */ } ready = true; run(); } };
  img.addEventListener('load', showPhoto, { signal });
  const surface = new Image(); surface.crossOrigin = 'anonymous'; let tries = 0;
  surface.onload = () => { if (dead) return; try { texture(1, surface); skin = 1; } catch { /* the drawn skin is enough */ } run(); };
  surface.onerror = () => { if (!dead && ++tries < 4) setTimeout(() => { surface.src = options.dough; }, 700 * tries); };

  /** Draws the title once, softens it and hands it to the shader as cocoa and as relief. */
  const stamp = () => {
    const css = getComputedStyle(head), words = options.title.trim().split(/\\s+/), lines = [options.title.trim()];
    if (W / H < 0.85 && words.length > 1) { let best = 1, least = Infinity; for (let i = 1; i < words.length; i++) { const l = Math.max(words.slice(0, i).join(' ').length, words.slice(i).join(' ').length); if (l < least) { least = l; best = i; } } lines.splice(0, 1, words.slice(0, best).join(' '), words.slice(best).join(' ')); }
    const p = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, set = (size: number) => { p.font = \`\${css.fontWeight} \${size}px \${css.fontFamily}\`; p.textAlign = 'center'; p.textBaseline = 'alphabetic'; }; set(100);
    const wide = Math.max(...lines.map((l) => p.measureText(l).width)) / 100, room = foot.offsetTop - end - curve * 0.12, size = Math.min((W * 0.88) / wide, (room * 0.8) / (lines.length * 0.98)), pad = size * 0.4, w = wide * size + pad * 2, h = lines.length * size * 0.98 + pad * 2, k = Math.min(dpr, 2048 / w), cw = Math.max(2, Math.round(w * k)), ch = Math.max(2, Math.round(h * k));
    p.canvas.width = cw; p.canvas.height = ch; p.scale(k, k); set(size); p.fillStyle = '#fff'; lines.forEach((l, i) => p.fillText(l, w / 2, pad + size * (0.8 + i * 0.98)));
    const px = p.getImageData(0, 0, cw, ch).data, sharp = new Float32Array(cw * ch); for (let i = 0; i < sharp.length; i++) sharp[i] = px[i * 4 + 3]! / 255; const near = soften(sharp.slice(), cw, ch, Math.max(1, Math.round(size * k * 0.007))), far = soften(sharp, cw, ch, Math.max(2, Math.round(size * k * 0.035))), both = new Float32Array(cw * ch * 2); for (let i = 0; i < near.length; i++) { both[i * 2] = near[i]!; both[i * 2 + 1] = far[i]!; }
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, stampTexture); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, cw, ch, 0, gl.RG, gl.FLOAT, both); place = [0, curve * 0.12 + room * 0.52, w, h];
  };
  const size = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height);
    const tall = W / H < 0.85; curve = H * (tall ? 0.07 : 0.15); end = Math.min(H * (tall ? 0.2 : 0.25), Math.max(H * 0.06, foot.offsetTop - H * 0.36)); root.style.height = \`\${Math.round(H * (1 + 1.25 * options.length))}px\`; stamp(); run();
  };

  const poke = (x: number, y: number, push: number, size: number, life: number) => { if (pokes.length >= POKES) pokes.shift(); pokes.push({ x, y, size, push, age: 0, life }); };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.04); before = now; frame = 0; time += dt;
    if (ready && root.dataset.begun === undefined) root.dataset.begun = '';
    const box = root.getBoundingClientRect(), to = clamp(-box.top / Math.max(1, box.height - H)); if (at < 0) at = to;
    speed += ((to - at) * 60 - speed * 13) * dt; at += speed * dt; // it is heavy: it lags, then settles
    const p = at, eased = p * p * (3 - 2 * clamp(p)), top = H * 0.9 + (end - H * 0.9) * eased, scale = 0.8 + 0.2 * eased, bend = curve * (1 + clamp(speed, -0.6, 1.2) * 0.9) * (1.25 - 0.25 * eased);
    foot.style.transform = \`translateY(\${(top - end).toFixed(1)}px)\`; const show = clamp((eased - 0.62) / 0.3).toFixed(3); if (foot.style.opacity !== show) foot.style.opacity = show;
    wait -= dt; if (wait < 0) { wait = 0.5 + Math.random() * 0.7; const big = H * (0.03 + Math.random() * 0.05); poke((Math.random() - 0.5) * W * 0.95, H * (0.14 + Math.random() * 0.6), -0.32, big, 3.4); } // a bubble of air
    for (let i = pokes.length - 1; i >= 0; i--) { const k = pokes[i]!; k.age += dt; if (k.age > k.life) pokes.splice(i, 1); }
    data.fill(0); pokes.forEach((k, i) => { const t = k.age / k.life, s = k.push > 0 ? Math.min(1, k.age * 9) * Math.pow(1 - t, 1.8) : Math.sin(Math.PI * t) ** 2; data.set([k.x, k.y, k.push * s, k.size], i * 4); });
    const iw = img.naturalWidth || 3, ih = img.naturalHeight || 2, zoom = Math.max(W / iw, (H * 1.28) / ih), mw = W / (iw * zoom), mh = H / (ih * zoom), map = [(1 - mw) * 0.5, (1 - mh) * clamp(0.35 + 0.65 * eased), mw, mh] as const;
    const px = map[0] + (hand.x / W) * mw, py = map[1] + (hand.y / H) * mh, ratio = iw / ih; loafData.fill(0);
    options.loaves.slice(0, SPREAD).forEach((l, i) => { const near = hand.in && hand.y < top ? Math.max(0, 1 - Math.hypot(px - l[0], (py - l[1]) / ratio) / (l[2] * 1.3)) : 0; grown[i]! += (near - grown[i]!) * (1 - Math.exp(-dt * 4)); loafData.set([l[0], l[1], l[2], 0.02 + 0.1 * clamp(eased * 1.7 - (i % 5) * 0.08) + 0.012 * Math.sin(time * 1.1 + i * 2.1) + 0.12 * Math.min(1, grown[i]! * 1.5)], i * 4); });
    gl.uniform4f(u('uMap'), ...map); gl.uniform4f(u('uPlace'), place[0]!, place[1]!, place[2]!, place[3]!); gl.uniform4fv(u('uPoke'), data); gl.uniform4fv(u('uLoaf'), loafData); gl.uniform2f(u('uSize'), W, H); gl.uniform2f(u('uGrain'), 0.62 * Math.min(1, (1.6 * H) / W), 0.93 * Math.min(1, (1.6 * H) / W));
    gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 900); gl.uniform1f(u('uTop'), top); gl.uniform1f(u('uCurve'), bend); gl.uniform1f(u('uScale'), scale); gl.uniform1f(u('uShape'), 0.62 * ratio); gl.uniform1f(u('uHas'), skin); gl.drawArrays(gl.TRIANGLES, 0, 3);
    run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }

  root.dataset.live = ''; let from = { x: -1e4, y: 0 };
  const press = (e: PointerEvent, always: boolean) => {
    const r = stage.getBoundingClientRect(); hand.x = e.clientX - r.left; hand.y = e.clientY - r.top; hand.in = e.pointerType === 'mouse'; const gap = Math.hypot(hand.x - from.x, hand.y - from.y); if (!always && gap < H * 0.034) return; from = { x: hand.x, y: hand.y };
    const s = 0.8 + 0.2 * clamp(at), top = H * 0.9 + (end - H * 0.9) * clamp(at * at * (3 - 2 * at)); if (hand.y > top) poke((hand.x - W / 2) / s, (hand.y - top) / s, always ? 1.15 : 0.62, H * (always ? 0.062 : 0.042), always ? 4.5 : 2.6);
  };
  stage.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') press(e, false); }, { signal, passive: true });
  stage.addEventListener('pointerdown', (e) => press(e, true), { signal, passive: true });
  stage.addEventListener('pointerleave', () => { hand.in = false; }, { signal });
  stage.addEventListener('focusin', (e) => { if ((e.target as Element).matches(':focus-visible')) { const b = root.getBoundingClientRect(); requestAnimationFrame(() => scrollTo({ top: scrollY + b.bottom - H, behavior: 'instant' })); } }, { signal }); // the links live at the end
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { img.loading = 'eager'; surface.src = options.dough; soon.disconnect(); } }, { rootMargin: '120% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); watch.observe(foot); size(); showPhoto();
  document.fonts?.load(\`\${getComputedStyle(head).fontWeight} 40px \${getComputedStyle(head).fontFamily}\`).then(() => { if (!dead) size(); }, () => {}); document.fonts?.addEventListener('loadingdone', size, { signal });

  const finish = () => {
    if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); surface.onload = surface.onerror = null; canvas.remove(); root.style.removeProperty('height'); foot.style.transform = foot.style.opacity = ''; delete root.dataset.live; delete root.dataset.begun;
  };
  canvas.addEventListener('webglcontextlost', finish);
  return () => { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function RisingClose({ title = 'See you at six', columns = COLUMNS, legal = '© 2026 Kornhuis. Baked every night since 1987.', photo = PHOTO, loaves = LOAVES, dough = DOUGH, length = 1, className, style }: RisingCloseProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([title, photo.src, loaves, dough]);
  useEffect(() => {
    if (calm || !root.current || !stage.current || !host.current) return;
    return createClose(root.current, stage.current, host.current, { title, loaves, dough, length: clamp(length, 0.5, 4) });
    // \`key\` stands for the title and the photos
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);

  return (
    <footer ref={root} className={['rc', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="rc-stage">
        <img className="rc-photo" src={photo.src} srcSet={photo.srcSet} sizes="110vw" alt={photo.alt} crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} />
        <div ref={host} className="rc-view" aria-hidden="true" />
        <div className="rc-dough">
          <h2>{title}</h2>
          <div className="rc-foot">
            {columns.map((c) => (
              <div key={c.heading}>
                <h3>{c.heading}</h3>
                {c.text && <p>{c.text}</p>}
                {c.links && <ul>{c.links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>}
              </div>
            ))}
            {legal && <p className="rc-legal">{legal}</p>}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default RisingClose;
`;export{e as default};