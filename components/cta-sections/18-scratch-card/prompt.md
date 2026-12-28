# Scratch Card

Build a call to action for Dough Club, a fictional pizza place with a standing Tuesday offer. A scratch-off foil lies over the photo, and somebody has already scratched the offer clear, with a slice of pizza beside it. Rubbing off the rest is purely for fun. The section says openly that everyone gets the same offer, so the game is never a trick.

## Composition

Two halves. On the left are the headline, one sentence and the actions. On the right the scratch area fills the full height to the edge of the page. Under the foil is a photograph of a whole pizza with the offer set over it in giant type. On phones the scratch area comes second, nearly square, with the offer at its top so it shows on the first screen.

## Art direction

Fresh basil green, tomato red foil and cream text. The pizza photograph sits on its own pale ground. Paytone One for the headline and the offer, Golos Text for the rest. The foil is flat tomato with the words "Scratch here" repeated quietly over it, one shade darker, like a printed card. No silver gradient, no coins, no confetti.

## Interaction

The foil starts with a few rough strokes missing: over the offer, and across the photo next to it. Dragging rubs out more with a wide, uneven brush, and quick movements leave no gaps. When about two thirds are gone, the rest fades out by itself. The main button is "Order for Tuesday" at all times. The quiet second action is "Clear the foil", which suits a keyboard, and then "Put the foil back". On a phone, rubbing sideways scratches and swiping up or down still scrolls the page.

## Accessibility and fallbacks

The offer is written in the page as text and can be read by everyone from the start. A button does the same as scratching, so no fine movement is needed. The canvas is hidden from screen readers. Reduced motion removes the fade. With scripting off there is no foil and the offer is simply there. The text has at least 4.5:1 contrast on its own block.

## Content

Headline: "Something good is under here." Line: "Everyone gets the same one, so scratch for fun." Offer: "Two for one on Tuesday". Buttons: "Order for Tuesday", "Clear the foil". One real photograph of a pepperoni pizza, credited. The offer is a sample. To use your own, type over the headline, the offer and the button, and swap the `<img>`; the strokes that are already missing follow the size of your offer. The words printed on the foil are in `data-print`. Never fake chances or a timer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Paytone One and Golos Text come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sk` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The offer, part of the photo and the order button are visible before anyone scratches.
- Scratching follows the pointer without gaps.
- The rest clears by itself at about two thirds.
- The foil redraws correctly when the window changes size.
- The page says that everyone gets the same offer.
