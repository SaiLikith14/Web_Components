var e=`@import url('https://fonts.googleapis.com/css2?family=Hind:wght@500;600&family=Passion+One:wght@400&display=swap');

.ns { --side: clamp(20px, 2.8vw, 56px); --gold: #ffb52e; --deep: #0a2029; position: relative; display: grid; min-height: max(100svh, 700px); overflow: hidden; background: var(--deep); color: #fff; font: 500 1.125rem/1.45 'Hind', 'Helvetica Neue', Arial, sans-serif; }
.ns *, .ns *::before { box-sizing: border-box; }
.ns :is(h2, h3, p, ul) { margin: 0; padding: 0; list-style: none; }
.ns-lake { position: absolute; inset: 0; }
.ns-lake::after { content: ''; position: absolute; inset: 45% 0 0; background: linear-gradient(transparent, rgb(6 24 32 / 0.55) 60%, rgb(6 24 32 / 0.78)); }
.ns-lake :is(img, canvas) { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover; }
.ns-pop { position: absolute; z-index: 1; opacity: 0; font: 400 40px/0.8 'Passion One', Impact, sans-serif; pointer-events: none; }
.ns-words { position: relative; z-index: 2; align-self: end; display: grid; grid-template-columns: 1fr auto; align-items: start; gap: 28px clamp(32px, 6vw, 110px); padding: 0 var(--side) clamp(20px, 3.4svh, 36px); pointer-events: none; }
.ns-words :is(a, button) { pointer-events: auto; }
.ns-play { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 20px 22px; }
.ns h2 { grid-column: 1 / -1; font: 400 clamp(3.5rem, min(7.9vw, 17svh), 10rem) / 0.8 'Passion One', Impact, sans-serif; letter-spacing: -0.012em; text-wrap: balance; }
.ns button { position: relative; min-height: 60px; padding: 0 28px; border: 0; overflow: hidden; background: #fff; color: var(--deep); font: inherit; font-weight: 600; font-size: 1.25rem; cursor: pointer; touch-action: none; user-select: none; -webkit-touch-callout: none; }
.ns button::before { content: ''; position: absolute; inset: 0; background: var(--gold); transform: scaleX(var(--power, 0)); transform-origin: 0 50%; }
.ns:not([data-held]) button::before { transform: scaleX(0); transition: transform 260ms; }
.ns button:hover { background: #fff3d9; }
.ns button span { position: relative; top: 0.08em; }
.ns-score { font-weight: 600; font-size: 1.25rem; }
.ns nav { display: flex; gap: clamp(24px, 3.4vw, 64px); }
.ns h3 { font: 600 1.125rem/1.45 'Hind', Arial, sans-serif; color: var(--gold); }
.ns nav a { display: inline-block; padding: 9px 0; color: #fff; text-decoration: none; overflow-wrap: anywhere; }
.ns nav a:hover { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
.ns :is(a, button):focus-visible { outline: 3px solid var(--gold); outline-offset: 4px; }
.ns-legal { grid-column: 1 / -1; padding-top: 14px; border-top: 1px solid rgb(255 255 255 / 0.3); font-size: 1rem; }
.ns:not([data-live]) :is(button, .ns-score) { display: none; }

@media (max-width: 1080px) { .ns-words { grid-template-columns: 1fr; } }
@media (max-width: 560px) {
  .ns { min-height: max(100svh, 980px); }
  .ns-words { gap: 26px; }
  .ns-play { grid-template-columns: 1fr; gap: 14px; }
  .ns nav { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 20px; }
}
`;export{e as default};