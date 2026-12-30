var e=`/* By the Scoop. Everything is scoped under .bs.
   Prefer your own typefaces? Delete the import and set --bs-display and --bs-text on .bs or any parent. */
@import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@600;700&family=Titan+One&display=swap');

.bs { --_pad: max(20px, 4vw); position: relative; background: #0ab6de; color: var(--_type); font: 600 1.375rem/1.3 var(--bs-text, 'Quicksand', 'Trebuchet MS', Arial, sans-serif); -webkit-tap-highlight-color: transparent; }
.bs, .bs * { box-sizing: border-box; }
.bs :where(h2, p, ul) { margin: 0; padding: 0; }
.bs ul { list-style: none; }
.bs-stage { position: relative; padding: clamp(28px, 6svh, 60px) var(--_pad); }
.bs-head { position: relative; }
.bs h2 { max-width: 5em; font: 400 min(7.4vw, 17svh)/0.94 var(--bs-display, 'Titan One', 'Arial Black', sans-serif); letter-spacing: -0.015em; }
.bs-head p { max-width: 15em; margin-top: 24px; text-wrap: balance; }
.bs-plans { position: relative; display: grid; gap: 22px; margin: 36px 0 !important; }
.bs-plans button { display: grid; justify-items: start; padding: 0; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.bs-plans strong { font: 400 clamp(2.5rem, min(4.6vw, 9svh), 5rem)/0.95 var(--bs-display, 'Titan One', 'Arial Black', sans-serif); }
.bs-plans span { font-weight: 700; line-height: 1.2; }
.bs-plans small { font-size: 1.125rem; line-height: 1.25; }
.bs-stage > a { position: relative; display: inline-flex; align-items: center; min-height: 60px; padding: 0 30px; border-radius: 30px; background: var(--_type); color: #fff; font-weight: 700; font-size: 1.1875rem; text-decoration: none; transition: background-color 180ms, color 180ms; }
.bs a:focus-visible, .bs button:focus-visible { outline: 3px solid var(--_type); outline-offset: 6px; border-radius: 12px; }
.bs a:focus-visible { border-radius: 30px; }
@media (hover: hover) { .bs-stage > a:hover { background: #fff; color: var(--_type); } }
.bs-view { position: absolute; inset: 0; }
.bs-view img { position: absolute; right: 0; bottom: 0; width: 60%; height: 100%; object-fit: cover; object-position: 50% 80%; -webkit-mask-image: linear-gradient(90deg, transparent, #000 30%); mask-image: linear-gradient(90deg, transparent, #000 30%); }

/* The cone that fills up */
.bs[data-live] .bs-stage { height: max(100svh, 600px); overflow: clip; }
.bs[data-live=''] .bs-stage { position: sticky; top: 0; }
.bs-view canvas { display: block; width: 100%; height: 100%; }
.bs[data-live] .bs-view img { width: 1px; height: 1px; opacity: 0; }
.bs[data-live] .bs-plans { position: static; display: block; margin: 0 !important; }
.bs[data-live] .bs-plans li { position: absolute; display: flex; align-items: center; translate: 0 -50%; }
.bs[data-live=''] .bs-plans button { opacity: 0.78; transition: opacity 200ms, transform 600ms cubic-bezier(0.2, 1.5, 0.4, 1); transform-origin: 0 50%; }
.bs[data-live=''] .bs-plans li:not([data-in='true']) button { transform: translateX(14px) scale(0.94); }
.bs[data-live] .bs-plans [data-on='true'] button { opacity: 1; }
.bs[data-live] .bs-plans [data-on='true'] strong { color: #fff; }
.bs[data-live] .bs-stage > a { position: absolute; left: var(--_pad); bottom: clamp(24px, 5svh, 52px); }

@media (max-aspect-ratio: 19/20) {
  .bs h2 { max-width: none; font-size: min(12.4vw, 8svh); }
  .bs-head p { margin-top: 8px; font-size: 1.1875rem; }
  .bs-plans strong { font-size: clamp(2.25rem, 10vw, 4rem); }
  .bs-plans span { font-size: 1.1875rem; }
  .bs-plans small { max-width: 16em; }
  .bs[data-live] .bs-stage { padding-top: clamp(20px, 3.6svh, 40px); }
  .bs[data-live] .bs-stage > a { left: auto; right: var(--_pad); }
}
@media (max-width: 480px) { .bs[data-live] .bs-plans small { display: none; } .bs[data-live] .bs-stage > a { min-height: 54px; padding: 0 22px; } }
`;export{e as default};