var e=`'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import './Casa.css';

export interface CasaProps {
  /** The giant name on the first photo. */
  title?: string;
  /** Small text above the name. */
  kicker?: string;
  /** Name in the top left corner. */
  brand?: string;
  /** Small text in the top right corner. */
  label?: string;
  /** The large line on the page at the end. A line break in it is kept. */
  heading?: string;
  /** The text below that line. */
  text?: string;
  /** Address of the first photo. */
  outside?: string;
  /** Describes the first photo. */
  outsideAlt?: string;
  /** Address of the second photo. */
  inside?: string;
  /** Describes the second photo. */
  insideAlt?: string;
}

const exterior = 'https://sailikith14.github.io/Web_Components/react/photos/house.webp';
const interior = 'https://sailikith14.github.io/Web_Components/react/photos/interior.webp';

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

function Aperture({ image, alt }: { image: string; alt: string }) {
  return (
    <div className="fk-window">
      <img src={image} alt={alt} />
    </div>
  );
}

export function Casa({
  title = "Casa Bruma",
  kicker = 'Private residence　/　Mallorca',
  brand = 'Orla Studio',
  label = 'Architecture & interiors',
  heading = 'A room\\nfor the sea.',
  text = 'A deep overhang holds the afternoon shade. Beyond the glass, the horizon runs the length of the room.',
  outside = exterior,
  outsideAlt = 'Sunlit concrete house on a rocky coast',
  inside = interior,
  insideAlt = 'Low seating and an open sea view framed by concrete',
}: CasaProps) {
  return (
    <ScrollStage theme="fk-casa">
      <img
        className="fk-cover"
        src={outside}
        alt={outsideAlt}
      />
      <div className="fk-dim" />
      <div className="fk-caption">
        <span>{kicker}</span>
        <h1>{title}</h1>
      </div>
      <div className="fk-paper">
        <div>
                    <h2 style={{ whiteSpace: 'pre-line' }}>{heading}</h2>
          <p>{text}</p>
        </div>
      </div>
      <Aperture
        image={inside}
        alt={insideAlt}
      />
      <header>
        <b>{brand}</b>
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