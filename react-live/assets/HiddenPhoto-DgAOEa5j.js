var e=`/* Hidden Photo. Everything is scoped under .hp.
   Prefer your own typefaces? Delete the import and set --hp-display and --hp-text on .hp or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Onest:wght@400;600&display=swap');

.hp { --_pad: max(20px, 3.2vw); position: relative; background: #5fb3a5; color: var(--hp-ink); font: 400 1.125rem/1.45 var(--hp-text, 'Onest', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.hp, .hp * { box-sizing: border-box; }
.hp :where(h1, h2, p) { margin: 0; }
.hp a { color: inherit; }
.hp a:focus-visible { outline: 3px solid currentColor; outline-offset: 4px; }

.hp-stage { position: relative; }
.hp-top { position: absolute; z-index: 4; inset: 0 0 auto; display: flex; justify-content: space-between; align-items: center; padding: 14px var(--_pad); transition: color 500ms; }
.hp-top nav { display: flex; gap: clamp(20px, 2.6vw, 40px); }
.hp-top a { display: inline-flex; align-items: center; min-height: 48px; font-weight: 600; text-decoration: none; }
.hp .hp-brand { font: 400 1.375rem/1 var(--hp-display, 'Dela Gothic One', Impact, sans-serif); }
@media (hover: hover) { .hp-top a:hover { text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 2px; } }

.hp-words { font: 400 clamp(4rem, min(17.6vw, 34svh), 24rem) / 0.94 var(--hp-display, 'Dela Gothic One', Impact, sans-serif); letter-spacing: -0.045em; }
.hp-words span { display: block; width: fit-content; white-space: nowrap; }
.hp-say { max-width: 20em; font-size: 1.25rem; line-height: 1.4; text-wrap: pretty; }
.hp-below { color: var(--hp-deep); }
.hp-go { display: inline-flex; align-items: center; min-height: 62px; padding: 0 32px; border-radius: 31px; background: #ff5a36; font-size: 1.1875rem; font-weight: 600; text-decoration: none; transition: scale 300ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.hp a.hp-go { color: #1c0701; }
.hp .hp-go:focus-visible { outline-color: #fff; }
.hp-go:active { scale: 0.97; }
@media (hover: hover) { .hp-go:hover { scale: 1.04; } }
.hp-view, .hp-hint { display: none; }

/* Without script, or when motion is unwelcome: the surface, and below it what it hides */
.hp-side { position: relative; isolation: isolate; display: grid; align-content: space-between; gap: 32px; min-height: 100svh; padding: 100px var(--_pad) 40px; overflow: hidden; }
.hp-photo { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; object-fit: cover; }
.hp-below .hp-say { text-shadow: 0 0 18px rgb(0 40 50 / 0.9); }
.hp:not([data-live]) .hp-go { position: absolute; z-index: 3; right: var(--_pad); bottom: 40px; }

/* The water */
.hp[data-live] { height: var(--_dive); }
.hp[data-live] .hp-stage { position: sticky; top: 0; height: 100svh; overflow: hidden; }
.hp[data-live] .hp-view { display: block; position: absolute; inset: 0; opacity: 0; transition: opacity 700ms; }
.hp[data-begun] .hp-view { opacity: 1; }
.hp-view canvas { display: block; width: 100%; height: 100%; }
.hp[data-live] .hp-side { position: absolute; inset: 0; min-height: 0; pointer-events: none; }
.hp[data-live] .hp-photo { opacity: 0; }
.hp[data-live]:not([data-begun]) .hp-above .hp-photo { opacity: 1; }
.hp[data-live] .hp-words { color: transparent; }
.hp[data-live]:not([data-begun]) .hp-below { visibility: hidden; }
.hp[data-live] .hp-go { position: absolute; z-index: 4; right: var(--_pad); bottom: 36px; }
.hp[data-side='below'] .hp-top { color: var(--hp-deep); }
.hp[data-live] .hp-hint { display: block; position: absolute; z-index: 3; left: 50%; bottom: 52px; translate: -50% 0; font-weight: 600; pointer-events: none; }

@media (max-width: 760px) {
  .hp-words { font-size: clamp(3.6rem, 24vw, 11rem); }
  .hp-side { padding-bottom: 128px; }
  .hp .hp-go { right: var(--_pad); left: var(--_pad); justify-content: center; }
  .hp[data-live] .hp-go { bottom: 28px; }
  .hp[data-live] .hp-hint { display: none; }
}
`;export{e as default};