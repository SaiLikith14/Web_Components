var e=`/* Night Road. Everything is scoped under .nr.
   Prefer your own typefaces? Delete the import and set --nr-display and --nr-text on .nr or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Fahkwang:wght@500&family=Niramit:wght@400;600&display=swap');

.nr { --_display: var(--nr-display, 'Fahkwang', 'Optima', 'Bodoni MT', serif); --_warm: #ffc46b; position: relative; background: #0b0e14; color: #fff; font: 400 1.1875rem/1.42 var(--nr-text, 'Niramit', 'Segoe UI', Arial, sans-serif); }
.nr, .nr * { box-sizing: border-box; }
.nr :where(h2, h3, p, ol) { margin: 0; padding: 0; list-style: none; }
.nr-stage { position: relative; display: flex; flex-direction: column; justify-content: space-between; gap: 34svh; min-height: max(100svh, 620px); padding: clamp(28px, 6svh, 72px) max(22px, 5vw) clamp(24px, 4.5svh, 48px); overflow: clip; isolation: isolate; }
.nr[data-live=''] .nr-stage { position: sticky; top: 0; height: max(100svh, 620px); min-height: 0; gap: 0; }
.nr-view { position: absolute; inset: 0; z-index: -1; }
.nr-view img, .nr-view canvas { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 36% 50%; }
.nr-view canvas { opacity: 0; transition: opacity 400ms; }
.nr[data-live] .nr-view img { opacity: 0; }
.nr[data-begun] .nr-view canvas { opacity: 1; }
.nr-view::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#0b0e1466, #0b0e1400 40%, #0b0e14d9 82%); }
.nr[data-begun] .nr-view::after { display: none; }
.nr h2 { max-width: 9.6em; font: 500 clamp(2.75rem, 6.1vw, 7.25rem)/1.02 var(--_display); letter-spacing: -0.045em; text-wrap: balance; text-shadow: 0 2px 40px #0b0e1480; }
.nr ol { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(var(--_n), minmax(0, 1fr)); gap: clamp(18px, 2.6vw, 48px); }
.nr li { position: relative; padding-top: 16px; }
.nr li::before, .nr li::after { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 2px; background: #ffffff4d; }
.nr li::after { background: var(--_warm); box-shadow: 0 0 14px 1px #ffb24a; transform: scaleX(0); transform-origin: left; transition: transform 900ms cubic-bezier(0.3, 0.7, 0.2, 1); }
.nr li:is([data-on], [data-past])::after, .nr:not([data-live='']) li::after { transform: none; }
.nr time { display: block; color: var(--_warm); font-weight: 600; font-variant-numeric: tabular-nums; }
.nr h3 { font: 500 clamp(1.5rem, 2.1vw, 2.5rem)/1.15 var(--_display); letter-spacing: -0.03em; }
.nr li p { margin-top: 0.4em; text-wrap: pretty; }
.nr[data-live=''] li > * { opacity: 0.74; transition: opacity 500ms; }
.nr[data-live=''] li:is([data-on], [data-past]) > * { opacity: 1; }
.nr-signs { display: none; }
.nr[data-begun] .nr-signs { display: block; }
.nr-sign { position: absolute; top: 0; left: 0; width: 0; height: 0; }
.nr-sign b { position: absolute; bottom: 24px; left: 0; padding: 3px 11px 5px; border-radius: 4px; background: #0b0e14d9; color: var(--_warm); font-weight: 600; font-variant-numeric: tabular-nums; translate: -50% 12px; opacity: 0; transition: opacity 400ms, translate 600ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.nr-sign b::after { content: ''; position: absolute; top: 100%; left: 50%; width: 2px; height: 16px; margin-left: -1px; background: linear-gradient(#0b0e14d9, #ffc46b); }
.nr-sign[data-on] b { translate: -50% 0; opacity: 1; }

@media (max-width: 899px) {
  .nr h2 { font-size: clamp(2.5rem, 11.5vw, 5.5rem); }
  .nr ol { grid-template-columns: minmax(0, 1fr); gap: 22px; }
  .nr[data-live=''] ol { gap: 0; }
  .nr[data-live=''] li { grid-area: 1 / 1; visibility: hidden; opacity: 0; translate: 0 14px; transition: opacity 250ms, translate 250ms, visibility 0s 250ms; }
  .nr[data-live=''] li[data-on] { visibility: visible; opacity: 1; translate: none; transition: opacity 500ms 200ms, translate 600ms 200ms, visibility 0s 200ms; }
}
@media (prefers-reduced-motion: reduce) { .nr * { transition: none !important; } }
`;export{e as default};