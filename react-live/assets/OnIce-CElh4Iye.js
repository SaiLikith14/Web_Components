var e=`/* On Ice. Everything is scoped under .oi.
   Prefer your own typefaces? Delete the import and set --oi-display and --oi-text on .oi or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@500;700&family=Syne:wght@800&display=swap');

.oi { --_pad: max(20px, 3.4vw); position: relative; background: var(--_wall); color: var(--_type); font: 500 1.375rem/1.3 var(--oi-text, 'Manrope', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.oi, .oi * { box-sizing: border-box; }
.oi :where(h2, h3, p, ul) { margin: 0; padding: 0; }
.oi ul { list-style: none; }
.oi-stage { position: relative; padding: clamp(24px, 5svh, 48px) var(--_pad); }
.oi h2 { position: relative; font-size: 1.375rem; font-weight: 700; line-height: 1.2; }
.oi h3 { font: 800 4rem/1 var(--oi-display, 'Syne', 'Arial Black', sans-serif); letter-spacing: -0.03em; }
.oi strong { display: block; margin-top: 6px; }
.oi-items { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); gap: 40px 24px; margin: 32px 0 !important; }
.oi-items img { display: block; width: 100%; aspect-ratio: 1; margin-bottom: 16px; border-radius: 10px; object-fit: cover; }
.oi-items p { margin-top: 8px; text-wrap: balance; }
.oi-stage > a { display: inline-flex; align-items: center; min-height: 58px; padding: 0 28px; border-radius: 10px; background: var(--_type); color: #fff; font-size: 1.1875rem; font-weight: 700; text-decoration: none; transition: background-color 180ms, color 180ms; }
.oi a:focus-visible, .oi button:focus-visible { outline: 3px solid var(--_type); outline-offset: 4px; }
@media (hover: hover) { .oi-stage > a:hover { background: #fff; color: var(--_type); } }
.oi-view, .oi-steps { display: none; }

/* The melting blocks */
.oi[data-live] .oi-stage { height: max(100svh, 600px); padding: 0; overflow: clip; }
.oi[data-live=''] .oi-stage { position: sticky; top: 0; }
.oi[data-live] .oi-view { display: block; position: absolute; inset: 0; }
.oi-view canvas { display: block; width: 100%; height: 100%; }
.oi[data-live]:not([data-begun]) .oi-view { opacity: 0; }
.oi[data-live] img { position: absolute; width: 1px; height: 1px; opacity: 0; }
.oi[data-live] h2 { position: absolute; left: var(--_pad); top: clamp(24px, 5svh, 48px); }
.oi[data-live] .oi-items { position: static; display: block; margin: 0 !important; }
.oi[data-live] .oi-items li { position: absolute; left: var(--_pad); bottom: clamp(24px, 5svh, 48px); width: min(26vw, 15em); opacity: 0; translate: 0 16px; transition: opacity 180ms, translate 180ms; }
.oi[data-live] .oi-items [data-on='true'] { opacity: 1; translate: none; transition: opacity 400ms 160ms, translate 700ms 160ms cubic-bezier(0.16, 1, 0.3, 1); }
.oi[data-live] h3 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.oi[data-live] .oi-steps { position: absolute; right: var(--_pad); top: calc(clamp(24px, 5svh, 48px) - 11px); display: flex; gap: 22px; }
.oi-steps button { min-height: 44px; padding: 0; border: 0; background: none; color: inherit; font: inherit; font-size: 1.1875rem; cursor: pointer; }
.oi-steps button[aria-pressed='true'] { font-weight: 700; text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 7px; }
.oi[data-live] .oi-stage > a { position: absolute; right: var(--_pad); bottom: clamp(24px, 5svh, 48px); }

@media (max-width: 767px) { .oi[data-live] .oi-steps { left: calc(var(--_pad)); right: auto; top: calc(clamp(24px, 5svh, 48px) + 30px); } }
@media (max-aspect-ratio: 19/20) {
  .oi-stage, .oi h2 { font-size: 1.25rem; }
  .oi[data-live] .oi-items li { bottom: calc(clamp(24px, 5svh, 48px) + 76px); width: calc(100% - 2 * var(--_pad)); }
  .oi strong { display: inline; margin-left: 10px; }
  .oi[data-live] .oi-stage > a { left: var(--_pad); right: auto; }
}
`;export{e as default};