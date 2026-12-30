var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './TornPosters.css';

/* ---------------------------------- Props --------------------------------- */

export interface Poster {
  /** Two short words, one above the other. */
  title: string;
  /** Day, time or place. */
  line: string;
  src: string;
  alt: string;
  /** The point that stays in view, from 0 to 1. */
  focus?: [x: number, y: number];
  /** Colour of the paper and of the ink. */
  colors: [paper: string, ink: string];
}

export interface TornPostersProps {
  /** Up to four, the first one hangs on top. */
  posters?: Poster[];
  title?: string;
  text?: ReactNode;
  action?: { label: string; href: string };
  /** The wall behind the posters. */
  wall?: string;
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const url = (id: string, w = 1800) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=80&auto=format\`;
const POSTERS: Poster[] = [
  { title: 'Slow Sax', line: 'Monday, 9 pm', src: url('1749157140526-f6686be8cb2f'), alt: 'A hand on a saxophone', focus: [0.6, 0.45], colors: ['#ffd016', '#14110a'] },
  { title: 'Loud Room', line: 'Friday, 10 pm', src: url('1603190287605-e6ade32fa852'), alt: 'Raised hands in front of a bright stage', focus: [0.5, 0.5], colors: ['#ff6f91', '#1b1146'] },
  { title: 'One Breath', line: 'Sunday, 7 pm', src: url('1634509507978-237c1dbc1505'), alt: 'A saxophone player as a dark outline', focus: [0.5, 0.4], colors: ['#ff5a1c', '#0d0b14'] },
];
const WALL = url('1635284305301-e485d088bf94', 2000);

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uWall, uA, uB, uC, uD; uniform vec2 uSize, uWallFit; uniform vec4 uText; uniform float uDpr, uPos; uniform int uCount; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p) { return noise(p) * .55 + noise(p * 2.13 + 7.) * .28 + noise(p * 4.7 + 3.) * .17; }
vec3 print(int k, vec2 uv) { return k == 0 ? texture(uA, uv).rgb : k == 1 ? texture(uB, uv).rgb : k == 2 ? texture(uC, uv).rgb : texture(uD, uv).rgb; }
float unit; // everything on the paper grows with the screen
float scrap(vec2 p, float id) { // what stays on the wall: above 0
  vec2 c = abs(p / uSize - .5) * 2.; float rim = max(c.x, c.y); vec2 q = p / unit; float n = fbm(q * vec2(.0042, .0062) + id * 17.3) + .1 * (fbm(q * .05 + id) - .5); vec2 t = max(uText.xy - p, p - uText.zw) / unit; n -= .34 * smoothstep(46., -10., max(t.x, t.y)); n -= .3 * smoothstep(.17, .1, p.y / uSize.y) * smoothstep(.62, .4, p.x / uSize.x) + .07 * smoothstep(.6, .75, p.y / uSize.y); return n - mix(.79, .53, smoothstep(.45, 1.02, rim)); }
float wrinkle(vec2 p, float id) { vec2 q = p / unit; float a = noise(q * vec2(.007, .0024) + id * 5.), b = noise(q * vec2(.013, .0045) + id * 9. + a * 2.); return pow(1. - abs(b * 2. - 1.), 16.) * smoothstep(.3, .75, noise(q * .006 + id * 3.)) + .5 * pow(1. - abs(a * 2. - 1.), 22.); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; unit = clamp(min(uSize.x, uSize.y * 1.6) / 1440., .5, 1.5); vec3 c = texture(uWall, (px / uSize - .5) * uWallFit + .5).rgb; c *= .92;
  for (int j = uCount - 1; j >= 0; j--) {
    float id = float(j) + 1., P = clamp(uPos - float(j), 0., 1.), a0 = (j & 1) == 0 ? 2.28 : .82 ; if (j == 2) a0 = 1.72; vec2 dir = vec2(cos(a0), -sin(a0)) * vec2(-1., 1.), side = vec2(-dir.y, dir.x), mid = uSize * .5; float reach = abs(dir.x) * mid.x + abs(dir.y) * mid.y, wide = abs(side.x) * mid.x + abs(side.y) * mid.y;
    float turn = (hash(vec2(id, 3.)) - .5) * .022; vec2 r = px - mid; r = vec2(cos(turn) * r.x + sin(turn) * r.y, -sin(turn) * r.x + cos(turn) * r.y); vec2 grow = vec2(1. - .012 * id * step(1.5, id)); // sheets lie a little askew
    float s = dot(r, dir), q = dot(r, side), jag = (fbm(vec2(s / unit * .012, id * 9.)) - .5) * 90. * unit + (noise(vec2(s / unit * .11, id)) - .5) * 9. * unit; float n = max(3., floor(wide * 2. / (330. * unit))), w = wide * 2. / n, lane = (q + wide + jag) / w, i = clamp(floor(lane), 0., n - 1.), off = hash(vec2(i, id * 3.1)) * .42, R = unit * (44. + 26. * P);
    float go = clamp((P - off) / .58, 0., 1.); go = go * go * (3. - 2. * go) * .35 + go * .65; float f = reach + R * 1.2 - go * (reach * 2. + R * 3.); f += (noise(vec2(q / unit * .02, id * 4.)) - .5) * 30. * unit; if (P <= 0.) f = 1e5;
    float d = (s - f) / R; vec3 paper = vec3(.93, .915, .88); vec2 uv = px / uSize; float e; vec2 rim = (.5 - abs(uv - .5)) * uSize - (j == 0 ? -40. : 8. * id + 7. * fbm(px / unit * .03 + id * 5.)) * unit; float on = min(rim.x, rim.y);
    if (d < 1. && d > -1. && on > 0.) { // the roll of paper, seen from its back
      float th = 3.14159 - asin(clamp(d, -1., 1.)), far = f + R * th; vec2 src = px + dir * (far - s); float hole = scrap(src, id); vec2 su = src / uSize; bool there = su.x > -.02 && su.x < 1.02 && su.y > -.02 && su.y < 1.02;
      float up = sqrt(max(0., 1. - d * d)); vec3 n3 = vec3(dir * d, up); float lit = .36 + .72 * max(0., dot(n3, normalize(vec3(-.45, -.6, .72)))); vec3 back = paper * (.86 + .16 * fbm(src / unit * vec2(.02, .05))); back = mix(back, print(j, clamp(su, 0., 1.)), .07); back *= .93 + .12 * noise(vec2(far / unit * .35, q / unit * .02)); vec3 col = back * lit; if (hole > 0.) col = mix(col * .35, print(j, clamp(px / uSize, 0., 1.)) * .3, .5); float across = fract(lane), rag = min(across, 1. - across) * w / unit; col *= .8 + .2 * smoothstep(0., 7., rag); if (!there) col = back * lit * .9; c = col; continue; }
    if (d <= -1.) { if (on <= 0.) { c *= 1. - .3 * smoothstep(-14. * unit, 0., on); continue; }
      vec3 col = print(j, uv); float w0 = wrinkle(px, id), w1 = wrinkle(px + vec2(1.5, 2.) * unit, id); col *= 1. + (w0 - w1) * .55; col = mix(col, paper, .10 * w0); col *= .95 + .1 * noise(px / unit * .7); col = mix(col, paper * .97, smoothstep(2.6 * unit, 1. * unit, on)); 
      float across = fract(lane), rag = (across < .5 ? across : 1. - across) * w / unit, k = across < .5 ? i - 1. : i + 1.; if (k >= 0. && k < n && P > 0.) { float g2 = clamp((P - hash(vec2(k, id * 3.1)) * .42) / .58, 0., 1.); g2 = g2 * g2 * (3. - 2. * g2) * .35 + g2 * .65; float f2 = reach + R * 1.2 - g2 * (reach * 2. + R * 3.); if (s > f2) { float fib = 4. + 9. * noise(vec2(s / unit * .06, id + k)); col = mix(paper * (.9 + .12 * hash(floor(px))), col, smoothstep(fib - 1., fib + 1., rag)); } }
      col *= 1. - .5 * smoothstep(-2.4, -1., d) ; c = col; continue; }
    // gone: only scraps are left
    float m = scrap(px, id), under = scrap(px - vec2(2.5, 3.5) * unit, id); c *= 1. - .34 * smoothstep(-.012, .012, under) * step(m, 0.); c *= 1. - .6 * smoothstep(3.6, 1., d);
    if (m > 0. && on > 0.) { float fib = .012 + .028 * noise(px / unit * .05 + id); vec3 col = mix(paper * (.88 + .14 * noise(px / unit * vec2(.5, .2))), print(j, uv) * .97, smoothstep(fib - .004, fib + .004, m)); float w0 = wrinkle(px, id), w1 = wrinkle(px + vec2(1.5, 2.) * unit, id); col *= 1. + (w0 - w1) * .5; col *= 1. - .6 * smoothstep(3.6, 1., d); c = col; }
  }
  vec2 v = px / uSize - .5; c *= 1.05 - .42 * dot(v, v); o = vec4(c, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function createWall(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { posters: Poster[]; length: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The posters could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const names = ['uWall', 'uA', 'uB', 'uC', 'uD'], places = new Map([...names, 'uSize', 'uText', 'uWallFit', 'uDpr', 'uPos', 'uCount'].map((n) => [n, gl.getUniformLocation(program, n)])), at = (n: string) => places.get(n) ?? null; names.forEach((n, i) => gl.uniform1i(at(n), i));
  const { posters, calm } = options, count = posters.length, stop = new AbortController(), { signal } = stop, imgs = [...host.querySelectorAll('img')], pen = document.createElement('canvas').getContext('2d')!, jobs = new Set<number>(), sheets = names.map((_, i) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([120, 112, 104, 255])); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); return t; }); gl.uniform1i(at('uCount'), count);
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, visible = false, dead = false, pos = calm ? count : 0;

  /** Prints a poster: the photo in one ink on coloured paper, and very tall letters. */
  const print = (i: number) => {
    const img = imgs[i]; if (!img || !img.complete || !img.naturalWidth) return false; const a = img.naturalWidth / img.naturalHeight; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, sheets[i]!);
    if (i === 0) { try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { return false; } const k = W / H / a; gl.uniform2f(at('uWallFit'), Math.min(1, k), Math.min(1, 1 / k)); }
    else {
      const p = posters[i - 1]!, k = Math.min(dpr, 2200 / Math.max(W, H)), g = pen, tall = W / H < 0.95; g.canvas.width = Math.round(W * k); g.canvas.height = Math.round(H * k); g.setTransform(k, 0, 0, k, 0, 0); const w = Math.max(W, H * a), h = w / a, [fx, fy] = p.focus ?? [0.5, 0.5]; try { g.drawImage(img, clamp(W / 2 - fx * w, W - w, 0), clamp(H / 2 - fy * h, H - h, 0), w, h); } catch { return false; }
      const lay = (mode: GlobalCompositeOperation, color: string) => { g.globalCompositeOperation = mode; g.fillStyle = color; g.fillRect(0, 0, W, H); }; lay('saturation', '#808080'); lay('overlay', '#808080'); lay('color-dodge', '#3a3a3a'); lay('multiply', p.colors[0]); lay('lighten', p.colors[1]); g.globalCompositeOperation = 'source-over';
      const css = getComputedStyle(root.querySelector('h2')!), m = Math.max(24, Math.min(W, H) * 0.06), rows = tall ? p.title.toUpperCase().split(' ') : [p.title.toUpperCase()], room = W - m * 2; g.font = \`\${css.fontWeight} 100px \${css.fontFamily}\`; const wide = Math.max(...rows.map((q) => g.measureText(q).width)), px = Math.min((room / wide) * 100, (H * 0.86) / rows.length); g.font = \`\${css.fontWeight} \${px}px \${css.fontFamily}\`; g.textBaseline = 'alphabetic'; const low = H - m; g.fillStyle = p.colors[1]; const top = low - px * 0.76 - (rows.length - 1) * px * 0.82; const shade = g.createLinearGradient(0, top - px * 0.3, 0, top + px * 0.35); shade.addColorStop(0, \`\${p.colors[0]}00\`); shade.addColorStop(1, p.colors[0]); g.fillStyle = shade; g.fillRect(0, top - px * 0.3, W, H); g.fillStyle = p.colors[1]; rows.forEach((q, r) => g.fillText(q, m, low - (rows.length - 1 - r) * px * 0.82));
      const small = clamp(W * 0.034, 26, 56); g.font = \`\${css.fontWeight} \${small}px \${css.fontFamily}\`; const t = p.line.toUpperCase(), tw = g.measureText(t).width; g.fillStyle = p.colors[1]; g.fillRect(m, m, tw + small * 0.9, small * 1.45); g.fillStyle = p.colors[0]; g.fillText(t, m + small * 0.45, m + small * 1.08); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, g.canvas);
    }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); return true;
  };
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.9e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); if (!calm) root.style.height = \`\${Math.round(H * (1 + (count * 1.05 + 0.15) * options.length))}px\`; for (let i = 0; i <= count; i++) jobs.add(i); place(); run(); };
  /** No scraps stay where the words will stand. */
  const place = () => { let l = 1e5, t = 1e5, r = 0, b = 0; for (const el of root.querySelectorAll<HTMLElement>('.tp-words > :not(ul)')) { const range = document.createRange(); range.selectNodeContents(el); const q = el.tagName === 'A' ? el.getBoundingClientRect() : range.getBoundingClientRect(), s = stage.getBoundingClientRect(); l = Math.min(l, q.left - s.left); r = Math.max(r, q.right - s.left); t = Math.min(t, q.top - s.top); b = Math.max(b, q.bottom - s.top); } const up = calm || root.dataset.open === '' ? 0 : 30; gl.uniform4f(at('uText'), l, t - up, r, b - up); };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; for (const i of [1, 0, 2, 3, 4]) if (jobs.has(i) && print(i)) { jobs.delete(i); break; }
    const r = root.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - H)), goal = calm ? count : clamp((p * (count * 1.05 + 0.15) - 0.03) / 1.05, 0, count); pos += (goal - pos) * (calm ? 1 : 1 - Math.exp(-dt * 7)); if (Math.abs(goal - pos) < 0.0004) pos = goal; root.dataset.open = pos > count - 0.32 ? '' : 'no';
    gl.uniform2f(at('uSize'), W, H); gl.uniform1f(at('uDpr'), dpr); gl.uniform1f(at('uPos'), pos); gl.drawArrays(gl.TRIANGLES, 0, 3); if (!jobs.has(1) && root.dataset.begun === undefined) root.dataset.begun = ''; if (jobs.size || pos !== goal) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : ''; addEventListener('scroll', run, { signal, passive: true }); document.fonts.addEventListener('loadingdone', () => { for (let i = 1; i <= count; i++) jobs.add(i); place(); run(); }, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root); const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { imgs.forEach((q) => { q.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root); const watch = new ResizeObserver(size); watch.observe(stage); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); for (const k of ['live', 'begun', 'open']) delete root.dataset[k]; };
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

export function TornPosters({ posters = POSTERS, title = 'Nothing stays up for long', text = 'Three nights a week, one small cellar. Next month there will be new posters.', action = { label: 'See who plays tonight', href: '#tonight' }, wall = WALL, length = 1, className, style }: TornPostersProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), [calm, setCalm] = useState(false), few = posters.slice(0, 4), key = JSON.stringify([few, wall]);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (!root.current || !stage.current || !host.current) return;
    return createWall(root.current, stage.current, host.current, { posters: (JSON.parse(key) as [Poster[]])[0], length: clamp(length, 0.5, 4), calm });
  }, [key, length, calm]);

  return (
    <section ref={root} className={['tp', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="tp-stage">
        <div ref={host} className="tp-view" aria-hidden="true"><img src={wall} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} />{few.map((p) => <img key={p.src} src={p.src} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} />)}</div>
        <div className="tp-words">
          <h2>{title}</h2>
          <ul>{few.map((p) => <li key={p.title}><b>{p.title}</b> {p.line}</li>)}</ul>
          {text && <p>{text}</p>}{action && <a href={action.href}>{action.label}</a>}
        </div>
      </div>
    </section>
  );
}

export default TornPosters;
`;export{e as default};