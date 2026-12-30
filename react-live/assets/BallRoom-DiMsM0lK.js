var e=`@import url('https://fonts.googleapis.com/css2?family=Gravitas+One&family=Kumbh+Sans:wght@600;700&display=swap');

.bx { position: relative; background: #0d3a3d; color: #fff; font: 600 1.25rem/1.4 'Kumbh Sans', 'Helvetica Neue', Arial, sans-serif; }
.bx *, .bx *::after { box-sizing: border-box; }
.bx :is(h1, p) { margin: 0; }
.bx-stage { position: relative; min-height: max(100svh, 560px); overflow: hidden; }
.bx-stage :is(img, canvas) { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover; }
.bx-stage::after { content: ''; position: absolute; inset: 0 0 auto; height: 62%; background: linear-gradient(rgb(5 40 44 / 0.74), rgb(5 40 44 / 0.42) 50%, transparent); pointer-events: none; }
.bx-words, .bx-ending { position: absolute; z-index: 1; inset: clamp(28px, 6svh, 64px) clamp(20px, 3vw, 56px) auto; text-align: center; }
.bx-words { display: grid; justify-items: center; gap: clamp(14px, 2.4svh, 24px); }
.bx h1, .bx-ending { font: 400 clamp(2.5rem, min(7.2vw, 13.5svh), 8.5rem) / 0.98 'Gravitas One', 'Times New Roman', serif; letter-spacing: -0.02em; text-wrap: balance; }
.bx-words a { padding: 17px 28px; background: #ffc21f; color: #0b2c2e; font-weight: 700; text-decoration: none; transition: background 160ms; }
.bx-words a:hover { background: #fff; }
.bx-words a:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
.bx-ending { display: none; }

.bx[data-live] { height: 320svh; }
.bx[data-live] .bx-stage { position: sticky; top: 0; height: 100svh; touch-action: pan-y; cursor: crosshair; }
.bx[data-live] .bx-stage img { visibility: hidden; }
.bx[data-live] .bx-words { opacity: calc(1 - (var(--walk, 0) - 0.3) * 6); translate: 0 calc(max(0, var(--walk, 0) - 0.2) * -36svh); }
.bx[data-live] .bx-ending { display: block; opacity: calc((var(--walk, 0) - 0.62) * 6); scale: calc(0.86 + min(0.14, max(0, var(--walk, 0) - 0.6) * 0.5)); pointer-events: none; }
`;export{e as default};