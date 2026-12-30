import { PixelDissolve } from './PixelDissolve';

export default function Demo() {
  return (
    <main>
      <style>{'body{margin:0;background:#20172a}main{min-height:100svh;display:grid;align-items:center}canvas{max-width:calc(200svh);margin:auto}'}</style>
      <PixelDissolve poster />
    </main>
  );
}
