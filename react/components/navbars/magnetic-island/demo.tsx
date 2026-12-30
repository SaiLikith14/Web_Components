import { useState } from 'react';
import { MagneticIsland, type IslandItem } from './MagneticIsland';
import './demo.css';

const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/${id}?w=${w}&h=${h}&q=80&auto=format&fit=crop`;

const ITEMS: IslandItem[] = [
  { label: 'Swim', picture: { src: photo('photo-1542228556-0125288e633d', 520, 480), alt: 'A breaking wave' }, links: [{ label: 'Suits', note: 'Cut for long days in the water', href: '#suits' }, { label: 'Goggles', note: 'Clear, tinted and with your lenses', href: '#goggles' }, { label: 'Towels', note: 'Dry again within the hour', href: '#towels' }] },
  { label: 'Lessons', links: [{ label: 'First strokes', note: 'Six mornings in the bay', href: '#first' }, { label: 'Open water', note: 'With a guide beside you', href: '#open' }] },
  { label: 'Tides', href: '#tides', current: true },
  { label: 'Visit', href: '#visit' },
];

export default function Demo() {
  const [bag, setBag] = useState(1);
  return (
    <div className="mid">
      <MagneticIsland items={ITEMS} action={{ label: 'Bag', badge: bag, onClick: () => setBag(0) }} />
      <main>
        <h1>High water at ten past nine</h1>
        <div>
          <p>Come down early. The bay is flat until the wind turns, and the towels are warm.</p>
          <button type="button" onClick={() => setBag((n) => n + 1)}>Add a towel</button>
        </div>
      </main>
      <p className="mid-by">Photos: <a href="https://unsplash.com/@sotti?utm_source=component_library&utm_medium=referral">Shifaaz Shamoon</a> and <a href="https://unsplash.com/@nate_dumlao?utm_source=component_library&utm_medium=referral">Nathan Dumlao</a> on Unsplash</p>
    </div>
  );
}
