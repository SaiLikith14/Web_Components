var e=`/* Shoe Swap. Everything is scoped under .sw.
   Prefer your own typefaces? Delete the import and set --sw-display and --sw-text on .sw or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;700&family=Krona+One&display=swap');

.sw { --_ink: #17110e; --_pad: max(20px, 3.2vw); --_face: var(--sw-display, 'Krona One', 'Arial Black', sans-serif); position: relative; background: var(--_wall); color: var(--_ink); font: 500 1.125rem/1.42 var(--sw-text, 'Be Vietnam Pro', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.sw, .sw * { box-sizing: border-box; }
.sw :where(h2, h3, p, ul) { margin: 0; padding: 0; }
.sw ul { list-style: none; }
.sw-stage { position: relative; display: flex; flex-direction: column; gap: 28px; min-height: max(100svh, 600px); padding: clamp(22px, 4svh, 44px) var(--_pad); overflow: hidden; }
.sw-head { position: relative; z-index: 2; display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; }
.sw h2 { max-width: 13em; font: 400 clamp(1.375rem, 2.3vw, 2.75rem)/1.16 var(--_face); letter-spacing: -0.03em; text-wrap: balance; }
.sw-head a { display: inline-flex; align-items: center; flex: none; min-height: 56px; padding: 0 28px; background: var(--_ink); color: #fff; font-size: 1.125rem; font-weight: 700; text-decoration: none; transition: background-color 180ms, color 180ms; }
.sw-head a:focus-visible, .sw-pick button:focus-visible { outline: 3px solid var(--_ink); outline-offset: 4px; }
@media (hover: hover) { .sw-head a:hover { background: #fff; color: var(--_ink); } }
.sw h3 { font: 400 clamp(3rem, 10.4vw, 13rem)/0.95 var(--_face); letter-spacing: -0.07em; margin-left: -0.05em; padding-bottom: 0.08em; }
.sw-names p { max-width: 30em; margin-top: 18px; font-size: 1.25rem; }
.sw-names b { margin-left: 0.3em; font-weight: 700; white-space: nowrap; }
.sw-view img { display: block; width: min(100%, 60rem); margin-inline: auto; mix-blend-mode: multiply; }
.sw-pick { position: relative; z-index: 2; display: flex; flex-wrap: wrap; gap: 14px; }
.sw-pick button { width: 68px; height: 68px; padding: 0; border: 0; border-radius: 50%; background: none; cursor: pointer; transition: scale 260ms cubic-bezier(0.3, 1.6, 0.5, 1), box-shadow 200ms; }
.sw-pick img { display: block; width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
.sw-pick button[aria-pressed='true'] { scale: 1.1; box-shadow: 0 0 0 4px var(--_wall-line, #fff), 0 0 0 7px var(--_ink); }
@media (hover: hover) { .sw-pick button:hover { scale: 1.1; } }

/* The living shoe */
.sw[data-live] .sw-stage { display: block; height: max(100svh, 600px); padding: 0; overflow: clip; }
.sw[data-live=''] .sw-stage { position: sticky; top: 0; }
.sw[data-live] .sw-view { position: absolute; inset: 0; }
.sw[data-live] .sw-view img { position: absolute; width: 1px; height: 1px; opacity: 0; }
.sw-view canvas { display: block; width: 100%; height: 100%; }
.sw[data-live]:not([data-begun]) canvas { visibility: hidden; }
.sw[data-live] .sw-head { position: absolute; top: clamp(22px, 4.4svh, 44px); left: var(--_pad); right: var(--_pad); }
.sw[data-live] .sw-names li { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; padding: 0 var(--_pad) clamp(20px, 4svh, 40px); pointer-events: none; }
.sw[data-live] .sw-names li:not(:first-child) { visibility: hidden; }
.sw[data-live] h3 { font-size: min(10.4vw, 19svh); }
.sw[data-live] .sw-pick { position: absolute; right: var(--_pad); bottom: clamp(24px, 4.6svh, 46px); }

@media (max-width: 1023px), (max-aspect-ratio: 17/20) {
  .sw[data-live] .sw-names li { padding-bottom: 116px; }
  .sw[data-live] .sw-pick { left: var(--_pad); right: auto; bottom: 26px; }
  .sw[data-live] h3 { font-size: min(17vw, 12svh); }
}
@media (max-width: 599px) {
  .sw h2 { font-size: clamp(1.0625rem, 5.6vw, 1.375rem); }
  .sw-head { gap: 14px; }
  .sw-head a { min-height: 50px; padding: 0 18px; font-size: 1.0625rem; }
  .sw-names p { font-size: 1.125rem; }
  .sw-pick { gap: 10px; }
  .sw-pick button { width: min(56px, 14.5vw); height: min(56px, 14.5vw); }
}
`;export{e as default};