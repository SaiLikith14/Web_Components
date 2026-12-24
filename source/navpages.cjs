// The sample page behind each navbar. node build-navpages.cjs puts them in place.
const rows = (list, f) => list.map(f).join('\n');
module.exports = {
  '01-masthead': {
    pad: '32px 16px 96px', max: '1240px', wide: '48px 24px 128px', credit: ['t16-north', '06-trains:2', 'n01-news'],
    css: `
.demo-front { display: grid; gap: 40px 32px; }
.demo-story h1, .demo-story h2 { font-family: var(--ms-font-display); font-weight: 400; letter-spacing: -0.02em; }
.demo-story h1 { margin-top: 20px; font-size: clamp(2.25rem, 1.4rem + 2.8vw, 3.75rem); line-height: 1.04; }
.demo-story h2 { font-size: 1.5rem; line-height: 1.2; }
.demo-story img + h2 { margin-top: 16px; }
.demo-story p { margin-top: 12px; color: var(--ms-ink-soft); font-size: 1.0625rem; line-height: 1.5; }
.demo-lead img { aspect-ratio: 3 / 2; }
.demo-side, .demo-more { display: grid; gap: 32px; align-content: start; }
.demo-side img { aspect-ratio: 3 / 2; }
.demo-more { margin-top: 48px; padding-top: 24px; border-top: 1px solid var(--ms-rule); }
.demo-read { display: grid; gap: 24px; margin-top: 64px; }
.demo-read img { aspect-ratio: 16 / 9; }
@media (min-width: 768px) {
  .demo-front { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
  .demo-more { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .demo-read { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); align-items: end; }
}`,
    html: `
  <div class="demo-front">
    <article class="demo-story demo-lead">
      {{img:t16-north:0:1600}}
      <h1>The village that turned its street lamps off</h1>
      <p>One dark winter brought back the northern lights, and then a queue for the only café.</p>
    </article>
    <div class="demo-side">
      <article class="demo-story">
        {{img:06-trains:2:900}}
        <h2>The slow train over the pass gets another year</h2>
        <p>Passengers wrote four hundred letters. The minister read them on board.</p>
      </article>
      <article class="demo-story">
        {{img:n01-news:0:900}}
        <h2>Three understudies and one opening night</h2>
      </article>
    </div>
  </div>
  <div class="demo-more">
    <article class="demo-story"><h2>Why the harbour is painting its cranes again</h2><p>The colour was chosen by the people who climb them.</p></article>
    <article class="demo-story"><h2>A school that starts at ten</h2><p>Teachers arrive at eight. The quiet is the point.</p></article>
    <article class="demo-story"><h2>The ferry captain who draws every island</h2><p>Forty years of notebooks go on show this week.</p></article>
  </div>
  <article class="demo-story demo-read">
    <div><h2>The weekend read: a city seen from the water</h2><p>Six commuters who row to work explain why they will not go back.</p></div>
    {{img:12-places:12:1400}}
  </article>`,
    note: 'Sample stories.',
  },

  '02-command-palette': {
    pad: '32px 16px 64px', max: '1200px', wide: '40px 24px 80px',
    css: `
.demo-page h1 { color: var(--cp-text); font-size: 1.75rem; font-weight: 600; letter-spacing: -0.02em; }
.demo-page h2 { color: var(--cp-text); font-size: 1.0625rem; font-weight: 600; }
.demo-grid { display: grid; gap: 16px; margin-top: 24px; }
.demo-panel { min-width: 0; padding: 24px; border-radius: 12px; background: var(--cp-page-block); color: var(--cp-page-ink); }
.demo-big { margin-top: 8px; color: var(--cp-text); font-size: 2.5rem; font-weight: 600; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.demo-chart { display: block; width: 100%; height: 240px; margin-top: 24px; overflow: visible; }
.demo-chart path { fill: none; stroke: var(--cp-mint); stroke-width: 3; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.demo-chart line { stroke: var(--cp-rule); vector-effect: non-scaling-stroke; }
.demo-days { display: flex; justify-content: space-between; margin-top: 12px; font-size: 0.9375rem; }
.demo-from { display: grid; gap: 20px; margin-top: 24px; }
.demo-from li { display: grid; grid-template-columns: 1fr auto; gap: 8px; color: var(--cp-text); font-variant-numeric: tabular-nums; }
.demo-from i { grid-column: 1 / -1; height: 8px; border-radius: 4px; background: linear-gradient(to right, var(--cp-mint) var(--n), var(--cp-rule) var(--n)); }
.demo-table { width: 100%; margin-top: 12px; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.demo-table :is(th, td) { padding: 12px 0; border-top: 1px solid var(--cp-rule); font-weight: 400; text-align: left; }
.demo-table tr:first-child :is(th, td) { border-top: 0; }
.demo-table th { color: var(--cp-text); }
.demo-table td { text-align: right; }
@media (min-width: 900px) {
  .demo-grid { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
  .demo-panel:last-child { grid-column: 1 / -1; }
}`,
    html: `
  <h1>Overview</h1>
  <div class="demo-grid">
    <section class="demo-panel">
      <h2>Visits this week</h2>
      <p class="demo-big">12,480</p>
      <svg class="demo-chart" viewBox="0 0 600 200" preserveAspectRatio="none" role="img" aria-label="Sample line chart: visits rise from Monday to a peak on Thursday, then ease off"><line x1="0" y1="199" x2="600" y2="199"/><line x1="0" y1="100" x2="600" y2="100"/><path d="M0 150 100 128 200 92 300 28 400 58 500 118 600 104"/></svg>
      <p class="demo-days" aria-hidden="true"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></p>
    </section>
    <section class="demo-panel">
      <h2>Where they came from</h2>
      <ul class="demo-from">
        <li>Search<span>46%</span><i style="--n: 46%"></i></li>
        <li>Newsletter<span>27%</span><i style="--n: 27%"></i></li>
        <li>Direct<span>18%</span><i style="--n: 18%"></i></li>
        <li>Social<span>9%</span><i style="--n: 9%"></i></li>
      </ul>
    </section>
    <section class="demo-panel">
      <h2>Most read pages</h2>
      <table class="demo-table">
        <tr><th scope="row">/pricing</th><td>3,204</td></tr>
        <tr><th scope="row">/changelog</th><td>2,118</td></tr>
        <tr><th scope="row">/docs/start</th><td>1,960</td></tr>
        <tr><th scope="row">/about</th><td>742</td></tr>
      </table>
    </section>
  </div>`,
    note: 'Sample data.',
  },

  '03-island': {
    pad: '48px 12px 64px', max: '1200px', wide: '72px 24px 96px', credit: ['n03-sound', '10-product:0'],
    css: `
.demo-page { text-align: center; }
.demo-page h1 { max-width: 14ch; margin-inline: auto; color: var(--il-pill); font-size: clamp(2.75rem, 1.4rem + 5.4vw, 5.75rem); font-weight: 700; line-height: 0.98; letter-spacing: -0.045em; }
.demo-page h1 + p { margin: 20px auto 0; font-size: 1.25rem; line-height: 1.4; }
.demo-buy { display: inline-grid; place-items: center; min-height: 48px; margin-top: 24px; padding: 0 28px; border-radius: 24px; background: var(--il-pill); color: var(--il-text); font-weight: 600; text-decoration: none; }
.demo-buy:hover { background: var(--il-raise); }
.demo-wide { margin-top: 48px; aspect-ratio: 4 / 5; border-radius: 32px; }
.demo-two { display: grid; gap: 16px; margin-top: 16px; text-align: left; }
.demo-two figure { position: relative; }
.demo-two img { aspect-ratio: 4 / 3; border-radius: 32px; }
.demo-two figcaption { padding: 16px 8px 0; font-size: 1.125rem; }
.demo-two b { color: var(--il-pill); font-weight: 600; }
@media (min-width: 768px) {
  .demo-wide { aspect-ratio: 2 / 1; }
  .demo-two { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-top: 24px; }
}`,
    html: `
  <h1>Small speaker. Whole room.</h1>
  <p>It listens to the walls, then tunes itself to them.</p>
  <a class="demo-buy" href="#">See how it works</a>
  {{img:n03-sound:0:1800:class="demo-wide"}}
  <div class="demo-two">
    <figure>{{img:10-product:0:1000}}<figcaption><b>Over-ear</b>, for the train home</figcaption></figure>
    <figure>{{img:n03-sound:1:1000}}<figcaption><b>Shelf</b>, for the kitchen</figcaption></figure>
  </div>`,
    note: 'Sample products.',
  },

  '04-mega-menu': {
    pad: '0 16px 96px', max: '1320px', wide: '0 24px 128px', credit: ['n04-rooms', 'h16-portfolio:1,5'],
    css: `
.demo-room { display: grid; gap: 24px; }
.demo-room img { aspect-ratio: 4 / 3; }
.demo-room h1 { font-family: var(--mm-font-display); font-size: clamp(2.5rem, 1.2rem + 4.4vw, 4.75rem); font-weight: 400; line-height: 1; letter-spacing: -0.02em; }
.demo-room p { margin-top: 20px; color: var(--mm-ink-soft); font-size: 1.125rem; line-height: 1.5; }
.demo-goods { display: grid; gap: 40px 24px; margin-top: 64px; }
.demo-goods img { aspect-ratio: 4 / 5; }
.demo-goods h2 { margin-top: 16px; font-size: 1.125rem; font-weight: 600; }
.demo-goods p { margin-top: 4px; color: var(--mm-ink-soft); }
@media (min-width: 768px) {
  .demo-room { grid-template-columns: minmax(0, 8fr) minmax(0, 4fr); gap: 40px; align-items: end; }
  .demo-room img { aspect-ratio: 3 / 2; }
  .demo-goods { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); margin-top: 96px; }
  .demo-goods img { aspect-ratio: auto; height: 520px; }
}`,
    html: `
  <div class="demo-room">
    {{img:n04-rooms:0:1800}}
    <div><h1>Furniture for rooms people use</h1><p>Oak, wool and linen, made to be sat on, leaned on and handed down.</p></div>
  </div>
  <ul class="demo-goods">
    <li>{{img:h16-portfolio:1:1200}}<h2>Havn armchair</h2><p>Oiled oak and wool, £640</p></li>
    <li>{{img:h16-portfolio:5:1000}}<h2>Lykt floor lamp</h2><p>Painted steel, £210</p></li>
  </ul>`,
    note: 'Sample products and prices.',
  },

  '05-brutal-blocks': {
    pad: '32px 16px 64px', max: '1600px', wide: '40px 32px 96px', credit: ['n05-zines'],
    css: `
.demo-page h1 { font-size: clamp(3.5rem, 0.8rem + 11.5vw, 12rem); font-weight: 900; line-height: 0.78; letter-spacing: -0.045em; }
.demo-issues { display: grid; gap: 32px 24px; margin-top: 40px; }
.demo-issues img { aspect-ratio: 4 / 5; border: 4px solid var(--bb-ink); }
.demo-issues h2 { margin-top: 12px; font-size: 1.875rem; font-weight: 800; line-height: 1; }
.demo-issues p { color: var(--bb-muted); font-size: 1.25rem; font-weight: 600; }
.demo-call { display: grid; gap: 16px; margin-top: 48px; padding: 24px; background: var(--bb-pink); }
.demo-call p { font-size: clamp(1.75rem, 1.2rem + 2vw, 3rem); font-weight: 800; line-height: 0.95; }
@media (min-width: 768px) {
  .demo-issues { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .demo-call { padding: 40px; }
}`,
    html: `
  <h1>Made on a photocopier.</h1>
  <ul class="demo-issues">
    <li>{{img:n05-zines:0:900}}<h2>Wet ink</h2><p>24 pages, £4</p></li>
    <li>{{img:n05-zines:1:900}}<h2>Paste-up</h2><p>32 pages, £5</p></li>
    <li>{{img:n05-zines:2:900}}<h2>Heavy roller</h2><p>16 pages, £3</p></li>
  </ul>
  <div class="demo-call"><p>Got something to print? Bring it on Thursday. We have the staples.</p></div>`,
    note: 'Sample zines and prices.',
  },

  '06-reading-progress': {
    pad: '40px 16px 160px', max: '1080px', wide: '64px 24px 200px', credit: ['n06-ice'],
    css: `
.demo-article { color: var(--rp-ink-soft); font-family: var(--rp-font-serif); }
.demo-article > :not(figure) { max-width: 680px; margin-inline: auto; }
.demo-article h1, .demo-article h2 { color: var(--rp-ink); }
.demo-article h1 { font-size: clamp(2.5rem, 1.6rem + 3.6vw, 4.25rem); font-weight: 700; line-height: 1.02; letter-spacing: -0.025em; }
.demo-article h2 { margin-top: 64px; font-size: 1.75rem; font-weight: 600; line-height: 1.15; }
.demo-article p { margin-top: 20px; font-size: 1.25rem; line-height: 1.6; }
.demo-article .demo-by { font-family: var(--rp-font-sans); font-size: 1rem; }
.demo-article figure { margin-top: 48px; }
.demo-article figure img { aspect-ratio: 3 / 2; }
.demo-article figcaption { margin-top: 12px; font-family: var(--rp-font-sans); font-size: 1rem; }`,
    html: `
  <article class="demo-article" data-rp-article>
    <h1>The glacier archivists</h1>
    <p>Inside the freezer rooms where a small team keeps cores of ancient ice.</p>
    <p class="demo-by">By Ines Marlow (sample article)</p>
    <figure>{{img:n06-ice:1:1600}}<figcaption>A guide waits under the ceiling before the season’s last drilling.</figcaption></figure>

    <h2>Core samples</h2>
    <p>Each cylinder is logged, wrapped and shelved at minus thirty-six degrees. Nobody talks much in the room. Breath freezes on the sleeves, and pens stop working after a minute, so the labels are written in pencil.</p>
    <p>The oldest piece on the shelf is no longer than a forearm. It fell as snow before anyone had thought to write down the weather.</p>

    <h2>The cold chain</h2>
    <p>A single warm hour in transit can erase a century of record. The drivers know this, and they plan their stops around plug sockets rather than coffee.</p>
    <figure>{{img:n06-ice:0:1600}}<figcaption>The mouth of the cave in the first light of March.</figcaption></figure>

    <h2>What the bubbles say</h2>
    <p>Trapped air is the archive’s quietest witness, and its most exact. Crack a sliver under a microscope and it lets go of a breath of old sky, which a machine reads before it can mix with ours.</p>
    <p>The team keeps a small piece back from every core. It is for a question nobody has asked yet.</p>
  </article>`,
    note: '',
  },

  '07-side-spine': {
    pad: '112px 16px 64px', max: '1360px', wide: '72px 48px 96px', left: 'var(--sp-spine)', credit: ['n07-studio', 'h16-portfolio:2,3'],
    css: `
.demo-page h1 { max-width: 12ch; color: var(--sp-on-green); font-size: clamp(2.75rem, 1rem + 6.4vw, 7rem); font-weight: 700; line-height: 0.95; letter-spacing: -0.045em; }
.demo-work { display: grid; gap: 40px 24px; margin-top: 56px; }
.demo-work img { aspect-ratio: 4 / 3; border-radius: 4px; }
.demo-work h2 { margin-top: 16px; color: var(--sp-on-green); font-size: 1.25rem; font-weight: 600; }
.demo-work p { font-size: 1.0625rem; }
@media (min-width: 900px) {
  .demo-work { grid-template-columns: repeat(12, minmax(0, 1fr)); }
  .demo-work li:nth-child(1) { grid-column: span 7; }
  .demo-work li:nth-child(2) { grid-column: span 5; }
  .demo-work li:nth-child(3) { grid-column: span 5; }
  .demo-work li:nth-child(4) { grid-column: span 7; }
  .demo-work img { aspect-ratio: auto; height: 460px; }
}`,
    html: `
  <h1>Brands with a spine.</h1>
  <ul class="demo-work">
    <li>{{img:n07-studio:0:1400}}<h2>Paper Trail</h2><p>Identity and print</p></li>
    <li>{{img:h16-portfolio:3:1000}}<h2>Blå Ceramics</h2><p>Packaging</p></li>
    <li>{{img:h16-portfolio:4:1000}}<h2>Grid Fair</h2><p>Posters and signs</p></li>
    <li>{{img:h16-portfolio:2:1400}}<h2>Kurve House</h2><p>Website and signs</p></li>
  </ul>`,
    note: 'Sample projects.',
  },

  '08-bottom-dock': {
    pad: '24px 16px 128px', max: '960px', wide: '48px 32px 176px', credit: ['n08-run'],
    css: `
.demo-page section { display: grid; gap: 24px; padding-bottom: 48px; }
.demo-page section[hidden] { display: none; }
.demo-page section:focus-visible { outline: 2px solid var(--dk-page-ink); outline-offset: 8px; border-radius: 8px; }
.demo-page h2 { font-size: clamp(2rem, 1.5rem + 2vw, 3rem); font-weight: 600; line-height: 1.05; letter-spacing: -0.04em; }
.demo-page p { color: var(--dk-page-muted); font-size: 1.0625rem; line-height: 1.5; }
.demo-page h2 + p { margin-top: 8px; }
.demo-page img { aspect-ratio: 16 / 10; border-radius: 20px; }
.demo-log li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 16px; padding: 16px 0; border-top: 1px solid var(--dk-page-block); }
.demo-log b { font-weight: 600; }
.demo-log span { font-variant-numeric: tabular-nums; }
.demo-log p { grid-column: 1 / -1; font-size: 1rem; }`,
    html: `
  <section id="dk-today">
    <div><h2>An easy 5 km this evening</h2><p>Slow enough to talk. Home before dark.</p></div>
    {{img:n08-run:0:1400}}
    <ul class="demo-log"><li><b>Warm up</b><span>5 min</span></li><li><b>Easy run</b><span>30 min</span></li><li><b>Walk home</b><span>5 min</span></li></ul>
  </section>
  <section id="dk-runs">
    <div><h2>Your last runs</h2><p>Sample runs from the past week.</p></div>
    <ul class="demo-log"><li><b>River loop</b><span>5.2 km</span><p>Tuesday, 31 minutes</p></li><li><b>Hill repeats</b><span>4.0 km</span><p>Sunday, 28 minutes</p></li><li><b>Long and slow</b><span>9.1 km</span><p>Friday, 61 minutes</p></li></ul>
  </section>
  <section id="dk-plan">
    <div><h2>Week 3 of 10</h2><p>Three runs, two rests and one swim.</p></div>
    <ul class="demo-log"><li><b>Tuesday</b><span>Easy 5 km</span></li><li><b>Thursday</b><span>Swim</span></li><li><b>Friday</b><span>6 short sprints</span></li><li><b>Sunday</b><span>Long 8 km</span></li></ul>
  </section>
  <section id="dk-clubs">
    <div><h2>Two clubs meet near you</h2><p>Both run on Thursdays, and both wait for the slowest person.</p></div>
    {{img:n08-run:1:1400}}
    <ul class="demo-log"><li><b>Canal Crew</b><span>19:00</span></li><li><b>Park Plodders</b><span>18:30</span></li></ul>
  </section>
  <section id="dk-profile">
    <div><h2>Your goals</h2><p>Change these whenever you like.</p></div>
    <ul class="demo-log"><li><b>Race</b><span>10 km in spring</span></li><li><b>Runs each week</b><span>3</span></li><li><b>Shoes</b><span>212 km so far</span></li></ul>
  </section>`,
    note: 'Sample training data.',
  },

  '09-label-tape': {
    pad: '32px 16px 64px', max: '1280px', wide: '56px 32px 96px', credit: ['n09-records', '11-sleeves:2,3,4,5'],
    css: `
.demo-page h1 { font-size: clamp(2.5rem, 1.4rem + 4.4vw, 5rem); font-weight: 800; line-height: 0.98; letter-spacing: -0.035em; }
.demo-sleeves { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 16px; margin-top: 32px; }
.demo-sleeves img { aspect-ratio: 1; box-shadow: 0 8px 20px -8px var(--lt-shadow); }
.demo-sleeves h2 { margin-top: 16px; font-size: 1.125rem; font-weight: 700; line-height: 1.25; }
.demo-sleeves p { color: var(--lt-muted); font-size: 1rem; }
.demo-shop { display: grid; gap: 24px; margin-top: 64px; }
.demo-shop img { aspect-ratio: 3 / 2; }
.demo-shop h2 { font-size: clamp(1.75rem, 1.3rem + 2vw, 2.75rem); font-weight: 800; line-height: 1.05; letter-spacing: -0.025em; }
.demo-shop p { margin-top: 12px; color: var(--lt-muted); font-size: 1.125rem; line-height: 1.5; }
@media (min-width: 768px) {
  .demo-sleeves { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; margin-top: 40px; }
  .demo-shop { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 40px; align-items: end; }
}`,
    html: `
  <h1>New in the racks</h1>
  <ul class="demo-sleeves">
    <li>{{img:11-sleeves:2:600}}<h2>Lone Tree</h2><p>The Dry Season, £14</p></li>
    <li>{{img:11-sleeves:3:600}}<h2>Static Garden</h2><p>Neon Hymns, £11</p></li>
    <li>{{img:11-sleeves:4:600}}<h2>Low Tide Tapes</h2><p>Marlo Finch, £16</p></li>
    <li>{{img:11-sleeves:5:600}}<h2>Gold Hour</h2><p>Sunday Division, £9</p></li>
  </ul>
  <div class="demo-shop">
    {{img:n09-records:0:1400}}
    <div><h2>Dig for an hour. We will put the kettle on.</h2><p>Every record is cleaned and played once before it goes out.</p></div>
  </div>`,
    note: 'Sample records and prices.',
  },

  '10-curtain-menu': {
    pad: '32px 16px 80px', max: '1440px', wide: '40px 32px 96px', credit: ['n10-agency'],
    css: `
.demo-page h1 { color: var(--cm-cobalt); font-size: clamp(2.75rem, 0.6rem + 9.2vw, 9.5rem); font-stretch: 85%; font-weight: 800; line-height: 0.88; letter-spacing: -0.045em; }
.demo-cases { display: grid; gap: 40px 24px; margin-top: 48px; }
.demo-cases img { aspect-ratio: 4 / 3; }
.demo-cases h2 { margin-top: 16px; color: var(--cm-ink); font-size: 1.5rem; font-weight: 700; letter-spacing: -0.02em; }
.demo-cases p { font-size: 1.0625rem; }
@media (min-width: 768px) {
  .demo-cases { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .demo-cases li:first-child { grid-column: 1 / -1; }
  .demo-cases li:first-child img { aspect-ratio: 21 / 9; }
}`,
    html: `
  <h1>Design for places at the edge of the map</h1>
  <ul class="demo-cases">
    <li>{{img:n10-agency:0:2000}}<h2>Golden Hall</h2><p>Identity and website</p></li>
    <li>{{img:n10-agency:1:1200}}<h2>Salt House</h2><p>Packaging</p></li>
    <li>{{img:n10-agency:2:1200}}<h2>High Country</h2><p>Signs and maps</p></li>
  </ul>`,
    note: 'Sample projects.',
  },

  '11-polyglot': {
    pad: '0 0 96px', max: 'none', wide: '0 0 128px', credit: ['n11-tea'],
    css: `
.demo-garden { height: clamp(320px, 56vh, 620px); }
.demo-in { max-width: 1240px; margin-inline: auto; padding: 48px 16px 0; }
.demo-in h1 { max-width: 16ch; font-size: clamp(2.5rem, 1.4rem + 4.4vw, 5rem); font-weight: 700; line-height: 1; letter-spacing: -0.035em; }
.demo-in h1 + p { max-width: 36em; margin-top: 20px; color: var(--pg-ink-soft); font-size: 1.1875rem; line-height: 1.5; }
.demo-teas { display: grid; gap: 40px 24px; margin-top: 56px; }
.demo-teas img { aspect-ratio: 3 / 2; }
.demo-teas h2 { margin-top: 16px; font-size: 1.25rem; font-weight: 700; }
.demo-teas p { margin-top: 4px; color: var(--pg-ink-soft); }
@media (min-width: 768px) {
  .demo-in { padding: 64px 24px 0; }
  .demo-teas { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}`,
    html: `
  {{img:n11-tea:0:2000:class="demo-garden"}}
  <div class="demo-in">
    <h1>Tea from gardens we have walked</h1>
    <p>Small lots, bought from the growers and packed the week they land.</p>
    <ul class="demo-teas">
      <li>{{img:n11-tea:1:1200}}<h2>Morning Terrace</h2><p>Black tea, bright and malty, €9 for 100 g</p></li>
      <li>{{img:n11-tea:2:1200}}<h2>First Rain</h2><p>Green tea, soft and grassy, €12 for 100 g</p></li>
    </ul>`,
    after: '\n  </div>',
    note: 'Sample teas and prices. This page stays in English; the header changes language.',
  },

  '12-docs-header': {
    pad: '32px 16px 64px', max: '1400px', wide: '48px 16px 96px',
    css: `
.demo-doc { max-width: 760px; }
.demo-doc h1, .demo-doc h2 { color: var(--dh-text); font-weight: 700; letter-spacing: -0.02em; }
.demo-doc h1 { font-size: clamp(2.25rem, 1.8rem + 1.8vw, 3.25rem); line-height: 1.05; }
.demo-doc h2 { margin-top: 48px; font-size: 1.5rem; }
.demo-doc p { margin-top: 12px; font-size: 1.125rem; line-height: 1.6; }
.demo-try { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: center; min-height: 200px; margin-top: 24px; padding: 24px; border: 1px solid var(--dh-rule); border-radius: 12px 12px 0 0; }
.demo-btn { min-height: 44px; padding: 0 20px; border: 1px solid var(--dh-accent); border-radius: 8px; background: var(--dh-accent); color: var(--dh-page); font: 700 1rem/1 var(--dh-font); cursor: pointer; }
.demo-btn.is-line { background: transparent; color: var(--dh-accent); }
.demo-btn.is-quiet { border-color: transparent; background: var(--dh-accent-soft); color: var(--dh-text); }
.demo-code { margin: 0; padding: 20px 24px; overflow-x: auto; border: 1px solid var(--dh-rule); border-top: 0; border-radius: 0 0 12px 12px; background: var(--dh-surface); color: var(--dh-text); font: 400 0.9375rem/1.7 ui-monospace, Consolas, monospace; }
.demo-props { width: 100%; margin-top: 16px; border-collapse: collapse; font-size: 1rem; line-height: 1.5; }
.demo-props :is(th, td) { padding: 12px 16px 12px 0; border-top: 1px solid var(--dh-rule); font-weight: 400; text-align: left; vertical-align: top; }
.demo-props th { color: var(--dh-text); font-weight: 700; white-space: nowrap; }
.demo-toc { display: none; }
@media (min-width: 1100px) {
  .demo-page { display: grid; grid-template-columns: minmax(0, 760px) 240px; gap: 0 96px; justify-content: center; }
  .demo-toc { display: grid; align-content: start; gap: 12px; position: sticky; top: 128px; align-self: start; font-size: 1rem; }
  .demo-toc b { color: var(--dh-text); }
}`,
    html: `
  <article class="demo-doc">
    <h1>Button</h1>
    <p>Starts an action. If it takes someone to another page, use a link.</p>
    <div class="demo-try">
      <button class="demo-btn" type="button">Save changes</button>
      <button class="demo-btn is-line" type="button">Preview</button>
      <button class="demo-btn is-quiet" type="button">Cancel</button>
    </div>
    <pre class="demo-code" tabindex="0" aria-label="Code example"><code>&lt;Button&gt;Save changes&lt;/Button&gt;
&lt;Button variant="outline"&gt;Preview&lt;/Button&gt;
&lt;Button variant="quiet"&gt;Cancel&lt;/Button&gt;</code></pre>
    <h2 id="props">Props</h2>
    <table class="demo-props">
      <tr><th scope="row">variant</th><td>How strong the button looks: solid, outline or quiet.</td></tr>
      <tr><th scope="row">size</th><td>Small, medium or large. Medium is the default.</td></tr>
      <tr><th scope="row">loading</th><td>Shows a spinner and keeps the width the same.</td></tr>
    </table>
    <h2 id="labels">Writing labels</h2>
    <p>Start with a verb and say what happens next. “Save changes” beats “OK”.</p>
  </article>
  <nav class="demo-toc" aria-label="On this page"><b>On this page</b><a href="#props">Props</a><a href="#labels">Writing labels</a></nav>`,
    note: '',
  },

  '13-folder-tabs': {
    raw: true, // the ledger sheet: every line of text sits on a printed rule, 32px apart
    css: `
.demo-page {
  flex: 1;
  max-width: 1200px;
  margin-inline: auto;
  padding: 32px 16px 64px 44px;
  background-color: var(--ft-manila);
  background-image:
    linear-gradient(to right, transparent 23px, var(--ft-red) 23px 24px, transparent 24px 27px, var(--ft-red) 27px 28px, transparent 28px),
    repeating-linear-gradient(to bottom, transparent 0 31px, var(--ft-line) 31px 32px);
  color: var(--ft-text);
  line-height: 32px;
}
.demo-page section { padding-bottom: 32px; }
.demo-page section:focus-visible { outline: 3px solid var(--ft-ink); outline-offset: 8px; border-radius: 4px; }
.demo-page h2 { padding-block: 16px; font-size: clamp(1.75rem, 1.4rem + 1.6vw, 2.5rem); font-weight: 600; line-height: 32px; letter-spacing: -0.03em; color: var(--ft-ink); }
.demo-page p { color: var(--ft-muted); }
.demo-ledger { width: 100%; margin-top: 32px; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.demo-ledger :is(th, td) { height: 32px; padding: 0 12px 0 0; font-weight: 400; line-height: 32px; text-align: left; }
.demo-ledger td:last-child, .demo-ledger th:last-child { padding: 0; text-align: right; }
.demo-ledger thead th { color: var(--ft-muted); }
.demo-ledger tbody th { font-weight: 500; }
.demo-ledger tfoot :is(th, td) { color: var(--ft-ink); font-weight: 600; }
.demo-late { color: var(--ft-text); font-weight: 600; }
@media (min-width: 768px) {
  .demo-page { padding: 32px 48px 96px 80px; background-image:
    linear-gradient(to right, transparent 47px, var(--ft-red) 47px 48px, transparent 48px 51px, var(--ft-red) 51px 52px, transparent 52px),
    repeating-linear-gradient(to bottom, transparent 0 31px, var(--ft-line) 31px 32px); }
  .demo-ledger { font-size: 1.0625rem; }
}
@media (max-width: 479px) { .demo-ledger .demo-wide { display: none; } }`,
    html: `
${rows([
  ['overview', 'December at a glance', 'Everything is matched up to Friday.', ['', '', ''], [['Money in', 'From 9 invoices', '£14,260'], ['Money out', 'Rent, stock and pay', '£9,815'], ['Set aside for tax', '20 percent', '£889']], ['Left over', '', '£3,556']],
  ['invoices', 'Four invoices are out', 'One is late. A reminder goes on Monday.', ['Customer', 'Due', 'Amount'], [['Harbour Café', '2 Jan', '£420'], ['Pine and Co', '5 Jan', '£1,180'], ['Mill Lane School', '9 Jan', '£640'], ['Otter Books', '<span class="demo-late">Late</span>', '£265']], ['Still to come', '', '£2,505']],
  ['expenses', 'Three receipts to match', 'Take a photo, or forward the email.', ['Shop', 'Paid', 'Amount'], [['Timber yard', '18 Dec', '£212'], ['Train to Leeds', '16 Dec', '£48'], ['Print shop', '11 Dec', '£96']], ['To match', '', '£356']],
  ['payroll', 'Pay day is Friday', 'Three people, ready to send.', ['Name', 'Hours', 'Pay'], [['Asha', '152', '£2,280'], ['Milo', '96', '£1,344'], ['Bryn', '120', '£1,740']], ['Total', '368', '£5,364']],
  ['reports', 'The year so far', 'Ready to send to your accountant.', ['Quarter', 'In', 'Profit'], [['Spring', '£31,400', '£7,120'], ['Summer', '£36,900', '£9,480'], ['Autumn', '£34,250', '£8,060']], ['Total', '£102,550', '£24,660']],
], ([id, h, p, head, body, foot]) => `  <section id="ft-${id}">
    <h2>${h}</h2>
    <p>${p}</p>
    <table class="demo-ledger">
${head[0] ? `      <thead><tr>${head.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead>\n` : ''}      <tbody>${body.map((r) => `<tr><th scope="row">${r[0]}</th><td${head[0] ? '' : ' class="demo-wide"'}>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody>
      <tfoot><tr><th scope="row">${foot[0]}</th><td${head[0] ? '' : ' class="demo-wide"'}>${foot[1]}</td><td>${foot[2]}</td></tr></tfoot>
    </table>
  </section>`)}`,
    note: 'Sample accounts.',
  },

  '14-radial-launcher': {
    pad: '32px 16px 160px', max: '1200px', wide: '56px 32px 176px', credit: ['n14-kids'],
    css: `
.demo-make { display: grid; gap: 24px; align-items: center; }
.demo-make h1 { font-size: clamp(3rem, 1.6rem + 5.4vw, 5.75rem); font-weight: 800; line-height: 0.9; letter-spacing: -0.035em; }
.demo-make p { margin-top: 20px; color: var(--rl-muted); font-size: 1.375rem; line-height: 1.35; }
.demo-make img { aspect-ratio: 4 / 3; border-radius: 32px; }
.demo-next { display: grid; gap: 24px; margin-top: 48px; }
.demo-next img { aspect-ratio: 16 / 10; border-radius: 24px; }
.demo-next h2 { margin-top: 12px; font-size: 1.75rem; font-weight: 700; line-height: 1.1; }
.demo-next p { color: var(--rl-muted); font-size: 1.1875rem; }
@media (min-width: 768px) {
  .demo-make { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 48px; }
  .demo-next { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px; margin-top: 64px; }
}`,
    html: `
  <div class="demo-make">
    <div><h1>Build a kite that flies</h1><p>Two sticks, one bin bag and a windy Saturday.</p></div>
    {{img:n14-kids:0:1400}}
  </div>
  <ul class="demo-next">
    <li>{{img:n14-kids:2:1000}}<h2>Catch a rainbow</h2><p>Ten minutes, ages 5 and up</p></li>
    <li>{{img:n14-kids:1:1000}}<h2>Look closer</h2><p>Half an hour, ages 7 and up</p></li>
  </ul>`,
    note: 'Sample activities.',
  },

  '15-cart-drawer': {
    pad: '48px 16px 80px', max: '1200px', wide: '64px 32px 96px', credit: ['14-bread:4', 'n15-bakery'],
    css: `
.demo-page h1 { color: var(--cd-ink); font-family: var(--cd-font-display); font-size: clamp(2.5rem, 1.4rem + 4.4vw, 4.75rem); font-weight: 400; line-height: 1; letter-spacing: -0.02em; }
.demo-goods { display: grid; gap: 40px 24px; margin-top: 32px; }
.demo-goods li { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 0 16px; color: var(--cd-ink); }
.demo-goods img { grid-column: 1 / -1; aspect-ratio: 4 / 5; margin-bottom: 16px; border-radius: 8px; }
.demo-goods h2 { font-family: var(--cd-font-display); font-size: 1.375rem; font-weight: 400; line-height: 1.2; }
.demo-goods li p { grid-column: 1; color: var(--cd-muted); font-size: 1.0625rem; }
.demo-goods .cd-add { grid-row: 2 / span 2; }
@media (min-width: 768px) {
  .demo-goods { grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 40px; }
}`,
    html: `
  <h1>Out of the oven at seven</h1>
  <ul class="demo-goods">
    <li data-cd-id="sourdough" data-cd-name="Country sourdough" data-cd-price="5.20">{{img:14-bread:4:800}}<h2>Country sourdough</h2><p>£5.20</p><button class="cd-add" type="button">Add<span class="cd-sr"> Country sourdough</span></button></li>
    <li data-cd-id="bun" data-cd-name="Raisin swirl" data-cd-price="3.40">{{img:n15-bakery:0:800}}<h2>Raisin swirl</h2><p>£3.40</p><button class="cd-add" type="button">Add<span class="cd-sr"> Raisin swirl</span></button></li>
    <li data-cd-id="cake" data-cd-name="Burnt cheesecake" data-cd-price="4.10">{{img:n15-bakery:1:800}}<h2>Burnt cheesecake</h2><p>£4.10</p><button class="cd-add" type="button">Add<span class="cd-sr"> Burnt cheesecake</span></button></li>
  </ul>`,
    note: 'Sample products and prices.',
  },

  '16-scribble-underline': {
    pad: '32px 20px 80px', max: '1280px', wide: '48px 32px 96px', xl: '48px 48px 96px', credit: ['n16-paint'],
    css: `
.demo-page h1 { max-width: 13ch; color: var(--su-ink); font-size: clamp(2.75rem, 1.2rem + 5.6vw, 6rem); font-weight: 600; line-height: 0.96; letter-spacing: -0.05em; }
.demo-pics { display: grid; gap: 40px 24px; margin-top: 48px; }
.demo-pics img { aspect-ratio: 4 / 5; border-radius: 4px; }
.demo-pics h2 { margin-top: 12px; color: var(--su-ink); font-size: 1.125rem; font-weight: 600; }
.demo-pics p { font-size: 1rem; }
@media (min-width: 768px) {
  .demo-pics { grid-template-columns: minmax(0, 5fr) minmax(0, 4fr) minmax(0, 3fr); align-items: end; }
}`,
    html: `
  <h1>Pictures for books, boxes and walls</h1>
  <ul class="demo-pics">
    <li>{{img:n16-paint:1:1000}}<h2>Garden Year</h2><p>Picture book</p></li>
    <li>{{img:n16-paint:0:900}}<h2>Field kit</h2><p>Drawn on the bus</p></li>
    <li>{{img:n16-paint:2:800}}<h2>Blue Hour</h2><p>Tea box</p></li>
  </ul>`,
    note: 'Sample projects.',
  },

  '17-app-chrome': {
    pad: '24px 16px 64px', max: '1440px', wide: '32px 16px 80px',
    css: `
.demo-page h1 { color: var(--ac-text); font-size: 1.75rem; font-weight: 700; letter-spacing: -0.02em; }
.demo-board { display: grid; grid-auto-columns: minmax(260px, 1fr); grid-auto-flow: column; gap: 16px; margin-top: 24px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x proximity; }
.demo-board > section { padding: 16px; border-radius: 12px; background: var(--ac-block); scroll-snap-align: start; }
.demo-stage { display: flex; justify-content: space-between; color: var(--ac-muted); font-size: 1rem; }
.demo-board h2 { color: var(--ac-text); font-size: 1rem; font-weight: 600; }
.demo-board ul { display: grid; gap: 8px; margin-top: 16px; }
.demo-board li { padding: 16px; border-radius: 8px; background: var(--ac-bar); line-height: 1.4; }
.demo-board b { display: block; color: var(--ac-text); font-weight: 600; }
.demo-board li p { display: flex; justify-content: space-between; gap: 8px; margin-top: 8px; font-size: 0.9375rem; font-variant-numeric: tabular-nums; }`,
    html: `
  <h1>Deals</h1>
  <div class="demo-board" tabindex="0" role="region" aria-label="Sample deals by stage">
${rows([
  ['New', [['Harbour Café', '£2,400', 'Today'], ['Otter Books', '£900', 'Yesterday'], ['Fern Dental', '£5,100', 'Monday']]],
  ['Talking', [['Pine and Co', '£12,000', 'Call on Tuesday'], ['Mill Lane School', '£3,600', 'Waiting']]],
  ['Quote sent', [['Tide Hotels', '£18,500', '4 days ago'], ['Juno Bikes', '£7,250', 'Yesterday'], ['Alder Press', '£1,980', 'Today']]],
  ['Won', [['Northside Gym', '£6,400', 'Signed'], ['Pocket Theatre', '£2,150', 'Signed']]],
], ([stage, deals]) => `    <section><div class="demo-stage"><h2>${stage}</h2><p>${deals.length}</p></div><ul>${deals.map((d) => `<li><b>${d[0]}</b><p><span>${d[1]}</span><span>${d[2]}</span></p></li>`).join('')}</ul></section>`)}
  </div>`,
    note: 'Sample deals.',
  },

  '18-shrink-on-scroll': {
    pad: '0 0 96px', max: 'none', wide: '0 0 128px', credit: ['t09-hotel', '12-places:1', '18-summer:4'],
    css: `
.demo-hero { position: relative; display: grid; align-items: end; min-height: 100svh; padding: 0 16px 48px; background: var(--sh-sea-deep); color: var(--sh-ivory); }
.demo-hero img { position: absolute; inset: 0; height: 100%; }
.demo-hero::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to bottom, oklch(from var(--sh-sea-deep) l c h / 0.72), oklch(from var(--sh-sea-deep) l c h / 0.1) 32%, oklch(from var(--sh-sea-deep) l c h / 0.1) 48%, oklch(from var(--sh-sea-deep) l c h / 0.82)); }
.demo-hero h1 { position: relative; z-index: 1; width: 100%; max-width: 1280px; margin-inline: auto; color: var(--sh-ivory); font-family: var(--sh-font-display); font-size: clamp(3rem, 1.4rem + 6.8vw, 7.5rem); font-weight: 400; line-height: 0.95; letter-spacing: -0.035em; }
.demo-hero h1 span { display: block; max-width: 11ch; }
.demo-stay { display: grid; gap: 48px 24px; max-width: 1280px; margin-inline: auto; padding: 72px 16px 0; }
.demo-stay h2 { color: var(--sh-ink); font-family: var(--sh-font-display); font-size: clamp(2rem, 1.4rem + 2.6vw, 3.5rem); font-weight: 400; line-height: 1.05; letter-spacing: -0.02em; }
.demo-stay p { margin-top: 20px; font-size: 1.1875rem; line-height: 1.6; }
.demo-stay img { aspect-ratio: 4 / 5; }
.demo-page > .demo-credit { max-width: 1280px; margin-inline: auto; padding-inline: 16px; }
@media (min-width: 768px) {
  .demo-hero { padding: 0 32px 64px; }
  .demo-page > .demo-credit { padding-inline: 32px; }
  .demo-stay { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 96px 64px; align-items: center; padding: 128px 32px 0; }
  .demo-stay img { aspect-ratio: auto; height: 78vh; }
  .demo-stay > :nth-child(3) { order: 1; }
}`,
    html: `
  <div class="demo-hero">{{img:t09-hotel:0:2200}}<h1><span>A white house above the sea</span></h1></div>
  <div class="demo-stay">
    <div><h2>Eleven rooms, no two alike</h2><p>Thick walls, cool floors and a window that frames the water. Breakfast comes when you wake up.</p></div>
    {{img:18-summer:4:1400}}
    <div><h2>Down ninety steps, a cove</h2><p>Take a towel and a peach. The boat leaves for the island at ten, and nobody minds if you miss it.</p></div>
    {{img:12-places:1:1400}}
  </div>`,
    note: 'A fictional hotel.',
  },

  '19-pixel-menu': {
    pad: '32px 16px 64px', max: '1200px', wide: '56px 32px 96px', credit: ['n19-arcade'],
    css: `
.demo-page h1 { font-family: var(--px-font-pixel); font-size: clamp(1.625rem, 0.9rem + 3.2vw, 3.5rem); font-weight: 400; line-height: 1.3; }
.demo-page h1 + p { margin-top: 20px; color: var(--px-muted); font-size: 1.75rem; line-height: 1.15; }
.demo-cab { margin-top: 32px; border: 4px solid var(--px-white); box-shadow: 8px 8px 0 var(--px-magenta); }
.demo-cab img { aspect-ratio: 4 / 3; }
.demo-games { display: grid; gap: 32px 24px; margin-top: 56px; }
.demo-games h2 { color: var(--px-cyan); font-family: var(--px-font-pixel); font-size: 1rem; font-weight: 400; line-height: 1.5; }
.demo-games p { margin-top: 8px; color: var(--px-muted); font-size: 1.5rem; line-height: 1.15; }
@media (min-width: 768px) {
  .demo-cab img { aspect-ratio: 21 / 9; }
  .demo-games { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}`,
    html: `
  <h1>Small games. Loud buttons.</h1>
  <p>Made by four people and one very old joystick.</p>
  <figure class="demo-cab">{{img:n19-arcade:0:1800}}</figure>
  <ul class="demo-games">
    <li><h2>Moth Run</h2><p>Dodge every lamp in the city.</p></li>
    <li><h2>Tiny Ferry</h2><p>Six goats, one boat, no plan.</p></li>
    <li><h2>Last Bus</h2><p>It leaves in ninety seconds.</p></li>
  </ul>`,
    note: 'Sample games.',
  },

  '20-ribbon-bookmarks': {
    pad: '72px 16px 96px', max: '1240px', wide: '104px 24px 128px', xl: '104px 40px 128px', credit: ['n20-books'],
    css: `
.demo-shop { display: grid; gap: 32px; }
.demo-shop h1 { font-family: var(--rb-font-display); font-size: clamp(2.75rem, 1.4rem + 5vw, 5.5rem); font-weight: 500; line-height: 0.96; letter-spacing: -0.04em; }
.demo-shop p { margin-top: 20px; color: var(--rb-ink-soft); font-size: 1.1875rem; line-height: 1.5; }
.demo-shop img { aspect-ratio: 4 / 3; }
.demo-picks { display: grid; gap: 40px 24px; margin-top: 72px; }
.demo-picks img { aspect-ratio: 3 / 2; }
.demo-picks h2 { margin-top: 16px; font-family: var(--rb-font-display); font-size: 1.5rem; font-weight: 500; line-height: 1.2; }
.demo-picks p { margin-top: 8px; color: var(--rb-ink-soft); font-size: 1.0625rem; line-height: 1.5; }
@media (min-width: 768px) {
  .demo-shop { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 48px; align-items: end; }
  .demo-picks { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}`,
    html: `
  <div class="demo-shop">
    <div><h1>Books we argued about</h1><p>Every title on the table was read by at least two of us. We rarely agreed.</p></div>
    {{img:n20-books:0:1400}}
  </div>
  <ul class="demo-picks">
    <li>{{img:n20-books:1:1100}}<h2>The long shelf</h2><p>Six novels over six hundred pages that earn every one.</p></li>
    <li>{{img:n20-books:2:1100}}<h2>One sitting</h2><p>Short books for a train, a bath or a bad night.</p></li>
  </ul>`,
    note: 'Sample selections.',
  },
};
