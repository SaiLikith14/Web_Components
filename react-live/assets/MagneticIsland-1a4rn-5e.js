var e=`'use client';

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import './MagneticIsland.css';

/* ---------------------------------- Props --------------------------------- */

export interface IslandLink { label: string; href: string; note?: string }

export interface IslandItem {
  label: string;
  /** Where it leads. Leave it out when the item only opens its links. */
  href?: string;
  /** With links, the island pours open to show them. */
  links?: IslandLink[];
  /** A picture beside the links. */
  picture?: { src: string; alt: string };
  /** Marks the page the visitor is on. */
  current?: boolean;
}

export interface MagneticIslandProps {
  brand?: ReactNode;
  brandHref?: string;
  items?: IslandItem[];
  /** The bead on the right. It jumps when \`badge\` goes up. Pass null for none. */
  action?: { label: string; icon?: ReactNode; href?: string; onClick?: () => void; badge?: number } | null;
  /** Colour of the liquid, of the text on it, and of the drop behind the active item. */
  skin?: string;
  ink?: string;
  accent?: string;
  /** How far the edge reaches for the pointer, 0 to 2. */
  magnet?: number;
  /** Springiness: 0.5 is thick like honey, 1.5 is lively. */
  bounce?: number;
  /** Word on the button that opens the menu on narrow screens. */
  menuLabel?: string;
  className?: string;
  style?: CSSProperties;
}

const ITEMS: IslandItem[] = [
  { label: 'Swim', links: [{ label: 'Suits', note: 'Cut for long days', href: '#suits' }, { label: 'Goggles', note: 'Clear and tinted', href: '#goggles' }, { label: 'Towels', note: 'Dry in an hour', href: '#towels' }] },
  { label: 'Lessons', links: [{ label: 'First strokes', note: 'Six mornings', href: '#first' }, { label: 'Open water', note: 'With a guide', href: '#open' }] },
  { label: 'Tides', href: '#tides', current: true },
  { label: 'Visit', href: '#visit' },
];

const BAG = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.5h14l-1 11.5H6L5 8.5Z M8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5" /></svg>;

/* --------------------------------- Liquid --------------------------------- */

const POINTS = 88;
const useIsoEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

interface Spring { v: number; s: number; to: number }
const spring = (v = 0): Spring => ({ v, s: 0, to: v });
function move(a: Spring, k: number, c: number, dt: number) { a.s += ((a.to - a.v) * k - a.s * c) * dt; a.v += a.s * dt; }
const asleep = (a: Spring) => Math.abs(a.to - a.v) < 0.05 && Math.abs(a.s) < 0.4;

/** A point on the outline of a rounded box, and the direction that faces out. */
function outline(t: number, x: number, y: number, w: number, h: number, r: number) {
  const a = w - 2 * r, b = h - 2 * r, arc = (Math.PI / 2) * r, total = 2 * a + 2 * b + 4 * arc;
  let d = t * total;
  const sides = [[a, x + r, y, 1, 0], [b, x + w, y + r, 0, 1], [a, x + w - r, y + h, -1, 0], [b, x, y + h - r, 0, -1]] as const;
  const corners = [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]] as const;
  for (let i = 0; i < 4; i++) {
    const [len, sx, sy, dx, dy] = sides[i]!;
    if (d <= len) return { x: sx + dx * d, y: sy + dy * d, nx: dy, ny: -dx };
    d -= len;
    if (d <= arc || i === 3) { const [cx, cy, from] = corners[i]!, q = from + d / r; return { x: cx + Math.cos(q) * r, y: cy + Math.sin(q) * r, nx: Math.cos(q), ny: Math.sin(q) }; }
    d -= arc;
  }
  return { x, y, nx: 0, ny: -1 };
}

interface Want { width: number; height: number; mark: { x: number; w: number } | null }
interface Pool { aim: (w: Want) => void; jolt: () => void; stop: () => void }
interface Parts { root: HTMLElement; main: HTMLElement; bead: HTMLElement | null; skin: SVGPathElement; drop: SVGCircleElement | null; mark: SVGRectElement; filter: SVGFilterElement }
interface Feel { magnet: number; bounce: number }

function createPool(p: Parts, feel: () => Feel): Pool {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const width = spring(), height = spring(), left = spring(), right = spring(), shown = spring(0), close = spring(0), bx = spring(), by = spring(), pulse = spring(0);
  const d = new Float32Array(POINTS), v = new Float32Array(POINTS);
  const mouse = { x: 0, y: -999, near: false };
  let frame = 0, last = 0, first = true;
  let rest = { x: 0, y: 0, w: 0, h: 0, bead: 0, br: 0 };

  function measure() {
    rest = { x: p.main.offsetLeft, y: p.main.offsetTop, w: p.main.offsetWidth, h: p.main.offsetHeight, bead: p.bead ? p.bead.offsetLeft + p.bead.offsetWidth / 2 : 0, br: p.bead ? p.bead.offsetWidth / 2 : 0 };
  }

  const box = () => {
    const w = Math.max(width.v, 40), h = Math.max(height.v, 40);
    return { x: rest.x + rest.w / 2 - w / 2, y: rest.y, w, h, r: Math.min(rest.h / 2, h / 2) };
  };

  /** One small step of time. Says whether anything still moves. */
  function simulate(dt: number) {
    const { magnet, bounce } = feel(), c = 17 / bounce, w0 = width.s, h0 = height.s;
    // The menu grows a little faster to the side than down, like something poured
    move(width, 210, c * 1.15, dt); move(height, 170, c * 1.1, dt); move(shown, 180, 24, dt);
    // The front of the drop runs ahead, its tail catches up
    const ahead = left.to + right.to > left.v + right.v;
    move(left, ahead ? 150 : 340, ahead ? 19 : 25, dt); move(right, ahead ? 340 : 150, ahead ? 25 : 19, dt);
    const kick = (Math.abs(width.s - w0) + Math.abs(height.s - h0)) * 0.02;
    if (kick > 0.6) for (let i = 0; i < POINTS; i++) v[i] = v[i]! + Math.sin(i * 0.9) * Math.min(kick, 6);

    const { x, y, w, h, r } = box();
    if (p.bead) {
      // The bead leans to the pointer, and closes the gap when something comes near
      const home = rest.bead + (w - rest.w) / 2, my = rest.y + rest.br, near = mouse.near ? magnet : 0;
      const pull = Math.exp(-((Math.hypot(mouse.x - home, mouse.y - my) / 90) ** 2)) * near;
      const between = mouse.y < rest.y + rest.h + 60 ? Math.exp(-(((mouse.x - (home - rest.br)) / 130) ** 2)) * Math.min(near, 1) : 0;
      close.to = -between * 13;
      bx.to = Math.max(-9, Math.min(9, (mouse.x - home) * 0.3)) * pull; by.to = Math.max(-9, Math.min(9, (mouse.y - my) * 0.3)) * pull;
      move(close, 150, c, dt); move(bx, 240, c, dt); move(by, 240, c, dt); move(pulse, 420, c * 0.75, dt);
    }

    // Every point of the outline is a spring tied to its neighbours, and the pointer is a magnet
    let restless = 0;
    for (let i = 0; i < POINTS; i++) {
      let to = 0;
      if (mouse.near) {
        const o = outline(i / POINTS, x, y, w, h, r), dx = mouse.x - o.x, dy = mouse.y - o.y, out = dx * o.nx + dy * o.ny;
        to = Math.exp(-((Math.hypot(dx, dy) / 62) ** 2)) * (out > 0 ? Math.min(20, 5 + out * 0.6) : 5) * magnet;
      }
      const side = d[(i + 1) % POINTS]! + d[(i + POINTS - 1) % POINTS]! - 2 * d[i]!;
      v[i] = (v[i]! + ((to - d[i]!) * 190 + side * 260) * dt) * Math.exp(-(9.5 / bounce) * dt);
      restless = Math.max(restless, Math.abs(v[i]!));
    }
    for (let i = 0; i < POINTS; i++) d[i] = Math.max(-10, Math.min(24, d[i]! + v[i]! * dt));
    return restless > 0.8 || ![width, height, left, right, shown, close, bx, by, pulse].every(asleep);
  }

  function paint() {
    if (calm.matches) {
      for (const s of [width, height, left, right, shown]) { s.v = s.to; s.s = 0; }
      for (const s of [close, bx, by, pulse]) s.v = s.s = 0;
      d.fill(0); v.fill(0);
    }
    const { x, y, w, h, r } = box();
    let beadX = 0, path = '';
    if (p.bead) {
      beadX = rest.bead + (w - rest.w) / 2 + close.v + bx.v;
      p.bead.style.transform = \`translate(\${(beadX - rest.bead).toFixed(2)}px, \${by.v.toFixed(2)}px)\`;
      p.drop?.setAttribute('cx', beadX.toFixed(2)); p.drop?.setAttribute('cy', (rest.y + rest.br + by.v).toFixed(2));
      p.drop?.setAttribute('r', String(Math.max(4, rest.br + pulse.v)));
    }
    const at = Array.from({ length: POINTS }, (_, i) => { const o = outline(i / POINTS, x, y, w, h, r); return [o.x + o.nx * d[i]!, o.y + o.ny * d[i]!] as const; });
    for (let i = 0; i <= POINTS; i++) {
      const a = at[i % POINTS]!, b = at[(i + 1) % POINTS]!, end = \`\${((a[0] + b[0]) / 2).toFixed(1)} \${((a[1] + b[1]) / 2).toFixed(1)}\`;
      path += i ? \`Q\${a[0].toFixed(1)} \${a[1].toFixed(1)} \${end}\` : \`M\${end}\`;
    }
    p.skin.setAttribute('d', path + 'Z');

    const mw = Math.max(0, right.v - left.v), thin = Math.min(10, Math.abs(left.s + right.s) * 0.004), mh = Math.max(0, (rest.h - 16 - thin) * Math.min(1, shown.v));
    p.mark.setAttribute('x', (rest.x + left.v).toFixed(2)); p.mark.setAttribute('width', mw.toFixed(2));
    p.mark.setAttribute('y', (rest.y + (rest.h - mh) / 2).toFixed(2)); p.mark.setAttribute('height', mh.toFixed(2)); p.mark.setAttribute('rx', (mh / 2).toFixed(2));

    // Keep the filtered area as small as the liquid
    const from = x - 44, till = Math.max(x + w, beadX + rest.br) + 44;
    p.filter.setAttribute('x', from.toFixed(0)); p.filter.setAttribute('y', (y - 44).toFixed(0)); p.filter.setAttribute('width', (till - from).toFixed(0)); p.filter.setAttribute('height', (h + 96).toFixed(0));
    p.root.style.setProperty('--mi-w', \`\${w.toFixed(1)}px\`); p.root.style.setProperty('--mi-h', \`\${Math.max(0, h - rest.h).toFixed(1)}px\`);
  }

  function tick(now: number) {
    let time = Math.min((now - last) / 1000, 1 / 15), more = true;
    last = now; frame = 0;
    // Small steps keep stiff springs stable on slow screens
    while (time > 0) { more = simulate(Math.min(time, 1 / 120)); time -= 1 / 120; }
    paint();
    if (more && !document.hidden) frame = requestAnimationFrame(tick);
  }
  const wake = () => { if (calm.matches) { paint(); return; } if (!frame && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); } };

  const off = new AbortController(), { signal } = off;
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const b = p.root.getBoundingClientRect(), was = mouse.near;
    mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top;
    mouse.near = mouse.y < rest.y + height.v + 110 && mouse.y > rest.y - 110;
    if (mouse.near || was) wake();
  }, { signal, passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mouse.near = false; wake(); }, { signal });
  document.addEventListener('visibilitychange', wake, { signal });
  calm.addEventListener('change', wake, { signal });

  return {
    aim(want) {
      measure();
      width.to = want.width; height.to = want.height;
      shown.to = want.mark ? 1 : 0;
      if (want.mark) {
        left.to = want.mark.x; right.to = want.mark.x + want.mark.w;
        if (shown.v < 0.05) { left.v = right.v = want.mark.x + want.mark.w / 2; left.s = right.s = 0; }
      }
      if (first) { first = false; for (const s of [width, height, shown, left, right]) { s.v = s.to; s.s = 0; } paint(); }
      wake();
    },
    jolt() { if (!calm.matches) { pulse.s = 260; for (let i = 0; i < 12; i++) v[(Math.round(POINTS * 0.36) + i) % POINTS] = 90 * Math.sin((i / 12) * Math.PI); } wake(); },
    stop() { cancelAnimationFrame(frame); off.abort(); },
  };
}

/* -------------------------------- Component -------------------------------- */

export function MagneticIsland({
  brand = 'Tidemark', brandHref = '#', items = ITEMS, action = { label: 'Bag', badge: 0 },
  skin = '#fffdf5', ink = '#0d2b2e', accent = '#ffcf24', magnet = 1, bounce = 1, menuLabel = 'Menu', className, style,
}: MagneticIslandProps) {
  const root = useRef<HTMLElement>(null), main = useRef<HTMLElement>(null), bead = useRef<HTMLElement | null>(null), list = useRef<HTMLUListElement>(null), menu = useRef<HTMLButtonElement>(null);
  const skinRef = useRef<SVGPathElement>(null), dropRef = useRef<SVGCircleElement>(null), markRef = useRef<SVGRectElement>(null), filterRef = useRef<SVGFilterElement>(null);
  const pool = useRef<Pool | null>(null), feel = useRef<Feel>({ magnet, bounce }), timer = useRef(0);
  const [open, setOpen] = useState(-1);      // the item that shows its links
  const [sheet, setSheet] = useState(false); // the whole menu, on narrow screens
  const [over, setOver] = useState(-1);      // the item under the pointer or the focus
  const [compact, setCompact] = useState(false);
  const [live, setLive] = useState(false);
  const id = useId(), goo = \`goo\${id.replace(/[^\\w-]/g, '')}\`, current = items.findIndex((i) => i.current);

  useEffect(() => { feel.current = { magnet, bounce }; }, [magnet, bounce]);

  // Tells the liquid what shape to take
  const aim = useCallback(() => {
    const m = main.current, l = list.current;
    if (!m || !l || !menu.current) return;
    const small = menu.current.offsetWidth > 0;
    setCompact(small);
    const row = m.offsetHeight;
    let width = m.offsetWidth, height = row, mark: Want['mark'] = null;
    if (small) { if (sheet) height += l.offsetHeight; }
    else {
      const panel = open >= 0 ? l.children[open]?.querySelector<HTMLElement>('.mi-panel') : null;
      if (panel) { width = Math.max(width, panel.offsetWidth); height += panel.offsetHeight; }
      const lit = l.children[open >= 0 ? open : over >= 0 ? over : current]?.querySelector<HTMLElement>('.mi-item');
      if (lit) { const a = lit.getBoundingClientRect(), b = m.getBoundingClientRect(); mark = { x: a.left - b.left, w: a.width }; }
    }
    pool.current?.aim({ width, height, mark });
  }, [open, sheet, over, current]);
  const latest = useRef(aim);
  useIsoEffect(() => { latest.current = aim; aim(); }, [aim, items, compact]);

  useIsoEffect(() => {
    if (!root.current || !main.current || !skinRef.current || !markRef.current || !filterRef.current) return;
    pool.current = createPool({ root: root.current, main: main.current, bead: bead.current, skin: skinRef.current, drop: dropRef.current, mark: markRef.current, filter: filterRef.current }, () => feel.current);
    setLive(true);
    latest.current();
    const sizes = new ResizeObserver(() => latest.current());
    sizes.observe(root.current); sizes.observe(main.current);
    if (list.current) sizes.observe(list.current);
    return () => { sizes.disconnect(); pool.current?.stop(); pool.current = null; };
  }, [Boolean(action)]);

  // Something was added: the bead jumps
  const badge = action?.badge ?? 0, before = useRef(badge);
  useEffect(() => { if (badge > before.current) pool.current?.jolt(); before.current = badge; }, [badge]);

  const shut = useCallback(() => { clearTimeout(timer.current); setOpen(-1); setSheet(false); setOver(-1); }, []);
  useEffect(() => {
    if (open < 0 && !sheet) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const back = sheet ? menu.current : list.current?.children[open]?.querySelector<HTMLElement>('.mi-item');
      if (root.current?.contains(document.activeElement)) back?.focus();
      shut();
    };
    const press = (e: PointerEvent) => { if (e.target instanceof Node && !root.current?.contains(e.target)) shut(); };
    document.addEventListener('keydown', key); document.addEventListener('pointerdown', press);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', press); };
  }, [open, sheet, shut]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const hover = (i: number) => {
    if (compact) return;
    clearTimeout(timer.current); setOver(i);
    timer.current = window.setTimeout(() => setOpen(items[i]?.links ? i : -1), open >= 0 ? 60 : 130);
  };
  const leave = () => { if (compact) return; clearTimeout(timer.current); setOver(-1); timer.current = window.setTimeout(() => setOpen(-1), 260); };

  const vars = { '--mi-skin': skin, '--mi-ink': ink, '--mi-accent': accent, ...style } as CSSProperties;
  const beadBody = action && (
    <>
      {action.icon ?? BAG}
      <span className="mi-sr">{action.label}</span>
      {badge > 0 && <span className="mi-badge" key={badge}>{badge}<span className="mi-sr"> items</span></span>}
    </>
  );

  return (
    <header ref={root} className={['mi', className].filter(Boolean).join(' ')} style={vars} data-live={live || undefined} data-open={open >= 0 || sheet || undefined}
      onBlur={(e) => { if (!compact && !e.currentTarget.contains(e.relatedTarget)) shut(); }}>
      <svg className="mi-liquid" aria-hidden="true">
        <defs>
          <filter ref={filterRef} id={goo} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="soft" />
            <feColorMatrix in="soft" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11.5" />
          </filter>
        </defs>
        <g filter={\`url(#\${goo})\`}><path ref={skinRef} />{action && <circle ref={dropRef} />}</g>
        <rect ref={markRef} className="mi-mark" />
      </svg>

      <nav ref={main} className="mi-main" aria-label="Main" onPointerLeave={(e) => { if (e.pointerType === 'mouse') leave(); }} onPointerEnter={() => clearTimeout(timer.current)}>
        <a className="mi-brand" href={brandHref}>{brand}</a>
        <button ref={menu} type="button" className="mi-menu" aria-expanded={sheet} aria-controls={\`\${id}list\`} onClick={() => { setSheet((s) => !s); setOpen(-1); }}>{menuLabel}</button>
        <ul ref={list} id={\`\${id}list\`} className="mi-list" data-show={sheet || undefined}>
          {items.map((item, i) => {
            const shared = { className: 'mi-item', onPointerEnter: (e: { pointerType: string }) => { if (e.pointerType === 'mouse') hover(i); }, onFocus: () => setOver(i) };
            const on = open === i;
            return (
              <li key={item.label}>
                {item.links ? (
                  <button type="button" {...shared} aria-expanded={on} aria-controls={\`\${id}p\${i}\`} onClick={(e) => { clearTimeout(timer.current); setOpen(on && (compact || e.detail === 0) ? -1 : i); }}>{item.label}</button>
                ) : <a {...shared} href={item.href} aria-current={item.current ? 'page' : undefined} onClick={shut}>{item.label}</a>}
                {item.links && (
                  <div id={\`\${id}p\${i}\`} className="mi-panel" data-on={on || undefined} inert={!on} onPointerEnter={() => clearTimeout(timer.current)}>
                    <ul>
                      {item.links.map((l) => <li key={l.label}><a href={l.href} onClick={shut}><strong>{l.label}</strong>{l.note && <span>{l.note}</span>}</a></li>)}
                    </ul>
                    {item.picture && <img src={item.picture.src} alt={item.picture.alt} loading="lazy" />}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {action && (action.href
        ? <a ref={(n) => { bead.current = n; }} className="mi-bead" href={action.href} onClick={action.onClick}>{beadBody}</a>
        : <button ref={(n) => { bead.current = n; }} type="button" className="mi-bead" onClick={action.onClick}>{beadBody}</button>)}
    </header>
  );
}

export default MagneticIsland;
`;export{e as default};