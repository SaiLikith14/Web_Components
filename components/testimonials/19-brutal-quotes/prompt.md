# Brutal Quotes testimonials section

Build a testimonials section for Cutline, a fictional video editor, in a raw brutalist style. Five quotes are set huge in Archivo Black, stacked in rows with 4px black borders. Each row has a red numeral on the left and a hard-edged black name block on the right. Hovering or focusing a row flips it to black. A Shuffle button reorders the stack with a quick slide, the way an editor reorders clips on a timeline.

## Composition

- `<section class="bt" aria-labelledby="bt-title">` on white, capped at 1280px.
- Head: one bordered box with two cells (`2fr` and `1fr`, a 4px rule between). Left: the h2 "Editors said it. We printed it huge." Right: the sample label at the top, then Shuffle (red) and Back in order at the bottom. Below 960px the cells stack.
- List: an `<ol>` of five rows. Each row is a `<figure>` with three cells: a 128px numeral cell, the `<blockquote>`, and a 272px `<figcaption>` name block (name, then role and company), each divided by 4px rules. Rows overlap by 4px so borders never double.
- Below 960px: the numeral spans two rows on the left, and the name block drops under the quote as a compact black block with a 6px red offset shadow. Below 600px everything stacks: the numeral becomes a strip above the quote.

## Art direction

- Tokens with the `bt` prefix: white oklch(99.5% 0.005 90), black oklch(14% 0.006 30), red oklch(55% 0.22 28). Nothing else.
- Archivo Black for the h2 (40 to 96px, capped at 13cqi), the quotes (24 to 44px, capped at 8.5cqi of the quote cell so the longest word always fits) and the numerals (40 to 72px, red, tabular). Archivo 400 to 700 for names, roles, the label and buttons.
- Square corners everywhere. Buttons have 4px borders and a 4px hard black offset shadow that disappears as the button presses in.
- Red appears only on numerals, the Shuffle button and focus rings.

## Interaction

- Row hover and focus: the figure turns black with white text, the name block turns white with black text and the numeral stays red. The swap is instant, as brutalism should be.
- Shuffle: a Fisher-Yates shuffle that always produces a different order. Rows move with FLIP: measure each row, reorder the DOM, set `translateY` back to the old position, then transition to zero over 560ms `cubic-bezier(0.7, 0, 0.2, 1)`. Only `transform` animates.
- Numerals stay with their quotes, so a shuffled stack reads 03, 05, 01 and shows what happened.
- Back in order restores 01 to 05 and is disabled (dashed border, no shadow) while the order is already correct; focus then moves to Shuffle.
- Both actions are announced politely ("Shuffled. Quote 03, from Ingrid Solberg, is now first.").

## Accessibility and fallbacks

- Each figure is focusable so keyboard users get the same inversion; numerals are `aria-hidden` since the list is ordered.
- The DOM order changes with the visual order, so reading order always matches.
- Focus rings are 4px red, instant, set inside the row.
- Reduced motion: the reorder is instant.
- Without scripting the buttons are hidden (gated by `[data-js]`) and all five rows read in order.
- Red numerals pass 3:1 on black and 4.5:1 on white at their size.

## Content

All five quotes, names, roles and companies are fictional samples. The visible label reads "Sample quotes for a fictional brand." Publish only real, attributable quotes with permission, and keep or adapt the label until then. Keep replacements between 15 and 25 words so the rows stay short.

## Dependencies

Google Fonts: Archivo Black (400) and Archivo (400, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep the order as an array of ids in state, measure rows in a layout effect before and after the state change, and apply the FLIP transforms through refs, or use a small FLIP helper.
- Vue: `<TransitionGroup>` with a move class gives the same FLIP behaviour.
- Plain HTML: paste the file and edit the rows.
- Map the `--bt-*` tokens to yours and keep selectors under `.bt`.

## Acceptance checks

- [ ] Hovering or tabbing to a row inverts it instantly.
- [ ] Shuffle always changes the order and the rows slide into place.
- [ ] Back in order restores 01 to 05 and is disabled when already sorted.
- [ ] The live region announces the new first quote.
- [ ] No quote breaks mid-word at 320px.
- [ ] Reduced motion reorders without sliding.
- [ ] Scripting off: all five quotes read in order and no buttons show.
- [ ] No horizontal scroll from 320px to 1920px.
