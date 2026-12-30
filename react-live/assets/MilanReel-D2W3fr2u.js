var e=`'use client';

import './MilanReel.css';

export interface MilanReelProps {
  /** The heading. */
  title?: string;
  /** The photos in order, each with its caption. */
  stills?: [caption: string, photo: string][];
}

const street = 'https://sailikith14.github.io/Web_Components/react/photos/tram.webp';
const muse = 'https://sailikith14.github.io/Web_Components/react/photos/sunglasses.webp';
const man = 'https://sailikith14.github.io/Web_Components/react/photos/glasses.webp';
export function MilanReel({
  title = 'A day in Milan',
  stills = [
    ["09:10　Studio", man],
    ["13:45　Corso Magenta", street],
    ["17:30　Porta Nuova", muse],
  ],
}: MilanReelProps) {
  return (
    <section className="vy v-reel">
      <div tabIndex={0} role="region" aria-label={title}>
        <h2>{title}</h2>
        <div>
          {stills.map(([caption, img]) => (
            <figure key={caption}>
              <img src={img} alt={caption} />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};