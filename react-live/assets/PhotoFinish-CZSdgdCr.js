var e=`@import url('https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:ital,wght@1,900&family=Sofia+Sans:wght@500;800&display=swap');

.pf { --pf-big: 'Sofia Sans Extra Condensed', 'Arial Narrow', Impact, sans-serif; --pf-small: 'Sofia Sans', 'Helvetica Neue', Arial, sans-serif; position: relative; background: #05080d; color: #fff; font: 500 1.25rem/1.4 var(--pf-small); }
.pf *, .pf *::after { box-sizing: border-box; }
.pf :is(h2, p) { margin: 0; }
.pf-stage { position: relative; }
.pf-act { position: relative; height: 100svh; min-height: 540px; overflow: hidden; }
.pf-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.pf-canvas { position: absolute; inset: 0; }
.pf-canvas canvas { display: block; width: 100%; height: 100%; }
.pf-word { display: inline-block; font: italic 900 1em/0.74 var(--pf-big); letter-spacing: -0.02em; white-space: nowrap; padding-right: 0.06em; }

.pf-ask h2 { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; gap: 0.06em; padding-left: 2.4vw; font-size: min(33vw, 56svh); }
.pf-ask .pf-word { width: max-content; }
.pf-ask .pf-word:nth-of-type(2) { align-self: flex-end; margin-right: 2.4vw; }
.pf-two { display: grid; grid-template-columns: 1fr 1fr; }
.pf-two > div { position: relative; overflow: hidden; }
.pf-two > div > p { position: absolute; inset: 0; display: grid; place-items: center; font-size: min(18.5vw, 60svh); }
.pf-or { position: absolute; z-index: 2; top: 50%; left: 50%; display: grid; place-items: center; width: clamp(64px, 7vw, 116px); aspect-ratio: 1; translate: none; transform: translate(-50%, -50%); border-radius: 50%; background: #fff; color: #0a0d12; font-weight: 800; font-size: clamp(1.5rem, 2.6vw, 2.75rem); line-height: 1; }
.pf-both { position: absolute; top: 5svh; left: 2.4vw; font-size: min(31vw, 62svh); }
.pf-end { position: absolute; left: clamp(20px, 2.6vw, 48px); bottom: clamp(24px, 4vh, 48px); width: min(28rem, calc(100% - 40px)); }
.pf-end p { font-size: clamp(1.125rem, 1.5vw, 1.5rem); line-height: 1.32; text-shadow: 0 1px 12px rgb(20 6 8 / 0.75); }
.pf-end a { display: inline-flex; align-items: center; min-height: 60px; margin-top: 20px; padding: 0 28px; background: #f4ea4a; color: #14100c; font-weight: 800; font-size: 1.25rem; text-decoration: none; transform: skewX(-9deg); transition: background 160ms; }
.pf-end a:hover { background: #fff; }
.pf-end a:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }

/* Moving: one stage for everything, which stays while the page scrolls past */
.pf[data-live] { height: calc(100svh * (1 + var(--pf-pace))); min-height: calc(540px * (1 + var(--pf-pace))); }
.pf[data-live] .pf-stage { position: sticky; top: 0; height: 100svh; min-height: 540px; overflow: hidden; touch-action: pan-y; }
.pf[data-live] .pf-act { position: absolute; inset: 0; height: auto; pointer-events: none; }
.pf[data-live] :is(.pf-photo, .pf-word, .pf-or, .pf-end) { opacity: 0; }
.pf[data-live] .pf-end { pointer-events: auto; }
.pf:not([data-live]) .pf-last::after { content: ''; position: absolute; inset: 55% 0 0; background: linear-gradient(transparent, rgb(20 6 8 / 0.7)); }
.pf:not([data-live]) .pf-end { z-index: 1; }

@media (max-aspect-ratio: 1/1) {
  .pf-ask h2 { gap: 0.1em; padding-left: 4vw; font-size: min(34vw, 40svh); }
  .pf-two { grid-template-columns: 1fr; grid-template-rows: 1fr 1fr; }
  .pf-two > div > p { font-size: min(38vw, 32svh); }
  .pf-both { top: 12svh; left: 4vw; font-size: min(46vw, 40svh); }
}
`;export{e as default};