var e=`body { margin: 0; }
.hcd { --hc-focus: #1d241b; min-height: 100svh; box-sizing: border-box; display: grid; grid-template-rows: auto 1fr auto; justify-items: center; align-items: center; gap: 28px; padding: clamp(24px, 4vw, 48px); overflow-x: clip; background: #c3cdb6; color: #1d241b; font: 500 1.0625rem/1.4 'Instrument Sans', system-ui, sans-serif; text-align: center; }
.hcd h1 { margin: 0; font: italic 500 clamp(2.5rem, 5.2vw, 5rem)/0.95 'Bodoni Moda', serif; letter-spacing: -0.025em; font-variation-settings: 'opsz' 26; text-wrap: balance; }
.hcd p { margin: 0; }
.hcd > p { max-width: 40ch; }
.hcd-set { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(20px, 3.6vw, 64px); width: min(100%, 1240px, 168svh); text-align: left; }
.hcd-set > * { justify-self: center; }
@media (max-width: 760px) { .hcd-set { grid-template-columns: minmax(0, 340px); justify-content: center; gap: 48px; } }
`;export{e as default};