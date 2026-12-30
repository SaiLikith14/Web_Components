var e=`/* Flap Board. Everything is scoped under .fb.
   Prefer your own typefaces? Delete the import and set --fb-display and --fb-text on .fb or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600&family=Overpass:wght@700&display=swap');

.fb { position: relative; background: var(--_flap); color: var(--_letters); font: 700 1.1875rem/1.2 var(--fb-text, 'Overpass', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.fb, .fb * { box-sizing: border-box; }
.fb :where(h2, ul, p) { margin: 0; padding: 0; }
.fb ul { list-style: none; }
.fb-stage { position: relative; padding: clamp(24px, 6svh, 64px) max(20px, 3.4vw); }
.fb h2, .fb button { font: 600 clamp(2.5rem, 6vw, 5.5rem)/1.1 var(--fb-display, 'Barlow Condensed', 'Arial Narrow', Arial, sans-serif); text-transform: uppercase; }
.fb button { display: flex; flex-wrap: wrap; gap: 0 0.5em; width: 100%; padding: 0; border: 0; background: none; color: inherit; text-align: left; cursor: pointer; }
.fb-now { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.fb a { display: inline-flex; align-items: center; min-height: 58px; margin-top: 24px; padding: 3px 28px 0; border-radius: 6px; background: var(--_chosen); color: #1b1c1f; text-decoration: none; transition: background-color 180ms; }
.fb a:focus-visible, .fb button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
@media (hover: hover) { .fb a:hover { background: #fff; } }
.fb-view { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); gap: 12px; margin-bottom: 32px; }
.fb-view img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; }

/* The board */
.fb[data-live] .fb-stage { height: max(100svh, 600px); padding: 0; overflow: clip; }
.fb[data-live=''] .fb-stage { position: sticky; top: 0; }
.fb[data-live] .fb-view { display: block; position: absolute; inset: 0; margin: 0; }
.fb-view canvas { display: block; width: 100%; height: 100%; }
.fb[data-live] .fb-view img { position: absolute; width: 1px; height: 1px; opacity: 0; }
.fb[data-live] h2 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.fb[data-live] ul { position: absolute; left: var(--_left); top: var(--_top); width: var(--_wide); }
.fb[data-live] button { height: var(--_row); color: transparent; font-size: 1px; user-select: none; }
.fb[data-live] a { position: absolute; left: var(--_left); top: calc(var(--_foot) + var(--_row) * 0.9); translate: 0 -50%; margin: 0; }
@media (max-aspect-ratio: 21/20) { .fb[data-live] a { top: calc(var(--_foot) + var(--_row) * 1.05); min-height: 52px; } }
`;export{e as default};