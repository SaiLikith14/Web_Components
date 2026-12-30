var e=`@import url('https://fonts.googleapis.com/css2?family=Concert+One&family=Overlock:wght@400;700&display=swap');

.bl { --cream: #ffe9c4; --edge: clamp(18px, 4.5vw, 70px); position: relative; background: #0a1a1c; color: var(--cream); font: 400 clamp(1.1875rem, 1.5vw, 1.625rem)/1.36 'Overlock', 'Gill Sans', Arial, sans-serif; }
.bl * { box-sizing: border-box; }
.bl :is(h2, p, ul) { margin: 0; padding: 0; list-style: none; }
.bl-stage { position: relative; padding: 40px var(--edge); }
.bl h2 { font: 400 calc((100vw - 2 * var(--edge)) / var(--bl-count) * 1.72)/1.2 'Concert One', 'Arial Rounded MT Bold', Arial, sans-serif; }
.bl-foot { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 28px clamp(28px, 6vw, 110px); align-items: start; margin-top: 40px; }
.bl p { max-width: 24em; text-wrap: pretty; }
.bl ul { display: grid; grid-template-columns: 1fr 1fr; gap: 0 24px; }
.bl li a { display: flex; align-items: center; min-height: 44px; color: inherit; font-weight: 700; text-decoration: underline transparent; text-decoration-thickness: 2px; text-underline-offset: 5px; }
.bl li a:hover { text-decoration-color: currentColor; }
.bl-action { display: inline-flex; align-items: center; min-height: 52px; margin-top: 20px; padding: 0 26px; border-radius: 4px; background: var(--cream); color: #1c1410; font-weight: 700; text-decoration: none; }
.bl-action:hover { background: #fff; }
.bl a:focus-visible { outline: 3px solid var(--cream); outline-offset: 4px; }
.bl small { grid-column: 1 / -1; font-size: 1.0625rem; }

/* Moving: wall, letters and bulbs are drawn. */
.bl[data-live] { height: 190svh; }
.bl[data-live] .bl-stage { position: sticky; top: 0; height: 100svh; min-height: 600px; padding: 0; overflow: hidden; }
.bl[data-live] canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.bl[data-live] h2 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.bl[data-live] .bl-foot { position: absolute; left: 0; right: 0; bottom: 0; margin: 0; padding: clamp(70px, 13svh, 130px) var(--edge) clamp(20px, 2.6vw, 38px); background: linear-gradient(transparent, rgb(5 14 16 / 0.9) 42%); pointer-events: none; }
.bl[data-live] .bl-foot a { pointer-events: auto; }
@media (max-width: 760px) {
  .bl-foot { grid-template-columns: minmax(0, 1fr); gap: 18px; }
  .bl[data-live] .bl-foot { padding-top: 60px; }
}
`;export{e as default};