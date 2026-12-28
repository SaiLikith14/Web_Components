# Brutal Quotes testimonials section

Build a testimonials section for Cutline, a fictional video editor, in a raw brutalist style. Five quotes are set huge in Archivo Black, stacked in rows with 4px black borders. Each row has a red numeral on the left and a hard-edged black name block on the right. Pointing at a row flips it to black. A red slab beside the heading starts a project. Film studios, streetwear, music and design agencies suit it.

## Composition

- `<section class="bt" aria-labelledby="bt-title">` on white, capped at 1280px.
- Head: one bordered box with two cells (`2fr` and `1fr`, a 4px rule between). Left: the h2 "Editors said it. We printed it huge." Right: the whole cell is one red link, "Start a project". The sample label closes the section. Below 960px the cells stack.
- List: an `<ol>` of five rows. Each row is a `<figure>` with three cells: a 128px numeral cell, the `<blockquote>`, and a 272px `<figcaption>` name block (name, then role and company), each divided by 4px rules. Rows overlap by 4px so borders never double.
- Below 960px: the numeral spans two rows on the left, and the name block drops under the quote as a compact black block with a 6px red offset shadow. Below 600px everything stacks: the numeral becomes a strip above the quote.

## Art direction

- Tokens with the `bt` prefix: white oklch(99.5% 0.005 90), black oklch(14% 0.006 30), red oklch(55% 0.22 28). Nothing else.
- Archivo Black for the h2 (44 to 104px, capped at 13cqi), the red slab (28 to 52px), the quotes (26 to 48px, capped at 8.5cqi of the quote cell so the longest word always fits) and the numerals (40 to 72px, red, tabular). Archivo 400 to 700 for names, roles and the label.
- Square corners everywhere. Red appears only on numerals and the slab.

## Interaction

- Row hover: the figure turns black with white text, the name block turns white with black text and the numeral stays red. The swap is instant, as brutalism should be.
- The slab turns black on hover and its words move 4px down and right on a press.
- There is no script: the numerals come from a CSS counter.

## Accessibility and fallbacks

- The list is ordered and the numerals are `aria-hidden`. The only control is the link.
- Its focus ring is 4px white, instant, set inside the slab.
- Reduced motion: the press does not move the words.
- Red numerals pass 3:1 on black and 4.5:1 on white at their size.

## Content

All five quotes, names, roles and companies are fictional samples. The visible label reads "Sample quotes for a fictional brand." Publish only real, attributable quotes with permission, and keep or adapt the label until then. Keep replacements between 15 and 25 words so the rows stay short.

To make it yours: type over the heading, the red slab's words, quotes and names; copy a whole `<li>` for another customer. For a customer photo, put `<img src="photo.jpg" alt="">` first in the `<figcaption>`; it prints as a black and white square.

## Dependencies

Google Fonts: Archivo Black (400) and Archivo (400, 600, 700). No libraries.

## Integrating into an existing codebase

- React, Next.js or Vue: render the rows from an array. No state is needed.
- Plain HTML: paste the file and edit the rows.
- Map the `--bt-*` tokens to yours and keep selectors under `.bt`.

## Acceptance checks

- [ ] Pointing at a row turns it black at once.
- [ ] The red slab fills its cell, is one link and shows a white focus ring.
- [ ] Adding a row numbers it by itself.
- [ ] No quote breaks mid-word at 320px.
- [ ] No horizontal scroll from 320px to 1920px.
