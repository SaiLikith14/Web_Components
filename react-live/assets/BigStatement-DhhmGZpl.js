var e=`/* Big Statement. Everything is scoped under .bs.
   Prefer your own typefaces? Delete the import and set --bs-display and --bs-text on .bs or any parent. A heavy display face works best. */
@import url('https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Karla:wght@400;700&display=swap');

.bs { --_pad: max(16px, 3.5vw); position: relative; background: #161c2b; color: var(--bs-ink); font: 400 1.25rem/1.4 var(--bs-text, 'Karla', 'Helvetica Neue', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.bs, .bs * { box-sizing: border-box; }
.bs :where(h1, h2, h3, p) { margin: 0; }
.bs-stage { position: relative; }

.bs-words { font: 400 clamp(3rem, 12vw, 13rem) / 0.95 var(--bs-display, 'Alfa Slab One', 'Rockwell', Georgia, serif); }
.bs-words span { display: flex; flex-wrap: wrap; column-gap: 0.24em; }
.bs-words b { padding-bottom: 0.08em; background-size: 420px; background-clip: text; -webkit-background-clip: text; color: transparent; font-weight: inherit; }
.bs-foot { display: flex; align-items: end; justify-content: space-between; gap: 16px 32px; }
.bs-foot p { max-width: 27em; text-shadow: 0 1px 10px rgb(5 8 16 / 0.8); text-wrap: pretty; }
.bs-foot a { flex: none; display: inline-flex; align-items: center; min-height: 58px; padding: 0 28px; border: 2px dashed var(--bs-thread); border-radius: 8px; background: rgb(12 17 30 / 0.72); color: inherit; font-weight: 700; text-decoration: none; transition: background-color 200ms, color 200ms; }
.bs-foot a:focus-visible { outline: 3px solid var(--bs-ink); outline-offset: 4px; }
@media (hover: hover) { .bs-foot a:hover { background: var(--bs-thread); color: #0c111e; } }
.bs-view { display: none; }

/* Without script, or when motion is unwelcome: the finished patchwork */
.bs:not([data-live]) .bs-stage { display: grid; gap: 48px; align-content: center; min-height: 100svh; padding: 64px var(--_pad); background: linear-gradient(rgb(10 14 26 / 0.35), rgb(10 14 26 / 0.35)), var(--_ground) 0 0 / 900px; }

/* The sewing */
.bs[data-live] { height: var(--_long); }
.bs[data-live] .bs-stage { position: sticky; top: 0; height: 100svh; overflow: hidden; }
.bs[data-live] .bs-view { display: block; position: absolute; inset: 0; opacity: 0; transition: opacity 500ms; }
.bs[data-begun] .bs-view { opacity: 1; }
.bs-view canvas { display: block; width: 100%; height: 100%; }
.bs[data-live] .bs-words { position: absolute; inset: 0; overflow: hidden; opacity: 0; pointer-events: none; }
.bs[data-live] .bs-foot { position: absolute; z-index: 2; inset: auto 0 0; padding: 0 var(--_pad) max(20px, 3vh); }

@media (max-width: 760px) {
  .bs { font-size: 1.125rem; }
  .bs-foot { flex-direction: column; align-items: stretch; }
  .bs-foot a { justify-content: center; }
}
`;export{e as default};