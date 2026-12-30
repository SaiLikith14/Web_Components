var e=`'use client';

import { useId, useState } from 'react';
import './TypePress.css';

export interface TypePressProps {
  /** The printed word at the start, up to nine letters. */
  word?: string;
  /** Name in the top left corner. */
  brand?: string;
  /** Small text in the top right corner. */
  tagline?: string;
  /** The headline. A line break in it is kept. */
  heading?: string;
  /** The text below the headline. */
  text?: string;
  /** Colour of the paper. */
  paper?: string;
  /** Colour of the ink. */
  ink?: string;
  /** Called when the visitor types. */
  onWordChange?: (word: string) => void;
}

export function TypePress({
  word = "PULSE",
  brand = "Offset®",
  tagline = 'Independent type foundry',
  heading = 'Type under\\npressure.',
  text = 'Move across the print to stretch the letters. Try your own word.',
  paper = "#ff542b",
  ink = "#171410",
  onWordChange,
}: TypePressProps) {
  const [value, setValue] = useState(word);
  const [focus, setFocus] = useState(2);
  const [inverse, setInverse] = useState(false);
  const id = useId();
  const [bg, fg] = inverse ? [ink, paper] : [paper, ink];
  const print = value.trim().toUpperCase() || word;
  const weights = Array.from(
    { length: 6 },
    (_, i) => 0.22 + Math.exp(-2 * (i - focus) ** 2),
  );
  const sum = weights.reduce((a, b) => a + b);
  const heights = weights.map((w) => (w * 920) / sum);
  return (
    <section className="fk-press" style={{ background: bg, color: fg }}>
      <header>
        <b>{brand}</b>
        <span>{tagline}</span>
      </header>
      <div className="press-copy">
        <h1 style={{ whiteSpace: 'pre-line' }}>{heading}</h1>
        <p>{text}</p>
        <label>
          Specimen
          <input
            maxLength={9}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              onWordChange?.(e.target.value);
            }}
          />
        </label>
        <label>
          Pressure point
          <input
            type="range"
            min="0"
            max="5"
            step=".01"
            value={focus}
            onChange={(e) => setFocus(+e.target.value)}
          />
        </label>
        <button onClick={() => setInverse(!inverse)} aria-pressed={inverse}>
          ◐　Invert ink
        </button>
      </div>
      <svg
        viewBox="0 0 1000 940"
        aria-label={print + " variable type study"}
        role="img"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setFocus(
            Math.min(
              5,
              Math.max(0, (6 * (e.clientY - rect.top)) / rect.height - 0.5),
            ),
          );
        }}
      >
        <defs>
          <text
            id={id}
            x="12"
            y="72"
            textLength="976"
            lengthAdjust="spacingAndGlyphs"
            fontFamily="Arial, sans-serif"
            fontWeight="900"
            fontSize="100"
            letterSpacing="-5"
            stroke="currentColor"
            strokeWidth="3"
            fill="currentColor"
          >
            {print}
          </text>
        </defs>
        {heights.map((h, i) => (
          <use
            key={i}
            href={"#" + id}
            transform={\`translate(0 \${10 + heights.slice(0, i).reduce((a, b) => a + b, 0)}) scale(1 \${(h - 12) / 74})\`}
          />
        ))}
      </svg>
    </section>
  );
}
`;export{e as default};