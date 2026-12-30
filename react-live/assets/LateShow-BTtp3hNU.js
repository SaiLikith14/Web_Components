var e=`'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './LateShow.css';

export interface Film {
  /** A video of 4:3 or near it. It must allow use from other sites (CORS). */
  src: string;
  name: ReactNode;
  /** What is seen in it, for those who cannot see it. */
  about: string;
}
export interface Room {
  /** A photo with televisions in it, seen straight on. It must allow use from other sites (CORS). */
  src: string;
  /** Size in pixels that the screens below are measured in. */
  size: [width: number, height: number];
  /** Every screen as left, top, right, bottom. The first is the one you go into. Six at most. */
  screens: [number, number, number, number][];
}
export interface LateShowProps {
  title?: ReactNode;
  text?: ReactNode;
  film?: Film;
  link?: { label: string; href: string };
  room?: Room;
  /** Screens of scrolling, 2 to 5. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const REEL = 'Danse_serpentine_%28Lumi%C3%A8re%2C_1897%29.webm';
const FILM: Film = { src: \`https://upload.wikimedia.org/wikipedia/commons/transcoded/1/11/\${REEL}/\${REEL}.720p.vp9.webm#t=1.2\`, name: 'Danse serpentine, 1897', about: 'A dancer on a small stage swings wide silk sleeves that change colour as they turn.' };
const ROOM: Room = {
  src: 'https://images.unsplash.com/photo-1697465379722-98040bb9c509?w=2600&q=80&auto=format&fit=crop',
  size: [1560, 1034],
  screens: [[521, 429, 828, 664], [548, 842, 752, 1001], [1046, 264, 1194, 380], [1012, 683, 1174, 814], [1001, -28, 1222, 150], [1427, -28, 1610, 138]],
};

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
in vec2 at; out vec2 vAt; void main() { vAt = vec2(at.x, 1. - at.y); gl_Position = vec4(at * 2. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float; precision highp sampler2DArray;
in vec2 vAt; out vec4 o; uniform sampler2D uRoom, uFilm; uniform sampler2DArray uPast; uniform vec4 uView, uScreen[6]; uniform vec3 uGlow[6]; uniform float uPower[6], uLayer[6], uTime, uNear, uCount; uniform vec2 uSize;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec2 p = uView.xy + (vAt - .5) * uView.zw; vec3 photo = texture(uRoom, p / uSize).rgb, base = max(photo - .055, 0.); base = mix(vec3(dot(base, vec3(.3, .55, .15))), base, 1.25);
  vec3 light = vec3(.085, .10, .15), c; int inside = -1; vec2 best = vec2(0.); float cover = 0.;
  for (int i = 0; i < 6; i++) {
    if (float(i) >= uCount) break; vec4 s = uScreen[i]; vec2 mid = (s.xy + s.zw) * .5, half_ = (s.zw - s.xy) * .5, d = (p - mid) / half_; float far = length(max(abs(p - mid) - half_ * .85, 0.)) / 150.;
    light += uGlow[i] * (1.5 / (1. + far * far * 3.2) + .16 * exp(-far * .5)) * (half_.x / 130.);
    float k = pow(abs(d.x), 9.) + pow(abs(d.y), 9.), e = fwidth(k) + .02, m = 1. - smoothstep(1. - e, 1. + e, k); if (m > cover) { cover = m; inside = i; best = d; }
  }
  c = base * light; c = c / (1. + c * .35);
  if (inside >= 0) {
    float on = uPower[inside]; vec2 d = best; float wide = smoothstep(0., .45, on), tall = mix(.006, 1.02, pow(smoothstep(.35, 1., on), 2.)); vec2 q = vec2(d.x / max(wide, .001), d.y / tall); q *= 1. + .035 * dot(d.yx, d.yx) * (1. - uNear * .8); vec2 uv = q * .5 + .5; vec3 f; float layer = uLayer[inside];
    vec2 cell = floor(uv * vec2(300., 230.)); float snow = hash(cell + floor(uTime * 24.) * vec2(17., 31.));
    if (inside == 0) f = texture(uFilm, uv).rgb; else f = texture(uPast, vec3(uv, max(layer, 0.))).rgb * 1.15;
    f = mix(f, vec3(snow * .75, snow * .8, snow * .88), layer < -.5 ? 1. : .05); f = pow(f, vec3(1.12)) * 1.22;
    float lines = uv.y * 240., fine = clamp(1. - fwidth(lines) * 1.4, 0., 1.); f *= 1. - fine * (.34 - .24 * uNear) * (.5 + .5 * cos(lines * 6.2832)); float roll = fract(uv.y * .8 - uTime * .11); f *= 1. + .10 * smoothstep(.0, .06, roll) * smoothstep(.16, .06, roll) * (1. - uNear);
    float corner = 1. - .42 * (1. - uNear * .7) * smoothstep(.55, 1.5, length(d)); f *= corner; float in_ = step(abs(q.x), 1.) * step(abs(q.y), 1.), hot = (1. - smoothstep(.55, 1., on)) * smoothstep(.0, .08, on);
    f = mix(f, vec3(.85, .95, 1.), hot * .9) * in_ + hot * vec3(.5, .65, .8) * exp(-abs(d.y) * 26.) * wide * .6; vec3 glass = base * light * .30 + .012; c = mix(c, f * smoothstep(0., .1, on) + glass * (1. - .7 * uNear), cover);
  }
  c += (hash(gl_FragCoord.xy + fract(uTime) * 91.) - .5) * .028; o = vec4(c, 1.);
}\`;

/* ------------------------------------ Shop ---------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => v * v * v * (v * (v * 6 - 15) + 10);
const PAST = 72, PW = 192, PH = 144;

function openShop(root: HTMLElement, stage: HTMLElement, film: HTMLVideoElement, wall: HTMLImageElement, room: Room) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The televisions could not be drawn'); return null; }
  gl.useProgram(program); const u = (name: string) => gl.getUniformLocation(program, name), at = Object.fromEntries(['uView', 'uTime', 'uNear', 'uCount', 'uSize', 'uScreen', 'uGlow', 'uPower', 'uLayer'].map((k) => [k, u(k)]));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); const place = gl.getAttribLocation(program, 'at'); gl.enableVertexAttribArray(place); gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0);
  const texture = (unit: number, target: number, min: number) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(target, t); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, min], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(target, a, v); };
  texture(0, gl.TEXTURE_2D, gl.LINEAR_MIPMAP_LINEAR); texture(1, gl.TEXTURE_2D, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255])); texture(2, gl.TEXTURE_2D_ARRAY, gl.LINEAR); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.RGBA8, PW, PH, PAST);
  gl.uniform1i(u('uRoom'), 0); gl.uniform1i(u('uFilm'), 1); gl.uniform1i(u('uPast'), 2); gl.uniform2f(at.uSize!, ...room.size);
  const screens = room.screens.slice(0, 6), n = screens.length, [RW, RH] = room.size, first = screens[0]!, small = document.createElement('canvas'), pen = small.getContext('2d', { willReadFrequently: true })!, tint = new Float32Array(PAST * 3), glow = new Float32Array(18), power = new Float32Array(6), layers = new Float32Array(6), sets = screens.map((_, i) => ({ on: true, power: 0, from: 0.35 + i * 0.34 })), corners = new Float32Array(24);
  small.width = PW; small.height = PH; screens.forEach((s, i) => corners.set(s, i * 4)); gl.uniform4fv(at.uScreen!, corners); gl.uniform1f(at.uCount!, n);
  let W = 1, H = 1, frame = 0, before = 0, time = 0, born = -1, near = 0, seen = false, visible = false, dead = false, hung = false, shots = 0, last = -1, px = 0, py = 0, tx = 0, ty = 0, view: [number, number, number, number] = [0, 0, 1, 1];

  const hang = () => { if (!wall.complete || !wall.naturalWidth) return; gl.activeTexture(gl.TEXTURE0); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, wall); } catch { root.dispatchEvent(new Event('ls-fail')); return; } gl.generateMipmap(gl.TEXTURE_2D); hung = true; };
  // Every new picture of the film goes to the big set, and a small copy is kept for the sets that run behind
  const record = () => {
    if (film.readyState < 2 || film.currentTime === last) return; last = film.currentTime;
    try { gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, film); pen.drawImage(film, 0, 0, PW, PH); const k = shots % PAST, d = pen.getImageData(0, 0, PW, PH).data; gl.activeTexture(gl.TEXTURE2); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, k, PW, PH, 1, gl.RGBA, gl.UNSIGNED_BYTE, d); let r = 0, g = 0, b = 0, m = 0; for (let i = 0; i < d.length; i += 404) { const w = 0.15 + (Math.max(d[i]!, d[i + 1]!, d[i + 2]!) - Math.min(d[i]!, d[i + 1]!, d[i + 2]!)) / 90; r += d[i]! * w; g += d[i + 1]! * w; b += d[i + 2]! * w; m += w; } tint.set([r / m / 255, g / m / 255, b / m / 255], k * 3); shots++; } catch { root.dispatchEvent(new Event('ls-fail')); }
  };
  const draw = () => {
    const upright = W < H * 0.95, sw = first[2] - first[0], sh = first[3] - first[1], cx = (first[0] + first[2]) / 2, cy = (first[1] + first[3]) / 2, wide = Math.max(W / RW, H / RH) * 1.03, close = upright ? (W * 0.97) / sw : Math.max(W / sw, H / sh) * 1.03, t = ease(clamp((near - 0.08) / 0.7)), scale = wide * (close / wide) ** t, vw = W / scale, vh = H / scale, start = [clamp(RW / 2, W / wide / 2, RW - W / wide / 2), RH / 2] as const, slip = 1 - (wide / scale - wide / close) / (1 - wide / close), fx = upright ? cx : start[0] + (cx - start[0]) * slip, fy = start[1] + (cy - sh * (upright ? -0.12 : 0.03) - start[1]) * slip, room_ = 1 - t;
    view = [clamp(fx + px * 9 * room_, vw / 2, RW - vw / 2), clamp(fy + py * 6 * room_, vh / 2, RH - vh / 2), vw, vh];
    for (let i = 0; i < n; i++) { const s = sets[i]!, back = i ? i * 13 : 0, have = shots > back, k = (((shots - 1 - back) % PAST) + PAST) % PAST, p = s.power, lit = clamp((p - 0.4) / 0.6), flick = have ? 1 : 0.8 + 0.2 * Math.sin(time * 40 + i * 9); power[i] = p; layers[i] = have ? k : -1; for (let q = 0; q < 3; q++) glow[i * 3 + q] = (have ? tint[k * 3 + q]! * 1.5 : 0.42) * lit * flick; }
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform4f(at.uView!, ...view); gl.uniform1f(at.uTime!, time % 600); gl.uniform1f(at.uNear!, t); gl.uniform3fv(at.uGlow!, glow); gl.uniform1fv(at.uPower!, power); gl.uniform1fv(at.uLayer!, layers); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    root.toggleAttribute('data-in', near > 0.16); root.toggleAttribute('data-full', near > 0.74);
  };
  const reach = () => Math.max(1, root.offsetHeight - H), goal = () => clamp(-root.getBoundingClientRect().top / reach());
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; if (!hung) hang(); if (born < 0 && seen && hung) { born = time; near = goal(); root.dataset.begun = ''; }
    const held = root.hasAttribute('data-hold'); if (held && !film.paused) film.pause(); else if (!held && film.paused) film.play().catch(() => {}); record();
    const to = goal(); near += (to - near) * (1 - Math.exp(-dt * 6)); if (Math.abs(to - near) < 2e-4) near = to; px += (tx - px) * (1 - Math.exp(-dt * 3)); py += (ty - py) * (1 - Math.exp(-dt * 3));
    sets.forEach((s, i) => { const on = born >= 0 && time - born > s.from && (s.on || (i === 0 && near > 0.08)); s.power = clamp(s.power + (on ? dt / 0.75 : -dt / 0.45)); }); if (hung) draw(); run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; W = w; H = h; const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); if (hung) draw(); };
  const hit = (e: PointerEvent | MouseEvent) => { const r = stage.getBoundingClientRect(), x = view[0] + ((e.clientX - r.left) / W - 0.5) * view[2], y = view[1] + ((e.clientY - r.top) / H - 0.5) * view[3]; return screens.findIndex((s) => x > s[0] && x < s[2] && y > s[1] && y < s[3]); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('ls-fail')), { signal }); film.addEventListener('error', () => root.dispatchEvent(new Event('ls-fail')), { signal }); wall.addEventListener('load', hang, { signal });
  film.controls = false; film.muted = true; film.loop = true; wall.loading = 'eager'; root.dataset.live = ''; stage.prepend(canvas); measure(); const sizes = new ResizeObserver(measure); sizes.observe(stage);
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.3) seen = true; before = performance.now(); if (!visible) film.pause(); run(); }, { threshold: [0, 0.31] }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); if (document.hidden) film.pause(); run(); }, { signal });
  stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); tx = ((e.clientX - r.left) / W - 0.5) * 2; ty = ((e.clientY - r.top) / H - 0.5) * 2; stage.style.cursor = near < 0.3 && hit(e) >= 0 ? 'pointer' : ''; }, { signal });
  // A click switches a set off or on. The big one takes you in.
  stage.addEventListener('click', (e) => { if (near > 0.3 || (e.target as HTMLElement).closest('a, button')) return; const i = hit(e); if (i > 0) sets[i]!.on = !sets[i]!.on; else if (i === 0) window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + reach() * 0.9, behavior: 'smooth' }); }, { signal });
  root.addEventListener('focusin', (e) => { const el = e.target as HTMLElement; if (el.matches('a:focus-visible')) window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + reach() * 0.9, behavior: 'instant' }); }, { signal });
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); film.pause(); film.controls = true; canvas.remove(); stage.style.cursor = ''; gl.getExtension('WEBGL_lose_context')?.loseContext(); for (const k of ['live', 'begun', 'in', 'full']) delete root.dataset[k]; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function LateShow({ title = 'Old films, kept alive', text = 'We repair films that are older than anyone alive. Come in and watch one.', film = FILM, link = { label: 'See all the films', href: '#films' }, room = ROOM, length = 3, className, style }: LateShowProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), video = useRef<HTMLVideoElement>(null), wall = useRef<HTMLImageElement>(null), id = useId(), key = JSON.stringify(room), [held, setHeld] = useState(false);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current && video.current && wall.current) end = openShop(root.current, stage.current, video.current, wall.current, JSON.parse(key) as Room); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('ls-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('ls-fail', finish); finish(); };
  }, [key, film.src]);

  return (
    <section ref={root} className={\`ls\${className ? \` \${className}\` : ''}\`} data-hold={held ? '' : undefined} style={{ '--ls-room': clamp(length, 2, 5), ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="ls-stage">
        <img ref={wall} className="ls-wall" src={room.src} alt="" crossOrigin="anonymous" loading="lazy" onError={again} />
        <div className="ls-door"><h2 id={\`\${id}t\`}>{title}</h2><p>{text}</p></div>
        <figure>
          <video ref={video} src={film.src} crossOrigin="anonymous" aria-label={film.about} controls muted playsInline preload="metadata" />
          <figcaption><span>{film.name}</span><a href={link.href}>{link.label}</a></figcaption>
        </figure>
        <button type="button" onClick={() => setHeld(!held)}>{held ? 'Play the film' : 'Pause the film'}</button>
      </div>
    </section>
  );
}

export default LateShow;
`;export{e as default};