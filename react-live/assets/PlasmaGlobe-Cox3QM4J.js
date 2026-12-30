var e=`/* Plasma Globe. Everything is scoped under .pg.
   Prefer your own typefaces? Delete the import and set --pg-display and --pg-text on .pg or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Michroma&family=Sen:wght@400;700&display=swap');

.pg { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: clamp(20px, 4vw, 80px); min-height: max(100svh, 620px); padding: clamp(28px, 6svh, 64px) max(22px, 5vw); background: #0b0813; color: #fff; font: 400 1.3125rem/1.45 var(--pg-text, 'Sen', 'Segoe UI', Arial, sans-serif); overflow: clip; isolation: isolate; }
.pg, .pg * { box-sizing: border-box; }
.pg :where(h2, p) { margin: 0; }
.pg-view { position: absolute; inset: 0; z-index: -1; }
.pg-view img, .pg-view canvas { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.pg-view img { opacity: 0.35; }
.pg[data-live] .pg-view img { opacity: 0; }
.pg h2 { font: 400 clamp(2.25rem, 4.1vw, 5rem)/1.14 var(--pg-display, 'Michroma', 'Eurostile', 'Segoe UI', sans-serif); letter-spacing: -0.045em; text-wrap: balance; }
.pg p { max-width: 23em; margin-top: 1.2em; text-wrap: pretty; }
.pg-go { display: inline-flex; align-items: center; min-height: 66px; margin-top: 1.7em; padding: 0 34px; border-radius: 33px; background: #fff; color: #1a0b2e; font-weight: 700; text-decoration: none; transition: background-color 200ms, box-shadow 300ms; }
.pg-go:focus-visible { outline: 3px solid #ff8fc0; outline-offset: 4px; }
@media (hover: hover) { .pg-go:hover { background: #ffd6e8; box-shadow: 0 0 60px #ff4f9a99; } }
.pg-spot { height: min(82svh, 58vw); min-height: 460px; cursor: pointer; touch-action: pan-y; }

@media (max-width: 767px) {
  .pg { grid-template-columns: minmax(0, 1fr); align-content: space-between; font-size: 1.1875rem; }
  .pg h2 { font-size: clamp(1.75rem, 9vw, 3.5rem); }
  .pg p { margin-top: 0.9em; }
  .pg-go { min-height: 60px; margin-top: 1.2em; }
  .pg-spot { width: min(100%, 440px); height: auto; min-height: 0; aspect-ratio: 1 / 1.28; margin: 0 auto; }
}
`;export{e as default};