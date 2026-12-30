var e=`/* Prism Billboard. Everything is scoped under .pb.
   Prefer your own typefaces? Delete the import and set --pb-display and --pb-text on .pb or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Bungee&family=Saira:wght@500;700&display=swap');

.pb { --_pad: max(20px, 2.8vw); display: flex; flex-direction: column; min-height: max(100svh, 620px); background: #131617; color: #fff; font: 500 1.1875rem/1.35 var(--pb-text, 'Saira', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.pb, .pb * { box-sizing: border-box; }
.pb :where(h1, p) { margin: 0; }
.pb-board { position: relative; flex: 1; min-height: 380px; overflow: clip; cursor: pointer; }
.pb-board img, .pb-board canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.pb-board img + img { opacity: 0; }
.pb[data-live] .pb-board img { opacity: 0; }
.pb-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 32px; padding: 20px var(--_pad); border-top: 6px solid #3a4043; background: linear-gradient(#1f2426, #131617 60%); }
.pb h1 { font: 400 clamp(1.625rem, 2.7vw, 3rem)/1 var(--pb-display, 'Bungee', 'Arial Black', Impact, sans-serif); }
.pb p { flex: 1; min-width: 12em; max-width: 24em; text-wrap: balance; }
.pb-keys { display: flex; margin-left: auto; }
.pb button { display: grid; place-items: center; min-width: 48px; height: 48px; padding: 0 14px; border: 0; background: none; color: #c5cbcd; font: 700 1.0625rem/1 var(--pb-text, 'Saira', 'Helvetica Neue', Arial, sans-serif); cursor: pointer; }
.pb button[aria-pressed='true'] { box-shadow: inset 0 -4px #ffd21f; color: #fff; }
.pb svg { width: 20px; fill: currentColor; }
.pb a { display: inline-flex; align-items: center; min-height: 54px; padding: 0 26px; background: #ffd21f; color: #131617; font-weight: 700; text-decoration: none; transition: background-color 160ms; }
.pb :is(a, button):focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
@media (hover: hover) { .pb a:hover { background: #fff; } .pb button:hover { color: #ffd21f; } }

@media (max-width: 1199px) { .pb-foot { gap: 10px 24px; } .pb p { flex-basis: 100%; } .pb-keys { margin-left: -14px; } .pb a { margin-left: auto; } }
@media (max-width: 559px) { .pb-foot { padding-block: 16px 20px; } .pb-keys { width: calc(100% + 14px); } .pb-pause { margin-left: auto; } .pb a { width: 100%; justify-content: center; margin: 0; } }
`;export{e as default};