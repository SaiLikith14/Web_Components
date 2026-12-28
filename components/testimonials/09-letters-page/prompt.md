# Letters Page testimonial section

Build the testimonial section for The Parish Pump, a fictional village newsletter. Readers’ comments are set as a newspaper letters page: a big serif column heading over a deep red rule, then headlined letters in ruled columns, each signed with a name, a role and a town, with one letter boxed as the star letter. Longer letters fold open in place, and a small switch reorders the page. It should read like a real local paper. Pubs, schools, theatres and charities can use it too.

## Composition

- `<section class="lp" aria-labelledby="lp-title">` on newsprint grey, content capped at 1160px.
- Masthead: the h2 "Letters to the Pump" on the left and one red button, "Get the paper copy", at the bottom right, over a 4px deep red rule. Under 760px it becomes one column.
- A bar between 1px black rules holds an italic one-line dek on the left and the quieter sort switch on the right ("Order", then a segmented control with "Most recent" and "Star letter first"). The sample label closes the section.
- Letters use `columns: 3 264px` with a 48px gap and a 1px grey column rule: three columns at desktop, two at tablet, one on phones. No letter breaks across columns. With three letters or fewer (`:has()`), the page switches to one wide column per letter with 20px text and 32 to 44px headlines, so a short page still looks full.
- Each letter is a `<figure>`: an h3 headline, a muted "Received 14 March" line with a `<time>`, a `<blockquote>`, and a `<figcaption>` with the name in bold, the role, and the town in italic serif. Hairlines separate letters.
- The star letter has a 2px red box with an 8px top edge on lighter paper, a larger headline, a red star with "Star letter" under the headline, and a red drop cap.

## Art direction

- Tokens with the `lp` prefix: paper oklch(92.5% 0.005 95), paper light oklch(96% 0.004 95), ink oklch(17% 0.004 95), muted oklch(38% 0.006 95), rule oklch(62% 0.006 95), red oklch(40% 0.14 25).
- Old Standard TT 700 for the heading (44 to 100px, capped at `11.5cqi` so it never breaks mid-word) and for headlines (24px, 28px on the star letter). Its italic sets the dek and the towns. Libre Franklin 400 to 700 for 16px body text with 1.55 line height and hyphenation.
- Black and grey do the work. Red appears only on the button, the rule, the star letter and the focus ring.

## Interaction

- "Read the rest" is a native `<details>`/`<summary>`. Its label swaps to "Fold it back" when open, and the extra paragraph fades in over 240ms. The details element is a flex column with the summary ordered last, so the button sits under the text it reveals.
- The sort switch is two native radios. "Most recent" sorts by the `<time datetime>` in each letter, newest first. "Star letter first" puts the letter with the class `is-star` on top, then sorts by date. The columns fade back in over 320ms after a reorder.

## Accessibility and fallbacks

- The switch is a fieldset with a legend, and arrow keys move between options.
- A polite live region says "Letters reordered: star letter first, then most recent."
- The summary is at least 44px tall. Focus rings are 2px red and instant.
- Ink and muted text clear 4.5:1 on the newsprint grey.
- Reduced motion: no fades.
- Without scripting all letters show in date order, "Read the rest" still works, and the sort switch is hidden through `[data-js]`.

## Content

The letters, names, roles, towns and dates are fictional samples. Keep the visible label "Sample letters for a fictional newsletter." Use only real, attributable letters you have permission to publish, and keep or adapt the label until then. Keep the opening of each letter between 15 and 40 words, with any extra in the folded part. Never add reader counts or ratings.

To make it yours: type over the heading, dek, button and each letter's headline, date, words and signature. Three short quotes are enough. For a customer photo, put `<img src="photo.jpg" alt="">` first inside that letter's `<figcaption>`; it prints as a small grey portrait.

## Dependencies

Google Fonts: Old Standard TT (400, 700, italic 400) and Libre Franklin (400, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep letters as data `{ headline, date, star, text, rest, name, role, town }`, hold the sort mode in state and render the sorted array. Keep `<details>` native.
- Plain HTML: paste the file and add letters as figures with the date in `<time datetime="2026-04-02">`.
- Map the `--lp-*` tokens to your palette and keep selectors under `.lp`. If you swap the serif, keep a sans for body text to hold the newspaper contrast.

## Acceptance checks

- [ ] Three columns at 1440px, two at 768px and one at 390px, with no letter split across columns.
- [ ] With only three letters the page still fills its width, one column each.
- [ ] The heading never breaks mid-word at 320px.
- [ ] "Read the rest" opens in place, changes to "Fold it back", and works with Enter and Space.
- [ ] "Star letter first" moves the boxed letter to the top, and "Most recent" restores date order.
- [ ] The reorder is announced politely.
- [ ] With scripting off, every letter is readable and no switch shows.
- [ ] With reduced motion nothing fades.
- [ ] No horizontal scroll from 320px to 1920px.
