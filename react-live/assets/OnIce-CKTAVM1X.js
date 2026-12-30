var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './OnIce.css';

/* ---------------------------------- Props --------------------------------- */

export interface FrozenItem {
  /** One short word, which stands very large behind the ice. */
  name: string;
  text?: ReactNode;
  price?: string;
  /** A photo on black, or with a transparent background. */
  src: string;
  alt: string;
  /** Middle of the thing and half its size. All are parts of the photo's width, also the vertical one. */
  crop: [x: number, y: number, radius: number];
}

export interface OnIceProps {
  title?: ReactNode;
  action?: { label: string; href: string };
  /** Two to five things. */
  items?: FrozenItem[];
  /** A photo of cracks in ice. */
  cracks?: string;
  /** Colours of the wall and the type. */
  colors?: [wall: string, type: string];
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string, w = 2000) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=80&auto=format\`;
const ITEMS: FrozenItem[] = [
  { name: 'Rose', text: 'An apology that worked.', price: '£68', src: photo('1568498020167-238a626aab7c'), alt: 'A coral rose', crop: [0.523, 0.363, 0.21] },
  { name: 'Sun', text: 'August, with the windows down.', price: '£72', src: photo('1617748208660-a962ca3136eb'), alt: 'A sunflower', crop: [0.474, 0.305, 0.292] },
  { name: 'Lily', text: 'Clean sheets in somebody else’s house.', price: '£64', src: photo('1605425669870-020f79e380bd'), alt: 'A white lily', crop: [0.48, 0.322, 0.19] },
  { name: 'Hula', text: 'A holiday you cannot explain.', price: '£70', src: photo('1605121157939-137cf807ae0d'), alt: 'A red hibiscus', crop: [0.5, 0.31, 0.158] },
];
const CRACKS = photo('1653583504104-a0aae64c501d', 1200);

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float; precision highp sampler2DArray;
uniform sampler2DArray uItems, uNames; uniform sampler2D uCracks; uniform vec3 uWall, uType; uniform vec2 uSize; uniform float uDpr, uMelt, uSpin, uSide, uSeed, uFar, uTime, uWide, uShow, uTall; uniform int uItem; out vec4 o;
const float FLOOR = -1.2;
float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + 1.), f.x), f.y), f.z); }
mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float block(vec3 p) { // the ice: a block that melts from the top and the sides
  float m = uMelt; vec3 b = vec3(1.02, 1.13, .72) * vec3(1. - m * m * .96, 1. - m * .97, 1. - m * m * .94); float r = min(.09 + .5 * m, min(b.y, b.x) * .98); p.y -= FLOOR + b.y; vec3 q = abs(p) - b + r;
  float d = length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - r; return d + (noise(p * 1.7 + uSeed) - .5) * (.05 + .3 * m * (1. - m)) + (noise(p * 4.6 + uSeed) - .5) * .035;
}
vec3 normal(vec3 p, float e) { vec2 k = vec2(1, -1); return normalize(k.xyy * block(p + k.xyy * e) + k.yyx * block(p + k.yyx * e) + k.yxy * block(p + k.yxy * e) + k.xxx * block(p + k.xxx * e)); }
vec3 studio(vec3 ro, vec3 rd) { // the wall with the name on it, or the lamps behind us
  if (rd.z > -.12) { vec3 c = uWall * (.62 + .3 * rd.y); float w = smoothstep(.06, .0, max(abs(rd.x + .52) - .16, abs(rd.y - .28) - .42)), t = smoothstep(.05, .0, max(abs(rd.x - .72) - .07, abs(rd.y - .1) - .6)); return c + vec3(1.05, 1.03, 1.) * (w * 1.1 + t * .8) + smoothstep(.6, 1., rd.y) * .6; }
  vec3 p = ro + rd * ((-2.3 - ro.z) / rd.z); float glow = exp(-dot(p.xy * vec2(.24, .34) - vec2(0., .12), p.xy * vec2(.24, .34) - vec2(0., .12))); vec3 c = uWall * mix(.66, 1.13, glow); c = mix(c, uWall * vec3(.14, .2, .27), smoothstep(uWide * .62, uWide * 1.35, abs(p.x)) * .9 + smoothstep(3., 6., abs(p.y)) * .3); // black boards at the sides make clear ice visible
  vec2 u = vec2(p.x / uWide + .5, (p.y + 1.22 - uTall * 2.68) / (uWide * .5)); if (u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1.) c = mix(c, uType, texture(uNames, vec3(u.x, 1. - u.y, float(uItem))).r * uShow); return c;
}
vec4 thing(vec3 p, vec3 d, float far, out float at) { // a flat photo that always looks our way
  vec3 n = vec3(sin(uSpin * .4), 0., cos(uSpin * .4)); float t = -dot(p - vec3(0., .02, 0.), n) / dot(d, n); at = t; if (t < 0. || t > far) return vec4(0); vec3 h = p + d * t; float s = .92 + .22 * smoothstep(.7, 1., uMelt); vec2 u = vec2(dot(h, vec3(n.z, 0., -n.x)), h.y - .02) / s; if (max(abs(u.x), abs(u.y)) > 1.) return vec4(0); return textureLod(uItems, vec3(u.x * .5 + .5, .5 - u.y * .5, float(uItem)), 0.);
}
vec3 trace(vec3 ro, vec3 rd) {
  ro.x -= uSide; float at; vec3 back = vec3(uSide, 0., 0.); vec4 free = thing(ro, rd, 40., at); vec3 bare = mix(studio(ro + back, rd), free.rgb, free.a); float b = dot(ro, rd), c = dot(ro, ro) - 3.6; if (uMelt > .97 || b * b < c) return bare;
  mat2 R = turn(uSpin), Q = turn(-uSpin); vec3 p = ro, d = rd; p.xz = R * p.xz; d.xz = R * d.xz; float t = max(0., -b - sqrt(b * b - c)); bool hit = false; for (int i = 0; i < 40; i++) { float s = block(p + d * t); if (s < .0016) { hit = true; break; } t += s * .86; if (t > -b + 2.) break; } if (!hit) return bare; if (free.a > 0. && at < t) return bare;
  vec3 a = p + d * t, n = normal(a, .012), i = refract(d, n, 1. / 1.31); float f = .025 + .9 * pow(1. - max(0., dot(n, -d)), 5.), u = .03; for (int k = 0; k < 26; k++) { float s = -block(a + i * u); if (s < .002 && k > 1) break; u += max(s, .012) * .9; if (u > 3.6) break; }
  vec3 e = a + i * u, m = normal(e, .016), x = refract(i, -m, 1.31); bool shut = dot(x, x) < .01; if (shut) x = reflect(i, -m); vec3 wa = a, wi = i, we = e, wx = x; wa.xz = Q * wa.xz; wi.xz = Q * wi.xz; we.xz = Q * we.xz; wx.xz = Q * wx.xz; vec3 back2 = studio(we + back, normalize(wx)); vec4 out_ = thing(we, wx, 9., at); vec3 col = mix(back2, out_.rgb, out_.a * (shut ? 0. : 1.));
  vec4 in_ = thing(wa, wi, u, at); vec3 cloud = vec3(0); float milk = 0.; for (int k = 0; k < 4; k++) { float z = (float(k) + .7) / 4.; vec3 q = a + i * u * z; vec2 g = (k == 0 ? q.xy : k == 1 ? q.zy + .3 : k == 2 ? q.yx * 1.2 + .1 : q.xy * .8 + .6) * .36 + uSeed * .17; float w = texture(uCracks, g).g; w = smoothstep(.5, .95, w) * .34; if (k == 2) w += smoothstep(.62, .9, noise(q * vec3(9., 3.2, 9.))) * .3 * smoothstep(.75, .0, length(q.xz)); if (in_.a > .5 && z * u > at) w *= 0.; milk += w * (1. - milk); }
  col *= exp(-u * vec3(.2, .075, .035)); col = mix(col, in_.rgb * exp(-min(at, 2.) * vec3(.16, .06, .03)) * 1.04, in_.a); col = mix(col, vec3(.95, .98, 1.), milk * .62); float rough = noise(a * 26. + uSeed) * noise(a * 7.); col = mix(col, vec3(.93, .97, 1.), smoothstep(.42, .75, rough) * .2 * (1. - uMelt));
  vec3 r = reflect(d, n); r.xz = Q * r.xz; return mix(col, studio(wa + back, r), f) + vec3(1.) * pow(max(0., dot(r, normalize(vec3(-.52, .3, .8)))), 60.) * .5;
}
void main() {
  vec2 q = (gl_FragCoord.xy - uSize * uDpr * .5) / (uSize.y * uDpr) + vec2(0., uTall > .5 ? -.02 : 0.); vec3 ro = vec3(0., .12, uFar), rd = normalize(vec3(q, -1.55)), c; float t = (FLOOR - ro.y) / rd.y;
  if (rd.y < 0. && ro.z + rd.z * t > -2.3) { // wet floor
    vec3 p = ro + rd * t; vec2 g = p.xz - vec2(uSide, 0.); float r = length(g * vec2(1., 1.25)), pool = smoothstep(.0, .12, .55 + 1.25 * uMelt * uShow + .5 * (noise(vec3(g * 1.6, uSeed)) - .5) - r * .72), ripple = noise(vec3(p.xz * 5., uTime * .4)) - .5; vec3 n = normalize(vec3(ripple * mix(.05, .014, pool), 1., (noise(vec3(p.zx * 5., uTime * .4 + 4.)) - .5) * mix(.05, .014, pool))); vec3 mirror = trace(p + vec3(0., .004, 0.), reflect(rd, n));
    c = uWall * mix(.72, 1.02, exp(-dot(p.xz * .22, p.xz * .22))); c *= 1. - .42 * exp(-r * r * 1.5) * uShow; float fr = .05 + .95 * pow(1. - max(0., -rd.y), 4.); c = mix(c, mirror, mix(fr * .34, .3 + fr * .6, pool)); c += pool * smoothstep(.12, .0, abs(.55 + 1.25 * uMelt * uShow + .5 * (noise(vec3(g * 1.6, uSeed)) - .5) - r * .72 - .03)) * .07;
  } else c = trace(ro, rd);
  o = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5) - .5) * .012, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (v: number) => v * v * (3 - 2 * v);
const P = 640;

/** Takes the black around a thing away, but keeps the dark parts inside it. */
function cut(g: CanvasRenderingContext2D) {
  const image = g.getImageData(0, 0, P, P), d = image.data, seen = new Uint8Array(P * P), todo: number[] = []; for (let i = 0; i < P; i++) todo.push(i, i + P * (P - 1), i * P, i * P + P - 1);
  while (todo.length) { const i = todo.pop()!; if (seen[i]) continue; const o = i * 4; if (Math.max(d[o]!, d[o + 1]!, d[o + 2]!) > 30 && d[o + 3]! > 20) continue; seen[i] = 1; const x = i % P, y = (i - x) / P; if (x) todo.push(i - 1); if (x < P - 1) todo.push(i + 1); if (y) todo.push(i - P); if (y < P - 1) todo.push(i + P); }
  let a = new Float32Array(P * P); for (let i = 0; i < a.length; i++) a[i] = seen[i] ? 0 : 1; for (let s = 0; s < 2; s++) { const b = new Float32Array(P * P); for (let y = 1; y < P - 1; y++) for (let x = 1; x < P - 1; x++) { const i = y * P + x; b[i] = (a[i]! * 2 + a[i - 1]! + a[i + 1]! + a[i - P]! + a[i + P]!) / 6; } a = b; }
  for (let i = 0; i < a.length; i++) { const x = (i % P) / P - 0.5, y = Math.floor(i / P) / P - 0.5, v = clamp((a[i]! - 0.35) / 0.6) * clamp((0.5 - Math.hypot(x, y)) * 40); d[i * 4 + 3] = v * 255; } g.putImageData(image, 0, 0);
}

function createIce(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { items: FrozenItem[]; colors: [string, string]; length: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The ice could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const places = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(program, n)); return places.get(n) ?? null; }; gl.uniform1i(u('uItems'), 0); gl.uniform1i(u('uNames'), 1); gl.uniform1i(u('uCracks'), 2);
  const { items, calm } = options, n = items.length, stop = new AbortController(), { signal } = stop, list = Array.from(stage.querySelectorAll<HTMLElement>('.oi-items > li')), cracks = host.querySelector('img')!, imgs = list.map((l) => l.querySelector('img')!), buttons = Array.from(stage.querySelectorAll<HTMLButtonElement>('.oi-steps button')), done = imgs.map(() => false), g = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, t2 = document.createElement('canvas').getContext('2d')!; g.canvas.width = g.canvas.height = P; t2.canvas.width = 2048; t2.canvas.height = 1024;
  const dye = (c: string) => { g.fillStyle = c; g.fillRect(0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255] as const; }; gl.uniform3f(u('uWall'), ...dye(options.colors[0])); gl.uniform3f(u('uType'), ...dye(options.colors[1]));
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, ready = false, at = 0, active = -1, chosen = 0, far = 6.2, wide = 6; const hand = { x: 0, t: 0 };

  const layers = (unit: number, w: number, h: number, format: number) => { const t = gl.createTexture(); gl.activeTexture(unit); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, unit === gl.TEXTURE1 ? 1 : 1, format, w, h, n); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, gl.CLAMP_TO_EDGE); }; layers(gl.TEXTURE0, P, P, gl.RGBA8); layers(gl.TEXTURE1, 2048, 1024, gl.R8);
  const letter = () => { const css = getComputedStyle(list[0]!.querySelector('h3')!); items.forEach((item, i) => { const c = t2; c.fillStyle = '#000'; c.fillRect(0, 0, 2048, 1024); c.fillStyle = '#fff'; c.font = \`\${css.fontWeight} 400px \${css.fontFamily}\`; c.letterSpacing = '-14px'; c.textAlign = 'center'; const w = c.measureText(item.name).width, m = c.measureText('H').actualBoundingBoxAscent, size = Math.min((1900 / w) * 400, (760 / m) * 400); c.font = \`\${css.fontWeight} \${size}px \${css.fontFamily}\`; c.letterSpacing = \`\${size * -0.035}px\`; c.fillText(item.name, 1024, 1024 - 60 - Math.max(0, c.measureText(item.name).actualBoundingBoxDescent - 20)); gl.activeTexture(gl.TEXTURE1); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, 2048, 1024, 1, gl.RED, gl.UNSIGNED_BYTE, c.canvas); }); run(); };
  const upload = () => {
    if (!ready && cracks.complete && cracks.naturalWidth && !cracks.dataset.failed) { gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cracks); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.MIRRORED_REPEAT); ready = true; } catch { cracks.dataset.failed = ''; } return; }
    const i = imgs.findIndex((m, k) => !done[k] && m.complete && m.naturalWidth && !m.dataset.failed); if (i < 0) return; const m = imgs[i]!, w = m.naturalWidth, [x, y, r] = items[i]!.crop; // one photo a frame
    try { g.clearRect(0, 0, P, P); g.drawImage(m, (x - r) * w, (y - r) * w, r * 2 * w, r * 2 * w, 0, 0, P, P); cut(g); gl.activeTexture(gl.TEXTURE0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, P, P, 1, gl.RGBA, gl.UNSIGNED_BYTE, g.getImageData(0, 0, P, P)); done[i] = true; } catch { m.dataset.failed = ''; }
  };
  const size = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.7e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); const a = W / H; far = 6.2 * Math.max(1, 2.75 / (4 * a)); wide = Math.min(((far + 2.3) / 1.55) * a * 0.96, 9.6); if (!calm) root.style.height = \`\${Math.round(H * (1 + n * 0.95 * options.length))}px\`; run();
  };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; upload(); if (!ready || !done[0]) { if (!cracks.dataset.failed) run(); return; } if (!calm) time += dt; if (root.dataset.begun === undefined) root.dataset.begun = '';
    const r = root.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - H)) * (n - 0.22); if (calm) at = chosen + 0.36; else at += clamp((p - at) * (1 - Math.exp(-dt * 7)), -dt * 1.6, dt * 1.6);
    const i = clamp(Math.floor(at + 0.1), 0, n - 1), f = at - i, last = i === n - 1, out = last ? 0 : ease(clamp((f - 0.78) / 0.12)), enter = i ? 1 - ease(clamp((f + 0.1) / 0.13)) : 0, melt = clamp((f - 0.03) / 0.68), side = (enter - out) * (wide * 0.62 + 1.6);
    if (i !== active) { active = i; list.forEach((q, k) => { q.dataset.on = String(k === i); }); buttons.forEach((q, k) => q.setAttribute('aria-pressed', String(k === i))); }
    hand.x += (hand.t - hand.x) * (1 - Math.exp(-dt * 4)); const show = 1 - Math.max(out, enter);
    gl.uniform1i(u('uItem'), i); gl.uniform1f(u('uMelt'), melt); gl.uniform1f(u('uSpin'), 0.32 + (calm ? 0 : Math.sin(time * 0.32) * 0.2) + hand.x * 0.9 + melt * 0.5); gl.uniform1f(u('uSide'), side); gl.uniform1f(u('uShow'), show); gl.uniform1f(u('uSeed'), i * 5.3 + 1.7); gl.uniform1f(u('uFar'), far); gl.uniform1f(u('uWide'), wide); gl.uniform1f(u('uTime'), time); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTall'), W / H < 0.95 ? 1 : 0); gl.uniform2f(u('uSize'), W, H); gl.drawArrays(gl.TRIANGLES, 0, 3); if (!calm || done.some((d, k) => !d && !imgs[k]!.dataset.failed)) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : '';
  buttons.forEach((q, i) => q.addEventListener('click', () => { if (calm) { chosen = i; run(); return; } const b = root.getBoundingClientRect(); scrollTo({ top: scrollY + b.top + ((i + 0.12) / (n - 0.22)) * (b.height - H), behavior: 'smooth' }); }, { signal }));
  stage.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') hand.t = (e.clientX - stage.getBoundingClientRect().left) / W - 0.5; }, { signal, passive: true });
  document.fonts.addEventListener('loadingdone', letter, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); [cracks, ...imgs].forEach((m) => m.addEventListener('load', run, { signal }));
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { [cracks, ...imgs].forEach((m) => { m.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); letter(); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); delete root.dataset.live; delete root.dataset.begun; list.forEach((q) => { delete q.dataset.on; }); };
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

const COLORS: [string, string] = ['#c9d8e2', '#16324a'];

export function OnIce({ title = 'Four scents, kept cold', action = { label: 'Order samples', href: '#samples' }, items = ITEMS, cracks = CRACKS, colors = COLORS, length = 1, className, style }: OnIceProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([items.map((i) => [i.src, i.crop, i.name]), cracks, colors]);
  useEffect(() => {
    if (!items.length || !root.current || !stage.current || !host.current) return;
    return createIce(root.current, stage.current, host.current, { items, colors, length: clamp(length, 0.5, 4), calm });
    // \`key\` stands for the things in the ice and the colours
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);

  return (
    <section ref={root} className={['oi', className].filter(Boolean).join(' ')} style={{ '--_wall': colors[0], '--_type': colors[1], ...style } as CSSProperties}>
      <div ref={stage} className="oi-stage">
        <div ref={host} className="oi-view" aria-hidden="true"><img src={cracks} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
        <h2>{title}</h2>
        <ul className="oi-items">{items.map((i) => <li key={i.name}><img src={i.src} alt={i.alt} crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /><h3>{i.name}</h3><p>{i.text}{i.price && <strong>{i.price}</strong>}</p></li>)}</ul>
        <div className="oi-steps" role="group" aria-label="Choose">{items.map((i, k) => <button key={i.name} type="button" aria-pressed={k === 0}>{i.name}</button>)}</div>
        {action && <a href={action.href}>{action.label}</a>}
      </div>
    </section>
  );
}

export default OnIce;
`;export{e as default};