# Time Dial

Build a call to action for Fernway, a fictional garden designer who calls people back. Instead of a contact form, the visitor sets a time by dragging the day under a needle, and the headline itself becomes the request: "Call me tomorrow at 10.30."

## Composition

Two parts on desktop: a tall garden photo fills the right 40 percent to the edges, and the words fill the rest. The headline is large and takes two or three lines. Under it are three days to choose from. The ruler runs the full width of the text part and is cut off at both sides, with a fixed needle in the middle. A phone number field and the button share the last row. On phones the photo becomes a band at the top.

## Art direction

Pale lichen green, very dark green ink, and one light leaf green for the chosen day. The photo brings the rest of the colour. Besley throughout, 500 for the headline. The ruler is thin lines only: tall for an hour, middle for a half, short for a quarter. No boxes around it.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#e5efda` bg (page background, fills)
- `#0d2814` ink (text, lines, fills)
- `#3c5841` soft (fills, hover, text)
- `#b2db7c` leaf (hover)
- `#f8fcf3` paper (fills, text)
- `#9b1f1b` err (fills, lines, text)
- `#0d2814` focus (focus ring)

**Type and sizes**

- Largest words ("Call me tomorrow at 10.30.") at 1440px wide: Besley, 91.2px, weight 500, line height 0.98, letter spacing -0.04em. At 390px wide: 48.8px.
- Body text: Besley, 20px, weight 400, line height 1.45, letter spacing 0, in `#0d2814`.
- Main button "Ask Fern to call at 10.30": 60px tall, corners 12px, side padding 24px, 18px at weight 600, `#f8fcf3` on `#0d2814`. Full width on phones.

## Interaction

The ruler covers 8am to 6pm in steps of 15 minutes. Drag it with a pointer and it follows one to one, then settles on the nearest step. A native range input lies over it, so arrow keys, Page Up and Page Down work and screen readers hear a real time. The headline and the button change with every step. The three days are the next three working days, worked out from today. Sending checks that a phone number was typed.

## Accessibility and fallbacks

The range has a label and an `aria-valuetext` such as "10.30 in the morning". The days are radio buttons. The headline is not a live region, so it does not interrupt; the range speaks for itself. Errors are linked to the field and announced. Reduced motion removes the settling slide. Vertical scrolling still works over the ruler on touch screens.

## Content

Headline: "Call me tomorrow at 10.30." Line: "Fern calls you, so there is nothing to wait on hold for." Button: "Ask Fern to call at 10.30". Hint under the ruler: "Drag the day". One photo of a real garden, credited.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Besley comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ti` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The headline, the button and the range always show the same time.
- The ruler stops at 8am and 6pm.
- Weekends are never offered.
- An empty phone field gives a clear message and takes focus.
- The headline does not jump in height between common times at 1280px.
