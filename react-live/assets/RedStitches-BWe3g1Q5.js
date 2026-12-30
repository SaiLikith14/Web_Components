var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './RedStitches.css';

/* ---------------------------------- Props --------------------------------- */

export interface RedStitchesProps {
  /** The sentence that gets sewn, up to 60 letters. Three to six short words look best. */
  title?: string;
  text?: ReactNode;
  action?: { label: string; href: string };
  /** Colours of the thread and the cloth. */
  thread?: string;
  cloth?: string;
  /** The spool in the corner. \`false\` leaves it out. */
  spool?: boolean;
  /** How far the section scrolls while the needle works, in screen heights. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const PHOTO = 'https://images.unsplash.com/photo-';
const LINEN = \`\${PHOTO}1759185301751-2a8fa1314d7b?rect=0,2200,4320,2700&w=2400&q=82&auto=format\`;
const SPOOL = \`\${PHOTO}1776107486367-27ca403dfcf9?rect=1245,925,3319,2202&w=1000&q=84&auto=format\`;

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
/* uText holds the letters in red, a blurred copy in green, and the number of the letter in blue. */
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uLinen, uText; uniform vec2 uSize, uLight; uniform float uDpr, uWide, uDone, uShape; uniform vec3 uThread, uCloth; uniform vec4 uBox[64]; out vec4 o;
float hash(float n) { return fract(sin(n * 91.345) * 47453.545); }
vec4 look(vec2 p) { return texture(uText, clamp(p / uSize, 0., 1.)); }
const vec2 D = vec2(.9659, -.2588), N = vec2(.2588, .9659);
// 1 where the needle has already been.
float sewn(vec2 c) { ivec2 z = textureSize(uText, 0); int i = int(texelFetch(uText, clamp(ivec2(c / uSize * vec2(z)), ivec2(0), z - 1), 0).b * 255. + .5) - 1; if (i < 0) return 0.; vec4 b = uBox[i]; float at = dot(c - b.xy, N) / b.w; return smoothstep(-.004, .004, uDone - float(i) - at); }
void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; float e = uWide * 3.;
  // The cloth is pulled together a little around the stitches.
  vec2 pull = vec2(look(p + vec2(e, 0.)).g - look(p - vec2(e, 0.)).g, look(p + vec2(0., e)).g - look(p - vec2(0., e)).g) * sewn(p); vec2 uv = (p - uSize * .5 + pull * uWide * 2.2) / max(uSize.x, uSize.y * uShape); uv.y *= uShape; uv += .5;
  vec3 c = pow(texture(uLinen, uv).rgb, vec3(2.2)); c = uCloth * pow(dot(c, vec3(.3, .5, .2)) * 1.1, 1.25); c *= 1. - dot(pull, vec2(.45, .7)) * .32;
  vec4 t = look(p); c = mix(c, vec3(.10, .24, .50), .75 * (1. - smoothstep(.10, .24, abs(t.g - .5))) * smoothstep(.35, .5, fract((p.x + p.y * .7) / (uWide * 3.2)) + .1) * (1. - sewn(p)));
  // Shadow, then the thread itself: one strand after another, each cut off where the letter ends.
  vec2 s = p - vec2(.8, 1.25) * uWide; c *= 1. - .62 * smoothstep(.25, .62, look(s).g) * sewn(s);
  float k = floor(dot(p, N) / uWide), f = fract(dot(p, N) / uWide), r = hash(k); vec2 m = N * (k + .5) * uWide + D * dot(p, D); float ends = (r - .5) * uWide * .9; vec4 a = look(m + D * ends), g0 = look(m - D * e), g1 = look(m + D * e); float on = smoothstep(.38, .62, a.r) * sewn(m); if (on > 0.) {
    float round_ = sqrt(clamp(1. - pow(f * 2. - 1., 2.), 0., 1.)), slope = (g1.g - g0.g), high = smoothstep(.45, 1., a.g); float lit = .30 + .52 * round_ + .34 * high - slope * .55 + (r - .5) * .14; lit *= mix(.72, 1.08, smoothstep(0., .5, 1. - abs(slope)));
    float twist = .5 + .5 * sin((dot(p, D) + f * uWide * 1.6) * 6.2832 / (uWide * 1.5) + r * 20.); lit *= .93 + .09 * twist; float shine = exp(-pow((slope + .10 + (uLight.x - .5) * .35) / .20, 2.)) * pow(round_, 3.); vec3 red = uThread * lit * 1.35 + mix(uThread, vec3(1., .78, .70), .55) * shine * .34; c = mix(c, red, on); }
  vec2 q = p / uSize; c *= 1.05 - .34 * smoothstep(.3, 1.1, length((q - vec2(.32, .30)) * vec2(1., .85))); o = vec4(pow(max(c, 0.), vec3(1. / 2.2)), 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/** Soft copy of the letters. Three passes of a moving average look like a blur and take milliseconds. */
function soften(from: Uint8ClampedArray, w: number, h: number, radius: number) {
  let a = new Float32Array(w * h), b = new Float32Array(w * h); const r = Math.max(1, Math.round(radius)), n = r * 2 + 1; for (let i = 0; i < a.length; i++) a[i] = from[i * 4]!;
  const pass = (lines: number, count: number, line: number, step: number) => { for (let j = 0; j < lines; j++) { const o = j * line; let sum = 0; for (let i = -r; i < count + r; i++) { if (i + r < count) sum += a[o + (i + r) * step]!; if (i - r - 1 >= 0) sum -= a[o + (i - r - 1) * step]!; if (i >= 0 && i < count) b[o + i * step] = sum / n; } } [a, b] = [b, a]; };
  for (let k = 0; k < 3; k++) { pass(h, w, w, 1); pass(w, h, 1, w); } return a;
}

function createStitches(root: HTMLElement, stage: HTMLElement, host: HTMLElement, words: HTMLElement, svg: SVGSVGElement, options: { thread: string; cloth: string; length: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!context) return null; const gl: WebGL2RenderingContext = context;
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); gl.deleteShader(s); } gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const names = new Map<string, WebGLUniformLocation | null>(), at = (n: string) => { if (!names.has(n)) names.set(n, gl.getUniformLocation(program, n)); return names.get(n) ?? null; };
  const { calm, length } = options, img = host.querySelector('img')!, reel = stage.querySelector<HTMLElement>('.rs-spool'), needle = svg.querySelector<SVGGElement>('.rs-needle')!, tail = svg.querySelectorAll<SVGPathElement>('.rs-tail'), loop = svg.querySelectorAll<SVGPathElement>('.rs-loop'), stop = new AbortController(), { signal } = stop, pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
  for (let i = 0; i < 2; i++) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([200, 200, 200, 255])); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT], [gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v); } gl.uniform1i(at('uLinen'), 0); gl.uniform1i(at('uText'), 1);
  ([['uThread', options.thread], ['uCloth', options.cloth]] as const).forEach(([n, color]) => { pen.fillStyle = color; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; gl.uniform3f(at(n), (d[0]! / 255) ** 2.2, (d[1]! / 255) ** 2.2, (d[2]! / 255) ** 2.2); });
  type Letter = { x: number; y: number; h: number; rows: [number, number][] }; let letters: Letter[] = [], W = 1, H = 1, frame = 0, before = 0, time = 0, go = 0, shown = calm ? 1 : 0, loaded = false, visible = false, dead = false; const light = { x: 0.5, to: 0.5 }, tip = { x: 0, y: 0, lift: 0 }; let placed = false, stale = true;

  /** Letters are taken one by one from the real headline, so line breaks and sizes always match. */
  const write = () => {
    const a = stage.getBoundingClientRect(), css = getComputedStyle(words), size = parseFloat(css.fontSize), d = Math.min(2, 2400 / Math.max(W, H)), node = words.firstChild, w = Math.round(W * d), h = Math.round(H * d); if (!node) return; const text = node.textContent ?? '', spots: { c: string; x: number; y: number; w: number; h: number }[] = [], range = document.createRange();
    for (let i = 0; i < text.length && spots.length < 64; i++) { if (!text[i]!.trim()) continue; range.setStart(node, i); range.setEnd(node, i + 1); const b = range.getBoundingClientRect(); spots.push({ c: text[i]!, x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height }); }
    const c = pen.canvas; c.width = w; c.height = h; const font = \`\${css.fontStyle} \${css.fontWeight} \${size * d}px \${css.fontFamily}\`, draw = () => { pen.fillStyle = '#000'; pen.fillRect(0, 0, w, h); pen.fillStyle = '#fff'; pen.font = font; pen.textBaseline = 'alphabetic'; for (const s of spots) { const m = pen.measureText(s.c), up = m.fontBoundingBoxAscent, down = m.fontBoundingBoxDescent; pen.fillText(s.c, s.x * d, (s.y + s.h / 2) * d + (up - down) / 2); } return pen.getImageData(0, 0, w, h); };
    const out = draw(), px = out.data, soft = soften(px, w, h, size * d * 0.022); for (let i = 0; i < px.length; i += 4) { px[i + 1] = soft[i / 4]!; px[i + 2] = 0; }
    // Every letter once more on its own, to find its ends, its width in every row and the pixels that belong to it.
    const boxes = new Float32Array(256), solo = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; letters = spots.map((s, i) => {
      const edge = Math.ceil(size * d * 0.12), x0 = Math.floor(s.x * d) - edge, y0 = Math.floor(s.y * d) - edge, bw = Math.ceil(s.w * d) + edge * 2, bh = Math.ceil(s.h * d) + edge * 2; solo.canvas.width = bw; solo.canvas.height = bh; solo.font = font; solo.lineJoin = 'round'; solo.lineWidth = size * d * 0.13; const m = solo.measureText(s.c), tx = s.x * d - x0, ty = (s.y + s.h / 2) * d + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 - y0; solo.fillStyle = '#fff'; solo.fillText(s.c, tx, ty); const own = solo.getImageData(0, 0, bw, bh).data; solo.strokeStyle = '#fff'; solo.strokeText(s.c, tx, ty); const wide = solo.getImageData(0, 0, bw, bh).data;
      let top = -1, low = 0; const rows: [number, number][] = []; for (let y = 0; y < bh; y++) { let l = -1, r = -1; for (let x = 0; x < bw; x++) { const q = (y * bw + x) * 4 + 3, X = x0 + x, Y = y0 + y; if (own[q]! > 120) { if (l < 0) l = x; r = x; } if (X >= 0 && Y >= 0 && X < w && Y < h) { const n = (Y * w + X) * 4 + 2; if (own[q]! > 20 || (wide[q]! > 60 && !px[n])) px[n] = i + 1; } } if (l >= 0) { if (top < 0) top = y; low = y; } if (top >= 0) rows.push(l < 0 ? rows[rows.length - 1]! : [(x0 + l) / d, (x0 + r) / d]); }
      if (top < 0) { top = low = Math.round(bh / 2); rows.push([s.x, s.x + s.w]); } const mid = s.x + s.w / 2, lean = (s.w / 2) * 0.2588, high = Math.max(4, (low - top) / d); boxes.set([mid, (y0 + top) / d - lean, 0, high * 0.9659 + lean * 2], i * 4); return { x: mid, y: (y0 + top) / d, h: high, rows: rows.slice(0, low - top + 1) };
    });
    gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, px); gl.uniform4fv(at('uBox'), boxes); gl.uniform1f(at('uWide'), Math.max(1.9, size * 0.0185)); placed = false;
  };
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(at('uSize'), W, H); gl.uniform1f(at('uDpr'), dpr); gl.uniform1f(at('uShape'), 1.6); svg.setAttribute('viewBox', \`0 0 \${W} \${H}\`); root.style.height = calm ? '' : \`\${H * (1 + length)}px\`; stale = true; read(); run(); };
  const read = () => { const b = root.getBoundingClientRect(); go = calm ? 1 : clamp(-b.top / Math.max(1, (b.height - H) * 0.9)); };

  /** Needle and loose thread. The point goes from edge to edge of the letter it is working on. */
  const sew = (dt: number, done: number) => {
    const n = letters.length; if (!n) return; const i = Math.min(n - 1, Math.floor(done)), l = letters[i]!, part = clamp(done - i), row = l.rows[Math.min(l.rows.length - 1, Math.floor(part * l.rows.length))] ?? [l.x, l.x], wave = 0.5 - 0.5 * Math.cos(part * l.h * 0.32), ending = done >= n - 0.001, em = Math.min(W, H * 1.4), reach = clamp(em * 0.13, 74, 176);
    const gx = ending ? row[1] + em * 0.03 : row[0] + (row[1] - row[0]) * wave, gy = l.y + part * l.h + (ending ? em * 0.02 : 0), k = placed && !calm ? 1 - Math.exp(-dt * 16) : 1; tip.x += (gx - tip.x) * k; tip.y += (gy - tip.y) * k; tip.lift += ((ending ? 0.2 : Math.abs(2 * wave - 1)) - tip.lift) * k; placed = true;
    const sway = calm ? 0 : Math.sin(time * 1.3) * 1.6, turn = ((-38 + tip.lift * 13 + sway) * Math.PI) / 180, ex = tip.x + Math.cos(turn) * reach * 0.93, ey = tip.y + Math.sin(turn) * reach * 0.93; needle.setAttribute('transform', \`translate(\${tip.x.toFixed(1)} \${tip.y.toFixed(1)}) rotate(\${((turn * 180) / Math.PI).toFixed(2)}) scale(\${(reach / 200).toFixed(3)})\`);
    const fx = row[0] + (row[1] - row[0]) * 0.5, fy = l.y + part * l.h, a = \`M\${fx.toFixed(1)} \${fy.toFixed(1)}C\${(fx - reach * 0.35).toFixed(1)} \${(fy - reach * 0.75).toFixed(1)} \${(ex - reach * 0.5).toFixed(1)} \${(ey - reach * 0.55).toFixed(1)} \${ex.toFixed(1)} \${ey.toFixed(1)}\`; loop.forEach((x) => x.setAttribute('d', a));
    const b = reel?.getBoundingClientRect(), z = stage.getBoundingClientRect(), sx = b && b.width ? b.left - z.left + b.width * 0.5 : W + 40, sy = b && b.width ? b.top - z.top + b.height * 0.24 : H * 0.7, gap = Math.hypot(sx - ex, sy - ey), wind = calm ? 0 : Math.sin(time * 0.9) * gap * 0.03; const t = \`M\${ex.toFixed(1)} \${ey.toFixed(1)}C\${(ex + gap * 0.28).toFixed(1)} \${(ey - gap * 0.22 + wind).toFixed(1)} \${(sx + gap * 0.12 + wind).toFixed(1)} \${(sy - gap * 0.62).toFixed(1)} \${sx.toFixed(1)} \${sy.toFixed(1)}\`; tail.forEach((x) => x.setAttribute('d', t)); if (reel) reel.style.rotate = \`\${(Math.sin(done * 5) * 2.2).toFixed(2)}deg\`;
  };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; if (!loaded && img.complete && img.naturalWidth) { loaded = true; gl.activeTexture(gl.TEXTURE0); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } catch { finish(); return; } }
    if (stale) { stale = false; write(); } if (!calm) time += dt; const goal = calm ? 1 : 0.07 + 0.93 * go; if (loaded) shown = calm ? 1 : shown + (goal - shown) * (1 - Math.exp(-dt * 5)); if (goal - shown < 0.0004 && shown < goal) shown = goal; light.x += (light.to - light.x) * (1 - Math.exp(-dt * 4)); const done = shown * letters.length; gl.uniform1f(at('uDone'), done >= letters.length ? 999 : done); gl.uniform2f(at('uLight'), light.x, 0.5); gl.drawArrays(gl.TRIANGLES, 0, 3); sew(dt, done); if (loaded) root.dataset.begun = ''; if (!calm || !loaded) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : ''; img.addEventListener('load', run, { signal }); addEventListener('scroll', () => { read(); run(); }, { passive: true, signal }); document.fonts.addEventListener('loadingdone', () => { stale = true; run(); }, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); if (!calm) stage.addEventListener('pointermove', (e) => { light.to = e.clientX / W; }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(stage); const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { stage.querySelectorAll('img').forEach((x) => { x.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root); const watch = new ResizeObserver(size); watch.observe(stage); size();
  function finish() { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.height = ''; delete root.dataset.live; delete root.dataset.begun; } canvas.addEventListener('webglcontextlost', finish);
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

export function RedStitches({ title = 'Made slowly, by two hands', text = 'Shirts, sheets and tablecloths from a workshop of six people. Every piece is signed inside the hem.', action = { label: 'See the workshop', href: '#workshop' }, thread = '#d3121b', cloth = '#c9dbe6', spool = true, length = 2, className, style }: RedStitchesProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), words = useRef<HTMLHeadingElement>(null), svg = useRef<SVGSVGElement>(null), [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => { if (!root.current || !stage.current || !host.current || !words.current || !svg.current) return; return createStitches(root.current, stage.current, host.current, words.current, svg.current, { thread, cloth, length, calm }) ?? undefined; }, [title, thread, cloth, length, calm, spool]);

  return (
    <section ref={root} className={['rs', className].filter(Boolean).join(' ')} style={{ '--_thread': thread, '--_cloth': cloth, ...style } as CSSProperties}>
      <div ref={stage} className="rs-stage">
        <div ref={host} className="rs-view" aria-hidden="true"><img src={LINEN} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
        <h2 ref={words}>{title}</h2>
        <div className="rs-foot">{text && <p>{text}</p>}{action && <a href={action.href}>{action.label}</a>}</div>
        {spool && <div className="rs-spool" aria-hidden="true"><img src={SPOOL} alt="" loading="lazy" decoding="async" onError={again} /></div>}
        <svg ref={svg} className="rs-tools" aria-hidden="true">
          <defs><linearGradient id="rs-steel" x1="0" y1="-5" x2="0" y2="5" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#f7fafc" /><stop offset=".35" stopColor="#c3ccd3" /><stop offset=".6" stopColor="#68737c" /><stop offset="1" stopColor="#aab4bb" /></linearGradient></defs>
          <g className="rs-shade"><path className="rs-tail" /><path className="rs-loop" /></g>
          <path className="rs-tail" /><g className="rs-needle"><path fillRule="evenodd" fill="url(#rs-steel)" d="M0 0L60-3.4L176-4.6Q200-4.8 200 0Q200 4.8 176 4.6L60 3.4ZM174-1.5Q171 0 174 1.5H193Q196 0 193-1.5Z" /></g><path className="rs-loop" />
        </svg>
      </div>
    </section>
  );
}

export default RedStitches;
`;export{e as default};