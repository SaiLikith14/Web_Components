var e=`/* Kitchen Scales. Everything is scoped under .ks.
   Prefer your own typefaces? Delete the import and set --ks-display and --ks-text on .ks or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Radio+Canada:wght@500;700&family=Besley:wght@800&display=swap');

.ks { --_display: var(--ks-display, 'Besley', 'Clarendon', 'Rockwell', serif); --_size: min(43vw, 84svh, 860px); position: relative; display: grid; grid-template-columns: minmax(0, 1fr) var(--_size); gap: clamp(24px, 5vw, 96px); align-items: center; min-height: max(100svh, 680px); padding: clamp(28px, 5svh, 60px) max(22px, 5vw); background: #c93a22; color: #fff; font: 500 1.1875rem/1.35 var(--ks-text, 'Radio Canada', 'Segoe UI', Arial, sans-serif); overflow: clip; isolation: isolate; }
.ks, .ks * { box-sizing: border-box; }
.ks :where(h2, p, ul) { margin: 0; padding: 0; list-style: none; }
.ks-wall { position: absolute; inset: 0; z-index: -3; width: 100%; height: 100%; object-fit: cover; mix-blend-mode: multiply; opacity: 0.85; }
.ks::before { content: ''; position: absolute; inset: 0; z-index: -2; background: radial-gradient(70% 80% at 70% 35%, #ff7a4a40, #0000 60%), linear-gradient(90deg, #5a0f0480, #5a0f0400 60%); }
.ks-counter { position: absolute; inset: auto 0 0; z-index: -1; height: 13svh; overflow: hidden; background: #6b4128; box-shadow: 0 -10px 30px #3a08004d; }
.ks-counter img { display: block; width: 100%; height: 100%; object-fit: cover; }
.ks-counter::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#ffd9a86b, #0000 12%, #1b0a0480); }
.ks h2 { font: 800 clamp(2.75rem, 5.6vw, 6.5rem)/0.98 var(--_display); letter-spacing: -0.035em; text-wrap: balance; }
.ks h2 + p { margin-top: 0.6em; font-size: 1.25rem; }
.ks ul { margin: clamp(14px, 2.6svh, 30px) 0; max-width: 620px; }
.ks li + li { border-top: 1px solid #ffffff4d; }
.ks button { display: flex; align-items: center; gap: 18px; width: 100%; min-height: clamp(64px, 9.4svh, 84px); padding: 6px 10px 6px 4px; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ks button:focus-visible, .ks a:focus-visible { outline: 3px solid #fff; outline-offset: 2px; border-radius: 4px; }
.ks-icon { flex: none; position: relative; width: 34px; }
.ks-icon::before { content: ''; position: absolute; inset: auto -5px -4px; height: 9px; border-radius: 50%; background: #3f0a0280; }
.ks button[aria-pressed='true'] .ks-brass { opacity: 0; }
.ks-label { flex: 1; font: 800 1.5rem/1.1 var(--_display); letter-spacing: -0.015em; }
.ks-label small { display: block; margin-top: 3px; font: 500 1.0625rem/1.25 var(--ks-text, 'Radio Canada', 'Segoe UI', Arial, sans-serif); letter-spacing: 0; }
.ks-price { font: 800 1.5rem/1 var(--_display); }
.ks button[aria-pressed='true'] :is(.ks-label, .ks-price) { color: #ffe08a; }
@media (hover: hover) { .ks button:hover .ks-icon { transform: translateY(-4px); } }
.ks-icon { transition: transform 200ms; }
.ks-foot { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 14px 34px; width: fit-content; max-width: 100%; }
.ks-foot b { font: 800 clamp(2.75rem, 4.6vw, 5rem)/1 var(--_display); letter-spacing: -0.04em; }
.ks a { display: inline-flex; align-items: center; min-height: 56px; padding: 0 28px 2px; border-radius: 5px; background: #ffe9b8; color: #3a0f06; font: 800 1.25rem/1 var(--_display); text-decoration: none; transition: background-color 160ms; }
@media (hover: hover) { .ks a:hover { background: #fff; } }

.ks-brass { position: relative; display: block; aspect-ratio: 940 / 1588; }
.ks-brass > span { position: absolute; inset: 0; background: #a1905c; }
.ks-brass img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; filter: sepia(0.35) saturate(1.5) contrast(1.1); }
.ks-brass img + img { scale: -1 1; mask: radial-gradient(95% 42% at 100% 100%, #000 62%, #0000); }
.ks-brass b { position: absolute; inset: 52% 0 auto; color: #3a2c0e; font: 800 calc(var(--_size) * 0.026)/1 var(--_display); letter-spacing: -0.03em; text-align: center; text-shadow: 0 1px 0 #f7e8b8b3; }

.ks-scale { position: relative; align-self: end; width: var(--_size); aspect-ratio: 1600 / 1621; margin-bottom: calc(min(6svh, 60px) - clamp(28px, 5svh, 60px)); }
.ks-scale > svg:first-child { position: absolute; }
.ks-body, .ks-tray, .ks-tray > img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.ks-body { filter: none; }
.ks-shadow { position: absolute; bottom: -1.5%; left: 3%; width: 84%; height: 9%; border-radius: 50%; background: radial-gradient(closest-side, #1b0502d9, #1b050200); }
.ks-tray > i { position: absolute; top: 12%; left: 39.500%; width: 2.6%; height: 9%; background: linear-gradient(90deg, #6d5a3c, #d9c69a 40%, #5a482c); }
.ks-tray > i + i { left: 54.500%; }
.ks-load { position: absolute; bottom: 92.8%; left: 16%; display: flex; align-items: flex-end; justify-content: center; width: 64%; }
.ks-on { flex: none; margin: 0 -1.2%; filter: drop-shadow(3px 2px 3px #2a0a0299); }
.ks-on .ks-brass { width: 100%; }
.ks-dial { position: absolute; top: 20.05%; left: 13.7%; width: 63.4%; height: 62.4%; overflow: visible; font-family: var(--_display); }
.ks-dial text { fill: #221d16; font-size: 13px; font-weight: 800; letter-spacing: -0.06em; text-anchor: middle; }
.ks-dial .ks-small { fill: #2c6a4d; font-size: 7.5px; letter-spacing: -0.02em; }
.ks-needle { filter: drop-shadow(2px 3px 1.2px #2a1a0880); }

@media (max-width: 899px) {
  .ks { --_size: min(78vw, 38svh, 520px); grid-template-columns: minmax(0, 1fr); gap: 0; align-content: start; padding-bottom: 0; }
  .ks-words { display: contents; }
  .ks h2 { order: -3; font-size: clamp(2.25rem, 10.4vw, 5rem); }
  .ks h2 + p { order: -2; margin-top: 8px; font-size: 1.0625rem; }
  .ks-scale { order: -1; justify-self: center; align-self: auto; margin: calc(var(--_size) * 0.3) 0 0; }
  .ks-counter { inset: calc(var(--_size) * 1.18 + 176px) 0 0; height: auto; background: #7a1d0d; box-shadow: none; }
  .ks-counter img { display: none; }
  .ks-counter::after { background: linear-gradient(#ffffff59, #0000 6px); }
  .ks ul { margin: 34px 0 0; max-width: none; }
  .ks button { min-height: 66px; gap: 14px; }
  .ks-label, .ks-price { font-size: 1.3125rem; }
  .ks-foot { position: sticky; bottom: 0; flex-wrap: nowrap; justify-content: space-between; width: auto; max-width: none; margin: 0 calc(max(22px, 5vw) * -1); padding: 12px max(22px, 5vw) 16px; background: #4d1005; }
  .ks-foot { gap: 14px; }
  .ks-foot p, .ks a { white-space: nowrap; }
  .ks-foot b { font-size: clamp(1.5rem, 7.4vw, 2.25rem); }
  .ks a { min-height: 52px; padding-inline: 14px; font-size: 1.0625rem; }
}
`;export{e as default};