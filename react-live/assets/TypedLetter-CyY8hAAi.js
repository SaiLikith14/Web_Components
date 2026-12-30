var e=`/* Typed Letter. Everything is scoped under .tl.
   Prefer your own typefaces? Delete the import and set --tl-display and --tl-type on .tl or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Arvo:wght@400;700&family=Special+Elite&display=swap');

/* --_u is the width of the photo. Everything on the machine is measured in it. */
.tl { --_pad: max(20px, 3.4vw); --_u: min(max(100svh, 640px) * 1.05, 68vw); position: relative; display: flex; align-items: center; min-height: max(100svh, 640px); background: linear-gradient(#ebe4d4, #efe9da 42%, #f5efe3 62%, #f9f5ea 80%, #f4f0e4); color: #24261a; font: 400 1.375rem/1.45 var(--tl-display, 'Arvo', Rockwell, Georgia, serif); overflow: clip; isolation: isolate; }
.tl, .tl * { box-sizing: border-box; }
.tl :where(h2, p) { margin: 0; }
.tl-words { position: relative; z-index: 1; width: min(33%, 620px); min-width: 330px; padding-left: var(--_pad); }
.tl h2 { font-size: clamp(2.75rem, 5vw, 5.75rem); font-weight: 700; line-height: 0.98; letter-spacing: -0.045em; }
.tl h2 + p { margin-top: 0.9em; }
.tl form { margin-top: 1.5em; }
.tl label { display: block; margin-bottom: 8px; font-size: 1.0625rem; font-weight: 700; }
.tl-field { display: flex; border: 3px solid #24261a; background: #fffef4; }
.tl input { flex: 1; min-width: 0; height: 58px; padding: 6px 14px 0; border: 0; border-radius: 0; outline: 0; background: none; color: #a51d12; font: 400 1.25rem/1 var(--tl-type, 'Special Elite', 'Courier New', monospace); }
.tl-field:focus-within { outline: 3px solid #6d7f22; outline-offset: 3px; }
.tl button { min-width: 84px; padding: 0 20px; border: 0; border-radius: 0; background: #24261a; color: #fffef4; font: 700 1.125rem/1 var(--tl-display, 'Arvo', Rockwell, Georgia, serif); cursor: pointer; transition: background-color 160ms; }
.tl button:focus-visible { outline: 3px solid #fffef4; outline-offset: -7px; }
.tl button:disabled { cursor: default; opacity: 0.75; }
@media (hover: hover) { .tl button:not(:disabled):hover { background: #56671a; } }
.tl .tl-note { min-height: 1.5em; margin-top: 12px; font-size: 1.0625rem; }

.tl-machine { position: absolute; z-index: 0; bottom: calc(var(--_u) * 0.012); left: calc(100% - var(--_u) * 0.93); width: var(--_u); height: calc(var(--_u) * 0.925); user-select: none; touch-action: manipulation; }
.tl-all { position: absolute; top: calc(var(--_u) * -0.42); left: 0; width: 100%; height: calc(var(--_u) * 1.51125); }
.tl-all > * { position: absolute; }
.tl-wall, .tl-patch, .tl-body, .tl-steel, .tl-keys b { background-image: var(--_photo); background-size: var(--_u) auto; background-repeat: no-repeat; }
.tl-wall { inset: 0; -webkit-mask-image: linear-gradient(90deg, #0000, #000 11%, #000 91%, #0000), linear-gradient(#0000, #000 16%); mask-image: linear-gradient(90deg, #0000, #000 11%, #000 91%, #0000), linear-gradient(#0000, #000 16%); -webkit-mask-composite: source-in; mask-composite: intersect; }
.tl:not([data-live]) :is(.tl-patch, .tl-behind, .tl-body, .tl-arm, .tl-keys) { display: none; }
/* clean wall from higher up covers the carriage that is part of the photo */
.tl-patch { top: calc(var(--_u) * 0.36); left: 0; width: 100%; height: calc(var(--_u) * 0.575); background: linear-gradient(#ece4d4, #ece5d5 45%, #f0eadd 85%, #f3ede1); -webkit-mask-image: linear-gradient(90deg, #0000, #000 4%, #000 82%, #0000 90%), linear-gradient(#0000, #000 10%, #000 90.6%, #0000); mask-image: linear-gradient(90deg, #0000, #000 4%, #000 82%, #0000 90%), linear-gradient(#0000, #000 10%, #000 90.6%, #0000); -webkit-mask-composite: source-in; mask-composite: intersect; }
/* the case hides everything below its upper edge */
.tl-behind { inset: 0; clip-path: inset(-100% -100% calc(100% - var(--_u) * 0.881) -100%); }
.tl-carriage { position: absolute; inset: 0; translate: calc(var(--_u) * var(--_x, 0)) 0; }
.tl[data-slide='no'] .tl-carriage { transition: translate 60ms linear; }
.tl[data-slide=''] .tl-carriage { transition: translate 400ms cubic-bezier(0.5, 0, 0.3, 1.12); }
.tl-roller { position: absolute; top: calc(var(--_u) * 0.832); left: calc(var(--_u) * 0.24); width: calc(var(--_u) * 0.52); height: calc(var(--_u) * 0.075); border-radius: 4px; background: linear-gradient(#26241d, #59554a 18%, #2b2922 45%, #0e0d0a); }
.tl-steel { position: absolute; inset: 0; filter: drop-shadow(0 6px 6px #4a3c1c40); clip-path: polygon(5.05% 55.05%, 9% 53.3%, 10.5% 53.2%, 12.8% 53.4%, 20% 55.1%, 23.3% 55.8%, 23.4% 54.8%, 29.4% 54.9%, 29.4% 60%, 20.2% 60%, 20.1% 57.6%, 19.6% 56.7%, 18.6% 55.8%, 16% 54.85%, 12.7% 54.35%, 10% 54.75%, 6.8% 56.1%, 5.6% 55.8%, 5.05% 55.05%, 29.4% 60%, 73.8% 60%, 74% 54.8%, 75.7% 55.4%, 76.5% 55.3%, 78% 55.5%, 78% 57.05%, 76.5% 57.2%, 76.5% 57.55%, 79% 57.6%, 79.7% 58.3%, 79.7% 60%, 73.8% 60%, 29.4% 60%); }
.tl-paper { position: absolute; top: 0; left: calc(var(--_u) * 0.293); width: calc(var(--_u) * 0.449); height: calc(var(--_u) * 0.96); overflow: clip; overflow-clip-margin: 30px; }
.tl-paper > div { position: absolute; top: calc(var(--_u) * (0.838 - var(--_line, 0) * 0.0355)); left: 0; width: 100%; height: calc(var(--_u) * 0.6); font: 400 calc(var(--_u) * 0.0272)/1 var(--tl-type, 'Special Elite', 'Courier New', monospace); color: #23221d; transition: top 260ms cubic-bezier(0.3, 0, 0.3, 1.2); }
.tl-paper > div::before { content: ''; position: absolute; inset: calc(var(--_u) * -0.075) 0 0; background: linear-gradient(90deg, #0000 92%, #b8a87a26), linear-gradient(100deg, #fdfbee, #fffff5 38%, #fdfcee); box-shadow: calc(var(--_u) * 0.008) calc(var(--_u) * 0.006) calc(var(--_u) * 0.014) #5b4c2a52, 0 0 1px #6b5b3277; }
.tl-paper span { position: absolute; width: calc(var(--_u) * 0.0157); text-align: center; white-space: pre; }
.tl-paper .tl-red { color: #b32116; }
.tl-body { inset: 0; clip-path: polygon(19.3% 61.5%, 19.95% 58.9%, 21% 58.15%, 22.5% 57.98%, 32% 57.98%, 32.7% 58.4%, 41.5% 58.44%, 45% 57.85%, 47.4% 57.45%, 50% 57.32%, 52.6% 57.42%, 55% 57.75%, 58% 58.15%, 60.4% 58.42%, 66% 58.42%, 67% 58%, 78.6% 58%, 79.6% 58.75%, 80.6% 61.5%, 80.6% 70%, 19.3% 70%); }
.tl-arm { top: calc(var(--_u) * 0.855); left: calc(var(--_u) * 0.494); width: calc(var(--_u) * 0.011); height: calc(var(--_u) * 0.08); border-radius: 2px 2px 0 0; background: linear-gradient(90deg, #55524a, #e9e5d8 45%, #77736a); transform-origin: 50% 100%; opacity: 0; }
.tl-keys { inset: 0; }
.tl-keys i { position: absolute; border-radius: 22% / 24%; background: #14120d; overflow: hidden; }
.tl-keys b { position: absolute; inset: 0; border-radius: inherit; }

.tl[data-live='']:not([data-begun]) .tl-paper > div { top: calc(var(--_u) * 0.93); }

@media (max-width: 1023px), (max-aspect-ratio: 19/20) {
  .tl { --_u: min(117vw, 1000px); display: block; min-height: 0; background: linear-gradient(#e6decc, #ebe4d4 45%, #f5efe3 72%, #f9f5ea 88%, #f4f0e4); font-size: 1.1875rem; }
  .tl-words { width: auto; min-width: 0; max-width: 620px; padding: clamp(36px, 7svh, 72px) var(--_pad) 0; }
  .tl h2 { font-size: clamp(2.75rem, 12vw, 5.5rem); }
  .tl form { margin-top: 1.2em; }
  .tl-machine { position: relative; bottom: auto; left: 50%; margin: 12px 0 0 calc(var(--_u) * -0.5); }
}
@media (prefers-reduced-motion: reduce) { .tl * { transition: none !important; } }
`;export{e as default};