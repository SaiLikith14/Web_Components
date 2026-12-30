var e=`/* Wax Seal. Everything is scoped under .ws.
   Prefer your own typefaces? Delete the import and set --ws-display and --ws-text on .ws or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Carme&family=Rufina:wght@700&display=swap');

.ws { --_display: var(--ws-display, 'Rufina', 'Bodoni MT', 'Didot', serif); position: relative; display: grid; grid-template: 1fr auto auto 1fr / minmax(0, 0.72fr) minmax(0, 1fr); column-gap: clamp(24px, 4vw, 80px); min-height: max(100svh, 640px); padding: clamp(28px, 6svh, 70px) max(22px, 5vw); background: var(--_table); color: #fff; font: 400 1.25rem/1.45 var(--ws-text, 'Carme', 'Segoe UI', Arial, sans-serif); overflow: clip; isolation: isolate; }
.ws, .ws * { box-sizing: border-box; }
.ws :where(h2, h3, p) { margin: 0; }
.ws-view { position: absolute; inset: 0; z-index: -1; }
.ws-view img { position: absolute; top: 12%; right: 2%; width: 56%; height: 76%; object-fit: contain; }
.ws-view canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 600ms; }
.ws[data-live] .ws-view img { opacity: 0; }
.ws[data-begun] .ws-view canvas { opacity: 1; }
.ws-words { grid-area: 2 / 1; }
.ws h2 { font: 700 clamp(2.75rem, 5.2vw, 6.25rem)/0.98 var(--_display); letter-spacing: -0.03em; text-wrap: balance; }
.ws-words p { max-width: 24em; margin-top: 1.1em; text-wrap: pretty; }
.ws-spot { grid-area: 1 / 2 / 5 / 3; margin: 0 -2vw 0 0; }
.ws-form { grid-area: 3 / 1; margin-top: clamp(22px, 4.6svh, 48px); min-height: 172px; }
.ws label { display: block; margin-bottom: 8px; }
.ws form > div { display: flex; gap: 8px; }
.ws input { flex: 1; min-width: 0; height: 62px; padding: 0 18px; border: 2px solid transparent; border-radius: 4px; background: #fff; color: #1c1413; font: inherit; }
.ws input::placeholder { color: #6d6260; }
.ws input:focus-visible { outline: 3px solid #ffb7c8; outline-offset: 2px; }
.ws input[aria-invalid='true'] { border-color: #e0202a; }
.ws button { flex: none; min-height: 62px; padding: 0 28px; border: 0; border-radius: 4px; background: #ffb7c8; color: #3c0710; font: 700 1.375rem/1 var(--_display); cursor: pointer; transition: background-color 160ms; }
.ws button[aria-disabled='true'] { cursor: progress; }
.ws button:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
@media (hover: hover) { .ws button:hover { background: #fff; } }
.ws-error { min-height: 1.45em; margin-top: 8px !important; color: #ffd3dc; }
.ws small { display: block; font-size: 1rem; }
.ws h3 { font: 700 clamp(2rem, 3vw, 3.25rem)/1.05 var(--_display); letter-spacing: -0.02em; outline: none; }
.ws h3 + p { margin: 0.4em 0 1em; }
.ws .ws-quiet { min-height: 52px; background: none; box-shadow: inset 0 0 0 2px #fff; color: #fff; font-size: 1.1875rem; }
@media (hover: hover) { .ws .ws-quiet:hover { background: #fff; color: #3c0710; } }

@media (max-width: 899px) {
  .ws { grid-template: auto auto auto / minmax(0, 1fr); align-content: space-between; font-size: 1.125rem; }
  .ws-words, .ws-form { grid-area: auto; }
  .ws-words p { margin-top: 0.7em; }
  .ws-spot { grid-area: auto; width: min(100%, 620px); height: auto; aspect-ratio: 1.32; margin: 8px auto; }
  .ws-form { margin: 0; }
  .ws-view img { top: 30%; right: 5%; width: 90%; height: 40%; }
}
@media (max-width: 479px) { .ws input { padding: 0 14px; } .ws button { padding: 0 18px; font-size: 1.1875rem; } }
`;export{e as default};