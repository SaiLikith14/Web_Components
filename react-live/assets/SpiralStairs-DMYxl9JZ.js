var e=`/* Spiral Stairs. Everything is scoped under .ss.
   Prefer your own typefaces? Delete the import and set --ss-display and --ss-text on .ss or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Mada:wght@500;700&family=Staatliches&display=swap');

.ss { --_display: var(--ss-display, 'Staatliches', 'Impact', 'Arial Narrow', sans-serif); position: relative; background: #0d1013; color: #fff; font: 500 1.375rem/1.4 var(--ss-text, 'Mada', 'Segoe UI', Arial, sans-serif); }
.ss, .ss * { box-sizing: border-box; }
.ss :where(h2, h3, p) { margin: 0; }
.ss-stage { position: relative; padding: 9svh max(22px, 5vw); isolation: isolate; }
.ss[data-live] .ss-stage { position: sticky; top: 0; height: max(100svh, 560px); overflow: clip; }
.ss-view { position: absolute; inset: 0; z-index: -1; overflow: clip; }
.ss-view img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.4; }
.ss-view img + img { visibility: hidden; }
.ss-view canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 500ms; }
.ss[data-live] .ss-view img { opacity: 0; }
.ss[data-begun] .ss-view canvas { opacity: 1; }
.ss-view::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, #080b0ef0, #080b0ea6 34%, #080b0e00 60%); }
.ss-part { max-width: min(46%, 780px); margin-bottom: 9svh; }
.ss[data-live] .ss-part { position: absolute; bottom: calc(9svh + clamp(110px, 12vw, 200px)); left: max(22px, 5vw); margin: 0; visibility: hidden; opacity: 0; translate: 0 28px; transition: opacity 260ms, translate 260ms, visibility 0s 260ms; }
.ss[data-live] .ss-part[data-on] { visibility: visible; opacity: 1; translate: 0 0; transition: opacity 520ms 160ms, translate 700ms 160ms cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s; }
.ss h2 { font: 400 clamp(3.75rem, 8.6vw, 10rem)/0.88 var(--_display); text-wrap: balance; }
.ss h3 { font: 400 clamp(3rem, 6vw, 7rem)/0.92 var(--_display); text-wrap: balance; }
.ss p { max-width: 24em; margin-top: 0.8em; text-wrap: pretty; }
.ss a { display: inline-flex; align-items: center; min-height: 56px; margin-top: 26px; padding: 4px 28px 0; border-radius: 4px; background: #ffd75e; color: #10161b; font: 400 1.5rem/1 var(--_display); text-decoration: none; transition: background-color 160ms; }
.ss a:focus-visible { outline: 3px solid #ffd75e; outline-offset: 4px; }
@media (hover: hover) { .ss a:hover { background: #fff; } }
.ss-count { position: absolute; bottom: 5svh; left: max(22px, 5vw); display: flex; align-items: baseline; gap: 0.22em; color: #ffd75e; font: 400 clamp(3rem, 6vw, 7rem)/1 var(--_display); font-variant-numeric: tabular-nums; }
.ss-count b { font-weight: 400; }
.ss:not([data-live]) .ss-count { display: none; }

@media (max-width: 767px) {
  .ss { font-size: 1.1875rem; line-height: 1.35; }
  .ss-view::after { background: linear-gradient(#080b0e00 32%, #080b0ed9 62%, #080b0ef5); }
  .ss-part { max-width: none; }
  .ss[data-live] .ss-part { right: 22px; bottom: 112px; }
  .ss-count { bottom: 26px; }
  .ss h2 { font-size: clamp(3rem, 16.5vw, 6rem); }
  .ss h3 { font-size: clamp(2.5rem, 12.5vw, 5rem); }
}
@media (prefers-reduced-motion: reduce) { .ss[data-live] .ss-part, .ss-view canvas { translate: none !important; transition: none !important; } }
`;export{e as default};