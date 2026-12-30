var e=`'use client';

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './KitchenScales.css';

/* ---------------------------------- Props --------------------------------- */

export interface ScaleItem {
  label: string;
  /** Price as a whole number. */
  price: number;
  text?: string;
}

export interface KitchenScalesProps {
  title?: string;
  text?: ReactNode;
  /** Three to six things to choose from. */
  items?: ScaleItem[];
  /** Numbers of the items on the scale at the start, counted from 0. */
  start?: number[];
  currency?: string;
  /** Language and style of the numbers, such as "en-GB". */
  locale?: string;
  /** Text beside the total. */
  total?: string;
  action?: { label: string; href: string };
  /** Called with the numbers of the chosen items. */
  onChange?: (chosen: number[], total: number) => void;
  wall?: string;
  counter?: string;
  className?: string;
  style?: CSSProperties;
}

const url = (id: string, q: string) => \`https://images.unsplash.com/photo-\${id}?\${q}&q=82&auto=format\`;
const ITEMS: ScaleItem[] = [
  { label: 'Logo', price: 400, text: 'Three ideas, one winner' },
  { label: 'Website', price: 900, text: 'Up to eight pages' },
  { label: 'Photos', price: 300, text: 'Half a day at your place' },
  { label: 'Words', price: 200, text: 'All texts, twice corrected' },
  { label: 'Launch', price: 500, text: 'Posters, invitations, cake' },
];
/* Outlines of the parts in the photo of the scale, from 0 to 1. */
const DIAL = 'M.8032 .5042A.3495 .3398 0 1 1 .1043 .5042A.3495 .3398 0 1 1 .8032 .5042Z';
const BODY = 'M.197 .748L.149 .772L.1545 .826L.1255 .857L.0873 .892L.0905 .912L.128 .93L.213 .939L.32 .949L.426 .958L.553 .965L.681 .979L.734 .972L.751 .951L.743 .914L.718 .872L.734 .83L.744 .8L.74 .725L.6 .7L.3 .7Z';
const TRAY = 'M.157 .125L.163 .078L.175 .069L.205 .0625L.76 .0605L.79 .067L.7965 .075L.8025 .128L.787 .1355L.17 .134Z';
const WEIGHT = [[3.5, 11], [6, 4], [15, 1.4], [83, 1.1], [90.5, 3.5], [92, 8], [88, 12.5], [79.5, 16], [77, 19], [79, 23.5], [95, 26.5], [99.5, 30], [99.3, 97], [94, 99], [59, 99.8], [24, 99.4], [5, 98.5], [0.6, 95], [0.6, 29], [6, 27], [22, 24], [24.5, 19], [22, 16], [9, 13.5]];

/* ---------------------------------- Parts --------------------------------- */

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/** The brass weight from the photo. A string hides its left foot there, so the right side is laid over it, mirrored. */
function Weight({ label }: { label: string }) {
  const src = url('1661865778661-0c5710e5c925', 'rect=1790,644,940,1588&w=420');
  return <span className="ks-brass"><span style={{ clipPath: \`polygon(\${WEIGHT.map(([x, y]) => \`\${x}% \${y}%\`).join(',')})\` }}><img src={src} alt="" decoding="async" draggable={false} onError={again} /><img src={src} alt="" decoding="async" draggable={false} onError={again} /></span><b>{label}</b></span>;
}

/** A spring: it swings past its goal and comes to rest. */
class Spring { v = 0; constructor(public x: number, private pull: number, private drag: number) {} step(goal: number, dt: number) { this.v += ((goal - this.x) * this.pull - this.v * this.drag) * dt; this.x += this.v * dt; if (Math.abs(this.v) < 0.0004 && Math.abs(goal - this.x) < 0.0004) { this.x = goal; this.v = 0; return false; } return true; } }

/* -------------------------------- Component -------------------------------- */

export function KitchenScales({ title = 'Priced by weight', text = 'Put on what you need. Take off what you don\\u2019t.', items = ITEMS, start = [1, 2], currency = 'GBP', locale = 'en-GB', total: word = 'all in', action = { label: 'Wrap it up', href: '#contact' }, onChange, wall = url('1533628635777-112b2239b1c7', 'w=2000'), counter = url('1506968430777-bf7784a87f23', 'w=2000'), className, style }: KitchenScalesProps) {
  const root = useRef<HTMLElement>(null), needle = useRef<SVGGElement>(null), tray = useRef<HTMLDivElement>(null), rows = useRef<HTMLUListElement>(null), id = useId().replace(/[^\\w-]/g, ''), [on, setOn] = useState<number[]>(() => start.filter((i) => items[i])), money = useMemo(() => new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }), [locale, currency]);
  const sum = on.reduce((s, i) => s + (items[i]?.price ?? 0), 0), all = items.reduce((s, i) => s + i.price, 0), unit = (() => { const raw = Math.max(1, all) / 23, p = 10 ** Math.floor(Math.log10(raw)); return ([1, 2, 2.5, 5, 10].find((m) => m * p >= raw - 1e-9) ?? 10) * p; })(), full = unit * 24, big = Math.max(...items.map((i) => i.price)), wide = (p: number) => 12 + 14.5 * Math.cbrt(p / big) ** 1.6;
  const goal = useRef(0), wake = useRef<() => void>(null), drop = useRef<(n: number) => void>(null), before = useRef<Map<number, DOMRect>>(new Map()), last = useRef(on);

  /* Needle and tray are two springs. */
  useEffect(() => {
    const el = root.current; if (!el) return; const calm = matchMedia('(prefers-reduced-motion: reduce)'), point = new Spring(0, 46, 2.3), dip = new Spring(0, 260, 11); let frame = 0, then = 0, visible = false;
    const draw = () => { needle.current?.setAttribute('transform', \`rotate(\${(point.x * 360).toFixed(3)})\`); if (tray.current) tray.current.style.transform = \`translateY(\${(dip.x * 100).toFixed(3)}%)\`; };
    const tick = (now: number) => { frame = 0; const dt = Math.min((now - then) / 1000, 0.033) / 2; then = now; let busy = false; if (calm.matches) { point.x = goal.current; dip.x = goal.current * 0.1; } else for (let k = 0; k < 2; k++) { busy = point.step(goal.current, dt) || busy; busy = dip.step(goal.current * 0.1, dt) || busy; } draw(); if (busy) run(); };
    function run() { if (!frame && visible) frame = requestAnimationFrame((t) => { if (t - then > 200) then = t - 16; tick(t); }); } wake.current = run; drop.current = (n) => { if (!calm.matches) dip.v += n; run(); };
    const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; run(); }, { threshold: 0.2 }); seen.observe(el); return () => { seen.disconnect(); cancelAnimationFrame(frame); wake.current = drop.current = null; };
  }, []);

  /* The weights fly from the list to the tray and back. */
  const icon = (i: number) => rows.current?.querySelectorAll<HTMLElement>('.ks-icon')[i]?.getBoundingClientRect();
  useLayoutEffect(() => {
    const was = last.current; last.current = on; const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, box = tray.current; if (!box) return; const set = () => { goal.current = Math.min(sum / full, 1); wake.current?.(); }; const added = on.filter((i) => !was.includes(i));
    if (calm || !added.length) set();
    if (!calm) for (const el of box.querySelectorAll<HTMLElement>('.ks-on')) {
      const i = Number(el.dataset.i), now = el.getBoundingClientRect(); if (added.includes(i)) { const a = icon(i); if (!a) { set(); continue; } const x = a.left + a.width / 2 - now.left - now.width / 2, y = a.bottom - now.bottom, s = a.width / now.width, up = Math.min(y, 0) - 90; const move = el.animate([{ transform: \`translate(\${x}px, \${y}px) scale(\${s})\`, easing: 'cubic-bezier(0.3, 0, 0.5, 1)' }, { transform: \`translate(\${x * 0.18}px, \${up}px) scale(1) rotate(\${x > 0 ? 7 : -7}deg)\`, offset: 0.62, easing: 'cubic-bezier(0.6, 0, 0.95, 0.6)' }, { transform: 'none' }], { duration: 680 }); move.finished.then(() => { set(); drop.current?.(0.5 + (items[i]?.price ?? 0) / big * 1.3); }, set); }
      else { const old = before.current.get(i); if (old) el.animate([{ transform: \`translateX(\${old.left + old.width / 2 - now.left - now.width / 2}px)\` }, { transform: 'none' }], { duration: 360, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }); }
    }
  }, [on, sum, full, big, items]);

  const toggle = (i: number) => {
    before.current = new Map([...(tray.current?.querySelectorAll<HTMLElement>('.ks-on') ?? [])].map((el) => [Number(el.dataset.i), el.getBoundingClientRect()])); const next = on.includes(i) ? on.filter((k) => k !== i) : [...on, i], from = before.current.get(i), to = icon(i), row = rows.current?.querySelectorAll<HTMLElement>('.ks-icon .ks-brass')[i];
    if (from && to && row && !matchMedia('(prefers-reduced-motion: reduce)').matches) row.animate([{ transform: \`translate(\${from.left + from.width / 2 - to.left - to.width / 2}px, \${from.bottom - to.bottom}px) scale(\${from.width / to.width})\`, opacity: 1 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' });
    setOn(next); onChange?.(next, next.reduce((s, k) => s + (items[k]?.price ?? 0), 0));
  };
  const photo = url('1698930611790-67bb1522f178', 'w=1500'), hue = (n: number) => Math.round(n * unit * 100) / 100, short = unit * 24 >= 1000 && unit % 100 === 0 ? 100 : 1;

  return (
    <section ref={root} className={['ks', className].filter(Boolean).join(' ')} style={style}>
      <img className="ks-wall" src={wall} alt="" loading="lazy" decoding="async" onError={again} />
      <div className="ks-counter" aria-hidden="true"><img src={counter} alt="" loading="lazy" decoding="async" onError={again} /></div>
      <div className="ks-words">
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        <ul ref={rows}>{items.map((item, i) => (
          <li key={item.label}><button type="button" aria-pressed={on.includes(i)} onClick={() => toggle(i)}><span className="ks-icon" aria-hidden="true"><Weight label="" /></span><span className="ks-label">{item.label}{item.text && <small>{item.text}</small>}</span><span className="ks-price">{money.format(item.price)}</span></button></li>
        ))}</ul>
        <div className="ks-foot"><p role="status"><b>{money.format(sum)}</b> {word}</p>{action && <a href={action.href}>{action.label}</a>}</div>
      </div>
      <div className="ks-scale" aria-hidden="true">
        <svg width="0" height="0"><clipPath id={\`b\${id}\`} clipPathUnits="objectBoundingBox"><path d={DIAL} /><path d={BODY} /></clipPath><clipPath id={\`t\${id}\`} clipPathUnits="objectBoundingBox"><path d={TRAY} /></clipPath></svg>
        <i className="ks-shadow" />
        <div ref={tray} className="ks-tray"><i /><i /><div className="ks-load">{on.map((i) => items[i] && <span key={i} className="ks-on" data-i={i} style={{ width: \`\${wide(items[i].price)}%\` }}><Weight label={money.format(items[i].price)} /></span>)}</div><img src={photo} alt="" loading="lazy" decoding="async" onError={again} style={{ clipPath: \`url(#t\${id})\` }} /></div>
        <img className="ks-body" src={photo} alt="" loading="lazy" decoding="async" onError={again} style={{ clipPath: \`url(#b\${id})\` }} />
        <svg className="ks-dial" viewBox="-100 -100 200 200">
          <defs>
            <radialGradient id={\`p\${id}\`} cx="0.42" cy="0.36" r="0.75"><stop offset="0" stopColor="#efe3cd" /><stop offset="0.7" stopColor="#e2d3b8" /><stop offset="1" stopColor="#c9b592" /></radialGradient>
            <filter id={\`r\${id}\`} x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.09 0.11" numOctaves="4" seed="8" /><feColorMatrix values="0 0 0 0 0.72  0 0 0 0 0.45  0 0 0 0 0.12  1.9 1.2 0 0 -1.62" /><feComposite in2="SourceGraphic" operator="in" /></filter>
            <linearGradient id={\`n\${id}\`}><stop offset="0" stopColor="#3b3f40" /><stop offset="0.5" stopColor="#15181a" /><stop offset="1" stopColor="#07090a" /></linearGradient>
          </defs>
          <circle r="99.500" fill={\`url(#p\${id})\`} /><circle r="84.500" fill="none" stroke="#2a2620" strokeWidth="0.500" />
          {Array.from({ length: 240 }, (_, i) => <path key={i} d={\`M0 \${i % 10 ? (i % 5 ? -92.500 : -89.500) : -84.500}V-97\`} transform={\`rotate(\${i * 1.5})\`} stroke="#2a2620" strokeWidth={i % 10 ? 0.35 : 0.8} />)}
          {Array.from({ length: 24 }, (_, i) => { const a = (i * 15 * Math.PI) / 180; return <text key={i} x={(Math.sin(a) * 73.5).toFixed(2)} y={(-Math.cos(a) * 73.5 + 4.6).toFixed(2)}>{hue(i) / short}</text>; })}
          <text className="ks-small" y="38">{short === 100 ? \`\${money.format(100)} per number\` : currency}</text>
          <circle r="99.500" filter={\`url(#r\${id})\`} opacity="0.55" /><circle cx="-59" cy="0" r="3.400" fill="#8b8778" stroke="#4b463a" strokeWidth="0.600" /><path d="M-61.300 -1.400L-56.700 1.400" stroke="#2f2b22" strokeWidth="1.100" /><circle cx="59" cy="0" r="3.400" fill="#8b8778" stroke="#4b463a" strokeWidth="0.600" /><path d="M57 1.900L61 -1.900" stroke="#2f2b22" strokeWidth="1.100" />
          <g className="ks-needle"><g ref={needle}><path fill={\`url(#n\${id})\`} d="M-0.700 -94H0.700L2.300 -34C4 -20 11.500 -13 11.500 -3C11.500 3.500 8 7 4.500 10L12 24L16.500 30L6 33C8 36 8.500 40 6 43.500C3.500 47 -3.500 47 -6 43.500C-8.500 40 -8 36 -6 33L-16.500 30L-12 24L-4.500 10C-8 7 -11.500 3.500 -11.500 -3C-11.500 -13 -4 -20 -2.300 -34ZM0 15L-6.500 26.500L0 29.500L6.500 26.500Z" fillRule="evenodd" /></g></g>
          <circle r="4.200" fill="#5c5d58" /><circle cx="-1" cy="-1.200" r="2" fill="#a9a89c" />
        </svg>
      </div>
    </section>
  );
}

export default KitchenScales;
`;export{e as default};