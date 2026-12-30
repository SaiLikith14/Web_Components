var e=`'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './NineSkips.css';

export interface NineSkipsProps {
  title?: ReactNode;
  /** Words of the button. */
  button?: string;
  hint?: string;
  groups?: { name: string; links: { label: string; href: string }[] }[];
  legal?: ReactNode;
  /** A photo of a lake with its own reflection. \`line\` is where the water begins, 0 is the top and 1 the bottom. It must allow use from other sites (CORS). */
  photo?: { src: string; line: number };
  /** Called when a stone of the visitor has sunk. */
  onThrow?: (skips: number, best: number) => void;
  className?: string;
  style?: CSSProperties;
}

const PHOTO = { src: 'https://images.unsplash.com/photo-1688019983766-216c6a06fe0d?w=2400&q=82&auto=format&fit=crop', line: 0.592 };
const GROUPS: NonNullable<NineSkipsProps['groups']> = [
  { name: 'Stay', links: [{ label: 'Rooms', href: '#' }, { label: 'The kitchen', href: '#' }, { label: 'Getting here', href: '#' }] },
  { name: 'Ask', links: [{ label: 'hello@example.com', href: 'mailto:hello@example.com' }, { label: '+39 000 000 000', href: 'tel:+39000000000' }] },
  { name: 'Follow', links: [{ label: 'Instagram', href: '#' }, { label: 'Trail notes', href: '#' }] },
];

/* ---------------------------------- Drawing --------------------------------- */

const RINGS = 28;
const VERTEX = \`#version 300 es
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }\`;
// Water is a flat plane: far away at the shore, near at the lower edge of the window
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto; uniform vec2 uSize; uniform float uDpr, uTime, uLine, uShore, uHorizon, uNear, uRatio; uniform vec4 uRing[\${RINGS}]; uniform vec4 uStone; out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
vec3 view(vec2 p, vec2 bend) { // the photo above the shore as it is, the water below it stretched to the window's edge
  float tall = max(uSize.x / uRatio, uShore / uLine * 1.0), x = .5 + (p.x - uSize.x * .5) / (tall * uRatio), y = p.y < uShore ? uLine + (p.y - uShore) / tall : uLine + (p.y - uShore) / (uSize.y - uShore) * (1. - uLine) * .985;
  y += bend.y; if (p.y >= uShore) y = max(y, uLine + .003); return textureLod(uPhoto, vec2(x + bend.x, y), 0.).rgb;
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uDpr * uSize.y - gl_FragCoord.y) / uDpr; vec3 c;
  if (p.y < uShore) c = view(p, vec2(0.));
  else {
    float z = uNear / (p.y - uHorizon); vec2 w = vec2((p.x - uSize.x * .5) / uNear * z, z), g = vec2(0.); float calm = smoothstep(uShore, uShore + uSize.y * .05, p.y);
    g += (vec2(noise(w * vec2(5., 3.) + uTime * vec2(.25, .4)), noise(w * vec2(4., 7.) - uTime * vec2(.2, .5))) - .5) * .16; g += (vec2(noise(w * vec2(16., 11.) + uTime * .7), noise(w * vec2(13., 21.) - uTime * .8)) - .5) * .09 / z;
    float lift = 0.;
    for (int i = 0; i < \${RINGS}; i++) { vec4 r = uRing[i]; if (r.w <= 0.) continue; float age = uTime - r.z; if (age > 5.5) continue; float s = sqrt(r.y) * .9; vec2 d = w - r.xy; float far = length(d), q = far / s, front = age * .34 + .012, off = q - front; if (off > .12) continue; float width = .035 + age * .075, env = exp(-pow((off + width * .75) / width, 2.)) * exp(-age * .72) * r.w, ph = off * (74. - age * 7.); g += d / max(far, 1e-3) * sin(ph) * env * 1.5; lift += cos(ph) * env; }
    g *= calm; c = view(p, vec2(g.x * .030, g.y * .062) / (.55 + .45 * z)); c *= 1. + clamp(-g.y * .75 + lift * .28, -.55, 1.1); float crest = clamp(lift - g.y * .35, 0., 1.4); c += mix(vec3(.95, .55, .20), vec3(1., .84, .58), crest * .7) * (crest * .40 + crest * crest * crest * .6) * calm;
    float depth = smoothstep(uShore, uSize.y, p.y); c = mix(c, c * vec3(.50, .62, .68), depth * .75);
  }
  if (uStone.w > 0.) { // the stone, and the same stone upside down in the water
    float r = max(uNear * .062 / pow(uStone.y, .82), 5.), x = uSize.x * .5 + uStone.x * uNear / uStone.y;
    for (int k = 1; k >= 0; k--) { float up = k == 0 ? 1. : -1., y = uHorizon + uNear * (1. - uStone.z * up) / uStone.y; vec2 d = (p - vec2(x, y)) / vec2(r, r * .46); d.y *= up; float a = smoothstep(1. + 1.4 / r, 1. - 1.4 / r, length(d)); vec3 s = mix(vec3(.13, .14, .16), vec3(.78, .72, .64), clamp(.45 - d.y * .6 + d.x * .15, 0., 1.)); if (k == 1) { a *= .55 * step(uShore, p.y); s *= .5; } c = mix(c, s, a); }
  }
  o = vec4(c + (hash(gl_FragCoord.xy) - .5) / 200., 1.);
}\`;
const DROP_VERTEX = \`#version 300 es
layout(location=0) in vec4 aDrop; uniform vec2 uSize; out float vA; void main() { gl_Position = vec4(aDrop.x / uSize.x * 2. - 1., 1. - aDrop.y / uSize.y * 2., 0., 1.); gl_PointSize = aDrop.z; vA = aDrop.w; }\`;
const DROP_FRAGMENT = \`#version 300 es
precision highp float; in float vA; out vec4 o; void main() { vec2 q = gl_PointCoord * 2. - 1.; float r = length(q), a = smoothstep(1., .55, r) * vA; vec3 c = mix(vec3(.55, .66, .72), vec3(1., .97, .9), clamp(.6 - q.y * .5 - q.x * .3, 0., 1.)); o = vec4(c * a, a); }\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
interface Lake { charge: () => void; release: () => void; end: () => void }
interface Flight { hops: { from: number; to: number; time: number; high: number }[]; hop: number; t: number; x: number; aim: number; mine: boolean; skips: number }

function openLake(root: HTMLElement, img: HTMLImageElement, line: number, done: (skips: number) => void): Lake | null {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const build = (v: string, f: string) => { const p = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p) || 'The lake could not be drawn'); return null; } return p; };
  const water = build(VERTEX, FRAGMENT), spray = build(DROP_VERTEX, DROP_FRAGMENT); if (!water || !spray) return null;
  const u = Object.fromEntries(['uSize', 'uDpr', 'uTime', 'uLine', 'uShore', 'uHorizon', 'uNear', 'uRatio', 'uRing', 'uStone'].map((k) => [k, gl.getUniformLocation(water, k)])), dropSize = gl.getUniformLocation(spray, 'uSize'), empty = gl.createVertexArray(), points = gl.createVertexArray(), buffer = gl.createBuffer(); gl.bindVertexArray(points); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const stage = root.querySelector<HTMLElement>('.ns-lake')!, words = root.querySelector<HTMLElement>('.ns-words')!, pops = [...root.querySelectorAll<HTMLElement>('.ns-pop')], rings = new Float32Array(RINGS * 4), drops: { x: number; z: number; h: number; vx: number; vz: number; vh: number; size: number }[] = [], mouse = { x: -1e4, y: 0 };
  let W = 1, H = 1, dpr = 1, shore = 0, horizon = 0, near = 1, farZ = 8, frame = 0, before = 0, time = 0, ring = 0, pop = 0, ready = false, visible = false, seen = false, dead = false, flight: Flight | null = null, held = -1, aim: number | null = null, next = 0.9, played = false;
  const touch = (x: number, z: number, strength: number) => { rings.set([x, z, time, strength], ring * 4); ring = (ring + 1) % RINGS; };
  const spot = (x: number, z: number, h = 0) => [W / 2 + (x * near) / z, horizon + (near * (1 - h)) / z] as const;
  const splash = (x: number, z: number, power: number) => { for (let i = 0, n = 9 + power * 13; i < n && drops.length < 200; i++) { const a = Math.random() * 6.283, s = (0.05 + Math.random() * 0.2) * Math.sqrt(z); drops.push({ x, z, h: 0.005, vx: Math.cos(a) * s, vz: Math.sin(a) * s * 0.5 + 0.1, vh: (0.35 + Math.random() * 0.75) * (0.5 + power * 0.6) * Math.sqrt(z) * 0.62, size: 0.007 + Math.random() * 0.012 }); } };
  const fling = (power: number, toward: number, mine: boolean) => {
    const n = Math.max(1, Math.round(1 + power * 11 + (Math.random() - 0.5) * 1.6)), end = 2.2 + (farZ * 0.7 - 2.2) * (0.1 + 0.9 * power), first = 1.45 + power * 0.3, shrink = 0.9, whole = (1 - shrink ** n) / (1 - shrink), hops: Flight['hops'] = [{ from: 0.86, to: first, time: 0.36, high: 0.16 }]; let z = first;
    for (let i = 0; i < n - 1; i++) { const d = ((end - first) / whole) * shrink ** i; hops.push({ from: z, to: z + d, time: 0.13 + 0.25 * Math.sqrt(d), high: 0.055 * Math.sqrt(d) + 0.012 }); z += d; }
    flight = { hops, hop: 0, t: 0, x: -Math.sign(toward) * Math.min(0.45, (W / near) * 0.25), aim: toward, mine, skips: 0 };
  };
  // A direction that stays inside the window, mostly to the right
  const anywhere = () => (Math.random() < 0.65 ? 1 : -1) * (0.3 + Math.random() * 0.7) * (W / 2 / near) * farZ * 0.45;
  const pathX = (f: Flight, z: number) => f.x + (f.aim - f.x) * (Math.max(0, z - 0.86) / (farZ * 0.8 - 0.86));
  const say = (n: number, x: number, z: number) => { const el = pops[pop], [sx, sy] = spot(x, z); if (!el || sy > words.offsetTop + 8) return; pop = (pop + 1) % pops.length; el.textContent = String(n); el.style.cssText = \`left:\${sx.toFixed(1)}px;top:\${sy.toFixed(1)}px;font-size:\${clamp((near * 0.24) / Math.sqrt(z), 46, 150).toFixed(0)}px\`; el.animate([{ opacity: 0, transform: 'translate(-50%, -40%) scale(.4)' }, { opacity: 1, transform: 'translate(-50%, -112%) scale(1.12)', offset: 0.22 }, { opacity: 1, transform: 'translate(-50%, -115%) scale(1)', offset: 0.6 }, { opacity: 0, transform: 'translate(-50%, -150%) scale(1)' }], { duration: 1500, easing: 'cubic-bezier(.2,.8,.3,1)' }); };
  const power = () => { const t = ((time - held) / 1.15) % 2; return t < 1 ? t : 2 - t; };

  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; let stone = [0, 1, 0, 0];
    if (held >= 0) root.style.setProperty('--power', power().toFixed(3));
    if (ready && seen && !flight && !played && held < 0 && time > next) fling(0.55 + Math.random() * 0.35, anywhere(), false);
    if (flight) {
      const f = flight, h = f.hops[f.hop]!; f.t += dt / h.time; if (f.t >= 1) { f.t -= 1; f.hop++; f.skips++; const x = pathX(f, h.to), left = 1 - f.hop / (f.hops.length + 1); touch(x, h.to, 0.55 + left * 0.6); splash(x, h.to, left); say(f.skips, x, h.to); if (f.hop >= f.hops.length) { touch(x + 0.01, h.to, 0.8); flight = null; next = time + 5; if (f.mine) done(f.skips); } }
      if (flight) { const g = f.hops[f.hop]!, z = g.from + (g.to - g.from) * f.t, first = f.hop === 0, high = first ? 0.34 * (1 - f.t * f.t) : g.high * 4 * f.t * (1 - f.t) * Math.sqrt(z); stone = [pathX(f, z), z, high, 1]; }
    }
    gl.viewport(0, 0, canvas.width, canvas.height); gl.disable(gl.BLEND); gl.useProgram(water); gl.bindVertexArray(empty); gl.uniform2f(u.uSize!, W, H); gl.uniform1f(u.uDpr!, dpr); gl.uniform1f(u.uTime!, time); gl.uniform1f(u.uLine!, line); gl.uniform1f(u.uShore!, shore); gl.uniform1f(u.uHorizon!, horizon); gl.uniform1f(u.uNear!, near); gl.uniform1f(u.uRatio!, img.naturalWidth / img.naturalHeight || 1.35); gl.uniform4fv(u.uRing!, rings); gl.uniform4f(u.uStone!, stone[0]!, stone[1]!, stone[2]!, stone[3]!); gl.drawArrays(gl.TRIANGLES, 0, 3);
    for (let i = drops.length - 1; i >= 0; i--) { const d = drops[i]!; d.vh -= dt * 2.3 * Math.sqrt(d.z) * 0.8; d.x += d.vx * dt; d.z += d.vz * dt; d.h += d.vh * dt; if (d.h < 0) { if (d.size > 0.016) touch(d.x, d.z, 0.09); drops.splice(i, 1); } }
    if (drops.length) { const data = new Float32Array(drops.length * 4); drops.forEach((d, i) => { const [x, y] = spot(d.x, d.z, d.h); data.set([x, y, clamp((d.size * near * 2) / Math.sqrt(d.z), 1.6, 26) * dpr, 0.9], i * 4); }); gl.enable(gl.BLEND); gl.useProgram(spray); gl.bindVertexArray(points); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); gl.uniform2f(dropSize, W, H); gl.drawArrays(gl.POINTS, 0, drops.length); }
    run();
  };
  const run = () => { if (!frame && !dead && ready && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { W = stage.clientWidth; H = stage.clientHeight; shore = H * (W < 700 ? 0.3 : 0.44); horizon = shore - H * 0.055; near = H - horizon; farZ = near / (shore - horizon); dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.2e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); };
  const load = () => { if (ready || !img.naturalWidth) return; gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { root.dispatchEvent(new Event('ns-fail')); return; } for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v); ready = true; stage.append(canvas); root.dataset.live = ''; run(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('ns-fail')), { signal }); measure(); if (img.complete) load(); img.addEventListener('load', load, { signal });
  const sizes = new ResizeObserver(measure); sizes.observe(stage); const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (!seen && (e?.intersectionRatio ?? 0) > 0.45) { seen = true; next = time + 0.7; } before = performance.now(); run(); }, { threshold: [0, 0.46] }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  const world = (x: number, y: number) => { const z = near / Math.max(y - horizon, 1); return [((x - W / 2) / near) * z, z] as const; };
  const charge = () => { if (held < 0 && ready) { held = time; played = true; root.dataset.held = ''; } }, release = () => { if (held < 0) return; const p = power(); held = -1; delete root.dataset.held; if (flight) flight = null; fling(p, aim ?? anywhere(), true); aim = null; };
  // The pointer draws small rings on the water and says where the stone goes
  root.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (y < shore + 6) return; const [wx, z] = world(x, y); if (Math.hypot(x - mouse.x, y - mouse.y) > 46) { touch(wx, z, 0.2); mouse.x = x; mouse.y = y; } }, { signal });
  root.addEventListener('pointerdown', (e) => { if (e.button || e.pointerType !== 'mouse' || (e.target as HTMLElement).closest('a, button')) return; const r = stage.getBoundingClientRect(), y = e.clientY - r.top; if (y < shore) return; aim = ((e.clientX - r.left - W / 2) / near) * farZ * 0.8; e.preventDefault(); charge(); }, { signal });
  window.addEventListener('pointerup', release, { signal }); window.addEventListener('pointercancel', release, { signal }); window.addEventListener('blur', release, { signal });
  return { charge, release, end: () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); root.style.removeProperty('--power'); for (const k of ['live', 'held']) delete root.dataset[k]; } };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function NineSkips({ title = 'Skip a stone before you go', button = 'Hold, then let go', hint = 'Let go when the bar is full.', groups = GROUPS, legal = '© Lakeside House', photo = PHOTO, onThrow, className, style }: NineSkipsProps) {
  const root = useRef<HTMLElement>(null), img = useRef<HTMLImageElement>(null), lake = useRef<Lake>(null), call = useRef(onThrow), best = useRef(0), [score, setScore] = useState<{ skips: number; best: number } | null>(null), id = useId(), { src, line } = photo;
  useEffect(() => { call.current = onThrow; }, [onThrow]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current;
    const done = (skips: number) => { best.current = Math.max(best.current, skips); setScore({ skips, best: best.current }); call.current?.(skips, best.current); };
    const finish = () => { lake.current?.end(); lake.current = null; }, begin = () => { finish(); if (!calm.matches && root.current && img.current) lake.current = openLake(root.current, img.current, line, done); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('ns-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('ns-fail', finish); finish(); };
  }, [src, line]);

  return (
    <footer ref={root} className={\`ns\${className ? \` \${className}\` : ''}\`} style={style} aria-labelledby={\`\${id}t\`}>
      <div className="ns-lake" aria-hidden="true"><img ref={img} key={src} src={src} alt="" crossOrigin="anonymous" onError={again} style={{ objectPosition: \`50% \${line * 100}%\` }} />{Array.from({ length: 6 }, (_, i) => <b key={i} className="ns-pop" />)}</div>
      <div className="ns-words">
        <h2 id={\`\${id}t\`}>{title}</h2>
        <div className="ns-play">
          <button type="button" onPointerDown={(e) => { if (!e.button) lake.current?.charge(); }} onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); lake.current?.charge(); } }} onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') lake.current?.release(); }} onContextMenu={(e) => e.preventDefault()}><span>{button}</span></button>
          <p className="ns-score" role="status">{score ? \`\${score.skips} \${score.skips === 1 ? 'skip' : 'skips'}. \${score.skips === score.best ? 'Your best so far.' : \`Your best is \${score.best}.\`}\` : hint}</p>
        </div>
        <nav aria-label="Footer">{groups.map((g) => <div key={g.name}><h3>{g.name}</h3><ul>{g.links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul></div>)}</nav>
        <p className="ns-legal">{legal}</p>
      </div>
    </footer>
  );
}

export default NineSkips;
`;export{e as default};