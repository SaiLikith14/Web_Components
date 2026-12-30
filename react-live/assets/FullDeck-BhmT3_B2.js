var e=`/* Full Deck. Everything is scoped under .fd.
   Prefer your own typefaces? Delete the import and set --fd-display and --fd-text on .fd or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Bevan&family=Plus+Jakarta+Sans:wght@500;700&display=swap');

.fd { --_pad: max(20px, 3.4vw); position: relative; display: flex; flex-direction: column; min-height: max(100svh, 640px); background: var(--_table); color: #fff; font: 500 1.375rem/1.3 var(--fd-text, 'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif); overflow: clip; isolation: isolate; touch-action: pan-y; user-select: none; -webkit-tap-highlight-color: transparent; }
.fd, .fd * { box-sizing: border-box; }
.fd :where(h1, p, fieldset) { margin: 0; padding: 0; border: 0; }
.fd-view { position: absolute; inset: 0; z-index: -1; display: flex; align-items: center; gap: 12px; padding: 0 var(--_pad); }
.fd-view img { width: 210px; flex: none; border: 8px solid #fbf8f1; border-radius: 14px; aspect-ratio: 5 / 7; object-fit: cover; }
.fd-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; }
.fd h1 { padding: 5svh var(--_pad) 0; color: var(--_print); font: 400 clamp(3.25rem, 9.4vw, 11rem)/1 var(--fd-display, 'Bevan', 'Rockwell Extra Bold', Rockwell, Georgia, serif); text-align: center; }
.fd[data-live] h1 { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); }
.fd[data-live] .fd-view img { position: absolute; width: 1px; height: 1px; opacity: 0; }
.fd-foot { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-top: auto; padding: 16px var(--_pad) clamp(24px, 4.5svh, 44px); }
.fd fieldset { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.fd p { animation: fd-in 500ms cubic-bezier(0.16, 1, 0.3, 1); }
.fd strong { display: block; margin-bottom: 4px; font: 400 2rem/1.15 var(--fd-display, 'Bevan', 'Rockwell Extra Bold', Rockwell, Georgia, serif); }
.fd-foot > div { display: flex; flex: none; flex-wrap: wrap; gap: 12px; }
.fd a, .fd button { display: inline-flex; align-items: center; min-height: 58px; padding: 0 26px; border: 0; border-radius: 10px; background: #fff; color: #10291d; font: 700 1.1875rem/1 var(--fd-text, 'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif); text-decoration: none; cursor: pointer; transition: background-color 180ms, color 180ms; }
.fd button { background: #0c3a28; color: #fff; }
.fd a:focus-visible, .fd button:focus-visible, .fd-foot:has(input:focus-visible) p { outline: 3px solid #fff; outline-offset: 5px; }
@media (hover: hover) { .fd a:hover, .fd button:hover { background: var(--_print); color: #10291d; } }
@keyframes fd-in { from { opacity: 0; translate: 0 14px; } }

@media (max-width: 899px) {
  .fd { font-size: 1.1875rem; }
  .fd strong { font-size: 1.625rem; }
  .fd-foot { flex-direction: column; align-items: flex-start; gap: 18px; }
  .fd a, .fd button { min-height: 52px; padding: 0 14px; font-size: 1rem; }
}
@media (prefers-reduced-motion: reduce) { .fd p { animation: none; } }
`;export{e as default};