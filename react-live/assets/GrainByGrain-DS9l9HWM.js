var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './GrainByGrain.css';

export interface Dune {
  label: string;
  /** One value per step, from the start. Both dunes need the same number, at least three. */
  values: number[];
}
export interface GrainByGrainProps {
  title?: ReactNode;
  text?: ReactNode;
  /** The higher dune first. It stands behind and in the sun, the other in front and in the shade. */
  dunes?: [sunny: Dune, shaded: Dune];
  /** Writes a value, such as 200903 as €200,903. */
  format?: (value: number) => string;
  /** The name of one step: Year, Month, Week. */
  unit?: string;
  action?: { label: string; href: string } | null;
  note?: ReactNode;
  /** A photo of sand whose crest runs across. \`crest\` is where the sand begins, from 0 (top) to 1. */
  sand?: { src: string; srcSet?: string; crest: number };
  /** Screens of scrolling, 1.5 to 5. */
  pace?: number;
  className?: string;
  style?: CSSProperties;
}

const url = (w: number) => \`https://images.unsplash.com/photo-1660712285712-395bea5069c7?w=\${w}&q=82&auto=format&fit=crop\`;
const SAND = { src: url(2000), srcSet: [1200, 2000, 2800].map((w) => \`\${url(w)} \${w}w\`).join(', '), crest: 0.485 };
/** What 200 a month becomes, with interest added every month. */
const save = (rate: number) => Array.from({ length: 31 }, (_, y) => { const r = rate / 12, n = y * 12; return Math.round(200 * ((Math.pow(1 + r, n) - 1) / r)); });
const DUNES: [Dune, Dune] = [{ label: 'Invested with Dune', values: save(0.06) }, { label: 'Left in a savings account', values: save(0.015) }];
const euro = (v: number) => \`€\${Math.round(v).toLocaleString('en-US')}\`;

/* ---------------------------------- Drawing --------------------------------- */

const VERTEX = \`#version 300 es
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }\`;

const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uSand, uLine; uniform vec2 uSize; uniform float uTime, uDpr, uNow, uCrest, uTop, uFloor, uHover, uCome, uRush; out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float cloud(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s; }
float value(float x, float k) { vec4 t = texture(uLine, vec2((clamp(x, 0., 1.) * 511. + .5) / 512., .5)); return k < .5 ? t.r + t.g / 255. : t.b + t.a / 255.; }

/** Height of a dune at x: the line up to now, then the steep side where sand slides down. */
float dune(float x, float k, out float lee) {
  float edge = uNow + .004, top = value(min(x, uNow), k), aspect = uSize.x / uSize.y; float d = x - edge, brow = .018;
  float slide = value(uNow, k) - max(0., d + brow) * aspect * (k < .5 ? .62 : .5) * .92 / (uFloor - uTop) + brow * aspect * .35 / (uFloor - uTop) * smoothstep(-brow, brow * 2., d);
  lee = d; float h = mix(top, slide, smoothstep(-brow, brow, d));
  return max(h, 0.) + (noise(vec2(x * 7. + k * 9., 3.)) - .5) * .018 * smoothstep(0., .12, h);
}
/** The edge between sun and shade does not fall straight: it winds down from the crest, as on every dune. */
float side(float d, float depth, float k) {
  float y = max(depth, 0.), way = -y * (k < .5 ? .52 : .34) - .05 * sin(y * 11. + k * 2.) * smoothstep(0., .16, y) + (noise(vec2(y * 60., 7. + k)) - .5) * .006 * smoothstep(0., .05, y);
  return smoothstep(-.0015, .003 + y * .05, d - way);
}
/** Real sand, laid along the line, so that its ripples follow it. */
vec3 sand(float x, float depth, float k, float lee) {
  float soft = lee * 2.2, creep = uTime * .0016 * (1. + k * .6); vec2 uv = vec2(1. - x * (k < .5 ? .82 : .7) + creep + lee * .13, uCrest + depth * (k < .5 ? .62 : .5) + .004);
  uv.x += (noise(vec2(x * 5., depth * 6. + k * 5.)) - .5) * .02; uv.y = min(uv.y, .992);
  vec3 c = textureLod(uSand, uv, max(0., log2(.8 / uSize.x * float(textureSize(uSand, 0).x) / uDpr)) + soft).rgb; return c;
}
void main() {
  vec2 p = gl_FragCoord.xy / uDpr / uSize; p.y = 1. - p.y; float t = uTime, tall = uFloor - uTop, aspect = uSize.x / uSize.y;
  float leeA, leeB, hA = dune(p.x, 0., leeA), hB = dune(p.x, 1., leeB), yA = uFloor - hA * tall * uCome, yB = uFloor - hB * tall * uCome;
  float peakY = uFloor - value(uNow, 0.) * tall * uCome; vec2 sun = vec2(uNow + .035, mix(uFloor - .05, peakY + .03, smoothstep(0., .25, uNow)));

  // Sky, with the sun low behind the crest
  float rise = smoothstep(uFloor, -.05, p.y); vec3 sky = mix(vec3(.97, .74, .47), vec3(.40, .60, .68), smoothstep(.0, .42, rise)); sky = mix(sky, vec3(.075, .25, .38), smoothstep(.3, 1., rise));
  vec2 s = (p - sun) * vec2(aspect, 1.); float sd = length(s); sky += vec3(.62, .26, .07) * exp(-sd * 3.4) * .5 + vec3(.7, .42, .2) * exp(-sd * 13.) * .6; sky = min(sky, vec3(1., .93, .78)); sky = mix(sky, vec3(1., .975, .9), smoothstep(.046, .041, sd));
  float veil = cloud(vec2(p.x * 1.7 - t * .012, p.y * 7. + t * .01) + cloud(p * 3. + t * .02) * .6); sky += (vec3(1., .82, .62) - sky) * smoothstep(.46, .85, veil) * .34 * smoothstep(uFloor, .1, p.y);
  vec3 c = sky;

  // Far dunes, only a haze
  float far = uFloor - (.03 + .05 * noise(vec2(p.x * 3.3 + 4., 1.)) + .025 * noise(vec2(p.x * 8., 2.))); c = mix(c, mix(vec3(.80, .55, .42), sky, .35), smoothstep(-.002, .002, p.y - far));

  // The sunny one
  float px = 1.4 / uSize.y, inA = smoothstep(-px, px, p.y - yA), depthA = p.y - yA; leeA = side(leeA, depthA, 0.); vec3 a = sand(p.x, depthA, 0., leeA); float body = dot(a, vec3(.4, .5, .1));
  vec3 lit = a * vec3(2.45, 2.15, 1.95) + vec3(.09, .03, .0) + vec3(.20, .09, .035) * exp(-max(depthA, 0.) * 9.) * (1. - leeA), shady = mix(vec3(body), a, .6) * vec3(.95, .78, .84) + vec3(.045, .025, .035);
  float slip = noise(vec2(p.x * 90. + depthA * 30., (p.y - p.x * .6) * 16. - t * .8)); shady *= .84 + .34 * slip;
  float cloudShade = mix(.66, 1.08, smoothstep(.34, .6, cloud(vec2(p.x * 2.4 - t * .05, depthA * 2. + t * .02)))); a = mix(lit * cloudShade, shady, leeA); a += vec3(1., .7, .36) * exp(-abs(depthA) * 260.) * .55 * (1. - leeA * .6); // the crest catches the sun
  c = mix(c, a, inA);

  // The shaded one, in front
  float inB = smoothstep(-px, px, p.y - yB), depthB = p.y - yB; leeB = side(leeB, depthB, 1.); vec3 b = sand(p.x, depthB, 1., leeB); float bodyB = dot(b, vec3(.4, .5, .1));
  vec3 cool = mix(vec3(bodyB), b, .5) * vec3(.98, .84, .98) + vec3(.045, .025, .04); cool *= mix(1., .62, leeB) * (1. - .45 * smoothstep(.05, .5, depthB)); cool += vec3(.9, .55, .4) * exp(-abs(depthB) * 220.) * .26;
  c *= 1. - .34 * exp(-max(yB - p.y, 0.) * 26.) * inA * (1. - inB); c = mix(c, cool, inB);

  // Wind takes grains off both crests
  for (int k = 0; k < 2; k++) {
    float f = float(k), topY = uFloor - value(uNow, f) * tall * uCome; vec2 q = vec2((p.x - uNow) * aspect, p.y - topY); if (q.x < -.22 || q.x > .75) continue;
    float lift = q.y + .02 + q.x * (.05 - .1 * noise(vec2(q.x * 5. - t * 1.6, f))) - q.x * q.x * .3, body2 = exp(-lift * lift / (.0006 + max(q.x + .2, 0.) * .009)) * smoothstep(-.22, .04, q.x) * smoothstep(.75, .06, q.x);
    float grit = noise(vec2(q.x * 26. - t * 7., q.y * 210. + noise(vec2(q.x * 7. - t * 2., 4.)) * 9.)), fine = hash(floor(vec2(q.x * 420. - t * 160., q.y * 420.)));
    c += vec3(1., .72, .42) * body2 * (smoothstep(.45, .95, grit) * .55 + step(.965, fine) * .7) * (k == 0 ? .8 : .28) * (.55 + min(uRush, 1.) * 1.2) * smoothstep(.02, .1, uNow) * uCome;
  }
  // A line of light at the step under the pointer
  if (uHover >= 0.) { float hx = abs(p.x - uHover) * uSize.x; c += vec3(1., .9, .7) * (smoothstep(1.4, .2, hx) * .75 + exp(-hx * .06) * .06) * step(yA - .04, p.y); }
  vec2 v = p - .5; c *= 1. - .22 * smoothstep(.4, .85, length(v)); c *= 1. - .5 * smoothstep(uFloor - .02, 1., p.y); c = mix(vec3(.93, .7, .47), c, smoothstep(0., .5, uCome));
  o = vec4(c + (hash(gl_FragCoord.xy + fract(t) * 61.) - .5) * .045, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/** The last step stands at this part of the width. The steep side needs the rest. */
const END = 0.86;
const read = (values: number[], at: number) => { const i = clamp(at, 0, values.length - 1), a = Math.floor(i); return values[a]! + ((values[a + 1] ?? values[a]!) - values[a]!) * (i - a); };

interface Hooks { step: (at: number) => void }

function createDunes(root: HTMLElement, stage: HTMLElement, host: HTMLElement, crest: number, dunes: [Dune, Dune], hooks: Hooks) {
  const stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The dunes could not be drawn'); return null; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray());
  const places = new Map<string, WebGLUniformLocation | null>(), u = (name: string) => { if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name)); return places.get(name) ?? null; };
  const img = root.querySelector<HTMLImageElement>('.gg-sand')!, slider = root.querySelector<HTMLInputElement>('.gg-axis input')!, tip = root.querySelector<HTMLElement>('.gg-tip')!, foot = root.querySelector<HTMLElement>('.gg-foot')!, steps = dunes[0].values.length - 1, top = Math.max(...dunes[0].values, ...dunes[1].values, 1);
  gl.uniform1i(u('uSand'), 0); gl.uniform1i(u('uLine'), 1);
  { // Both lines as numbers in a small picture, two bytes each
    const data = new Uint8Array(512 * 4); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (let i = 0; i < 512; i++) dunes.forEach((d, k) => { const v = clamp(read(d.values, Math.min(1, i / 511 / END) * steps) / top) * 255, hi = Math.min(254, Math.floor(v)); data[i * 4 + k * 2] = hi; data[i * 4 + k * 2 + 1] = Math.min(255, Math.round((v - hi) * 255)); });
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 512, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, data); for (const n of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, n, gl.NEAREST); for (const n of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, n, gl.CLAMP_TO_EDGE);
  }
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, born = -1, at = -1, rush = 0, ready = false, visible = true, dead = false, hover = -1;
  const load = () => {
    if (ready || !img.complete || !img.naturalWidth) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { root.dispatchEvent(new Event('gg-fail')); return; }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); ready = true;
  };
  const progress = () => { const r = root.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - H)); };
  const FROM = 0.12, goal = () => FROM + (1 - FROM) * clamp(progress() / 0.94);

  const draw = () => {
    const tall = W / H < 1, age = time - born, come = 1 - Math.pow(1 - clamp(age / 2.2), 3), now = at * (0.35 + 0.65 * come), x = now * END;
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 2000); gl.uniform1f(u('uNow'), x); gl.uniform1f(u('uCrest'), crest); gl.uniform1f(u('uTop'), tall ? 0.4 : 0.2); gl.uniform1f(u('uFloor'), tall ? Math.min(0.8, (foot.offsetTop - 14) / H) : 0.87); gl.uniform1f(u('uHover'), hover); gl.uniform1f(u('uCome'), come); gl.uniform1f(u('uRush'), rush);
    gl.drawArrays(gl.TRIANGLES, 0, 3); hooks.step(now * steps);
  };
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.05, (now - before) / 1000 || 0.016); before = now; time += dt; const to = goal(), was = at; at = at < 0 ? to : at + (to - at) * (1 - Math.exp(-dt * 6)); if (Math.abs(to - at) < 0.0004) at = to; rush += (Math.abs(at - was) / dt * 3 - rush) * (1 - Math.exp(-dt * 4));
    if (ready) { if (born < 0) { born = time; root.dataset.begun = ''; } draw(); }
    run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return; dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); if (born >= 0) draw(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('gg-fail')), { signal });
  root.dataset.live = ''; host.append(canvas); gl.clearColor(0.93, 0.7, 0.47, 1); gl.clear(gl.COLOR_BUFFER_BIT); measure(); load(); img.addEventListener('load', load, { signal });
  const sizes = new ResizeObserver(measure); sizes.observe(stage); const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; before = performance.now(); run(); }); watch.observe(root);
  document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  // The slider and the page are one: moving it scrolls to that step
  slider.addEventListener('input', () => { const to = clamp((Number(slider.value) / steps - FROM) / (1 - FROM)) * 0.94; window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + (root.offsetHeight - H) * to }); }, { signal });
  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / W, y = (e.clientY - r.top) / H, step = Math.round((x / END) * steps); if (e.pointerType !== 'mouse' || y < 0.45 || step < 1 || step > at * steps) { hover = -1; tip.dataset.on = ''; return; }
    hover = (step / steps) * END; tip.dataset.on = 'yes'; tip.style.left = \`\${clamp(hover * W, 130, W - 130)}px\`; tip.dispatchEvent(new CustomEvent('gg-tip', { detail: step }));
  }, { signal });
  stage.addEventListener('pointerleave', () => { hover = -1; tip.dataset.on = ''; }, { signal });
  run();
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); delete root.dataset.live; delete root.dataset.begun; tip.dataset.on = ''; hooks.step(steps); };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function GrainByGrain({
  title = 'Two hundred a month, grain by grain', text, dunes = DUNES, format = euro, unit = 'Year', action = { label: 'Start with one grain', href: '#' },
  note = 'Sample figures: 200 a month at 6% and at 1.5% a year. Not a forecast.', sand = SAND, pace = 3, className, style,
}: GrainByGrainProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), big = useRef<HTMLElement>(null), small = useRef<HTMLElement>(null), count = useRef<HTMLElement>(null), axis = useRef<HTMLInputElement>(null), tip = useRef<HTMLParagraphElement>(null), write = useRef(format), held = useRef(-1e4), id = useId();
  const steps = dunes[0].values.length - 1, key = JSON.stringify(dunes), [a, b] = dunes, top = Math.max(...a.values, ...b.values, 1);
  useEffect(() => { write.current = format; });

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current, both = JSON.parse(key) as [Dune, Dune], n = both[0].values.length - 1; let end: (() => void) | null = null;
    const put = (e: HTMLElement | null, s: string) => { if (e && e.textContent !== s) e.textContent = s; };
    const step = (at: number) => {
      put(big.current, write.current(read(both[0].values, at))); put(small.current, write.current(read(both[1].values, at))); const y = String(Math.round(at)); put(count.current, y);
      if (axis.current && axis.current.value !== y && performance.now() - held.current > 900) axis.current.value = y; // a hand or key on the slider goes first
      if (axis.current) { axis.current.style.setProperty('--at', String(at / n)); axis.current.setAttribute('aria-valuetext', \`\${unit} \${y}: \${both[0].label} \${write.current(both[0].values[Number(y)]!)}, \${both[1].label} \${write.current(both[1].values[Number(y)]!)}\`); }
    };
    const point = (e: Event) => { const i = (e as CustomEvent<number>).detail; put(tip.current, \`\${unit} \${i}: \${write.current(both[0].values[i]!)} and \${write.current(both[1].values[i]!)}\`); }, bubble = tip.current;
    const begin = () => { end?.(); end = !calm.matches && root.current && stage.current && host.current ? createDunes(root.current, stage.current, host.current, sand.crest, both, { step }) : null; }, fail = () => { end?.(); end = null; };
    begin(); bubble?.addEventListener('gg-tip', point); calm.addEventListener('change', begin); el?.addEventListener('gg-fail', fail);
    return () => { calm.removeEventListener('change', begin); bubble?.removeEventListener('gg-tip', point); el?.removeEventListener('gg-fail', fail); end?.(); };
  }, [key, unit, sand.src, sand.crest]);

  const area = (v: number[]) => \`M0 100 \${v.map((n, i) => \`L\${((i / steps) * 86).toFixed(2)} \${(100 - (n / top) * 96).toFixed(2)}\`).join(' ')} L100 100Z\`;
  return (
    <section ref={root} className={\`gg\${className ? \` \${className}\` : ''}\`} style={{ '--gg-pace': clamp(pace, 1.5, 5), ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="gg-stage">
        <svg className="gg-still" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={area(a.values)} fill="#d9812f" /><path d={area(b.values)} fill="#4a3440" /></svg>
        <img className="gg-sand" src={sand.src} srcSet={sand.srcSet} sizes="100vw" alt="" crossOrigin="anonymous" onError={again} />
        <div ref={host} className="gg-canvas" aria-hidden="true" />
        <div className="gg-head">
          <h2 id={\`\${id}t\`}>{title}</h2>{text && <p>{text}</p>}
          <p className="gg-big"><strong ref={big}>{format(a.values[steps]!)}</strong><span>{a.label}</span></p>
          <p className="gg-small"><strong ref={small}>{format(b.values[steps]!)}</strong><span>{b.label}</span></p>
        </div>
        <p ref={tip} className="gg-tip" aria-hidden="true" />
        <div className="gg-foot">
          <label className="gg-axis"><span>{unit} <b ref={count}>{steps}</b></span><input ref={axis} type="range" min={0} max={steps} step={1} defaultValue={steps} onInput={() => { held.current = performance.now(); }} /></label>
          {action && <a href={action.href}>{action.label}</a>}
          {note && <p className="gg-note">{note}</p>}
        </div>
      </div>
    </section>
  );
}

export default GrainByGrain;
`;export{e as default};