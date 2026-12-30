var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './NeonRain.css';

/* ---------------------------------- Props --------------------------------- */

export interface NeonLine {
  text: string;
  /** Colour of the light, as #rrggbb. */
  color: string;
}

export interface NeonRainProps {
  /** One to three short lines, up to 48 letters together. They wrap by themselves on phones. */
  lines?: NeonLine[];
  text?: ReactNode;
  action?: { label: string; href: string };
  /** Labels of the button that stops and starts the rain. */
  rainLabels?: [stop: string, start: string];
  /** Photo of a brick wall. */
  wall?: string;
  /** Photo of asphalt, taken from above. */
  street?: string;
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const url = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=1800&q=80&auto=format\`;
const LINES: NeonLine[] = [{ text: 'Come in,', color: '#ff3a1c' }, { text: 'it’s raining', color: '#2ff0b0' }];

/* --------------------------------- Shaders -------------------------------- */

const MOST = 48;
const VERTEX = \`#version 300 es
out vec2 vUv; void main() { vUv = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.; gl_Position = vec4(vUv * 2. - 1., 0., 1.); }\`;
const COMMON = \`#version 300 es
precision highp float;
in vec2 vUv; out vec4 o; uniform sampler2D uSign; uniform float uOn[\${MOST}]; uniform vec3 uColors[3];
float power(vec4 s) { return uOn[clamp(int(s.g * 255. / 5. + .5), 0, \${MOST - 1})]; }
vec3 color(vec4 s) { return uColors[clamp(int(s.b * 255. / 100. + .5), 0, 2)]; }\`;
const LIGHT = \`\${COMMON}
void main() { vec4 s = texture(uSign, vUv); vec4 n = texelFetch(uSign, ivec2(vUv * vec2(textureSize(uSign, 0))), 0); o = vec4(color(n) * s.r * power(n), 1.); }\`;
const BLUR = \`#version 300 es
precision highp float;
in vec2 vUv; out vec4 o; uniform sampler2D uFrom; uniform vec2 uStep;
void main() { vec3 c = vec3(0.); float w = 0.; for (int i = -9; i <= 9; i++) { float k = exp(-float(i * i) / 32.); c += texture(uFrom, vUv + uStep * float(i)).rgb * k; w += k; } o = vec4(c / w, 1.); }\`;
const SCENE = \`\${COMMON}
uniform sampler2D uNear, uFar, uWall, uStreet; uniform vec2 uSize, uBrick; uniform float uFoot, uDpr, uTime, uRain;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
vec3 wall(vec2 p) {
  vec2 uv = p / vec2(uSize.x, uFoot); vec3 near = textureLod(uNear, uv, 0.).rgb, far = textureLod(uFar, uv, 0.).rgb; vec3 brick = texture(uWall, (p - vec2(uSize.x, uFoot) * .5) / uBrick + .5).rgb; brick = pow(brick, vec3(1.7)); float grey = dot(brick, vec3(.33));
  vec3 c = mix(vec3(grey), brick, .4) * 3.2 * (near * 1.5 + far * 3.4 + vec3(.034, .045, .085)) + far * .05; c *= 1. - .4 * smoothstep(uFoot - 90., uFoot, p.y);
  vec2 px = 1. / vec2(uSize.x, uFoot); c *= 1. - .6 * textureLod(uSign, uv - vec2(-3., -7.) * -px, 1.5).r; vec4 s = textureLod(uSign, uv, 0.), n = texelFetch(uSign, clamp(ivec2(uv * vec2(textureSize(uSign, 0))), ivec2(0), textureSize(uSign, 0) - 1), 0); float inner = textureLod(uSign, uv, 2.).r, on = power(n); vec3 ink = color(n);
  vec3 off = vec3(.022, .024, .03) + .075 * smoothstep(.6, 1., inner) * vec3(.8, .9, 1.) + near * .35, lit = mix(ink * 2.2, ink * 1.6 + .85, smoothstep(.45, .98, inner)); return mix(c, mix(off, lit, on), smoothstep(.25, .75, s.r));
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; vec3 c;
  if (p.y < uFoot) c = wall(p);
  else {
    float deep = uSize.y - uFoot, t = (p.y - uFoot) / deep, d = 1. / (t + .2); vec2 g = vec2((p.x - uSize.x * .5) / deep * d * .55, d * .9); float stone = pow(texture(uStreet, g * .62).r, 1.3) * 2.2; float pool = smoothstep(.47, .56, noise(g * vec2(1.1, 1.9) + 3.7) * .68 + noise(g * vec2(3.1, 5.) + 9.) * .24 + noise(g * 14.) * .08 + .06 * t);
    vec2 push = vec2(0.); float ring = 0.; for (int l = 0; l < 3; l++) { float fl = float(l), z = 2.6 + fl * 1.3; vec2 q = g * vec2(1., 1.) * z + fl * 7.3, id = floor(q); float beat = uTime * 1.1 + hash(id + fl) * 9., k = fract(beat); vec2 at = .3 + .4 * vec2(hash(id + floor(beat) * 1.7), hash(id * 1.3 + floor(beat))); vec2 v = fract(q) - at; float r = length(v), w = sin((r - k * .34) * 95.) * exp(-abs(r - k * .34) * 30.) * (1. - k) * uRain; push += v / max(r, .02) * w; ring += max(0., w); }
    float wave = noise(vec2(p.x * .02, p.y * .09 - uTime * .7)) - .5; vec2 m = vec2(p.x, uFoot - (p.y - uFoot) * 1.32) + push * 13. * (.4 + t) + vec2(wave * 26. * (.25 + t) + (stone - .5) * 5., (noise(vec2(p.x * .012, p.y * .16 + uTime * .5)) - .5) * 14.); vec2 size = vec2(uSize.x, uFoot);
    vec3 rough = vec3(0.); for (int i = 0; i < 7; i++) { vec2 q = m + vec2((stone - .5) * 16., (float(i) - 3. + hash(p + float(i))) * 24. * (.35 + t)); rough += textureLod(uNear, q / size, 0.).rgb; } rough /= 7.; vec3 far = textureLod(uFar, m / size, 0.).rgb;
    vec3 dry = stone * (far * .85 + vec3(.012, .016, .03)) + rough * (.16 + 1.5 * stone * stone) ; vec3 wet = wall(m) * .5 + rough * .42 + far * .14 + ring * (far * 1.6 + .03); c = mix(dry, wet, pool * .93); c *= mix(.12, 1., smoothstep(0., .09, t)); c *= 1. - .5 * smoothstep(.35, 1., t);
  }
  vec3 haze = textureLod(uFar, vec2(p.x, min(p.y, uFoot * 2. - p.y)) / vec2(uSize.x, uFoot), 0.).rgb; float drops = 0.;
  for (int l = 0; l < 3; l++) { float fl = float(l), w = 9. + fl * 8., x = (p.x + p.y * .055) / w, id = floor(x), r = hash(vec2(id, fl)), tall = 240. + fl * 170., y = p.y / tall - uTime * (2.5 + fl * .5 + r) * 1. + r * 17., row = floor(y), a = step(.5, hash(vec2(id * 1.7, row))), f = fract(y); drops += a * smoothstep(.62, .97, f) * step(f, .98) * smoothstep(.075 + .012 * fl, .0, abs(fract(x) - .3 - .4 * hash(vec2(id, row)))) * (.45 + .35 * fl); }
  c += drops * uRain * (haze * 1.5 + vec3(.022, .028, .042)); c = 1. - exp(-c * 1.35); c = pow(c, vec3(1. / 2.2)); o = vec4(c + (hash(gl_FragCoord.xy) - .5) / 200., 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), chance = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

function createSign(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { lines: NeonLine[]; length: number; calm: boolean }) {
  const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!context) return null;
  const gl: WebGL2RenderingContext = context, build = (code: string) => { const p = gl.createProgram(); for (const [type, src] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, code]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); const seen = new Map<string, WebGLUniformLocation | null>(); return { p, ok: !!gl.getProgramParameter(p, gl.LINK_STATUS), at: (n: string) => { if (!seen.has(n)) seen.set(n, gl.getUniformLocation(p, n)); return seen.get(n) ?? null; } }; };
  const light = build(LIGHT), blur = build(BLUR), scene = build(SCENE); if (!light.ok || !blur.ok || !scene.ok) return null;
  host.append(canvas); gl.bindVertexArray(gl.createVertexArray()); const fine = !!gl.getExtension('EXT_color_buffer_float'), { lines, calm } = options, letters = Math.min(MOST, lines.reduce((n, l) => n + [...l.text.replace(/\\s/g, '')].length, 0)), first = Math.min(letters, [...(lines[0]?.text ?? '').split(' ')[0]!].length), imgs = [...host.querySelectorAll('img')], stop = new AbortController(), { signal } = stop, pen = document.createElement('canvas').getContext('2d')!;
  const texture = (repeat = false) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([50, 50, 56, 255])); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, repeat ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE); return t; };
  const sign = texture(), photos = [texture(), texture(true)] as const, tiny = [0, 1, 2, 3].map(() => ({ t: texture(), f: gl.createFramebuffer(), w: 1, h: 1 })), jobs = new Set([0, 1]), on = new Float32Array(MOST), since = new Float32Array(MOST).fill(-1), boxes: [number, number, number, number][] = [];
  const colors = new Float32Array(9); lines.slice(0, 3).forEach((l, i) => { const n = parseInt(l.color.replace('#', ''), 16) || 0; [n >> 16, (n >> 8) & 255, n & 255].forEach((v, k) => { colors[i * 3 + k] = (v / 255) ** 2.2; }); });
  let W = 1, H = 1, foot = 1, dpr = 1, frame = 0, before = 0, clock = calm ? 3.4 : 0, rain = 1, raining = true, entered = -1, visible = false, dead = false, ready = false;

  /** Sets the letters as large as they fit. Red holds the tubes, green the number of the letter, blue the line. */
  function write() {
    const k = Math.min(dpr, 2048 / W), g = pen, css = getComputedStyle(root.querySelector('h2')!), m = Math.max(22, W * 0.06), room = W - m * 2, high = foot * 0.74; g.canvas.width = Math.round(W * k); g.canvas.height = Math.round(foot * k); g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, foot); g.font = \`\${css.fontWeight} 100px \${css.fontFamily}\`; const wide = (t: string) => g.measureText(t).width;
    let best: { px: number; rows: [string, number][] } = { px: 0, rows: [] }; for (let px = 24; px < 420; px += 4) { const rows: [string, number][] = []; let fits = true; lines.slice(0, 3).forEach((l, i) => { let row = ''; for (const word of l.text.split(' ')) { const next = row ? \`\${row} \${word}\` : word; if ((wide(next) * px) / 100 <= room) row = next; else { if (row) rows.push([row, i]); row = word; if ((wide(word) * px) / 100 > room) fits = false; } } rows.push([row, i]); }); if (!fits || rows.length * px * 0.96 > high) break; best = { px, rows }; }
    const { px, rows } = best, lead = px * 0.96; g.font = \`\${css.fontWeight} \${px}px \${css.fontFamily}\`; g.textBaseline = 'alphabetic'; let n = 0; boxes.length = 0; const top = foot * 0.52 - (rows.length * lead) / 2; g.globalCompositeOperation = 'lighter';
    rows.forEach(([t, line], r) => { let x = (W - wide(t)) / 2, y = top + r * lead + px * 0.76; x = Math.max(m, x); for (const c of t) { const w = wide(c); if (c.trim() && n < MOST) { g.fillStyle = \`rgb(0,\${n * 5},\${line * 100})\`; g.fillRect(x, y - px * 0.76, w, lead); g.fillStyle = '#f00'; g.fillText(c, x, y); boxes[n] = [x, y - px * 0.76, x + w, y + px * 0.2]; n++; } x += w; } }); g.globalCompositeOperation = 'source-over';
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sign); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, g.canvas); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); run();
  }
  function size() {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); foot = Math.round(H * (W / H < 0.8 ? 0.6 : 0.65)); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.7e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); if (!calm) root.style.height = \`\${Math.round(H * (1 + 1.1 * options.length))}px\`;
    tiny.forEach((b, i) => { const by = i < 2 ? 3 : 14; b.w = Math.max(8, Math.round(W / by)); b.h = Math.max(8, Math.round(foot / by)); gl.bindTexture(gl.TEXTURE_2D, b.t); if (fine) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, b.w, b.h, 0, gl.RGBA, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, b.w, b.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, b.t, 0); }); gl.bindFramebuffer(gl.FRAMEBUFFER, null); write();
  }
  const load = (i: number) => { const img = imgs[i]; if (!img?.complete || !img.naturalWidth) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, photos[i]!); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } catch { /* the plain colour stays */ } jobs.delete(i); };
  const bind = (unit: number, t: WebGLTexture | null, where: WebGLUniformLocation | null) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(where, unit); }, fill = () => gl.drawArrays(gl.TRIANGLES, 0, 3);
  const soften = (from: WebGLTexture | null, a: (typeof tiny)[0], b: (typeof tiny)[0], step: number) => { gl.useProgram(blur.p); gl.viewport(0, 0, a.w, a.h); gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); bind(0, from, blur.at('uFrom')); gl.uniform2f(blur.at('uStep'), step / a.w, 0); fill(); gl.bindFramebuffer(gl.FRAMEBUFFER, a.f); bind(0, b.t, blur.at('uFrom')); gl.uniform2f(blur.at('uStep'), 0, step / a.h); fill(); };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.05); before = now; frame = 0; if (!calm) { rain += ((raining ? 1 : 0) - rain) * (1 - Math.exp(-dt * 3)); clock += dt * (raining ? 1 : Math.max(0, rain - 0.02)); } for (const i of jobs) load(i);
    const r = root.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - H)); if (ready && entered < 0) entered = now; const age = entered < 0 ? 0 : (now - entered) / 1000, lit = calm ? letters : Math.max(Math.min(first, Math.floor(Math.max(0, age - 0.3) * 5)), Math.ceil(clamp((p - 0.04) / 0.72) * (letters - first)) + (p > 0.04 ? first : 0)); let busy = false;
    for (let i = 0; i < letters; i++) { const want = i < lit; if (want && since[i]! < 0) since[i] = now; if (!want) since[i] = -1; const a = want ? (calm ? 9 : (now - since[i]!) / 1000) : 0; let v = 0; if (want) { v = a < 0.75 ? (chance(Math.floor(a * 14) + i * 9.7) > 0.62 - a * 0.7 ? 0.9 : 0.1) : 0.96 + 0.04 * Math.sin(now * 0.004 + i); if (!calm && raining && i === letters - 4 && a > 2 && chance(Math.floor(now / 90)) < 0.5 && chance(Math.floor(now / 2600) + 4) < 0.3) v *= 0.35; } on[i] = on[i]! + (v - on[i]!) * (calm ? 1 : 1 - Math.exp(-dt * (v > on[i]! ? 42 : 16))); if (Math.abs(v - on[i]!) > 0.01 || (want && a < 1)) busy = true; }
    root.dataset.open = lit >= letters ? '' : 'no'; gl.useProgram(light.p); gl.viewport(0, 0, tiny[0]!.w, tiny[0]!.h); gl.bindFramebuffer(gl.FRAMEBUFFER, tiny[0]!.f); bind(0, sign, light.at('uSign')); gl.uniform1fv(light.at('uOn[0]'), on); gl.uniform3fv(light.at('uColors[0]'), colors); fill(); const wide = Math.max(1, Math.min(W, 1500) / 900); soften(tiny[0]!.t, tiny[0]!, tiny[1]!, 1.0 * wide); soften(tiny[0]!.t, tiny[2]!, tiny[3]!, 1.1 * wide);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(scene.p); bind(0, sign, scene.at('uSign')); bind(1, tiny[0]!.t, scene.at('uNear')); bind(2, tiny[2]!.t, scene.at('uFar')); bind(3, photos[0], scene.at('uWall')); bind(4, photos[1], scene.at('uStreet')); gl.uniform1fv(scene.at('uOn[0]'), on); gl.uniform3fv(scene.at('uColors[0]'), colors); gl.uniform2f(scene.at('uSize'), W, H); const img = imgs[0], shape = img?.naturalWidth ? img.naturalWidth / img.naturalHeight : 1.5, bw = Math.max(W, foot * shape); gl.uniform2f(scene.at('uBrick'), bw, bw / shape); gl.uniform1f(scene.at('uFoot'), foot); gl.uniform1f(scene.at('uDpr'), dpr); gl.uniform1f(scene.at('uTime'), clock); gl.uniform1f(scene.at('uRain'), rain); fill();
    if (!ready && !jobs.size) { ready = true; root.dataset.begun = ''; busy = true; } if (calm ? jobs.size > 0 || busy : raining || rain > 0.01 || busy || jobs.size || age < 3) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = calm ? 'calm' : ''; addEventListener('scroll', run, { signal, passive: true }); imgs.forEach((q) => q.addEventListener('load', run, { signal })); document.fonts.addEventListener('loadingdone', write, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  let touched = -1; if (!calm) stage.addEventListener('pointermove', (e) => { const b = stage.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, i = boxes.findIndex((q) => x > q[0] && x < q[2] && y > q[1] && y < q[3]); if (i !== touched && i >= 0 && since[i]! >= 0 && performance.now() - since[i]! > 900) { since[i] = performance.now(); run(); } touched = i; }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root); const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { imgs.forEach((q) => { q.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root); const watch = new ResizeObserver(size); watch.observe(stage); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); for (const k of ['live', 'begun', 'open']) delete root.dataset[k]; }; canvas.addEventListener('webglcontextlost', finish);
  return { rain(on: boolean) { raining = on; run(); }, destroy() { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function NeonRain({ lines = LINES, text = 'Hot soup, buttered toast and dry socks until four in the morning.', action = { label: 'Find the door', href: '#door' }, rainLabels = ['Stop the rain', 'Let it rain'], wall = url('1604147495798-57beb5d6af73'), street = url('1566198602184-30a482db864a'), length = 1, className, style }: NeonRainProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), sign = useRef<ReturnType<typeof createSign>>(null), [calm, setCalm] = useState(false), [raining, setRaining] = useState(true), key = JSON.stringify([lines, wall, street]);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (!root.current || !stage.current || !host.current) return; setRaining(true);
    sign.current = createSign(root.current, stage.current, host.current, { lines: (JSON.parse(key) as [NeonLine[]])[0], length: clamp(length, 0.5, 4), calm });
    return () => { sign.current?.destroy(); sign.current = null; };
  }, [key, length, calm]);

  return (
    <section ref={root} className={['nr', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="nr-stage">
        <div ref={host} className="nr-view" aria-hidden="true">{[wall, street].map((s) => <img key={s} src={s} alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} />)}</div>
        <h2>{lines.map((l, i) => <span key={i} style={{ '--_c': l.color } as CSSProperties}>{l.text} </span>)}</h2>
        <div className="nr-foot">
          <div>{text && <p>{text}</p>}{action && <a href={action.href}>{action.label}</a>}</div>
          <button type="button" onClick={() => { sign.current?.rain(!raining); setRaining(!raining); }}>{raining ? rainLabels[0] : rainLabels[1]}</button>
        </div>
      </div>
    </section>
  );
}

export default NeonRain;
`;export{e as default};