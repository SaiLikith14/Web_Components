var e=`@import url('https://fonts.googleapis.com/css2?family=Oranienbaum&display=swap');

.sg { --light: #fff1dc; position: relative; background: #1d0409; color: var(--light); font: 400 1.375rem/1.35 'Oranienbaum', Georgia, serif; }
.sg * { box-sizing: border-box; }
.sg :is(h2, h3, p, ul) { margin: 0; padding: 0; font-weight: 400; list-style: none; }
.sg-stage { position: relative; isolation: isolate; overflow: hidden; padding: clamp(28px, 3.4vw, 60px); }
.sg-stage:focus-visible { outline: 4px solid var(--light); outline-offset: -8px; }
.sg-behind { position: absolute; z-index: -1; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: brightness(0.32); }
.sg-lights { display: none; }
.sg h2 { font-size: clamp(1.75rem, 2.4vw, 2.75rem); line-height: 1.05; }
.sg ul { display: grid; gap: clamp(28px, 4vw, 56px); margin-top: clamp(64px, 12vw, 180px); }
.sg h3 { font-size: clamp(3.25rem, 7.4vw, 9rem); line-height: 0.92; letter-spacing: -0.025em; text-wrap: balance; }
.sg-card p { margin-top: 16px; }

/* Moving: the medal and the room are drawn, one award shows at a time */
.sg[data-live] { height: calc(100svh * (1 + var(--sg-room))); }
.sg[data-live] .sg-stage { position: sticky; top: 0; height: 100svh; min-height: 520px; padding: 0; cursor: pointer; }
.sg[data-live] canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.sg[data-live] .sg-behind { inset: auto; width: 1px; height: 1px; opacity: 0; }
.sg[data-live] h2 { position: absolute; left: clamp(20px, 3.4vw, 60px); top: clamp(20px, 2.8vw, 48px); }
.sg[data-live] ul { display: block; margin: 0; }
.sg[data-live] .sg-card { position: absolute; left: clamp(20px, 3.4vw, 60px); bottom: clamp(24px, 3.4vw, 60px); width: min(40vw, 46rem); opacity: 0; transform: translateY(40px); transition: opacity 160ms, transform 520ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.sg[data-live] .sg-card[data-on] { opacity: 1; transform: none; transition-delay: 120ms; }
@media (max-aspect-ratio: 19 / 20) { .sg[data-live] .sg-card { width: auto; right: 20px; } }
`;export{e as default};