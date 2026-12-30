var e=`/* Dial Us. Everything is scoped under .du.
   Prefer your own typefaces? Delete the import and set --du-display and --du-text on .du or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Cabin:wght@500;700&display=swap');

.du { --_pad: max(20px, 4.4vw); position: relative; min-height: max(100svh, 600px); background: #efc3a1; color: var(--_type); font: 500 1.375rem/1.3 var(--du-text, 'Cabin', 'Helvetica Neue', Arial, sans-serif); overflow: clip; -webkit-tap-highlight-color: transparent; }
.du, .du * { box-sizing: border-box; }
.du :where(h2, p) { margin: 0; }
.du-view { position: absolute; inset: 0; }
.du-view img { position: absolute; right: 0; bottom: 0; width: 50%; height: 100%; object-fit: cover; object-position: 40% 60%; }
.du-view canvas { display: block; width: 100%; height: 100%; }
.du[data-live] .du-view img { width: 1px; height: 1px; opacity: 0; }
.du-text { position: relative; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; width: 52vw; min-height: max(100svh, 600px); padding: 4svh 0 4svh var(--_pad); pointer-events: none; }
.du h2 { font: 400 min(8.6vw, 19svh)/0.94 var(--du-display, 'Abril Fatface', 'Bodoni 72', Georgia, serif); letter-spacing: -0.02em; text-wrap: balance; }
.du h2 + p { max-width: 17em; margin-top: 22px; }
.du a { display: flex; flex-wrap: wrap; gap: 0 0.26em; margin: clamp(28px, 7svh, 72px) 0 10px; color: inherit; font: 400 min(5.5vw, 13svh)/1.1 var(--du-display, 'Abril Fatface', 'Bodoni 72', Georgia, serif); text-decoration: none; pointer-events: auto; }
.du-part { display: inline-flex; }
.du-part > span { display: inline-block; transition: color 160ms; }
.du[data-live] .du-part > [data-on='true'] { color: #c3210f; animation: du-in 520ms cubic-bezier(0.2, 1.6, 0.4, 1); }
@keyframes du-in { from { transform: translateY(-0.24em) rotate(9deg); } }
.du-say { min-height: 1.3em; font-weight: 700; }
.du a:focus-visible { outline: 3px solid currentColor; outline-offset: 6px; }
@media (hover: hover) { .du a:hover { text-decoration: underline; text-decoration-thickness: 0.05em; text-underline-offset: 0.14em; } }

.du-dial { display: none; }
.du[data-live] .du-dial { display: block; }
.du-hole { position: absolute; translate: -50% -50%; padding: 0; border: 0; border-radius: 50%; background: none; cursor: grab; touch-action: none; }
.du-hole:active { cursor: grabbing; }
.du-hole:focus-visible { outline: 3px solid #fff; outline-offset: -2px; }

@media (max-aspect-ratio: 19/20) {
  .du { min-height: max(100svh, 640px); }
  .du-text { display: block; width: auto; min-height: 0; padding: clamp(24px, 4.5svh, 48px) var(--_pad) 0; }
  .du h2 { font-size: min(17vw, 9.4svh); }
  .du h2 + p { margin-top: 10px; font-size: 1.1875rem; }
  .du a { flex-wrap: nowrap; margin: clamp(10px, 2.4svh, 26px) 0 2px; font-size: min(12.6vw, 7svh); }
  .du-say { font-size: 1.1875rem; }
  .du-view img { width: 100%; height: 56%; }
}
@media (prefers-reduced-motion: reduce) { .du .du-part > span { animation: none !important; } }
`;export{e as default};