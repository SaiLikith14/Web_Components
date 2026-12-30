var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import './IronFilings.css';

/* ---------------------------------- Props --------------------------------- */

export interface IronFilingsProps {
  /** Two short words work best. The first one should be the shorter one: the magnet rests beside it. */
  title?: string;
  text?: ReactNode;
  action?: { label: string; href: string };
  /** Colours of the paper, the iron and the magnet. */
  colors?: [paper: string, iron: string, magnet: string];
  /** How many filings, from 2000 to 20000. Phones get half. */
  amount?: number;
  className?: string;
  style?: CSSProperties;
}

/* --------------------------------- Shaders -------------------------------- */

const MAGNET = \`
uniform vec2 uSize; uniform vec4 uMagnet; uniform float uDpr, uUnit;
vec2 local(vec2 px) { vec2 q = (px - uMagnet.xy) / uUnit; float c = cos(uMagnet.z), s = sin(uMagnet.z); return vec2(c * q.x + s * q.y, -s * q.x + c * q.y); } // the poles are at (0, -.5) and (0, .5)
float shape(vec2 q) { q.y = abs(q.y); float legs = max(abs(q.y - .5) - .2, max(-q.x, q.x - .8)); vec2 b = q - vec2(.8, 0.); float bow = max(abs(length(b) - .5) - .2, -b.x); return min(legs, bow); }\`;
const FULL = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const PAPER = \`#version 300 es
precision highp float; uniform vec3 uPaper; out vec4 o; \${MAGNET}
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
void main() { vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; vec3 c = uPaper * (1. + (noise(px * .7) - .5) * .035 + (noise(px * vec2(.12, .5)) - .5) * .02 + (hash(px) - .5) * .02); vec2 q = px / uSize - vec2(.3, .2); c *= 1.03 - .13 * dot(q, q); float d = shape(local(px - vec2(.05, .09) * uUnit)); c *= 1. - .42 * smoothstep(.16, -.12, d); o = vec4(c, 1.); }\`;
const IRON_VERTEX = \`#version 300 es
layout(location = 0) in vec4 aIron; layout(location = 1) in float aSeed; uniform vec2 uSize, uShift; uniform float uThick; out vec2 vAt; out float vSeed, vTurn;
void main() { vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; float c = cos(aIron.z), s = sin(aIron.z), w = uThick * (.7 + .7 * aSeed); vec2 p = vec2(q.x * (aIron.w + .7), q.y * (w + .7)); vAt = p / vec2(aIron.w, w); vSeed = aSeed; vTurn = aIron.z; p = aIron.xy + uShift + vec2(c * p.x - s * p.y, s * p.x + c * p.y); p = p / uSize * 2. - 1.; gl_Position = vec4(p.x, -p.y, 0., 1.); }\`;
const IRON = \`#version 300 es
precision highp float; in vec2 vAt; in float vSeed, vTurn; uniform vec3 uIron; uniform float uShade; out vec4 o;
void main() { float w = 1. - abs(vAt.x) * .75; float a = smoothstep(1.25, .7, abs(vAt.y) / max(w, .1)) * smoothstep(1.15, .9, abs(vAt.x)); if (uShade > 0.) { o = vec4(uIron * .4 * a * uShade, a * uShade); return; } float glint = pow(abs(sin(vTurn * 1. + .9 + vSeed * .7)), 14.) * smoothstep(.2, -.5, vAt.y); vec3 c = uIron * (.75 + .6 * vSeed) + vec3(.62, .66, .74) * glint * (.35 + .65 * vSeed); o = vec4(c * a, a); }\`;
const BODY = \`#version 300 es
precision highp float; uniform vec3 uRed; out vec4 o; \${MAGNET}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, q = local(px); float d = shape(q); if (d > .02) discard; float e = 1.5 / uUnit; float a = smoothstep(e * .5, -e * .5, d); vec2 g = vec2(shape(q + vec2(e, 0.)) - shape(q - vec2(e, 0.)), shape(q + vec2(0., e)) - shape(q - vec2(0., e))) / (2. * e); float s = sin(uMagnet.z), c = cos(uMagnet.z); g = vec2(c * g.x - s * g.y, s * g.x + c * g.y); float h = smoothstep(-.055, 0., d); vec3 n = normalize(vec3(g * h * 1.5, 1.)); vec3 l = normalize(vec3(-.5, -.75, .8));
  float steel = smoothstep(.262, .255, q.x), light = .55 + .55 * max(0., dot(n, l)); vec3 base = mix(uRed, vec3(.8, .82, .85) + .06 * sin(q.y * 420.) * .4 + .05 * sin(q.x * 160. + 2.), steel); vec3 col = base * light; col += pow(max(0., dot(reflect(-l, n), vec3(0., 0., 1.))), 22.) * mix(.55, .8, steel); float strip = smoothstep(.07, .0, abs(length(vec2(max(q.x - .8, 0.), q.y)) - .57)); col += strip * .13 * (1. - steel) + strip * .12 * steel; col *= 1. - .5 * smoothstep(.02, .0, abs(q.x - .262)); o = vec4(col * a, a);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (v: number) => v * v * (3 - 2 * v);
const chance = (i: number) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

function createIron(root: HTMLElement, host: HTMLElement, title: HTMLElement, options: { colors: [string, string, string]; amount: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const build = (v: string, f: string) => { const p = gl.createProgram(); for (const [type, c] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, c); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p) || 'The iron could not be drawn'); return null; } const at = new Map<string, WebGLUniformLocation | null>(); return { p, u: (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(p, n)); return at.get(n) ?? null; } }; };
  const paper = build(FULL, PAPER), iron = build(IRON_VERTEX, IRON), body = build(FULL, BODY); if (!paper || !iron || !body) return () => {};
  const { calm } = options, N = Math.round(innerWidth < 768 ? options.amount * 0.55 : options.amount), pos = new Float32Array(N * 4), vel = new Float32Array(N * 2), home = new Float32Array(N * 3), seeds = Float32Array.from({ length: N }, (_, i) => chance(i + 5)); const empty = gl.createVertexArray(), vao = gl.createVertexArray(), buffer = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(1, 1); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, pos.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(0, 1); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, dye = (c: string) => { pen.setTransform(1, 0, 0, 1, 0, 0); pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255] as const; }, dyes = options.colors.map(dye), stop = new AbortController(), { signal } = stop; host.append(canvas); gl.useProgram(paper.p); gl.uniform3f(paper.u('uPaper'), ...dyes[0]!); gl.useProgram(iron.p); gl.uniform3f(iron.u('uIron'), ...dyes[1]!); gl.useProgram(body.p); gl.uniform3f(body.u('uRed'), ...dyes[2]!);
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, unit = 100, letters = 0, start = calm ? 9 : -1, shape = '', quiet = 9, box = { l: 0, t: 0, r: 1, b: 1 }, rest: [number, number] = [0, 0]; const mag = { x: 0, y: 0, vx: 0, vy: 0, a: 0 }, hand = { x: 0, y: 0, on: false };

  /** Finds a place for every filing: most in the letters of the heading, the others scattered on the paper. */
  const lay = () => {
    const css = getComputedStyle(title), b = root.getBoundingClientRect(), px = parseFloat(css.fontSize), k = Math.min(1, 900 / W), walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT), range = document.createRange(), spots: [string, number, number, number][] = [], g = pen; g.setTransform(1, 0, 0, 1, 0, 0); g.canvas.width = Math.ceil(W * k); g.canvas.height = Math.ceil(H * k); const w = g.canvas.width, h = g.canvas.height; g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#fff'; g.font = \`\${css.fontWeight} \${px}px \${css.fontFamily}\`; g.letterSpacing = css.letterSpacing === 'normal' ? '0px' : css.letterSpacing; const m = g.measureText('H');
    while (walker.nextNode()) { const node = walker.currentNode as Text; for (const hit of node.data.matchAll(/\\S+/g)) { range.setStart(node, hit.index); range.setEnd(node, hit.index + hit[0].length); const r = range.getBoundingClientRect(); spots.push([hit[0], r.left - b.left, r.top - b.top + (r.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent, r.width]); } }
    const key = JSON.stringify([W, H, spots, g.font]); if (key === shape || !spots.length) return; const again = shape !== ''; shape = key; for (const [t, x, y] of spots) g.fillText(t, x, y); g.setTransform(1, 0, 0, 1, 0, 0); const data = g.getImageData(0, 0, w, h).data, ink = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : data[(Math.floor(y) * w + Math.floor(x)) * 4]! / 255), inside: number[] = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (data[(y * w + x) * 4]! > 120) inside.push(y * w + x);
    box = { l: Math.min(...spots.map((s) => s[1])), r: Math.max(...spots.map((s) => s[1] + s[3])), t: Math.min(...spots.map((s) => s[2])) - m.actualBoundingBoxAscent, b: Math.max(...spots.map((s) => s[2])) }; unit = clamp(px * 0.36, 44, 120); const f = spots[0]!, two = spots.length > 1 && spots[1]![2] > f[2]; const room = two && f[1] + f[3] + unit * 2.4 < W; rest = room ? [Math.min(f[1] + f[3] + unit * 1.45, W - unit * 1.72), f[2] - m.actualBoundingBoxAscent * 0.5] : [W * 0.6, Math.max(unit, box.t - unit * 1.5)];
    letters = Math.round(N * 0.82); const reach = Math.max(2, px * 0.028 * k), long = clamp(px * 0.0185, 2.2, 6.4), words = Array.from(root.querySelectorAll('.if-foot > *'), (e) => { const r = e.getBoundingClientRect(); return [r.left - b.left - 14, r.top - b.top - 12, r.right - b.left + 14, r.bottom - b.top + 12] as const; });
    for (let i = 0; i < N; i++) {
      const o = i * 4, q = i * 3, r1 = chance(i * 3 + 1), r2 = chance(i * 3 + 2), r3 = chance(i * 3 + 3); let x: number, y: number, a: number;
      if (i < letters && inside.length) { const c = inside[Math.floor(((i + r1) / letters) * inside.length)]!, cx = (c % w) + r2, cy = Math.floor(c / w) + r3; x = cx / k; y = cy / k; const dx = ink(cx - reach, cy) - ink(cx + reach, cy), dy = ink(cx, cy - reach) - ink(cx, cy + reach); if (Math.hypot(dx, dy) > 0.35) { a = Math.atan2(dy, dx) + (r2 - 0.5) * 0.9; x += Math.cos(a) * long * 0.35 * r3; y += Math.sin(a) * long * 0.35 * r3; } else a = Math.sin(x * 0.02 + y * 0.013) * 1.6 + (r3 - 0.5) * 1.5; } else { x = r1 * W; y = r2 * H; a = r3 * Math.PI; if (words.some((e) => x > e[0] && x < e[2] && y > e[1] && y < e[3])) y = r2 * H * 0.6; }
      home[q] = x; home[q + 1] = y; home[q + 2] = a; pos[o + 3] = long * (0.55 + 0.75 * r3); if (!again || calm) { pos[o] = calm || i >= letters ? x : chance(i * 7 + 4) * W; pos[o + 1] = calm || i >= letters ? y : chance(i * 7 + 5) * H; pos[o + 2] = calm ? a : r1 * Math.PI; }
    }
    if (!again || calm) { mag.x = calm ? rest[0] : -unit * 3; mag.y = calm ? rest[1] : (box.t + box.b) / 2; }
  };
  const size = () => { W = Math.max(1, root.clientWidth); H = Math.max(1, root.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); lay(); run(); };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; if (!calm) time += dt; if (start >= 0) start += dt; quiet = hand.on ? 0 : quiet + dt;
    const sweep = clamp((start - 0.25) / 1.9), reach = start < 0 ? -1 : (box.l - unit * 2) + (box.r - box.l + unit * 4) * ease(sweep); let tx: number, ty: number; // first the magnet runs along the heading and leaves the letters behind
    if (sweep < 1) { tx = start < 0 ? -unit * 3 : reach; ty = (box.t + box.b) / 2 + Math.sin(sweep * 9) * (box.b - box.t) * 0.3; } else if (hand.on) { tx = hand.x; ty = hand.y; } else { const w = calm ? 0 : ease(clamp((quiet - 1) / 2)); tx = rest[0] + Math.sin(time * 0.5) * unit * 0.3 * w; ty = rest[1] + Math.sin(time * 0.83 + 1) * unit * 0.55 * w; }
    const lag = 1 - Math.exp(-dt * (sweep < 1 ? 22 : hand.on ? 16 : 3)), ox = mag.x, oy = mag.y; if (!calm) { mag.x += (tx - mag.x) * lag; mag.y += (ty - mag.y) * lag; } const step = Math.max(dt, 0.008); mag.vx += ((mag.x - ox) / step - mag.vx) * 0.2; mag.vy += ((mag.y - oy) / step - mag.vy) * 0.2; const lean = calm ? -0.12 : clamp(mag.vy * 0.0007, -0.5, 0.5) - 0.12 + Math.sin(time * 0.6) * 0.06; mag.a += (lean - mag.a) * Math.min(1, dt * 7 + (calm ? 1 : 0));
    const sx = -Math.sin(mag.a) * unit * 0.5, sy = Math.cos(mag.a) * unit * 0.5, ax = mag.x - sx, ay = mag.y - sy, bx = mag.x + sx, by = mag.y + sy, far = unit * 2.6, far2 = far * far, drag = Math.exp(-dt * 9), first = start >= 0 && sweep < 1;
    for (let i = 0; i < N; i++) {
      const o = i * 4, q = i * 3, v = i * 2; let x = pos[o]!, y = pos[o + 1]!; const s = seeds[i]!, d1x = ax - x, d1y = ay - y, d2x = bx - x, d2y = by - y, d1 = d1x * d1x + d1y * d1y, d2 = d2x * d2x + d2y * d2y, near = Math.min(d1, d2); let fx = 0, fy = 0, want = home[q + 2]!, pull = 0;
      const free = i < letters && (start < 0 || (sweep < 1 && home[q]! > reach)); if (!free) { const k = i < letters ? (first ? 90 : 34 + 26 * s) : 9; fx = (home[q]! - x) * k; fy = (home[q + 1]! - y) * k; }
      if (near < far2) { const r1 = Math.sqrt(d1) + 1, r2 = Math.sqrt(d2) + 1, u = unit; const gx = d1x / (r1 * r1 * r1) - d2x / (r2 * r2 * r2), gy = d1y / (r1 * r1 * r1) - d2y / (r2 * r2 * r2); want = Math.atan2(gy, gx); const n = Math.sqrt(near), edge = 1 - n / far; pull = clamp(edge * 2.4); if (!calm) { const one = d1 < d2, nx = (one ? d1x : d2x) / (n + 1), ny = (one ? d1y : d2y) / (n + 1), stopAt = u * (0.2 + 0.42 * s * s), f = n > stopAt ? (u * u * u * 26 * edge) / (n * n + u * u * 0.12) : -(stopAt - n) * 160; const power = first ? 0.5 : i < letters ? 1 : 0.55; fx += nx * f * power; fy += ny * f * power; } }
      if (!calm) { vel[v] = (vel[v]! + fx * dt) * drag; vel[v + 1] = (vel[v + 1]! + fy * dt) * drag; x += vel[v]! * dt; y += vel[v + 1]! * dt; pos[o] = x; pos[o + 1] = y; }
      const now2 = pos[o + 2]!; let turn = (want - home[q + 2]!) % Math.PI; if (turn > Math.PI / 2) turn -= Math.PI; else if (turn < -Math.PI / 2) turn += Math.PI; let gap = (home[q + 2]! + turn * pull - now2) % Math.PI; if (gap > Math.PI / 2) gap -= Math.PI; else if (gap < -Math.PI / 2) gap += Math.PI; pos[o + 2] = now2 + gap * (calm ? 1 : Math.min(1, dt * (8 + 14 * pull)));
    }
    const common = (p: typeof paper) => { gl.useProgram(p.p); gl.uniform2f(p.u('uSize'), W, H); gl.uniform1f(p.u('uDpr'), dpr); gl.uniform1f(p.u('uUnit'), unit); gl.uniform4f(p.u('uMagnet'), mag.x, mag.y, mag.a, 0); }; gl.disable(gl.BLEND); gl.bindVertexArray(empty); common(paper); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.BLEND);
    gl.useProgram(iron.p); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos); gl.uniform2f(iron.u('uSize'), W, H); gl.uniform1f(iron.u('uThick'), clamp(unit * 0.0095, 0.6, 1.1)); gl.uniform2f(iron.u('uShift'), 1.4, 2.2); gl.uniform1f(iron.u('uShade'), 0.3); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N); gl.uniform2f(iron.u('uShift'), 0, 0); gl.uniform1f(iron.u('uShade'), 0); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N);
    gl.bindVertexArray(empty); common(body); gl.drawArrays(gl.TRIANGLES, 0, 3); if (root.dataset.begun === undefined) root.dataset.begun = ''; if (!calm) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = '';
  root.addEventListener('pointermove', (e) => { const b = root.getBoundingClientRect(); hand.x = e.clientX - b.left; hand.y = e.clientY - b.top; hand.on = !(e.target as Element).closest('.if-foot > *'); }, { signal, passive: true }); root.addEventListener('pointerdown', (e) => { const b = root.getBoundingClientRect(); hand.x = e.clientX - b.left; hand.y = e.clientY - b.top; hand.on = !(e.target as Element).closest('.if-foot > *'); }, { signal, passive: true }); for (const q of ['pointerleave', 'pointercancel'] as const) root.addEventListener(q, () => { hand.on = false; }, { signal });
  document.fonts.addEventListener('loadingdone', size, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.45 && start < 0) start = 0; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }, { threshold: [0, 0.46, 0.6] }); seen.observe(root);
  const watch = new ResizeObserver(size); watch.observe(root); watch.observe(title); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); delete root.dataset.live; delete root.dataset.begun; };
  canvas.addEventListener('webglcontextlost', finish);
  return () => { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
}

/* -------------------------------- Component -------------------------------- */

const COLORS: [string, string, string] = ['#f3b3c6', '#23242b', '#e0231c'];

export function IronFilings({ title = 'Come closer', text = 'We need two designers, and one person who can fix anything.', action = { label: 'See the jobs', href: '#jobs' }, colors = COLORS, amount = 16000, className, style }: IronFilingsProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), head = useRef<HTMLHeadingElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([title, colors]);
  useEffect(() => {
    if (!root.current || !host.current || !head.current) return;
    return createIron(root.current, host.current, head.current, { colors, amount: clamp(amount, 2000, 20000), calm });
    // \`key\` stands for the title and the colours
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, amount, calm]);

  return (
    <section ref={root} className={['if', className].filter(Boolean).join(' ')} style={{ '--_paper': colors[0], '--_iron': colors[1], ...style } as CSSProperties}>
      <div ref={host} className="if-view" aria-hidden="true" />
      <h2 ref={head}>{title}</h2>
      <div className="if-foot">{text && <p>{text}</p>}{action && <a href={action.href}>{action.label}</a>}</div>
    </section>
  );
}

export default IronFilings;
`;export{e as default};