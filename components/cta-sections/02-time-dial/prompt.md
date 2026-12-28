# Time Dial

Build a call to action for Fernway, a fictional garden designer who calls people back. Instead of a contact form, the visitor sets a time by dragging the day under a needle, and the headline itself becomes the request: "Call me tomorrow at 10.30."

## Composition

Two parts on desktop: a tall garden photo fills the right 40 percent to the edges, and the words fill the rest. The headline is large and takes two or three lines. Under it are three days to choose from. One line says to drag the ruler, right above it. The ruler runs the full width of the text part and is cut off at both sides, with a fixed needle in the middle. A phone number field and the button share the last row. On phones the photo becomes a band at the top.

## Art direction

Pale lichen green, very dark green ink, and one light leaf green for the chosen day. The photo brings the rest of the colour. Besley throughout, 500 for the headline. The ruler is thin lines only: tall for an hour, middle for a half, short for a quarter. No boxes around it.

## Interaction

The ruler covers 8am to 6pm in steps of 15 minutes. Drag it with a pointer and it follows one to one, then settles on the nearest step. A native range input lies over it, so arrow keys, Page Up and Page Down work and screen readers hear a real time. The headline and the button change with every step. The three days are the next three working days, worked out from today. Sending checks that a phone number was typed.

## Accessibility and fallbacks

The range has a label and an `aria-valuetext` such as "10.30 in the morning". The days are radio buttons. The headline is not a live region, so it does not interrupt; the range speaks for itself. Errors are linked to the field and announced. Reduced motion removes the settling slide. Vertical scrolling still works over the ruler on touch screens.

## Content

Headline: "Call me tomorrow at 10.30." Line: "Fern calls you, so there is nothing to wait on hold for." Button: "Ask Fern to call at 10.30". Hint above the ruler: "Drag the ruler until the needle is on your time." One photo of a real garden, credited. To use your own words, type over the heading. The words inside `data-day` and `data-time` follow the ruler; a plain heading without them stays as you typed it, and the button still repeats the time. Swap the `<img>` for any picture of your work: the photo stands beside the words, so any crop is fine. The working hours are two attributes on the ruler, `data-from` and `data-to`.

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
