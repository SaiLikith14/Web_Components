var e=`@import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@500;700&display=swap');

.gg { --gg-side: clamp(20px, 2.8vw, 56px); position: relative; background: #1b3d52; color: #fff; font: 500 1.125rem/1.4 'Epilogue', 'Helvetica Neue', Arial, sans-serif; }
.gg *, .gg *::before { box-sizing: border-box; }
.gg :is(h2, p) { margin: 0; }
.gg-stage { position: relative; height: 100svh; min-height: 600px; overflow: hidden; background: linear-gradient(#17415c, #6695a3 55%, #f3bd7b 87%, #51362f 87%); }
.gg-sand { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
.gg-canvas, .gg-canvas canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.gg-still { position: absolute; left: 0; bottom: 13%; width: 100%; height: 66%; }
.gg[data-live] .gg-still { display: none; }

.gg-head { position: absolute; top: clamp(24px, 5svh, 56px); left: var(--gg-side); right: var(--gg-side); }
.gg h2 { max-width: 16em; font-weight: 500; font-size: clamp(1.375rem, 2.3vw, 2.5rem); line-height: 1.12; letter-spacing: -0.035em; text-wrap: balance; }
.gg-big { margin-top: clamp(14px, 3svh, 32px) !important; }
.gg-big strong { display: block; font-weight: 700; font-size: min(13.6vw, 25svh); line-height: 0.92; letter-spacing: -0.075em; margin-left: -0.05em; font-variant-numeric: tabular-nums; }
.gg-big span, .gg-small span { display: block; font-weight: 700; }
.gg-big span { margin-top: 10px; font-size: clamp(1.125rem, 1.5vw, 1.625rem); }
.gg-small { margin-top: clamp(12px, 2.6svh, 28px) !important; text-shadow: 0 1px 18px rgb(12 40 56 / 0.55); }
.gg-small strong { display: block; font-weight: 700; font-size: clamp(2rem, 4.4vw, 5rem); line-height: 1; letter-spacing: -0.06em; font-variant-numeric: tabular-nums; }
.gg-tip { position: absolute; top: 45%; left: 50%; z-index: 2; padding: 9px 14px; background: #fff; color: #2a1512; font-weight: 700; font-size: 1rem; line-height: 1.3; white-space: nowrap; transform: translateX(-50%); opacity: 0; transition: opacity 140ms, left 140ms; pointer-events: none; }
.gg-tip[data-on='yes'] { opacity: 1; }

.gg-foot { position: absolute; inset: auto var(--gg-side) clamp(14px, 2.4svh, 26px); display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 4px clamp(20px, 4vw, 72px); }
.gg-axis { display: flex; align-items: center; gap: 20px; min-height: 52px; font-weight: 700; cursor: grab; }
.gg-axis span { flex: none; min-width: 5.2em; font-variant-numeric: tabular-nums; }
.gg-axis input { flex: 1; min-width: 0; height: 52px; margin: 0; background: none; appearance: none; -webkit-appearance: none; cursor: inherit; touch-action: pan-y; }
.gg-axis input::-webkit-slider-runnable-track { height: 4px; background: linear-gradient(90deg, #ffb35c calc(var(--at, 1) * 100%), rgb(255 255 255 / 0.4) 0); }
.gg-axis input::-moz-range-track { height: 4px; background: linear-gradient(90deg, #ffb35c calc(var(--at, 1) * 100%), rgb(255 255 255 / 0.4) 0); }
.gg-axis input::-webkit-slider-thumb { -webkit-appearance: none; width: 26px; height: 26px; margin-top: -11px; border: 0; border-radius: 50%; background: #fff3dc; box-shadow: 0 0 22px 5px rgb(255 170 80 / 0.75); }
.gg-axis input::-moz-range-thumb { width: 26px; height: 26px; border: 0; border-radius: 50%; background: #fff3dc; box-shadow: 0 0 22px 5px rgb(255 170 80 / 0.75); }
.gg-axis input:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
.gg-foot a { display: inline-flex; align-items: center; justify-content: center; min-height: 56px; padding: 0 28px; background: #ffb35c; color: #2a1512; font-weight: 700; text-decoration: none; transition: background 160ms; }
.gg-foot a:hover { background: #fff; }
.gg-foot a:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
.gg-note { grid-column: 1 / -1; font-size: 1rem; }
.gg:not([data-live]) .gg-axis { display: none; }
.gg:not([data-live]) .gg-foot a { justify-self: start; }

/* Moving: the stage stays while the years go by */
.gg[data-live] { height: calc(max(100svh, 600px) * (1 + var(--gg-pace))); }
.gg[data-live] .gg-stage { position: sticky; top: 0; }
.gg[data-live] :is(.gg-head, .gg-foot) { opacity: 0; translate: 0 24px; }
.gg[data-begun] :is(.gg-head, .gg-foot) { opacity: 1; translate: none; transition: opacity 900ms, translate 1200ms cubic-bezier(0.2, 0.9, 0.2, 1); }
.gg[data-begun] .gg-foot { transition-delay: 750ms; }

@media (max-aspect-ratio: 1/1) {
  .gg-big strong { font-size: min(18.6vw, 16svh); }
  .gg-still { bottom: 20%; height: 40%; }
  .gg-foot { grid-template-columns: 1fr; gap: 6px; }
  .gg-note { font-size: 0.9375rem; line-height: 1.3; }
}
`;export{e as default};