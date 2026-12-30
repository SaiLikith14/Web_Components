var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from 'react';
import './ShadowPlay.css';

/* ---------------------------------- Props --------------------------------- */

export interface ShadowAct {
  /** One short sentence. It lights up inside the shadow. */
  line: string;
  /** A photo of a dark figure on a bright, plain background. */
  src: string;
  alt: string;
  /** The part of the photo to use: left, top, width and height, from 0 to 1. The figure should stand on the lower edge. */
  crop?: [left: number, top: number, width: number, height: number];
  /** What counts as shadow: everything darker than this, from 0 to 1. */
  cut?: number;
  /** The point inside the body that you scroll into, as parts of the crop. */
  heart?: [x: number, y: number];
}

export interface ShadowPlayProps {
  title?: string;
  /** Two to five acts. */
  acts?: ShadowAct[];
  action?: { label: string; href: string };
  /** Colours of the two lamps. Together they should make a light tone. */
  lamps?: [string, string];
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=1100&q=82&auto=format\`;
const ACTS: ShadowAct[] = [
  { line: 'Nobody says a word for an hour.', src: photo('1581197326868-51cafbd1a169'), alt: 'The shadow of a woman in a long dress with her hands open', crop: [0.15, 0.35, 0.68, 0.572], cut: 0.32, heart: [0.55, 0.48] },
  { line: 'You will hear your neighbour breathe.', src: photo('1689926628475-ab96429ea6d3'), alt: 'The shadow of a dancer with one arm raised', crop: [0.1, 0.17, 0.8, 0.83], cut: 0.76, heart: [0.57, 0.72] },
  { line: 'Then someone in row four starts to cry.', src: photo('1575248667635-8202792796e9'), alt: 'The shadow of a dancer bending to one side', crop: [0.12, 0.06, 0.8, 0.94], cut: 0.5, heart: [0.42, 0.6] },
];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uFigure; uniform vec3 uOne, uTwo; uniform vec4 uBox; uniform vec2 uSize, uHeart, uLamp; uniform float uDpr, uTime, uGrow, uSplit, uSoft, uOn, uTall; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float body(vec2 px, float lod) { // the figure, breathing a little
  vec2 q = (px - uBox.xy) / uBox.zw; float up = 1. - clamp(q.y, 0., 1.); q.x += up * up * .035 * sin(uTime * .9) + up * .008 * sin(uTime * 2.1 + q.y * 7.); q.y += .006 * sin(uTime * 1.3) * up; if (q.x < 0. || q.x > 1. || q.y < 0.) return 0.; return textureLod(uFigure, vec2(q.x, min(q.y, .985)), lod).r;
}
float shadow(vec2 px, vec2 lamp, float soft, float turn) { // a lamp close to the figure throws a large, soft shadow
  float lod = clamp(log2(soft * 640. / uBox.z / uGrow) - .6, 0., 7.), s = 0.; for (int i = 0; i < 10; i++) { float a = float(i) * 2.39996 + turn, r = sqrt((float(i) + .5) / 10.) * soft; s += body(lamp + (px + vec2(cos(a), sin(a)) * r - lamp) / uGrow, lod); } return s / 10.;
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; float u = max(uSize.x, uSize.y); vec2 p = px / u;
  float a = sin(p.x * 21. + 2.2 * noise(vec2(p.x * 5., p.y * 1.4 + uTime * .06)) * 3. + p.y * 2.), b = sin(p.x * 47. + 5. * noise(vec2(p.x * 9., p.y * 2. - uTime * .05))), wave = sin(p.x * 6. - uTime * .7 + p.y * 3.); float fold = a * .55 + b * .22 + wave * .25; vec2 bent = px + vec2(fold * 3.2, wave * 2.);
  float weave = .5 + .25 * sin(px.x * 2.1) * sin(px.y * 2.1) + .5 * (noise(px * vec2(1.3, .25)) - .5) + .5 * (noise(px * vec2(.25, 1.3)) - .5);
  vec2 l1 = uHeart + vec2(-uSplit, 0.) + uLamp, l2 = uHeart + vec2(uSplit, uSplit * .12) + uLamp * .7; float s1 = shadow(bent, l1, uSoft, 0.), s2 = shadow(bent, l2, uSoft, 1.7);
  vec2 g1 = (px - vec2(uSize.x * .5 + (l1.x - uHeart.x) * 1.6, uSize.y * .5 + uLamp.y)) / u, g2 = (px - vec2(uSize.x * .5 + (l2.x - uHeart.x) * 1.6, uSize.y * .52 + uLamp.y)) / u; float f1 = (.965 + .05 * noise(vec2(uTime * 5., 1.))) * exp(-dot(g1, g1) * 2.5), f2 = (.965 + .05 * noise(vec2(uTime * 4., 7.))) * exp(-dot(g2, g2) * 2.5);
  vec3 light = uOne * f1 * (1. - s1) + uTwo * f2 * (1. - s2); vec3 c = light * (1. + fold * .1) * (.88 + .22 * weave) * uOn; c += vec3(.030, .017, .014) * (.7 + .5 * weave + fold * .25); float hem = smoothstep(2.5, 0., abs(px.y - uSize.y * .035 + fold * 1.5)); c *= 1. - .16 * hem;
  o = vec4(pow(c, vec3(.94)) + (hash(gl_FragCoord.xy) - .5) * .014, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (v: number) => v * v * (3 - 2 * v);
const FULL: [number, number, number, number] = [0, 0, 1, 1];

function createPlay(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { acts: ShadowAct[]; lamps: [string, string]; length: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The sheet could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const at = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(program, n)); return at.get(n) ?? null; };
  const { acts, calm } = options, n = acts.length, stop = new AbortController(), { signal } = stop, imgs = Array.from(host.querySelectorAll('img')), lines = Array.from(stage.querySelectorAll<HTMLElement>('.sp-lines > *')), pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, tex = acts.map(() => null as WebGLTexture | null), shape = acts.map(() => 0.8);
  const dye = (c: string) => { pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255] as const; }; gl.uniform3f(u('uOne'), ...dye(options.lamps[0])); gl.uniform3f(u('uTwo'), ...dye(options.lamps[1]));
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, pos = 0.34, on = calm ? 1 : 0; const hand = { x: 0, y: 0, tx: 0, ty: 0 };

  /** Turns a photo into a cut-out: white where the figure is. */
  const upload = () => {
    const i = imgs.findIndex((m, k) => !tex[k] && m.complete && m.naturalWidth && !m.dataset.failed); if (i < 0) return; const m = imgs[i]!, a = acts[i]!, [l, t, w, h] = a.crop ?? FULL, iw = m.naturalWidth, ih = m.naturalHeight, cw = 640, ch = Math.round((640 * h * ih) / (w * iw)), cut = (a.cut ?? 0.45) * 255; pen.canvas.width = cw; pen.canvas.height = ch; shape[i] = cw / ch;
    try { pen.drawImage(m, l * iw, t * ih, w * iw, h * ih, 0, 0, cw, ch); const d = pen.getImageData(0, 0, cw, ch), v = d.data; for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) { const o = (y * cw + x) * 4, lum = v[o]! * 0.3 + v[o + 1]! * 0.59 + v[o + 2]! * 0.11, edge = Math.min(x, cw - 1 - x, y); v[o] = clamp((cut + 14 - lum) / 28) * clamp((edge - 1) / 5) * 255; } gl.activeTexture(gl.TEXTURE0); const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, cw, ch, 0, gl.RED, gl.UNSIGNED_BYTE, Uint8Array.from({ length: cw * ch }, (_, k) => v[k * 4]!)); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); tex[i] = tx; } catch { m.dataset.failed = ''; }
  };
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.7e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); if (!calm) root.style.height = \`\${Math.round(H * (1 + n * 1.35 * options.length))}px\`; run(); };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; upload(); if (!tex[0]) { if (!imgs[0]!.dataset.failed) run(); return; } if (!calm) { time += dt; on += (1 - on) * (1 - Math.exp(-dt * 2.6)); }
    const r = root.getBoundingClientRect(), goal = calm ? 0.34 : 0.34 + clamp(-r.top / Math.max(1, r.height - H)) * (n - 0.36); pos += (goal - pos) * (1 - Math.exp(-dt * 8)); const i = clamp(Math.floor(pos), 0, n - 1), f = pos - i, tall = W / H < 0.95, grow = Math.exp((i ? 1 - ease(clamp(f / 0.28)) : 0) * 3.5 + ease(clamp((f - 0.46) / 0.27)) * 3.5), dark = grow > 14 && f > 0.4, near = Math.log(grow) / 3.5;
    lines.forEach((l, k) => { const v = String(!calm && k === i && dark && (i === n - 1 || f < 0.97)); if (l.dataset.on !== v) l.dataset.on = v; }); const first = String(i === 0 && grow < 1.5); if (root.dataset.first !== first) root.dataset.first = first;
    const a = shape[i]!, h = Math.min(H * (tall ? 0.66 : 0.86), (W * (tall ? 1.02 : 0.5)) / a), w = h * a, side = tall ? 0.5 : i === 0 ? 0.71 : i % 2 ? 0.4 : 0.56, heart = acts[i]!.heart ?? [0.5, 0.5], x = W * side - w / 2, y = H - h, hx = x + heart[0] * w, hy = y + heart[1] * h; hand.x += (hand.tx - hand.x) * (1 - Math.exp(-dt * 3)); hand.y += (hand.ty - hand.y) * (1 - Math.exp(-dt * 3)); const idle = calm ? 0 : 1;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[i] ?? tex[0]!); gl.uniform4f(u('uBox'), x, y, w, h); gl.uniform2f(u('uHeart'), hx, hy); gl.uniform2f(u('uLamp'), (hand.x * W * 0.2 + Math.sin(time * 0.5) * W * 0.015 * idle) * (1 - near), hand.y * H * 0.12 * (1 - near)); gl.uniform1f(u('uGrow'), grow * 1.14); gl.uniform1f(u('uSplit'), Math.min(W * 0.34, H * 0.42) * (1 + 0.12 * Math.sin(time * 0.37) * idle) * (1 - near)); gl.uniform1f(u('uSoft'), Math.min(W, H) * (0.006 + 0.09 * near)); gl.uniform1f(u('uOn'), on); gl.uniform1f(u('uTime'), time); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTall'), tall ? 1 : 0); gl.uniform2f(u('uSize'), W, H); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (root.dataset.begun === undefined) root.dataset.begun = ''; if (!calm) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : '';
  stage.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const b = stage.getBoundingClientRect(); hand.tx = (e.clientX - b.left) / W - 0.5; hand.ty = (e.clientY - b.top) / H - 0.5; }, { signal, passive: true }); stage.addEventListener('pointerleave', () => { hand.tx = hand.ty = 0; }, { signal });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); imgs.forEach((m) => m.addEventListener('load', run, { signal }));
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { imgs.forEach((m) => { m.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); delete root.dataset.live; delete root.dataset.begun; delete root.dataset.first; lines.forEach((l) => { delete l.dataset.on; }); };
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

const LAMPS: [string, string] = ['#ff9a3d', '#2f8fa8'];

export function ShadowPlay({ title = 'The quiet show', acts = ACTS, action = { label: 'Get a seat', href: '#seats' }, lamps = LAMPS, length = 1, className, style }: ShadowPlayProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([acts.map((a) => [a.src, a.crop, a.cut, a.heart, a.line]), lamps]);
  useEffect(() => {
    if (!acts.length || !root.current || !stage.current || !host.current) return;
    return createPlay(root.current, stage.current, host.current, { acts, lamps, length: clamp(length, 0.5, 4), calm });
    // \`key\` stands for the acts and the lamps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);

  return (
    <section ref={root} className={['sp', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="sp-stage">
        <div ref={host} className="sp-view">{acts.map((a) => <img key={a.src} src={a.src} alt={a.alt} crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} />)}</div>
        <h2>{title}</h2>
        <div className="sp-lines">{acts.map((a, i) => <div key={a.line}><p>{a.line.split(' ').map((w, k) => <span key={k} style={{ '--_i': k } as CSSProperties}>{w} </span>)}</p>{action && i === acts.length - 1 && <a href={action.href}>{action.label}</a>}</div>)}</div>
      </div>
    </section>
  );
}

export default ShadowPlay;
`;export{e as default};