var e=`/* Photo Path. Everything is scoped under .pp.
   Prefer your own typefaces? Delete the import and set --pp-display and --pp-text on .pp or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Hedvig+Letters+Serif&family=Schibsted+Grotesk:wght@400;600&display=swap');

.pp { --_pad: max(20px, 3.2vw); position: relative; font: 400 1.125rem/1.45 var(--pp-text, 'Schibsted Grotesk', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.pp, .pp * { box-sizing: border-box; }
.pp :where(h1, h2, p, figure) { margin: 0; }
.pp a { color: inherit; }
.pp a:focus-visible { outline: 3px solid currentColor; outline-offset: 5px; }

.pp-top { position: absolute; z-index: 5; inset: 0 0 auto; display: flex; justify-content: space-between; padding: 12px var(--_pad); }
.pp-top a { display: inline-flex; align-items: center; min-height: 48px; font-weight: 600; text-decoration: none; transition: color 400ms; }
.pp .pp-brand { color: var(--_left); }
.pp .pp-short { color: var(--_right); text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 1px; }
@media (hover: hover) { .pp-top a:hover { text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 2px; } }

.pp-label { font-weight: 600; font-variant-numeric: tabular-nums; }
.pp-words { margin: 0.12em 0 0.3em; font: 400 clamp(3.25rem, 9vw, 9.5rem) / 0.98 var(--pp-display, 'Hedvig Letters Serif', Georgia, serif); letter-spacing: -0.045em; }
.pp-words span { display: block; }
.pp-words b { display: inline-block; font-weight: inherit; white-space: nowrap; }
.pp-words i { display: inline-block; font-style: normal; }
.pp-text { max-width: 23em; font-size: 1.25rem; line-height: 1.42; text-wrap: pretty; }
.pp-act { display: grid; justify-items: start; gap: 12px; margin-top: 28px; }
.pp-act small { font-size: 0.9375rem; }
.pp .pp-go { display: inline-flex; align-items: center; min-height: 62px; padding: 0 34px; border-radius: 31px; background: var(--_ink); color: var(--_ground); font-size: 1.1875rem; font-weight: 600; text-decoration: none; transition: scale 300ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.pp .pp-go:focus-visible { outline-color: var(--_ink); }
.pp-go:active { scale: 0.97; }
@media (hover: hover) { .pp-go:hover { scale: 1.04; } }
.pp-photo figcaption { padding-top: 12px; font-size: 1rem; color: var(--_ink); }
.pp-photo img { display: block; width: 100%; aspect-ratio: var(--_ratio); object-fit: cover; }
.pp-view, .pp-hint { display: none; }

/* Without script, or when motion is unwelcome: the stops lie below each other */
.pp:not([data-live]) .pp-stop { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); align-items: center; gap: 48px; padding: 104px var(--_pad) 72px; background: var(--_ground); }

/* The journey */
.pp[data-live] .pp-stage { position: sticky; top: 0; height: 100svh; overflow: hidden; }
.pp[data-live] .pp-view { display: block; position: absolute; inset: 0; }
.pp-view canvas { display: block; width: 100%; height: 100%; }
.pp[data-live] .pp-say { position: absolute; z-index: 3; left: 0; width: max-content; will-change: transform; }
.pp[data-live] .pp-words { font-size: clamp(3.4rem, calc(var(--_u) * 19), 13rem); white-space: nowrap; }
.pp[data-live] .pp-words span { overflow: clip; overflow-clip-margin: 0.02em; padding: 0.06em 0.06em 0.16em; margin: 0 -0.06em -0.18em; }
.pp[data-live] .pp-words i { will-change: transform; }
.pp[data-live] :is(.pp-label, .pp-text, .pp-act) { opacity: var(--_say, 0); translate: 0 calc((1 - var(--_say, 0)) * 26px); }
.pp[data-live] .pp-act:focus-within { opacity: 1; }
.pp[data-live] .pp-photo { position: absolute; z-index: 1; top: 0; left: 0; will-change: transform; }
.pp[data-live] .pp-photo img { height: var(--_h); aspect-ratio: auto; clip-path: inset(0 0 calc((1 - var(--_open, 0)) * 100%) 0); }
.pp[data-live] .pp-photo[data-drawn] img { opacity: 0; }
.pp[data-live] .pp-photo figcaption { opacity: calc(var(--_open, 0) * 3 - 2); white-space: nowrap; }
.pp[data-live] [data-on='false'] { visibility: hidden; }
.pp[data-live] .pp-stop:last-of-type .pp-say { visibility: visible; }
.pp[data-live] .pp-hint { display: block; position: absolute; z-index: 4; right: var(--_pad); bottom: 22px; padding: 6px 0; color: var(--pp-hint, #1f1204); font-weight: 600; pointer-events: none; }

@media (max-width: 760px) {
  .pp[data-live] .pp-text { max-width: min(23em, calc(100vw - 40px)); white-space: normal; }
  .pp[data-live] .pp-words { font-size: clamp(3.1rem, 16.5vw, 6.5rem); }
}
`;export{e as default};