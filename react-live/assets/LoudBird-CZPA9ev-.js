var e=`/* Loud Bird. Everything is scoped under .lb.
   Prefer your own typefaces? Delete the import and set --lb-display and --lb-text on .lb or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Bowlby+One&family=Golos+Text:wght@500;700&display=swap');

.lb { --_dark: #240a24; position: relative; background: #000; color: #fff4e4; font: 500 1.125rem/1.45 var(--lb-text, 'Golos Text', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.lb, .lb * { box-sizing: border-box; }
.lb :where(h1, p) { margin: 0; }
.lb-stage { position: relative; min-height: max(100svh, 560px); overflow: hidden; }
.lb h1 { position: absolute; inset: 2vw 0 auto; color: var(--_wall); font: 400 min(33vw, 60svh)/0.9 var(--lb-display, 'Bowlby One', Impact, sans-serif); text-align: center; }
.lb img { position: absolute; left: 0; bottom: 0; width: 100%; height: 82%; object-fit: contain; object-position: 0 100%; mix-blend-mode: lighten; }
.lb-view { display: none; }

.lb-info { position: absolute; right: max(20px, 3.4vw); bottom: clamp(24px, 5svh, 56px); width: min(27rem, 34vw); }
.lb-info p { font-size: 1.3125rem; line-height: 1.38; text-wrap: pretty; }
.lb-info div { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; margin-top: 22px; }
.lb-info a { display: inline-flex; align-items: center; min-height: 58px; padding: 0 30px; background: #ffd91f; color: var(--_dark); font-size: 1.1875rem; font-weight: 700; text-decoration: none; transition: background-color 180ms, color 180ms; }
.lb-info a:focus-visible { outline: 3px solid currentColor; outline-offset: 4px; }
.lb-info span { flex: 1 1 11em; font-size: 1rem; }

/* The bird on its wall */
.lb[data-live=''] { height: 165vh; height: 165svh; }
.lb[data-live=''] .lb-stage { position: sticky; top: 0; height: max(100svh, 560px); }
.lb[data-live] .lb-view { display: block; position: absolute; inset: 0; opacity: 0; }
.lb-view canvas { display: block; width: 100%; height: 100%; }
.lb[data-drawn] { background: var(--_wall); color: var(--_dark); }
.lb[data-drawn] .lb-view { opacity: 1; }
.lb[data-drawn] :is(h1, img) { opacity: 0; }
.lb[data-drawn] .lb-info a { background: var(--_dark); color: #fff4e4; }
@media (hover: hover) { .lb[data-drawn] .lb-info a:hover { background: #ffd91f; color: var(--_dark); } }

@media (max-aspect-ratio: 17/20) {
  .lb-info { inset: calc(var(--_word, 40vw) + 20px) 20px auto; width: auto; max-width: 34rem; }
  .lb-info p { font-size: 1.1875rem; }
  .lb-info div { margin-top: 16px; }
}
`;export{e as default};