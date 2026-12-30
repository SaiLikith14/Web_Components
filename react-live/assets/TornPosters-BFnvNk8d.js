var e=`/* Torn Posters. Everything is scoped under .tp.
   Prefer your own typefaces? Delete the import and set --tp-display and --tp-text on .tp or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders:wght@900&family=Pathway+Extreme:wght@500;700&display=swap');

.tp { --_pad: max(24px, 6vw); position: relative; background: #a49c93; color: #14110f; font: 500 1.375rem/1.4 var(--tp-text, 'Pathway Extreme', 'Helvetica Neue', Arial, sans-serif); }
.tp, .tp * { box-sizing: border-box; }
.tp :where(h2, p, ul) { margin: 0; padding: 0; }
.tp-stage { position: relative; display: grid; align-items: center; min-height: max(100svh, 600px); overflow: clip; isolation: isolate; }
.tp-view { position: absolute; inset: 0; z-index: -1; }
.tp-view img, .tp-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.tp-view img + img { display: none; }
.tp[data-live] .tp-view img { display: block; opacity: 0; }
.tp-words { max-width: 1100px; padding: 40px var(--_pad); }
.tp h2 { max-width: 6em; font: 900 clamp(4rem, min(12.5vw, 21svh), 14rem)/0.82 var(--tp-display, 'Big Shoulders', 'Impact', 'Arial Narrow Bold', sans-serif); letter-spacing: -0.02em; text-transform: uppercase; text-wrap: balance; }
.tp ul { display: flex; flex-wrap: wrap; gap: 4px 28px; margin-top: 1.4em; list-style: none; }
.tp b { font-weight: 700; }
.tp p { max-width: 25em; margin-top: 1.3em; text-wrap: balance; }
.tp a { display: inline-flex; align-items: center; min-height: 58px; margin-top: 1.2em; padding: 0 28px; background: #14110f; color: #fff; font-weight: 700; text-decoration: none; transition: background-color 160ms, color 160ms; }
.tp a:focus-visible { outline: 3px solid #14110f; outline-offset: 4px; }
@media (hover: hover) { .tp a:hover { background: #ffd016; color: #14110f; } }

.tp[data-live] .tp-stage { height: max(100svh, 600px); }
.tp[data-live=''] .tp-stage { position: sticky; top: 0; }
.tp[data-live]:not([data-begun]) canvas { visibility: hidden; }
.tp[data-live=''] ul { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); }
.tp[data-live=''] .tp-words { transition: opacity 420ms, translate 700ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.tp[data-live='']:not([data-open='']) .tp-words { opacity: 0; translate: 0 30px; pointer-events: none; }

@media (max-width: 767px) { .tp { font-size: 1.1875rem; } .tp a { padding: 0 20px; font-size: 1.0625rem; } .tp h2 { font-size: clamp(4rem, 23vw, 9rem); } }
`;export{e as default};