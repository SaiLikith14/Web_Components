import { LastLight } from './LastLight';

export default function Demo() {
  return <><style>{'body{margin:0;background:#e9e2d3}.before{display:grid;place-items:center;height:46svh;color:#0a1a24;font:500 clamp(1.5rem,3vw,2.75rem)/1.1 "Albert Sans",sans-serif;letter-spacing:-.03em}'}</style><div className="before">The last ferry leaves at 22:40.</div><LastLight /></>;
}
