# Product Split

Build a hero for Duebird, a fictional invoicing app. The page is split in two: words on white, and an invoice standing in a blue sky. The invoice is a sheet of paper in real 3D that folds into a paper plane along true creases, flies over both halves and comes back unfolded, stamped as paid. Everything on the sheet is read from the page, so it can just as well be a quote that comes back accepted, a booking that comes back confirmed or an order that comes back packed.

## Composition

Two halves with a hard edge. The left half holds the brand, a very large headline, one sentence and the button. The right half is sky, with the sheet in the middle and the fold control below it. The plane leaves the right half, loops over the words and goes out at the top right. On phones the words come first and the sky follows.

## Art direction

White, clear sky blue and deep navy ink, with the back of the paper in tomato red, so that every fold shows a second colour. Funnel Display for everything. The sheet is lit from the upper left and drops one clean shadow.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fafcfd` white (fills, hover, text)
- `#5fc9f4` sky (hover, fills)
- `#0c1f45` ink (text, lines, hover)
- `#42536e` soft (lines, text)
- `#ef3f2d` red
- `#0c1f45` focus (focus ring)

**Type and sizes**

- Largest words ("Get paid") at 1440px wide: Funnel Display, 156.8px, weight 800, line height 0.92, letter spacing -0.055em. At 390px wide: 85.7px.
- Body text: Funnel Display, 24px, weight 500, line height 1.25, letter spacing -0.015em, in `#0c1f45`.
- Main button "Send a free invoice": 60px tall, corners 8px, side padding 32px, 20px at weight 700, `#fafcfd` on `#0c1f45`. Full width on phones.

## Interaction

A slider folds and unfolds the sheet by hand through four steps: corners in, corners in again, middle down, wings out. "Throw it" finishes the fold and lets it fly. After a moment it returns, opens and shows the stamp, and the button offers the next invoice. The sheet leans a little towards the pointer.

## Accessibility and fallbacks

The headline is a real h1. The slider has a name and says which step it is on. The result is announced in a status line. The same invoice exists as text for screen readers, and is shown as a plain sheet without WebGL or scripting. With reduced motion nothing flies: the invoice changes to paid at once.

## Content

Headline: "Get paid without chasing." Sentence: "Duebird keeps flying back until the invoice is paid." Button: "Send a free invoice". Three sample invoices with fictional clients. Say that the clients and amounts are samples. To use your own words, type plain text over the heading, and change the three sheets in the HTML: a title and a number, two short facts, two lines with a price, a total and a last line. The stamp, the note before the throw, the note after it and the button for the next sheet are the attributes "data-stamp", "data-ask", "data-done" and "data-next" of each sheet. Long words are set smaller, never cut. No photo is needed.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Funnel Display comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `dbd` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- At every point of the slider the sheet is one piece of paper: no gaps, no stretching.
- The back of the paper is red and the front carries the invoice, also when folded.
- The plane points along its path and leans into its turns.
- Nothing is drawn while nothing moves.
- The headline, sentence and button are visible at 1280 by 800, and nothing covers them at rest.
