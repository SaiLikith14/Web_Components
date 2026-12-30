var e=`/* Stretch List. Everything is scoped under .sl.
   Prefer another typeface? Delete the import and set --sl-display and --sl-text on .sl or any parent.
   A variable typeface with a width axis looks best. */
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&display=swap');

.sl { --_pad: max(16px, 2.4vw); position: relative; background: var(--_wall); color: var(--_type); font: 500 1.1875rem/1.35 var(--sl-text, 'Archivo', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.sl, .sl * { box-sizing: border-box; }
.sl :where(h2, h3, p, ul) { margin: 0; padding: 0; }
.sl ul { list-style: none; }
.sl-stage { display: flex; flex-direction: column; gap: clamp(14px, 2.6svh, 26px); padding: clamp(16px, 2.8svh, 28px) var(--_pad); }
.sl-head { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.sl h2 { font-size: clamp(1.375rem, 2vw, 2.25rem); font-weight: 700; line-height: 1.12; letter-spacing: -0.015em; text-wrap: balance; }
.sl-head a { display: inline-flex; align-items: center; flex: none; min-height: 56px; padding: 0 28px; border-radius: 28px; background: var(--_type); color: #fff; font-weight: 700; text-decoration: none; transition: background-color 180ms; }
.sl-head a:focus-visible { outline: 3px solid var(--_type); outline-offset: 4px; }
@media (hover: hover) { .sl-head a:hover { background: var(--_open); } }

/* The still version: every row is open */
.sl-rows li { display: grid; grid-template-columns: 1fr 1fr; gap: var(--_pad); align-items: center; padding-block: 10px; }
.sl h3 { font-size: clamp(3rem, 11vw, 11rem); font-weight: 900; line-height: 0.9; letter-spacing: -0.02em; font-stretch: 70%; text-transform: uppercase; }
.sl-words p { max-width: 24em; margin-top: 12px; }
.sl-photo { overflow: hidden; border-radius: 24px; }
.sl-photo img { display: block; width: 100%; aspect-ratio: 16 / 8; object-fit: cover; }

/* The living list */
.sl[data-live] .sl-stage { position: sticky; top: 0; height: max(100svh, 560px); overflow: clip; }
.sl[data-live] .sl-rows { position: relative; flex: 1; min-height: 0; overflow: clip; }
.sl[data-live]:not([data-begun]) .sl-rows { visibility: hidden; }
.sl[data-live] li { align-items: stretch; height: 16.6%; padding-block: 4px; overflow: clip; }
.sl[data-live] .sl-words { position: relative; min-width: 0; }
.sl[data-live] h3 { position: relative; height: 0; font-size: 100px; line-height: 0; letter-spacing: 0; }
.sl[data-live] h3 span { position: absolute; left: 0; top: 0; line-height: 0; white-space: nowrap; transform-origin: 0 0; transition: color 260ms; }
.sl[data-live] [data-on='true'] h3 span { color: var(--_open); }
.sl[data-live] .sl-words p { position: absolute; left: 0; top: 0; max-width: min(24em, 100%); margin: 0; opacity: 0; }
.sl[data-live] .sl-photo { position: relative; height: 100%; }
.sl[data-live] .sl-photo img { position: absolute; left: 0; top: 50%; height: max(54svh, 300px); aspect-ratio: auto; transform: translateY(-50%); will-change: transform; }

@media (max-width: 599px) {
  .sl { font-size: 1.0625rem; line-height: 1.3; }
  .sl-head a { min-height: 50px; padding: 0 20px; }
  .sl[data-live] li { gap: 14px; }
}
`;export{e as default};