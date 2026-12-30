var e=`/* Sticky Notes. Everything is scoped under .sn.
   Prefer your own typefaces? Delete the import and set --sn-marker, --sn-display and --sn-text on .sn or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Permanent+Marker&family=Wix+Madefor+Display:wght@500;800&display=swap');

.sn { --_pad: max(20px, 3.4vw); position: relative; background: #6fa9dc; color: #10233f; font: 500 1.5rem/1.35 var(--sn-text, 'Wix Madefor Display', 'Helvetica Neue', Arial, sans-serif); }
.sn, .sn * { box-sizing: border-box; }
.sn :where(h2, p) { margin: 0; }
.sn-stage { position: relative; height: max(100svh, 600px); overflow: clip; isolation: isolate; }
.sn-photo { display: block; position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; transform-origin: 50% 80%; transform: scale(calc(1.16 - 0.16 * min(1, var(--_go, 1)))); }
.sn-text { padding: clamp(28px, 7svh, 84px) var(--_pad) 0; }
.sn h2 { font: 800 clamp(3.25rem, 13vw, 15rem)/0.92 var(--sn-display, 'Wix Madefor Display', 'Helvetica Neue', Arial, sans-serif); letter-spacing: -0.055em; text-wrap: balance; }
.sn-before { display: block; margin-bottom: 0.4em; font: 400 0.34em/1 var(--sn-marker, 'Permanent Marker', 'Marker Felt', 'Comic Sans MS', cursive); letter-spacing: 0; }
.sn-after { display: block; }
.sn p { max-width: 22em; margin-top: 0.9em; text-wrap: balance; }
.sn-view { position: absolute; inset: 0; pointer-events: none; }
.sn-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; }

.sn[data-live=''] .sn-stage { position: sticky; top: 0; touch-action: pan-y; }
.sn[data-live=''] .sn-before { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); }
.sn[data-live=''] :is(.sn-after, p) { transition: opacity 500ms, translate 900ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.sn[data-live='']:not([data-open='']) :is(.sn-after, p) { opacity: 0; translate: 0 36px; }

@media (max-aspect-ratio: 19/20) {
  .sn { font-size: 1.25rem; }
  .sn h2 { font-size: clamp(3.5rem, 19vw, 10rem); }
}
`;export{e as default};