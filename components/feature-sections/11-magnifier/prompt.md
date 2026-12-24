# Magnifier

Build a feature section for Ninefold, a fictional knitwear maker. Its features are details you can only see up close, so the section gives visitors a magnifier. They pass it over a photo of three jumpers, and the text explains the knit under the glass. It should feel like standing at the counter with the maker.

## Composition

Two columns. The left one, a third of the width, is a solid panel with the headline at the top, the name and explanation of the current jumper in the middle, and three buttons at the bottom. The right two thirds are the photo, edge to edge. On phones the photo comes after the headline in a square frame.

## Art direction

Very dark brown panel with warm ivory text, taken from the darkest wool. Wittgenstein, a sharp serif, at 500 for the headline and 400 for text. The glass is a circle of 280px with a 6px ivory rim and nothing else: no handle, no shine, no shadow.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#281910` bg (page background, fills)
- `#f3ead9` ink (text, lines)
- `#675040` line (lines, fills)
- `#3f2b20` over (hover)
- `#f3ead9` focus (focus ring)

**Type and sizes**

- Largest words ("Look closer. We did.") at 1440px wide: Wittgenstein, 64.6px, weight 500, line height 0.98, letter spacing -0.04em. At 390px wide: 50.7px.
- Body text: Wittgenstein, 18px, weight 400, line height 1.5, letter spacing 0, in `#f3ead9`.

## Interaction

With a mouse the glass follows the pointer over the photo. By touch it is dragged by the glass itself, so the page can still scroll. With the keyboard, arrow keys move it in steps of 24px. The photo inside the glass is the same photo at 2.6 times the size, kept in line with the one behind it. Crossing from one jumper to another changes the text.

## Accessibility and fallbacks

The glass is a button with a label that explains the arrow keys. The three buttons move it to each jumper, so nothing depends on dragging. The explanation is a polite live region and only changes when the jumper changes. Reduced motion places the glass at once. With scripting off, the photo and all text are shown without the glass.

## Content

Headline: "Look closer. We did." Three jumpers with a name, a stitch and one sentence each. The brand is fictional. The borders between the jumpers are given as fractions of the photo and must be set again for a new photo.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Wittgenstein comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `mg` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The picture in the glass always lines up with the photo behind it.
- The text matches the jumper under the middle of the glass.
- The glass never leaves the photo.
- The page scrolls normally when a finger starts outside the glass.
- Resizing the window keeps the glass in the right place.
