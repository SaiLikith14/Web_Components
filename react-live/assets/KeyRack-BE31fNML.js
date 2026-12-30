var e=`'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type MouseEvent, type SyntheticEvent } from 'react';
import './KeyRack.css';

/* ---------------------------------- Props --------------------------------- */

export interface KeyRackProps {
  /** Name of the site, at the left. */
  name?: string;
  home?: string;
  /** Three to seven items. Each gets its own key. */
  items?: { label: string; href: string }[];
  /** \`href\` of the page the visitor is on. Its key is gone from the hook. */
  current?: string;
  action?: { label: string; href: string };
  /** Texts of the button on phones. */
  words?: { open: string; close: string };
  /** Photo of the wood. */
  wood?: string;
  /** Runs on every click on an item, for routers. */
  onNavigate?: (href: string, event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
  style?: CSSProperties;
}

const ITEMS = [{ label: 'Rooms', href: '#rooms' }, { label: 'Kitchen', href: '#kitchen' }, { label: 'Garden', href: '#garden' }, { label: 'Prices', href: '#prices' }, { label: 'Getting here', href: '#getting-here' }];
const WORDS = { open: 'Menu', close: 'Close' };

/* Seven keys from one photo: place in the photo (x, y, width, height), the point where the hook holds it, and what to cut off at the left of the ring and beside its top. */
const KEYS = [
  { rect: [1532, 66, 287, 846], x: 0.5, y: 0.037, cut: 0 },
  { rect: [635, 66, 271, 1134], x: 0.57, y: 0.045, cut: 0 },
  { rect: [2093, 36, 249, 858], x: 0.53, y: 0.06, cut: 0, top: 4.6 },
  { rect: [909, 60, 296, 1050], x: 0.54, y: 0.045, cut: 0 },
  { rect: [3173, 339, 194, 648], x: 0.45, y: 0.07, cut: 0 },
  { rect: [1822, 72, 226, 936], x: 0.51, y: 0.06, cut: 0 },
  { rect: [1180, 30, 280, 924], x: 0.55, y: 0.055, cut: 8 },
] satisfies { rect: [number, number, number, number]; x: number; y: number; cut: number; top?: number }[];
const photo = (rect: readonly number[]) => \`https://images.unsplash.com/photo-1785413872621-bfd6377f671c?rect=\${rect.join(',')}&w=300&q=80&fm=jpg\`;

/* ---------------------------------- Engine --------------------------------- */

/** Every key is a pendulum. The pointer, scrolling and the hoist set them swinging. */
function createSwing(root: HTMLElement) {
  const keys = [...root.querySelectorAll<HTMLElement>('.kr-key')].map((el, i) => ({ el, a: 0, v: 0, pull: 34 + (i * 7) % 15 })), stop = new AbortController(), { signal } = stop; let frame = 0, before = 0, y = scrollY, px = 0;
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.033); before = now; frame = 0; let busy = false;
    for (const k of keys) { k.v += (-Math.sin(k.a) * k.pull - k.v * 1.5) * dt; k.a += k.v * dt; if (Math.abs(k.a) > 0.75) { k.a = Math.sign(k.a) * 0.75; k.v *= -0.3; } if (Math.abs(k.a) + Math.abs(k.v) > 0.004) busy = true; else k.a = k.v = 0; k.el.style.rotate = \`\${k.a.toFixed(4)}rad\`; }
    if (busy) run();
  };
  function run() { if (!frame) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }
  const push = (i: number, v: number) => { const k = keys[i]; if (k) { k.v = Math.max(-5, Math.min(5, k.v + v)); run(); } };
  root.addEventListener('pointermove', (e) => { const dx = e.clientX - px; px = e.clientX; const k = (e.target as Element).closest('.kr-item'); if (!k || Math.abs(dx) > 200) return; const i = keys.findIndex((q) => k.contains(q.el)); if (i >= 0) push(i, dx * 0.045); }, { signal });
  addEventListener('scroll', () => { const d = scrollY - y; y = scrollY; keys.forEach((_, i) => push(i, Math.max(-1, Math.min(1, d * 0.006)) * (i % 2 ? 1 : -0.8))); }, { passive: true, signal });
  return { all(v: number) { keys.forEach((_, i) => push(i, v * (i % 2 ? 1 : -0.75) * (1 + (i % 3) * 0.2))); }, push, destroy() { stop.abort(); cancelAnimationFrame(frame); for (const k of keys) k.el.style.rotate = ''; } };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function KeyRack({ name = 'The Night Porter', home = '/', items = ITEMS, current, action = { label: 'Book a room', href: '#book' }, words = WORDS, wood = 'https://images.unsplash.com/photo-1525947088131-b701cd0f6dc3?w=2000&q=78&auto=format', onNavigate, className, style }: KeyRackProps) {
  const root = useRef<HTMLElement>(null), swing = useRef<ReturnType<typeof createSwing>>(null), button = useRef<HTMLButtonElement>(null), id = useId().replace(/[^\\w-]/g, ''), [chosen, setChosen] = useState<string>(), [up, setUp] = useState(false), [near, setNear] = useState(false), [open, setOpen] = useState(false), here = current ?? chosen;
  useEffect(() => {
    if (!root.current) return; const el = root.current, q = matchMedia('(prefers-reduced-motion: reduce)'); let hello = 0;
    const make = () => { swing.current?.destroy(); swing.current = q.matches ? null : createSwing(el); }; make(); hello = window.setTimeout(() => swing.current?.all(1.9), 350); q.addEventListener('change', make);
    return () => { clearTimeout(hello); q.removeEventListener('change', make); swing.current?.destroy(); swing.current = null; };
  }, [items.length]);
  /* The keys are out of the way while reading. They come down at the top of the page, and when the bar is touched. */
  useEffect(() => {
    const move = () => setUp(scrollY > 60); move(); addEventListener('scroll', move, { passive: true }); return () => removeEventListener('scroll', move);
  }, []);
  useEffect(() => { if (!up || near) swing.current?.all(1.1); }, [up, near]);
  useEffect(() => {
    if (!open) return; swing.current?.all(2.2); const wide = matchMedia('(min-width: 960px)'), close = () => setOpen(false), old = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { close(); button.current?.focus(); } }, out = (e: FocusEvent) => { if (e.relatedTarget && !root.current?.contains(e.relatedTarget as Node)) close(); }, el = root.current; addEventListener('keydown', key); wide.addEventListener('change', close); el?.addEventListener('focusout', out);
    return () => { document.documentElement.style.overflow = old; removeEventListener('keydown', key); wide.removeEventListener('change', close); el?.removeEventListener('focusout', out); };
  }, [open]);

  return (
    <header ref={root} className={['kr', className].filter(Boolean).join(' ')} style={{ '--_wood': \`url("\${wood}")\`, ...style } as CSSProperties} data-up={up && !open && !near ? '' : undefined} data-open={open ? '' : undefined} onPointerEnter={(e) => { if (e.pointerType !== 'touch') setNear(true); }} onPointerLeave={() => setNear(false)} onFocus={() => setNear(true)} onBlur={() => setNear(false)}>
      {/* Takes the keys out of the light wall: dark stays, light goes, small holes are closed. */}
      <svg width="0" height="0" aria-hidden="true"><filter id={\`kr\${id}\`} colorInterpolationFilters="sRGB" x="0" y="0" width="1" height="1"><feColorMatrix in="SourceGraphic" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.8 -3.5 -0.7 0 3.36" /><feMorphology operator="dilate" radius="1.2" /><feMorphology operator="erode" radius="1.2" result="shape" /><feComposite in="SourceGraphic" in2="shape" operator="in" /></filter></svg>
      <div className="kr-bar">
        <a className="kr-name" href={home}>{name}</a>
        <button ref={button} type="button" aria-expanded={open} aria-controls={\`\${id}-nav\`} onClick={() => setOpen(!open)}>{open ? words.close : words.open}</button>
        <nav id={\`\${id}-nav\`}>
          <ul>{items.slice(0, 7).map((item, i) => { const k = KEYS[i % KEYS.length]!, [, , w, h] = k.rect as [number, number, number, number]; return (
            <li key={item.href} className="kr-item"><a href={item.href} aria-current={here === item.href ? 'page' : undefined} onFocus={() => swing.current?.push(i, 1.6)} onClick={(e) => { setChosen(item.href); setOpen(false); onNavigate?.(item.href, e); }}>
              <span className="kr-label">{item.label}</span>
              <span className="kr-hang" aria-hidden="true"><i /><span className="kr-key" style={{ '--_w': w, '--_h': h, '--_px': k.x, '--_py': k.y } as CSSProperties}><img src={photo(k.rect)} alt="" decoding="async" draggable={false} onError={again} style={{ filter: \`url(#kr\${id})\`, clipPath: \`polygon(\${k.cut}% \${k.top ?? 0}%, 30% \${k.top ?? 0}%, 40% 0, 68% 0, 78% \${k.top ?? 0}%, 100% \${k.top ?? 0}%, 100% 22%, 84% 22%, 84% 98.3%, 0 98.3%, 0 28%, \${k.cut}% 28%)\` }} /></span><b /></span>
            </a></li>
          ); })}</ul>
        </nav>
        {action && <a className="kr-action" href={action.href}>{action.label}</a>}
      </div>
    </header>
  );
}

export default KeyRack;
`;export{e as default};