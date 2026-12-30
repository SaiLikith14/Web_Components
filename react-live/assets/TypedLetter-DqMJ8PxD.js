var e=`'use client';

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent, type ReactNode } from 'react';
import './TypedLetter.css';

/* ---------------------------------- Props --------------------------------- */

export interface TypedLetterProps {
  title?: string;
  text?: ReactNode;
  /** Typed when the section comes into view. Up to four lines of 24 characters. */
  letter?: string[];
  /** Typed after the address was sent. Up to two lines of 24 characters. */
  thanks?: string[];
  label?: string;
  button?: string;
  note?: ReactNode;
  /** Shown when sending fails. */
  failed?: string;
  /** Gets the address. Return a promise, and the letter waits for it. */
  onSubscribe?: (email: string) => void | Promise<void>;
  className?: string;
  style?: CSSProperties;
}

/* ------------------------------- The machine ------------------------------ */

const url = (w: number) => \`https://images.unsplash.com/photo-1783444320410-c69db456f7eb?w=\${w}&q=82&auto=format\`;
const TALL = 3627 / 2400; // height of the photo, for a width of 1
const PITCH = 0.0157, LINE = 0.0355, LEFT = 0.0305, PAPER = 0.293, COLS = 25;
/** The middle of every key in the photo, as shares of its width and height. */
const KEYS: Record<string, [x: number, y: number]> = {};
const row = (keys: string, y: number, xs: number[]) => [...keys].forEach((k, i) => { KEYS[k] = [xs[i]!, y]; });
row('23456789', 0.683, [0.281, 0.329, 0.377, 0.4255, 0.473, 0.52, 0.5675, 0.615]); row('0-', 0.6835, [0.6635, 0.7105]);
row('qwertyuiop', 0.7122, [0.2525, 0.302, 0.353, 0.4, 0.4475, 0.497, 0.546, 0.594, 0.6425, 0.69]);
row('asdfghjkl', 0.7422, [0.264, 0.3135, 0.3645, 0.412, 0.4595, 0.511, 0.5595, 0.609, 0.658]);
row('zxcvbnm,.', 0.774, [0.2815, 0.3345, 0.385, 0.432, 0.4845, 0.537, 0.5885, 0.638, 0.6865]);
const SPACE: [number, number, number, number] = [0.505, 0.8018, 0.492, 0.0285], SHIFT: [number, number] = [0.212, 0.7775];
const ALIAS: Record<string, string> = { '1': 'l', '@': '2', _: '-', '/': '-', '+': '7', '?': ',', '!': '.', "'": '8', ':': '.' };

interface Mark { char: string; line: number; col: number; red: boolean; el: HTMLElement; }

/** Types on the paper: moves the carriage, feeds the lines and presses the keys. */
function createMachine(root: HTMLElement, paper: HTMLElement, keys: HTMLElement, arm: HTMLElement, calm: boolean) {
  const queue: (() => number)[] = [], marks: Mark[] = []; let line = 0, col = 0, timer = 0, dead = false, live: Mark[] = [], start = 0, printed = '', wanted = '';
  const place = (slow = false) => { root.style.setProperty('--_x', String(calm ? 0 : 0.5 - PAPER - LEFT - (col + 0.5) * PITCH)); root.style.setProperty('--_line', String(line)); root.dataset.slide = slow ? '' : 'no'; };
  const press = (char: string) => {
    if (calm) return; const low = char.toLowerCase(), name = KEYS[low] ? low : ALIAS[low] ?? '', at = char === ' ' ? null : KEYS[name], list: [number, number, number, number][] = char === ' ' ? [SPACE] : at ? [[at[0], at[1], 0.0415, 0.0268]] : [];
    if (at && (low !== char || (ALIAS[low] && low !== '1' && low !== '-'))) list.push([SHIFT[0], SHIFT[1], 0.05, 0.034]);
    for (const [x, y, w, h] of list) { const k = document.createElement('i'), cap = document.createElement('b'); k.style.cssText = \`left:calc(var(--_u)*\${x - w / 2});top:calc(var(--_u)*\${(y - h / 2) * TALL});width:calc(var(--_u)*\${w});height:calc(var(--_u)*\${h * TALL})\`; cap.style.backgroundPosition = \`calc(var(--_u)*\${-(x - w / 2)}) calc(var(--_u)*\${-(y - h / 2) * TALL})\`; k.append(cap); keys.append(k); const go = [{ translate: '0 0', filter: 'brightness(1)' }, { translate: '0 17%', filter: 'brightness(.84)', offset: 0.3 }, { translate: '0 17%', filter: 'brightness(.84)', offset: 0.5 }, { translate: '0 0', filter: 'brightness(1)' }]; cap.animate(go, { duration: 170 }).onfinish = () => k.remove(); }
    if (at) arm.animate([{ opacity: 1, scale: '1 0' }, { opacity: 1, scale: '1 1', offset: 0.4 }, { opacity: 1, scale: '1 .5', offset: 0.8 }, { opacity: 0, scale: '1 0' }], { duration: 95 });
  };
  const strike = (char: string, red: boolean) => { if (char !== ' ') { const el = document.createElement('span'); el.textContent = char; el.style.cssText = \`left:calc(var(--_u)*\${(LEFT + col * PITCH).toFixed(5)});top:calc(var(--_u)*\${(line * LINE).toFixed(5)});translate:0 \${(Math.random() - 0.5) * 5}%;rotate:\${(Math.random() - 0.5) * 2.4}deg;opacity:\${0.78 + Math.random() * 0.2}\`; if (red) el.className = 'tl-red'; paper.append(el); const m = { char, line, col, red, el }; marks.push(m); live.push(m); } else live.push({ char, line, col, red, el: document.createElement('span') }); press(char); col++; place(); };
  const back = () => { col = 0; line++; place(true); return 430; };
  const run = () => { if (timer || dead) return; const step = () => { timer = 0; if (dead) return; const next = queue.shift(); if (!next) { tidy(); return; } const wait = next(); if (calm) step(); else timer = window.setTimeout(step, wait); }; step(); };
  /** Brings the address on the paper in line with the field. */
  const tidy = () => {
    if (printed === wanted || !root.dataset.field) return; let same = 0; while (same < printed.length && printed[same] === wanted[same]) same++;
    if (same < printed.length) { for (const m of live.splice(same)) m.el.remove(); printed = printed.slice(0, same); line = start + Math.floor(same / COLS); col = same % COLS; if (same && !col) { line--; col = COLS; } place(true); }
    const more = wanted.slice(same); for (const c of more) queue.push(() => { let extra = 0; if (col >= COLS) extra = back(); if (extra) { queue.unshift(() => { strike(c, true); printed += c; return 40; }); return extra; } strike(c, true); printed += c; return more.length > 3 ? 44 : 14; }); if (more) run();
  };
  place(true);
  return {
    /** Types whole lines, then calls back. */
    write(lines: string[], done?: () => void, red = false) { for (const l of lines) { for (const c of l.slice(0, COLS + 1)) queue.push(() => { strike(c, red); return c === ' ' ? 74 : 46 + Math.random() * 42 + (/[,.]/.test(c) ? 160 : 0); }); queue.push(back); } queue.push(() => { done?.(); return 0; }); run(); },
    open() { live = []; printed = ''; start = line; root.dataset.field = 'open'; tidy(); },
    close() { delete root.dataset.field; queue.push(back); },
    set(v: string) { wanted = v; if (!queue.length && !timer) tidy(); },
    destroy() { dead = true; clearTimeout(timer); marks.forEach((m) => m.el.remove()); keys.replaceChildren(); for (const p of ['--_x', '--_line']) root.style.removeProperty(p); delete root.dataset.field; delete root.dataset.slide; },
  };
}

/* -------------------------------- Component -------------------------------- */

const LETTER = ['Dear reader,', '', 'one good letter a month,', 'nothing else. Send it to:'], THANKS = ['Thank you.', 'See you on the first.'];

export function TypedLetter({ title = 'Good mail still exists', text = 'A long letter on the first of every month. No links, no offers.', letter = LETTER, thanks = THANKS, label = 'Your email address', button = 'Send', note = 'Write “stop” and we stop.', failed = 'That did not work. Please try again.', onSubscribe, className, style }: TypedLetterProps) {
  const root = useRef<HTMLElement>(null), frame = useRef<HTMLDivElement>(null), paper = useRef<HTMLDivElement>(null), keys = useRef<HTMLDivElement>(null), arm = useRef<HTMLElement>(null), machine = useRef<ReturnType<typeof createMachine> | null>(null), current = useRef(''), id = useId();
  const [mail, setMail] = useState(''), [state, setState] = useState<'idle' | 'busy' | 'done' | 'failed'>('idle'), [calm, setCalm] = useState(false), key = JSON.stringify(letter);
  current.current = mail;
  useEffect(() => { const q = matchMedia('(prefers-reduced-motion: reduce)'), set = () => setCalm(q.matches); set(); q.addEventListener('change', set); return () => q.removeEventListener('change', set); }, []);
  useEffect(() => {
    const el = root.current, box = frame.current; if (!el || !box || !paper.current || !keys.current || !arm.current) return; el.dataset.live = calm ? 'calm' : ''; const m = createMachine(el, paper.current, keys.current, arm.current, calm); machine.current = m; let timer = 0;
    const seen = new IntersectionObserver(([e]) => { if (!e?.isIntersecting) return; seen.disconnect(); el.dataset.begun = ''; timer = window.setTimeout(() => m.write((JSON.parse(key) as string[]).slice(0, 5), () => { m.open(); m.set(current.current); }), calm ? 0 : 900); }, { threshold: 0.35 }); seen.observe(box);
    return () => { seen.disconnect(); clearTimeout(timer); m.destroy(); machine.current = null; delete el.dataset.live; delete el.dataset.begun; };
  }, [key, calm]);
  useEffect(() => { machine.current?.set(mail); }, [mail]);

  const send = async (e: FormEvent) => { e.preventDefault(); if (state === 'busy' || state === 'done') return; setState('busy'); try { await onSubscribe?.(mail); setState('done'); const m = machine.current; m?.close(); m?.write(['', ...thanks.slice(0, 2)]); } catch { setState('failed'); } };
  /** The keys in the photo can be pressed, too. */
  const tap = useCallback((e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect(), x = (e.clientX - box.left) / box.width, y = (e.clientY - box.top) / box.width / TALL + 0.42 / TALL; if (Math.abs(x - 0.757) < 0.022 && Math.abs(y - 0.6835) < 0.014) { setMail((v) => v.slice(0, -1)); return; }
    for (const [k, [a, b]] of Object.entries(KEYS)) if (Math.abs(x - a) < 0.023 && Math.abs(y - b) < 0.0145) { setMail((v) => v + (k === '2' && v && !v.includes('@') ? '@' : k)); return; }
  }, []);

  return (
    <section ref={root} className={['tl', className].filter(Boolean).join(' ')} style={{ '--_photo': \`url(\${url(2000)})\`, ...style } as CSSProperties}>
      <div className="tl-words">
        <h2>{title}</h2>{text && <p>{text}</p>}
        <form onSubmit={send}>
          <label htmlFor={id}>{label}</label>
          <div className="tl-field"><input id={id} type="email" name="email" autoComplete="email" required maxLength={100} value={mail} readOnly={state === 'busy' || state === 'done'} onChange={(e) => { setMail(e.target.value); if (state === 'failed') setState('idle'); }} /><button type="submit" disabled={state === 'busy' || state === 'done'}>{button}</button></div>
          <p className="tl-note" role="status">{state === 'done' ? thanks.join(' ') : state === 'failed' ? failed : note}</p>
        </form>
      </div>
      <div ref={frame} className="tl-machine" aria-hidden="true" onPointerDown={state === 'done' ? undefined : tap}>
        <div className="tl-all">
          <div className="tl-wall" />
          <div className="tl-patch" />
          <div className="tl-behind"><div className="tl-carriage"><div className="tl-roller" /><div className="tl-steel" /><div className="tl-paper"><div ref={paper} /></div></div></div>
          <div className="tl-body" />
          <i ref={arm} className="tl-arm" />
          <div ref={keys} className="tl-keys" />
        </div>
      </div>
    </section>
  );
}

export default TypedLetter;
`;export{e as default};