var e=`@import url('https://fonts.googleapis.com/css2?family=Darker+Grotesque:wght@600;800;900&display=swap');

.fs { --tall: min(68svh, 800px); --wide: calc(var(--tall) * 0.6); position: relative; font: 600 1.375rem/1.15 'Darker Grotesque', 'Helvetica Neue', Arial, sans-serif; }
.fs *, .fs *::before, .fs *::after { box-sizing: border-box; }
.fs :is(h2, ul) { margin: 0; padding: 0; list-style: none; }
.fs-stage { position: relative; min-height: 100svh; padding: clamp(28px, 5svh, 56px) 0; overflow: hidden; background: var(--wall); }
.fs .fs-title { padding: 0 clamp(20px, 2.8vw, 56px); font-weight: 900; font-size: clamp(3.5rem, 12vw, 11rem); line-height: 0.8; letter-spacing: -0.055em; color: #fff; }
.fs .fs-room { display: flex; gap: 14px; margin-top: 40px; padding: 0 clamp(20px, 2.8vw, 56px) 12px; overflow-x: auto; scroll-snap-type: x proximity; }
.fs-leaf { position: relative; flex: none; width: var(--wide); height: var(--tall); scroll-snap-align: center; }
.fs-leaf a { position: relative; display: block; height: 100%; overflow: hidden; text-decoration: none; background: #222; }
.fs-leaf img { display: block; width: 100%; height: 100%; object-fit: cover; user-select: none; }
.fs-light, .fs-mirror { display: none; }
.fs-top, .fs-more { position: absolute; left: 22px; right: 22px; }
.fs-top { top: 16px; display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.fs-top strong { font-weight: 900; font-size: clamp(2.5rem, calc(var(--tall) * 0.085), 4rem); line-height: 0.85; letter-spacing: -0.045em; }
.fs-top b { font-weight: 800; font-size: 1.625rem; }
.fs-more { top: calc(28px + max(2.5rem, var(--tall) * 0.085)); display: grid; justify-items: start; gap: 12px; }
.fs-more > span { max-width: 13em; text-wrap: balance; }
.fs-more em { font-style: normal; font-weight: 800; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
.fs-leaf a:hover em { text-decoration-thickness: 4px; }
.fs-leaf a:focus-visible { outline: 4px solid #fff; outline-offset: -10px; box-shadow: inset 0 0 0 6px #000; }

/* Moving: a real screen in a room */
.fs[data-live] { height: calc(100svh * (1 + var(--fs-room))); }
.fs[data-live] .fs-stage { position: sticky; top: 0; height: 100svh; min-height: 540px; padding: 0; background: linear-gradient(rgb(255 255 255 / 0.14), transparent 40%, rgb(0 0 0 / 0.10) 82%, rgb(0 0 0 / 0.34) 82%, rgb(0 0 0 / 0.14)), radial-gradient(90% 70% at 70% 20%, rgb(255 255 255 / 0.22), transparent), var(--wall); cursor: grab; touch-action: pan-y; }
.fs[data-drag] .fs-stage { cursor: grabbing; }
.fs[data-live] .fs-title { position: absolute; inset: 2.5svh 0 auto; padding: 0; text-align: center; white-space: nowrap; font-size: min(calc(196vw / var(--fs-letters)), 31svh); line-height: 0.74; color: rgb(255 255 255 / 0.92); will-change: transform; }
.fs[data-live] .fs-view { position: absolute; inset: 0; perspective: 1500px; perspective-origin: 50% 40%; }
.fs[data-live] .fs-room { position: absolute; left: 50%; bottom: 6.5svh; display: block; width: 0; height: var(--tall); margin: 0; padding: 0; overflow: visible; transform-style: preserve-3d; transform-origin: 0 100%; will-change: transform; }
.fs[data-live] .fs-leaf { position: absolute; left: 0; top: 0; transform-origin: 0 50%; transform-style: preserve-3d; will-change: transform; }
.fs[data-live] .fs-leaf a { overflow: visible; border: solid #14100c; border-width: 7px 5px 12px; cursor: inherit; }
.fs[data-live] .fs-leaf[data-on] a { cursor: pointer; }
.fs[data-live] .fs-leaf a::before, .fs[data-live] .fs-leaf a::after { content: ''; position: absolute; top: -7px; bottom: -12px; width: 12px; background: #2c241c; transform: rotateY(90deg); }
.fs[data-live] .fs-leaf a::before { left: -5px; transform-origin: 0 50%; }
.fs[data-live] .fs-leaf a::after { right: -5px; transform-origin: 100% 50%; transform: rotateY(-90deg); }
.fs[data-live] .fs-light { display: block; position: absolute; inset: -7px -5px -12px; background: linear-gradient(90deg, rgb(0 0 0 / calc(var(--fold, 0) * 0.42)), transparent 22%, transparent 78%, rgb(0 0 0 / calc(var(--fold, 0) * 0.42))), linear-gradient(100deg, transparent calc(var(--gleam, 50%) - 20%), rgb(255 255 255 / 0.17) var(--gleam, 50%), transparent calc(var(--gleam, 50%) + 20%)), rgb(8 4 12 / var(--shade, 0)); pointer-events: none; }
.fs[data-live] .fs-mirror { display: block; position: absolute; left: 0; top: calc(100% + 1px); width: 100%; height: 38%; overflow: hidden; opacity: 0.4; mask-image: linear-gradient(#000, transparent 72%); filter: blur(2.5px) brightness(calc(1 - var(--shade, 0) * 0.8)); pointer-events: none; }
.fs[data-live] .fs-mirror img { height: var(--tall); transform: scaleY(-1); }
.fs[data-live] .fs-more { opacity: var(--near, 0); translate: 0 calc((1 - var(--near, 0)) * -14px); }

@media (max-aspect-ratio: 1/1) {
  .fs { --wide: min(76vw, 40svh); --tall: calc(var(--wide) / 0.6); }
  .fs[data-live] .fs-room { bottom: 13svh; }
  .fs[data-live] .fs-title { inset: 6svh 0 auto; font-size: calc(196vw / var(--fs-letters)); }
}
`;export{e as default};