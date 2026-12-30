import { FourFridays } from './FourFridays';

export default function Demo() { return <><style>{'body{margin:0;background:#34122d}'}</style><FourFridays onSubscribe={() => new Promise((done) => setTimeout(done, 500))} /></>; }
