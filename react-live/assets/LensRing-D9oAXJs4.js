var e=`/* Lens Ring. Everything is scoped under .lr.
   Prefer your own typeface? Delete the import and set --lr-font on .lr or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Encode+Sans+Expanded:wght@500;700&display=swap');

.lr { --_pad: max(22px, 4.4vw); --_font: var(--lr-font, 'Encode Sans Expanded', 'Verdana', sans-serif); position: relative; background: var(--_back); color: var(--_ink); font: 500 1.25rem/1.4 var(--_font); }
.lr, .lr * { box-sizing: border-box; }
.lr :where(h2, h3, p, ol) { margin: 0; padding: 0; }
.lr-stage { position: relative; min-height: max(100svh, 600px); padding: clamp(22px, 4.4svh, 44px) var(--_pad); overflow: clip; isolation: isolate; }
.lr-view { display: flex; flex-wrap: wrap; gap: 12px; }
.lr-view img { width: 150px; height: 150px; border-radius: 50%; object-fit: cover; }
.lr[data-live] .lr-view { position: absolute; inset: 0; z-index: -1; display: block; }
.lr[data-live] .lr-view img { position: absolute; width: 1px; height: 1px; opacity: 0; }
.lr-view canvas { display: block; width: 100%; height: 100%; }
.lr h2 { font: 700 1.5rem/1.25 var(--_font); }
.lr h3 { font: 700 clamp(2.75rem, 5.3vw, 6.25rem)/1 var(--_font); letter-spacing: -0.055em; }
.lr li { max-width: 24em; margin-top: 40px; list-style: none; }
.lr p { max-width: 17em; margin-top: 0.9em; text-wrap: balance; }
.lr a { display: inline-flex; align-items: center; min-height: 48px; margin-top: 0.9em; color: inherit; font-weight: 700; text-decoration-thickness: 2px; text-underline-offset: 0.35em; }
.lr-hide { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.lr-spot, .lr nav { display: none; }

.lr[data-live] .lr-stage { height: max(100svh, 600px); }
.lr[data-live=''] .lr-stage { position: sticky; top: 0; }
.lr[data-live] :is(h2, h3, p, a) { transition: color 500ms; }
.lr[data-live] .lr-spot { display: block; position: absolute; top: 53%; right: 5.4vw; width: min(50vw, max(100svh, 600px) * 0.84); aspect-ratio: 1; border-radius: 50%; translate: 0 -50%; cursor: grab; }
.lr-spot[data-held] { cursor: grabbing; }
.lr[data-live] li { position: absolute; top: 50%; left: var(--_pad); width: 40vw; margin: 0; opacity: 0; visibility: hidden; translate: 0 calc(-50% + 26px); transition: opacity 180ms, translate 180ms, visibility 0s 180ms; }
.lr[data-live] li[data-now] { opacity: 1; visibility: visible; translate: 0 -50%; transition: opacity 420ms 120ms, translate 640ms 120ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.lr[data-live] nav { display: flex; position: absolute; bottom: clamp(14px, 3svh, 32px); left: calc(var(--_pad) - 10px); }
.lr button { width: 44px; height: 44px; padding: 0; border: 0; background: radial-gradient(circle, var(--_ink) 5px, transparent 6px); cursor: pointer; }
.lr button[aria-current] { background: radial-gradient(circle, var(--_ink) 10px, transparent 11px); }
.lr :is(a, button):focus-visible { outline: 3px solid var(--_ink); outline-offset: 2px; }

@media (max-width: 899px) {
  .lr { font-size: 1.125rem; }
  .lr h2 { font-size: 1.125rem; }
  .lr[data-live] .lr-spot { top: max(76px, 11svh); right: auto; left: 50%; width: min(94vw, max(100svh, 600px) * 0.52); translate: -50% 0; }
  .lr[data-live] li { top: auto; bottom: 78px; width: auto; max-width: calc(100% - var(--_pad) * 2); translate: 0 20px; }
  .lr[data-live] li[data-now] { translate: 0; }
  .lr p { margin-top: 0.5em; }
  .lr a { margin-top: 0.2em; }
}
`;export{e as default};