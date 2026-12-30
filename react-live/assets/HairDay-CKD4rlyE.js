var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './HairDay.css';

/* ---------------------------------- Props --------------------------------- */

type Spot = [x: number, y: number, width: number, height: number];

export interface HairPhoto {
  /** An animal with long hair on a light grey or white sky, or with a transparent background. */
  src: string;
  srcSet?: string;
  alt: string;
  /** Top of the head and the lowest line that may be shown, each from 0 to 1 of the photo's height. */
  span: [top: number, bottom: number];
  /** The hair to comb: middle and half size, each from 0 to 1 of the photo. */
  hair: Spot;
  /** Eyes below the hair, which show when it is combed away: middle, and half width. */
  eyes?: [x: number, y: number, width: number][];
  /** Pale parts that belong to the animal, such as the nose: middle and half size. */
  solid?: Spot[];
}

export interface HairDayProps {
  title?: ReactNode;
  text?: ReactNode;
  action?: { label: string; href: string };
  photo?: HairPhoto;
  /** Colours of the wall and the type. */
  colors?: [wall: string, type: string];
  className?: string;
  style?: CSSProperties;
}

const url = (w: number) => \`https://images.unsplash.com/photo-1763998861358-fb9380aeab22?w=\${w}&q=84&auto=format\`;
const COW: HairPhoto = {
  src: url(1600), srcSet: [1000, 1600, 2200].map((w) => \`\${url(w)} \${w}w\`).join(', '), alt: 'A highland cow with a long orange fringe over its eyes',
  span: [0.35, 0.8], hair: [0.475, 0.455, 0.2, 0.105], eyes: [[0.335, 0.54, 0.034], [0.57, 0.54, 0.031]], solid: [[0.405, 0.655, 0.1, 0.048], [0.264, 0.465, 0.018, 0.034]],
};

/* --------------------------------- Shaders -------------------------------- */

/* p is a place on the photo, where the photo is 1 wide. */
const COMMON = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto, uField; uniform vec4 uPlace, uHair, uBox; uniform vec2 uSize; uniform float uTall, uTime, uClear;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
vec2 field(vec2 p) { return texture(uField, (p - uBox.xy) / uBox.zw).xy; }
\`;
const MATTE = \`uniform vec4 uSolid[4];
vec4 cut(vec2 p, float lod) { // takes the light sky away and leaves every hair
  vec4 t = lod < 0. ? texture(uPhoto, vec2(p.x, p.y / uTall)) : textureLod(uPhoto, vec2(p.x, p.y / uTall), lod); vec3 c = t.rgb; if (uClear > .5) return vec4(c, t.a);
  float a = max(smoothstep(.07, .24, c.r - c.b), smoothstep(.62, .3, c.g)); for (int i = 0; i < 4; i++) if (uSolid[i].z > 0.) a = max(a, smoothstep(1.15, .8, length((p - uSolid[i].xy) / uSolid[i].zw)));
  vec3 near = textureLod(uPhoto, vec2(mix(p.x, uHair.x, .45), mix(p.y, uHair.y + .1, .45) / uTall), 5.).rgb; return vec4(mix(near, clamp((c - (1. - a) * vec3(.885, .9, .92)) / max(a, .08), 0., 1.), smoothstep(.35, .85, a)), a);
}
\`;
const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`\${COMMON}\${MATTE}uniform vec3 uEyes[2]; uniform vec2 uHand; uniform float uDpr, uBlink; out vec4 o;
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, p = (px - uPlace.xy) / uPlace.z; if (p.x < 0. || p.x > 1. || p.y < 0. || p.y > uTall) { o = vec4(0); return; }
  vec2 d = field(p), fur = d / (1. + 1.4 * length(d)) * .05 * (.35 + 1.3 * noise(vec2(p.x * 160. + d.x * 30., p.y * 30.))); float in_ = smoothstep(1.12, .75, length((p - uHair.xy) / uHair.zw)); // short fur gives way too
  float ear = smoothstep(.17, .02, distance(p, uHair.xy + vec2(uHair.z * 1.36, .05))) - smoothstep(.15, .02, distance(p, uHair.xy + vec2(-uHair.z * 1.36, .03))), twitch = pow(max(0., sin(uTime * .9)), 24.) * sin(uTime * 26.); vec2 q = p - fur * (1. - in_); q.y += ear * twitch * .014; q.x += .0016 * sin(uTime * .8 + p.y * 9.) * smoothstep(uHair.y, uHair.y + .5, p.y);
  vec4 c = cut(q, -1.); vec2 deep = p + vec2(0., .13 + .05 * noise(p * vec2(90., 14.))); vec3 under = cut(vec2(mix(p.x, uHair.x + .05, .35), min(deep.y, uHair.y + uHair.w * 1.32)), 1.5).rgb * (.62 + .3 * noise(vec2(p.x * 210., p.y * 24.))) * vec3(.82, .7, .62);
  for (int i = 0; i < 2; i++) if (uEyes[i].z > 0.) { // glossy eyes, waiting below the hair
    vec2 e = (p - uEyes[i].xy) / uEyes[i].z; e.y *= 1.12 + 3. * uBlink; float r = length(e); vec2 look = e - uHand * vec2(.5, .35); vec3 ball = mix(vec3(.13, .055, .02), vec3(.012, .008, .008), smoothstep(.62, .5, length(look))) + vec3(.9, .95, 1.) * smoothstep(.2, .1, length(e - vec2(-.3, -.36))) + vec3(.35, .4, .5) * smoothstep(.16, .02, length((e - vec2(.28, .38)) * vec2(1., 1.6))) * .5;
    under = mix(under * mix(.35, 1., smoothstep(1., 1.7, r)), ball, smoothstep(1.04, .94, r));
  }
  float open = in_ * smoothstep(.2, .7, length(d)); for (int i = 0; i < 2; i++) if (uEyes[i].z > 0.) open = max(open, smoothstep(1.35, .95, length((p - uEyes[i].xy) / uEyes[i].z)) * smoothstep(.16, .36, length(d))); c.rgb = mix(c.rgb, under, open); c.rgb *= mix(1., .93 + .14 * noise(vec2(p.x * 120., p.y * 18.)), smoothstep(.05, .5, length(d)) * (1. - in_)); o = vec4(c.rgb * c.a, c.a);
}\`;
const HAIRS = 8200;
const STEPS = 12;
const HAIR_VERTEX = \`\${COMMON}\${MATTE}out vec4 vColor;
void main() {
  float i = float(gl_InstanceID), a = hash(vec2(i, 3.1)), b = hash(vec2(i, 7.7)), z = hash(vec2(i, 5.3)), k = float(gl_VertexID / 2) / float(\${STEPS}), side = float(gl_VertexID % 2) * 2. - 1.; int last = gl_VertexID / 2;
  float row = 1. - (i + a) / float(\${HAIRS}), y = mix(-1., .28, pow(row, .8)) + (hash(vec2(i, 17.)) - .5) * .22 * row, x = (b * 2. - 1.) * sqrt(max(0., 1. - y * y * .96)); vec2 p = uHair.xy + vec2(x, y) * uHair.zw * vec2(.98, .97), rest = p, crown = uHair.xy + vec2(-.012, -uHair.w * 1.25), dir = normalize((p - crown) * vec2(1.25, 1.) + vec2(0., .03)); // hair falls from the crown
  float len = mix(.085, .2, z) * mix(1., .8, smoothstep(-.3, .28, y)), ds = len / float(\${STEPS}); vec2 d = field(p), way = dir, rway = dir; d += vec2(.10 * sin(uTime * 1.1 + p.x * 14. + a) + .05 * sin(uTime * 2.3 + a * 6.), 0.) * .55; float stiff = .5 + .95 * a; d += (vec2(hash(vec2(i, 11.)), hash(vec2(i, 13.))) - .5) * length(d) * .8;
  for (int s = 0; s < last; s++) { float t = float(s + 1) / float(\${STEPS}); rway = normalize(mix(dir, vec2(dir.x * .18, 1.), t * .75)); vec2 f = field(p); way = normalize(rway + (d * 1.45 + f * .15) * stiff * smoothstep(0., .5, t) * 1.7); rest += rway * ds; p += way * ds; }
  float bent = length(p - rest) / len; vec4 c = cut(rest, 0.); c.rgb *= mix(1., .62 + .55 * a + .22 * abs(way.x), smoothstep(.0, .4, bent)); float w = .0021 * mix(1., 1.5, z) * (1. - k * k * .8); p += vec2(-way.y, way.x) * side * w * .5;
  float on = c.a * smoothstep(.0, .16, k) * smoothstep(1., .8, k); vColor = vec4(c.rgb * on, on); vec2 q = (uPlace.xy + p * uPlace.z) / uSize * 2. - 1.; gl_Position = vec4(q.x, -q.y, 0., 1.);
}\`;
const HAIR_FRAGMENT = \`#version 300 es
precision mediump float; in vec4 vColor; out vec4 o; void main() { o = vColor; }\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const GX = 56, GY = 64;

function createHair(root: HTMLElement, host: HTMLElement, comb: HTMLElement, photo: HairPhoto, calm: boolean) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const build = (v: string, f: string) => { const p = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); if (gl.getProgramParameter(p, gl.LINK_STATUS)) return p; console.error(gl.getProgramInfoLog(p) || 'The hair could not be drawn'); return null; };
  const body = build(VERTEX, FRAGMENT), hair = build(HAIR_VERTEX, HAIR_FRAGMENT); if (!body || !hair) return () => {};
  gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); gl.clearColor(0, 0, 0, 0); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const places = [body, hair].map(() => new Map<string, WebGLUniformLocation | null>()), img = host.querySelector('img')!, stop = new AbortController(), { signal } = stop, bend = new Float32Array(GX * GY * 2), speed = new Float32Array(GX * GY * 2), combed = new Float32Array(GX * GY * 2), tex = gl.createTexture(), field = gl.createTexture();
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, ready = false, clear = 0, tall = 1.5, visible = false, dead = false, dry = false, y0 = scrollY, blink = 0, idle = 0, place = { x: 0, y: 0, w: 1 };
  const hand = { x: -1e4, y: 0, px: -1e4, py: 0, on: false, turn: 0, lx: 0, ly: 0 };

  const upload = () => {
    if (!img.complete || !img.naturalWidth || img.dataset.failed) return;
    try {
      const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; probe.canvas.width = probe.canvas.height = 2; probe.drawImage(img, 0, 0, 40, 40, 0, 0, 2, 2); clear = probe.getImageData(0, 0, 1, 1).data[3]! < 20 ? 1 : 0;
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      tall = img.naturalHeight / img.naturalWidth; ready = true; size(); root.dataset.begun = '';
    } catch { img.dataset.failed = ''; }
  };
  const size = () => {
    W = Math.max(1, root.clientWidth); H = Math.max(1, root.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height);
    const [top, bottom] = photo.span, narrow = W / H < 0.85, w = narrow ? Math.min(W * 1.85, H * 0.98) : Math.min((H * 0.66) / (0.385 * tall), W * 0.95), at = Math.max(H * (narrow ? 0.4 : 0.335), H - (bottom - top) * tall * w); place = { x: W / 2 - (photo.hair[0] + 0.02) * w, y: at - top * tall * w, w }; run();
  };
  const box = () => [0, photo.span[0] * tall - 0.12, 1, (photo.span[1] - photo.span[0]) * tall + 0.16] as const;

  /** Moves the hair in a round spot: with a push, or away from its middle. */
  const push = (x: number, y: number, radius: number, vx: number, vy: number, away = 0) => {
    const b = box(), cx = ((x - b[0]) / b[2]) * GX, cy = ((y - b[1]) / b[3]) * GY, rx = (radius / b[2]) * GX, ry = (radius / b[3]) * GY;
    for (let j = Math.max(0, Math.floor(cy - ry)); j < Math.min(GY, cy + ry); j++) for (let i = Math.max(0, Math.floor(cx - rx)); i < Math.min(GX, cx + rx); i++) { const dx = (i + 0.5 - cx) / rx, dy = (j + 0.5 - cy) / ry, r = Math.hypot(dx, dy); if (r >= 1) continue; const k = (1 - r * r) ** 2, n = (j * GX + i) * 2; speed[n] = speed[n]! + (vx + (dx / (r + 0.4)) * away) * k; speed[n + 1] = speed[n + 1]! + (vy + (dy / (r + 0.4)) * away) * k; }
  };
  const settle = (dt: number) => {
    for (let j = 1; j < GY - 1; j++) for (let i = 1; i < GX - 1; i++) { const n = (j * GX + i) * 2; for (let c = n; c < n + 2; c++) speed[c] = speed[c]! * 0.88 + (speed[c - 2]! + speed[c + 2]! + speed[c - GX * 2]! + speed[c + GX * 2]!) * 0.03; } // locks pull each other along
    for (let n = 0; n < bend.length; n++) { combed[n] = combed[n]! + (bend[n]! - combed[n]!) * dt * 1.5 - combed[n]! * dt * 0.28; speed[n] = speed[n]! + ((combed[n]! - bend[n]!) * 46 - bend[n]! * 9 - speed[n]! * 6.5) * dt; bend[n] = clamp(bend[n]! + speed[n]! * dt, -2.2, 2.2); }
  };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.032); before = now; frame = 0; if (!ready) upload(); if (!ready) { run(); return; } if (!calm) time += dt;
    const toX = (x: number) => (x - place.x) / place.w, toY = (y: number) => (y - place.y) / place.w;
    if (!calm) {
      const sy = scrollY - y0; y0 = scrollY; if (sy) push(photo.hair[0], photo.hair[1] * tall, 0.5, 0, clamp(sy * 0.02, -0.7, 0.7));
      if (hand.on) { const vx = hand.x - hand.px, vy = hand.y - hand.py, far = Math.hypot(vx, vy); idle = far > 0.5 ? 0 : idle + dt; if (far > 0.5) { const n = Math.min(12, Math.ceil(far / 14)); for (let s = 1; s <= n; s++) push(toX(hand.px + (vx * s) / n), toY(hand.py + (vy * s) / n), 0.11, (clamp(vx / place.w, -0.12, 0.12) * 150) / n, (clamp(vy / place.w, -0.12, 0.12) * 150) / n); } if (dry) push(toX(hand.x), toY(hand.y), 0.26, Math.sin(time * 31) * 0.3, -0.35, 1.7); hand.turn += (clamp(vx * 0.9, -38, 38) - hand.turn) * (1 - Math.exp(-dt * 9)); hand.px = hand.x; hand.py = hand.y; } else idle += dt;
      if (idle > 1.2 || !hand.on) { const w = (time * 0.42) % 2.6, x = photo.hair[0] + (w - 0.5) * photo.hair[2] * 2.6; if (w < 1) push(x, (photo.hair[1] + 0.03) * tall, 0.12, 0.62, -0.18); } // a breeze, as long as nobody combs
      comb.style.transform = \`translate3d(\${hand.x.toFixed(1)}px, \${hand.y.toFixed(1)}px, 0) rotate(\${(hand.turn - 14).toFixed(1)}deg)\`; const s = dt * 0.5; settle(s); settle(s); const f = time % 4.7; blink = f < 0.16 ? Math.sin((f / 0.16) * Math.PI) : 0; const lx = hand.on ? clamp((hand.x - W / 2) / W, -0.5, 0.5) : 0.2 * Math.sin(time * 0.6), ly = hand.on ? clamp((hand.y - H * 0.55) / H, -0.5, 0.5) : 0; hand.lx += (lx - hand.lx) * dt * 6; hand.ly += (ly - hand.ly) * dt * 6;
    }
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, field); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, GX, GY, 0, gl.RG, gl.FLOAT, bend); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.clear(gl.COLOR_BUFFER_BIT); const h = photo.hair, solid = new Float32Array(16), eyes = new Float32Array(6); (photo.solid ?? []).slice(0, 4).forEach((s, i) => solid.set([s[0], s[1] * tall, s[2], s[3] * tall], i * 4)); (photo.eyes ?? []).slice(0, 2).forEach((e, i) => eyes.set([e[0], e[1] * tall, e[2]], i * 3));
    [body, hair].forEach((prog, w) => {
      gl.useProgram(prog); const u = (s: string) => { const m = places[w]!; if (!m.has(s)) m.set(s, gl.getUniformLocation(prog, s)); return m.get(s) ?? null; };
      gl.uniform1i(u('uPhoto'), 0); gl.uniform1i(u('uField'), 1); gl.uniform4f(u('uPlace'), place.x, place.y, place.w, 0); gl.uniform4f(u('uHair'), h[0], h[1] * tall, h[2], h[3] * tall); gl.uniform4f(u('uBox'), ...box()); gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uTall'), tall); gl.uniform1f(u('uTime'), time); gl.uniform1f(u('uClear'), clear); gl.uniform4fv(u('uSolid[0]'), solid);
      if (w === 0) { gl.uniform3fv(u('uEyes[0]'), eyes); gl.uniform2f(u('uHand'), hand.lx, hand.ly); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uBlink'), blink); gl.drawArrays(gl.TRIANGLES, 0, 3); } else { gl.enable(gl.BLEND); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (STEPS + 1) * 2, HAIRS); gl.disable(gl.BLEND); }
    }); if (!calm) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }

  root.dataset.live = '';
  const at = (e: PointerEvent) => { const r = root.getBoundingClientRect(); hand.x = e.clientX - r.left; hand.y = e.clientY - r.top; if (!hand.on) { hand.px = hand.x; hand.py = hand.y; hand.on = true; } root.dataset.comb = e.pointerType === 'mouse' && !(e.target as Element).closest('a') ? 'on' : 'off'; };
  if (!calm) {
    root.addEventListener('pointermove', at, { signal, passive: true }); root.addEventListener('pointerdown', (e) => { at(e); dry = true; root.dataset.dry = ''; }, { signal, passive: true });
    for (const n of ['pointerup', 'pointercancel'] as const) addEventListener(n, (e) => { dry = false; delete root.dataset.dry; if (e.pointerType !== 'mouse') hand.on = false; }, { signal }); root.addEventListener('pointerleave', () => { hand.on = false; root.dataset.comb = 'off'; }, { signal });
  }
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); img.addEventListener('load', run, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const watch = new ResizeObserver(size); watch.observe(root); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); for (const k of ['live', 'begun', 'comb', 'dry']) delete root.dataset[k]; };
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

const COLORS: [string, string] = ['#c9b7ff', '#3b1108'];

export function HairDay({ title = 'Bad hair day?', text = 'Walk in shaggy. Walk out a little less shaggy.', action = { label: 'Book a haircut', href: '#book' }, photo = COW, colors = COLORS, className, style }: HairDayProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), comb = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify(photo);
  useEffect(() => {
    if (!root.current || !host.current || !comb.current) return;
    return createHair(root.current, host.current, comb.current, photo, calm);
    // \`key\` stands for the photo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, calm]);

  return (
    <section ref={root} className={['hd', className].filter(Boolean).join(' ')} style={{ '--_wall': colors[0], '--_type': colors[1], ...style } as CSSProperties}>
      <h1>{title}</h1>
      <div ref={host} className="hd-view"><img src={photo.src} srcSet={photo.srcSet} sizes="(min-width: 720px) 70vw, 160vw" alt={photo.alt} crossOrigin="anonymous" decoding="async" fetchPriority="high" draggable={false} onError={again} /></div>
      {text && <p>{text}</p>}
      {action && <a href={action.href}>{action.label}</a>}
      <div ref={comb} className="hd-comb" aria-hidden="true"><svg viewBox="0 0 60 190"><path d="M8 8a8 8 0 0 1 16 0v174a8 8 0 0 1-16 0Z" />{Array.from({ length: 21 }, (_, i) => <path key={i} d={\`M20 \${15 + i * 8}h\${i === 0 || i === 20 ? 32 : 35}\`} />)}</svg></div>
    </section>
  );
}

export default HairDay;
`;export{e as default};