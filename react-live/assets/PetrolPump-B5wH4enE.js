var e=`/* Petrol Pump. Everything is scoped under .pp.
   Prefer your own typefaces? Delete the import and set --pp-display and --pp-text on .pp or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Antonio:wght@700&family=Public+Sans:wght@500;700&display=swap');

.pp { --_pad: max(30px, 4.6vw); --_display: var(--pp-display, 'Antonio', 'Impact', 'Arial Narrow', sans-serif); --_high: clamp(84px, min(20svh, 12.5vw), 250px); position: relative; display: grid; align-content: space-between; gap: clamp(28px, 4.4svh, 52px); min-height: max(100svh, 640px); padding: clamp(34px, 6svh, 64px) var(--_pad) clamp(40px, 7svh, 72px); background: #8fc4ba; color: #0c1f1d; font: 500 1.25rem/1.4 var(--pp-text, 'Public Sans', 'Helvetica Neue', Arial, sans-serif); overflow: clip; isolation: isolate; }
.pp, .pp * { box-sizing: border-box; }
.pp :where(h2, dl, dt, dd) { margin: 0; }
.pp-view { position: absolute; inset: 0; z-index: -1; }
.pp-view img, .pp-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.pp-view canvas { opacity: 0; transition: opacity 300ms; }
.pp[data-begun] .pp-view canvas { opacity: 1; }
.pp header { display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; }
.pp h2 { max-width: 13em; font: 700 clamp(2.25rem, 4.3vw, 5rem)/1.04 var(--_display); letter-spacing: -0.015em; text-transform: uppercase; text-wrap: balance; }
.pp button { flex: none; min-height: 52px; padding: 0 24px; border: 0; border-radius: 4px; background: #0c1f1d; color: #fff; font: 700 1.0625rem/1 var(--pp-text, 'Public Sans', 'Helvetica Neue', Arial, sans-serif); cursor: pointer; transition: background-color 160ms; }
.pp button:focus-visible { outline: 3px solid #0c1f1d; outline-offset: 3px; }
@media (hover: hover) { .pp button:hover { background: #a81d13; } }
.pp dl { display: grid; gap: clamp(30px, 5.2svh, 60px); }
.pp dl > div { display: flex; align-items: center; gap: clamp(30px, 4vw, 70px); }
.pp-window { flex: none; display: grid; place-items: center; width: calc(var(--_high) * 0.62 * var(--_n)); height: var(--_high); font: 700 calc(var(--_high) * 0.8)/1 var(--_display); }
.pp[data-begun] .pp-window span { opacity: 0; }
.pp dt { font: 700 clamp(1.625rem, 2.7vw, 3.125rem)/1.08 var(--_display); text-transform: uppercase; text-wrap: balance; }
.pp small { display: block; max-width: 20em; margin-top: 0.5em; font: 500 1.25rem/1.35 var(--pp-text, 'Public Sans', 'Helvetica Neue', Arial, sans-serif); text-transform: none; }

@media (max-width: 899px) {
  .pp { --_high: clamp(70px, 21vw, 150px); --_pad: 32px; font-size: 1.125rem; }
  .pp header { flex-direction: column; }
  .pp dl > div { flex-direction: column; align-items: flex-start; gap: 24px; }
  .pp-window { max-width: 100%; }
  .pp small { font-size: 1.125rem; margin-top: 0.3em; }
}
`;export{e as default};