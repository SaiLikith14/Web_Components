var e=`'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './DialUs.css';

/* ---------------------------------- Props --------------------------------- */

export interface PhonePhoto {
  src: string;
  srcSet?: string;
  alt: string;
  /** The part that must stay in view, as left, top, right and bottom. All numbers are parts of the photo's width, also the vertical ones. */
  box: [left: number, top: number, right: number, bottom: number];
  /** Middle of the dial, distance from there to the middle of the holes, and radius of one hole. */
  dial: [x: number, y: number, ring: number, hole: number];
  /** Angle of the hole of the 1, the step to the next hole, and the angle of the finger stop. In degrees, clockwise from the right. */
  angles: [one: number, step: number, stop: number];
  /** Outline of the finger stop, which does not turn. Eight points at most, measured from the middle of the dial. */
  stop: [x: number, y: number][];
  /** Two strips of bare wall, left and right, which continue the wall on wide screens. */
  wall: [leftEnd: number, rightStart: number];
}

export interface DialUsProps {
  title?: ReactNode;
  text?: ReactNode;
  /** The number as people read it, and the link that calls it. */
  phone?: { label: string; href: string };
  photo?: PhonePhoto;
  /** What the line below the number says. */
  words?: { start: string; more: (left: number) => string; wrong: (digit: string, next: string) => string; done: string };
  /** Lets the dial click. */
  sound?: boolean;
  /** Colour of the type. */
  color?: string;
  className?: string;
  style?: CSSProperties;
}

const url = (w: number) => \`https://images.unsplash.com/photo-1652964999467-91e0c97c5f71?w=\${w}&q=82&auto=format\`, k = 0.24 / 900;
const PHONE: PhonePhoto = {
  src: url(1800), srcSet: [1200, 1800, 2400].map((w) => \`\${url(w)} \${w}w\`).join(', '), alt: 'An old black telephone with a dial on a peach wall',
  box: [0.18, 0.31, 0.75, 1.13], dial: [0.56, 0.5888, 268 * k, 61 * k], angles: [-23, -27.9, 55], wall: [0.15, 0.86],
  stop: [[118, 163], [134, 172], [164, 234], [233, 298], [176, 339], [146, 288], [114, 196]].map(([x, y]) => [x! * k, y! * k]),
};
const WORDS = { start: 'Turn the dial. We’ll wait.', more: (left: number) => (left === 1 ? 'One more.' : \`\${left} to go.\`), wrong: (digit: string, next: string) => \`That was a \${digit}. Try a \${next}.\`, done: 'It’s ringing. Tap the number to call for real.' };

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto; uniform vec4 uPlace, uDial; uniform vec3 uAngles; uniform vec2 uSize, uWall, uStop[8]; uniform float uDpr, uTall, uTurn, uTime, uShake; uniform int uCorners, uHover; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
vec3 photo(vec2 p, vec2 dx, vec2 dy) { return textureGrad(uPhoto, vec2(p.x, p.y / uTall), vec2(dx.x, dx.y / uTall), vec2(dy.x, dy.y / uTall)).rgb; }
mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
vec2 hole(int i) { float a = uAngles.x + uAngles.y * float(i); return vec2(cos(a), sin(a)) * uDial.z; }
float stopAt(vec2 p) { // distance to the outline, negative inside
  float d = 1e3, s = 1.; int n = uCorners; for (int i = 0; i < n; i++) { vec2 a = uStop[i], b = uStop[(i + n - 1) % n], e = b - a, w = p - a, q = w - e * clamp(dot(w, e) / dot(e, e), 0., 1.); d = min(d, dot(q, q)); bvec3 c = bvec3(p.y >= a.y, p.y < b.y, e.x * w.y > e.y * w.x); if (all(c) || all(not(c))) s = -s; } return s * sqrt(d);
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, p = (px - uPlace.xy) / uPlace.z, e = vec2(1. / (uDpr * uPlace.z), 0.), w = p;
  if (p.x < 0.) w.x = uWall.x * (1. - abs(fract(p.x / uWall.x * .5) * 2. - 1.)); else if (p.x > 1.) { float r = 1. - uWall.y; w.x = 1. - r * (1. - abs(1. - 2. * fract((p.x - 1.) / r * .5))); } w.y = uTall - abs(uTall - abs(w.y)); // bare wall goes on
  float in_ = smoothstep(.0, .04, w.x - uWall.x) * smoothstep(.0, .04, uWall.y - w.x); w += vec2(sin(uTime * 83.), cos(uTime * 71.)) * .0016 * uShake * in_; vec3 c = photo(w, e.xy, e.yx);
  vec2 g = w - uDial.xy; float r = length(g), edge = uDial.z + uDial.w * 1.06, soft = 1.2 * e.x;
  if (r < edge && p.x > 0. && p.x < 1.) {
    float st = stopAt(g), moved = smoothstep(.0, .05, abs(uTurn)); mat2 back = turn(-uTurn); vec2 q = back * g, s = q; if (stopAt(q) < uDial.w * .32) s = turn(-.62) * q; // black metal where the stop was
    vec3 wheel = photo(uDial.xy + s, back * e.xy, back * e.yx); wheel *= 1. + .9 * moved * smoothstep(.9, 1., dot(normalize(g), normalize(vec2(-.75, -.66)))) * smoothstep(uDial.z * .7, edge, r); float d = 1e3; int near = 0; for (int i = 0; i < 10; i++) { float h = distance(q, hole(i)); if (h < d) { d = h; near = i; } }
    vec3 plate = vec3(.905, .89, .9) * (.94 + .06 * noise(g * 900.)); float f = 1e3; for (int i = 0; i < 10; i++) f = min(f, distance(g, hole(i) + vec2(-.0006, .0022))); plate = mix(photo(uDial.xy + g, e.xy, e.yx), plate, smoothstep(uDial.w * .72, uDial.w * .84, f)); // the numbers stay
    vec2 rim = q - hole(near); plate *= 1. - .62 * smoothstep(uDial.w * .62, uDial.w * 1.02, length(turn(uTurn) * rim - vec2(.0016, .0042))) ; if (near == uHover) plate = mix(plate, plate * vec3(1.05, .86, .62), .7);
    vec3 m = mix(plate, wheel, smoothstep(uDial.w - soft, uDial.w + soft, d)); float on = max(moved, near == uHover && d < uDial.w ? 1. : 0.) * smoothstep(edge, edge - soft * 3., r); vec3 still = c; c = mix(c, m, on); c = mix(c, c * .55, moved * smoothstep(.006, .0, stopAt(g - vec2(.002, .003)))); c = mix(c, still, smoothstep(soft, -soft, st) * moved);
  }
  vec2 u = px / uSize.y + vec2(.018 * sin(uTime * .21), .012 * sin(uTime * .17)); float along = u.x * .82 + u.y * .57, over = u.y * .9 - u.x * .34, b = .02 + .03 * u.y; // light through a window with a tree
  float pane = smoothstep(.0, b, abs(fract(along * 1.55 + .18) - .5) - .035) * smoothstep(.0, b, abs(fract(over * 1.9 + .3) - .5) - .03) * smoothstep(-.12, .1, along) , leaf = smoothstep(.36, .62, noise(u * 5. + vec2(uTime * .05, .06 * sin(uTime * .7))) * .65 + noise(u * 13. + .1 * sin(uTime * .9 + u.yx * 4.)) * .35);
  c *= mix(vec3(.74, .7, .76), vec3(1.07, 1.03, .97), pane * mix(.35, 1., leaf)); o = vec4(c + (hash(gl_FragCoord.xy) - .5) * .012, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), RAD = Math.PI / 180;
const PLACES = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

function createPhone(root: HTMLElement, host: HTMLElement, options: { photo: PhonePhoto; sound: boolean; calm: boolean; dialled: (digit: string) => void }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The telephone could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const places = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(program, n)); return places.get(n) ?? null; };
  const { photo, calm, sound, dialled } = options, stop = new AbortController(), { signal } = stop, img = host.querySelector('img')!, holes = Array.from(root.querySelectorAll<HTMLButtonElement>('.du-hole')), hint = root.querySelector<HTMLElement>('.du-text')!, [one, step, end] = photo.angles, reach = (i: number) => end - (one + step * i) - 9;
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, ready = false, turn = 0, speed = 0, target = -1, ringing = 0, hover = -1, shown = false, clicks = 0, audio: AudioContext | null = null, place = { x: 0, y: 0, w: 1 };
  const hold = { i: -1, last: 0, sum: 0, x: 0, y: 0, moved: false, id: -1 };

  const tock = (loud: number) => { if (!sound || !audio) return; const t = audio.currentTime, osc = audio.createOscillator(), amp = audio.createGain(); osc.type = 'square'; osc.frequency.setValueAtTime(1500, t); osc.frequency.exponentialRampToValueAtTime(180, t + 0.022); amp.gain.setValueAtTime(loud, t); amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.04); osc.connect(amp).connect(audio.destination); osc.start(t); osc.stop(t + 0.05); };
  const upload = () => {
    if (ready || !img.complete || !img.naturalWidth || img.dataset.failed) return; gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { img.dataset.failed = ''; return; }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); ready = true; root.dataset.begun = '';
  };
  const size = () => {
    W = Math.max(1, root.clientWidth); H = Math.max(1, root.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height);
    const [l, t, r, b] = photo.box, tall = W / H < 0.95; let w: number, x: number, y: number;
    if (tall) { const top = hint.offsetTop + hint.offsetHeight + 22, room = H - top; w = Math.min((W * 0.86) / (r - l), (room * 1.12) / (b - t)); x = W / 2 - ((l + r) / 2) * w; y = top - t * w; } else { w = Math.min((H * 1.12) / (b - t), (W * 0.475) / (r - l)); x = W * 0.75 - ((l + r) / 2) * w; y = Math.max(H * 0.07, H * 0.52 - ((b - t) / 2) * w) - t * w; }
    place = { x, y, w }; const [cx, cy, ring, hole] = photo.dial, d = Math.max(44, hole * w * 2); holes.forEach((q, i) => { const a = (one + step * i) * RAD; q.style.left = \`\${x + (cx + Math.cos(a) * ring) * w}px\`; q.style.top = \`\${y + (cy + Math.sin(a) * ring) * w}px\`; q.style.width = q.style.height = \`\${d}px\`; }); run();
  };
  const angle = (e: PointerEvent) => { const b = root.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - place.y - photo.dial[1] * place.w, e.clientX - b.left - place.x - photo.dial[0] * place.w) / RAD; };
  const letGo = (i: number) => { dialled(PLACES[i]!); };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; upload(); if (!ready) { if (!img.dataset.failed) run(); return; } if (!calm) time += dt; ringing = Math.max(0, ringing - dt);
    if (hold.i >= 0 && hold.moved) { turn += (clamp(hold.sum, 0, reach(hold.i)) - turn) * (1 - Math.exp(-dt * 30)); speed = 0; }
    else if (target >= 0) { const max = reach(target); speed = Math.min(620, speed + dt * 2600); turn = Math.min(max, turn + speed * dt); if (turn >= max - 0.1) { letGo(target); target = -1; speed = 0; } }
    else if (turn > 0) { speed = Math.min(330, speed + dt * 1500); turn = Math.max(0, turn - speed * dt); const c = Math.floor(turn / Math.abs(step)); if (c !== clicks) { clicks = c; tock(0.05); } if (!turn) { speed = 0; tock(0.12); } }
    const shake = ringing > 0 && (ringing % 1.6) > 0.7 ? 1 : 0, stops = new Float32Array(16); photo.stop.slice(0, 8).forEach((s, i) => stops.set(s, i * 2));
    gl.uniform4f(u('uPlace'), place.x, place.y, place.w, 0); gl.uniform4f(u('uDial'), ...photo.dial); gl.uniform3f(u('uAngles'), one * RAD, step * RAD, end * RAD); gl.uniform2f(u('uSize'), W, H); gl.uniform2f(u('uWall'), ...photo.wall); gl.uniform2fv(u('uStop[0]'), stops); gl.uniform1i(u('uCorners'), Math.min(8, photo.stop.length)); gl.uniform1i(u('uHover'), hover); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTall'), img.naturalHeight / img.naturalWidth); gl.uniform1f(u('uTurn'), turn * RAD); gl.uniform1f(u('uTime'), time); gl.uniform1f(u('uShake'), calm ? 0 : shake); gl.drawArrays(gl.TRIANGLES, 0, 3); if (!calm) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = '';
  const auto = (i: number) => { if (hold.moved || target >= 0) return; if (calm) { letGo(i); return; } if (turn > 1) { turn = 0; } target = i; speed = 0; run(); };
  holes.forEach((q, i) => {
    q.addEventListener('pointerdown', (e) => { if (e.button) return; if (sound) { audio ??= new AudioContext(); void audio.resume(); } if (calm || target >= 0) return; q.setPointerCapture(e.pointerId); Object.assign(hold, { i, last: angle(e), sum: 0, x: e.clientX, y: e.clientY, moved: false, id: e.pointerId }); }, { signal });
    q.addEventListener('pointermove', (e) => { if (hold.i !== i || hold.id !== e.pointerId) return; const a = angle(e); let d = a - hold.last; d -= Math.round(d / 360) * 360; hold.last = a; if (Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 7) hold.moved = true; hold.sum = clamp(hold.sum + d, -10, reach(i) + 20); run(); }, { signal });
    const up = () => { if (hold.i !== i) return; if (hold.moved) { if (hold.sum > reach(i) - 8) letGo(i); clicks = Math.floor(turn / Math.abs(step)); q.dataset.dragged = ''; setTimeout(() => { delete q.dataset.dragged; }, 0); } hold.i = -1; hold.moved = false; };
    q.addEventListener('pointerup', up, { signal }); q.addEventListener('pointercancel', up, { signal }); q.addEventListener('click', () => { if (q.dataset.dragged === undefined) auto(i); }, { signal });
    for (const [n, on] of [['pointerenter', true], ['pointerleave', false], ['focus', true], ['blur', false]] as const) q.addEventListener(n, (e) => { if ('pointerType' in e && (e as PointerEvent).pointerType !== 'mouse') return; hover = on ? i : hover === i ? -1 : hover; run(); }, { signal });
  });
  const ring = () => { ringing = 3.9; run(); }; root.addEventListener('du-ring', ring, { signal });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); img.addEventListener('load', run, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const first = new IntersectionObserver(([e]) => { if (!e?.isIntersecting || shown || calm) return; shown = true; first.disconnect(); setTimeout(() => { if (!dead && hold.i < 0 && target < 0 && !root.dataset.used) auto(Math.max(0, PLACES.indexOf(root.dataset.next ?? '1'))); }, 1100); }, { threshold: 0.6 }); first.observe(root); // it dials the first number for you
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { img.loading = 'eager'; soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(root); watch.observe(hint); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); first.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); void audio?.close(); delete root.dataset.live; delete root.dataset.begun; };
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

const NUMBER = { label: '020 7946 0018', href: 'tel:+442079460018' };

export function DialUs({ title = 'Go on, call.', text = 'Real phone, real people. Weekdays from nine to six.', phone = NUMBER, photo = PHONE, words = WORDS, sound = false, color = '#34100c', className, style }: DialUsProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false), [count, setCount] = useState(0), [wrong, setWrong] = useState('');
  const digits = phone.label.replace(/\\D/g, ''), done = count >= digits.length, now = useRef({ digits, count }); now.current = { digits, count };
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => { setCount(0); setWrong(''); }, [digits]);
  const dialled = useCallback((digit: string) => {
    const { digits: all, count: at } = now.current; if (root.current) root.current.dataset.used = '';
    const from = at >= all.length ? 0 : at; if (all[from] !== digit) { setCount(from); setWrong(digit); return; }
    setWrong(''); setCount(from + 1); if (from + 1 === all.length) root.current?.dispatchEvent(new Event('du-ring'));
  }, []);
  const key = JSON.stringify(photo);
  useEffect(() => {
    if (!root.current || !host.current) return;
    return createPhone(root.current, host.current, { photo, sound, calm, dialled });
    // \`key\` stands for the photo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, sound, calm, dialled]);

  let at = -1;
  return (
    <section ref={root} className={['du', className].filter(Boolean).join(' ')} data-next={digits[done ? 0 : count]} style={{ '--_type': color, ...style } as CSSProperties}>
      <div ref={host} className="du-view"><img src={photo.src} srcSet={photo.srcSet} sizes="(min-width: 960px) 85vw, 170vw" alt={photo.alt} crossOrigin="anonymous" loading="lazy" decoding="async" draggable={false} onError={again} /></div>
      <div className="du-text">
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        <a href={phone.href} aria-label={\`Call \${phone.label}\`}>{phone.label.split(' ').map((part, i) => <span key={i} className="du-part">{Array.from(part).map((c, j) => { if (/\\d/.test(c)) at += 1; return <span key={j} data-on={at < count}>{c}</span>; })}</span>)}</a>
        <p className="du-say" role="status">{wrong ? words.wrong(wrong, digits[count] ?? digits[0] ?? '') : done ? words.done : count ? words.more(digits.length - count) : words.start}</p>
      </div>
      <div className="du-dial" role="group" aria-label="Dial">{PLACES.map((d) => <button key={d} type="button" className="du-hole" aria-label={\`Dial \${d}\`} />)}</div>
    </section>
  );
}

export default DialUs;
`;export{e as default};