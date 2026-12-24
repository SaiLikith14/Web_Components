# Local Hours footer

Build a footer for Ostra, a fictional Lisbon seafood bar, that answers what visitors scroll down for: are you open right now? It shows the address, a reservations link, weekly hours with today highlighted, and whether Ostra is open in Lisbon time and when that changes. A 24-hour scrubber previews any hour: the sky shifts along one sea-teal ramp, a sun and moon swing over a horizon of drawn waves, and the status updates. Calm, like watching the river at dusk.

## Composition

- Full-bleed band; content in a centred container capped at 1200px, side padding `clamp(20px, 5vw, 64px)`.
- Top: a horizon band. A dashed circular track centres on the waterline; one rotating arm carries a filled sun and, opposite, an outlined moon. A wavy SVG stroke runs along the bottom and the band clips below it, so the sun sinks into the sea. A "Lisbon 14:05" clock sits top left.
- Desktop (1100px+): columns `minmax(0, 6fr) minmax(0, 5fr)`, gap 96px. Left: wordmark, description, status, scrubber with ticks and "Now". Right: "Sample hours, Lisbon time" and the table. Below a hairline: address, "Reserve a table" pill, nav, legal.
- Tablet (720 to 1099px): same columns, gap 48px; each service on its own line; legal spans the row.
- Mobile (under 720px): one column in source order; arc radius drops from 128px to 104px.

## Art direction

- Sky ramp on hue 205, stacked layers: `--lh-sky-dawn` oklch(0.87 0.045 205), `--lh-sky-day` oklch(0.95 0.025 205), `--lh-sky-late` oklch(0.89 0.055 205), `--lh-sky-dusk` oklch(0.38 0.07 205), `--lh-sky-night` oklch(0.26 0.055 205), `--lh-sky-deep` oklch(0.19 0.04 205).
- Day ink `--lh-teal-ink` oklch(0.29 0.065 205), muted oklch(0.4 0.06 205). Night ink `--lh-foam` oklch(0.97 0.015 200), muted oklch(0.85 0.03 200). An `is-night` class swaps `--lh-ink`, `--lh-muted` and `--lh-ground`.
- Instrument Serif 400 for the wordmark (`clamp(72px, 14vw, 168px)`, line-height 0.85) and the status state (32 to 44px). Instrument Sans 400 and 600, 16px text, 13 to 15px labels. Tabular figures for times.
- Hairlines mix `currentColor` at 28% so they suit both skies. Today's row: 3px inset bar, semibold.

## Interaction

- Idle: "Open now" or "Closed now", plus "Until 23:00" or "Opens tomorrow at 12:30". Time from `Intl.DateTimeFormat` with `timeZone: 'Europe/Lisbon'`, re-rendered every 30 seconds. "Now" is filled (`aria-pressed="true"`).
- Scrub: native range, 0 to 23.5 in half hours. Moving it enters preview: "Open at 21:30" or "Closed at 16:00" plus when it closes or opens next; "Now" becomes an outline.
- Sky stops: dawn 6 to 8, day 8 to 16, late 16 to 19, dusk 19 to 21, deep 2 to 5, night otherwise. Layers fade over 700ms `cubic-bezier(0.4, 0, 0.2, 1)`; the arm rotates `(hour - 12) * 15` degrees over 900ms `cubic-bezier(0.22, 1, 0.36, 1)`, always the short way round.
- Hover and press: the pill lifts 2px; "Now" fills on hover; underlines strengthen.

## Accessibility and fallbacks

- The range is native: arrows, Page Up and Down, Home, End and touch drag all work. It sets `aria-valuetext` like "21:30, open".
- The status is `aria-live="polite"`; today's row has `aria-current="date"`; the horizon is `aria-hidden`.
- Focus rings: 2px solid in the current ink, instant. Targets at least 44px tall.
- Reduced motion: no fade, swing or lift.
- No JS: the scrubber stays `hidden`, the day sky shows, the week is visible.
- Contrast: inks clear 7:1, muted text 4.5:1.

## Content

Brand, address, phone, hours and links (Menu, Wine list, Private dining, Instagram) are placeholders. Keep the "Sample hours" label until real hours replace the `HOURS` array (minutes from midnight, Monday first, 1440 is midnight).

## Dependencies

Google Fonts: Instrument Serif (400) and Instrument Sans (400 to 600).

## Integrating into an existing codebase

- Plain HTML: paste the markup, the CSS from `:root` down (minus the demo rules) and the script.
- React or Next.js: keep `previewing` and the range value in state, reuse the pure `statusAt(day, minute)`, run the interval in `useEffect` with cleanup, and render the scrubber after mount. Vue: the same with `ref` and `onMounted`.
- Map `--lh-*` onto your tokens, but keep the sky on one hue so both inks hold contrast. Keep every selector under `.lh`.

## Acceptance checks

- [ ] No overflow at 390, 768 and 1440px.
- [ ] The status matches the sample hours for the current Lisbon time, including "Opens tomorrow".
- [ ] Scrubbing to 21:00 darkens the sky, lightens the text and raises the moon.
- [ ] Arrow keys on the scrubber update the status and a screen reader hears it.
- [ ] "Now" restores the live state.
- [ ] 23:30 to 00:00 swings the arm the short way.
- [ ] Reduced motion changes sky and arm instantly.
- [ ] Scripting off: hours and links show, no dead control.
