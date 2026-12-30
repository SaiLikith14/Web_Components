var e=`/* Day Reel. Everything is scoped under .dr.
   Prefer your own typefaces? Delete the import and set --dr-display and --dr-text on .dr or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Paytone+One&family=Red+Hat+Text:wght@500;700&display=swap');

.dr { --_ink: #7c1f14; --_face: var(--dr-display, 'Paytone One', 'Arial Rounded MT Bold', sans-serif); position: relative; background: #1a120e; color: #fff6e6; font: 500 1.125rem/1.42 var(--dr-text, 'Red Hat Text', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.dr, .dr * { box-sizing: border-box; }
.dr :where(h2, h3, p, ol) { margin: 0; padding: 0; }
.dr ol { list-style: none; }
.dr-stage { position: relative; padding: clamp(28px, 6svh, 64px) max(20px, 3.6vw); }
.dr-head { max-width: 40rem; }
.dr h2 { font: 400 clamp(3rem, 6.6vw, 8rem)/0.98 var(--_face); letter-spacing: -0.02em; text-wrap: balance; }
.dr-head p { max-width: 21em; margin-top: 18px; font-size: 1.25rem; text-wrap: pretty; }
.dr-head a { display: inline-flex; align-items: center; min-height: 56px; margin-top: 24px; padding: 0 30px; border-radius: 28px; background: #ffd23c; color: #3a0f08; font-size: 1.125rem; font-weight: 700; text-decoration: none; transition: background-color 180ms; }
.dr-head a:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
@media (hover: hover) { .dr-head a:hover { background: #fff6e6; } }
.dr-wall, .dr-card, .dr-shine, .dr-turn { display: none; }

/* The still version: a page of slides */
.dr-stage { display: flex; flex-direction: column; gap: 48px; }
.dr-tilt { order: 2; }
.dr ol { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr)); gap: 36px 24px; }
.dr-window img { display: block; width: 100%; aspect-ratio: 4 / 3; border-radius: 14px; object-fit: cover; }
.dr h3 { margin-top: 14px; font: 400 2rem/1.1 var(--_face); }

/* The reel */
.dr[data-live] .dr-stage { position: sticky; top: 0; display: block; height: 100vh; height: max(100svh, 560px); overflow: clip; }
.dr[data-live] .dr-wall { display: block; position: absolute; left: -12%; top: -12%; width: 12.4%; height: 12.4%; transform: scale(10); transform-origin: 0 0; will-change: transform; }
.dr-wall img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: blur(4.6px) saturate(1.35) brightness(0.62); opacity: 0; transition: opacity 700ms; }
.dr-wall img[data-on='true'] { opacity: 1; }
.dr[data-live] .dr-head { position: absolute; z-index: 3; left: max(20px, 3.6vw); top: clamp(28px, 7svh, 72px); bottom: calc(clamp(24px, 5svh, 48px) + 78px); display: flex; flex-direction: column; align-items: flex-start; width: 31vw; pointer-events: none; }
.dr[data-live] .dr-head p { max-width: min(15em, 21vw); }
.dr[data-live] .dr-head a { margin-top: auto; pointer-events: auto; }
.dr[data-live] h2 { font-size: clamp(2.5rem, min(5.5vw, 11svh), 8rem); }

.dr[data-live] .dr-tilt { position: absolute; left: var(--_x, 60%); top: var(--_y, 120%); width: 0; height: 0; transform-style: flat; touch-action: pan-y; }
.dr[data-live] .dr-reel { position: absolute; left: calc(var(--_rim) * -1); top: calc(var(--_rim) * -1); width: calc(var(--_rim) * 2); height: calc(var(--_rim) * 2); will-change: transform; }
.dr[data-live] .dr-card { display: block; position: absolute; inset: 0; border-radius: 50%; background: radial-gradient(#0000 9.5%, #b9ab91 9.6%, #f6eedc 10.6%, #efe5cf 60%, #f8f1e1 97%, #d8cbb0 99.6%); -webkit-mask: radial-gradient(#0000 9.5%, #000 9.65%); mask: radial-gradient(#0000 9.5%, #000 9.65%); }
.dr-card::before { content: ''; position: absolute; inset: 0.9%; border: 2px solid rgb(124 31 20 / 0.55); border-radius: 50%; }
.dr-card::after { content: ''; position: absolute; inset: 0; border-radius: 50%; opacity: 0.4; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.55 .8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .55 0 0 0 0 .45 0 0 0 0 .32 0 0 0 .75 -.24'/%3E%3C/filter%3E%3Crect width='260' height='260' filter='url(%23a)'/%3E%3C/svg%3E"); }
.dr-card i { position: absolute; left: calc(50% - var(--_w) * 0.011); top: 2.2%; width: calc(var(--_w) * 0.022); height: calc(var(--_w) * 0.13); border-radius: 99px; background: #2a1a12; box-shadow: inset 0 3px 4px rgb(0 0 0 / 0.7), 0 1px 0 #fff; transform-origin: 50% calc(var(--_rim) * 0.956); }
.dr-card svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.dr-card text { fill: var(--_ink); font: 400 5px var(--_face); }

.dr[data-live] ol { display: block; }
.dr[data-live] .dr-slide { position: absolute; left: calc(50% - var(--_w) / 2); top: calc(var(--_rim) - var(--_r) - var(--_w) * 0.375); width: var(--_w); height: calc(var(--_r) + var(--_w) * 0.375); transform: rotate(var(--_a)); transform-origin: 50% 100%; color: var(--_ink); text-align: center; pointer-events: none; }
.dr[data-live] .dr-window { position: relative; height: calc(var(--_w) * 0.75); border-radius: calc(var(--_w) * 0.05); background: #120b07; box-shadow: 0 0 0 calc(var(--_w) * 0.012) #fffaf0, 0 0 0 calc(var(--_w) * 0.016) rgb(124 31 20 / 0.35); overflow: hidden; pointer-events: auto; cursor: pointer; }
.dr[data-live] .dr-window img { height: 100%; aspect-ratio: auto; border-radius: 0; opacity: 0.42; filter: saturate(0.75) contrast(1.08); transition: opacity 300ms; will-change: opacity; user-select: none; }
.dr[data-live] .dr-window::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 calc(var(--_w) * 0.014) calc(var(--_w) * 0.03) rgb(0 0 0 / 0.75), inset 0 0 calc(var(--_w) * 0.07) rgb(0 0 0 / 0.35); }
.dr[data-live] .dr-slide[data-on='true'] img { filter: saturate(1.12) brightness(1.05); transition: none; }
.dr[data-live] .dr-slide[data-on='true'] .dr-window { cursor: default; }
.dr[data-live] h3 { margin-top: calc(var(--_w) * 0.052); font-size: calc(var(--_w) * 0.17); line-height: 1; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.dr[data-live] .dr-slide p { max-width: calc(var(--_w) * 0.5); margin: calc(var(--_w) * 0.02) auto 0; color: #35150e; font-size: clamp(1rem, calc(var(--_w) * 0.036), 1.375rem); line-height: 1.32; text-wrap: balance; }
.dr[data-live] .dr-shine { display: block; position: absolute; left: calc(var(--_rim) * -1); top: calc(var(--_rim) * -1); width: calc(var(--_rim) * 2); height: calc(var(--_rim) * 2); border-radius: 50%; pointer-events: none; background: linear-gradient(118deg, rgb(255 255 255 / 0.2) 18%, #0000 36%, rgb(40 14 4 / 0.14) 56%, rgb(40 14 4 / 0.34) 78%); box-shadow: 0 calc(var(--_w) * 0.04) calc(var(--_w) * 0.16) rgb(10 4 0 / 0.55); }

.dr[data-live] .dr-turn { display: flex; position: absolute; z-index: 3; left: max(20px, 3.6vw); bottom: clamp(24px, 5svh, 48px); gap: 10px; }
.dr-turn button { display: grid; place-items: center; width: 60px; height: 60px; padding: 0; border: 0; border-radius: 50%; background: #fff6e6; color: var(--_ink); cursor: pointer; transition: background-color 180ms, scale 120ms; }
.dr-turn button:active { scale: 0.92; }
.dr-turn button:focus-visible { outline: 3px solid #ffd23c; outline-offset: 3px; }
.dr-turn svg { width: 28px; fill: none; stroke: currentColor; stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; }
@media (hover: hover) { .dr-turn button:hover { background: #ffd23c; } }

@media (max-aspect-ratio: 17/20) {
  .dr[data-live] .dr-head { top: clamp(20px, 3svh, 44px); bottom: auto; width: auto; right: 20px; }
  .dr[data-live] h2 { font-size: min(11.4vw, 7svh); }
  .dr[data-live] .dr-head p { max-width: 21em; margin-top: 10px; font-size: 1.125rem; }
  .dr[data-live] .dr-head a { min-height: 50px; margin-top: 14px; padding: 0 24px; }
  .dr[data-live] .dr-turn { left: auto; right: 20px; top: calc(var(--_low) - 49px); bottom: auto; gap: 8px; }
  .dr[data-live] .dr-slide p { max-width: calc(var(--_w) * 0.62); font-size: clamp(1rem, calc(var(--_w) * 0.05), 1.375rem); }
  .dr-turn button { width: 48px; height: 48px; }
}
`;export{e as default};