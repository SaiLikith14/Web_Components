var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './TwoSides.css';

/* ---------------------------------- Props --------------------------------- */

export interface Side {
  /** One short word, up to about 6 letters. */
  word: string;
  text?: ReactNode;
  /** Shown when this side is open. Three lines at most. */
  items?: { name: string; detail?: string }[];
  action: { label: string; href: string };
  src: string;
  srcSet?: string;
  alt: string;
  /** The subject of the photo, from 0 to 1. It stays in the middle of its side. */
  focus?: [x: number, y: number];
  /** Enlarges the photo. 1 just covers the section. */
  zoom?: number;
  /** Colour of the type on this side. */
  ink?: string;
}

export interface TwoSidesProps {
  /** Heading of the section. It stands above both sides. */
  title?: string;
  /** The burning side: left on wide screens, below on tall ones. A dark photo works best. */
  fire?: Side;
  /** The frozen side. A bright photo works best. */
  ice?: Side;
  /** How far a side opens, from 0.5 to 0.8 of the width. */
  open?: number;
  /** Height of the flames. 1 is normal. */
  heat?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => ({ src: \`https://images.unsplash.com/photo-\${id}?w=1920&q=78&auto=format&fit=max\`, srcSet: [900, 1600, 2400].map((w) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=78&auto=format&fit=max \${w}w\`).join(', ') });
const FIRE: Side = {
  word: 'Fire', text: 'Oak, smoke and patience. Everything here has met the flame.', ink: '#ffe9cf', ...photo('1558030089-02acba3c214e'), alt: 'A thick rib steak turned over open flames', focus: [0.56, 0.5], zoom: 1.05,
  items: [{ name: 'Tomahawk, burnt butter', detail: 'for two' }, { name: 'Leeks in the embers', detail: 'v' }, { name: 'Smoked cherry pie', detail: 'v' }], action: { label: 'See the fire menu', href: '#fire' },
};
const ICE: Side = {
  word: 'Ice', text: 'Opened to order and served cold. The stove never touches it.', ink: '#0b2536', ...photo('1627898292764-6733087b55ac'), alt: 'Open oysters on crushed ice with lemon', focus: [0.45, 0.42], zoom: 1,
  items: [{ name: 'Oysters, green apple', detail: 'six' }, { name: 'Scallop, frozen horseradish' }, { name: 'Lemon ice, salt', detail: 'v' }], action: { label: 'See the ice menu', href: '#ice' },
};

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float; uniform sampler2D uFire, uIce; uniform vec4 uMapFire, uMapIce, uTouch; uniform vec2 uSize; uniform float uDpr, uTime, uSplit, uTall, uHeat, uCold, uWarm; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7; a *= .5; } return s; }
float ferns(vec2 p) { float s = 0., a = .55; for (int i = 0; i < 5; i++) { float n = 1. - abs(noise(p) * 2. - 1.); s += a * n * n * n; p = mat2(.8, .6, -.6, .8) * p * 1.95 + s * .35; a *= .56; } return s; } // frost flowers
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; float unit = min(uSize.y, uSize.x * 1.3); vec2 q = vec2(px.x, uSize.y - px.y) / unit, t = px / uSize;
  float along = mix(q.y, q.x, uTall), d = mix(px.x - uSplit * uSize.x, (1. - uSplit) * uSize.y - px.y, uTall) / unit; // above 0: the ice side
  vec2 m = (px - uTouch.xy) / unit; d -= uTouch.z * exp(-pow(mix(m.y, m.x, uTall), 2.) * 14.) * .1;
  float slow = fbm(vec2(along * 2.4, uTime * .12)) - .5, edge = d - slow * .16 - (noise(vec2(along * 11., uTime * .35)) - .5) * .035;
  // Fire
  vec2 shake = (vec2(noise(q * vec2(9., 7.) - vec2(0., uTime * 1.7)), noise(q * vec2(8., 6.) + vec2(4., -uTime * 1.4))) - .5) * .011 * (1. + 2.5 * exp(-abs(d) * 7.));
  vec2 a = uMapFire.xy + (t - .5 + shake) * uMapFire.zw; vec3 fire = texture(uFire, a).rgb; float hot = smoothstep(.12, .5, fire.r - fire.b), flick = .55 * noise(vec2(uTime * 2.6, 2.)) + .45 * noise(vec2(uTime * 6.7, 7.));
  fire *= .86 + .3 * uWarm; fire += fire * hot * (flick - .35) * .8; fire += vec3(1., .34, .07) * exp(-max(-edge, 0.) * 6.) * (.3 + .3 * flick); fire *= 1. - .5 * smoothstep(.5, 0., t.y) * (1. - uTall) - .74 * smoothstep(.5, .86, t.y) * smoothstep(1.02, .3, t.x * (1. - uTall));
  // Frost creeps over it when the cold side is chosen
  float grow = ferns(q * 5.5 + 2.), reach = .02 + .3 * uCold, frost = smoothstep(.0, .25, grow * 1.25 - .3 - (-edge) / reach * .8) * step(edge, .02); fire = mix(fire, fire * .35 + vec3(.72, .87, .97) * (.35 + grow * .8), clamp(frost, 0., .88));
  // Ice
  float wet = exp(-max(edge, 0.) * 13.); vec2 melt = (vec2(noise(q * 13. + vec2(0., uTime * .5)), noise(q * 13. + vec2(7., uTime * .6))) - .5) * wet * .05;
  vec2 b = uMapIce.xy + (t - .5 + melt) * uMapIce.zw; vec3 ice = texture(uIce, b).rgb; float white = smoothstep(.55, .9, dot(ice, vec3(.33))); ice = mix(ice, ice * vec3(.86, .97, 1.08), .7);
  ice += white * pow(noise(b * 520.) * noise(b * 260. + uTime * .9), 5.) * 6.; ice = mix(ice, vec3(.9, .96, 1.), smoothstep(.45, .95, fbm(q * vec2(1.7, 3.2) + vec2(uTime * .09, -uTime * .03))) * (.34 + .2 * uCold)); // glitter and cold breath
  float calm = mix(max(smoothstep(.42, .8, t.y), smoothstep(.4, .02, t.y) * .75), smoothstep(.95, .5, t.y / max(1. - uSplit, .05)), uTall); ice = mix(ice, vec3(.9, .955, .985), clamp(calm, 0., 1.) * .8);
  ice = mix(ice, ice * vec3(1., .66, .38), wet * .75); ice += vec3(1.) * smoothstep(.55, .9, noise(q * vec2(34., 26.) + vec2(0., uTime * .5))) * wet * .35;
  float side = smoothstep(-.0025, .0025, edge); vec3 c = mix(fire, ice, side);
  c = mix(c, vec3(.12, .03, .01), exp(-pow(edge / .013, 2.)) * .85); c += vec3(1., .45, .08) * exp(-pow((edge - .006) / .006, 2.)) * (.7 + .6 * noise(vec2(along * 40., uTime * 3.))); // the edge burns
  // Flames rise from the edge
  vec2 f = vec2(q.x * 7.5 + (fbm(q * 3.4 + vec2(0., -uTime * 1.1)) - .5) * 2.4, q.y * 2.9 - uTime * 2.1); float body = fbm(f) + .32 * fbm(f * 2.6 + vec2(3., -uTime * 1.4)), high = mix(.13, .145, uTall) * uHeat * (.75 + .55 * uWarm);
  float flame = body * 1.75 - .68 - abs(edge - high * .22) / high * mix(.52, .42, uTall) * (edge > 0. ? 1. : 1.5);
  vec3 burn = mix(vec3(.62, .06, .01), vec3(1., .36, .03), smoothstep(0., .16, flame)); burn = mix(burn, vec3(1., .76, .2), smoothstep(.1, .3, flame)); burn = mix(burn, vec3(1., .97, .8), smoothstep(.27, .5, flame)); c = mix(c, burn, smoothstep(0., .13, flame) * .95); c += vec3(.8, .22, .03) * smoothstep(-.35, .1, flame) * .2 * (1. - side * .6);
  // Sparks
  for (int i = 0; i < 3; i++) { float k = float(i), z = 13. + k * 8.; vec2 s = q * z + vec2(sin(uTime * .8 + q.y * 5. + k) * .7, -uTime * (2.6 + k)), n = floor(s), g = fract(s) - .5; float h = hash(n + k * 7.); g -= (vec2(hash(n + 2.), hash(n + 6.)) - .5) * .6; c += vec3(1., .55, .16) * exp(-dot(g, g) * mix(900., 420., h)) * step(.86, h) * smoothstep(.12, -.05, edge) * (.6 + .4 * sin(uTime * 9. + h * 60.)) * (.7 + uWarm) * 1.5; }
  // Steam where they meet
  float puff = fbm(q * vec2(3.2, 2.2) + vec2(uTime * .1, -uTime * .5)); c = mix(c, vec3(.94, .95, .97), smoothstep(.45, .85, puff) * exp(-pow((edge - .13) / .13, 2.)) * .5);
  o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .025, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function createSides(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { sides: [Side, Side]; open: number; heat: number }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  const stop = new AbortController(), { signal } = stop, panels = Array.from(stage.querySelectorAll<HTMLElement>('.ts-side')), imgs = panels.map((e) => e.querySelector('img')!);
  let program: WebGLProgram | null = null; const places = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!places.has(n)) places.set(n, gl!.getUniformLocation(program!, n)); return places.get(n) ?? null; }, photos: (WebGLTexture | null)[] = [null, null];
  if (gl) {
    program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
    gl.linkProgram(program);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); gl.uniform1i(u('uIce'), 1); host.append(canvas); } else { console.error(gl.getProgramInfoLog(program) || 'The sides could not be drawn'); program = null; }
  }
  let W = 1, H = 1, dpr = 1, tall = false, frame = 0, before = 0, time = 0, born = -1, split = 0, speed = 0, visible = false, dead = false, chosen = -1, quiet = 0;
  const touch = { x: 0, y: 0, tx: 0, ty: 0, z: 0 }, lean = [0, 0];
  const upload = (i: number) => {
    const img = imgs[i]!; if (!gl || !program || photos[i] || !img.complete || !img.naturalWidth) return; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { gl.deleteTexture(t); return; } // a photo from a server without CORS
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.MIRRORED_REPEAT); photos[i] = t;
  };
  imgs.forEach((img, i) => img.addEventListener('load', () => { upload(i); run(); }, { signal }));

  /** The subject stays in the middle of its side while the side grows and shrinks. */
  const map = (i: number) => {
    const s = options.sides[i as 0 | 1], img = imgs[i]!, iw = img.naturalWidth, ih = img.naturalHeight, near = 1.04 + 0.05 * lean[i]! + 0.012 * Math.sin(time * 0.3 + i * 2), k = (tall ? Math.max(W / iw, (H * 0.74) / ih) : Math.max((W * 0.78) / iw, H / ih)) * (s.zoom ?? 1) * near, w = W / (iw * k), h = H / (ih * k), f = s.focus ?? [0.5, 0.5];
    const mid = tall ? (i ? (1 - split) / 2 : 1 - split / 2) : i ? (1 + split) / 2 : split / 2, sway = [touch.x / W - 0.5, touch.y / H - 0.5] as const;
    return [f[0] + ((tall ? 0 : 0.5 - mid) + sway[0] * 0.02) * w, f[1] + ((tall ? 0.5 - mid : 0) + sway[1] * 0.02) * h, w, h] as const;
  };

  const paint = () => {
    if (gl && program && photos[0] && photos[1]) {
      gl.viewport(0, 0, canvas.width, canvas.height); photos.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); });
      gl.uniform4f(u('uMapFire'), ...map(0)); gl.uniform4f(u('uMapIce'), ...map(1)); gl.uniform4f(u('uTouch'), touch.x, touch.y, touch.z * (chosen === 0 ? 1 : -1), 0); gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 600); gl.uniform1f(u('uSplit'), split); gl.uniform1f(u('uTall'), tall ? 1 : 0); gl.uniform1f(u('uHeat'), options.heat * (1 + Math.min(1.2, Math.abs(speed) * 1.6))); gl.uniform1f(u('uCold'), lean[1]!); gl.uniform1f(u('uWarm'), lean[0]!);
      gl.drawArrays(gl.TRIANGLES, 0, 3); root.dataset.drawn = '';
    }
    panels.forEach((e, i) => {
      const part = i ? 1 - split : split; e.style.setProperty('--_part', \`\${(part * 100).toFixed(3)}%\`); e.style.setProperty('--_open', lean[i]!.toFixed(4)); e.style.setProperty('--_size', clamp(0.56 + (part - 0.3) * 1.1, 0.5, 1).toFixed(4)); e.style.setProperty('--_half', clamp((part - 0.36) / 0.1).toFixed(3)); e.style.setProperty('--_come', clamp((part - 0.12) / 0.14).toFixed(3));
      const is = String(chosen === i); if (e.dataset.open !== is) e.dataset.open = is;
    });
  };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.05); before = now; frame = 0; time += dt; quiet += dt;
    if (born < 0) { if (gl && program && !(photos[0] && photos[1]) && !imgs.some((i) => i.complete && i.naturalWidth && !photos[imgs.indexOf(i)])) return; born = time; root.dataset.begun = ''; }
    const age = time - born, idle = quiet > 5 ? 0.09 * Math.sin((quiet - 5) * 0.55) : 0, reach = tall ? Math.min(options.open, 0.65) : options.open, to = age < 0.25 ? 0 : chosen < 0 ? 0.5 + idle : chosen ? 1 - reach : reach;
    speed += ((to - split) * 34 - speed * 9.5) * dt; split += speed * dt; // a soft spring: the fire runs in and settles
    [0, 1].forEach((i) => { lean[i]! += ((chosen === i ? 1 : 0) - lean[i]!) * (1 - Math.exp(-dt * 5)); });
    const k = 1 - Math.exp(-dt * 6); touch.x += (touch.tx - touch.x) * k; touch.y += (touch.ty - touch.y) * k; touch.z += ((quiet < 1.5 ? 1 : 0) - touch.z) * (1 - Math.exp(-dt * 3)); paint(); run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); tall = W / H < 0.85; root.dataset.tall = String(tall); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); if (!touch.tx) { touch.tx = touch.x = W / 2; touch.ty = touch.y = H / 2; } if (born >= 0) paint(); run(); };

  root.dataset.live = ''; imgs.forEach((_, i) => upload(i));
  const choose = (i: number) => { chosen = i; quiet = 0; run(); };
  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return; const r = stage.getBoundingClientRect(); touch.tx = e.clientX - r.left; touch.ty = e.clientY - r.top; quiet = 0;
    const at = tall ? 1 - touch.ty / H : touch.tx / W; choose(at < split ? 0 : 1);
  }, { signal, passive: true });
  stage.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !stage.contains(document.activeElement)) choose(-1); }, { signal });
  panels.forEach((e, i) => {
    e.addEventListener('focusin', () => choose(i), { signal });
    e.addEventListener('click', (ev) => { const r = stage.getBoundingClientRect(); touch.tx = ev.clientX - r.left; touch.ty = ev.clientY - r.top; choose(i); }, { signal });
  });
  stage.addEventListener('focusout', (e) => { if (!stage.contains(e.relatedTarget as Node | null)) choose(-1); }, { signal });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  canvas.addEventListener('webglcontextlost', () => { program = null; canvas.remove(); delete root.dataset.drawn; }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }, { threshold: 0.2 }); seen.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage);

  return () => {
    dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); gl?.getExtension('WEBGL_lose_context')?.loseContext(); canvas.remove();
    for (const k of ['live', 'begun', 'drawn', 'tall']) delete root.dataset[k]; panels.forEach((e) => { for (const k of ['--_part', '--_open', '--_come', '--_size', '--_half']) e.style.removeProperty(k); delete e.dataset.open; });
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

export function TwoSides({ title = 'Two kitchens under one roof', fire = FIRE, ice = ICE, open = 0.7, heat = 1, className, style }: TwoSidesProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([fire.src, fire.focus, fire.zoom, ice.src, ice.focus, ice.zoom]);
  useEffect(() => {
    if (calm || !root.current || !stage.current || !host.current) return;
    return createSides(root.current, stage.current, host.current, { sides: [fire, ice], open: clamp(open, 0.5, 0.8), heat });
    // \`key\` stands for the photos
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, open, heat, calm]);

  return (
    <section ref={root} className={['ts', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="ts-stage">
        <div ref={host} className="ts-view" aria-hidden="true" />
        {title && <h2 className="ts-title" style={{ color: fire.ink }}>{title}</h2>}
        {[fire, ice].map((s, i) => (
          <div key={i} className={\`ts-side \${i ? 'ts-ice' : 'ts-fire'}\`} style={{ color: s.ink, '--_ink': s.ink } as CSSProperties}>
            <img src={s.src} srcSet={s.srcSet} sizes="80vw" alt={s.alt} crossOrigin="anonymous" decoding="async" style={{ objectPosition: s.focus && \`\${s.focus[0] * 100}% \${s.focus[1] * 100}%\` }} onError={again} />
            <h3>{s.word}</h3>
            <div className="ts-foot">
              {s.items && s.items.length > 0 && <ul>{s.items.map((t) => <li key={t.name}><span>{t.name}</span>{t.detail && <span>{t.detail}</span>}</li>)}</ul>}
              {s.text && <p>{s.text}</p>}
              <a href={s.action.href}>{s.action.label}</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TwoSides;
`;export{e as default};