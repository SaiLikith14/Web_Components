# View As

Build a feature section for Cabinet, a fictional private library with a garden. It has four memberships and one list of what they open. Visitors choose a membership and whatever it does not include is blacked out on the page. It replaces a table of ticks with one sheet of paper that everybody understands.

## Composition

Two columns. The left one, five parts of twelve, holds the headline and, at the bottom, the four memberships as large lines with their prices, one sentence about the chosen one, and the main button. The right one, seven parts, holds the list as a white sheet that runs off the bottom edge of the section. On phones the memberships come first, then the sentence and the button, then the sheet.

## Art direction

A saturated leaf green field, near-black type and a white sheet. STIX Two Text, a serif made for documents, 500 for the headline and 400 for the sheet. The names of the things on the list always stay readable; only the detail beside them is covered. The bars are solid near-black, the height of the text. The main button is solid near-black with white text. No shadows, ticks, badges or cards.

## Interaction

Choosing a membership covers or uncovers each line in 250ms, the bar growing from the left. The sentence says how many of the lines it opens, counted from the sheet. The button changes its words with the choice. The section opens on Member, so some bars are already there.

## Accessibility and fallbacks

The memberships are radio buttons with their price in the label, so arrow keys work. A covered detail is hidden from screen readers and replaced by the words "not included". The sentence is status text. Reduced motion covers the lines at once. With scripting off, the full sheet is shown, with the level each line starts at.

## Content

Headline: "Same house. Different keys." Memberships: "Day visitor", "Friend", "Member", "Patron", with sample prices. Nine lines, each with a name, a detail and the level it starts at. To make it yours, type over the words and prices in the HTML. On each detail, data-from is the number of the first membership that includes it: 1 for all of them, 4 for the last only. The sentence and the button words of a membership are on its input. A gym, a museum, a school, a club, a clinic or a small software company with a few plans can use it. There is no photo to replace. Do not use it to hide private data: the covered words are still in the page.

## Dependencies

Plain HTML, CSS and JavaScript in one file. STIX Two Text comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `va` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The count equals the number of uncovered lines for all four memberships.
- The name of every line stays readable, covered or not.
- The button always names the chosen membership.
- The sheet does not change height when the choice changes.
- Arrow keys move between memberships.
- The main button is in view without scrolling at 1280 by 800.
