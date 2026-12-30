var e=`@import url('https://fonts.googleapis.com/css2?family=Assistant:wght@500;700&family=Syncopate:wght@700&display=swap');

.dd { --edge: clamp(20px, 3.4vw, 60px); position: relative; background: #031a2e; color: #fff; font: 500 clamp(1.25rem, 1.55vw, 1.75rem)/1.36 'Assistant', 'Helvetica Neue', Arial, sans-serif; }
.dd * { box-sizing: border-box; }
.dd :is(h1, h2, p) { margin: 0; }
.dd :is(h1, h2) { font-family: 'Syncopate', 'Arial Black', Arial, sans-serif; font-weight: 700; text-transform: uppercase; letter-spacing: -0.07em; }
.dd h1 { font-size: 12.4vw; line-height: 0.95; }
.dd h2 { font-size: clamp(1.75rem, 4.2vw, 4.75rem); line-height: 1.04; text-wrap: balance; }
.dd p { max-width: 22em; text-wrap: pretty; }
.dd a { display: inline-flex; align-items: center; min-height: 52px; margin-top: 22px; padding: 0 26px; border-radius: 4px; background: #fff; color: #06314a; font-weight: 700; font-size: 1.1875rem; text-decoration: none; }
.dd a:hover { background: #ffe14d; }
.dd a:focus-visible { outline: 3px solid #ffe14d; outline-offset: 4px; }

/* Still: the bay with the heading, then the reef with the rest. */
.dd-stage { position: relative; display: grid; grid-template-rows: 88svh auto; }
.dd-photo { position: absolute; left: 0; width: 100%; object-fit: cover; }
.dd-photo:nth-of-type(1) { top: 0; height: 88svh; object-position: 42% 80%; }
.dd-photo:nth-of-type(2) { display: none; }
.dd-photo:nth-of-type(3) { top: 88svh; height: calc(100% - 88svh); }
.dd-stage::before { content: ''; position: absolute; z-index: 1; inset: 44svh 0 auto; height: 44svh; background: linear-gradient(transparent, rgb(0 42 62 / 0.82) 62%); }
.dd :is(h1, .dd-start, .dd-end) { z-index: 2; }
.dd h1 { position: relative; align-self: end; padding: 0 var(--edge); margin-bottom: 176px; }
.dd-start { position: absolute; left: var(--edge); top: calc(88svh - 158px); right: var(--edge); }
.dd-end { position: relative; padding: 22svh var(--edge) 64px; }
.dd-end p { margin-top: 16px; }

/* Moving: everything but the text is drawn. */
.dd[data-live] { height: 420svh; }
.dd[data-live] .dd-stage { position: sticky; top: 0; display: block; height: 100svh; min-height: 540px; overflow: hidden; }
.dd[data-live] canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.dd[data-live] .dd-stage::before { display: none; }
.dd[data-live] .dd-photo { display: block; top: 0; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
.dd[data-live] h1 { position: absolute; left: 0; right: 0; top: 61%; margin: 0; transform: translateY(-50%); color: transparent; white-space: nowrap; pointer-events: none; }
.dd[data-live] :is(.dd-start, .dd-end) { position: absolute; top: auto; right: auto; left: var(--edge); bottom: clamp(24px, 3.4vw, 56px); padding: 0; transition: opacity 260ms, transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.dd[data-live] .dd-start { display: flex; align-items: center; justify-content: space-between; gap: 28px; right: var(--edge); text-shadow: 0 1px 14px rgb(0 30 50 / 0.7); }
.dd[data-live] .dd-start a { margin: 0; flex: none; text-shadow: none; }
.dd[data-live] .dd-end { max-width: min(92vw, 1080px); opacity: 0; pointer-events: none; transform: translateY(40px); }
.dd[data-down] .dd-start { opacity: 0; pointer-events: none; transform: translateY(-20px); }
.dd[data-deep] .dd-end { opacity: 1; pointer-events: auto; transform: none; }

@media (max-width: 760px) {
  .dd[data-live] h1 { font-size: 14.2vw; white-space: normal; }
  .dd[data-live] .dd-start { display: block; }
  .dd[data-live] .dd-start a { margin-top: 18px; }
  .dd[data-live] .dd-end { right: 20px; }
}
`;export{e as default};