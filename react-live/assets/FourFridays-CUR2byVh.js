var e=`@import url('https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@500;700&family=Rozha+One&display=swap');

.ff { --side: clamp(20px, 2.8vw, 56px); --cream: #fff1dc; --sun: #ffcf3a; position: relative; display: grid; grid-template-columns: minmax(420px, 37vw) 1fr; min-height: max(100svh, 680px); overflow: hidden; background: #34122d; color: var(--cream); font: 500 1.125rem/1.4 'Hanken Grotesk', 'Helvetica Neue', Arial, sans-serif; }
.ff *, .ff *::before { box-sizing: border-box; }
.ff :is(h2, p, fieldset, legend) { margin: 0; padding: 0; border: 0; }
.ff-words { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 24px; padding: clamp(28px, 6svh, 64px) 0 clamp(24px, 4.5svh, 48px) var(--side); }
.ff h2 { font: 400 clamp(3.25rem, 6.9vw, 8rem) / 0.88 'Rozha One', 'Times New Roman', serif; letter-spacing: -0.025em; }
.ff-words > p { max-width: 21em; margin-bottom: auto; font-size: clamp(1.125rem, 1.35vw, 1.5rem); text-wrap: pretty; }
.ff form { display: grid; gap: 22px; }
.ff legend { margin-bottom: 6px; font-weight: 700; }
.ff fieldset label { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 14px; min-height: 52px; border-bottom: 1px solid rgb(255 241 220 / 0.32); cursor: pointer; transition: color 160ms; }
.ff fieldset label:hover, .ff label:has(:checked) { color: var(--sun); }
.ff label b { font-weight: 700; font-variant-numeric: tabular-nums; }
.ff label:has(:checked) span { font-weight: 700; }
.ff input[type='radio'] { appearance: none; color: inherit; width: 22px; height: 22px; margin: 0; border: 2px solid currentcolor; border-radius: 50%; background: radial-gradient(circle, var(--sun) 5px, transparent 6px) center / 0 0 no-repeat; transition: background-size 260ms cubic-bezier(0.2, 1.6, 0.4, 1); }
.ff input[type='radio']:checked { background-size: 100% 100%; }
.ff-send { display: grid; grid-template-columns: 1fr auto; }
.ff-send label { grid-column: 1 / -1; margin-bottom: 6px; font-weight: 700; }
.ff-send input { min-width: 0; height: 60px; padding: 0 18px; border: 0; border-radius: 0; background: var(--cream); color: #34122d; font: inherit; }
.ff-send input::placeholder { color: #7a5a70; opacity: 1; }
.ff button { height: 60px; padding: 0 26px; border: 0; background: var(--sun); color: #34122d; font: inherit; font-weight: 700; cursor: pointer; transition: background 160ms; }
.ff button:hover { background: #fff; }
.ff button:disabled { cursor: progress; background: var(--cream); }
.ff :is(input, button):focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
.ff-note { min-height: 1.4em; }

.ff-bed { position: relative; min-width: 0; }
.ff-bed canvas { position: absolute; top: 0; left: -14vw; display: block; width: calc(100% + 14vw); height: 100%; }
.ff-still { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(var(--ff-count), 1fr); }
.ff-still span { opacity: 0.12; }
.ff-still span[data-on] { opacity: 1; }
.ff-still span { position: relative; }
.ff-still img { position: absolute; left: -30%; bottom: 0; display: block; width: 160%; height: 100%; object-fit: contain; object-position: 50% 60% !important; mix-blend-mode: lighten; filter: contrast(1.3) brightness(0.95); }
.ff[data-live] .ff-still { width: 1px; height: 1px; overflow: hidden; opacity: 0; }

@media (max-width: 900px), (max-aspect-ratio: 1/1) {
  .ff { grid-template-columns: 1fr; grid-template-rows: auto auto; }
  .ff-words { display: contents; }
  .ff .ff-words > * { margin-inline: var(--side); }
  .ff h2 { margin-top: 28px; font-size: clamp(3.25rem, 15.5vw, 7rem); }
  .ff-words > p { margin-block: 14px 0; order: 1; }
  .ff-bed canvas { left: 0; width: 100%; }
  .ff-bed { order: 2; height: clamp(300px, 46svh, 560px); margin-top: 8px; }
  .ff form { order: 3; padding: 22px 0 24px; }
}
@media (max-width: 480px) { .ff-send { grid-template-columns: 1fr; } }
`;export{e as default};