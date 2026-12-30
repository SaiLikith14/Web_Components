var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './StretchList.css';

/* ---------------------------------- Props --------------------------------- */

export interface StretchRow {
  /** One short word. It is stretched to fill its row. */
  word: string;
  /** One or two short sentences, shown while the row is open. */
  text: ReactNode;
  src: string;
  srcSet?: string;
  alt: string;
  /** The part of the photo that stays in view, as a CSS object-position. */
  focus?: string;
}

export interface StretchListProps {
  title?: ReactNode;
  action?: { label: string; href: string };
  /** Four to seven rows. */
  rows?: StretchRow[];
  /** Colours of the wall, the type, and the word of the open row. */
  colors?: [wall: string, type: string, open: string];
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => ({ src: \`https://images.unsplash.com/photo-\${id}?w=1200&h=900&fit=crop&q=80&auto=format\`, srcSet: [700, 1200, 1900].map((w) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&h=\${w * 0.75}&fit=crop&q=80&auto=format \${w}w\`).join(', ') });
const ROWS: StretchRow[] = [
  { word: 'Grips', text: 'Cork, wound by hand. Warm in January, dry in July.', ...photo('1506686798560-b3217e54b634'), alt: 'Orange handlebar grips on a blue bicycle' },
  { word: 'Frame', text: 'Steel, because it bends a little and never tells anyone.', ...photo('1463587480257-3c60227e1e52'), alt: 'Rear corner of a blue steel frame with chain and spokes' },
  { word: 'Hub', text: 'Turned from one block. Spin it and go make coffee.', ...photo('1587955358540-ac161f4a3c74'), alt: 'Golden wheel hub with thin black spokes' },
  { word: 'Saddle', text: 'Hard for a month. Yours for thirty years.', ...photo('1740393068421-235866ff1a2a'), alt: 'Light brown leather saddle with steel springs' },
  { word: 'Chain', text: 'One gear, one chain, nothing to adjust at the lights.', ...photo('1525207106105-b340f7384b30'), alt: 'Golden chain running over a black chainring' },
  { word: 'Spokes', text: 'Thirty-two of them, tuned by ear.', ...photo('1575134601197-9463ecaffe4c'), alt: 'Spokes of a wheel against the evening sun' },
];

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const WIDTHS = [62, 80, 100, 125]; // the typeface can be this narrow and this wide

function createList(root: HTMLElement, stage: HTMLElement, options: { length: number }) {
  const list = stage.querySelector<HTMLElement>('.sl-rows')!, rows = Array.from(list.children) as HTMLElement[], words = rows.map((r) => r.querySelector<HTMLElement>('h3 span')!), notes = rows.map((r) => r.querySelector<HTMLElement>('p')!), photos = rows.map((r) => r.querySelector<HTMLElement>('.sl-photo')!), imgs = photos.map((p) => p.querySelector('img')!), count = rows.length, stop = new AbortController(), { signal } = stop;
  const h = rows.map(() => 0), v = rows.map(() => 0); let sizes: number[][] = [], room: number[] = [], H = 1, wide = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, active = -1, pointed = -1, last = 0, rush = 0, cap = 0.7, foot = 0.35, gap = 0;
  const size = () => {
    H = Math.max(1, list.clientHeight); root.style.height = \`\${Math.round(stage.clientHeight * (1 + (count - 1) * 0.42 * options.length))}px\`; const css = getComputedStyle(words[0]!), base = parseFloat(css.fontSize), pen = document.createElement('canvas').getContext('2d')!; pen.font = \`\${css.fontWeight} \${css.fontSize} \${css.fontFamily}\`; const m = pen.measureText('H'); cap = (m.actualBoundingBoxAscent || base * 0.7) / base; foot = (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 / base; wide = words[0]!.parentElement!.clientWidth; gap = parseFloat(getComputedStyle(rows[0]!).paddingTop) || 0;
    sizes = words.map((w) => WIDTHS.map((s) => { w.style.fontStretch = \`\${s}%\`; return w.offsetWidth / base; })); room = notes.map((n) => n.offsetHeight + 18); last = -1; run();
  };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.032); before = now; frame = 0; time += dt; if (root.dataset.begun === undefined) root.dataset.begun = '';
    const b = root.getBoundingClientRect(), p = clamp(-b.top / Math.max(1, b.height - stage.clientHeight)), y = p * (count - 1); if (last < 0) last = p; const speed = (p - last) / Math.max(dt, 0.001); if (Math.abs(p - last) > 0.002) pointed = -1; last = p; rush += (clamp(speed * 1.4, -1, 1) - rush) * (1 - Math.exp(-dt * 8));
    const on = pointed >= 0 ? pointed : Math.round(y); if (on !== active) { active = on; rows.forEach((r, i) => { r.dataset.on = String(i === on); }); }
    const open = clamp(0.5 + (6 - count) * 0.03, 0.4, 0.6), others = rows.map((_, i) => 1 + 0.55 * Math.exp(-Math.pow(i - on, 2) * 0.6)), sum = others.reduce((a, o, i) => a + (i === on ? 0 : o), 0);
    rows.forEach((_, i) => { if (time < i * 0.07) return; const to = i === on ? open : ((1 - open) * others[i]!) / sum; v[i]! += ((to - h[i]!) * 150 - v[i]! * 13) * dt; h[i] = Math.max(0.004, h[i]! + v[i]! * dt); }); const all = Math.max(1, h.reduce((a, c) => a + c, 0));
    rows.forEach((r, i) => {
      const tall = (h[i]! / all) * H, o = clamp((h[i]! - 0.17) / (open - 0.17)); r.style.height = \`\${tall.toFixed(2)}px\`; const breath = 1 + 0.012 * Math.sin(time * 1.3 + i * 1.1), letters = Math.max(4, (tall - gap * 2 - room[i]! * o) * breath);
      const w = words[i]!, fonts = sizes[i]!, want = wide / (letters / cap); let k = 0; while (k < WIDTHS.length - 2 && fonts[k + 1]! < want) k++; const f = clamp((want - fonts[k]!) / (fonts[k + 1]! - fonts[k]! || 1)), stretch = WIDTHS[k]! + (WIDTHS[k + 1]! - WIDTHS[k]!) * f, natural = fonts[k]! + (fonts[k + 1]! - fonts[k]!) * f, px = parseFloat(w.dataset.size ?? '100');
      w.style.fontStretch = \`\${stretch.toFixed(1)}%\`; w.style.transform = \`translateY(\${(letters * (1 - foot / cap) + gap).toFixed(2)}px) scale(\${(wide / (natural * px)).toFixed(4)}, \${(letters / (cap * px)).toFixed(4)})\`; notes[i]!.style.transform = \`translateY(\${(letters + gap + 12).toFixed(1)}px)\`; notes[i]!.style.opacity = clamp(o * 2.6 - 1.5).toFixed(3);
      imgs[i]!.style.transform = \`translate3d(\${(rush * -3 + Math.sin(time * 0.35 + i) * 0.8).toFixed(2)}%, calc(-50% + \${((i - y) * -1.2 + Math.cos(time * 0.3 + i * 2) * 0.6).toFixed(2)}%), 0) scale(\${(1.1 + 0.1 * (1 - o)).toFixed(4)})\`; photos[i]!.style.borderRadius = \`\${Math.min(tall / 2, 28).toFixed(1)}px\`;
    }); run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }

  root.dataset.live = ''; words.forEach((w) => { w.dataset.size = '100'; });
  rows.forEach((r, i) => { r.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && (e.movementX || e.movementY) && Math.abs(rush) < 0.05) pointed = i; }, { signal }); r.addEventListener('click', () => { const b = root.getBoundingClientRect(); if (matchMedia('(hover: none)').matches) scrollTo({ top: scrollY + b.top + (i / Math.max(1, count - 1)) * (b.height - stage.clientHeight), behavior: 'smooth' }); }, { signal }); });
  list.addEventListener('pointerleave', () => { pointed = -1; }, { signal });
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { imgs.forEach((i) => { i.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); size(); document.fonts?.addEventListener('loadingdone', size, { signal }); document.fonts?.ready.then(() => { if (!dead) size(); });
  return () => { dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); delete root.dataset.live; delete root.dataset.begun; root.style.removeProperty('height'); rows.forEach((r, i) => { delete r.dataset.on; r.style.height = notes[i]!.style.transform = notes[i]!.style.opacity = imgs[i]!.style.transform = photos[i]!.style.borderRadius = words[i]!.style.transform = words[i]!.style.fontStretch = ''; }); };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

const COLORS: [string, string, string] = ['#a4e3d6', '#470c1b', '#d3202c'];

export function StretchList({ title = 'Six parts. Everything else is air.', action = { label: 'Build yours', href: '#build' }, rows = ROWS, colors = COLORS, length = 1, className, style }: StretchListProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const key = JSON.stringify(rows.map((r) => r.word));
  useEffect(() => {
    if (calm || rows.length < 2 || !root.current || !stage.current) return;
    return createList(root.current, stage.current, { length: clamp(length, 0.5, 4) });
    // \`key\` stands for the words
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, length, calm]);

  return (
    <section ref={root} className={['sl', className].filter(Boolean).join(' ')} style={{ '--_wall': colors[0], '--_type': colors[1], '--_open': colors[2], ...style } as CSSProperties}>
      <div ref={stage} className="sl-stage">
        <div className="sl-head"><h2>{title}</h2>{action && <a href={action.href}>{action.label}</a>}</div>
        <ul className="sl-rows">
          {rows.map((r) => (
            <li key={r.word}>
              <div className="sl-words"><h3><span>{r.word}</span></h3><p>{r.text}</p></div>
              <div className="sl-photo"><img src={r.src} srcSet={r.srcSet} sizes="50vw" alt={r.alt} loading="lazy" decoding="async" style={{ objectPosition: r.focus }} onError={again} /></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default StretchList;
`;export{e as default};