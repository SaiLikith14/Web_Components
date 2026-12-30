var e=`'use client';

import './Portrait.css';

export interface PortraitProps {
  /** The giant name. */
  title?: string;
  /** The italic line. */
  line?: string;
  /** Text of the button. */
  action?: string;
  /** Where the button goes. */
  href?: string;
  /** Small text in the lower left corner. A line break in it is kept. */
  note?: string;
  /** Address of the portrait. */
  image?: string;
  /** Describes the portrait. */
  alt?: string;
}

const muse = 'https://sailikith14.github.io/Web_Components/react/photos/sunglasses.webp';
export function Portrait({
  title = "Veyra",
  image = muse,
  alt = 'Model in sculpted tortoiseshell sunglasses',
  line = 'Objects of vision.',
  action = 'Shop the edit　↗',
  href = '#shop',
  note = 'Collection Nº 01\\nMilano / Optical',
}: PortraitProps) {
  return (
    <section className="vy v-portrait">
      <img src={image} alt={alt} />
      <h1>{title}</h1>
      <div>
        <i>{line}</i>
        <a className="v-pill" href={href}>{action}</a>
      </div>
      <aside style={{ whiteSpace: 'pre-line' }}>{note}</aside>
    </section>
  );
}
`;export{e as default};