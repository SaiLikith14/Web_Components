// Preview for the React collection. "/" lists the components, "/?c=hero-sections/liquid-chrome" shows one on its own.
import { asksForCalm, full } from './motion';
import { lazy, StrictMode, Suspense, useState, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import './preview.css';

interface Meta { title: string; summary: string; files: string[]; install: string }

const demos = import.meta.glob<{ default: ComponentType }>('../components/*/*/demo.tsx');
const metas = import.meta.glob<Meta>('../components/*/*/meta.json', { eager: true, import: 'default' });
const sources = import.meta.glob<string>(['../components/*/*/*.{tsx,css}', '!**/demo.tsx'], { query: '?raw', import: 'default' });

const folder = (id: string) => `../components/${id}/`;

function CopyFile({ id, file }: { id: string; file: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    const load = sources[folder(id) + file];
    if (!load) return;
    await navigator.clipboard.writeText(await load());
    setDone(true); setTimeout(() => setDone(false), 1600);
  };
  return <button type="button" onClick={copy}>{done ? 'Copied' : `Copy ${file}`}</button>;
}

function List() {
  return (
    <main className="pv">
      <h1>React components</h1>
      <p>Copy the two files of a component into one folder of your project, then import it.</p>
      {asksForCalm && <p>This computer asks web pages to keep still. {full ? 'The preview plays all motion anyway.' : 'The preview does the same.'} <a href={full ? '?motion=system' : '?motion=full'}>{full ? 'Keep still' : 'Play all motion'}</a></p>}
      <ul>
        {Object.entries(metas).map(([path, m]) => {
          const id = path.replace('../components/', '').replace('/meta.json', '');
          return (
            <li key={id}>
              <h2><a href={`?c=${id}`}>{m.title}</a></h2>
              <p>{m.summary}</p>
              <p><code>{m.install || 'Needs only React'}</code></p>
              <div>{m.files.map((f) => <CopyFile key={f} id={id} file={f} />)}</div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

const id = new URLSearchParams(location.search).get('c');
const load = id ? demos[`${folder(id)}demo.tsx`] : undefined;
const Demo = load && lazy(load);
document.title = (id && metas[`${folder(id)}meta.json`]?.title) || 'React components';

createRoot(document.getElementById('root')!).render(<StrictMode>{Demo ? <Suspense><Demo /></Suspense> : <List />}</StrictMode>);
