var e=`'use client';

import './LensMap.css';

export interface LensMapProps {
  /** The sentence. */
  title?: string;
}

export function LensMap({ title = 'The geometry of sight.' }: LensMapProps) {
  return (
    <section className="vy v-map">
      <svg viewBox="-240 -240 480 480" aria-hidden="true">
        {Array.from({ length: 45 }, (_, i) => (
          <ellipse
            key={i}
            rx="216"
            ry="89"
            fill="none"
            stroke="currentColor"
            strokeWidth=".55"
            transform={"rotate(" + i * 4 + ")"}
          />
        ))}
      </svg>
      <h2>{title}</h2>
    </section>
  );
}
`;export{e as default};