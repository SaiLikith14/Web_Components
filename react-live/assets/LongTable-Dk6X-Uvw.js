var e=`@import url('https://fonts.googleapis.com/css2?family=Elsie:wght@900&family=Noticia+Text&display=swap');

.lt { --edge: clamp(20px, 5vw, 84px); position: relative; background: #141616; color: #fff3df; font: 400 clamp(1.1875rem, 1.5vw, 1.625rem)/1.5 'Noticia Text', Georgia, serif; }
.lt * { box-sizing: border-box; }
.lt :is(h2, h3, p) { margin: 0; }
.lt :is(h2, h3) { font-family: 'Elsie', Georgia, serif; font-weight: 900; text-wrap: balance; }
.lt h2 { max-width: 9em; font-size: clamp(3rem, 8.4vw, 9rem); line-height: 0.98; letter-spacing: -0.025em; }
.lt h3 { font-size: clamp(2rem, 3.7vw, 4rem); line-height: 1.06; letter-spacing: -0.015em; }
.lt p { max-width: 25em; text-wrap: pretty; }
.lt-story { position: relative; overflow: clip; padding-bottom: 14svh; }
.lt header { display: flex; flex-direction: column; justify-content: center; gap: 26px; min-height: 82svh; padding: 40px var(--edge); }
.lt article { position: relative; display: grid; grid-template-columns: 1fr 1fr; align-items: center; min-height: max(84svh, 46vw); }
.lt-photo { position: absolute; top: 50%; left: 0; display: block; width: 62%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; transform: translateY(-50%); -webkit-mask: linear-gradient(90deg, #000 60%, transparent); mask: linear-gradient(90deg, #000 60%, transparent); }
.lt article > div { position: relative; grid-column: 2; padding: 0 var(--edge) 0 clamp(80px, 11.5vw, 200px); text-shadow: 0 0 24px #101211, 0 0 6px #101211; }
.lt article p { margin-top: 18px; }
.lt article:nth-of-type(even) .lt-photo { left: auto; right: 0; -webkit-mask-image: linear-gradient(270deg, #000 60%, transparent); mask-image: linear-gradient(270deg, #000 60%, transparent); }
.lt article:nth-of-type(even) > div { grid-column: 1; padding: 0 clamp(80px, 11.5vw, 200px) 0 var(--edge); }
.lt a { display: inline-flex; align-items: center; min-height: 52px; margin-top: 28px; padding: 0 26px; border-radius: 4px; background: #fff3df; color: #1a1512; font-weight: 700; text-decoration: none; text-shadow: none; }
.lt a:hover { background: #fff; }
.lt a:focus-visible { outline: 3px solid #fff3df; outline-offset: 4px; }

/* Moving: table and photos are drawn, the text scrolls as always. */
.lt-stage { display: none; }
.lt[data-live] .lt-stage { position: sticky; top: 0; display: block; height: 100svh; margin-bottom: -100svh; overflow: hidden; }
.lt[data-live] canvas { display: block; width: 100%; height: 100%; }
.lt[data-live] .lt-photo { opacity: 0; }

@media (max-width: 760px) {
  .lt article { display: block; min-height: 0; padding: 0 0 72px; }
  .lt-photo, .lt article:nth-of-type(even) .lt-photo { position: relative; top: auto; right: auto; left: 0; width: 145%; transform: none; -webkit-mask: linear-gradient(#000 70%, transparent); mask: linear-gradient(#000 70%, transparent); }
  .lt article:nth-of-type(even) .lt-photo { left: -45%; }
  .lt article > div, .lt article:nth-of-type(even) > div { padding: 8px var(--edge) 0; }
}
`;export{e as default};