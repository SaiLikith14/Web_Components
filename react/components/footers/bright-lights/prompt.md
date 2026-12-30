# Bright Lights footer

Build a footer in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The name is an old theatre sign, drawn with WebGL 2.

## Creative direction

A side street at night, just before the show. Painted steel, red enamel, warm glass. The bulbs are the only light.

## Layout

- The sign takes the full width in the upper half, on a corrugated wall with seams, bolts and a little rust.
- Below, on a dark fade: one sentence and a button at the left, links at the right, the address at the bottom. On a phone all below each other.

## Typography

Concert One for the sign, Overlock for everything else.

## The sign

- Letters are shallow trays with a worn cream edge. They throw a shadow on the wall.
- One row of bulbs follows the middle of every stroke, evenly spaced, for any name. Find the places from the distance to the edge of the letters.
- Each bulb has a brass socket, clear glass, a coiled filament and a reflection. Dark bulbs look like glass, not like grey dots.
- Light spreads from the bulbs over trays and wall, and the folds of the steel catch it.

## Interaction

Scrolling switches the letters on one by one, with a flicker. Bulbs cool slowly when they go off. When all are on, a wave runs through. Bulbs brighten near the pointer. One bulb has a loose contact.

## Accessibility

A real footer with heading, text and links that are readable at any time. With `prefers-reduced-motion` or without WebGL, show the name in big plain letters.

## Done when

- It looks like a photo of a real sign.
- It works with any name from three to ten letters.
- It holds from 320px to 1920px with a clean console.
