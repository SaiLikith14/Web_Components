var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from 'react';
import './BrightLights.css';

export interface BrightLightsProps {
  /** Stands in the bulbs. Three to ten letters. */
  name?: string;
  text?: ReactNode;
  action?: { label: string; href: string };
  links?: { label: string; href: string }[];
  note?: ReactNode;
  /** Colour of the metal letters and of the wall, six hex digits each. */
  letters?: string;
  wall?: string;
  className?: string;
  style?: CSSProperties;
}

const LINKS = [{ label: 'Programme', href: '#programme' }, { label: 'Tickets', href: '#tickets' }, { label: 'Getting here', href: '#map' }, { label: 'Instagram', href: '#instagram' }];
const FACE = "400 200px 'Concert One'";

/* ---------------------------------- Drawing --------------------------------- */

const FLAT = \`#version 300 es
in vec2 at; out vec2 vAt; void main() { vAt = vec2(at.x, 1. - at.y); gl_Position = vec4(at * 2. - 1., 0., 1.); }\`;
// Corrugated steel, and letters like shallow metal trays. uShape holds the distance to the edge of the letters.
const SIGN = \`#version 300 es
precision highp float; in vec2 vAt; out vec4 o; uniform sampler2D uShape, uGlow; uniform vec2 uSize, uBoxAt, uBoxSize, uMoon; uniform vec3 uLetters, uWall; uniform float uReach, uRim, uTime;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float shape(vec2 p) { vec2 a = (p - uBoxAt) / uBoxSize; vec2 c = clamp(a, 0., 1.); return (texture(uShape, c).r - .5) * 2. * uReach - length((a - c) * uBoxSize); }
void main() {
  vec2 p = vAt * uSize; float d = shape(p), e = 1.2; vec2 g = vec2(shape(p + vec2(e, 0.)) - shape(p - vec2(e, 0.)), shape(p + vec2(0., e)) - shape(p - vec2(0., e))) / (2. * e); vec3 light = texture(uGlow, vec2(vAt.x, 1. - vAt.y)).rgb; vec2 px = 3. / uSize; vec2 from = vec2(dot(texture(uGlow, vec2(vAt.x, 1. - vAt.y) + vec2(px.x * 4., 0.)).rgb - texture(uGlow, vec2(vAt.x, 1. - vAt.y) - vec2(px.x * 4., 0.)).rgb, vec3(.33)), -dot(texture(uGlow, vec2(vAt.x, 1. - vAt.y) + vec2(0., px.y * 4.)).rgb - texture(uGlow, vec2(vAt.x, 1. - vAt.y) - vec2(0., px.y * 4.)).rgb, vec3(.33)));
  float wave = 46., ph = p.x / wave * 6.2832, rust = noise(p * vec2(.008, .005) + 3.) * .55 + noise(p * vec2(.06, .010) + 9.) * .45; vec3 n = normalize(vec3(-cos(ph) * .85, 0., 1.)); vec3 paint = uWall * (.78 + .3 * noise(p * vec2(.02, .004))); paint = mix(paint, vec3(.24, .10, .045) * (.5 + noise(p * .2)), smoothstep(.70, .84, rust * .72 + noise(p * vec2(.16, .03)) * .20 + noise(p * .4) * .14) * .8);
  float row = mod(p.y + 120., 330.), seam = smoothstep(5., 0., abs(row - 3.)); paint *= 1. - .55 * seam; vec2 bolt = vec2(mod(p.x + wave * .25, wave * 3.) - wave * 1.5, row - 26.); float b = length(bolt); if (b < 6.) { n = normalize(vec3(bolt / 6., sqrt(1. - min(b * b / 36., 1.)) + .2)); paint = mix(paint, vec3(.32), .3); } paint *= 1. - .5 * smoothstep(11., 5., length(bolt - vec2(1., 3.))) * step(6., b);
  vec3 moon = vec3(.30, .42, .62) * (.20 + .42 * max(dot(n, normalize(vec3(-.6 + uMoon.x * .3, -.5, .7))), 0.)); float grow = 1. + clamp(dot(n.xy, normalize(from + 1e-5)) * .75, -.7, .9); vec3 c = paint * (moon + light * 1.7 * grow); c += light * pow(max(n.z, 0.), 14.) * .05;
  // The letters throw a shadow on the wall
  float shade = shape(p - vec2(11., 17.)); c *= mix(1., .34, smoothstep(-15., 7., shade) * smoothstep(1., -1., d));
  float in_ = smoothstep(-.8, .8, d); if (in_ > 0.) {
    vec3 coat = vec3(.80, .66, .44) * (.86 + .16 * noise(p * .05)), t; float chip = smoothstep(.80, .86, noise(p * .11) * .7 + noise(p * .5) * .3 + .22 * smoothstep(uRim, 0., d)); coat = mix(coat, vec3(.20, .11, .07), chip);
    if (d < uRim) { float s = d / uRim; vec2 side = -g * (s < .5 ? 1. : -1.); vec3 m = normalize(vec3(side * 1.1 * abs(s - .5) * 2., .75)); t = coat * (vec3(.36, .46, .62) * (.12 + .55 * max(dot(m, normalize(vec3(-.6, -.75, .55))), 0.)) + light * (s > .5 ? 1.3 : .55)); t += vec3(.5, .62, .8) * pow(max(dot(m, normalize(vec3(-.45, -.6, .9))), 0.), 40.) * .16; }
    else { float deep = d - uRim; vec3 tray = uLetters * (.92 + .16 * noise(p * .07)); tray = mix(tray, uLetters * .35 + vec3(.03, .02, .01), smoothstep(.70, .86, noise(p * .06 + 30.) * .6 + noise(p * .35) * .4) * .6); float wall_ = exp(-deep / (uRim * .7)); t = tray * (vec3(.20, .27, .40) * (.16 + .28 * smoothstep(.0, 12., deep)) * (1. - .5 * wall_ * max(dot(g, vec2(.6, .8)), 0.) * 1.6) + light * (1.25 + wall_ * .7)); t += light * light * vec3(.10, .035, .01); }
    c = mix(c, t, in_);
  }
  c *= 1. - .30 * smoothstep(.35, .95, length((vAt - vec2(.5, .42)) * vec2(.95, 1.))); c = c / (1. + c * .42) * 1.28; c = pow(max(c, 0.), vec3(.4545)); o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 60.) - .5) * .018, 1.);
}\`;
const LAMP = \`#version 300 es
in vec2 at; in vec3 aBulb; in float aPower; uniform vec2 uSize; uniform float uScale; out vec2 vOff; out float vPower, vSeed; void main() { vOff = at * 2. - 1.; vPower = aPower; vSeed = aBulb.z; vec2 p = aBulb.xy + vOff * uScale; gl_Position = vec4(p.x / uSize.x * 2. - 1., 1. - p.y / uSize.y * 2., 0., 1.); }\`;
const SPREAD = \`#version 300 es
precision highp float; in vec2 vOff; in float vPower, vSeed; out vec4 o; void main() { float d = length(vOff); if (d > 1.) discard; float f = 1. - d; vec3 c = mix(vec3(1., .32, .06), vec3(1., .66, .32), min(vPower, 1.)); o = vec4(c * vPower * (f * f * f * .42 + pow(f, 9.) * 1.1), 1.); }\`;
const BULB = \`#version 300 es
precision highp float; in vec2 vOff; in float vPower, vSeed; out vec4 o; uniform vec2 uMoon;
void main() {
  vec2 p = vOff * 2.6; float d = length(p), w = min(vPower, 1.4); vec3 warm = mix(vec3(1., .22, .02), vec3(1., .56, .14), min(w, 1.)); vec3 halo = warm * w * (.62 * exp(-max(d - .8, 0.) * 2.4) * smoothstep(2.6, 1.6, d)); if (d > 1.) { float ring = smoothstep(1.26, 1.2, d); vec3 brass = vec3(.34, .23, .10) * (.35 + .5 * smoothstep(1., -1., p.y + p.x) + w * .9); float a = ring; o = vec4(brass * a * (1. - .4 * smoothstep(1.08, 1., d)) + halo, a); return; }
  float z = sqrt(1. - d * d); vec3 n = vec3(p, z); float rim = pow(1. - z, 2.2); vec3 glass = vec3(.055, .060, .068) + vec3(.35, .45, .62) * rim * .30; float ang = vSeed * 6.28; vec2 q = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * p; float wire = abs(q.y - sin(q.x * 17.) * .10) - .015, coil = smoothstep(.07, .0, wire) * smoothstep(.46, .40, abs(q.x)); float post = smoothstep(.05, .01, abs(abs(q.x) - .43)) * smoothstep(.0, -.05, q.y - .02) * smoothstep(-.5, -.4, q.y);
  vec3 c = glass; c = mix(c, vec3(.30, .28, .26) * (.4 + w), max(coil * (1. - min(w, 1.)), post * .6)); c += warm * w * (1.0 + .9 * pow(z, 1.5)) + warm * w * rim * .55; c += mix(warm, vec3(1., .92, .70), .8) * w * exp(-dot(q * vec2(1.3, 2.6), q * vec2(1.3, 2.6)) * 3.) * 3.2; c += vec3(1., .97, .9) * coil * w * 2.;
  vec2 s = p - vec2(-.36 + uMoon.x * .05, -.42 + uMoon.y * .04); c += vec3(.75, .85, 1.) * smoothstep(.24, .08, length(s * vec2(1., 1.5))) * .40 + vec3(.6, .7, .85) * smoothstep(.10, .02, abs(length(p - vec2(-.05, -.05)) - .82)) * smoothstep(.1, .7, dot(normalize(p), vec2(.6, .75))) * .14; c = c / (1. + c * .16); c = pow(c, vec3(.4545)); float edge = smoothstep(1., .95, d); o = vec4(mix(halo, c, edge), 1.);
}\`;

/* ------------------------------------ Sign ---------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rgb = (hex: string): [number, number, number] => { const n = parseInt(hex.replace('#', ''), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255].map((v) => v ** 2.2) as [number, number, number]; };

/** Distance to the nearest zero, squared, for every point of a grid. */
function distance(grid: Float32Array, w: number, h: number) {
  const n = Math.max(w, h), f = new Float32Array(n), v = new Int32Array(n), z = new Float32Array(n + 1);
  const pass = (offset: number, step: number, size: number) => { for (let q = 0; q < size; q++) f[q] = grid[offset + q * step]!; let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20; for (let q = 1; q < size; q++) { let s = 0; do { const r = v[k]!; s = (f[q]! + q * q - f[r]! - r * r) / (2 * q - 2 * r); } while (s <= z[k]! && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = 1e20; } k = 0; for (let q = 0; q < size; q++) { while (z[k + 1]! < q) k++; const r = v[k]!; grid[offset + q * step] = f[r]! + (q - r) ** 2; } };
  for (let x = 0; x < w; x++) pass(x, w, h); for (let y = 0; y < h; y++) pass(y * w, 1, w);
}

function sign(root: HTMLElement, stage: HTMLElement, look: { name: string; letters: string; wall: string }) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const build = (vertex: string, fragment: string, names: string[]) => {
    const p = gl.createProgram(); ['at', 'aBulb', 'aPower'].forEach((k, i) => gl.bindAttribLocation(p, i, k)); for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p) || 'The sign could not be drawn'); return null; } return { p, u: Object.fromEntries(names.map((k) => [k, gl.getUniformLocation(p, k)])) as Record<string, WebGLUniformLocation | null> };
  };
  const wall = build(FLAT, SIGN, ['uShape', 'uGlow', 'uSize', 'uBoxAt', 'uBoxSize', 'uMoon', 'uLetters', 'uWall', 'uReach', 'uRim', 'uTime']), spread = build(LAMP, SPREAD, ['uSize', 'uScale']), bulb = build(LAMP, BULB, ['uSize', 'uScale', 'uMoon']); if (!wall || !spread || !bulb) return null;
  const quad = gl.createBuffer(), spots = gl.createBuffer(), powers = gl.createBuffer(), shape = gl.createTexture(), glow = gl.createTexture(), room = gl.createFramebuffer(), all = gl.createVertexArray();
  gl.bindVertexArray(all); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); for (const [i, b, size] of [[1, spots, 3], [2, powers, 1]] as const) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(i, 1); }
  const half = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float');
  let W = 1, H = 1, gw = 1, gh = 1, frame = 0, before = 0, time = 0, born = false, start = 0, at = 0, visible = false, seen = false, dead = false, mx = -999, my = -999, lx = 0, ly = 0, box = [0, 0, 1, 1], reachPx = 1, rim = 6, size = 8, places: { x: number; y: number; k: number; seed: number }[] = [], power = new Float32Array(0), heat = new Float32Array(0), letters = 1, broken = -1;

  /** Cuts the letters, measures them, and puts one row of bulbs along the middle of every stroke. */
  const cut = () => {
    if (dead || W < 2) return; const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true })!; x.font = FACE; x.letterSpacing = '6px'; const m = x.measureText(look.name), tall = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, wide = m.width, edge = clamp(W * 0.045, 18, 70), scale = Math.min((W - edge * 2) / wide, (H * 0.44) / tall), pad = 0.16 * tall, k = Math.min(1, 900 / (wide + pad * 2)), w = Math.ceil((wide + pad * 2) * k), h = Math.ceil((tall + pad * 2) * k);
    c.width = w; c.height = h; x.setTransform(k, 0, 0, k, 0, 0); x.font = FACE; x.letterSpacing = '6px'; x.fillStyle = '#fff'; x.fillText(look.name, pad, pad + m.actualBoundingBoxAscent); const px = x.getImageData(0, 0, w, h).data, out = new Float32Array(w * h), in_ = new Float32Array(w * h); for (let i = 0; i < w * h; i++) { const a = px[i * 4 + 3]! / 255; in_[i] = a > 0.5 ? 1e12 : a > 0 ? (0.5 - a) ** 2 * 0 : 0; out[i] = a > 0.5 ? 0 : 1e12; } distance(in_, w, h); distance(out, w, h);
    const toPage = scale / k, far = 0.15 * tall * k, bytes = new Uint8Array(w * h), signed = new Float32Array(w * h); for (let i = 0; i < w * h; i++) { const d = Math.sqrt(in_[i]!) - Math.sqrt(out[i]!), a = px[i * 4 + 3]! / 255, fine = Math.abs(d) <= 1 ? a - 0.5 : d - Math.sign(d) * 0.5; signed[i] = fine; bytes[i] = Math.round(clamp(fine / far * 0.5 + 0.5) * 255); }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, shape); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, w, h, 0, gl.RED, gl.UNSIGNED_BYTE, bytes); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v);
    const bw = w * toPage, bh = h * toPage; box = [(W - bw) / 2, Math.max(H * (W < 760 ? 0.27 : 0.32) - bh / 2, edge * 0.6 - pad * scale * 0.4), bw, bh]; reachPx = far * toPage;
    // The middle of a stroke is where the distance has a ridge
    const ridge: [number, number, number][] = []; let deepest = 0; for (let y = 1; y < h - 1; y++) for (let i = 1; i < w - 1; i++) { const q = y * w + i, d = signed[q]!; if (d < 3) continue; deepest = Math.max(deepest, d); const lap = signed[q - 1]! + signed[q + 1]! + signed[q - w]! + signed[q + w]! - 4 * d; if (lap < -0.42) ridge.push([i, y, d]); }
    const mid = ridge.map((r) => r[2]).sort((a, b) => a - b)[Math.floor(ridge.length / 2)] ?? deepest, gap = mid * 1.62; rim = clamp(mid * toPage * 0.20, 2, 13); size = mid * toPage * 0.46; const taken: [number, number][] = []; places = [];
    const starts = [...look.name].map((_, i) => (pad + x.measureText(look.name.slice(0, i)).width) * k); letters = Math.max(1, look.name.length); ridge.filter((r) => r[2] > mid * 0.70).sort((a, b) => a[0] + a[1] * 0.3 - b[0] - b[1] * 0.3).forEach(([i, y]) => { if (taken.some(([a, b]) => (a - i) ** 2 + (b - y) ** 2 < gap * gap)) return; taken.push([i, y]); let letter = 0; starts.forEach((s, j) => { if (i >= s - 1) letter = j; }); places.push({ x: box[0]! + (i + 0.5) * toPage, y: box[1]! + (y + 0.5) * toPage, k: letter, seed: (Math.sin(places.length * 78.23) * 43758.5) % 1 }); });
    power = new Float32Array(places.length); heat = heat.length === places.length ? heat : new Float32Array(places.length); broken = Math.floor(places.length * 0.63); gl.bindBuffer(gl.ARRAY_BUFFER, spots); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(places.flatMap((p) => [p.x, p.y, Math.abs(p.seed)])), gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, powers); gl.bufferData(gl.ARRAY_BUFFER, power.byteLength, gl.DYNAMIC_DRAW);
  };

  const draw = (dt: number) => {
    const age = time - start, lit = at * (letters + 1.2), full = smoothOf((at - 0.86) / 0.12);
    places.forEach((p, i) => {
      const on = born ? clamp((lit - p.k) * 2.2 - Math.abs(p.seed) * 0.8) : 0; let want = on > 0.5 ? 0.92 : 0; if (on > 0.02 && on < 0.98) want *= Math.sin(time * 31 + p.seed * 40) > -0.1 ? 1 : 0.25; if (full > 0) { const run = (p.x / W * 3.2 - time * 0.85 + 10) % 1; want *= 1 - 0.42 * full * (run < 0.32 ? 1 : 0); }
      if (i === broken && on > 0.5) want *= Math.sin(time * 3.7) + Math.sin(time * 8.9) > 0.9 ? 0.12 : 1; const near = Math.exp(-((p.x - mx) ** 2 + (p.y - my) ** 2) / (size * size * 34)); want = Math.min(1.5, want + near * (0.95 - want * 0.35)); want *= 1 + 0.03 * Math.sin(time * 50 + i); if (age < 0) want = 0; heat[i]! += (want - heat[i]!) * (1 - Math.exp(-dt * (want > heat[i]! ? 13 : 5.5))); power[i] = heat[i]!;
    });
    gl.bindVertexArray(all); gl.bindBuffer(gl.ARRAY_BUFFER, powers); gl.bufferSubData(gl.ARRAY_BUFFER, 0, power); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.bindFramebuffer(gl.FRAMEBUFFER, room); gl.viewport(0, 0, gw, gh); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(spread.p); gl.uniform2f(spread.u.uSize!, W, H); gl.uniform1f(spread.u.uScale!, size * 15); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, places.length);
    gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(wall.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, shape); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, glow); gl.uniform1i(wall.u.uShape!, 0); gl.uniform1i(wall.u.uGlow!, 1); gl.uniform2f(wall.u.uSize!, W, H); gl.uniform2f(wall.u.uBoxAt!, box[0]!, box[1]!); gl.uniform2f(wall.u.uBoxSize!, box[2]!, box[3]!); gl.uniform2f(wall.u.uMoon!, lx, ly); gl.uniform3f(wall.u.uLetters!, ...rgb(look.letters)); gl.uniform3f(wall.u.uWall!, ...rgb(look.wall)); gl.uniform1f(wall.u.uReach!, reachPx); gl.uniform1f(wall.u.uRim!, rim); gl.uniform1f(wall.u.uTime!, time % 100); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(bulb.p); gl.uniform2f(bulb.u.uSize!, W, H); gl.uniform1f(bulb.u.uScale!, size * 2.6); gl.uniform2f(bulb.u.uMoon!, lx, ly); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, places.length); gl.disable(gl.BLEND);
  };
  const smoothOf = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };
  const reach = () => Math.max(1, root.offsetHeight - stage.clientHeight), goal = () => clamp((-root.getBoundingClientRect().top + stage.clientHeight * 0.35) / (reach() + stage.clientHeight * 0.35));
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; if (!born && seen) { born = true; start = time; root.dataset.begun = ''; }
    at += (goal() - at) * (1 - Math.exp(-dt * 5)); draw(dt); wake();
  };
  const wake = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; W = w; H = h; const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gw = Math.round(W / 4); gh = Math.round(H / 4); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, glow); if (half) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, gw, gh, 0, gl.RGBA, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gw, gh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v); gl.bindFramebuffer(gl.FRAMEBUFFER, room); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, glow, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); cut(); draw(0); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('bl-fail')), { signal }); root.dataset.live = ''; stage.prepend(canvas); measure(); const sizes = new ResizeObserver(measure); sizes.observe(stage); void document.fonts.load(FACE, look.name).catch(() => []).then(cut); document.fonts.addEventListener('loadingdone', cut, { signal });
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.3) seen = true; before = performance.now(); wake(); }, { threshold: [0, 0.31] }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); wake(); }, { signal });
  stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; lx = (mx / W - 0.5) * 2; ly = (my / H - 0.5) * 2; }, { signal }); stage.addEventListener('pointerleave', () => { mx = my = -999; }, { signal });
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); for (const k of ['live', 'begun']) delete root.dataset[k]; };
}

/* -------------------------------- Component -------------------------------- */

export function BrightLights({ name = 'Orpheum', text = 'The last show starts at ten. The bar stays open until everyone has told their story.', action = { label: 'Get tickets', href: '#tickets' }, links = LINKS, note = '14 Mill Street, open every night but Monday', letters = '#c8261c', wall = '#1f6f73', className, style }: BrightLightsProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), id = useId(), key = JSON.stringify({ name, letters, wall });

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current) end = sign(root.current, stage.current, JSON.parse(key) as { name: string; letters: string; wall: string }); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('bl-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('bl-fail', finish); finish(); };
  }, [key]);

  return (
    <footer ref={root} className={\`bl\${className ? \` \${className}\` : ''}\`} style={{ '--bl-letters': letters, '--bl-wall': wall, '--bl-count': Math.max(4, name.length), ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="bl-stage">
        <h2 id={\`\${id}t\`}>{name}</h2>
        <div className="bl-foot">
          <div><p>{text}</p>{action ? <a className="bl-action" href={action.href}>{action.label}</a> : null}</div>
          <nav aria-label="Footer"><ul>{links.map((l) => <li key={l.href + l.label}><a href={l.href}>{l.label}</a></li>)}</ul></nav>
          {note ? <small>{note}</small> : null}
        </div>
      </div>
    </footer>
  );
}

export default BrightLights;
`;export{e as default};