var e=`/* Two Sides. Everything is scoped under .ts.
   Prefer your own typefaces? Delete the import and set --ts-display and --ts-text on .ts or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Chonburi&family=Mulish:wght@500;700&display=swap');

.ts { --_pad: max(20px, 3.2vw); position: relative; background: #140805; font: 500 1.125rem/1.45 var(--ts-text, 'Mulish', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.ts, .ts * { box-sizing: border-box; }
.ts :where(h2, h3, p, ul) { margin: 0; padding: 0; }
.ts-stage { position: relative; display: grid; grid-template-columns: 1fr 1fr; min-height: max(100svh, 620px); overflow: hidden; }
.ts-title { position: absolute; z-index: 3; top: 26px; left: var(--_pad); max-width: 40%; font: 700 1.125rem/1.35 var(--ts-text, 'Mulish', 'Helvetica Neue', Arial, sans-serif); }
.ts-view { display: none; }

.ts-side { position: relative; isolation: isolate; display: flex; flex-direction: column; justify-content: space-between; padding: 72px var(--_pad) 36px; overflow: hidden; }
.ts-side > img { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; }
.ts-side::before { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(rgb(10 4 2 / 0.5), rgb(10 4 2 / 0.1) 45%, rgb(10 4 2 / 0.75)); }
.ts-ice::before { background: linear-gradient(rgb(232 244 250 / 0.75), rgb(232 244 250 / 0.2) 42%, rgb(232 244 250 / 0.88) 62%); }
.ts-ice { align-items: flex-end; text-align: right; }
.ts-side h3 { font: 400 clamp(5rem, min(20vw, 42svh), 24rem) / 0.95 var(--ts-display, 'Chonburi', 'Didot', Georgia, serif); letter-spacing: -0.045em; }
.ts-foot { display: grid; gap: 18px; width: min(100%, 25em); }
.ts-ice .ts-foot { justify-items: end; }
.ts-foot ul { display: grid; width: 100%; list-style: none; }
.ts-foot li { display: flex; justify-content: space-between; gap: 20px; padding: 11px 0; border-bottom: 1px solid color-mix(in srgb, currentColor 40%, transparent); font-weight: 700; text-align: left; }
.ts-foot li span + span { font-weight: 500; }
.ts-foot p { max-width: 21em; font-size: 1.1875rem; text-wrap: balance; }
.ts-foot a { justify-self: start; display: inline-flex; align-items: center; min-height: 54px; padding: 0 28px; background: var(--_ink); color: #2a0d02; font-weight: 700; text-decoration: none; transition: background-color 200ms; }
.ts-ice .ts-foot a { justify-self: end; color: #eef8fd; }
.ts-foot a:focus-visible { outline: 3px solid var(--_ink); outline-offset: 4px; }
@media (hover: hover) { .ts-fire .ts-foot a:hover { background: #ffb765; } .ts-ice .ts-foot a:hover { background: #17506f; } }

/* The living edge */
.ts[data-live] .ts-stage { display: block; height: max(100svh, 620px); }
.ts[data-live] .ts-view { display: block; position: absolute; inset: 0; opacity: 0; transition: opacity 500ms; }
.ts[data-begun] .ts-view { opacity: 1; }
.ts-view canvas { display: block; width: 100%; height: 100%; }
.ts[data-live] .ts-side { position: absolute; inset: 0 auto 0 0; width: var(--_part, 50%); }
.ts[data-live] .ts-ice { left: auto; right: 0; }
.ts[data-drawn] .ts-side > img { opacity: 0; }
.ts[data-drawn] .ts-side::before { display: none; }
.ts[data-live] :is(h3, .ts-foot) { opacity: var(--_come, 0); }
.ts[data-live] h3 { width: max-content; transform-origin: 0 0; scale: var(--_size, 0.8); translate: 0 calc((1 - var(--_come, 0)) * 40px); }
.ts[data-live] .ts-ice h3 { transform-origin: 100% 0; }
.ts[data-live] .ts-foot { flex: none; }
.ts[data-live] .ts-foot p { opacity: var(--_half, 1); max-height: calc(var(--_half, 1) * 6em); }
.ts[data-live] .ts-foot ul { grid-template-rows: auto; max-height: calc(var(--_open, 0) * 170px); overflow: hidden; opacity: calc(var(--_open, 0) * 2 - 1); }

/* Tall screens: ice above, fire below */
@media (max-aspect-ratio: 17/20) {
  .ts-stage { grid-template-columns: 1fr; }
  .ts-ice { order: -1; }
  .ts-side { min-height: 60svh; padding-block: 24px; }
  .ts-title { position: relative; top: 0; order: -2; max-width: none; padding: 24px 0; }
  .ts-side h3 { font-size: clamp(5.5rem, 32vw, 15rem); }
  .ts[data-live] .ts-stage { height: max(100svh, 720px); }
  .ts[data-live] .ts-title { position: absolute; top: 20px; color: var(--_ice, #0b2536) !important; padding: 0; }
  .ts[data-live] .ts-side { inset: auto 0 0; width: 100%; height: var(--_part, 50%); min-height: 0; }
  .ts[data-live] .ts-ice { inset: 0 0 auto; padding-top: 52px; align-items: flex-start; justify-content: flex-start; gap: 6px; text-align: left; }
  .ts[data-live] .ts-ice .ts-foot { justify-items: start; } .ts[data-live] .ts-ice .ts-foot a { justify-self: start; } .ts[data-live] .ts-ice h3 { transform-origin: 0 0; }
  .ts[data-live] .ts-fire { padding-top: 64px; }
  .ts[data-live] h3 { margin-bottom: calc((var(--_size, 0.8) - 1) * 0.95em); }
  .ts-foot { gap: 12px; } .ts-foot li { padding: 7px 0; }
}
`;export{e as default};