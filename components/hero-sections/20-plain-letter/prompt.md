# Plain Letter

Build a hero for The Reading Van, a fictional charity that drives library books to villages. There are no photos and no numbers about need. The hero is a short, honest letter in large type, and the donation form is one of its sentences: how much, how often, and what that buys.

## Composition

One column up to 1080px wide, with everything aligned left. The name of the charity stands at the top. The letter follows in four short paragraphs at the same large size, the first being the headline. The third paragraph holds the two choices. The button comes under it on its own line, with the signature and the sample note at the bottom. On phones the text is smaller and nothing else changes.

## Art direction

Cool white paper and one deep blue ink for everything: text, underlines, button. Set the letter in Literata at weight 400 between 24 and 44px, with a comfortable line height. The headline is the same face, larger. Choices look like the words around them, with a thick underline. No photos, icons, boxes or dividing lines.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#eff4f8` bg (page background, fills, text)
- `#0c2d6f` ink (text, shadow, hover)
- `#051b49` deep (hover)
- `#374f7c` soft (text)
- `#0c2d6f` focus (focus ring)

**Type and sizes**

- Largest words ("Dear neighbour, the van needs books.") at 1440px wide: Literata, 68.4px, weight 400, line height 1.02, letter spacing -0.045em. At 390px wide: 48.8px.
- Body text: Literata, 36px, weight 400, line height 1.32, letter spacing -0.02em, in `#0c2d6f`.
- Main button "Give $20 a month": 64px tall, corners 4px, side padding 32px, 22px at weight 500, `#eff4f8` on `#0c2d6f`. Full width on phones.

## Interaction

The amount and the frequency are native selects set in the sentence at the size of the letter, each just as wide as its chosen words. Changing either one rewrites the number of books and the button. The number of books is worked out from a sample cost for one book. Pressing the button answers in the page and says that no money was taken.

## Accessibility and fallbacks

Both selects have spoken labels, and the whole sentence reads naturally to a screen reader. The result is a status region. Touch areas are at least 44px tall. Focus is a 3px outline. There is no animation. With scripting off, the letter shows the amount as plain text and the button still works as a link.

## Content

Headline: "Dear neighbour, the van needs books." Four short paragraphs in a plain, warm voice, signed by an invented first name. Button: "Give $20 a month". Amounts of $10, $20, $50 and $100, once or a month, at a sample cost of $5 for each book.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Literata comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pl` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The sentence reads correctly for every mix of amount and frequency.
- The number of books always equals the amount divided by the cost.
- The button repeats the exact choice.
- The headline and button are visible at 1280 by 800 without scrolling.
- A line never breaks inside a choice.
