import { ContactSheet } from './ContactSheet';

export default function Demo() {
  return (
    <main>
      <style>{'body{margin:0;background:#111111}main{min-height:100svh;display:grid;place-items:center;padding:clamp(16px,4vw,56px);box-sizing:border-box}.fx{max-width:calc((100svh - 2 * clamp(16px,4vw,56px)) * 1.6)}'}</style>
      <ContactSheet className="fx" />
    </main>
  );
}
