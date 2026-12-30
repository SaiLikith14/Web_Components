var e=`'use client';

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode, type SyntheticEvent } from 'react';
import './CableCar.css';

/* ---------------------------------- Props --------------------------------- */

export interface CableCarProps {
  title?: string;
  /** Amounts a visitor can put aside each month. */
  monthly?: number[];
  /** Number of the amount chosen at the start, counted from 0. */
  start?: number;
  /** Interest in percent a year. */
  rate?: number;
  years?: number;
  currency?: string;
  /** Language and style of the numbers, such as "en-GB". */
  locale?: string;
  action?: { label: string; href: string };
  /** Say here where the rate comes from. */
  note?: ReactNode;
  /** Photo of mountains with a lot of sky. */
  mountains?: string;
  words?: { monthly: string; year: (years: number) => string; paid: string; slider: string };
  className?: string;
  style?: CSSProperties;
}

const url = (id: string, w: number) => \`https://images.unsplash.com/photo-\${id}?w=\${w}&q=82&auto=format\`;
const WORDS = { monthly: 'every month', year: (n: number) => (n === 1 ? 'after 1 year' : \`after \${n} years\`), paid: 'You paid in {amount}. The mountain added {rest}.', slider: 'Years' };
/* The cabin, cut out of its photo. Points from 0 to 1. */
const CABIN = [[0.4425, 0.347], [0.4475, 0.3425], [0.4833, 0.3213], [0.504, 0.307], [0.5108, 0.3043], [0.5167, 0.3075], [0.5192, 0.3105], [0.5325, 0.3275], [0.559, 0.3663], [0.562, 0.3725], [0.574, 0.4125], [0.5787, 0.436], [0.581, 0.45], [0.58, 0.4688], [0.5747, 0.495], [0.5663, 0.5275], [0.5608, 0.533], [0.5033, 0.5637], [0.4958, 0.5675], [0.4897, 0.5638], [0.46, 0.526], [0.4442, 0.5105], [0.442, 0.506], [0.4325, 0.4675], [0.4258, 0.436], [0.4242, 0.42], [0.4253, 0.405], [0.43, 0.3995]] as const;
const LEFT = 0.4242, TOP = 0.3043, WIDE = 0.1568, HIGH = 0.2632;

/* ----------------------------------- Sums ---------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/** What a monthly amount grows to, with interest added every month. */
function grow(monthly: number, rate: number, years: number) { const r = rate / 1200, n = years * 12; return Math.abs(r) < 1e-9 ? monthly * n : (monthly * ((1 + r) ** n - 1)) / r; }

/* ---------------------------------- Engine --------------------------------- */

interface Parts { stage: HTMLElement; lines: SVGSVGElement; car: HTMLElement; body: HTMLElement; clamp: HTMLElement; shade: HTMLElement; view: HTMLElement }

function createRide(root: HTMLElement, parts: Parts, options: { most: number; rate: number; years: number; calm: boolean; goal: { year: number; monthly: number } }) {
  const { stage, lines, car, body, shade, view } = parts, { most, rate, years, calm, goal } = options, stop = new AbortController(), { signal } = stop, [haul, main, fill, shine] = [...lines.querySelectorAll('path')], top = grow(most, rate, years);
  let W = 1, H = 1, frame = 0, before = 0, year = calm ? goal.year : 0, amount = goal.monthly, speed = 0, lean = 0, turn = 0, visible = false, dead = false, held = false;
  const across = (y: number) => W * 0.03 + (y / years) * W * 0.94, up = (v: number) => H * (W < 768 ? 0.45 : 0.52) - (v / top) * H * (W < 768 ? 0.1 : 0.4);

  const tick = (now: number) => {
    const dt = Math.min((now - before) / 1000, 0.034); before = now; frame = 0; const old = year; if (calm) { year = goal.year; amount = goal.monthly; } else { year += (goal.year - year) * (1 - Math.exp(-dt * (held ? 16 : 3.6))); amount += (goal.monthly - amount) * (1 - Math.exp(-dt * 4)); }
    const pull = ((year - old) / years) * W / Math.max(dt, 0.001), push = clamp((pull - speed) * 0.028, -7, 7); speed = pull; if (!calm) { turn += (push - lean * 15 - turn * 1.5) * dt; lean = clamp(lean + turn * dt, -0.5, 0.5); }
    const x = across(year), y = up(grow(amount, rate, year)), size = car.offsetWidth, sag = (q: number) => 16 * Math.exp(-Math.abs(q - x) / 170); let d = '', e = ''; for (let i = 0; i <= 72; i++) { const k = i / 72, yr = -1.2 + k * (years + 2.4), qx = across(yr), qy = yr < 0 ? up(yr * amount * 12) : up(grow(amount, rate, yr)), low = up(yr * amount * 12); d += \`\${i ? 'L' : 'M'}\${qx.toFixed(1)} \${(qy + sag(qx)).toFixed(1)}\`; e += \`\${i ? 'L' : 'M'}\${qx.toFixed(1)} \${(low + 5).toFixed(1)}\`; }
    main!.setAttribute('d', d); shine!.setAttribute('d', d); haul!.setAttribute('d', e); const lowNow = up(year * amount * 12) + 5; fill!.setAttribute('d', \`M\${x} \${y + 16}V\${lowNow}\`); const slope = Math.atan2(up(grow(amount, rate, year + 0.3)) - up(grow(amount, rate, year - 0.3)), across(year + 0.3) - across(year - 0.3));
    car.style.transform = \`translate(\${x}px, \${y + 16}px)\`; parts.clamp.style.transform = \`translate(-50%, -50%) rotate(\${slope}rad)\`; body.style.transform = \`rotate(\${lean}rad)\`; shade.style.transform = \`translate(\${x + W * 0.09}px, \${H * 0.86 + (y - H * 0.5) * 0.22}px) scale(\${size / 170})\`; view.style.setProperty('--_go', String(year / years)); root.dataset.begun = '';
    if (Math.abs(goal.year - year) > 0.002 || Math.abs(goal.monthly - amount) > 0.05 || Math.abs(turn) + Math.abs(lean) > 0.002) run();
  };
  function run() { if (!frame && visible && !dead && !document.hidden) frame = requestAnimationFrame((t) => { if (!before || t - before > 200) before = t - 16; tick(t); }); }
  const size = () => { W = stage.clientWidth; H = stage.clientHeight; lines.setAttribute('viewBox', \`0 0 \${W} \${H}\`); run(); };

  root.dataset.live = ''; document.addEventListener('visibilitychange', () => { cancelAnimationFrame(frame); frame = 0; run(); }, { signal }); const seen = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) run(); else { cancelAnimationFrame(frame); frame = 0; } }, { threshold: 0.25 }); seen.observe(stage); const watch = new ResizeObserver(size); watch.observe(stage); size();
  return { run, hold(on: boolean) { held = on; }, yearAt: (x: number) => ((x - W * 0.03) / (W * 0.94)) * years, x: () => across(year), destroy() { dead = true; stop.abort(); seen.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); delete root.dataset.live; delete root.dataset.begun; } };
}

/** A photo that did not arrive is asked for again, three times at most. */
function again(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget, times = Number(img.dataset.tries ?? 0) + 1;
  if (times > 3) return;
  img.dataset.tries = String(times);
  setTimeout(() => { const { src } = img; img.src = ''; img.src = src; }, 700 * times);
}

/* -------------------------------- Component -------------------------------- */

export function CableCar({ title = 'Slow at first, then what a view', monthly = [50, 150, 300], start = 1, rate = 5, years = 30, currency = 'GBP', locale = 'en-GB', action = { label: 'Open an account', href: '#account' }, note = 'An example with 5% interest a year, added monthly. Real returns go up and down.', mountains = url('1768692733870-9263d12a8180', 3000), words = WORDS, className, style }: CableCarProps) {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), lines = useRef<SVGSVGElement>(null), car = useRef<HTMLDivElement>(null), body = useRef<HTMLDivElement>(null), grip = useRef<HTMLDivElement>(null), shade = useRef<HTMLDivElement>(null), view = useRef<HTMLDivElement>(null), ride = useRef<ReturnType<typeof createRide>>(null), id = useId(), begin = Math.round(years * 0.6), [calm, setCalm] = useState(false), [year, setYear] = useState(begin), [choice, setChoice] = useState(clamp(start, 0, monthly.length - 1)), put = monthly[choice] ?? 0, goal = useRef({ year, monthly: put });
  const money = useMemo(() => new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }), [locale, currency]), round = (v: number) => Math.round(v / 100) * 100, total = round(grow(put, rate, year)), paid = put * 12 * year, most = Math.max(...monthly);
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    if (!root.current || !stage.current || !lines.current || !car.current || !body.current || !grip.current || !shade.current || !view.current) return;
    ride.current = createRide(root.current, { stage: stage.current, lines: lines.current, car: car.current, body: body.current, clamp: grip.current, shade: shade.current, view: view.current }, { most, rate, years, calm, goal: goal.current });
    return () => { ride.current?.destroy(); ride.current = null; };
  }, [most, rate, years, calm]);
  useEffect(() => { goal.current.year = year; goal.current.monthly = put; ride.current?.run(); }, [year, put]);

  const drag = (e: PointerEvent) => {
    const r = ride.current; if (!r || e.button) return; e.preventDefault(); const box = stage.current!.getBoundingClientRect(), off = e.clientX - box.left - r.x(), stop = new AbortController(), { signal } = stop; r.hold(true); car.current!.dataset.held = '';
    addEventListener('pointermove', (q) => setYear(Math.round(clamp(r.yearAt(q.clientX - box.left - off), 1, years))), { signal }); for (const k of ['pointerup', 'pointercancel'] as const) addEventListener(k, () => { stop.abort(); r.hold(false); if (car.current) delete car.current.dataset.held; }, { signal });
  };
  const cut = \`polygon(\${CABIN.map(([x, y]) => \`\${(((x - LEFT) / WIDE) * 100).toFixed(2)}% \${(((y - TOP) / HIGH) * 100).toFixed(2)}%\`).join(', ')})\`;

  return (
    <section ref={root} className={['cc', className].filter(Boolean).join(' ')} style={style}>
      <div ref={stage} className="cc-stage">
        <div ref={view} className="cc-view" aria-hidden="true"><img src={mountains} alt="" loading="lazy" decoding="async" onError={again} /></div>
        <div ref={shade} className="cc-shade" aria-hidden="true" />
        <svg ref={lines} className="cc-lines" aria-hidden="true" preserveAspectRatio="none"><path className="cc-haul" /><path className="cc-main" /><path className="cc-gap" /><path className="cc-shine" /></svg>
        <div ref={car} className="cc-car" aria-hidden="true" onPointerDown={drag}><div ref={body} className="cc-body"><svg viewBox="0 0 60 100" preserveAspectRatio="none"><path d="M30 0V20C30 36 20 34 20 50V62C20 78 30 76 30 104" /><path d="M29 0V20C29 36 19 34 19 50V62C19 78 29 76 29 104" /></svg><div className="cc-cabin" style={{ clipPath: cut }}><img src={url('1776503844057-9b385873f4fe', 1800)} alt="" decoding="async" draggable={false} onError={again} style={{ width: \`\${100 / WIDE}%\`, left: \`\${(-LEFT / WIDE) * 100}%\`, top: \`\${(-TOP / HIGH) * 100}%\` }} /></div></div><div ref={grip} className="cc-clamp" /></div>
        <div className="cc-words">
          <h2>{title}</h2>
          <output htmlFor={id}><b>{money.format(total)}</b> <span>{words.year(year)}</span></output>
          <p>{words.paid.replace('{amount}', money.format(paid)).replace('{rest}', money.format(Math.max(0, total - paid)))}</p>
        </div>
        <div className="cc-foot">
          <fieldset><legend>{words.monthly}</legend>{monthly.map((m, i) => <label key={m}><input type="radio" name={id} checked={i === choice} onChange={() => setChoice(i)} /><span>{money.format(m)}</span></label>)}</fieldset>
          <label className="cc-range"><span>{words.slider}</span><input id={id} type="range" min={1} max={years} value={year} aria-valuetext={\`\${words.year(year)}: \${money.format(total)}\`} onChange={(e) => setYear(Number(e.target.value))} /></label>
          {action && <a href={action.href}>{action.label}</a>}
          {note && <small>{note}</small>}
        </div>
      </div>
    </section>
  );
}

export default CableCar;
`;export{e as default};