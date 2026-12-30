var e=`/* Rising Close. Everything is scoped under .rc.
   Prefer your own typefaces? Delete the import and set --rc-display and --rc-text on .rc or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Caprasimo&family=Rethink+Sans:wght@500;700&display=swap');

.rc { --_cocoa: #3a1a0b; position: relative; background: #ebe1cd; color: var(--_cocoa); font: 500 1.125rem/1.45 var(--rc-text, 'Rethink Sans', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.rc, .rc * { box-sizing: border-box; }
.rc :where(h2, h3, p, ul) { margin: 0; padding: 0; }
.rc-stage { position: relative; overflow: hidden; }
.rc-photo { display: block; width: 100%; height: 62svh; object-fit: cover; object-position: 50% 70%; }
.rc-view { display: none; }

.rc-dough { position: relative; margin-top: -12svh; padding: 9svh 0 0; border-radius: 50% 50% 0 0 / 12svh 12svh 0 0; background: #ebe1cd; }
.rc h2 { padding: 0 max(20px, 4vw); font: 400 clamp(3.5rem, 13vw, 15rem) / 0.95 var(--rc-display, 'Caprasimo', 'Cooper Black', Georgia, serif); letter-spacing: -0.02em; text-align: center; text-wrap: balance; }
.rc-foot { display: grid; grid-template-columns: 1.35fr 1fr 1fr; gap: 24px clamp(24px, 5vw, 88px); padding: 32px max(20px, 6vw) 28px; }
.rc-foot h3 { margin-bottom: 6px; font: 400 1.5rem/1.2 var(--rc-display, 'Caprasimo', 'Cooper Black', Georgia, serif); }
.rc-foot p { max-width: 24em; text-wrap: pretty; }
.rc-foot ul { list-style: none; }
.rc-foot a { display: inline-flex; align-items: center; min-height: 44px; color: inherit; font-weight: 700; text-decoration: underline; text-decoration-color: transparent; text-decoration-thickness: 2px; text-underline-offset: 5px; transition: text-decoration-color 180ms; }
.rc-foot a:focus-visible { outline: 3px solid var(--_cocoa); outline-offset: 3px; }
@media (hover: hover) { .rc-foot a:hover { text-decoration-color: currentColor; } }
.rc-foot .rc-legal { grid-column: 1 / -1; max-width: none; font-size: 1rem; }

/* The living dough */
.rc[data-live] .rc-stage { position: sticky; top: 0; height: 100vh; height: max(100svh, 560px); overflow: clip; }
.rc[data-live] .rc-photo { position: absolute; inset: 0; height: 100%; }
.rc[data-live] .rc-view { display: block; position: absolute; inset: 0; opacity: 0; transition: opacity 400ms; }
.rc[data-begun] .rc-view { opacity: 1; }
.rc-view canvas { display: block; width: 100%; height: 100%; }
.rc[data-live] .rc-dough { position: static; margin: 0; padding: 0; background: none; }
.rc[data-live] h2 { position: absolute; inset: 40% 0 auto; opacity: 0; pointer-events: none; }
.rc[data-live] .rc-foot { position: absolute; inset: auto 0 0; }

@media (max-width: 719px) {
  .rc-foot { grid-template-columns: 1fr 1fr; gap: 14px 20px; padding-block: 20px 16px; font-size: 1.0625rem; }
  .rc-foot > div:first-child { grid-column: 1 / -1; }
  .rc-foot h3 { margin-bottom: 2px; font-size: 1.375rem; }
}
@media (max-width: 359px) { .rc-foot { grid-template-columns: max-content 1fr; column-gap: 12px; padding-inline: 18px; font-size: 1rem; } .rc-foot h3 { font-size: 1.1875rem; } }
`;export{e as default};