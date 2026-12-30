var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './FoggedGlass.css';

/* ---------------------------------- Props --------------------------------- */

export interface GlassPhoto {
  src: string;
  srcSet?: string;
  alt: string;
  /** The point that stays in view, from 0 to 1. */
  focus?: [x: number, y: number];
}

export interface FoggedGlassProps {
  /** One to five short sentences. A finger writes them one after another. */
  lines?: string[];
  /** Shown at the end, when the window is wiped clean. */
  text?: ReactNode;
  action?: { label: string; href: string };
  /** The view behind the window. Many small lights work best. */
  photo?: GlassPhoto;
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const url = (w: number) => \`https://images.unsplash.com/photo-1593930956511-139219dd9a90?w=\${w}&q=80&auto=format\`;
const STREET: GlassPhoto = { src: url(2000), srcSet: [1200, 2000, 2600].map((w) => \`\${url(w)} \${w}w\`).join(', '), alt: 'A street in Hong Kong at night, full of neon signs', focus: [0.5, 0.5] };
const LINES = ['The last train left', 'Nobody got up', 'So we made more soup'];

/* --------------------------------- Shaders -------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const WIPE = \`#version 300 es
precision highp float; uniform sampler2D uOld; uniform vec4 uSeg[20]; uniform float uRad[20], uFade; uniform vec2 uGrid, uSize; uniform int uCount; out vec4 o;
void main() { // what fingers and running drops took off
  float v = texelFetch(uOld, ivec2(gl_FragCoord.xy), 0).r - uFade; vec2 p = gl_FragCoord.xy / uGrid * uSize; p.y = uSize.y - p.y;
  for (int i = 0; i < uCount; i++) { vec2 a = uSeg[i].xy, d = uSeg[i].zw - a; float t = clamp(dot(p - a, d) / max(dot(d, d), 1e-4), 0., 1.), r = uRad[i]; v = max(v, smoothstep(r, r * .55, length(p - a - d * t))); } o = vec4(max(v, 0.)); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto, uText, uWipe; uniform vec4 uView; uniform vec2 uSize, uLook; uniform float uDpr, uTime, uWrite, uSleeve, uKeep, uUnit, uEnd; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float sleeve(vec2 px) { // three strokes, there and back
  float y = px.y / uSize.y + .035 * sin(px.x / uSize.x * 5. + 1.) - .05 * (px.x / uSize.x - .5), row = clamp(floor(y * 3.), 0., 2.), x = px.x / uSize.x; if (row == 1.) x = 1. - x; float f = y * 3. - row, bow = .1 * (f - .5) * (f - .5) * 4.; return smoothstep(0., .05, uSleeve * 3.5 - row - x - bow - .06 * noise(vec2(px.y * .12, row)));
}
float clean(vec2 px) {
  vec2 uv = px / uSize; vec2 t = texture(uText, uv).rg; float ink = t.r > .02 ? smoothstep(.25, .75, t.r) * smoothstep(0., .02, uWrite * 1.04 - t.g / t.r) : 0.; float s = sleeve(px); float back = noise(px * .013) * .6 + noise(px * .05) * .25; return max(max(ink, s) * smoothstep(back * .9, back * .9 + .16, uKeep + .001), texture(uWipe, vec2(uv.x, 1. - uv.y)).r);
}
vec3 view(vec2 px, float lod) { return textureLod(uPhoto, (px - uView.xy) / uView.zw, lod).rgb; }
vec3 soft(vec2 px, float r) { vec3 c = vec3(0); float w = 0.; for (int i = 0; i < 14; i++) { float a = float(i) * 2.39996, d = sqrt((float(i) + .5) / 14.); vec3 s = view(px + vec2(cos(a), sin(a)) * d * r, log2(r) - .9 + 1.); float k = 1. + 3. * dot(s, s); c += s * k; w += k; } return c / w; } // bright lights win, as in a lens
vec3 beads(vec2 px, float size, float keep) { vec2 q = px / size, c = floor(q); float r = hash(c + size); if (r > keep) return vec3(0); vec2 at = .5 + (vec2(hash(c + 2.3), hash(c + 5.9)) - .5) * .5, d = fract(q) - at; d.y *= .86; float s = .12 + .2 * hash(c + 9.1), l = length(d) / s; return l < 1. ? vec3(d / s, smoothstep(1., .82, l)) : vec3(0); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, at = px + uLook; float c = clean(px); vec2 e = vec2(1.6, 0.); vec2 g = vec2(clean(px + e.xy) - clean(px - e.xy), clean(px + e.yx) - clean(px - e.yx));
  float twinkle = .94 + .12 * noise(vec2(px.x * .004 + uTime * .25, px.y * .004 - uTime * .17)); float big = uUnit * .055; vec3 fog = soft(at, big) * twinkle; float grain = noise(px * .9) * .5 + hash(floor(px * 1.3)) * .5, cloud = noise(px * .006 + 3.) * .6 + noise(px * .02) * .4;
  fog = fog * .9 + vec3(.215, .23, .255) + (grain - .5) * .055 + (cloud - .5) * .05; vec3 dew = beads(px, 7., .5); fog += dew.z * (dot(dew.xy, vec2(-.5, -.8)) * .09); // the fog itself
  vec3 clear = view(at + g * 9., .0) * 1.06; float left = noise(px * vec2(.012, .16)); vec3 smear = soft(at, big * .3); clear = mix(clear, smear + .03, smoothstep(.62, .9, left) * .4 * (1. - uEnd * .75));
  for (int i = 0; i < 2; i++) { float size = i == 0 ? 15. : 34.; vec3 b = beads(px + float(i) * 11., size, (i == 0 ? .16 : .13) * (1. - .55 * uEnd)); if (b.z > 0.) { vec3 lens = view(at - b.xy * size * 3.4, 2.) * (1.1 - .55 * b.y) + smoothstep(.35, .0, length(b.xy - vec2(-.35, -.42))) * .5; clear = mix(clear, lens, b.z); } }
  clear *= mix(.6, 1., sleeve(px)); vec3 col = mix(fog, clear, c); // narrow tracks look darker than the lit fog
  float edge = length(g); col += edge * .11 * (g.y < 0. ? 1.4 : -.9) * (1. - c * .5); // water gathers along the edge
  float foot = smoothstep(.62, 1., px.y / uSize.y); col *= 1. - .72 * foot * uEnd; vec2 q = px / uSize - .5; col *= 1. - .55 * dot(q, q); o = vec4(col + (hash(gl_FragCoord.xy) - .5) * .014, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (v: number) => v * v * (3 - 2 * v);
interface Drop { x: number; y: number; v: number; r: number; rest: number; far: number; }

function createGlass(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { lines: string[]; photo: GlassPhoto; length: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const build = (code: string) => { const p = gl.createProgram(); for (const [type, c] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, code]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, c); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p) || 'The window could not be drawn'); return null; } const at = new Map<string, WebGLUniformLocation | null>(); return { p, u: (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(p, n)); return at.get(n) ?? null; } }; };
  const main = build(FRAGMENT), wipe = build(WIPE); if (!main || !wipe) return () => {};
  gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); gl.useProgram(main.p); gl.uniform1i(main.u('uPhoto'), 0); gl.uniform1i(main.u('uText'), 1); gl.uniform1i(main.u('uWipe'), 2); gl.useProgram(wipe.p); gl.uniform1i(wipe.u('uOld'), 2);
  const { photo, calm } = options, lines = calm ? [options.lines.join('. ')] : options.lines, n = lines.length, stop = new AbortController(), { signal } = stop, img = host.querySelector('img')!, hint = stage.querySelector<HTMLElement>('.fg-write')!, pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, words = lines.map(() => gl.createTexture()), feet: [number, number, number][][] = lines.map(() => []), film = [0, 1].map(() => ({ t: gl.createTexture(), f: gl.createFramebuffer() }));
  let W = 1, H = 1, dpr = 1, gw = 1, gh = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, ready = false, unit = 100, at = 0, last = 0, turn = 0, fade = 0, rain = 1.5; const hand = { x: 0, y: 0, px: 0, py: 0, on: false, far: 0 }, look = { x: 0, y: 0, tx: 0, ty: 0 }, drops: Drop[] = [], view = [0, 0, 1, 1] as [number, number, number, number], seg = new Float32Array(80), rad = new Float32Array(20);
  const edges = (kind: number) => { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, kind); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); };

  const upload = () => { if (ready || !img.complete || !img.naturalWidth || img.dataset.failed) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { img.dataset.failed = ''; return; } gl.generateMipmap(gl.TEXTURE_2D); edges(gl.LINEAR_MIPMAP_LINEAR); ready = true; size(); };
  /** Writes each sentence into a picture: red is the finger's track, green is when it gets there. */
  const write = () => {
    const css = getComputedStyle(hint), k = Math.min(1, 1500 / Math.max(W, H)) * Math.min(dpr, 1.5), c = pen; c.canvas.width = Math.round(W * k); c.canvas.height = Math.round(H * k); const set = (px: number) => { c.font = \`\${css.fontWeight} \${px}px \${css.fontFamily}\`; };
    lines.forEach((line, i) => {
      set(100); const all = line.split(/\\s+/); let best: { rows: string[]; px: number } = { rows: [line], px: 0 };
      for (let r = 1; r <= Math.min(all.length, 8); r++) { const goal = c.measureText(line).width / r, rows: string[] = []; let row = ''; for (const w of all) { const next = row ? \`\${row} \${w}\` : w; if (row && rows.length < r - 1 && c.measureText(next).width > goal * 1.12) { rows.push(row); row = w; } else row = next; } rows.push(row); const px = Math.min((W * 0.84) / Math.max(...rows.map((q) => c.measureText(q).width)) * 100, (H * (calm ? 0.56 : 0.74)) / (rows.length * 0.74), H * 0.5); if (px > best.px * 1.04) best = { rows, px }; }
      const { rows, px } = best, step = px * 0.74, top = H * (calm ? 0.42 : 0.5) - (step * (rows.length - 1)) / 2 + px * 0.2; c.setTransform(k, 0, 0, k, 0, 0); c.fillStyle = '#000'; c.fillRect(0, 0, W, H); set(px); c.textBaseline = 'alphabetic'; c.lineWidth = px * 0.045; c.lineJoin = c.lineCap = 'round'; const widths = rows.map((q) => c.measureText(q).width), sum = widths.reduce((a, b) => a + b, 0); let done = 0; feet[i] = [];
      rows.forEach((row, r) => { const w = widths[r]!, x = (W - w) / 2 + (r % 2 ? px * 0.08 : -px * 0.04), y = top + r * step, g = c.createLinearGradient(x, 0, x + w, 0), a = done / sum, b = (done + w) / sum; done += w; g.addColorStop(0, \`rgb(255 \${Math.round(a * 250)} 0)\`); g.addColorStop(1, \`rgb(255 \${Math.round(b * 250)} 0)\`); c.save(); c.translate(W / 2, y); c.rotate(-0.022); c.translate(-W / 2, -y); c.fillStyle = c.strokeStyle = g; c.globalCompositeOperation = 'lighten'; c.fillText(row, x, y); c.strokeText(row, x, y); c.restore(); });
      c.setTransform(1, 0, 0, 1, 0, 0); if (i === 0 || !calm) { const d = c.getImageData(0, 0, c.canvas.width, c.canvas.height), cw = c.canvas.width, ch = c.canvas.height; for (let t = 0; t < 400 && feet[i]!.length < 9; t++) { const x = Math.floor((0.08 + 0.84 * ((t * 0.618034 + i * 0.3) % 1)) * cw); for (let y = ch - 2; y > ch * 0.2; y--) { const o = (y * cw + x) * 4; if (d.data[o]! > 200) { if (feet[i]!.every((f) => Math.abs(f[0] - x / k) > px * 0.35)) feet[i]!.push([x / k, y / k, d.data[o + 1]! / 255]); break; } } } }
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, words[i]!); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c.canvas); edges(gl.LINEAR);
    });
  };
  const size = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); unit = Math.min(W * 1.2, H); const a = ready ? img.naturalWidth / img.naturalHeight : 1.5, w = Math.max(W, H * a) * 1.06, h = w / a, [fx, fy] = photo.focus ?? [0.5, 0.5]; view[0] = clamp(W / 2 - fx * w, W - w * 0.985, -w * 0.015); view[1] = clamp(H / 2 - fy * h, H - h * 0.985, -h * 0.015); view[2] = w; view[3] = h;
    gw = Math.ceil(W / 2); gh = Math.ceil(H / 2); gl.activeTexture(gl.TEXTURE2); for (const s of film) { gl.bindTexture(gl.TEXTURE_2D, s.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gw, gh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); edges(gl.LINEAR); gl.bindFramebuffer(gl.FRAMEBUFFER, s.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, s.t, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); } drops.length = 0;
    if (!calm) root.style.height = \`\${Math.round(H * (1 + n * 1.05 * options.length))}px\`; write(); run();
  };
  const spill = (x: number, y: number, r: number) => { if (drops.length < 15) drops.push({ x, y, v: 0, r, rest: Math.random() * 0.5, far: y + H * (0.12 + Math.random() * 0.5) }); };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; upload(); if (!ready) { if (!img.dataset.failed) run(); return; } if (!calm) time += dt;
    const r = root.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - H)) * n * 0.985 + 0.02; at += (p - at) * (1 - Math.exp(-dt * 8)); const i = calm ? 0 : clamp(Math.floor(at), 0, n - 1), f = calm ? 0 : at - i, end = i === n - 1, sleeve = calm ? 0 : clamp((f - 0.64) / 0.25), keep = end ? 1 : 1 - clamp((f - 0.9) / 0.1), wr = calm ? 1 : ease(clamp(f / 0.46)) * 0.6 + clamp(f / 0.46) * 0.4, over = calm ? 0.8 : end ? ease(clamp((f - 0.82) / 0.1)) : 0;
    let m = 0; const add = (ax: number, ay: number, bx: number, by: number, q: number) => { if (m < 20) { seg.set([ax, ay, bx, by], m * 4); rad[m++] = q; } };
    if (!calm) {
      if (i + wr > last) for (const [x, y, t] of feet[i]!) if (Math.max(0, last - i) <= t && wr > t && last < i + 1 && Math.random() < 0.75) spill(x, y, unit * 0.006); last = i + wr;
      if (hand.on) { const far = Math.hypot(hand.x - hand.px, hand.y - hand.py); if (far > 0.5) { add(hand.px, hand.py, hand.x, hand.y, unit * 0.045); hand.far += far; if (hand.far > unit * 0.3) { hand.far = 0; spill(hand.x, hand.y + unit * 0.03, unit * 0.006); } hand.px = hand.x; hand.py = hand.y; } }
      rain -= dt; if (rain < 0) { rain = 1.4 + Math.random() * 2.4; spill(Math.random() * W, Math.random() * H * 0.5, unit * 0.005); } // one starts by itself
      for (let k = drops.length - 1; k >= 0; k--) { const d = drops[k]!; if (d.rest > 0) { d.rest -= dt; continue; } d.v += (unit * (0.12 + 0.3 * Math.abs(Math.sin(d.y * 0.02 + d.x))) - d.v) * Math.min(1, dt * 5); const y = d.y + d.v * dt, x = d.x + Math.sin(y * 0.045 + d.x) * 0.25; add(d.x, d.y, x, y, d.r); d.x = x; d.y = y; if (Math.random() < dt * 0.7) d.rest = Math.random() * 0.8; if (y > d.far || y > H + 10) drops.splice(k, 1); }
      look.x += (look.tx - look.x) * (1 - Math.exp(-dt * 3)); look.y += (look.ty - look.y) * (1 - Math.exp(-dt * 3)); fade += dt * 11; const off = Math.floor(fade); fade -= off;
      gl.useProgram(wipe.p); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, film[turn]!.t); turn = 1 - turn; gl.bindFramebuffer(gl.FRAMEBUFFER, film[turn]!.f); gl.viewport(0, 0, gw, gh); gl.uniform1f(wipe.u('uFade'), off / 255); gl.uniform2f(wipe.u('uGrid'), gw, gh); gl.uniform2f(wipe.u('uSize'), W, H); gl.uniform1i(wipe.u('uCount'), m); gl.uniform4fv(wipe.u('uSeg'), seg); gl.uniform1fv(wipe.u('uRad'), rad); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); const u = main.u; gl.useProgram(main.p); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, words[i]!); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, film[turn]!.t);
    gl.uniform4f(u('uView'), ...view); gl.uniform2f(u('uSize'), W, H); gl.uniform2f(u('uLook'), look.x, look.y); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time); gl.uniform1f(u('uWrite'), wr); gl.uniform1f(u('uSleeve'), sleeve); gl.uniform1f(u('uKeep'), keep); gl.uniform1f(u('uUnit'), unit); gl.uniform1f(u('uEnd'), over); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (root.dataset.begun === undefined) root.dataset.begun = ''; const open = String(over > 0.5); if (root.dataset.open !== open) root.dataset.open = open; if (!calm) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : '';
  stage.addEventListener('pointermove', (e) => { const b = stage.getBoundingClientRect(); hand.x = e.clientX - b.left; hand.y = e.clientY - b.top; if (!hand.on) { hand.px = hand.x; hand.py = hand.y; hand.on = true; } if (e.pointerType === 'mouse') { look.tx = (hand.x / W - 0.5) * -W * 0.012; look.ty = (hand.y / H - 0.5) * -H * 0.012; } }, { signal, passive: true }); for (const q of ['pointerleave', 'pointercancel', 'pointerup'] as const) stage.addEventListener(q, () => { hand.on = false; }, { signal });
  document.fonts.addEventListener('loadingdone', size, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); img.addEventListener('load', run, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { img.loading = 'eager'; soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); delete root.dataset.live; delete root.dataset.begun; delete root.dataset.open; };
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

export function FoggedGlass({ lines = LINES, text = 'Noodles until four in the morning.', action = { label: 'Find the door', href: '#door' }, photo = STREET, length = 1, className, style }: FoggedGlassProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([lines, photo]);
  useEffect(() => {
    if (!lines.length || !root.current || !stage.current || !host.current) return;
    return createGlass(root.current, stage.current, host.current, { lines, photo, length: clamp(length, 0.5, 4), calm });
    // \`key\` stands for the sentences and the photo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);

  return (
    <section ref={root} className={['fg', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="fg-stage">
        <div ref={host} className="fg-view"><img src={photo.src} srcSet={photo.srcSet} sizes="(max-aspect-ratio: 3/2) 155vh, 104vw" alt={photo.alt} crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
        <h2 className="fg-write">{lines.map((l) => <span key={l}>{l}. </span>)}</h2>
        <div className="fg-end">{text && <p>{text}</p>}{action && <a href={action.href}>{action.label}</a>}</div>
      </div>
    </section>
  );
}

export default FoggedGlass;
`;export{e as default};