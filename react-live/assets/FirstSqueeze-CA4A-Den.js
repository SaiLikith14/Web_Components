var e=`'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './FirstSqueeze.css';

export interface Flavour {
  /** Up to 12 letters. It stretches to the full width. */
  name: string;
  line: string;
  price?: string;
  href?: string;
  /** Colour of the letters on this fruit. */
  ink: string;
  /** A close photo of cut fruit. \`core\` is its centre in parts of the photo, \`zoom\` how large it is (1 is as high as the screen). */
  photo: { src: string; srcSet?: string; core: [x: number, y: number]; zoom: number };
}
export interface FirstSqueezeProps {
  title?: ReactNode;
  /** Two to five. */
  flavours?: Flavour[];
  action?: string;
  /** Screens of scrolling for each change, 0.6 to 2. */
  pace?: number;
  className?: string;
  style?: CSSProperties;
}

const shot = (id: string, core: [number, number], zoom: number) => { const u = (w: number) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=80&auto=format&fit=crop\`; return { src: u(1800), srcSet: [1000, 1800, 2600].map((w) => \`\${u(w)} \${w}w\`).join(', '), core, zoom }; };
const FLAVOURS: Flavour[] = [
  { name: 'LIME', line: 'Eleven limes, a little salt, nothing else.', price: '€4.20', href: '#', ink: '#05260f', photo: shot('1789301855747-d0f137f748e1', [0.62, 0.7], 1.75) },
  { name: 'GRAPEFRUIT', line: 'Bitter first, then sweet. Pressed with the pith.', price: '€4.60', href: '#', ink: '#fff4e4', photo: shot('1678663648809-78b5ce491c78', [0.715, 0.48], 1.8) },
  { name: 'KIWI', line: 'Six ripe kiwis with every seed left in.', price: '€4.80', href: '#', ink: '#1a2b05', photo: shot('1739355991534-915f01b857e0', [0.5, 0.55], 1.5) },
];

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }\`;

const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uFruitA, uFruitB, uWordA, uWordB; uniform vec2 uSize, uMid, uFinger, uTap; uniform vec3 uFitA, uFitB, uInkA, uInkB; uniform vec2 uRatio; uniform vec4 uBox; uniform float uTime, uDpr, uBurst, uSpin, uPress, uTapAge, uFirst, uRush, uSwell; out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }

/** The fruit around its core. Where the photo ends, the flesh from the other side of the core goes on. */
vec3 flesh(sampler2D t, vec3 fit, float ratio, vec2 d, float turn) {
  float s = sin(turn), c = cos(turn); d = mat2(c, -s, s, c) * d / fit.z; vec2 step_ = vec2(d.x / ratio, d.y), a = fit.xy + step_, b = fit.xy - step_;
  vec2 e = min(a, 1. - a); float in_ = smoothstep(.0, .09, min(e.x, e.y)); vec3 k = texture(t, a).rgb; return in_ >= 1. ? k : mix(texture(t, b).rgb, k, in_);
}
float light(vec3 c) { return dot(c, vec3(.3, .55, .15)); }
/** Wet: the photo itself says where the flesh is high and low. */
vec3 wet(sampler2D t, vec3 fit, float ratio, vec2 d, float turn, vec2 tilt) {
  vec3 c = flesh(t, fit, ratio, d, turn); float e = 3.2 / uSize.y, l = light(c); vec2 n = vec2(light(flesh(t, fit, ratio, d + vec2(e, 0.), turn)) - l, light(flesh(t, fit, ratio, d + vec2(0., e), turn)) - l);
  vec3 m = normalize(vec3(-n * 5.5 + tilt, 1.)), lamp = normalize(vec3(sin(uTime * .45) * .75 - d.x * .9, -.62 + cos(uTime * .33) * .3 - d.y * .7, 1.05)), h = normalize(lamp + vec3(0., 0., 1.));
  c.b = min(c.b, max(c.r, c.g)); c.r = max(c.r, min(c.g, c.b) * 1.04); c = max(mix(vec3(light(c)), c, 1.2), 0.); c *= 1.02 - .24 * smoothstep(.55, 1., light(c)); c *= .9 + .28 * max(dot(m, lamp), 0.); return c + vec3(1., .98, .92) * (pow(max(dot(m, h), 0.), 70.) * .6 + pow(max(dot(m, h), 0.), 14.) * .07);
}
float word(sampler2D t, vec2 px) { vec2 q = (px - uBox.xy) / uBox.zw; if (min(q.x, q.y) < 0. || max(q.x, q.y) > 1.) return 0.; return texture(t, q).r; }

void main() {
  vec2 px = vec2(gl_FragCoord.x, uDpr * uSize.y - gl_FragCoord.y) / uDpr, tilt = vec2(0.); float H = uSize.y, t = uTime;

  // A finger dents the flesh, and a tap runs through it as a ring
  vec2 f = px - uFinger; float wide = H * .2, r = length(f) / wide, dent = exp(-r * r * 1.5) * uPress; px = uFinger + f * (1. - dent * .42); tilt += f / wide * dent * 1.5;
  vec2 g = px - uTap; float gr = length(g) / H, ring = sin((gr - uTapAge * .95) * 38.) * exp(-pow((gr - uTapAge * .95) * 7., 2.)) * exp(-uTapAge * 2.2); px += normalize(g + 1e-3) * ring * H * .022; tilt += normalize(g + 1e-3) * ring * 1.1;

  vec2 clean = px;
  // Beads of juice sit on it and slide
  for (int k = 0; k < 2; k++) {
    float size = k == 0 ? H * .15 : H * .075; vec2 q = px / size; float row = hash(vec2(floor(q.x), float(k) + 3.)); q.y -= t * (.012 + .03 * row) + row * 9.; vec2 i = floor(q), c = fract(q) - .5; float h = hash(i + float(k) * 17.); if (h < .62) continue;
    c -= (vec2(hash(i + 5.), hash(i + 9.)) - .5) * .45; c.y *= .86; float R = .07 + .13 * hash(i + 2.), b = length(c) / R; if (b < 1.) { vec2 n = c / R; px += n * size * R * .55 * (1. - b * b); tilt += n * b * b * 1.35 + vec2(-.0, .0); }
  }

  vec2 d = (px - uMid) / H; float len = length(d), angle = atan(d.y, d.x), jelly = 1. + uSwell * .02 * sin(t * 1.5);
  // The burst: fingers of juice run out between the segments, with drops ahead of them
  float reach = length(max(uMid, uSize - uMid)) / H * 1.28, fingers = noise(vec2(angle * 5.5 + 20., uBurst * 2.)) * .5 + noise(vec2(angle * 17. + 9., 4. + uBurst * 3.)) * .22 + noise(vec2(angle * 2.2 + 50., 7.)) * .3;
  fingers = mix(fingers, noise(vec2(9., uBurst)) * .5, smoothstep(2.9, 3.14159, abs(angle))); float edge = uBurst * uBurst * .3 + uBurst * .7, front = edge * reach * (.62 + fingers * .78), field = front - len;
  float drop = -1.; vec2 bead = vec2(0.);
  for (int k = 0; k < 2; k++) {
    float many = k == 0 ? 9. : 21.; vec2 cell = vec2(angle * many / 1.0472 * .5, log(max(len, 1e-3)) * many * .42 - uBurst * (2. + float(k) * 2.)), ci = floor(cell), cf = fract(cell) - .5 - (vec2(hash(ci + float(k) * 31.), hash(ci + 4.)) - .5) * .55; float some = step(.52, hash(ci + 12.));
    float size = some * (.08 + .26 * hash(ci + 8.)) * smoothstep(.0, -.03, field) * smoothstep(-.32, -.05, field), g2 = size - length(cf * vec2(1., .72)); if (g2 > drop) { drop = g2; bead = cf / max(size, .01); }
  }
  float drops = smoothstep(-.012, .012, drop) * step(.004, uBurst) * step(uBurst, .9995);
  float live = step(.0005, uBurst) * step(uBurst, .9995), in_ = uBurst >= .9995 ? 1. : uBurst <= .0005 ? 0. : smoothstep(-.0015, .0015, field), lip = live * smoothstep(.035, .0, abs(field - .012)); in_ = max(in_, drops); lip = max(lip * (1. - drops), 0.);

  vec3 c = vec3(0.);
  if (in_ < 1.) { // the old fruit is pushed outwards
    vec2 away = d / max(len, 1e-3); float push = live * exp(-max(-field, 0.) * 9.) * .07; vec3 a = uFirst > .5 ? vec3(1., .973, .91) : wet(uFruitA, uFitA, uRatio.x, (d - away * push) * (1. - uBurst * .12) / jelly, uSpin, tilt);
    if (uFirst < .5) a = mix(a, uInkA, word(uWordA, clean - away * push * H) * .96); a *= 1. - .4 * live * smoothstep(-.07, .0, field) * (1. - uFirst * .5); c = a;
  }
  if (in_ > 0.) {
    vec2 n = d / max(len, 1e-3) * lip; n += bead * drops * .7; vec3 b = wet(uFruitB, uFitB, uRatio.y, (d + n * .03) * (1. + (1. - uBurst) * .55) / jelly, uSpin - (1. - uBurst) * .5, tilt + n * 1.3); b = mix(b, uInkB, word(uWordB, clean + n * 10.) * .96 * max(smoothstep(.0, .02, field), step(.9995, uBurst)));
    b += lip * vec3(1., .97, .85) * (.10 + .5 * pow(max(dot(normalize(d + 1e-4), normalize(vec2(-.6, -.8))), 0.), 3.)); c = mix(c, b, in_);
  }
  vec2 v = gl_FragCoord.xy / uDpr / uSize - .5; c *= 1. - .3 * smoothstep(.45, .85, length(v)); o = vec4(c + (hash(gl_FragCoord.xy + fract(t) * 61.) - .5) * .02, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => v * v * (3 - 2 * v);
const colour = (css: string): [number, number, number] => { const c = document.createElement('canvas').getContext('2d')!; c.fillStyle = css; c.fillRect(0, 0, 1, 1); const [r, g, b] = c.getImageData(0, 0, 1, 1).data; return [r! / 255, g! / 255, b! / 255]; };
interface Setup { ink: string; core: [number, number]; zoom: number }

/** Each name is as wide as the page: short ones get wide letters, long ones narrow ones. */
function fit(names: HTMLElement[], room: number, tall: number) {
  for (const el of names) {
    let best = 150, size = 0, rest = 0; el.style.letterSpacing = '0px'; el.style.fontSize = '100px';
    for (let wide = 150; wide >= 50; wide -= 5) { el.style.fontStretch = \`\${wide}%\`; const w = Math.max(1, el.getBoundingClientRect().width), s = (room / w) * 100; if (size && s > tall) break; best = wide; size = Math.min(s, tall); rest = room - (w * size) / 100; }
    el.style.fontStretch = \`\${best}%\`; el.style.fontSize = \`\${size}px\`; const gaps = Math.max(1, (el.textContent ?? '').length - 1); if (rest > 1) { el.style.letterSpacing = \`\${rest / gaps}px\`; el.style.marginRight = \`\${-rest / gaps}px\`; } else el.style.marginRight = '';
  }
}

function createFruit(root: HTMLElement, stage: HTMLElement, host: HTMLElement, setup: Setup[], onStep: (i: number) => void) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The fruit could not be drawn'); return null; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray());
  const places = new Map<string, WebGLUniformLocation | null>(), u = (name: string) => { if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name)); return places.get(name) ?? null; };
  ['uFruitA', 'uFruitB', 'uWordA', 'uWordB'].forEach((n, i) => gl.uniform1i(u(n), i));
  const n = setup.length, imgs = [...root.querySelectorAll<HTMLImageElement>('.sq-photo')], names = [...root.querySelectorAll<HTMLElement>('.sq-name')], inks = setup.map((s) => colour(s.ink)), ratio = setup.map(() => 1.5), fruit: (WebGLTexture | null)[] = setup.map(() => null), words = setup.map(() => gl.createTexture()), ink = document.createElement('canvas'), pen = ink.getContext('2d')!;
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, at = 0, born = -1, rush = 0, visible = true, dead = false, told = -1, press = 0, pull = 0, want = 0, tap = -9; const finger = { x: 0, y: 0 }, aim = { x: 0, y: 0 }, tapped = { x: 0, y: 0 }, box = { x: 0, y: 0, w: 1, h: 1 };
  const soften = (wrap: number) => { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, wrap); };
  const load = (i: number) => {
    const img = imgs[i]; if (!img || fruit[i] || !img.complete || !img.naturalWidth) return; const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, t);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { root.dispatchEvent(new Event('sq-fail')); return; }
    soften(gl.MIRRORED_REPEAT); ratio[i] = img.naturalWidth / img.naturalHeight; fruit[i] = t;
  };
  /** The browser sets the names, here they are copied so that they bend with the flesh. */
  const write = () => {
    const s = stage.getBoundingClientRect(), r = names[0]!.parentElement!.getBoundingClientRect(), k = Math.min(dpr, 2400 / r.width); Object.assign(box, { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height });
    names.forEach((el, i) => {
      const css = getComputedStyle(el), e = el.getBoundingClientRect(); ink.width = Math.round(r.width * k); ink.height = Math.round(r.height * k); pen.scale(k, k); ink.style.fontStretch = css.fontStretch; pen.font = \`\${css.fontWeight} \${css.fontSize} \${css.fontFamily}\`;
      pen.fillStyle = '#fff'; pen.fontKerning = 'normal'; pen.letterSpacing = css.letterSpacing;
      // Canvas has no width axis everywhere, so the letters are scaled to the width that the browser gave them
      const wide = pen.measureText(el.textContent ?? '').width || 1; pen.save(); pen.translate(e.left - r.left, e.bottom - r.top); pen.scale(e.width / wide, 1); pen.fillText(el.textContent ?? '', 0, 0); pen.restore();
      gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, words[i]!); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ink); soften(gl.CLAMP_TO_EDGE);
    });
  };
  const bind = (unit: number, t: WebGLTexture | null | undefined) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t ?? null); };
  const draw = () => {
    const intro = clamp((time - born) / 1.7), first = intro < 1; let a = Math.min(n - 1, Math.floor(at)), burst = ease(clamp((at - a - 0.16) / 0.68)), b = Math.min(n - 1, a + 1); if (a === b) burst = 0;
    if (first) { a = b = Math.round(at); burst = 1 - Math.pow(1 - intro, 2.2); } else if (!fruit[b]) { b = a; burst = 0; }
    const A = setup[a]!, B = setup[b]!, near = W < H ? 0.62 : 1; gl.viewport(0, 0, canvas.width, canvas.height); bind(0, fruit[a]); bind(1, fruit[b]); bind(2, words[a]); bind(3, words[b]);
    gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 2400); gl.uniform2f(u('uMid'), W * 0.5, H * (W < H ? 0.36 : 0.38)); gl.uniform3f(u('uFitA'), ...A.core, A.zoom * near); gl.uniform3f(u('uFitB'), ...B.core, B.zoom * near); gl.uniform2f(u('uRatio'), ratio[a]!, ratio[b]!); gl.uniform3f(u('uInkA'), ...inks[a]!); gl.uniform3f(u('uInkB'), ...inks[b]!);
    gl.uniform4f(u('uBox'), box.x, box.y, box.w, box.h); gl.uniform1f(u('uBurst'), burst); gl.uniform1f(u('uFirst'), first ? 1 : 0); gl.uniform1f(u('uSpin'), Math.sin(time * 0.11) * 0.16 + at * 0.55); gl.uniform1f(u('uRush'), rush); gl.uniform1f(u('uSwell'), 1); gl.uniform2f(u('uFinger'), finger.x, finger.y); gl.uniform1f(u('uPress'), press); gl.uniform2f(u('uTap'), tapped.x, tapped.y); gl.uniform1f(u('uTapAge'), Math.min(9, time - tap)); gl.drawArrays(gl.TRIANGLES, 0, 3);
    const now = first ? a : burst > 0.5 ? b : a; if (now !== told) { told = now; onStep(now); }
  };
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.04, (now - before) / 1000 || 0.016); before = now; time += dt; const r = root.getBoundingClientRect(), to = clamp(-r.top / Math.max(1, r.height - H)) * (n - 1), was = at; at = born < 0 ? to : at + (to - at) * (1 - Math.exp(-dt * 6)); if (Math.abs(to - at) < 4e-4) at = to; rush += (Math.abs(at - was) / dt - rush) * (1 - Math.exp(-dt * 5));
    finger.x += (aim.x - finger.x) * (1 - Math.exp(-dt * 13)); finger.y += (aim.y - finger.y) * (1 - Math.exp(-dt * 13)); pull += ((want - press) * 130 - pull * 9) * dt; press += pull * dt;
    if (fruit[Math.round(at)]) { if (born < 0) { born = time; root.dataset.begun = ''; } draw(); } run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => {
    W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return; dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const hold = names[0]!.parentElement!; fit(names, hold.clientWidth, H * 0.5); write(); if (born >= 0) draw();
  };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('sq-fail')), { signal });
  root.dataset.live = ''; host.append(canvas); gl.clearColor(1, 0.973, 0.91, 1); gl.clear(gl.COLOR_BUFFER_BIT); measure(); imgs.forEach((img, i) => { load(i); img.addEventListener('load', () => load(i), { signal }); });
  document.fonts.ready.then(() => { if (!dead) measure(); }); document.fonts.addEventListener('loadingdone', measure, { signal }); const sizes = new ResizeObserver(measure); sizes.observe(stage); const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; before = performance.now(); run(); }); watch.observe(root);
  document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  const place = (e: PointerEvent, now = false) => { const r = stage.getBoundingClientRect(); aim.x = e.clientX - r.left; aim.y = e.clientY - r.top; if (now || want === 0) Object.assign(finger, aim); };
  host.addEventListener('pointermove', (e) => { place(e); if (e.pointerType === 'mouse') want = e.buttons ? 1.35 : 0.62; }, { signal }); host.addEventListener('pointerdown', (e) => { place(e, true); want = 1.35; tap = time; Object.assign(tapped, aim); }, { signal });
  for (const k of ['pointerup', 'pointercancel', 'pointerleave'] as const) host.addEventListener(k, (e) => { want = k === 'pointerup' && e.pointerType === 'mouse' ? 0.62 : 0; }, { signal });
  run();
  return {
    go: (i: number) => window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + ((root.offsetHeight - H) * i) / Math.max(1, n - 1), behavior: 'instant' }),
    end: () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); delete root.dataset.live; delete root.dataset.begun; },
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

export function FirstSqueeze({ title = 'One fruit, one bottle', flavours = FLAVOURS, action = 'Add to basket', pace = 1.1, className, style }: FirstSqueezeProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), engine = useRef<ReturnType<typeof createFruit>>(null), [at, setAt] = useState(0), id = useId();
  const list = flavours.slice(0, 5), now = list[Math.min(at, list.length - 1)]!, key = JSON.stringify(list.map((f) => [f.name, f.photo.src, { ink: f.ink, core: f.photo.core, zoom: f.photo.zoom }]));
  const go = (i: number) => { const to = (i + list.length) % list.length; if (engine.current) engine.current.go(to); else setAt(to); };

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current, setup = (JSON.parse(key) as [string, string, Setup][]).map((k) => k[2]);
    const names = () => { const all = [...(el?.querySelectorAll<HTMLElement>('.sq-name') ?? [])]; if (all[0]?.parentElement) fit(all, all[0].parentElement.clientWidth, window.innerHeight * 0.5); };
    const finish = () => { engine.current?.end(); engine.current = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current && host.current) engine.current = createFruit(root.current, stage.current, host.current, setup, setAt); if (!engine.current) names(); }, resize = () => { if (!engine.current) names(); };
    const fail = () => { finish(); names(); }; begin(); document.fonts.ready.then(resize); document.fonts.addEventListener('loadingdone', resize); calm.addEventListener('change', begin); window.addEventListener('resize', resize); el?.addEventListener('sq-fail', fail);
    return () => { calm.removeEventListener('change', begin); window.removeEventListener('resize', resize); document.fonts.removeEventListener('loadingdone', resize); el?.removeEventListener('sq-fail', fail); finish(); };
  }, [key]);

  return (
    <section ref={root} className={\`sq\${className ? \` \${className}\` : ''}\`} style={{ '--sq-room': clamp(pace, 0.6, 2) * (list.length - 1), '--sq-ink': now.ink, ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="sq-stage">
        {list.map((f, i) => <img key={f.name} className="sq-photo" data-on={i === at || undefined} src={f.photo.src} srcSet={f.photo.srcSet} sizes="150vw" alt="" crossOrigin="anonymous" fetchPriority={i ? 'low' : 'high'} onError={again} style={{ objectPosition: \`\${f.photo.core[0] * 100}% \${f.photo.core[1] * 100}%\` }} />)}
        <div ref={host} className="sq-canvas" aria-hidden="true" />
        <h2 id={\`\${id}t\`} className="sq-title" key={\`t\${at}\`}>{title}</h2>
        <div className="sq-names" aria-hidden="true">{list.map((f, i) => <span key={f.name} className="sq-name" data-on={i === at || undefined} style={{ '--n': f.name.length } as CSSProperties}>{f.name}</span>)}</div>
        <div className="sq-bar">
          <div className="sq-pick" role="group" aria-label="Flavours">{list.map((f, i) => <button key={f.name} type="button" aria-pressed={i === at} onClick={() => go(i)}>{f.name.charAt(0) + f.name.slice(1).toLowerCase()}</button>)}</div>
          <p aria-live="polite">{now.line}</p>
          {now.href && <a href={now.href}>{action}{now.price && <b>{now.price}</b>}</a>}
        </div>
      </div>
    </section>
  );
}

export default FirstSqueeze;
`;export{e as default};