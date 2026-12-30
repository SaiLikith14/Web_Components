var e=`'use client';

import { useEffect, useRef } from 'react';
import './SteamStory.css';

export interface SteamStoryProps {
  /** The first line. */
  opening?: string;
  /** The second line. */
  closing?: string;
  /** Address of the photo. */
  image?: string;
}

const steamPhoto = 'https://sailikith14.github.io/Web_Components/react/photos/steam.webp';
export function SteamStory({
  image = steamPhoto,
  opening = "Water meets stone.",
  closing = "The room exhales.",
}: SteamStoryProps) {
  const stage = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = stage.current!;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    function draw() {
      const r = el.getBoundingClientRect();
      const t = Math.min(
        1,
        Math.max(0, -r.top / (r.height - el.clientHeight / 2.5)),
      );
      el.style.setProperty("--t", String(mq.matches ? Number(t > 0.5) : t));
    }
    draw();
    window.addEventListener("scroll", draw, { passive: true });
    window.addEventListener("resize", draw);
    return () => {
      window.removeEventListener("scroll", draw);
      window.removeEventListener("resize", draw);
    };
  }, []);
  return (
    <section ref={stage} className="hv hv-story">
      <div>
        <img alt="" src={image} />
        <h2>{opening}</h2>
        <h2>{closing}</h2>
      </div>
    </section>
  );
}
`;export{e as default};