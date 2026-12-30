var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './LongTable.css';

export interface Course { title: ReactNode; text: ReactNode; photo: string }

export interface LongTableProps {
  heading?: ReactNode;
  intro?: ReactNode;
  /** Three to six passages. Photos are taken from straight above on a dark table, and allow use from other sites (CORS). */
  courses?: Course[];
  link?: { label: string; href: string };
  /** Colour of the lamp, six hex digits. */
  lamp?: string;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=1600&q=80&auto=format&fit=crop\`;
const COURSES: Course[] = [
  { title: 'Whoever comes first, cuts', text: 'We start at four with the onions. Nobody talks much, everybody cries a little, and by five we know each other.', photo: photo('1575023661725-2a021d96bf2b') },
  { title: 'The bowl goes round', text: 'Peaches from the tree behind the house, plums from the neighbour. Take one and pass it on. That is the only rule we have.', photo: photo('1575023497656-1b8d04dc6f75') },
  { title: 'Then somebody bakes', text: 'It is never the same person and never the same cake. The corner piece belongs to whoever did the washing up last time.', photo: photo('1564495584622-0bb3af6f668e') },
  { title: 'We stay for the walnuts', text: 'The candles are down, the children are asleep on the coats, and there is always one more story before the last shell is cracked.', photo: photo('1563865436826-3d20161e7ebd') },
];

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
in vec2 at; out vec2 vAt; void main() { vAt = at; gl_Position = vec4(at * 2. - 1., 0., 1.); }\`;
const COMMON = \`#version 300 es
precision highp float; in vec2 vAt; out vec4 o; uniform vec2 uSize; float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }\`;
// First the table and everything on it. Alpha says how tall a thing is.
const TABLE = \`\${COMMON} uniform sampler2D uPhoto[3]; uniform vec4 uRect[3]; uniform float uOn[3], uTop;
vec3 pick(int k, vec2 q) { if (k == 0) return texture(uPhoto[0], q).rgb; if (k == 1) return texture(uPhoto[1], q).rgb; return texture(uPhoto[2], q).rgb; }
void main() {
  vec2 p = vec2(vAt.x, 1. - vAt.y) * uSize, w = p + vec2(0., uTop); float grain = noise(w * vec2(.006, .010)) * .5 + noise(w * .035) * .3 + noise(w * .4) * .2; vec3 c = vec3(.168, .178, .176) * (.80 + .40 * grain); float tall = 0.;
  for (int k = 0; k < 3; k++) { if (uOn[k] < .01) continue; vec2 q = (p - uRect[k].xy) / uRect[k].zw; if (q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1.) continue; vec2 e = min(q, 1. - q) * uRect[k].zw; float open = min(uRect[k].x < 2. ? 1e4 : q.x * uRect[k].z, uRect[k].x + uRect[k].z > uSize.x - 2. ? 1e4 : (1. - q.x) * uRect[k].z); float soft = min(uRect[k].z * .24, 200.), a = smoothstep(0., soft, open - noise(w * .012) * soft * .4) * smoothstep(0., soft * .7, e.y - noise(w * .014 + 7.) * soft * .3) * uOn[k]; vec3 t = pick(k, q); float hi = max(t.r, max(t.g, t.b)), lo = min(t.r, min(t.g, t.b)); float thing = smoothstep(.36, .56, hi + (hi - lo) * .55); c = mix(c, t, a); tall = mix(tall, thing, a); }
  o = vec4(c, tall);
}\`;
// Then the lamp, its light, and the shadows it makes
const LIGHT = \`\${COMMON} uniform sampler2D uTable; uniform vec3 uLamp, uShade; uniform vec2 uHang; uniform float uOnLamp, uTime, uBig;
vec2 uv(vec2 p) { return vec2(p.x, uSize.y - p.y) / uSize; } float tall(vec2 p, float lod) { return textureLod(uTable, uv(p), lod).a; }
void main() {
  vec2 p = vec2(vAt.x, 1. - vAt.y) * uSize; vec4 t = texture(uTable, uv(p)); vec2 to = uLamp.xy - p; float d = length(to); vec2 dir = to / max(d, 1.);
  float e = 5.; vec2 g = vec2(tall(p + vec2(e, 0.), 2.5) - tall(p - vec2(e, 0.), 2.5), tall(p + vec2(0., e), 2.5) - tall(p - vec2(0., e), 2.5)); vec3 n = normalize(vec3(-g * 1.1, 1.)), l = normalize(vec3(to, uLamp.z)); float rise = uLamp.z / max(d, 1.), dark = 0., own = t.a;
  float jig = hash(gl_FragCoord.xy); for (int i = 0; i < 14; i++) { float s = (float(i) + jig) * uBig * .10; if (s > d) break; float over = tall(p + dir * s, 1.5 + float(i) * .12) * uBig * .42 - own * uBig * .40 - s * rise; dark = max(dark, clamp(over / (uBig * .16), 0., 1.) * (1. - float(i) / 20.)); }
  float reach = min(max(uSize.x, uSize.y * .8) * .36, 620.), fall = 1. / (1. + pow(d / reach, 2.6) * 3.2); float lit = uOnLamp * fall * (1. - dark * .82) * clamp(.30 + .92 * dot(n, l) / max(l.z, .35) * mix(1., l.z, .4), 0., 1.8); vec3 base = pow(t.rgb, vec3(2.2)); base *= mix(1.15, 1.0, t.a);
  vec3 c = base * (vec3(.085, .105, .15) + vec3(1., .76, .48) * lit * 3.0); float shine = pow(max(dot(reflect(-l, n), vec3(0., 0., 1.)), 0.), 22.); c += vec3(1., .75, .45) * shine * lit * .05 * (.4 + t.a);
  // The lamp from above: enamel, a warm line at the rim, and the cable that comes towards us
  vec2 v = p - uHang; float r = uBig, q = length(v) / r; vec2 away = normalize(uHang - uSize * vec2(.5, .42) + vec2(.01, -90.)); float along = dot(v, away), wide = mix(1.6, 5.5, clamp(along / (uSize.y * .7), 0., 1.)); c += vec3(1., .55, .18) * uOnLamp * exp(-max(q - 1., 0.) * 9.) * .16;
  if (q < 1.02) { float up = sqrt(max(1. - q * q, 0.)); vec3 m = normalize(vec3(v / r * .95, .35 + up)); vec3 paint = uShade * (.10 + .55 * pow(max(dot(m, normalize(vec3(-.5, -.65, .6))), 0.), 1.4)); paint += vec3(.55, .66, .72) * (pow(max(dot(m, normalize(vec3(-.42, -.55, .8))), 0.), 40.) * .32 + smoothstep(.55, .95, q) * .05); paint += vec3(.8, .45, .18) * smoothstep(.82, 1., q) * uOnLamp * .10; paint *= 1. - .35 * smoothstep(.36, .30, q) + .25 * smoothstep(.31, .27, q); float lip = smoothstep(.945, .955, q); paint = mix(paint, vec3(1., .66, .32) * (.05 + uOnLamp * .55), lip * .8); float cap = smoothstep(.17, .155, q); paint = mix(paint, vec3(.42, .30, .14) * (.3 + .9 * max(dot(m, normalize(vec3(-.5, -.6, .7))), 0.)), cap); c = mix(c, paint, smoothstep(1.02, 1.0, q)); }
  if (along > 0.) { float side = abs(dot(v, vec2(-away.y, away.x))), blur = 1. + along * .006; c = mix(c, vec3(.012, .011, .010) + vec3(.05, .04, .03) * smoothstep(wide, 0., side), smoothstep(wide + blur, wide - blur, side) * .92); }
  c = c / (1. + c * .95) * 1.55; c = pow(max(c, 0.), vec3(.4545)); o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 60.) - .5) * .016, 1.);
}\`;

/* ------------------------------------ Table --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rgb = (hex: string) => { const n = parseInt(hex.replace('#', ''), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => (v / 255) ** 2.2) as [number, number, number]; };

function lay(root: HTMLElement, stage: HTMLElement, lamp: string) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const build = (code: string, names: string[]) => {
    const p = gl.createProgram(); gl.bindAttribLocation(p, 0, 'at'); for (const [type, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, code]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); gl.deleteShader(s); }
    gl.linkProgram(p); return gl.getProgramParameter(p, gl.LINK_STATUS) ? { p, u: Object.fromEntries(names.map((k) => [k, gl.getUniformLocation(p, k)])) as Record<string, WebGLUniformLocation | null> } : null;
  };
  const table = build(TABLE, ['uPhoto', 'uRect', 'uOn', 'uSize', 'uTop']), light = build(LIGHT, ['uTable', 'uSize', 'uLamp', 'uShade', 'uHang', 'uOnLamp', 'uTime', 'uBig']); if (!table || !light) return null;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const imgs = [...root.querySelectorAll<HTMLImageElement>('.lt-photo')], done = imgs.map(() => 0), textures = imgs.map(() => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([38, 40, 40, 255])); return t; }), flat = gl.createTexture(), room = gl.createFramebuffer(), shade = rgb(lamp);
  let W = 1, H = 1, frame = 0, before = 0, time = 0, visible = false, seen = false, dead = false, start = -1, x = 0, y = 0, vx = 0, vy = 0, last = 0, mx = 0, my = 0;

  const develop = () => imgs.forEach((img, i) => { if (done[i] || !img.complete || !img.naturalWidth) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, textures[i]!); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { root.dispatchEvent(new Event('lt-fail')); return; } gl.generateMipmap(gl.TEXTURE_2D); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v); done[i] = 0.01; });
  const big = () => clamp(W * 0.062, 40, 104);
  /** Where the lamp wants to hang: beside the passage in the middle of the window. */
  const home = () => { let sum = 0, at = 0; const mid = H * 0.5; imgs.forEach((img) => { const r = img.getBoundingClientRect(), s = stage.getBoundingClientRect(), near = Math.exp(-(((r.top + r.height / 2 - s.top - mid) / (H * 0.42)) ** 2)), inner = r.left - s.left < 2 ? r.right - s.left - r.width * 0.30 : r.left - s.left + r.width * 0.30; sum += near; at += near * (W < 760 ? W * (r.left - s.left < -W * 0.3 ? 0.80 : 0.24) : inner); }); const base = W * 0.82, k = clamp(sum * 1.4); return [base * (1 - k) + (sum > 0.001 ? at / sum : base) * k + mx * W * 0.05, H * (W < 760 ? 0.30 : 0.40) + my * H * 0.05] as const; };

  const draw = (dt: number) => {
    const s = stage.getBoundingClientRect(), near = imgs.map((img, i) => { const r = img.getBoundingClientRect(); return { i, r, far: Math.abs(r.top + r.height / 2 - s.top - H / 2) }; }).sort((a, b) => a.far - b.far).slice(0, 3), rects: number[] = [], on: number[] = []; for (let k = 0; k < 3; k++) { const n = near[k]; if (n && done[n.i]) done[n.i] = Math.min(1, done[n.i]! + dt * 1.4); rects.push(...(n ? [n.r.left - s.left, n.r.top - s.top, n.r.width, n.r.height] : [0, 0, 1, 1])); on.push(n ? done[n.i]! : 0); gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, textures[n ? n.i : 0]!); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, room); gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(table.p); gl.uniform1iv(table.u.uPhoto!, [0, 1, 2]); gl.uniform4fv(table.u.uRect!, rects); gl.uniform1fv(table.u.uOn!, on); gl.uniform2f(table.u.uSize!, W, H); gl.uniform1f(table.u.uTop!, s.top - root.getBoundingClientRect().top); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    const age = start < 0 ? -1 : time - start, flick = age < 0 ? 0 : age < 0.7 ? (Math.sin(age * 46) > 0.35 ? 0.7 : 0.06) : Math.min(1, 0.7 + (age - 0.7) * 0.6), b = big(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.useProgram(light.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, flat); gl.generateMipmap(gl.TEXTURE_2D); gl.uniform1i(light.u.uTable!, 0); gl.uniform2f(light.u.uSize!, W, H); gl.uniform3f(light.u.uLamp!, x, y, b * 3.1); gl.uniform2f(light.u.uHang!, x + (x - W / 2) * 0.10, y + (y - H * 0.42) * 0.10); gl.uniform3f(light.u.uShade!, ...shade); gl.uniform1f(light.u.uOnLamp!, flick * (1 + 0.012 * Math.sin(time * 9))); gl.uniform1f(light.u.uTime!, time % 100); gl.uniform1f(light.u.uBig!, b); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; develop(); if (start < 0 && seen && (done.some(Boolean) || time > 4)) { start = time; vx += W * 0.35; root.dataset.begun = ''; }
    const [hx, hy] = home(), top = root.getBoundingClientRect().top, pull = clamp(last - top, -140, 140); last = top; vy -= pull * 2.6; vx += pull * 0.7 * Math.sin(time * 0.6); vx += Math.sin(time * 1.9) * dt * 34; vy += Math.cos(time * 1.4) * dt * 18; vx += (hx - x) * 9 * dt; vy += (hy - y) * 9 * dt; const drag = Math.exp(-dt * 1.15); vx *= drag; vy *= drag; x += vx * dt; y += vy * dt; draw(dt); wake();
  };
  const wake = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; W = w; H = h; const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, flat); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v); gl.bindFramebuffer(gl.FRAMEBUFFER, room); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, flat, 0); [x, y] = home(); vx = vy = 0; draw(0); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('lt-fail')), { signal }); root.dataset.live = ''; imgs.forEach((i) => { i.loading = 'eager'; }); stage.append(canvas); measure(); const sizes = new ResizeObserver(measure); sizes.observe(stage); last = root.getBoundingClientRect().top;
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.3) seen = true; before = performance.now(); last = root.getBoundingClientRect().top; wake(); }, { threshold: [0, 0.31] }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); wake(); }, { signal });
  root.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); mx = ((e.clientX - r.left) / W - 0.5) * 2; my = ((e.clientY - r.top) / H - 0.5) * 2; const near = Math.hypot(e.clientX - r.left - x, e.clientY - r.top - y); if (near < big() * 1.3) { vx += clamp(e.movementX, -40, 40) * 5; vy += clamp(e.movementY, -40, 40) * 5; } }, { signal });
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); for (const k of ['live', 'begun']) delete root.dataset[k]; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function LongTable({ heading = 'There is always one more chair', intro = 'Every last Sunday of the month we push all the tables together.', courses = COURSES, link = { label: 'Come and sit with us', href: '#join' }, lamp = '#1f5a45', className, style }: LongTableProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), id = useId(), key = JSON.stringify([courses.map((c) => c.photo), lamp]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current) end = lay(root.current, stage.current, (JSON.parse(key) as [string[], string])[1]); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('lt-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('lt-fail', finish); finish(); };
  }, [key]);

  return (
    <section ref={root} className={\`lt\${className ? \` \${className}\` : ''}\`} style={style} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="lt-stage" aria-hidden="true" />
      <div className="lt-story">
        <header><h2 id={\`\${id}t\`}>{heading}</h2><p>{intro}</p></header>
        {courses.map((c, i) => (
          <article key={c.photo + i}>
            <img className="lt-photo" src={c.photo} alt="" crossOrigin="anonymous" loading="lazy" onError={again} />
            <div><h3>{c.title}</h3><p>{c.text}</p>{link && i === courses.length - 1 ? <a href={link.href}>{link.label}</a> : null}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default LongTable;
`;export{e as default};