var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './CoverStories.css';

export interface Issue {
  title: string; text: ReactNode; link: { label: string; href: string };
  /** Upright photo that allows use from other sites (CORS). */
  photo: string;
  /** Colour of the table under this issue, six hex digits. */
  table: string;
  /** Colour of the letters on the cover. */
  ink?: string;
  /** Small line on the cover, such as a month. */
  date: string;
}

export interface CoverStoriesProps {
  heading?: ReactNode;
  /** Name of the magazine, printed large on every cover. Four to eight letters. */
  masthead?: string;
  /** Three to seven issues, newest first. */
  issues?: Issue[];
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=1000&h=1280&q=82&auto=format&fit=crop\`;
const ISSUES: Issue[] = [
  { title: 'The pink houses nobody planned', text: 'A street painted itself, one neighbour at a time. We asked who started it, and got eleven different answers.', link: { label: 'Read the pink issue', href: '#pink' }, photo: photo('1655841251398-c4133f836680'), table: '#e9b23c', date: 'Winter' },
  { title: 'Forty flats and one yellow window', text: 'Everyone in the block has the same frame, except for the fourth floor. She will not tell us why.', link: { label: 'Read the window issue', href: '#window' }, photo: photo('1583336490127-4f08ed1e93dd'), table: '#d9543a', date: 'Autumn', ink: '#17324a' },
  { title: 'What stays when the roof goes', text: 'A white wall, a red wall and a lot of sky. The architect calls it finished, the client calls it cold.', link: { label: 'Read the open issue', href: '#open' }, photo: photo('1786862547408-251e5796c384'), table: '#3d7f86', date: 'Summer', ink: '#c92f1b' },
  { title: 'Built at night, seen by day', text: 'The crew worked from ten to five, so that the market below could open. Nobody noticed until it was there.', link: { label: 'Read the night issue', href: '#night' }, photo: photo('1624012040556-c47bc555c39e'), table: '#e88fa6', date: 'Spring' },
  { title: 'One wall, nine kinds of blue', text: 'The painter mixed a new bucket every morning and never matched the last one. In the evening sun you can count the days.', link: { label: 'Read the first issue', href: '#first' }, photo: photo('1537159698438-a3f68d9a4e03'), table: '#9cc46c', date: 'Winter' },
];
const FACE = "'Fjalla One', Impact, sans-serif", BODY = "'Cantarell', 'Helvetica Neue', Arial, sans-serif";

/* ---------------------------------- Drawing --------------------------------- */

// The table is z = 0, x to the right, y away from us, and a magazine is one unit wide.
const LIGHT = 'const vec3 L = vec3(-.4397, .4797, .7593), LU = vec3(.7372, .6757, 0.), LV = vec3(-.5131, .5598, -.6508); vec3 toLight(vec3 p) { return vec3(dot(p, LU), dot(p, LV), dot(p, L)) / 3.2; }';
const SHAPE = \`uniform vec4 uPlace; uniform vec3 uFly; uniform float uTall;
// uPlace: x, y, z, turn. uFly: curl, roll, thickness.
void shape(vec3 at, vec3 face, out vec3 p, out vec3 n) {
  vec2 u = normalize(vec2(.80, -.60)); vec2 q = at.xy * vec2(1., uTall); float s = dot(q, u) + .5 * u.x - .5 * uTall * u.y, k = max(abs(uFly.x), 1e-4), a = k * s, side = dot(q, vec2(-u.y, u.x)); vec2 along = vec2(sin(a) / k, (1. - cos(a)) / k); float start = .5 * u.x - .5 * uTall * u.y; vec3 nn = vec3(-sin(a) * u, cos(a)); p = vec3(u * (along.x - start) + vec2(-u.y, u.x) * side, along.y) + nn * at.z * uFly.z; vec3 t = vec3(cos(a) * u, sin(a)); n = nn * face.z + t * dot(face.xy, u) + vec3(-u.y, u.x, 0.) * dot(face.xy, vec2(-u.y, u.x));
  float c = cos(uFly.y), i = sin(uFly.y); p = vec3(c * p.x + i * p.z, p.y, -i * p.x + c * p.z); n = vec3(c * n.x + i * n.z, n.y, -i * n.x + c * n.z); c = cos(uPlace.w); i = sin(uPlace.w); p = vec3(c * p.x - i * p.y, i * p.x + c * p.y, p.z) + uPlace.xyz; n = vec3(c * n.x - i * n.y, i * n.x + c * n.y, n.z);
}\`;
const DEPTH_V = \`#version 300 es
in vec3 at, aFace; \${LIGHT} \${SHAPE} void main() { vec3 p, n; shape(at, aFace, p, n); vec3 l = toLight(p); gl_Position = vec4(l.xy, -l.z, 1.); }\`;
const DEPTH_F = \`#version 300 es
precision highp float; void main() {}\`;
const VERTEX = \`#version 300 es
in vec3 at, aFace; uniform vec4 uCam; uniform vec2 uLens; \${SHAPE} out vec3 vP, vN, vAt; out vec3 vFace;
void main() { vec3 p, n; shape(at, aFace, p, n); vP = p; vN = n; vAt = at; vFace = aFace; vec3 e = p - vec3(0., -uCam.y, uCam.x) ; float x = e.x, y = e.y * uCam.z + e.z * uCam.w, z = e.y * uCam.w - e.z * uCam.z; gl_Position = vec4(x * uLens.x, y * uLens.y, (z - 1.) / 11. * 2. * z - z, z); }\`;
const COMMON = \`#version 300 es
precision highp float; precision highp sampler2D; uniform sampler2D uShade; \${LIGHT}
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
// Soft where the thing is far above, sharp where it touches
float lit(vec3 p, vec3 n) { vec3 l = toLight(p + n * .006); vec2 uv = l.xy * .5 + .5; float here = .5 - l.z * .5, turn = hash(gl_FragCoord.xy) * 6.283, gap = 0., many = 0.; for (int i = 0; i < 12; i++) { float a = turn + float(i) * 2.399, r = sqrt((float(i) + .5) / 12.) * .035; float d = texture(uShade, uv + vec2(cos(a), sin(a)) * r).r; if (d < here - .0012) { gap += here - d; many++; } } if (many < .5) return 1.; float wide = clamp(gap / many * .42, .0014, .032), sum = 0.; for (int i = 0; i < 22; i++) { float a = turn + float(i) * 2.399, r = sqrt((float(i) + .5) / 22.) * wide; sum += step(here - .0012 - r * .10, texture(uShade, uv + vec2(cos(a), sin(a)) * r).r); } return sum / 22.; }
vec3 film(vec3 c) { c = c / (1. + c * .32) * 1.16; return pow(clamp(c, 0., 1.), vec3(.4545)); }\`;
const PAPER = \`\${COMMON} in vec3 vP, vN, vAt; in vec3 vFace; out vec4 o; uniform sampler2D uCover; uniform vec3 uBack, uTable; uniform vec4 uCam; uniform float uTall;
void main() {
  vec3 n = normalize(vN), eye = normalize(vec3(0., -uCam.y, uCam.x) - vP); if (dot(n, eye) < 0.) n = -n; vec3 c; float gloss = 0.;
  if (vFace.z > .5) { vec2 uv = vec2(vAt.x + .5, .5 - vAt.y); c = pow(texture(uCover, uv).rgb, vec3(2.2)); float fold = uv.x * 1000.; c *= 1. - .34 * exp(-pow((fold - 26.) / 5., 2.)) - .22 * exp(-fold / 7.); c += .05 * exp(-pow((fold - 38.) / 7., 2.)); gloss = 1.; }
  else if (vFace.z < -.5) { c = uBack; gloss = .7; }
  else if (vFace.x < -.5) { c = uBack * .9; gloss = .5; }
  else { float line = noise(vec2(vAt.z * 26., (vAt.x + vAt.y) * 3.)); c = vec3(.78, .76, .72) * (.62 + .5 * line); }
  float d = max(dot(n, L), 0.), s = d > 0. ? lit(vP, n) : 0.; vec3 sky = mix(uTable * .95, vec3(.80, .87, 1.), n.z * .5 + .5) * .42; vec3 col = c * (sky + vec3(1.18, 1.10, .98) * d * s * 1.05);
  vec3 r = reflect(-eye, n); float box = smoothstep(.34, .10, abs(r.x + .42 + r.y * .2)) * smoothstep(-.2, .5, r.z), fres = .03 + .4 * pow(1. - max(dot(n, eye), 0.), 4.); col += vec3(1., .98, .94) * (box * .10 + pow(max(dot(r, L), 0.), 60.) * .5 * s) * gloss * (.35 + fres * 5.); o = vec4(film(col), 1.);
}\`;
const TABLE_V = \`#version 300 es
in vec3 at; out vec2 vAt; void main() { vAt = at.xy * 2.; gl_Position = vec4(vAt, .9999, 1.); }\`;
const TABLE_F = \`\${COMMON} in vec2 vAt; out vec4 o; uniform vec4 uCam; uniform vec2 uLens; uniform vec3 uTable;
void main() { vec3 ray = vec3(vAt.x / uLens.x, vAt.y / uLens.y * uCam.z + uCam.w, vAt.y / uLens.y * uCam.w - uCam.z); vec3 e = vec3(0., -uCam.y, uCam.x); vec3 p = e + ray * (-e.z / ray.z); vec3 c = uTable * (.93 + .10 * noise(p.xy * 3.) + .05 * noise(p.xy * 90.)); float pool = exp(-dot(p.xy - vec2(-.5, .3), p.xy - vec2(-.5, .3)) * .16); c *= vec3(.80, .87, 1.) * .42 + vec3(1.18, 1.10, .98) * L.z * lit(p, vec3(0., 0., 1.)) * (.62 + .52 * pool); o = vec4(film(c) + (hash(gl_FragCoord.xy) - .5) * .010, 1.); }\`;

/* ------------------------------------ Stack --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (hex: string) => { const n = parseInt(hex.replace('#', ''), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => (v / 255) ** 2.2) as [number, number, number]; };
const TALL = 1.28, THICK = 0.03;

/** A flat box, with enough points to bend. */
function sheet() {
  const X = 34, Y = 42, points: number[] = [], add = (x: number, y: number, z: number, f: readonly number[]) => points.push(x, y, z, f[0]!, f[1]!, f[2]!), patch = (n: number, m: number, f: readonly number[], at: (u: number, v: number) => [number, number, number]) => { for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]] as const) add(...at((i + a) / n, (j + b) / m), f); };
  patch(X, Y, [0, 0, 1], (u, v) => [u - 0.5, v - 0.5, 1]); patch(X, Y, [0, 0, -1], (u, v) => [u - 0.5, v - 0.5, 0]); patch(X, 1, [0, -1, 0], (u, v) => [u - 0.5, -0.5, v]); patch(X, 1, [0, 1, 0], (u, v) => [u - 0.5, 0.5, v]); patch(Y, 1, [-1, 0, 0], (u, v) => [-0.5, u - 0.5, v]); patch(Y, 1, [1, 0, 0], (u, v) => [0.5, u - 0.5, v]); return new Float32Array(points);
}

/** The first of these colours that can be read everywhere on this part of the photo, or else the best one. */
function readable(x: CanvasRenderingContext2D, colors: string[], left: number, top: number, wide: number, tall: number) {
  const { data } = x.getImageData(left, top, Math.ceil(wide), Math.ceil(tall)), under: number[] = []; for (let i = 0; i < data.length; i += 4 * 97) under.push(0.2126 * (data[i]! / 255) ** 2.2 + 0.7152 * (data[i + 1]! / 255) ** 2.2 + 0.0722 * (data[i + 2]! / 255) ** 2.2);
  under.sort((a, b) => a - b); const ends = [under[Math.floor(under.length * 0.06)] ?? 0, under[Math.floor(under.length * 0.94)] ?? 1], rate = (hex: string) => { const [r, g, b] = rgb(hex), l = 0.2126 * r + 0.7152 * g + 0.0722 * b; return Math.min(...ends.map((e) => (Math.max(l, e) + 0.05) / (Math.min(l, e) + 0.05))); };
  return colors.find((c) => rate(c) >= 3) ?? [...colors].sort((a, b) => rate(b) - rate(a))[0]!;
}

/** Prints a cover: photo, name, date and the story. */
function print(img: HTMLImageElement | null, issue: Issue, masthead: string, number: number) {
  const c = document.createElement('canvas'), x = c.getContext('2d')!; c.width = 1000; c.height = 1280; x.fillStyle = issue.table; x.fillRect(0, 0, 1000, 1280); if (img?.naturalWidth) { const s = Math.max(1000 / img.naturalWidth, 1280 / img.naturalHeight), w = img.naturalWidth * s, h = img.naturalHeight * s; x.drawImage(img, (1000 - w) / 2, (1280 - h) / 2, w, h); }
  x.fillStyle = issue.ink ?? '#ffffff'; x.textBaseline = 'alphabetic'; const name = masthead.toUpperCase(); x.font = \`400 100px \${FACE}\`; x.letterSpacing = '-1px'; const size = Math.min(330, (100 * 900) / x.measureText(name).width); x.font = \`400 \${size}px \${FACE}\`; const m = x.measureText(name); x.fillText(name, 60 + (900 - m.width) / 2, 54 + m.actualBoundingBoxAscent); const under = 54 + m.actualBoundingBoxAscent + 48; x.letterSpacing = '0px'; x.font = \`700 30px \${BODY}\`; x.fillText(issue.date, 62, under); x.textAlign = 'right'; x.fillText(\`No. \${number}\`, 940, under); x.textAlign = 'left';
  x.font = \`400 78px \${FACE}\`; const lines: string[] = []; let line = ''; for (const w of issue.title.split(/\\s+/)) { const next = line ? \`\${line} \${w}\` : w; if (line && x.measureText(next).width > 620) { lines.push(line); line = w; } else line = next; } lines.push(line); x.fillStyle = readable(x, [issue.ink ?? '#ffffff', '#ffffff', '#15130f'], 62, 1224 - (lines.length - 1) * 88 - 70, Math.max(...lines.map((l) => x.measureText(l).width)), lines.length * 88); lines.forEach((l, i) => x.fillText(l, 62, 1224 - (lines.length - 1 - i) * 88)); return c;
}

function stack(root: HTMLElement, stage: HTMLElement, issues: Issue[], masthead: string) {
  const upright = window.matchMedia('(max-width: 759px), (max-aspect-ratio: 6/5)'), stop = new AbortController(), { signal } = stop, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const build = (vertex: string, fragment: string) => { const p = gl.createProgram(); gl.bindAttribLocation(p, 0, 'at'); gl.bindAttribLocation(p, 1, 'aFace'); for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null; const u: Record<string, WebGLUniformLocation | null> = {}; for (const k of ['uPlace', 'uFly', 'uTall', 'uCam', 'uLens', 'uShade', 'uCover', 'uBack', 'uTable']) u[k] = gl.getUniformLocation(p, k); return { p, u }; };
  const depth = build(DEPTH_V, DEPTH_F), paper = build(VERTEX, PAPER), table = build(TABLE_V, TABLE_F); if (!depth || !paper || !table) return null;
  const points = sheet(), body = gl.createVertexArray(), flat = gl.createVertexArray(); gl.bindVertexArray(body); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW); for (const i of [0, 1]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12); } gl.bindVertexArray(flat); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, -0.5, 0.5, 0, 0.5, 0.5, 0]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
  const MAP = 2048, shade = gl.createTexture(), dark = gl.createFramebuffer(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, shade); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, MAP, MAP, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v); gl.bindFramebuffer(gl.FRAMEBUFFER, dark); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shade, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
  const sharp = gl.getExtension('EXT_texture_filter_anisotropic'), imgs = [...root.querySelectorAll<HTMLImageElement>('.cs-photo')], parts = [...root.querySelectorAll<HTMLElement>('.cs-issue')], done = imgs.map(() => false), covers = issues.map(() => gl.createTexture()), n = issues.length, odd = issues.map((_, i) => ({ a: ((i * 0.618 + 0.21) % 1 - 0.5) * 0.17, x: ((i * 0.38 + 0.5) % 1 - 0.5) * 0.07, y: ((i * 0.77 + 0.1) % 1 - 0.5) * 0.07, b: ((i * 0.47 + 0.7) % 1 - 0.5) * 0.7 }));
  let W = 1, H = 1, frame = 0, before = 0, time = 0, born = false, start = 0, at = 0, visible = false, seen = false, dead = false, near = 0, over = false, low = 2.62, mid = 0.5, tone = rgb(issues[0]!.table), now_ = -1;

  const cover = (i: number) => { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, covers[i]!); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, print(imgs[i] ?? null, issues[i]!, masthead, n - i)); } catch { root.dispatchEvent(new Event('cs-fail')); return; } gl.generateMipmap(gl.TEXTURE_2D); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, a, v); if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8); };
  const develop = () => imgs.forEach((img, i) => { if (!done[i] && img.complete && img.naturalWidth) { done[i] = true; cover(i); } }), printAll = () => { if (!dead) issues.forEach((_, i) => cover(i)); };

  const draw = () => {
    const wide = !upright.matches, V = wide ? 1.98 : low, across = V * W / H, tilt = 0.34, D = 5.2, cam = [Math.cos(tilt) * D, Math.sin(tilt) * D, Math.cos(tilt), Math.sin(tilt)] as const, lens = [2 * D / across, 2 * D / V] as const, sx = wide ? -across * 0.10 : across * 0.02, sy = wide ? 0.02 : mid, dx = wide ? Math.min(-across * 0.5 + 0.10, sx - 1.12) : -across * 0.5 - 0.40, go = at * (n - 1), age = time - start;
    const all = issues.map((_, i) => { const f = ease((go - i - 0.20) / 0.62), arc = Math.sin(Math.PI * f), o = odd[i]!, late = clamp((age - (n - 1 - i) * 0.13) / 0.55), fall = born ? (1 - late) ** 2 * 2.2 : 3; const curl = 1.05 * arc ** 0.75 + (i === now_ && f < 0.02 ? near * 0.16 : 0) + fall * 0.12; return { place: [mix(sx + o.x, dx + o.y, f), mix(sy + o.y, sy + o.x * 2 - 0.05, f) + arc * 0.10, mix((n - 1 - i) * (THICK + 0.002), i * (THICK + 0.002), f) + arc * 0.55 * ease(f * 2.2) * ease((1 - f) * 2.2) + fall, mix(o.a, o.b * 0.6, f)] as const, fly: [curl, -arc * 0.20 * ease(f * 2) , THICK] as const, gone: f > 0.999 && !wide }; });
    const each = (u: Record<string, WebGLUniformLocation | null>, then?: (i: number) => void) => { gl.bindVertexArray(body); gl.uniform1f(u.uTall!, TALL); all.forEach((m, i) => { if (m.gone) return; gl.uniform4f(u.uPlace!, ...m.place); gl.uniform3f(u.uFly!, ...m.fly); then?.(i); gl.drawArrays(gl.TRIANGLES, 0, points.length / 6); }); };
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, dark); gl.viewport(0, 0, MAP, MAP); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(depth.p); each(depth.u);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.bindTexture(gl.TEXTURE_2D, shade); gl.useProgram(paper.p); gl.uniform1i(paper.u.uShade!, 0); gl.uniform1i(paper.u.uCover!, 1); gl.uniform4f(paper.u.uCam!, ...cam); gl.uniform2f(paper.u.uLens!, ...lens); gl.uniform3f(paper.u.uTable!, ...tone); gl.activeTexture(gl.TEXTURE1); each(paper.u, (i) => { gl.bindTexture(gl.TEXTURE_2D, covers[i]!); gl.uniform3f(paper.u.uBack!, ...rgb(issues[i]!.table)); });
    gl.useProgram(table.p); gl.bindVertexArray(flat); gl.uniform1i(table.u.uShade!, 0); gl.uniform4f(table.u.uCam!, ...cam); gl.uniform2f(table.u.uLens!, ...lens); gl.uniform3f(table.u.uTable!, ...tone); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const reach = () => Math.max(1, root.offsetHeight - stage.clientHeight), goal = () => clamp(-root.getBoundingClientRect().top / reach()), turn = (i: number) => window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + reach() * (i / Math.max(1, n - 1)), behavior: 'smooth' });
  const show = (i: number) => { if (i === now_) return; now_ = i; parts.forEach((p, k) => { p.toggleAttribute('data-on', k === i); }); };
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = clamp((now - before) / 1000, 0, 0.033); before = now; time += dt; develop(); if (!born && seen && (done[0] || time > 4)) { born = true; start = time; at = goal(); root.dataset.begun = ''; }
    at += (goal() - at) * (1 - Math.exp(-dt * 6)); show(Math.round(clamp(at) * (n - 1))); near += ((over ? 1 : 0) - near) * (1 - Math.exp(-dt * 7)); const to = rgb(issues[now_]!.table); tone = tone.map((v, i) => v + (to[i]! - v) * (1 - Math.exp(-dt * 3.2))) as [number, number, number]; draw(); wake();
  };
  const wake = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  /** On a phone the stack takes what the texts leave free. */
  const room = () => { const s = stage.getBoundingClientRect().top, top = root.querySelector('h2')!.getBoundingClientRect().bottom - s, end = root.querySelector('.cs-list')!.getBoundingClientRect().top - s, free = Math.max(90, end - top); low = Math.max((1.44 * H) / free, (1.14 * H) / W); mid = (0.5 - (top + free / 2) / H) * low; };
  const settle = () => { if (dead) return; room(); printAll(); };
  const measure = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; W = w; H = h; const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); room(); draw(); };

  canvas.addEventListener('webglcontextlost', () => root.dispatchEvent(new Event('cs-fail')), { signal }); root.dataset.live = ''; imgs.forEach((i) => { i.loading = 'eager'; }); stage.prepend(canvas); at = goal(); show(Math.round(at * (n - 1))); tone = rgb(issues[now_]!.table); printAll(); measure(); const sizes = new ResizeObserver(measure); sizes.observe(stage); void Promise.all([document.fonts.load(\`400 80px 'Fjalla One'\`), document.fonts.load(\`700 30px 'Cantarell'\`)]).catch(() => []).then(settle); document.fonts.addEventListener('loadingdone', settle, { signal });
  const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if ((e?.intersectionRatio ?? 0) > 0.3) seen = true; before = performance.now(); wake(); }, { threshold: [0, 0.31] }); watch.observe(stage); document.addEventListener('visibilitychange', () => { before = performance.now(); wake(); }, { signal });
  const hit = (e: MouseEvent) => { const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / W, y = (e.clientY - r.top) / H, half = (0.5 / 1.98) * H / W; return !upright.matches ? Math.abs(x - 0.40) < half && Math.abs(y - 0.49) < 0.33 : y * H < root.querySelector('.cs-list')!.getBoundingClientRect().top - r.top; };
  stage.addEventListener('pointermove', (e) => { over = hit(e) && now_ < n - 1; root.toggleAttribute('data-over', over); }, { signal }); stage.addEventListener('pointerleave', () => { over = false; root.removeAttribute('data-over'); }, { signal }); stage.addEventListener('click', (e) => { if (!(e.target as HTMLElement).closest('a') && hit(e) && now_ < n - 1) turn(now_ + 1); }, { signal });
  root.addEventListener('focusin', (e) => { const el = e.target as HTMLElement, i = parts.findIndex((p) => p.contains(el)); if (i >= 0 && i !== now_ && el.matches(':focus-visible')) turn(i); }, { signal });
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); for (const k of ['live', 'begun', 'over']) delete root.dataset[k]; parts.forEach((p) => p.removeAttribute('data-on')); };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function CoverStories({ heading = 'Every issue so far', masthead = 'Facade', issues = ISSUES, className, style }: CoverStoriesProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), live = useRef(issues), id = useId(), key = JSON.stringify([masthead, issues.map((i) => [i.title, i.photo, i.table, i.ink, i.date])]);
  useEffect(() => { live.current = issues; });

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), el = root.current; let end: (() => void) | null = null;
    const finish = () => { end?.(); end = null; }, begin = () => { finish(); if (!calm.matches && root.current && stage.current && live.current.length) end = stack(root.current, stage.current, live.current, (JSON.parse(key) as [string])[0]); };
    begin(); calm.addEventListener('change', begin); el?.addEventListener('cs-fail', finish);
    return () => { calm.removeEventListener('change', begin); el?.removeEventListener('cs-fail', finish); finish(); };
  }, [key]);

  return (
    <section ref={root} className={\`cs\${className ? \` \${className}\` : ''}\`} style={{ '--cs-count': issues.length, ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="cs-stage">
        <h2 id={\`\${id}t\`}>{heading}</h2>
        <div className="cs-list">
          {issues.map((i) => (
            <article key={i.photo + i.title} className="cs-issue" style={{ '--cs-table': i.table } as CSSProperties}>
              <img className="cs-photo" src={i.photo} alt="" crossOrigin="anonymous" loading="lazy" onError={again} />
              <div><h3>{i.title}</h3><p>{i.text}</p><a href={i.link.href}>{i.link.label}</a></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CoverStories;
`;export{e as default};