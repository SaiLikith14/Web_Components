import { GravityText } from './GravityText';

export default function Demo() {
  return (
    <main>
      <style>{'body{margin:0;background:#bd3d1d}main{min-height:100svh;display:grid;align-items:center}canvas{max-width:calc(200svh);margin:auto}'}</style>
      <GravityText poster />
    </main>
  );
}
