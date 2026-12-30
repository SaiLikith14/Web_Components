var e=`'use client';

import { useState } from 'react';
import './StudioPass.css';

export interface StudioPassProps {
  /** Small text at the top. */
  label?: string;
  /** The headline. A line break in it is kept. */
  title?: string;
  /** Price for a month. */
  monthly?: number;
  /** Price for a year. */
  yearly?: number;
  /** Sign in front of the price. */
  currency?: string;
  /** Text of the button. */
  action?: string;
  /** Where the button goes. */
  href?: string;
}

export function StudioPass({
  label = 'Forma / Studio pass',
  title = 'Every class.\\nOne pass.',
  monthly = 18,
  yearly = 144,
  currency = '$',
  action = 'Browse classes ↘',
  href = '#classes',
}: StudioPassProps) {
  const [annual, set] = useState(true);
  return (
    <section className="fm f-pass">
      <div>
        <span>{label}</span>
        <h2 style={{ whiteSpace: 'pre-line' }}>{title}</h2>
        <div>
          <button aria-pressed={!annual} onClick={() => set(false)}>
            Monthly
          </button>
          <button aria-pressed={annual} onClick={() => set(true)}>
            Annual
          </button>
        </div>
        <p aria-live="polite">
          {annual ? currency + yearly + " per year" : currency + monthly + " per month"}
        </p>
        <a href={href}>{action}</a>
      </div>
      <b aria-hidden="true">✳</b>
    </section>
  );
}
`;export{e as default};