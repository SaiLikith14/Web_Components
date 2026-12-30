var e=`/* Red Stitches. Everything is scoped under .rs.
   Prefer your own typefaces? Delete the import and set --rs-display and --rs-text on .rs or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Istok+Web:wght@400;700&family=Sansita:wght@800&display=swap');

.rs { position: relative; background: var(--_cloth); color: #14202b; font: 400 1.25rem/1.45 var(--rs-text, 'Istok Web', 'Segoe UI', Arial, sans-serif); }
.rs, .rs * { box-sizing: border-box; }
.rs :where(h2, p) { margin: 0; }
.rs-stage { position: relative; display: flex; flex-direction: column; justify-content: space-between; gap: 5svh; min-height: max(100svh, 620px); padding: clamp(40px, 9svh, 110px) max(22px, 5vw) clamp(28px, 6svh, 64px); isolation: isolate; overflow: clip; }
.rs[data-live=''] .rs-stage { position: sticky; top: 0; height: max(100svh, 620px); min-height: 0; }
.rs-view { position: absolute; inset: 0; z-index: -1; }
.rs-view img, .rs-view canvas { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.rs-view img { mix-blend-mode: multiply; }
.rs-view canvas { opacity: 0; transition: opacity 500ms; }
.rs[data-begun] .rs-view canvas { opacity: 1; }
.rs h2 { max-width: 9.2em; color: var(--_thread); font: 800 clamp(3.5rem, min(14vw, 24svh), 17rem)/0.98 var(--rs-display, 'Sansita', 'Cooper Black', Georgia, serif); letter-spacing: 0; text-wrap: balance; font-kerning: none; }
.rs[data-begun] h2 { opacity: 0; }
.rs-foot { position: relative; z-index: 2; display: flex; align-items: center; gap: 24px 44px; max-width: min(100%, 66vw); }
.rs-foot p { max-width: 24em; text-wrap: pretty; }
.rs a { position: relative; flex: none; display: inline-flex; align-items: center; min-height: 64px; padding: 0 30px; border-radius: 6px; background: var(--_thread); color: #fff; font-weight: 700; text-decoration: none; box-shadow: 0 2px 3px #14202b66, 0 8px 18px -8px #14202b88; }
.rs a::after { content: ''; position: absolute; inset: 6px; border: 2px dashed #ffffffb8; border-radius: 3px; transition: inset 200ms; }
.rs a:focus-visible { outline: 3px solid #14202b; outline-offset: 4px; }
@media (hover: hover) { .rs a:hover::after { inset: 9px; } }
.rs-spool { position: absolute; right: 4vw; bottom: 5svh; width: clamp(150px, 21vw, 380px); aspect-ratio: 3319 / 2202; filter: drop-shadow(8px 14px 9px #14202b73); }
.rs-spool img { display: block; width: 100%; height: 100%; clip-path: polygon(3.6% 31%, 5.8% 20%, 13% 12%, 18% 5.6%, 24% 4.8%, 43.5% 13%, 70.5% 24%, 88.5% 30%, 93.6% 36.5%, 95% 42%, 97% 50%, 96.7% 65%, 93% 81%, 86.5% 89%, 81.5% 95%, 77% 95%, 55% 84.5%, 35.6% 75.3%, 18.5% 67.5%, 8.8% 61%, 6% 52%, 3.4% 45%); }
.rs-tools { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; opacity: 0; pointer-events: none; transition: opacity 400ms; }
.rs[data-begun] .rs-tools { opacity: 1; }
.rs-tools path:not([fill]) { fill: none; stroke: var(--_thread); stroke-width: 2.4; stroke-linecap: round; }
.rs-tools .rs-shade { translate: 9px 13px; opacity: 0.32; filter: blur(2.5px); }
.rs-tools .rs-shade path { stroke: #14202b; stroke-width: 3; }
.rs-needle { filter: drop-shadow(6px 10px 3px #14202b66); }

@media (max-width: 899px) { .rs-foot { flex-direction: column; align-items: flex-start; } }
@media (max-width: 767px) {
  .rs { font-size: 1.125rem; }
  .rs h2 { font-size: clamp(3.25rem, min(24vw, 14svh), 10rem); }
  .rs-foot { flex-direction: column; align-items: flex-start; max-width: 100%; }
  .rs-foot p { max-width: min(24em, 76vw); }
  .rs-spool { right: -30px; bottom: calc(6svh - 6px); width: 170px; }
}
`;export{e as default};