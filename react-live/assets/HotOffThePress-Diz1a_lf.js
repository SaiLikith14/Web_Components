var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './HotOffThePress.css';

export interface Story {
  title: string;
  /** One or two sentences. */
  text: string;
  /** Small line under the text, such as the date or the reading time. */
  note?: string;
  href: string;
  /** It must allow use from other sites (CORS). \`position\` is a CSS object-position in percent, such as \`50% 30%\`. */
  photo: { src: string; alt: string; position?: string };
}
export interface HotOffThePressProps {
  title?: ReactNode;
  intro?: ReactNode;
  /** One to seven. The first one is printed first. */
  stories?: Story[];
  more?: { label: string; href: string } | null;
  /** Colour of the paper, as six hex digits. */
  paper?: string;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=1600&q=80&auto=format&fit=crop\`;
const STORIES: Story[] = [
  { title: 'Goat elected mayor again', text: 'It ran on last year’s promise, to eat the paperwork. Voters say the hedges have never looked better.', note: '4 May, 3 minutes', href: '#goat', photo: { src: photo('1560888126-5c13ad3f9345'), alt: 'A white goat looking straight at you', position: '50% 40%' } },
  { title: 'Storm takes pier, leaves chips', text: 'The stand at the far end opened at ten, as always. The queue was shorter and a good deal wetter.', note: '27 April, 5 minutes', href: '#storm', photo: { src: photo('1511659749555-fb0dffb0d87b'), alt: 'A wave breaking against a red lighthouse', position: '70% 50%' } },
  { title: 'Baker admits it was butter', text: 'For thirty years she told everyone it was love. Her apprentice found the invoices.', note: '19 April, 4 minutes', href: '#butter', photo: { src: photo('1711672284661-bd70e38f31b2'), alt: 'Croissants and loaves on a bakery counter', position: '30% 70%' } },
];

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
in vec2 at; out vec2 vAt; void main() { vAt = vec2(at.x, 1. - at.y); gl_Position = vec4(at * 2. - 1., 0., 1.); }\`;
// Lengths are CSS pixels. "Run" is the place along the endless paper, growing towards the press.
const FRAGMENT = \`#version 300 es
precision highp float; precision highp sampler2DArray; in vec2 vAt; out vec4 o;
uniform sampler2DArray uPages; uniform vec4 uRect[8]; uniform vec3 uPaper; uniform vec2 uSize, uLight; uniform float uPage, uCount, uRun, uTop, uBase, uRadius, uSpeed, uPx, uTime;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
// After the last page the cylinder starts again with the first story
float layer(float l) { return l < uCount || uCount < 2. ? l : 1. + mod(l - uCount, uCount - 1.); }
vec3 page(vec2 q, float squash) { float k = q.y / uPage, l = floor(k); if (l < 0. || layer(l) >= uCount) return vec3(1.); return textureGrad(uPages, vec3(q.x / uSize.x, 1. - (k - l), layer(l)), vec2(uPx / uSize.x, 0.), vec2(0., uPx * squash / uPage)).rgb; }
float inPhoto(vec2 q) { float k = q.y / uPage, l = floor(k); if (l < 0. || layer(l) >= uCount) return 0.; vec4 r = uRect[int(layer(l))]; vec2 a = vec2(q.x / uSize.x, 1. - (k - l)); return step(r.x, a.x) * step(a.x, r.z) * step(r.y, a.y) * step(a.y, r.w); }
float dots(vec2 q, float light, float cell) { light = min(light * 1.12, 1.); vec2 g = mat2(.7071, -.7071, .7071, .7071) * q / cell; float d = length(fract(g) - .5), r = sqrt(clamp(1. - light, 0., 1.)) * .74; return smoothstep(r + .09, r - .09, d); }
vec3 blurred(vec2 q, float squash) { if (uSpeed < 1.) return page(q, squash); vec3 c = vec3(0.); for (int i = 0; i < 7; i++) c += page(q + vec2(0., (float(i) - 3.) / 6. * uSpeed), squash); return c / 7.; }
float studio(float a) { return 1.15 * smoothstep(.62, .16, abs(a + .95)) + .85 * smoothstep(.16, .05, abs(a - .12)) + .55 * smoothstep(.55, .1, abs(a - .95)) + .20; }

// Type on the cylinder: raised, mirrored, and wet with ink
vec3 plate(vec2 px, float t) {
  float a = asin(clamp(t, -1., 1.)), squash = 1. / max(cos(a), .12); vec2 q = vec2(px.x, uRun + uRadius * (3.14159 + a)); float still = 1. - smoothstep(4., 40., uSpeed);
  float e = 1.1; vec3 c = blurred(q, squash); float light = dot(c, vec3(.3, .6, .1)), h = 1. - light, hx, hy;
  if (inPhoto(q) > .5) { float cell = 7.; h = mix(h, dots(q, light, cell), still); hx = dots(q + vec2(e, 0.), light, cell) - dots(q - vec2(e, 0.), light, cell); hy = dots(q + vec2(0., e), light, cell) - dots(q - vec2(0., e), light, cell); }
  else { hx = page(q - vec2(e, 0.), squash).g - page(q + vec2(e, 0.), squash).g; hy = page(q - vec2(0., e), squash).g - page(q + vec2(0., e), squash).g; }
  float turned = noise(vec2(px.x * 1.4, q.y * .012)) * .6 + noise(vec2(px.x * .23, q.y * .004)) * .4, look = 2. * a + (turned - .5) * .05;
  float shine = studio(look - hy * .9 * still) * (.72 + .5 * turned), side = 1. - .5 * abs(px.x / uSize.x - .5 - uLight.x * .22) * 1.6;
  vec3 steel = vec3(.50, .55, .60) * shine * side + vec3(.035, .04, .05); steel += vec3(.5, .56, .6) * max(hx * uLight.x + hx * .5, 0.) * still * .5; steel *= 1. - .5 * clamp(-hx, 0., 1.) * still;
  vec3 bounce = uPaper * smoothstep(.45, 1.35, a) * .42; steel += bounce * (.5 + .4 * turned);
  vec3 ink = vec3(.012, .012, .015) + vec3(.75, .82, .9) * pow(studio(2. * a + (noise(q * .07) - .5) * .25 - hy * 1.2), 2.4) * .10 + bounce * .10;
  vec3 col = mix(steel, ink, smoothstep(.25, .75, h));
  // Clamps where one plate meets the next
  float seam = abs(fract(q.y / uPage + .5) - .5) * uPage; float slot = smoothstep(5., 3., seam); col = mix(col, vec3(.008), slot); col += vec3(.3, .33, .36) * smoothstep(1.4, .4, abs(seam - 6.)) * shine * .6;
  vec2 bolt = vec2(mod(px.x + 45., 90.) - 45., seam - 16.); float b = length(bolt); col = mix(col, vec3(.16, .18, .2) * shine * (1. + bolt.y * .05), smoothstep(5.6, 4.6, b)); col *= 1. - .7 * smoothstep(1.2, .4, abs(bolt.x * .8 + bolt.y * .6)) * step(b, 4.); col *= 1. - .5 * smoothstep(1.4, .2, abs(b - 6.));
  return col * (1. - .6 * smoothstep(.82, 1., t));
}

vec3 sheet(vec2 px) {
  float over = max(px.y - uBase, 0.), bend = uSize.y - uBase, a = asin(clamp(over / bend, 0., 1.)), along = min(px.y, uBase) + bend * a, squash = 1. / max(cos(a), .1), below = px.y - uTop;
  float wave = sin(px.y * .011 - uTime * 1.3 + sin(px.x * .0032 + uTime * .5) * 1.4) * .6 + sin(px.y * .023 + px.x * .004 - uTime * 2.1) * .25, free = smoothstep(0., 90., below) * (1. - a / 1.57);
  vec2 q = vec2(px.x + wave * 1.1 * free, uRun - (along - (uTop - uRadius))), soak = (vec2(noise(q * .9), noise(q * .9 + 40.)) - .5) * .9;
  vec3 c = blurred(q + soak, squash); float still = 1. - smoothstep(3., 26., uSpeed);
  if (inPhoto(q) > .5) { c.r = mix(c.r, page(q + vec2(1.3, .6), squash).r, still); float light = dot(c, vec3(.3, .6, .1)), d = dots(q, light, 4.4); c = mix(c, c * mix(1.3, .5, d), .66 * still); c = pow(clamp(c * 1.12, 0., 1.), vec3(.84)); }
  float solid = 1. - dot(c, vec3(.3, .6, .1)); c = mix(c, vec3(1.), solid * smoothstep(.80, .98, noise(q * 1.7) * .6 + noise(q * .55 + 9.) * .4) * .55);
  float fibre = (noise(q * vec2(.35, 1.3)) - .5) * .05 + (noise(q * 2.6) - .5) * .05 + (noise(q * .02) - .5) * .018; vec3 paper = uPaper * (1. + fibre); paper = mix(paper, paper * .55, step(.9985, hash(floor(q / 1.6))) * .5);
  paper *= mix(vec3(1.), page(vec2(uSize.x - q.x, q.y + 31.), 9.), .055);
  vec3 col = paper * mix(vec3(.045, .042, .05), vec3(1.), c);
  float slope = cos(px.y * .011 - uTime * 1.3 + sin(px.x * .0032 + uTime * .5) * 1.4) * .7 + cos(px.y * .023 + px.x * .004 - uTime * 2.1) * .5; float shade = 1. + slope * .035 * free;
  shade *= 1. + .10 * (.6 - length((vAt - vec2(.5 + uLight.x * .3, .55 + uLight.y * .2)) * vec2(.8, 1.)));
  shade *= 1. - .74 * exp(-below / (uRadius * .16)) - .20 * exp(-below / (uRadius * .7)); shade *= mix(1., .16, smoothstep(.15, 1.5, a)) + .10 * smoothstep(.25, .05, abs(a - .36));
  col *= shade;
  // Fresh ink still shines
  float wet = exp(-below / (uSize.y * .20)) * solid; float gleam = pow(.5 + .5 * sin(px.y * .03 + slope * 1.1 + uTime * .5 + uLight.y * 1.5 + noise(q * .012) * 1.5), 5.); col += vec3(.62, .70, .80) * wet * gleam * (.55 + .5 * noise(q * .9)) * smoothstep(0., 40., below) * .42;
  float cut = abs(fract(q.y / uPage + .5) - .5) * uPage; col *= 1. - .35 * smoothstep(1.1, .3, cut) * step(.5, fract(q.x / 9.));
  return col;
}
void main() {
  vec2 px = vAt * uSize; float t = (px.y - uTop + uRadius) / uRadius; vec3 c = mix(plate(px, min(t, 1.)), sheet(px), smoothstep(-.6, .6, (px.y - uTop) / uPx)); c += (hash(gl_FragCoord.xy + fract(uTime) * 60.) - .5) * .014; o = vec4(c, 1.);
}\`;

/* ----------------------------------- Press ---------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const NAMES = ['uPages', 'uRect', 'uPaper', 'uSize', 'uLight', 'uPage', 'uCount', 'uRun', 'uTop', 'uBase', 'uRadius', 'uSpeed', 'uPx', 'uTime'];

/** Draws a page exactly where the browser has laid it out, in black on white. */
function typeset(page: HTMLElement, canvas: HTMLCanvasElement, w: number, h: number) {
  const x = canvas.getContext('2d')!, k = canvas.width / w, box = page.getBoundingClientRect(), rect = [0, 0, 0, 0]; x.setTransform(k, 0, 0, canvas.height / h, 0, 0); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
  const img = page.querySelector('img');
  if (img) { const r = img.getBoundingClientRect(), l = r.left - box.left, t = r.top - box.top; rect.splice(0, 4, l / w, t / h, (l + r.width) / w, (t + r.height) / h); if (img.complete && img.naturalWidth) { const s = Math.max(r.width / img.naturalWidth, r.height / img.naturalHeight), sw = r.width / s, sh = r.height / s, [px = 50, py = 50] = getComputedStyle(img).objectPosition.split(' ').map(parseFloat); x.drawImage(img, (img.naturalWidth - sw) * px / 100, (img.naturalHeight - sh) * py / 100, sw, sh, l, t, r.width, r.height); } }
  x.fillStyle = '#000'; x.textBaseline = 'alphabetic'; const walk = document.createTreeWalker(page, NodeFilter.SHOW_TEXT), range = document.createRange();
  for (let node = walk.nextNode(); node; node = walk.nextNode()) { const s = getComputedStyle(node.parentElement!); x.font = \`\${s.fontWeight} \${s.fontSize} \${s.fontFamily}\`; x.letterSpacing = s.letterSpacing === 'normal' ? '0px' : s.letterSpacing; for (const m of (node.textContent ?? '').matchAll(/\\S+/g)) { range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length); const r = range.getClientRects()[0]; if (!r) continue; const f = x.measureText(m[0]); x.fillText(m[0], r.left - box.left, r.top - box.top + (r.height + f.fontBoundingBoxAscent - f.fontBoundingBoxDescent) / 2); } }
  page.querySelectorAll('hr').forEach((el) => { const r = el.getBoundingClientRect(); x.fillRect(r.left - box.left, r.top - box.top, r.width, 5); x.fillRect(r.left - box.left, r.top - box.top + 8, r.width, 1.5); });
  ['#00a5dc', '#e0218a', '#ffd800', '#111'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(w - 18 - i * 13, h - 12, 4.5, 0, 7); x.fill(); });
  return rect;
}

function press(root: HTMLElement, stage: HTMLElement, paper: string) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The press could not be drawn'); return null; }
  gl.useProgram(program); const u = Object.fromEntries(NAMES.map((k) => [k, gl.getUniformLocation(program, k)]));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); const place = gl.getAttribLocation(program, 'at'); gl.enableVertexAttribArray(place); gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0);
  const sheet = root.querySelector<HTMLElement>('.hp-sheet')!, pages = [...root.querySelectorAll<HTMLElement>('.hp-page')], imgs = pages.map((p) => p.querySelector('img')), n = pages.length, ink = document.createElement('canvas'), rects = new Float32Array(32), hex = parseInt(paper.replace('#', ''), 16);
  let W = 1, H = 1, top = 0, tall = 1, radius = 1, texture: WebGLTexture | null = null, printed: boolean[] = [], frame = 0, before = 0, time = 0, born = false, start = 0, at = 0, run = 0, seen = false, visible = false, dead = false, lx = 0, ly = 0, tx = 0, ty = 0;
  gl.uniform3f(u.uPaper!, (hex >> 16 & 255) / 255, (hex >> 8 & 255) / 255, (hex & 255) / 255);

  const print = (i: number) => { const rect = typeset(pages[i]!, ink, W, tall); rects.set(rect, i * 4); printed[i] = !imgs[i] || !!(imgs[i]!.complete && imgs[i]!.naturalWidth); gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture); try { gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, ink.width, ink.height, 1, gl.RGBA, gl.UNSIGNED_BYTE, ink); } catch { root.dispatchEvent(new Event('hp-fail')); return; } gl.generateMipmap(gl.TEXTURE_2D_ARRAY); };
  const printAll = () => { if (!dead && texture) for (let i = 0; i < n; i++) print(i); };
  const plan = () => {
    if (texture) gl.deleteTexture(texture); const k = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(15e6 / (n * W * tall)), gl.getParameter(gl.MAX_TEXTURE_SIZE) / Math.max(W, tall)); ink.width = Math.round(W * k); ink.height = Math.round(tall * k);
    texture = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.floor(Math.log2(Math.max(ink.width, ink.height))) + 1, gl.RGBA8, ink.width, ink.height, n); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D_ARRAY, a, v); const wide = gl.getExtension('EXT_texture_filter_anisotropic'); if (wide) gl.texParameteri(gl.TEXTURE_2D_ARRAY, wide.TEXTURE_MAX_ANISOTROPY_EXT, 8); printAll();
  };

  const draw = (dt: number) => {
    // Each page slows down when it is out and readable
    const k = Math.floor(at), f = at - k, step = k + f * 0.18 + smooth((f - 0.1) / 0.8) * 0.82, warm = born ? clamp((time - start) / 2.6) : 0, lead = (1 - warm) ** 3 * 2.4, to = (step - lead) * tall + tall + radius + Math.sin(time * 0.8) * 3, speed = Math.abs(to - run) * clamp(0.016 / Math.max(dt, 0.004), 0, 2); run = to;
    pages.forEach((p, i) => { p.style.transform = \`translateY(\${(run - radius - (i + 1) * tall).toFixed(2)}px)\`; });
    gl.viewport(0, 0, canvas.width, canvas.height); gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture); gl.uniform4fv(u.uRect!, rects); gl.uniform2f(u.uSize!, W, H); gl.uniform2f(u.uLight!, lx, ly); gl.uniform1f(u.uPage!, tall); gl.uniform1f(u.uCount!, n); gl.uniform1f(u.uRun!, run); gl.uniform1f(u.uTop!, top); gl.uniform1f(u.uBase!, top + tall); gl.uniform1f(u.uRadius!, radius); gl.uniform1f(u.uSpeed!, Math.min(speed, 120)); gl.uniform1f(u.uPx!, W / canvas.width); gl.uniform1f(u.uTime!, time % 1000); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const reach = () => Math.max(1, root.offsetHeight - stage.clientHeight), goal = () => clamp(-root.getBoundingClientRect().top / reach()) * (n - 1), go = (k: number) => window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + (reach() * k) / Math.max(1, n - 1), behavior: 'instant' });
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.033, (now - before) / 1000 || 0.016); before = now; time += dt; const late = printed.findIndex((p, i) => !p && imgs[i]!.complete && imgs[i]!.naturalWidth > 0); if (late >= 0) print(late);
    if (!born && seen) { born = true; start = time; at = goal(); root.dataset.begun = ''; }
    const to = goal(); at += (to - at) * (1 - Math.exp(-dt * 6)); if (Math.abs(to - at) < 2e-4) at = to; lx += (tx - lx) * (1 - Math.exp(-dt * 3)); ly += (ty - ly) * (1 - Math.exp(-dt * 3)); draw(dt); wake();
  };
  const wake = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; const same = w === W && sheet.offsetHeight === tall; W = w; H = h; top = sheet.offsetTop; tall = sheet.offsetHeight; radius = Math.max(top * 0.84, H * 0.12); const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); if (!same || !texture) plan(); draw(0.016); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('hp-fail')), { signal }); root.dataset.live = ''; imgs.forEach((i) => { if (i) i.loading = 'eager'; }); stage.prepend(canvas); measure(); const sizes = new ResizeObserver(measure); sizes.observe(stage); void document.fonts.ready.then(printAll); document.fonts.addEventListener('loadingdone', printAll, { signal });
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.3) seen = true; before = performance.now(); wake(); }, { threshold: [0, 0.31] }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); wake(); }, { signal });
  stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); tx = ((e.clientX - r.left) / W - 0.5) * 2; ty = ((e.clientY - r.top) / H - 0.5) * 2; }, { signal }); stage.addEventListener('pointerleave', () => { tx = ty = 0; }, { signal });
  root.addEventListener('focusin', (e) => { const el = e.target as HTMLElement, k = pages.findIndex((p) => p.contains(el)); if (k >= 0 && el.matches(':focus-visible')) go(k); }, { signal });
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); pages.forEach((p) => { p.style.transform = ''; }); for (const k of ['live', 'begun']) delete root.dataset[k]; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function HotOffThePress({ title = 'Hot off the press', intro = 'News from our corner of town, printed whenever something happens.', stories = STORIES, more = { label: 'All stories', href: '#stories' }, paper = '#fac9a9', className, style }: HotOffThePressProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), id = useId(), list = stories.slice(0, 7), key = JSON.stringify([paper, String(title), String(intro), list]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current) end = press(root.current, stage.current, (JSON.parse(key) as [string])[0]); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('hp-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('hp-fail', finish); finish(); };
  }, [key]);

  return (
    <section ref={root} className={\`hp\${className ? \` \${className}\` : ''}\`} style={{ '--hp-paper': paper, '--hp-pages': list.length, ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="hp-stage">
        <div className="hp-sheet">
          <header className="hp-page"><h2 id={\`\${id}t\`}>{title}</h2><hr />{intro ? <p>{intro}</p> : null}</header>
          {list.map((s) => (
            <article key={s.href + s.title} className="hp-page">
              <img src={s.photo.src} alt={s.photo.alt} style={{ objectPosition: s.photo.position }} crossOrigin="anonymous" loading="lazy" onError={again} />
              <div><h3><a href={s.href}>{s.title}</a></h3><p>{s.text}</p>{s.note ? <small>{s.note}</small> : null}</div>
            </article>
          ))}
        </div>
        {more ? <a className="hp-more" href={more.href}>{more.label}</a> : null}
      </div>
    </section>
  );
}

export default HotOffThePress;
`;export{e as default};