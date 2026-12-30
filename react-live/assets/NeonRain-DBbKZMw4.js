var e=`/* Neon Rain. Everything is scoped under .nr.
   Prefer your own typefaces? Delete the import and set --nr-display and --nr-text on .nr or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Gantari:wght@500;700&family=Tilt+Neon&display=swap');

.nr { --_pad: max(22px, 4vw); position: relative; background: #0a0b11; color: #fff; font: 500 1.375rem/1.4 var(--nr-text, 'Gantari', 'Helvetica Neue', Arial, sans-serif); }
.nr, .nr * { box-sizing: border-box; }
.nr :where(h2, p) { margin: 0; }
.nr-stage { position: relative; display: flex; flex-direction: column; justify-content: space-between; min-height: max(100svh, 600px); overflow: clip; isolation: isolate; }
.nr-view { position: absolute; inset: 0; z-index: -1; }
.nr-view img, .nr-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.nr-view img { opacity: 0.4; }
.nr-view img + img { display: none; }
.nr[data-live] .nr-view img { display: block; opacity: 0; }
.nr h2 { padding: 12svh var(--_pad) 40px; font: 400 clamp(3.5rem, 13vw, 14rem)/0.98 var(--nr-display, 'Tilt Neon', 'Arial Rounded MT Bold', sans-serif); text-align: center; }
.nr h2 span { display: block; color: #fff; text-shadow: 0 0 0.04em var(--_c), 0 0 0.12em var(--_c), 0 0 0.4em var(--_c); }
.nr[data-live] h2 { position: absolute; inset: 0 0 auto; opacity: 0; pointer-events: none; }
.nr-foot { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-top: auto; padding: 0 var(--_pad) clamp(24px, 4.5svh, 48px); }
.nr-foot > div { display: flex; flex-wrap: wrap; align-items: center; gap: 18px 32px; }
.nr p { max-width: 21em; text-wrap: balance; text-shadow: 0 1px 14px #0a0b11, 0 0 4px #0a0b11; }
.nr a, .nr button { display: inline-flex; flex: none; align-items: center; min-height: 56px; padding: 0 26px; border: 0; border-radius: 6px; font: 700 1.125rem/1 var(--nr-text, 'Gantari', 'Helvetica Neue', Arial, sans-serif); text-decoration: none; cursor: pointer; transition: background-color 160ms, color 160ms; }
.nr a { background: #fff; color: #0a0b11; }
.nr button { display: none; background: #0a0b11b8; color: #fff; }
.nr[data-live=''] button { display: inline-flex; }
.nr :is(a, button):focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
@media (hover: hover) { .nr a:hover { background: #2ff0b0; } .nr button:hover { background: #0a0b11; } }

.nr[data-live] .nr-stage { height: max(100svh, 600px); }
.nr[data-live=''] .nr-stage { position: sticky; top: 0; }
.nr-view canvas { transition: opacity 500ms; }
.nr[data-live]:not([data-begun]) canvas { opacity: 0; }

@media (max-width: 767px) { .nr { font-size: 1.1875rem; } .nr-foot { padding-top: 56px; background: linear-gradient(#0a0b1100, #0a0b11cc 72px); } .nr-foot { flex-wrap: wrap; align-items: center; justify-content: flex-start; gap: 14px; } .nr-foot > div { display: contents; } .nr p { flex: 0 0 100%; } .nr a, .nr button { min-height: 50px; padding: 0 20px; font-size: 1.0625rem; } }
`;export{e as default};