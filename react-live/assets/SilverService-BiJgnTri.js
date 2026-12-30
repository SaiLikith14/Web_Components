var e=`/* Silver Service. Everything is scoped under .sv.
   Prefer your own typefaces? Delete the import and set --sv-display and --sv-text on .sv or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Calistoga&family=Outfit:wght@500;700&display=swap');

.sv { --_pad: max(20px, 4vw); position: relative; background: var(--_cloth); color: var(--_type); font: 500 1.1875rem/1.35 var(--sv-text, 'Outfit', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.sv, .sv * { box-sizing: border-box; }
.sv :where(h2, h3, p, ul) { margin: 0; padding: 0; }
.sv ul { list-style: none; }
.sv-stage { position: relative; padding: clamp(24px, 5svh, 52px) var(--_pad); }
.sv h2 { position: relative; font-size: 1.375rem; font-weight: 700; line-height: 1.2; }
.sv h3 { font: 400 clamp(2rem, 3vw, 3rem)/1 var(--sv-display, 'Calistoga', 'Cooper Black', Georgia, serif); letter-spacing: -0.015em; text-wrap: balance; }
.sv p { max-width: 18em; margin-top: 14px; font-size: 1.375rem; line-height: 1.25; text-wrap: balance; }
.sv-courses { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); gap: 44px 28px; margin: 32px 0 40px !important; }
.sv-plate { position: relative; display: block; aspect-ratio: 1; margin-bottom: 20px; border-radius: 50%; overflow: hidden; }
.sv-plate img { position: absolute; left: 50%; top: 50%; max-width: none; height: auto; }
.sv-foot { position: relative; z-index: 2; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; }
.sv-foot a { display: inline-flex; align-items: center; flex: none; min-height: 58px; padding: 0 28px; background: var(--_type); color: #14205c; font-weight: 700; text-decoration: none; transition: background-color 180ms; }
.sv a:focus-visible, .sv button:focus-visible { outline: 3px solid var(--_type); outline-offset: 4px; }
@media (hover: hover) { .sv-foot a:hover { background: #ffc24a; } }
.sv-menu, .sv-view { display: none; }

/* The laid table */
.sv[data-live] .sv-stage { height: max(100svh, 580px); padding: 0; overflow: clip; }
.sv[data-live=''] .sv-stage { position: sticky; top: 0; }
.sv[data-live] .sv-view { display: block; position: absolute; inset: 0; }
.sv-view canvas { display: block; width: 100%; height: 100%; }
.sv[data-live] .sv-plate, .sv-view img { position: absolute; width: 1px; height: 1px; opacity: 0; }
.sv[data-live] h2 { position: absolute; left: var(--_pad); top: clamp(24px, 5svh, 52px); }
.sv[data-live] .sv-courses { display: block; margin: 0 !important; }
.sv[data-live] .sv-courses li { position: absolute; left: var(--_pad); top: 0; bottom: 6svh; display: flex; flex-direction: column; justify-content: center; width: 37vw; opacity: 0; translate: 0 34px; rotate: -1.5deg; transition: opacity 160ms, translate 200ms, rotate 200ms; pointer-events: none; }
.sv[data-live] .sv-courses [data-on='true'] { opacity: 1; translate: none; rotate: none; transition: opacity 260ms, translate 800ms cubic-bezier(0.16, 1.25, 0.3, 1), rotate 800ms cubic-bezier(0.16, 1.25, 0.3, 1); }
.sv[data-live] h3 { font-size: clamp(3rem, min(7.2vw, 14svh), 9rem); line-height: 0.94; }
.sv[data-live] .sv-foot { position: absolute; left: var(--_pad); right: var(--_pad); bottom: clamp(20px, 4svh, 42px); }
.sv[data-live] .sv-menu { display: flex; flex-wrap: wrap; gap: 2px 24px; margin-left: -4px; }
.sv-menu button { min-height: 44px; padding: 0 4px; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; opacity: 0.72; transition: opacity 160ms; }
.sv-menu button[aria-pressed='true'] { font-weight: 700; opacity: 1; text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 7px; }
@media (hover: hover) { .sv-menu button:hover { opacity: 1; } }

@media (max-width: 1023px) { .sv[data-live] .sv-menu { display: none; } .sv[data-live] .sv-foot { justify-content: flex-end; } }
@media (max-aspect-ratio: 17/20) {
  .sv[data-live] .sv-courses li { top: 61svh; bottom: auto; width: calc(100% - 2 * var(--_pad)); }
  .sv[data-live] h3 { font-size: min(13.5vw, 7.6svh); }
  .sv[data-live] .sv-foot { justify-content: flex-start; }
}
@media (max-width: 359px) { .sv[data-live] h2 { width: 7.5em; } }
@media (max-width: 599px) { .sv p { margin-top: 10px; font-size: 1.1875rem; } .sv h2 { font-size: 1.1875rem; } .sv-foot a { min-height: 52px; } }

/* Without the buttons, a still version shows every dish. */
@media (max-width: 1023px) {
  .sv[data-live='calm'] .sv-stage { height: auto; padding: clamp(24px, 5svh, 52px) var(--_pad); }
  .sv[data-live='calm'] .sv-view { display: none; }
  .sv[data-live='calm'] h2, .sv[data-live='calm'] .sv-foot { position: relative; inset: auto; }
  .sv[data-live='calm'] .sv-courses { display: grid; margin: 32px 0 40px !important; }
  .sv[data-live='calm'] .sv-courses li { position: static; display: block; width: auto; opacity: 1; translate: none; rotate: none; pointer-events: auto; }
  .sv[data-live='calm'] .sv-plate { position: relative; width: auto; height: auto; opacity: 1; }
  .sv[data-live='calm'] h3 { font-size: clamp(2rem, 5vw, 3rem); }
}
`;export{e as default};