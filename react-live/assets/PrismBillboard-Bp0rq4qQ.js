var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './PrismBillboard.css';

/* ---------------------------------- Props --------------------------------- */

export interface BillboardPicture {
  /** One short word, printed across the picture. */
  word: string;
  src: string;
  alt: string;
  /** The point that stays in view, from 0 to 1. */
  focus?: [x: number, y: number];
  /** Colour of the word. */
  color?: string;
}

export interface PrismBillboardProps {
  title?: string;
  text?: ReactNode;
  action?: { label: string; href: string };
  /** Exactly three, one for each side of the slats. */
  pictures?: [BillboardPicture, BillboardPicture, BillboardPicture];
  /** Seconds until the next picture. 0 turns the clock off. */
  seconds?: number;
  /** Width of one slat on a wide screen, in pixels. */
  slat?: number;
  className?: string;
  style?: CSSProperties;
}

const url = (id: string, w = 2000) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=82&auto=format\`;
const PICTURES: [BillboardPicture, BillboardPicture, BillboardPicture] = [
  { word: 'Stripes', src: url('1640957507202-6e5ad7cd3365'), alt: 'The face of a tiger', focus: [0.5, 0.4], color: '#ffd21f' },
  { word: 'Pink', src: url('1624716487330-4e539d969a7b'), alt: 'A flamingo with its neck bent', focus: [0.4, 0.42], color: '#fff6ee' },
  { word: 'Loud', src: url('1584315059202-5daeb3cf2a22'), alt: 'A rainbow lorikeet from the side', focus: [0.52, 0.4], color: '#fff34a' },
];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uOne, uTwo, uThree, uTurn; uniform vec2 uSize, uEye; uniform float uCount, uDpr; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; float pitch = uSize.x / uCount, s = pitch * .982, r = s * .288675, D = uSize.x * 1.5; vec2 from = vec2(px.x, 0.), dir = vec2((px.x - uEye.x) / D, -1.); float home = floor(px.x / pitch), best = 1e6, side = 0., at = 0., slat = 0.; vec2 n = vec2(0., 1.);
  for (int j = -2; j <= 2; j++) { float i = home + float(j); if (i < 0. || i >= uCount) continue; float a = texelFetch(uTurn, ivec2(int(i), 0), 0).r; vec2 mid = vec2((i + .5) * pitch, -r);
    for (int k = 0; k < 3; k++) { float f = a + float(k) * 2.0943951; vec2 m = vec2(sin(f), cos(f)); float v = dot(dir, m); if (v > -1e-4) continue; float t = (r - dot(from - mid, m)) / v; if (t >= best) continue; vec2 q = from + dir * t - mid; float w = dot(q, vec2(m.y, -m.x)); if (abs(w) > s * .5) continue; best = t; side = float(k); at = w / s; slat = i; n = m; } }
  vec3 c = vec3(.018, .02, .022);
  if (best < 1e5) {
    float y = px.y + (px.y - uEye.y) * best / D; vec2 uv = vec2((slat + .5 + at) / uCount, y / uSize.y), dx = vec2(1. / uSize.x / uDpr / max(.2, n.y), 0.), dy = vec2(0., 1. / uSize.y / uDpr); c = side < .5 ? textureGrad(uOne, uv, dx, dy).rgb : side < 1.5 ? textureGrad(uTwo, uv, dx, dy).rgb : textureGrad(uThree, uv, dx, dy).rgb;
    float edge = smoothstep(.5 - 1.6 / pitch, .5 - .7 / pitch, abs(at)); vec3 steel = vec3(.66, .68, .7) * (.75 + .4 * noise(vec2(slat * 7., y * .03))); c = mix(c, steel, edge * .72);
    vec2 sun = normalize(vec2(-.42, .9)); float lit = max(0., dot(n, sun)), front = sun.y; c *= .2 + .8 * lit / front; float shine = pow(max(0., dot(n, normalize(sun + normalize(vec2(uEye.x - px.x, D))))), 90.); c += vec3(1., .97, .9) * (shine - .55 * step(.999, n.y)) * step(n.y, .9995) * .34 * smoothstep(1.25, .1, px.y / uSize.y + .2 * sin(slat * 1.7));
    c *= 1. - .62 * smoothstep(0., s * .8, best); c *= .985 + .03 * noise(vec2(slat * 11. + at * 2., y * .008)); c *= 1. - .16 * smoothstep(.36, .5, abs(at));
  }
  c *= 1. - .5 * smoothstep(34., 0., px.y) - .4 * smoothstep(uSize.y - 26., uSize.y, px.y); o = vec4(c, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), THIRD = (Math.PI * 2) / 3;
interface Slat { a: number; v: number; goal: number; next: number; wait: number; lean: number; }

function createBoard(root: HTMLElement, host: HTMLElement, options: { pictures: BillboardPicture[]; slat: number; calm: boolean; onClick: () => void }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The billboard could not be drawn'); return null; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const places = new Map(['uOne', 'uTwo', 'uThree', 'uTurn', 'uSize', 'uEye', 'uCount', 'uDpr'].map((n) => [n, gl.getUniformLocation(program, n)])), at = (n: string) => places.get(n) ?? null; ['uOne', 'uTwo', 'uThree', 'uTurn'].forEach((n, i) => gl.uniform1i(at(n), i));
  const { pictures, calm } = options, stop = new AbortController(), { signal } = stop, imgs = [...host.querySelectorAll('img')], sheets = pictures.map(() => gl.createTexture()), turns = gl.createTexture(), pen = document.createElement('canvas').getContext('2d')!, jobs = new Set<number>();
  let W = 1, H = 1, dpr = 1, count = 0, frame = 0, before = 0, visible = false, dead = false, shown = 0, begun = false, slats: Slat[] = [], data = new Float32Array(4); const hand = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, f: 0, on: false };

  /** Prints one picture and its word on a sheet as large as the board. */
  const print = (i: number) => {
    const img = imgs[i], p = pictures[i]; if (!img || !p || !img.complete || !img.naturalWidth) return false; const k = Math.min(dpr, 2200 / Math.max(W, H)), g = pen; g.canvas.width = Math.round(W * k); g.canvas.height = Math.round(H * k); g.setTransform(k, 0, 0, k, 0, 0);
    const a = img.naturalWidth / img.naturalHeight, w = Math.max(W, H * a), h = w / a, [fx, fy] = p.focus ?? [0.5, 0.5]; try { g.drawImage(img, clamp(W / 2 - fx * w, W - w, 0), clamp(H / 2 - fy * h, H - h, 0), w, h); } catch { return false; }
    const css = getComputedStyle(root.querySelector('h1')!), word = p.word.toUpperCase(), shade = g.createLinearGradient(0, H * 0.5, 0, H); shade.addColorStop(0, '#0000'); shade.addColorStop(1, '#0009'); g.fillStyle = shade; g.fillRect(0, 0, W, H); g.font = \`\${css.fontWeight} 100px \${css.fontFamily}\`; const m = g.measureText(word), wide = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, px = Math.min((W * 0.935 * 100) / wide, (H * 0.44 * 100) / Math.max(1, m.actualBoundingBoxAscent)); g.font = \`\${css.fontWeight} \${px}px \${css.fontFamily}\`; g.fillStyle = p.color ?? '#fff'; g.fillText(word, (W - (wide * px) / 100) / 2 + (m.actualBoundingBoxLeft * px) / 100, H - Math.max(18, W * 0.022));
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, sheets[i]!); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, g.canvas); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); return true;
  };
  sheets.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([40, 44, 46, 255])); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); });
  const size = () => {
    W = Math.max(1, host.clientWidth); H = Math.max(1, host.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); const n = Math.max(8, Math.round(W / clamp(options.slat * (W / 1440) ** 0.55, 26, 120)));
    if (n !== count) { count = n; const goal = -shown * THIRD; slats = Array.from({ length: n }, (_, i) => { const a = begun || calm ? goal : goal + THIRD * (0.5 + 0.28 * Math.sin(i * 0.55)); return { a, v: 0, goal: a, next: goal, wait: 0, lean: 0 }; }); data = new Float32Array(n); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, turns); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, n, 1, 0, gl.RED, gl.FLOAT, null); for (const q of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, q, gl.NEAREST); }
    pictures.forEach((_, i) => jobs.add(i)); run();
  };
  /** Turns all slats, starting at \`x\` (0 to 1). */
  const turn = (to: number, x = 0) => { const step = to - (((shown % 3) + 3) % 3), by = step === 0 ? 0 : step === 2 ? -1 : step === -2 ? 1 : step; shown += by; const goal = -shown * THIRD; slats.forEach((s, i) => { s.next = goal; s.wait = calm ? 0 : 0.001 + Math.abs((i + 0.5) / count - x) * 0.95; if (calm) s.a = s.goal = goal; }); run(); };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; for (const i of [shown, 0, 1, 2]) if (jobs.has(((i % 3) + 3) % 3)) { const k = ((i % 3) + 3) % 3; if (print(k)) { jobs.delete(k); break; } }
    if (!begun && !jobs.has(((shown % 3) + 3) % 3)) { begun = true; root.dataset.begun = ''; turn(((shown % 3) + 3) % 3, 0); }
    hand.x += (hand.tx - hand.x) * (1 - Math.exp(-dt * 9)); hand.y += (hand.ty - hand.y) * (1 - Math.exp(-dt * 9)); hand.f += ((hand.on && !calm ? 1 : 0) - hand.f) * (1 - Math.exp(-dt * 5)); let busy = jobs.size > 0 || hand.f > 0.002 || Math.abs(hand.tx - hand.x) > 0.001;
    slats.forEach((s, i) => { if (s.wait > 0) { s.wait -= dt; busy = true; if (s.wait <= 0) s.goal = s.next; } if (!calm) { s.v += ((s.goal - s.a) * 62 - s.v * 11.5) * dt; s.a += s.v * dt; if (Math.abs(s.goal - s.a) + Math.abs(s.v) > 0.0008) busy = true; else { s.a = s.goal; s.v = 0; } } const d = ((i + 0.5) / count - hand.x) * (W / 1440) * 9; data[i] = s.a + hand.f * d * Math.exp(-d * d) * 1.05; });
    gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, turns); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, count, 1, gl.RED, gl.FLOAT, data); gl.uniform2f(at('uSize'), W, H); gl.uniform2f(at('uEye'), W * (0.5 + (hand.x - 0.5) * 0.3 * hand.f), H * 0.55); gl.uniform1f(at('uCount'), count); gl.uniform1f(at('uDpr'), dpr); gl.drawArrays(gl.TRIANGLES, 0, 3); if (busy) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : ''; let from = 0;
  host.addEventListener('pointermove', (e) => { const b = host.getBoundingClientRect(); hand.tx = (e.clientX - b.left) / W; hand.ty = (e.clientY - b.top) / H; if (!hand.on) { hand.x = hand.tx; hand.y = hand.ty; } hand.on = e.pointerType === 'mouse'; run(); }, { signal, passive: true }); host.addEventListener('pointerleave', () => { hand.on = false; run(); }, { signal }); host.addEventListener('click', (e) => { from = (e.clientX - host.getBoundingClientRect().left) / W; options.onClick(); }, { signal });
  document.fonts.addEventListener('loadingdone', () => { pictures.forEach((_, i) => jobs.add(i)); run(); }, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; root.dataset.seen = visible ? '' : 'no'; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(host); const watch = new ResizeObserver(size); watch.observe(host); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); for (const k of ['live', 'begun', 'seen']) delete root.dataset[k]; };
  canvas.addEventListener('webglcontextlost', finish);
  return { show(i: number) { turn(i, from); from = 0; }, destroy() { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function PrismBillboard({ title = 'Come and stare', text = 'The wild park is open every day, even in the rain.', action = { label: 'Plan your visit', href: '#visit' }, pictures = PICTURES, seconds = 5.5, slat = 62, className, style }: PrismBillboardProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), board = useRef<ReturnType<typeof createBoard>>(null), first = useRef(true);
  const [calm, setCalm] = useState(false), [now, setNow] = useState(0), [play, setPlay] = useState(true), current = useRef(0), key = JSON.stringify(pictures); current.current = now;
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (!root.current || !host.current) return; board.current = createBoard(root.current, host.current, { pictures: JSON.parse(key) as BillboardPicture[], slat: clamp(slat, 24, 160), calm, onClick: () => setNow((n) => (n + 1) % 3) }); if (current.current) board.current?.show(current.current);
    return () => { board.current?.destroy(); board.current = null; };
  }, [key, slat, calm]);
  useEffect(() => { if (first.current) { first.current = false; return; } board.current?.show(now); }, [now]);
  useEffect(() => { if (!play || calm || seconds <= 0) return; const t = setInterval(() => { if (!document.hidden && root.current?.dataset.seen === '') setNow((n) => (n + 1) % 3); }, Math.max(3, seconds) * 1000); return () => clearInterval(t); }, [play, calm, seconds, now]);

  return (
    <section ref={root} className={['pb', className].filter(Boolean).join(' ')} style={style}>
      <div ref={host} className="pb-board">{pictures.map((p, i) => <img key={p.src} src={p.src} alt={p.alt} crossOrigin="anonymous" decoding="async" fetchPriority={i ? 'low' : 'high'} onError={again} style={p.focus && { objectPosition: \`\${p.focus[0] * 100}% \${p.focus[1] * 100}%\` }} />)}</div>
      <div className="pb-foot">
        <h1>{title}</h1>{text && <p>{text}</p>}
        <div className="pb-keys" role="group" aria-label="Pictures">{pictures.map((p, i) => <button key={p.src} type="button" aria-pressed={i === now} onClick={() => setNow(i)}>{p.word}</button>)}{seconds > 0 && !calm && <button type="button" className="pb-pause" aria-label={play ? 'Pause' : 'Play'} onClick={() => setPlay((v) => !v)}><svg viewBox="0 0 20 20" aria-hidden="true">{play ? <path d="M5 3h3.5v14H5zM11.500 3H15v14h-3.500z" /> : <path d="M5 2.500 17 10 5 17.500z" />}</svg></button>}</div>
        {action && <a href={action.href}>{action.label}</a>}
      </div>
    </section>
  );
}

export default PrismBillboard;
`;export{e as default};