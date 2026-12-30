var e=`/* Mixed Animals. Everything is scoped under .ma.
   Prefer your own typeface? Delete the import and set --ma-font on .ma or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Grandstander:wght@500;700;900&display=swap');

.ma { --_pad: max(20px, 3.4vw); position: relative; display: flex; flex-direction: column; min-height: max(100svh, 680px); background: radial-gradient(circle at 34% 12%, #cbbcfb, #a894ee 75%); color: #1b1236; font: 500 1.375rem/1.35 var(--ma-font, 'Grandstander', 'Comic Sans MS', 'Trebuchet MS', sans-serif); overflow: clip; -webkit-tap-highlight-color: transparent; }
.ma, .ma * { box-sizing: border-box; }
.ma :where(h2, p, figure) { margin: 0; }
.ma header { display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; padding: clamp(20px, 3.6svh, 40px) var(--_pad) 0; }
.ma h2 { font-size: clamp(2.25rem, 4.7vw, 5.25rem); font-weight: 900; line-height: 0.98; letter-spacing: -0.035em; text-wrap: balance; }
.ma header p { margin-top: 0.4em; }
.ma-mix { flex: none; min-height: 58px; padding: 6px 28px 0; border: 0; border-radius: 999px; background: #1b1236; color: #fff; font: 700 1.25rem/1 var(--ma-font, 'Grandstander', 'Comic Sans MS', 'Trebuchet MS', sans-serif); cursor: pointer; transition: background-color 160ms, scale 160ms; }
.ma-mix:active { scale: 0.96; }
.ma button:focus-visible { outline: 3px solid #1b1236; outline-offset: 3px; }
@media (hover: hover) { .ma-mix:hover { background: #4a2bb0; } }
.ma-stage { position: relative; flex: 1; min-height: 340px; }
.ma-view { position: absolute; inset: 0; display: flex; justify-content: center; gap: 16px; padding: 24px var(--_pad); }
.ma-view img { display: block; width: 100%; height: calc(100% - 2em); object-fit: cover; }
.ma-view figure { flex: 1; max-width: 340px; }
.ma-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; }
.ma[data-live] figure { position: absolute; width: 1px; height: 1px; overflow: hidden; opacity: 0; }
.ma-turn { display: none; }
.ma[data-live] .ma-turn { display: block; position: absolute; top: calc(var(--_cy) - var(--_p) * 0.625); left: calc(var(--_cx) - var(--_p)); width: calc(var(--_p) * 2); height: calc(var(--_p) * 1.25); }
.ma-turn > div { position: absolute; top: calc(var(--_t) * 100%); display: flex; width: 100%; height: calc((var(--_b) - var(--_t)) * 100%); }
.ma-turn button { flex: 1; padding: 0; border: 0; border-radius: 8px; background: none; cursor: grab; touch-action: pan-y; user-select: none; }
.ma-turn button:active { cursor: grabbing; }
.ma-turn button:focus-visible { outline-offset: -6px; }
.ma-name { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }

@media (max-width: 767px) {
  .ma { min-height: 0; padding-bottom: 28px; font-size: 1.1875rem; }
  .ma-stage { flex: none; height: calc(64vw * 1.25 / 0.86); }
  .ma header { display: block; }
  .ma h2 { font-size: clamp(2.5rem, 11.5vw, 5rem); }
  .ma-mix { margin-top: 16px; }
}
`;export{e as default};