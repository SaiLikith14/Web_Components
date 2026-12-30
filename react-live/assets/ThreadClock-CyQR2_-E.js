var e=`'use client';

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './ThreadClock.css';

/* ---------------------------------- Props --------------------------------- */

/** Opening and closing time in hours, 9.5 is half past nine. \`null\` is a day off. */
export type OpenHours = [open: number, close: number] | null;

export interface ThreadClockProps {
  /** Seven days, Sunday first. */
  hours?: OpenHours[];
  /** Time zone of the shop, such as "Europe/Lisbon". Without it, the visitor's own time counts. */
  timeZone?: string;
  /** Language and style of the times, such as "en-US" for 7:00 PM. */
  locale?: string;
  text?: ReactNode;
  action?: { label: string; href: string };
  /** The hours take turns with these colours. */
  colors?: string[];
  /** Photo of the board. */
  board?: string;
  words?: { open: string; closed: string; slider: string; now: string };
  className?: string;
  style?: CSSProperties;
}

const DAY: OpenHours = [10, 19];
const HOURS: OpenHours[] = [null, null, DAY, DAY, DAY, DAY, [9, 16]];
const COLORS = ['#ffc21f', '#ff5a36', '#f7ead2', '#3fd3a0'];
const WORDS = { open: 'Open until {time}', closed: 'Closed, back {day} at {time}', slider: 'What about later?', now: 'Back to now' };

/* --------------------------------- Shaders -------------------------------- */

const NAILS = 180, STEPS = 20;
const VERTEX = \`#version 300 es
precision highp float;
layout(location = 0) in vec4 aLine; layout(location = 1) in vec4 aInk; layout(location = 2) in vec2 aMove; // from and to, colour and way, swing and shade
uniform vec2 uSize; uniform highp float uThick; uniform highp int uPart; out vec2 vAt; out vec3 vInk; out float vSoft;
void main() {
  float shade = aMove.y; vec2 p; vInk = aInk.rgb; vSoft = shade;
  if (uPart == 1) { vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; vAt = q * (shade > .5 ? 2.2 : 1.15); p = aLine.xy + vAt * uThick * (shade > .5 ? 1. : 1.) + (shade > .5 ? vec2(.9, 1.9) * uThick : vec2(0.)); }
  else { float u = float(gl_VertexID >> 1) / \${STEPS}. * aInk.w, v = float(gl_VertexID & 1) * 2. - 1.; vec2 d = aLine.zw - aLine.xy; float l = max(length(d), 1.); vec2 n = vec2(-d.y, d.x) / l; float wide = uThick * (shade > .5 ? 2.1 : 1.) + .6; p = aLine.xy + d * u + n * (v * wide + sin(3.14159 * u) * aMove.x) + (shade > .5 ? vec2(1.1, 2.3) * uThick : vec2(0.)); vAt = vec2(u * l, v * wide); }
  gl_Position = vec4(p.x / uSize.x * 2. - 1., 1. - p.y / uSize.y * 2., 0., 1.);
}\`;
const FRAGMENT = \`#version 300 es
precision highp float;
in vec2 vAt; in vec3 vInk; in float vSoft; uniform highp float uThick; uniform highp int uPart; out vec4 o;
void main() {
  if (uPart == 1) { float r = length(vAt), e = fwidth(r); if (vSoft > .5) { o = vec4(vec3(.01, .02, .08), 1.) * .6 * smoothstep(2.1, .3, r); return; } float a = smoothstep(1. + e, 1. - e, r); vec3 n = vec3(vAt, sqrt(max(0., 1. - r * r))); float l = max(0., dot(n, normalize(vec3(-.5, -.65, .6)))); vec3 c = vec3(.72, .5, .2) * (.32 + .75 * l) + vec3(1., .9, .66) * pow(l, 14.) * .9; c *= .75 + .25 * smoothstep(.95, .7, r); o = vec4(c, 1.) * a; return; }
  float v = vAt.y / uThick; if (vSoft > .5) { o = vec4(vec3(.01, .02, .08), 1.) * .42 * smoothstep(2.1, .2, abs(v)); return; }
  float a = smoothstep(uThick + .6, uThick - .4, abs(vAt.y)), h = sqrt(max(0., 1. - v * v)), twist = sin(vAt.x / uThick * 1.25 + v * 2.4); vec3 c = vInk * (.5 + .55 * h) * (.86 + .2 * twist) + .16 * pow(h, 5.) * (.6 + .4 * twist) * (1. - .5 * v); o = vec4(c, 1.) * a;
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), wrap = (v: number, n: number) => ((v % n) + n) % n;

function createClock(root: HTMLElement, host: HTMLElement, dial: HTMLElement, options: { colors: string[]; calm: boolean; read: () => number }) {
  const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true }); if (!context) return null; const gl: WebGL2RenderingContext = context;
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); gl.deleteShader(s); } gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); const at = (n: string) => gl.getUniformLocation(program, n), uSize = at('uSize'), uThick = at('uThick'), uPart = at('uPart'), data = new Float32Array(NAILS * 4 * 10); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
  [[0, 4, 0], [1, 4, 16], [2, 2, 32]].forEach(([i, n, from]) => { gl.enableVertexAttribArray(i!); gl.vertexAttribPointer(i!, n!, gl.FLOAT, false, 40, from!); gl.vertexAttribDivisor(i!, 1); });
  const { calm, read } = options, pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, inks = options.colors.map((c) => { pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255] as const; }), stop = new AbortController(), { signal } = stop, swings = new Float32Array(NAILS * 2).fill(-1e9), power = new Float32Array(NAILS * 2);
  let W = 1, H = 1, cx = 0, cy = 0, R = 100, frame = 0, before = 0, shown = NaN, last = '', visible = false, dead = false, ringing = 0, px = NaN, py = NaN; let lines: number[] = [];

  const nail = (i: number) => { const a = (wrap(i, NAILS) / NAILS) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R] as const; };
  const size = () => { const a = root.getBoundingClientRect(), b = dial.getBoundingClientRect(); W = Math.max(1, root.clientWidth); H = Math.max(1, root.clientHeight); cx = b.left - a.left + b.width / 2; cy = b.top - a.top + b.height / 2; R = b.width / 2 - 8; const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); last = ''; run(); };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.05); before = now; frame = 0; const goal = read(); if (Number.isNaN(shown)) shown = calm ? goal : goal - 5200; let gap = goal - shown; if (Math.abs(gap) > 5400) { shown = goal - Math.sign(gap) * 5400; gap = goal - shown; } shown = calm || Math.abs(gap) < 2 ? goal : shown + gap * (1 - Math.exp(-dt * 2.6)); const moving = Math.abs(goal - shown) > 1;
    const hour = Math.floor(shown / 3600), part = (shown / 3600 - hour) * NAILS, whole = Math.floor(part), rest = part - whole, tip = moving ? rest : calm ? 0 : clamp((rest - 0.92) / 0.08), key = \`\${hour} \${whole} \${tip.toFixed(3)}\`; const swing = now < ringing;
    if (key !== last || swing) {
      last = key; let n = 0; lines = []; for (const h of [hour - 1, hour]) { const petals = wrap(h, 12) + 1, ink = inks[wrap(h, inks.length)]!, count = h === hour ? whole + (tip > 0 ? 1 : 0) : NAILS; for (let i = 0; i < count; i++) { const [x0, y0] = nail(i), [x1, y1] = nail(i * (petals + 1)); if (Math.abs(x0 - x1) + Math.abs(y0 - y1) < 1) continue; const id = (h === hour ? NAILS : 0) + i, t = (now - swings[id]!) / 1000, move = t < 1.6 ? Math.sin(t * 74) * Math.exp(-t * 3.4) * power[id]! : 0, tone = 0.9 + 0.2 * wrap(Math.sin(i * 12.9898) * 43758.5, 1), way = h === hour && i === whole ? tip : 1; for (const shade of [1, 0]) data.set([x0, y0, x1, y1, ink[0] * tone, ink[1] * tone, ink[2] * tone, way, move, shade], n++ * 10); lines.push(x0, y0, x1, y1, id); } }
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(uSize, W, H); gl.uniform1f(uThick, clamp(R / 330, 0.55, 1.5)); gl.uniform1i(uPart, 0); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n * 10); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (STEPS + 1) * 2, n);
      n = 0; for (const shade of [1, 0]) for (let i = 0; i < NAILS; i++) { const [x, y] = nail(i); data.set([x, y, 0, 0, 0, 0, 0, 0, 0, shade], n++ * 10); } gl.uniform1f(uThick, clamp(R / 105, 1.5, 4.4)); gl.uniform1i(uPart, 1); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n * 10); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); root.dataset.begun = '';
    }
    run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : ''; document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  if (!calm) root.addEventListener('pointermove', (e) => { const b = root.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; if (!Number.isNaN(px) && Math.hypot(x - cx, y - cy) < R * 1.1) { const now = performance.now(), force = clamp(Math.hypot(x - px, y - py) / 14, 0.25, 1) * R * 0.02; for (let i = 0; i < lines.length; i += 5) { const ax = lines[i]!, ay = lines[i + 1]!, dx = lines[i + 2]! - ax, dy = lines[i + 3]! - ay, a = dx * (py - ay) - dy * (px - ax), c = dx * (y - ay) - dy * (x - ax); if (a * c >= 0) continue; const u = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy); if (u < 0 || u > 1) continue; const id = lines[i + 4]!; if (now - swings[id]! < 160) continue; swings[id] = now; power[id] = force * Math.sign(c); ringing = now + 1700; } run(); } px = x; py = y; }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }, { threshold: 0.12 }); seen.observe(root); const watch = new ResizeObserver(size); watch.observe(root); watch.observe(dial); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); delete root.dataset.live; delete root.dataset.begun; }; canvas.addEventListener('webglcontextlost', finish);
  return () => { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* ----------------------------------- Time ---------------------------------- */

/** Day of the week and seconds since midnight, in the time zone of the shop. */
function shopTime(timeZone?: string): [day: number, seconds: number] {
  const now = new Date(); if (!timeZone) return [now.getDay(), now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000];
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', weekday: 'short', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(now).map((p) => [p.type, p.value]));
  return [['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday ?? 'Sun'), Number(parts.hour) * 3600 + Number(parts.minute) * 60 + Number(parts.second) + now.getMilliseconds() / 1000];
}

/* -------------------------------- Component -------------------------------- */

export function ThreadClock({ hours = HOURS, timeZone, locale = 'en-GB', text = 'Count the finished petals and you have the hour. A new thread goes up every twenty seconds.', action = { label: 'Plan a visit', href: '#visit' }, colors = COLORS, board = 'https://images.unsplash.com/photo-1611242319342-ed0d65b1a0f0?w=2000&q=80&auto=format', words = WORDS, className, style }: ThreadClockProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), dial = useRef<HTMLDivElement>(null), picked = useRef<number | null>(null), id = useId(), [now, setNow] = useState<[number, number] | null>(null), [pick, setPick] = useState<number | null>(null), [calm, setCalm] = useState(false), key = JSON.stringify(colors);
  const clock = useMemo(() => new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }), [locale]), day = useMemo(() => new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }), [locale]), say = (h: number) => clock.format(new Date(Math.round(h * 3600) * 1000));
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => { const look = () => setNow((old) => { const [d, s] = shopTime(timeZone), m = Math.floor(s / 60); return old && old[0] === d && old[1] === m ? old : [d, m]; }); look(); const timer = setInterval(look, 1000); return () => clearInterval(timer); }, [timeZone]);
  useEffect(() => {
    if (!root.current || !host.current || !dial.current) return; const start = performance.now(), first = shopTime(timeZone)[1];
    return createClock(root.current, host.current, dial.current, { colors: JSON.parse(key) as string[], calm, read: () => (picked.current === null ? first + (performance.now() - start) / 1000 : picked.current * 60) }) ?? undefined;
  }, [key, calm, timeZone]);
  const choose = (m: number | null) => { picked.current = m; setPick(m); };

  const minute = pick ?? now?.[1] ?? 0, today = now?.[0] ?? 0, h = minute / 60, open = hours[today]; let status = '';
  if (open && h >= open[0] && h < open[1]) status = words.open.replace('{time}', say(open[1]));
  else for (let i = 0; i < 8; i++) { const next = hours[(today + i) % 7]; if (!next || (i === 0 && h >= next[0])) continue; status = words.closed.replace('{day}', i === 0 ? '' : day.format(new Date(Date.UTC(2023, 0, 1 + ((today + i) % 7))))).replace('{time}', say(next[0])).replace(/\\s+/g, ' '); break; }

  return (
    <section ref={root} className={['tc', className].filter(Boolean).join(' ')} style={style}>
      <img className="tc-board" src={board} alt="" loading="lazy" decoding="async" onError={again} />
      <div ref={host} className="tc-view" aria-hidden="true" />
      <div className="tc-words">
        <time>{now ? clock.format(new Date(minute * 60000)) : '\\u00a0'}</time>
        <h2>{now ? status : '\\u00a0'}</h2>
        {text && <p>{text}</p>}
        <div className="tc-later"><label htmlFor={id}>{words.slider}</label><button type="button" hidden={pick === null} onClick={() => choose(null)}>{words.now}</button><input id={id} type="range" min={0} max={1439} step={5} value={minute} aria-valuetext={\`\${say(minute / 60)}. \${status}\`} onChange={(e) => choose(Number(e.target.value))} /></div>
        {action && <a href={action.href}>{action.label}</a>}
      </div>
      <div ref={dial} className="tc-dial" />
    </section>
  );
}

export default ThreadClock;
`;export{e as default};