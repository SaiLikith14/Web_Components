var e=`/* Cable Car. Everything is scoped under .cc.
   Prefer your own typefaces? Delete the import and set --cc-display and --cc-text on .cc or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Catamaran:wght@500;700&family=Josefin+Sans:wght@700&display=swap');

.cc { --_pad: max(20px, 4vw); --_display: var(--cc-display, 'Josefin Sans', 'Futura', 'Century Gothic', sans-serif); position: relative; background: #0a3790; color: #fff; font: 500 1.375rem/1.4 var(--cc-text, 'Catamaran', 'Segoe UI', Arial, sans-serif); }
.cc, .cc * { box-sizing: border-box; }
.cc :where(h2, p, fieldset, legend) { margin: 0; padding: 0; border: 0; }
.cc-stage { position: relative; display: flex; flex-direction: column; justify-content: space-between; gap: 32px; height: max(100svh, 680px); padding: clamp(24px, 5svh, 52px) var(--_pad) clamp(16px, 3svh, 30px); overflow: clip; isolation: isolate; }
.cc-view { position: absolute; inset: 0; z-index: -3; background: linear-gradient(#02296f 0%, #0a419c 46%); }
.cc-view img { position: absolute; bottom: 0; left: 0; width: 100%; height: 72%; object-fit: cover; mask: linear-gradient(transparent, #000 34%); object-position: calc(16% + var(--_go, 0.6) * 34%) 100%; }
.cc-view::after { content: ''; position: absolute; inset: auto 0 0; height: 46%; background: linear-gradient(#04153c00, #04153cd9 72%); }
.cc-lines { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; }
.cc-lines path { fill: none; }
.cc-main { stroke: #0b1018; stroke-width: 7; }
.cc-shine { stroke: #aab4c0; stroke-width: 2; }
.cc-haul { stroke: #fff; stroke-width: 2.5; opacity: 0.85; }
.cc-gap { stroke: #ffd44a; stroke-width: 3; stroke-dasharray: 2 9; stroke-linecap: round; }
.cc-shade { position: absolute; top: 0; left: 0; z-index: -2; width: 190px; height: 90px; margin: -45px 0 0 -95px; border-radius: 50%; background: radial-gradient(closest-side, #04153ca6, #04153c00); }
.cc-car { position: absolute; top: 0; left: 0; z-index: 1; width: clamp(88px, 10.2vw, 172px); height: clamp(146px, 17.2vw, 290px); margin-left: calc(clamp(88px, 10.2vw, 172px) / -2); cursor: grab; touch-action: pan-y; user-select: none; }
.cc-car[data-held] { cursor: grabbing; }
.cc:not([data-live]) :is(.cc-car, .cc-shade, .cc-lines) { display: none; }
.cc-body { position: absolute; inset: 0; transform-origin: 50% 0; }
.cc-body svg { position: absolute; top: 0; left: 35%; width: 30%; height: 36%; overflow: visible; }
.cc-body path { fill: none; stroke: #20262f; stroke-width: 9; vector-effect: non-scaling-stroke; }
.cc-body path + path { stroke: #aab4c0; stroke-width: 3; }
.cc-cabin { position: absolute; bottom: 0; left: 0; width: 100%; aspect-ratio: 0.8936; }
.cc-cabin::after { content: ''; position: absolute; top: 11%; left: 33%; width: 21%; height: 8%; rotate: -20deg; background: #10161b; filter: blur(2px); }
.cc-cabin img { position: absolute; display: block; height: auto; max-width: none; }
.cc-clamp { position: absolute; top: -3px; left: 50%; width: 38%; height: 15px; border-radius: 8px; background: linear-gradient(#cfd6de, #525c69 45%, #181d25); box-shadow: 0 2px 5px #04153c80; }
.cc-clamp::before { content: ''; position: absolute; inset: -5px 6%; background: radial-gradient(circle at 50% 50%, #14181f 3px, #98a3b0 3.5px 6px, #14181f 6.5px 8px, transparent 8.5px) 0 0 / 33.33% 14px repeat-x; }
.cc-words { max-width: 46vw; pointer-events: none; }
.cc h2 { font: 700 clamp(2.25rem, 3.6vw, 4rem)/1.04 var(--_display); letter-spacing: -0.02em; text-wrap: balance; }
.cc output { display: block; margin-top: 0.7em; font-weight: 700; }
.cc output b { display: block; font: 700 clamp(4rem, 9vw, 10.5rem)/0.9 var(--_display); letter-spacing: -0.06em; font-variant-numeric: tabular-nums; }
.cc p { max-width: 17em; margin-top: 0.3em; text-wrap: balance; }
.cc-foot { position: relative; z-index: 2; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: end; gap: 12px clamp(20px, 3.4vw, 56px); }
.cc fieldset { display: flex; gap: 6px; min-width: 0; }
.cc legend { margin-bottom: 6px; }
.cc fieldset label { position: relative; }
.cc fieldset input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.cc fieldset span { display: grid; place-items: center; min-width: 84px; height: 54px; padding: 5px 16px 0; border-radius: 5px; background: #04153cb8; font: 700 1.25rem/1 var(--_display); transition: background-color 180ms, color 180ms; }
.cc fieldset input:checked + span { background: #fff; color: #06122e; }
.cc fieldset input:focus-visible + span { outline: 3px solid #ffd44a; outline-offset: 2px; }
.cc-range { display: block; }
.cc-range input { display: block; width: 100%; height: 54px; margin: 6px 0 0; appearance: none; background: none; cursor: grab; }
.cc-range input::-webkit-slider-runnable-track { height: 4px; border-radius: 2px; background: #fff; }
.cc-range input::-moz-range-track { height: 4px; border-radius: 2px; background: #fff; }
.cc-range input::-webkit-slider-thumb { width: 30px; height: 30px; margin-top: -13px; appearance: none; border: 0; border-radius: 50%; background: #e3231b; box-shadow: 0 0 0 4px #fff; }
.cc-range input::-moz-range-thumb { width: 30px; height: 30px; border: 0; border-radius: 50%; background: #e3231b; box-shadow: 0 0 0 4px #fff; }
.cc-range input:focus-visible { outline: 3px solid #ffd44a; }
.cc a { display: inline-flex; align-items: center; min-height: 54px; padding: 5px 26px 0; border-radius: 5px; background: #e3231b; color: #fff; font: 700 1.1875rem/1 var(--_display); text-decoration: none; transition: background-color 160ms, color 160ms; }
.cc a:focus-visible { outline: 3px solid #ffd44a; outline-offset: 3px; }
@media (hover: hover) { .cc a:hover { background: #fff; color: #06122e; } .cc fieldset input:not(:checked):hover + span { background: #04153c; } }
.cc small { grid-column: 1 / -1; font-size: 1rem; }

@media (max-width: 767px) {
  .cc { font-size: 1.125rem; }
  .cc-stage { height: max(100svh, 760px); }
  .cc-words { max-width: none; }
  .cc h2 { font-size: 2rem; }
  .cc output { margin-top: 0.5em; }
  .cc output b { font-size: clamp(3.5rem, 19vw, 7rem); }
  .cc-foot { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .cc fieldset span { height: 48px; }
  .cc-range input { height: 40px; margin: 0; }
  .cc a { justify-content: center; }
  .cc small { font-size: 0.9375rem; line-height: 1.3; }
}
`;export{e as default};