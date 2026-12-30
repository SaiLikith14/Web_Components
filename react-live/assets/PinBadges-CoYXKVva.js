var e=`/* Pin Badges. Everything is scoped under .pb.
   Prefer your own typefaces? Delete the import and set --pb-display and --pb-text on .pb or any parent. */
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;700&family=Rubik:wght@900&display=swap');

.pb { position: relative; padding: clamp(40px, 8svh, 90px) max(20px, 4vw); background: #e6e0dd; color: var(--_type); font: 500 1.5rem/1.3 var(--pb-text, 'DM Sans', 'Helvetica Neue', Arial, sans-serif); overflow: clip; isolation: isolate; -webkit-tap-highlight-color: transparent; }
.pb, .pb * { box-sizing: border-box; }
.pb :where(h2, p, ul) { margin: 0; padding: 0; }
.pb ul { list-style: none; }
.pb-view { position: absolute; inset: 0; z-index: -1; }
.pb-view img { width: 100%; height: 100%; object-fit: cover; }
.pb-copy { text-align: center; }
.pb h2 { font: 900 min(10.6vw, 21svh)/0.9 var(--pb-display, 'Rubik', 'Arial Black', sans-serif); letter-spacing: -0.045em; }
.pb p { margin-top: 0.7em; text-wrap: balance; }
.pb a { display: inline-flex; align-items: center; min-height: 56px; margin-top: 18px; padding: 0 28px; border-radius: 28px; background: var(--_type); color: #fff; font-size: 1.1875rem; font-weight: 700; text-decoration: none; }
.pb-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(40vw, 220px), 1fr)); gap: 24px; margin-top: 48px !important; }
.pb-list button { display: block; width: 100%; aspect-ratio: 1; padding: 0; border: 0; border-radius: 50%; background: none; cursor: pointer; }
.pb-list span { display: block; position: relative; width: 100%; height: 100%; border-radius: 50%; overflow: hidden; }
.pb-list img { position: absolute; left: 50%; top: 0; max-width: none; height: auto; }
.pb button:focus-visible, .pb a:focus-visible { outline: 4px solid var(--_type); outline-offset: 4px; }

/* The real badges */
.pb[data-live] { min-height: max(100svh, 640px); padding: 0; }
.pb-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; }
.pb[data-live] .pb-view img { position: absolute; width: 1px; height: 1px; opacity: 0; }
.pb[data-live] .pb-copy { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: max-content; max-width: 92vw; pointer-events: none; }
.pb[data-live] .pb-copy a { pointer-events: auto; }
.pb[data-live] .pb-copy p { width: 0; min-width: 100%; min-height: 1.3em; }
.pb[data-live] .pb-list { position: static; margin: 0 !important; }
.pb[data-live] .pb-list button { position: absolute; left: 0; top: 0; cursor: grab; touch-action: pan-y; }
.pb[data-live] .pb-list button:active { cursor: grabbing; }
.pb[data-live] .pb-list span { opacity: 0; pointer-events: none; }

@media (max-aspect-ratio: 19/20) {
  .pb[data-live] h2 { width: min-content; margin-inline: auto; font-size: min(18.5vw, 10svh); }
  .pb p { font-size: 1.25rem; }
  .pb[data-live] .pb-copy { width: 88vw; }
  .pb[data-live] .pb-copy p { width: auto; min-height: 2.6em; }
}
`;export{e as default};