var e=`'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type ReactNode, type SyntheticEvent } from 'react';
import './WaxSeal.css';

/* ---------------------------------- Props --------------------------------- */

export interface WaxSealProps {
  title?: string;
  text?: ReactNode;
  /** Gets the address. Return a promise, and the stamp waits for it. Throw an error to show its message. */
  onSubmit?: (email: string) => void | Promise<void>;
  words?: { label: string; placeholder: string; button: string; wait: string; done: string; thanks: string; again: string; wrong: string };
  /** Small print below the form, for example a link to your privacy page. */
  note?: ReactNode;
  /** Colours of the wax and the table. */
  wax?: string;
  table?: string;
  className?: string;
  style?: CSSProperties;
}

const WORDS = { label: 'Your email address', placeholder: 'you@example.com', button: 'Seal it', wait: 'One moment', done: 'Signed and sealed', thanks: 'Your first letter leaves on Friday.', again: 'Write another', wrong: 'That address looks incomplete.' };
const VALID = /^\\S+@\\S+\\.\\S{2,}$/;

/* ---------------------------------- Shader --------------------------------- */

const VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }\`;
/* All lengths are in widths of the photo. The light comes from the top left, as in the photo. */
const FRAGMENT = \`#version 300 es
precision highp float;
uniform sampler2D uPhoto, uLetter; uniform vec2 uSize, uMid; uniform float uDpr, uWide, uTilt, uTime, uPool, uPress, uCool; uniform vec4 uStamp; uniform vec3 uWax, uTable; out vec4 o;
const vec2 SEAL = vec2(.491, .347); const float R = .083;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float line(vec2 p, vec2 a, vec2 b) { vec2 d = normalize(b - a); return dot(p - a, vec2(d.y, -d.x)); }
// Below zero inside the flap.
float flap(vec2 p) { float d = max(max(line(p, vec2(.489, .375), vec2(.167, .137)), line(p, vec2(.820, .133), vec2(.500, .369))), max(line(p, vec2(.167, .137), vec2(.1445, .073)), line(p, vec2(.8475, .066), vec2(.820, .133)))); return max(d, p.y - .3600); }
float edge(vec2 q) { float a = atan(q.y, q.x); return 1. + .075 * sin(a * 2. + 1.3) + .05 * sin(a * 3. - .6) + .035 * sin(a * 5. + 2.) + .02 * sin(a * 9.); }
// Height of the wax at q, in radii of the seal.
float wax(vec2 q) {
  float r = length(q), grown = uPool * (1. + .1 * uPress), b = edge(q) * grown, d = b - r; if (d <= 0.) return 0.; float h = .17 * sqrt(clamp(1. - pow(1. - clamp(d / .3, 0., 1.), 2.), 0., 1.)) * smoothstep(0., .35, uPool); h += .012 * noise(q * 5.) + .006 * noise(q * 17.);
  float die = smoothstep(.79, .735, r), rim = exp(-pow((r - .84) / .07, 2.)); float inner = .055 + .035 * smoothstep(.02, .0, abs(r - .655) - .012) + .032 * smoothstep(.03, .0, length(vec2(mod(atan(q.y, q.x) * 6.3662 + .5, 1.) - .5, (r - .71) * 9.) * vec2(.11, .11)) - .012);
  vec2 t = q / 1.12 + .5; float ink = (t.x > 0. && t.x < 1. && t.y > 0. && t.y < 1.) ? texture(uLetter, t).r : 0.; inner += .12 * ink; return mix(h, mix(h + .05 * rim, inner, die), uPress); }
void main() {
  vec2 s = (vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr - uMid) / uWide; float c0 = cos(uTilt), s0 = sin(uTilt); vec2 p = mat2(c0, -s0, s0, c0) * s + vec2(.49, .32); float px = 1. / (uWide * uDpr);
  // The table: paper from the upper edge of the photo, repeated and coloured.
  vec2 far = p * 1.0, tile = vec2(abs(mod(far.x, 2.) - 1.), abs(mod(far.y, .11) - .055) + .004); vec3 paper = pow(texture(uPhoto, tile * vec2(1., 1.5)).rgb, vec3(2.2)); vec3 real = pow(texture(uPhoto, clamp(p, vec2(.01), vec2(.99, .657)) * vec2(1., 1.5)).rgb, vec3(2.2));
  float inside = min(min(p.x - .02, .98 - p.x), min(p.y - .012, .648 - p.y)); paper = mix(paper, real, smoothstep(0., .05, inside)); float lum = dot(paper, vec3(.3, .5, .2)); vec3 c = uTable * pow(lum / .46, 1.25);
  // The envelope.
  float e = min(min(p.x - .1425, .8505 - p.x), min(p.y - mix(.0712, .067, p.x), .5700 - p.y)), body = smoothstep(-px, px, e); vec3 env = real; float f = flap(p), under = smoothstep(-px, px * 1.5, f);
  // Pressing the flap down takes its long shadow away.
  vec3 plain = pow(texture(uPhoto, vec2(p.x, .50 + abs(mod(p.y * .9, .12) - .06)) * vec2(1., 1.5)).rgb, vec3(2.2)) * mix(1.12, .98, p.y / .57); vec2 back = p - vec2(.008, .013); float tight = .5 * smoothstep(.014, -.004, flap(back)); env = mix(env, plain * (1. - tight), under * uCool * smoothstep(.146, .16, p.x) * smoothstep(.846, .83, p.x)); c = mix(c, env * vec3(1.1, 1.02, 1.05), body);
  // The wax and its shadow.
  vec2 q = (p - SEAL) / R; float a = -.12; vec2 k = mat2(cos(a), -sin(a), sin(a), cos(a)) * q; vec2 L = normalize(vec2(-.62, -.78)); if (uPool > .01) {
    vec2 z = k + L * .13; float sh = edge(z) * uPool * (1. + .1 * uPress) - length(z); c *= 1. - .62 * smoothstep(-.10, .16, sh); float w = edge(k) * uPool * (1. + .1 * uPress) - length(k), cover = smoothstep(-px / R, px / R, w); if (cover > 0.) {
      float g = .012, h = wax(k); vec2 n2 = vec2(wax(k + vec2(g, 0.)) - wax(k - vec2(g, 0.)), wax(k + vec2(0., g)) - wax(k - vec2(0., g))) / (2. * g); vec3 n = normalize(vec3(-n2 * 1.25, 1.)); vec3 l = normalize(vec3(L, .85)); float dif = max(0., dot(n, l)); vec3 v = vec3(0., 0., 1.), hv = normalize(l + v); float hot = 1. - uPress;
      float ao = clamp(.55 + (h - (wax(k + .06) + wax(k - .06) + wax(k + vec2(.06, -.06)) + wax(k - vec2(.06, -.06))) * .25) * 7., .35, 1.25); vec3 m = uWax * (.16 + 1.15 * dif) * ao; m += uWax * vec3(1.4, .5, .4) * .22 * smoothstep(.16, .0, w); float gloss = mix(70., 190., hot); m += vec3(1., .9, .84) * pow(max(0., dot(n, hv)), gloss) * mix(.5, 1.5, hot); m += vec3(1., .75, .7) * .13 * pow(max(0., dot(n, normalize(vec3(.5, -.7, .75)))), 14.); m *= .93 + .12 * noise(k * 40.); c = mix(c, m, cover); } }
  // The stamp from above: a brass plate, a turned wooden handle, and a shadow that comes closer as it goes down.
  vec2 u = (p - uStamp.xy) / R; float up = uStamp.z, grow = 1. + up * .16; vec2 off = u - vec2(.62, .78) * (.16 + up * 1.5); float soft = .10 + up * .5; c *= 1. - .66 * smoothstep(.92 + soft, .92 - soft, length(off)) * uStamp.w; u /= grow; float r = length(u); if (r < 1. && uStamp.w > .01) {
    float ang = atan(u.y, u.x); vec3 m; float side = dot(u / max(r, .001), L); if (r > .70) { float b = (r - .85) / .15; vec3 n = normalize(vec3(u / r * b * .95, 1.)); float dif = max(0., dot(n, normalize(vec3(L, .8)))); float ring = .5 + .5 * sin(r * 260.); m = vec3(.78, .47, .13) * (.16 + dif * .95) + vec3(1., .86, .5) * pow(max(0., dot(n, normalize(vec3(L, 2.2)))), 60.) * .9; m *= .9 + .16 * ring; m += vec3(1., .85, .5) * .28 * pow(max(0., cos(ang * 2. + .9)), 18.); m *= smoothstep(.69, .75, r); }
    else { float t = r / .70, dome = t < .82 ? t * .92 : mix(.75, 1.5, (t - .82) / .18); vec3 n = normalize(vec3(u / max(r, .001) * dome, .9)); float dif = max(0., dot(n, normalize(vec3(L, .75)))); float grain = noise(vec2(u.x * 5. + noise(u * 3.) * 2., u.y * 46.)); vec3 wood = mix(vec3(.17, .052, .022), vec3(.36, .13, .05), grain); m = wood * (.18 + 1.35 * dif); m += vec3(1., .9, .8) * pow(max(0., dot(n, normalize(vec3(L, 1.75)))), 90.) * .75; m *= 1. - .5 * smoothstep(.02, .0, abs(t - .82) - .008); m *= smoothstep(1., .955, t); }
    c = mix(c, m, smoothstep(1., 1. - 2.5 * px / R, r) * uStamp.w); }
  vec2 y = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr / uSize; c *= 1.06 - .42 * smoothstep(.45, 1.15, length((y - vec2(.58, .42)) * vec2(1., .95))); c = c * 1.12 / (1. + c * .22); o = vec4(pow(max(c, 0.), vec3(1. / 2.2)) + (hash(gl_FragCoord.xy) - .5) / 255., 1.);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), smooth = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const REST = [0.77, 0.49] as const, SEAL = [0.491, 0.347] as const;

function createSeal(root: HTMLElement, host: HTMLElement, spot: HTMLElement, options: { wax: string; table: string; calm: boolean }) {
  const canvas = document.createElement('canvas'), context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!context) return null; const gl: WebGL2RenderingContext = context;
  const program = gl.createProgram(); for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); gl.deleteShader(s); } gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray()); host.append(canvas); const names = new Map<string, WebGLUniformLocation | null>(), at = (n: string) => { if (!names.has(n)) names.set(n, gl.getUniformLocation(program, n)); return names.get(n) ?? null; };
  const { calm } = options, img = host.querySelector('img')!, stop = new AbortController(), { signal } = stop, pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; for (let i = 0; i < 2; i++) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255])); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v); } gl.uniform1i(at('uPhoto'), 0); gl.uniform1i(at('uLetter'), 1);
  ([['uWax', options.wax], ['uTable', options.table]] as const).forEach(([n, color]) => { pen.fillStyle = color; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; gl.uniform3f(at(n), (d[0]! / 255) ** 2.2, (d[1]! / 255) ** 2.2, (d[2]! / 255) ** 2.2); });
  let frame = 0, before = 0, pool = 0, goal = 0.42, sealing = -1, seal = 0, loaded = false, visible = false, dead = false, fresh = true, landed: (() => void) | null = null, letter = 'A'; const stamp = { x: REST[0] as number, y: REST[1] as number, z: 0, on: 1 };

  const write = () => { const css = getComputedStyle(root.querySelector('h2')!), c = pen.canvas; c.width = c.height = 512; pen.fillStyle = '#000'; pen.fillRect(0, 0, 512, 512); pen.filter = 'blur(5px)'; pen.fillStyle = '#fff'; pen.textAlign = 'center'; pen.textBaseline = 'alphabetic'; pen.font = \`\${css.fontWeight} 350px \${css.fontFamily}\`; const m = pen.measureText(letter); pen.fillText(letter, 256 + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, 256 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); pen.filter = 'none'; gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); fresh = true; run(); };
  const size = () => { const W = Math.max(1, root.clientWidth), H = Math.max(1, root.clientHeight), dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))), a = root.getBoundingClientRect(), b = spot.getBoundingClientRect(); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(at('uSize'), W, H); gl.uniform1f(at('uDpr'), dpr); gl.uniform2f(at('uMid'), b.left - a.left + b.width / 2, b.top - a.top + b.height / 2); gl.uniform1f(at('uWide'), Math.min(b.width / 0.74, b.height / 0.57)); gl.uniform1f(at('uTilt'), -0.075); fresh = true; run(); };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; if (!loaded && img.complete && img.naturalWidth) { loaded = true; gl.activeTexture(gl.TEXTURE0); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } catch { finish(); return; } fresh = true; }
    let busy = false; if (loaded) { const d = goal - pool; if (Math.abs(d) > 0.0005) { pool = calm ? goal : pool + d * (1 - Math.exp(-dt * 4)); busy = true; } }
    if (sealing >= 0) { // Fly over, press, wait, lift, go back.
      sealing = calm ? 9 : sealing + dt; const t = sealing, go = smooth(t / 0.75), down = smooth((t - 0.72) / 0.22), lift = smooth((t - 1.65) / 0.35), home = smooth((t - 1.85) / 0.9); stamp.x = REST[0] + (SEAL[0] - REST[0]) * (go - home); stamp.y = REST[1] + (SEAL[1] - REST[1]) * (go - home) - Math.sin(Math.PI * clamp(go - home)) * 0.03; stamp.z = Math.min(1, smooth(t / 0.4) * (1 - down) + lift * (1 - smooth((t - 2.35) / 0.4))); seal = smooth((t - 0.84) / 0.14); if (t > 1.95 && landed) { const f = landed; landed = null; f(); } if (t > 2.85) { sealing = -1; stamp.x = REST[0]; stamp.y = REST[1]; stamp.z = 0; } busy = true; }
    if (busy || fresh) { fresh = false; gl.uniform1f(at('uPool'), pool); gl.uniform1f(at('uPress'), seal); gl.uniform1f(at('uCool'), seal); gl.uniform4f(at('uStamp'), stamp.x, stamp.y, stamp.z, stamp.on); gl.drawArrays(gl.TRIANGLES, 0, 3); if (loaded) root.dataset.begun = ''; } if (busy || !loaded) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = ''; img.addEventListener('load', run, { signal }); document.fonts.addEventListener('loadingdone', () => { write(); size(); }, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root); const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { img.loading = 'eager'; soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root); const watch = new ResizeObserver(size); watch.observe(root); watch.observe(spot); write(); size();
  function finish() { if (dead) return; dead = true; landed?.(); landed = null; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); delete root.dataset.live; delete root.dataset.begun; } canvas.addEventListener('webglcontextlost', finish);
  return {
    /** 0 is a first drop, 1 is enough wax for the stamp. */
    pour(v: number) { goal = 0.42 + 0.58 * clamp(v); run(); },
    stamp(l: string) { letter = l; write(); goal = 1; sealing = 0; return new Promise<void>((ok) => { landed = ok; run(); if (!visible || document.hidden) setTimeout(() => { if (landed) { sealing = 9; landed = null; ok(); } }, 2500); }); },
    clear() { seal = 0; sealing = -1; pool = 0; goal = 0.42; fresh = true; run(); }, destroy() { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function WaxSeal({ title = 'One real letter a month', text = 'Stories from the workshop, written slowly. No offers, no countdowns.', onSubmit, words = WORDS, note, wax = '#c4121a', table = '#0f5a48', className, style }: WaxSealProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), spot = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null), thanks = useRef<HTMLHeadingElement>(null), seal = useRef<ReturnType<typeof createSeal>>(null), id = useId(), [calm, setCalm] = useState(false), [email, setEmail] = useState(''), [state, setState] = useState<'open' | 'busy' | 'done'>('open'), [error, setError] = useState(''), alive = useRef(true);
  useEffect(() => { alive.current = true; const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => { alive.current = false; q.removeEventListener('change', set); }; }, []);
  useEffect(() => { if (!root.current || !host.current || !spot.current) return; seal.current = createSeal(root.current, host.current, spot.current, { wax, table, calm }); return () => { seal.current?.destroy(); seal.current = null; }; }, [wax, table, calm]);
  useEffect(() => { if (state === 'open') seal.current?.pour(VALID.test(email) ? 1 : Math.min(0.8, email.length / 22)); }, [email, state]);

  const send = async (e: FormEvent) => {
    e.preventDefault(); if (state !== 'open') return; const mail = email.trim(); if (!VALID.test(mail)) { setError(words.wrong); input.current?.focus(); return; } setError(''); setState('busy');
    try { await onSubmit?.(mail); await seal.current?.stamp(mail[0]!.toUpperCase()); if (!alive.current) return; setState('done'); requestAnimationFrame(() => thanks.current?.focus({ preventScroll: true })); } catch (x) { if (!alive.current) return; setState('open'); setError(x instanceof Error && x.message ? x.message : words.wrong); }
  };
  const reset = () => { seal.current?.clear(); setEmail(''); setState('open'); requestAnimationFrame(() => input.current?.focus()); };

  return (
    <section ref={root} className={['ws', className].filter(Boolean).join(' ')} style={{ '--_table': table, ...style } as CSSProperties}>
      <div ref={host} className="ws-view" aria-hidden="true"><img src="https://images.unsplash.com/photo-1554894872-4e447dadac68?w=2400&q=84&auto=format" alt="" crossOrigin="anonymous" loading="lazy" decoding="async" onError={again} /></div>
      <div className="ws-words"><h2>{title}</h2>{text && <p>{text}</p>}</div>
      <div ref={spot} className="ws-spot" aria-hidden="true" />
      <div className="ws-form">
        {state === 'done' ? <><h3 ref={thanks} tabIndex={-1}>{words.done}</h3><p>{words.thanks}</p><button type="button" className="ws-quiet" onClick={reset}>{words.again}</button></> : (
          <form noValidate onSubmit={send}>
            <label htmlFor={id}>{words.label}</label>
            <div><input ref={input} id={id} type="email" name="email" autoComplete="email" placeholder={words.placeholder} value={email} readOnly={state === 'busy'} aria-invalid={!!error} aria-describedby={error ? \`\${id}e\` : undefined} onChange={(e) => { setEmail(e.target.value); setError(''); }} /><button type="submit" aria-disabled={state === 'busy'}>{state === 'busy' ? words.wait : words.button}</button></div>
            <p id={\`\${id}e\`} className="ws-error" role="alert">{error}</p>
            {note && <small>{note}</small>}
          </form>
        )}
      </div>
    </section>
  );
}

export default WaxSeal;
`;export{e as default};