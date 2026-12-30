var e=`'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './PhotoFinish.css';

export interface FinishPhoto {
  src: string; srcSet?: string; alt: string;
  /** The point that stays in view when the photo is cropped, from 0 to 1. */
  focus?: [x: number, y: number];
}
export interface PhotoFinishProps {
  /** The question. One or two short lines. */
  question?: { lines: string[]; photo: FinishPhoto; ink?: string };
  /** The two answers that race in from both sides. */
  answers?: [first: { word: string; photo: FinishPhoto; ink?: string }, second: { word: string; photo: FinishPhoto; ink?: string; /** Where a road meets the horizon. The ground runs towards the viewer from there. */ horizon?: [x: number, y: number] }];
  /** The small word between the answers. */
  or?: string;
  /** What is behind both. */
  finish?: { word: string; photo: FinishPhoto; ink?: string; text?: ReactNode; action?: { label: string; href: string } | null };
  /** How many lanes the screen is cut into, 5 to 12. */
  lanes?: number;
  /** Screens of scrolling, 2 to 6. */
  pace?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => ({ src: \`https://images.unsplash.com/photo-\${id}?w=2000&q=80&auto=format&fit=crop\`, srcSet: [900, 1400, 2000, 2800].map((w) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=80&auto=format&fit=crop \${w}w\`).join(', ') });

const QUESTION: NonNullable<PhotoFinishProps['question']> = { lines: ['How fast', 'are you?'], photo: { ...photo('1699134710640-c2b282ba8e11'), alt: 'The numbered lanes of a bright blue running track', focus: [0.6, 0.6] } };
const ANSWERS: NonNullable<PhotoFinishProps['answers']> = [
  { word: 'Faster', photo: { ...photo('1502904550040-7534597429ae'), alt: 'Runners and their long shadows on a pink track, seen from above', focus: [0.74, 0.5] } },
  { word: 'further', photo: { ...photo('1650511503986-6c7959c4102f'), alt: 'An empty road that runs straight to the horizon at dusk', focus: [0.487, 0.6] }, horizon: [0.487, 0.555] },
];
const FINISH: NonNullable<PhotoFinishProps['finish']> = { word: 'Both.', ink: '#f4ea4a', photo: { ...photo('1777911045174-37d19edb0c02'), alt: 'The legs of a runner in yellow shoes and red socks, in full stride on a track', focus: [0.45, 0.6] }, text: 'Track on Tuesdays, long roads on Sundays. Lane Nine is a running club for people who cannot choose.', action: { label: 'Run with us on Tuesday', href: '#' } };

/* ---------------------------------- Drawing --------------------------------- */

const MAX = 12;
const VERTEX = \`#version 300 es
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }\`;

const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uA, uB, uC, uD, uType; uniform vec2 uSize, uHorizon; uniform vec4 uMapA, uMapB, uMapC, uMapD; uniform vec3 uInkA, uInkB, uInkC, uInkD;
uniform float uTime, uDpr, uLanes, uTall, uCome, uOne, uTwo, uRush, uPush[\${MAX}]; out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float lod(sampler2D t, vec4 m) { return max(0., log2(m.z * float(textureSize(t, 0).x) / (uDpr * uSize.x))); }
/** When a lane starts and how long it needs: no two lanes run the same race. */
float run(float k, float lane, float seed) { float r = hash(vec2(lane, seed)); float t = clamp((k - r * .42) / .58, 0., 1.); return t < .5 ? 4. * t * t * t : 1. - pow(-2. * t + 2., 3.) / 2.; }

vec3 track(vec2 p) { // the question: a track, with a cloud passing over
  vec2 uv = uMapA.xy + p * uMapA.zw; uv += vec2(sin(uTime * .23) * .006, sin(uTime * .31) * .004);
  vec3 c = textureLod(uA, uv, lod(uA, uMapA)).rgb; float shade = smoothstep(.38, .62, noise(uv * vec2(2.2, 1.6) + vec2(uTime * .22, uTime * .05)) * .7 + noise(uv * 5. + uTime * .16) * .3);
  return c * mix(.52, 1.06, shade);
}
vec3 field(vec2 p) { // runners overtake each other
  vec2 uv = uMapB.xy + p * uMapB.zw; float y = uv.y * 4.4; uv.x -= (noise(vec2(y, uTime * .33)) - .5) * .075 + sin(uTime * .35) * .012; uv.x += sin(uTime * 7. + y * 5.) * .0007;
  return textureLod(uB, uv, lod(uB, uMapB)).rgb;
}
vec3 road(vec2 p) { // the road keeps coming
  vec2 uv = uMapC.xy + p * uMapC.zw; uv.y += abs(sin(uTime * 4.2)) * .0035; float l = lod(uC, uMapC);
  if (uHorizon.x < 0. || uv.y < uHorizon.y) { vec3 s = textureLod(uC, uv, l).rgb; return s; }
  float amount = smoothstep(0., .05, uv.y - uHorizon.y), f1 = fract(uTime * .62), f2 = fract(uTime * .62 + .5); vec2 d = uv - uHorizon;
  vec3 a = textureLod(uC, uHorizon + d / (1. + .7 * f1 * amount), l).rgb, b = textureLod(uC, uHorizon + d / (1. + .7 * f2 * amount), l).rgb;
  return mix(a, b, abs(f1 * 2. - 1.));
}
vec3 stride(vec2 p) { // the finish: held in mid step, with the ground rushing under it
  vec2 uv = uMapD.xy + p * uMapD.zw; uv.y += sin(uTime * 2.1) * .0045; uv.x += sin(uTime * 1.05) * .003; float l = lod(uD, uMapD); vec3 c = textureLod(uD, uv, l).rgb;
  float ground = smoothstep(.76, .84, uv.y); if (ground > 0.) { vec3 s = vec3(0.); for (int i = 0; i < 6; i++) s += textureLod(uD, uv + vec2((float(i) - 2.5) * .012, 0.), l + 1.).rgb; float shoe = smoothstep(.28, .5, c.g); c = mix(c, s / 6. * (.86 + .34 * noise(vec2(uv.x * 7. + uTime * 7., uv.y * 95.))), ground * (1. - shoe)); }
  return c;
}
vec3 put(vec3 c, vec3 ink, float w) { return mix(c, ink, w); }

void main() {
  vec2 at = gl_FragCoord.xy / uDpr / uSize; at.y = 1. - at.y; float wide = uSize.x / uSize.y;
  float y = at.y * uLanes, lane = min(floor(y), uLanes - 1.), in1 = y - lane, slant = (in1 - .5) * -.32 / uLanes / wide; // lane ends lean like the letters
  float push = uPush[int(lane)];
  // At rest the lanes never line up quite: a nudge runs down them now and then
  float beat = fract(uTime * .17 - lane * .022), idle = sin(uTime * .7 + lane * 1.9) * .0022 + sin(clamp(beat * 7., 0., 1.) * 3.14159) * .02 * (hash(vec2(lane, floor(uTime * .17 - lane * .022))) - .35);
  float word = push + idle, jit = hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5;

  float first = uTall > .5 ? step(at.y, .5) : -1.; // tall screens: the answers stand above each other
  float inA = run(uCome, lane, 1.), e1 = run(uOne, lane, 2.), e2 = run(uOne, lane, 5.), g1 = run(uTwo, lane, 7.), g2 = run(uTwo, lane, 9.);
  float reach = uTall > .5 ? 1.12 : .5;
  float edgeL = mix(-.14, reach, e1) - g1 * (reach + .16) + slant, edgeR = 1. - (mix(-.14, reach, e2) - g2 * (reach + .16)) + slant;
  bool left = first < 0. ? at.x < edgeL : first > .5 && at.x < edgeL, right = first < 0. ? at.x > edgeR : first < .5 && at.x > edgeR;
  float moveL = edgeL - slant - reach, moveR = edgeR - slant - (1. - reach);
  float speed = left ? max(4. * e1 * (1. - e1), 4. * g1 * (1. - g1)) : right ? max(4. * e2 * (1. - e2), 4. * g2 * (1. - g2)) : 4. * inA * (1. - inA);
  float smear = speed * .2 + min(uRush, 1.) * .015 + abs(push) * .35;

  vec3 c = vec3(0.); float n = smear > .003 ? 9. : 1.;
  for (float i = 0.; i < n; i++) { // a long exposure along the lane
    float s = n > 1. ? ((i + jit + .5) / n - .5) * smear : 0.; vec2 p = vec2(at.x + s, at.y); vec3 k;
    if (left) { p.x -= moveL; k = field(p); k = put(k, uInkB, texture(uType, p - vec2(word, 0.)).g); }
    else if (right) { p.x -= moveR; k = road(p); k = put(k, uInkC, texture(uType, p - vec2(word, 0.)).g); }
    else if (uTwo > 0. || uOne > .97) { vec2 z = (p - .5) * mix(1.22, 1., smoothstep(0., 1., uTwo)) + .5; k = stride(z) * (1. - .66 * uTall * smoothstep(.7, .84, at.y)); float a = run(clamp(uTwo * 1.5 - .5, 0., 1.), lane, 3.); k = put(k, uInkD, texture(uType, p - vec2(word - (1. - a) * 1.1, 0.)).b); }
    else { p.x -= (1. - inA) * 1.25; k = p.x < 0. ? vec3(.02, .03, .05) : track(p); if (p.x >= 0.) k = put(k, uInkA, texture(uType, p - vec2(word + uOne * .1 * (hash(vec2(lane, 4.)) - .5), 0.)).r); }
    c += k;
  }
  c /= n;
  // Shadow of one lane on the next while they move, and at the running ends
  float moving = clamp(speed * 1.4 + abs(push) * 9., 0., 1.); c *= 1. - .3 * moving * smoothstep(.12, 0., min(in1, 1. - in1));
  if (!left && !right) { float d = min(first < 0. || first > .5 ? at.x - edgeL : 9., first < 0. || first < .5 ? edgeR - at.x : 9.); c *= 1. - .5 * exp(-max(d, 0.) * 26.) * step(.001, uOne) ; }
  c += moving * .1 * smoothstep(.75, 1., noise(vec2(at.x * 3. - uTime * 9., gl_FragCoord.y / uDpr * .7)));
  o = vec4(c + jit * .035, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

interface Options { photos: FinishPhoto[]; horizon?: [number, number]; lanes: number }

function createFinish(root: HTMLElement, stage: HTMLElement, host: HTMLElement, { photos, horizon, lanes }: Options) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The photos could not be drawn'); return null; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray());
  const places = new Map<string, WebGLUniformLocation | null>(), u = (name: string) => { if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name)); return places.get(name) ?? null; };
  const pics = Array.from(root.querySelectorAll<HTMLImageElement>('.pf-photo')), words = Array.from(root.querySelectorAll<HTMLElement>('.pf-word')), end = root.querySelector<HTMLElement>('.pf-end')!, or = root.querySelector<HTMLElement>('.pf-or');
  const textures = [0, 1, 2, 3, 4].map(() => gl.createTexture()), ready = pics.map(() => false), push = new Float32Array(MAX), speed = new Float32Array(MAX);
  ['uA', 'uB', 'uC', 'uD', 'uType'].forEach((n, i) => gl.uniform1i(u(n), i));
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, born = -1, at = -1, rush = 0, visible = true, dead = false;

  const put = (unit: number, source: TexImageSource) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, textures[unit]!); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, unit < 4 ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, unit < 4 ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE);
  };
  const load = (img: HTMLImageElement, i: number) => { if (ready[i] || !img.complete || !img.naturalWidth) return; try { put(i, img); ready[i] = true; } catch { root.dispatchEvent(new Event('pf-fail')); } };

  /** The browser lays the words out. This copies them to a picture that the lanes can cut. */
  const letter = () => {
    const c2 = document.createElement('canvas'); c2.width = canvas.width; c2.height = canvas.height; const c = c2.getContext('2d')!, r0 = stage.getBoundingClientRect(); c.fillStyle = '#000'; c.fillRect(0, 0, c2.width, c2.height); c.scale(dpr, dpr); c.globalCompositeOperation = 'lighter';
    words.forEach((e) => {
      const s = getComputedStyle(e), r = e.getBoundingClientRect(), t = e.textContent ?? ''; c.font = \`\${s.fontStyle} \${s.fontWeight} \${s.fontSize} \${s.fontFamily}\`; if ('letterSpacing' in c) c.letterSpacing = s.letterSpacing;
      c.fillStyle = ['#f00', '#0f0', '#0f0', '#00f'][Number(e.dataset.act)]!; const m = c.measureText(t); c.fillText(t, r.left - r0.left, r.top - r0.top + (r.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent);
    });
    put(4, c2); const dot = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    ['uInkA', 'uInkB', 'uInkC', 'uInkD'].forEach((n, i) => { const e = words.find((w) => Number(w.dataset.act) === i); if (!e) return; dot.fillStyle = getComputedStyle(e).color; dot.fillRect(0, 0, 4, 4); const [r = 0, g = 0, b = 0] = dot.getImageData(1, 1, 1, 1).data; gl.uniform3f(u(n), r / 255, g / 255, b / 255); });
  };

  const draw = () => {
    const age = born < 0 ? 0 : time - born, one = clamp((at - 0.1) / 0.32), two = clamp((at - 0.55) / 0.33), tall = W / H < 1;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 2000); gl.uniform1f(u('uLanes'), lanes); gl.uniform1f(u('uTall'), tall ? 1 : 0); gl.uniform1f(u('uCome'), clamp(age / 1.7)); gl.uniform1f(u('uOne'), one); gl.uniform1f(u('uTwo'), two); gl.uniform1f(u('uRush'), rush);
    gl.uniform1fv(u('uPush[0]'), push); gl.uniform2f(u('uHorizon'), horizon?.[0] ?? -1, horizon?.[1] ?? -1);
    // Every photo fills its own part of the screen: the two answers get a half each
    pics.forEach((img, i) => {
      const half = i === 1 || i === 2, x = half && !tall && i === 2 ? 0.5 : 0, y = half && tall && i === 2 ? 0.5 : 0, w = half && !tall ? 0.5 : 1, h = half && tall ? 0.5 : 1, iw = img.naturalWidth || 3, ih = img.naturalHeight || 2, cover = Math.max((W * w) / iw, (H * h) / ih) * 1.04, uw = (W * w) / iw / cover, uh = (H * h) / ih / cover, [fx, fy] = photos[i]!.focus ?? [0.5, 0.5];
      const ox = clamp(fx - uw / 2, 0.012, 0.988 - uw), oy = clamp(fy - uh / 2, 0.012, 0.988 - uh); gl.uniform4f(u(['uMapA', 'uMapB', 'uMapC', 'uMapD'][i]!), ox - (x / w) * uw, oy - (y / h) * uh, uw / w, uh / h);
    });
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const k = clamp((two - 0.8) / 0.2); end.style.opacity = String(k); end.style.transform = \`translate3d(\${((1 - k) * Math.min(60, W * 0.035)).toFixed(1)}px,0,0)\`; end.style.pointerEvents = k > 0.5 ? '' : 'none';
    if (or) { const z = clamp((one - 0.82) / 0.18) * (1 - clamp(two * 6)); or.style.opacity = String(z); or.style.transform = \`translate(-50%,-50%) scale(\${(0.4 + 0.6 * z + Math.sin(time * 2.2) * 0.025).toFixed(3)}) rotate(\${((1 - z) * -90).toFixed(1)}deg)\`; }
  };

  const goal = () => { const r = root.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - H)); };
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.05, (now - before) / 1000 || 0.016); before = now; time += dt;
    const to = goal(), was = at; at = at < 0 ? to : at + (to - at) * (1 - Math.exp(-dt * 7)); rush += ((Math.abs(at - was) / dt) * 2 - rush) * (1 - Math.exp(-dt * 7));
    for (let i = 0; i < MAX; i++) { speed[i]! += (-push[i]! * 90 - speed[i]! * 7) * dt; push[i]! += speed[i]! * dt; }
    if (ready.every(Boolean)) { if (born < 0) { born = time; root.dataset.begun = ''; } draw(); }
    run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return; dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.8e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); letter(); if (born >= 0) draw(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('pf-fail')), { signal });
  root.dataset.live = ''; host.append(canvas); gl.clearColor(0.02, 0.03, 0.05, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  pics.forEach((img, i) => { load(img, i); img.addEventListener('load', () => load(img, i), { signal }); });
  const sizes = new ResizeObserver(measure); sizes.observe(stage);
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; before = performance.now(); run(); }); watch.observe(root);
  document.fonts.ready.then(() => { if (!dead) measure(); }); document.fonts.addEventListener('loadingdone', measure, { signal }); document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  // A hand that passes over a lane pushes it along
  stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(), l = Math.floor(((e.clientY - r.top) / H) * lanes); if (l < 0 || l >= lanes || Math.abs(e.movementX) > 200) return; [-1, 0, 1].forEach((d) => { const i = l + d; if (i >= 0 && i < lanes) speed[i] = clamp(speed[i]! + (e.movementX / W) * (d ? 5 : 14), -1.6, 1.6); }); }, { signal });
  end.addEventListener('focusin', () => { if (goal() < 0.85) window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + (root.offsetHeight - H) * 0.96, behavior: 'smooth' }); }, { signal });
  run();
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); delete root.dataset.live; delete root.dataset.begun; end.removeAttribute('style'); or?.removeAttribute('style'); };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

const Photo = ({ of, sizes }: { of: FinishPhoto; sizes: string }) => <img className="pf-photo" src={of.src} srcSet={of.srcSet} sizes={sizes} alt={of.alt} crossOrigin="anonymous" onError={again} style={of.focus && { objectPosition: \`\${of.focus[0] * 100}% \${of.focus[1] * 100}%\` }} />;
const paint = (ink?: string) => ({ color: ink ?? '#fff' });

export function PhotoFinish({ question = QUESTION, answers = ANSWERS, or = 'or', finish = FINISH, lanes = 9, pace = 3.6, className, style }: PhotoFinishProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), count = Math.round(clamp(lanes, 5, MAX));
  const key = JSON.stringify({ photos: [question.photo, answers[0].photo, answers[1].photo, finish.photo], horizon: answers[1].horizon, lanes: count } satisfies Options), copy = JSON.stringify([question.lines, answers.map((a) => [a.word, a.ink]), finish.word, finish.ink, question.ink]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const begin = () => { end?.(); end = !calm.matches && root.current && stage.current && host.current ? createFinish(root.current, stage.current, host.current, JSON.parse(key) as Options) : null; }, fail = () => { end?.(); end = null; };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('pf-fail', fail);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('pf-fail', fail); end?.(); };
  }, [key, copy]);

  return (
    <section ref={root} className={\`pf\${className ? \` \${className}\` : ''}\`} style={{ '--pf-pace': clamp(pace, 2, 6), ...style } as CSSProperties}>
      <div ref={stage} className="pf-stage">
        <div ref={host} className="pf-canvas" aria-hidden="true" />
        <div className="pf-act pf-ask"><Photo of={question.photo} sizes="max(100vw, 150vh)" /><h2>{question.lines.map((l, i) => <span key={i} className="pf-word" data-act="0" style={paint(question.ink)}>{l}</span>).flatMap((e, i) => (i ? [' ', e] : [e]))}</h2></div>
        <div className="pf-act pf-two">
          <div><Photo of={answers[0].photo} sizes="max(60vw, 150vh)" /><p><span className="pf-word" data-act="1" style={paint(answers[0].ink)}>{answers[0].word}</span></p></div>
          {or && <p className="pf-or">{or}</p>}
          <div><Photo of={answers[1].photo} sizes="max(60vw, 150vh)" /><p><span className="pf-word" data-act="2" style={paint(answers[1].ink)}>{answers[1].word}</span></p></div>
        </div>
        <div className="pf-act pf-last"><Photo of={finish.photo} sizes="max(100vw, 150vh)" /><p className="pf-both"><span className="pf-word" data-act="3" style={paint(finish.ink)}>{finish.word}</span></p>
          <div className="pf-end">{finish.text && <p>{finish.text}</p>}{finish.action && <a href={finish.action.href}>{finish.action.label}</a>}</div></div>
      </div>
    </section>
  );
}

export default PhotoFinish;
`;export{e as default};