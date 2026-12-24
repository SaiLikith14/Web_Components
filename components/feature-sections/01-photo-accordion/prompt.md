# Photo Accordion

Build a feature section for Common Kiln, a fictional shared pottery studio. Four things that members get are written as large lines. One is open at a time, and a tall photo beside them always shows the open one. It should feel calm, tactile and easy to scan.

## Composition

Two columns. The left one, five parts of twelve, holds the headline at the top and the four lines at the bottom. The right one, seven parts, is a photo that runs to the top, right and bottom edges with no rounding. On phones the order is headline, photo in a 4:3 frame, then the lines.

## Art direction

A flat celadon glaze green as the field, with a very dark green for all text and rules. Hedvig Letters Serif for the headline and the four lines, Hedvig Letters Sans for the sentences. Rules are 1px, full width. The open and closed sign is a plus that loses its upright. No boxes, shadows or icons.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#a5d3c0` bg (page background, fills)
- `#072820` ink (text, fills)
- `#639182` line (lines)
- `#072820` focus (focus ring)

**Type and sizes**

- Largest words ("A whole studio, shared.") at 1440px wide: Hedvig Letters Serif, 79px, weight 400, line height 0.98, letter spacing -0.03em. At 390px wide: 54.6px.
- Body text: Hedvig Letters Sans, 17px, weight 400, line height 1.45, letter spacing 0, in `#072820`.

## Interaction

Pressing a line opens it and closes the one that was open. The photo for it is uncovered from the bottom upwards in 600ms with a strong ease-out. Closing a line leaves the last photo in place, so the frame is never empty.

## Accessibility and fallbacks

The lines are native details elements sharing one name, so the browser closes the others by itself, and everything works without scripting. All four photos have alt text, and hidden ones are marked aria-hidden. Focus rings are visible. Reduced motion swaps photos at once.

## Content

Headline: "A whole studio, shared." Lines: "A wheel of your own", "Glazes we have tested", "Help when it cracks", "A shelf with your name". One sentence or two for each. Link: "Book a visit". The studio is fictional.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Hedvig Letters Serif and Hedvig Letters Sans come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pa` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Only one line is open at a time.
- The photo always matches the last line opened.
- With scripting off, every line still opens.
- Nothing jumps sideways when a line opens.
- On a phone the photo sits between the headline and the lines.
