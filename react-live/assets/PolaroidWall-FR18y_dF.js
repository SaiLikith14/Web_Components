var e=`/* Polaroid Wall. Everything is scoped under .pw.
   Prefer your own typefaces? Delete the import and set --pw-font and --pw-hand on .pw or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Nanum+Pen+Script&family=Young+Serif&display=swap');

.pw {
  position: relative;
  isolation: isolate;
  min-height: 100svh;
  overflow: clip;
  color: var(--pw-chalk);
  font: 400 1.125rem/1.45 var(--pw-font, 'Young Serif', Georgia, serif);
  -webkit-tap-highlight-color: transparent;
  /* Rolled paint on plaster: a small tile with light from the upper left */
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='420'%3E%3Cfilter id='p' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.055 .06' numOctaves='5' seed='8' stitchTiles='stitch'/%3E%3CfeDiffuseLighting surfaceScale='1.5' lighting-color='%23fff' diffuseConstant='1.05'%3E%3CfeDistantLight azimuth='225' elevation='52'/%3E%3C/feDiffuseLighting%3E%3C/filter%3E%3Crect width='420' height='420' filter='url(%23p)'/%3E%3C/svg%3E") 0 0 / 420px, var(--pw-wall);
  background-blend-mode: multiply;
}
.pw, .pw * { box-sizing: border-box; }
.pw :where(h2, p, ul, blockquote) { margin: 0; padding: 0; list-style: none; }

/* Late sun through a window with six panes */
.pw-light { position: absolute; inset: 0; overflow: hidden; background: linear-gradient(115deg, rgb(20 24 4 / 0.12), rgb(20 24 4 / 0.42)); pointer-events: none; }
.pw-light i { position: absolute; left: 34%; top: -12%; width: 66%; height: 112%; transform: skew(-19deg, 9deg); filter: blur(7px); mix-blend-mode: soft-light;
  background: conic-gradient(from 90deg at 5% 4.5%, #fff3b8 90deg, transparent 0) 0 0 / 33.33% 50%; opacity: 0.85; }

.pw-head { position: relative; z-index: 1; width: fit-content; max-width: min(46%, 680px); padding: clamp(28px, 5svh, 64px) 0 0 max(18px, 4vw); }
.pw h2 { font-size: clamp(2.75rem, 5.4vw, 6rem); font-weight: 400; line-height: 0.98; letter-spacing: -0.03em; text-wrap: balance; }
.pw-head p { max-width: 27em; margin-top: 20px; text-wrap: pretty; }
.pw-do { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 26px; margin-top: 22px; }
.pw-do a, .pw-words button { display: inline-flex; align-items: center; min-height: 52px; padding: 0 24px 2px; border: 0; background: var(--pw-chalk); color: #23280f; font: inherit; text-decoration: none; cursor: pointer; }
.pw-do button { min-height: 48px; padding: 0; border: 0; background: none; color: inherit; font: inherit; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 6px; cursor: pointer; }
@media (hover: hover) { .pw-do a:hover, .pw-words button:hover { background: #fff; } .pw-do button:hover { text-decoration-thickness: 3px; } }
.pw :is(a, button):focus-visible { outline: 3px solid var(--pw-chalk); outline-offset: 4px; }

/* Until the script runs the prints stand in rows */
.pw-wall { display: flex; flex-wrap: wrap; justify-content: center; gap: 22px; padding: 40px 18px; }
.pw-print { position: relative; width: var(--_w, 210px); }
.pw[data-live] .pw-wall { position: absolute; inset: 0; display: block; padding: 0; }
.pw[data-live] .pw-print { position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform; }
.pw-print[data-away] { visibility: hidden; }
.pw-shade { position: absolute; inset: 1%; background: #12160299; filter: blur(9px); will-change: transform, opacity; }

.pw-card { container-type: inline-size; position: relative; display: block; width: 100%; aspect-ratio: 1 / 1.2; padding: 0; border: 0; border-radius: 1.2px;
  background: linear-gradient(150deg, #fffefa, #f1eee3); color: #22241c; cursor: grab; user-select: none; touch-action: pan-y; }
.pw-print[data-held] .pw-card { cursor: grabbing; }
.pw-card img { position: absolute; left: 6.2%; top: 5.6%; width: 87.6%; height: auto; aspect-ratio: 1; object-fit: cover; background: #2b2d26; box-shadow: 0 0 0 1px #0000001f; pointer-events: none; }
.pw-hand { position: absolute; left: 4%; right: 4%; bottom: 0; height: 21%; display: grid; place-items: center; font: 400 14.5cqi/1 var(--pw-hand, 'Nanum Pen Script', 'Segoe Print', cursive); white-space: nowrap; }

/* A brass drawing pin */
.pw-pin { position: absolute; left: var(--_px, 50%); top: 4.5%; width: 17px; height: 17px; margin: -8.5px; border-radius: 50%; background: radial-gradient(circle at 34% 28%, #fff7d2 0 9%, #e2b84e 30%, #a87a1e 68%, #6d4a0c); box-shadow: 2px 4px 4px #0000006b; transition: transform 140ms cubic-bezier(0.3, 1.6, 0.6, 1), opacity 60ms; pointer-events: none; }
.pw-print[data-held] .pw-pin { transform: translate(-10px, -16px) scale(1.9); opacity: 0; }

/* A print in your hand */
.pw-near { width: 100vw; max-width: none; height: 100dvh; max-height: none; margin: 0; padding: 0; border: 0; overflow: auto; background: none; color: var(--pw-chalk); font: inherit; }
.pw-near::backdrop { background: rgb(27 31 12 / 0.9); animation: pw-in 260ms; }
.pw-story { display: grid; grid-template-columns: auto minmax(0, 30rem); align-items: center; justify-content: center; gap: clamp(32px, 6vw, 96px); min-height: 100%; padding: 32px max(18px, 4vw); pointer-events: none; }
.pw-story > * { pointer-events: auto; }
.pw-big { width: min(46vw, 68svh, 560px); cursor: default; box-shadow: 18px 30px 60px #0000007a; }
.pw-words { animation: pw-in 420ms 140ms backwards; }
.pw-words blockquote { font-size: clamp(1.625rem, 2.7vw, 2.75rem); line-height: 1.18; letter-spacing: -0.015em; text-wrap: pretty; }
.pw-words p { display: grid; margin: 28px 0 30px; }
.pw-words strong { font-weight: 400; font-size: 1.25rem; }
.pw-words p span { opacity: 0.8; }
.pw-near[data-leaving] .pw-words { opacity: 0; transition: opacity 120ms; }
.pw-near[data-leaving]::backdrop { opacity: 0; transition: opacity 300ms; }
@keyframes pw-in { from { opacity: 0; } }

@media (max-width: 760px) {
  .pw-head { max-width: none; padding-right: 18px; }
  .pw-light i { left: 6%; top: 26rem; width: 100%; height: 900px; }
  .pw-story { grid-template-columns: minmax(0, 1fr); align-content: center; justify-items: start; gap: 28px; }
  .pw-big { width: min(100%, 46svh); }
  .pw-words p { margin: 18px 0 20px; }
}
@media (prefers-reduced-motion: reduce) { .pw *, .pw-near::backdrop { transition: none !important; animation: none !important; } }
`;export{e as default};