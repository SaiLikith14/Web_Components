# Melting Flavours

Build a full-screen carousel for Drip Drop, a fictional ice cream van. Seven photos of ice cream follow each other. The next one is poured over the last: thick sauce in its own colours runs down the screen and leaves the new photo behind it. The flavour on show has a price and a link to order it.

## Composition

The photo fills the whole section. A solid pink card in the lower left corner holds the headline, the flavour, the price, the order link and two quieter arrows. The seven flavours stand in one row on a solid strip along the bottom. On phones the photo is the upper part and the card is below it, as wide as the screen.

## Art direction

Loud summer photos on yellow, blue and pink. The card is strawberry pink with dark cherry text. The drips are smooth sauce in the soft colours of the new photo, with a bright edge like wet ice cream. Chango, a very fat face, for the headline. Varela Round for the rest.

## Interaction

A press on a flavour or an arrow changes the name, the price and the link at once and pours the next photo in about one second. Dragging sideways pours it by hand and can be stopped halfway. The photo itself is never bent: only the sauce runs, and the photo appears sharp behind it.

## Accessibility and fallbacks

The flavours are buttons and the current one is marked. The new flavour is announced. The photos have descriptions and only the one on show is read out. Reduced motion and missing WebGL swap the photo at once. Without scripting the flavours stand in a row that scrolls, each with its name, price and link.

## Content

Headline: "Eat it before it runs." It is plain text and wraps by itself. Every flavour is one list item with a photo, a name, a price and a link, and `data-short` is its word on the strip; change those and the script reads the rest from there. Any wide photo works, and the sauce takes its colours by itself, so it suits sauces, paint or drinks as well. Say that the van and the prices are samples and credit every photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Chango and Varela Round come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `mf` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The drips have different lengths and round ends.
- The new photo is sharp behind the sauce and never bent.
- The name, price and link always belong to the flavour that is poured.
- A drag can be stopped halfway and taken back.
- Text is never on top of the photo.
- Nothing is drawn while nothing runs.
