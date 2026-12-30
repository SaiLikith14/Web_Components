var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './StickyNotes.css';

/* ---------------------------------- Props --------------------------------- */

export interface NotesPhoto {
  src: string;
  srcSet?: string;
  alt: string;
  /** CSS object-position, the part that stays in view. */
  position?: string;
}

export interface StickyNotesProps {
  /** Written across all the notes with a thick marker. */
  before?: string;
  /** Waits behind the notes. */
  after?: string;
  text?: ReactNode;
  /** What stands on the small notes, up to fifteen. */
  notes?: string[];
  /** The one note that stays. */
  last?: string;
  photo?: NotesPhoto;
  /** Colours of the notes, up to six. */
  colors?: string[];
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const url = (w: number) => \`https://images.unsplash.com/photo-1634664125468-6583a2cda747?w=\${w}&q=80&auto=format\`;
const HILLS: NotesPhoto = { src: url(1800), srcSet: [1200, 1800, 2600].map((w) => \`\${url(w)} \${w}w\`).join(', '), alt: 'Green hills under a blue sky with a few clouds', position: '50% 100%' };
const NOTES = ['Reply to Sam', 'Slides!!', 'Pay the internet', 'Dentist?', 'Password: ask Jo', 'Fix the printer', 'Call back 4 pm', 'Milk', 'Update the update', 'Invoice no. 212', 'Meeting about meetings', 'Read later', 'Tax thing', 'Who is Greg?', 'Print the PDF'];
const COLORS = ['#ffe04a', '#ff93b4', '#8ed4ff', '#bdee6c', '#ffb14d'];

/* ---------------------------------- Shader --------------------------------- */

const ROWS = 14;
const VERTEX = \`#version 300 es
precision highp float;
layout(location = 0) in vec4 aPlace; layout(location = 1) in vec4 aLook; // x, y, turn, moment | cell, colour, marker, order
uniform vec2 uSize; uniform vec3 uHand; uniform float uNote, uPos, uTime, uBegin; out vec2 vUv, vRest; out vec3 vN; flat out vec4 vLook; flat out float vShadow; out float vHigh;
float hash(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }
void main() {
  bool shadow = (gl_InstanceID & 1) == 0; int row = gl_VertexID >> 1; vec2 q = vec2(gl_VertexID & 1, float(row) / \${ROWS}.); if (shadow) q = (q - .5) * 1.3 + .5; vUv = q; vLook = aLook; vShadow = shadow ? 1. : 0.;
  float id = aLook.w * 97. + 3., r1 = hash(id), r2 = hash(id + 1.7), r3 = hash(id + 4.1), S = uNote, far = max(uSize.x, uSize.y * .8);
  float land = clamp((uBegin - aLook.w * 1.25) / .32, 0., 1.), drop = 1. - land * land * (3. - 2. * land), peel = clamp((uPos - aPlace.w + .08) / .08, 0., 1.), f = max(0., (uPos - aPlace.w) / .2); peel *= peel;
  float gust = .5 + .5 * sin(uTime * 1.1 - aPlace.x / uSize.x * 5. + r1 * 1.3) * sin(uTime * .37 + aPlace.y / uSize.y * 2.); float near = uHand.z * exp(-dot(aPlace.xy - uHand.xy, aPlace.xy - uHand.xy) / (S * S * 1.4));
  float k = .16 + .34 * r2 + gust * gust * .3 + near * 1.5 + peel * (1.9 + .35 * sin(uTime * 13. + r1 * 40.)) + drop * 1.2; k *= mix(1., .55, min(f, 1.)); if (f > 0.) k += .5 * sin(uTime * 7. + r2 * 30.);
  float glue = .16 * (1. - min(1., f * 6.)), v = max(0., q.y - glue), a = v * k; k = abs(k) < .01 ? .01 : k; a = v * k; vec3 p = vec3(q.x - .5, min(q.y, glue) + sin(a) / k - .5, (1. - cos(a)) / k); vec3 n = vec3(0., -sin(a), cos(a));
  float ry = f * (r1 - .3) * 2.4 + min(f, 1.) * .35 * sin(uTime * 3. + r2 * 20.), rx = -f * (.4 + r2), rz = aPlace.z + f * (r3 - .5) * 5.; mat3 Y = mat3(cos(ry), 0., -sin(ry), 0., 1., 0., sin(ry), 0., cos(ry)), X = mat3(1., 0., 0., 0., cos(rx), sin(rx), 0., -sin(rx), cos(rx)), Z = mat3(cos(rz), sin(rz), 0., -sin(rz), cos(rz), 0., 0., 0., 1.); mat3 R = Z * X * Y; p = R * p * S; n = R * n;
  vec3 at = vec3(aPlace.xy, 0.); at.x += far * (f * f * 1.15 + f * .18); at.y += -uSize.y * (.42 + .5 * r3) * f * f + S * .25 * sin(f * 9. + r1 * 6.) * min(f * 3., 1.); at.z += S * (f * 2.2 + f * f * (1. + 3. * r2)) + drop * S * 3.5; p += at;
  vHigh = max(0., p.z) / S; vRest = aPlace.xy + (mat2(cos(aPlace.z), sin(aPlace.z), -sin(aPlace.z), cos(aPlace.z)) * (q - .5)) * S; vN = n; float D = uSize.y * 1.7;
  if (shadow) { p.xy += vec2(.34, .62) * p.z + vec2(.012, .03) * S; p.z = 0.; } float w = max(.12, 1. - p.z / D); vec2 c = uSize * .5, s = c + (p.xy - c) / w; if (land <= 0. || f > 1.6) s = vec2(-9999.); gl_Position = vec4(s.x / uSize.x * 2. - 1., 1. - s.y / uSize.y * 2., 0., 1.);
}\`;
const FRAGMENT = \`#version 300 es
precision highp float;
in vec2 vUv, vRest; in vec3 vN; flat in vec4 vLook; flat in float vShadow; in float vHigh; uniform sampler2D uText, uMarker; uniform vec2 uSize; uniform vec3 uColors[6]; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
void main() {
  if (vShadow > .5) { vec2 b = abs(vUv - .5) - .5; float d = max(b.x, b.y), soft = .025 + min(.125, vHigh * .16); o = vec4(0., 0., 0., smoothstep(soft, -soft, d) * .36 / (1. + vHigh * 1.6)); return; }
  vec2 e = min(vUv, 1. - vUv), w = fwidth(vUv); float edge = smoothstep(0., 1., min(e.x / max(w.x, 1e-4), e.y / max(w.y, 1e-4))); vec3 paper = uColors[int(vLook.y)], n = normalize(vN); float back = step(n.z, 0.); if (back > .5) n = -n;
  paper *= .975 + .05 * noise(vUv * 160. + vLook.w * 900.); float lit = .5 + .56 * max(0., dot(n, normalize(vec3(-.35, -.62, .8)))); vec3 c = paper * lit; c = mix(c, c * paper * 1.12, .35 * smoothstep(.95, .4, n.z)); c *= 1. - .07 * smoothstep(.2, .13, vUv.y);
  if (back < .5) { vec2 cell = vec2(mod(vLook.x, 4.), floor(vLook.x / 4.)); float ink = texture(uText, (cell + vUv) / 4.).r, own = vLook.z > .5 ? 0. : ink; float m = vLook.z > .5 ? texture(uMarker, vRest / uSize).r : 0.; c = mix(c, vec3(.13, .16, .3) * (.5 + .5 * lit), own * .86); c = mix(c, vec3(.07, .07, .1) + .1 * noise(vRest * vec2(.02, .3)), m * .95); } else c *= .93;
  o = vec4(c * edge, edge);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const chance = (i: number) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

function createNotes(root: HTMLElement, stage: HTMLElement, host: HTMLElement, marker: HTMLElement, options: { before: string; notes: string[]; last: string; colors: string[]; length: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The notes could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const u = new Map(['uSize', 'uHand', 'uNote', 'uPos', 'uTime', 'uBegin', 'uText', 'uMarker', 'uColors'].map((n) => [n, gl.getUniformLocation(program, n)])), at = (n: string) => u.get(n) ?? null;
  gl.uniform1i(at('uText'), 0); gl.uniform1i(at('uMarker'), 1); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const { calm } = options, stop = new AbortController(), { signal } = stop, pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, buffer = gl.createBuffer(), words = gl.createTexture(), title = gl.createTexture(), colors = options.colors.slice(0, 6), dyes = new Float32Array(18);
  colors.forEach((c, i) => { pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; dyes.set([d[0]! / 255, d[1]! / 255, d[2]! / 255], i * 3); }); gl.uniform3fv(at('uColors'), dyes);
  let W = 1, H = 1, dpr = 1, S = 180, count = 0, frame = 0, before = 0, time = 0, begin = calm ? 9 : 0, pos = 0, visible = false, dead = false; const hand = { x: -999, y: -999, tx: -999, ty: -999, f: 0, on: false };

  const upload = (texture: WebGLTexture, unit: number, mip: boolean) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, texture); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, pen.canvas); if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); };
  const lines = (text: string, many: number) => { const w = text.split(/\\s+/), out: string[] = ['']; const goal = Math.max(text.length / many, ...w.map((q) => q.length)); for (const q of w) { const l = out[out.length - 1]!; if (l && l.length + q.length > goal + 1.5) out.push(q); else out[out.length - 1] = l ? \`\${l} \${q}\` : q; } return out; };
  const face = (px: number) => { const css = getComputedStyle(marker); return \`\${css.fontWeight} \${px}px \${css.fontFamily}\`; };
  /** Writes the small notes once, sixteen on one sheet. */
  const write = () => {
    const c = 384, g = pen; g.canvas.width = g.canvas.height = c * 4; g.fillStyle = '#000'; g.fillRect(0, 0, c * 4, c * 4); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < 16; i++) { const text = i === 15 ? options.last : options.notes[i % Math.max(1, options.notes.length)] ?? ''; if (!text) continue; const rows = lines(text, text.length > 12 ? 3 : text.length > 6 ? 2 : 1); g.font = face(100); const wide = Math.max(...rows.map((q) => g.measureText(q).width), 1), px = Math.min((c * 0.8 * 100) / wide, (c * 0.68) / rows.length / 1.02, c * 0.3); g.font = face(px); g.save(); g.translate(((i % 4) + 0.5) * c, (Math.floor(i / 4) + 0.55) * c); g.rotate((chance(i + 5) - 0.5) * 0.12); rows.forEach((q, k) => g.fillText(q, 0, (k - (rows.length - 1) / 2) * px * 1.02)); g.restore(); }
    upload(words, 0, true);
  };
  const size = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); S = clamp(W * 0.132, 108, 250); if (!calm) root.style.height = \`\${Math.round(H * (1 + 2.6 * options.length))}px\`;
    const k = Math.min(dpr, 2048 / Math.max(W, H)), g = pen, tall = W / H < 0.95, rows = lines(options.before, tall ? 3 : 2); g.canvas.width = Math.round(W * k); g.canvas.height = Math.round(H * k); g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = face(100); const wide = Math.max(...rows.map((q) => g.measureText(q).width), 1), px = Math.min((W * 0.86 * 100) / wide, (H * 0.7) / rows.length), box = { w: (wide * px) / 200 + S * 0.42, h: (rows.length * px * 0.98) / 2 + S * 0.3 }; g.font = face(px); g.translate(W / 2, H / 2); g.rotate(-0.035); rows.forEach((q, i) => g.fillText(q, 0, (i - (rows.length - 1) / 2) * px * 0.98)); upload(title, 1, false);
    const step = S * 0.67, nx = Math.ceil(W / step) + 1, ny = Math.ceil(H / step) + 1, list: { v: number[]; t: number }[] = [];
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const i = y * 41 + x, px0 = (x + (y % 2 ? 0.35 : 0) + (chance(i) - 0.5) * 0.22) * step, py = (y + 0.05 + (chance(i + 900) - 0.5) * 0.22) * step, t = 0.08 + 0.74 * (clamp(px0 / W) * 0.5 + chance(i + 300) * 0.5), over = Math.abs(px0 - W / 2) < box.w && Math.abs(py - H / 2) < box.h; list.push({ v: [px0, py, (chance(i + 70) - 0.5) * 0.24, t, Math.floor(chance(i + 33) * 15), Math.floor(chance(i + 517) * colors.length), over ? 1 : 0], t }); }
    list.push({ v: [tall ? W * 0.72 : W * 0.8, tall ? H * 0.76 : H * 0.74, 0.07, 99, 15, 0, 0], t: 99 }); list.sort((a, b) => b.t - a.t); count = list.length; const data = new Float32Array(count * 8); list.forEach((q, i) => data.set([...q.v, i / count], i * 8)); // the first ones to go lie on top
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); for (const l of [0, 1]) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 32, l * 16); gl.vertexAttribDivisor(l, 2); } run();
  };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; const r = root.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - H)); if (!calm) { time += dt; if (r.top < H * 0.72) begin += dt; } const goal = calm ? 3 : p * 1.04; pos += (goal - pos) * (calm ? 1 : 1 - Math.exp(-dt * 8));
    hand.x += (hand.tx - hand.x) * (1 - Math.exp(-dt * 10)); hand.y += (hand.ty - hand.y) * (1 - Math.exp(-dt * 10)); hand.f += ((hand.on ? 1 : 0) - hand.f) * (1 - Math.exp(-dt * 5)); host.parentElement!.style.setProperty('--_go', pos.toFixed(4)); root.dataset.open = pos > 0.7 ? '' : 'no';
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(at('uSize'), W, H); gl.uniform3f(at('uHand'), hand.x, hand.y, calm ? 0 : hand.f); gl.uniform1f(at('uNote'), S); gl.uniform1f(at('uPos'), pos); gl.uniform1f(at('uTime'), time); gl.uniform1f(at('uBegin'), begin); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (ROWS + 1) * 2, count * 2); root.dataset.begun = ''; if (!calm) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : ''; stage.addEventListener('pointermove', (e) => { const b = stage.getBoundingClientRect(); hand.tx = e.clientX - b.left; hand.ty = e.clientY - b.top; if (!hand.on) { hand.x = hand.tx; hand.y = hand.ty; } hand.on = true; }, { signal, passive: true }); for (const q of ['pointerleave', 'pointercancel'] as const) stage.addEventListener(q, () => { hand.on = false; }, { signal });
  const again = () => { write(); size(); }; document.fonts.addEventListener('loadingdone', again, { signal }); document.fonts.load(face(40), options.before).then(() => { if (!dead) again(); }, () => {}); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root); const watch = new ResizeObserver(size); watch.observe(stage); again();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); for (const q of ['live', 'begun', 'open']) delete root.dataset[q]; };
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

export function StickyNotes({ before = 'So much to do', after = 'It can all wait', text = 'The hills have no deadline. Go outside, the notes will be here on Monday.', notes = NOTES, last = 'Call mum', photo = HILLS, colors = COLORS, length = 1, className, style }: StickyNotesProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), marker = useRef<HTMLSpanElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([before, notes, last, colors]);
  useEffect(() => {
    if (!root.current || !stage.current || !host.current || !marker.current) return;
    return createNotes(root.current, stage.current, host.current, marker.current, { before, notes: notes.slice(0, 15), last, colors: colors.length ? colors : COLORS, length: clamp(length, 0.5, 4), calm });
    // \`key\` stands for the texts and the colours
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);

  return (
    <section ref={root} className={['sn', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="sn-stage">
        <img className="sn-photo" src={photo.src} srcSet={photo.srcSet} sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" alt={photo.alt} style={{ objectPosition: photo.position }} loading="lazy" decoding="async" onError={again} />
        <div className="sn-text"><h2><span ref={marker} className="sn-before">{before}. </span><span className="sn-after">{after}</span></h2>{text && <p>{text}</p>}</div>
        <div ref={host} className="sn-view" aria-hidden="true" />
      </div>
    </section>
  );
}

export default StickyNotes;
`;export{e as default};