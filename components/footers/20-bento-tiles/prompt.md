# Bento Tiles footer

Build a footer for Fieldnote, a fictional note-taking app, as a grid of five tiles of different sizes, each doing one job: a newsletter form, downloads, a contact with a copy button, a sample changelog and the site map. The tiles lie in one layer on a soft grey field and lime is spent only on “Subscribe”. Tidy, friendly, useful.

## Composition

- Container capped at 1200px and centred, 16px between tiles, 12px on phones.
- Desktop (1100px and up): three columns, the first a little wider, in two rows: newsletter, downloads, contact; then changelog and the site map across the other two columns.
- Tablet: two columns, with the changelog and the site map across both.
- Mobile: one column: newsletter, downloads, contact, changelog, site map, its groups two across.
- Under the grid: mark and name left, copyright right.

## Art direction

- Cool light grey field, near-white tiles with a 1px edge and a 16px radius, dark blue-grey text, one lime for the main button. No shadows, no tile inside a tile.
- Plus Jakarta Sans throughout; the newsletter title is clearly the largest.
- Buttons are 48px pills: outlined for downloads and copy, filled with lime for “Subscribe” only.

## Interaction

- Newsletter: an empty or wrong address gives a plain message in red under the field, which updates while you type and clears when the address is right. A good one gives “Demo: nothing was sent.” The form has an empty `data-endpoint` to connect.
- “Copy email” copies the address written in the mail link and says so for 2.4 seconds, or points to the link if copying is blocked.
- Hover darkens the edge of a tile; focus inside a tile darkens it fully, so you can see where you are.

## Accessibility and fallbacks

- Each tile is a section labelled by its heading; the site map is a labelled `<nav>`.
- The field has a visible label and is tied to its message, which is `aria-live="polite"` and keeps its line free so the tile does not jump.
- Instant 2px focus outlines; targets at least 44px tall.
- Reduced motion: buttons do not move.
- Without JavaScript every link works, the copy button is hidden and the form posts as usual.

## Content

- Your own words: type them over each tile. The mail address is written once, in its link. Copy a line in the changelog or a link in the site map to add one; a site map of three or four groups fits. There is no photo; swap the small page drawing for your logo.
- No apps to download? Use that tile for a shop, a booking page or a price list; its two buttons are plain links.
- The changelog is marked as a sample; name, address and link targets are samples too.

## Dependencies

Google Fonts: Plus Jakarta Sans (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- Plain HTML: paste the footer, the CSS and the script; delete the sample page; send the form to your newsletter service.
- React or Next.js: a `BentoFooter` with small tile components; keep the form’s `status` in state and show success only after the answer.
- Vue: the same with `ref()`.
- If your accent is darker than lime, make the ink on it light to keep 4.5:1. The grid areas are named, so a new order is a one-line change.

## Acceptance checks

- At 1440px the five tiles fill two rows with no empty corner.
- At 390px they stack in the order above.
- Wrong input shows the inline message; a good address shows the demo message.
- “Copy email” copies the address in the link and announces it.
- One more or one fewer link keeps the tiles even.
- No sideways scroll from 320 to 1920px.
