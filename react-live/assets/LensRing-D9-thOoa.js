var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from 'react';
import './LensRing.css';

/* ---------------------------------- Props --------------------------------- */

export interface LensPicture {
  /** One short word, it is also engraved on the ring. */
  name: string;
  text: string;
  src: string;
  alt: string;
  href?: string;
  /** The point in the middle of the lens, from 0 to 1. */
  focus?: [x: number, y: number];
  /** 1 fills the lens, 1.5 is closer. */
  zoom?: number;
  /** Colour of the page, dark or light. */
  color: string;
  /** Colour of the text on it. */
  ink?: string;
}

export interface LensRingProps {
  title?: string;
  /** Three to eight pictures. */
  pictures?: LensPicture[];
  linkLabel?: string;
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const url = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=1600&q=82&auto=format\`;
const PICTURES: LensPicture[] = [
  { name: 'Ember', text: 'Glowing steps around a cool blue drum.', src: url('1632286988262-dee7280ee48a'), alt: 'Orange spiral stairs seen from above', href: '#ember', focus: [0.5, 0.5], color: '#c23a12' },
  { name: 'Honeycomb', text: 'Six corners on every floor, all the way down.', src: url('1548318281-7da3085ce691'), alt: 'Blue six-sided stairwell', href: '#honeycomb', focus: [0.5, 0.5], color: '#1b5c86' },
  { name: 'Conch', text: 'Plaster and oak, curled up like a shell.', src: url('1548162132-e5c70b95fd1d'), alt: 'Cream spiral stairs', href: '#conch', focus: [0.5, 0.5], zoom: 1.2, color: '#e9d3a8', ink: '#22170a' },
  { name: 'Keyhole', text: 'White curves with a garden at the bottom.', src: url('1507097489474-c9212a8f8597'), alt: 'White spiral stairs with plants below', href: '#keyhole', focus: [0.55, 0.5], color: '#2c6b3a' },
  { name: 'Husk', text: 'Old stone that opens to the sky.', src: url('1598884234036-6adb303b8247'), alt: 'Stone spiral stairs seen from below', href: '#husk', focus: [0.5, 0.5], color: '#6b5232' },
  { name: 'Snail', text: 'A narrow railing that never lets go.', src: url('1448454050639-2f8d4bf26975'), alt: 'Grey and gold spiral stairs', href: '#snail', focus: [0.47, 0.52], zoom: 1.2, color: '#3d3947' },
];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto, uNames; uniform vec2 uSize, uMid, uFocus, uFit, uEye; uniform vec3 uBack; uniform float uDpr, uR, uTurn, uOpen, uSpin; out vec4 o;
const float PI = 3.14159265, TAU = 6.2831853;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float band(float r, float a, float b, float e) { return smoothstep(a - e, a + e, r) * smoothstep(b + e, b - e, r); }
float brushed(float t) { return .5 + .5 * pow(abs(cos(t + .62)), 5.) + .32 * pow(abs(cos(t - 1.1)), 18.) + .18 * pow(abs(cos(t - .2)), 40.); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, p = (px - uMid) / uR; float r = length(p), t = atan(p.y, p.x), e = .75 / uR; vec2 light = normalize(vec2(-.55, -.83));
  vec3 c = uBack * (1.06 - .22 * length((px - uSize * vec2(.3, .2)) / uSize)); vec2 q = p - vec2(.035, .085); c *= 1. - .62 * smoothstep(1.16, .9, length(q)); c *= 1. - .3 * smoothstep(1.5, .9, length(p - vec2(.07, .2)));
  if (r < 1. + e) {
    vec3 k = vec3(0.); vec2 n = p / max(r, 1e-4); float side = dot(n, light), a = t - uTurn;
    if (r > .855) { // rubber with ridges
      float f = fract(a / TAU * 120.) - .5, ridge = smoothstep(.36, .24, abs(f)), slope = smoothstep(.2, .34, abs(f)) * sign(f) * ridge; vec2 across = vec2(-n.y, n.x); float edge = smoothstep(.855, .885, r) * smoothstep(1., .955, r); float lit = .5 + .5 * dot(across, light) * slope * 2. + .35 * side * (1. - edge); k = vec3(.052, .052, .056) * (.35 + .75 * ridge) * (.7 + .9 * lit); k += .05 * ridge * edge * pow(max(0., side * .5 + .5), 2.); k *= .55 + .45 * edge; k *= .92 + .16 * hash(floor(p * uR * 1.4)); }
    else if (r > .715) { // engraved ring
      float u = a / TAU + .25, v = 1. - (r - .715) / .14; vec4 w = textureLod(uNames, vec2(fract(u), v), 0.); float gloss = brushed(t); k = vec3(.022, .022, .025) * (1. + 1.6 * gloss) ; vec2 off = light * .0016; float ink = w.r; vec3 paint = mix(vec3(.93, .92, .88), vec3(1., .42, .08), w.g); k = mix(k, paint * (.62 + .3 * gloss), ink); k *= .6 + .4 * band(r, .727, .845, .008); k += .16 * band(r, .7175, .7195, .001) * gloss + .1 * band(r, .8495, .852, .001) * gloss; }
    else if (r > .665) { // bright metal rim
      float h = (r - .69) / .025; k = vec3(.82, .82, .84) * brushed(t) * (.42 + .4 * max(0., side * -h) + .3 * (1. - h * h)); k *= .85 + .15 * sin(r * uR * 2.4); }
    else if (r > .585) { // the barrel goes down in steps
      float s = (r - .585) / .08, st = fract(s * 7.); k = vec3(.03) * (.25 + 1.1 * smoothstep(.75, 1., st) * (.4 + .6 * max(0., -side)) + .5 * s); }
    if (r < .5865) {
      float g = r / .585; vec2 s = p / .585; float bend = 1. - .16 * (1. - g * g); vec2 v = s * bend; float ca = cos(uSpin), sa = sin(uSpin); v = mat2(ca, sa, -sa, ca) * v; vec2 uv = uFocus + v * uFit; vec2 split = v * uFit * .006 * g * g; vec3 photo = vec3(texture(uPhoto, uv + split).r, texture(uPhoto, uv).g, texture(uPhoto, uv - split).b); photo = pow(photo, vec3(2.2)) * 1.12 * (1. - .62 * smoothstep(.72, 1.04, g)); k = photo;
      float hole = uOpen * 1.03, blade = TAU / 9.; if (g > hole) { float phi = t + 1.9 * uOpen - acos(clamp(hole / g, 0., 1.)), n0 = phi / blade, id = floor(n0), f = n0 - id; float dir = id * blade + 1.2; vec3 steel = vec3(.075, .078, .085) * (.5 + 1.1 * pow(.5 + .5 * cos(dir - 2.2), 3.)); float d = f * blade * g; steel *= .32 + .68 * smoothstep(0., .13, d); steel += .13 * smoothstep(.014, .0, blade * g - d) ; steel *= .9 + .2 * hash(vec2(floor(dot(p, vec2(cos(dir), sin(dir))) * uR * 1.6), id)); steel *= 1. - .35 * g; k = mix(k, steel, smoothstep(hole, hole + 2.2 * e, g)); } else k *= 1. - .45 * smoothstep(.1, 0., hole - g) * step(uOpen, .97);
      vec2 eye = uEye * .05; vec2 w = s - vec2(-.36, -.42) - eye; w = mat2(.88, -.47, .47, .88) * w; w.x += w.y * w.y * .35; vec2 b = abs(w) - vec2(.17, .25); float win = smoothstep(.05, -.02, max(b.x, b.y)) * smoothstep(.0, .012, abs(w.x) - .004) * smoothstep(.0, .012, abs(w.y + .02) - .004); k += win * vec3(.42, .5, .6) * .17 * (1. - .4 * w.y); vec2 z = s - vec2(.44, .5) + eye * 1.6; k += smoothstep(.12, .0, length(z) - .07) * vec3(.26, .1, .42) * .24; z = s - vec2(.2, .24) + eye; k += smoothstep(.05, .0, abs(length(z) - .1)) * vec3(.05, .3, .2) * .14; float arc = band(length(s - eye * .4 - vec2(.05, .07)), .87, .93, .025); k += arc * pow(max(0., dot(normalize(s), -light)), 5.) * vec3(.35, .22, .55) * .5; arc = band(length(s + vec2(.02, .03)), .93, .965, .012); k += arc * pow(max(0., dot(normalize(s), light)), 4.) * vec3(.5, .62, .7) * .5; }
    c = mix(c, k, smoothstep(1. + e, 1. - e, r));
  }
  vec2 m = (px - uMid) / uR - vec2(0., -1.035); float tri = max(abs(m.x) * 1.7 + m.y * .9, -m.y) - .02; c = mix(c, vec3(1., .38, .05), smoothstep(e, -e, tri)); // the mark
  c = pow(c, vec3(1. / 2.2)); o = vec4(c + (hash(gl_FragCoord.xy) - .5) / 255., 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (v: number) => { const x = clamp(v); return x * x * (3 - 2 * x); }, TAU = Math.PI * 2;

function createLens(root: HTMLElement, stage: HTMLElement, host: HTMLElement, spot: HTMLElement, options: { pictures: LensPicture[]; length: number; calm: boolean; onShow: (i: number) => void }) {
  const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!context) return null; const gl: WebGL2RenderingContext = context;
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); gl.deleteShader(s); } gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const seenAt = new Map<string, WebGLUniformLocation | null>(), at = (n: string) => { if (!seenAt.has(n)) seenAt.set(n, gl.getUniformLocation(program, n)); return seenAt.get(n) ?? null; }; gl.uniform1i(at('uPhoto'), 0); gl.uniform1i(at('uNames'), 1);
  const { pictures, calm, onShow } = options, N = pictures.length, imgs = [...host.querySelectorAll('img')], stop = new AbortController(), { signal } = stop, pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, jobs = new Set(pictures.map((_, i) => i)), shapes = pictures.map(() => 1.5), backs = pictures.map((p) => { pen.fillStyle = p.color; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; return [0, 1, 2].map((k) => (d[k]! / 255) ** 2.2); });
  const make = (unit: number) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 20, 24, 255])); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, unit ? gl.REPEAT : gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, unit ? gl.CLAMP_TO_EDGE : gl.MIRRORED_REPEAT); return t; }, photos = pictures.map(() => make(0)); make(1);
  let W = 1, H = 1, dpr = 1, cx = 0, cy = 0, R = 1, frame = 0, before = 0, pos = 0, shut = calm ? 1 : 0, visible = false, dead = false, shown = -1, ex = 0, ey = 0, gx = 0, gy = 0; const back = [...backs[0]!];

  /** The names go round the ring, with short lines between them. */
  const engrave = () => { const g = pen, w = 4096, h = 114, css = getComputedStyle(root.querySelector('h2')!); g.canvas.width = w; g.canvas.height = h; g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < N; i++) for (const o of [0, -w]) { const x = (i / N) * w + (i === 0 ? -o : 0); if (i > 0 && o) continue; g.fillStyle = '#f00'; g.font = \`700 62px \${css.fontFamily}\`; const t = pictures[i]!.name.toUpperCase(), tw = g.measureText(t).width + 60; g.fillText(t, x, h / 2 + 4); const gap = w / N; for (let k = 1; k < 12; k++) { const d = (k / 12) * gap; if (d < tw / 2 || gap - d < 330) continue; g.fillStyle = k === 6 ? '#ff0' : '#f00'; g.fillRect(x + d - 2.5, h * 0.28, 5, k % 3 === 0 ? h * 0.44 : h * 0.24); } } gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, g.canvas); run(); };
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); const a = stage.getBoundingClientRect(), b = spot.getBoundingClientRect(); cx = b.left - a.left + b.width / 2; cy = b.top - a.top + b.height / 2; R = b.width / 2; dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); if (!calm) root.style.height = \`\${Math.round(H + H * 0.72 * (N - 1) * options.length)}px\`; run(); };
  const upload = (i: number) => { const img = imgs[i]; if (!img?.complete || !img.naturalWidth) return false; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, photos[i]!); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); shapes[i] = img.naturalWidth / img.naturalHeight; } catch { /* stays dark */ } return true; };
  const track = () => { const r = root.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - H)) * (N - 1); };
  let picked = 0;
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; for (const i of [...jobs].sort((a, b) => Math.abs(a - pos) - Math.abs(b - pos))) if (upload(i)) { jobs.delete(i); break; }
    const goal = calm ? picked : track(); pos += (goal - pos) * (calm ? 1 : 1 - Math.exp(-dt * 8)); if (Math.abs(goal - pos) < 0.0005) pos = goal; const base = Math.floor(pos), f = ease((pos - base - 0.22) / 0.56), p = base + f, i = clamp(Math.round(p), 0, N - 1), ready = !jobs.has(i); shut += ((ready ? 1 : 0) - shut) * (calm ? 1 : 1 - Math.exp(-dt * 3.2)); if (Math.abs((ready ? 1 : 0) - shut) < 0.002) shut = ready ? 1 : 0; const open = ease(Math.abs(p - i - (p > i ? 0.5 : -0.5)) * 2.1) * shut;
    if (i !== shown) { shown = i; onShow(i); } gx += (ex - gx) * (1 - Math.exp(-dt * 5)); gy += (ey - gy) * (1 - Math.exp(-dt * 5)); let far = 0; for (let k = 0; k < 3; k++) { const want = backs[i]![k]!; back[k]! += (want - back[k]!) * (calm ? 1 : 1 - Math.exp(-dt * 5)); far += Math.abs(want - back[k]!); }
    const pic = pictures[i]!, a = shapes[i]!, z = 0.5 / (pic.zoom ?? 1), fit = a > 1 ? [z / a, z] : [z, z * a], local = p - i; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, photos[i]!); gl.uniform2f(at('uSize'), W, H); gl.uniform2f(at('uMid'), cx, cy); gl.uniform2f(at('uFocus'), ...(pic.focus ?? [0.5, 0.5])); gl.uniform2f(at('uFit'), fit[0]!, fit[1]!); gl.uniform2f(at('uEye'), gx, gy); gl.uniform3f(at('uBack'), back[0]!, back[1]!, back[2]!); gl.uniform1f(at('uDpr'), dpr); gl.uniform1f(at('uR'), R); gl.uniform1f(at('uTurn'), (-p / N) * TAU); gl.uniform1f(at('uOpen'), open); gl.uniform1f(at('uSpin'), local * 1.9 + (pos - i) * 0.25); gl.drawArrays(gl.TRIANGLES, 0, 3); if (ready && root.dataset.begun === undefined) root.dataset.begun = '';
    if (jobs.size || pos !== goal || shut !== (ready ? 1 : 0) || far > 0.002 || Math.abs(ex - gx) + Math.abs(ey - gy) > 0.004) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : ''; addEventListener('scroll', run, { signal, passive: true }); imgs.forEach((q) => q.addEventListener('load', run, { signal })); document.fonts.addEventListener('loadingdone', engrave, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  if (!calm) stage.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const b = stage.getBoundingClientRect(); ex = clamp((e.clientX - b.left - cx) / R, -1.5, 1.5); ey = clamp((e.clientY - b.top - cy) / R, -1.5, 1.5); run(); }, { signal });
  spot.addEventListener('pointerdown', (e) => { if (e.button || e.pointerType === 'touch') return; e.preventDefault(); const angle = (q: PointerEvent) => { const b = spot.getBoundingClientRect(); return Math.atan2(q.clientY - b.top - b.height / 2, q.clientX - b.left - b.width / 2); }, off = new AbortController(); let last = angle(e), sum = calm ? picked : track(), moved = 0; const from = scrollY - (calm ? 0 : (track() / Math.max(1, N - 1)) * (root.offsetHeight - H)); spot.dataset.held = '';
    const set = (v: number, smooth = false) => { if (calm) { picked = clamp(Math.round(v), 0, N - 1); run(); } else scrollTo({ top: from + (clamp(v, 0, N - 1) / (N - 1)) * (root.offsetHeight - H), behavior: smooth ? 'smooth' : 'instant' }); };
    addEventListener('pointermove', (q) => { const a = angle(q); let d = a - last; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; last = a; moved += Math.abs(d); sum = clamp(sum - (d / TAU) * N, 0, N - 1); if (moved > 0.02) set(sum); }, { signal: off.signal }); for (const k of ['pointerup', 'pointercancel'] as const) addEventListener(k, () => { off.abort(); delete spot.dataset.held; if (moved > 0.02) set(Math.round(sum), true); }, { signal: off.signal }); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root); const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { imgs.forEach((q) => { q.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root); const watch = new ResizeObserver(size); watch.observe(stage); watch.observe(spot); size(); engrave();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); for (const k of ['live', 'begun']) delete root.dataset[k]; }; canvas.addEventListener('webglcontextlost', finish);
  return { go(i: number) { if (calm) { picked = i; run(); return; } const r = root.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (i / Math.max(1, N - 1)) * (r.height - H), behavior: 'smooth' }); }, destroy() { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function LensRing({ title = 'Six ways to go upstairs', pictures = PICTURES, linkLabel = 'See the staircase', length = 1, className, style }: LensRingProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), spot = useRef<HTMLDivElement>(null), lens = useRef<ReturnType<typeof createLens>>(null), [calm, setCalm] = useState(false), [now, setNow] = useState(0), key = JSON.stringify(pictures), ink = pictures[now]?.ink ?? '#fff';
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (!root.current || !stage.current || !host.current || !spot.current) return;
    lens.current = createLens(root.current, stage.current, host.current, spot.current, { pictures: JSON.parse(key) as LensPicture[], length: clamp(length, 0.5, 4), calm, onShow: setNow });
    return () => { lens.current?.destroy(); lens.current = null; };
  }, [key, length, calm]);

  return (
    <section ref={root} className={['lr', className].filter(Boolean).join(' ')} style={{ '--_ink': ink, '--_back': pictures[now]?.color, ...style } as CSSProperties}>
      <div ref={stage} className="lr-stage">
        <div ref={host} className="lr-view" aria-hidden="true">{pictures.map((p) => <img key={p.src} src={p.src} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} />)}</div>
        <h2>{title}</h2>
        <div ref={spot} className="lr-spot" />
        <ol>{pictures.map((p, i) => <li key={p.name} data-now={i === now ? '' : undefined}><h3>{p.name}</h3><p>{p.text}</p>{p.href && <a href={p.href}>{linkLabel}<span className="lr-hide">: {p.name}</span></a>}</li>)}</ol>
        <nav aria-label={title}>{pictures.map((p, i) => <button key={p.name} type="button" aria-label={p.name} aria-current={i === now ? 'true' : undefined} onClick={() => lens.current?.go(i)} />)}</nav>
      </div>
    </section>
  );
}

export default LensRing;
`;export{e as default};