var e=`@import url('https://fonts.googleapis.com/css2?family=Figtree:wght@600;800&family=Rammetto+One&display=swap');

.ml { --side: clamp(20px, 2.8vw, 56px); --ink: #241005; position: relative; background: var(--ml-ground); color: var(--ink); font: 600 1.25rem/1.35 'Figtree', 'Helvetica Neue', Arial, sans-serif; }
.ml *, .ml *::before { box-sizing: border-box; }
.ml :is(h2, h3, p) { margin: 0; }
.ml-stage { position: relative; display: grid; grid-template-columns: minmax(0, 32vw) 1fr; align-content: center; gap: clamp(24px, 4svh, 44px); min-height: max(100svh, 620px); padding: clamp(28px, 6svh, 64px) var(--side); overflow: hidden; }
.ml-stage > :not(.ml-canvas, .ml-cup) { grid-column: 1; }
.ml h2 { position: relative; align-self: start; font: 400 clamp(2.5rem, 6.3vw, 7.5rem) / 0.98 'Rammetto One', 'Arial Black', sans-serif; letter-spacing: -0.035em; text-wrap: balance; }
.ml-cup { position: absolute; right: -25vw; top: 50%; width: 118vw; mask-image: radial-gradient(closest-side at 49% 51%, #000 62%, transparent); max-width: none; translate: 0 -46%; pointer-events: none; }
.ml-canvas, .ml-canvas canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.ml-facts { position: relative; display: grid; gap: 18px; }
.ml h3 { font-weight: 800; font-size: 1.375rem; }
.ml a { position: relative; justify-self: start; display: inline-flex; align-items: center; min-height: 56px; padding: 0 28px; background: var(--ink); color: #fff; font-weight: 800; text-decoration: none; transition: background 160ms; }
.ml a:hover { background: #a8380b; }
.ml a:focus-visible { outline: 3px solid var(--ink); outline-offset: 4px; }

/* Moving: the words are in the cup, the texts take turns */
.ml[data-live] { height: calc(max(100svh, 620px) * (1 + var(--ml-room))); }
.ml[data-live] .ml-stage { position: sticky; top: 0; height: 100svh; grid-template-rows: 1fr auto auto; align-content: stretch; }
.ml[data-live] .ml-cup { width: 1px; height: 1px; opacity: 0; }
.ml[data-live] h3 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.ml[data-live] .ml-fact { grid-area: 1 / 1; align-self: end; max-width: 17em; font-size: clamp(1.25rem, 1.85vw, 2.125rem); line-height: 1.28; opacity: 0; translate: 0 34px; transition: opacity 260ms, translate 420ms cubic-bezier(0.4, 0, 1, 1); }
.ml[data-live] .ml-fact[data-on='past'] { translate: 0 -34px; }
.ml[data-live] .ml-fact[data-on='yes'] { opacity: 1; translate: none; transition: opacity 500ms 260ms, translate 800ms 260ms cubic-bezier(0.2, 0.9, 0.2, 1); }
.ml[data-live] h2 { opacity: 0; translate: -40px 0; }
.ml[data-begun] h2 { opacity: 1; translate: none; transition: opacity 700ms 200ms, translate 1100ms 200ms cubic-bezier(0.2, 0.9, 0.2, 1); }

@media (max-aspect-ratio: 1/1) {
  .ml-stage { grid-template-columns: 1fr; align-content: start; }
  .ml h2 { font-size: clamp(2.25rem, 11vw, 5rem); }
  .ml-cup { position: relative; right: auto; top: auto; translate: none; width: 200%; margin: -36% -50%; }
  .ml[data-live] .ml-cup { position: absolute; margin: 0; }
  .ml[data-live] .ml-fact { min-height: 4.1em; align-self: start; }
  .ml[data-live] .ml-stage { gap: 14px; padding-block: 24px; }
}
`;export{e as default};