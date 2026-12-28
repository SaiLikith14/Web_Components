# Quote Cloud testimonials section

Build a testimonials section for Brightline, an email tool for small shops, led by a typographic cloud of the words customers keep repeating . The two most used, "calmer" and "faster", are set very large; the rest get smaller the fewer quotes use them, and each has its count set small in coral beside it. Pressing a word filters the list below to the quotes that contain it and marks the word in each quote with a coral highlight. Type does all the work. Cafés, gyms, teachers and trades can use it with their own quotes.

## Composition

- `<section class="qc" aria-labelledby="qc-title">` on white, content capped at 1120px.
- Header, 900px and up: the h2 "The words shop owners keep using about Brightline" on the left (max 760px) and one filled button, "Write your first email", at the bottom right.
- The cloud, between two hairlines: a centred, wrapping row of words on a shared baseline, mixing sizes. A line under it: "The bigger the word, the more quotes use it."
- A status row: the count line on the left, a "Clear filter" button on the right when a word is pressed. The sample label closes the section.
- The quotes: an `<ol>` in two columns 64px apart, each item a `<figure>` under a hairline with the `<blockquote>` and a `<figcaption>` (name, role and fictional shop). Under 900px one column; under 600px tighter cloud gaps.

## Art direction

- Tokens, `qc` prefix: paper oklch(99.5% 0.003 30), ink oklch(21% 0.015 30), muted oklch(45% 0.015 30), rule oklch(88% 0.01 30), coral oklch(74% 0.15 33), coral-text oklch(49% 0.16 33).
- Instrument Sans 400 to 700. Heading 32 to 48px, weight 600. Cloud sizes: most used at `min(8.5rem, 17cqi)` weight 700, middle at `min(3.25rem, 8cqi)` weight 600, least used at `min(1.875rem, 6cqi)` weight 500, all on a container-query cloud so the longest word fits at 320px. Quotes 22px (19px on phones).
- Counts are 16px coral-text superscripts. Hover draws a 4px coral underline. A pressed word becomes a coral slab with ink text, and while a filter is on the other words turn muted. Marks in the quotes use the same coral with ink text.

## Interaction

- The script counts each word in the quotes (case-insensitive, whole words, phrases allowed), turns each word into a `<button aria-pressed>` with that count, and sets three sizes: the most used, the least used and the ones between.
- Pressing a word: it becomes pressed, others unpress, non-matching quotes get `hidden`, matching ones fade up 6px over 260ms and the word is wrapped in `<mark>` in each. The count line says "3 of 8 quotes use “calmer”".
- Pressing the pressed word again, or Clear filter, restores every quote and its plain text; Clear returns focus to the word that was pressed.

## Accessibility and fallbacks

- Each word's name includes its count ("calmer, in 3 quotes"); the visible count is `aria-hidden`.
- The count line is a polite status region. Buttons are at least 44px tall with a 3px ink focus ring at 3px offset.
- Coral sits behind ink text only (about 7:1); coral-text on white passes 4.5:1.
- Reduced motion: no fade.
- Without JavaScript the cloud shows as plain words in one size, and all eight quotes are listed.

## Content

Brightline, every quote, name, role and shop are samples for a fictional brand. Use only real, attributable quotes from customers who gave permission, and keep the visible label ("Sample quotes for a fictional brand.") or adapt it until you have them. Choose cloud words that really recur in your quotes; the counts are computed, so never set sizes by hand, and check that the biggest words are praise.

To make it yours: type over the heading, button and quotes, then type the cloud words as plain text, spelled as in the quotes. For a customer photo, put `<img src="photo.jpg" alt="">` first inside that quote's `<figcaption>`; it becomes a 48px circle.

## Dependencies

Google Fonts: Instrument Sans (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `quotes` and `words` as arrays, compute counts with `useMemo`, hold `active` in state, and render each quote by splitting its text on the word's regex and wrapping odd parts in `<mark>`. Never inject HTML strings.
- Vue: computed counts and a render that splits the text the same way.
- Plain HTML: paste the file, edit the quotes and the words; counts and sizes follow.
- Map the `--qc-*` tokens to yours and keep selectors under `.qc`.

## Acceptance checks

- [ ] Counts read calmer 3, faster 3, easy 2, template 2, phone 2, restock 2, sleep 1, opening hours 1.
- [ ] Pressing "calmer" shows 3 quotes with the word marked in each.
- [ ] Pressing it again, or Clear filter, shows all 8 with no marks.
- [ ] The pressed word has `aria-pressed="true"` and all others false.
- [ ] The count line is announced politely after each change.
- [ ] The largest word fits at 320px without breaking.
- [ ] Without scripting all quotes are readable.
- [ ] No horizontal scroll from 320px to 1920px.
