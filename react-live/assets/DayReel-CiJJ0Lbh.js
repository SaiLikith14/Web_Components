var e=`'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react';
import './DayReel.css';

/* ---------------------------------- Props --------------------------------- */

export interface ReelSlide {
  /** Printed large on the reel, such as 07:30. */
  time: string;
  text: ReactNode;
  src: string;
  srcSet?: string;
  alt: string;
  /** The part of the photo that stays in the window, as a CSS object-position. */
  focus?: string;
}

export interface DayReelProps {
  title?: ReactNode;
  text?: ReactNode;
  action?: { label: string; href: string };
  /** Six to ten slides. */
  slides?: ReelSlide[];
  /** Printed around the middle of the reel. */
  print?: string;
  /** Length of the scroll. 1 is normal, 2 is twice as long. */
  length?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => ({ src: \`https://images.unsplash.com/photo-\${id}?w=1000&h=750&fit=crop&q=78&auto=format\`, srcSet: [600, 1000, 1500].map((w) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&h=\${w * 0.75}&fit=crop&q=78&auto=format \${w}w\`).join(', ') });
const SLIDES: ReelSlide[] = [
  { time: '07:30', text: 'First coffee, downstairs, with your key still in your hand.', ...photo('1655303717490-f2963197d074'), alt: 'Two cups of coffee and a croissant on a pale blue table' },
  { time: '09:00', text: 'The market. Buy peaches, get advice for free.', ...photo('1785185244025-3ed17f207c69'), alt: 'Fruit stalls along a busy street' },
  { time: '11:15', text: 'Swim under the bridge before the boats come.', ...photo('1633363781469-b0613fb8b2f5'), alt: 'A swimmer in green water between high cliffs' },
  { time: '13:00', text: 'Pizza. Fold it, and do not ask for a knife.', ...photo('1780159574949-7cacbbde6043'), alt: 'A pizza with ham and basil' },
  { time: '15:00', text: 'Shutters closed. The street sleeps, and so do you.', ...photo('1669978345813-011fa2099b27'), alt: 'Washing on lines above a narrow street' },
  { time: '17:30', text: 'The night porter lends you a scooter. Second gear sticks.', ...photo('1628933356821-24dd35542e27'), alt: 'An old white scooter covered in stickers' },
  { time: '20:10', text: 'Sundown from the roof, with something bitter on ice.', ...photo('1761060844786-18f1a5d403c9'), alt: 'The sun going down behind hills and a golden sea' },
  { time: '23:45', text: 'One more round of the old town. Everyone else is out too.', ...photo('1696790689538-073c42535899'), alt: 'A scooter rushing past a bright street at night' },
];

/* ---------------------------------- Engine --------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function createReel(root: HTMLElement, stage: HTMLElement, options: { count: number; length: number }) {
  const { count } = options, step = 360 / count, stop = new AbortController(), { signal } = stop, reel = stage.querySelector<HTMLElement>('.dr-reel')!, tilt = stage.querySelector<HTMLElement>('.dr-tilt')!, slides = Array.from(stage.querySelectorAll<HTMLElement>('.dr-slide')), wall = stage.querySelector<HTMLElement>('.dr-wall')!, lit = slides.map((s) => s.querySelector('img')!), walls = Array.from(stage.querySelectorAll<HTMLElement>('.dr-wall img')), imgs = Array.from(stage.querySelectorAll('img'));
  let W = 1, H = 1, frame = 0, before = 0, time = 0, visible = false, dead = false, angle = step * 1.6, speed = 0, active = -1, knock = 0, hop = 0, glow = 0, held = false, grabbed = 0;
  const hand = { x: 0, y: 0, tx: 0, ty: 0 };
  const size = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); const tall = W / H < 0.85, w = tall ? Math.min(W * 0.8, H * 0.52) : Math.min(H * 0.62, W * 0.4), r = (w * 1.17 * count) / (2 * Math.PI), h = w * 0.75, rim = r + h / 2 + w * 0.085;
    root.style.setProperty('--_w', \`\${w.toFixed(1)}px\`); root.style.setProperty('--_r', \`\${r.toFixed(1)}px\`); root.style.setProperty('--_rim', \`\${rim.toFixed(1)}px\`); root.style.height = \`\${Math.round(H * (1 + (count - 1) * 0.42 * options.length))}px\`; const head = stage.querySelector<HTMLElement>('.dr-head')!; root.style.setProperty('--_low', \`\${head.offsetTop + head.offsetHeight}px\`);
    root.style.setProperty('--_x', \`\${(tall ? W / 2 : W * (W / H < 1.5 ? 0.755 : 0.715)).toFixed(1)}px\`); root.style.setProperty('--_y', \`\${(tall ? Math.max(head.offsetHeight + w * 0.1, H * 0.3) + rim : H * 0.055 + rim).toFixed(1)}px\`); run();
  };
  const choose = (i: number) => { if (i === active) return; if (lit[active]) lit[active]!.style.opacity = ''; active = i; slides.forEach((s, k) => { s.dataset.on = String(k === i); }); walls.forEach((s, k) => { s.dataset.on = String(k === i); }); };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; time += dt; if (root.dataset.begun === undefined) root.dataset.begun = '';
    const b = root.getBoundingClientRect(), p = clamp(-b.top / Math.max(1, b.height - H)) * (count - 1), near = Math.round(p), part = p - near, to = -(near + Math.sign(part) * Math.pow(Math.abs(part) * 2, 3) * 0.32) * step; // it rests on each slide, then jumps on
    const was = Math.round(-angle / step); speed += ((to - angle) * 210 - speed * 17) * dt; angle += speed * dt; const is = clamp(Math.round(-angle / step), 0, count - 1); if (was !== Math.round(-angle / step)) { knock = 1; hop += clamp(speed, -260, 260) * 0.1; }
    choose(is); knock += -knock * dt * 9; hop += -hop * dt * 12; const off = Math.abs(angle + is * step) / step; glow += (clamp(1 - off * 2.4) - glow) * (1 - Math.exp(-dt * 16));
    const k = 1 - Math.exp(-dt * 5); hand.x += (hand.tx - hand.x) * k; hand.y += (hand.ty - hand.y) * k; const lamp = 1 + 0.018 * Math.sin(time * 31) * Math.sin(time * 7.3) + 0.03 * Math.sin(time * 1.7);
    reel.style.transform = \`rotate(\${angle.toFixed(3)}deg)\`; tilt.style.transform = \`perspective(1600px) translateY(\${(knock * 7).toFixed(2)}px) rotateY(\${(hand.x * 5 + hop * 0.1).toFixed(3)}deg) rotateX(\${(-hand.y * 4 + Math.sin(time * 0.7) * 0.5).toFixed(3)}deg)\`;
    lit[active]!.style.opacity = Math.min(1, 0.4 + 0.58 * glow * lamp).toFixed(3); wall.style.transform = \`translate3d(\${(hand.x * -24).toFixed(1)}px, \${(hand.y * -18).toFixed(1)}px, 0) scale(10)\`; run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 300) before = t; tick(t); }); }
  /** Scrolls the page to the place where a slide is lit. */
  const go = (i: number, smooth = true) => { const b = root.getBoundingClientRect(); scrollTo({ top: scrollY + b.top + (clamp(i, 0, count - 1) / (count - 1)) * (b.height - H), behavior: smooth ? 'smooth' : 'instant' }); };

  root.dataset.live = '';
  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect(); if (e.pointerType === 'mouse') { hand.tx = (e.clientX - r.left) / W - 0.5; hand.ty = (e.clientY - r.top) / H - 0.5; }
    if (held && Math.abs(e.clientX - grabbed) > W * 0.07) { const d = Math.sign(grabbed - e.clientX); grabbed = e.clientX; go(active + d); }
  }, { signal, passive: true });
  tilt.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { held = true; grabbed = e.clientX; } }, { signal }); addEventListener('pointerup', () => { held = false; }, { signal });
  slides.forEach((s, i) => s.addEventListener('click', () => { if (i !== active) go(i); }, { signal }));
  stage.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d && (e.target as Element).closest('.dr-turn')) { e.preventDefault(); go(active + d); } }, { signal });
  stage.querySelectorAll<HTMLButtonElement>('.dr-turn button').forEach((b, i) => b.addEventListener('click', () => go(active + (i ? 1 : -1)), { signal }));
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal });
  const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }); seen.observe(root);
  const soon = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { imgs.forEach((i) => { i.loading = 'eager'; }); soon.disconnect(); } }, { rootMargin: '100% 0px' }); soon.observe(root);
  const watch = new ResizeObserver(size); watch.observe(stage); size(); document.fonts?.ready.then(() => { if (!dead) size(); });
  return () => {
    dead = true; stop.abort(); seen.disconnect(); soon.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); delete root.dataset.live; delete root.dataset.begun; root.style.removeProperty('height'); reel.style.transform = tilt.style.transform = wall.style.transform = '';
    for (const k of ['--_w', '--_r', '--_rim', '--_x', '--_y', '--_low']) root.style.removeProperty(k); [...slides, ...walls].forEach((s) => { delete s.dataset.on; }); lit.forEach((s) => { s.style.opacity = ''; });
  };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src, srcset } = img; img.srcset = ''; img.src = src; img.srcset = srcset; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function DayReel({ title = 'One day in Naples', text = 'What our guests do between breakfast and the last scooter home.', action = { label: 'Book a room', href: '#rooms' }, slides = SLIDES, print = 'Hotel Mezzogiorno', length = 1, className, style }: DayReelProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  const count = slides.length;
  useEffect(() => { if (calm || count < 3 || !root.current || !stage.current) return; return createReel(root.current, stage.current, { count, length: clamp(length, 0.5, 4) }); }, [count, length, calm]);

  return (
    <section ref={root} className={['dr', className].filter(Boolean).join(' ')} style={{ '--_n': count, ...style } as CSSProperties}>
      <div ref={stage} className="dr-stage">
        <div className="dr-wall" aria-hidden="true">{slides.map((s) => <img key={s.src} src={s.src} alt="" loading="lazy" decoding="async" onError={again} />)}</div>
        <div className="dr-tilt">
          <div className="dr-reel">
            <div className="dr-card" aria-hidden="true">
              {slides.map((s, i) => <i key={s.src} style={{ rotate: \`\${((i + 0.5) * 360) / count}deg\` }} />)}
              <svg viewBox="-100 -100 200 200"><path id="dr-round" d="M0,-24a24,24 0 1,1 -.01,0" fill="none" /><text><textPath href="#dr-round" textLength="146">{\`\${print} \\u2022 \${print} \\u2022 \`}</textPath></text></svg>
            </div>
            <ol>
              {slides.map((s, i) => (
                <li key={s.src} className="dr-slide" style={{ '--_a': \`\${(i * 360) / count}deg\` } as CSSProperties}>
                  <div className="dr-window"><img src={s.src} srcSet={s.srcSet} sizes="(min-width: 720px) 45vw, 80vw" alt={s.alt} loading="lazy" decoding="async" draggable={false} style={{ objectPosition: s.focus }} onError={again} /></div>
                  <h3>{s.time}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="dr-shine" aria-hidden="true" />
        </div>
        <div className="dr-head">
          <h2>{title}</h2>
          {text && <p>{text}</p>}
          {action && <a href={action.href}>{action.label}</a>}
        </div>
        <div className="dr-turn"><button type="button" aria-label="Back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" /></svg></button><button type="button" aria-label="On"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5 7 7-7 7" /></svg></button></div>
      </div>
    </section>
  );
}

export default DayReel;
`;export{e as default};