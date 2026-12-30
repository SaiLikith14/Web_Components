var e=`@import url('https://fonts.googleapis.com/css2?family=Corben:wght@700&family=Livvic:wght@500;700&display=swap');

.pb { --ink: #4a0610; --edge: clamp(20px, 3.4vw, 60px); position: relative; background: var(--pb-paper); color: var(--ink); font: 500 clamp(1.1875rem, 1.5vw, 1.625rem)/1.4 'Livvic', 'Trebuchet MS', Arial, sans-serif; }
.pb * { box-sizing: border-box; }
.pb :is(h2, h3, p) { margin: 0; }
.pb :is(h2, h3) { font: 700 clamp(2.625rem, 5.6vw, 6.5rem)/1.02 'Corben', Georgia, serif; letter-spacing: -0.035em; text-wrap: balance; }
.pb p { margin-top: clamp(14px, 1.5vw, 24px); max-width: 22em; text-wrap: pretty; }
.pb-stage { position: relative; }
.pb :is(.pb-out, .pb-in) { padding: 52px var(--edge); }
.pb-photo { display: block; width: 100%; height: min(70svh, 760px); object-fit: cover; }
.pb :is(button, a) { display: inline-flex; align-items: center; min-height: 52px; margin-top: clamp(20px, 2vw, 32px); padding: 0 26px; border: 0; border-radius: 26px; background: var(--ink); color: #fff; font: 700 1.1875rem/1 'Livvic', 'Trebuchet MS', Arial, sans-serif; text-decoration: none; cursor: pointer; }
.pb :is(button, a):hover { background: var(--pb-ribbon); }
.pb :is(button, a):focus-visible { outline: 3px solid var(--ink); outline-offset: 4px; }
.pb-pull { display: none !important; }

/* Moving: the canvas draws paper, ribbon and photo, the text lies on top. */
.pb[data-live] { height: 420svh; }
.pb[data-live] .pb-stage { position: sticky; top: 0; height: 100svh; min-height: 540px; overflow: hidden; }
.pb[data-live] canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.pb[data-live] .pb-photo { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
.pb[data-live] .pb-pull { display: inline-flex !important; }
.pb[data-live] :is(.pb-out, .pb-in) { position: absolute; left: 0; padding: 0 var(--edge); pointer-events: none; transition: opacity 240ms, transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.pb[data-live] .pb-out { top: 0; bottom: 0; width: 56%; padding-block: clamp(28px, 6svh, 64px); display: grid; grid-template-rows: auto auto 1fr; justify-items: start; }
.pb[data-live] .pb-pull { align-self: end; }
.pb[data-live] :is(.pb-out, .pb-in) :is(a, button) { pointer-events: auto; }
.pb[data-live] .pb-in { bottom: clamp(28px, 6svh, 64px); width: 44%; opacity: 0; transform: translateY(40px); }
.pb[data-pulled] .pb-out { opacity: 0; transform: translateY(-24px); }
.pb[data-pulled] .pb-out button { pointer-events: none; }
.pb[data-open] .pb-in { opacity: 1; transform: none; }
.pb[data-live]:not([data-open]) .pb-in a { pointer-events: none; }

@media (max-width: 760px), (max-aspect-ratio: 95/100) {
  .pb[data-live] .pb-out { width: 100%; }
  .pb[data-live] .pb-in { top: 62%; bottom: 0; width: 100%; padding-top: 24px; }
}
`;export{e as default};