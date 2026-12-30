var e=`/* Snowed In. Everything is scoped under .si.
   Prefer your own typefaces? Delete the import and set --si-display and --si-text on .si or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@500;700&family=Ultra&display=swap');

.si { --_pad: max(20px, 3.4vw); position: relative; display: flex; flex-direction: column; justify-content: space-between; min-height: max(100svh, 600px); background: #0a1118; color: #eef4ff; font: 500 1.625rem/1.25 var(--si-text, 'Source Sans 3', 'Helvetica Neue', Arial, sans-serif); overflow: clip; isolation: isolate; -webkit-tap-highlight-color: transparent; }
.si, .si * { box-sizing: border-box; }
.si :where(h1, p) { margin: 0; }
.si-view { position: absolute; inset: 0; z-index: -1; }
.si-view img, .si-view canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.si[data-begun] .si-view img { opacity: 0; }
.si-bar { display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; padding: clamp(24px, 5svh, 48px) var(--_pad) 0; }
.si p { max-width: 15em; text-wrap: balance; }
.si a { display: inline-flex; align-items: center; flex: none; min-height: 58px; padding: 0 28px; border-radius: 6px; background: #eef4ff; color: #101c2a; font-size: 1.1875rem; font-weight: 700; text-decoration: none; transition: background-color 180ms; }
.si a:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
@media (hover: hover) { .si a:hover { background: #ffc56b; } }
.si h1 { padding: 0 var(--_pad) clamp(12px, 3svh, 34px); color: var(--_ink); font: 400 min(14.4vw, 36svh)/0.98 var(--si-display, 'Ultra', 'Rockwell Extra Bold', 'Rockwell', Georgia, serif); letter-spacing: -0.03em; text-align: center; user-select: none; }
.si[data-begun] h1 { color: transparent; }

@media (max-aspect-ratio: 19/20) {
  .si { font-size: 1.375rem; }
  .si-bar { flex-direction: column; gap: 18px; }
  .si a { min-height: 52px; padding: 0 22px; }
  .si h1 { padding-bottom: 7svh; font-size: min(18vw, 18svh); }
}
`;export{e as default};