var e=`/* Thread Clock. Everything is scoped under .tc.
   Prefer your own typefaces? Delete the import and set --tc-display and --tc-text on .tc or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Afacad:wght@500;700&family=Hepta+Slab:wght@800&display=swap');

.tc { --_pad: max(22px, 5vw); position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 4vw; min-height: max(100svh, 660px); padding: 32px var(--_pad); background: #16307f; color: #fff; font: 500 1.5rem/1.35 var(--tc-text, 'Afacad', 'Gill Sans', Calibri, sans-serif); overflow: clip; isolation: isolate; }
.tc, .tc * { box-sizing: border-box; }
.tc :where(h2, p) { margin: 0; }
.tc-board { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; }
.tc-view { position: absolute; inset: 0; z-index: -1; pointer-events: none; }
.tc-view canvas { display: block; width: 100%; height: 100%; }
.tc-dial { width: min(48vw, 100svh - 72px); min-width: 300px; aspect-ratio: 1; }
.tc:not([data-live]) .tc-dial { border: 3px dotted #ffc21f; border-radius: 50%; }
.tc time { display: block; margin-left: -0.04em; font: 800 clamp(4.5rem, 11.4vw, 13rem)/0.95 var(--tc-display, 'Hepta Slab', Rockwell, serif); letter-spacing: -0.075em; white-space: nowrap; }
.tc h2 { margin-top: 0.35em; font: 700 clamp(1.75rem, 2.7vw, 3rem)/1.1 var(--tc-text, 'Afacad', 'Gill Sans', Calibri, sans-serif); text-wrap: balance; }
.tc p { max-width: 24em; margin-top: 0.7em; text-wrap: pretty; }
.tc-later { display: grid; grid-template-columns: 1fr auto; align-items: center; max-width: 430px; min-height: 84px; margin-top: 22px; }
.tc label { font-weight: 700; }
.tc-later button { min-height: 40px; padding: 0; border: 0; background: none; color: inherit; font: inherit; text-decoration: underline; text-underline-offset: 0.2em; cursor: pointer; }
.tc input { grid-column: 1 / -1; width: 100%; height: 44px; margin: 0; appearance: none; background: none; cursor: grab; }
.tc input::-webkit-slider-runnable-track { height: 4px; border-radius: 2px; background: #fff; }
.tc input::-moz-range-track { height: 4px; border-radius: 2px; background: #fff; }
.tc input::-webkit-slider-thumb { width: 28px; height: 28px; margin-top: -12px; appearance: none; border: 0; border-radius: 50%; background: radial-gradient(circle at 34% 28%, #fff1c4, #c58f3c 42%, #6d4312); box-shadow: 1px 4px 6px #050d3080; }
.tc input::-moz-range-thumb { width: 28px; height: 28px; border: 0; border-radius: 50%; background: radial-gradient(circle at 34% 28%, #fff1c4, #c58f3c 42%, #6d4312); box-shadow: 1px 4px 6px #050d3080; }
.tc a { display: inline-flex; align-items: center; min-height: 58px; margin-top: 20px; padding: 0 28px; border-radius: 6px; background: #ffc21f; color: #0d1a4a; font-weight: 700; text-decoration: none; transition: background-color 160ms; }
.tc :is(a, button, input):focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
@media (hover: hover) { .tc a:hover { background: #fff; } }

@media (max-width: 899px) {
  .tc { grid-template-columns: minmax(0, 1fr); gap: 26px; padding-block: 28px 36px; font-size: 1.3125rem; }
  .tc-dial { grid-row: 1; justify-self: center; width: min(100%, 560px); min-width: 0; }
  .tc time { font-size: clamp(4.5rem, 24vw, 11rem); }
}
`;export{e as default};