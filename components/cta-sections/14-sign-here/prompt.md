# Sign Here

Build a call to action for Keep the Lido, a fictional campaign to reopen an outdoor pool. A petition asks for a signature, so the section gives the visitor a line to sign on, across the whole page, that takes real ink from a finger, a pen or a mouse.

## Composition

The headline fills the left of the top row in very heavy type, with the petition itself, two sentences, on the right. The signing area runs from edge to edge in the middle: one thick line with a cross at its start and empty space above it. Below are the printed name, an email field and the button in one row, with the small print under them. On phones the petition follows the headline and the signing area keeps a height of 200px.

## Art direction

Pale pool aqua with deep navy for text and for ink. Passion One at 700 for the headline, Kumbh Sans for the rest. The line and the cross are 4px thick. The ink is 4px, round and smooth, and a little thinner when the hand moves fast. No paper texture, no pen picture, no waves.

## Interaction

Pressing and moving draws; every stroke is smoothed through the middle points of the movement. The drawing is kept as points, so it stays sharp and in place when the window changes size. "Start again" clears it. "Type it instead" swaps the drawing area for a text field on the same line. The button checks that there is a signature, a printed name and an email address, then thanks the visitor by name.

## Accessibility and fallbacks

Typing is an equal way to sign, one press away, because drawing is impossible for some people. The canvas has a label that says how much has been drawn, and it does not trap the keyboard. Page scrolling is only held while a finger is on the line area. Errors are announced and move focus to what is missing. There is no animation.

## Content

Headline: "Sign for the lido." Petition: "Shore Road pool has been shut since last September. We ask the council to open it again by next summer." Button: "Add my signature". The small print says what the email is for. Do not show a number of signatures unless it is real. The campaign is a sample. To use it, type over the headline (a longer one gets smaller, so the form stays in view), the text, the labels and the button. Clubs can use it for a pledge, schools for a permission slip, and a workshop for a waiver. If a postcode proves more than an email, change the label and the `type` of that field.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Passion One and Kumbh Sans come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sy` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Ink follows the pointer with no gap at the start of a stroke.
- The signature survives a change of window size.
- Typing and drawing both satisfy the check.
- A signature without a valid email is not accepted, and the message says why.
- "Start again" clears the line and the message.
- The line spans the page at every width.
