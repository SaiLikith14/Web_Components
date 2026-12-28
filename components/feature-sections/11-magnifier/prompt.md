# Magnifier

Build a feature section for Ninefold, a fictional knitwear maker. Its features are details you can only see up close, so the section gives visitors a magnifier. They pass it over a photo of three jumpers, and the text explains the knit under the glass. It should feel like standing at the counter with the maker.

## Composition

Two columns. The left one, a third of the width, is a solid panel with the headline at the top, the name, the explanation, the price and a shop button of the current jumper in the middle, and three buttons at the bottom. The right two thirds are the photo, edge to edge. On phones the photo comes after the headline in a square frame.

## Art direction

Very dark brown panel with warm ivory text, taken from the darkest wool. Wittgenstein, a sharp serif, at 500 for the headline and 400 for text. The glass is a circle of 280px with a 6px ivory rim and nothing else: no handle, no shine, no shadow. The shop button is solid ivory with dark text and names the jumper you are on.

## Interaction

With a mouse the glass follows the pointer over the photo. By touch it is dragged by the glass itself, so the page can still scroll. With the keyboard, arrow keys move it in steps of 24px. The photo inside the glass is the same photo at 2.6 times the size, kept in line with the one behind it. Crossing from one jumper to another changes the text, the price and the shop button together.

## Accessibility and fallbacks

The glass is a button with a label that explains the arrow keys. The three buttons move it to each jumper, so nothing depends on dragging. The explanation is a polite live region and only changes when the jumper changes. Reduced motion places the glass at once. With scripting off, the photo and all three jumpers, with their prices and buttons, are shown without the glass.

## Content

Headline: "Look closer. We did." Three jumpers with a name, a stitch and one sentence each. Each has a price and a button, "Shop the mustard" and so on. The brand and the prices are samples. To make it yours, change the src of both img elements to your own photo, and type over the articles in the HTML. On each article, data-to says where that item ends across the photo and data-at where its button puts the glass, as fractions of the photo. One item is enough: then give it data-to="1" and the row of buttons hides itself.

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
- The price and the button always belong to the jumper under the glass.
