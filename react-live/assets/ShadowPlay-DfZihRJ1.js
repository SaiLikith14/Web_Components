var e=`/* Shadow Play. Everything is scoped under .sp.
   Prefer your own typefaces? Delete the import and set --sp-display and --sp-text on .sp or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Asta+Sans:wght@700&family=Bricolage+Grotesque:opsz,wght@12..96,800&display=swap');

.sp { --_pad: max(20px, 3.4vw); position: relative; background: #0d0705; color: #ffd9a0; font: 700 1.25rem/1.2 var(--sp-text, 'Asta Sans', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.sp, .sp * { box-sizing: border-box; }
.sp :where(h2, p) { margin: 0; }
.sp h2, .sp p { font: 800 clamp(3.25rem, 9.6vw, 11rem)/0.9 var(--sp-display, 'Bricolage Grotesque', 'Helvetica Neue', Arial, sans-serif); letter-spacing: -0.05em; text-wrap: balance; }
.sp h2 { font-size: clamp(4.25rem, 14.5vw, 17rem); line-height: 0.82; }
.sp-stage { position: relative; padding: clamp(24px, 6svh, 64px) var(--_pad); }
.sp a { display: inline-flex; align-items: center; min-height: 60px; margin-top: clamp(24px, 4svh, 40px); padding: 0 30px; border-radius: 8px; background: #ff9a3d; color: #1c0c04; text-decoration: none; transition: background-color 180ms; }
.sp a:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
@media (hover: hover) { .sp a:hover { background: #fff; } }

/* Without the lamps: photos and sentences */
.sp:not([data-live]) .sp-view { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.sp:not([data-live]) .sp-view img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; }
.sp:not([data-live]) .sp-lines, .sp:not([data-live]) h2 { margin-top: 32px; }
.sp:not([data-live]) p { margin-top: 24px; font-size: clamp(2.25rem, 5vw, 5rem); }

.sp[data-live] .sp-stage { height: max(100svh, 580px); overflow: clip; isolation: isolate; }
.sp[data-live=''] .sp-stage { position: sticky; top: 0; }
.sp[data-live] .sp-view { position: absolute; inset: 0; z-index: -1; }
.sp-view canvas { display: block; width: 100%; height: 100%; }
.sp[data-live] .sp-view img { position: absolute; width: 1px; height: 1px; opacity: 0; }
.sp[data-live] h2 { width: min-content; color: #1c0c04; opacity: 0; transition: opacity 260ms; }
.sp[data-begun][data-first='true'] h2 { opacity: 1; transition: opacity 700ms 200ms; }

/* The sentences light up in the dark */
.sp[data-live=''] .sp-lines > * { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; padding: 0 var(--_pad); visibility: hidden; transition: visibility 0s 300ms; }
.sp[data-live=''] .sp-lines > [data-on='true'] { visibility: visible; transition: none; }
.sp[data-live=''] p { max-width: 9.4em; }
.sp[data-live=''] p span { display: inline-block; margin-right: 0.22em; opacity: 0; filter: blur(18px); transform: scale(1.12); transition: opacity 260ms, filter 260ms, transform 260ms; }
.sp[data-live=''] [data-on='true'] p span { opacity: 1; filter: none; transform: none; transition: opacity 600ms calc(var(--_i) * 90ms), filter 900ms calc(var(--_i) * 90ms) cubic-bezier(0.16, 1, 0.3, 1), transform 1100ms calc(var(--_i) * 90ms) cubic-bezier(0.16, 1, 0.3, 1); }
.sp[data-live=''] a { opacity: 0; transition: opacity 260ms, background-color 180ms; }
.sp[data-live=''] [data-on='true'] a { opacity: 1; transition: opacity 600ms 800ms, background-color 180ms; }

/* Still version: the first shadow, with all sentences below it */
.sp[data-live='calm'] .sp-stage { height: auto; min-height: 100svh; overflow: visible; }
.sp[data-live='calm'] .sp-view { bottom: auto; height: max(100svh, 580px); }
.sp[data-live='calm'] h2 { height: calc(max(100svh, 580px) - clamp(24px, 6svh, 64px)); }
.sp[data-live='calm'] .sp-lines { padding: 48px 0; }
.sp[data-live='calm'] p { margin-bottom: 0.5em; font-size: clamp(2.5rem, 6vw, 6rem); }
`;export{e as default};