var e=`/* Doorway Portal. Everything is scoped under .dp.
   Prefer your own typeface? Delete the import and set --dp-font (very condensed capitals) and --dp-text on .dp or any parent. */
@import url('https://fonts.googleapis.com/css2?family=League+Gothic:wdth@75..100&family=Figtree:wght@500;700&display=swap');

.dp {
  --_pad: max(18px, 4vw);
  --_fs: min((100vw - 2 * var(--_pad)) / (var(--_all) * 0.262), 92svh);
  position: relative;
  isolation: isolate;
  display: grid;
  min-height: 100svh;
  overflow: clip;
  background: var(--dp-room);
  color: var(--dp-paint);
  font: 500 1.125rem/1.45 var(--dp-text, 'Figtree', 'Helvetica Neue', Arial, sans-serif);
  -webkit-tap-highlight-color: transparent;
}
.dp, .dp * { box-sizing: border-box; }
.dp :where(h2, h3, p) { margin: 0; }
.dp-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.dp-view, .dp-view canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.dp-view { z-index: -1; }

.dp-room { grid-area: 1 / 1; display: grid; grid-template-rows: minmax(0, 1fr) auto; min-width: 0; padding: clamp(28px, 6svh, 72px) var(--_pad) clamp(24px, 4.5svh, 48px); }
/* The letters stand on the floor line, with room for a door */
.dp-word { position: relative; align-self: end; display: flex; font: 400 var(--_fs) / 0.74 var(--dp-font, 'League Gothic', 'Oswald', Impact, sans-serif); font-stretch: 75%; text-transform: uppercase; will-change: transform; }
.dp-line { display: flex; flex: auto; justify-content: space-between; align-items: end; }
.dp-line + .dp-line { margin-left: 0.045em; }
.dp-line > span { display: block; height: 0.722em; line-height: 0.722em; }
.dp-door { flex: none; width: 0.25em; height: 0.722em; margin: 0 0.03em; padding: 0; border: 0; background: none; font: inherit; cursor: pointer; }
.dp-word { pointer-events: none; }
.dp-door { pointer-events: auto; }
.dp-foot { position: relative; display: flex; align-items: end; justify-content: space-between; gap: 24px 48px; min-height: clamp(150px, 23svh, 240px); }
.dp-foot > p { max-width: 21em; text-wrap: pretty; }
.dp-do { display: flex; flex-wrap: wrap; align-items: center; justify-content: end; gap: 10px 28px; }
.dp-do button, .dp-main { display: inline-flex; align-items: center; justify-content: center; min-height: 60px; padding: 0 32px; border: 0; background: var(--dp-paint); color: #2a170d; font: inherit; font-size: 1.1875rem; font-weight: 700; text-decoration: none; cursor: pointer; }
.dp-do a, .dp-back { display: inline-flex; align-items: center; min-height: 48px; padding: 0; border: 0; background: none; color: inherit; font: inherit; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 6px; cursor: pointer; }
@media (hover: hover) { .dp-do button:hover { background: #fff; } .dp-main:hover { background: #0d2614; } :is(.dp-do a, .dp-back):hover { text-decoration-thickness: 3px; } }
.dp :is(a, button):focus-visible { outline: 3px solid currentColor; outline-offset: 4px; }
.dp-do button:focus-visible { outline-color: var(--dp-paint); }

.dp-inside { grid-area: 1 / 1; align-self: start; justify-self: start; display: grid; justify-items: start; gap: 18px; width: min(100%, 34rem); padding: clamp(36px, 8svh, 90px) var(--_pad); color: #12301b; }
.dp-inside h3 { font: 400 clamp(5rem, 11vw, 10.5rem) / 0.82 var(--dp-font, 'League Gothic', 'Oswald', Impact, sans-serif); font-stretch: 75%; text-transform: uppercase; outline: none; }
.dp-inside p { max-width: 21em; font-size: 1.25rem; }
.dp-main { background: #12301b; color: #fff4d9; }

.dp-foot, .dp-inside { transition: opacity 320ms; }
.dp:not([data-place='room']) .dp-foot, .dp:not([data-place='meadow']) .dp-inside { opacity: 0; visibility: hidden; transition: opacity 320ms, visibility 0s 320ms; }

/* Without WebGL the door stands open on a painted view */
.dp[data-flat] .dp-door, .dp[data-flat][data-place='meadow'] { background: linear-gradient(#5aa3b4, #a9d2c9 34%, #ffd9a0 54%, #6f8f3c 55%, #234a1d); }
.dp[data-flat][data-place='meadow'] .dp-room { visibility: hidden; }

@media (max-width: 760px), (max-aspect-ratio: 1/1) {
  .dp { --_fs: min((100vw - 2 * var(--_pad)) / (var(--_most) * 0.275), 58svh / var(--_lines) / 0.76); }
  .dp-word { flex-direction: column; gap: 0.06em; justify-self: center; width: min(100%, var(--_most) * 0.275em); }
  .dp-line { flex: none; }
  .dp-line + .dp-line { margin-left: 0; }
  .dp-foot { flex-direction: column; align-items: start; justify-content: end; padding-top: 72px; }
  .dp-do { width: 100%; flex-direction: column-reverse; align-items: stretch; }
  .dp-do a { justify-content: center; }
}
@media (prefers-reduced-motion: reduce) { .dp * { transition: none !important; } }
`;export{e as default};