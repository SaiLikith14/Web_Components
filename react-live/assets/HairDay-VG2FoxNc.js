var e=`/* Hair Day. Everything is scoped under .hd.
   Prefer your own typefaces? Delete the import and set --hd-display and --hd-text on .hd or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Chango&family=Work+Sans:wght@500;700&display=swap');

.hd { --_pad: max(20px, 3.4vw); position: relative; min-height: max(100svh, 580px); background: var(--_wall); color: var(--_type); font: 500 1.25rem/1.35 var(--hd-text, 'Work Sans', 'Helvetica Neue', Arial, sans-serif); overflow: clip; isolation: isolate; -webkit-tap-highlight-color: transparent; }
.hd, .hd * { box-sizing: border-box; }
.hd h1 { margin: 0; padding: clamp(18px, 3.4svh, 40px) var(--_pad) 0; font: 400 min(10vw, 25svh)/0.92 var(--hd-display, 'Chango', 'Arial Black', sans-serif); letter-spacing: -0.045em; text-align: center; white-space: nowrap; }
.hd-view { position: absolute; inset: 0; }
.hd-view img { position: absolute; left: 50%; bottom: 0; width: 100%; height: 66%; object-fit: cover; object-position: 50% 52%; translate: -50% 0; mix-blend-mode: multiply; }
.hd-view canvas { display: block; width: 100%; height: 100%; }
.hd[data-live] img { width: 1px; height: 1px; opacity: 0; }
.hd p { position: absolute; left: var(--_pad); bottom: clamp(24px, 5svh, 52px); width: min(20vw, 13.5em); margin: 0; font-size: clamp(1.25rem, 1.6vw, 1.75rem); line-height: 1.22; text-wrap: balance; }
.hd a { position: absolute; right: var(--_pad); bottom: clamp(24px, 5svh, 52px); display: inline-flex; align-items: center; min-height: 62px; padding: 0 30px; border-radius: 31px; background: var(--_type); color: #fff; font-weight: 700; text-decoration: none; transition: background-color 180ms, color 180ms; }
.hd a:focus-visible { outline: 3px solid var(--_type); outline-offset: 4px; }
@media (hover: hover) { .hd a:hover { background: #fff; color: var(--_type); } }

.hd-comb { position: absolute; z-index: 2; left: 0; top: 0; width: 60px; height: 190px; margin: -70px 0 0 -46px; pointer-events: none; opacity: 0; transition: opacity 160ms; }
.hd-comb svg { display: block; width: 100%; height: 100%; overflow: visible; transition: scale 160ms; filter: drop-shadow(0 10px 8px rgb(40 10 0 / 0.28)); }
.hd-comb path { fill: #fffdf6; stroke: #fffdf6; stroke-width: 3.4; stroke-linecap: round; }
@media (hover: hover) {
  .hd[data-comb='on'][data-begun] { cursor: none; }
  .hd[data-comb='on'][data-begun] .hd-comb { opacity: 1; }
  .hd[data-dry] .hd-comb svg { scale: 0.88; }
}

@media (max-aspect-ratio: 17/20) {
  .hd h1 { font-size: min(19.5vw, 12svh); white-space: normal; }
  .hd p { position: relative; left: auto; bottom: auto; width: auto; max-width: 15em; margin: 14px auto 0; padding: 0 20px; text-align: center; }
  .hd a { right: 50%; bottom: 26px; translate: 50% 0; white-space: nowrap; }
}
`;export{e as default};