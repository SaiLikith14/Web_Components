var e=`'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './LastLight.css';

export interface FooterLinks { title: string; links: { label: string; href: string }[] }
export interface LastLightProps {
  /** The name on the horizon, 3 to 12 letters. */
  name?: string;
  title?: ReactNode;
  action?: { label: string; href: string } | null;
  groups?: FooterLinks[];
  small?: ReactNode;
  /** The words on the light switch. */
  lamp?: { off: string; on: string };
  /** A 3:2 photo with a light and open water. All measures are parts of the photo, 0 to 1. */
  photo?: { src: string; srcSet?: string; alt: string; lamp: [x: number, y: number]; horizon: number; /** left, top, right, bottom of the tower */ tower: [number, number, number, number] };
  className?: string;
  style?: CSSProperties;
}

const url = (w: number) => \`https://images.unsplash.com/photo-1659737419997-10be04c876c3?w=\${w}&q=82&auto=format&fit=crop\`;
const PHOTO: NonNullable<LastLightProps['photo']> = { src: url(2000), srcSet: [1200, 2000, 2800].map((w) => \`\${url(w)} \${w}w\`).join(', '), alt: 'A stone lighthouse on dark rocks at dusk, its lamp lit, with a bridge to the shore', lamp: [0.327, 0.254], horizon: 0.3265, tower: [0.292, 0.196, 0.396, 0.6] };
const GROUPS: FooterLinks[] = [
  { title: 'Stay', links: [{ label: 'The four rooms', href: '#' }, { label: 'Breakfast', href: '#' }, { label: 'Getting here', href: '#' }] },
  { title: 'Ask', links: [{ label: 'Write to us', href: '#' }, { label: 'Questions', href: '#' }, { label: 'Tide times', href: '#' }] },
];

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }\`;

const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto, uWord; uniform vec2 uSize, uLampAt, uAim; uniform vec4 uScene, uBox, uTower; uniform float uTime, uDpr, uHorizon, uNight, uLamp, uRise, uZoom, uHeat[24], uEdge[16]; out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float cloud(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s; }
vec3 photo(vec2 uv) { return texture(uPhoto, clamp(uv, .002, .998)).rgb; }

/** The name: it stands on the horizon and comes up out of the sea, letter after letter. */
float word(vec2 px, float blur) {
  vec2 q = (px - uBox.xy) / uBox.zw; if (q.x < 0. || q.x > 1.) return 0.;
  float left = 0.; for (int i = 0; i < 16; i++) if (q.x >= uEdge[i]) left = max(left, uEdge[i]); float up = clamp(uRise * 1.9 - left * .9, 0., 1.); up = 1. - pow(1. - up, 3.); q.y -= 1. - up; if (q.y < 0. || q.y > 1.) return 0.; return textureLod(uWord, q, blur).r;
}
float heat(float x) { float i = clamp((x - uBox.x) / uBox.z, 0., 1.) * 23.; int a = int(i), b = min(a + 1, 23); return mix(uHeat[a], uHeat[b], fract(i)); }

void main() {
  vec2 px = vec2(gl_FragCoord.x, uDpr * uSize.y - gl_FragCoord.y) / uDpr, lamp = uScene.xy + uLampAt * uScene.zw; px = lamp + (px - lamp) / uZoom;
  vec2 uv = (px - uScene.xy) / uScene.zw; float t = uTime, line = uScene.y + uHorizon * uScene.w, unit = uScene.w;
  vec3 raw = photo(uv); float cold = smoothstep(.02, .16, raw.b - raw.r);
  float inTower = step(uTower.x, uv.x) * step(uv.x, uTower.z) * step(uTower.y, uv.y) * step(uv.y, uTower.w) * smoothstep(.22, .08, raw.b - raw.r), above = smoothstep(.5, -.5, px.y - line), water = (1. - above) * cold * (1. - inTower);

  // Clouds drift and the sea moves; stone stands still
  float calm = smoothstep(.0, .05, max(max(uTower.x - uv.x, uv.x - uTower.z), uTower.y - uv.y)); vec2 flow = vec2(-.022, .001) * calm * smoothstep(uHorizon, uHorizon - .06, uv.y);
  float a = fract(t / 26.), b = fract(a + .5); vec3 c = raw; if (above > 0.) c = mix(raw, mix(photo(uv + flow * (a - .5)), photo(uv + flow * (b - .5)), abs(a - .5) * 2.), above);
  float deep = max(uv.y - uHorizon, 0.); vec2 wave = vec2(noise(vec2(uv.x * 46. + t * .3, deep * 260. / (1. + deep * 9.) - t * 1.1)) - .5, noise(vec2(uv.x * 30. - t * .2, deep * 200. / (1. + deep * 8.) + t * .9)) - .5);
  if (water > 0.) { vec3 moved = photo(uv + wave * vec2(.012, .008) * smoothstep(0., .08, deep)); c = mix(c, mix(c, moved, smoothstep(.02, .16, moved.b - moved.r)), water); }
  c = mix(c, vec3(.012, .115, .20), smoothstep(.06, -.05, uv.y)); c = mix(c, vec3(.004, .02, .03), smoothstep(.9, 1., uv.y));

  // Dusk to night
  float grey = dot(c, vec3(.25, .6, .15)); vec3 dark = mix(vec3(grey), c, .72) * vec3(.60, .60, .62) + vec3(.004, .008, .016); c = mix(c * 1.12, dark, uNight);
  vec2 cell = floor(px / 3.2); float star = step(.9965, hash(cell)) * smoothstep(1.5, .2, length(px - (cell + .5) * 3.2)) * (.45 + .55 * sin(t * (1. + hash(cell + 3.) * 2.) + hash(cell + 7.) * 40.)); c += vec3(.8, .9, 1.) * star * above * (1. - inTower) * uNight * mix(1., .32, uLamp) * smoothstep(line, line - unit * .2, px.y);

  // The beam
  vec2 d = px - lamp; float len = length(d), reach = length(uAim), power = uLamp * smoothstep(.0, .55, reach) * smoothstep(.1, .8, uNight); vec2 dir = uAim / max(reach, 1e-4);
  float along = dot(d, dir) / unit, across = abs(dot(d, vec2(-dir.y, dir.x))) / unit, spread = .008 + abs(along) * .092;
  float cone = exp(-pow(across / spread, 2.) * 1.6) * smoothstep(-.002, .02, along), back = exp(-pow(across / spread, 2.) * 1.6) * smoothstep(.002, -.02, along) * .2;
  float mist = .45 + 1.1 * cloud(vec2(px.x / unit * 3.4 - t * .07, px.y / unit * 5. + t * .025)); float air = (cone + back) * power * mist / (1. + abs(along) * 1.5);
  float hit = cone * power; vec3 warm = vec3(1., .86, .58);

  // The name and its reflection
  float letters = above * word(px, 0.) * (1. - inTower), hot = max(hit, heat(px.x) * uLamp); vec3 body = mix(mix(c, vec3(.62, .78, .9), .74), vec3(.42, .56, .68), uNight * .55); body = mix(body, vec3(1.2, 1.04, .78), clamp(hot * 1.25, 0., 1.)); body *= .93 + .07 * noise(px * .7);
  float foot = smoothstep(uBox.w * .3, 0., line - px.y); body = mix(body, c * 1.3 + .02, foot * .42 * (.6 + .6 * cloud(vec2(px.x / unit * 5. - t * .1, 2.)))); c = mix(c, body, letters);
  if (water > 0.) {
    float below = px.y - line; vec2 m = vec2(px.x + wave.x * below * 1.1 + (noise(vec2(t * .8, below * .35)) - .5) * below * .14, line - below * 1.25); float mirror = word(m, 1.5 + below * .02) * smoothstep(uBox.w * .95, 0., below) * (.55 + .8 * noise(vec2(px.x * .02, below * .5 - t * 1.6)));
    float glow = heat(m.x) * uLamp; c += mix(vec3(.16, .25, .32), warm * .78, clamp(max(glow, hit * .7), 0., 1.)) * mirror * water * .75;
    float glint = smoothstep(.62, .9, noise(vec2(uv.x * 210. + t * .6, deep * 900. / (1. + deep * 14.) - t * 2.2))); c += warm * glint * hit * water * smoothstep(.12, .26, raw.b - raw.r) * .55;
    float path = exp(-pow((px.x - lamp.x) / unit / (.012 + deep * .1), 2.)); c += vec3(1., .6, .25) * path * water * uLamp * uNight * (.08 + .3 * glint) * smoothstep(.4, .0, deep);
  }
  c += c * vec3(1.5, 1.25, .85) * hit * (1. - letters) * (1. - water) * (1. - above) * 2.4; // stone and grass in the light
  c += warm * air * .8 * (1. - inTower * .8);

  // The lamp itself, and the flash when it looks at you
  float near = len / unit, flash = (1. - smoothstep(.0, .5, reach)) * uNight; c *= 1. - (1. - uLamp) * .82 * smoothstep(.034, .008, near);
  c += uLamp * (vec3(1., .72, .36) * (exp(-near * 34.) * 1.1 + exp(-near * 9.) * .2) * (.5 + .5 * uNight) + warm * exp(-near * (6. - flash * 2.)) * flash * .55 + vec3(1., .95, .85) * exp(-near * near * 14000.));
  float rays = pow(abs(cos(atan(d.y, d.x) * 5. + .3)), 34.) * exp(-near * 24.); c += uLamp * warm * rays * .5;
  c *= 1. - .72 * smoothstep(.56, .98, px.y / uSize.y) * (1. - .35 * hit); c = c / (1. + max(max(c.r, max(c.g, c.b)) - .82, 0.) * .5);
  o = vec4(c + (hash(gl_FragCoord.xy + fract(t) * 61.) - .5) * .028, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
type Photo = NonNullable<LastLightProps['photo']>;

function createLight(root: HTMLElement, host: HTMLElement, photo: Pick<Photo, 'lamp' | 'horizon' | 'tower'>, isLit: () => boolean) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The light could not be drawn'); return null; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray());
  const places = new Map<string, WebGLUniformLocation | null>(), u = (name: string) => { if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name)); return places.get(name) ?? null; };
  const scene = root.querySelector<HTMLElement>('.ll-scene')!, img = scene.querySelector('img')!, name = root.querySelector<HTMLElement>('.ll-name')!, ink = document.createElement('canvas'), pen = ink.getContext('2d')!;
  const word = gl.createTexture(), edges = new Float32Array(16), heat = new Float32Array(24), aim = { x: 0.2, y: 0 }, pointer = { x: 0, y: 0, at: -1e4 }, box = { x: 0, y: 0, w: 1, h: 1 }, area = { x: 0, y: 0, w: 1, h: 1 };
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, at = 0, lamp = 0, ready = false, visible = true, dead = false;
  gl.uniform1i(u('uPhoto'), 0); gl.uniform1i(u('uWord'), 1); gl.uniform2f(u('uLampAt'), ...photo.lamp); gl.uniform4f(u('uTower'), ...photo.tower); gl.uniform1f(u('uHorizon'), photo.horizon);
  const smooth = (unit: number) => { gl.activeTexture(unit); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const n of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, n, gl.CLAMP_TO_EDGE); };
  const load = () => {
    if (ready || !img.complete || !img.naturalWidth) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { root.dispatchEvent(new Event('ll-fail')); return; }
    smooth(gl.TEXTURE0); ready = true;
  };
  /** The browser sets the name; here it is copied, with its feet on the horizon. */
  const write = () => {
    const css = getComputedStyle(name), size = parseFloat(css.fontSize), text = name.textContent ?? ''; ink.width = 16; pen.font = \`\${css.fontWeight} \${size}px \${css.fontFamily}\`; pen.letterSpacing = css.letterSpacing; const m = pen.measureText(text), tall = Math.max(8, m.actualBoundingBoxAscent + 2), wide = Math.max(8, m.width + 8);
    const r = name.getBoundingClientRect(), s = root.getBoundingClientRect(), k = Math.min(dpr, 2048 / wide); ink.width = Math.round(wide * k); ink.height = Math.round(tall * k); pen.scale(k, k); pen.font = \`\${css.fontWeight} \${size}px \${css.fontFamily}\`; pen.letterSpacing = css.letterSpacing; pen.fillStyle = '#fff'; pen.fillText(text, 4, tall);
    for (let i = 0; i < 16; i++) edges[i] = i < text.length ? (i ? 4 + pen.measureText(text.slice(0, i)).width : 0) / wide : 2;
    Object.assign(box, { x: r.left - s.left - 4, y: area.y + photo.horizon * area.h - tall, w: wide, h: tall }); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, word); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ink); smooth(gl.TEXTURE1);
  };
  const draw = () => {
    const late = clamp((at - 0.3) / 0.6);
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 2600); gl.uniform4f(u('uScene'), area.x, area.y, area.w, area.h); gl.uniform4f(u('uBox'), box.x, box.y, box.w, box.h);
    gl.uniform2f(u('uAim'), aim.x, aim.y); gl.uniform1f(u('uNight'), late * late * (3 - 2 * late)); gl.uniform1f(u('uLamp'), lamp); gl.uniform1f(u('uRise'), clamp((at - 0.5) / 0.46)); gl.uniform1f(u('uZoom'), 1.14 - 0.14 * (1 - Math.pow(1 - at, 2))); gl.uniform1fv(u('uHeat'), heat); gl.uniform1fv(u('uEdge'), edges); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const step = (dt: number) => {
    const r = root.getBoundingClientRect(), to = clamp((window.innerHeight - r.top) / Math.min(r.height, window.innerHeight * 1.05)); at += clamp((to - at) * (1 - Math.exp(-dt * 7)), -dt * 0.7, dt * 0.7);
    const lit = isLit() && at > 0.52, flicker = lit && lamp < 0.9 ? 0.55 + 0.45 * Math.sin(time * 47) * Math.sin(time * 31) : 1; lamp += ((lit ? flicker : 0) - lamp) * (1 - Math.exp(-dt * (lit ? 5 : 9)));
    // Left alone, the light turns as a real one does; a pointer takes hold of it
    const turn = time * 0.62, lx = area.x + photo.lamp[0] * area.w, ly = area.y + photo.lamp[1] * area.h, held = time - pointer.at < 3.5; let x = Math.cos(turn) * 0.9, y = Math.sin(turn) * 0.07 + 0.01, rate = 5;
    if (held) { x = (pointer.x - lx) / area.h; y = (pointer.y - ly) / area.h; const l = Math.hypot(x, y) || 1, s = Math.max(1, 0.7 / l); x *= s; y *= s; rate = 9; } else if (time - pointer.at < 6) rate = 1.6;
    const e = 1 - Math.exp(-dt * rate); aim.x += (x - aim.x) * e; aim.y += (y - aim.y) * e;
    // Letters stay warm for a moment after the light has gone by
    const l = Math.hypot(aim.x, aim.y) || 1, dx = aim.x / l, dy = aim.y / l, power = lamp * clamp(l / 0.55);
    for (let i = 0; i < 24; i++) { const px = (box.x + (i / 23) * box.w - lx) / area.h, py = (box.y + box.h * 0.5 - ly) / area.h, along = px * dx + py * dy, off = Math.abs(px * -dy + py * dx) / (0.03 + Math.abs(along) * 0.1), got = along > 0 ? Math.exp(-off * off * 1.4) * power : 0; heat[i] = Math.max(got, heat[i]! * Math.exp(-dt * 0.75)); }
  };
  const tick = (now: number) => { frame = 0; if (dead) return; const dt = Math.min(0.05, (now - before) / 1000 || 0.016); before = now; time += dt; if (ready) { step(dt); draw(); root.dataset.begun = ''; } run(); };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => {
    W = root.clientWidth; H = root.clientHeight; if (!W || !H) return; dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    Object.assign(area, { x: scene.offsetLeft, y: scene.offsetTop, w: scene.offsetWidth, h: scene.offsetHeight }); write(); if (ready) draw();
  };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('ll-fail')), { signal });
  root.dataset.live = ''; host.append(canvas); gl.clearColor(0.012, 0.115, 0.2, 1); gl.clear(gl.COLOR_BUFFER_BIT); measure(); load(); img.addEventListener('load', load, { signal });
  document.fonts.load(\`400 100px 'League Gothic'\`).then(() => { if (!dead) measure(); }, () => {}); document.fonts.ready.then(() => { if (!dead) measure(); });
  const sizes = new ResizeObserver(measure); sizes.observe(root); const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; before = performance.now(); run(); }); watch.observe(root);
  document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  const point = (e: PointerEvent) => { const r = root.getBoundingClientRect(); Object.assign(pointer, { x: e.clientX - r.left, y: e.clientY - r.top, at: time }); };
  root.addEventListener('pointermove', point, { signal }); root.addEventListener('pointerdown', point, { signal });
  // With the keyboard, the light goes to the link that has the focus
  root.addEventListener('focusin', (e) => { const el = e.target as HTMLElement; if (!el.matches(':focus-visible')) return; const r = root.getBoundingClientRect(), f = el.getBoundingClientRect(); Object.assign(pointer, { x: f.left + f.width / 2 - r.left, y: f.top + f.height / 2 - r.top, at: time }); }, { signal });
  run();
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); delete root.dataset.live; delete root.dataset.begun; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function LastLight({
  name = 'FARLIGHT', title = 'Sleep where the land stops.', action = { label: 'Book a night', href: '#' }, groups = GROUPS,
  small = 'Farlight is a sample hotel.', lamp = { off: 'Put the light out', on: 'Light the lamp' }, photo = PHOTO, className, style,
}: LastLightProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), lit = useRef(true), [on, setOn] = useState(true), id = useId();
  const key = JSON.stringify([photo.lamp, photo.horizon, photo.tower, name]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current, [at, horizon, tower] = JSON.parse(key) as [Photo['lamp'], number, Photo['tower'], string]; let end: (() => void) | null = null;
    const begin = () => { end?.(); end = !calm.matches && root.current && host.current ? createLight(root.current, host.current, { lamp: at, horizon, tower }, () => lit.current) : null; }, fail = () => { end?.(); end = null; };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('ll-fail', fail);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('ll-fail', fail); end?.(); };
  }, [key, photo.src]);

  return (
    <footer ref={root} className={\`ll\${className ? \` \${className}\` : ''}\`} style={{ '--ll-letters': clamp(name.length, 3, 14), '--ll-horizon': photo.horizon, '--ll-lamp': photo.lamp[0], '--ll-edge': photo.tower[2], ...style } as CSSProperties} aria-labelledby={\`\${id}n\`}>
      <div className="ll-scene"><img src={photo.src} srcSet={photo.srcSet} sizes="(max-aspect-ratio: 1/1) 160vh, 100vw" alt={photo.alt} crossOrigin="anonymous" onError={again} /></div>
      <div ref={host} className="ll-canvas" aria-hidden="true" />
      <p id={\`\${id}n\`} className="ll-name">{name}</p>
      <div className="ll-ground">
        <div className="ll-call"><h2>{title}</h2>{action && <a href={action.href}>{action.label}</a>}</div>
        <div className="ll-links">{groups.map((g) => <nav key={g.title} aria-label={g.title}><h3>{g.title}</h3><ul>{g.links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul></nav>)}</div>
        <div className="ll-base"><p>{small}</p><button type="button" onClick={() => { lit.current = !on; setOn(!on); }}>{on ? lamp.off : lamp.on}</button></div>
      </div>
    </footer>
  );
}

export default LastLight;
`;export{e as default};