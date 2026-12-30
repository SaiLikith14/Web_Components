var e=`@import url('https://fonts.googleapis.com/css2?family=Asap:wght@500;700&family=Tilt+Warp&display=swap');

.ls { --paper: #f6eede; --night: #100c0b; position: relative; background: var(--night); color: var(--paper); font: 500 1.25rem/1.4 'Asap', 'Helvetica Neue', Arial, sans-serif; }
.ls * { box-sizing: border-box; }
.ls :is(h2, p, figure) { margin: 0; }
.ls-stage { position: relative; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); align-items: center; gap: clamp(28px, 4vw, 72px); padding: clamp(40px, 6vw, 96px) clamp(20px, 3.4vw, 60px); }
.ls-wall, .ls button { display: none; }
.ls h2 { font: 400 clamp(3rem, 5.4vw, 6.5rem)/0.96 'Tilt Warp', 'Arial Rounded MT Bold', Arial, sans-serif; letter-spacing: -0.02em; text-wrap: balance; }
.ls p { margin-top: 20px; max-width: 21em; text-wrap: pretty; }
.ls video { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; background: #000; border-radius: 26px / 30px; }
.ls figcaption { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 28px; margin-top: 10px; }
.ls figcaption span { padding: 10px 0; }
.ls a { display: inline-block; padding: 10px 0; font-weight: 700; color: inherit; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
.ls a:hover { text-decoration-thickness: 4px; }
.ls :is(a, button):focus-visible { outline: 3px solid var(--paper); outline-offset: 4px; }
@media (max-width: 760px) { .ls-stage { grid-template-columns: minmax(0, 1fr); } }

/* Moving: the shop, its sets and the film are drawn, the words stay words */
.ls[data-live] { height: calc(100svh * (1 + var(--ls-room))); }
.ls[data-live] .ls-stage { position: sticky; top: 0; display: block; height: 100svh; min-height: 520px; padding: 0; overflow: hidden; }
.ls[data-live] canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.ls[data-live] video { position: absolute; left: 0; top: 0; width: 2px; height: 2px; border-radius: 0; opacity: 0.01; pointer-events: none; }
.ls[data-live] .ls-door { position: absolute; left: clamp(20px, 3.4vw, 60px); bottom: clamp(24px, 3.4vw, 60px); width: min(27vw, 27rem); pointer-events: none; transition: opacity 260ms, transform 600ms cubic-bezier(0.5, 0, 0.8, 0.4); }
.ls[data-live] .ls-door h2 { font-size: clamp(3rem, 5.4vw, 7rem); }
.ls[data-live][data-in] .ls-door { opacity: 0; transform: translateX(-60px); }
.ls[data-live] figcaption { position: absolute; left: clamp(16px, 2.2vw, 36px); bottom: clamp(16px, 2.2vw, 36px); margin: 0; padding: 8px 20px; background: var(--night); border-radius: 12px; opacity: 0; pointer-events: none; transform: translateY(20px); transition: opacity 240ms, transform 460ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.ls[data-live][data-full] figcaption { opacity: 1; pointer-events: auto; transform: none; }
.ls[data-live] button { position: absolute; right: clamp(16px, 2.2vw, 36px); bottom: clamp(16px, 2.2vw, 36px); display: block; padding: 14px 20px; border: 0; border-radius: 12px; background: var(--paper); color: var(--night); font: 700 1.125rem/1.55 'Asap', 'Helvetica Neue', Arial, sans-serif; cursor: pointer; }
.ls[data-live] button:hover { background: #fff; }
@media (max-width: 760px), (max-aspect-ratio: 1) {
  .ls[data-live] .ls-door { inset: 0 20px 88px; width: auto; padding-top: 28px; }
  .ls[data-live] .ls-door p { margin-top: 12px; }
  .ls[data-live] figcaption { left: 16px; right: 16px; bottom: 84px; }
}
`;export{e as default};