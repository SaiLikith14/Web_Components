var e=`@import url('https://fonts.googleapis.com/css2?family=Jost:wght@300;400;600&display=swap');

.ch { --ch-font: 'Jost', 'Futura', 'Century Gothic', sans-serif; position: relative; background: #070b18; color: #fff; font: 400 1.25rem/1.4 var(--ch-font); }
.ch *, .ch *::before { box-sizing: border-box; }
.ch :is(h2, p) { margin: 0; }
.ch-stage { position: relative; }
.ch-photo { display: block; width: 100%; height: min(100svh, 70vw); min-height: 420px; object-fit: cover; object-position: 30% 100%; }
.ch-canvas { position: absolute; inset: 0; }
.ch-canvas canvas { display: block; width: 100%; height: 100%; }
.ch-clock { display: none; }

.ch-moments { display: grid; gap: 48px; padding: clamp(40px, 6vw, 96px) clamp(20px, 2.8vw, 56px); }
.ch-moment h2 { font-weight: 400; font-size: clamp(2.75rem, 7.4vw, 8.5rem); line-height: 0.96; letter-spacing: -0.035em; }
.ch-moment h2 span { display: inline-block; overflow: hidden; margin: -0.1em -0.05em -0.14em; padding: 0.1em 0.05em 0.14em; vertical-align: bottom; }
.ch-moment h2 i { display: inline-block; font-style: normal; }
.ch-hour { font-weight: 600; }
.ch-more p { max-width: 27rem; }
.ch-more a { display: inline-flex; align-items: center; min-height: 56px; margin-top: 18px; padding: 0 28px; background: #ffc46b; color: #171006; font-weight: 600; text-decoration: none; transition: background 160ms; }
.ch-more a:hover { background: #fff; }
.ch-more a:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }

/* Moving: the street stays while the day goes by */
.ch[data-live] { height: calc(100svh * (1 + var(--ch-pace))); min-height: calc(540px * (1 + var(--ch-pace))); }
.ch[data-live] .ch-stage { position: sticky; top: 0; height: 100svh; min-height: 540px; overflow: hidden; }
.ch[data-live] .ch-photo { position: absolute; inset: 0; height: 100%; opacity: 0; }
.ch[data-live] .ch-hour { display: none; }
.ch[data-live] .ch-clock { display: block; position: absolute; top: 2svh; right: clamp(16px, 2.2vw, 48px); font-weight: 300; font-size: min(22.5vw, 42svh); line-height: 0.95; letter-spacing: -0.055em; font-variant-numeric: tabular-nums; font-feature-settings: 'tnum'; opacity: 0; transition: opacity 1200ms 300ms; }
.ch[data-begun] .ch-clock { opacity: 1; }
.ch[data-live] .ch-moments { position: absolute; inset: auto 0 0; display: grid; padding-bottom: clamp(22px, 4.2svh, 52px); pointer-events: none; }
.ch[data-live] .ch-moment { grid-area: 1 / 1; display: grid; grid-template-columns: 1fr minmax(0, 25rem); align-items: end; gap: 12px 48px; }
.ch[data-live] .ch-more { text-shadow: 0 1px 14px rgb(4 8 18 / 0.7); }
.ch[data-live] .ch-moment h2 i { transition: transform 900ms cubic-bezier(0.2, 0.9, 0.2, 1) calc(var(--i) * 80ms + 120ms); }
.ch[data-live] .ch-more { transition: opacity 600ms 380ms, translate 900ms cubic-bezier(0.2, 0.9, 0.2, 1) 380ms; }
.ch[data-live] .ch-moment:not([data-at='on']) h2 i { transform: translateY(125%) rotate(7deg); transition: transform 420ms cubic-bezier(0.6, 0, 0.9, 0.4) calc(var(--i) * 30ms); }
.ch[data-live] .ch-moment[data-at='past'] h2 i { transform: translateY(-125%) rotate(-7deg); }
.ch[data-live] .ch-moment:not([data-at='on']) .ch-more { opacity: 0; translate: 0 24px; transition-delay: 0ms; transition-duration: 260ms; }
.ch[data-live] .ch-moment[data-at='on'] a { pointer-events: auto; }

@media (max-aspect-ratio: 1/1) {
  .ch[data-live] .ch-clock { right: auto; left: 3vw; font-size: min(41vw, 26svh); }
  .ch[data-live] .ch-moment { grid-template-columns: 1fr; }
  .ch-moment h2 { font-size: clamp(2.75rem, 12.4vw, 7rem); }
}
`;export{e as default};