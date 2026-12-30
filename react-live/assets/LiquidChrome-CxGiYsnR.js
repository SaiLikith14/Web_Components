var e=`/* Liquid Chrome. Everything is scoped under .lc, so it cannot touch the rest of your site.
   Prefer your own typeface? Delete the import and set --lc-display and --lc-text on .lc or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..100,400..900&display=swap');

.lc {
  --_display: var(--lc-display, 'Anybody', 'Arial Narrow', sans-serif);
  --_text: var(--lc-text, 'Anybody', ui-sans-serif, system-ui, sans-serif);
  position: relative;
  isolation: isolate;
  container-type: inline-size;
  min-height: 100svh;
  display: grid;
  overflow: clip;
  background: var(--lc-ground);
  color: var(--lc-ink);
  font-family: var(--_text);
  font-stretch: 88%;
  -webkit-tap-highlight-color: transparent;
}
.lc *, .lc *::before, .lc *::after { box-sizing: border-box; }
.lc :where(h1, p, fieldset, legend) { margin: 0; padding: 0; border: 0; }

/* The metal hangs in front of the headline and drops its shadow on it */
.lc-metal { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.lc-metal canvas { display: block; width: 100%; height: 100%; }

.lc-body {
  --_unit: min(1cqi, 17.6px); /* stops growing with the 1760px column */
  display: grid;
  grid-template: minmax(0, 1fr) auto / minmax(0, 1fr);
  gap: clamp(20px, 4svh, 48px);
  width: 100%;
  max-width: 1760px;
  margin-inline: auto;
  padding: clamp(20px, 3.4cqi, 56px);
}

.lc-title {
  grid-area: 1 / 1;
  align-self: center;
  /* The longest line decides the size, and the window height has a say as well */
  font: 900 min(calc(147 * var(--_unit) / var(--lc-chars)), calc(84svh / var(--lc-lines)), 24rem) / 0.8 var(--_display);
  font-stretch: 62%;
  letter-spacing: -0.012em;
  text-transform: uppercase;
  user-select: none;
  cursor: grab;
}
.lc-title:active { cursor: grabbing; }
.lc-line { display: block; width: fit-content; white-space: nowrap; }

.lc-spot { grid-area: 1 / 1; justify-self: end; align-self: center; width: min(50cqi, 84svh); aspect-ratio: 1; margin-right: -3.5cqi; pointer-events: none; }

.lc-foot { position: relative; z-index: 3; display: flex; justify-content: space-between; align-items: end; gap: 24px 48px; }
.lc-offer { display: flex; align-items: center; gap: 20px 32px; }
.lc-text { max-width: 25em; font-size: 1.125rem; line-height: 1.4; font-weight: 500; text-wrap: pretty; }
.lc-cta, .lc-split, .lc-finishes label { display: inline-flex; align-items: center; min-height: 48px; white-space: nowrap; font: 700 1.0625rem/1 var(--_text); cursor: pointer; }
.lc-cta { flex: none; min-height: 60px; padding-inline: 28px; background: var(--lc-ink); color: var(--lc-ground); text-decoration: none; transition: transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.lc-cta:active { transform: scale(0.97); }

.lc-play { display: flex; align-items: center; gap: 8px 28px; }
.lc-finishes { display: flex; gap: 20px; min-width: 0; }
.lc-finishes legend { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.lc-finishes label { gap: 10px; }
.lc-finishes input { appearance: none; width: 28px; height: 28px; margin: 0; border-radius: 50%; border: 2px solid var(--lc-ink); background: linear-gradient(160deg, #fff 8%, var(--lc-swatch) 34%, color-mix(in oklab, var(--lc-swatch), #000 78%) 52%, var(--lc-swatch) 62%, #fff 92%); cursor: pointer; }
.lc-finishes input:checked + span { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 6px; }
.lc-split { padding: 0; border: 0; background: none; color: inherit; text-align: right; }
@media (hover: hover) {
  .lc-cta:hover { transform: translateY(-2px); }
  .lc-split:hover, .lc-finishes label:hover span { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 6px; }
}
.lc :is(a, button, input):focus-visible { outline: 3px solid var(--lc-ink); outline-offset: 4px; }

/* No WebGL: a still ring of brushed metal in the same place */
.lc-flat { position: absolute; right: 5cqi; top: 16%; width: min(34cqi, 56svh); aspect-ratio: 1; border-radius: 50%; background: conic-gradient(from 20deg, #fff, var(--lc-tint) 8%, #111 17%, var(--lc-tint) 25%, #fff 34%, #222 46%, var(--lc-ground) 55%, #fff 66%, #111 78%, var(--lc-tint) 90%, #fff); mask: radial-gradient(closest-side, transparent 56%, #000 57% 99%, transparent); }

@container (max-width: 1100px) {
  .lc-foot { flex-direction: column; align-items: stretch; }
  .lc-play { justify-content: space-between; }
}
@container (max-width: 900px) {
  .lc-body { gap: 16px; }
  .lc-title { align-self: start; font-size: min(calc(228cqi / var(--lc-chars)), 21svh); }
  .lc-spot { align-self: end; justify-self: center; width: min(96cqi, 50svh); margin: calc(var(--lc-lines) * 15cqi) 0 0; }
  .lc-offer { justify-content: space-between; }
}
@container (max-width: 600px) {
  .lc-offer { flex-direction: column; align-items: stretch; }
  .lc-text { font-size: 1rem; }
  .lc-cta { justify-content: center; }
  .lc-play { flex-wrap: wrap; }
  .lc-finishes { flex-wrap: wrap; gap: 0 14px; }
}
@media (prefers-reduced-motion: reduce) { .lc-cta { transition: none; } .lc-cta:hover, .lc-cta:active { transform: none; } }
`;export{e as default};