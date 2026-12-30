var e=`/* Night Drive. Everything is scoped under .nd.
   Prefer your own typefaces? Delete the import and set --nd-display and --nd-text on .nd or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Oxanium:wght@600;700&family=Sarabun:wght@400;600&display=swap');

.nd { --_pad: max(22px, 4vw); --_display: var(--nd-display, 'Oxanium', 'Eurostile', 'Arial Narrow', sans-serif); position: relative; background: #05070d; color: #fff; font: 400 1.3125rem/1.45 var(--nd-text, 'Sarabun', 'Helvetica Neue', Arial, sans-serif); }
.nd, .nd * { box-sizing: border-box; }
.nd :where(h2, h3, p, ul) { margin: 0; padding: 0; }
.nd-stage { position: relative; display: flex; flex-direction: column; justify-content: space-between; gap: 40px; min-height: max(100svh, 620px); padding: clamp(24px, 4.6svh, 48px) var(--_pad); overflow: clip; isolation: isolate; }
.nd-view { position: absolute; inset: 0; z-index: -1; }
.nd-view img, .nd-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.nd-view img { filter: brightness(0.35); }
.nd[data-live] .nd-view img { opacity: 0; }
.nd header { display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; }
.nd h2 { max-width: 9em; font: 700 clamp(2.75rem, 6vw, 7rem)/0.98 var(--_display); letter-spacing: -0.035em; text-wrap: balance; text-shadow: 0 2px 30px #05070d80; }
.nd a { display: inline-flex; flex: none; align-items: center; min-height: 54px; padding: 0 26px; border-radius: 5px; background: #ffc23d; color: #1c1200; font: 700 1.125rem/1 var(--_display); text-decoration: none; transition: background-color 160ms; }
.nd-foot { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: end; gap: 12px clamp(24px, 3.4vw, 60px); }
.nd-reach { display: none; font: 700 clamp(4.5rem, 10vw, 11rem)/0.76 var(--_display); letter-spacing: -0.05em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.nd ul { display: grid; gap: 20px; list-style: none; }
.nd h3 { font: 700 1.5rem/1.2 var(--_display); }
.nd p { max-width: 22em; margin-top: 0.2em; text-wrap: pretty; text-shadow: 0 0 12px #05070d; }
.nd-keys { display: none; }
.nd button { min-height: 48px; padding: 0 20px; border: 0; border-radius: 4px; background: none; color: #fff; font: 600 1.0625rem/1 var(--_display); cursor: pointer; transition: background-color 180ms, color 180ms; }
.nd button[aria-pressed='true'] { background: #fff; color: #05070d; }
.nd :is(a, button):focus-visible { outline: 3px solid #ffc23d; outline-offset: 3px; }
.nd a:focus-visible { outline-color: #fff; }
@media (hover: hover) { .nd a:hover { background: #fff; } .nd button:not([aria-pressed='true']):hover { background: #ffffff2e; } }

.nd[data-live] .nd-stage { height: max(100svh, 620px); }
.nd[data-live=''] .nd-stage { position: sticky; top: 0; }
.nd[data-live] .nd-reach { display: block; }
.nd[data-live] .nd-keys { display: flex; align-items: center; gap: 10px; }
.nd-keys > div { display: flex; padding: 4px; border-radius: 7px; background: #05070db3; }
.nd-stop { background: #05070db3 !important; min-width: 116px; min-height: 56px !important; }
.nd[data-live='calm'] .nd-stop { display: none; }
.nd[data-live] li { grid-area: 1 / 1; align-self: end; opacity: 0; visibility: hidden; transition: opacity 160ms, visibility 0s 160ms; }
.nd[data-live] li[data-now] { opacity: 1; visibility: visible; transition: opacity 380ms 140ms; }
.nd[data-live] h3 span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.nd-view canvas { transition: opacity 500ms; }
.nd[data-live]:not([data-begun]) canvas { opacity: 0; }

@media (max-width: 1099px) { .nd-reach { font-size: 6rem; } .nd { font-size: 1.125rem; } .nd-foot { column-gap: 22px; } }
@media (max-width: 959px) { .nd-foot { grid-template-columns: minmax(0, 1fr); } .nd[data-live] .nd-keys { margin-top: 10px; } }
@media (max-width: 767px) {
  .nd { font-size: 1.125rem; }
  .nd header { flex-direction: column; gap: 18px; }
  .nd h2 { font-size: clamp(2.25rem, 11vw, 5rem); }
  .nd-reach { font-size: 4.5rem; }
  .nd-keys { flex-wrap: wrap; }
  .nd button { padding: 0 14px; font-size: 1rem; }
  .nd-stop { min-width: 100px; }
}
`;export{e as default};