var e=`'use client';

import { useState } from 'react';
import './CabinTour.css';

export interface CabinTourProps {
  /** The heading. */
  title?: string;
  /** Address of the photo. */
  image?: string;
  /** Describes the photo. */
  alt?: string;
  /** The points: place in percent from the left and the top, name and text. */
  locations?: { x: number; y: number; label: string; copy: string }[];
}

const cedarPhoto = 'https://sailikith14.github.io/Web_Components/react/photos/cabin-inside.webp';
const points = [
  {
    x: 23,
    y: 19,
    label: "Wall lining",
    copy: "Vertical timber follows the height of the room.",
  },
  {
    x: 51,
    y: 47,
    label: "Picture window",
    copy: "A continuous view across the water.",
  },
  {
    x: 88,
    y: 62,
    label: "Heater",
    copy: "A dark steel basket holds the sauna stones.",
  },
];
export function CabinTour({
  title = 'Inside the cabin',
  image = cedarPhoto,
  alt = 'Sauna interior with a view of the lake',
  locations = points,
}: CabinTourProps) {
  const [index, select] = useState(0);
  const current = locations[index];
  return (
    <section className="hv hv-tour">
      <h2>{title}</h2>
      <div>
        <img src={image} alt={alt} />
        {locations.map(({ x, y, label }, i) => (
          <button
            key={label}
            style={{ left: x + "%", top: y + "%" }}
            onClick={() => select(i)}
            aria-pressed={index === i}
            aria-label={label}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <aside aria-live="polite">
        <b>{current?.label}</b>
        <span>{current?.copy}</span>
      </aside>
    </section>
  );
}
`;export{e as default};