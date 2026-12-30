var e=`/* Long Zoom. Everything is scoped under .lz.
   Prefer your own typefaces? Delete the import and set --lz-display and --lz-text on .lz or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Gilda+Display&family=Albert+Sans:wght@400;600&display=swap');

.lz {
  --_pad: max(20px, 3.2vw);
  position: relative;
  background: #000;
  color: var(--lz-ink);
  font: 400 1.125rem/1.45 var(--lz-text, 'Albert Sans', 'Helvetica Neue', Arial, sans-serif);
  -webkit-tap-highlight-color: transparent;
}
.lz, .lz * { box-sizing: border-box; }
.lz :where(h1, h2, p) { margin: 0; }
.lz a { color: inherit; }
.lz a:focus-visible { outline: 3px solid var(--lz-ink); outline-offset: 5px; }

/* Without script, or when motion is unwelcome: one full photo after the other */
.lz-stage { position: relative; }
.lz-scene { position: relative; display: grid; grid-template-rows: 1fr auto; min-height: 100svh; padding: 96px var(--_pad) 40px; overflow: hidden; isolation: isolate; }
.lz-scene > img { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; object-fit: cover; }
.lz-scene::after { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(rgb(0 0 0 / 0.35), transparent 40% 55%, rgb(0 0 0 / 0.6)); }
.lz-view, .lz-meter, .lz-hint { display: none; }

.lz-top { position: absolute; z-index: 3; inset: 0 0 auto; display: flex; justify-content: space-between; padding: 14px var(--_pad); }
.lz-top a { display: inline-flex; align-items: center; min-height: 48px; font-weight: 600; text-decoration: none; }
.lz-top a:last-child:not(.lz-brand) { text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 1px; }
@media (hover: hover) { .lz-top a:hover { text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 2px; } }

.lz-words { display: flex; flex-direction: column; justify-content: space-between; font: 400 clamp(3.25rem, 9.4vw, 11rem) / 0.94 var(--lz-display, 'Gilda Display', Georgia, serif); letter-spacing: -0.035em; }
.lz-word { display: block; width: fit-content; max-width: 100%; text-wrap: balance; text-shadow: 0 0 0.6em rgb(0 0 0 / 0.45); will-change: transform; }
.lz-word b { display: inline-block; font-weight: inherit; white-space: nowrap; }
.lz-word i { display: inline-block; font-style: normal; }
.lz-word + .lz-word { align-self: end; text-align: right; }
.lz-foot { display: grid; justify-items: start; gap: 18px; padding-top: 28px; }
.lz-foot p { max-width: 21em; font-size: 1.25rem; line-height: 1.4; text-shadow: 0 0 14px rgb(0 0 0 / 0.7); text-wrap: pretty; }
.lz-foot small { margin-top: -8px; font-size: 0.9375rem; }
.lz-go { display: inline-flex; align-items: center; min-height: 64px; padding: 0 34px; background: var(--lz-ink); font-size: 1.1875rem; font-weight: 600; text-decoration: none; }
.lz a.lz-go { color: #1d0f06; }
@media (hover: hover) { .lz a.lz-go:hover { background: #fff; } }

/* The fall */
.lz[data-live]:not([data-begun]) :is(.lz-word, .lz-foot, .lz-meter, .lz-hint) { opacity: 0; }
.lz[data-begun] :is(.lz-top, .lz-meter) { animation: lz-in 900ms 1500ms backwards; }
@keyframes lz-in { from { opacity: 0; translate: 0 14px; } }
.lz[data-live] .lz-hint::after { content: ''; display: block; width: 1px; height: 28px; margin: 10px auto 0; background: currentColor; transform-origin: 0 0; animation: lz-fall 1.8s cubic-bezier(0.7, 0, 0.2, 1) infinite; }
@keyframes lz-fall { 0% { transform: scaleY(0); } 50% { transform: scaleY(1); transform-origin: 0 0; } 51% { transform-origin: 0 100%; } 100% { transform: scaleY(0); transform-origin: 0 100%; } }
.lz[data-live] { height: var(--_long); }
.lz[data-live] .lz-stage { position: sticky; top: 0; height: 100svh; overflow: hidden; }
.lz[data-live] .lz-view { display: block; position: absolute; inset: 0; }
.lz-view canvas { display: block; width: 100%; height: 100%; }
.lz[data-live] .lz-scene { position: absolute; inset: 0; min-height: 0; isolation: auto; }
.lz[data-live] .lz-scene[data-on='false'] { pointer-events: none; }

.lz[data-live] .lz-scene > img { will-change: transform, opacity; }
.lz[data-drawn] .lz-scene > img { opacity: 0; }
.lz[data-live] .lz-scene::after { display: none; }
.lz[data-live] :is(.lz-words, .lz-foot, .lz-meter, .lz-hint) { position: relative; z-index: 2; }
.lz[data-live] .lz-scene > img[data-disc] { object-fit: contain; }
.lz[data-live] .lz-meter { display: block; position: absolute; right: var(--_pad); bottom: 40px; font: 400 clamp(1.5rem, 2.4vw, 2.5rem) / 1 var(--lz-display, 'Gilda Display', Georgia, serif); font-variant-numeric: tabular-nums; text-shadow: 0 0 14px rgb(0 0 0 / 0.7); }
.lz[data-live] .lz-hint { display: block; position: absolute; left: 50%; bottom: 40px; translate: -50% 0; font-weight: 600; pointer-events: none; }

@media (max-width: 760px) {
  .lz-words { font-size: clamp(3rem, 15.5vw, 6.5rem); }
  .lz[data-live] .lz-scene { padding-top: 84px; padding-bottom: 76px; }
  .lz[data-live] .lz-meter { right: auto; left: var(--_pad); bottom: 28px; }
  .lz[data-live] .lz-hint { left: auto; right: var(--_pad); bottom: 28px; translate: none; }
  .lz[data-live] .lz-hint::after { position: absolute; right: -14px; bottom: 0; margin: 0; }
  .lz-go { width: 100%; justify-content: center; }
  .lz-foot { justify-items: stretch; }
}
`;export{e as default};