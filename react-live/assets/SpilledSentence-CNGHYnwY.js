var e=`/* Spilled Sentence. Everything is scoped under .ss.
   Prefer your own typefaces? Delete the import and set --ss-display and --ss-text on .ss or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Commissioner:wght@500;700&family=Gloock&display=swap');

.ss { --_pad: max(20px, 3.4vw); position: relative; background: var(--_paper); color: var(--_type); font: 500 1.125rem/1.45 var(--ss-text, 'Commissioner', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.ss, .ss * { box-sizing: border-box; }
.ss :where(h2, figure) { margin: 0; }
.ss-stage { position: relative; display: flex; flex-direction: column; justify-content: space-between; gap: 40px; min-height: max(100svh, 560px); padding: clamp(24px, 4.6svh, 52px) var(--_pad) clamp(22px, 4svh, 40px); overflow: hidden; }
.ss h2 { position: relative; font: 400 clamp(2.5rem, min(7.5vw, 13.2svh), 10rem) / 1.07 var(--ss-display, 'Gloock', 'Didot', Georgia, serif); letter-spacing: -0.015em; text-wrap: balance; }
.ss h2 b { font-weight: inherit; }
.ss h2 [data-spill] { color: var(--_word); cursor: pointer; }
.ss-view { display: none; }

.ss-foot { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 28px; }
.ss-photos { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr)); gap: 20px; width: 100%; }
.ss-photos img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.ss-photos figcaption { margin-top: 10px; }
.ss-foot a { display: inline-flex; align-items: center; flex: none; min-height: 56px; padding: 0 28px; background: var(--_type); color: var(--_paper); font-size: 1.125rem; font-weight: 700; text-decoration: none; transition: background-color 400ms, color 400ms; }
.ss-foot a:focus-visible { outline: 3px solid currentColor; outline-offset: 4px; }
@media (hover: hover) { .ss-foot a:hover { background: var(--_word); color: #fff; } }

/* The living page */
.ss[data-live] .ss-stage { position: sticky; top: 0; height: max(100svh, 560px); overflow: clip; }
.ss[data-live] .ss-view { display: block; position: absolute; inset: 0; }
.ss-view canvas { display: block; width: 100%; height: 100%; }
.ss[data-begun] h2, .ss[data-begun] h2 [data-spill] { color: transparent; }
.ss[data-live] .ss-foot { flex-direction: row; align-items: flex-end; justify-content: space-between; }
.ss[data-live] .ss-photos { display: grid; width: min(24rem, 60%); }
.ss[data-live] figure { grid-area: 1 / 1; align-self: end; }
.ss[data-live] img { position: absolute; width: 1px; height: 1px; opacity: 0; }
.ss[data-live] figcaption { margin: 0; color: #fbf4e6; font-size: 1.1875rem; text-wrap: balance; opacity: 0; translate: 0 10px; transition: opacity 200ms, translate 200ms; }
.ss[data-dark='true'] [data-on='true'] figcaption { opacity: 1; translate: none; transition: opacity 500ms 150ms, translate 700ms 150ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.ss[data-dark='true'] .ss-foot a { background: #fbf4e6; color: var(--_type); }
@media (hover: hover) { .ss[data-dark='true'] .ss-foot a:hover { background: #ffb545; } }

@media (max-width: 719px) {
  .ss h2 { font-size: clamp(2.25rem, min(12.4vw, 7.6svh), 5.5rem); }
  .ss[data-live] .ss-foot { flex-direction: column; align-items: flex-start; gap: 16px; }
  .ss[data-live] .ss-photos { width: 100%; }
  .ss[data-live] figcaption { min-height: 2.9em; font-size: 1.0625rem; }
}
`;export{e as default};