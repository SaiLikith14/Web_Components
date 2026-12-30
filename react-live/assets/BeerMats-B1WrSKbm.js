var e=`/* Beer Mats. Everything is scoped under .bm.
   Prefer your own typefaces? Delete the import and set --bm-display and --bm-text on .bm or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@500;700&family=Lilita+One&display=swap');

.bm { --_pad: max(20px, 3.4vw); position: relative; background: #1c0f09; color: #fff0d2; font: 500 1.25rem/1.32 var(--bm-text, 'Barlow', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.bm, .bm * { box-sizing: border-box; }
.bm :where(h2, h3, p, ol) { margin: 0; padding: 0; }
.bm ol { list-style: none; }
.bm-stage { position: relative; padding: clamp(28px, 6svh, 60px) var(--_pad); }
.bm h2 { position: relative; font: 400 clamp(2.75rem, min(6.6vw, 12svh), 7.5rem)/0.94 var(--bm-display, 'Lilita One', 'Arial Black', sans-serif); letter-spacing: -0.01em; text-align: center; text-wrap: balance; }
.bm h3 { font: 400 clamp(1.625rem, 2.1vw, 2.25rem)/1.05 var(--bm-display, 'Lilita One', 'Arial Black', sans-serif); }
.bm p { max-width: 17em; margin-top: 8px; text-wrap: balance; }
.bm-steps { position: relative; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: 40px 28px; margin: 40px 0 !important; text-align: center; }
.bm-steps p { margin-inline: auto; }
.bm-flat { display: grid; place-items: center; width: min(100%, 260px); aspect-ratio: 1; margin: 0 auto 18px; border-radius: 50%; font: 400 4.5rem/1 var(--bm-display, 'Lilita One', 'Arial Black', sans-serif); }
.bm-stage > a { position: relative; display: flex; align-items: center; justify-content: center; width: fit-content; min-height: 58px; margin: 0 auto; padding: 0 28px; border-radius: 8px; background: #f4b62f; color: #3a1410; font-weight: 700; text-decoration: none; transition: background-color 180ms; }
.bm a:focus-visible, .bm button:focus-visible { outline: 3px solid #fff0d2; outline-offset: 4px; }
@media (hover: hover) { .bm-stage > a:hover { background: #fff0d2; } }
.bm-view, .bm-turn { display: none; }

/* The real table */
.bm[data-live] .bm-stage { height: max(100svh, 600px); overflow: clip; }
.bm[data-live=''] .bm-stage { position: sticky; top: 0; }
.bm[data-live] .bm-view { display: block; position: absolute; inset: 0; }
.bm-view canvas { display: block; width: 100%; height: 100%; }
.bm-view img { position: absolute; width: 1px; height: 1px; opacity: 0; }
.bm[data-live] .bm-flat { display: none; }
.bm[data-live] .bm-steps { position: static; margin: 0 !important; }
.bm[data-live] .bm-steps li > div { position: absolute; opacity: 0; translate: 0 18px; transition: opacity 160ms, translate 160ms; pointer-events: none; }
.bm[data-live] .bm-turn { display: block; position: absolute; z-index: 1; translate: -50% -50%; padding: 0; border: 0; border-radius: 50%; background: none; cursor: pointer; visibility: hidden; }
.bm[data-live] .bm-stage > a { position: absolute; z-index: 2; left: 50%; bottom: clamp(22px, 4.5svh, 44px); translate: -50% 0; white-space: nowrap; }
.bm[data-table='row'] .bm-steps li > div { top: 69%; left: calc(50% + (var(--_i) - (var(--_n) - 1) / 2) * 24vw); width: 22vw; margin-left: -11vw; }
.bm[data-table='row'] .bm-steps [data-on='true'] > div, .bm[data-table='stack'] .bm-steps [data-top='true'] > div { opacity: 1; translate: none; transition: opacity 300ms 120ms, translate 700ms 120ms cubic-bezier(0.16, 1.2, 0.3, 1); }
.bm[data-table='row'] .bm-steps [data-on='true'] .bm-turn, .bm[data-table='stack'] .bm-steps [data-top='true'] .bm-turn { visibility: visible; }
.bm-steps li:nth-child(1) { --_i: 0; } .bm-steps li:nth-child(2) { --_i: 1; } .bm-steps li:nth-child(3) { --_i: 2; } .bm-steps li:nth-child(4) { --_i: 3; }
.bm[data-table='stack'] .bm-steps li > div { top: 66%; left: var(--_pad); right: var(--_pad); }
.bm[data-table='stack'] h3 { font-size: clamp(2rem, 9vw, 3.25rem); }
.bm[data-table='stack'] h2 { font-size: min(13.5vw, 8.4svh); }
`;export{e as default};