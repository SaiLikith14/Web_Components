var e=`/* Holo Collectible. Everything is scoped under .hc. The card fills the width of its parent, at 5 to 7.
   Prefer your own typefaces? Delete the import and set --hc-display and --hc-text on .hc or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@1,6..96,500&family=Instrument+Sans:wght@500;600&display=swap');

.hc {
  --_display: var(--hc-display, 'Bodoni Moda', 'Bodoni 72', Didot, serif);
  --_text: var(--hc-text, 'Instrument Sans', ui-sans-serif, system-ui, sans-serif);
  --_ink: var(--hc-ink, #f4f3ee);
  position: relative;
  width: 100%;
  max-width: 460px;
  aspect-ratio: 5 / 7;
  container-type: inline-size;
  perspective: 1100px;
  color: var(--_ink);
  font-family: var(--_text);
  touch-action: pan-y;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.hc *, .hc *::before { box-sizing: border-box; }
.hc :where(h3, p, dl, dd, dt) { margin: 0; }

/* The shadow on the table swings the other way as the card leans */
.hc::before { content: ''; position: absolute; inset: 7% 6% -3%; border-radius: 6cqi; background: rgb(0 0 0 / 0.5); filter: blur(7cqi); transform: translateX(calc(var(--hc-lean, 0) * -9%)) scaleX(calc(1 - 0.8 * var(--hc-lean, 0) * var(--hc-lean, 0))); }

.hc-body { position: absolute; inset: 0; transform-style: preserve-3d; will-change: transform; }
.hc-print, .hc-face { position: absolute; inset: 0; border-radius: 5cqi; overflow: hidden; }
.hc-print { background: var(--hc-stock); }
.hc-print canvas { display: block; width: 100%; height: 100%; }
.hc-face { display: flex; flex-direction: column; justify-content: flex-end; gap: 3.2cqi; padding: 7.5cqi 8cqi 7.8cqi; backface-visibility: hidden; transform: translateZ(1px); }
.hc-back { justify-content: space-between; padding: 12cqi 12cqi 13cqi; transform: rotateY(180deg) translateZ(1px); }

.hc-head { display: flex; align-items: baseline; justify-content: space-between; gap: 4cqi; }
.hc-name, .hc-back-name { font: italic 500 calc(9.4cqi * var(--hc-fit, 1))/1 var(--_display); letter-spacing: -0.015em; font-variation-settings: 'opsz' 20; }
.hc-back-name { font-size: calc(15cqi * var(--hc-fit, 1)); line-height: 0.92; overflow-wrap: anywhere; }
.hc-number { flex: none; font-size: 4cqi; font-weight: 600; font-variant-numeric: tabular-nums; }
.hc-facts { display: flex; justify-content: space-between; gap: 4cqi; }
.hc-facts dt { font-size: max(3cqi, 11px); font-weight: 500; opacity: 0.74; }
.hc-facts dd { font-size: 3.7cqi; font-weight: 600; white-space: nowrap; }
.hc-story { font-size: max(4.3cqi, 14px); line-height: 1.45; font-weight: 500; text-wrap: pretty; }

/* One invisible button over the whole card: press to turn, drag to spin */
.hc-turn { position: absolute; inset: 0; width: 100%; border: 0; border-radius: 5cqi; background: none; cursor: grab; }
.hc-turn:active { cursor: grabbing; }
.hc-turn:focus-visible { outline: 3px solid var(--hc-focus, currentColor); outline-offset: 8px; }

/* No WebGL: a printed card with a plain foil edge */
.hc-print[data-flat] { border: 4cqi solid #c9ccc8; background: radial-gradient(circle at 50% 38%, #4d6a5c, var(--hc-stock) 58%); }
.hc-print[data-flat] img { width: 100%; height: 72%; object-fit: cover; }
`;export{e as default};