var e=`'use client';

import { useId, useState } from 'react';
import './Afterglow.css';

export interface AfterglowProps {
  /** Name in the top left corner. */
  brand?: string;
  /** Small text in the top right corner. */
  tagline?: string;
  /** The large name. */
  title?: string;
  /** The line below it. */
  text?: string;
  /** Text beside the slider. */
  sliderLabel?: string;
  /** Time of day at the start, 6 to 22. */
  initialHour?: number;
  /** Called when the visitor moves the slider. */
  onTimeChange?: (hour: number) => void;
}

const { sin, cos, PI } = Math;
const seq = (length: number) => Array.from({ length }, (_, i) => i);
const skyline = seq(5).map((layer) => {
  const ridge = seq(601).map((i) => {
    const x = i * 2;
    const y =
      385 +
      layer * 49 +
      63 * sin(x / 136 + layer * 2) +
      32 * cos(x / 61 + layer) +
      11 * sin(x / 21 + layer * 5) +
      4 * cos(x / 6) +
      2 * sin(i * 17);
    return x + "," + y.toFixed(1);
  });
  return "M0 800 L" + ridge.join(" ") + " L1200 800Z";
});
const forest = seq(145)
  .map((i) => {
    const x = i * 9,
      y = 730 - 100 * Math.cos(x / 213) - 46 * Math.sin(x / 80);
    const h = (28 + 22 * sin(i * 37)) * (1 + Math.cos(x / 188));
    return (
      "M" +
      (x - 16) +
      " 810 V" +
      y +
      " h3 l7 -" +
      h * 0.4 +
      " h-4 l6 -" +
      h * 0.35 +
      " h-3 l6 -" +
      h * 0.4 +
      " l6 " +
      h * 0.4 +
      " h-3 l6 " +
      h * 0.35 +
      " h-4 l7 " +
      h * 0.4 +
      " h3 V810Z"
    );
  })
  .join(" ");
function mix(a: number[], b: number[], t: number) {
  return (
    "rgb(" + a.map((v, i) => Math.round(v * (1 - t) + b[i]! * t)).join(",") + ")"
  );
}

export function Afterglow({
  brand = "Highland",
  tagline = 'Mountain retreats',
  title = 'Still Valley',
  text = 'One cabin. A different view every hour.',
  sliderLabel = 'Explore the light',
  initialHour = 17.5,
  onTimeChange,
}: AfterglowProps) {
  const id = useId();
  const [hour, setHour] = useState(Math.max(6, Math.min(22, initialHour)));
  const sun = (hour - 6) / 13;
  const night = Math.max(0, Math.min(1, (hour - 17.5) / 2.5));
  const warmth = 1 - Math.max(0, sin(sun * PI)) ** 2;
  const minutes = Math.round(hour * 60);
  const clock =
    Math.floor(minutes / 60) + ":" + String(minutes % 60).padStart(2, "0");
  const sky = mix([86, 149, 174], [102, 65, 105], warmth);
  const horizon = mix([255, 240, 193], [255, 144, 82], warmth);
  return (
    <section className="fk-ridge">
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={id + "sky"} x2="0" y2="65%">
            <stop stopColor={sky} />
            <stop offset=".68" stopColor={horizon} />
            <stop offset="1" stopColor="#ffe89a" />
          </linearGradient>
          <radialGradient id={id + "halo"}>
            <stop stopColor="#fff8b6" />
            <stop offset="1" stopColor="#ffae4a" stopOpacity="0" />
          </radialGradient>
          <filter id={id + "paper"}>
            <feTurbulence
              baseFrequency=".54"
              numOctaves="2"
              stitchTiles="stitch"
            />
          </filter>
        </defs>
        <rect width="1200" height="800" fill={"url(#" + id + "sky)"} />
        <rect width="1200" height="800" fill="#121930" opacity={night} />
        <g opacity={night} fill="white">
          {seq(150).map((i) => (
            <circle
              key={i}
              cx={(i * 173) % 1200}
              cy={201 + 200 * sin(i * 4)}
              r={0.75 + 0.6 * cos(i * 13)}
            />
          ))}
          <circle cx="735" cy="215" r="38" fill="#fff5cd" />
        </g>
        <g
          transform={\`translate(\${480 + 250 * sun} \${443 - 292 * sin(sun * PI)})\`}
          opacity={1 - night}
        >
          <circle r="265" fill={"url(#" + id + "halo)"} />
          <circle r="77" fill="#fff5bd" />
        </g>
        {skyline.map((d, i) => (
          <path
            key={i}
            d={d}
            fill={mix(
              [
                222 - 41 * i - 70 * (1 - warmth),
                117 - i * 16,
                91 + i * 2 + 30 * (1 - warmth),
              ],
              [54 - i * 10, 65 - i * 11, 104 - i * 15],
              night,
            )}
          />
        ))}
        <path d={forest} fill="#101f2b" />
        <rect
          width="1200"
          height="800"
          opacity=".13"
          filter={"url(#" + id + "paper)"}
        />
      </svg>
      <header>
        <b>△ {brand}</b>
        <span>{tagline}</span>
      </header>
      <div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      <footer>
        <label>
          {sliderLabel}
          <input
            type="range"
            min="6"
            max="22"
            step=".25"
            value={hour}
            aria-valuetext={clock}
            onChange={(e) => {
              setHour(+e.target.value);
              onTimeChange?.(+e.target.value);
            }}
          />
          <output>{clock}</output>
        </label>
      </footer>
    </section>
  );
}
`;export{e as default};