var e=`@import url('https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,500..900&display=swap');

.sq { --side: clamp(16px, 2.4vw, 44px); --cream: #fff8e8; --deep: #1b1a10; position: relative; background: var(--cream); color: var(--deep); font: 600 1.0625rem/1.3 'Anybody', 'Arial Black', Arial, sans-serif; }
.sq *, .sq *::before { box-sizing: border-box; }
.sq :is(h2, p) { margin: 0; }
.sq-stage { position: relative; display: flex; flex-direction: column; height: 100svh; min-height: 560px; overflow: hidden; }
.sq-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; pointer-events: none; }
.sq:not([data-live]) .sq-photo[data-on] { opacity: 1; }
.sq-canvas, .sq-canvas canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.sq[data-live] .sq-canvas { cursor: grab; touch-action: pan-y; }
.sq[data-live] .sq-canvas:active { cursor: grabbing; }

/* The sticker, as on real fruit */
.sq-title { position: absolute; top: clamp(18px, 4svh, 40px); left: var(--side); display: grid; place-items: center; width: clamp(116px, 11vw, 176px); aspect-ratio: 1.18; padding: 0 1em; border-radius: 50%; background: var(--cream); font-weight: 800; font-stretch: 88%; font-size: clamp(1rem, 1.32vw, 1.375rem); line-height: 1.05; text-align: center; rotate: -9deg; box-shadow: 0 1px 2px rgb(0 0 0 / 0.3), 0 8px 22px -8px rgb(0 0 0 / 0.45); pointer-events: none; }
.sq-names { position: relative; display: grid; margin: auto var(--side) 0; padding-bottom: 14px; pointer-events: none; }
.sq-name { grid-area: 1 / 1; justify-self: start; align-self: end; height: 0.72em; font-weight: 900; font-stretch: 75%; font-size: calc((100vw - 2 * var(--side)) / var(--n) / 0.66); line-height: 0.74; letter-spacing: -0.02em; white-space: nowrap; color: var(--sq-ink); opacity: 0; }
.sq:not([data-live]) .sq-name[data-on] { opacity: 1; }

.sq-bar { position: relative; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 10px clamp(20px, 3.4vw, 64px); padding: 12px var(--side); background: var(--cream); }
.sq-pick { display: flex; flex-wrap: wrap; gap: 4px 22px; }
.sq button { position: relative; min-height: 48px; padding: 0; border: 0; background: none; color: inherit; font: inherit; font-weight: 700; cursor: pointer; }
.sq button::before { content: ''; position: absolute; inset: auto 0 8px; height: 4px; background: currentcolor; scale: 0 1; transform-origin: left; transition: scale 320ms cubic-bezier(0.2, 0.9, 0.2, 1); }
.sq button:is(:hover, [aria-pressed='true'])::before { scale: 1; }
.sq-bar p { font-weight: 500; text-wrap: balance; }
.sq-bar a { display: inline-flex; align-items: center; justify-content: center; gap: 18px; min-height: 56px; padding: 0 26px; background: var(--deep); color: var(--cream); font-weight: 700; text-decoration: none; transition: background 160ms; }
.sq-bar a:hover { background: #d1240f; }
.sq :is(a, button):focus-visible { outline: 3px solid var(--deep); outline-offset: 3px; }

.sq[data-live] { height: calc(max(100svh, 560px) * (1 + var(--sq-room))); }
.sq[data-live] .sq-stage { position: sticky; top: 0; }
.sq[data-live] :is(.sq-title, .sq-bar) { translate: 0 110%; }
.sq[data-live] .sq-title { translate: 0; scale: 0; }
.sq[data-begun] .sq-bar { translate: none; transition: translate 900ms 500ms cubic-bezier(0.2, 0.9, 0.2, 1); }
.sq[data-begun] .sq-title { scale: 1; animation: sq-stick 620ms cubic-bezier(0.2, 1.5, 0.4, 1) 120ms backwards; }
@keyframes sq-stick { from { scale: 0; rotate: 60deg; } }

@media (max-width: 760px) {
  .sq-bar { grid-template-columns: 1fr; gap: 4px; padding-block: 8px 14px; }
  .sq-bar p { min-height: 2.6em; }
}
`;export{e as default};