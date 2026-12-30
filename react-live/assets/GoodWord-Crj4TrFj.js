var e=`@import url('https://fonts.googleapis.com/css2?family=Piazzolla:opsz,wght@8..30,500;8..30,700;8..30,900&display=swap');

.gw { --ink: #0b0d18; --cream: #fff3df; position: relative; background: #14110f; color: var(--cream); font: 500 1.25rem/1.35 'Piazzolla', Georgia, serif; }
.gw * { box-sizing: border-box; }
.gw :is(h2, h3, p, ul, blockquote) { margin: 0; padding: 0; list-style: none; }
.gw-stage { position: relative; overflow: hidden; }
.gw-stage:focus-visible { outline: 4px solid var(--cream); outline-offset: -8px; }
.gw-sky { display: block; width: 100%; height: min(54svh, 560px); object-fit: cover; }
.gw h2 { position: absolute; left: clamp(20px, 3.4vw, 60px); top: clamp(20px, 2.8vw, 48px); font-weight: 700; font-size: clamp(1.75rem, 2.4vw, 2.75rem); line-height: 1.05; letter-spacing: -0.015em; color: var(--ink); }
.gw ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 56px clamp(28px, 5vw, 88px); padding: clamp(40px, 5vw, 80px) clamp(20px, 3.4vw, 60px); }
.gw h3 { margin-bottom: 14px; font-weight: 900; font-size: clamp(3rem, 6vw, 5.5rem); line-height: 0.95; letter-spacing: -0.02em; }
.gw blockquote { max-width: 21em; font-size: clamp(1.625rem, 2.5vw, 2.75rem); line-height: 1.16; letter-spacing: -0.01em; text-wrap: balance; }
.gw-card p { margin-top: 16px; }
.gw b { font-weight: 700; }

/* Moving: the birds write the word, the quote stands on the dark land */
.gw[data-live] { height: calc(100svh * (1 + var(--gw-room))); }
.gw[data-live] .gw-stage { position: sticky; top: 0; height: 100svh; min-height: 520px; }
.gw[data-live] canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.gw[data-live] .gw-sky { position: absolute; width: 1px; height: 1px; opacity: 0; }
.gw[data-live] ul { display: block; padding: 0; }
.gw[data-live] .gw-card { position: absolute; left: clamp(20px, 3.4vw, 60px); right: clamp(20px, 3.4vw, 60px); bottom: clamp(24px, 3.4vw, 60px); opacity: 0; transform: translateY(26px); transition: opacity 200ms, transform 500ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.gw[data-live] .gw-card[data-on] { opacity: 1; transform: none; transition-delay: 160ms; }
.gw[data-live] blockquote { max-width: min(17em, 100%); }
.gw[data-live] h3 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
`;export{e as default};