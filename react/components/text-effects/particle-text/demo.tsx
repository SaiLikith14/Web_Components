import { ParticleText } from './ParticleText';

export default function Demo() {
  return (
    <main>
      <style>{'body{margin:0;background:#101210}main{min-height:100svh;display:grid;align-items:center}canvas{max-width:calc(200svh);margin:auto}'}</style>
      <ParticleText poster />
    </main>
  );
}
