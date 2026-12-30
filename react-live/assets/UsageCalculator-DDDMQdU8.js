var e=`/* Usage Calculator. Everything is scoped under .uc.
   Prefer your own typeface? Delete the import and set --uc-font on .uc or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@500;700;900&display=swap');

.uc {
  --_light: color-mix(in oklab, var(--uc-ink) 17%, var(--uc-paper));
  --_mid: color-mix(in oklab, var(--uc-ink) 48%, var(--uc-paper));
  --_side: clamp(18px, 4cqi, 72px);
  container-type: inline-size;
  position: relative;
  display: grid;
  grid-template-rows: auto auto minmax(280px, 1fr) auto;
  min-height: 100svh;
  padding-block: clamp(24px, 4svh, 56px);
  overflow: clip;
  background: var(--uc-paper);
  color: var(--uc-ink);
  font: 500 1.0625rem/1.4 var(--uc-font, 'Hanken Grotesk', 'Helvetica Neue', Arial, sans-serif);
  -webkit-tap-highlight-color: transparent;
}
.uc, .uc * { box-sizing: border-box; }
.uc :where(h2, p, ol) { margin: 0; padding: 0; }
.uc-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.uc :is(a, button):focus-visible { outline: 3px solid var(--uc-pen); outline-offset: 3px; }

.uc-head { display: flex; align-items: end; justify-content: space-between; gap: 16px 48px; padding-inline: max(18px, 4vw); }
.uc h2 { font-size: clamp(3.25rem, 9vw, 9.5rem); font-weight: 900; line-height: 0.82; letter-spacing: -0.065em; text-wrap: balance; }
.uc-head h2 { flex: none; max-width: 68%; }
.uc-head p { max-width: 25em; padding-bottom: 4px; text-wrap: pretty; }

.uc-shapes { display: flex; flex-wrap: wrap; gap: 0 28px; padding: 18px max(18px, 4vw) 6px; }
.uc-shapes button { min-height: 44px; padding: 0; border: 0; background: none; color: inherit; font: inherit; font-weight: 700; cursor: pointer; }
.uc-shapes button[aria-pressed='true'] { box-shadow: inset 0 -7px 0 -3px var(--uc-pen); }
@media (hover: hover) { .uc-shapes button:not([aria-pressed='true']):hover { box-shadow: inset 0 -7px 0 -3px currentColor; } }

/* The paper runs off both sides, with holes for the sprockets */
.uc-strip { display: grid; grid-template-rows: minmax(0, 1fr) auto; min-height: 0; padding-block: 22px 0; background: radial-gradient(circle, var(--uc-paper) 5px, transparent 5.6px) 0 1px / 30px 20px repeat-x, #fff; border-block: 2px solid var(--uc-ink); }
.uc-chart { position: relative; min-height: 260px; border-top: 1px solid var(--_light); touch-action: pan-y; cursor: crosshair; user-select: none;
  background: repeating-linear-gradient(0deg, transparent 0 calc(5% - 1px), var(--_light) calc(5% - 1px) 5%), repeating-linear-gradient(90deg, transparent 0 calc(100% / 48 - 1px), var(--_light) calc(100% / 48 - 1px) calc(100% / 48)); }
.uc-chart svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.uc-band[data-tier='0'], .uc i[data-tier='0'] { fill: var(--_light); background: var(--_light); }
.uc-band[data-tier='1'], .uc i[data-tier='1'] { fill: var(--_mid); background: var(--_mid); }
.uc-band[data-tier='2'], .uc i[data-tier='2'] { fill: var(--uc-ink); background: var(--uc-ink); }
.uc-band[data-tier='3'], .uc i[data-tier='3'] { fill: #000; background: #000; }
.uc-band { opacity: 0.94; }
.uc-line { fill: none; stroke: var(--uc-pen); stroke-width: 4; stroke-linejoin: round; }
.uc-mark { position: absolute; left: max(18px, 4vw); padding: 0 6px; translate: -6px 50%; background: #fff; font-size: 0.875rem; font-weight: 700; line-height: 1.3; pointer-events: none; }

/* The arm of the recorder with its pen */
.uc-arm { position: absolute; z-index: 1; left: 0; top: -23px; bottom: 0; width: 0; pointer-events: none; }
.uc-arm::before { content: ''; position: absolute; left: -1px; top: 0; bottom: 0; width: 2px; background: var(--uc-pen); }
.uc-arm::after { content: ''; position: absolute; left: -17px; top: -11px; width: 34px; height: 20px; background: var(--uc-pen); }
.uc-nib { position: absolute; left: 0; top: 23px; }
.uc-nib::before { content: ''; position: absolute; left: -11px; top: -11px; width: 22px; height: 22px; border-radius: 50%; background: var(--uc-pen); box-shadow: 0 0 0 4px #fff; }
.uc-nib span { position: absolute; left: 24px; bottom: 8px; display: grid; padding: 8px 14px 9px; background: var(--uc-pen); color: #fff; font-weight: 700; line-height: 1.15; white-space: nowrap; font-variant-numeric: tabular-nums; }
.uc-nib[data-side='left'] span { left: auto; right: 24px; }
.uc-nib[data-below] span { bottom: auto; top: 8px; }
.uc-nib strong { font-size: 1.625rem; font-weight: 900; letter-spacing: -0.04em; }

/* Twelve real sliders for the keyboard and for screen readers */
.uc-keys { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); pointer-events: none; }
.uc-keys input { appearance: none; width: 100%; height: 100%; margin: 0; background: none; opacity: 0; }
.uc-keys input:focus-visible { opacity: 1; outline: 3px solid var(--uc-pen); outline-offset: -3px; }
.uc-keys input::-webkit-slider-thumb { visibility: hidden; }
.uc-keys input::-moz-range-thumb { visibility: hidden; }

.uc-months { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); border-top: 2px solid var(--uc-ink); list-style: none; font-weight: 700; text-align: center; }
.uc-months li { padding-block: 9px; }
.uc-months li[data-on] { background: var(--uc-pen); color: #fff; }
.uc-months span + span { display: none; }

.uc-bill { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.25fr) auto; align-items: end; gap: 24px clamp(28px, 4cqi, 72px); padding: clamp(20px, 3.4svh, 40px) max(18px, 4vw) 0; }
.uc-drums { display: flex; align-items: center; font-size: clamp(4rem, 8.4vw, 8.5rem); font-weight: 900; line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.uc-drum { height: 1em; margin-right: 3px; overflow: hidden; background: linear-gradient(rgb(0 0 0 / 0.3), transparent 26% 74%, rgb(0 0 0 / 0.3)), var(--uc-ink); color: #fff; }
.uc-drum > span { display: block; transition: transform 520ms cubic-bezier(0.3, 1.25, 0.5, 1); }
.uc-drum i { display: block; height: 1em; padding-inline: 0.06em; font-style: normal; line-height: 0.98; }
.uc-sign { padding-right: 0.06em; }
.uc-total p { margin-top: 12px; max-width: 30em; text-wrap: balance; }

.uc-table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.uc-table caption { padding-bottom: 8px; font-weight: 700; text-align: left; }
.uc-table caption span + span { float: right; }
.uc-table tr { border-top: 2px solid var(--uc-ink); }
.uc-table :is(td, th) { padding: 8px 0; font-weight: 700; text-align: right; vertical-align: top; }
.uc-table tbody th { text-align: left; }
.uc-table th span { margin-left: 10px; font-weight: 500; white-space: nowrap; }
.uc-table i { display: inline-block; width: 16px; height: 16px; margin-right: 10px; vertical-align: -2px; }
.uc-table td { padding-left: 16px; }

.uc-go a { display: flex; align-items: center; justify-content: center; min-height: 64px; padding-inline: 26px; background: var(--uc-pen); color: #fff; font-size: 1.1875rem; font-weight: 700; text-decoration: none; white-space: nowrap; }
@media (hover: hover) { .uc-go a:hover { background: var(--uc-ink); } }
.uc-go a:active { transform: translateY(1px); }
.uc-go p { margin-top: 8px; font-size: 0.9375rem; }

@container (max-width: 1180px) { .uc-bill { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); } .uc-go { grid-column: 1 / -1; } }
@container (max-width: 760px) {
  .uc-head { flex-direction: column; align-items: start; }
  .uc-head h2 { max-width: 100%; }
  .uc-bill { grid-template-columns: minmax(0, 1fr); }
  .uc-drums { font-size: min(23cqi, 7rem); }
  .uc-months span { display: none; }
  .uc-months span + span { display: inline; }
  .uc-table th span { display: block; margin-left: 26px; }
  .uc-shapes { gap: 0 20px; }
}
@media (prefers-reduced-motion: reduce) { .uc * { transition: none !important; } }
`;export{e as default};