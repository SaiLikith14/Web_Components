# Local Hours footer

Build a footer for Ostra, a fictional Lisbon seafood bar, that answers what visitors scroll down for: are you open right now? It shows a clear open or closed line in local time, a “Reserve a table” button, the week’s hours with today marked, the address and the phone. A slider lets you try any other hour: the sky shifts from day to night, a sun and a moon swing over drawn waves, and the line updates. Calm, like watching the river at dusk.

## Composition

- Full-bleed band; content in a centred container capped at 1200px.
- Top: a horizon band. A dashed track centres on the waterline; one turning arm carries a filled sun and, opposite, an outlined moon. A wavy line runs along the bottom and the band clips below it, so the sun sinks into the sea. A small local clock sits top left.
- From 720px two columns, 6 to 5. Left: the name, one sentence, the open or closed line, the button, then the slider. Right: the table of hours. Below a hairline: address and phone, links, legal.
- Mobile: one column in the same order.

## Art direction

- One sea-teal hue for every sky, from pale day to near-black night, as stacked layers that cross-fade. Dark teal ink by day, foam-white ink by night; one class swaps them.
- Instrument Serif for the name and the status, Instrument Sans for the rest. Tabular figures for times. Hairlines are mixed from the current ink so they suit both skies.
- Today’s row has a 3px bar and semibold text.

## Interaction

- The script reads the hours from the table, so they are written once. It understands 18:30, 6 pm, noon and midnight, two services a day, closing after midnight, and “Closed”.
- At rest: “Open now, until 23:00” or “Closed now, opens tomorrow at 12:30”, from `Intl.DateTimeFormat` with the zone in `data-zone`, refreshed every 30 seconds.
- Slider: half-hour steps. Moving it shows “Open at 21:30” and a “Back to now” button; that button returns to the live state.
- The sky fades over 700ms and the arm turns 15 degrees for each hour over 900ms, always the short way round.

## Accessibility and fallbacks

- The slider is a native range with an `aria-valuetext` such as “21:30, open”. The status is `aria-live="polite"` and only changes when the words change. Today’s row has `aria-current="date"`.
- Instant 2px focus rings in the current ink; targets at least 44px tall.
- Reduced motion: no fade, no swing.
- Without JavaScript, or when a time cannot be read, the week, the address and the button stay and the slider does not show.

## Content

- Your own words: type your hours in the table, set `data-zone` on the footer (for example `Europe/Paris`), then change the name, the sentence, the city beside the clock, the button, the address and the links. The few words the script adds sit in one `SAY` list at its top. There is no photo.
- The hours are marked as sample hours; brand, address and phone are samples too.

## Dependencies

Google Fonts: Instrument Serif (400) and Instrument Sans (400 to 600).

## Integrating into an existing codebase

- Plain HTML: paste the markup, the CSS from `:root` down and the script; delete the sample page.
- React or Next.js: keep the preview hour in state, reuse the pure `statusAt(day, minute)`, run the interval in `useEffect` with cleanup, and show the slider after mount.
- Vue: the same with `ref` and `onMounted`.
- Keep the sky on one hue so both inks hold their contrast.

## Acceptance checks

- The line matches the table for the current time in that zone.
- Changing a time in the table changes the line with no other edit.
- Sliding to 21:00 darkens the sky, lightens the text and raises the moon; “Back to now” restores it.
- 23:30 to 00:00 swings the arm the short way.
- With JavaScript off, hours, address and links show and no dead control is left.
