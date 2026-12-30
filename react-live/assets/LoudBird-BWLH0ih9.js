var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './LoudBird.css';

/* ---------------------------------- Props --------------------------------- */

export interface LoudBirdProps {
  /** The giant word behind the subject. Three to six letters. */
  word?: string;
  text?: ReactNode;
  action?: { label: string; href: string };
  /** A small line next to the button. */
  note?: ReactNode;
  /** A subject on a plain backdrop. The backdrop is cut away in the browser. It should reach the left and the bottom edge of the photo. */
  photo?: { src: string; srcSet?: string; alt: string };
  /** Where the sound comes from, as parts of the photo from its top left. */
  mouth?: [x: number, y: number];
  /** The line along which the mouth opens: its hinge, as parts of the photo. */
  hinge?: [x: number, y: number];
  /** Middle of the head and half its width, as parts of the photo. The head turns to the pointer. */
  head?: [x: number, y: number, half: number];
  /** How different from the backdrop a colour must be to stay, from 1 to 100. */
  tolerance?: number;
  /** Colours of the wall, the word, and the two echoes behind it. */
  colors?: [wall: string, word: string, echo: string, echo2: string];
  /** Strength of the sound. 1 is normal. */
  volume?: number;
  className?: string;
  style?: CSSProperties;
}

const url = (w: number) => \`https://images.unsplash.com/photo-1750345582507-8f9a5d5f2d40?w=\${w}&q=82&auto=format&fit=max\`;
const PHOTO = { src: url(1600), srcSet: [1000, 1600, 2200].map((w) => \`\${url(w)} \${w}w\`).join(', '), alt: 'A rainbow lorikeet with a blue head and an orange beak' };
const COLORS: [string, string, string, string] = ['#ff8fc0', '#fff4e4', '#ff4a26', '#ffd91f'];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float; const int WAVES = 10;
uniform sampler2D uBird, uWord; uniform vec4 uAt, uPlace, uWave[WAVES]; uniform vec3 uWall, uInk, uEcho, uEcho2, uHead; uniform vec2 uSize, uMouth, uHinge, uLook; uniform float uDpr, uTime, uOpen, uTall, uPuff; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float word(vec2 p) { return texture(uWord, (p - uPlace.xy) / uPlace.zw).a; }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; float H = min(uSize.y, uSize.x);
  // Sound: rings run out from the mouth and push the letters
  vec2 from = uAt.xy + uMouth * uAt.zw, ray = px - from; float r = length(ray); vec2 dir = ray / max(r, 1.), push = vec2(0.); float ring = 0.;
  for (int i = 0; i < WAVES; i++) { vec4 w = uWave[i]; if (w.y <= 0.) continue; float k = (r - w.x) / (w.z * H), g = exp(-k * k); push += dir * g * -k * w.y * H * .2; ring += g * w.y; }
  vec3 c = uWall * (1. - .1 * smoothstep(.1, 1.1, length(px / uSize - vec2(.6, .35)))); c = mix(c, mix(uWall, vec3(1.), .5), clamp(ring, 0., 1.) * .5);
  float moved = smoothstep(.4, 3., length(push)); c = mix(c, uEcho2, word(px - push * 2.3) * moved); c = mix(c, uEcho, word(px - push * 1.55) * moved); c = mix(c, uInk, word(px - push * .8));
  // The bird
  vec2 uv = (px - uAt.xy) / uAt.zw, k = vec2(1., uTall);
  vec2 h = (uv - uHead.xy) * k / uHead.z; float dome = max(0., 1. - dot(h, h) / 3.2); uv -= uLook * uHead.z * .16 * dome * dome / k; // the head turns
  vec4 s = textureLod(uBird, uv - vec2(.035, .045), 5.2); c *= 1. - vec3(.3, .55, .4) * s.a * .62 * step(0., uv.x + .05); // its shadow on the wall
  vec2 q = (uv - uHinge) * k, axis = normalize((uMouth - uHinge) * k), side = vec2(-axis.y, axis.x); float len = length((uMouth - uHinge) * k), a = dot(q, axis) / len, b = dot(q, side) / len; // the lower beak swings down
  float swing = uOpen * .52 * clamp(a, 0., 1.) * smoothstep(1.7, .8, b), slot = smoothstep(0., .03, a) * smoothstep(1.03, .99, a), gap = slot * smoothstep(-.012, .012, b) * smoothstep(.012, -.012, b - swing) * step(.01, uOpen); uv -= side * len * swing * slot * step(swing, b) / k;
  vec2 tuft = (vec2(noise(uv * 34. + uTime * vec2(.9, .4)), noise(uv * 34. + 9. - uTime * .7)) - .5) * (.0022 + uPuff * .008) * smoothstep(.62, .45, uv.x); uv += tuft; // feathers
  vec4 t = texture(uBird, uv); t *= step(0., uv.y); vec3 throat = mix(c, vec3(.15, .012, .03), smoothstep(1., .72, a)); c = mix(c * (1. - t.a) + t.rgb * 1.08, throat, gap);
  o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .018, 1.);
}\`;

/* ---------------------------------- Cutting --------------------------------- */

/** Takes a plain backdrop away: floods in from the edges, then clears the backdrop's colour out of the soft rim. */
function cutOut(img: HTMLImageElement, tolerance: number) {
  const k = Math.min(1, 1500 / img.naturalWidth), w = Math.round(img.naturalWidth * k), h = Math.round(img.naturalHeight * k), canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
  const pen = canvas.getContext('2d', { willReadFrequently: true })!; pen.drawImage(img, 0, 0, w, h); const data = pen.getImageData(0, 0, w, h), p = data.data, back = [0, 1, 2].map((c) => (p[(w - 3) * 4 + 2 * w * 4 + c]! + p[(w - 9) * 4 + 8 * w * 4 + c]!) / 2);
  const far = (i: number) => Math.max(Math.abs(p[i * 4]! - back[0]!), Math.abs(p[i * 4 + 1]! - back[1]!), Math.abs(p[i * 4 + 2]! - back[2]!));
  const out = new Uint8Array(w * h), stack = new Int32Array(w * h + 4); let n = 0; const visit = (i: number) => { if (!out[i] && far(i) <= tolerance) { out[i] = 1; stack[n++] = i; } };
  for (let x = 0; x < w; x++) { visit(x); visit((h - 1) * w + x); } for (let y = 0; y < h; y++) visit(y * w + w - 1);
  while (n) { const i = stack[--n]!, x = i % w; if (x) visit(i - 1); if (x < w - 1) visit(i + 1); if (i >= w) visit(i - w); if (i < w * (h - 1)) visit(i + w); }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; let a = 1;
    if (out[i]) a = 0; else { let near = 0; for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) { const X = x + u, Y = y + v; if (X >= 0 && Y >= 0 && X < w && Y < h && out[Y * w + X]) near++; } if (near) a = Math.min(1, Math.max(0.05, (far(i) - tolerance * 0.6) / (tolerance * 3))) * (1 - near / 40); }
    for (let c = 0; c < 3; c++) p[i * 4 + c] = a ? Math.min(255, Math.max(0, (p[i * 4 + c]! - (1 - a) * back[c]!) / a)) : 0; p[i * 4 + 3] = a * 255;
  }
  pen.putImageData(data, 0, 0); return canvas;
}

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const WAVES = 10;

function createBird(root: HTMLElement, stage: HTMLElement, host: HTMLElement, still: boolean, options: Required<Pick<LoudBirdProps, 'word' | 'mouth' | 'hinge' | 'head' | 'tolerance' | 'colors' | 'volume'>>) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: still });
  if (!gl) return () => {};
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The bird could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const places = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(program, n)); return places.get(n) ?? null; };
  const stop = new AbortController(), { signal } = stop, img = stage.querySelector('img')!, title = stage.querySelector('h1')!, info = stage.querySelector<HTMLElement>('.lb-info')!;
  const slots = [0, 1].map((i) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); return t; });
  const load = (i: number, source: HTMLCanvasElement) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, slots[i]!); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); };
  gl.uniform1i(u('uWord'), 1); const paint = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; ['uWall', 'uInk', 'uEcho', 'uEcho2'].forEach((n, i) => { paint.fillStyle = options.colors[i]!; paint.fillRect(0, 0, 1, 1); const d = paint.getImageData(0, 0, 1, 1).data; gl.uniform3f(u(n), d[0]! / 255, d[1]! / 255, d[2]! / 255); });
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, born = -1, ready = false, visible = false, dead = false, open = 0, wide = 0, call = 1.6, shout = 0, beat = 0, puff = 0, scrolled = 0, box = [0, 0, 1, 1], room = [0, 0, 1, 1];
  const look = { x: 0, y: 0, tx: 0, ty: 0, rest: 9 }, waves: { age: number; power: number }[] = [], data = new Float32Array(WAVES * 4);

  const lay = () => {
    const ratio = img.naturalHeight / (img.naturalWidth || 1) || 0.8, tall = W / H < 0.85, h = tall ? H * 0.74 : Math.max(H * 1.16, (W * 0.62) * ratio), w = h / ratio, x = Math.min(-0.05 * w, W * (tall ? 0.86 : W < 1200 ? 0.55 : 0.6) - options.mouth[0] * w); room = [x, H - h * 0.94, w, h];
  };
  const letters = () => {
    const css = getComputedStyle(title), pen = document.createElement('canvas').getContext('2d')!; pen.font = \`\${css.fontWeight} 100px \${css.fontFamily}\`; const m = pen.measureText(options.word), mw = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 100, up = m.actualBoundingBoxAscent / 100, down = m.actualBoundingBoxDescent / 100, tall = W / H < 0.85;
    const size = Math.min((W * 0.955) / mw, (H * (tall ? 0.3 : 0.6)) / (up + down)), w = mw * size, h = (up + down) * size, pad = 8, k = Math.min(dpr, 2400 / w); pen.canvas.width = Math.ceil((w + pad * 2) * k); pen.canvas.height = Math.ceil((h + pad * 2) * k); pen.scale(k, k); pen.font = \`\${css.fontWeight} \${size}px \${css.fontFamily}\`; pen.fillStyle = '#fff'; pen.fillText(options.word, pad + (m.actualBoundingBoxLeft / 100) * size, pad + up * size);
    load(1, pen.canvas); const y = tall ? H * 0.045 : Math.max(H * 0.045, W * 0.02); box = [(W - w) / 2 - pad, y - pad, w + pad * 2, h + pad * 2]; root.style.setProperty('--_word', \`\${Math.round(y + h)}px\`);
  };
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); lay(); letters(); if (still) draw(); else run(); };
  const cut = () => { if (ready || !img.complete || !img.naturalWidth) return; try { load(0, cutOut(img, options.tolerance)); } catch { return; } ready = true; lay(); root.dataset.drawn = ''; if (still) { root.dataset.begun = ''; draw(); } else run(); };

  const draw = () => {
    if (!ready) return; const come = still ? 1 : 1 - Math.pow(1 - clamp((time - born) / 0.9), 4), lean = scrolled * 0.1, grow = 1 + scrolled * 0.35, [x, y, w, h] = room as [number, number, number, number], s = 1 + lean + open * 0.012;
    const at = [x * s - (1 - come) * W * 0.75 + open * W * 0.008, H - (H - y) * s + Math.sin(time * 1.3) * H * 0.004 + (1 - come) * H * 0.12, w * s, h * s] as const, bw = box[2]! * grow, bh = box[3]! * grow; gl.uniform4f(u('uAt'), ...at); gl.uniform4f(u('uPlace'), W / 2 - bw / 2, box[1]! + (box[3]! - bh) * 0.2 - scrolled * H * 0.05, bw, bh);
    data.fill(0); const base = Math.min(W, H); if (still) data.set([base * 0.52, 0.42, 0.13, 0, base * 0.95, 0.3, 0.14, 0]); else waves.forEach((v, i) => data.set([v.age * base * 1.25, v.power * Math.exp(-v.age * 1.15) * Math.min(1, v.age * 8), 0.075 + v.age * 0.05, 0], i * 4)); gl.uniform4fv(u('uWave'), data);
    gl.uniform3f(u('uHead'), ...options.head); gl.uniform2f(u('uSize'), W, H); gl.uniform2f(u('uMouth'), ...options.mouth); gl.uniform2f(u('uHinge'), ...options.hinge); gl.uniform2f(u('uLook'), look.x, look.y); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 600); gl.uniform1f(u('uOpen'), still ? 0.8 : open); gl.uniform1f(u('uTall'), h / w); gl.uniform1f(u('uPuff'), puff); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.04); before = now; frame = 0; if (!ready) return; time += dt; if (born < 0) { born = time; root.dataset.begun = ''; }
    const r = root.getBoundingClientRect(); scrolled += (clamp(-r.top / Math.max(1, r.height - H)) - scrolled) * (1 - Math.exp(-dt * 10));
    call -= dt; if (call < 0) { shout = 3 + Math.floor(Math.random() * 2); beat = 0; call = 3.4 + Math.random() * 1.8; } // it calls by itself, three or four times in a row
    if (shout > 0) { beat -= dt; if (beat < 0) { shout--; beat = 0.27; wide = 1; if (waves.length >= WAVES) waves.shift(); waves.push({ age: 0, power: options.volume * (0.85 + scrolled * 0.5) }); } }
    wide *= Math.exp(-dt * (shout > 0 ? 5 : 9)); open += (wide - open) * (1 - Math.exp(-dt * 32)); puff += ((shout > 0 ? 1 : 0) - puff) * (1 - Math.exp(-dt * 6));
    for (let i = waves.length - 1; i >= 0; i--) { waves[i]!.age += dt; if (waves[i]!.age > 3) waves.splice(i, 1); }
    look.rest += dt; if (look.rest > 3) { look.tx = Math.sin(time * 0.7) * 0.5 + Math.sin(time * 1.9) * 0.2; look.ty = Math.sin(time * 0.9 + 1) * 0.45; } const k = 1 - Math.exp(-dt * 7); look.x += (look.tx - look.x) * k; look.y += (look.ty - look.y) * k; draw(); run();
  };
  function run() { if (!still && !frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }

  root.dataset.live = still ? 'still' : ''; img.addEventListener('load', cut, { signal });
  if (!still) {
    stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(), x = e.clientX - r.left - (room[0]! + options.head[0] * room[2]!), y = e.clientY - r.top - (room[1]! + options.head[1] * room[3]!), d = Math.hypot(x, y) + H * 0.35; look.tx = (x / d) * 1.2; look.ty = (y / d) * 1.2; look.rest = 0; }, { signal, passive: true });
    stage.addEventListener('pointerdown', (e) => { if (info.contains(e.target as Node)) return; shout = 4; beat = 0; call = 4.5; }, { signal, passive: true });
    document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  }
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); size(); cut();
  document.fonts?.load(\`\${getComputedStyle(title).fontWeight} 100px \${getComputedStyle(title).fontFamily}\`, options.word).then(() => { if (!dead) size(); }, () => {}); document.fonts?.addEventListener('loadingdone', size, { signal });
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); for (const k of ['live', 'begun', 'drawn']) delete root.dataset[k]; root.style.removeProperty('--_word'); };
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

const MOUTH: [number, number] = [0.6, 0.67], HINGE: [number, number] = [0.548, 0.597], HEAD: [number, number, number] = [0.48, 0.52, 0.16];

export function LoudBird({ word = 'LOUD', text = 'The morning radio that talks back. No playlists, no whispering, no small talk before seven.', action = { label: 'Listen live', href: '#live' }, note = 'On air: Kiki and the Early Birds, until 10', photo = PHOTO, mouth = MOUTH, hinge = HINGE, head = HEAD, tolerance = 14, colors = COLORS, volume = 1, className, style }: LoudBirdProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([word, photo.src, mouth, hinge, head, tolerance, colors, volume]);
  useEffect(() => {
    if (!root.current || !stage.current || !host.current) return;
    return createBird(root.current, stage.current, host.current, calm, { word, mouth, hinge, head, tolerance, colors, volume: clamp(volume, 0, 2) });
    // \`key\` stands for all options
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, calm]);

  return (
    <section ref={root} className={['lb', className].filter(Boolean).join(' ')} style={{ '--_wall': colors[0], ...style } as CSSProperties}>
      <div ref={stage} className="lb-stage">
        <h1>{word}</h1>
        <img src={photo.src} srcSet={photo.srcSet} sizes="(min-width: 720px) 100vw, 200vw" alt={photo.alt} crossOrigin="anonymous" decoding="async" fetchPriority="high" onError={again} />
        <div ref={host} className="lb-view" aria-hidden="true" />
        <div className="lb-info">
          {text && <p>{text}</p>}
          <div>{action && <a href={action.href}>{action.label}</a>}{note && <span>{note}</span>}</div>
        </div>
      </div>
    </section>
  );
}

export default LoudBird;
`;export{e as default};