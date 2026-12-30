var e=`/* Arch Walk. Everything is scoped under .aw.
   Prefer your own typefaces? Delete the import and set --aw-display and --aw-text on .aw or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Marcellus&family=Questrial&display=swap');

.aw { --_pad: max(22px, 5vw); position: relative; background: #f0694f; color: #2b0a12; font: 400 1.5rem/1.35 var(--aw-text, 'Questrial', 'Century Gothic', Arial, sans-serif); }
.aw, .aw * { box-sizing: border-box; }
.aw :where(h1, h2, p) { margin: 0; }
.aw-stage { position: relative; display: grid; align-content: space-evenly; min-height: max(100svh, 600px); padding: 40px var(--_pad); overflow: clip; isolation: isolate; }
.aw-view { position: absolute; inset: 0; z-index: -1; }
.aw-view img, .aw-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.aw[data-live] .aw-view img { opacity: 0; }
.aw-view canvas { transition: opacity 700ms; }
.aw[data-live]:not([data-begun]) canvas { opacity: 0; }
.aw :is(h1, h2) { font: 400 clamp(3.5rem, 7vw, 8.25rem)/0.98 var(--aw-display, 'Marcellus', 'Optima', 'Palatino', serif); letter-spacing: -0.03em; text-wrap: balance; }
.aw-open { max-width: 38vw; }
.aw p { max-width: 17em; margin-top: 1em; text-wrap: balance; }
.aw a { display: inline-flex; align-items: center; min-height: 58px; margin-top: 1em; padding: 0 30px; border-radius: 999px; background: #2b0a12; color: #fff; text-decoration: none; transition: background-color 160ms, color 160ms; }
.aw a:focus-visible { outline: 3px solid #2b0a12; outline-offset: 4px; }
@media (hover: hover) { .aw a:hover { background: #fff; color: #2b0a12; } }

.aw[data-live=''] .aw-stage { position: sticky; top: 0; height: max(100svh, 600px); }
.aw[data-live=''] :is(.aw-open, .aw-close) { position: absolute; }
.aw[data-begun] :is(.aw-open, .aw-close) { transition: opacity 420ms, translate 800ms cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s; }
.aw[data-live=''] .aw-open { top: 50%; left: var(--_pad); translate: 0 -50%; }
.aw[data-live=''] .aw-close { top: 50%; left: 50%; width: min(80vw, 62svh); translate: -50% -50%; text-align: center; }
.aw[data-live=''] .aw-close h2 { font-size: clamp(3rem, min(12vw, 10.5svh), 7rem); }
.aw[data-live='']:not([data-at='start']) .aw-open { opacity: 0; visibility: hidden; translate: -30px -50%; transition-delay: 0s, 0s, 420ms; }
.aw[data-live='']:not([data-at='end']) .aw-close { opacity: 0; visibility: hidden; translate: -50% calc(-50% + 24px); transition-delay: 0s, 0s, 420ms; }
.aw[data-live='calm'] .aw-close h2 { font-size: 2.5rem; }
.aw[data-live='calm'] .aw-stage { align-content: center; gap: 48px; }

@media (max-aspect-ratio: 95 / 100) {
  .aw { font-size: 1.25rem; }
  .aw :is(h1, h2) { font-size: clamp(2.75rem, 12.5vw, 6rem); }
  .aw-open { max-width: none; }
  .aw[data-live=''] .aw-open { top: auto; bottom: 5svh; right: var(--_pad); translate: none; }
  .aw[data-live='']:not([data-at='start']) .aw-open { translate: 0 24px; }
  .aw[data-live='calm'] .aw-stage { align-content: end; padding-top: 58svh; gap: 28px; }
  .aw p { margin-top: 0.6em; }
}
`;export{e as default};