var e=`/* Magnetic Island. Everything is scoped under .mi. It floats at the top of the window;
   set position on your own class to place it elsewhere.
   Prefer your own typeface? Delete the import and set --mi-font on .mi or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Gabarito:wght@500..800&display=swap');

.mi {
  --_font: var(--mi-font, 'Gabarito', ui-rounded, system-ui, sans-serif);
  --_row: 64px;
  position: fixed;
  z-index: 50;
  inset: clamp(10px, 2vw, 24px) 0 auto;
  container-type: inline-size;
  height: var(--_row);
  color: var(--mi-ink);
  font: 600 1.0625rem/1.2 var(--_font);
  pointer-events: none;
  -webkit-tap-highlight-color: transparent;
}
.mi, .mi * { box-sizing: border-box; }
.mi :where(ul) { margin: 0; padding: 0; list-style: none; }
.mi :where(a, button) { color: inherit; font: inherit; text-decoration: none; }
.mi :where(button) { border: 0; background: none; cursor: pointer; }
.mi :is(a, button):focus-visible { outline: 3px solid var(--mi-ink); outline-offset: -5px; }
.mi-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.mi-liquid { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; fill: var(--mi-skin); filter: drop-shadow(0 10px 18px rgb(0 0 0 / 0.16)); }
.mi-mark { fill: var(--mi-accent); }

/* The row in the middle and the bead beside it. The script reads their places from here. */
.mi { display: flex; justify-content: center; align-items: flex-start; }
.mi-main { position: relative; display: flex; align-items: center; height: var(--_row); padding-inline: 8px; pointer-events: auto; }
.mi-bead { position: relative; display: grid; place-items: center; flex: none; width: var(--_row); height: var(--_row); margin-left: 18px; border-radius: 50%; pointer-events: auto; }
.mi-bead svg { width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
.mi-badge { position: absolute; right: 9px; top: 9px; min-width: 22px; padding: 4px 6px; border-radius: 11px; background: var(--mi-accent); font-size: 0.8125rem; font-weight: 800; line-height: 14px; text-align: center; animation: mi-pop 420ms cubic-bezier(0.2, 1.7, 0.4, 1); }
@keyframes mi-pop { from { transform: scale(0.2); } }

.mi-brand { display: flex; align-items: center; min-height: 48px; padding-inline: 18px 26px; border-radius: 24px; font-size: 1.375rem; font-weight: 800; letter-spacing: -0.03em; white-space: nowrap; }
.mi-list { display: flex; }
.mi-item { display: flex; align-items: center; height: 48px; padding-inline: 20px; border-radius: 24px; white-space: nowrap; }
.mi-menu { display: none; }

/* The links lie still; the liquid runs over them */
.mi-panel { position: absolute; left: 50%; top: 100%; display: flex; gap: 20px; width: max-content; min-width: 100%; max-width: calc(100cqi - 220px); padding: 8px 16px 16px; transform: translateX(-50%); clip-path: inset(0 calc((100% - var(--mi-w, 0px)) / 2) calc(100% - var(--mi-h, 0px)) round 0 0 32px 32px); visibility: hidden; opacity: 0; transition: opacity 120ms ease, visibility 0s 120ms; }
.mi-panel[data-on] { visibility: visible; opacity: 1; transition: opacity 260ms ease 90ms, visibility 0s; }
.mi-panel > ul { display: grid; flex: 1; align-content: start; min-width: 250px; }
.mi-panel:not(:has(img)) > ul { grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); }
.mi-panel a { display: grid; gap: 2px; padding: 12px 16px; border-radius: 18px; }
.mi-panel strong { font-size: 1.5rem; font-weight: 700; letter-spacing: -0.025em; }
.mi-panel a span { font-size: 1rem; font-weight: 500; }
.mi-panel img { display: block; width: 260px; height: 238px; border-radius: 20px; object-fit: cover; }
@media (hover: hover) { .mi-panel a:hover { background: var(--mi-accent); } }

/* Before the script runs, and without it */
.mi:not([data-live]) :is(.mi-main, .mi-bead) { background: var(--mi-skin); border-radius: 32px; }
.mi:not([data-live]) .mi-liquid { visibility: hidden; }

/* Narrow: the list becomes one sheet inside the same drop */
@container (max-width: 760px) {
  .mi-main { flex: 1; justify-content: space-between; margin-left: 12px; }
  .mi-bead { margin-left: 16px; margin-right: 12px; }
  .mi-brand { padding-inline: 16px; }
  .mi-menu { display: flex; align-items: center; height: 48px; padding-inline: 18px; border-radius: 24px; }
  .mi-list { position: absolute; inset: 100% 0 auto; display: block; padding: 4px 8px 16px; max-height: calc(100dvh - 110px); overflow-y: auto; clip-path: inset(0 0 calc(100% - var(--mi-h, 0px)) round 0 0 32px 32px); visibility: hidden; opacity: 0; transition: opacity 120ms ease, visibility 0s 120ms; }
  .mi-list[data-show] { visibility: visible; opacity: 1; transition: opacity 240ms ease 60ms, visibility 0s; }
  .mi-item { width: 100%; height: 60px; padding-inline: 16px; font-size: 1.75rem; font-weight: 700; letter-spacing: -0.03em; text-align: left; }
  .mi-item[aria-current], .mi-item[aria-expanded='true'] { text-decoration: underline; text-decoration-color: var(--mi-accent); text-decoration-thickness: 5px; text-underline-offset: 6px; }
  .mi-panel { position: static; display: none; width: auto; max-width: none; min-width: 0; padding: 0 0 8px; transform: none; clip-path: none; }
  .mi-panel[data-on] { display: block; }
  .mi-panel strong { font-size: 1.1875rem; }
  .mi-panel a { padding-block: 9px; }
  .mi-panel img { display: none; }
}
@media (prefers-reduced-motion: reduce) { .mi *, .mi-badge { transition: none !important; animation: none !important; } }
`;export{e as default};