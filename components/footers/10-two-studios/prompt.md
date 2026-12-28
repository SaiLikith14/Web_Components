# Two Studios footer

Build a footer for Okan & Reyes, a fictional design agency with studios in Mexico City and Rotterdam. A large photograph of the chosen city sits beside its tab, its live local time, address, email and directions. Changing tab wipes the other city’s photograph in from the left. Confident and editorial: one ultramarine, big grotesk type.

## Composition

- Container capped at 1280px and centred, with a 2px ink rule along the top of the footer.
- Head: the very large name, one sentence under it, and the solid “Start a project” button on the right.
- From 900px two columns, 7 to 5. Left: the photograph at 3 to 2. Right: the tabs on a 2px rule, then the very large local time, the weekday, address, email and “Get directions”.
- Base row above a hairline: links left, legal line with the photo credits right.
- Under 900px: one column in the order head, tabs, photograph, details, links, legal.

## Art direction

- Cool light grey paper and one ultramarine for text, rules and the button; a softer tone of it for secondary text.
- Familjen Grotesk only: 700 for the name, 600 for tabs and email, 500 for the time with tabular figures.
- Photographs keep their own colours; they are the only other colour on the page.

## Interaction

- The script makes one tab for each place from its `<h2>`. Tabs follow the ARIA pattern: click, arrow keys, Home and End, with one tab stop.
- On change the panel swaps and its photograph is wiped in with `clip-path` over 700ms while it settles from 106%. The bar under the tab scales in.
- Clocks use `Intl.DateTimeFormat` with the zone in each `data-zone`, set on the minute. The weekday shows, so a day’s difference is clear.
- A long name shrinks until its longest word fits.

## Accessibility and fallbacks

- `role="tablist"` with `aria-controls`; each panel is labelled by its tab. Links sit in a labelled `<nav>`. Photographs have real alternative text.
- Instant 2px focus rings; targets at least 44px tall.
- Reduced motion: photographs swap without the wipe.
- Without JavaScript there are no tabs; every place shows one under the other with its heading, photograph, address and email.

## Content

- Your own words and photos: one `<section class="two-panel">` for each place. Change its `<h2>`, `data-zone`, address, email and the `src` and `alt` of its `<img>`. With three sections there are three tabs; with one there are none.
- Names, addresses and emails are samples. Photographs by Tania Orozco and Ruben Hanssen on Unsplash, credited in the legal line; change the credits with the pictures.

## Dependencies

Google Fonts: Familjen Grotesk (400 to 700). Two Unsplash photographs, loaded by link.

## Integrating into an existing codebase

- Plain HTML: paste the footer, the CSS from `:root` down and the script; delete the sample page.
- React or Next.js: hold the chosen place in state, render from an array of `{ id, name, zone, address, email, photo }`, run the clock in `useEffect` with cleanup and show times after mount.
- Vue: the same with `v-for` and `onMounted`.
- Keep one ink for text, rules and the button. Keep selectors under `.two`.

## Acceptance checks

- At 390, 768 and 1440px nothing overflows and the tabs stay on one line.
- Choosing Rotterdam wipes in its photograph and shows its time, address and email.
- Arrow keys, Home and End move between tabs and focus follows.
- Adding a third section adds a third tab with no script change.
- With JavaScript off both studios are readable.
