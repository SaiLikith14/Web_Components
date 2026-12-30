var e=`'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import './LiquidChrome.css';

/* ---------------------------------- Props --------------------------------- */

export interface ChromeFinish {
  /** Shown next to the swatch and read by screen readers. */
  name: string;
  /** Any CSS colour. It tints every reflection, so pale colours look like polished metal. */
  color: string;
}

export interface LiquidChromeProps {
  /** One entry per line. The type sizes itself so that the longest line fits. */
  headline?: string[];
  children?: ReactNode;
  cta?: { label: string; href: string };
  /** Background colour. The metal reflects it too. */
  ground?: string;
  /** Colour of the type and controls. */
  ink?: string;
  finishes?: ChromeFinish[];
  defaultFinish?: number;
  onFinishChange?: (finish: ChromeFinish, index: number) => void;
  /** Labels of the button that breaks the ring and pours it back. */
  splitLabels?: [split: string, join: string];
  /** How fast the ring turns and ripples. 0 holds it still until it is touched. */
  speed?: number;
  /** How strongly the metal reaches for the pointer, 0 to 2. */
  pull?: number;
  /** Thickness of the ring, 0.5 to 1.6. */
  weight?: number;
  /** Depth of the ripples in the surface, 0 to 2. */
  ripple?: number;
  className?: string;
  style?: CSSProperties;
}

const FINISHES: ChromeFinish[] = [
  { name: 'Silver', color: '#f6f7fa' },
  { name: 'Gold', color: '#ffd27a' },
  { name: 'Blackened', color: '#6d7079' },
];

/* --------------------------------- Shaders -------------------------------- */

const NODES = 7;

const VERTEX = \`#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }\`;

// A closed ring of seven links, ray marched, with a studio to reflect and one bounce of the metal in itself.
const FRAGMENT = \`#version 300 es
precision highp float;
#define N \${NODES}
uniform vec2 uRes, uCenter;
uniform float uTime, uScale, uLink, uRipple, uReach;
uniform vec4 uNode[N], uDrop;
uniform vec3 uGround, uTint;
out vec4 outColor;

// Each link of the ring is a line that glows; where the glow is strong enough, there is metal.
// Neighbouring links add up to one seamless tube, so reflections run across them without a crease.
const float S = 4.4, R0 = .2;
float soft(float x) { return tanh(1.2 * x); }
float weigh(float r) { return exp(S * S * (r * r - R0 * R0)); }

float links(vec3 p, float flatten) {
  float f = 0.;
  for (int i = 0; i < N; i++) {
    vec4 a = uNode[i], b = uNode[(i + 1) % N];
    vec3 ab = (b.xyz - a.xyz) * vec3(1., 1., flatten), pa = p - a.xyz * vec3(1., 1., flatten);
    float full = max(length(ab), 1e-3), len = full * max(uLink, .25), h = dot(pa, ab / full);
    vec3 off = pa - ab / full * h;
    float tube = .5 * (soft(S * h) - soft(S * (h - len))) / mix(soft(S * len * .5), 1., uLink);
    float along = mix(exp(-S * S * h * h), tube, smoothstep(.02, .4, uLink)); // a broken link is a round drop
    f += weigh(mix(a.w, b.w, .5)) * exp(-S * S * dot(off, off)) * along;
  }
  return f;
}
float gap(float f) { return sqrt(max(-log(max(f, 1e-30)), 0.)) / S - R0; }

float map(vec3 p) {
  vec3 o = p - uDrop.xyz, q = p * 3.4;
  float d = gap(links(p, 1.) + weigh(uDrop.w) * uReach * exp(-S * S * dot(o, o)));
  return d + uRipple * .022 * (sin(q.x + uTime * 1.1) * sin(q.y * 1.2 - uTime * .8) + sin(q.z * 1.3 + q.x + uTime * .7) * .8);
}

vec3 normal(vec3 p) {
  const vec2 e = vec2(1., -1.) * .0022;
  return normalize(e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) + e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx));
}

float band(float x, float a, float b, float s) { return smoothstep(a - s, a + s, x) - smoothstep(b - s, b + s, x); }

// The studio: a coloured floor, a black horizon, a bright ceiling and four strip lights.
vec3 studio(vec3 d) {
  float az = atan(d.x, d.z), y = d.y + .05 * sin(az * 3. + uTime * .25);
  vec3 c = uGround * mix(.3, 1.15, smoothstep(-1., -.12, y));
  c = mix(c, vec3(.012), smoothstep(-.12, -.02, y));
  c = mix(c, vec3(.16, .17, .19), smoothstep(.12, .34, y));
  c = mix(c, vec3(1.5), band(y, .42, .7, .05));
  c = mix(c, vec3(.05), smoothstep(.74, .95, y));
  float tall = smoothstep(-.42, -.3, y) * (1. - smoothstep(.36, .5, y));
  c += vec3(2.1) * band(az, -1.15, -.82, .03) * tall;
  c += vec3(1.5) * band(az, .52, .66, .02) * tall;
  c += vec3(1.7) * band(az, 1.9, 2.5, .04) * tall;
  c += uGround * 1.1 * band(az, -2.6, -2., .08) * tall;
  return c;
}

float shadow(vec2 p) { return 1. - smoothstep(-.1, .2, gap(links(vec3(p, 0.), 0.))); }

void main() {
  vec2 p = ((gl_FragCoord.xy - uCenter) / uScale);
  float px = 1. / uScale;
  vec3 ro = vec3(0., 0., 5.), rd = normalize(vec3(p, 0.) - ro);
  float dark = shadow(p - vec2(.09, -.15)) * .3;
  vec4 back = vec4(0., 0., 0., dark);

  // Skip everything outside the sphere that holds the metal
  float b = dot(ro, rd), disc = b * b - dot(ro, ro) + 3.4;
  if (disc < 0.) { outColor = back; return; }
  float t = -b - sqrt(disc), end = -b + sqrt(disc), near = 1e3, tNear = t;
  for (int i = 0; i < 72; i++) {
    float d = map(ro + rd * t);
    if (d < near) { near = d; tNear = t; }
    if (d < .0012 || t > end) break;
    t += d * .86;
  }
  float cover = clamp(1. - (near - .0012) / px, 0., 1.);
  if (cover <= 0.) { outColor = back; return; }

  vec3 pos = ro + rd * tNear, n = normal(pos), r = reflect(rd, n);
  vec3 c = studio(r);
  float s = .1;
  for (int i = 0; i < 22; i++) {
    float d = map(pos + n * .03 + r * s);
    if (d < .004) { vec3 q = pos + r * s; c = studio(reflect(r, normal(q))) * uTint * .82; break; }
    s += max(d, .012);
    if (s > 2.2) break;
  }
  float rim = pow(1. - max(dot(n, -rd), 0.), 5.);
  c *= mix(uTint, vec3(1.), rim * .7);
  c = c * (1. + c * .18) / (1. + c * .55);
  c = pow(max(c, 0.), vec3(1. / 2.2));
  outColor = vec4(c * cover + back.rgb * (1. - cover), cover + back.a * (1. - cover));
}\`;

/* ------------------------------- Small helpers ----------------------------- */

type Vec3 = [number, number, number];

/** Reads any CSS colour as linear light. */
function linear(color: string): Vec3 {
  const c = document.createElement('canvas');
  c.width = c.height = 1;
  const g = c.getContext('2d', { willReadFrequently: true });
  if (!g) return [1, 1, 1];
  g.fillStyle = color;
  g.fillRect(0, 0, 1, 1);
  const [r = 255, gr = 255, b = 255] = g.getImageData(0, 0, 1, 1).data;
  return [r, gr, b].map((v) => (v / 255) ** 2.2) as Vec3;
}

function compile(gl: WebGL2RenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  if (!gl.isContextLost()) console.error('LiquidChrome:', gl.getProgramInfoLog(program));
  return null;
}

/** What the running scene reads on every frame, kept out of React state. */
interface Settings { speed: number; pull: number; weight: number; ripple: number; split: boolean; ground: string; tint: string }
interface Scene { refresh: () => void; stop: () => void }

function createScene(root: HTMLElement, host: HTMLElement, spot: HTMLElement, read: () => Settings, onFail: () => void): Scene | null {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = compile(gl);
  if (!program) return null;
  host.append(canvas);

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const slot = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(slot);
  gl.vertexAttribPointer(slot, 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = { center: at('uCenter'), time: at('uTime'), scale: at('uScale'), link: at('uLink'), ripple: at('uRipple'), reach: at('uReach'), node: at('uNode'), drop: at('uDrop'), ground: at('uGround'), tint: at('uTint') };

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const nodes = Array.from({ length: NODES }, () => ({ p: [0, 0, 0] as Vec3, v: [0, 0, 0] as Vec3 }));
  const packed = new Float32Array(NODES * 4);
  const pointer = { x: 0, y: 0, on: 0, want: 0, held: false };
  const drop: Vec3 = [0, 0, 0];
  const tint: Vec3 = [1, 1, 1];
  let ground: Vec3 = [1, 1, 1], wantTint: Vec3 = [1, 1, 1], key = '';
  let box = { x: 0, y: 0, size: 1, w: 1, h: 1 }, quality = 1, dpr = 1;
  let time = 2.4, link = 1, linkV = 0, frame = 0, last = 0, seen = true, slow = 0, quick = 0;

  // The metal sits on an empty element of the layout, so CSS alone decides where it goes
  function measure() {
    const a = root.getBoundingClientRect(), b = spot.getBoundingClientRect();
    dpr = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2) * quality; // a little finer than the screen, for smooth edges
    box = { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2, size: Math.min(b.width, b.height) / 2, w: a.width, h: a.height };
    const w = Math.max(1, Math.round(a.width * dpr)), h = Math.max(1, Math.round(a.height * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }

  function target(i: number, open: number): Vec3 {
    const a = (i / NODES) * Math.PI * 2 + time * 0.22, wide = 0.63 + open * 0.13;
    const x = Math.cos(a) * wide, y = Math.sin(a) * wide, z = Math.sin(a * 2 + time * 0.5) * 0.16 + open * Math.sin(i * 4.7) * 0.2;
    const ry = 0.55 + Math.sin(time * 0.31) * 0.45, rx = -0.42 + Math.sin(time * 0.23 + 1) * 0.3;
    const x1 = x * Math.cos(ry) + z * Math.sin(ry), z1 = z * Math.cos(ry) - x * Math.sin(ry);
    return [x1, y * Math.cos(rx) - z1 * Math.sin(rx), y * Math.sin(rx) + z1 * Math.cos(rx)];
  }

  function step(dt: number, s: Settings, still: boolean) {
    const split = s.split || pointer.held;
    if (key !== s.ground + s.tint) { key = s.ground + s.tint; ground = linear(s.ground); wantTint = linear(s.tint); }
    if (still) { link = split ? 0 : 1; linkV = 0; pointer.on = 0; tint.splice(0, 3, ...wantTint); }
    else {
      time += dt * s.speed;
      linkV += ((split ? 0 : 1) - link) * 38 * dt; linkV *= Math.exp(-7 * dt); link += linkV * dt;
      pointer.on += (pointer.want - pointer.on) * (1 - Math.exp(-6 * dt));
      for (let k = 0; k < 3; k++) tint[k] = tint[k]! + (wantTint[k]! - tint[k]!) * (1 - Math.exp(-5 * dt));
    }
    const joined = Math.min(1, Math.max(0, link)), open = 1 - joined;
    const px = (pointer.x - box.x) / box.size, py = -(pointer.y - box.y) / box.size;
    nodes.forEach((n, i) => {
      const to = target(i, open);
      const dx = px - to[0], dy = py - to[1], reach = Math.exp(-(dx * dx + dy * dy) * 1.6) * 0.62 * s.pull * pointer.on;
      to[0] += dx * reach; to[1] += dy * reach; to[2] += 0.25 * reach;
      for (let k = 0; k < 3; k++) {
        if (still) { n.p[k] = to[k]!; n.v[k] = 0; continue; }
        n.v[k] = (n.v[k]! + (to[k]! - n.p[k]!) * (34 + i * 3) * dt) * Math.exp(-6.2 * dt);
        n.p[k] = n.p[k]! + n.v[k]! * dt;
      }
      const thick = (0.2 + 0.075 * Math.sin(i * 2.4 + time * 0.6) + open * 0.03) * s.weight;
      packed.set([n.p[0], n.p[1], n.p[2], thick], i * 4);
    });
    const far = Math.max(0, Math.hypot(px, py) - 1.25), ease = still ? 1 : 1 - Math.exp(-11 * dt);
    drop[0] += (px - drop[0]) * ease; drop[1] += (py - drop[1]) * ease;
    drop[2] = 0.12;
    return { joined, reach: pointer.on * Math.min(1, s.pull) * Math.exp(-far * 5) };
  }

  function draw(dt: number) {
    if (!gl || gl.isContextLost()) return;
    const s = read(), { joined, reach } = step(dt, s, calm.matches);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.center, box.x * dpr, canvas.height - box.y * dpr);
    gl.uniform1f(u.time, time);
    gl.uniform1f(u.scale, box.size * dpr);
    gl.uniform1f(u.link, joined);
    gl.uniform1f(u.ripple, s.ripple);
    gl.uniform4fv(u.node, packed);
    gl.uniform4f(u.drop, drop[0], drop[1], drop[2], 0.2);
    gl.uniform1f(u.reach, reach);
    gl.uniform3fv(u.ground, ground);
    gl.uniform3fv(u.tint, tint);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function loop(now: number) {
    const gap = now - last;
    last = now;
    draw(Math.min(gap / 1000, 1 / 24));
    // Fewer pixels on a device that cannot keep up, never more than it proved it can draw
    if (gap < 200) { slow = gap > 24 ? slow + 1 : Math.max(0, slow - 0.5); quick++; }
    if (slow > 14 && quick > 20 && quality > 0.45) { quality *= 0.8; slow = quick = 0; measure(); }
    frame = requestAnimationFrame(loop);
  }
  const wake = () => {
    cancelAnimationFrame(frame);
    if (calm.matches) { draw(0); return; }
    if (seen && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(loop); }
  };

  const off = new AbortController(), { signal } = off;
  const place = (e: PointerEvent) => { const r = root.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; };
  root.addEventListener('pointermove', (e) => {
    const fresh = pointer.on < 0.02;
    // The metal lets go while you use the controls
    place(e); pointer.want = e.target instanceof Element && e.target.closest('.lc-foot') ? 0 : 1;
    if (fresh) { drop[0] = (pointer.x - box.x) / box.size; drop[1] = -(pointer.y - box.y) / box.size; }
  }, { signal, passive: true });
  root.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || (e.target instanceof Element && e.target.closest('a, button, label, input, p'))) return;
    place(e); pointer.want = 1; pointer.held = true;
  }, { signal, passive: true });
  const release = () => { pointer.held = false; };
  addEventListener('pointerup', (e) => { release(); if (e.pointerType !== 'mouse') pointer.want = 0; }, { signal });
  addEventListener('pointercancel', () => { release(); pointer.want = 0; }, { signal });
  root.addEventListener('pointerleave', () => { pointer.want = 0; }, { signal });
  document.addEventListener('visibilitychange', wake, { signal });
  calm.addEventListener('change', wake, { signal });
  canvas.addEventListener('webglcontextlost', () => { cancelAnimationFrame(frame); canvas.style.display = 'none'; onFail(); }, { signal });

  const sizes = new ResizeObserver(() => { measure(); if (calm.matches) draw(0); });
  sizes.observe(root); sizes.observe(spot);
  const sight = new IntersectionObserver(([e]) => { seen = Boolean(e?.isIntersecting); wake(); });
  sight.observe(root);

  measure();
  // Start in shape, not from a point
  nodes.forEach((n, i) => { n.p = target(i, 0); });
  tint.splice(0, 3, ...linear(read().tint));
  draw(0);

  return {
    refresh: () => { if (calm.matches) draw(0); },
    stop() {
      cancelAnimationFrame(frame);
      off.abort(); sizes.disconnect(); sight.disconnect();
      gl.deleteBuffer(buffer); gl.deleteProgram(program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
    },
  };
}

/* -------------------------------- Component -------------------------------- */

export function LiquidChrome({
  headline = ['Silver', 'that never', 'sat still'],
  children = 'Rings cast by hand in small batches. Pick a finish, and we size yours before it leaves the bench.',
  cta = { label: 'Shop the rings', href: '#' },
  ground = '#ff4a1c',
  ink = '#160804',
  finishes = FINISHES,
  defaultFinish = 0,
  onFinishChange,
  splitLabels = ['Break the ring', 'Pour it back'],
  speed = 1,
  pull = 1,
  weight = 1,
  ripple = 1,
  className,
  style,
}: LiquidChromeProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), spot = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene | null>(null);
  const [finish, setFinish] = useState(defaultFinish);
  const [split, setSplit] = useState(false);
  const [flat, setFlat] = useState(false);
  const group = useId();

  const tint = finishes[finish]?.color ?? '#ffffff';
  const settings = useRef<Settings>({ speed, pull, weight, ripple, split, ground, tint });
  useEffect(() => {
    settings.current = { speed, pull, weight, ripple, split, ground, tint };
    scene.current?.refresh();
  }, [speed, pull, weight, ripple, split, ground, tint]);

  useEffect(() => {
    if (!root.current || !host.current || !spot.current) return;
    scene.current = createScene(root.current, host.current, spot.current, () => settings.current, () => setFlat(true));
    if (!scene.current) setFlat(true);
    return () => { scene.current?.stop(); scene.current = null; };
  }, []);

  const longest = Math.max(4, ...headline.map((l) => l.length));
  const vars = { '--lc-ground': ground, '--lc-ink': ink, '--lc-tint': tint, '--lc-chars': longest, '--lc-lines': headline.length, ...style } as CSSProperties;

  return (
    <section ref={root} className={['lc', className].filter(Boolean).join(' ')} style={vars}>
      <div ref={host} className="lc-metal" aria-hidden="true">{flat && <span className="lc-flat" />}</div>
      <div className="lc-body">
        <h1 className="lc-title">
          {headline.map((line, i) => <span key={i} className="lc-line">{line}{' '}</span>)}
        </h1>
        <div ref={spot} className="lc-spot" aria-hidden="true" />
        <div className="lc-foot">
          <div className="lc-offer">
            <p className="lc-text">{children}</p>
            <a className="lc-cta" href={cta.href}>{cta.label}</a>
          </div>
          <div className="lc-play">
            {finishes.length > 1 && (
              <fieldset className="lc-finishes">
                <legend>Finish</legend>
                {finishes.map((f, i) => (
                  <label key={f.name} style={{ '--lc-swatch': f.color } as CSSProperties}>
                    <input type="radio" name={group} checked={i === finish} onChange={() => { setFinish(i); onFinishChange?.(f, i); }} />
                    <span>{f.name}</span>
                  </label>
                ))}
              </fieldset>
            )}
            {!flat && <button type="button" className="lc-split" onClick={() => setSplit((v) => !v)}>{splitLabels[split ? 1 : 0]}</button>}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LiquidChrome;
`;export{e as default};