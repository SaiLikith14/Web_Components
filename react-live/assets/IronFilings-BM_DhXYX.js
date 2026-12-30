var e=`/* Iron Filings. Everything is scoped under .if.
   Prefer your own typefaces? Delete the import and set --if-display and --if-text on .if or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@500;700&family=Unbounded:wght@800&display=swap');

.if { --_pad: max(20px, 3.4vw); position: relative; display: flex; flex-direction: column; justify-content: space-between; gap: 24px; min-height: max(100svh, 600px); padding: clamp(24px, 6svh, 64px) var(--_pad) clamp(24px, 5svh, 48px); background: var(--_paper); color: var(--_iron); font: 500 1.625rem/1.3 var(--if-text, 'Lexend', 'Helvetica Neue', Arial, sans-serif); overflow: clip; isolation: isolate; touch-action: pan-y; -webkit-tap-highlight-color: transparent; }
.if, .if * { box-sizing: border-box; }
.if :where(h2, p) { margin: 0; }
.if-view { position: absolute; inset: 0; z-index: -1; }
.if-view canvas { display: block; width: 100%; height: 100%; }
.if h2 { max-width: 6em; font: 800 min(20vw, 37svh)/0.98 var(--if-display, 'Unbounded', 'Arial Black', sans-serif); letter-spacing: -0.045em; user-select: none; }
.if[data-begun] h2 { color: transparent; }
.if-foot { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; }
.if p { max-width: 17em; text-wrap: balance; }
.if a { display: inline-flex; align-items: center; flex: none; min-height: 60px; padding: 0 30px; border-radius: 12px; background: var(--_iron); color: #fff; font-size: 1.1875rem; font-weight: 700; text-decoration: none; transition: background-color 180ms, color 180ms; }
.if a:focus-visible { outline: 3px solid var(--_iron); outline-offset: 4px; }
@media (hover: hover) { .if a:hover { background: #fff; color: var(--_iron); } }

@media (max-aspect-ratio: 19/20) {
  .if { font-size: 1.375rem; }
  .if h2 { margin-block: auto; font-size: 23vw; }
  .if-foot { flex-direction: column; align-items: flex-start; }
}
`;export{e as default};