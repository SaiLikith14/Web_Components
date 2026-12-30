var e=`@import url('https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;700&display=swap');

.ws { --ws-font: 'Familjen Grotesk', 'Helvetica Neue', Arial, sans-serif; position: relative; background: #d4d7d9; color: #fff; font: 500 1.125rem/1.45 var(--ws-font); }
.ws *, .ws *::before { box-sizing: border-box; }
.ws a { color: inherit; }
.ws a:focus-visible { outline: 3px solid #fff; outline-offset: 4px; box-shadow: 0 0 0 4px #16201f; }
.ws-stage { position: relative; }
.ws-out, .ws-in { position: relative; height: 100svh; min-height: 560px; overflow: hidden; }
.ws-out > img, .ws-in > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 100%; }
.ws-canvas { position: absolute; inset: 0; }
.ws-canvas canvas { display: block; width: 100%; height: 100%; }

.ws-top { position: absolute; z-index: 2; inset: 0 0 auto; display: flex; justify-content: space-between; padding: 14px clamp(20px, 2.6vw, 48px); }
.ws-top a { display: inline-flex; align-items: center; min-height: 48px; font-weight: 700; text-decoration: none; transition: color 400ms; }
.ws-brand { font-size: 1.5rem; letter-spacing: -0.03em; }
.ws-top .ws-short { color: #16201f; border-bottom: 2px solid; }
.ws-top[data-over='room'] .ws-short { color: #fff; }

.ws-title { position: absolute; inset: 0 0 auto; height: 100svh; min-height: 560px; margin: 0; color: var(--ws-ink); font-size: inherit; font-weight: 700; pointer-events: none; }
.ws-word { display: inline-block; line-height: 1; white-space: nowrap; letter-spacing: -0.055em; }
.ws-sky { position: absolute; top: 9%; right: 2.6vw; font-size: min(22vw, 40svh); }
.ws-sea { position: absolute; bottom: 2.5%; left: 2.1vw; font-size: min(14.4vw, 27svh); white-space: nowrap; word-spacing: -0.06em; }

.ws-side { position: absolute; top: calc(max(100svh, 560px) * 0.4); left: clamp(20px, 2.6vw, 48px); width: min(21rem, 27vw); }
.ws-side p { margin: 0; font-size: clamp(1.125rem, 1.45vw, 1.5rem); line-height: 1.35; text-shadow: 0 1px 14px rgb(12 20 18 / 0.7); }
.ws-window { position: absolute; top: calc(max(100svh, 560px) * 0.43); left: 45%; width: min(17vw, 32svh); aspect-ratio: 1.47; display: flex; color: #fff; text-decoration: none; }
.ws-window span { position: absolute; top: calc(100% + 22px); left: -10px; min-height: 40px; padding: 8px 14px; background: #fff; color: #16201f; font-weight: 700; line-height: 24px; white-space: nowrap; }
.ws-window::before { content: ''; position: absolute; inset: -14px; }
.ws-window span { transition: background 200ms, color 200ms; }
.ws-window:hover span { background: var(--ws-ink); color: #fff; }

.ws-room { position: absolute; inset: auto 0 0; display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 6px 40px; padding: 0 clamp(20px, 2.6vw, 48px) clamp(22px, 3.4vh, 40px); }
.ws-room h2 { margin: 0; font-size: clamp(2.25rem, 5.4vw, 6rem); font-weight: 700; line-height: 0.98; letter-spacing: -0.05em; text-wrap: balance; }
.ws-room p { grid-row: 2; margin: 0; }
.ws-action { grid-row: 1 / 3; grid-column: 2; display: inline-flex; align-items: center; min-height: 60px; padding: 0 30px; background: var(--ws-ink); font-size: 1.25rem; font-weight: 700; text-decoration: none; white-space: nowrap; transition: background 200ms, color 200ms; }
.ws a.ws-action:hover { background: #fff; color: #16201f; }

/* Moving: the stage stays while the page scrolls past it */
.ws[data-live] { height: calc(100svh * (1 + var(--ws-pace))); min-height: calc(560px * (1 + var(--ws-pace))); }
.ws[data-live] .ws-stage { position: sticky; top: 0; height: 100svh; min-height: 560px; overflow: hidden; }
.ws[data-live] :is(.ws-out, .ws-in) { position: absolute; inset: 0; pointer-events: none; }
.ws[data-live] :is(.ws-out, .ws-in) > img { opacity: 0; }
.ws[data-live] .ws-title { opacity: 0; }
.ws[data-live] :is(.ws-side, .ws-window, .ws-room) { opacity: 0; }
.ws[data-live] .ws-room { pointer-events: auto; }
.ws[data-live] .ws-top { animation: ws-in 900ms 1400ms backwards; }
.ws[data-live]:not([data-begun]) .ws-top { opacity: 0; animation: none; }
@keyframes ws-in { from { opacity: 0; translate: 0 -12px; } }

/* Still: both photos stand below each other */
.ws:not([data-live]) .ws-in::before { content: ''; position: absolute; z-index: 1; inset: 50% 0 0; background: linear-gradient(transparent, rgb(8 8 8 / 0.8)); }
.ws:not([data-live]) .ws-room { z-index: 2; }
.ws:not([data-live]) .ws-window { aspect-ratio: auto; width: auto; }
.ws:not([data-live]) .ws-window span { position: static; }

@media (max-aspect-ratio: 1/1) {
  .ws-sky { top: 9%; right: auto; left: 3.4vw; font-size: min(47vw, 25svh); }
  .ws-sea { bottom: 4%; left: 3.8vw; font-size: min(19.4vw, 12svh); }
  .ws-sea .ws-word { display: block; line-height: 0.88; }
  .ws-side { top: calc(max(100svh, 560px) * 0.36); width: min(23rem, 78vw); }
  .ws-window { top: calc(max(100svh, 560px) * 0.55); left: auto; right: 7vw; width: min(40vw, 25svh); }
  .ws-window span { top: calc(100% + 16px); left: auto; right: -8px; }
  .ws-room { grid-template-columns: 1fr; gap: 12px; }
  .ws-room h2 { font-size: clamp(2.25rem, 11.5vw, 5rem); }
  .ws-action { grid-row: 3; grid-column: 1; justify-content: center; margin-top: 6px; }
  .ws-out > img { object-position: 38% 100%; }
}
`;export{e as default};