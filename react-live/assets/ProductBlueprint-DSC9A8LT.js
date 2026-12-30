var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import * as THREE from 'three';
import './ProductBlueprint.css';

/* ---------------------------------- Props --------------------------------- */

export interface BlueprintPart {
  name: string;
  /** What it does, one or two sentences. */
  text: string;
  /** Short fact on the label, for example the material. */
  fact?: string;
  /** How far the part travels when the product is taken apart, in centimetres. */
  lift: number;
  /** Makes the part. One unit is a centimetre, y points up. Return any mesh or group, also from a loaded model. */
  make: () => THREE.Object3D;
}

export interface ProductBlueprintProps {
  title?: string;
  children?: ReactNode;
  cta?: { label: string; href: string } | null;
  /** Keep this array outside your component, or in useMemo: a new array builds the product again. */
  parts?: BlueprintPart[];
  /** Colour of the drawing paper and of the page. */
  paper?: string;
  /** Colour of the lines and the type. */
  ink?: string;
  /** Fills the chosen part in the drawing. */
  tint?: string;
  /** Colour behind the real product. */
  backdrop?: string;
  /** Where the line between drawing and product starts, 0 to 1. */
  defaultSplit?: number;
  /** How far apart it starts, 0 to 1. */
  defaultApart?: number;
  labels?: { apart: string; split: string; whole: string; height: string };
  onSelect?: (part: BlueprintPart | null, index: number) => void;
  className?: string;
  style?: CSSProperties;
}

/* ------------------------------ The coffee maker --------------------------- */

const v2 = (points: [number, number][]) => points.map(([x, y]) => new THREE.Vector2(x, y));
const metal = (color = '#e6e8ea', roughness = 0.17) => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness, flatShading: true, side: THREE.DoubleSide });
const round = (color: string, metalness: number, roughness: number) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
/** Eight flat sides, turned so that one side faces forward. */
const faceted = (points: [number, number][], m: THREE.Material) => { const g = new THREE.LatheGeometry(v2(points), 8, Math.PI / 8); return new THREE.Mesh(g, m); };
const at = <T extends THREE.Object3D>(o: T, x: number, y: number, z = 0) => { o.position.set(x, y, z); return o; };
const group = (...o: THREE.Object3D[]) => new THREE.Group().add(...o);

const COFFEE_MAKER: BlueprintPart[] = [
  {
    name: 'Lid', fact: 'Aluminium, heat-safe knob', lift: 7.2, text: 'Leave it open until the coffee starts to rise. Then close it and take the pot off the flame.',
    make: () => {
      const knob = new THREE.Mesh(new THREE.LatheGeometry(v2([[0, 0], [0.42, 0], [0.36, 0.3], [0.72, 0.75], [0.8, 1.15], [0.6, 1.5], [0, 1.62]]), 32), round('#17120f', 0, 0.38));
      return group(at(faceted([[3.95, 0], [4.12, 0], [4.05, 0.16], [0.6, 0.92], [0, 0.98]], metal()), 0, 12.1), at(knob, 0, 13));
    },
  },
  {
    name: 'Chamber', fact: 'Aluminium, 6 cups', lift: 5.3, text: 'Coffee comes up through the middle column and collects here, away from the heat.',
    make: () => {
      const body = faceted([[3.08, 5.35], [3.34, 5.35], [3.34, 7], [2.95, 7.25], [3.1, 8.2], [4.02, 12.1], [3.86, 12.1], [2.95, 8.3], [0.6, 8.1]], metal());
      const column = at(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.62, 3, 24), round('#d8dadc', 1, 0.25)), 0, 9.5);
      const lip = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(1.5, 2.2), new THREE.Vector2(0, 2.2)]);
      const spout = new THREE.Mesh(new THREE.ExtrudeGeometry(lip, { depth: 1.3, bevelEnabled: false }), metal());
      const h = new THREE.Shape();
      h.moveTo(0, 0); h.lineTo(2.2, 0.35); h.quadraticCurveTo(3.1, 0.35, 3, -0.7); h.lineTo(2.55, -5); h.quadraticCurveTo(2.45, -5.7, 1.85, -5.55); h.quadraticCurveTo(1.45, -5.4, 1.55, -4.8); h.lineTo(1.95, -1.3); h.quadraticCurveTo(2, -0.75, 1.5, -0.78); h.lineTo(0, -0.95); h.closePath();
      const handle = new THREE.Mesh(new THREE.ExtrudeGeometry(h, { depth: 0.8, bevelEnabled: true, bevelSize: 0.14, bevelThickness: 0.14, bevelSegments: 3, curveSegments: 16 }), round('#17120f', 0, 0.38));
      return group(body, column, at(spout, -4.85, 9.85, -0.65).rotateY(0), at(handle, 3.55, 11.8, -0.4));
    },
  },
  {
    name: 'Seal and filter', fact: 'Silicone and steel', lift: 3.7, text: 'The ring keeps the pressure in. Rinse both after every pot and swap the ring once it feels hard.',
    make: () => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.72, 0.2, 14, 56).rotateX(Math.PI / 2), round('#d8513a', 0, 0.55));
      const plate = new THREE.Mesh(new THREE.LatheGeometry(v2([[0, -0.06], [2.5, -0.06], [2.56, 0], [2.5, 0.06], [0, 0.06]]), 56), round('#cfd2d4', 1, 0.3));
      const holes = new THREE.Group(), dark = round('#2a1214', 0.2, 0.8);
      for (const [n, r] of [[1, 0], [6, 0.6], [12, 1.2], [18, 1.8]] as const) for (let i = 0; i < n; i++) holes.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.15, 10), dark), Math.cos((i / n) * 6.283) * r, 0, Math.sin((i / n) * 6.283) * r));
      return at(group(ring, plate, holes), 0, 6.05);
    },
  },
  {
    name: 'Funnel', fact: 'Holds 18 g of ground coffee', lift: 2.9, text: 'Fill it loosely with a medium grind and level it with a finger. Do not press it down.',
    make: () => new THREE.Mesh(new THREE.LatheGeometry(v2([[2.45, 5.9], [2.4, 4], [0.42, 3.45], [0.38, 0.9], [0.5, 0.9], [0.55, 3.35], [2.55, 3.9], [2.6, 5.84], [2.75, 5.9], [2.45, 5.9]]), 48), new THREE.MeshStandardMaterial({ color: '#dcdee0', metalness: 1, roughness: 0.24, side: THREE.DoubleSide })),
  },
  {
    name: 'Base', fact: 'Aluminium with a brass valve', lift: -2.6, text: 'Fill it with cold water up to the valve. The valve lets off steam when the way up is blocked.',
    make: () => {
      const body = faceted([[0, 0], [3.95, 0], [4.12, 0.22], [3.45, 4.9], [3.3, 5.1], [2.98, 5.15]], metal());
      const thread = at(new THREE.Mesh(new THREE.LatheGeometry(v2([[2.98, 0], ...Array.from({ length: 9 }, (_, i): [number, number] => [i % 2 ? 3.02 : 2.88, 0.12 + i * 0.1]), [2.8, 1.02], [2.72, 1], [2.72, 0]]), 56), new THREE.MeshStandardMaterial({ color: '#dcdee0', metalness: 1, roughness: 0.28, side: THREE.DoubleSide })), 0, 5.12);
      const valve = new THREE.Mesh(new THREE.LatheGeometry(v2([[0.52, 0], [0.52, 0.3], [0.3, 0.34], [0.3, 0.62], [0.14, 0.7], [0, 0.7]]), 6), new THREE.MeshStandardMaterial({ color: '#d79a3a', metalness: 1, roughness: 0.25, flatShading: true }));
      valve.rotation.z = -Math.PI / 2; valve.position.set(3.42, 3.2, 0);
      return group(body, thread, group(valve).rotateY(-Math.PI / 4));
    },
  },
];

/* ---------------------------------- Scene --------------------------------- */

interface Wish { split: number; apart: number; chosen: number; paper: string; ink: string; tint: string; backdrop: string }
interface Stage { wish: (w: Wish) => void; stop: () => void }
interface Overlay { stage: HTMLElement; line: HTMLElement; rule: HTMLElement; tall: HTMLElement; label: HTMLElement }

const REAL = 1, DRAWN = 2;

/** A small photo studio for the metal to reflect. */
function studio(renderer: THREE.WebGLRenderer, floor: string) {
  const scene = new THREE.Scene(), made: { dispose: () => void }[] = [];
  const panel = (w: number, h: number, x: number, y: number, z: number, light: number, color = '#ffffff') => {
    const g = new THREE.PlaneGeometry(w, h), m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(light), side: THREE.DoubleSide, vertexColors: true }), o = new THREE.Mesh(g, m);
    g.setAttribute('color', new THREE.Float32BufferAttribute([1.25, 1.25, 1.25, 1, 1, 1, 0.3, 0.3, 0.32, 0.16, 0.16, 0.18], 3)); // brighter at the top
    o.position.set(x, y, z); o.lookAt(0, 0, 0); scene.add(o); made.push(g, m);
  };
  scene.background = new THREE.Color(floor).multiplyScalar(0.8).addScalar(0.05);
  // Screens all round, bright and dim in turn: every flat side of the metal catches a different one
  [2.3, 0.7, 1.5, 0.12, 2.2, 1, 0.3, 1.9].forEach((light, i) => { const a = -0.62 + (i / 8) * Math.PI * 2; panel(5.6, 11, Math.sin(a) * 10, 2.5, Math.cos(a) * 10, light); });
  panel(13, 6, 0, 12, 0, 1.7); panel(16, 9, 0, -9, 2, 0.9, floor);
  const maker = new THREE.PMREMGenerator(renderer), target = maker.fromScene(scene, 0.025);
  maker.dispose(); made.forEach((m) => m.dispose());
  return target;
}

function createStage(o: Overlay, parts: BlueprintPart[], first: Wish, onSplit: (v: number) => void, onPick: (i: number) => void): Stage {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.autoClear = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  o.stage.prepend(canvas);

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(20, 1, 1, 200), turntable = new THREE.Group();
  scene.add(turntable);
  let env = studio(renderer, first.backdrop);
  scene.environment = env.texture;

  // Drawing materials: paper that hides what is behind it, thin inner lines, a bolder outline
  const inkColor = new THREE.Color(), size = new THREE.Vector2(1, 1);
  const thin = new THREE.LineBasicMaterial(), hidden = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.2, depthFunc: THREE.GreaterDepth, depthWrite: false });
  const hull = new THREE.ShaderMaterial({
    side: THREE.BackSide, uniforms: { uInk: { value: inkColor }, uSize: { value: size }, uWide: { value: 2 } },
    vertexShader: 'uniform vec2 uSize; uniform float uWide; void main() { vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); vec2 n = (projectionMatrix * vec4(normalize(normalMatrix * normal), 0.)).xy; p.xy += normalize(n + 1e-5) / uSize * uWide * 2. * p.w; gl_Position = p; }',
    fragmentShader: 'uniform vec3 uInk; void main() { gl_FragColor = vec4(uInk, 1.); #include <colorspace_fragment>\\n}'.replace('1.); #', '1.);\\n#'),
  });
  thin.toneMapped = hidden.toneMapped = hull.toneMapped = false;

  const rigs = parts.map((part) => {
    const root = new THREE.Group(), model = part.make(), fill = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2, toneMapped: false });
    root.add(model); turntable.add(root);
    const meshes: THREE.Mesh[] = [];
    model.traverse((c) => { if (c instanceof THREE.Mesh) meshes.push(c); });
    for (const mesh of meshes) {
      mesh.layers.set(REAL);
      const edges = new THREE.EdgesGeometry(mesh.geometry as THREE.BufferGeometry, 24);
      const extra = [new THREE.Mesh(mesh.geometry, fill), new THREE.Mesh(mesh.geometry, hull), new THREE.LineSegments(edges, thin), new THREE.LineSegments(edges, hidden)];
      extra[3]!.renderOrder = 2;
      extra.forEach((e) => e.layers.set(DRAWN));
      mesh.add(...extra);
    }
    root.updateMatrixWorld(true);
    return { root, meshes, fill, lift: part.lift, box: new THREE.Box3().setFromObject(root) };
  });
  const wide = Math.max(...rigs.map((r) => Math.max(-r.box.min.x, r.box.max.x)));

  const calm = matchMedia('(prefers-reduced-motion: reduce)'), grip = o.line.firstElementChild as HTMLElement;
  let want = first, frame = 0, last = 0, seen = false, w = 1, h = 1, colors = '';
  const now = { split: first.split, apart: first.apart, turn: 0.5, tip: 0.2, turnTo: 0.5, tipTo: 0.2, spin: 0 };
  const paper = new THREE.Color(), backdrop = new THREE.Color(), tint = new THREE.Color(), p = new THREE.Vector3();

  function recolor() {
    const key = [want.paper, want.ink, want.tint, want.backdrop].join();
    if (key === colors) return;
    const old = colors; colors = key;
    paper.set(want.paper); inkColor.set(want.ink); tint.set(want.tint); backdrop.set(want.backdrop);
    thin.color.copy(inkColor); hidden.color.copy(inkColor);
    if (old && old.split(',').pop() !== want.backdrop) { env.dispose(); env = studio(renderer, want.backdrop); scene.environment = env.texture; }
  }

  function draw() {
    recolor();
    const e = now.apart, tops = rigs.map((r) => r.box.max.y + r.lift * e), lows = rigs.map((r) => r.box.min.y + r.lift * e), top = Math.max(...tops), low = Math.min(...lows);
    rigs.forEach((r, i) => { r.root.position.y = r.lift * e; r.fill.color.copy(i === want.chosen ? tint : paper); });
    turntable.rotation.y = now.turn;
    // Step back as it comes apart, so that it always fits
    const free = 1 - 200 / Math.max(h, 420), tall = ((top - low) * 1.06) / free, broad = wide * 2.35, half = Math.tan((camera.fov * Math.PI) / 360), far = Math.max(tall / 2 / half, broad / 2 / half / (w / h)) + wide * 0.5, mid = (top + low) / 2 - (tall * 12) / Math.max(h, 420);
    camera.position.set(0, mid + Math.sin(now.tip) * far, Math.cos(now.tip) * far); camera.lookAt(0, mid, 0); camera.updateMatrixWorld();

    const cut = Math.round(now.split * w);
    renderer.setScissorTest(true);
    if (cut > 0) { renderer.setScissor(0, 0, cut, h); renderer.setClearColor(paper, 1); renderer.clear(); camera.layers.set(DRAWN); renderer.render(scene, camera); }
    if (cut < w) { renderer.setScissor(cut, 0, w - cut, h); renderer.setClearColor(backdrop, 1); renderer.clear(); camera.layers.set(REAL); renderer.render(scene, camera); }

    // The line, the ruler and the label are ordinary HTML on top
    o.line.style.transform = \`translateX(\${cut}px)\`; grip.style.transform = \`translateX(\${Math.max(24, Math.min(w - 24, cut)) - cut}px)\`;
    o.stage.style.setProperty('--pb-cut', \`\${cut}px\`);
    const y = (v: number) => ((1 - p.set(0, v, 0).project(camera).y) / 2) * h, a = y(top), b = y(low);
    o.rule.style.transform = \`translateY(\${a}px)\`; o.rule.style.height = \`\${b - a}px\`;
    o.tall.textContent = \`\${Math.round((top - low) * 10)} mm\`;
    const rig = rigs[want.chosen];
    if (rig) {
      const my = (rig.box.max.y + rig.box.min.y) / 2 + rig.lift * e;
      p.set(rig.box.max.x * 0.72, my, 0).project(camera);
      const lx = Math.min(((p.x + 1) / 2) * w + 46, w - o.label.offsetWidth - 12), ly = Math.max(14, Math.min(h - 60, ((1 - p.y) / 2) * h));
      o.label.style.transform = \`translate(\${lx}px, \${ly}px)\`;
    }
  }

  function tick(t: number) {
    frame = 0;
    const dt = Math.min((t - last) / 1000, 1 / 20), ease = (k: number) => 1 - Math.exp(-k * dt);
    last = t;
    now.apart += (want.apart - now.apart) * ease(7); now.split += (want.split - now.split) * ease(18);
    now.turnTo += now.spin * dt; now.spin *= Math.exp(-3.2 * dt);
    now.turn += (now.turnTo - now.turn) * ease(12); now.tip += (now.tipTo - now.tip) * ease(12);
    draw();
    const moves = Math.abs(want.apart - now.apart) + Math.abs(want.split - now.split) + Math.abs(now.turnTo - now.turn) + Math.abs(now.tipTo - now.tip) + Math.abs(now.spin) * 0.1;
    if (moves > 0.0006 && seen && !document.hidden) frame = requestAnimationFrame(tick);
  }
  const wake = () => {
    if (calm.matches) { now.apart = want.apart; now.split = want.split; now.turn = now.turnTo; now.tip = now.tipTo; now.spin = 0; draw(); return; }
    if (!frame && seen && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); }
  };

  /* Drag the line to move it, drag anything else to turn the product, press a part to choose it */
  const off = new AbortController(), { signal } = off, ray = new THREE.Raycaster();
  ray.layers.set(REAL);
  let drag: { id: number; line: boolean; x: number; y: number; turn: number; tip: number; far: number; at: number; t: number } | null = null;
  o.stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const line = o.line.contains(e.target as Node);
    drag = { id: e.pointerId, line, x: e.clientX, y: e.clientY, turn: now.turnTo, tip: now.tipTo, far: 0, at: e.clientX, t: performance.now() };
    now.spin = 0;
    o.stage.setPointerCapture(e.pointerId);
  }, { signal });
  o.stage.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const b = o.stage.getBoundingClientRect(), dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.far = Math.max(drag.far, Math.hypot(dx, dy));
    if (drag.line) { onSplit(Math.max(0, Math.min(1, (e.clientX - b.left) / b.width))); return; }
    const t = performance.now();
    now.turnTo = drag.turn + dx * 0.009; if (e.pointerType === 'mouse') now.tipTo = Math.max(-0.15, Math.min(0.75, drag.tip + dy * 0.005));
    now.spin = now.spin * 0.6 + (((e.clientX - drag.at) * 0.009) / Math.max((t - drag.t) / 1000, 0.008)) * 0.4;
    drag.at = e.clientX; drag.t = t; wake();
  }, { signal });
  o.stage.addEventListener('pointerup', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (performance.now() - drag.t > 80) now.spin = 0;
    now.spin = Math.max(-5, Math.min(5, now.spin));
    if (!drag.line && drag.far < 6) {
      const b = o.stage.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), camera);
      const hit = ray.intersectObjects(rigs.flatMap((r) => r.meshes), false)[0];
      onPick(hit ? rigs.findIndex((r) => r.meshes.includes(hit.object as THREE.Mesh)) : -1);
    }
    drag = null; wake();
  }, { signal });
  o.stage.addEventListener('pointercancel', () => { drag = null; now.spin = 0; }, { signal });

  const sizes = new ResizeObserver(() => {
    w = Math.max(1, o.stage.clientWidth); h = Math.max(1, o.stage.clientHeight);
    const ratio = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2);
    renderer.setPixelRatio(ratio); renderer.setSize(w, h, false);
    size.set(w * ratio, h * ratio); hull.uniforms.uWide!.value = 1.15 * ratio;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    draw();
  });
  sizes.observe(o.stage);
  const sight = new IntersectionObserver(([e]) => { seen = Boolean(e?.isIntersecting); wake(); });
  sight.observe(o.stage);
  document.addEventListener('visibilitychange', wake, { signal });
  calm.addEventListener('change', wake, { signal });

  return {
    wish(next) { want = next; wake(); if (!frame) draw(); },
    stop() {
      cancelAnimationFrame(frame); off.abort(); sizes.disconnect(); sight.disconnect();
      scene.traverse((c) => {
        if (!(c instanceof THREE.Mesh || c instanceof THREE.LineSegments)) return;
        c.geometry.dispose();
        for (const m of [c.material].flat() as THREE.Material[]) { for (const v of Object.values(m)) if (v instanceof THREE.Texture) v.dispose(); m.dispose(); }
      });
      env.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    },
  };
}

/* -------------------------------- Component -------------------------------- */

const LABELS = { apart: 'Take it apart', split: 'Drawing or real', whole: 'Together', height: 'Height' };

export function ProductBlueprint({
  title = 'Five parts and a flame', children = 'No plug, no capsules, nothing to replace but a rubber ring. Turn it, open it up and see how it works.',
  cta = { label: 'Buy the coffee maker', href: '#' }, parts = COFFEE_MAKER, paper = '#f3d8d0', ink = '#560d17', tint = '#e89a8b', backdrop = '#7a1522',
  defaultSplit = 0.5, defaultApart = 0, labels = LABELS, onSelect, className, style,
}: ProductBlueprintProps) {
  const stage = useRef<HTMLDivElement>(null), line = useRef<HTMLDivElement>(null), rule = useRef<HTMLDivElement>(null), tall = useRef<HTMLSpanElement>(null), label = useRef<HTMLParagraphElement>(null);
  const scene = useRef<Stage | null>(null);
  const [split, setSplit] = useState(defaultSplit), [apart, setApart] = useState(defaultApart), [chosen, setChosen] = useState(-1), [flat, setFlat] = useState(false);

  const choose = useRef((_: number) => {});
  useEffect(() => { choose.current = (i) => { setChosen(i); if (i >= 0) setApart((a) => Math.max(a, 0.72)); onSelect?.(parts[i] ?? null, i); }; });

  const wish: Wish = { split, apart, chosen, paper, ink, tint, backdrop }, latest = useRef(wish);
  useEffect(() => { latest.current = { split, apart, chosen, paper, ink, tint, backdrop }; scene.current?.wish(latest.current); }, [split, apart, chosen, paper, ink, tint, backdrop]);

  useEffect(() => {
    if (!stage.current || !line.current || !rule.current || !tall.current || !label.current) return;
    try { scene.current = createStage({ stage: stage.current, line: line.current, rule: rule.current, tall: tall.current, label: label.current }, parts, latest.current, setSplit, (i) => choose.current(i)); }
    catch { setFlat(true); }
    return () => { scene.current?.stop(); scene.current = null; };
  }, [parts]);

  const nudge = (e: React.KeyboardEvent) => {
    const by = { ArrowLeft: -0.05, ArrowDown: -0.05, ArrowRight: 0.05, ArrowUp: 0.05, Home: -1, End: 1 }[e.key];
    if (by) { e.preventDefault(); setSplit((s) => Math.max(0, Math.min(1, s + by))); }
  };
  const vars = { '--pb-paper': paper, '--pb-ink': ink, '--pb-tint': tint, '--pb-back': backdrop, ...style } as CSSProperties;
  const part = parts[chosen];

  return (
    <section className={['pb', className].filter(Boolean).join(' ')} style={vars} data-flat={flat || undefined}>
      <div className="pb-words">
        <h2>{title}</h2>
        <div className="pb-lead">{children}</div>
        <ol className="pb-parts">
          {parts.map((p, i) => (
            <li key={p.name} data-on={i === chosen || undefined}>
              <button type="button" aria-expanded={i === chosen} onClick={() => choose.current(i === chosen ? -1 : i)}>{p.name}</button>
              <div className="pb-more"><p>{p.text}</p></div>
            </li>
          ))}
        </ol>
        {cta && <a className="pb-cta" href={cta.href}>{cta.label}</a>}
      </div>
      <div className="pb-show">
        <div ref={stage} className="pb-stage">
          <div className="pb-drawn" aria-hidden="true"><div ref={rule} className="pb-rule"><span ref={tall} /></div></div>
          <p ref={label} className="pb-label" data-on={part ? '' : undefined} aria-hidden="true"><strong>{part?.name}</strong>{part?.fact}</p>
          <div ref={line} className="pb-line"><div className="pb-grip" role="slider" tabIndex={0} aria-label={labels.split} aria-orientation="horizontal" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(split * 100)} aria-valuetext={\`\${Math.round(split * 100)}% drawing\`} onKeyDown={nudge}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg></div></div>
        </div>
        <label className="pb-apart"><span>{labels.apart}</span><input type="range" min={0} max={1} step={0.01} value={apart} onChange={(e) => setApart(Number(e.target.value))} aria-valuetext={apart < 0.02 ? labels.whole : \`\${Math.round(apart * 100)}%\`} /></label>
      </div>
    </section>
  );
}

export default ProductBlueprint;
`;export{e as default};