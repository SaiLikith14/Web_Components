# Two Studios footer

Build a footer for Okan & Reyes, a fictional design agency with studios in Mexico City and Rotterdam. One side is an abstract SVG map drawn only with strokes (a tilted street grid with a roundabout, a river bend with a bridge and harbour blocks); the other holds two large studio tabs with the selected studio's live local time, address and email. Switching tabs hops an ultramarine pin along a dashed route between the cities. Confident and editorial: one colour, big grotesk type.

## Composition

- Container capped at 1280px and centred, padding `48px clamp(20px, 5vw, 64px) 32px`, with a 2px ink rule along the top of the footer.
- Head: the "Okan & Reyes" wordmark (`clamp(48px, 10vw, 136px)`) and a one-line lede below it.
- 900px and up: columns `minmax(0, 7fr) minmax(0, 5fr)`, gap 56px. Left: the map in a tinted panel (viewBox 640 by 400). Right: two equal tabs on a 2px rule, then the panel: very large local time, weekday line, address, email.
- Base row: nav left, legal right, above a 1px rule.
- Under 900px: one column in source order: wordmark, lede, map, tabs, panel, nav, legal. Tabs stay side by side, at least 64px tall.

## Art direction

- `--two-paper` oklch(0.955 0.006 265), a light cool grey; `--two-panel` oklch(0.925 0.014 265) for the map ground; `--two-ink` oklch(0.38 0.2 266), ultramarine, for text, strokes and the pin; `--two-ink-soft` oklch(0.46 0.1 266) for secondary text; `--two-on-ink` for any text on ink.
- Familjen Grotesk only: 700 for the wordmark (tracking -0.035em), 600 for tabs (22 to 32px) and the email (20px), 500 for the time (56 to 88px, tabular figures), 400 at 16px for text, 14px for legal.
- Map strokes: 1px streets, 2px river banks, 3px avenue and bridge. Inactive city at 35% opacity. Route dashed `4 8` at half opacity.
- The selected tab gets a 6px ink bar scaling in from the left. Nav underlines are 1px backgrounds, 2px on hover.

## Interaction

- Tabs follow the WAI-ARIA tabs pattern with automatic activation: click, or arrow keys (Left, Right, Up, Down), Home and End, with roving `tabindex`.
- On change: the panel swaps (`hidden` on the other), the map's `data-at` updates, the active city brightens over 500ms, the pin translates over 900ms `cubic-bezier(0.65, 0, 0.35, 1)` while an inner group plays a 64px hop on the same curve. The tab bar scales in over 300ms.
- Clocks use `Intl.DateTimeFormat` with `America/Mexico_City` and `Europe/Amsterdam` (Rotterdam's zone), aligned to the next minute and then refreshed every minute. The weekday line reads "Tuesday, local time", so the day difference shows.
- Hover: tabs darken, underlines thicken. Active: tabs nudge 1px.

## Accessibility and fallbacks

- One `<footer>`, nav in `<nav aria-label="Footer">`, tabs in `role="tablist"` with `aria-controls` and panels labelled by their tab. Panels keep a visually hidden `h2`.
- Focus rings are 2px solid ultramarine, offset, instant. All targets are at least 44px tall.
- The map is `role="img"` with a short label; city names inside it are decorative.
- Reduced motion: the pin jumps, no hop, no fades.
- No JS: the tab row stays `hidden`, both studio panels show with their headings and static labels, the pin rests on Mexico City.
- Contrast: ultramarine on cool grey is well above 7:1; soft ink is above 5:1.

## Content

Studio names, addresses, emails (`.example` domains), lede and nav labels (Work, Services, Journal, Careers, Instagram, LinkedIn) are placeholders. The map is abstract on purpose; redraw the paths for other cities and update the two pin coordinates in CSS.

## Dependencies

Google Fonts: Familjen Grotesk (400 to 700).

## Integrating into an existing codebase

- Plain HTML: paste the `<footer class="two">` markup, the CSS from `:root` down (skip `html, body` and `.demo-page`) and the script.
- React or Next.js: hold the selected city in state, render tabs and panels from an array of `{ id, name, zone, address, email, pin }`, run the clock in `useEffect` with cleanup and render times after mount. Vue: the same with `v-for` and `onMounted`.
- Map `--two-*` onto your own tokens; keep one ink colour for text, strokes and pin. Keep selectors under `.two`.

## Acceptance checks

- [ ] At 390, 768 and 1440px nothing overflows and the tabs never wrap.
- [ ] Clicking Rotterdam hops the pin, brightens the river and shows Rotterdam's time and email.
- [ ] Arrow keys, Home and End move between tabs and focus follows.
- [ ] Only one tab is in the tab order at a time.
- [ ] Clocks match the real local times and change on the minute.
- [ ] With reduced motion the pin moves without hopping.
- [ ] With scripting off, both studios are readable and no tab row shows.
