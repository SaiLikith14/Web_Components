var e=`/* Folded Questions. Everything is scoped under .fq.
   Prefer your own typeface? Delete the import and set --fq-font on .fq or any parent. Pick a variable font with a width axis to keep the swelling letters. */
@import url('https://fonts.googleapis.com/css2?family=Roboto+Serif:opsz,wdth,wght@8..144,50..150,100..900&display=swap');

.fq {
  --_pad: max(18px, 4vw);
  position: relative;
  isolation: isolate;
  min-height: 100svh;
  overflow: clip;
  background: #17130a;
  color: var(--fq-ink);
  font: 400 1.125rem/1.5 var(--fq-font, 'Roboto Serif', Georgia, serif);
  -webkit-tap-highlight-color: transparent;
}
.fq, .fq * { box-sizing: border-box; }
.fq :where(h2, h3, p) { margin: 0; }

/* Thin directory paper: colour, long fibres and a fine grain */
.fq-head, .fq-row, .fq-real, .fq-strip, .fq-end {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='500'%3E%3Cfilter id='g' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.05 .19' numOctaves='3' seed='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .25 0 0 0 0 .16 0 0 0 0 0 .24 0 0 0 -.078'/%3E%3C/filter%3E%3Crect width='500' height='500' filter='url(%23g)'/%3E%3C/svg%3E") 0 0 / 500px, var(--fq-paper);
}
.fq-head { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 22rem); align-items: end; gap: 24px 48px; padding: clamp(28px, 6svh, 72px) var(--_pad) clamp(28px, 6svh, 64px); }
.fq h2 { font-size: clamp(3.5rem, 11.4vw, 12rem); line-height: 0.8; letter-spacing: -0.045em; font-variation-settings: 'opsz' 144, 'wdth' 62, 'wght' 800; text-wrap: balance; }
.fq-head p { text-wrap: pretty; }

.fq-row { position: relative; z-index: 1; border-top: 3px solid var(--fq-ink); }
.fq h3 { font: inherit; }
.fq-row button { display: grid; grid-template-columns: minmax(0, 1fr) 40px; align-items: center; gap: 20px; width: 100%; min-height: 76px; padding: 14px var(--_pad); border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
/* --p runs from 0 (folded) to 1 (open): the letters grow wider and heavier with it */
.fq-ask { font-size: clamp(1.5rem, 3.1vw, 3.25rem); line-height: 1.04; letter-spacing: -0.03em; font-variation-settings: 'opsz' 60, 'wdth' calc(62 + 40 * var(--p, 0)), 'wght' calc(380 + 420 * var(--p, 0)); text-wrap: balance; }
.fq-sign { position: relative; width: 40px; height: 40px; }
.fq-sign::before, .fq-sign::after { content: ''; position: absolute; left: 0; top: 17px; width: 40px; height: 6px; background: currentColor; }
.fq-sign::after { transform: rotate(calc(90deg * (1 - var(--p, 0)))); }
.fq-row button:focus-visible { outline: 4px solid var(--fq-ink); outline-offset: -10px; }
@media (hover: hover) { .fq-row button:hover .fq-ask { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 0.14em; } }

/* The folded sheet */
.fq-fold { position: relative; }
.fq-fold[data-live] { overflow: clip; overflow-clip-margin: 0; }
.fq-real { position: relative; }
.fq-fold[data-moving] > .fq-real { position: absolute; inset: 0 0 auto; visibility: hidden; }
.fq-strips { position: absolute; inset: 0; perspective: 1500px; perspective-origin: 50% 0; pointer-events: none; }
.fq-strip { position: absolute; left: 0; right: 0; top: 0; overflow: hidden; transform-origin: 50% 0; backface-visibility: hidden; will-change: transform; }
.fq-strip > .fq-copy { position: absolute; left: 0; right: 0; background: none; }
.fq-strip::after { content: ''; position: absolute; inset: 0; background: rgb(35 20 0); opacity: var(--_shade, 0); }
.fq-strip[data-lit]::after { background: #fffbe0; }
/* Creases stay in the paper when it lies flat */
.fq-real::after, .fq-copy::after { content: ''; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(transparent calc(100% - 13px), rgb(60 35 0 / 0.13) calc(100% - 1px), rgb(255 255 240 / 0.55)) 0 0 / 100% calc(100% / var(--_folds, 4)); }

.fq-answer { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); align-items: start; gap: 28px clamp(32px, 5vw, 88px); padding: 10px var(--_pad) 52px; }
.fq-answer:not(:has(.fq-print)) { grid-template-columns: minmax(0, 1fr); }
.fq-text { font-size: clamp(1.125rem, 1.35vw, 1.375rem); line-height: 1.5; }
.fq-text > p + p { margin-top: 1em; }
.fq-text > p:first-child { font-size: 1.32em; line-height: 1.34; font-variation-settings: 'opsz' 30, 'wdth' 88, 'wght' 420; text-wrap: pretty; }
.fq-text a { display: inline-block; padding-block: 10px; color: inherit; font-weight: 700; text-underline-offset: 5px; text-decoration-thickness: 2px; }
.fq-text a:focus-visible, .fq-end a:focus-visible { outline: 3px solid var(--fq-ink); outline-offset: 3px; }

/* A photo printed in one black, with a coarse screen */
.fq-print { position: relative; aspect-ratio: 3 / 2; margin: 0; overflow: hidden; isolation: isolate; mix-blend-mode: multiply; filter: contrast(9) grayscale(1); background: #fff; }
.fq-print img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: brightness(1.08) contrast(0.78) blur(0.6px); }
.fq-print::after { content: ''; position: absolute; inset: -50%; background: radial-gradient(circle at center, #000, #fff 74%) 0 0 / 5.6px 5.6px; mix-blend-mode: hard-light; opacity: 0.5; transform: rotate(33deg); }

.fq-end { position: relative; z-index: 1; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px 48px; min-height: 180px; padding: 40px var(--_pad) 48px; border-top: 3px solid var(--fq-ink); }
.fq-end p { max-width: 24em; font-size: 1.375rem; line-height: 1.3; }
.fq-end a { display: inline-flex; align-items: center; min-height: 64px; padding: 0 32px 2px; background: var(--fq-ink); color: var(--fq-paper); font-size: 1.25rem; font-weight: 700; text-decoration: none; }
@media (hover: hover) { .fq-end a:hover { background: #000; text-decoration: underline; text-underline-offset: 5px; } }

@media (max-width: 760px) {
  .fq-head, .fq-answer { grid-template-columns: minmax(0, 1fr); }
  .fq-ask { font-variation-settings: 'opsz' 40, 'wdth' 74, 'wght' calc(420 + 330 * var(--p, 0)); }
  .fq-sign { scale: 0.75; }
  .fq-end a { width: 100%; justify-content: center; }
}
`;export{e as default};