# Quote Cloud testimonials section

Build a testimonials section for Brightline, an email tool for small shops, led by a typographic cloud of the words customers keep repeating ("Friday", "finally", "calmer", "faster"). Each word is sized by how many of the eight sample quotes use it, with that count set small in coral beside it. Pressing a word filters the list below to the quotes that contain it and marks the word in each quote with a coral highlight. Type does all the work; there are no cards or images.

## Composition

- `<section class="qc" aria-labelledby="qc-title">` on white, content capped at 1120px.
- Header, 900px and up: two columns (`3fr` and `2fr`), aligned to the bottom: the h2 "The words shop owners keep using about Brightline" and the sample label.
- The cloud, between two hairlines with 40px above and 32px below: a centred, wrapping row of words on a shared baseline, mixing sizes so big and small alternate. A key under it: "Each word is sized by how many of the 8 sample quotes use it. Pick one to filter."
- A status row: the count line on the left, a "Clear filter" button on the right when a word is pressed.
- The quotes: an `<ol>` in two columns 64px apart, each item a `<figure>` under a hairline with the `<blockquote>` and a `<figcaption>` (name, role and fictional shop). Under 900px one column; under 600px tighter cloud gaps.

## Art direction

- Tokens, `qc` prefix: paper oklch(99.5% 0.003 30), ink oklch(21% 0.015 30), muted oklch(45% 0.015 30), rule oklch(88% 0.01 30), coral oklch(74% 0.15 33), coral-text oklch(49% 0.16 33).
- Instrument Sans 400 to 700. Heading 32 to 48px, weight 600. Cloud tiers: 3 quotes at `min(4.75rem, 12cqi)` weight 700, 2 quotes at `min(2.75rem, 8cqi)` weight 600, 1 quote at `min(1.625rem, 6cqi)` weight 500, all on a container-query cloud so the longest word fits at 320px. Quotes 20px.
- Counts are 16px coral-text superscripts. Hover draws a 4px coral underline. A pressed word becomes a coral slab with ink text, and while a filter is on the other words turn muted. Marks in the quotes use the same coral with ink text.

## Interaction

- The script counts each word in the quotes (case-insensitive, whole words, phrases allowed), turns each static word into a `<button aria-pressed>` with that count and its tier, and writes the key.
- Pressing a word: it becomes pressed, others unpress, non-matching quotes get `hidden`, matching ones fade up 6px over 260ms and the word is wrapped in `<mark>` in each. The count line says "3 of 8 sample quotes use “Friday”".
- Pressing the pressed word again, or Clear filter, restores every quote and its plain text; Clear returns focus to the word that was pressed.

## Accessibility and fallbacks

- Each word's name includes its count ("Friday, in 3 quotes"); the visible count is `aria-hidden`.
- The count line is a polite status region. Buttons are at least 44px tall with a 3px ink focus ring at 3px offset.
- Coral sits behind ink text only (about 7:1); coral-text on white passes 4.5:1.
- Reduced motion: no fade.
- Without JavaScript the cloud shows as plain sized words with static counts, and all eight quotes are listed.

## Content

Brightline, every quote, name, role and shop are samples for a fictional brand. Use only real, attributable quotes from customers who gave permission, and keep the visible label ("Sample quotes for a fictional brand...") or adapt it until you have them. Choose cloud words that really recur in your quotes; the counts are computed, so never set sizes by hand.

## Dependencies

Google Fonts: Instrument Sans (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `quotes` and `words` as arrays, compute counts with `useMemo`, hold `active` in state, and render each quote by splitting its text on the word's regex and wrapping odd parts in `<mark>`. Never inject HTML strings.
- Vue: computed counts and a render that splits the text the same way.
- Plain HTML: paste the file, edit the quotes and the `data-qc-word` list; counts and sizes follow automatically.
- Map the `--qc-*` tokens to yours and keep selectors under `.qc`.

## Acceptance checks

- [ ] Counts read Friday 3, finally 3, calmer 2, faster 2, template 2, phone 2, restock 2, sleep 1, spreadsheets 1, opening hours 1.
- [ ] Pressing "calmer" shows 2 quotes with the word marked in each.
- [ ] Pressing it again, or Clear filter, shows all 8 with no marks.
- [ ] The pressed word has `aria-pressed="true"` and all others false.
- [ ] The count line is announced politely after each change.
- [ ] The largest word fits at 320px without breaking.
- [ ] Without scripting all quotes are readable.
- [ ] No horizontal scroll from 320px to 1920px.
