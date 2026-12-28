# Colophon footer

Build a footer for The Long Room, a fictional independent print magazine, set like the colophon page of the printed issue. The name stands over a double rule. Below, the cover of the current issue sits beside a short sign-up form, and ruled columns hold the reading links, the contact details, the editors, the typefaces, and the paper and printer. Press a typeface and the title on the cover is reset in it. Calm, exact, a little proud of its type.

## Composition

- Root `<footer class="co">` on a cool off-white band; the container is capped at 1360px and centred.
- Head: the name large on the left, an italic sentence and the issue line on the right, a double rule under both.
- Desktop (1024px and up): 12 columns with 1px dividers. The cover and the form fill columns 1 to 6; editors and typefaces stand beside them. Second row: contact, paper and print, reading.
- Tablet: the cover and the form across, then two columns.
- Mobile: one column in reading order: cover, form, reading, contact, editors, typefaces, paper.
- Legal row: copyright, Privacy and the photo credit.

## Art direction

- Cool off-white, warm near-black ink, grey rules, a pale wash for the chosen face. No accent: the cover photograph is the only colour.
- EB Garamond for the colophon and the name, Karla for block heads and small print. The four faces of the magazine are tokens and each button is set in its own face.
- 1px hairlines, one double rule, no shadows, no radii.

## Interaction

- The first typeface is chosen at rest. Pressing another marks it and resets the cover title: it fades out, changes face and fades in, within 300ms in all. A long title shrinks until its longest word fits the cover.
- The form checks the address. Empty or incomplete gives a plain message and keeps the focus; a good one gives “Demo: nothing was sent.”
- Links darken their underline on hover; the button presses to 97%.

## Accessibility and fallbacks

- One `<footer>`; reading and legal links in labelled `<nav>` elements; every block a section with its heading; editors and print details in `<dl>` lists.
- Typefaces are buttons with `aria-pressed`; the title on the cover is `aria-hidden` because it repeats the name. The form message is `aria-live="polite"`.
- Instant 2px focus outlines; controls at least 44px tall.
- Reduced motion: the title changes without a fade.
- Without JavaScript the whole colophon, the cover and the form are there.

## Content

- Your own words and cover: type over the name, the sentence, the form, the people and the links; change the `src` and `alt` of the cover `<img>`. The title on the cover repeats the name by itself; if your picture already carries a title, delete `.co-cover-name`.
- It suits anything with makers and materials: a press, a studio, a workshop, a wine label.
- People, address, phone and print details are samples. Photograph by Andrea De Santis on Unsplash, credited in the legal row.

## Dependencies

- Google Fonts: EB Garamond, Karla, DM Serif Display, Space Mono. One Unsplash photograph, loaded by link.

## Integrating into an existing codebase

- Plain HTML: paste the footer, the `.co` CSS and the script; delete the sample page; send the address to your newsletter service in the submit handler.
- React or Next.js: keep the chosen face in state, map `{ id, name, role }` to the buttons and to `data-face` on the cover.
- Vue: the same with a `ref`.
- Use the faces your site already loads; keep the `co-` prefix.

## Acceptance checks

- The form, the links and the contact details show before any press.
- Pressing each typeface resets the cover title in it; only one is pressed at a time.
- A wrong address shows the message and keeps the focus in the field.
- At 768px the blocks pair up; at 390px everything reads in one column.
- With another cover photograph the title still reads.
