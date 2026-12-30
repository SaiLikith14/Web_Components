var e=`/* Morning Mist. Everything is scoped under .mm.
   Prefer your own typefaces? Delete the import and set --mm-display and --mm-text on .mm or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Alata&family=Bellefair&display=swap');

.mm { --_display: var(--mm-display, 'Bellefair', 'Optima', 'Palatino Linotype', serif); position: relative; background: #2b323d; color: #fff; font: 400 1.375rem/1.4 var(--mm-text, 'Alata', 'Segoe UI', Arial, sans-serif); }
.mm, .mm * { box-sizing: border-box; }
.mm :where(h1, p) { margin: 0; }
.mm-stage { position: relative; display: flex; flex-direction: column; justify-content: flex-end; gap: 20px; min-height: max(100svh, 560px); padding: 8svh max(22px, 5vw); isolation: isolate; }
.mm[data-live] .mm-stage { position: sticky; top: 0; display: block; height: max(100svh, 560px); min-height: 0; padding: 0; overflow: clip; }
.mm-view { position: absolute; inset: 0; z-index: -1; overflow: clip; }
.mm-view img, .mm-view canvas { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 41% 50%; }
.mm-view::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#1a202a59, #1a202a00 40%, #12161dcc); }
.mm[data-live] .mm-view::after { display: none; }
.mm[data-live] .mm-view img { opacity: 0; }
.mm h1 { font: 400 clamp(4.25rem, 16.4vw, 21rem)/1 var(--_display); letter-spacing: -0.035em; }
.mm[data-live] h1 { position: absolute; top: calc(46svh - 12.8vw); left: 0; right: 0; text-align: center; white-space: nowrap; opacity: 0; pointer-events: none; }
.mm-line { font: 400 clamp(2.5rem, 5.4vw, 6.25rem)/1.04 var(--_display); }
.mm:not([data-live]) .mm-line { display: none; }
.mm[data-live] .mm-line { position: absolute; top: 50%; left: 50%; width: min(90vw, 13em); translate: -50% -42%; text-align: center; text-wrap: balance; opacity: 0; filter: blur(14px); transition: opacity 500ms, filter 500ms, translate 900ms; text-shadow: 0 0 40px #38465a99; }
.mm[data-live] .mm-line[data-on] { translate: -50% -50%; opacity: 1; filter: none; transition: opacity 900ms 250ms, filter 900ms 250ms, translate 1200ms 250ms; }
.mm-foot { display: flex; align-items: center; justify-content: space-between; gap: 18px 40px; }
.mm-foot p { max-width: 24em; text-wrap: balance; }
.mm[data-live] .mm-foot { position: absolute; right: max(22px, 5vw); bottom: 6svh; left: max(22px, 5vw); visibility: hidden; opacity: 0; translate: 0 20px; transition: opacity 260ms, translate 260ms, visibility 0s 260ms; }
.mm[data-live] .mm-foot[data-on] { visibility: visible; opacity: 1; translate: 0 0; transition: opacity 800ms 200ms, translate 900ms 200ms cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s; }
.mm a { flex: none; display: inline-flex; align-items: center; min-height: 60px; padding: 0 32px; border-radius: 30px; background: #ffe9c9; color: #2a1c12; font-size: 1.25rem; text-decoration: none; transition: background-color 180ms; }
.mm a:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
@media (hover: hover) { .mm a:hover { background: #fff; } }

@media (max-width: 767px) {
  .mm { font-size: 1.1875rem; }
  .mm[data-live] h1 { top: calc(43.8svh - 0.76em); font-size: clamp(3.25rem, 19vw, 9rem); }
  .mm-foot { flex-direction: column; align-items: flex-start; }
  .mm a { width: 100%; justify-content: center; }
}
@media (prefers-reduced-motion: reduce) { .mm[data-live] :is(.mm-line, .mm-foot) { translate: none; transition: none; filter: none; } .mm[data-live] .mm-line { translate: -50% -50% !important; } }
`;export{e as default};