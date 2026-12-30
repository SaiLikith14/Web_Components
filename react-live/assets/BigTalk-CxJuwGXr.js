var e=`@import url('https://fonts.googleapis.com/css2?family=Coiny&family=Varela+Round&display=swap');

.bt { --edge: clamp(18px, 4vw, 64px); position: relative; background-color: #a5dcc6; color: #14302a; font: 400 1.25rem/1.35 'Varela Round', 'Arial Rounded MT Bold', Arial, sans-serif; }
.bt * { box-sizing: border-box; }
.bt :is(h2, ul, blockquote) { margin: 0; padding: 0; list-style: none; }
.bt-stage { position: relative; padding: 48px var(--edge) 64px; }
.bt h2 { font: 400 clamp(3.5rem, 13.4vw, 15rem)/0.86 'Coiny', 'Arial Rounded MT Bold', Arial, sans-serif; letter-spacing: -0.045em; text-wrap: balance; }
.bt a { display: inline-flex; align-items: center; min-height: 52px; margin-top: 12px; padding: 0 26px; border-radius: 26px; background: #14302a; color: #fff; font-size: 1.125rem; text-decoration: none; }
.bt a:hover { background: #000; }
.bt a:focus-visible { outline: 3px solid #14302a; outline-offset: 4px; }
.bt ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 18px; margin-top: 44px; }
.bt li { padding: 24px; border-radius: 30px; background: #fff; border-top: 12px solid var(--bt-color); }
.bt cite { display: block; margin-top: 10px; font-style: normal; font-size: 1rem; }

/* Moving: the quotes are drawn on balloons, and stay in the page for screen readers. */
.bt[data-live] { height: 300svh; }
.bt[data-live] .bt-stage { position: sticky; top: 0; height: 100svh; min-height: 560px; padding: clamp(20px, 3vw, 44px) var(--edge); overflow: hidden; background: radial-gradient(120% 80% at 32% 12%, rgb(255 255 255 / 0.42), transparent 62%), linear-gradient(transparent 70%, rgb(10 60 50 / 0.20)); touch-action: pan-y; }
.bt[data-live] canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; pointer-events: none; }
.bt[data-live] .bt-head { position: relative; }
.bt[data-live] a { position: relative; z-index: 1; }
.bt[data-live] ul { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); }
.bt[data-over] .bt-stage { cursor: grab; }
.bt[data-held] .bt-stage { cursor: grabbing; user-select: none; }
`;export{e as default};