var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './SnowedIn.css';

/* ---------------------------------- Props --------------------------------- */

export interface SnowPhoto {
  src: string;
  srcSet?: string;
  alt: string;
  /** The point that stays in view on narrow and on low screens, from 0 to 1. */
  focus: [x: number, y: number];
}

export interface SnowedInProps {
  title?: string;
  text?: ReactNode;
  action?: { label: string; href: string };
  photo?: SnowPhoto;
  /** Colour of the letters. */
  letters?: string;
  /** How hard it snows. 1 is normal, 0 is a clear night. */
  snow?: number;
  className?: string;
  style?: CSSProperties;
}

const url = (w: number) => \`https://images.unsplash.com/photo-1741948924635-13a7ddbc6a05?w=\${w}&q=82&auto=format\`;
const CABIN: SnowPhoto = { src: url(2000), srcSet: [1200, 2000, 2800].map((w) => \`\${url(w)} \${w}w\`).join(', '), alt: 'A log cabin at night with warm light in its windows, snow all around it', focus: [0.6, 0.36] };

/* --------------------------------- Shaders -------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto, uText, uLedge; uniform vec4 uView; uniform vec3 uInk; uniform vec2 uSize; uniform float uDpr, uTime, uSnow, uWind, uFoot, uUnit; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float ink(vec2 px) { return texture(uText, px / uSize).r; }
float flakes(vec2 px, float size, float speed, float seed) { // one curtain of snow
  vec2 q = px / size; q.x += uWind * (.6 + seed) + sin(uTime * .5 + q.y * .35 + seed * 9.) * .35; q.y -= uTime * speed; vec2 c = floor(q); float r = hash(c + seed * 31.); if (r > .42 * uSnow) return 0.; vec2 at = .5 + (vec2(hash(c + 3.1 + seed), hash(c + 7.7 + seed)) - .5) * .62; float s = .05 + .07 * hash(c + 1.3); return smoothstep(s, s * .25, length(fract(q) - at));
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, uv = (px - uView.xy) / uView.zw; vec3 c = texture(uPhoto, uv).rgb; float aa = .8 / uDpr;
  float warm = smoothstep(.12, .5, c.r - c.b), fire = .9 + .1 * noise(vec2(uTime * 2.3, 1.)) + .07 * sin(uTime * 7.) * noise(vec2(uTime * 1.1, 5.)); c *= mix(1., fire * 1.12, warm); c += vec3(1., .46, .13) * .13 * fire * exp(-dot((uv - vec2(.6, .5)) * vec2(3.4, 6.5), (uv - vec2(.6, .5)) * vec2(3.4, 6.5)));
  c += vec3(.62, .72, .86) * (flakes(px, 17., 3.4, 1.) * .3 + flakes(px, 30., 2.6, 2.) * .42);
  float deep = uUnit * .05, face = ink(px), body = face; for (int i = 1; i < 7; i++) body = max(body, ink(px + vec2(0., deep * float(i) / 6.)));
  float drift = uFoot - uUnit * (.055 + .07 * noise(vec2(px.x / uUnit * 2.1, 3.)) + .03 * noise(vec2(px.x / uUnit * 7., 8.))), sunk = smoothstep(drift + 3., drift - 3., px.y); float gloom = 0.; for (int i = 0; i < 10; i++) { float t = (float(i) + hash(px)) / 10.; gloom += ink(vec2(px.x - (px.x - uSize.x * .6) * .16 * t, uFoot - (px.y - drift) * 1.3 * t - uUnit * .1)) * (1. - t); } // the cabin throws the shadow of the letters forwards
  c *= 1. - .1 * gloom * smoothstep(-2., 6., px.y - drift) * smoothstep(uUnit * .5, 0., px.y - drift) * 1.4;
  float up = clamp((uFoot - px.y) / uUnit, 0., 1.); vec3 paint = uInk * (.5 + .52 * up) * (.93 + .1 * noise(px * vec2(.03, .6))); vec3 side = uInk * vec3(.4, .33, .4) + vec3(.2, .08, .02) * fire; float edge = clamp(face - ink(px - vec2(0., 1.6)), 0., 1.); paint += vec3(1., .62, .3) * edge * .5; paint = mix(paint, vec3(.52, .6, .74), smoothstep(.5, 1.1, noise(px * .035) * .5 + noise(px * .4) * .25 + (1. - up) * .5) * .5); // frost
  c = mix(c, mix(side, paint, face), smoothstep(.3, .7, body) * sunk); float rim = smoothstep(uUnit * .05, 0., abs(px.y - drift - 2.)) * ink(vec2(px.x, drift - 4.)); c = mix(c, vec3(.42, .5, .62), rim * .55 * (1. - sunk));
  for (int k = 0; k < 4; k++) { // snow on every ledge
    float x = px.x - .5, f = fract(x); vec2 a = texelFetch(uLedge, ivec2(int(x), k), 0).xy, b = texelFetch(uLedge, ivec2(int(x) + 1, k), 0).xy; if (a.x < 0. && b.x < 0.) continue; vec2 l = a.x < 0. ? vec2(b.x, b.y * f) : b.x < 0. ? vec2(a.x, a.y * (1. - f)) : abs(a.x - b.x) > 5. ? (f < .5 ? a : b) : mix(a, b, f);
    float h = l.y; if (h < .3) continue; float top = l.x - deep * .5 - h, low = l.x + h * (.1 + .34 * noise(vec2(px.x * .055, float(k) * 7.))) + 1., al = smoothstep(top - aa, top + aa, px.y) * smoothstep(low + aa, low - aa, px.y) * smoothstep(.3, 1.6, h); if (al <= 0.) continue;
    float v = (px.y - top) / (low - top), lean = (b.y - a.y); vec3 s = mix(vec3(.74, .83, .97), vec3(.27, .35, .52), smoothstep(.15, 1.05, v + lean * .25)); s += vec3(1., .5, .16) * .34 * fire * smoothstep(5., 0., px.y - top); s *= .94 + .1 * noise(px * .9) + .05 * noise(px * 2.3); c = mix(c, s, al);
  }
  c += vec3(.8, .88, 1.) * (flakes(px, 56., 1.9, 3.) * .5 + flakes(px, 120., 1.5, 4.) * .32); vec2 q = px / uSize - .5; c *= (1. - .35 * dot(q, q)) * mix(.55, 1., smoothstep(-.5, -.2, q.y)); o = vec4(c + (hash(gl_FragCoord.xy) - .5) * .016, 1.);
}\`;
const CRUMB_VERTEX = \`#version 300 es
layout(location = 0) in vec4 aCrumb; uniform vec2 uSize; uniform float uDpr; out float vFade; void main() { vec2 q = aCrumb.xy / uSize * 2. - 1.; gl_Position = vec4(q.x, -q.y, 0., 1.); gl_PointSize = aCrumb.z * uDpr; vFade = aCrumb.w; }\`;
const CRUMB_FRAGMENT = \`#version 300 es
precision mediump float; in float vFade; out vec4 o; void main() { vec2 q = gl_PointCoord - .5; float a = smoothstep(.5, .28, length(q)) * vFade; o = vec4(mix(vec3(.78, .86, .98), vec3(.42, .5, .68), gl_PointCoord.y) * a, a); }\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const K = 4, CRUMBS = 700;

function createSnow(root: HTMLElement, host: HTMLElement, title: HTMLElement, options: { photo: SnowPhoto; ink: string; snow: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const build = (v: string, f: string) => { const p = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); if (gl.getProgramParameter(p, gl.LINK_STATUS)) return p; console.error(gl.getProgramInfoLog(p) || 'The snow could not be drawn'); return null; };
  const main = build(VERTEX, FRAGMENT), crumb = build(CRUMB_VERTEX, CRUMB_FRAGMENT); if (!main || !crumb) return () => {};
  const empty = gl.createVertexArray(), points = gl.createVertexArray(), buffer = gl.createBuffer(), dust = new Float32Array(CRUMBS * 4), move = new Float32Array(CRUMBS * 3); gl.bindVertexArray(points); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, dust.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); host.append(canvas);
  const { photo, calm, snow } = options, stop = new AbortController(), { signal } = stop, img = host.querySelector('img')!, ink = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, tex = [0, 1, 2].map(() => gl.createTexture()); ink.fillStyle = options.ink; ink.fillRect(0, 0, 1, 1); const dye = Array.from(ink.getImageData(0, 0, 1, 1).data.slice(0, 3), (v) => v / 255) as [number, number, number];
  gl.useProgram(main); const spot = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!spot.has(n)) spot.set(n, gl.getUniformLocation(main, n)); return spot.get(n) ?? null; }; gl.uniform1i(u('uPhoto'), 0); gl.uniform1i(u('uText'), 1); gl.uniform1i(u('uLedge'), 2); gl.uniform3f(u('uInk'), ...dye); const cSize = gl.getUniformLocation(crumb, 'uSize'), cDpr = gl.getUniformLocation(crumb, 'uDpr');
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, ready = false, unit = 100, foot = 0, next = 0, slip = 3.5, wind = 0, blow = 0, y0 = scrollY, ledge = new Float32Array(K * 2), rate = new Float32Array(K), shape = '';
  const hand = { x: -999, y: -999, px: -999, py: -999, on: false }, view = [0, 0, 1, 1] as [number, number, number, number];

  const upload = () => {
    if (ready || !img.complete || !img.naturalWidth || img.dataset.failed) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[0]!);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { img.dataset.failed = ''; return; }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); ready = true; size();
  };
  /** Draws the heading where the page has it, and finds every edge that snow can lie on. */
  const carve = () => {
    const css = getComputedStyle(title), b = root.getBoundingClientRect(), px = parseFloat(css.fontSize), k = Math.min(dpr, 2048 / W), walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT), range = document.createRange(), spots: [string, number, number][] = []; unit = px; foot = 0;
    const g = ink; g.canvas.width = Math.round(W * k); g.canvas.height = Math.round(H * k); g.fillStyle = '#000'; g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#fff'; g.font = \`\${css.fontWeight} \${px}px \${css.fontFamily}\`; g.letterSpacing = css.letterSpacing === 'normal' ? '0px' : css.letterSpacing; g.textBaseline = 'alphabetic'; const m = g.measureText('H');
    while (walker.nextNode()) { const node = walker.currentNode as Text; for (const hit of node.data.matchAll(/\\S+/g)) { range.setStart(node, hit.index); range.setEnd(node, hit.index + hit[0].length); const r = range.getBoundingClientRect(), base = r.top - b.top + (r.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent; spots.push([hit[0], r.left - b.left, base]); foot = Math.max(foot, base); } }
    for (const [word, x, y] of spots) g.fillText(word, x, y); g.setTransform(1, 0, 0, 1, 0, 0); const cols = Math.ceil(W) + 1, key = \`\${cols}|\${JSON.stringify(spots)}|\${g.font}\`, fresh = key !== shape; shape = key;
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[1]!); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, g.canvas); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE);
    if (!fresh) return; const data = g.getImageData(0, 0, g.canvas.width, g.canvas.height).data, w = g.canvas.width, tall = g.canvas.height, tops: number[][] = []; for (let x = 0; x < cols; x++) { const list: number[] = [], cx = Math.min(w - 1, Math.round((x + 0.5) * k)); let last = 0; for (let y = 1; y < tall; y++) { const v = data[(y * w + cx) * 4]!; if (v > 127 && last <= 127 && y / k < foot - px * 0.1) list.push((y - (v - 127) / 128) / k); last = v; } tops.push(list); }
    ledge = new Float32Array(cols * K * 2).fill(-1); rate = new Float32Array(cols * K); const near = 7; // an edge keeps its row while it runs on
    for (let x = 0; x < cols; x++) { const free = [0, 1, 2, 3], list = tops[x]!, rest: number[] = []; list.forEach((y, i) => { const old = x ? free.find((r) => Math.abs(ledge[((x - 1) + r * cols) * 2]! - y) < near && ledge[((x - 1) + r * cols) * 2]! >= 0) : undefined; if (old === undefined) { rest.push(i); return; } free.splice(free.indexOf(old), 1); ledge[(x + old * cols) * 2] = y; rate[x + old * cols] = i ? 0.42 : 1; }); for (const i of rest) { const r = free.find((q) => !x || ledge[((x - 1) + q * cols) * 2]! < 0) ?? free[0]; if (r === undefined) continue; free.splice(free.indexOf(r), 1); ledge[(x + r * cols) * 2] = list[i]!; rate[x + r * cols] = i ? 0.42 : 1; } }
    for (let r = 0; r < K; r++) for (let x = 0; x < cols; x++) { const i = x + r * cols, y = ledge[i * 2]!; if (y < 0) continue; ledge[i * 2 + 1] = 0; const l = x > 2 ? ledge[(i - 3) * 2]! : -1, q = x < cols - 3 ? ledge[(i + 3) * 2]! : -1, slope = l >= 0 && q >= 0 ? Math.abs(q - l) / 6 : 0.3; rate[i] = rate[i]! * clamp(1.25 - slope * 0.9) * (0.75 + 0.5 * Math.abs(Math.sin(x * 0.031 + r) * Math.cos(x * 0.013))); }
    if (snow > 0) for (let s = 0; s < 260; s++) grow(0.09);
  };
  const grow = (dt: number) => {
    const cols = rate.length / K, max = unit * 0.135, d = 0.42; for (let r = 0; r < K; r++) { let left = 0; for (let x = 0; x < cols; x++) { const i = x + r * cols, y = ledge[i * 2]!; if (y < 0) { left = 0; continue; } const h = ledge[i * 2 + 1]!, j = i + 1, right = x + 1 < cols && ledge[j * 2]! >= 0 && Math.abs(ledge[j * 2]! - y) < 7 ? ledge[j * 2 + 1]! : 0, pl = x && ledge[(i - 1) * 2]! >= 0 && Math.abs(ledge[(i - 1) * 2]! - y) < 7 ? left : 0; left = h; ledge[i * 2 + 1] = Math.max(0, h + rate[i]! * unit * 0.055 * snow * dt * (1 - h / max) + d * (pl + right - 2 * h) * 0.5); } }
  };
  const drop = (x: number, y: number, vx: number, vy: number, big: number) => { const i = next; next = (next + 1) % CRUMBS; dust.set([x, y, big, 1], i * 4); move.set([vx, vy, y], i * 3); };
  /** Takes snow off within a round spot. */
  const brush = (x: number, y: number, radius: number, vx: number, force: number) => {
    const cols = rate.length / K; for (let r = 0; r < K; r++) for (let c = Math.max(0, Math.floor(x - radius)); c < Math.min(cols, x + radius); c++) { const i = c + r * cols, ly = ledge[i * 2]!, h = ledge[i * 2 + 1]!; if (ly < 0 || h < 0.6) continue; const far = Math.hypot(c - x, clamp(y, ly - h, ly) - y) / radius; if (far > 1) continue; const off = h * force * (1 - far * far); ledge[i * 2 + 1] = h - off; if (Math.random() < off * 0.11) drop(c, ly - Math.random() * h, vx * (0.3 + Math.random() * 0.5) + (Math.random() - 0.5) * 60, -Math.random() * 70, 2 + Math.random() * Math.min(9, 2 + off * 0.8)); }
  };
  const size = () => {
    W = Math.max(1, root.clientWidth); H = Math.max(1, root.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height);
    const a = ready ? img.naturalWidth / img.naturalHeight : 4 / 3, w = Math.max(W, H * a) * 1.02, h = w / a, [fx, fy] = photo.focus; view[0] = clamp(W / 2 - fx * w, W - w, 0); view[1] = clamp(H * 0.36 - fy * h, H - h, 0); view[2] = w; view[3] = h; carve(); run();
  };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; upload(); if (!ready) { if (!img.dataset.failed) run(); return; }
    if (!calm) {
      time += dt; const sy = scrollY - y0; y0 = scrollY; if (Math.abs(sy) > 26) { slip = Math.min(slip, 0.15); } if (hand.on) { const vx = (hand.x - hand.px) / Math.max(dt, 0.008), far = Math.hypot(hand.x - hand.px, hand.y - hand.py); if (far > 1) { const n = Math.min(8, Math.ceil(far / 20)); for (let s = 1; s <= n; s++) brush(hand.px + ((hand.x - hand.px) * s) / n, hand.py + ((hand.y - hand.py) * s) / n, Math.max(26, unit * 0.16), clamp(vx, -900, 900), 0.5); } blow += clamp(vx * 0.00006, -0.05, 0.05); hand.px = hand.x; hand.py = hand.y; } blow *= Math.exp(-dt * 1.6); wind += (Math.sin(time * 0.13) * 0.25 + 0.2 + blow * 9) * dt;
      grow(dt); slip -= dt; if (slip < 0) { slip = 2.6 + Math.random() * 3.6; const cols = rate.length / K; for (let t = 0; t < 40; t++) { const i = Math.floor(Math.random() * cols); if (ledge[i * 2]! >= 0 && ledge[i * 2 + 1]! > unit * 0.07) { brush(i, ledge[i * 2]!, unit * (0.12 + Math.random() * 0.14), 0, 0.92); break; } } } // now and then some slides off by itself
      for (let i = 0; i < CRUMBS; i++) { const o = i * 4, m = i * 3; if (dust[o + 3]! <= 0) continue; move[m + 1] = move[m + 1]! + 900 * dt; move[m] = move[m]! * (1 - dt * 1.6); dust[o] = dust[o]! + move[m]! * dt; dust[o + 1] = dust[o + 1]! + move[m + 1]! * dt; if (dust[o + 1]! > foot + unit * 0.02 + (i % 13) * 2) dust[o + 3] = dust[o + 3]! - dt * 5; }
    }
    gl.useProgram(main); gl.bindVertexArray(empty); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tex[2]!); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, rate.length / K, K, 0, gl.RG, gl.FLOAT, ledge); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.uniform4f(u('uView'), ...view); gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time); gl.uniform1f(u('uSnow'), snow); gl.uniform1f(u('uWind'), wind); gl.uniform1f(u('uFoot'), foot); gl.uniform1f(u('uUnit'), unit); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!calm) { gl.useProgram(crumb); gl.bindVertexArray(points); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dust); gl.uniform2f(cSize, W, H); gl.uniform1f(cDpr, dpr); gl.enable(gl.BLEND); gl.drawArrays(gl.POINTS, 0, CRUMBS); gl.disable(gl.BLEND); run(); } if (root.dataset.begun === undefined) root.dataset.begun = '';
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) { before = t - 16; y0 = scrollY; } tick(t); }); }

  root.dataset.live = '';
  root.addEventListener('pointermove', (e) => { const b = root.getBoundingClientRect(); hand.x = e.clientX - b.left; hand.y = e.clientY - b.top; if (!hand.on) { hand.px = hand.x; hand.py = hand.y; hand.on = true; } }, { signal, passive: true }); for (const q of ['pointerleave', 'pointercancel'] as const) root.addEventListener(q, () => { hand.on = false; }, { signal });
  document.fonts.addEventListener('loadingdone', size, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); img.addEventListener('load', run, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const watch = new ResizeObserver(size); watch.observe(root); watch.observe(title); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); delete root.dataset.live; delete root.dataset.begun; };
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

export function SnowedIn({ title = 'Snowed in', text = 'No road, no signal, no visitors. Breakfast is at nine.', action = { label: 'See free weeks', href: '#weeks' }, photo = CABIN, letters = '#f0502a', snow = 1, className, style }: SnowedInProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), head = useRef<HTMLHeadingElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify(photo);
  useEffect(() => {
    if (!root.current || !host.current || !head.current) return;
    return createSnow(root.current, host.current, head.current, { photo, ink: letters, snow: clamp(snow, 0, 2), calm });
    // \`key\` stands for the photo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, letters, snow, title, calm]);

  return (
    <section ref={root} className={['si', className].filter(Boolean).join(' ')} style={{ '--_ink': letters, ...style } as CSSProperties}>
      <div ref={host} className="si-view"><img src={photo.src} srcSet={photo.srcSet} sizes="(max-aspect-ratio: 4/3) 134vh, 100vw" alt={photo.alt} crossOrigin="anonymous" decoding="async" fetchPriority="high" style={{ objectPosition: \`\${photo.focus[0] * 100}% \${photo.focus[1] * 100}%\` }} onError={again} /></div>
      <div className="si-bar">{text && <p>{text}</p>}{action && <a href={action.href}>{action.label}</a>}</div>
      <h1 ref={head}>{title}</h1>
    </section>
  );
}

export default SnowedIn;
`;export{e as default};