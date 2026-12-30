import { RGBDisplacement } from './RGBDisplacement';

export default function Demo() {
  return (
    <main>
      <style>{'body{margin:0;background:#101017}main{min-height:100svh;display:grid;align-items:center}canvas{max-width:calc(200svh);margin:auto}'}</style>
      <RGBDisplacement poster />
    </main>
  );
}
