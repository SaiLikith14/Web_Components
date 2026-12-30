var e=`'use client';

import './RitualGallery.css';

export interface RitualGalleryProps {
  /** Small text above the heading. */
  kicker?: string;
  /** The heading. */
  title?: string;
  /** The steps: title, text and photo. */
  items?: [title: string, text: string, photo: string][];
}

const cedarPhoto = 'https://sailikith14.github.io/Web_Components/react/photos/cabin-inside.webp';
const jettyPhoto = 'https://sailikith14.github.io/Web_Components/react/photos/jetty.webp';
const steamPhoto = 'https://sailikith14.github.io/Web_Components/react/photos/steam.webp';
const scenes: NonNullable<RitualGalleryProps['items']> = [
  ["Warm timber", "Two tiers of aspen benches face the water.", cedarPhoto],
  ["Rising steam", "A wooden ladle and a bed of dark stone.", steamPhoto],
  ["Open air", "A short walk to the end of the jetty.", jettyPhoto],
];
export function RitualGallery({
  kicker = 'The ritual',
  title = 'A slower rhythm.',
  items = scenes,
}: RitualGalleryProps) {
  return (
    <section className="hv hv-gallery">
      <div>
        <small>{kicker}</small>
        <h2>{title}</h2>
      </div>
      <div>
        {items.map(([label, copy, src], i) => (
          <figure key={label}>
            <img src={src} alt={label} />
            <figcaption>
              <span>0{i + 1}</span>
              <div>
                <h3>{label}</h3>
                {copy}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
`;export{e as default};