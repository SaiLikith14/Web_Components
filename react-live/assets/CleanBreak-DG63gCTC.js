var e=`@import url('https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@500;700;800&display=swap');

.cb { --ink: #14202e; position: relative; background: #0d1012; color: var(--ink); font: 500 1.25rem/1.35 'Host Grotesk', 'Helvetica Neue', Arial, sans-serif; }
.cb * { box-sizing: border-box; }
.cb :is(h2, h3, p, ul) { margin: 0; padding: 0; list-style: none; }
.cb-stage { position: relative; overflow: hidden; }
.cb h2 { padding: 40px clamp(20px, 2.8vw, 48px) 28px; font-weight: 800; font-size: clamp(2.5rem, 6vw, 6rem); line-height: 1; letter-spacing: -0.05em; color: #fff; }
.cb-card { position: relative; }
.cb-card img { display: block; width: 100%; height: min(72svh, 760px); object-fit: cover; }
.cb-card div { display: grid; justify-items: start; gap: 6px; max-width: 560px; padding: 24px clamp(20px, 2.8vw, 48px) 26px; background: #fff; }
.cb-card h3 { font-weight: 800; font-size: 2.75rem; line-height: 1; letter-spacing: -0.045em; }
.cb-card p { max-width: 24em; text-wrap: pretty; }
.cb-card a { display: inline-block; padding: 10px 0; font-weight: 700; color: var(--ink); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
.cb-card a:hover { text-decoration-thickness: 4px; }
.cb-card a:focus-visible { outline: 3px solid var(--ink); outline-offset: 4px; }

/* Moving: photo and name are one pane of glass in the canvas, the note stays a normal note */
.cb[data-live] { height: calc(100svh * (1 + var(--cb-room))); }
.cb[data-live] .cb-stage { position: sticky; top: 0; height: 100svh; min-height: 520px; cursor: crosshair; }
.cb[data-live] canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.cb[data-live] h2 { position: absolute; z-index: 2; left: clamp(16px, 2.2vw, 36px); top: clamp(16px, 2.2vw, 36px); padding: 9px 14px 10px; background: #fff; color: var(--ink); font-weight: 700; font-size: 1.25rem; line-height: 1.2; letter-spacing: -0.01em; }
.cb[data-live] .cb-card { position: absolute; z-index: 1; left: clamp(16px, 2.2vw, 36px); bottom: clamp(16px, 2.2vw, 36px); max-width: calc(100% - 32px); opacity: 0; pointer-events: none; transform: translateY(28px); transition: opacity 180ms, transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.cb[data-live] .cb-card[data-on] { opacity: 1; pointer-events: auto; transform: none; transition-delay: 120ms; }
.cb[data-live] .cb-card img { position: absolute; width: 1px; height: 1px; opacity: 0; }
.cb[data-live] .cb-card div { width: 440px; max-width: 100%; padding: 20px 24px 18px; cursor: auto; }
.cb[data-live] .cb-card h3 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
`;export{e as default};