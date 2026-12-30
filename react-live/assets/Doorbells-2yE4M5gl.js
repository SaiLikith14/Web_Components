var e=`'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './Doorbells.css';

/* ---------------------------------- Props --------------------------------- */

export interface Bell {
  question: string;
  answer: ReactNode;
}

export interface DoorbellsProps {
  title?: string;
  /** Three to six questions fit best. */
  bells?: Bell[];
  /** The bell that has been rung at the start, counted from 0. Use -1 for none. */
  start?: number;
  /** Stands on the wall while nobody has rung. */
  quiet?: string;
  action?: { label: string; href: string };
  /** Photo of the wall. */
  wall?: string;
  /** Photo of the brass. */
  brass?: string;
  className?: string;
  style?: CSSProperties;
}

const url = (id: string, w: number) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=80&auto=format\`;
const BELLS: Bell[] = [
  { question: 'Can I arrive late?', answer: 'Yes, at any hour. Ring the top bell and Marta comes down in slippers.' },
  { question: 'Is breakfast included?', answer: 'Always. Bread at eight, eggs until ten, coffee until it runs out.' },
  { question: 'May I bring my dog?', answer: 'Please do. Dogs stay free, and ours would like the company.' },
  { question: 'Is there a lift?', answer: 'No, but there are only two floors, and we carry your bags.' },
  { question: 'How do I cancel?', answer: 'Call or write by noon the day before, and you pay nothing.' },
];

/* ---------------------------------- Engine --------------------------------- */

/** The holes of the intercom. They open and close in rings while the voice speaks. */
function createSpeaker(canvas: HTMLCanvasElement, calm: boolean) {
  const g = canvas.getContext('2d'); if (!g) return null;
  let W = 1, H = 1, frame = 0, from = -1e9, visible = true, dead = false;
  const draw = (now: number) => {
    frame = 0; const t = (now - from) / 1000, loud = calm || t > 2.6 ? 0 : Math.min(1, t * 6) * Math.min(1, (2.6 - t) * 2.4) * (0.62 + 0.38 * Math.sin(t * 17) * Math.sin(t * 6.3)); g.clearRect(0, 0, W, H);
    const step = 15, cols = Math.floor((W - 6) / step), rows = Math.floor((H - 6) / step), x0 = (W - (cols - 1) * step) / 2, y0 = (H - (rows - 1) * step) / 2;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = x0 + i * step, y = y0 + j * step, far = Math.hypot(x - W / 2, (y - H / 2) * 1.6), r = 3.3 + 2.5 * loud * Math.sin(far * 0.05 - t * 15) * Math.exp(-far / 260);
      g.fillStyle = '#fff3c4b0'; g.beginPath(); g.arc(x + 0.5, y + 1.3, r + 0.5, 0, 7); g.fill(); g.fillStyle = '#1d1204'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      if (loud > 0.02) { g.fillStyle = \`rgba(255, 178, 74, \${0.75 * loud * Math.exp(-far / 170)})\`; g.beginPath(); g.arc(x, y + 0.4, r * 0.8, 0, 7); g.fill(); }
    }
    if (!calm && t < 2.7) run();
  };
  function run() { if (!frame && visible && !dead) frame = requestAnimationFrame(draw); }
  const watch = new ResizeObserver(() => { W = canvas.clientWidth || 1; H = canvas.clientHeight || 1; const d = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0); run(); }); watch.observe(canvas);
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; run(); }); seen.observe(canvas);
  return { speak() { from = performance.now(); run(); }, destroy() { dead = true; watch.disconnect(); seen.disconnect(); cancelAnimationFrame(frame); } };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function Doorbells({ title = 'Somebody is always home', bells = BELLS, start = 0, quiet = 'Go on, ring one.', action = { label: 'Ask something else', href: '#contact' }, wall = url('1737032959145-399a48b09ee1', 2200), brass = url('1545873681-d8affd67677b', 1400), className, style }: DoorbellsProps) {
  const root = useRef<HTMLElement>(null), holes = useRef<HTMLCanvasElement>(null), light = useRef<HTMLDivElement>(null), speaker = useRef<ReturnType<typeof createSpeaker>>(null), id = useId(), [open, setOpen] = useState(start), [times, setTimes] = useState(0), bell = bells[open];
  useEffect(() => {
    if (!holes.current) return; const q = matchMedia('(prefers-reduced-motion: reduce)'), make = () => { speaker.current?.destroy(); speaker.current = createSpeaker(holes.current!, q.matches); }; make(); q.addEventListener('change', make);
    return () => { q.removeEventListener('change', make); speaker.current?.destroy(); speaker.current = null; };
  }, []);
  /* The brass catches the light where the pointer is. */
  useEffect(() => {
    const el = root.current; if (!el) return; let frame = 0; const move = (e: PointerEvent) => { if (e.pointerType === 'touch' || frame) return; frame = requestAnimationFrame(() => { frame = 0; const b = el.querySelector('.db-panel')!.getBoundingClientRect(); el.style.setProperty('--_x', \`\${e.clientX - b.left}px\`); el.style.setProperty('--_y', \`\${e.clientY - b.top}px\`); }); };
    el.addEventListener('pointermove', move); return () => { el.removeEventListener('pointermove', move); cancelAnimationFrame(frame); };
  }, []);
  const ring = (i: number) => {
    setOpen(i); setTimes((n) => n + 1); speaker.current?.speak();
    const b = light.current?.getBoundingClientRect(); if (b && b.top + b.height * 0.7 > innerHeight) light.current!.scrollIntoView({ block: 'end', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <section ref={root} className={['db', className].filter(Boolean).join(' ')} style={style}>
      <img className="db-wall" src={wall} alt="" loading="lazy" decoding="async" onError={again} />
      <h2>{title}</h2>
      <div className="db-panel" style={{ '--_brass': \`url("\${brass}")\` } as CSSProperties}>
        <i /><i /><i /><i />
        <canvas ref={holes} aria-hidden="true" />
        <ul>{bells.map((b, i) => (
          <li key={b.question}><button type="button" aria-pressed={i === open} aria-controls={id} onClick={() => ring(i)}><span className="db-name">{b.question}</span><span className="db-push" aria-hidden="true" /></button></li>
        ))}</ul>
      </div>
      <div ref={light} className="db-light" data-on={bell ? '' : undefined}>
        <svg key={\`light-\${times}\`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M7 25C9 9 25 1.500 47 1.500V25.500ZM49.500 1.500C72 2 88 10 91 27L49.500 25.600ZM7 28.500L91.200 30L97 97L11 99Z" /></svg>
        <div id={id} aria-live="polite">{bell ? <div key={\`\${open}-\${times}\`} className="db-answer"><h3>{bell.question}</h3><p>{bell.answer}</p></div> : <p className="db-quiet">{quiet}</p>}</div>
      </div>
      {action && <a href={action.href}>{action.label}</a>}
    </section>
  );
}

export default Doorbells;
`;export{e as default};