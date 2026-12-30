var e=`'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import './PolaroidWall.css';

/* ---------------------------------- Props --------------------------------- */

export interface Print {
  src: string;
  alt: string;
  /** Written by hand on the white edge. Two or three words. */
  caption: string;
  /** Shown when the print is taken off the wall. */
  quote: string;
  name: string;
  /** Under the name, for example the trip and the date. */
  detail?: string;
  /** Which part of the photo to keep, as in CSS object-position. */
  focus?: string;
}

export interface PolaroidWallProps {
  title?: ReactNode;
  lead?: ReactNode;
  prints?: Print[];
  /** A link under the lead. Pass null for none. */
  action?: { label: string; href: string } | null;
  /** Colour of the painted wall. */
  wall?: string;
  /** Colour of the text on the wall. */
  chalk?: string;
  /** Pull of gravity. 1 is a heavy card, 0.4 is slow and dreamy. */
  gravity?: number;
  tidyLabel?: string;
  scatterLabel?: string;
  closeLabel?: string;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=720&h=720&q=80&auto=format&fit=crop\`;
const PRINTS: Print[] = [
  { src: photo('1578244735162-17d2a0c5bb62'), alt: 'Red train curving past a turquoise mountain lake, seen from its own window', caption: 'window seat!', quote: 'I had packed three books. I never opened one of them, because the window was better.', name: 'Ilse M.', detail: 'Lakes by rail, June' },
  { src: photo('1727640826445-1672a9c4da75'), alt: 'Small yellow tent on red earth at the rim of a canyon', caption: 'room with a view', quote: 'You carried the tent up, we carried the coffee. Fair deal.', name: 'Tomasz and Bea', detail: 'Canyon rim, October' },
  { src: photo('1764539780880-bbf771b7a102'), alt: 'Small lit sauna on a frozen lake at dusk', caption: 'then we jumped in', quote: 'Ninety degrees inside, two degrees in the lake. I have never slept like that.', name: 'Noor A.', detail: 'Winter lakes, February' },
  { src: photo('1511185307590-3c29c11275ca'), alt: 'Lone tree on red desert dunes with mountains behind', caption: 'the only shade', quote: 'Our guide knew this tree by name. By the second day, so did we.', name: 'Femi O.', detail: 'Red desert, March' },
  { src: photo('1767076375923-afcbc92bc5a3'), alt: 'Green northern lights over a snowy mountain and a small fishing village', caption: '2 am, no regrets', quote: 'They promised to wake us if the sky did anything. They knocked at two in the morning.', name: 'Greta and Paul', detail: 'Northern coast, January' },
  { src: photo('1771200478899-85601be7224c'), alt: 'A surfer rides a long wave in front of a pink town', caption: 'lesson no. 4', quote: 'Three days of falling over, then this. My whole family has seen the photo twice.', name: 'Rui S.', detail: 'Surf week, September' },
  { src: photo('1510343513665-4527e381af08'), alt: 'View from a bed through open van doors to a dark forest and mountains', caption: 'good morning', quote: 'No plan, a full tank and a list of places to park. Best week of the year.', name: 'Hana K.', detail: 'Van and forest, May' },
  { src: photo('1526565311-3355ff9ab57d'), alt: 'Two green and white striped beach umbrellas against a deep blue sky', caption: 'did nothing. bliss', quote: 'I asked for a holiday where nothing happens. You took it seriously.', name: 'Colm D.', detail: 'Slow coast, August' },
  { src: photo('1701143917332-4639dbfeaa29'), alt: 'View out of a large ice cave towards a mountain', caption: 'colder than it looks', quote: 'My daughter calls it the inside of a glacier mint. She is right.', name: 'Yuki and Mei', detail: 'Glacier walk, April' },
];

/* ---------------------------------- Physics -------------------------------- */

const RATIO = 1.2; // height of a print for a width of 1
const PIN = 0.045; // the pin sits this far from the top edge

interface Body {
  el: HTMLElement; shade: HTMLElement;
  x: number; y: number; vx: number; vy: number; // the point it hangs from, on the wall
  tx: number; ty: number; // where that point is going
  gx: number; gy: number; // the same point on the print
  a: number; spin: number; // angle and its speed
  lift: number; up: number;
  held: boolean; loose: boolean; moved: boolean; asleep: boolean;
}

/** The same numbers every time, so that the wall looks alike on each visit. */
const noise = (i: number, k: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
/** Longer captions are written smaller. */
const fit = (text: string): CSSProperties => ({ fontSize: \`\${Math.min(14.5, 236 / Math.max(1, text.length))}cqi\` });
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(Math.max(a, b), v));

function createWall(root: HTMLElement, head: HTMLElement, items: HTMLElement[], pull: { current: number }, onOpen: (i: number) => void) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), stop = new AbortController(), on = { signal: stop.signal };
  let W = 0, H = 0, w = 200, h = 240, frame = 0, before = 0, top = items.length + 1, tidy = false, first = true;
  const bodies: Body[] = items.map((el) => ({ el, shade: el.firstElementChild as HTMLElement, x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, gx: 0, gy: 0, a: 0, spin: 0, lift: 0, up: 0, held: false, loose: false, moved: false, asleep: true }));

  /* A place for every print, around the heading */
  const arrange = (all: boolean) => {
    const oldW = W, oldH = H, n = bodies.length;
    root.style.minHeight = '';
    W = root.clientWidth;
    const box = root.getBoundingClientRect(), hb = head.getBoundingClientRect(), narrow = W < 760;
    const right = hb.right - box.left + 24, bottom = hb.bottom - box.top + 20;
    if (narrow) root.style.minHeight = \`\${bottom + Math.ceil(n / 2) * (W / 2) * 1.2 + 40}px\`;
    H = root.clientHeight;
    // Try more and more rows. Every row takes prints in proportion to its free length; keep what gives the largest prints
    let cells: { x: number; y: number; w: number; h: number }[] = [], best = 0;
    for (let rows = narrow ? Math.ceil(n / 2) : 1; rows <= (narrow ? Math.ceil(n / 2) : 9); rows++) {
      const from = narrow ? bottom : 0, ch = (H - from) / rows, spans = Array.from({ length: rows }, (_, r) => { const x = !narrow && from + (r + 0.1) * ch < bottom ? right : 0; return { x, len: W - x, k: 0 }; });
      for (let i = 0; i < n; i++) spans.reduce((a, s) => (s.len / (s.k + 1) > a.len / (a.k + 1) + 0.01 ? s : a)).k++;
      const size = Math.min(ch / RATIO, ...spans.map((s) => s.len / Math.max(1, s.k)));
      if (size > best) { best = size; cells = spans.flatMap((s, r) => Array.from({ length: s.k }, (_, i) => ({ x: s.x + (i * s.len) / s.k, y: from + r * ch, w: s.len / s.k, h: ch }))); }
    }
    const one = cells[0] ?? { x: 0, y: 0, w: W, h: H };
    w = Math.min(best * (tidy ? 0.86 : 0.92), 320); h = w * RATIO;
    root.style.setProperty('--_w', \`\${w}px\`);
    bodies.forEach((b, i) => {
      const cell = cells[i] ?? one, j = tidy ? 0 : 1;
      b.gx = clamp(all || !b.moved ? w * (0.5 + noise(i, 1) * 0.055 * j) : (b.gx / (parseFloat(b.el.dataset.w ?? '') || w)) * w, 0, w); b.gy = h * PIN;
      b.el.dataset.w = String(w);
      if (all || !b.moved) {
        b.moved = false;
        b.tx = cell.x + cell.w / 2 + noise(i, 2) * (cell.w - w * 0.8) * 0.3 * j; b.ty = cell.y + (cell.h - h) / 2 + b.gy + noise(i, 3) * (cell.h - h * 0.84) * 0.3 * j;
        b.tx = clamp(b.tx, w * 0.6, W - w * 0.6); b.ty = clamp(b.ty, h * 0.1, H - h * 1.02);
      } else { b.tx *= W / (oldW || W); b.ty *= H / (oldH || H); }
      bound(b);
      if (first || !all) { b.x = b.tx; b.y = b.ty; b.vx = b.vy = 0; if (first && !calm.matches) b.a = noise(i, 4) * 0.5; }
      b.asleep = false;
    });
    first = false; wake();
  };
  const bound = (b: Body) => { b.tx = clamp(b.tx, w * 0.36, W - w * 0.36); b.ty = clamp(b.ty, h * 0.08, H - h * 0.86); };

  /* The print hangs from one point and swings around it */
  const step = (b: Body, dt: number) => {
    const k = b.held ? 1500 : 260, ax = clamp((b.tx - b.x) * k - b.vx * 2 * Math.sqrt(k), -26000, 26000), ay = clamp((b.ty - b.y) * k - b.vy * 2 * Math.sqrt(k), -26000, 26000);
    b.vx += ax * dt; b.vy += ay * dt; b.x += b.vx * dt; b.y += b.vy * dt;
    const cx = w / 2 - b.gx, cy = Math.max(h / 2 - b.gy, h * 0.3), sin = Math.sin(b.a), cos = Math.cos(b.a), rx = cx * cos - cy * sin, ry = cx * sin + cy * cos;
    const turn = (rx * (2600 * pull.current - ay * 0.6) + ry * ax * 0.6) / ((w * w + h * h) / 12 + cx * cx + cy * cy);
    b.spin = clamp((b.spin + turn * dt) * Math.exp(-(b.held ? 5 : 2.5) * dt), -16, 16); b.a += b.spin * dt;
    b.up = (b.up + ((b.held || b.loose ? 1 : 0) - b.lift) * 420 * dt) * Math.exp(-30 * dt); b.lift += b.up * dt;
    if (b.loose && Math.hypot(b.tx - b.x, b.ty - b.y) < 2) land(b);
    b.asleep = !b.held && !b.loose && Math.abs(b.spin) < 0.012 && Math.abs(turn) < 0.35 && Math.abs(b.vx) + Math.abs(b.vy) < 2 && Math.abs(b.lift) < 0.004;
    if (b.asleep) b.spin = b.vx = b.vy = 0;
  };
  /** The pin goes in, and the wall shakes a little for the neighbours. */
  const land = (b: Body) => {
    b.loose = false; delete b.el.dataset.held;
    if (calm.matches) return;
    for (const o of bodies) if (o !== b && !o.held) { const d = Math.hypot(o.x - b.x, o.y - b.y); if (d < w * 2.4) { o.spin += (o.x < b.x ? 1 : -1) * 0.9 * (1 - d / (w * 2.4)); o.asleep = false; } }
  };
  const paint = (b: Body) => {
    const s = 1 + b.lift * 0.05, dx = 5 + b.lift * 24, dy = 9 + b.lift * 38, cos = Math.cos(b.a), sin = Math.sin(b.a);
    b.el.style.transform = \`translate(\${b.x.toFixed(2)}px,\${b.y.toFixed(2)}px) rotate(\${b.a.toFixed(4)}rad) scale(\${s.toFixed(4)}) translate(\${(-b.gx).toFixed(2)}px,\${(-b.gy).toFixed(2)}px)\`;
    b.shade.style.transform = \`translate(\${(dx * cos + dy * sin).toFixed(1)}px,\${(dy * cos - dx * sin).toFixed(1)}px)\`;
    b.shade.style.opacity = (1 - clamp(b.lift, 0, 1) * 0.35).toFixed(2);
    b.el.style.setProperty('--_px', \`\${b.gx.toFixed(1)}px\`);
  };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 1 / 30) / 4;
    before = now; frame = 0;
    for (const b of bodies) {
      if (b.asleep) continue;
      if (calm.matches) { b.x = b.tx; b.y = b.ty; b.vx = b.vy = b.spin = 0; b.a = Math.atan2(w / 2 - b.gx, Math.max(h / 2 - b.gy, h * 0.3)); b.lift = b.held ? 1 : 0; if (b.loose) land(b); b.asleep = !b.held; }
      else for (let i = 0; i < 4 && !b.asleep; i++) step(b, dt);
      paint(b);
    }
    if (bodies.some((b) => !b.asleep)) frame = requestAnimationFrame(tick);
  };
  const wake = () => { if (!frame && !document.hidden) { before = performance.now(); frame = requestAnimationFrame(tick); } };
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; wake(); }, on);

  /* Move the point it hangs from without moving the print */
  const regrip = (b: Body, gx: number, gy: number) => {
    const dx = gx - b.gx, dy = gy - b.gy, cos = Math.cos(b.a), sin = Math.sin(b.a), mx = dx * cos - dy * sin, my = dx * sin + dy * cos;
    b.gx = gx; b.gy = gy; b.x += mx; b.y += my; b.tx += mx; b.ty += my;
  };
  const front = (b: Body) => { b.el.style.zIndex = String(++top); };

  items.forEach((el, i) => {
    const b = bodies[i]!, button = el.querySelector('button')!;
    let id = -1, sx = 0, sy = 0, dragged = false, speed = { x: 0, y: 0, t: 0, px: 0, py: 0 };
    const at = (e: PointerEvent) => { const r = root.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    button.addEventListener('pointerdown', (e) => { if (e.button || id >= 0) return; id = e.pointerId; dragged = false; ({ x: sx, y: sy } = at(e)); }, on);
    button.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      const p = at(e);
      if (!dragged) {
        if (Math.hypot(p.x - sx, p.y - sy) < 6) return;
        dragged = true; button.setPointerCapture(id);
        const dx = sx - b.x, dy = sy - b.y, cos = Math.cos(b.a), sin = Math.sin(b.a);
        b.tx = b.x; b.ty = b.y; regrip(b, clamp(b.gx + dx * cos + dy * sin, 0, w), clamp(b.gy + dy * cos - dx * sin, 0, h));
        b.held = b.moved = true; b.loose = false; el.dataset.held = ''; front(b); speed = { x: 0, y: 0, t: e.timeStamp, px: p.x, py: p.y };
      }
      const dt = Math.max(1, e.timeStamp - speed.t) / 1000;
      if (dt > 0.004) { speed.x += ((p.x - speed.px) / dt - speed.x) * 0.4; speed.y += ((p.y - speed.py) / dt - speed.y) * 0.4; speed.t = e.timeStamp; speed.px = p.x; speed.py = p.y; }
      b.tx = p.x; b.ty = p.y; b.asleep = false; wake();
    }, on);
    const drop = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      id = -1;
      if (!b.held) return;
      const still = calm.matches || e.timeStamp - speed.t > 90;
      b.held = false; b.loose = true;
      regrip(b, clamp(b.gx, w * 0.37, w * 0.63), h * PIN);
      if (!still) { b.tx += clamp(speed.x * 0.14, -420, 420); b.ty += clamp(speed.y * 0.14, -420, 420); }
      bound(b); b.asleep = false; wake();
    };
    button.addEventListener('pointerup', drop, on); button.addEventListener('pointercancel', drop, on);
    button.addEventListener('click', (e) => { if (dragged && e.detail) { dragged = false; return; } front(b); onOpen(i); }, on);
    button.addEventListener('focus', () => { if (button.matches(':focus-visible')) front(b); }, on);
  });

  let seen = 0;
  const watch = new ResizeObserver(() => { if (root.clientWidth !== seen) { seen = root.clientWidth; arrange(false); } });
  watch.observe(root);
  let live = true;
  document.fonts?.ready.then(() => { if (live) arrange(false); });

  return {
    nudge(i: number, dx: number, dy: number) { const b = bodies[i]!; b.tx += dx; b.ty += dy; bound(b); b.moved = true; b.asleep = false; wake(); },
    tidy(v: boolean) { tidy = v; arrange(true); },
    angle: (i: number) => bodies[i]?.a ?? 0,
    destroy() { live = false; stop.abort(); watch.disconnect(); cancelAnimationFrame(frame); root.style.minHeight = ''; },
  };
}

/* -------------------------------- Component -------------------------------- */

export function PolaroidWall({
  title = 'They came back with these', lead = 'Real trips, pinned up by the people who took them. Drag a photo about, or press it to read the story.',
  prints = PRINTS, action = { label: 'Plan a trip', href: '#' }, wall = '#59642f', chalk = '#f7f0d8', gravity = 1,
  tidyLabel = 'Line them up', scatterLabel = 'Scatter them again', closeLabel = 'Pin it back', className, style,
}: PolaroidWallProps) {
  const root = useRef<HTMLElement>(null), head = useRef<HTMLDivElement>(null), list = useRef<HTMLUListElement>(null), dialog = useRef<HTMLDialogElement>(null), big = useRef<HTMLDivElement>(null);
  const engine = useRef<ReturnType<typeof createWall> | null>(null), pull = useRef(gravity), leaving = useRef(false);
  const [open, setOpen] = useState<number | null>(null), [shown, setShown] = useState(0), [tidy, setTidy] = useState(false);
  useEffect(() => { pull.current = gravity; }, [gravity]);

  useEffect(() => {
    if (!root.current || !head.current || !list.current) return;
    const el = root.current;
    el.dataset.live = '';
    const made = createWall(el, head.current, Array.from(list.current.children) as HTMLElement[], pull, (i) => { setShown(i); setOpen(i); });
    engine.current = made;
    return () => { made.destroy(); engine.current = null; delete el.dataset.live; };
  }, [prints.length]);

  /** From the place on the wall to the place in front of you, or back. */
  const fly = useCallback((i: number, back: boolean) => {
    const card = list.current?.children[i] as HTMLElement | undefined, to = big.current;
    if (!card || !to || matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
    const a = card.getBoundingClientRect(), b = to.getBoundingClientRect();
    const there = { transform: \`translate(\${a.left + a.width / 2 - b.left - b.width / 2}px,\${a.top + a.height / 2 - b.top - b.height / 2}px) rotate(\${engine.current?.angle(i) ?? 0}rad) scale(\${card.offsetWidth / to.offsetWidth})\` }, here = { transform: 'none' };
    return to.animate(back ? [here, there] : [there, here], { duration: back ? 300 : 520, easing: back ? 'cubic-bezier(0.5,0,0.3,1)' : 'cubic-bezier(0.2,1,0.3,1)', fill: back ? 'forwards' : 'none' });
  }, []);

  // The print is hidden while you hold it, so the browser cannot give the focus back by itself
  const was = useRef<number | null>(null);
  useEffect(() => {
    if (open === null && was.current !== null) list.current?.children[was.current]?.querySelector('button')?.focus({ preventScroll: true });
    was.current = open;
  }, [open]);

  useEffect(() => {
    const d = dialog.current;
    if (open === null || !d || d.open) return;
    leaving.current = false;
    d.showModal(); big.current?.getAnimations().forEach((x) => x.cancel()); fly(open, false);
  }, [open, fly]);

  const close = async () => {
    const d = dialog.current;
    if (!d?.open || leaving.current || open === null) return;
    leaving.current = true; d.dataset.leaving = '';
    await fly(open, true)?.finished.catch(() => {});
    delete d.dataset.leaving; d.close();
  };
  const keys = (e: ReactKeyboardEvent, i: number) => {
    const way = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, [number, number]>)[e.key];
    if (way) { e.preventDefault(); engine.current?.nudge(i, way[0] * 36, way[1] * 36); }
  };

  const one = prints[shown];
  return (
    <section ref={root} className={['pw', className].filter(Boolean).join(' ')} style={{ '--pw-wall': wall, '--pw-chalk': chalk, ...style } as CSSProperties}>
      <div className="pw-light" aria-hidden="true"><i /></div>
      <div ref={head} className="pw-head">
        <h2>{title}</h2>
        <p>{lead}</p>
        <div className="pw-do">
          {action && <a href={action.href}>{action.label}</a>}
          <button type="button" onClick={() => { engine.current?.tidy(!tidy); setTidy(!tidy); }}>{tidy ? scatterLabel : tidyLabel}</button>
        </div>
      </div>
      <ul ref={list} className="pw-wall">
        {prints.map((p, i) => (
          <li key={i} className="pw-print" data-away={open === i || undefined}>
            <span className="pw-shade" />
            <button type="button" className="pw-card" aria-haspopup="dialog" aria-label={\`\${p.caption}. Photo by \${p.name}. Read the story\`} onKeyDown={(e) => keys(e, i)}>
              <img src={p.src} alt="" style={{ objectPosition: p.focus }} draggable={false} loading="lazy" decoding="async" />
              <span className="pw-hand" style={fit(p.caption)}>{p.caption}</span>
            </button>
            <span className="pw-pin" />
          </li>
        ))}
      </ul>
      <dialog ref={dialog} className="pw-near" aria-label={one ? \`\${one.name}: \${one.caption}\` : undefined}
        onCancel={(e) => { e.preventDefault(); void close(); }} onClose={() => setOpen(null)} onClick={(e) => { if (e.target === e.currentTarget) void close(); }}>
        {one && (
          <div className="pw-story">
            <div ref={big} className="pw-card pw-big">
              <img src={one.src} alt={one.alt} style={{ objectPosition: one.focus }} />
              <span className="pw-hand" style={fit(one.caption)}>{one.caption}</span>
            </div>
            <div className="pw-words">
              <blockquote>{one.quote}</blockquote>
              <p><strong>{one.name}</strong>{one.detail && <span>{one.detail}</span>}</p>
              <button type="button" onClick={() => void close()}>{closeLabel}</button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

export default PolaroidWall;
`;export{e as default};