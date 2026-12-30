var e=`@import url('https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;900&family=UnifrakturCook:wght@700&display=swap');

.hp { --ink: #14120f; --edge: clamp(20px, 3.4vw, 60px); position: relative; background: var(--hp-paper); color: var(--ink); font: 400 clamp(1.1875rem, 1.75vw, 2rem)/1.36 'Frank Ruhl Libre', Georgia, serif; }
.hp * { box-sizing: border-box; }
.hp :is(h2, h3, p) { margin: 0; }
.hp-stage { position: relative; }
.hp h2 { font: 700 clamp(3.6rem, 13vw, 15rem)/0.86 'UnifrakturCook', 'Old English Text MT', Georgia, serif; }
.hp h3 { font-weight: 900; font-size: clamp(2.3rem, 5.4vw, 6rem); line-height: 0.94; letter-spacing: -0.02em; text-wrap: balance; }
.hp hr { width: 100%; height: 10px; margin: 0; border: 0; border-top: 5px solid; border-bottom: 1.5px solid; }
.hp-page { padding: 44px var(--edge); }
.hp-page p { max-width: 27em; text-wrap: pretty; }
.hp small { font-size: 1.0625rem; font-weight: 500; }
.hp header { display: grid; grid-template-columns: minmax(0, 1fr); gap: 22px; }
.hp article { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: clamp(20px, 3vw, 52px); }
.hp article img { display: block; width: 100%; height: 100%; min-height: 340px; object-fit: cover; }
.hp article div { display: flex; flex-direction: column; gap: clamp(12px, 1.6vw, 24px); }
.hp h3 a { color: inherit; text-decoration: underline transparent; text-decoration-thickness: 0.06em; text-underline-offset: 0.1em; }
.hp h3 a::after { content: ''; position: absolute; inset: 0; }
.hp h3 a:hover { text-decoration-color: var(--ink); }
.hp h3 a:focus-visible { outline: 0; }
.hp h3 a:focus-visible::after { outline: 4px solid var(--ink); outline-offset: -8px; }
.hp-more { display: inline-flex; align-items: center; min-height: 48px; margin: 0 var(--edge) 44px; padding: 0 22px; background: var(--ink); color: var(--hp-paper); font-size: 1.125rem; font-weight: 500; text-decoration: none; }
.hp-more:hover { background: var(--hp-paper); color: var(--ink); }
.hp-more:focus-visible { outline: 3px solid var(--hp-paper); outline-offset: 3px; }

/* Moving: the canvas prints what is laid out here, so the text on top stays selectable but unseen. */
.hp[data-live] { height: calc(100svh * (1 + 1.15 * var(--hp-pages))); }
.hp[data-live] .hp-stage { position: sticky; top: 0; height: 100svh; min-height: 540px; overflow: hidden; }
.hp[data-live] canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.hp[data-live] .hp-sheet { position: absolute; left: 0; right: 0; top: 26%; bottom: 10%; overflow: clip; }
.hp[data-live] .hp-page { position: absolute; inset: 0; padding: clamp(30px, 5.4svh, 60px) var(--edge) 28px; color: transparent; }
.hp[data-live] .hp-page :is(img, hr) { opacity: 0; }
.hp[data-live] .hp-page ::selection { background: rgb(20 18 15 / 0.25); }
.hp[data-live] header { align-content: space-between; }
.hp[data-live] h2 { font-size: min(14.7vw, 38svh); white-space: nowrap; }
.hp[data-live] h3 { font-size: min(6vw, 12.5svh); }
.hp[data-live] article { grid-template-rows: minmax(0, 1fr); }
.hp[data-live] article:nth-child(odd) img { order: 1; }
.hp[data-live] article img { min-height: 0; }
.hp[data-live] small { margin-top: auto; }
.hp[data-live] .hp-more { position: absolute; right: var(--edge); bottom: max(12px, calc(5svh - 24px)); margin: 0; }

@media (max-width: 760px) {
  .hp article { grid-template-columns: 1fr; }
  .hp article img { min-height: 260px; }
  .hp[data-live] .hp-sheet { top: 20%; bottom: 11%; }
  .hp[data-live] h2 { font-size: min(24.5vw, 19svh); white-space: normal; }
  .hp[data-live] h3 { font-size: min(10.4vw, 5.6svh); }
  .hp[data-live] article { grid-template-rows: minmax(0, 1fr) auto; }
  .hp[data-live] article:nth-child(odd) img { order: 0; }
}
`;export{e as default};