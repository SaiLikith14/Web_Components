var e=`/* Turning Tiles. Everything is scoped under .tt.
   Prefer your own typefaces? Delete the import and set --tt-display and --tt-text on .tt or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Urbanist:wght@600;800&family=Yeseva+One&display=swap');

.tt { --_pad: max(20px, 3.4vw); position: relative; display: flex; flex-direction: column; justify-content: space-between; min-height: max(100svh, 640px); background: var(--_glaze); color: var(--_paint); font: 600 1.625rem/1.25 var(--tt-text, 'Urbanist', 'Helvetica Neue', Arial, sans-serif); overflow: clip; isolation: isolate; user-select: none; -webkit-tap-highlight-color: transparent; }
.tt, .tt * { box-sizing: border-box; }
.tt :where(h1, p) { margin: 0; }
.tt-view { position: absolute; inset: 0; z-index: -1; }
.tt-view img, .tt-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; }
.tt-view img { left: 50%; width: 50%; object-fit: cover; }
.tt[data-live] .tt-view img { opacity: 0; }
.tt h1 { width: min-content; padding: 4svh var(--_pad) 0; font: 400 clamp(5rem, 15vw, 16rem)/0.86 var(--tt-display, 'Yeseva One', 'Bodoni 72', Didot, Georgia, serif); }
.tt[data-live] h1 { opacity: 0; }
.tt-foot { display: flex; flex-direction: column; align-items: flex-start; gap: 18px; max-width: 48%; padding: 0 var(--_pad) calc(100svh / 7 + 22px); }
.tt p { max-width: 15em; text-wrap: balance; }
.tt a { display: inline-flex; align-items: center; min-height: 58px; padding: 0 28px; border-radius: 4px; background: var(--_paint); color: #fff; font-size: 1.1875rem; font-weight: 800; text-decoration: none; transition: background-color 180ms, color 180ms; }
.tt a:focus-visible { outline: 3px solid var(--_paint); outline-offset: 4px; }
@media (hover: hover) { .tt a:hover { background: var(--_border); color: #14203f; } }

@media (max-aspect-ratio: 19/20) {
  .tt { font-size: 1.375rem; }
  .tt h1 { font-size: 27vw; }
  .tt-view img { inset: 30% 0 auto; width: 100%; height: 40%; }
  .tt-foot { gap: 14px; max-width: none; padding-bottom: calc(100svh / 9 + 18px); }
  .tt a { min-height: 52px; }
}
`;export{e as default};