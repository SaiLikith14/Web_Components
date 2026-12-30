var e=`@import url('https://fonts.googleapis.com/css2?family=Proza+Libre:wght@400;500;600&family=Yesteryear&display=swap');

.mb { --light: #ffe3b8; --edge: clamp(20px, 3.4vw, 60px); position: relative; background: #0d0706; color: var(--light); font: 400 clamp(1.125rem, 1.3vw, 1.4375rem)/1.42 'Proza Libre', Optima, Arial, sans-serif; }
.mb * { box-sizing: border-box; }
.mb :is(h2, h3, p, ul) { margin: 0; padding: 0; list-style: none; }
.mb-stage { position: relative; padding: 48px var(--edge); }
.mb h2 { font: inherit; font-weight: 500; }
.mb h3 { font: 400 clamp(3.25rem, 7.4vw, 8.5rem)/0.9 'Yesteryear', 'Brush Script MT', cursive; }
.mb ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr)); gap: 48px 28px; margin-top: 28px; }
.mb-card img { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border: 10px solid #e2cfa9; }
.mb-card div { margin-top: 22px; }
.mb-card h3 { font-size: clamp(3rem, 4.6vw, 5rem); }
.mb-card p { margin-top: 12px; max-width: 25em; text-wrap: pretty; }
.mb a { display: inline-block; margin-top: 4px; padding: 11px 0; color: inherit; font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 6px; }
.mb a:hover { color: #fff; text-decoration-thickness: 4px; }
.mb a:focus-visible { outline: 3px solid var(--light); outline-offset: 4px; }

/* Moving: table, boxes and flame are drawn. */
.mb[data-live] { height: calc(100svh * (1 + 1.1 * (var(--mb-boxes) - 1))); }
.mb[data-live] .mb-stage { position: sticky; top: 0; height: 100svh; min-height: 540px; padding: 0; overflow: hidden; }
.mb[data-live] canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.mb[data-live] h2 { position: absolute; left: var(--edge); top: clamp(20px, 3.4vw, 48px); }
.mb[data-live] ul { display: contents; }
.mb[data-live] .mb-card img { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
.mb[data-live] .mb-card div { position: absolute; left: var(--edge); right: var(--edge); bottom: clamp(18px, 3vw, 44px); margin: 0; opacity: 0; pointer-events: none; transform: translateY(28px); transition: opacity 260ms, transform 640ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.mb[data-live] .mb-card h3 { font-size: clamp(3.25rem, 7.4vw, 8.5rem); }
.mb[data-live] .mb-card[data-on] div { opacity: 1; transform: none; }
.mb[data-live] .mb-card[data-on] a { pointer-events: auto; }
@media (max-width: 760px) { .mb[data-live] .mb-card h3 { font-size: clamp(3rem, 15.5vw, 5rem); } }
`;export{e as default};