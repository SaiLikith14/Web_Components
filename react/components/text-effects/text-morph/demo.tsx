import { TextMorph } from './TextMorph';

export default function Demo() {
  return (
    <main>
      <style>{'body{margin:0;background:#161821}main{min-height:100svh;display:grid;align-items:center}canvas{max-width:calc(200svh);margin:auto}'}</style>
      <TextMorph poster />
    </main>
  );
}
