var e=`/* Key Rack. Everything is scoped under .kr.
   Prefer your own typeface? Delete the import and set --kr-display on .kr or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Coustard:wght@900&display=swap');

.kr { --_bar: 84px; --_scale: 0.25; position: sticky; top: 0; z-index: 50; height: var(--_bar); color: #fff3dc; font: 900 1.125rem/1.2 var(--kr-display, 'Coustard', 'Cooper Black', 'Georgia', serif); }
.kr, .kr * { box-sizing: border-box; }
.kr > svg { position: absolute; }
.kr a { color: inherit; text-decoration: none; }
.kr ul { display: flex; justify-content: center; margin: 0; padding: 0; list-style: none; }
.kr-bar { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; height: 100%; padding: 0 max(20px, 3vw); isolation: isolate; }
.kr-bar::before { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(#ffe2ae26, #0000 12%, #0000 78%, #000a), var(--_wood) center 30% / 1300px, #2b211d; box-shadow: 0 1px 0 #0008, 0 8px 18px #2d10006b; }
.kr-name { justify-self: start; padding: 11px 0; font-size: clamp(1.25rem, 1.6vw, 1.625rem); white-space: nowrap; }
.kr button { display: none; }
.kr .kr-action { justify-self: end; display: inline-flex; align-items: center; min-height: 48px; padding: 3px 22px 0; border-radius: 4px; background: #f0b429; color: #26140a; white-space: nowrap; transition: background-color 160ms; }
.kr nav { align-self: stretch; }
.kr-item > a { position: relative; display: grid; place-items: center; width: clamp(108px, 10.6vw, 190px); height: var(--_bar); padding: 0 6px 8px; text-align: center; }
.kr-label { padding-bottom: 3px; white-space: nowrap; background: linear-gradient(#f0b429, #f0b429) 0 100% / 0 2px no-repeat; transition: background-size 260ms; }
.kr a[aria-current] .kr-label { background-size: 100% 2px; }

/* The keys hang below the bar, behind it when they are pulled up. */
.kr-hang { position: absolute; top: calc(100% - 13px); left: 50%; z-index: -2; width: 90px; height: 350px; margin-left: -45px; transition: translate 520ms cubic-bezier(0.3, 0.9, 0.3, 1); }
.kr-item:nth-child(2n) .kr-hang { transition-delay: 50ms; }
.kr-item:nth-child(3n) .kr-hang { transition-delay: 90ms; }
.kr-hang > i, .kr-hang > b { position: absolute; left: 50%; width: 7px; margin-left: -3.5px; }
.kr-hang > i { top: 0; height: 33px; border-radius: 0 0 4px 4px; background: linear-gradient(90deg, #6f4a12, #ffe9a6 38%, #b37f27 62%, #5d3b0b); box-shadow: 2px 3px 3px #2d100066; }
.kr-hang > b { top: 24px; height: 11px; border-radius: 0 0 5px 5px; background: linear-gradient(90deg, #6f4a12, #fff0bd 38%, #b37f27 62%, #5d3b0b); }
.kr-key { position: absolute; top: 27px; left: 50%; width: calc(var(--_w) * var(--_scale) * 1px); height: calc(var(--_h) * var(--_scale) * 1px); margin: calc(var(--_h) * var(--_py) * var(--_scale) * -1px) 0 0 calc(var(--_w) * var(--_px) * var(--_scale) * -1px); transform-origin: calc(var(--_px) * 100%) calc(var(--_py) * 100%); filter: drop-shadow(5px 7px 3px #3a160059); will-change: rotate; transition: translate 420ms cubic-bezier(0.3, 0.8, 0.3, 1), scale 420ms, opacity 260ms; }
.kr-key img { display: block; width: 100%; height: 100%; }
.kr a[aria-current] .kr-key { translate: 0 -20px; scale: 1.25; opacity: 0; }
.kr a:focus-visible, .kr button:focus-visible { outline: 3px solid #f0b429; outline-offset: -5px; border-radius: 6px; }
.kr .kr-action:focus-visible { outline-color: #fff3dc; outline-offset: 3px; }
@media (hover: hover) { .kr-item > a:hover .kr-label { background-size: 100% 2px; } .kr .kr-action:hover { background: #fff3dc; } }

@media (min-width: 960px) {
  .kr[data-up] .kr-hang { translate: 0 -370px; }
  /* Only the bar and the key itself can be clicked, not the air around them. */
  .kr-hang { pointer-events: none; }
  .kr-key { pointer-events: auto; }
  .kr[data-up] .kr-key { pointer-events: none; }
}

@media (max-width: 1239px) and (min-width: 960px) { .kr { --_scale: 0.2; font-size: 1rem; } .kr-item > a { width: auto; min-width: 92px; padding-inline: 9px; } .kr .kr-action { padding-inline: 16px; } }

@media (max-width: 959px) {
  .kr { --_bar: 68px; --_scale: 0.19; }
  .kr-bar { grid-template-columns: minmax(0, 1fr) auto; gap: 14px; }
  .kr-name { overflow: hidden; font-size: clamp(0.875rem, 4.7vw, 1.375rem); max-width: 100%; text-overflow: ellipsis; }
  .kr button { display: block; min-width: 84px; min-height: 46px; padding: 3px 12px 0; border: 2px solid #fff3dc; border-radius: 4px; background: none; color: inherit; font: inherit; cursor: pointer; }
  .kr nav { position: fixed; inset: var(--_bar) 0 0; z-index: -2; display: grid; align-content: start; overflow: auto; padding: 26px 16px 110px; background: var(--kr-wall, #ffd35c); color: #26140a; visibility: hidden; translate: 0 -102%; transition: translate 460ms cubic-bezier(0.3, 0.9, 0.3, 1), visibility 0s 460ms; }
  .kr[data-open] nav { visibility: visible; translate: 0 0; transition-delay: 0s; }
  .kr ul { flex-wrap: wrap; gap: 10px 0; }
  .kr-item { width: 33.33%; }
  .kr-item > a { display: flex; flex-direction: column; justify-content: flex-start; width: 100%; height: 270px; padding: 0 4px; font-size: clamp(0.9375rem, 4.2vw, 1.25rem); }
  .kr-label { order: 2; white-space: normal; }
  .kr-hang { position: relative; top: auto; left: auto; z-index: auto; flex: none; height: 234px; margin: 0; }
  .kr-hang::before { content: ''; position: absolute; top: 0; left: 50%; width: 30px; height: 14px; margin-left: -15px; border-radius: 3px; background: #2b211d; }
  .kr-hang > i { top: 8px; height: 25px; }
  .kr .kr-action { position: fixed; bottom: 20px; left: 20px; right: 20px; justify-self: stretch; justify-content: center; min-height: 58px; background: #26140a; color: #fff3dc; visibility: hidden; opacity: 0; transition: opacity 200ms; }
  .kr[data-open] .kr-action { visibility: visible; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .kr *, .kr nav { transition: none !important; } }
`;export{e as default};