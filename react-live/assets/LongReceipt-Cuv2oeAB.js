var e=`/* Long Receipt. Everything is scoped under .lr.
   Prefer your own typefaces? Delete the import and set --lr-display and --lr-mono on .lr or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Chivo+Mono:wght@500;700&family=Chivo:wght@500;900&display=swap');

.lr { --_pad: max(20px, 3.4vw); position: relative; background: #6b5136; color: #fff6e4; font: 500 1.5rem/1.35 var(--lr-display, 'Chivo', 'Helvetica Neue', Arial, sans-serif); }
.lr, .lr * { box-sizing: border-box; }
.lr :where(h2, p) { margin: 0; }
.lr-stage { position: relative; min-height: max(100svh, 620px); background: linear-gradient(100deg, #60481f, #7d6749); overflow: clip; isolation: isolate; }
.lr-photo { display: block; position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; translate: 0 34%; mask-image: linear-gradient(transparent, #000 32%); }
.lr-words { position: relative; width: 52%; padding: clamp(24px, 5.5svh, 60px) 0 0 var(--_pad); }
.lr h2 { font-size: clamp(1.75rem, 3.1vw, 3.5rem); font-weight: 900; line-height: 1; letter-spacing: -0.03em; text-wrap: balance; }
.lr-sum { margin-top: 0.12em; font-size: clamp(3.75rem, 9.7vw, 11.5rem); font-weight: 900; line-height: 0.95; letter-spacing: -0.05em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.lr-lines { display: grid; margin-top: 0.7em; }
.lr-lines > p { grid-area: 1 / 1; max-width: 20em; text-wrap: balance; transition: opacity 160ms; }
.lr-note { opacity: 0; }
.lr[data-row=''] .lr-note { opacity: 1; }
.lr[data-row=''] .lr-text { opacity: 0; }
.lr-view { position: absolute; inset: 0; pointer-events: none; }
.lr-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; }
.lr-table { margin: 40px var(--_pad); padding: 24px; background: #fbf9f3; color: #1a1a20; font: 500 1.0625rem/1.5 var(--lr-mono, 'Chivo Mono', ui-monospace, Menlo, Consolas, monospace); }
.lr-table th { padding-right: 48px; text-align: left; }
.lr-table td { text-align: right; }

.lr[data-live] .lr-stage { height: max(100svh, 620px); }
.lr[data-live=''] .lr-stage { position: sticky; top: 0; touch-action: pan-y; }
.lr[data-live] .lr-table { position: absolute; top: 0; left: 0; width: 1px; height: 1px; margin: 0; padding: 0; overflow: hidden; clip-path: inset(50%); }

@media (max-aspect-ratio: 19/20) {
  .lr { font-size: 1.125rem; }
  .lr-photo { translate: 0 18%; }
  .lr-words { width: auto; padding: 20px var(--_pad) 0; }
  .lr-sum { font-size: min(19vw, 8.5rem); }
  .lr-lines { margin-top: 0.3em; }
}
`;export{e as default};