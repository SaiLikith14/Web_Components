var e=`'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import './FortuneCookies.css';

/* ---------------------------------- Props --------------------------------- */

export interface Fortune {
  question: string;
  answer: ReactNode;
}

export interface FortuneCookiesProps {
  title?: string;
  text?: ReactNode;
  items?: Fortune[];
  /** The cookie that breaks by itself once they have all landed, counted from 0. Use -1 for none. */
  first?: number;
  /** Colours of the ground, the text and the print on the slips. */
  colors?: [ground: string, text: string, print: string];
  className?: string;
  style?: CSSProperties;
}

const ITEMS: Fortune[] = [
  { question: 'How hot is hot?', answer: 'One chilli makes you smile, two make you quiet. Three come with a glass of milk, on the house.' },
  { question: 'Do you deliver on Sundays?', answer: 'Yes, from noon to ten. When it rains, give us fifteen minutes more.' },
  { question: 'Can I order for thirty people?', answer: 'You can. Call us two days before, so that we can borrow the big pot.' },
  { question: 'Is there anything without meat?', answer: 'Half of the menu, and it is the half the cooks eat themselves.' },
  { question: 'Are the fortunes true?', answer: 'So far nobody has come back to complain. You will soon be asked if you want dessert.' },
];

/* ---------------------------------- Cookie --------------------------------- */

const PHOTO = 'https://images.unsplash.com/photo-1533930086187-0fc58e5a92e2?w=1800&q=85&auto=format';
type Part = 'left' | 'right' | 'flap';
/** Where the parts are in the photo, as shares of its width and height. */
const BOXES: Record<Part, [x: number, y: number, w: number, h: number]> = { left: [0.08, 0.475, 0.29, 0.16], right: [0.585, 0.49, 0.325, 0.16], flap: [0.585, 0.49, 0.325, 0.16] };
const SHAPES: Record<Part, [number, number][][]> = {
  left: [[[0.08, 0.47], [0.29, 0.47], [0.29, 0.49], [0.303, 0.509], [0.32, 0.534], [0.329, 0.5445], [0.3262, 0.5468], [0.334, 0.565], [0.342, 0.58], [0.3515, 0.594], [0.3565, 0.6012], [0.363, 0.602], [0.367, 0.618], [0.37, 0.64], [0.08, 0.64]]],
  right: [[[0.705, 0.49], [0.7, 0.5095], [0.691, 0.5155], [0.685, 0.524], [0.68, 0.535], [0.6735, 0.5435], [0.665, 0.5535], [0.652, 0.5715], [0.645, 0.5815], [0.636, 0.5915], [0.629, 0.6], [0.618, 0.612], [0.6105, 0.622], [0.604, 0.629], [0.6, 0.65], [0.92, 0.65], [0.92, 0.49]]],
  flap: [[[0.58, 0.49], [0.72, 0.49], [0.72, 0.515], [0.7, 0.525], [0.68, 0.545], [0.6715, 0.5422], [0.585, 0.5395]], [[0.595, 0.602], [0.64, 0.602], [0.62, 0.635], [0.595, 0.635]]],
};
let baked: Promise<Record<Part, string>> | null = null;

/** Cuts the two halves out of the photo, once for all cookies on the page. */
function bake(): Promise<Record<Part, string>> {
  baked ??= (async () => {
    let img: HTMLImageElement | null = null;
    for (let i = 0; i < 4 && !img; i++) { const next = new Image(); next.crossOrigin = 'anonymous'; next.src = PHOTO; try { await next.decode(); img = next; } catch { await new Promise((r) => setTimeout(r, 700 * (i + 1))); } }
    if (!img) throw new Error('The cookie photo did not arrive');
    const W = img.naturalWidth, H = img.naturalHeight, out = {} as Record<Part, string>;
    for (const part of ['left', 'right', 'flap'] as const) {
      const [x, y, w, h] = BOXES[part], c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true })!; c.width = Math.round(w * W); c.height = Math.round(h * H); g.drawImage(img, -x * W, -y * H); const d = g.getImageData(0, 0, c.width, c.height), v = d.data, key = [140, 205, 233] as const;
      for (let i = 0; i < v.length; i += 4) { const far = Math.hypot(v[i]! - key[0], v[i + 1]! - key[1], v[i + 2]! - key[2]), a = Math.max(0, Math.min(1, (far - 26) / 62)); if (!a) { v[i + 3] = 0; continue; } const q = [0, 1, 2].map((k) => Math.max(0, (v[i + k]! - (1 - a) * key[k]!) / a)), l = q[0]! * 0.3 + q[1]! * 0.6 + q[2]! * 0.1; const blue = Math.min(q[2]!, q[1]! * 0.8); [q[0]!, q[1]!, blue].forEach((n, k) => { v[i + k] = ((l + (n - l) * 1.35) / 255 - 0.5) * 285 + 134 + [20, 2, -22][k]!; }); v[i + 3] = a * 255; }
      g.putImageData(d, 0, 0); g.globalCompositeOperation = 'destination-in'; g.beginPath(); for (const shape of SHAPES[part]) { shape.forEach(([a, b], i) => (i ? g.lineTo((a - x) * W, (b - y) * H) : g.moveTo((a - x) * W, (b - y) * H))); g.closePath(); } g.fill();
      out[part] = URL.createObjectURL(await new Promise<Blob>((ok, no) => c.toBlob((q) => (q ? ok(q) : no(new Error('No picture'))), 'image/png')));
    }
    return out;
  })();
  baked.catch(() => { baked = null; });
  return baked;
}

/* -------------------------------- One cookie ------------------------------- */

const wobble = (el: Element | null, force = 1) => el?.animate([0, -7, 6, -4, 2, 0].map((r) => ({ rotate: \`\${r * force}deg\` })), { duration: 520, easing: 'ease-out' });

/** Throws crumbs from the place where the cookie broke. */
function crumble(box: HTMLElement) {
  for (let i = 0; i < 18; i++) {
    const c = document.createElement('i'), s = 5 + Math.random() ** 2 * 20, a = -Math.PI * (0.08 + Math.random() * 0.84), v = 60 + Math.random() * 190, x = Math.cos(a) * v, up = Math.sin(a) * v * 0.75, fall = 70 + Math.random() * 70, turn = (Math.random() - 0.5) * 900;
    c.style.cssText = \`width:\${s}px;height:\${s * (0.6 + Math.random() * 0.5)}px;background-position:\${Math.random() * 60 + 20}% \${Math.random() * 40 + 45}%;clip-path:polygon(\${[0, 1, 2, 3, 4, 5].map((k) => { const q = (k + Math.random() * 0.7) * (Math.PI / 3), r = 34 + Math.random() * 16; return \`\${50 + Math.cos(q) * r}% \${50 + Math.sin(q) * r}%\`; }).join(',')})\`;
    box.append(c); const time = 620 + Math.random() * 260, frames = Array.from({ length: 9 }, (_, k) => { const t = k / 8; return { transform: \`translate(\${x * t * 1.15}px,\${up * t * 2 + (fall - up * 2) * t * t}px) rotate(\${turn * t}deg)\` }; });
    c.animate(frames, { duration: time, fill: 'forwards' }); c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, delay: 1300 + Math.random() * 700, fill: 'forwards' }).onfinish = () => c.remove();
  }
}

function Cookie({ item, open, turn }: { item: Fortune; open: boolean; turn: () => void }) {
  const id = useId(), crumbs = useRef<HTMLSpanElement>(null), all = useRef<HTMLDivElement>(null), before = useRef(open);
  useEffect(() => {
    if (before.current === open) return; before.current = open; const box = all.current; if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const [left, right] = [box.querySelector('.fc-left > i'), box.querySelectorAll('.fc-right > i')] as const;
    if (!open) { const t = setTimeout(() => wobble(box, 0.7), 620); return () => clearTimeout(t); }
    box.animate([0, -5, 6, -7, 5, 0].map((r) => ({ rotate: \`\${r}deg\` })), { duration: 170 }); const t = setTimeout(() => { if (crumbs.current) crumble(crumbs.current); }, 150);
    const hop = (up: number, r: number) => [{ translate: '0 0', rotate: '0deg' }, { translate: \`0 \${up}px\`, rotate: \`\${r}deg\`, offset: 0.38, easing: 'ease-in' }, { translate: '0 0', rotate: \`\${r * -0.18}deg\`, offset: 0.8 }, { translate: '0 0', rotate: '0deg' }];
    left?.animate(hop(-26, -16), { duration: 780, delay: 150, easing: 'ease-out' }); right.forEach((r) => r.animate(hop(-84, 38), { duration: 940, delay: 150, easing: 'ease-out' }));
    return () => clearTimeout(t);
  }, [open]);
  return (
    <li className="fc-item" data-open={open ? '' : undefined}>
      <h3><button type="button" aria-expanded={open} aria-controls={id} onClick={turn} onPointerEnter={(e) => { if (e.pointerType === 'mouse' && !open && !matchMedia('(prefers-reduced-motion: reduce)').matches) wobble(all.current); }}><span>{item.question}</span></button></h3>
      <div className="fc-room" id={id} inert={!open}><div><div className="fc-slip"><p>{item.answer}</p></div></div></div>
      <div ref={all} className="fc-cookie" aria-hidden="true"><span className="fc-right fc-flap"><i /></span><span className="fc-left"><i /></span><span className="fc-tab" /><span className="fc-right"><i /></span><span ref={crumbs} className="fc-crumbs" /></div>
    </li>
  );
}

/* -------------------------------- Component -------------------------------- */

const COLORS: [string, string, string] = ['#c9231c', '#fff3da', '#b3160f'];

export function FortuneCookies({ title = 'Break one open', text = 'Every cookie knows the answer to one question.', items = ITEMS, first = 0, colors = COLORS, className, style }: FortuneCookiesProps) {
  const root = useRef<HTMLElement>(null), [open, setOpen] = useState<number[]>([]);
  useEffect(() => {
    const el = root.current; if (!el) return; const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let dead = false, timer = 0, seen = false, frame = 0, y = scrollY, tilt = 0; const later: number[] = []; el.dataset.live = '';
    const cookies = () => [...el.querySelectorAll('.fc-cookie')];
    const land = () => { el.dataset.begun = ''; if (calm) { if (first >= 0) setOpen((o) => (o.length ? o : [first])); return; } cookies().forEach((c, i) => { const s = i % 2 ? 1 : -1; c.animate([{ translate: \`\${s * 24}vw -80vh\`, rotate: \`\${s * 260}deg\` }, { translate: '0 0', rotate: \`\${s * -8}deg\`, offset: 0.56, easing: 'cubic-bezier(0.2,0.7,0.4,1)' }, { translate: '0 -34px', rotate: \`\${s * 7}deg\`, offset: 0.72, easing: 'cubic-bezier(0.6,0,0.9,0.5)' }, { translate: '0 0', rotate: \`\${s * -4}deg\`, offset: 0.87 }, { translate: '0 0', rotate: '0deg' }], { duration: 1050, delay: i * 130, fill: 'backwards', easing: 'cubic-bezier(0.5,0,0.95,0.6)' }); });
      if (first >= 0) later.push(window.setTimeout(() => setOpen((o) => (o.length ? o : [first])), 1250 + items.length * 130)); const idle = () => { later.push(window.setTimeout(() => { if (dead) return; if (seen && !document.hidden) { const c = [...el.querySelectorAll('.fc-item:not([data-open]) .fc-cookie')]; wobble(c[Math.floor(Math.random() * c.length)] ?? null, 0.6); } idle(); }, 2600 + Math.random() * 2400)); }; idle(); };
    bake().then((parts) => { if (dead) return; for (const p of ['left', 'right', 'flap'] as const) el.style.setProperty(\`--_\${p}\`, \`url(\${parts[p]})\`); el.dataset.ready = ''; if (seen && el.dataset.begun === undefined) land(); }, () => { if (!dead) el.dataset.plain = ''; });
    const watch = new IntersectionObserver(([e]) => { seen = !!e?.isIntersecting; if (seen && el.dataset.ready !== undefined && el.dataset.begun === undefined) land(); }, { rootMargin: '0px 0px -18% 0px' }); watch.observe(el);
    // the closed cookies lean while the page moves
    const lean = () => { frame = 0; const v = scrollY - y; y = scrollY; tilt += (Math.max(-14, Math.min(14, v * 0.35)) - tilt) * 0.16; el.style.setProperty('--_tilt', \`\${tilt.toFixed(2)}deg\`); if (Math.abs(tilt) > 0.05 || v) frame = requestAnimationFrame(lean); }, scroll = () => { if (!frame && seen) frame = requestAnimationFrame(lean); }; if (!calm) addEventListener('scroll', scroll, { passive: true });
    return () => { dead = true; watch.disconnect(); cancelAnimationFrame(frame); clearTimeout(timer); later.forEach(clearTimeout); removeEventListener('scroll', scroll); for (const k of ['live', 'begun', 'ready', 'plain']) delete el.dataset[k]; };
  }, [first, items.length]);

  return (
    <section ref={root} className={['fc', className].filter(Boolean).join(' ')} style={{ '--_ground': colors[0], '--_text': colors[1], '--_print': colors[2], ...style } as CSSProperties}>
      <header><h2>{title}</h2>{text && <p>{text}</p>}</header>
      <ul>{items.map((q, i) => <Cookie key={q.question} item={q} open={open.includes(i)} turn={() => setOpen((o) => (o.includes(i) ? o.filter((k) => k !== i) : [...o, i]))} />)}</ul>
    </section>
  );
}

export default FortuneCookies;
`;export{e as default};