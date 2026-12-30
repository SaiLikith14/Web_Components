var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from 'react';
import './MorningMist.css';

/* ---------------------------------- Props --------------------------------- */

export interface MorningMistProps {
  /** Name of the place. It stands behind the towers, short names work best. */
  title?: string;
  text?: string;
  /** One or two sentences that appear in the fog before the name. */
  lines?: string[];
  action?: { label: string; href: string };
  photo?: { src: string; focus: number; outline: [x: number, y: number][] };
  /** Colours of the fog, before and after sunrise. */
  fog?: [night: string, day: string];
  /** How far the section scrolls, in screen heights. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const LINES = ['At six, the valley is gone.', 'By seven, somebody lights the lamps.'];
const FOG: [string, string] = ['#7f8ea3', '#f0d3b4'];
/* \`outline\` is the upper edge of everything that stands in front of the name, in parts of the photo from left to right. */
const PHOTO = {
  src: 'https://images.unsplash.com/photo-1594845222889-c20e5b48fb53?w=2800&q=84&auto=format', focus: 0.41,
  outline: [[0, 0.53], [0.1, 0.565], [0.115, 0.56], [0.131, 0.486], [0.148, 0.562], [0.15, 0.59], [0.2, 0.59], [0.2, 0.58], [0.217, 0.515], [0.22, 0.47], [0.224, 0.515], [0.243, 0.58], [0.252, 0.53], [0.278, 0.466], [0.29, 0.466], [0.308, 0.508], [0.35, 0.508], [0.447, 0.5], [0.447, 0.383], [0.491, 0.377], [0.492, 0.443], [0.53, 0.443], [0.532, 0.473], [0.548, 0.468], [0.574, 0.556], [0.58, 0.597], [0.645, 0.6], [0.68, 0.625], [0.715, 0.6], [0.75, 0.535], [0.8, 0.565], [0.85, 0.61], [0.9, 0.67], [0.95, 0.76], [1, 0.86]] as [number, number][],
};

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto, uFront, uName; uniform vec2 uSize, uMouse; uniform vec4 uRect; uniform float uDpr, uTime, uGo, uLoad, uPush; uniform vec3 uNight, uDay; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7; a *= .5; } return s; }
vec3 shot(vec2 uv) { vec2 c = clamp(uv, .002, .998); return pow(texture(uPhoto, c).rgb, vec3(2.2)); }
void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, q = p / uSize; float unit = min(uSize.x, uSize.y * 1.5), sun = smoothstep(.45, .95, uGo), t = uTime;
  // The hills behind move less than the castle in front.
  vec2 far = (p - uRect.xy) / uRect.zw, near = (p - uRect.xy - vec2(0., uSize.y * .035 * (1. - uGo))) / uRect.zw; vec2 mid = vec2(\${PHOTO.focus}, .55); far = (far - mid) / (1.02 + .03 * uGo) + mid; near = (near - mid) / (1. + .05 * uGo) + mid; near.x += (uMouse.x / uSize.x - .5) * .005; far.x += (uMouse.x / uSize.x - .5) * .005;
  float front = texture(uFront, clamp(near, 0., 1.)).r; vec3 back = shot(far), fore = shot(near);
  // Every lamp in the photo is dark until its moment comes.
  float warm = smoothstep(.05, .24, fore.r - fore.b), when = .36 + .22 * hash(floor(vec2(near.x * 17., 3.))), on = smoothstep(when, when + .03, uGo) * (1. - .35 * exp(-(uGo - when) * 40.) * step(when, uGo) * sin(t * 40.)); vec3 dim = vec3(dot(fore, vec3(.3, .5, .2))) * vec3(.42, .52, .72); fore = mix(fore, mix(dim * .55, fore * (1. + .06 * sin(t * 2.3 + near.x * 40.)), on), warm * (1. - sun * .15)); fore += vec3(1., .5, .16) * warm * on * .16 * (1. - sun);
  vec3 night = vec3(.62, .75, 1.02), day = vec3(1.28, 1.04, .84); vec3 grade = mix(night * .72, day, sun); back *= grade; fore *= mix(grade, vec3(1.), warm * on * .7);
  fore = mix(fore, vec3(.012, .015, .02), smoothstep(.84, 1., near.y)); vec3 mist = mix(uNight * .62, uDay, sun); mist *= .82 + .3 * (1. - q.y); vec2 s = p / unit; float lift = uGo * 1.15, wind = t * .022;
  // Fog, once behind the castle and once in front of it. It sinks and tears open while the visitor scrolls.
  vec2 w = vec2(fbm(s * 1.7 + vec2(wind * 1.4, 0.)), fbm(s * 1.7 + vec2(5.2, -wind))); float f1 = fbm(s * vec2(1.5, 3.1) + w * 1.5 + vec2(wind * 2., 0.)), f2 = fbm(s * vec2(2.1, 4.3) + w * 1.9 + vec2(-wind * 3.6 - uGo * .7, uGo * .5));
  float ground = smoothstep(.12, .95, near.y); float thick = 1. - smoothstep(.12, .82, uGo); vec2 m = (p - uMouse) / unit; float hand = exp(-dot(m, m) * 26.) * uPush;
  float a1 = clamp(thick * 1.22 - .14 + (f1 - .5) * 2.1 * (.3 + thick), 0., .985); float a2 = clamp(thick * 1.2 - .3 + (f2 - .48) * (1.1 + 2.1 * thick) + ground * .62 * (.2 + thick) - thick * smoothstep(.5, .3, near.y) * .16 - lift * .1 - hand * .8, 0., .985);
  float over = smoothstep(0., uRect.y > 1. ? .3 : .02, far.y); vec3 sky = mist * 1.05; back = mix(sky, back, over); vec3 c = mix(back, mist * (.86 + .3 * f1), a1);
  // The name, made of the same light as the fog.
  float name = texture(uName, q).r, rise = smoothstep(.56, .74, uGo - (1. - q.y) * .05 + (f1 - .5) * .18); vec3 ink = mix(vec3(.92, .95, 1.), vec3(1., .97, .9), sun); c = mix(c, ink, name * rise);
  c = mix(c, fore, front); vec3 veil = mist * (.62 + .85 * f2); c = mix(c, veil, a2 * mix(1., .72, front * uGo));
  c += vec3(1., .62, .3) * sun * .1 * pow(max(0., 1. - length((q - vec2(.86, .08)) * vec2(1., 1.2))), 3.); c = mix(c, vec3(.012, .016, .022) + c * .16, smoothstep(.72, 1.12, q.y) * .8 * smoothstep(.25, .8, uGo)); float d = length((q - .5) * vec2(.9, 1.)); c *= 1. - .32 * smoothstep(.35, .85, d); c *= uLoad;
  c = c * (1. + c * .12) / (1. + c * .18); o = vec4(pow(max(c, 0.), vec3(1. / 2.2)) + (hash(gl_FragCoord.xy + fract(t)) - .5) / 90., 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function createMist(root: HTMLElement, stage: HTMLElement, host: HTMLElement, name: HTMLElement, options: { title: string; photo: typeof PHOTO; fog: [string, string]; length: number; calm: boolean; onProgress: (p: number) => void }) {
  const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!context) return null; const gl: WebGL2RenderingContext = context;
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); gl.deleteShader(s); } gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const names = new Map<string, WebGLUniformLocation | null>(), at = (n: string) => { if (!names.has(n)) names.set(n, gl.getUniformLocation(program, n)); return names.get(n) ?? null; };
  const { title, photo, calm, length, onProgress } = options, img = host.querySelector('img')!, stop = new AbortController(), { signal } = stop, pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; for (let i = 0; i < 3; i++) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255])); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v); } gl.uniform1i(at('uPhoto'), 0); gl.uniform1i(at('uFront'), 1); gl.uniform1i(at('uName'), 2);
  (['uNight', 'uDay'] as const).forEach((n, i) => { pen.fillStyle = options.fog[i]!; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; gl.uniform3f(at(n), (d[0]! / 255) ** 2.2, (d[1]! / 255) ** 2.2, (d[2]! / 255) ** 2.2); });
  { const c = pen.canvas; c.width = 2048; c.height = 1024; pen.fillStyle = '#000'; pen.fillRect(0, 0, 2048, 1024); pen.filter = 'blur(1.5px)'; pen.fillStyle = '#fff'; pen.beginPath(); pen.moveTo(-10, 1100); for (const [x, y] of photo.outline) pen.lineTo(x * 2048, y * 1024); pen.lineTo(2060, 1100); pen.fill(); pen.filter = 'none'; gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); }
  let W = 1, H = 1, frame = 0, before = 0, time = calm ? 20 : 0, go = 0, shown = 0, light = calm ? 1 : 0, loaded = false, visible = false, dead = false; const mouse = { x: 0, y: 0, tx: 0, ty: 0, push: 0, to: 0 };

  const write = () => { const css = getComputedStyle(name), b = name.getBoundingClientRect(), a = stage.getBoundingClientRect(), d = Math.min(2, 2600 / W), c = pen.canvas; c.width = Math.round(W * d); c.height = Math.round(H * d); pen.fillStyle = '#000'; pen.fillRect(0, 0, c.width, c.height); pen.fillStyle = '#fff'; pen.textAlign = 'center'; pen.textBaseline = 'alphabetic'; pen.font = \`\${css.fontWeight} \${parseFloat(css.fontSize) * d}px \${css.fontFamily}\`; pen.letterSpacing = \`\${(parseFloat(css.letterSpacing) || 0) * d}px\`; const m = pen.measureText(title), fit = Math.min(1, (W * 0.94 * d) / m.width); pen.save(); pen.translate((b.left - a.left + b.width / 2) * d, (b.top - a.top + b.height * 0.76) * d); pen.scale(fit, fit); pen.fillText(title, 0, 0); pen.restore(); gl.activeTexture(gl.TEXTURE2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); run(); };
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.9e6 / (W * H))), shape = img.naturalWidth ? img.naturalWidth / img.naturalHeight : 2, tall = W / H < 1; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); const h = tall ? Math.max(H * 0.66, (W / shape) * 1.7) : Math.max(H * 1.02, W / shape), w = h * shape, top = tall ? H * 0.17 : (H - h) * 0.4; gl.uniform4f(at('uRect'), clamp(W / 2 - photo.focus * w, W - w, 0), top, w, h); gl.uniform2f(at('uSize'), W, H); gl.uniform1f(at('uDpr'), dpr); root.style.height = \`\${H * (1 + length)}px\`; if (!mouse.tx) { mouse.x = mouse.tx = W / 2; mouse.y = mouse.ty = H / 2; } write(); read(); };
  const read = () => { const b = root.getBoundingClientRect(); go = clamp(-b.top / Math.max(1, (b.height - H) * 0.92)); onProgress(go); };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; if (!loaded && img.complete && img.naturalWidth) { loaded = true; gl.activeTexture(gl.TEXTURE0); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } catch { finish(); return; } size(); }
    if (!calm) time += dt; if (loaded) light = Math.min(1, light + dt / 1.4); shown = calm ? go : shown + (go - shown) * (1 - Math.exp(-dt * 5.5)); const k = 1 - Math.exp(-dt * 5); mouse.x += (mouse.tx - mouse.x) * k; mouse.y += (mouse.ty - mouse.y) * k; mouse.push += (mouse.to - mouse.push) * k; mouse.to *= Math.exp(-dt * 0.7);
    gl.uniform1f(at('uTime'), time); gl.uniform1f(at('uGo'), shown); gl.uniform1f(at('uLoad'), light * light * (3 - 2 * light)); gl.uniform1f(at('uPush'), mouse.push); gl.uniform2f(at('uMouse'), mouse.x, mouse.y); gl.drawArrays(gl.TRIANGLES, 0, 3); if (loaded) root.dataset.begun = ''; if (!calm || !loaded) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : ''; img.addEventListener('load', run, { signal }); addEventListener('scroll', () => { read(); run(); }, { passive: true, signal }); document.fonts.addEventListener('loadingdone', write, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  if (!calm) stage.addEventListener('pointermove', (e) => { const b = stage.getBoundingClientRect(); mouse.tx = e.clientX - b.left; mouse.ty = e.clientY - b.top; if (e.pointerType !== 'touch') mouse.to = 1; }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(stage); const watch = new ResizeObserver(size); watch.observe(stage); size();
  function finish() { if (dead) return; dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.height = ''; delete root.dataset.live; delete root.dataset.begun; } canvas.addEventListener('webglcontextlost', finish);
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

export function MorningMist({ title = 'Castle Morrow', text = 'Twelve rooms above the fog. Breakfast when it lifts.', lines = LINES, action = { label: 'Stay a night', href: '#rooms' }, photo = PHOTO, fog = FOG, length = 2.4, className, style }: MorningMistProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), name = useRef<HTMLHeadingElement>(null), [calm, setCalm] = useState(false), [part, setPart] = useState(0), count = lines.length, key = JSON.stringify([photo, fog]);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (!root.current || !stage.current || !host.current || !name.current) return; const [p, f] = JSON.parse(key) as [typeof PHOTO, [string, string]];
    return createMist(root.current, stage.current, host.current, name.current, { title, photo: p, fog: f, length, calm, onProgress: (v) => setPart(v > 0.62 ? count : Math.min(count - 1, Math.floor((v / 0.56) * count))) }) ?? undefined;
  }, [title, key, length, calm, count]);

  return (
    <section ref={root} className={['mm', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="mm-stage" data-day={part === count ? '' : undefined}>
        <div ref={host} className="mm-view" aria-hidden="true"><img src={photo.src} alt="" crossOrigin="anonymous" decoding="async" onError={again} /></div>
        <h1 ref={name}>{title}</h1>
        {lines.map((l, i) => <p key={l} className="mm-line" data-on={part === i ? '' : undefined}>{l}</p>)}
        <div className="mm-foot" data-on={part === count ? '' : undefined}><p>{text}</p>{action && <a href={action.href}>{action.label}</a>}</div>
      </div>
    </section>
  );
}

export default MorningMist;
`;export{e as default};