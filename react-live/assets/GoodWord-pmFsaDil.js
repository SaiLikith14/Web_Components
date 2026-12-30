var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './GoodWord.css';

export interface Praise {
  /** What the birds write: one or two short words, ten letters at most. */
  word: string;
  quote: ReactNode;
  name: ReactNode;
  from?: ReactNode;
}
export interface Sky {
  /** Wide photo with a clear sky and dark land. It must allow use from other sites (CORS). */
  src: string;
  /** Where the horizon is, 0 to 1 from the top of the photo. */
  horizon: number;
}
export interface GoodWordProps {
  title?: ReactNode;
  /** Two to eight. */
  praise?: Praise[];
  sky?: Sky;
  /** How many birds there are, 0.4 to 1.5. */
  flock?: number;
  className?: string;
  style?: CSSProperties;
}

const PRAISE: Praise[] = [
  { word: 'Fearless', quote: 'They cut our favourite page on the first day. They were right.', name: 'Ines Okafor', from: 'Tern Ferries' },
  { word: 'Patient', quote: 'We changed our minds four times. Nobody sighed.', name: 'Tomasz Reyl', from: 'Halden Museum' },
  { word: 'On time', quote: 'The launch was at nine. They were done by eight, and had made coffee.', name: 'Priya Lund', from: 'Morrow Bank' },
  { word: 'Again!', quote: 'We have hired them three times now. That says it better than I can.', name: 'Caleb Osei', from: 'Field and Fern' },
];
const SKY: Sky = { src: 'https://images.unsplash.com/photo-1774625993748-4dff4afca0be?w=2400&q=82&auto=format&fit=crop', horizon: 0.437 };

/* ---------------------------------- Drawing --------------------------------- */

const SKY_VERTEX = \`#version 300 es
in vec2 at; out vec2 vAt; void main() { vAt = vec2(at.x, 1. - at.y); gl_Position = vec4(at * 2. - 1., 0., 1.); }\`;
const SKY_FRAGMENT = \`#version 300 es
precision highp float; in vec2 vAt; out vec4 o; uniform sampler2D uSky; uniform vec4 uMap; uniform vec2 uSize; uniform float uLate, uPan;
float grain(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  float up = (uMap.x - vAt.y) * uSize.y / uMap.z, top = uMap.x * uSize.y / uMap.z, y = up > 0. ? uMap.y - (up - (top - uMap.y) * pow(up / top, 2.)) : uMap.y - up; vec2 uv = vec2(.5 + uPan + (vAt.x - .5) * uSize.x / uMap.w, clamp(y, .002, .998));
  vec3 c = texture(uSky, uv).rgb; float land = smoothstep(-.002, -.03, up); c = mix(c, c * vec3(.56, .55, .62), land); c = mix(c, c * vec3(.84, .70, .80) + vec3(.03, .0, .035), uLate * (1. - land * .6)); o = vec4(c + (grain(gl_FragCoord.xy) - .5) * .014, 1.);
}\`;
const BIRD_VERTEX = \`#version 300 es
in vec4 bird; in vec2 trait; uniform vec2 uSize; uniform float uTime, uSpan; out float vFar;
void main() {
  float beat = uTime * (13. + trait.y * 6.) + trait.y * 40., glide = smoothstep(.55, .9, sin(uTime * .9 + trait.y * 30.)), lift = mix(sin(beat), .35, glide), big = uSpan * (.72 + .56 * trait.x), a = atan(bird.w, bird.z); int k = gl_VertexID; float side = k < 3 ? 1. : -1.; int m = k % 3;
  vec2 q = m == 0 ? vec2(.34, side * .03) : m == 1 ? vec2(-.17, -side * .05) : vec2(-.30 + .12 * lift, side * (.62 + .34 * abs(cos(beat * .5)))); q = mat2(cos(a), sin(a), -sin(a), cos(a)) * q; q.y -= m == 2 ? lift * .34 : 0.;
  vec2 p = bird.xy + q * big; gl_Position = vec4(p.x / uSize.x * 2. - 1., 1. - p.y / uSize.y * 2., 0., 1.); vFar = trait.x;
}\`;
const BIRD_FRAGMENT = \`#version 300 es
precision highp float; in float vFar; out vec4 o; void main() { o = vec4(mix(vec3(.13, .10, .16), vec3(.035, .03, .06), vFar), 1.); }\`;

/* ----------------------------------- Flock ---------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const FACE = "900 100px 'Piazzolla'";

function release(root: HTMLElement, stage: HTMLElement, words: string[], sky: Sky, flock: number) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const build = (vertex: string, fragment: string) => { const p = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p) || 'The sky could not be drawn'); return null; } return p; };
  const back = build(SKY_VERTEX, SKY_FRAGMENT), front = build(BIRD_VERTEX, BIRD_FRAGMENT); if (!back || !front) return null;
  const backAt = Object.fromEntries(['uMap', 'uSize', 'uLate', 'uPan'].map((k) => [k, gl.getUniformLocation(back, k)])), frontAt = Object.fromEntries(['uSize', 'uTime', 'uSpan'].map((k) => [k, gl.getUniformLocation(front, k)])), sheet = gl.createVertexArray(), birds = gl.createVertexArray(), moving = gl.createBuffer(), fixed = gl.createBuffer();
  gl.bindVertexArray(sheet); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); { const a = gl.getAttribLocation(back, 'at'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); }
  gl.bindVertexArray(birds); for (const [name, size, buffer] of [['bird', 4, moving], ['trait', 2, fixed]] as const) { const a = gl.getAttribLocation(front, name); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, size, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(a, 1); }
  const cards = [...root.querySelectorAll<HTMLElement>('.gw-card')], img = root.querySelector<HTMLImageElement>('.gw-sky')!, n = words.length, MOST = 9000, state = new Float32Array(MOST * 4), trait = new Float32Array(MOST * 2), seed = new Float32Array(MOST * 5), rnd = Math.random, bell = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;
  for (let i = 0; i < MOST; i++) { trait.set([rnd(), rnd()], i * 2); seed.set([rnd(), bell(), bell(), bell(), rnd()], i * 5); } gl.bindBuffer(gl.ARRAY_BUFFER, fixed); gl.bufferData(gl.ARRAY_BUFFER, trait, gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, moving); gl.bufferData(gl.ARRAY_BUFFER, state, gl.DYNAMIC_DRAW);
  let W = 1, H = 1, N = 0, span = 8, line = 0.6, spots: Float32Array[] = [], frame = 0, before = 0, time = 0, born = -1, at = 0, on = -1, hung = false, seen = false, visible = false, dead = false, mx = -999, my = -999, sx = 0, sy = 0, scare = 0, pan = 0;

  // Where every bird has to be to write a word. Birds that are left over keep circling.
  const write = (word: string) => {
    const c = document.createElement('canvas'), wide = Math.round(W), high = Math.round(H * line), x = c.getContext('2d', { willReadFrequently: true })!; c.width = wide; c.height = high; x.font = FACE; x.wordSpacing = '20px'; const m = x.measureText(word), size = Math.min((W * 0.86 * 100) / m.width, high * 0.62, W * 0.3); x.font = FACE.replace('100px', \`\${size}px\`); x.wordSpacing = \`\${size * 0.2}px\`; x.textAlign = 'center'; const q = x.measureText(word); x.fillText(word, wide / 2, high * 0.52 + (q.actualBoundingBoxAscent - q.actualBoundingBoxDescent) / 2);
    const d = x.getImageData(0, 0, wide, high).data, ink = (px: number, py: number) => px >= 0 && py >= 0 && px < wide && py < high && d[(Math.floor(py) * wide + Math.floor(px)) * 4 + 3]! > 128; let area = 0; for (let i = 3; i < d.length; i += 16) if (d[i]! > 128) area += 4; const step = Math.max(2.1, Math.sqrt(area / (N * 0.94) / 0.866)), dots: [number, number, number][] = [];
    for (let r = 0, py = 0; py < high; r++, py += step * 0.866) for (let px = (r % 2) * step * 0.5; px < wide; px += step) if (ink(px, py)) dots.push([px + (rnd() - 0.5) * step * 0.5, py + (rnd() - 0.5) * step * 0.5, px + rnd() * W * 0.35]); dots.sort((a, b) => a[2] - b[2]);
    const out = new Float32Array(N * 2).fill(-1e4), many = Math.min(N, dots.length); for (let i = 0; i < many; i++) { const slot = Math.floor((i * N) / many), dot = dots[Math.floor((i * dots.length) / many)]!; out[slot * 2] = dot[0]; out[slot * 2 + 1] = dot[1]; } return out;
  };
  const hang = () => { if (hung || !img.complete || !img.naturalWidth) return; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { root.dispatchEvent(new Event('gw-fail')); return; } gl.generateMipmap(gl.TEXTURE_2D); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v); hung = true; };

  const fly = (dt: number) => {
    const near = clamp(Math.round(at), 0, n - 1), off = Math.abs(at - near), calm = 1 - clamp((off - 0.2) / 0.14), spot = spots[near], skyHigh = H * line, R = Math.min(W * 0.2, H * 0.26), age = time - born, reach = Math.min(130, W * 0.16); if (!spot) return; const hunt = mx > -900;
    for (let i = 0; i < N; i++) {
      const s = i * 5, k = i * 4, a = i / N, p = seed[s + 1]!, q = seed[s + 2]!, r = seed[s + 3]!, own = seed[s + 4]!; let x = state[k]!, y = state[k + 1]!, vx = state[k + 2]!, vy = state[k + 3]!, gx: number, gy: number, pull: number, drag: number;
      const land = spot[i * 2]! > -1e3 && calm > own * 0.8 + 0.1 && age > 1.1 + a * 1.5;
      if (land) { const w = time * (1.4 + own) + own * 50; gx = spot[i * 2]! + Math.cos(w) * 1.3; gy = spot[i * 2 + 1]! + Math.sin(w * 1.3) * 1.3 + Math.sin(time * 1.1 - spot[i * 2]! * 0.006) * 3; pull = 26; drag = 8.5; }
      else { const t = time * 1.15 - a * 3, turn = t * 0.7 + r * 0.9, wide = R * (0.75 + 0.35 * Math.sin(t * 1.3)); gx = W * 0.5 + W * 0.31 * Math.sin(t * 0.61) + wide * (p * 1.7 * Math.cos(turn) + q * 0.5 * Math.sin(turn)); gy = skyHigh * 0.5 + skyHigh * 0.24 * Math.sin(t * 0.93 + 1) + wide * 0.62 * (q * 0.7 * Math.cos(turn) - p * 1.4 * Math.sin(turn)); pull = 9; drag = 3.6; }
      let ax = (gx - x) * pull - vx * drag, ay = (gy - y) * pull - vy * drag;
      if (hunt) { const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy; if (d2 < reach * reach) { const d = Math.sqrt(d2) + 0.01, f = (1 - d / reach) * 5200 / d; ax += dx * f - dy * f * 0.45; ay += dy * f + dx * f * 0.45; } }
      if (scare > 0) { const dx = x - sx, dy = y - sy, d = Math.hypot(dx, dy) + 1; ax += (dx / d) * scare * 5200 * (0.5 + own); ay += (dy / d) * scare * 5200 * (0.5 + own) - scare * 900; }
      vx += ax * dt; vy += ay * dt; const v = Math.hypot(vx, vy), top = W * 0.55 + 380; if (v > top) { vx *= top / v; vy *= top / v; } x += vx * dt; y += vy * dt; state[k] = x; state[k + 1] = y; state[k + 2] = vx; state[k + 3] = vy;
    }
    scare = Math.max(0, scare - dt * 2.4);
  };
  const draw = () => {
    const ratio = img.naturalWidth / Math.max(1, img.naturalHeight), high = Math.max((W * 1.05) / ratio, ((1 - line) * H) / (1 - sky.horizon) * 1.02), wide = high * ratio; gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(back); gl.bindVertexArray(sheet); gl.uniform4f(backAt.uMap!, line, sky.horizon, high, wide); gl.uniform2f(backAt.uSize!, W, H); gl.uniform1f(backAt.uLate!, n > 1 ? clamp(at / (n - 1)) : 0); gl.uniform1f(backAt.uPan!, W < H ? -0.04 : pan * 0.012); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (born < 0) return; gl.useProgram(front); gl.bindVertexArray(birds); gl.bindBuffer(gl.ARRAY_BUFFER, moving); gl.bufferSubData(gl.ARRAY_BUFFER, 0, state, 0, N * 4); gl.uniform2f(frontAt.uSize!, W, H); gl.uniform1f(frontAt.uTime!, time); gl.uniform1f(frontAt.uSpan!, span); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, N);
    const now = clamp(Math.round(at), 0, n - 1); if (now !== on) { on = now; cards.forEach((c, i) => { if (i === now) c.dataset.on = ''; else delete c.dataset.on; }); }
  };
  const reach = () => Math.max(1, root.offsetHeight - H), goal = () => clamp(-root.getBoundingClientRect().top / reach()) * (n - 1), go = (k: number) => window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + (reach() * k) / Math.max(1, n - 1), behavior: 'instant' });
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; hang();
    if (born < 0 && seen && hung && spots.length) { born = time; at = goal(); root.dataset.begun = ''; for (let i = 0; i < N; i++) { const a = i / N; state.set([-W * (0.06 + a * 0.75) + seed[i * 5 + 1]! * 60, H * line * (0.75 + seed[i * 5 + 2]! * 0.3), W * 0.5, -80], i * 4); } }
    const to = goal(); at += (to - at) * (1 - Math.exp(-dt * 6)); if (Math.abs(to - at) < 3e-4) at = to; pan += ((mx > -900 ? mx / W - 0.5 : 0) - pan) * (1 - Math.exp(-dt * 2)); if (born >= 0) { fly(dt / 2); fly(dt / 2); } if (hung) draw(); run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h || (w === W && h === H)) return; const sameWidth = w === W; W = w; H = h; line = W < H ? 0.52 : 0.6; const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); if (!sameWidth || !N) N = Math.round(clamp(((W * H) / 1.296e6) ** 0.55 * 6200 * flock, 1200, MOST)); span = clamp(Math.sqrt(W / 1440) * 11, 6.2, 13); spots = words.map(write); if (hung) draw(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('gw-fail')), { signal }); root.dataset.live = ''; img.loading = 'eager'; stage.prepend(canvas); let sizes: ResizeObserver | null = null; void document.fonts.load(FACE).catch(() => []).then(() => { if (dead) return; measure(); sizes = new ResizeObserver(measure); sizes.observe(stage); }); document.fonts.addEventListener('loadingdone', () => { if (N) spots = words.map(write); }, { signal });
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.3) seen = true; before = performance.now(); run(); }, { threshold: [0, 0.31] }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  // The pointer is a hawk: the flock opens around it. A click claps and sends them all up.
  const point = (e: PointerEvent) => { const r = stage.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }; stage.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') point(e); }, { signal }); stage.addEventListener('pointerleave', () => { mx = my = -999; }, { signal });
  stage.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a, button')) return; const r = stage.getBoundingClientRect(); sx = e.clientX - r.left; sy = e.clientY - r.top; scare = 1; }, { signal });
  root.addEventListener('keydown', (e) => { const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!by) return; e.preventDefault(); go(clamp(Math.round(goal()) + by, 0, n - 1)); }, { signal });
  return () => { dead = true; stop.abort(); sizes?.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); cards.forEach((c) => delete c.dataset.on); for (const k of ['live', 'begun']) delete root.dataset[k]; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function GoodWord({ title = 'Word gets around', praise = PRAISE, sky = SKY, flock = 1, className, style }: GoodWordProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), id = useId(), list = praise.slice(0, 8), key = JSON.stringify([list.map((p) => p.word), sky, clamp(flock, 0.4, 1.5)]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current) end = release(root.current, stage.current, ...(JSON.parse(key) as [string[], Sky, number])); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('gw-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('gw-fail', finish); finish(); };
  }, [key]);

  return (
    <section ref={root} className={\`gw\${className ? \` \${className}\` : ''}\`} style={{ '--gw-room': 1.35 * (list.length - 1), ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="gw-stage" tabIndex={0} role="group" aria-labelledby={\`\${id}t\`}>
        <img className="gw-sky" src={sky.src} alt="" crossOrigin="anonymous" loading="lazy" onError={again} style={{ objectPosition: \`50% \${sky.horizon * 60}%\` }} />
        <h2 id={\`\${id}t\`}>{title}</h2>
        <ul>{list.map((p) => (
          <li key={p.word} className="gw-card"><h3>{p.word}</h3><blockquote>{p.quote}</blockquote><p><b>{p.name}</b>{p.from ? <>, {p.from}</> : null}</p></li>
        ))}</ul>
      </div>
    </section>
  );
}

export default GoodWord;
`;export{e as default};