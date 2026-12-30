import { MagneticLetters } from './MagneticLetters';

export default function Demo() {
  return (
    <main>
      <style>{'body{margin:0;background:#ffad7c}main{min-height:100svh;display:grid;align-items:center}canvas{max-width:calc(200svh);margin:auto}'}</style>
      <MagneticLetters poster />
    </main>
  );
}
