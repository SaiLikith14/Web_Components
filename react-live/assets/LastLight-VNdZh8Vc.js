var e=`@import url('https://fonts.googleapis.com/css2?family=Albert+Sans:wght@500;700&family=League+Gothic&display=swap');

/* The photo is placed so that its horizon falls at --at of the height, and the tower stands left of the name. */
.ll { --side: clamp(20px, 2.8vw, 56px); --h: max(100svh, 640px); --at: 0.35; --w: max(100cqw, calc(var(--h) * 1.58)); --x: min(0px, max(100cqw - var(--w), 33cqw - var(--ll-lamp) * var(--w))); --from: calc(var(--x) + var(--ll-edge) * var(--w) + 1.4cqw); position: relative; min-height: var(--h); overflow: hidden; container-type: inline-size; background: #021019; color: #fff; font: 500 1.125rem/1.4 'Albert Sans', 'Helvetica Neue', Arial, sans-serif; }
.ll *, .ll *::before { box-sizing: border-box; }
.ll :is(h2, h3, p, ul) { margin: 0; padding: 0; list-style: none; }
.ll-scene { position: absolute; left: var(--x); top: calc(var(--at) * var(--h) - var(--ll-horizon) * var(--w) / 1.5); width: var(--w); height: calc(var(--w) / 1.5); }
.ll-scene::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(2 16 25 / 0.35), rgb(2 16 25 / 0.1) 35%, rgb(2 16 25 / 0.94) 82%); }
.ll-scene img { display: block; width: 100%; height: 100%; object-fit: cover; }
.ll-canvas, .ll-canvas canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.ll-name { position: absolute; left: var(--from); bottom: calc(100% - var(--at) * var(--h)); height: 0.725em; font: 400 min(calc((100cqw - var(--from) - var(--side)) / (var(--ll-letters) * 0.352)), calc(var(--h) * 0.4)) / 0.725 'League Gothic', 'Arial Narrow', sans-serif; white-space: nowrap; color: #fff3da; }
.ll[data-live] .ll-name { opacity: 0; }

.ll-ground { position: relative; display: grid; grid-template-columns: 1fr auto; align-items: end; gap: clamp(20px, 4svh, 44px) 6cqw; min-height: var(--h); padding: calc(var(--h) * 0.62) var(--side) clamp(12px, 2svh, 22px); align-content: end; }
.ll h2 { max-width: 11em; font-weight: 500; font-size: clamp(2rem, 3.9cqw, 4.5rem); line-height: 1.02; letter-spacing: -0.035em; text-wrap: balance; }
.ll a { color: inherit; text-decoration: none; }
.ll-call > a { display: inline-flex; align-items: center; min-height: 56px; margin-top: 24px; padding: 0 28px; background: #ffc56b; color: #0a1a24; font-weight: 700; transition: background 160ms; }
.ll-call > a:hover { background: #fff; }
.ll-links { display: flex; flex-wrap: wrap; gap: 24px clamp(32px, 5cqw, 96px); }
.ll h3 { margin-bottom: 4px; font-weight: 700; font-size: 1.125rem; color: #ffc56b; }
.ll li a { overflow-wrap: anywhere; display: flex; align-items: center; min-height: 44px; background: linear-gradient(currentcolor, currentcolor) 0 calc(50% + 0.72em) / 0 1px no-repeat; transition: background-size 260ms cubic-bezier(0.2, 0.9, 0.2, 1); }
.ll li a:hover { background-size: 100% 1px; }
.ll-base { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 24px; font-size: 1rem; }
.ll button { display: none; min-height: 44px; padding: 0; border: 0; background: none; color: inherit; font: inherit; font-weight: 700; text-decoration: underline; text-underline-offset: 5px; cursor: pointer; }
.ll[data-live] button { display: block; }
.ll button:hover { color: #ffc56b; }
.ll :is(a, button):focus-visible { outline: 3px solid #fff; outline-offset: 4px; }

/* Text comes up once the lamp is on */
.ll[data-live] .ll-ground > * { opacity: 0; translate: 0 26px; }
.ll[data-begun] .ll-ground > * { opacity: 1; translate: none; transition: opacity 900ms 500ms, translate 1200ms 500ms cubic-bezier(0.2, 0.9, 0.2, 1); }
.ll[data-begun] .ll-ground > :nth-child(2) { transition-delay: 650ms; }

@media (max-aspect-ratio: 1/1) {
  .ll { --h: max(112svh, 860px); --at: 0.3; --w: max(100cqw, calc(var(--h) * 1.2)); --x: max(100cqw - var(--w), 12cqw - var(--ll-lamp) * var(--w)); }
  .ll-ground { grid-template-columns: 1fr; padding-top: calc(var(--h) * 0.52); }
  .ll-links { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); }
}
`;export{e as default};