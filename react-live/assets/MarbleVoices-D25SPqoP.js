var e=`/* Marble Voices. Everything is scoped under .mv.
   Prefer your own typefaces? Delete the import and set --mv-display and --mv-text on .mv or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@500;700&family=Rozha+One&display=swap');

.mv { --_pad: max(20px, 4vw); position: relative; background: #050406; color: #fbf6ee; font: 500 1.125rem/1.4 var(--mv-text, 'Libre Franklin', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.mv, .mv * { box-sizing: border-box; }
.mv :where(h2, p, ul, figure, blockquote) { margin: 0; padding: 0; }
.mv ul { list-style: none; }
.mv-stage { position: relative; padding: clamp(28px, 6svh, 64px) var(--_pad); }
.mv-bar { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.mv h2 { font: 700 1.25rem/1.25 var(--mv-text, 'Libre Franklin', 'Helvetica Neue', Arial, sans-serif); text-wrap: balance; }
.mv-bar a { display: inline-flex; align-items: center; flex: none; min-height: 56px; padding: 0 26px; background: #fbf6ee; color: #120d10; font-weight: 700; text-decoration: none; transition: background-color 180ms; }
.mv-bar a:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
@media (hover: hover) { .mv-bar a:hover { background: #ffc58a; } }
.mv blockquote p { font: 400 clamp(1.75rem, 2.6vw, 2.75rem)/1.08 var(--mv-display, 'Rozha One', 'Bodoni 72', Georgia, serif); text-wrap: balance; }
.mv figcaption { display: flex; flex-wrap: wrap; gap: 0 14px; margin-top: 18px; font-size: 1.1875rem; }
.mv figcaption span { opacity: 0.78; }

/* The still version: a page of portraits */
.mv-voices { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr)); gap: 56px 28px; margin-top: 40px; }
.mv img { display: block; width: 100%; aspect-ratio: 4 / 5; margin-bottom: 22px; object-fit: cover; }

/* The living room */
.mv[data-live] .mv-stage { position: sticky; top: 0; height: max(100svh, 560px); padding: 0; overflow: clip; }
.mv-view { display: none; }
.mv[data-live] .mv-view { display: block; position: absolute; inset: 0; }
.mv-view canvas { display: block; width: 100%; height: 100%; }
.mv[data-live] img { position: absolute; width: 1px; height: 1px; opacity: 0; }
.mv[data-live] .mv-bar { position: absolute; z-index: 2; left: var(--_pad); right: var(--_pad); bottom: clamp(18px, 3.6svh, 36px); }
.mv[data-live] .mv-voices { display: block; margin: 0; }
.mv[data-live] .mv-voices li { position: absolute; top: 0; bottom: 14svh; display: flex; align-items: center; width: 44vw; pointer-events: none; }
.mv[data-live] [data-side='left'] { right: var(--_pad); }
.mv[data-live] [data-side='right'] { left: var(--_pad); }
.mv[data-live] blockquote p { font-size: clamp(2.25rem, min(5.1vw, 9.6svh), 6.5rem); line-height: 1.02; letter-spacing: -0.01em; }
.mv[data-live] blockquote span { display: inline-block; white-space: pre; opacity: 0; translate: 0 0.35em; transition: opacity 200ms, translate 200ms; }
.mv[data-live] figcaption { opacity: 0; transition: opacity 200ms; }
.mv[data-live] [data-on='true'] blockquote span { opacity: 1; translate: none; transition: opacity 420ms calc(var(--_i) * 55ms), translate 800ms calc(var(--_i) * 55ms) cubic-bezier(0.16, 1, 0.3, 1); }
.mv[data-live] [data-on='true'] figcaption { opacity: 1; transition: opacity 600ms 700ms; }

@media (max-aspect-ratio: 17/20) {
  .mv[data-live] .mv-voices li { top: 54svh; bottom: 112px; left: var(--_pad); right: var(--_pad); align-items: flex-start; width: auto; }
  .mv[data-live] blockquote p { font-size: min(9.6vw, 5.4svh); }
  .mv[data-live] figcaption { margin-top: 12px; }
}
@media (max-width: 599px) {
  .mv h2 { font-size: 1.0625rem; }
  .mv-bar { gap: 14px; }
  .mv-bar a { min-height: 52px; padding: 0 16px; font-size: 1.0625rem; }
}
`;export{e as default};