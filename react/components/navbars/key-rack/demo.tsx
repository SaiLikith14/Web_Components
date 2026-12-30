import { KeyRack } from './KeyRack';

const wall = 'https://images.unsplash.com/photo-1533628635777-112b2239b1c7?w=2200&q=80&auto=format';

/* A page of a small hotel, only to show the menu in place. */
export default function Demo() {
  return (
    <>
      <style>{`
        body { margin: 0; background: #ffd35c; }
        .demo { min-height: 260svh; background: #ffd35c url("${wall}") center top / 1700px; background-blend-mode: multiply; color: #26140a; font: 900 1.25rem/1.4 'Coustard', Georgia, serif; }
        .demo h1 { max-width: 9em; margin: 0; padding: max(300px, 44svh) max(20px, 3vw) 0; font-size: clamp(3rem, 8.2vw, 9.5rem); line-height: 1.02; letter-spacing: -0.02em; text-wrap: balance; }
        .demo p { max-width: 24em; margin: 0; padding: 32px max(20px, 3vw) 45svh; }
        @media (max-width: 959px) { .demo h1 { padding-top: 24svh; } }
      `}</style>
      <KeyRack />
      <main className="demo"><h1>Five rooms, one very old door</h1><p>Take a key and look around. The keys go up while you read, and come back when you touch the rack.</p></main>
    </>
  );
}
