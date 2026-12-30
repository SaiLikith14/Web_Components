var e=`/* Fortune Cookies. Everything is scoped under .fc.
   Prefer your own typefaces? Delete the import and set --fc-display and --fc-text on .fc or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Lalezar&family=Mukta:wght@500;700&display=swap');

.fc { --_pad: max(20px, 3.4vw); --_u: clamp(330px, 34vw, 600px); --_h: calc(var(--_u) * 0.24); position: relative; padding: clamp(48px, 9svh, 110px) var(--_pad); background: var(--_ground); color: var(--_text); font: 500 1.5rem/1.4 var(--fc-text, 'Mukta', 'Helvetica Neue', Arial, sans-serif); overflow: clip; isolation: isolate; -webkit-tap-highlight-color: transparent; }
.fc, .fc * { box-sizing: border-box; }
.fc :where(h2, h3, p, ul) { margin: 0; padding: 0; }
.fc ul { max-width: 1660px; margin: clamp(28px, 5svh, 60px) auto 0; list-style: none; }
.fc header { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 8px 48px; max-width: 1660px; margin: 0 auto; }
.fc h2 { font: 400 clamp(3.75rem, 10.6vw, 11.5rem)/0.8 var(--fc-display, 'Lalezar', 'Arial Black', Impact, sans-serif); letter-spacing: -0.02em; text-wrap: balance; }
.fc header p { max-width: 13em; padding-bottom: 0.2em; }

.fc-item { container-type: inline-size; position: relative; margin-top: 10px; }
.fc h3 { font: 400 clamp(1.875rem, 3.7vw, 4rem)/1.02 var(--fc-display, 'Lalezar', 'Arial Black', Impact, sans-serif); }
.fc button { display: flex; align-items: center; width: 100%; min-height: calc(var(--_h) + 14px); padding: 0; border: 0; border-radius: 12px; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.fc button:focus-visible { outline: 3px solid var(--_text); outline-offset: 2px; }
.fc button span { padding-top: 0.12em; text-wrap: balance; }
.fc-slip { position: relative; padding: 18px 24px; background: #fdfbf5; color: var(--_print); }
.fc-cookie { display: none; }

/* with the cookies */
.fc[data-live]:not([data-plain]) button span { translate: calc(var(--_u) * 0.45) 0; max-width: calc(100% - var(--_u) * 0.45); transition: translate 620ms cubic-bezier(0.3, 0.9, 0.3, 1) 150ms; }
.fc[data-live]:not([data-plain]) [data-open] button span { translate: 0 0; }
.fc[data-live] .fc-room { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows 560ms cubic-bezier(0.3, 0.9, 0.3, 1), visibility 0s 560ms; }
.fc[data-live] .fc-room > div { min-height: 0; overflow: clip; overflow-clip-margin: 40px; }
.fc[data-live] [data-open] .fc-room { grid-template-rows: 1fr; visibility: visible; transition-delay: 100ms, 0s; }
.fc[data-live] .fc-slip { display: flex; align-items: center; min-height: calc(var(--_u) * 0.135); margin: calc(var(--_u) * 0.06) calc(var(--_u) * 0.2) calc(var(--_u) * 0.07) calc(var(--_u) * 0.17); padding: 12px calc(var(--_u) * 0.11) 12px calc(var(--_u) * 0.135); background: linear-gradient(97deg, #0000 8%, #5a3a1e1f 12%, #0000 19%, #0000 44%, #5a3a1e12 52%, #fff 57%, #0000 66%, #5a3a1e17 88%, #0000), #fbf8f0; box-shadow: 0 10px 14px #5e050059; clip-path: inset(-30px 100% -30px 0); transition: clip-path 420ms cubic-bezier(0.4, 0, 0.6, 1); }
.fc[data-live] [data-open] .fc-slip { clip-path: inset(-30px 0 -30px 0); transition: clip-path 800ms cubic-bezier(0.25, 0.85, 0.3, 1) 150ms; }
.fc[data-ready] .fc-cookie { display: block; position: absolute; inset: 7px 0 auto; height: var(--_h); transform-origin: calc(var(--_u) * 0.2) 90%; pointer-events: none; }
.fc-item:not([data-open]) .fc-cookie { transform: rotate(var(--_tilt, 0deg)); }
.fc[data-ready]:not([data-begun]) .fc-cookie { visibility: hidden; }
.fc-left, .fc-right { position: absolute; top: 0; left: 0; filter: drop-shadow(0 12px 9px #5e050066); transition: translate 520ms cubic-bezier(0.4, 0, 0.3, 1), rotate 520ms; }
.fc-left { rotate: -2deg; transform-origin: 68% 3%; width: calc(var(--_u) * 0.29); height: var(--_h); }
.fc-right { rotate: 5deg; transform-origin: 35% 4%; width: calc(var(--_u) * 0.325); height: var(--_h); translate: calc(var(--_u) * 0.104) calc(var(--_u) * -0.003); }
.fc-cookie > span > i { position: absolute; inset: 0; background: var(--_left) 0 0 / 100% 100% no-repeat; }
.fc-right > i { background-image: var(--_right) !important; }
.fc-flap { z-index: -1; filter: none; visibility: hidden; transition: translate 520ms cubic-bezier(0.4, 0, 0.3, 1), rotate 520ms, visibility 0s 420ms; }
.fc-flap > i { background-image: var(--_flap) !important; }
.fc-item[data-open] :is(.fc-left, .fc-right) { transition: translate 800ms cubic-bezier(0.25, 0.85, 0.3, 1) 150ms, rotate 500ms 150ms, visibility 0s 200ms; }
.fc-item[data-open] .fc-left { rotate: 0deg; translate: 0 calc(var(--_h) + 14px); }
.fc-item[data-open] .fc-right { visibility: visible; rotate: 0deg; translate: calc(100cqw - var(--_u) * 0.325) calc(var(--_h) + 8px); }
/* a corner of the slip sticks out of the closed cookie */
.fc-tab { position: absolute; top: calc(var(--_u) * 0.112); left: calc(var(--_u) * 0.062); width: calc(var(--_u) * 0.17); height: calc(var(--_u) * 0.05); background: linear-gradient(var(--_print), var(--_print)) 22% 34% / 52% 1.5px no-repeat, linear-gradient(var(--_print), var(--_print)) 18% 66% / 40% 1.5px no-repeat, linear-gradient(90deg, #fdfaf2 60%, #cbb9a2); box-shadow: 0 3px 5px #5e2a0066; rotate: -11deg; transition: opacity 120ms 420ms; }
.fc-item[data-open] .fc-tab { opacity: 0; transition: opacity 60ms 140ms; }
.fc-crumbs { position: absolute; top: 45%; left: calc(var(--_u) * 0.2); }
.fc-crumbs i { position: absolute; background: var(--_left) 50% 50% / 420px auto; }

@media (max-width: 767px) {
  .fc { --_u: min(82vw, 380px); font-size: 1.1875rem; }
  .fc header { display: block; }
  .fc header p { max-width: none; margin-top: 18px; }
  .fc-item { margin-top: 14px; }
  .fc[data-live] .fc-slip { margin-inline: 10px; padding: calc(var(--_h) * 0.82) 18px 18px; margin-top: calc(var(--_h) * 0.3); }
  .fc-item[data-open] .fc-left { translate: 0 var(--_h); }
}
@media (prefers-reduced-motion: reduce) { .fc *, .fc[data-live] * { transition: none !important; } }
`;export{e as default};