var e=`/* Wet Ink. Everything is scoped under .wi.
   Prefer your own typefaces? Delete the import and set --wi-display and --wi-text on .wi or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Climate+Crisis&family=Reddit+Sans:wght@500;700&display=swap');

.wi { --_pad: max(20px, 3.4vw); position: relative; background: var(--_paper); color: #1c1a21; font: 500 1.1875rem/1.35 var(--wi-text, 'Reddit Sans', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.wi, .wi * { box-sizing: border-box; }
.wi :where(h2, p, ul) { margin: 0; padding: 0; }
.wi ul { display: flex; flex-wrap: wrap; gap: 0 28px; list-style: none; }
.wi-stage { position: relative; display: flex; flex-direction: column; min-height: max(100svh, 620px); overflow: clip; isolation: isolate; }
.wi-view { position: absolute; inset: 0; z-index: -1; }
.wi-view img, .wi-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.wi-view img { inset: 24px var(--_pad); width: calc(100% - 2 * var(--_pad)); height: calc(100% - 200px); }
.wi[data-live] .wi-view img { opacity: 0; }
.wi h2 { margin-top: auto; padding: 0 var(--_pad) 32px; color: #e8202a; font: 400 clamp(3rem, 14vw, 15rem)/1 var(--wi-display, 'Climate Crisis', 'Arial Black', sans-serif); }
.wi[data-live] h2 { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); }
.wi-foot { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-top: auto; padding: 18px var(--_pad) clamp(20px, 3.4svh, 34px); }
.wi-foot > :last-child { flex: none; text-align: right; }
.wi-foot ul { justify-content: flex-end; }
.wi a { display: inline-flex; align-items: center; min-height: 44px; color: inherit; font-weight: 700; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; transition: color 160ms; }
.wi .wi-mail { font-size: clamp(1.5rem, 2.5vw, 2.5rem); letter-spacing: -0.02em; text-decoration-thickness: 3px; }
.wi a:focus-visible { outline: 3px solid #1c1a21; outline-offset: 3px; }
@media (hover: hover) { .wi a:hover { color: #d4145f; } }

.wi[data-live] .wi-stage { height: max(100svh, 620px); }
.wi[data-live=''] .wi-stage { position: sticky; top: 0; touch-action: pan-y; }

@media (max-width: 767px) {
  .wi { font-size: 1.0625rem; }
  .wi-foot { flex-direction: column; align-items: flex-start; gap: 6px; }
  .wi-foot > :last-child { text-align: left; }
  .wi-foot ul { justify-content: flex-start; }
}
`;export{e as default};