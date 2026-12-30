var e=`'use client';

import { useState } from 'react';
import './VisitCard.css';

export interface VisitCardProps {
  /** Small text at the top of the card. */
  kicker?: string;
  /** The heading. */
  title?: string;
  /** Label of the menu. */
  label?: string;
  /** The choices. The first one is chosen at the start. */
  options?: string[];
  /** Text of the button. */
  action?: string;
  /** Your e-mail address. */
  email?: string;
  /** Makes the subject of the e-mail. */
  subject?: (option: string) => string;
  /** Makes the text of the e-mail. */
  body?: (option: string) => string;
  /** Address of the photo. */
  image?: string;
  /** Describes the photo. */
  alt?: string;
}

const jettyPhoto = 'https://sailikith14.github.io/Web_Components/react/photos/jetty.webp';
export function VisitCard({
  kicker = 'Private viewings',
  title = 'Meet us at the lake.',
  label = 'Choose a cabin',
  options = ['Lake', 'Solo', 'Grove'],
  action = 'Draft an enquiry　↗',
  email = 'studio@example.com',
  subject = (option) => \`\${option} cabin viewing\`,
  body = (option) => \`Hello, I would like to arrange a visit to the \${option} cabin. What dates are available?\`,
  image = jettyPhoto,
  alt = 'Wooden jetty at dawn',
}: VisitCardProps) {
  const [model, set] = useState(options[0] ?? '');
  return (
    <section className="hv hv-visit">
      <img src={image} alt={alt} />
      <div>
        <small>{kicker}</small>
        <h2>{title}</h2>
        <label>
          {label}
          <select value={model} onChange={(e) => set(e.target.value)}>
            {options.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <a
          href={\`mailto:\${email}?subject=\${encodeURIComponent(subject(model))}&body=\${encodeURIComponent(body(model))}\`}
        >{action}</a>
      </div>
    </section>
  );
}
`;export{e as default};