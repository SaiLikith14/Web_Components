var e=`/* Doorbells. Everything is scoped under .db.
   Prefer your own typefaces? Delete the import and set --db-display and --db-text on .db or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Alegreya+Sans:wght@500;700&family=Federo&display=swap');

.db { --_display: var(--db-display, 'Federo', 'Optima', 'Candara', sans-serif); position: relative; display: grid; grid-template: auto minmax(0, 1fr) auto / minmax(0, 0.8fr) minmax(0, 1fr); column-gap: clamp(36px, 6vw, 110px); row-gap: clamp(14px, 2.5svh, 28px); align-items: center; min-height: max(100svh, 680px); padding: clamp(28px, 5.5svh, 60px) max(22px, 5vw); background: #4b261c; color: #ffeeda; font: 500 1.375rem/1.35 var(--db-text, 'Alegreya Sans', 'Gill Sans', 'Trebuchet MS', sans-serif); overflow: clip; isolation: isolate; }
.db, .db * { box-sizing: border-box; }
.db :where(h2, h3, p, ul) { margin: 0; padding: 0; list-style: none; }
.db::before { content: ''; position: absolute; inset: 0; z-index: -2; background: radial-gradient(90% 100% at 66% 45%, #5d2c22cc, #1c0d12f2); mix-blend-mode: multiply; }
.db-wall { position: absolute; inset: 0; z-index: -3; width: 100%; height: 100%; object-fit: cover; }
.db h2 { grid-area: 1 / 2; font: 400 clamp(2.75rem, 5.2vw, 6rem)/0.98 var(--_display); text-wrap: balance; }

.db-panel { grid-area: 1 / 1 / 4 / 2; position: relative; padding: clamp(30px, 3vw, 46px); border-radius: 10px; background: radial-gradient(300px circle at var(--_x, 30%) var(--_y, 12%), #fff6cf8c, #fff0), linear-gradient(115deg, #fff3 0%, #5a320a66 38%, #fff2 55%, #4a25068c 100%), var(--_brass) center / cover, #b98d3d; color: #251605; box-shadow: inset 0 2px 1px #fff3c4d9, inset 2px 0 1px #fff3c480, inset 0 -3px 3px #4a2a08b3, inset -2px 0 2px #4a2a0880, 0 2px 2px #0009, 14px 26px 46px #0a0304bf; }
.db-panel > i { position: absolute; width: 16px; height: 16px; border-radius: 50%; background: linear-gradient(var(--_a, 38deg), transparent 43%, #382006 43% 57%, transparent 57%), radial-gradient(circle at 35% 28%, #fff2be, #b78a38 55%, #6e4a14); box-shadow: 0 1px 2px #2a1602cc, inset 0 0 1px #2a1602; }
.db-panel > i:nth-of-type(1) { top: 12px; left: 12px; }
.db-panel > i:nth-of-type(2) { --_a: 104deg; top: 12px; right: 12px; }
.db-panel > i:nth-of-type(3) { --_a: 155deg; bottom: 12px; left: 12px; }
.db-panel > i:nth-of-type(4) { --_a: 72deg; right: 12px; bottom: 12px; }
.db canvas { display: block; width: 100%; height: clamp(82px, 15svh, 140px); margin-bottom: clamp(16px, 3svh, 30px); }
.db ul { display: grid; gap: clamp(8px, 1.5svh, 15px); }
.db button { display: flex; align-items: center; gap: clamp(12px, 1.6vw, 24px); width: 100%; min-height: clamp(54px, 8.6svh, 76px); padding: 0; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.db-name { flex: 1; display: flex; align-items: center; align-self: stretch; min-width: 0; padding: 6px 16px; border: 3px solid; border-color: #6b4611 #e9cd83 #fbe7a8 #8a6020; border-radius: 4px; background: linear-gradient(170deg, #fff6 0 32%, #fff0 32.5%), #d8c9a6; box-shadow: inset 0 3px 6px #3a200680; font: 400 clamp(1.25rem, 1.65vw, 1.75rem)/1.1 var(--_display); transition: background-color 260ms; }
.db button[aria-pressed='true'] .db-name { background-color: #ffe3a0; box-shadow: inset 0 0 14px #ff9d2e99, 0 0 18px #ffc65c80; }
.db-push { flex: none; position: relative; width: 54px; height: 54px; border-radius: 50%; background: radial-gradient(circle at 50% 50%, #2d1a05 0 52%, #0000 53%), conic-gradient(from 210deg, #6d4712, #fff0ba 22%, #a87a2c 40%, #5b390c 58%, #e8c878 78%, #6d4712); box-shadow: 0 2px 4px #2a1602cc, inset 0 0 0 1px #4a2a0899; }
.db-push::after { content: ''; position: absolute; inset: 13px; border-radius: 50%; background: radial-gradient(circle at 36% 28%, #fff, #efe4cd 34%, #b9a583 78%, #8b7753); box-shadow: 0 3px 4px #000a; transition: transform 90ms, box-shadow 90ms, filter 160ms; }
.db button:active .db-push::after { transform: scale(0.88); box-shadow: 0 0 1px #000; filter: brightness(0.8); }
.db button:focus-visible { outline: 3px solid #251605; outline-offset: 4px; border-radius: 6px; }
@media (hover: hover) { .db button:not([aria-pressed='true']):hover .db-name { background-color: #ece0c2; } .db button:hover .db-push::after { filter: brightness(1.12); } }

.db-light { grid-area: 2 / 2; position: relative; align-self: stretch; display: grid; min-height: 340px; }
.db-light svg { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; overflow: visible; fill: #a3c4b9; mix-blend-mode: color-dodge; filter: blur(3px); opacity: 0; }
.db-light[data-on] svg { opacity: 1; animation: db-on 900ms both; }
.db-light > div { display: grid; align-items: center; padding: 25% 13% 5% 15%; }
.db-answer { color: #2a0f08; animation: db-say 500ms 520ms both; }
.db h3 { font: 700 1.375rem/1.2 var(--db-text, 'Alegreya Sans', 'Gill Sans', 'Trebuchet MS', sans-serif); }
.db-answer p { margin-top: 0.3em; font: 400 clamp(1.75rem, 2.7vw, 3.125rem)/1.12 var(--_display); text-wrap: balance; }
.db-quiet { font: 400 clamp(1.75rem, 2.7vw, 3.125rem)/1.12 var(--_display); }
@keyframes db-on { 0%, 38% { opacity: 0; } 42% { opacity: 0.7; } 48%, 58% { opacity: 0.12; } 63% { opacity: 0.9; } 70% { opacity: 0.55; } 100% { opacity: 1; } }
@keyframes db-say { from { opacity: 0; } }
.db > a { grid-area: 3 / 2; justify-self: start; color: inherit; font-weight: 700; padding: 10px 0; text-underline-offset: 0.25em; text-decoration-thickness: 2px; }
.db > a:focus-visible { outline: 3px solid #ffd27a; outline-offset: 4px; }
@media (hover: hover) { .db > a:hover { color: #ffd27a; } }

@media (max-width: 899px) {
  .db { grid-template: none / minmax(0, 1fr); row-gap: 20px; font-size: 1.25rem; }
  .db h2, .db-panel, .db-light, .db > a { grid-area: auto; }
  .db-panel { padding: 34px 20px; }
  .db canvas { height: 66px; }
  .db button { min-height: 54px; }
  .db-push { width: 50px; height: 50px; }
  .db-light { min-height: 330px; }
  .db-light svg { fill: #b9d3ca; }
}
@media (prefers-reduced-motion: reduce) { .db-light[data-on] svg, .db-answer { animation: none; } .db * { transition: none; } }
`;export{e as default};