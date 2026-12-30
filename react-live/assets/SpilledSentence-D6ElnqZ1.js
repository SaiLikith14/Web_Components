var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './SpilledSentence.css';

/* ---------------------------------- Props --------------------------------- */

export interface Spill {
  src: string;
  srcSet?: string;
  alt: string;
  /** One short sentence, shown while the photo is on the page. */
  caption?: ReactNode;
  /** The part of the photo that always stays in view, from 0 to 1. */
  focus?: [x: number, y: number];
}

export interface SpilledSentenceProps {
  /** The sentence. Put square brackets around each word that spills a photo, such as "We climb into the [fog]". */
  sentence?: string;
  /** One photo for each word in brackets, in the same order. Three to six work best. */
  spills?: Spill[];
  action?: { label: string; href: string };
  /** Colours of the paper, the type, and the words in brackets. */
  colors?: [paper: string, type: string, word: string];
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => ({ src: \`https://images.unsplash.com/photo-\${id}?w=1600&q=78&auto=format&fit=max\`, srcSet: [900, 1600, 2200].map((w) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=78&auto=format&fit=max \${w}w\`).join(', ') });
const SPILLS: Spill[] = [
  { ...photo('1512895356176-c49e710676ac'), alt: 'Rows of tea on steep hills in the mist', caption: 'The hills are under cloud until ten. The tea likes it that way.', focus: [0.5, 0.6] },
  { ...photo('1593567052630-d40180a170f3'), alt: 'A hand holding two small tea leaves', caption: 'Two leaves and a bud. The rest of the plant is left alone.', focus: [0.6, 0.55] },
  { ...photo('1437315306147-0923bdb3fc12'), alt: 'Large round baskets full of green tea leaves', caption: 'One afternoon outside, turned by hand every half hour.' },
  { ...photo('1629440408433-a9e951bfbcd8'), alt: 'Water poured in a thin stream next to a black kettle', caption: 'Eighty degrees, never boiling. Boiling makes it bitter.', focus: [0.5, 0.6] },
  { ...photo('1587834323138-befbf2c33797'), alt: 'Tea poured into small bowls among dark leaves', caption: 'Small bowls, so that it is always hot. We keep pouring.', focus: [0.5, 0.45] },
];

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
const FRAGMENT = \`#version 300 es
precision highp float; const int LAYERS = 3;
uniform sampler2D uPhoto[LAYERS], uText; uniform vec4 uMap[LAYERS], uSpill[LAYERS], uLit; uniform vec3 uPaper, uType, uWord; uniform vec2 uSize, uHand; uniform float uDpr, uTime; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7; a *= .5; } return s; }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr, t = px / uSize; float unit = length(uSize); vec2 q = px / unit;
  float fibre = noise(px * vec2(.9, .16)) * .5 + noise(px * vec2(.13, .8) + 7.) * .5, wash = fbm(q * 3.), deep = fbm(q * 9. + 4.), fine = fbm(q * 46. + 11.);
  vec3 c = uPaper * (.965 + .05 * fibre) * mix(vec3(.985, .97, .94), vec3(1.01), wash); float cover = 0.;
  float steam = fbm(vec2(q.x * 5. + .5 * fbm(q * 4. + uTime * .05), q.y * 3.4 + uTime * .13)); steam = smoothstep(.48, .86, steam);
  for (int i = 0; i < LAYERS; i++) {
    vec4 s = uSpill[i]; if (s.z <= 0.) continue; float far = distance(px, s.xy) / unit, wide = s.z, ragged = (wash - .5) * .34 * smoothstep(0., .5, wide) + (deep - .5) * .12 * smoothstep(0., .12, wide) + (fine - .5) * .022;
    float e = wide - far + ragged, drops = smoothstep(.735, .75, noise(q * 38. + float(i) * 5.) * .7 + noise(q * 90.) * .3) * smoothstep(-.17, -.05, e) * step(.012, wide), m = max(smoothstep(-.0009, .0009, e), drops * .92), body = smoothstep(-.0009, .0009, e); // the tea runs into the paper
    vec2 uv = uMap[i].xy + t * uMap[i].zw + (vec2(fine, deep) - .5) * .05 * smoothstep(.09, 0., e); vec3 p; if (i == 0) p = texture(uPhoto[0], uv).rgb; else if (i == 1) p = texture(uPhoto[1], uv).rgb; else p = texture(uPhoto[2], uv).rgb;
    p *= mix(.74, 1.02, smoothstep(.35, .95, t.y)); p *= 1. / (1. + 1.5 * smoothstep(.14, .75, dot(p, vec3(.3, .5, .2))) * smoothstep(1.02, .62, t.y)) * (1. - .6 * smoothstep(.7, .95, t.y) * smoothstep(.75, .2, t.x)); // bright parts give way to the words p += vec3(.9, .93, .9) * steam * .13;
    vec3 tea = mix(vec3(.58, .33, .13), vec3(.26, .11, .035), smoothstep(.055, .0, e)); p = mix(p, uPaper * tea * (.8 + .35 * deep), smoothstep(.075, .0, e) * (1. - .55 * step(.999, s.w)) * .93); p *= 1. - .5 * smoothstep(.006, .0, e); // darkest where it dries
    c = mix(c, mix(c, c * vec3(.86, .74, .55), .75), smoothstep(-.035, -.004, e) * (1. - m)); // damp paper
    c = mix(c, p, m); cover = max(cover, body * smoothstep(-.001, .003, e));
  }
  vec2 w = texture(uText, t).rg; float lit = step(uLit.x, px.x) * step(px.x, uLit.z) * step(uLit.y, px.y) * step(px.y, uLit.w);
  vec3 plain = mix(uType, vec3(.98, .955, .9), cover), key = mix(uWord, mix(vec3(1., .88, .66), vec3(1., .7, .26), lit), cover);
  c = mix(c, plain, w.r); c = mix(c, key, w.g);
  o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .018, 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
interface Layer { i: number; x: number; y: number; grown: number; to: number }

function createSpill(root: HTMLElement, stage: HTMLElement, host: HTMLElement, options: { spills: Spill[]; colors: [string, string, string]; length: number }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s); }
  gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program) || 'The page could not be drawn'); return () => {}; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas);
  const places = new Map<string, WebGLUniformLocation | null>(), u = (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(program, n)); return places.get(n) ?? null; };
  gl.uniform1iv(u('uPhoto[0]'), [0, 1, 2]); gl.uniform1i(u('uText'), 3);
  const paint = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; ['uPaper', 'uType', 'uWord'].forEach((n, i) => { paint.fillStyle = options.colors[i]!; paint.fillRect(0, 0, 1, 1); const d = paint.getImageData(0, 0, 1, 1).data; gl.uniform3f(u(n), d[0]! / 255, d[1]! / 255, d[2]! / 255); });
  const stop = new AbortController(), { signal } = stop, { spills } = options, line = stage.querySelector('h2')!, words = Array.from(line.querySelectorAll<HTMLElement>('span')), keys = words.filter((w) => w.dataset.spill !== undefined), figures = Array.from(stage.querySelectorAll<HTMLElement>('figure')), imgs = figures.map((f) => f.querySelector('img')!);
  const photos: (WebGLTexture | null)[] = spills.map(() => null), text = gl.createTexture();
  let W = 1, H = 1, dpr = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, active = -2, pointed = -1, at = -1, layers: Layer[] = [], rects: DOMRect[] = [], shift = 0;
  const hand = { x: 0, y: 0, tx: 0, ty: 0 };

  const upload = () => { // one photo a frame
    const i = imgs.findIndex((m, k) => !photos[k] && m.complete && m.naturalWidth && !m.dataset.failed); if (i < 0) return; const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgs[i]!); } catch { imgs[i]!.dataset.failed = ''; gl.deleteTexture(t); return; }
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.MIRRORED_REPEAT); photos[i] = t;
  };
  /** Copies the sentence, exactly where the browser put it, into a picture for the shader. */
  const write = () => {
    const css = getComputedStyle(line), base = stage.getBoundingClientRect(), pen = document.createElement('canvas').getContext('2d')!; pen.canvas.width = canvas.width; pen.canvas.height = canvas.height; pen.fillStyle = '#000'; pen.fillRect(0, 0, canvas.width, canvas.height); pen.scale(canvas.width / W, canvas.height / H); pen.globalCompositeOperation = 'lighter';
    pen.font = \`\${css.fontWeight} \${css.fontSize} \${css.fontFamily}\`; pen.textBaseline = 'alphabetic'; if ('letterSpacing' in pen) pen.letterSpacing = css.letterSpacing; const m = pen.measureText('x'), up = m.fontBoundingBoxAscent, down = m.fontBoundingBoxDescent;
    words.forEach((w) => { const r = w.getBoundingClientRect(); pen.fillStyle = w.dataset.spill === undefined ? '#f00' : '#0f0'; pen.fillText(w.textContent ?? '', r.left - base.left, r.top - base.top + (r.height - up - down) / 2 + up); });
    rects = keys.map((w) => { const r = w.getBoundingClientRect(); return new DOMRect(r.left - base.left, r.top - base.top, r.width, r.height); });
    gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, text); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pen.canvas); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  };
  const size = () => { W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); root.style.height = \`\${Math.round(H * (1 + spills.length * 0.75 * options.length))}px\`; write(); run(); };

  const choose = (i: number) => {
    if (i === active) return; active = i; figures.forEach((f, k) => { f.dataset.on = String(k === i); }); keys.forEach((k, n) => { k.dataset.on = String(n === i); });
    if (i < 0) { layers.forEach((l) => { l.to = 0; }); return; }
    const old = layers.find((l) => l.i === i), r = rects[i]; if (old && layers[layers.length - 1] === old) { old.to = 1; return; }
    if (old) layers = layers.filter((l) => l !== old); if (layers.length >= 3) layers.shift(); if (r) layers.push({ i, x: r.x + r.width / 2, y: r.y + r.height / 2, grown: 0, to: 1 });
  };
  const map = (i: number) => { const m = imgs[i]!, f = spills[i]!.focus ?? [0.5, 0.5], k = Math.max(W / m.naturalWidth, H / m.naturalHeight) * (1.1 + 0.03 * Math.sin(time * 0.23 + i)), w = W / (m.naturalWidth * k), h = H / (m.naturalHeight * k); return [clamp(f[0] - w / 2 + hand.x * 0.018, 0, 1 - w), clamp(f[1] - h / 2 + hand.y * 0.018, 0, 1 - h), w, h] as const; };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.04); before = now; frame = 0; time += dt; upload();
    if (root.dataset.begun === undefined) root.dataset.begun = '';
    const b = root.getBoundingClientRect(), p = clamp(-b.top / Math.max(1, b.height - H)); if (Math.abs(p - shift) > 0.02) { pointed = -1; shift = p; } at = p < 0.05 ? -1 : Math.min(spills.length - 1, Math.floor(((p - 0.05) / 0.95) * spills.length));
    choose(pointed >= 0 ? pointed : at);
    if (active < 0 && !layers.length && time > 1 && rects[0] && photos[0]) layers.push({ i: 0, x: rects[0].x + rects[0].width / 2, y: rects[0].y + rects[0].height / 2, grown: 0, to: 0.15 }); // a first drop invites to go on
    if (active < 0) layers.forEach((l, n) => { l.to = n === 0 && l.i === 0 ? 0.15 + 0.01 * Math.sin(time * 1.4) : 0; });
    layers.forEach((l) => { if (!photos[l.i]) return; const d = l.to - l.grown; l.grown += clamp(d * dt * 5, -dt * 0.8, dt * (0.42 + l.grown * 0.35)); }); layers = layers.filter((l) => l.to > 0 || l.grown > 0.02);
    const top = layers[layers.length - 1]; if (top && top.grown > 0.995 && layers.length > 1) layers = [top];
    const k = 1 - Math.exp(-dt * 4); hand.x += (hand.tx - hand.x) * k; hand.y += (hand.ty - hand.y) * k;
    const spill = new Float32Array(12), maps = new Float32Array(12); layers.forEach((l, n) => { if (!photos[l.i]) return; gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, photos[l.i]!); const wide = Math.pow(l.grown, 1.7) * 1.42; spill.set([l.x, l.y, wide, l.grown], n * 4); maps.set(map(l.i), n * 4); });
    gl.uniform4fv(u('uSpill[0]'), spill); gl.uniform4fv(u('uMap[0]'), maps); const r = active >= 0 ? rects[active] : undefined; gl.uniform4f(u('uLit'), r ? r.x - 4 : -1, r ? r.y : -1, r ? r.right + 4 : -1, r ? r.bottom : -1); gl.uniform2f(u('uSize'), W, H); gl.uniform1f(u('uDpr'), dpr); gl.uniform1f(u('uTime'), time % 600); gl.drawArrays(gl.TRIANGLES, 0, 3); root.dataset.dark = String(!!top && active >= 0 && (top.grown > 0.62 || layers.some((l) => l.grown > 0.9))); run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }

  root.dataset.live = '';
  keys.forEach((k, i) => { k.addEventListener('pointerenter', () => { pointed = i; }, { signal }); k.addEventListener('click', () => { pointed = i; }, { signal }); });
  line.addEventListener('pointerleave', () => { pointed = -1; }, { signal });
  stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); hand.tx = (e.clientX - r.left) / W - 0.5; hand.ty = (e.clientY - r.top) / H - 0.5; }, { signal, passive: true });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { imgs.forEach((i) => { i.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); size(); document.fonts?.addEventListener('loadingdone', size, { signal }); document.fonts?.ready.then(() => { if (!dead) size(); });
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.removeProperty('height'); for (const k of ['live', 'begun', 'dark']) delete root.dataset[k]; [...figures, ...keys].forEach((f) => { delete f.dataset.on; }); };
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

const COLORS: [string, string, string] = ['#f3ead6', '#1f2a20', '#a8401a'];

export function SpilledSentence({ sentence = 'We climb into the [fog], pick only the top two [leaves], dry them in the [sun], wait for the [water] and hand you the [cup].', spills = SPILLS, action = { label: 'Taste the spring harvest', href: '#harvest' }, colors = COLORS, length = 1, className, style }: SpilledSentenceProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify([sentence, spills.map((s) => [s.src, s.focus]), colors]);
  useEffect(() => {
    if (calm || !spills.length || !root.current || !stage.current || !host.current) return;
    return createSpill(root.current, stage.current, host.current, { spills, colors, length: clamp(length, 0.5, 4) });
    // \`key\` stands for the words, the photos and the colours
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);
  // "[fog]," becomes a word that spills and a comma that stays with it
  let n = 0; const words = sentence.trim().split(/\\s+/).map((w) => { const m = /^(.*?)\\[(.+?)\\](.*)$/.exec(w); return m && n < spills.length ? { before: m[1], word: m[2]!, after: m[3], spill: n++ } : { word: w.replace(/[[\\]]/g, '') }; });

  return (
    <section ref={root} className={['ss', className].filter(Boolean).join(' ')} style={{ '--_paper': colors[0], '--_type': colors[1], '--_word': colors[2], ...style } as CSSProperties}>
      <div ref={stage} className="ss-stage">
        <div ref={host} className="ss-view" aria-hidden="true" />
        <h2>{words.map((w, i) => <b key={i}>{w.before && <span>{w.before}</span>}<span data-spill={w.spill}>{w.word}</span>{w.after && <span>{w.after}</span>}{i < words.length - 1 && ' '}</b>)}</h2>
        <div className="ss-foot">
          <div className="ss-photos">{spills.map((s) => <figure key={s.src}><img src={s.src} srcSet={s.srcSet} sizes="100vw" alt={s.alt} crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} />{s.caption && <figcaption>{s.caption}</figcaption>}</figure>)}</div>
          {action && <a href={action.href}>{action.label}</a>}
        </div>
      </div>
    </section>
  );
}

export default SpilledSentence;
`;export{e as default};