var e=`'use client';

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './FullDeck.css';

/* ---------------------------------- Props --------------------------------- */

export interface DeckCard {
  name: string;
  text?: ReactNode;
  /** Two characters at most, printed in the corner. */
  corner?: string;
  /** A photo in portrait shape, about 5 to 7. */
  src: string;
  alt: string;
}

export interface FullDeckProps {
  /** Two to four short words, printed on the table. */
  title?: string;
  /** Six to sixteen cards. */
  cards?: DeckCard[];
  action?: { label: string; href: string };
  /** Label of the button that lets the deck decide. */
  surprise?: string;
  /** Colours of the table, the print on it and the backs of the cards. */
  colors?: [table: string, print: string, back: string];
  onPick?: (index: number) => void;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=500&h=700&fit=crop&crop=focalpoint&q=78&auto=format\`;
const CARDS: DeckCard[] = [
  { corner: 'A', name: 'Third row, blue umbrella', text: 'Two nights in Atrani, from £190', src: photo('1534250617995-d16425086b91'), alt: 'Rows of blue umbrellas on a beach below a town' },
  { corner: '2', name: 'Bunk beds, good soup', text: 'Two nights at 2,300 metres, from £95', src: photo('1627916715204-9727e0255108'), alt: 'A tall wooden mountain hut below a rock face' },
  { corner: '3', name: 'Sand in everything', text: 'Two nights near Merzouga, from £240', src: photo('1695020967001-17d36eaf6a31'), alt: 'A white off-road car on orange sand' },
  { corner: '4', name: 'Do absolutely nothing', text: 'Two nights by the pool, from £160', src: photo('1562778612-e1e0cda9915c'), alt: 'A person lying beside a green pool, seen from above' },
  { corner: '5', name: 'Up at five, on purpose', text: 'Two nights and two lessons, from £175', src: photo('1521115507110-6a627e5ce14e'), alt: 'A surfer sitting on a board, looking out to sea' },
  { corner: '6', name: 'A room with a balcony', text: 'Two nights in Ravello, from £280', src: photo('1688229394127-4aca1b1d13d8'), alt: 'Pink flowers above a wide blue bay' },
  { corner: '7', name: 'The long way round', text: 'Two nights with a 1966 Chevrolet, from £310', src: photo('1765211004237-2d91ef722c23'), alt: 'A cream coloured old car on a desert road' },
  { corner: '8', name: 'Hold your breath', text: 'Two nights and a mask, from £150', src: photo('1497638538792-bc3c26959486'), alt: 'A swimmer in clear turquoise water, seen from above' },
  { corner: '9', name: 'Bring the good boots', text: 'Two nights in the Dolomites, from £185', src: photo('1788462409582-21c7eb0b3fad'), alt: 'A steep rock tower above a slope of stones' },
  { corner: '10', name: 'No plan, full tank', text: 'Two nights somewhere south, from £120', src: photo('1757525473887-f192d3b83065'), alt: 'An old orange car on top of a sign' },
  { corner: 'J', name: 'Four hundred steps', text: 'Two nights in Positano, from £260', src: photo('1652983741957-1c535c09ee5c'), alt: 'Coloured houses stacked on a steep hill by the sea' },
  { corner: 'Q', name: 'Last one up the hill', text: 'Two nights in a wooden hut, from £110', src: photo('1771387925496-138098427717'), alt: 'A person at a wooden hut looking at the last light over the mountains' },
  { corner: 'K', name: 'Bigger than it looked', text: 'Two nights in Taghazout, from £165', src: photo('1773820680942-798508827402'), alt: 'A surfer under a breaking wave' },
];

/* --------------------------------- Shaders -------------------------------- */

const SPACE = \`uniform vec2 uSize; const float EYE = 1500.; vec4 place(vec3 p) { vec2 c = uSize * .5; vec2 q = (p.xy - c) / (c); float w = 1. - p.z / EYE; return vec4(q.x, -q.y, -p.z / 1400. * w, w); }\`;
const TABLE_VERTEX = \`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., .999, 1.); }\`;
const TABLE = \`#version 300 es
precision highp float; uniform sampler2D uPrint; uniform vec3 uCloth, uInk; uniform vec2 uSize, uLamp; uniform float uDpr; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
void main() { vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; float a = noise(px * .09) * 6.3, wool = noise(mat2(cos(a), sin(a), -sin(a), cos(a)) * px * vec2(.18, 1.1)) * .6 + noise(px * 1.4) * .4, worn = noise(px * .008) * .6 + noise(px * .03) * .4; vec3 c = uCloth * (.82 + .3 * wool) * (.93 + .14 * worn);
  float t = texture(uPrint, px / uSize).r; float hold = smoothstep(.12, .42, wool + worn * .25); c = mix(c, uInk * (.72 + .34 * wool), t * mix(.45, .96, hold)); vec2 q = (px - uLamp) / max(uSize.x, uSize.y); c *= .34 + 1.02 * exp(-dot(q, q) * 4.6); o = vec4(c + (hash(gl_FragCoord.xy) - .5) * .012, 1.); }\`;
const SHADE_VERTEX = \`#version 300 es
\${SPACE} uniform vec4 uBox, uTurn; out vec2 vAt; void main() { vec2 q = (vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.) * (uBox.zw + uTurn.y); vAt = q; float c = cos(uTurn.x), s = sin(uTurn.x); gl_Position = place(vec3(uBox.xy + vec2(c * q.x - s * q.y, s * q.x + c * q.y), uTurn.w)); }\`;
const SHADE = \`#version 300 es
precision highp float; in vec2 vAt; uniform vec4 uBox, uTurn; out vec4 o; void main() { vec2 q = abs(vAt) - uBox.zw + uTurn.y * .6; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uTurn.y * .6; o = vec4(0., 0., 0., uTurn.z * smoothstep(uTurn.y, -uTurn.y, d)); }\`;
const CARD_VERTEX = \`#version 300 es
\${SPACE} uniform vec4 uPose; uniform vec3 uSpin; uniform vec2 uHalf; out vec2 vUv; out vec3 vN, vP;
void main() { // a strip of twelve pieces, so that a card can bend
  float gx = float(gl_VertexID >> 1) / 12. * 2. - 1., gy = float(gl_VertexID & 1) * 2. - 1.; vUv = vec2(gx, gy) * .5 + .5; vec3 p = vec3(gx * uHalf.x, gy * uHalf.y, uSpin.y * gx * gx), n = normalize(vec3(-2. * uSpin.y * gx / uHalf.x, 0., 1.)); float c = cos(uSpin.x), s = sin(uSpin.x); p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); n = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z); c = cos(uSpin.z); s = sin(uSpin.z); p = vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); n = vec3(n.x, c * n.y - s * n.z, s * n.y + c * n.z); c = cos(uPose.w); s = sin(uPose.w); p.xy = vec2(c * p.x - s * p.y, s * p.x + c * p.y); n.xy = vec2(c * n.x - s * n.y, s * n.x + c * n.y); p += uPose.xyz; vN = n; vP = p; gl_Position = place(p); }\`;
const CARD = \`#version 300 es
precision highp float; precision highp sampler2DArray; in vec2 vUv; in vec3 vN, vP; uniform sampler2DArray uFaces; uniform vec2 uHalf, uLamp, uSize; uniform vec4 uNext; uniform float uFace, uBack; out vec4 o;
void main() {
  vec2 q = abs((vUv - .5) * 2. * uHalf) - uHalf + uHalf.x * .13; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uHalf.x * .13; float a = clamp(.5 - d / max(fwidth(d), 1e-3), 0., 1.); if (a <= 0.) discard; bool front = gl_FrontFacing; vec2 uv = front ? vUv : vec2(1. - vUv.x, vUv.y); vec3 c = texture(uFaces, vec3(uv, front ? uFace : uBack)).rgb; vec3 n = normalize(vN) * (front ? 1. : -1.);
  vec3 l = normalize(vec3(uLamp - vP.xy, 900. - vP.z)), h = normalize(l + normalize(vec3(uSize * .5 - vP.xy, 1500.))); float light = .28 + .66 * max(0., dot(n, l)); vec2 far = (vP.xy - uLamp) / max(uSize.x, uSize.y); light *= .5 + .56 * exp(-dot(far, far) * 3.2); c *= light; c += pow(max(0., dot(n, h)), 90.) * .2; 
  if (uNext.w > 0.) { float cs = cos(uNext.z), s = sin(uNext.z); vec2 e = vP.xy - uNext.xy; e = vec2(cs * e.x + s * e.y, -s * e.x + cs * e.y); vec2 k = abs(e) - uHalf; float near = length(max(k, 0.)); c *= 1. - .5 * uNext.w * exp(-near * near / (uHalf.x * uHalf.x * .012)); } // the neighbour's shadow
  o = vec4(c * a, a);
}\`;

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (v: number) => v * v * (3 - 2 * v);
const FW = 500, FH = 700;
interface Table { pick: (i: number, trick?: boolean) => void; stop: () => void; }

function createTable(root: HTMLElement, host: HTMLElement, foot: HTMLElement, title: HTMLElement, options: { cards: DeckCard[]; title: string; colors: [string, string, string]; first: number; calm: boolean; choose: (i: number) => void }): Table | null {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const build = (v: string, f: string) => { const p = gl.createProgram(); for (const [type, c] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, c); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p) || 'The table could not be drawn'); return null; } const at = new Map<string, WebGLUniformLocation | null>(); return { p, u: (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(p, n)); return at.get(n) ?? null; } }; };
  const table = build(TABLE_VERTEX, TABLE), shade = build(SHADE_VERTEX, SHADE), card = build(CARD_VERTEX, CARD); if (!table || !shade || !card) return null;
  host.append(canvas); gl.bindVertexArray(gl.createVertexArray()); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE);
  const { cards, calm } = options, n = cards.length, stop = new AbortController(), { signal } = stop, imgs = Array.from(host.querySelectorAll('img')), done = cards.map(() => false), pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, print = gl.createTexture(), faces = gl.createTexture();
  const dye = (c: string) => { pen.setTransform(1, 0, 0, 1, 0, 0); pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); const d = pen.getImageData(0, 0, 1, 1).data; return [d[0]! / 255, d[1]! / 255, d[2]! / 255] as const; };
  gl.useProgram(table.p); gl.uniform1i(table.u('uPrint'), 1); gl.uniform3f(table.u('uCloth'), ...dye(options.colors[0])); gl.uniform3f(table.u('uInk'), ...dye(options.colors[1])); gl.useProgram(card.p); gl.uniform1i(card.u('uFaces'), 0); gl.uniform1f(card.u('uBack'), n);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, faces); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 9, gl.RGBA8, FW, FH, n + 1); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, gl.CLAMP_TO_EDGE); const sharp = gl.getExtension('EXT_texture_filter_anisotropic'); if (sharp) gl.texParameterf(gl.TEXTURE_2D_ARRAY, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  let W = 1, H = 1, dpr = 1, cw = 100, ch = 140, R = 1000, cy = 1000, A = 0.4, frame = 0, before = 0, time = 0, start = calm ? 99 : 0, visible = false, dead = false, picked = options.first, over = -1, trick = -1, wave = 3, down: number | null = null, sy = 0; const state = cards.map(() => ({ flip: 0, spin: 0, out: 0, slide: 0 })), hand = { x: 0, y: 0, on: false }, lamp = { x: 0, y: 0 };

  const place = (i: number, c: CanvasRenderingContext2D) => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, faces); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, FW, FH, 1, gl.RGBA, gl.UNSIGNED_BYTE, c.canvas); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); };
  const canvasFor = () => { pen.canvas.width = FW; pen.canvas.height = FH; pen.setTransform(1, 0, 0, 1, 0, 0); pen.fillStyle = '#fbf8f1'; pen.fillRect(0, 0, FW, FH); return pen; };
  const back = () => { const g = canvasFor(); g.fillStyle = options.colors[2]; g.beginPath(); g.roundRect(26, 26, FW - 52, FH - 52, 20); g.fill(); g.save(); g.clip(); g.strokeStyle = '#fbf8f1'; g.lineWidth = 3; for (let k = -30; k < 60; k++) { g.beginPath(); g.moveTo(k * 32, 0); g.lineTo(k * 32 + FH, FH); g.moveTo(k * 32, 0); g.lineTo(k * 32 - FH, FH); g.stroke(); } g.fillStyle = '#fbf8f1'; for (let y = 0; y < 46; y++) for (let x = 0; x < 34; x++) { g.beginPath(); g.arc(x * 16 + (y % 2 ? 0 : 0), y * 16, (x + y) % 2 ? 3.6 : 0.1, 0, 7); g.fill(); } g.restore(); g.fillStyle = options.colors[2]; g.strokeStyle = '#fbf8f1'; g.lineWidth = 9; g.beginPath(); g.ellipse(FW / 2, FH / 2, 118, 118, 0, 0, 7); g.fill(); g.stroke(); g.lineWidth = 5; for (let k = 0; k < 12; k++) { g.save(); g.translate(FW / 2, FH / 2); g.rotate((k * Math.PI) / 6); g.beginPath(); g.ellipse(0, -52, 17, 46, 0, 0, 7); g.stroke(); g.restore(); } place(n, g); };
  const face = (i: number) => { const g = canvasFor(), m = imgs[i]!, a = m.naturalWidth / m.naturalHeight, w = FW - 40, h = FH - 40, s = Math.max(w / a, h), iw = s * a, css = getComputedStyle(title); g.save(); g.beginPath(); g.roundRect(20, 20, w, h, 24); g.clip(); g.drawImage(m, (FW - iw) / 2, (FH - s) / 2, iw, s); g.restore(); const c = cards[i]!.corner; if (c) for (let k = 0; k < 2; k++) { g.save(); if (k) { g.translate(FW, FH); g.rotate(Math.PI); } g.fillStyle = '#fbf8f1'; g.beginPath(); g.roundRect(0, 0, 122, 118, [0, 0, 34, 0]); g.fill(); g.fillStyle = i % 2 ? '#c5201c' : '#17171a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = \`\${css.fontWeight} \${c.length > 1 ? 74 : 88}px \${css.fontFamily}\`; g.letterSpacing = c.length > 1 ? '-7px' : '0px'; g.fillText(c, 64, 66); g.letterSpacing = '0px'; g.restore(); } place(i, g); };
  const upload = () => { const i = imgs.findIndex((m, k) => !done[k] && m.complete && m.naturalWidth && !m.dataset.failed); if (i < 0) return; try { face(i); done[i] = true; } catch { imgs[i]!.dataset.failed = ''; } }; // one photo a frame
  /** Prints the heading on the cloth, along the same curve as the cards. */
  const letter = () => {
    const css = getComputedStyle(title), k = Math.min(dpr, 2048 / W, 2048 / H), g = pen; g.canvas.width = Math.round(W * k); g.canvas.height = Math.round(H * k); g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const words = options.title.split(/\\s+/), rows: string[] = [options.title]; if (W / H < 0.95 && words.length > 1) { let best = 1e9; for (let c = 1; c < words.length; c++) { const a = words.slice(0, c).join(' '), b = words.slice(c).join(' '), v = Math.max(a.length, b.length); if (v < best) { best = v; rows.splice(0, 9, a, b); } } }
    g.font = \`\${css.fontWeight} 100px \${css.fontFamily}\`; const wide = Math.max(...rows.map((r) => g.measureText(r).width)), room = cy - R - ch / 2 - H * 0.045, px = Math.min((W * 0.88 * 100) / wide, room / (rows.length * 1.0)); g.font = \`\${css.fontWeight} \${px}px \${css.fontFamily}\`; const base = R + ch / 2 + Math.max(18, (room - rows.length * px * 0.82) * 0.4);
    rows.forEach((row, r) => { const rad = base + (rows.length - 1 - r) * px * 0.98, w = g.measureText(row).width; Array.from(row).forEach((l, c, all) => { const x = g.measureText(all.slice(0, c).join('')).width + g.measureText(l).width / 2 - w / 2, t = x / (rad + px * 0.35); g.save(); g.translate(W / 2 + Math.sin(t) * rad, cy - Math.cos(t) * rad); g.rotate(t); g.fillText(l, 0, 0); g.restore(); }); });
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, print); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, g.canvas); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE);
  };
  const size = () => {
    W = Math.max(1, root.clientWidth); H = Math.max(1, root.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); const tall = W / H < 0.95, free = H - foot.offsetHeight; ch = Math.min(H * (tall ? 0.32 : 0.35), W * (tall ? 0.62 : 0.27)); cw = ch * (FW / FH); R = W * (tall ? 1.5 : 0.98); const reach = W / 2 - (tall ? 16 : W * 0.045) - cw * 0.58; A = Math.asin(clamp(reach / R, 0, 0.9)); const fall = R * (1 - Math.cos(A)) + Math.sin(A) * cw * 0.5; cy = Math.min(H * 0.56, free - fall - ch / 2 - 10) + R; sy = Math.min(cy - R + ch * 0.52, free - ch * 0.56); lamp.x = W / 2; lamp.y = H * 0.46; letter(); run();
  };
  const angle = (i: number) => (n > 1 ? -A + (2 * A * i) / (n - 1) : 0), hit = (x: number, y: number) => { for (const i of [picked, ...cards.map((_, k) => n - 1 - k)]) { const t = angle(i), up = i === picked, big = up ? 1.09 : 1, dx = x - (up ? W / 2 : W / 2 + Math.sin(t) * R), dy = y - (up ? sy : cy - Math.cos(t) * R), c = up ? 1 : Math.cos(t), s = up ? 0 : Math.sin(t); if (Math.abs(c * dx + s * dy) < (cw / 2) * big && Math.abs(-s * dx + c * dy) < (ch / 2) * big) return i; } return -1; };

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; upload(); if (!calm) { time += dt; if (done.every((d, k) => d || imgs[k]!.dataset.failed) || start > 0) start += dt; if (trick >= 0) { trick += dt; if (trick > 3.2) trick = -1; } wave += dt; if (wave > 6.5) wave = 0; }
    const deal = ease(clamp((start - 0.15) / 1.15)), slide = 1 - Math.pow(1 - clamp(start / 0.45), 3), k1 = calm ? 1 : 1 - Math.exp(-dt * 11), k2 = calm ? 1 : 1 - Math.exp(-dt * 9), glide = calm ? 1 : 1 - Math.exp(-dt * 3); lamp.x += (W / 2 + (hand.on ? (hand.x - W / 2) * 0.25 : 0) - lamp.x) * glide; lamp.y += (H * 0.46 + (hand.on ? (hand.y - H / 2) * 0.2 : 0) - lamp.y) * glide;
    const pose = cards.map((_, i) => {
      const q = state[i]!, far = i / Math.max(1, n - 1), hide = trick >= 0 && (trick < 0.1 + far * 0.55 ? false : i === picked ? trick < 1.75 : trick < 1.95 + (1 - far) * 0.55), goal = hide ? Math.PI : 0, up = deal >= 1 && i === picked && (trick < 0 || trick > 1.25) ? 1 : 0, nudge = deal >= 1 && i === over && i !== picked && trick < 0 ? 1 : 0;
      if (calm) q.flip = goal; else { q.spin += ((goal - q.flip) * 95 - q.spin * 15) * dt; q.flip += q.spin * dt; } q.out += (up - q.out) * k2; q.slide += (nudge - q.slide) * k1; const swell = calm ? 0 : Math.exp(-Math.pow((wave * 1.15 - far * 1.4 - 0.2) * 4.5, 2)) * (trick < 0 && deal >= 1 ? 1 : 0), sweep = -A + 2 * A * deal, t = Math.min(angle(i), sweep), side = Math.abs(Math.sin(q.flip)), rise = side * cw * 0.5 + q.out * ch * 0.4 + q.slide * 10 + swell * cw * 0.05, rad = R + q.slide * ch * 0.13 + swell * ch * 0.022 + (1 - slide) * H;
      const bx = W / 2 + Math.sin(t) * rad, by = cy - Math.cos(t) * rad, o = q.out; return { x: bx + (W / 2 - bx) * o, y: by + (sy - by) * o, z: 3 + rise + (i + 0.5 - n / 2) * 1.1 * Math.cos(q.flip) + n * 0.6, t: t * (1 - o) - 0.035 * o, rise, flip: q.flip + swell * -0.1 + (q.out * (hand.on ? (hand.x / W - 0.5) * 0.35 : 0)), bend: q.out * cw * 0.02 + Math.min(1, Math.abs(q.spin) * 0.08) * cw * 0.1, tip: q.out * (hand.on ? (hand.y / H - 0.5) * -0.25 : 0), top: q.out > 0.03 };
    });
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.useProgram(table.p); gl.uniform2f(table.u('uSize'), W, H); gl.uniform2f(table.u('uLamp'), lamp.x, lamp.y); gl.uniform1f(table.u('uDpr'), dpr); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.BLEND);
    const cast = (i: number, z: number, dark: number) => { const p = pose[i]!, h = Math.max(0, p.rise - z), blur = 5 + h * 0.42 + cw * 0.02; gl.useProgram(shade.p); gl.uniform2f(shade.u('uSize'), W, H); gl.uniform4f(shade.u('uBox'), p.x + (p.x - lamp.x) * h * 0.0012 + 1, p.y + h * 0.5 + 3, (cw / 2) * Math.max(0.06, Math.abs(Math.cos(p.flip))), ch / 2); gl.uniform4f(shade.u('uTurn'), p.t, blur, dark / (1 + h * 0.006), z); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
    const draw = (i: number) => { const p = pose[i]!, face1 = Math.cos(p.flip) > 0, nb = face1 ? i + 1 : i - 1, q = pose[nb], close = q && !q.top && !p.top && Math.abs(Math.sin(q.flip)) < 0.4 ? 1 - Math.abs(Math.sin(q.flip)) * 2.5 : 0; gl.useProgram(card.p); gl.uniform2f(card.u('uSize'), W, H); gl.uniform2f(card.u('uHalf'), cw / 2, ch / 2); gl.uniform2f(card.u('uLamp'), lamp.x, lamp.y); gl.uniform4f(card.u('uPose'), p.x, p.y, p.z, p.t); gl.uniform3f(card.u('uSpin'), p.flip, p.bend, p.tip); gl.uniform4f(card.u('uNext'), q?.x ?? 0, q?.y ?? 0, q?.t ?? 0, close); gl.uniform1f(card.u('uFace'), i); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 26); };
    for (let i = 0; i < n; i++) cast(i, 0, pose[i]!.top ? 0.12 : 0.24); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); for (let i = 0; i < n; i++) if (!pose[i]!.top) draw(i); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    for (let i = 0; i < n; i++) if (pose[i]!.top) { gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); cast(i, n * 0.8, 0.5 * state[i]!.out); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); draw(i); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); }
    if (root.dataset.begun === undefined && done.some(Boolean)) root.dataset.begun = ''; if (!calm || done.some((d, k) => !d && !imgs[k]!.dataset.failed)) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }

  root.dataset.live = ''; back(); const local = (e: PointerEvent) => { const b = root.getBoundingClientRect(); hand.x = e.clientX - b.left; hand.y = e.clientY - b.top; hand.on = e.pointerType === 'mouse'; over = foot.contains(e.target as Node) ? -1 : hit(hand.x, hand.y); };
  root.addEventListener('pointermove', (e) => { local(e); root.style.cursor = over >= 0 ? 'pointer' : ''; if (e.pointerType !== 'mouse' && down !== null && over >= 0 && over !== picked) { const near = hit(hand.x, cy - R + ch * 0.4); if (near >= 0) options.choose(near); } run(); }, { signal, passive: true }); root.addEventListener('pointerdown', (e) => { local(e); down = over; }, { signal, passive: true }); root.addEventListener('pointerup', (e) => { local(e); if (down !== null && down >= 0 && over === down && trick < 0) options.choose(over); down = null; if (e.pointerType !== 'mouse') over = -1; }, { signal }); for (const q of ['pointerleave', 'pointercancel'] as const) root.addEventListener(q, () => { hand.on = false; over = -1; down = null; }, { signal });
  document.fonts.addEventListener('loadingdone', () => { done.fill(false); size(); }, { signal }); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); imgs.forEach((m) => m.addEventListener('load', run, { signal }));
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root); const watch = new ResizeObserver(size); watch.observe(root); size();
  const finish = () => { if (dead) return; dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); canvas.remove(); root.style.cursor = ''; delete root.dataset.live; delete root.dataset.begun; };
  canvas.addEventListener('webglcontextlost', finish);
  return { pick: (i, magic) => { picked = i; if (magic && !calm) trick = 0; run(); }, stop: () => { finish(); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

const COLORS: [string, string, string] = ['#12704a', '#f5e3a8', '#c5201c'];

export function FullDeck({ title = 'Pick a weekend', cards = CARDS, action = { label: 'Book this one', href: '#book' }, surprise = 'Let the deck decide', colors = COLORS, onPick, className, style }: FullDeckProps) {
  const root = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), foot = useRef<HTMLDivElement>(null), head = useRef<HTMLHeadingElement>(null), table = useRef<Table | null>(null), name = useId();
  const middle = Math.floor((cards.length - 1) / 2), [picked, setPicked] = useState(middle), [calm, setCalm] = useState(false), now = useRef(picked), late = useRef(0), tell = useRef(onPick); tell.current = onPick;
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const choose = useCallback((i: number, trick = false) => { if (i === now.current) return; now.current = i; table.current?.pick(i, trick); clearTimeout(late.current); const show = () => { setPicked(i); tell.current?.(i); }; if (trick && table.current && !matchMedia('(prefers-reduced-motion: reduce)').matches) late.current = window.setTimeout(show, 1800); else show(); }, []);
  const key = JSON.stringify([title, colors, cards.map((c) => [c.src, c.corner])]);
  useEffect(() => {
    if (!cards.length || !root.current || !host.current || !foot.current || !head.current) return;
    if (now.current >= cards.length) { now.current = 0; setPicked(0); }
    table.current = createTable(root.current, host.current, foot.current, head.current, { cards, title, colors, first: now.current, calm, choose });
    return () => { clearTimeout(late.current); setPicked(now.current); table.current?.stop(); table.current = null; };
    // \`key\` stands for the title, the cards and the colours
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, calm, choose]);
  const card = cards[picked] ?? cards[0];

  return (
    <section ref={root} className={['fd', className].filter(Boolean).join(' ')} style={{ '--_table': colors[0], '--_print': colors[1], ...style } as CSSProperties}>
      <div ref={host} className="fd-view" aria-hidden="true">{cards.map((c) => <img key={c.src} src={c.src} alt="" crossOrigin="anonymous" decoding="async" onError={again} />)}</div>
      <h1 ref={head}>{title}</h1>
      <div ref={foot} className="fd-foot">
        <fieldset><legend>{title}</legend>{cards.map((c, i) => <label key={c.name}><input type="radio" name={name} checked={i === picked} onChange={() => choose(i)} />{c.name}</label>)}</fieldset>
        {card && <p aria-live="polite" key={card.name}><strong>{card.name}</strong>{card.text}</p>}
        <div>{surprise && cards.length > 1 && <button type="button" onClick={() => choose((now.current + 1 + Math.floor(Math.random() * (cards.length - 1))) % cards.length, true)}>{surprise}</button>}{action && <a href={action.href}>{action.label}</a>}</div>
      </div>
    </section>
  );
}

export default FullDeck;
`;export{e as default};