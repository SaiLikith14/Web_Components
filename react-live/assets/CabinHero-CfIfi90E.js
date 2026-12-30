var e=`'use client';

import './CabinHero.css';

export interface CabinHeroProps {
  /** The large line. */
  title?: string;
  /** Text of the button. */
  action?: string;
  /** Where the button goes. */
  href?: string;
  /** Small text at the bottom left. */
  left?: string;
  /** Small text at the bottom right. */
  right?: string;
  /** Address of the photo. */
  image?: string;
  /** Describes the photo. */
  alt?: string;
}

const havnPhoto = 'https://sailikith14.github.io/Web_Components/react/photos/cabin.webp';
export function CabinHero({
  image = havnPhoto,
  title = "Return to stillness.",
  alt = 'Dark timber sauna glowing beside a forest lake',
  action = 'Explore the ritual　↓',
  href = '#story',
  left = 'Outdoor sauna collection',
  right = 'Lake Saimaa, Finland',
}: CabinHeroProps) {
  return (
    <section className="hv hv-hero">
      <img src={image} alt={alt} />
      <div>
        <h1>{title}</h1>
        <a className="hv-link" href={href}>{action}</a>
      </div>
      <aside>
        <span>{left}</span>
        <span>{right}</span>
      </aside>
    </section>
  );
}
`;export{e as default};