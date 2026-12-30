import { FontPressure } from './FontPressure';

export default function Demo() {
  return (
    <main>
      <style>{'body{margin:0;background:#f7dbf1}main{min-height:100svh;display:grid;align-items:center}canvas{max-width:calc(200svh);margin:auto}'}</style>
      <FontPressure poster />
    </main>
  );
}
