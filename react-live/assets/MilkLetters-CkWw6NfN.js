var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './MilkLetters.css';

export interface Fact {
  /** Written in milk: 2 to 9 letters. */
  word: string;
  text: ReactNode;
}
export interface MilkLettersProps {
  title?: ReactNode;
  /** Two to six. */
  facts?: Fact[];
  action?: { label: string; href: string } | null;
  /** A cup from straight above on a plain ground. Measures are parts of the photo's width, from its left and top. */
  cup?: { src: string; srcSet?: string; ratio: number; middle: [x: number, y: number]; coffee: number; rim: number; /** left, top, right, bottom of the handle */ handle: [number, number, number, number]; ground: string };
  /** Screens of scrolling for each fact, 0.7 to 2. */
  pace?: number;
  className?: string;
  style?: CSSProperties;
}

const url = (w: number) => \`https://images.unsplash.com/photo-1602666785995-294f201cb95b?w=\${w}&q=82&auto=format&fit=crop\`;
const CUP: NonNullable<MilkLettersProps['cup']> = { src: url(2400), srcSet: [1400, 2400, 3400].map((w) => \`\${url(w)} \${w}w\`).join(', '), ratio: 1500 / 1122, middle: [0.5107, 0.3847], coffee: 0.1255, rim: 0.1545, handle: [0.2715, 0.3655, 0.37, 0.4065], ground: '#f8f21e' };
const FACTS: Fact[] = [
  { word: 'SHADE', text: 'Grown under tall trees at 1,700 metres, so every berry takes its time.' },
  { word: 'HANDS', text: 'Picked by hand, four times a season, and only when it is red.' },
  { word: 'SEVEN', text: 'Minutes in a small drum, on the morning that you order.' },
  { word: 'MILK', text: 'That part is yours. We like it whole, and from down the road.' },
];

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
out vec2 uv; void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); uv = p; gl_Position = vec4(p * 2. - 1., 0., 1.); }\`;
const HEAD = \`#version 300 es
precision highp float; in vec2 uv; out vec4 o; const float R = .485;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
\`;
/** The coffee is a real, small simulation of a liquid in a round cup. */
const FLOW = \`\${HEAD}uniform sampler2D uFlow; uniform float uStep, uStir, uCalm, uTime; uniform vec4 uSpoon, uHand;
void main() {
  vec2 v = texture(uFlow, uv).xy; v = texture(uFlow, uv - v * uStep).xy; vec2 d = uv - .5; float r = length(d);
  v += vec2(-d.y, d.x) * uStir * uStep * 9. * smoothstep(R, R * .5, r); // the whole cup turns
  vec2 s = uv - uSpoon.xy; v += uSpoon.zw * exp(-dot(s, s) * 190.) * uStep * 27.; vec2 h = uv - uHand.xy; v += uHand.zw * exp(-dot(h, h) * 320.) * uStep * 30.;
  v += (vec2(noise(uv * 5. + uTime * .13), noise(uv * 5. + 40. - uTime * .11)) - .5) * uStep * .05; v *= exp(-uStep * uCalm) * smoothstep(R, R - .03, r); o = vec4(v, 0., 1.);
}\`;
const SPREAD = \`\${HEAD}uniform sampler2D uFlow; uniform float uCell;
void main() { float l = texture(uFlow, uv - vec2(uCell, 0.)).x, r = texture(uFlow, uv + vec2(uCell, 0.)).x, b = texture(uFlow, uv - vec2(0., uCell)).y, t = texture(uFlow, uv + vec2(0., uCell)).y; o = vec4(.5 * (r - l + t - b), 0., 0., 1.); }\`;
const PRESS = \`\${HEAD}uniform sampler2D uPress, uSpread; uniform float uCell;
void main() { float l = texture(uPress, uv - vec2(uCell, 0.)).x, r = texture(uPress, uv + vec2(uCell, 0.)).x, b = texture(uPress, uv - vec2(0., uCell)).x, t = texture(uPress, uv + vec2(0., uCell)).x; o = vec4((l + r + b + t - texture(uSpread, uv).x) * .25, 0., 0., 1.); }\`;
const EVEN = \`\${HEAD}uniform sampler2D uPress, uFlow; uniform float uCell;
void main() { float l = texture(uPress, uv - vec2(uCell, 0.)).x, r = texture(uPress, uv + vec2(uCell, 0.)).x, b = texture(uPress, uv - vec2(0., uCell)).x, t = texture(uPress, uv + vec2(0., uCell)).x; o = vec4(texture(uFlow, uv).xy - .5 * vec2(r - l, t - b), 0., 1.); }\`;
const MILK = \`\${HEAD}uniform sampler2D uMilk, uFlow, uWord; uniform float uStep, uWrite, uFade, uTime;
void main() {
  vec2 v = texture(uFlow, uv).xy; float m = texture(uMilk, uv - v * uStep).r; m *= exp(-uStep * uFade);
  vec2 w = uv + (vec2(noise(uv * 26. + uTime * .3), noise(uv * 26. + 9. - uTime * .26)) - .5) * .006; float ink = texture(uWord, w).r, pour = clamp(uWrite * 1.6 - (uv.x * .6 + noise(uv * 9.) * .35), 0., 1.);
  m = mix(m, ink, (1. - exp(-uStep * (ink > .5 ? 5.5 : 3.2))) * pour); o = vec4(m, 0., 0., 1.);
}\`;
const FINAL = \`\${HEAD}uniform sampler2D uCup, uMilk, uFlow; uniform vec2 uSize, uAt, uMiddle; uniform vec4 uHandle; uniform vec3 uGround; uniform float uDpr, uScale, uTurn, uRatio, uCoffee, uRim, uTone, uTime;
vec2 spin(vec2 p, float a) { float s = sin(a), c = cos(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
/** Distance to the cup with its handle, in parts of the photo's width. */
float shape(vec2 p) { vec2 q = p + uMiddle; vec2 c = (uHandle.xy + uHandle.zw) * .5, h = (uHandle.zw - uHandle.xy) * .5; vec2 b = abs(q - c) - h + .009; float hold = length(max(b, 0.)) + min(max(b.x, b.y), 0.) - .009; return min(length(p) - uRim, hold); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uDpr * uSize.y - gl_FragCoord.y) / uDpr, p = (px - uAt) / uScale, q = spin(p, -uTurn); float t = uTime, soft = 1.1 / uScale / uDpr;
  vec2 g = px / uSize; vec3 c = uGround * (1.02 - .07 * smoothstep(.2, 1.1, length(g - vec2(.62, .3))));
  // The light comes from the upper right, whichever way the cup is turned
  float shade = 0.; for (int i = 0; i < 7; i++) { float k = (float(i) + .5) / 7.; vec2 s = spin(p + vec2(.105, -.115) * k, -uTurn); shade += smoothstep(.035 * k + .004, -.035 * k - .004, shape(s)); } c = mix(c, uGround * vec3(.60, .56, .18), shade / 7. * .62);
  float d = shape(q), in_ = smoothstep(soft, -soft, d);
  if (in_ > 0.) {
    vec2 at = q + uMiddle; vec3 cup = texture(uCup, vec2(at.x, at.y * uRatio)).rgb; float spill = clamp(min(cup.r, cup.g) - cup.b - .16, 0., 1.); cup = mix(cup, vec3(dot(cup, vec3(.4, .4, .2))) * vec3(1.02, 1., .95), smoothstep(.02, .2, spill) * smoothstep(.006, -.0, abs(d) - .003));
    float r = length(p); vec2 n = p / max(r, 1e-4); cup *= 1. + .10 * dot(n, vec2(.62, -.7)) * smoothstep(uCoffee, uRim, r); c = mix(c, cup, in_);
    float wet = smoothstep(uCoffee * .992, uCoffee * .955, r);
    if (wet > 0.) {
      vec2 w = p / uCoffee * R; w = vec2(w.x, -w.y) + .5; float e = 1. / 512.; vec2 v = texture(uFlow, w).xy; float m = texture(uMilk, w).r, mx = texture(uMilk, w + vec2(e, 0.)).r - texture(uMilk, w - vec2(e, 0.)).r, my = texture(uMilk, w + vec2(0., e)).r - texture(uMilk, w - vec2(0., e)).r;
      vec3 dark = mix(vec3(.085, .040, .022), vec3(.40, .225, .115), uTone), milk = vec3(1., .965, .89), mid = mix(vec3(.45, .235, .10), vec3(.80, .56, .34), .35 + uTone * .4);
      float k = clamp(m, 0., 1.); vec3 b = k < .5 ? mix(dark, mid, smoothstep(0., .5, k)) : mix(mid, milk, smoothstep(.5, .86, k));
      float foam = noise(w * 190.) * .5 + noise(w * 420.) * .5; b *= 1. - (foam - .5) * .09 * k; b += (mx * .55 + my * .55) * .32 * smoothstep(.05, .5, k + .1); // milk lies a little higher
      vec3 nn = normalize(vec3(-mx * .12 - v.x * .22 + (noise(w * 5. + t * .25) - .5) * .045 + (w.x - .5) * .25, -my * .12 - v.y * .22 + (noise(w * 5. - t * .22 + 30.) - .5) * .045 + (w.y - .5) * .25, 1.));
      vec2 win = (nn.xy - vec2(.074, .078)) * vec2(1., 1.); win = spin(win, .35); float glass = smoothstep(.017, .014, abs(win.x)) * smoothstep(.012, .0095, abs(win.y)) * smoothstep(.0006, .0016, abs(win.x)) * smoothstep(.0006, .0016, abs(win.y - .002)); b += vec3(1., .98, .92) * glass * .42; // a window, seen in the coffee
      b += vec3(.5, .42, .34) * pow(clamp(length(w - .5) / R, 0., 1.), 9.) * .28 * (.4 + .6 * max(dot(normalize(w - .5 + 1e-4), vec2(-.7, -.7)), 0.)); b *= 1. - .5 * smoothstep(uCoffee * .84, uCoffee, r) * max(dot(n, vec2(.67, -.74)), 0.); c = mix(c, b, wet);
      float steam = noise(vec2(w.x * 4. + sin(t * .3 + w.y * 5.) * .5, w.y * 3. - t * .35)) * noise(vec2(w.x * 9. - t * .1, w.y * 5. - t * .5)); c += vec3(1., .97, .92) * smoothstep(.34, .8, steam) * .12 * wet;
    }
  }
  o = vec4(c + (hash(gl_FragCoord.xy + fract(t) * 61.) - .5) * .02, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => v * v * (3 - 2 * v);
type Cup = NonNullable<MilkLettersProps['cup']>;
interface Page { t: WebGLTexture; f: WebGLFramebuffer; size: number }

function createCoffee(root: HTMLElement, stage: HTMLElement, host: HTMLElement, cup: Omit<Cup, 'src' | 'srcSet'>, words: string[]) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return null;
  let failed = false; const places = new Map<string, WebGLUniformLocation | null>();
  const make = (code: string) => { const p = gl.createProgram(); for (const [type, c] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, code]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, c); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p) || 'The coffee could not be drawn'); failed = true; } return p; };
  const flowing = make(FLOW), spreading = make(SPREAD), pressing = make(PRESS), evening = make(EVEN), milking = make(MILK), final = make(FINAL); if (failed) return null;
  let program = flowing, names = 0; const ids = new Map<WebGLProgram, number>();
  const use = (p: WebGLProgram) => { program = p; if (!ids.has(p)) ids.set(p, names++); gl.useProgram(p); }, u = (n: string) => { const k = \`\${ids.get(program)}\${n}\`; if (!places.has(k)) places.set(k, gl.getUniformLocation(program, n)); return places.get(k) ?? null; };
  const num = (n: string, ...v: number[]) => { const l = u(n); if (v.length === 1) gl.uniform1f(l, v[0]!); else if (v.length === 2) gl.uniform2f(l, v[0]!, v[1]!); else if (v.length === 3) gl.uniform3f(l, v[0]!, v[1]!, v[2]!); else gl.uniform4f(l, v[0]!, v[1]!, v[2]!, v[3]!); };
  const look = (n: string, unit: number, t: WebGLTexture | null) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u(n), unit); };
  gl.bindVertexArray(gl.createVertexArray());
  const page = (size: number): Page => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, size, size); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) failed = true; gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); return { t, f, size }; };
  const CELLS = 160; let flow = [page(CELLS), page(CELLS)] as [Page, Page], press = [page(CELLS), page(CELLS)] as [Page, Page], milk = [page(640), page(640)] as [Page, Page]; const spread = page(CELLS); if (failed) return null;
  const paint = (to: Page) => { gl.bindFramebuffer(gl.FRAMEBUFFER, to.f); gl.viewport(0, 0, to.size, to.size); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const img = root.querySelector<HTMLImageElement>('.ml-cup')!, facts = [...root.querySelectorAll<HTMLElement>('.ml-fact')], n = words.length, photo = gl.createTexture(), masks = words.map(() => gl.createTexture()), sheet = document.createElement('canvas'); sheet.width = sheet.height = 1024; const pen = sheet.getContext('2d')!;
  const tint = (() => { pen.fillStyle = cup.ground; pen.fillRect(0, 0, 1, 1); const c = pen.getImageData(0, 0, 1, 1).data; return [c[0]! / 255, c[1]! / 255, c[2]! / 255] as const; })();
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, at = -1, rush = 0, born = -1, ready = false, visible = true, dead = false, told = -1, write = 0; const hand = { x: 0, y: 0, vx: 0, vy: 0, on: false }, lay = { x: 0, y: 0, scale: 1 }, gap = { y: 0, size: 1 }, head = root.querySelector<HTMLElement>('h2')!, list = root.querySelector<HTMLElement>('.ml-facts')!;

  const load = () => {
    if (ready || !img.complete || !img.naturalWidth) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, photo);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { root.dispatchEvent(new Event('ml-fail')); return; }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); ready = true;
  };
  const letter = () => words.forEach((w, i) => {
    pen.setTransform(1, 0, 0, 1, 0, 0); pen.fillStyle = '#000'; pen.fillRect(0, 0, 1024, 1024); pen.fillStyle = '#fff'; pen.textAlign = 'center'; pen.textBaseline = 'alphabetic'; pen.font = \`400 200px 'Rammetto One', 'Arial Black', sans-serif\`; const m = pen.measureText(w), tall = m.actualBoundingBoxAscent, k = Math.min(860 / m.width, 430 / tall); pen.filter = 'blur(2px)';
    pen.font = \`400 \${200 * k}px 'Rammetto One', 'Arial Black', sans-serif\`; pen.fillText(w, 512, 512 + (tall * k) / 2); pen.filter = 'none'; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, masks[i]!); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); for (const e of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, e, gl.CLAMP_TO_EDGE);
  });
  const step = (dt: number, stir: number, word: number, fade: number) => {
    const a = time * 5.2 * Math.sign(stir || 1), on = Math.min(1, Math.abs(stir) * 0.8), sx = 0.5 + Math.cos(a) * 0.24, sy = 0.5 + Math.sin(a) * 0.24, cell = 1 / CELLS;
    use(flowing); look('uFlow', 0, flow[0].t); num('uStep', dt); num('uStir', -stir); num('uCalm', 0.9 + 3.2 * write); num('uTime', time); num('uSpoon', sx, sy, -Math.sin(a) * on * 1.5 * Math.sign(-stir || 1), Math.cos(a) * on * 1.5 * Math.sign(-stir || 1)); num('uHand', hand.x, hand.y, hand.vx, hand.vy); paint(flow[1]); flow = [flow[1], flow[0]];
    use(spreading); look('uFlow', 0, flow[0].t); num('uCell', cell); paint(spread); use(pressing); num('uCell', cell); look('uSpread', 1, spread.t); for (let i = 0; i < 14; i++) { look('uPress', 0, press[0].t); paint(press[1]); press = [press[1], press[0]]; }
    use(evening); num('uCell', cell); look('uPress', 0, press[0].t); look('uFlow', 1, flow[0].t); paint(flow[1]); flow = [flow[1], flow[0]];
    use(milking); num('uStep', dt); num('uTime', time); num('uWrite', write); num('uFade', fade); look('uMilk', 0, milk[0].t); look('uFlow', 1, flow[0].t); look('uWord', 2, masks[word] ?? null); paint(milk[1]); milk = [milk[1], milk[0]]; hand.vx *= 0.7; hand.vy *= 0.7;
  };
  const draw = () => {
    const tall = W < H, come = 1 - Math.pow(1 - clamp((time - born) / 1.7), 4), a = Math.floor(at), f = ease(clamp((at - a - 0.2) / 0.6)), turn = (a + f) * (tall ? 0.24 : Math.min(1.05, 2.4 / Math.max(1, n - 1))) - (tall ? 0.5 : 0.35) + (1 - come) * 4.2 + Math.sin(time * 0.5) * 0.025;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); use(final); look('uCup', 0, photo); look('uMilk', 1, milk[0].t); look('uFlow', 2, flow[0].t); lay.scale = tall ? Math.min(W * 0.435, gap.size * 0.49) / cup.rim : Math.min((H * 0.435) / cup.rim, (W * 0.275) / cup.rim); lay.x = tall ? W * 0.5 : W * 0.655; lay.y = tall ? gap.y : H * 0.5;
    num('uSize', W, H); num('uDpr', dpr); num('uAt', lay.x + (1 - come) * W * 0.9, lay.y); num('uScale', lay.scale); num('uTurn', turn + Math.PI); num('uMiddle', ...cup.middle); num('uHandle', ...cup.handle); num('uGround', ...tint); num('uRatio', cup.ratio); num('uCoffee', cup.coffee); num('uRim', cup.rim); num('uTone', clamp(0.05 + (at / Math.max(1, n - 1)) * 0.95)); num('uTime', time % 2400); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const show = (i: number) => { if (i === told) return; told = i; facts.forEach((el, k) => { el.dataset.on = k === i ? 'yes' : k < i ? 'past' : ''; }); };
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; const r = root.getBoundingClientRect(), to = clamp(-r.top / Math.max(1, r.height - H)) * (n - 1), was = at; at = at < 0 ? to : at + (to - at) * (1 - Math.exp(-dt * 6)); if (Math.abs(to - at) < 4e-4) at = to; rush += ((at - was) / dt - rush) * (1 - Math.exp(-dt * 5));
    if (ready) {
      if (born < 0) { born = time; root.dataset.begun = ''; } const near = Math.round(at), off = Math.abs(at - near), calm = off < 0.24 && time - born > 0.9, stir = clamp(rush * 1.6, -2.4, 2.4) + (off > 0.24 ? 0.55 * (Math.sign(rush) || 1) : 0) + (time - born < 1.1 ? -2 : 0);
      write += ((calm ? 1 : 0) - write) * (1 - Math.exp(-dt * (calm ? 2.6 : 9))); step(dt, stir, near, calm ? 0.25 : 0.12); draw(); show(near);
    }
    run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return; dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); const low = head.offsetTop + head.offsetHeight, high = list.offsetTop; gap.size = Math.max(80, high - low - 12); gap.y = (low + high) / 2; if (born >= 0) draw(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('ml-fail')), { signal });
  root.dataset.live = ''; host.append(canvas); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clearColor(...tint, 1); gl.clear(gl.COLOR_BUFFER_BIT); measure(); letter(); load(); img.addEventListener('load', load, { signal }); const again_ = () => { if (!dead) { letter(); measure(); } }; document.fonts.load("400 100px 'Rammetto One'").then(again_, () => {}); document.fonts.addEventListener('loadingdone', again_, { signal });
  const sizes = new ResizeObserver(measure); sizes.observe(stage); const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; before = performance.now(); run(); }); watch.observe(root); document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  // The pointer is a spoon
  stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(), k = 0.485 / (cup.coffee * lay.scale), x = 0.5 + (e.clientX - r.left - lay.x) * k, y = 0.5 - (e.clientY - r.top - lay.y) * k; if (hand.on) { hand.vx = clamp(hand.vx + (x - hand.x) * 9, -2.5, 2.5); hand.vy = clamp(hand.vy + (y - hand.y) * 9, -2.5, 2.5); } hand.x = x; hand.y = y; hand.on = true; }, { signal });
  stage.addEventListener('pointerleave', () => { hand.on = false; }, { signal });
  run();
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); delete root.dataset.live; delete root.dataset.begun; facts.forEach((el) => delete el.dataset.on); };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function MilkLetters({ title = 'What goes into it', facts = FACTS, action = { label: 'Taste it', href: '#' }, cup = CUP, pace = 1.1, className, style }: MilkLettersProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), id = useId(), list = facts.slice(0, 6), { src, srcSet, ...measures } = cup, key = JSON.stringify([measures, list.map((f) => f.word)]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current, [m, words] = JSON.parse(key) as [Omit<Cup, 'src' | 'srcSet'>, string[]]; let end: (() => void) | null = null;
    const begin = () => { end?.(); end = !calm.matches && root.current && stage.current && host.current ? createCoffee(root.current, stage.current, host.current, m, words) : null; }, fail = () => { end?.(); end = null; };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('ml-fail', fail);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('ml-fail', fail); end?.(); };
  }, [key, src]);

  return (
    <section ref={root} className={\`ml\${className ? \` \${className}\` : ''}\`} style={{ '--ml-room': clamp(pace, 0.7, 2) * (list.length - 1), '--ml-ground': cup.ground, ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="ml-stage">
        <img className="ml-cup" src={src} srcSet={srcSet} sizes="200vh" alt="" crossOrigin="anonymous" onError={again} />
        <div ref={host} className="ml-canvas" aria-hidden="true" />
        <h2 id={\`\${id}t\`}>{title}</h2>
        <div className="ml-facts">{list.map((f) => <div key={f.word} className="ml-fact"><h3>{f.word.charAt(0) + f.word.slice(1).toLowerCase()}</h3><p>{f.text}</p></div>)}</div>
        {action && <a href={action.href}>{action.label}</a>}
      </div>
    </section>
  );
}

export default MilkLetters;
`;export{e as default};