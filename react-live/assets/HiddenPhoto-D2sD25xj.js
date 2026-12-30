var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './HiddenPhoto.css';

/* ---------------------------------- Props --------------------------------- */

export interface WaterPhoto {
  src: string;
  srcSet?: string;
  alt: string;
  /** The part of the photo to keep in view, from 0 to 1. */
  focus?: [x: number, y: number];
  /** Enlarges the photo. 1 just fills the screen. */
  zoom?: number;
}

export interface HiddenPhotoProps {
  /** What everyone sees first: calm water from above works best. */
  surface?: WaterPhoto;
  /** What waits underneath. */
  below?: WaterPhoto;
  /** Large words on the surface. Every string is one line. */
  words?: string[];
  /** The words in the same place underneath. Use as many lines as in \`words\`. */
  hiddenWords?: string[];
  text?: ReactNode;
  hiddenText?: ReactNode;
  brand?: { label: string; href: string } | null;
  links?: { label: string; href: string }[];
  action?: { label: string; href: string } | null;
  hint?: string;
  /** Colours of the type on the surface and underneath. */
  ink?: string;
  hiddenInk?: string;
  /** Size of the opening around the cursor. 1 is about a fifth of the screen height. */
  reach?: number;
  /** Seconds until the water closes again. */
  closing?: number;
  /** Screens of scrolling for the dive. 0 leaves the section one screen high. */
  dive?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => ({ src: \`https://images.unsplash.com/photo-\${id}?w=1920&q=78&auto=format&fit=max\`, srcSet: [1080, 1920, 2560].map((w) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=78&auto=format&fit=max \${w}w\`).join(', ') });
const SURFACE: WaterPhoto = { ...photo('1761199850178-5e187546cd7e'), alt: 'A red canoe alone on pale green water, seen from above', focus: [0.337, 0.39], zoom: 1.4 };
const BELOW: WaterPhoto = { ...photo('1496196614460-48988a57fccf'), alt: 'A sea turtle swimming over a reef, seen from above', focus: [0.5, 0.5] };
const WORDS = ['Looks', 'empty'], HIDDEN = ['Never', 'was'], LINKS = [{ label: 'Trips', href: '#trips' }, { label: 'Guides', href: '#guides' }];

/* --------------------------------- Shaders --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const NOISE = \`
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }\`;

/** The water: r height, g speed, b how far it stands open. */
const WATER = \`#version 300 es
precision highp float; uniform sampler2D uWater; uniform vec4 uTouch, uPress; uniform vec2 uCells; uniform float uShut, uTime, uAspect; out vec4 o; \${NOISE}
float line(vec2 p, vec2 a, vec2 b) { vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / max(dot(d, d), 1e-6), 0., 1.)); }
void main() {
  vec2 uv = gl_FragCoord.xy / uCells, e = 1. / uCells; vec4 c = texture(uWater, uv);
  vec4 l = texture(uWater, uv - vec2(e.x, 0.)), r = texture(uWater, uv + vec2(e.x, 0.)), d = texture(uWater, uv - vec2(0., e.y)), u = texture(uWater, uv + vec2(0., e.y));
  float v = (c.g + ((l.r + r.r + d.r + u.r) * .25 - c.r) * 1.7) * .986, h = (c.r + v) * .997;
  float open = mix(c.b, (l.b + r.b + d.b + u.b) * .25, .32) - uShut; // the edge rounds itself like a drop
  vec2 k = vec2(uAspect, 1.), p = uv * k; float w = uPress.x * (.82 + .36 * noise(p * 7. + uTime * .5)), s = line(p, uTouch.xy * k, uTouch.zw * k);
  open = max(open, smoothstep(w, w * .35, s) * uPress.y); h -= exp(-s * s / (uPress.x * uPress.x * .12)) * uPress.z;
  o = vec4(clamp(h, -2., 2.), clamp(v, -1., 1.), clamp(open, 0., 1.), 1.);
}\`;

const PICTURE = \`#version 300 es
precision highp float; uniform sampler2D uWater, uTop, uDeep, uWords; uniform vec4 uMapTop, uMapDeep, uKeep; uniform vec2 uSize, uCells, uLook; uniform float uDpr, uTime, uDive; uniform vec3 uInk, uInkDeep; out vec4 o; \${NOISE}
float caustic(vec2 p) { float s = 0.; for (int i = 0; i < 3; i++) { float k = float(i); p += vec2(sin(p.y * 1.7 + uTime * .5 + k), cos(p.x * 1.6 - uTime * .43 + k * 2.)) * .55; s += pow(1. - abs(sin(p.x + sin(p.y * .9 + k))), 5.); p = mat2(.8, .6, -.6, .8) * p * 1.35; } return s / 3.; }
void main() {
  vec2 p = gl_FragCoord.xy / uDpr / uSize, e = 1.5 / uCells; vec4 w = texture(uWater, p); float asp = uSize.x / uSize.y;
  vec2 g = vec2(texture(uWater, p + vec2(e.x, 0.)).r - texture(uWater, p - vec2(e.x, 0.)).r, texture(uWater, p + vec2(0., e.y)).r - texture(uWater, p - vec2(0., e.y)).r);
  vec2 q = vec2(p.x * asp, p.y);
  g += vec2(noise(q * 5. + vec2(uTime * .32, uTime * .1)) - .5, noise(q * 5.6 + vec2(9. - uTime * .12, uTime * .28)) - .5) * .05 + vec2(noise(q * 19. + uTime * .6) - .5, noise(q * 21. - uTime * .5) - .5) * .026; // swell and chop
  // Where the surface is torn open
  float rag = (noise(q * 8. + uTime * .16) - .5) * .2 + (noise(q * 26. - uTime * .22) - .5) * .07, field = w.b + rag * smoothstep(0., .25, w.b) * smoothstep(1., .6, w.b), front = uDive * 1.75 - length((p - .5) * vec2(min(asp, 1.35), 1.)) + rag * .8; // diving opens it from the middle
  vec2 px = vec2(p.x, 1. - p.y) * uSize, off = max(max(uKeep.xy - px, px - uKeep.zw), 0.); field *= smoothstep(6., 130., length(off) + rag * 260.) * smoothstep(58., 110., px.y); // small text keeps its water
  field = max(field, smoothstep(-.05, .1, front)); // the edge keeps the same width in pixels, however soft the field is
  vec2 e2 = 3. / uCells, slope = vec2(texture(uWater, p + vec2(e2.x, 0.)).b - texture(uWater, p - vec2(e2.x, 0.)).b, texture(uWater, p + vec2(0., e2.y)).b - texture(uWater, p - vec2(0., e2.y)).b) * uCells / 6. / uSize - (p - .5) * .012 * smoothstep(.0, .2, uDive);
  float steep = max(length(slope), .0035), far_ = (field - .46) / steep, open = smoothstep(-1.5, 1.5, far_), lip = exp(-pow((far_ + 2.) / 6.5, 2.)) * smoothstep(.0035, .007, length(slope)), shade = exp(-max(far_, 0.) / 26.) * open;
  vec2 t = vec2(p.x, 1. - p.y), gt = vec2(g.x, -g.y);
  // Above: the photo and its words float on the water
  vec2 a = uMapTop.xy + (t - .5 + uLook * .012) * uMapTop.zw; vec2 bend = gt * vec2(1. / asp, 1.); a += bend * .085 + vec2(noise(q * 2. + uTime * .08) - .5, 0.) * .006;
  vec3 top = texture(uTop, a).rgb; float shine = pow(clamp(dot(normalize(vec3(-g * 6., 1.)), normalize(vec3(-.45, .62, .75))), 0., 1.), 26.);
  float write = texture(uWords, t + bend * .1).r; top = mix(top, uInk, write); top += vec3(1., 1., .96) * (shine * .34 + max(g.y - g.x, 0.) * .5); top *= 1. - .1 * noise(q * 1.7 + vec2(uTime * .06, 3.));
  // Below: the light moves over the reef and the turtle paddles
  vec2 b = uMapDeep.xy + (t - .5 - uLook * .03) * uMapDeep.zw; vec2 mid = b - vec2(.455, .54), stroke = vec2(0.); float far = length(mid * vec2(1.33, 1.));
  float beat = sin(uTime * 1.25), outer = smoothstep(.2, .42, far) * smoothstep(.75, .5, far); stroke += vec2(-mid.y, mid.x) * beat * outer * .13 * clamp(mid.x * 7., -1., 1.) + vec2(sin(uTime * .6), cos(uTime * .47)) * .006 * smoothstep(.6, .2, far);
  b += stroke + bend * .02 + vec2(noise(b * 5. + uTime * .3) - .5, noise(b * 5. - uTime * .26) - .5) * .008;
  vec3 deep = texture(uDeep, b).rgb; float net = caustic(b * vec2(12., 9.)); deep *= .8 + net * .85; deep *= mix(vec3(1.), vec3(.16, .34, .42), smoothstep(.5, .05, p.y) * smoothstep(.75, .1, p.x) * smoothstep(.4, .8, uDive)); // quiet water behind the text
  float under = texture(uWords, t + bend * .035 + vec2(0., 0.)).g; deep = mix(deep, uInkDeep * (.94 + net * .12), under);
  vec2 rise = q * vec2(9., 5.) - vec2(0., uTime * .55), cell = floor(rise), f = fract(rise) - .5; float has = hash(cell), size = .05 + .11 * hash(cell + 3.); f -= vec2(hash(cell + 5.) - .5 + sin(uTime * 1.3 + has * 20.) * .12, hash(cell + 7.) - .5) * .6; float bub = length(f * vec2(1., 1.8)); // bubbles
  deep += step(.8, has) * (smoothstep(.03, 0., abs(bub - size)) * .4 + smoothstep(size, 0., bub) * .1) * vec3(.85, 1., 1.);
  deep *= 1. - shade * .5 * (1. - smoothstep(.2, 1., uDive)); // the water casts a shadow on what lies below
  vec3 c = mix(top, deep, open);
  float light = .5 + .5 * clamp(dot(normalize(slope + 1e-6), normalize(vec2(-.6, .8))), -1., 1.); c = mix(c, vec3(.02, .2, .22), lip * .3 * (1. - light)); c += vec3(.95, 1., .98) * lip * (light * light * .8 + .12); // a thick bright rim
  o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .022, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
function rgb(colour: string): [number, number, number] {
  const x = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); if (!x) return [0, 0, 0];
  x.fillStyle = colour; x.fillRect(0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255];
}

interface Options { surface: WaterPhoto; below: WaterPhoto; ink: string; hiddenInk: string; reach: number; closing: number; dive: number }

/** Returns null when the browser cannot do it. The still version then stays. */
function createWater(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: Options) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl || !gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;
  const build = (code: string) => {
    const program = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, code]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
    gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The water could not be drawn'); return null; }
    const at = new Map<string, WebGLUniformLocation | null>(); return { program, u: (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(program, n)); return at.get(n) ?? null; } };
  };
  const sim = build(WATER), show = build(PICTURE); if (!sim || !show) return null;
  const stop = new AbortController(), { signal } = stop, imgs = Array.from(stage.querySelectorAll<HTMLImageElement>('.hp-photo')), heads = Array.from(stage.querySelectorAll<HTMLElement>('.hp-words')), says = Array.from(stage.querySelectorAll<HTMLElement>('.hp-say')), hint = stage.querySelector<HTMLElement>('.hp-hint');
  const ink = rgb(options.ink), deepInk = rgb(options.hiddenInk), sheet = document.createElement('canvas'), pen = sheet.getContext('2d')!;
  let W = 1, H = 1, dpr = 1, cw = 1, ch = 1, frame = 0, before = 0, time = 0, born = -1, spare = 0, dive = 0, visible = true, dead = false, calmFor = 9, keep = [0, 0, 0, 0] as [number, number, number, number], pages: { tex: WebGLTexture; fb: WebGLFramebuffer }[] = [], bad = false;
  const hand = { x: 0.5, y: 0.5, px: 0.5, py: 0.5, force: 0, inside: false }, look = { x: 0, y: 0 };
  gl.bindVertexArray(gl.createVertexArray());

  const texture = (wrap: number) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); return t; };
  const photos: (WebGLTexture | null)[] = [null, null], words = texture(gl.CLAMP_TO_EDGE);
  const upload = (i: number) => {
    const img = imgs[i]; if (!img || photos[i] || !img.complete || !img.naturalWidth) return;
    const t = texture(gl.MIRRORED_REPEAT); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { gl.deleteTexture(t); bad = true; return; } // a photo from a server without CORS
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); photos[i] = t;
  };
  imgs.forEach((img, i) => img.addEventListener('load', () => { upload(i); run(); }, { signal }));

  /** Both headlines are drawn where the real ones stand: the first in red, the second in green. */
  const write = () => {
    sheet.width = Math.min(2560, Math.round(W * dpr)); sheet.height = Math.round((sheet.width / W) * H); const k = sheet.width / W, base = stage.getBoundingClientRect();
    pen.globalCompositeOperation = 'source-over'; pen.fillStyle = '#000'; pen.fillRect(0, 0, sheet.width, sheet.height); pen.globalCompositeOperation = 'lighter'; pen.setTransform(k, 0, 0, k, 0, 0); pen.textBaseline = 'alphabetic';
    const say = says[0]; if (say) { const o = say.style.transform; say.style.transform = ''; const r = say.getBoundingClientRect(); say.style.transform = o; keep = [r.left - base.left, r.top - base.top, r.right - base.left, r.bottom - base.top]; }
    heads.forEach((h, n) => { const s = getComputedStyle(h); pen.font = \`\${s.fontWeight} \${s.fontSize} \${s.fontFamily}\`; pen.letterSpacing = s.letterSpacing === 'normal' ? '0px' : s.letterSpacing; pen.fillStyle = n ? '#0f0' : '#f00';
      h.querySelectorAll('span').forEach((e) => { const r = e.getBoundingClientRect(), m = pen.measureText(e.textContent ?? ''); pen.fillText(e.textContent ?? '', r.left - base.left, r.top - base.top + (r.height + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2); }); });
    pen.setTransform(1, 0, 0, 1, 0, 0); gl.bindTexture(gl.TEXTURE_2D, words); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
  };

  const cover = (i: number) => { const p = i ? options.below : options.surface, img = imgs[i]!, iw = img.naturalWidth || 3, ih = img.naturalHeight || 2, k = Math.max(W / iw, H / ih) * (p.zoom ?? 1) * (i ? 1.12 - 0.1 * dive : 1.06 + dive * 0.5), w = W / (iw * k), h = H / (ih * k), f = p.focus ?? [0.5, 0.5]; return [clamp(f[0], w / 2, 1 - w / 2), clamp(f[1], h / 2, 1 - h / 2), w, h] as const; };

  const step = () => {
    const [from, to] = pages as [typeof pages[0], typeof pages[0]]; gl.useProgram(sim.program); gl.bindFramebuffer(gl.FRAMEBUFFER, to.fb); gl.viewport(0, 0, cw, ch); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, from.tex);
    gl.uniform2f(sim.u('uCells'), cw, ch); gl.uniform1f(sim.u('uAspect'), W / H); gl.uniform1f(sim.u('uTime'), time % 900); gl.uniform1f(sim.u('uShut'), 1 / 120 / Math.max(0.3, options.closing)); gl.uniform4f(sim.u('uTouch'), hand.px, 1 - hand.py, hand.x, 1 - hand.y);
    const grow = clamp((time - born) / 1.6), size = 0.23 * options.reach * Math.min(1, Math.max(0.72, W / H)) * (0.35 + 0.65 * (1 - (1 - grow) ** 3)); gl.uniform4f(sim.u('uPress'), size, hand.force > 0.02 ? Math.min(1, hand.force * 1.3) : 0, hand.force * 0.07, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3); pages = [to, from]; hand.px = hand.x; hand.py = hand.y;
  };

  const paint = () => {
    gl.useProgram(show.program); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); const { u } = show;
    [pages[0]!.tex, photos[0]!, photos[1]!, words].forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }); gl.uniform1i(u('uTop'), 1); gl.uniform1i(u('uDeep'), 2); gl.uniform1i(u('uWords'), 3);
    gl.uniform4f(u('uMapTop'), ...cover(0)); gl.uniform4f(u('uMapDeep'), ...cover(1)); gl.uniform4f(u('uKeep'), ...keep); gl.uniform2f(u('uSize'), W, H); gl.uniform2f(u('uCells'), cw, ch); gl.uniform2f(u('uLook'), look.x, look.y); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 900); gl.uniform1f(u('uDive'), dive); gl.uniform3f(u('uInk'), ...ink); gl.uniform3f(u('uInkDeep'), ...deepInk);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    says.forEach((e, i) => { const o = i ? clamp(dive * 4 - 2.4) : 1 - clamp(dive * 4); e.style.opacity = o.toFixed(3); e.style.transform = \`translate3d(0,\${((i ? 1 - o : o - 1) * 24).toFixed(1)}px,0)\`; e.style.visibility = o < 0.01 ? 'hidden' : ''; });
    root.dataset.side = dive > 0.42 ? 'below' : 'above'; if (hint) hint.style.opacity = String(1 - clamp(dive * 6));
  };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.05); before = now; frame = 0;
    if (!photos[0] || !photos[1]) { if (!bad) return; canvas.remove(); delete root.dataset.live; dead = true; return; }
    if (born < 0) { born = time; root.dataset.begun = ''; }
    time += dt; calmFor += dt;
    const r = root.getBoundingClientRect(), to = options.dive > 0 ? clamp(-r.top / Math.max(1, r.height - H)) : 0; dive += (to - dive) * (1 - Math.exp(-dt * 6)); if (Math.abs(to - dive) < 0.0004) dive = to;
    const age = time - born, lazy = calmFor > 1.6;
    if (lazy) { // nobody is touching the water: something moves along under it by itself
      const s = age * 0.5, x = 0.52 + 0.26 * Math.sin(s * 0.93 + 0.3) + 0.06 * Math.sin(s * 2.3), y = 0.44 + 0.16 * Math.sin(s * 1.37 + 0.2) + 0.03 * Math.cos(s * 2.9), k = 1 - Math.exp(-dt * 2.4); hand.x += (x - hand.x) * k; hand.y += (y - hand.y) * k; hand.force += (1 - hand.force) * k;
    } else hand.force += ((hand.inside ? 1 : 0) - hand.force) * (1 - Math.exp(-dt * 7));
    look.x += ((hand.x - 0.5) - look.x) * (1 - Math.exp(-dt * 1.8)); look.y += ((hand.y - 0.5) - look.y) * (1 - Math.exp(-dt * 1.8));
    spare = Math.min(spare + dt * 120, 5); while (spare >= 1) { step(); spare--; }
    paint(); run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden && pages.length) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }

  const size = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const k = Math.sqrt(62000 / (W * H)); cw = Math.round(W * k); ch = Math.round(H * k); pages.forEach((p) => { gl.deleteTexture(p.tex); gl.deleteFramebuffer(p.fb); }); gl.activeTexture(gl.TEXTURE0);
    pages = [0, 1].map(() => { const tex = texture(gl.CLAMP_TO_EDGE), fb = gl.createFramebuffer(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, cw, ch, 0, gl.RGBA, gl.HALF_FLOAT, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); return { tex, fb }; });
    write(); run();
  };

  host.append(canvas); root.dataset.live = ''; imgs.forEach((_, i) => upload(i));
  const touch = (e: PointerEvent) => { const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / W, y = (e.clientY - r.top) / H; if (calmFor > 1.6 && hand.force < 0.1) { hand.px = x; hand.py = y; } hand.x = x; hand.y = y; hand.inside = true; calmFor = 0; };
  stage.addEventListener('pointermove', touch, { signal, passive: true }); stage.addEventListener('pointerdown', touch, { signal, passive: true });
  for (const n of ['pointerleave', 'pointerup', 'pointercancel'] as const) stage.addEventListener(n, (e) => { if (n === 'pointerleave' || e.pointerType !== 'mouse') hand.inside = false; }, { signal });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  canvas.addEventListener('webglcontextlost', () => { dead = true; cancelAnimationFrame(frame); canvas.remove(); delete root.dataset.live; }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage);  document.fonts?.addEventListener('loadingdone', write, { signal }); // a typeface that arrives late

  return () => {
    dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); gl.getExtension('WEBGL_lose_context')?.loseContext(); canvas.remove();
    for (const k of ['live', 'begun', 'side']) delete root.dataset[k]; [...says, hint].forEach((e) => e?.removeAttribute('style'));
  };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function HiddenPhoto({
  surface = SURFACE, below = BELOW, words = WORDS, hiddenWords = HIDDEN, text = 'Stroke the water. Somebody lives down there.', hiddenText = 'Small snorkel trips with a marine biologist, from April to October. You float, she explains.',
  brand = { label: 'Saltglass', href: '#' }, links = LINKS, action = { label: 'See the trips', href: '#trips' }, hint = 'Scroll to dive',
  ink = '#06363a', hiddenInk = '#ffe6bd', reach = 1, closing = 2.6, dive = 1.2, className, style,
}: HiddenPhotoProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([words, hiddenWords, surface, below]);
  useEffect(() => {
    if (calm || !root.current || !stage.current || !host.current) return;
    return createWater(root.current, stage.current, host.current, { surface, below, ink, hiddenInk, reach: clamp(reach, 0.3, 3), closing, dive }) ?? undefined;
    // \`key\` stands for the photos and the words
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, ink, hiddenInk, reach, closing, dive, calm]);

  const picture = (p: WaterPhoto, first: boolean) => <img className="hp-photo" src={p.src} srcSet={p.srcSet} sizes="100vw" alt={p.alt} crossOrigin="anonymous" decoding="async" fetchPriority={first ? 'high' : 'auto'} style={{ objectPosition: p.focus && \`\${p.focus[0] * 100}% \${p.focus[1] * 100}%\`, transformOrigin: p.focus && \`\${p.focus[0] * 100}% \${p.focus[1] * 100}%\`, scale: p.zoom }} onError={again} />;
  const lines = (list: string[]) => list.map((w, i) => <span key={i}>{w}{i < list.length - 1 && ' '}</span>);
  return (
    <section ref={root} className={['hp', className].filter(Boolean).join(' ')} style={{ '--hp-ink': ink, '--hp-deep': hiddenInk, '--_dive': \`\${Math.max(0, dive) * 100 + 100}svh\`, ...style } as CSSProperties}>
      <div ref={stage} className="hp-stage">
        <div ref={host} className="hp-view" aria-hidden="true" />
        <header className="hp-top">
          {brand && <a className="hp-brand" href={brand.href}>{brand.label}</a>}
          {links.length > 0 && <nav aria-label="Main">{links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}</nav>}
        </header>
        <div className="hp-side hp-above">{picture(surface, true)}<h1 className="hp-words">{lines(words)}</h1>{text && <p className="hp-say">{text}</p>}</div>
        <div className="hp-side hp-below">{picture(below, false)}<h2 className="hp-words">{lines(hiddenWords)}</h2>{hiddenText && <p className="hp-say">{hiddenText}</p>}</div>
        {action && <a className="hp-go" href={action.href}>{action.label}</a>}
        {hint && dive > 0 && <span className="hp-hint" aria-hidden="true">{hint}</span>}
      </div>
    </section>
  );
}

export default HiddenPhoto;
`;export{e as default};