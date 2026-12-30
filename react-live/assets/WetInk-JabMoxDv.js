var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './WetInk.css';

/* ---------------------------------- Props --------------------------------- */

export interface InkPhoto {
  src: string;
  srcSet?: string;
  alt: string;
  /** The point that stays in view, from 0 to 1. */
  focus?: [x: number, y: number];
}

export interface WetInkProps {
  /** One short word, printed across the whole page. */
  name?: string;
  /** Bright colours on a light background print best. */
  photo?: InkPhoto;
  email?: string;
  text?: ReactNode;
  links?: { label: string; href: string }[];
  note?: ReactNode;
  /** Colour of the paper. */
  paper?: string;
  /** Distance between the dots of the print, in pixels. */
  dots?: number;
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const url = (w: number) => \`https://images.unsplash.com/photo-1504579264001-833438f93df2?w=\${w}&q=82&auto=format\`;
const PARROT: InkPhoto = { src: url(1600), srcSet: [1000, 1600, 2200].map((w) => \`\${url(w)} \${w}w\`).join(', '), alt: 'A blue and yellow macaw, printed in dots of four colours', focus: [0.5, 0.42] };
const LINKS = [{ label: 'Prints', href: '#prints' }, { label: 'Workshops', href: '#workshops' }, { label: 'Instagram', href: '#instagram' }];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto, uName; uniform vec4 uView, uArea, uDone, uBar, uLens; uniform vec3 uPaper; uniform vec2 uSize; uniform float uDpr, uDots, uTime, uLod; uniform int uPass; out vec4 o;
const vec3 INK[4] = vec3[4](vec3(1., .86, .02), vec3(.94, .1, .46), vec3(.0, .6, .86), vec3(.11, .1, .13)); const float TURN[4] = float[4](.0, 1.309, .2618, .7854); const vec2 SLIP[4] = vec2[4](vec2(.0), vec2(1.7, -.9), vec2(-1.3, 1.2), vec2(.5, .6));
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float plate(vec2 px, int k) { // how much of one ink belongs here
  vec3 c = textureLod(uPhoto, (px - uView.xy) / uView.zw, uLod).rgb; c = clamp((c - .5) * 1.3 + .67, 0., 1.); vec3 m = 1. - c; float b = min(m.r, min(m.g, m.b)), key = smoothstep(.42, 1.05, b); m = clamp((m - b * .62) / (1.02 - b * .62), 0., 1.); return k == 0 ? m.b : k == 1 ? m.g : k == 2 ? m.r : key;
}
float ink(vec2 px, int k, float soft) {
  vec2 at = px - SLIP[k]; float c = cos(TURN[k]), s = sin(TURN[k]); mat2 R = mat2(c, s, -s, c); vec2 q = (R * at) / uDots, cell = floor(q) + .5, mid = transpose(R) * cell * uDots; float v = plate(mid, k), d = length(q - cell), r = sqrt(v) * .74; float dot_ = v < .035 ? 0. : smoothstep(r + soft, r - soft, d + (noise(px * .6 + float(k) * 9.) - .5) * .07);
  vec2 n = texture(uName, at / uSize).rg; n = smoothstep(.35, .65, n + (noise(px * .8) - .5) * .12); dot_ *= 1. - n.g; return k < 2 ? max(dot_, n.r) : dot_; // the name stands free on the paper
}
vec3 print(vec2 px, float zoom) {
  vec3 c = uPaper * (1. + (noise(px * vec2(.5, .9)) - .5) * .045 + (hash(floor(px * 1.5)) - .5) * .025); float soft = clamp(.75 / (uDots * uDpr * zoom), .015, .2);
  if (px.x < uArea.x || px.x > uArea.z || px.y < uArea.y || px.y > uArea.w) { // marks in the margin
    for (int k = 0; k < 4; k++) if (uDone[k] >= 1.) for (int e = 0; e < 2; e++) { vec2 m = abs(px - vec2(e == 0 ? uArea.x * .5 : uSize.x - uArea.x * .5, (uArea.y + uArea.w) * .5) - SLIP[k]); float r = uArea.x * .26, l = min(max(m.x - .6, m.y - r * 1.5), max(m.y - .6, m.x - r * 1.5)); l = min(l, abs(length(m) - r) - .6); c *= mix(vec3(1.), INK[k], smoothstep(.6, -.2, l)); } return c; }
  for (int k = 0; k < 4; k++) {
    if (uDone[k] <= 0.) continue; bool down = (k & 1) == 0; float h = uArea.w - uArea.y, y = down ? px.y - uArea.y : uArea.w - px.y, front = uDone[k] * (h + 80.) - 40., gone = front - y; if (gone < 0.) continue; float streak = noise(vec2(px.x * .22 + float(k) * 31., px.y * .006)), dry = smoothstep(.76, .97, streak + .14 * noise(px * vec2(.9, .05))) * (.35 + .5 * smoothstep(.55, 1., y / h)); float a = ink(px, k, soft) * (1. - dry * .75) * (.93 + .1 * noise(px * .35 + float(k))); c *= mix(vec3(1.), INK[k], clamp(a, 0., 1.));
    if (k == uPass) { float wet = exp(-gone / 170.); c += wet * a * (.10 + .5 * smoothstep(.62, .95, noise(px * vec2(.035, .16) + vec2(0., uTime * .4)))) * .55; }
  } return c;
}
vec3 bar(vec2 px, vec3 c) { // the squeegee: a wooden grip, a rubber blade and a roll of ink
  float dir = uBar.y, h = uBar.z, w = uBar.w; vec2 q = vec2(px.x - uSize.x * .5, (px.y - uBar.x) * dir); q.y += q.x * .012 * dir; float inside = w - abs(q.x); vec3 dye = INK[uPass];
  float sh = smoothstep(-26., 10., inside) * smoothstep(-h * 1.25, -h * .5, q.y - 14. * dir) * smoothstep(h * .52, h * .1, q.y - 14. * dir); c *= 1. - .42 * sh;
  float roll = h * (.13 + .05 * noise(vec2(px.x * .03, uTime * 2.)) + .02 * sin(px.x * .05 + uTime * 5.)), y = q.y - h * .12; if (inside > 4. && y > 0. && y < roll) { float t = y / roll, n = t * 2. - 1.; c = dye * (.5 + .5 * sqrt(max(0., 1. - n * n))) + .55 * smoothstep(.22, .0, abs(t - .34 - .1 * noise(vec2(px.x * .05, uTime * 3.)))) * noise(vec2(px.x * .02, 4.)); c += .02; }
  if (inside > 0. && q.y < h * .13 && q.y > -h * .1) { float t = (q.y + h * .1) / (h * .23); c = mix(vec3(.08), vec3(.24, .25, .27), smoothstep(.3, .9, t)); c = mix(c, dye * .9, smoothstep(.62, .95, t + .25 * noise(vec2(px.x * .06, 2.)))); }
  float grip = max(-inside - 10., max(q.y + h * .06, -q.y - h * .92)); if (grip < 0.) { float t = (-q.y - h * .06) / (h * .86), g = noise(vec2(px.x * .012 + 3. * noise(vec2(px.x * .004, q.y * .05)), q.y * .42)) * .6 + noise(vec2(px.x * .05, q.y * 1.6)) * .4; vec3 wood = mix(vec3(.62, .4, .22), vec3(.86, .64, .4), g); float r = t * 2. - 1.; wood *= .52 + .62 * sqrt(max(0., 1. - r * r * .92)); wood += .2 * smoothstep(.16, .0, abs(t - (dir > 0. ? .72 : .28))); wood = mix(wood, dye * (.6 + .5 * sqrt(max(0., 1. - r * r))), smoothstep(.7, .76, noise(vec2(px.x * .018 + 7., q.y * .06)) - .3 * t + .06) * .85); c = mix(c, wood, smoothstep(0., -1.4, grip)); }
  return c;
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; vec2 l = px - uLens.xy; float r = length(l), R = uLens.z; vec3 c;
  if (R > 2. && r < R) { float t = r / R; vec2 at = uLens.xy + l / mix(4.2, 3.1, t * t); c = print(at, 3.6) * mix(1.06, .8, smoothstep(.7, 1., t)); c += .22 * smoothstep(.16, .0, abs(length(l - vec2(R * .12, R * .16)) - R * .82)) * smoothstep(.0, -.8, (l.x + l.y) / R); }
  else { c = print(px, 1.); c = bar(px, c); if (R > 2.) { float d = length(l - vec2(R * .1, R * .16)) - R; c *= 1. - .38 * smoothstep(R * .3, -R * .1, d); } }
  if (R > 2.) { float ring = abs(r - R - 5.) - 6.; float a = atan(l.y, l.x); vec3 metal = vec3(.13) + .75 * pow(abs(sin(a * 1.5 + .7)), 6.) + .22 * smoothstep(3., 0., abs(r - R - 2.)); c = mix(c, metal, smoothstep(.7, -.7, ring)); }
  o = vec4(c, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function createPrint(root: HTMLElement, stage: HTMLElement, host: HTMLElement, foot: HTMLElement, title: HTMLElement, options: { photo: InkPhoto; paper: string; dots: number; length: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The print could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const at = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(program, n)); return at.get(n) ?? null; }; gl.uniform1i(u('uPhoto'), 0); gl.uniform1i(u('uName'), 1);
  const { photo, calm } = options, stop = new AbortController(), { signal } = stop, img = host.querySelector('img')!, pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, word = gl.createTexture(); pen.fillStyle = options.paper; pen.fillRect(0, 0, 1, 1); const dye = pen.getImageData(0, 0, 1, 1).data; gl.uniform3f(u('uPaper'), dye[0]! / 255, dye[1]! / 255, dye[2]! / 255);
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, ready = false, pos = calm ? 4 : 0, radius = 0, dots = options.dots, lod = 0; const view = [0, 0, 1, 1] as [number, number, number, number], area = [0, 0, 1, 1] as [number, number, number, number], hand = { x: 0, y: 0, tx: 0, ty: 0, on: false };

  const upload = () => { if (ready || !img.complete || !img.naturalWidth || img.dataset.failed) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { img.dataset.failed = ''; return; } gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); ready = true; size(); };
  const letter = () => {
    const css = getComputedStyle(title), k = Math.min(dpr * 1.5, 3072 / W, 3072 / H), g = pen, text = title.textContent ?? '', wide = area[2] - area[0]; g.canvas.width = Math.round(W * k); g.canvas.height = Math.round(H * k); g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = \`\${css.fontWeight} 100px \${css.fontFamily}\`; const m = g.measureText(text), w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, px = Math.min((wide * 0.955 * 100) / w, ((area[3] - area[1]) * 0.42 * 100) / Math.max(1, m.actualBoundingBoxAscent)); g.font = \`\${css.fontWeight} \${px}px \${css.fontFamily}\`; const q = g.measureText(text); const x = area[0] + (wide - q.actualBoundingBoxRight - q.actualBoundingBoxLeft) / 2 + q.actualBoundingBoxLeft, y = area[3] - q.actualBoundingBoxDescent - wide * 0.0225; g.lineJoin = 'round'; g.lineWidth = px * 0.085; g.strokeStyle = '#0f0'; g.strokeText(text, x, y); g.fillStyle = '#ff0'; g.fillText(text, x, y);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, word); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, g.canvas); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); for (const v of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, v, gl.CLAMP_TO_EDGE);
  };
  const size = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); const edge = clamp(W * 0.034, 20, 64); area[0] = edge; area[1] = edge * 0.8; area[2] = W - edge; area[3] = H - foot.offsetHeight; dots = options.dots * clamp(W / 1440, 0.72, 1.35);
    const aw = area[2] - area[0], ah = area[3] - area[1], a = ready ? img.naturalWidth / img.naturalHeight : 1.5, w = Math.max(aw, ah * a), h = w / a, [fx, fy] = photo.focus ?? [0.5, 0.5]; view[0] = area[0] + clamp(aw / 2 - fx * w, aw - w, 0); view[1] = area[1] + clamp(ah / 2 - fy * h, ah - h, 0); view[2] = w; view[3] = h; lod = ready ? Math.max(0, Math.log2((dots * img.naturalWidth) / w) - 0.6) : 0; if (!calm) root.style.height = \`\${Math.round(H * (1 + 2.5 * options.length))}px\`; letter(); run();
  };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; upload(); if (!ready) { if (!img.dataset.failed) run(); return; } if (!calm) time += dt;
    const r = root.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - H)), early = clamp((H * 0.6 - r.top) / (H * 0.6)) * 0.22, goal = calm ? 4 : early + p * (4 - 0.22) * 1.03; pos += (goal - pos) * (calm ? 1 : 1 - Math.exp(-dt * 9)); const pass = clamp(Math.floor(pos), 0, 3), f = calm ? 1 : clamp((pos - pass) / 0.86), done = [0, 1, 2, 3].map((k) => (k < pass ? 1 : k === pass ? f : 0)) as [number, number, number, number], bh = clamp(H * 0.12, 74, 124), dir = pass % 2 ? -1 : 1, full = area[3] - area[1], reach = done[pass]! * (full + 80) - 40;
    const y = f >= 1 || calm ? -9999 : dir > 0 ? area[1] + reach : area[3] - reach; hand.x += (hand.tx - hand.x) * (1 - Math.exp(-dt * 16)); hand.y += (hand.ty - hand.y) * (1 - Math.exp(-dt * 16)); const lens = !calm && hand.on && hand.ty < area[3] - 6 ? clamp(Math.min(W, H) * 0.13, 70, 130) : 0; radius += (lens - radius) * (1 - Math.exp(-dt * 11));
    gl.uniform4f(u('uView'), ...view); gl.uniform4f(u('uArea'), ...area); gl.uniform4f(u('uDone'), ...done); gl.uniform4f(u('uBar'), y, dir, bh, (area[2] - area[0]) / 2 - 2); gl.uniform4f(u('uLens'), hand.x, hand.y, radius, 0); gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uDots'), dots); gl.uniform1f(u('uTime'), time); gl.uniform1f(u('uLod'), lod); gl.uniform1i(u('uPass'), pass); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (root.dataset.begun === undefined) root.dataset.begun = ''; if (!calm) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : '';
  stage.addEventListener('pointermove', (e) => { const b = stage.getBoundingClientRect(); hand.tx = e.clientX - b.left; hand.ty = e.clientY - b.top; if (!hand.on) { hand.x = hand.tx; hand.y = hand.ty; } hand.on = true; }, { signal, passive: true }); for (const q of ['pointerleave', 'pointercancel', 'pointerup'] as const) stage.addEventListener(q, (e) => { if (q !== 'pointerup' || e.pointerType !== 'mouse') hand.on = false; }, { signal });
  document.fonts.addEventListener('loadingdone', size, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); img.addEventListener('load', run, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { img.loading = 'eager'; soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); watch.observe(foot); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); delete root.dataset.live; delete root.dataset.begun; };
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

export function WetInk({ name = 'Pigment', photo = PARROT, email = 'hello@pigment.example', text = 'Open studio every Thursday, 4 to 9. Wear something old.', links = LINKS, note = '© 2027 Pigment', paper = '#f4f2ee', dots = 8, length = 1, className, style }: WetInkProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), foot = useRef<HTMLDivElement>(null), head = useRef<HTMLHeadingElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([name, photo, paper]);
  useEffect(() => {
    if (!root.current || !stage.current || !host.current || !foot.current || !head.current) return;
    return createPrint(root.current, stage.current, host.current, foot.current, head.current, { photo, paper, dots: clamp(dots, 4, 24), length: clamp(length, 0.5, 4), calm });
    // \`key\` stands for the name, the photo and the paper
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, dots, length, calm]);

  return (
    <footer ref={root} className={['wi', className].filter(Boolean).join(' ')} style={{ '--_paper': paper, ...style } as CSSProperties}>
      <div ref={stage} className="wi-stage">
        <div ref={host} className="wi-view"><img src={photo.src} srcSet={photo.srcSet} sizes="(max-aspect-ratio: 3/2) 120vh, 94vw" alt={photo.alt} crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
        <h2 ref={head}>{name}</h2>
        <div ref={foot} className="wi-foot">
          <div>{email && <a className="wi-mail" href={\`mailto:\${email}\`}>{email}</a>}{text && <p>{text}</p>}</div>
          <div>{links.length > 0 && <ul>{links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>}{note && <p>{note}</p>}</div>
        </div>
      </div>
    </footer>
  );
}

export default WetInk;
`;export{e as default};