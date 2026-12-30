var e=`/* Product Blueprint. Everything is scoped under .pb.
   Prefer your own typeface? Delete the import and set --pb-font on .pb or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Darker+Grotesque:wght@500;700;900&display=swap');

.pb {
  container-type: inline-size;
  display: grid;
  background: var(--pb-paper);
  color: var(--pb-ink);
  font: 500 1.375rem/1.2 var(--pb-font, 'Darker Grotesque', 'Helvetica Neue', Arial, sans-serif);
  -webkit-tap-highlight-color: transparent;
}
.pb, .pb * { box-sizing: border-box; }
.pb :where(h2, p, ol) { margin: 0; padding: 0; }

@container (min-width: 0) { .pb-words { padding: clamp(24px, 4cqi, 72px); } }
.pb-words { display: flex; flex-direction: column; min-width: 0; }
.pb h2 { max-width: 7em; font-size: clamp(3.5rem, 7.2cqi, 8.5rem); font-weight: 900; line-height: 0.74; letter-spacing: -0.055em; padding-top: 0.1em; text-wrap: balance; }
.pb-lead { max-width: 27em; margin-top: 28px; text-wrap: pretty; }

.pb-parts { margin-block: auto 28px; padding-top: 36px; list-style: none; }
.pb-parts li { border-top: 2px solid var(--pb-ink); }
.pb-parts li:last-child { border-bottom: 2px solid var(--pb-ink); }
.pb-parts button { display: block; width: 100%; min-height: 48px; padding: 0 0 5px; border: 0; background: none; color: inherit; font: 700 1.75rem/1 inherit; font-family: inherit; font-size: 1.75rem; font-weight: 700; letter-spacing: -0.025em; text-align: left; cursor: pointer; transition: padding-left 220ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.pb-parts li[data-on] { background: var(--pb-tint); }
.pb-parts li[data-on] button { padding-left: 14px; }
.pb-more { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows 260ms cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s 260ms; }
.pb-more p { overflow: hidden; padding-inline: 14px; }
.pb-parts li[data-on] .pb-more { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows 260ms cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s; }
.pb-parts li[data-on] .pb-more p { padding-bottom: 14px; }
@media (hover: hover) { .pb-parts button:hover { padding-left: 14px; } }

.pb-cta { align-self: flex-start; display: inline-flex; align-items: center; min-height: 56px; padding: 0 26px 5px; background: var(--pb-ink); color: var(--pb-paper); font-weight: 700; font-size: 1.5rem; text-decoration: none; white-space: nowrap; }
@media (hover: hover) { .pb-cta:hover { background: var(--pb-back); } }
.pb :is(a, button, input, .pb-grip):focus-visible { outline: 3px solid var(--pb-ink); outline-offset: 3px; }

.pb-show { position: relative; min-width: 0; min-height: 560px; background: linear-gradient(90deg, var(--pb-paper) 50%, var(--pb-back) 50%); }
.pb-stage { position: absolute; inset: 0; overflow: hidden; touch-action: pan-y; cursor: grab; user-select: none; }
.pb-stage:active { cursor: grabbing; }
.pb-stage canvas { display: block; width: 100%; height: 100%; }

/* The ruler belongs to the drawing and is cut off with it */
.pb-drawn { position: absolute; inset: 0 auto 0 0; width: var(--pb-cut, 50%); overflow: hidden; pointer-events: none; }
.pb-rule { position: absolute; left: clamp(20px, 4cqi, 64px); top: 0; width: 14px; border-block: 2px solid var(--pb-ink); }
.pb-rule::before { content: ''; position: absolute; left: 6px; top: 0; bottom: 0; border-left: 2px solid var(--pb-ink); }
.pb-rule span { position: absolute; left: 22px; top: 50%; translate: 0 -60%; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; background: var(--pb-paper); padding-inline: 4px; }

.pb-label { position: absolute; z-index: 1; left: 0; top: 0; display: grid; padding: 6px 14px 11px; background: var(--pb-paper); color: var(--pb-ink); font-size: 1.1875rem; line-height: 1.05; white-space: nowrap; pointer-events: none; opacity: 0; transition: opacity 180ms ease; outline: 2px solid var(--pb-ink); }
.pb-label strong { font-size: 1.5rem; }
.pb-label[data-on] { opacity: 1; }
.pb-label::before { content: ''; position: absolute; right: 100%; top: 50%; width: 44px; border-top: 2px solid var(--pb-label-line, var(--pb-tint)); }

.pb-line { position: absolute; left: 0; top: 0; bottom: 0; width: 48px; margin-left: -24px; cursor: ew-resize; touch-action: none; }
.pb-line::before { content: ''; position: absolute; left: 23px; top: 0; bottom: 0; width: 2px; background: var(--pb-ink); }
.pb-grip { position: absolute; left: 0; top: 20px; display: grid; place-items: center; width: 48px; height: 48px; background: var(--pb-ink); color: var(--pb-paper); }
.pb-grip svg { width: 26px; fill: none; stroke: currentColor; stroke-width: 2.4; }
.pb .pb-grip:focus-visible { outline-color: var(--pb-paper); outline-offset: -6px; }

.pb-apart { position: absolute; left: 50%; bottom: 20px; display: flex; align-items: center; gap: 16px; width: min(420px, calc(100% - 32px)); min-height: 52px; padding: 0 20px; translate: -50%; background: var(--pb-paper); outline: 2px solid var(--pb-ink); font-weight: 700; white-space: nowrap; }
.pb-apart span { padding-bottom: 5px; }
.pb-apart input { appearance: none; flex: 1; min-width: 0; height: 44px; margin: 0; background: linear-gradient(var(--pb-ink) 0 0) center / 100% 2px no-repeat; cursor: pointer; }
.pb-apart input::-webkit-slider-thumb { appearance: none; width: 20px; height: 32px; background: var(--pb-ink); }
.pb-apart input::-moz-range-thumb { width: 20px; height: 32px; border: 0; border-radius: 0; background: var(--pb-ink); }

.pb[data-flat] .pb-stage, .pb[data-flat] .pb-apart { display: none; }

.pb { grid-template-columns: minmax(0, 0.72fr) minmax(0, 1fr); min-height: max(100svh, 760px); }
@media (max-width: 960px) {
  .pb { grid-template-columns: minmax(0, 1fr); min-height: 0; }
  .pb-show { order: -1; min-height: min(78svh, 720px); }
  .pb-words { padding-top: 40px; }
  .pb-label { font-size: 1.0625rem; }
  .pb-label strong { font-size: 1.25rem; }
}
@media (prefers-reduced-motion: reduce) { .pb * { transition: none !important; } }
`;export{e as default};