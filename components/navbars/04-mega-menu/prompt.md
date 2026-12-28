# Mega Menu navbar

Build the header of Atelier Nord, a furniture maker, as quiet luxury retail navigation. A slim olive utility band sits over the main row: a Gloock wordmark, six departments, Search and Bag. Each department except Journal opens a full-width mega panel with three link columns and a featured piece drawn as a simple elevation, like a page from the maker's catalogue. On phones and tablets the departments live in a side drawer with drill-down. Warm white, olive ink, oak details, generous space.

## Composition

- Container 1320px max; gutters 16px, 24px from 640px, 40px from 1024px.
- Utility band, 44px, olive with light 13px text: from 1024px a note left ("Made to order in Trondheim, delivered across Europe") and Find a showroom, Trade programme, Account right; below that, the three links centred.
- Main row from 1024px: grid `auto minmax(0, 1fr) auto`, 72px, 1px hairline under. Wordmark, departments centred, Search and Bag (icons only until 1180px). If the departments do not fit, the script sets `data-two-rows` and they take a row of their own under the wordmark.
- While you scroll, the olive band slides away and the white row stays at the top (`position: sticky` with a negative `top` the height of the band).
- Mega panel: absolute under the row, full width, never taller than the window (it scrolls inside). Grid `repeat(3, minmax(0, 1fr)) minmax(0, 1.35fr)`, 40px gaps. Row one across three columns: the department title (Gloock, 32px) and "Shop all". Row two: three link columns with small heads. Column four spans both rows: the featured tile.
- Below 1024px: Menu left, wordmark centred, actions right. The drawer, `min(400px, 100%)` wide, slides from the left with a head row (wordmark, Close) and the departments in Gloock at 22px with chevrons.

## Art direction

- `--mm-paper` oklch(98.1% 0.005 95), `--mm-panel` oklch(96.2% 0.009 95), `--mm-ink` oklch(31% 0.05 122) (olive, also the band), `--mm-ink-soft` oklch(44% 0.035 118), `--mm-oak` oklch(50% 0.075 62), `--mm-oak-pale` oklch(88% 0.035 75), `--mm-olive-pale` oklch(91% 0.03 115), `--mm-rule` oklch(87.5% 0.014 100), `--mm-on-ink` oklch(96.5% 0.008 95), `--mm-scrim` oklch(28% 0.04 120 / 0.32). No terracotta.
- Gloock 400 for wordmark, panel titles, featured names and the mobile list. Mulish 400 to 700 for everything else; triggers 15px medium; column heads 14px semibold, sentence case.
- Featured tiles alternate olive-pale, oak-pale and one dark olive (Lighting). Each holds an inline SVG of rounded rects and round-capped strokes in `currentColor`: lounge chair, dining chair, bed, pendant, bench, over a faint ground line.
- The current department is bold with a 3px oak underline; the current link is bold with an oak underline.

## Interaction

- Departments are `<details name="mm-dept">` with a `<summary>`: native, exclusive disclosures that work without scripting.
- Desktop: hover opens after 160ms; moving to another department swaps instantly without animation; leaving closes after 260ms unless opened by click or keyboard. Clicking a hover-opened trigger pins it. Panels fade and drop 8px over 240ms over a page scrim; outside click or scrim click closes.
- Keyboard: Enter or Space toggles; Arrow Down opens and focuses the first link; Arrow Left and Right move between departments and carry an open panel, also from inside a panel; Esc closes and returns focus; tabbing out closes.
- Mobile: Menu slides the drawer in (320ms), locks scroll and focuses Close. A department slides its panel in from the right with an "All departments" back button. Esc steps back a level, then closes.

## Accessibility and fallbacks

- Skip link to `#main` first; `<nav aria-label="Main">`; `aria-current="page"` on the current link.
- The drawer traps focus; items behind a drill-down panel are `inert`; focus returns to whatever opened each layer.
- Focus: 2px olive outline, light on the band. Targets 44px or taller.
- Reduced motion: nothing slides or fades.
- No JavaScript: desktop departments still open natively; under 1024px they render as a list under the header, expanding in place.
- Text passes 4.5:1 on paper, panel and every tile.

## Content

Brand, note, departments, categories, product names and materials are placeholders. The Bag count starts at 0. To make it yours, type over the names; each department is one `<li>` with its panel inside, so copy or delete a whole one. A department without a panel is a plain link, like Journal.

## Dependencies

Google Fonts: Gloock (400) and Mulish (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: render departments from data (title, columns, featured). Keep the open department, how it opened and the timers in refs; register document listeners in one effect with cleanup. Keep `<details>` so the menu works before hydration.
- Vue: the same with a reactive open department and `v-for`.
- Plain HTML: paste as is.
- Map `--mm-*` onto your tokens and keep selectors under `.mm` (the link reset is `.mm :where(a)`). Swap the SVG figures for photography if you have it.

## Acceptance checks

- [ ] Hover opens a panel after a short delay; moving between departments swaps instantly.
- [ ] Scrolled down, the departments, Search and Bag are still in reach.
- [ ] Click pins a panel; outside click, scrim click and Esc close it.
- [ ] Arrow Left and Right move between departments with the panel following.
- [ ] Below 1024px the drawer traps focus, locks scroll and drills in and back.
- [ ] Esc steps back from a drill-down, then closes the drawer, returning focus.
- [ ] With reduced motion nothing slides.
- [ ] With scripting off every link is reachable at every width.
- [ ] No horizontal scroll from 320px to 1920px.
