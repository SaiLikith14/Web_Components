var e=`'use client';

import { useState } from 'react';
import './FrameEdit.css';

export interface FrameEditProps {
  /** The heading. */
  title?: string;
  /** The products: name, kind, product photo and photo of someone wearing it. */
  items?: [name: string, kind: string, product: string, worn: string][];
}

const frames = 'https://sailikith14.github.io/Web_Components/react/photos/tortoise-frame.webp';
const optical = 'https://sailikith14.github.io/Web_Components/react/photos/clear-frame.webp';
const muse = 'https://sailikith14.github.io/Web_Components/react/photos/sunglasses.webp';
const man = 'https://sailikith14.github.io/Web_Components/react/photos/glasses.webp';
export function FrameEdit({
  title = 'The edit',
  items = [
    ["Nera", "Sun", frames, muse],
    ["Arco", "Optical", optical, man],
  ],
}: FrameEditProps) {
  const [active, set] = useState(-1);
  return (
    <section className="vy v-edit">
      <h2>{title}</h2>
      <div>
        {items.map(([name, kind, a, b], i) => (
          <button
            key={name}
            aria-pressed={active === i}
            onClick={() => set(active === i ? -1 : i)}
          >
            <div>
              <img src={a} alt={name} />
              <img src={b} alt="On model" />
            </div>
            <span>
              {name} / {kind}
            </span>
            <small>{active === i ? "Frame only" : "On model"} ↗</small>
          </button>
        ))}
      </div>
    </section>
  );
}
`;export{e as default};