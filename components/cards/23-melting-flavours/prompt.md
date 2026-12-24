# Melting Flavours

Build a full-screen carousel for Drip Drop, a fictional ice cream van. Seven photos of ice cream follow each other. The next one is poured over the last: it runs down the screen in thick drips until it covers everything.

## Composition

The photo fills the whole section. A solid pink card in the lower left corner holds the headline, the flavour, the price and the arrows. The seven flavours stand in one row on a solid strip along the bottom. On phones the photo is the upper part and the card is below it, as wide as the screen.

## Art direction

Loud summer photos on yellow, blue and pink. The card is strawberry pink with dark cherry text. The drips take their colours from the photo and have a bright edge like wet ice cream. Chango, a very fat face, for the headline. Varela Round for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#ffa4ba` bg (page background, fills)
- `#50051b` ink (text, fills, hover)
- `#fdf3eb` milk (text, hover)
- `#50051b` focus (focus ring)

**Type and sizes**

- Largest words ("Eat it before it runs.") at 1440px wide: Chango, 46px, weight 400, line height 1.02, letter spacing -0.03em. At 390px wide: 36.7px.
- Body text: Varela Round, 14px, weight 400, line height 1.45, letter spacing 0, in `#50051b`.
- Main button "Sprinkles": 48px tall, corners 24px, side padding 12px, 17px at weight 700, `#fdf3eb` on `#50051b`.

## Interaction

A press on a flavour or an arrow pours the next photo in about one second. Dragging sideways pours it by hand and can be stopped halfway. The new photo is stretched while it runs, so it looks liquid and not cut.

## Accessibility and fallbacks

The flavours are buttons and the current one is marked. The new flavour is announced. The photos have descriptions and only the one on show is read out. Reduced motion and missing WebGL swap the photo at once. Without scripting the photos stand in a row that scrolls.

## Content

Headline: "Eat it before it runs." Seven flavours with prices. Say that the van and the prices are samples and credit every photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Chango and Varela Round come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `mf` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The drips have different lengths and round ends.
- The new photo is stretched while it runs.
- A drag can be stopped halfway and taken back.
- Text is never on top of the photo.
- Nothing is drawn while nothing runs.
