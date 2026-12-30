var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './MarbleVoices.css';

/* ---------------------------------- Props --------------------------------- */

export interface Voice {
  /** One or two short sentences. */
  quote: string;
  name: string;
  /** A second line under the name, such as a room or a job. */
  role?: ReactNode;
  /** A portrait on a black background. */
  src: string;
  srcSet?: string;
  alt: string;
  /** Middle of the head, and its height as a part of the photo: x, y, height, each from 0 to 1. */
  head: [x: number, y: number, height: number];
  /** Where the portrait stands. Without it, left and right take turns. */
  side?: 'left' | 'right';
  /** The two coloured lights on the portrait. */
  lights?: [left: string, right: string];
}

export interface MarbleVoicesProps {
  title?: ReactNode;
  action?: { label: string; href: string };
  /** Three to seven voices. */
  voices?: Voice[];
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => ({ src: \`https://images.unsplash.com/photo-\${id}?w=1600&q=80&auto=format\`, srcSet: [900, 1600, 2400].map((w) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=80&auto=format \${w}w\`).join(', ') });
const VOICES: Voice[] = [
  { quote: 'Five hundred years, and still nobody has brought me a shirt.', name: 'The shepherd boy', role: 'Room 12', ...photo('1734572050270-01ca92a2d0a4'), alt: 'Marble head of a curly young man looking to the side', head: [0.43, 0.43, 0.74], lights: ['#ff9d5c', '#5b7dff'] },
  { quote: 'My left side, please. No, my other left.', name: 'The young king', role: 'Room 7', ...photo('1749747095422-42920cfe1bf0'), alt: 'Marble head with long wavy hair, looking up', head: [0.49, 0.5, 0.36], lights: ['#ff5e9c', '#46e0c4'] },
  { quote: 'You whisper. I am stone, not deaf.', name: 'The emperor', role: 'Room 4', ...photo('1560686930-c9f0bc1807cc'), alt: 'Marble bust of a frowning man with a short beard', head: [0.44, 0.5, 0.86], lights: ['#ffd166', '#e0453a'] },
  { quote: 'Everybody looks at the crown. It is the lace that took a year.', name: 'The queen', role: 'Staircase', ...photo('1755323183792-41b9898a2593'), alt: 'Marble bust of a queen with a small crown', head: [0.52, 0.385, 0.3], lights: ['#7fc8ff', '#b06bff'] },
  { quote: 'Come on a Thursday night. We are better in the dark.', name: 'The philosopher', role: 'Room 9', ...photo('1727407467512-5093b3ac99b4'), alt: 'Marble bust of a bearded man in armour', head: [0.46, 0.44, 0.46], lights: ['#a8f06a', '#ff8f4a'] },
];

/* --------------------------------- Shaders -------------------------------- */

/* A portrait is measured from the middle of its head, in heads: g. Grains of the same g fly from one portrait to the next. */
const COMMON = \`#version 300 es
precision highp float;
uniform sampler2D uA, uB; uniform vec4 uHeadA, uHeadB, uPlace; uniform vec3 uLightA[2], uLightB[2]; uniform vec2 uSize, uHand; uniform float uHeadSize, uDpr, uTime, uStep, uFirst;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float leave(vec2 g) { return .46 * clamp(.62 * noise(g * 3.1 + 5.) + .26 * noise(g * 11.) + .22 * (g.y + .7) / 1.7 - .04, 0., 1.); } // when a grain sets off
float stone(vec3 c) { float l = dot(c, vec3(.3, .55, .15)); return smoothstep(.045, .95, l) * 1.12; }
float room(vec2 g, vec2 uv) { vec2 e = smoothstep(vec2(0), vec2(.07, .04), uv) * smoothstep(vec2(0), vec2(.07, .04), 1. - uv); return e.x * e.y * smoothstep(1.16, .62, length(g * vec2(1., g.y > 0. ? .92 : 1.2))); } // the photo fades into the dark
float shadow(vec2 px) { return mix(1., .25, smoothstep(uSize.y - 130., uSize.y - 20., px.y)) * (uSize.x < uSize.y * .85 ? mix(1., .16, smoothstep(.45, .56, px.y / uSize.y)) : 1.); } // quiet ground for the words
vec3 lit(float l, float slope, vec2 g, vec3 a, vec3 b) { float k = smoothstep(-.55, .55, g.x * .9 + slope * 1.9 - uHand.x * 1.1); vec3 c = mix(a, b, k); return mix(c * l * 1.18, vec3(1., .97, .92) * l, smoothstep(.55, 1.15, l) * .72); }
\`;
const VERTEX = \`\${COMMON}void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`\${COMMON}out vec4 o;
vec3 bust(sampler2D m, vec4 head, vec2 c, vec3 a, vec3 b, vec2 px, bool old) {
  vec2 g = (px - c) / uHeadSize; if (abs(g.x) > 1.3 || abs(g.y) > 1.3) return vec3(0); vec2 k = vec2(head.z / head.w, head.z), uv = head.xy + g * k; float deep = stone(textureLod(m, uv, 5.).rgb);
  uv -= uHand * k * .05 * deep; float l = stone(textureLod(m, uv, 0.).rgb), s = stone(textureLod(m, uv + vec2(.03, 0) * k, 3.5).rgb) - stone(textureLod(m, uv - vec2(.03, 0) * k, 3.5).rgb), t = leave(g), on = old ? smoothstep(.004, -.004, uStep - t) : smoothstep(-.004, .02, uStep - t - .5);
  float edge = old ? smoothstep(.05, 0., t - uStep) * step(.0001, uStep) : 0.; return lit(l, s, g, a, b) * room(g, uv) * on * (1. + edge * .9);
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; vec3 c = vec3(0); if (uFirst < .5) c += bust(uA, uHeadA, uPlace.xy, uLightA[0], uLightA[1], px, true); if (uStep > .49) c += bust(uB, uHeadB, uPlace.zw, uLightB[0], uLightB[1], px, false);
  float d = smoothstep(.2, .8, uStep); vec2 m = mix(uPlace.xy, uPlace.zw, d); float h = length((px - m) / uHeadSize * vec2(.8, 1.)); vec3 haze = mix(mix(uLightA[0], uLightA[1], px.x / uSize.x), mix(uLightB[0], uLightB[1], px.x / uSize.x), d); c += vec3(.024, .021, .028) + haze * .075 * exp(-h * h * 1.3) * (.7 + .6 * noise(px * .004 + vec2(uTime * .06, uTime * .03)));
  c *= shadow(px); o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .022, 1.);
}\`;
const GRAINS = 430;
const GRAIN_VERTEX = \`\${COMMON}out vec3 vColor; out float vSoft;
vec2 wind(vec2 p) { float e = .1; return vec2(noise(p + vec2(0, e)) - noise(p - vec2(0, e)), noise(p - vec2(e, 0)) - noise(p + vec2(e, 0))) / e; }
void main() {
  const int N = \${GRAINS}; gl_Position = vec4(9., 9., 0., 1.); gl_PointSize = 1.; vColor = vec3(0); vSoft = 0.;
  if (gl_VertexID >= N * N) { // dust that hangs in the light
    float i = float(gl_VertexID - N * N), a = hash(vec2(i, 1.7)), b = hash(vec2(i, 9.1)), z = hash(vec2(i, 4.3)); vec2 p = fract(vec2(a, b) + vec2(.012 * sin(uTime * .3 + i) + uTime * .006 * (z - .3), -uTime * .009 * (.3 + z))) * uSize - uHand * 50. * z; vec2 c = mix(uPlace.xy, uPlace.zw, smoothstep(.2, .8, uStep));
    vColor = mix(uLightB[0], vec3(1), .5) * .5 * exp(-pow(length(p - c) / uHeadSize, 2.) * 1.2) * (.4 + .6 * sin(uTime * (.4 + z) + i)); gl_PointSize = (1.2 + 3.4 * z * z) * uDpr; vSoft = 1.; vec2 q = p / uSize * 2. - 1.; gl_Position = vec4(q.x, -q.y, 0., 1.); return;
  }
  vec2 cell = vec2(gl_VertexID % N, gl_VertexID / N), jit = vec2(hash(cell), hash(cell + 7.3)), g = (cell + jit) / float(N) * vec2(2.1, 1.85) - vec2(1.05, .8); float t = leave(g), s = (uStep - t) / .5; if (s <= 0. || s >= 1.) return;
  vec2 ka = vec2(uHeadA.z / uHeadA.w, uHeadA.z), kb = vec2(uHeadB.z / uHeadB.w, uHeadB.z), ua = uHeadA.xy + g * ka, ub = uHeadB.xy + g * kb; float la = stone(textureLod(uA, ua, 1.).rgb) * room(g, ua) * (1. - uFirst), lb = stone(textureLod(uB, ub, 1.).rgb) * room(g, ub); if (max(la, lb) < .05) return;
  float e = s * s * (3. - 2. * s), arc = sin(3.14159 * s); vec2 from = mix(uPlace.xy + g * uHeadSize, uSize * vec2(jit.x * 1.4 - .2, 1.05 + jit.y * .3), uFirst), p = mix(from, uPlace.zw + g * uHeadSize, e);
  p += (wind(g * 1.7 + vec2(uStep * 1.6, 3.)) * .22 + wind(g * 5. + jit * .5 + uStep * 2.) * .07 + vec2(0., -.22 + .3 * jit.y)) * arc * uHeadSize;
  vec3 a = lit(la, 0., g, uLightA[0], uLightA[1]), b = lit(lb, 0., g, uLightB[0], uLightB[1]); vColor = mix(a, b, e) * mix(1., .75 + .7 * jit.x, arc) * smoothstep(0., .04, s) * smoothstep(1., .97, s) * mix(1., shadow(p), .7); gl_PointSize = max(1., uHeadSize * 2.1 / float(N) * mix(1.15, .55 + .9 * jit.y * jit.y, arc)) * uDpr; vec2 q = p / uSize * 2. - 1.; gl_Position = vec4(q.x, -q.y, 0., 1.);
}\`;
const GRAIN_FRAGMENT = \`#version 300 es
precision highp float; in vec3 vColor; in float vSoft; out vec4 o; void main() { float d = length(gl_PointCoord - .5) * 2.; o = vec4(vColor * mix(step(d, 1.2), smoothstep(1., 0., d), vSoft), 0.); }\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function createVoices(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { voices: Voice[]; length: number }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const build = (v: string, f: string) => { const p = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); if (gl.getProgramParameter(p, gl.LINK_STATUS)) return p; console.error(gl.getProgramInfoLog(p) || 'The portraits could not be drawn'); return null; };
  const walls = build(VERTEX, FRAGMENT), grains = build(GRAIN_VERTEX, GRAIN_FRAGMENT); if (!walls || !grains) return () => {};
  gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0.02, 0.018, 0.024, 1);
  const places = [walls, grains].map(() => new Map<string, WebGLUniformLocation | null>()), paint = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, rgb = (c: string) => { paint.fillStyle = c; paint.fillRect(0, 0, 1, 1); const d = paint.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255]; };
  const { voices } = options, count = voices.length, lights = voices.map((v) => new Float32Array((v.lights ?? ['#ffb070', '#6b86ff']).flatMap(rgb))), left = voices.map((v, i) => (v.side ? v.side === 'left' : i % 2 === 0)), items = Array.from(stage.querySelectorAll<HTMLElement>('.mv-voices > li')), imgs = items.map((i) => i.querySelector('img')!), tex: (WebGLTexture | null)[] = voices.map(() => null), stop = new AbortController(), { signal } = stop;
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, at = -1, active = -1;
  const hand = { x: 0, y: 0, tx: 0, ty: 0 };

  const upload = () => { // one photo a frame
    const i = imgs.findIndex((m, k) => !tex[k] && m.complete && m.naturalWidth && !m.dataset.failed); if (i < 0) return; const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgs[i]!); } catch { imgs[i]!.dataset.failed = ''; gl.deleteTexture(t); return; }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); tex[i] = t;
  };
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); root.style.height = \`\${Math.round(H * (1 + (count - 1) * 0.95 * options.length))}px\`; run(); };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.04); before = now; frame = 0; time += dt; upload(); if (!tex[0]) { run(); return; }
    if (root.dataset.begun === undefined) root.dataset.begun = ''; const b = root.getBoundingClientRect(), p = clamp(-b.top / Math.max(1, b.height - H)) * (count - 1), i = Math.floor(p), f = clamp((p - i - 0.18) / 0.64), to = i + f;
    if (at < 0) at = Math.min(0, at + dt / 2.2); else { const gap = to - at; at += clamp(gap * (1 - Math.exp(-dt * 7)), -dt * 1.6, dt * 1.6); if (Math.abs(to - at) < 0.0005) at = to; }
    const k = 1 - Math.exp(-dt * 4); hand.x += (hand.tx - hand.x) * k; hand.y += (hand.ty - hand.y) * k;
    const first = at < 0, a = first ? 0 : Math.min(count - 1, Math.floor(at)), n = first ? 0 : Math.min(count - 1, a + 1), step = first ? at + 1 : at - a, show = step < 0.14 && !first ? a : step > 0.84 ? n : -1; if (show !== active) { active = show; items.forEach((q, j) => { q.dataset.on = String(j === active); }); }
    const tall = W / H < 0.85, head = tall ? Math.min(H * 0.42, W * 0.86) : Math.min(H * 0.74, W * 0.46), x = (j: number) => W * (tall ? 0.5 : left[j] ? 0.27 : 0.73), y = H * (tall ? 0.3 : 0.47), ta = tex[a] ? a : 0, tb = tex[n] ? n : ta, shape = (j: number) => { const v = voices[j]!.head; return [v[0], v[1], v[2], imgs[j]!.naturalWidth / imgs[j]!.naturalHeight] as const; };
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[ta]!); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[tb]!);
    [walls, grains].forEach((prog, w) => {
      gl.useProgram(prog); const u = (s: string) => { const m = places[w]!; if (!m.has(s)) m.set(s, gl.getUniformLocation(prog, s)); return m.get(s) ?? null; };
      gl.uniform1i(u('uA'), 0); gl.uniform1i(u('uB'), 1); gl.uniform4f(u('uHeadA'), ...shape(ta)); gl.uniform4f(u('uHeadB'), ...shape(tb)); gl.uniform4f(u('uPlace'), x(a), y, x(n), y); gl.uniform3fv(u('uLightA[0]'), lights[a]!); gl.uniform3fv(u('uLightB[0]'), lights[n]!); gl.uniform2f(u('uSize'), W, H); gl.uniform2f(u('uHand'), hand.x + 0.1 * Math.sin(time * 0.5), hand.y); gl.uniform1f(u('uHeadSize'), head); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 600); gl.uniform1f(u('uStep'), step); gl.uniform1f(u('uFirst'), first ? 1 : 0);
      if (w === 0) gl.drawArrays(gl.TRIANGLES, 0, 3); else { gl.enable(gl.BLEND); const moving = step > 0 && step < 1; gl.drawArrays(gl.POINTS, moving ? 0 : GRAINS * GRAINS, (moving ? GRAINS * GRAINS : 0) + 240); gl.disable(gl.BLEND); }
    }); run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }

  root.dataset.live = ''; items.forEach((q, i) => { q.dataset.side = left[i] ? 'left' : 'right'; });
  stage.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = stage.getBoundingClientRect(); hand.tx = (e.clientX - r.left) / W - 0.5; hand.ty = (e.clientY - r.top) / H - 0.5; }, { signal, passive: true });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { imgs.forEach((i) => { i.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); delete root.dataset.live; delete root.dataset.begun; items.forEach((q) => { delete q.dataset.on; delete q.dataset.side; }); };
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

export function MarbleVoices({ title = 'The residents about the visitors', action = { label: 'Book a late night', href: '#tickets' }, voices = VOICES, length = 1, className, style }: MarbleVoicesProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify(voices.map((v) => [v.src, v.head, v.side, v.lights]));
  useEffect(() => {
    if (calm || !voices.length || !root.current || !stage.current || !host.current) return;
    return createVoices(root.current, stage.current, host.current, { voices, length: clamp(length, 0.5, 4) });
    // \`key\` stands for the photos and their lights
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);

  return (
    <section ref={root} className={['mv', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="mv-stage">
        <div ref={host} className="mv-view" aria-hidden="true" />
        <div className="mv-bar"><h2>{title}</h2>{action && <a href={action.href}>{action.label}</a>}</div>
        <ul className="mv-voices">
          {voices.map((v) => (
            <li key={v.name}>
              <figure>
                <img src={v.src} srcSet={v.srcSet} sizes="(min-width: 720px) 70vw, 130vw" alt={v.alt} crossOrigin="anonymous" loading="lazy" decoding="async" style={{ objectPosition: \`\${v.head[0] * 100}% \${v.head[1] * 100}%\` }} onError={again} />
                <blockquote><p>{v.quote.split(' ').map((w, i) => <span key={i} style={{ '--_i': i } as CSSProperties}>{w}{' '}</span>)}</p></blockquote>
                <figcaption><b>{v.name}</b>{v.role && <span>{v.role}</span>}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default MarbleVoices;
`;export{e as default};