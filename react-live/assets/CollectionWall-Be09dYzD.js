var e=`/* Collection Wall. Everything is scoped under .cw.
   Prefer your own typefaces? Delete the import and set --cw-display and --cw-text on .cw or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Nunito+Sans:opsz,wght@6..12,600;6..12,800&display=swap');

.cw { --_type: #2b1020; position: relative; background: var(--cw-ground, #ece6ff); color: var(--_type); font: 600 1.125rem/1.4 var(--cw-text, 'Nunito Sans', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.cw, .cw * { box-sizing: border-box; }
.cw :where(h2, h3, p, ul) { margin: 0; padding: 0; }
.cw a { color: inherit; }

.cw-head { padding: clamp(28px, 5svh, 56px) max(20px, 3.2vw); }
.cw-head h2 { max-width: 9.2em; font: 400 clamp(3rem, min(10.4vw, 19svh), 13rem) / 0.92 var(--cw-display, 'Bagel Fat One', 'Arial Rounded MT Bold', sans-serif); letter-spacing: -0.02em; text-wrap: balance; }
.cw-head div { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 32px; margin-top: clamp(16px, 2.6svh, 28px); }
.cw-head p { max-width: 25em; font-size: 1.25rem; text-wrap: pretty; }
.cw-head a { display: inline-flex; align-items: center; min-height: 56px; padding: 0 28px; border-radius: 28px; background: var(--_type); color: #fff; font-weight: 800; text-decoration: none; transition: background-color 200ms; }
.cw-head a:focus-visible { outline: 3px solid var(--_type); outline-offset: 4px; }
@media (hover: hover) { .cw-head a:hover { background: #d0021b; } }
@media (max-width: 719px) { .cw-head h2 { font-size: min(15.6vw, 13svh); } }

.cw-view { display: none; }
.cw-wall { display: grid; grid-template-columns: repeat(2, 1fr); list-style: none; }
@media (min-width: 720px) { .cw-wall { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1100px) { .cw-wall { grid-template-columns: repeat(4, 1fr); } }
.cw-tile { container-type: inline-size; background: var(--_ground); }
.cw-tile > a { position: relative; display: flex; flex-direction: column; height: 100%; text-decoration: none; }
.cw-tile h3 { padding: 3cqw 6cqw 0; font: 400 25cqw/1.08 var(--cw-display, 'Bagel Fat One', 'Arial Rounded MT Bold', sans-serif); letter-spacing: -0.02em; }
.cw-tile p { max-width: 17em; padding: 4.5cqw 6cqw 10px; font-size: clamp(0.9375rem, 5cqw, 1.25rem); line-height: 1.3; text-wrap: balance; }
.cw-tile img { display: block; width: 100%; aspect-ratio: 4 / 5; margin-top: auto; object-fit: cover; }
.cw-tile span { position: absolute; left: 6cqw; bottom: 6cqw; display: flex; align-items: center; min-height: 48px; padding: 0 22px; border-radius: 24px; background: var(--_ink); color: var(--_ground); font-weight: 800; opacity: 0; translate: 0 14px; transition: opacity 200ms, translate 320ms cubic-bezier(0.2, 1.4, 0.4, 1); }
.cw-tile > a:focus-visible { outline: 4px solid var(--_ink); outline-offset: -10px; }
.cw-tile > a:focus-visible span { opacity: 1; translate: none; }
@media (hover: hover) { .cw-tile > a:hover span { opacity: 1; translate: none; } }

/* The living wall */
.cw[data-live] .cw-stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: clip; }
.cw[data-live] .cw-head { position: absolute; inset: 0 0 auto; }
.cw[data-live] .cw-view { display: block; position: absolute; inset: 0; pointer-events: none; }
.cw-view canvas { display: block; width: 100%; height: 100%; }
.cw[data-live] .cw-wall { position: absolute; inset: 0; display: block; pointer-events: none; }
.cw[data-live] .cw-tile { position: absolute; left: 0; top: 0; background: none; pointer-events: auto; will-change: transform; }
.cw[data-live]:not([data-begun]) .cw-tile { visibility: hidden; }
.cw[data-live] .cw-tile img { position: absolute; inset: 0; z-index: -1; height: 100%; opacity: 0; }

@media (prefers-reduced-motion: reduce) { .cw-tile span { transition: none; } }
`;export{e as default};