var e=`@import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@500;700&family=Shrikhand&display=swap');

.wd { --side: min(5vw, 60px); --deep: #0c2f78; position: relative; font: 500 1.25rem/1.35 'Instrument Sans', 'Helvetica Neue', Arial, sans-serif; color: #fff; }
.wd *, .wd *::before { box-sizing: border-box; }
.wd :is(h2, p, ul) { margin: 0; padding: 0; list-style: none; }
.wd-stage { position: relative; display: flex; flex-direction: column; gap: 28px; min-height: 100svh; padding: 40px 0; overflow: hidden; background: #2f86dc; }
.wd-sky { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.wd .wd-title { position: relative; width: max-content; max-width: 100%; padding: 0 var(--side) 0.12em; font: 400 clamp(3.5rem, 13vw, 14rem) / 0.86 'Shrikhand', Georgia, serif; letter-spacing: -0.02em; }
.wd .wd-list { position: relative; display: flex; gap: 20px; padding: 0 var(--side) 14px; overflow-x: auto; scroll-snap-type: x proximity; }
.wd-sheet { flex: none; scroll-snap-align: center; }
.wd-sheet a { display: block; width: min(300px, 72vw); padding: 16px 16px 12px; text-decoration: none; }
.wd-sheet img { display: block; width: 100%; aspect-ratio: 0.85; object-fit: cover; }
.wd-sheet span { display: block; padding-top: 12px; font: 400 1.375rem/1.2 'Shrikhand', Georgia, serif; }
.wd-foot { position: relative; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 24px; padding: 0 var(--side); font-weight: 700; }
.wd-foot a { padding: 14px 22px; background: #fff; color: var(--deep); text-decoration: none; transition: background 160ms; }
.wd-foot a:hover { background: #ffd23f; }
.wd a:focus-visible { outline: 4px solid var(--deep); outline-offset: 4px; }

/* Moving: the sheets hang in the canvas, the links lie over them */
.wd[data-live] { height: calc(100svh + var(--wd-count) * 42svh); }
.wd[data-live] .wd-stage { position: sticky; top: 0; display: block; height: 100svh; min-height: 560px; padding: 0; touch-action: pan-y; }
.wd[data-live] .wd-sky { will-change: transform; }
.wd[data-live] .wd-stage::after { content: ''; position: absolute; inset: auto 0 0; height: 30%; background: linear-gradient(transparent, rgb(6 52 140 / 0.62)); }
.wd[data-live] :is(.wd-title, .wd-list, .wd-foot, canvas) { z-index: 1; }
.wd[data-live] canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.wd[data-live] .wd-title { position: absolute; left: 0; bottom: 70px; max-width: none; white-space: nowrap; font-size: min(34svh, 21vw); line-height: 0.8; will-change: transform; }
.wd[data-live] .wd-list { position: absolute; inset: 0; display: block; padding: 0; overflow: hidden; }
.wd[data-live] .wd-sheet a { position: absolute; left: 0; top: 0; width: calc(var(--sheet) * 0.78); height: var(--sheet); padding: 0; background: none !important; cursor: grab; }
.wd[data-held] .wd-sheet a { cursor: grabbing; }
.wd[data-live] .wd-sheet :is(img, span) { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
.wd[data-live] .wd-foot { position: absolute; left: 0; right: 0; bottom: 20px; pointer-events: none; }
.wd[data-live] .wd-foot a { pointer-events: auto; }

@media (max-aspect-ratio: 1/1) {
  .wd[data-live] .wd-title { bottom: 128px; font-size: min(20svh, 36vw); }
}
@media (max-width: 480px) { .wd { font-size: 1.125rem; } }
`;export{e as default};