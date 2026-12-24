# Sign Here

Build a call to action for Keep the Lido, a fictional campaign to reopen an outdoor pool. A petition asks for a signature, so the section gives the visitor a line to sign on, across the whole page, that takes real ink from a finger, a pen or a mouse.

## Composition

The headline fills the left of the top row in very heavy type, with the petition itself, two sentences, on the right. The signing area runs from edge to edge in the middle: one thick line with a cross at its start and empty space above it. Below are the printed name, the button and the small print. On phones the petition follows the headline and the signing area keeps a height of 200px.

## Art direction

Pale pool aqua with deep navy for text and for ink. Passion One at 700 for the headline, Kumbh Sans for the rest. The line and the cross are 4px thick. The ink is 4px, round and smooth, and a little thinner when the hand moves fast. No paper texture, no pen picture, no waves.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#b4eaec` bg (page background, fills)
- `#022453` ink (text, fills, drawing)
- `#114081` lift (text, hover)
- `#f0fbfc` pale (fills, text)
- `#a50e15` err (lines, text)
- `#022453` focus (focus ring)

**Type and sizes**

- Largest words ("Sign for the lido.") at 1440px wide: Passion One, 187.2px, weight 700, line height 0.84, letter spacing -0.035em. At 390px wide: 89.7px.
- Body text: Kumbh Sans, 20px, weight 400, line height 1.4, letter spacing 0, in `#022453`.
- Main button "Add my signature": 60px tall, corners 8px, side padding 28px, 19px at weight 600, `#f0fbfc` on `#022453`. Full width on phones.

## Interaction

Pressing and moving draws; every stroke is smoothed through the middle points of the movement. The drawing is kept as points, so it stays sharp and in place when the window changes size. "Start again" clears it. "Type it instead" swaps the drawing area for a text field on the same line. The button checks that there is a signature and a printed name, then thanks the visitor by name.

## Accessibility and fallbacks

Typing is an equal way to sign, one press away, because drawing is impossible for some people. The canvas has a label that says how much has been drawn, and it does not trap the keyboard. Page scrolling is only held while a finger is on the line area. Errors are announced and move focus to what is missing. There is no animation.

## Content

Headline: "Sign for the lido." Petition: "Shore Road pool has been shut since last September. We ask the council to open it again by next summer." Button: "Add my signature". Do not show a number of signatures unless it is real. The campaign is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Passion One and Kumbh Sans come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sy` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Ink follows the pointer with no gap at the start of a stroke.
- The signature survives a change of window size.
- Typing and drawing both satisfy the check.
- "Start again" clears the line and the message.
- The line spans the page at every width.
