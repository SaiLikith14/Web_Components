var e=`/* Fogged Glass. Everything is scoped under .fg.
   Prefer your own typefaces? Delete the import and set --fg-display and --fg-text on .fg or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Reenie+Beanie&family=Sora:wght@500;700&display=swap');

.fg { --_pad: max(20px, 3.4vw); position: relative; background: #1b2430; color: #fff; font: 500 1.75rem/1.25 var(--fg-text, 'Sora', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.fg, .fg * { box-sizing: border-box; }
.fg :where(h2, p) { margin: 0; }
.fg-stage { position: relative; display: flex; flex-direction: column; justify-content: space-between; gap: 40px; height: max(100svh, 580px); overflow: clip; isolation: isolate; }
.fg-view { position: absolute; inset: 0; z-index: -1; }
.fg-view img, .fg-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.fg:not([data-live]) .fg-view img { filter: brightness(0.5); }
.fg[data-begun] .fg-view img { opacity: 0; }
.fg-write { padding: 8svh var(--_pad) 0; font: 400 clamp(3.5rem, 11vw, 9rem)/0.8 var(--fg-display, 'Reenie Beanie', 'Segoe Print', cursive); }
.fg[data-live] .fg-write { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); }
.fg-end { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-top: auto; padding: 0 var(--_pad) clamp(24px, 5svh, 48px); }
.fg p { max-width: 14em; text-wrap: balance; }
.fg a { display: inline-flex; align-items: center; flex: none; min-height: 58px; padding: 0 28px; border-radius: 29px; background: #ffe14d; color: #1b2430; font-size: 1.1875rem; font-weight: 700; text-decoration: none; transition: background-color 180ms; }
.fg a:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
@media (hover: hover) { .fg a:hover { background: #fff; } }

/* The window */
.fg[data-live=''] .fg-stage { position: sticky; top: 0; touch-action: pan-y; }
.fg[data-live=''] .fg-end { visibility: hidden; opacity: 0; translate: 0 24px; transition: opacity 260ms, translate 260ms, visibility 0s 260ms; }
.fg[data-live=''][data-open='true'] .fg-end { visibility: visible; opacity: 1; translate: none; transition: opacity 500ms, translate 800ms cubic-bezier(0.16, 1, 0.3, 1); }

@media (max-width: 767px) {
  .fg { font-size: 1.5rem; }
  .fg-end { flex-direction: column; align-items: flex-start; }
}
`;export{e as default};