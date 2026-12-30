var e=`'use client';

import './PortraitNotes.css';

export interface PortraitNotesProps {
  /** The quotes: text, name and portrait. */
  notes?: [quote: string, person: string, photo: string][];
}

const man = 'https://sailikith14.github.io/Web_Components/react/photos/glasses.webp';
const muse = 'https://sailikith14.github.io/Web_Components/react/photos/sunglasses.webp';
export function PortraitNotes({
  notes = [
    ["I reach for them before I reach for my keys.", "Leo, photographer", man],
    ["The one thing I pack for every trip.", "Ana, stylist", muse],
  ],
}: PortraitNotesProps) {
  return (
    <section className="vy v-notes">
      {notes.map(([quote, author, image]) => (
        <article key={author}>
          <img src={image} alt={author} />
          <div>
            <blockquote>“{quote}”</blockquote>
            {author}
          </div>
        </article>
      ))}
    </section>
  );
}
`;export{e as default};