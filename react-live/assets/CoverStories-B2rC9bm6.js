var e=`@import url('https://fonts.googleapis.com/css2?family=Cantarell:wght@400;700&family=Fjalla+One&display=swap');

.cs { --edge: clamp(20px, 4vw, 64px); position: relative; background: #f1efe9; color: #15130f; font: 400 clamp(1.125rem, 1.35vw, 1.5rem)/1.42 'Cantarell', 'Helvetica Neue', Arial, sans-serif; }
.cs * { box-sizing: border-box; }
.cs :is(h2, h3, p) { margin: 0; }
.cs :is(h2, h3) { font-family: 'Fjalla One', Impact, sans-serif; font-weight: 400; text-wrap: balance; }
.cs h2 { font-size: clamp(1.5rem, 2vw, 2.125rem); line-height: 1.1; }
.cs h3 { font-size: clamp(2.25rem, 4.6vw, 5.25rem); line-height: 1.04; letter-spacing: -0.015em; }
.cs p { max-width: 23em; margin-top: 18px; text-wrap: pretty; }
.cs a { display: inline-flex; align-items: center; min-height: 52px; margin-top: 24px; padding: 0 24px; border-radius: 3px; background: #15130f; color: #fff; font-weight: 700; text-decoration: none; }
.cs a:hover { background: #000; text-decoration: underline; text-underline-offset: 5px; }
.cs a:focus-visible { outline: 3px solid #15130f; outline-offset: 4px; }

/* Still: a list with every issue. */
.cs-stage { position: relative; padding: 48px var(--edge) 64px; }
.cs-list { display: grid; gap: 28px; margin-top: 28px; }
.cs-issue { display: grid; grid-template-columns: minmax(0, 300px) minmax(0, 1fr); gap: clamp(20px, 5vw, 80px); align-items: center; padding: clamp(18px, 3vw, 44px); background: var(--cs-table); }
.cs-photo { display: block; width: 100%; aspect-ratio: 1 / 1.28; object-fit: cover; }

/* Moving: the magazines are drawn, and one text shows at a time. */
.cs[data-live] { height: calc(100svh + (var(--cs-count) - 1) * 95svh); }
.cs[data-live] .cs-stage { position: sticky; top: 0; height: 100svh; min-height: 560px; padding: 0; overflow: hidden; }
.cs[data-live] canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.cs[data-live] h2 { position: absolute; top: clamp(20px, 3vw, 44px); right: var(--edge); left: 66%; }
.cs[data-live] .cs-list { position: absolute; top: 50%; right: var(--edge); left: 66%; display: grid; align-items: center; margin: 0; transform: translateY(-46%); }
.cs[data-live] .cs-issue { display: block; grid-area: 1 / 1; padding: 0; background: none; pointer-events: none; }
.cs[data-live] .cs-photo { position: absolute; width: 1px; height: 1px; opacity: 0; }
.cs[data-live] .cs-issue > div > * { opacity: 0; transform: translateY(26px); transition: opacity 160ms, transform 0ms 160ms; }
.cs[data-live] .cs-issue[data-on] { pointer-events: auto; }
.cs[data-live] .cs-issue[data-on] > div > * { opacity: 1; transform: none; transition: opacity 380ms 140ms, transform 640ms 140ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.cs[data-live] .cs-issue[data-on] > div > :nth-child(2) { transition-delay: 210ms; }
.cs[data-live] .cs-issue[data-on] > div > :nth-child(3) { transition-delay: 280ms; }
.cs[data-over] .cs-stage { cursor: pointer; }

@media (max-width: 759px) {
  .cs-issue { grid-template-columns: minmax(0, 1fr); }
  .cs-photo { max-width: 260px; }
}
/* Upright screens. The same rule is in the .tsx file. */
@media (max-width: 759px), (max-aspect-ratio: 6/5) {
  .cs h3 { font-size: clamp(1.875rem, 8.6vw, 4rem); }
  .cs p { margin-top: 10px; }
  .cs a { margin-top: 16px; }
  .cs[data-live] h2 { top: 16px; left: var(--edge); }
  .cs[data-live] .cs-list { top: auto; bottom: 24px; left: var(--edge); align-items: start; transform: none; }
}
`;export{e as default};