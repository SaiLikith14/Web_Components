var e=`'use client';

import { useEffect, useRef, useState } from 'react';
import './CourseLibrary.css';

export interface Course {
  title: string;
  teacher: string;
  topic: string;
  tool: string;
  lessons: number;
  text: string;
  /** Address of the photo, 3 by 2 */
  photo: string;
}
export interface CourseLibraryProps {
  /** The heading. */
  title?: string;
  /** Your courses. Every title may appear only once. */
  courses?: Course[];
  /** How many cards show before "Load all". */
  first?: number;
  /** Name under which the saved list is kept on the device. */
  storageKey?: string;
  /** Called with all saved titles after each change. */
  onSave?: (titles: string[]) => void;
}

const photo = (n: number) => \`https://sailikith14.github.io/Web_Components/react/photos/course-\${n}.webp\`;
const samples: Course[] = [
  { title: 'Art direction in motion', teacher: 'Ari Bell', topic: 'Motion', tool: 'After Effects', lessons: 6, text: 'Direct a short title sequence with tempo, cuts and bold framing.', photo: photo(1) },
  { title: 'A system for brand identity', teacher: 'Ren Ito', topic: 'Design', tool: 'Figma', lessons: 7, text: 'Build an identity kit around a shape, a grid and a voice.', photo: photo(2) },
  { title: 'Type at every scale', teacher: 'Noa Vega', topic: 'Design', tool: 'Figma', lessons: 8, text: 'Set a flexible type system for a poster and a phone.', photo: photo(3) },
  { title: 'Spaces for screens', teacher: 'Max Ellis', topic: '3D', tool: 'Blender', lessons: 9, text: 'Compose an architectural scene with soft natural light.', photo: photo(4) },
  { title: 'Liquid surfaces', teacher: 'Ari Bell', topic: '3D', tool: 'Blender', lessons: 10, text: 'Light a metallic surface and animate its reflections.', photo: photo(5) },
  { title: 'Creative coding with lines', teacher: 'Noa Vega', topic: 'Code', tool: 'Canvas', lessons: 11, text: 'Turn a family of lines into a generative print.', photo: photo(6) },
  { title: 'Objects in the browser', teacher: 'Max Ellis', topic: 'Code', tool: 'Three.js', lessons: 12, text: 'Stage an interactive product study for the web.', photo: photo(7) },
  { title: 'Loops with light', teacher: 'Ren Ito', topic: 'Motion', tool: 'After Effects', lessons: 13, text: 'Design a seamless loop with translucent materials.', photo: photo(8) },
];

const read = (key: string): string[] => {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : [];
  } catch { return []; }
};

function Card({ course, saved, toggle }: { course: Course; saved: boolean; toggle: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { title, teacher, topic, tool, lessons, text } = course;
  const art = <div aria-hidden="true" className="fm-art" style={{ backgroundImage: \`url("\${course.photo}")\` }} />;
  return (
    <article className="fm-card">
      <button type="button" className="fm-launch" onClick={() => dialog.current?.showModal()}>
        {art}
        <strong>{title}</strong>
        <span>{teacher}　·　{tool}</span>
      </button>
      <aside>
        <small>{topic} / {lessons} lessons</small>
        <button type="button" className="fm-save" onClick={toggle} aria-pressed={saved} aria-label={\`Save \${title}\`}>{saved ? 'Saved ✓' : '+ Save'}</button>
      </aside>
      <dialog ref={dialog} aria-label={title} onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}>
        <button type="button" className="fm-close" onClick={() => dialog.current?.close()}>Close ×</button>
        {art}
        <h3>{title}</h3>
        {teacher} / {tool}
        <p>{text}</p>
        <button type="button" className="fm-save" onClick={toggle} aria-pressed={saved}>{saved ? 'Remove from list' : '+ Save course'}</button>
      </dialog>
    </article>
  );
}

export function CourseLibrary({ title = 'Course directory', courses = samples, first = 4, storageKey = 'course-library', onSave }: CourseLibraryProps) {
  const [query, search] = useState('');
  const [topic, setTopic] = useState('All topics');
  const [tool, setTool] = useState('All tools');
  const [all, setAll] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => setSaved(read(storageKey)), [storageKey]);
  const toggle = (name: string) => {
    const next = saved.includes(name) ? saved.filter((x) => x !== name) : [...saved, name];
    setSaved(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* storage is off, the list lasts until the page closes */ }
    onSave?.(next);
  };
  const words = query.trim().toLowerCase();
  const found = courses.filter((c) => (topic === 'All topics' || c.topic === topic) && (tool === 'All tools' || c.tool === tool) && \`\${c.title} \${c.teacher} \${c.topic} \${c.tool}\`.toLowerCase().includes(words));
  return (
    <section className="fm f-library">
      <h2>{title}</h2>
      <div className="f-filter">
        <input type="search" placeholder="Search by course or teacher" aria-label="Search courses" value={query} onChange={(e) => search(e.target.value)} />
        <select aria-label="Topic" value={topic} onChange={(e) => setTopic(e.target.value)}>{['All topics', ...new Set(courses.map((c) => c.topic))].map((x) => <option key={x}>{x}</option>)}</select>
        <select aria-label="Tool" value={tool} onChange={(e) => setTool(e.target.value)}>{['All tools', ...new Set(courses.map((c) => c.tool))].map((x) => <option key={x}>{x}</option>)}</select>
        <button type="button" onClick={() => { search(''); setTopic('All topics'); setTool('All tools'); setAll(false); }}>Reset</button>
      </div>
      <p aria-live="polite">{found.length ? \`\${found.length} \${found.length === 1 ? 'course' : 'courses'}\` : 'No matching courses. Try another subject or reset the filters.'}</p>
      <div className="fm-grid">{found.slice(0, all ? undefined : first).map((c) => <Card key={c.title} course={c} saved={saved.includes(c.title)} toggle={() => toggle(c.title)} />)}</div>
      {!all && found.length > first && <button type="button" className="f-more" onClick={() => setAll(true)}>Load all {found.length} courses ↓</button>}
    </section>
  );
}
`;export{e as default};