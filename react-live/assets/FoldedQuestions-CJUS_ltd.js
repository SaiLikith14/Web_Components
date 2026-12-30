var e=`'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import './FoldedQuestions.css';

/* ---------------------------------- Props --------------------------------- */

export interface Question {
  question: string;
  /** Text or your own elements. In a plain text, an empty line starts a new paragraph. */
  answer: ReactNode;
  /** Printed in black, like a photo in a directory. Any photo works. */
  image?: { src: string; alt: string; focus?: string };
  link?: { label: string; href: string };
}

export interface FoldedQuestionsProps {
  title?: ReactNode;
  lead?: ReactNode;
  questions?: Question[];
  /** Which one is open at the start. -1 for none. */
  defaultOpen?: number;
  /** Let several stay open. */
  multiple?: boolean;
  onOpenChange?: (index: number, open: boolean) => void;
  /** The last lines, for those who found no answer. Pass null for none. */
  end?: { text: ReactNode; action: { label: string; href: string } } | null;
  paper?: string;
  ink?: string;
  /** How many times each answer is folded, 2 to 8. */
  folds?: number;
  className?: string;
  style?: CSSProperties;
}

const photo = (id: string) => \`https://images.unsplash.com/photo-\${id}?w=960&h=640&q=75&auto=format&fit=crop\`;
const QUESTIONS: Question[] = [
  { question: 'How long will you keep my bike?', answer: 'Two days for most repairs. Bring it before ten and a flat tyre or a loose brake is done by lunch.\\n\\nWe send a message when it is ready, and one before we do anything that costs more than we agreed. If we need a part from abroad, you get the bike back in the meantime.', image: { src: photo('1606310241970-4858d5d08f6b'), alt: 'City bicycle with a basket against a plain wall' }, link: { label: 'See the opening hours', href: '#hours' } },
  { question: 'What does a full service cost?', answer: 'Eighty, whatever the bike. That covers brakes, gears, both wheels, a clean chain and an hour of somebody paying attention.\\n\\nWorn parts come on top. We show you the old one and tell you the price first.', image: { src: photo('1667837896876-012372133bbd'), alt: 'Fixed-gear bicycle against a white wall' }, link: { label: 'Read the price list', href: '#prices' } },
  { question: 'Do you fix bikes bought online?', answer: 'Yes. We build them out of the box too, and find the bolt they forgot to put in.\\n\\nBring everything that came with it, even the odd little spanner.', image: { src: photo('1507035895480-2b3156c31fc8'), alt: 'Bicycle against a painted brick wall' } },
  { question: 'Is my old one worth saving?', answer: 'Nearly always. A steel frame outlives its owner, and the rest is parts.\\n\\nIf the repair costs more than the bike, we say so before we start. Looking is free.', image: { src: photo('1569943228307-a66beab7cd96'), alt: 'Vintage bicycle against a wall with ivy' }, link: { label: 'Send us a photo of it', href: '#photo' } },
  { question: 'Can I borrow one while I wait?', answer: 'We have five loan bikes with baskets. They are free for two days, first come, first served.\\n\\nLeave a card or a house key. People do come back for their keys.', image: { src: photo('1501236570302-906143a7c9f8'), alt: 'Step-through bicycle beside a bench and a brick wall' } },
  { question: 'And if it breaks again?', answer: 'Then we fix it again, for nothing. Our work is good for six months, and that includes the parts we fitted.\\n\\nPotholes are between you and the council.' },
];

/* ---------------------------------- Folding -------------------------------- */

const TIGHT = 1.52; // the angle of a folded strip, almost a right angle

/** One answer. It is real, flat content; while it moves, strips with copies of it fold in its place. */
function createFold(item: HTMLElement, fold: HTMLElement, real: HTMLElement, folds: number, start: boolean) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let p = start ? 1 : 0, speed = 0, want = p, frame = 0, before = 0, tall = 0, strips: HTMLElement[] = [], stage: HTMLElement | null = null;

  const rest = () => {
    stage?.remove(); stage = null; strips = [];
    delete fold.dataset.moving; fold.style.height = '';
    // "until-found" lets the browser's own page search look inside closed answers
    if (p === 0) real.setAttribute('hidden', 'until-found'); else real.removeAttribute('hidden');
    item.style.setProperty('--p', String(p));
  };
  const cut = () => {
    real.removeAttribute('hidden');
    tall = real.offsetHeight; fold.dataset.moving = '';
    stage = document.createElement('div'); stage.className = 'fq-strips'; stage.setAttribute('aria-hidden', 'true'); stage.inert = true;
    const one = tall / folds;
    for (let i = 0; i < folds; i++) {
      const strip = document.createElement('div'), copy = real.cloneNode(true) as HTMLElement;
      copy.removeAttribute('id'); copy.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
      strip.className = 'fq-strip'; copy.classList.add('fq-copy');
      strip.style.height = \`\${one + 0.6}px\`; copy.style.top = \`\${-i * one}px\`; copy.style.height = \`\${tall}px\`; strip.style.backgroundPositionY = \`\${-i * one}px\`;
      strip.append(copy); stage.append(strip); strips.push(strip);
    }
    fold.append(stage);
  };
  const paint = () => {
    const angle = (1 - p) * TIGHT, one = tall / folds, down = Math.cos(angle) * one, deep = Math.sin(angle) * one, shut = Math.cos(TIGHT) * tall;
    fold.style.height = \`\${Math.max(0, down * folds - shut * (1 - p)).toFixed(2)}px\`;
    strips.forEach((s, i) => {
      const away = i % 2 === 0; // the first strip leans back, the next one comes forward again
      s.style.transform = \`translate3d(0,\${(i * down).toFixed(2)}px,\${(away ? 0 : -deep).toFixed(2)}px) rotateX(\${(away ? -angle : angle).toFixed(4)}rad)\`;
      s.toggleAttribute('data-lit', !away); s.style.setProperty('--_shade', (Math.sin(angle) * (away ? 0.62 : 0.3)).toFixed(3));
    });
    item.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(4));
  };
  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 1 / 30) / 2; before = now; frame = 0;
    for (let i = 0; i < 2; i++) { speed = (speed + (want - p) * 95 * dt) * Math.exp(-15.5 * dt); p += speed * dt; }
    if (p > 1) { p = 1; speed *= -0.25; } if (p < 0) { p = 0; speed = 0; }
    if (Math.abs(want - p) < 0.0015 && Math.abs(speed) < 0.02) { p = want; speed = 0; paint(); rest(); return; }
    paint(); frame = requestAnimationFrame(tick);
  };

  fold.dataset.live = ''; rest();
  return {
    to(open: boolean) {
      want = open ? 1 : 0;
      if (p === want && !frame) return;
      if (calm.matches) { cancelAnimationFrame(frame); frame = 0; p = want; speed = 0; rest(); return; }
      if (!stage) cut();
      if (!frame) { before = performance.now(); paint(); frame = requestAnimationFrame(tick); }
    },
    /** A new width means new line breaks, so finish at once. */
    settle() { if (!frame) return; cancelAnimationFrame(frame); frame = 0; p = want; speed = 0; rest(); },
    destroy() { cancelAnimationFrame(frame); stage?.remove(); delete fold.dataset.moving; delete fold.dataset.live; fold.style.height = ''; real.removeAttribute('hidden'); item.style.removeProperty('--p'); },
  };
}

/* -------------------------------- Component -------------------------------- */

export function FoldedQuestions({
  title = 'Asked at the counter', lead = 'We fix bicycles, and we answer the same six questions every day. Here they are, so you can ask us a better one.',
  questions = QUESTIONS, defaultOpen = 0, multiple = false, onOpenChange,
  end = { text: 'Not in here? Ring the workshop. Somebody with oily hands picks up.', action: { label: 'Call 555 0134', href: 'tel:5550134' } },
  paper = '#ffd21f', ink = '#17130a', folds = 4, className, style,
}: FoldedQuestionsProps) {
  const [open, setOpen] = useState<number[]>(() => (defaultOpen >= 0 ? [defaultOpen] : []));
  const root = useRef<HTMLElement>(null), made = useRef<ReturnType<typeof createFold>[]>([]), now = useRef(open);
  const id = useId(), count = Math.max(2, Math.min(8, Math.round(folds)));
  now.current = open;

  const toggle = (i: number, v: boolean) => {
    setOpen((old) => (v ? (multiple ? [...old.filter((o) => o !== i), i] : [i]) : old.filter((o) => o !== i)));
    onOpenChange?.(i, v);
  };
  const found = useRef(toggle);
  found.current = toggle;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const stop = new AbortController(), items = Array.from(el.querySelectorAll<HTMLElement>('.fq-item'));
    made.current = items.map((item, i) => {
      const real = item.querySelector<HTMLElement>('.fq-real')!;
      real.addEventListener('beforematch', () => { found.current(i, true); }, { signal: stop.signal });
      return createFold(item, item.querySelector<HTMLElement>('.fq-fold')!, real, count, now.current.includes(i));
    });
    let width = el.clientWidth;
    const watch = new ResizeObserver(() => { if (el.clientWidth !== width) { width = el.clientWidth; made.current.forEach((m) => m.settle()); } });
    watch.observe(el);
    return () => { stop.abort(); watch.disconnect(); made.current.forEach((m) => m.destroy()); made.current = []; };
  }, [questions, count]);
  useEffect(() => { made.current.forEach((m, i) => m.to(open.includes(i))); }, [open, questions, count]);

  return (
    <section ref={root} className={['fq', className].filter(Boolean).join(' ')} style={{ '--fq-paper': paper, '--fq-ink': ink, '--_folds': count, ...style } as CSSProperties}>
      <div className="fq-head"><h2>{title}</h2><p>{lead}</p></div>
      {questions.map((q, i) => {
        const on = open.includes(i);
        return (
          <div key={i} className="fq-item">
            <h3 className="fq-row">
              <button type="button" id={\`\${id}q\${i}\`} aria-expanded={on} aria-controls={\`\${id}a\${i}\`} onClick={() => toggle(i, !on)}>
                <span className="fq-ask">{q.question}</span><span className="fq-sign" aria-hidden="true" />
              </button>
            </h3>
            <div className="fq-fold">
              <div className="fq-real" id={\`\${id}a\${i}\`} role="region" aria-labelledby={\`\${id}q\${i}\`}>
                <div className="fq-answer">
                  <div className="fq-text">
                    {typeof q.answer === 'string' ? q.answer.split(/\\n\\s*\\n/).map((t, k) => <p key={k}>{t}</p>) : q.answer}
                    {q.link && <p><a href={q.link.href}>{q.link.label}</a></p>}
                  </div>
                  {q.image && <figure className="fq-print"><img src={q.image.src} alt={q.image.alt} style={{ objectPosition: q.image.focus }} /></figure>}
                </div>
              </div>
            </div>
          </div>
        );
      })}
      {end && <div className="fq-end"><p>{end.text}</p><a href={end.action.href}>{end.action.label}</a></div>}
    </section>
  );
}

export default FoldedQuestions;
`;export{e as default};