var e=`'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import './Velocity.css';

export interface VelocityProps {
  /** The giant name on the first photo. */
  title?: string;
  /** Small text on the first photo. A line break in it is kept. */
  issue?: string;
  /** The large line at the end. A line break in it is kept. */
  closing?: string;
  /** Small text at the end. A line break in it is kept. */
  caption?: string;
  /** Small text in the top right corner. */
  label?: string;
  /** Address of the first photo. */
  cover?: string;
  /** Describes the first photo. */
  coverAlt?: string;
  /** Address of the second photo. */
  action?: string;
}

const portrait = 'https://sailikith14.github.io/Web_Components/react/photos/runner-portrait.webp';
const sprint = 'https://sailikith14.github.io/Web_Components/react/photos/runner.webp';

// Native scroll position is the only clock. One measurement per frame, no React renders.
function ScrollStage({
  children,
  theme,
}: {
  children: ReactNode;
  theme: string;
}) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current!;
    const panel = el.firstElementChild as HTMLElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function update() {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(1, rect.height - panel.offsetHeight)),
      );
      function phase(start: number, end: number) {
        const x = Math.max(0, Math.min(1, (progress - start) / (end - start)));
        return reduce.matches ? Number(x >= 0.5) : x * x * (3 - 2 * x);
      }
      for (const [k, v] of Object.entries({
        p: progress,
        a: phase(0, 0.37),
        b: phase(0.23, 0.72),
        c: phase(0.64, 1),
        drift: reduce.matches ? 0 : progress,
      })) {
        el.style.setProperty("--" + k, String(v));
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
    };
  }, []);
  return (
    <section ref={root} className={"fk-stage " + theme}>
      <div className="fk-frame">{children}</div>
    </section>
  );
}

function ProgressRail() {
  return (
    <div className="fk-rail" aria-hidden="true">
      <i />
    </div>
  );
}

function ShutterReveal({ src }: { src: string }) {
  return (
    <div className="fk-shutter" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            clipPath: "inset(0 " + (4 - i) * 19.99 + "% 0 " + i * 19.99 + "%)",
            transform:
              "translateY(calc((1 - var(--b)) * " + (i % 2 ? 110 : 145) + "%))",
          }}
        >
          <img src={src} alt="" />
        </div>
      ))}
    </div>
  );
}
export function Velocity({
  title = "Outrun",
  issue = 'Running studies\\nVol. 01 — Velocity',
  closing = 'Beyond\\npace.',
  caption = 'Wind shell　/　01\\nRipstop nylon, carbon black',
  label = 'Performance division',
  cover = portrait,
  coverAlt = 'Runner in a windblown black jacket and chrome glasses',
  action = sprint,
}: VelocityProps) {
  return (
    <ScrollStage theme="fk-speed">
      <img
        className="fk-cover"
        src={cover}
        alt={coverAlt}
      />
      <div className="fk-dim" />
      <div className="fk-word">
        <h1>{title}</h1>
        <sup>®</sup>
      </div>
      <div className="fk-issue" style={{ whiteSpace: 'pre-line' }}>{issue}</div>
      <ShutterReveal src={action} />
      <div className="fk-last">
        <strong style={{ whiteSpace: 'pre-line' }}>{closing}</strong>
        <p style={{ whiteSpace: 'pre-line' }}>{caption}</p>
      </div>
      <header>
        <svg viewBox="0 0 90 38" width="66" aria-label="Velocity" role="img">
          <path
            fill="currentColor"
            d="M0 36 28 2H42L14 36ZM22 36 50 2H64L36 36ZM44 36 72 2H89L61 36Z"
          />
        </svg>
        <span>{label}</span>
      </header>
      <footer>
        <span>{title}</span>
        <span>Scroll ↓</span>
      </footer>
      <ProgressRail />
    </ScrollStage>
  );
}
`;export{e as default};