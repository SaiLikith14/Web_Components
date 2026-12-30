var e=`@import url('https://fonts.googleapis.com/css2?family=Federo&family=Reem+Kufi:wght@400;700&display=swap');

.gu { word-spacing: 0.08em; --cream: #f8e9cf; --dark: #14100d; --lamp: #ffc774; position: relative; background: var(--dark); color: var(--cream); font: 400 1.25rem/1.4 'Reem Kufi', 'Century Gothic', Arial, sans-serif; }
.gu * { box-sizing: border-box; }
.gu :is(h2, h3, p, ul) { margin: 0; padding: 0; list-style: none; }
.gu-stage { position: relative; }
.gu-lobby, .gu-panel { display: none; }
.gu :is(h2, h3) { font-family: 'Federo', 'Century Gothic', Arial, sans-serif; font-weight: 400; }
.gu h2 { padding: 44px clamp(20px, 3.4vw, 60px) 32px; font-size: clamp(2.5rem, 5vw, 5rem); line-height: 1; }
.gu-card { position: relative; }
.gu-card img { display: block; width: 100%; height: min(64svh, 640px); object-fit: cover; }
.gu-card div { padding: 28px clamp(20px, 3.4vw, 60px) 52px; }
.gu h3 { font-size: clamp(4rem, 12.5vw, 14rem); line-height: 0.86; letter-spacing: -0.02em; }
.gu-card p { margin-top: 20px; max-width: 24em; text-wrap: pretty; }
.gu a { display: inline-block; margin-top: 4px; padding: 10px 0; font-weight: 700; color: inherit; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 6px; }
.gu a:hover { text-decoration-thickness: 4px; }
.gu :is(a, button):focus-visible { outline: 3px solid var(--lamp); outline-offset: 3px; }

/* Moving: lobby, doors and rooms are drawn. The panel below is the list of floors. */
.gu[data-live] { --panel: 76px; height: calc(100svh * (1 + var(--gu-room))); }
.gu[data-live] .gu-stage { position: sticky; top: 0; height: 100svh; min-height: 540px; overflow: hidden; }
.gu[data-live] canvas { position: absolute; inset: 0; display: block; width: 100%; height: calc(100% - var(--panel)); }
.gu[data-live] h2 { position: absolute; left: 0; right: 0; top: clamp(18px, 2.4vw, 36px); padding: 0 20px; font-size: clamp(2rem, 3.2vw, 3.5rem); text-align: center; transition: opacity 240ms; }
.gu[data-live][data-in] h2 { opacity: 0; }
.gu[data-live] .gu-card { position: static; }
.gu[data-live] .gu-card img { position: absolute; width: 1px; height: 1px; opacity: 0; }
.gu[data-live] .gu-card div { position: absolute; left: clamp(20px, 3.4vw, 60px); right: 20px; bottom: calc(var(--panel) + clamp(14px, 2vw, 32px)); padding: 0; opacity: 0; pointer-events: none; transform: translateY(36px); transition: opacity 180ms, transform 520ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.gu[data-live] .gu-card[data-on] div { opacity: 1; pointer-events: auto; transform: none; }
.gu[data-live] .gu-panel { position: absolute; inset: auto 0 0; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); height: var(--panel); background: var(--dark); }
.gu button { display: flex; align-items: center; gap: 14px; min-width: 0; padding: 0 clamp(8px, 1.6vw, 28px); border: 0; background: none; color: inherit; font: 400 1.25rem/1 'Reem Kufi', 'Century Gothic', Arial, sans-serif; cursor: pointer; }
.gu button b { flex: none; display: grid; place-items: center; width: 44px; height: 44px; border: 2px solid currentColor; border-radius: 50%; font-weight: 700; transition: background 160ms, color 160ms, border-color 160ms; }
.gu button:hover b { border-color: var(--lamp); }
.gu button[data-lit] b { background: var(--lamp); border-color: var(--lamp); color: var(--dark); }
.gu button span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (max-width: 760px) {
  .gu button { flex-direction: column; justify-content: center; gap: 5px; font-size: 1rem; }
  .gu button b { width: 36px; height: 36px; }
  .gu[data-live] { --panel: 84px; }
}
`;export{e as default};