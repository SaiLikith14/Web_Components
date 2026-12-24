# Which Are You

Build a call to action for Cobble, a fictional shared notebook for teams. Different visitors need different next steps, so the section asks one thing, how many of you there are, and answers each group with its own sentence, price and button.

## Composition

The headline sits in a slim band at the top. Three rows fill the rest from edge to edge, each a step darker than the last. A closed row shows only its giant label. The open row takes all the height that is left and adds a sentence, the price and the button, with the button on the right. On phones everything in the open row stacks.

## Art direction

One hue, a clear sea green, in three steps from light to deep, with near-black ink on the first two and pale text on the last. Radio Canada Big at 700 for the labels, 500 for the price and 400 for sentences. The labels are cut close and very large. No cards, no ticks, no "most popular" badge, no icons.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#ddf5eb` bg (page background, fills)
- `#051a15` ink (text, lines, fills)
- `#9ce7ca` one (hover)
- `#56c9a2` two (fills)
- `#004031` three
- `#1c463c` lift (hover)
- `#e1f8ee` pale (fills, text, focus ring)
- `#051a15` focus (focus ring)

**Type and sizes**

- Largest words ("Just me") at 1440px wide: Radio Canada Big, 126.7px, weight 700, line height 0.95, letter spacing -0.05em. At 390px wide: 45.2px.
- Body text: Radio Canada Big, 24px, weight 400, line height 1.35, letter spacing 0, in `#051a15`.
- Main button "Start my notebook": 64px tall, corners 12px, side padding 32px, 20px at weight 700, `#e1f8ee` on `#051a15`. Full width on phones.

## Interaction

Pressing a closed row opens it and closes the one that was open. The rows change place at once, and the new content rises 16px and fades in over 280ms. Pressing the open row does nothing, so the section is never empty. For a team, a number field sits in the row and the price follows it.

## Accessibility and fallbacks

Each label is a heading that holds a button with `aria-expanded` and `aria-controls`. The contents are real regions, and the closed ones are hidden from everyone. Up and Down arrows also move between the rows. The price is a polite live region. Reduced motion shows the contents without the rise. With scripting off all three rows are open.

## Content

Headline: "How many of you are there?" Rows: "Just me", free for one person; "A small team", $4 a person each month, from 2 to 20 people; "A whole company", a call with a person. Buttons: "Start my notebook", "Set up for 6", "Talk to a person". Prices are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Radio Canada Big comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `wa` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Exactly one row is open at any time.
- The price equals $4 times the number of people.
- The number stays between 2 and 20.
- Every label fits on one line at 320px.
- The open row holds its button without scrolling at 1280 by 800.
