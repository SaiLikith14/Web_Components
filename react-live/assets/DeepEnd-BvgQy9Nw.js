var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './DeepEnd.css';

export interface DeepEndProps {
  /** Stands half in the water. One to three short words. */
  title?: string;
  text?: ReactNode;
  link?: { label: string; href: string };
  /** What the visitor reads at the bottom. */
  below?: { title: ReactNode; text: ReactNode; link?: { label: string; href: string } };
  /** Three wide photos: over the water, just under it, and deep down. They must allow use from other sites (CORS). */
  photos?: { above: string; under: string; deep: string };
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=2200&q=80&auto=format&fit=crop\`;
const PHOTOS = { above: photo('1792750625073-42db7ceae94a'), under: photo('1682687982029-edb9aecf5f89'), deep: photo('1682687980918-3c2149a8f110') };
const BELOW = { title: 'Now look around', text: 'Four days, one small boat, and nobody will ask what you do for a living.', link: { label: 'See the dates', href: '#dates' } };

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
in vec2 at; out vec2 vAt; void main() { vAt = vec2(at.x, 1. - at.y); gl_Position = vec4(at * 2. - 1., 0., 1.); }\`;
// Lengths are CSS pixels, y grows downwards
const FRAGMENT = \`#version 300 es
precision highp float; in vec2 vAt; out vec4 o; uniform sampler2D uAbove, uUnder, uDeep, uTitle; uniform vec4 uFit[3]; uniform vec2 uSize, uPoint; uniform float uLevel, uPan, uRough, uFizz, uTime, uStir, uLift, uTitleOn;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 hash2(vec2 p) { return vec2(hash(p), hash(p + 71.7)); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float surface(float x) { float w = sin(x * .0052 + uTime * 1.05) * .55 + sin(x * .0117 - uTime * 1.6) * .28 + (noise(vec2(x * .02, uTime * .9)) - .5) * .5 + (noise(vec2(x * .06 + 9., uTime * 1.7)) - .5) * .16 * (1. + uRough * 2.); return uLevel + w * (17. + uRough * 46.) - uStir * 34. * exp(-pow((x - uPoint.x) / 120., 2.)) * (.6 + .4 * sin(uTime * 5. - abs(x - uPoint.x) * .03)); }
vec3 look(sampler2D t, vec4 fit, vec2 p) { return texture(t, (p - fit.xy) / fit.zw).rgb; }
float web(vec2 p) { vec2 w = vec2(noise(p + uTime * .35), noise(p + 9. - uTime * .3)) * 1.5; float a = 1. - abs(2. * noise(p * 1.1 + w) - 1.), b = 1. - abs(2. * noise(p * 1.4 - w + 20.) - 1.); return pow(a, 7.) * .75 + pow(b, 9.) * .6; }

// The underwater world is one tall picture: reef on top, cave below
vec3 water(vec2 p, float under) {
  vec2 w = vec2(noise(p * .008 + uTime * .5) - .5, noise(p * .008 + 40. - uTime * .4) - .5) * 9.; vec2 q = p + w; float tall = uSize.y, y = q.y + uPan * tall, join = smoothstep(tall * .90, tall * 1.16, y + (noise(p * .006 + 3.) - .5) * tall * .16);
  vec3 blue = vec3(.012, .10, .24), c = blue; if (join < 1.) { vec3 a = look(uUnder, uFit[1], vec2(q.x, y)); a = mix(vec3(dot(a, vec3(.3, .59, .11))), a, .88) * .86; a += a * vec3(.6, .9, .8) * web(vec2(q.x, y) * .016) * smoothstep(tall * .30, tall * .9, y) * mix(.62, .16, smoothstep(.02, .22, a.b - a.r)); c = mix(a, blue, smoothstep(.0, .75, join)); } if (join > .3) c = mix(c, look(uDeep, uFit[2], vec2(q.x, y - tall)) * vec3(.92, 1.03, 1.10), smoothstep(.45, 1., join));
  float slope = p.x + p.y * .42, ray = pow(noise(vec2(slope * .010 + uTime * .06, uTime * .12)), 2.5) * noise(vec2(slope * .034 - uTime * .10, 4.)); c += vec3(.45, .85, .95) * ray * smoothstep(tall * 1.0, 0., p.y) * (1. - join * .5) * .34;
  float skin = exp(-under / 70.) * step(uLevel, uSize.y * 2.); float silver = noise(vec2(p.x * .014 + uTime * .3, under * .06 - uTime * .7)); c = mix(c, vec3(.55, .90, .92), skin * (.16 + .62 * silver * silver)); vec2 dust = fract(p / 90. + vec2(uTime * .012, uTime * .02)) - .5; vec2 id = floor(p / 90. + vec2(uTime * .012, uTime * .02)); c += vec3(.5, .8, .85) * smoothstep(.022, .0, length(dust - (hash2(id) - .5) * .8)) * .35 * hash(id + 5.); return c;
}
// Air bubbles bend what is behind them. xy: how far, z: shine
vec3 bubbles(vec2 p) {
  vec3 r = vec3(0.); if (uFizz < .01) return r;
  for (int k = 0; k < 4; k++) { float cell = 34. + float(k) * float(k) * 26., fast = 130. + float(k) * 95.; vec2 q = p; q.y += uTime * fast + uPan * uSize.y * (1. + float(k) * .3); q.x += sin(q.y * .012 + float(k) * 2.) * 9.; vec2 id = floor(q / cell), f = fract(q / cell) - .5; vec2 h = hash2(id + float(k) * 19.); float in_ = step(1. - uFizz * (.72 - float(k) * .11), hash(id * 1.7 + float(k))), size = (.10 + .30 * h.x * h.x) * in_; vec2 d = f - (h - .5) * (1. - 2. * max(size, .12)); d.y *= 1.12; float l = length(d) / max(size, .001); if (l < 1.) { float rim = smoothstep(.62, .97, l) * smoothstep(1., .95, l), spot = smoothstep(.30, .06, length(d / size + vec2(.36, .42))) + .4 * smoothstep(.2, .05, length(d / size - vec2(.42, .40))); r = vec3(-d * cell * 1.5 * l * l, rim * .55 + spot * .9 + .05); } }
  return r;
}
void main() {
  vec2 p = vAt * uSize; float line = surface(p.x), under = p.y - line; vec3 c;
  float e = 2., tilt = (surface(p.x + e) - surface(p.x - e)) / (2. * e), d = under / sqrt(1. + tilt * tilt);
  if (d > 0.) {
    vec3 b = bubbles(p); vec2 q = p + b.xy; float near = exp(-d / 16.); q.y += near * 26.; c = water(q, d);
    vec2 bend = vec2(sin(p.y * .045 + uTime * 2.1) * 5. + sin(p.y * .018 - uTime * 1.3) * 7., 6. + sin(p.x * .02 + uTime * 1.6) * 4.); float ink = texture(uTitle, vec2(q.x + bend.x, (q.y + bend.y - uLift - (uSize.y * .5)) / 1.06 + uSize.y * .5) / uSize).a * uTitleOn; vec3 wet = mix(vec3(.96, 1., 1.), vec3(.74, .95, .98), smoothstep(20., 260., d)) * (.93 + .16 * web(p * .024)); c = mix(c, wet, ink * .94); c += vec3(.75, .95, 1.) * b.z * .85;
  } else {
    vec2 q = p; float up = -d; q.y -= 11. * exp(-up / 14.); vec2 drop = vec2(0.); float shine = 0.;
    for (int k = 0; k < 2; k++) { float cell = 58. + float(k) * 64.; vec2 id = floor(p / cell), f = fract(p / cell) - .5, h = hash2(id + 7. * float(k)); float size = (.05 + .13 * h.x * h.x) * step(.62, hash(id + 31.)) * smoothstep(250., 60., up + h.y * 60.); vec2 v = f - (h - .5) * .6; v.y *= .86; float l = length(v) / max(size, .001); if (l < 1.) { drop = -v * cell * 3. * (1. - .4 * l); shine = smoothstep(.34, .1, length(v / size + vec2(.32, .38))) * .8 - smoothstep(.6, 1., l) * .22; } }
    q += drop; c = look(uAbove, uFit[0], q + vec2(0., (uSize.y * .62 - uLevel) * -.18)); float sea = smoothstep(.74, .80, (q.y + (uSize.y * .62 - uLevel) * -.18 - uFit[0].y) / uFit[0].w); if (sea > 0.) c = mix(c, look(uAbove, uFit[0], q + vec2((noise(vec2(q.x * .01, q.y * .09 - uTime * .8)) - .5) * 16., (noise(vec2(q.x * .02 + 5., q.y * .12 + uTime * .7)) - .5) * 7. - (uSize.y * .62 - uLevel) * .18)), sea);
    float ink = texture(uTitle, (q - drop - vec2(0., uLift)) / uSize).a * uTitleOn; c = mix(c, vec3(1.), ink); c += shine;
  }
  // The edge of the water on the glass
  float a = abs(d - 1.); c = mix(c, vec3(.02, .16, .20), smoothstep(9., 1., abs(d - 7.)) * .62); c = mix(c, vec3(.93, 1., .98), smoothstep(3.2, .8, a) * .85); c += vec3(.5, .8, .8) * smoothstep(12., 0., abs(d + 5.)) * .16;
  float foam = uRough * smoothstep(46., 0., abs(d + 4.)) * smoothstep(.42, .75, noise(p * .05 + vec2(0., uTime * 3.)) * .6 + noise(p * .16 - uTime * 2.) * .4); c = mix(c, vec3(.95, 1., 1.), clamp(foam, 0., .9));
  c *= 1. - .66 * smoothstep(.70, 1., vAt.y) * smoothstep(uSize.y * .30, uSize.y * .56, uLevel); float sunk = smoothstep(uSize.y * .1, -uSize.y * .3, uLevel); c *= 1. - .30 * sunk * smoothstep(.35, .95, length((vAt - .5) * vec2(1.1, 1.))); c *= 1. - .62 * smoothstep(.15, 1., uPan) * smoothstep(.40, 1., vAt.y) * smoothstep(1.1, .1, vAt.x * (uSize.x > uSize.y ? 1.3 : .4)); o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 60.) - .5) * .014, 1.);
}\`;

/* ------------------------------------ Dive ---------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };

function dive(root: HTMLElement, stage: HTMLElement) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The water could not be drawn'); return null; }
  gl.useProgram(program); const u = Object.fromEntries(['uAbove', 'uUnder', 'uDeep', 'uTitle', 'uFit', 'uSize', 'uPoint', 'uLevel', 'uPan', 'uRough', 'uFizz', 'uTime', 'uStir', 'uLift', 'uTitleOn'].map((k) => [k, gl.getUniformLocation(program, k)])); ['uAbove', 'uUnder', 'uDeep', 'uTitle'].forEach((k, i) => gl.uniform1i(u[k]!, i));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); const place = gl.getAttribLocation(program, 'at'); gl.enableVertexAttribArray(place); gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0);
  const imgs = [...root.querySelectorAll<HTMLImageElement>('.dd-photo')], title = root.querySelector<HTMLElement>('h1')!, start_ = root.querySelector<HTMLElement>('.dd-start')!, end_ = root.querySelector<HTMLElement>('.dd-end')!, done = [false, false, false], textures = [0, 1, 2, 3].map((i) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(i === 3 ? [0, 0, 0, 0] : [10, 60, 90, 255])); return t; }), ink = document.createElement('canvas');
  let W = 1, H = 1, frame = 0, before = 0, time = 0, born = false, start = 0, at = 0, rough = 0, stir = 0, last = 0, seen = false, visible = false, dead = false, px = -999, tx = -999;

  const settle = (mip: boolean) => { if (mip) gl.generateMipmap(gl.TEXTURE_2D); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_WRAP_S, mip ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, mip ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v); };
  const develop = () => imgs.forEach((img, i) => { if (done[i] || !img.complete || !img.naturalWidth) return; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, textures[i]!); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { root.dispatchEvent(new Event('dd-fail')); return; } settle(true); done[i] = true; });
  /** The heading, drawn where the browser has put it. */
  const letter = () => {
    if (dead) return; const k = canvas.width / W, x = ink.getContext('2d')!, s = getComputedStyle(title), box = stage.getBoundingClientRect(); ink.width = canvas.width; ink.height = canvas.height; x.setTransform(k, 0, 0, k, 0, 0); x.fillStyle = '#fff'; x.font = \`\${s.fontWeight} \${s.fontSize} \${s.fontFamily}\`; x.letterSpacing = s.letterSpacing === 'normal' ? '0px' : s.letterSpacing;
    const walk = document.createTreeWalker(title, NodeFilter.SHOW_TEXT), range = document.createRange(); for (let node = walk.nextNode(); node; node = walk.nextNode()) for (const m of (node.textContent ?? '').matchAll(/\\S+/g)) { range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length); const r = range.getClientRects()[0]; if (!r) continue; const word = s.textTransform === 'uppercase' ? m[0].toUpperCase() : m[0], f = x.measureText(word); x.fillText(word, r.left - box.left, r.top - box.top + (r.height + f.fontBoundingBoxAscent - f.fontBoundingBoxDescent) / 2); }
    gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, textures[3]!); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ink); settle(false);
  };
  const fit = (i: number, height: number, fx: number, fy: number) => { const w = imgs[i]!.naturalWidth || 3, h = imgs[i]!.naturalHeight || 2, s = Math.max(W / w, height / h); return [(W - w * s) * fx, (height - h * s) * fy, w * s, h * s]; };

  const draw = () => {
    const age = time - start, rise = born ? 1 - Math.exp(-age * 1.7) * Math.cos(age * 2.6) : 0, down = ease(at / 0.46), level = H * (1.12 - 0.50 * rise) - down * H * 1.02 + Math.sin(time * 0.7) * 7, pan = ease((at - 0.36) / 0.56), cross = clamp(1 - Math.abs(level / H - 0.22) / 0.55), fizz = clamp(0.05 + cross * down * 1.1 + rough * 0.5) * (1 - pan * 0.55);
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform4fv(u.uFit!, new Float32Array([...fit(0, H, 0.42, 0.8), ...fit(1, H * 1.18, W < H ? 0.62 : 0.5, 0.3), ...fit(2, H * 1.06, W < H ? 0.44 : 0.5, 0)])); gl.uniform2f(u.uSize!, W, H); gl.uniform2f(u.uPoint!, px, 0); gl.uniform1f(u.uLevel!, level); gl.uniform1f(u.uPan!, pan); gl.uniform1f(u.uRough!, Math.min(1, rough + (born ? Math.exp(-age * 2.2) * 0.8 : 0))); gl.uniform1f(u.uFizz!, fizz); gl.uniform1f(u.uTime!, time % 600); gl.uniform1f(u.uStir!, stir); gl.uniform1f(u.uLift!, -ease((at - 0.24) / 0.30) * H * 0.75); gl.uniform1f(u.uTitleOn!, 1 - ease((at - 0.40) / 0.14)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    root.toggleAttribute('data-down', at > 0.14); root.toggleAttribute('data-deep', at > 0.80);
  };
  const reach = () => Math.max(1, root.offsetHeight - stage.clientHeight), goal = () => clamp(-root.getBoundingClientRect().top / reach()), go = (k: number) => window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + reach() * k, behavior: 'instant' });
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; develop(); if (!born && seen && ((done[0] && done[1]) || time > 4)) { born = true; start = time; at = last = goal(); root.dataset.begun = ''; }
    const to = goal(); at += (to - at) * (1 - Math.exp(-dt * 4.5)); if (Math.abs(to - at) < 2e-4) at = to; const speed = Math.abs(at - last) / dt; last = at; rough += (clamp(speed * 2.4) - rough) * (1 - Math.exp(-dt * (speed * 2.4 > rough ? 8 : 1.6))); if (tx > -900) px = px < -900 ? tx : px + (tx - px) * (1 - Math.exp(-dt * 7)); stir *= Math.exp(-dt * 1.4); draw(); wake();
  };
  const wake = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; W = w; H = h; const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); letter(); draw(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('dd-fail')), { signal }); root.dataset.live = ''; imgs.forEach((i) => { i.loading = 'eager'; }); stage.prepend(canvas); measure(); const sizes = new ResizeObserver(measure); sizes.observe(stage); void document.fonts.ready.then(letter); document.fonts.addEventListener('loadingdone', letter, { signal });
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.3) seen = true; before = performance.now(); wake(); }, { threshold: [0, 0.31] }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); wake(); }, { signal });
  stage.addEventListener('pointermove', (e) => { tx = e.clientX - stage.getBoundingClientRect().left; stir = Math.min(1, stir + Math.abs(e.movementX) * 0.012); }, { signal });
  root.addEventListener('focusin', (e) => { const el = e.target as HTMLElement; if (!el.matches(':focus-visible')) return; if (end_.contains(el) && at < 0.8) go(1); else if (start_.contains(el) && at > 0.14) go(0); }, { signal });
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); for (const k of ['live', 'begun', 'down', 'deep']) delete root.dataset[k]; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function DeepEnd({ title = 'Breathe in', text = 'Free diving for people who have only ever done the pool.', link = { label: 'Book a first dive', href: '#book' }, below = BELOW, photos = PHOTOS, className, style }: DeepEndProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), id = useId(), key = JSON.stringify([title, photos]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current) end = dive(root.current, stage.current); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('dd-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('dd-fail', finish); finish(); };
  }, [key]);

  return (
    <section ref={root} className={\`dd\${className ? \` \${className}\` : ''}\`} style={style} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="dd-stage">
        <img className="dd-photo" src={photos.above} alt="" crossOrigin="anonymous" onError={again} />
        <img className="dd-photo" src={photos.under} alt="" crossOrigin="anonymous" onError={again} />
        <img className="dd-photo" src={photos.deep} alt="" crossOrigin="anonymous" loading="lazy" onError={again} />
        <h1 id={\`\${id}t\`}>{title}</h1>
        <div className="dd-start"><p>{text}</p><a href={link.href}>{link.label}</a></div>
        <div className="dd-end"><h2>{below.title}</h2><p>{below.text}</p>{below.link ? <a href={below.link.href}>{below.link.label}</a> : null}</div>
      </div>
    </section>
  );
}

export default DeepEnd;
`;export{e as default};