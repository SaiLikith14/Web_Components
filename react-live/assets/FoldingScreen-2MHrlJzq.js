var e=`'use client';

import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './FoldingScreen.css';

export interface Panel {
  name: string;
  price?: string;
  text?: ReactNode;
  href: string;
  /** Upright photo of the product on a plain wall, 2:3 or slimmer. \`at\` is what stays in view, such as "50% 100%". */
  photo: { src: string; srcSet?: string; at?: string };
  /** Colour of the room behind the screen, and of the words on this panel. */
  wall: string;
  ink: string;
}
export interface FoldingScreenProps {
  title?: string;
  /** Three to nine. */
  panels?: Panel[];
  action?: string;
  /** Screens of scrolling for each panel, 0.4 to 1.5. */
  pace?: number;
  className?: string;
  style?: CSSProperties;
}

const shot = (id: string, at = '50% 100%') => { const u = (w: number) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=80&auto=format&fit=crop\`; return { src: u(900), srcSet: [600, 900, 1400].map((w) => \`\${u(w)} \${w}w\`).join(', '), at }; };
const PANELS: Panel[] = [
  { name: 'Lathe', price: '€140', text: 'Beech and steel. It turns, and it stays where you leave it.', href: '#', photo: shot('1552324190-9e86fa095c4a'), wall: '#c9932a', ink: '#2b1a02' },
  { name: 'Matinee', price: '€85', text: 'Folds flat behind a door until the guests come.', href: '#', photo: shot('1576528418822-5ddc2568621b', '54% 100%'), wall: '#e98a9b', ink: '#3b0a16' },
  { name: 'Clover', price: '€320', text: 'A seat of orange leather with three soft corners.', href: '#', photo: shot('1599004831521-f9b1f81f5a84', '70% 100%'), wall: '#17594d', ink: '#ffffff' },
  { name: 'Ink', price: '€160', text: 'One shell, one cushion, four legs of oak.', href: '#', photo: shot('1592078615290-033ee584e267', '52% 100%'), wall: '#7a9fa3', ink: '#0c1f22' },
  { name: 'Take Two', price: '€210', text: 'Red canvas. For anyone with something to direct.', href: '#', photo: shot('1717566111530-3dd7b85851fd', '49% 100%'), wall: '#0f3d3c', ink: '#ffffff' },
  { name: 'Bend', price: '€390', text: 'A single sheet of plywood that changed its mind twice.', href: '#', photo: shot('1651135094502-c8bb3bd1396d', '51% 100%'), wall: '#6250b8', ink: '#ffffff' },
];

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => v * v * (3 - 2 * v);
const RAD = Math.PI / 180;

function createScreen(root: HTMLElement, stage: HTMLElement, walls: string[]) {
  const stop = new AbortController(), { signal } = stop, room = root.querySelector<HTMLElement>('.fs-room')!, leaves = [...root.querySelectorAll<HTMLElement>('.fs-leaf')], title = root.querySelector<HTMLElement>('.fs-title')!, links = leaves.map((l) => l.querySelector('a')!), n = leaves.length;
  const pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!, paint = walls.map((w) => { pen.fillStyle = w; pen.fillRect(0, 0, 1, 1); const [r, g, b] = pen.getImageData(0, 0, 1, 1).data; return [r!, g!, b!]; });
  const open = leaves.map(() => 0), hinge = new Float32Array((n + 1) * 2), look = { x: 0, y: 0, tx: 0, ty: 0 }, drag = { on: false, x: 0, from: 0, far: 0, v: 0 };
  let W = 1, H = 1, wide = 1, slide = 0, frame = 0, before = 0, time = 0, at = 0, rush = 0, born = -1, over = -1, visible = true, dead = false, told = -1;
  const reach = () => Math.max(1, root.offsetHeight - H), goal = () => clamp(-root.getBoundingClientRect().top / reach()) * (n - 1);
  const go = (i: number) => window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top + (reach() * clamp(i, 0, n - 1)) / (n - 1), behavior: 'instant' });

  const draw = () => {
    const t = clamp((time - born) / 1.9), come = t >= 1 ? 1 : 1 - Math.pow(2, -9 * t) * Math.cos(t * 9.5), angle: number[] = [];
    for (let i = 0; i < n; i++) {
      const far = Math.abs(i - at), rest = 63 * ease(clamp((far - 0.12) / 1.05)), want = i === over && far > 0.5 ? 1 : 0; open[i]! += (want - open[i]!) * 0.12;
      const deg = rest - open[i]! * 17 + Math.sin(time * 0.8 + i * 1.7) * 0.9 * (rest / 63) + clamp(Math.abs(rush) * 5, 0, 13) * (far > 0.4 ? 1 : 0.5); angle[i] = (i % 2 ? -1 : 1) * (86 + (deg - 86) * come) * RAD;
    }
    // Every leaf begins at the hinge where the last one ended
    hinge[0] = 0; hinge[1] = 0; for (let i = 0; i < n; i++) { hinge[i * 2 + 2] = hinge[i * 2]! + Math.cos(angle[i]!) * wide; hinge[i * 2 + 3] = hinge[i * 2 + 1]! + Math.sin(angle[i]!) * wide; }
    const middle = (k: number, j: number) => { const i = clamp(k, 0, n - 1), a = Math.floor(i), b = Math.min(n - 1, a + 1), f = ease(i - a), m = (q: number) => (hinge[q * 2 + j]! + hinge[q * 2 + 2 + j]!) / 2; return m(a) + (m(b) - m(a)) * f; }, x0 = middle(at, 0), z0 = middle(at, 1);
    leaves.forEach((el, i) => {
      const a = angle[i]!, x = hinge[i * 2]! - x0, z = hinge[i * 2 + 1]! - z0, far = Math.abs(i - at), light = Math.cos(a - 0.42);
      el.style.transform = \`translate3d(\${x.toFixed(2)}px, 0, \${(-z).toFixed(2)}px) rotateY(\${(a / RAD).toFixed(3)}deg)\`; el.style.setProperty('--shade', clamp((1.02 - light) * 0.46, 0, 0.4).toFixed(3)); el.style.setProperty('--fold', clamp(Math.abs(a) / 1.1).toFixed(3)); el.style.setProperty('--near', (1 - ease(clamp((far - 0.15) / 0.35))).toFixed(3)); el.style.setProperty('--gleam', \`\${(50 + (a / RAD) * 1.9 + Math.sin(time * 0.35) * 12).toFixed(1)}%\`);
    });
    room.style.transform = \`translateY(\${((1 - come) * 4).toFixed(2)}%) rotateX(\${(-look.y * 2.2).toFixed(3)}deg) rotateY(\${(look.x * 5.5).toFixed(3)}deg)\`; title.style.transform = \`translate3d(\${((1 - (2 * at) / Math.max(1, n - 1)) * slide - look.x * Math.min(26, slide)).toFixed(1)}px, 0, 0)\`;
    const a = Math.floor(clamp(at, 0, n - 1)), b = Math.min(n - 1, a + 1), f = ease(clamp((at - a - 0.2) / 0.6)), c = paint[a]!.map((v, k) => Math.round(v + (paint[b]![k]! - v) * f)); stage.style.setProperty('--wall', \`rgb(\${c.join(' ')})\`);
    const now = Math.round(at); if (now !== told) { told = now; leaves.forEach((el, i) => { if (i === now) el.dataset.on = ''; else delete el.dataset.on; }); }
  };
  const tick = (now: number) => {
    frame = 0; if (dead) return; const dt = Math.min(0.04, (now - before) / 1000 || 0.016); before = now; time += dt; if (born < 0) { born = time; at = goal(); root.dataset.begun = ''; }
    if (!drag.on && Math.abs(drag.v) > 0.02) { window.scrollBy(0, (-drag.v * dt * reach()) / (n - 1)); drag.v *= Math.exp(-dt * 5); }
    const to = goal(), was = at; at += (to - at) * (1 - Math.exp(-dt * 7)); if (Math.abs(to - at) < 4e-4) at = to; rush += ((at - was) / dt - rush) * (1 - Math.exp(-dt * 6)); look.x += (look.tx - look.x) * (1 - Math.exp(-dt * 4)); look.y += (look.ty - look.y) * (1 - Math.exp(-dt * 4)); draw(); run();
  };
  const run = () => { if (!frame && !dead && visible && !document.hidden) frame = requestAnimationFrame(tick); };
  const measure = () => { W = stage.clientWidth; H = stage.clientHeight; wide = leaves[0]!.offsetWidth; const words = document.createRange(); words.selectNodeContents(title); slide = Math.max(0, (W - words.getBoundingClientRect().width) / 2 - 20); if (born >= 0) draw(); };

  root.dataset.live = ''; measure(); document.fonts.addEventListener('loadingdone', measure, { signal }); const sizes = new ResizeObserver(measure); sizes.observe(stage); const watch = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; before = performance.now(); run(); }); watch.observe(root); document.addEventListener('visibilitychange', () => { before = performance.now(); run(); }, { signal });
  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect(); if (e.pointerType === 'mouse') { look.tx = (e.clientX - r.left) / W - 0.5; look.ty = (e.clientY - r.top) / H - 0.5; over = leaves.indexOf((e.target as HTMLElement).closest<HTMLElement>('.fs-leaf')!); }
    if (drag.on) { const by = e.clientX - drag.x, v = (e.movementX / wide) * 60; drag.v = drag.v * 0.7 + v * 0.3; drag.far = Math.max(drag.far, Math.abs(by)); if (drag.far > 5) go(drag.from - (by / wide) * 1.15); }
  }, { signal });
  stage.addEventListener('pointerleave', () => { over = -1; look.tx = look.ty = 0; }, { signal });
  // A mouse can pull the screen along. Fingers already scroll the page.
  stage.addEventListener('pointerdown', (e) => { drag.far = 0; drag.v = 0; if (e.pointerType !== 'mouse' || e.button) return; drag.on = true; drag.x = e.clientX; drag.from = goal(); root.dataset.drag = ''; }, { signal });
  window.addEventListener('pointerup', () => { drag.on = false; delete root.dataset.drag; }, { signal }); stage.addEventListener('dragstart', (e) => e.preventDefault(), { signal });
  // The first click brings a panel to the front, the next one follows its link
  stage.addEventListener('click', (e) => { const i = leaves.indexOf((e.target as HTMLElement).closest<HTMLElement>('.fs-leaf')!); if (i < 0) return; if (drag.far > 5) e.preventDefault(); else if (e.detail && Math.abs(i - at) > 0.45) { e.preventDefault(); go(i); } }, { capture: true, signal });
  root.addEventListener('focusin', (e) => { const i = links.indexOf(e.target as HTMLAnchorElement); if (i >= 0 && (e.target as HTMLElement).matches(':focus-visible')) go(i); }, { signal });
  run();
  return () => { dead = true; stop.abort(); sizes.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); for (const el of [...leaves, room, title]) el.removeAttribute('style'); stage.style.removeProperty('--wall'); leaves.forEach((el) => delete el.dataset.on); for (const k of ['live', 'begun', 'drag']) delete root.dataset[k]; };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function FoldingScreen({ title = 'Take a seat', panels = PANELS, action = 'See the chair', pace = 0.75, className, style }: FoldingScreenProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), id = useId(), list = panels.slice(0, 9), walls = JSON.stringify(list.map((p) => p.wall));

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)'); let end: (() => void) | null = null;
    const begin = () => { end?.(); end = !calm.matches && root.current && stage.current ? createScreen(root.current, stage.current, JSON.parse(walls) as string[]) : null; };
    begin(); calm.addEventListener('change', begin);
    return () => { calm.removeEventListener('change', begin); end?.(); };
  }, [walls]);

  return (
    <section ref={root} className={\`fs\${className ? \` \${className}\` : ''}\`} style={{ '--fs-room': clamp(pace, 0.4, 1.5) * (list.length - 1), '--fs-letters': title.length, ...style } as CSSProperties} aria-labelledby={\`\${id}t\`}>
      <div ref={stage} className="fs-stage" style={{ '--wall': list[0]?.wall } as CSSProperties}>
        <h2 id={\`\${id}t\`} className="fs-title">{title}</h2>
        <div className="fs-view"><ul className="fs-room">
          {list.map((p, i) => (
            <li key={p.name} className="fs-leaf"><a href={p.href} draggable={false} style={{ color: p.ink }}>
              <img src={p.photo.src} srcSet={p.photo.srcSet} sizes="(max-aspect-ratio: 1/1) 80vw, 45vh" alt="" loading={i > 2 ? 'lazy' : 'eager'} onError={again} style={{ objectPosition: p.photo.at }} draggable={false} />
              <span className="fs-light" aria-hidden="true" />
              <span className="fs-top"><strong>{p.name}</strong>{p.price && <b>{p.price}</b>}</span>
              <span className="fs-more">{p.text && <span>{p.text}</span>}<em>{action}</em></span>
            </a><span className="fs-mirror" aria-hidden="true"><img src={p.photo.src} srcSet={p.photo.srcSet} sizes="(max-aspect-ratio: 1/1) 80vw, 45vh" alt="" loading="lazy" style={{ objectPosition: p.photo.at }} draggable={false} /></span></li>
          ))}
        </ul></div>
      </div>
    </section>
  );
}

export default FoldingScreen;
`;export{e as default};