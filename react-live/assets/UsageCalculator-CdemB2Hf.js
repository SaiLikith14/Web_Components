var e=`'use client';

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import './UsageCalculator.css';

/* ---------------------------------- Props --------------------------------- */

export interface Tier {
  /** The tier ends at this many units a month. Use Infinity for the last one. */
  upTo: number;
  /** Price of one unit inside this tier. 0 is free. */
  price: number;
}

export interface FixedPlan {
  name: string;
  /** Price a month, paid every month. */
  monthly: number;
  /** Units a month without extra cost. */
  included: number;
  /** Price of each unit above that. */
  extra: number;
}

export interface Shape { label: string; values: number[] }

export interface UsageCalculatorProps {
  title?: string;
  lead?: string;
  /** What is counted, for example "thousand messages". */
  unit?: string;
  /** Short form next to numbers, for example "k". */
  short?: string;
  /** Top of the chart, in units a month. */
  max?: number;
  tiers?: Tier[];
  /** Name of the plan that is billed by use. */
  meteredName?: string;
  /** A plan with a fixed price to compare with. Pass null for none. */
  fixed?: FixedPlan | null;
  /** Ready-made years. The first one is shown at the start. Twelve values each. */
  shapes?: Shape[];
  currency?: string;
  locale?: string;
  href?: string;
  /** Link for the fixed plan, when it is the cheaper one. */
  fixedHref?: string;
  note?: string;
  onChange?: (result: { values: number[]; total: number; cheaper: 'metered' | 'fixed' }) => void;
  paper?: string;
  ink?: string;
  pen?: string;
  className?: string;
  style?: CSSProperties;
}

const TIERS: Tier[] = [{ upTo: 10, price: 0 }, { upTo: 60, price: 0.9 }, { upTo: Infinity, price: 0.5 }];
const FIXED: FixedPlan = { name: 'Flat plan', monthly: 39, included: 70, extra: 0.4 };
const SHAPES: Shape[] = [
  { label: 'Busy summer', values: [14, 17, 24, 38, 61, 88, 104, 97, 58, 33, 20, 16] },
  { label: 'Steady', values: [46, 48, 45, 47, 50, 48, 46, 49, 51, 48, 47, 50] },
  { label: 'Growing', values: [4, 6, 9, 14, 20, 28, 37, 47, 59, 72, 88, 106] },
  { label: 'Launch', values: [6, 6, 7, 8, 11, 42, 114, 63, 29, 18, 13, 11] },
];

/* ----------------------------------- Sums --------------------------------- */

/** Units and cost inside each tier for one month. */
function perTier(units: number, tiers: Tier[]) {
  let from = 0;
  return tiers.map((t) => { const used = Math.max(0, Math.min(units, t.upTo) - from); from = t.upTo; return { used, cost: used * t.price }; });
}
/** Always twelve months, whatever comes in. */
const year = (v: number[] = []) => Array.from({ length: 12 }, (_, i) => v[i] ?? 0);
const cents = (n: number) => Math.round(n * 100) / 100;

/* ----------------------------------- Curve -------------------------------- */

/** A smooth line through the months that never overshoots them. */
function curve(ys: ArrayLike<number>, w: number) {
  const n = ys.length, step = w / n, x = (i: number) => (i + 0.5) * step, y = (i: number) => ys[Math.max(0, Math.min(n - 1, i))]!;
  const slope = (i: number) => { const a = y(i) - y(i - 1), b = y(i + 1) - y(i); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  let d = \`M0 \${y(0).toFixed(1)}L\${x(0).toFixed(1)} \${y(0).toFixed(1)}\`;
  for (let i = 0; i < n - 1; i++) d += \`C\${(x(i) + step / 3).toFixed(1)} \${(y(i) + slope(i) / 3).toFixed(1)} \${(x(i + 1) - step / 3).toFixed(1)} \${(y(i + 1) - slope(i + 1) / 3).toFixed(1)} \${x(i + 1).toFixed(1)} \${y(i + 1).toFixed(1)}\`;
  return \`\${d}L\${w.toFixed(1)} \${y(n - 1).toFixed(1)}\`;
}

/* ---------------------------------- Drums --------------------------------- */

function Drums({ text }: { text: string }) {
  const chars = [...text];
  return (
    <span className="uc-drums" aria-hidden="true">
      {chars.map((c, i) => {
        const key = chars.length - i; // count from the right, so that a digit keeps its drum
        return /\\d/.test(c)
          ? <span key={key} className="uc-drum"><span style={{ transform: \`translateY(\${-Number(c) * 10}%)\`, transitionDelay: \`\${(key % 5) * 28}ms\` }}>{'0123456789'.split('').map((d) => <i key={d}>{d}</i>)}</span></span>
          : <span key={key} className="uc-sign">{c}</span>;
      })}
    </span>
  );
}

/* -------------------------------- Component -------------------------------- */

export function UsageCalculator({
  title = 'Draw your year', lead = 'Quiet winter, wild July? Drag the pen across the paper and the bill follows. You pay for what you send, month by month.',
  unit = 'thousand messages', short = 'k', max = 120, tiers = TIERS, meteredName = 'Pay as you go', fixed = FIXED, shapes = SHAPES,
  currency = 'USD', locale = 'en-US', href = '#', fixedHref = '#', note = 'Sample prices, before tax.', onChange,
  paper = '#eef1f4', ink = '#0a2fb8', pen = '#de2410', className, style,
}: UsageCalculatorProps) {
  const [values, setValues] = useState<number[]>(() => year(shapes[0]?.values));
  const [month, setMonth] = useState(6);
  const chart = useRef<HTMLDivElement>(null), line = useRef<SVGPathElement>(null), areas = useRef<SVGPathElement>(null), arm = useRef<HTMLDivElement>(null), nib = useRef<HTMLDivElement>(null);
  const goal = useRef({ values, month, max }), wake = useRef(() => {}), last = useRef<{ x: number; v: number } | null>(null), waiting = useRef(false);
  const [size, setSize] = useState({ w: 1200, h: 360 });
  const id = useId();

  const names = useMemo(() => Array.from({ length: 12 }, (_, i) => { const d = new Date(Date.UTC(2026, i, 1)), f = (month: 'long' | 'short' | 'narrow') => new Intl.DateTimeFormat(locale, { month, timeZone: 'UTC' }).format(d); return { long: f('long'), short: f('short'), narrow: f('narrow') }; }), [locale]);
  const money = useMemo(() => ({
    whole: new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }),
    exact: new Intl.NumberFormat(locale, { style: 'currency', currency }),
    count: new Intl.NumberFormat(locale),
  }), [locale, currency]);

  const sums = useMemo(() => {
    const months = values.map((v) => perTier(v, tiers));
    const byTier = tiers.map((_, t) => months.reduce((s, m) => ({ used: s.used + m[t]!.used, cost: s.cost + m[t]!.cost }), { used: 0, cost: 0 }));
    const metered = cents(byTier.reduce((s, t) => s + t.cost, 0));
    const flat = fixed ? cents(values.reduce((s, v) => s + fixed.monthly + Math.max(0, v - fixed.included) * fixed.extra, 0)) : Infinity;
    return { byTier, metered, flat, monthly: months.map((m) => cents(m.reduce((s, t) => s + t.cost, 0))), cheaper: flat < metered ? 'fixed' as const : 'metered' as const };
  }, [values, tiers, fixed]);

  const told = useRef(onChange);
  useEffect(() => { told.current = onChange; }, [onChange]);
  useEffect(() => { told.current?.({ values, total: Math.min(sums.metered, sums.flat), cheaper: sums.cheaper }); }, [values, sums]);
  useEffect(() => { goal.current = { values, month, max }; wake.current(); }, [values, month, max, size]);

  // The pen: every month is a spring that also feels its neighbours, so a change runs along the paper
  useEffect(() => {
    const box = chart.current;
    if (!box) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const ys = Float64Array.from(goal.current.values), vs = new Float64Array(12), rod = { v: goal.current.month, s: 0 };
    let frame = 0, before = 0, w = box.clientWidth, h = box.clientHeight;
    const paint = () => {
      const top = goal.current.max, px = Array.from(ys, (v) => h - (Math.max(0, v) / top) * h), d = curve(px, w);
      line.current?.setAttribute('d', d); areas.current?.setAttribute('d', \`\${d}V\${h}H0Z\`);
      const i = Math.max(0, Math.min(11, rod.v)), a = Math.floor(i), b = Math.min(11, a + 1), t = i - a, ease = t * t * (3 - 2 * t);
      if (arm.current) arm.current.style.transform = \`translateX(\${((i + 0.5) / 12) * w}px)\`;
      if (nib.current) nib.current.style.transform = \`translateY(\${px[a]! + (px[b]! - px[a]!) * ease}px)\`;
    };
    const tick = (now: number) => {
      const dt = Math.min((now - before) / 1000, 1 / 30) / 2;
      before = now; frame = 0;
      let busy = 0;
      const { values: to, month: m } = goal.current;
      for (let k = 0; k < 2; k++) {
        for (let i = 0; i < 12; i++) {
          const side = (ys[Math.max(0, i - 1)]! - to[Math.max(0, i - 1)]!) + (ys[Math.min(11, i + 1)]! - to[Math.min(11, i + 1)]!);
          vs[i] = (vs[i]! + ((to[i]! - ys[i]!) * 420 + side * 60) * dt) * Math.exp(-24 * dt);
        }
        for (let i = 0; i < 12; i++) { ys[i] = ys[i]! + vs[i]! * dt; busy = Math.max(busy, Math.abs(vs[i]!), Math.abs(to[i]! - ys[i]!)); }
        rod.s = (rod.s + (m - rod.v) * 500 * dt) * Math.exp(-34 * dt); rod.v += rod.s * dt;
      }
      paint();
      if (busy > 0.03 || Math.abs(rod.s) + Math.abs(m - rod.v) > 0.004) frame = requestAnimationFrame(tick);
    };
    wake.current = () => {
      if (calm.matches) { ys.set(goal.current.values); vs.fill(0); rod.v = goal.current.month; rod.s = 0; paint(); return; }
      if (!frame) { before = performance.now(); frame = requestAnimationFrame(tick); }
    };
    const watch = new ResizeObserver(() => { w = box.clientWidth; h = box.clientHeight; setSize({ w, h }); paint(); });
    watch.observe(box);
    paint();
    return () => { cancelAnimationFrame(frame); watch.disconnect(); wake.current = () => {}; };
  }, []);

  /* Drawing: every month the pen passes takes the height of the pen.
     A finger that moves up or down scrolls the page; one that moves sideways, or taps, draws. */
  const draw = (e: ReactPointerEvent) => {
    const b = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(11.999, ((e.clientX - b.left) / b.width) * 12)), v = Math.round(Math.max(0, Math.min(1, 1 - (e.clientY - b.top) / b.height)) * max);
    const from = last.current ?? { x, v };
    last.current = { x, v };
    setMonth(Math.floor(x));
    setValues((old) => old.map((o, i) => {
      const c = i + 0.5;
      if (i === Math.floor(x)) return v;
      const passed = (c - from.x) * (c - x) <= 0 && from.x !== x;
      return passed ? Math.round(from.v + ((v - from.v) * (c - from.x)) / (x - from.x)) : o;
    }));
  };

  const set = (i: number, v: number) => { setMonth(i); setValues((old) => old.map((o, k) => (k === i ? v : o))); };
  const active = shapes.findIndex((s) => s.values.every((v, i) => v === values[i]));
  const best = sums.cheaper === 'fixed' && fixed ? { name: fixed.name, total: sums.flat, link: fixedHref } : { name: meteredName, total: sums.metered, link: href };
  const gap = fixed ? Math.abs(sums.flat - sums.metered) : 0;
  const lines = [0.25, 0.5, 0.75].map((f) => Math.round(max * f));
  const share = (t: Tier) => Math.min(1, t.upTo / max);
  const vars = { '--uc-paper': paper, '--uc-ink': ink, '--uc-pen': pen, ...style } as CSSProperties;

  return (
    <section className={['uc', className].filter(Boolean).join(' ')} style={vars}>
      <div className="uc-head">
        <h2>{title}</h2>
        <p>{lead}</p>
      </div>

      <div className="uc-shapes" role="group" aria-label="Examples">
        {shapes.map((s, i) => <button key={s.label} type="button" aria-pressed={i === active} onClick={() => setValues(year(s.values))}>{s.label}</button>)}
      </div>

      <div className="uc-strip">
        <div ref={chart} className="uc-chart"
          onPointerDown={(e) => { if (e.button !== 0) return; e.currentTarget.setPointerCapture(e.pointerId); last.current = null; waiting.current = e.pointerType === 'touch'; if (!waiting.current) draw(e); }}
          onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) { waiting.current = false; draw(e); } }}
          onPointerUp={(e) => { if (waiting.current) draw(e); waiting.current = false; last.current = null; }} onPointerCancel={() => { waiting.current = false; last.current = null; }}>
          <svg viewBox={\`0 0 \${size.w} \${size.h}\`} aria-hidden="true">
            <defs>
              <clipPath id={\`\${id}a\`}><path ref={areas} /></clipPath>
            </defs>
            <g clipPath={\`url(#\${id}a)\`}>
              {tiers.map((t, i) => { const to = share(t), from = i ? share(tiers[i - 1]!) : 0; return <rect key={i} className="uc-band" data-tier={Math.min(i, 3)} x="0" width={size.w} y={size.h * (1 - to)} height={size.h * (to - from) + 0.5} />; })}
            </g>
            <path ref={line} className="uc-line" />
          </svg>
          {lines.map((v) => <span key={v} className="uc-mark" style={{ bottom: \`\${(v / max) * 100}%\` }} aria-hidden="true">{money.count.format(v)}{short}</span>)}
          <div ref={arm} className="uc-arm" aria-hidden="true">
            <div ref={nib} className="uc-nib" data-side={month > 8 ? 'left' : 'right'} data-below={(values[month] ?? 0) > max * 0.84 || undefined}><span><strong>{money.count.format(values[month] ?? 0)}{short}</strong>{money.exact.format(sums.monthly[month] ?? 0)}</span></div>
          </div>
          <div className="uc-keys">
            {values.map((v, i) => (
              <input key={i} type="range" min={0} max={max} step={1} value={v} aria-label={\`\${names[i]!.long}, \${unit}\`} aria-valuetext={\`\${money.count.format(v)} \${unit}, \${money.exact.format(sums.monthly[i]!)}\`}
                onFocus={() => setMonth(i)} onChange={(e) => set(i, Number(e.target.value))} />
            ))}
          </div>
        </div>
        <ol className="uc-months" aria-hidden="true">{names.map((n, i) => <li key={i} data-on={i === month || undefined}><span>{n.short}</span><span>{n.narrow}</span></li>)}</ol>
      </div>

      <div className="uc-bill">
        <div className="uc-total">
          <Drums text={money.whole.format(Math.round(best.total))} />
          <p><strong>for the year</strong> with {best.name}{gap >= 1 && fixed ? \`. \${sums.cheaper === 'fixed' ? meteredName : fixed.name} would cost \${money.whole.format(Math.round(gap))} more.\` : '.'}</p>
          <span className="uc-sr">{\`\${money.whole.format(Math.round(best.total))} for the year with \${best.name}\`}</span>
        </div>
        <table className="uc-table">
          <caption><span>{meteredName}, by use</span><span>{money.exact.format(sums.metered)}</span></caption>
          <thead className="uc-sr"><tr><th scope="col">Tier</th><th scope="col">Used in the year</th><th scope="col">Cost</th></tr></thead>
          <tbody>
            {tiers.map((t, i) => (
              <tr key={i}>
                <th scope="row"><i data-tier={Math.min(i, 3)} />{i === 0 ? \`First \${money.count.format(t.upTo)}\${short} a month\` : t.upTo === Infinity ? \`Above \${money.count.format(tiers[i - 1]!.upTo)}\${short}\` : \`Up to \${money.count.format(t.upTo)}\${short}\`}<span>{t.price ? \`\${money.exact.format(t.price)} per \${short || unit}\` : 'free'}</span></th>
                <td>{money.count.format(sums.byTier[i]!.used)}{short}</td>
                <td>{money.exact.format(cents(sums.byTier[i]!.cost))}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="uc-go">
          <a href={best.link}>Start with {best.name.charAt(0).toLowerCase() + best.name.slice(1)}</a>
          {note && <p>{note}</p>}
        </div>
      </div>
    </section>
  );
}

export default UsageCalculator;
`;export{e as default};