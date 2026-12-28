# Bottom Bar

Build a docked call to action for Spoke, a fictional bike insurer. It is a slim bar at the bottom of the screen that opens upward into a small quote. It is fixed to the screen, so it follows the visitor down the whole page. It is polite: it never opens by itself, never blocks the page, and goes away when it is told to. A short headline beside a photograph stands in for the page behind it.

## Composition

The bar is as wide as the page and 88px tall: the offer on the left in one line, the button on the right and a small close button at the far end. Opened, it grows to about half the screen, with the price in giant type on the left and the slider, the choice of cover and the button on the right. Put away, only a small tab is left at the bottom right. On phones the bar has two lines and the open panel stacks.

## Art direction

Cobalt blue with white text for the bar, and one warm yellow for the main button. The page behind is warm peach with a photograph of a cyclist against a low sun. Mona Sans, 800 and wide for the price, 600 for controls. The top corners of the bar are rounded and nothing else is. No blurred glass, no pulsing, no bell, no badge.

## Interaction

The button "See my price" opens the bar; the panel slides up in 360ms. The slider sets the value of the bike from $200 to $6,000, and the price follows: $2 a month plus 0.6 percent of the value, and half as much again with crash cover. The button repeats the price: "Cover it for $8 a month". Escape closes the panel. Putting the bar away leaves the tab, and the choice can be remembered by the page that uses it.

## Accessibility and fallbacks

The bar is a labelled region, not a dialog, so the page stays usable. The opening button has `aria-expanded`, focus moves to the slider when it opens and back when it closes. The slider speaks its value in dollars. The closed panel is really hidden. The page gets space at its foot, so the bar never hides the last line: once the sample page is deleted, the section itself is an empty strip as tall as the bar. Reduced motion opens it without the slide.

## Content

Page: "Ride it like you own it." Bar: "Bike stolen? Get it back or get it paid." with "Theft cover from $3 a month". Buttons: "See my price", "Cover it for $8 a month". The lowest price in the bar is worked out from the same rule as the slider, so the two always agree. Prices are samples and not an insurance offer. To use it, put the section last in your page, delete the marked sample page inside it, and type over the words. Change the rule in `cost()` for your own prices, or delete the panel and let the button lead to your own page. It suits a clinic, a software trial, a shop or a trade.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Mona Sans comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `bo` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The bar stays at the foot of the screen while the page scrolls, and works with the sample page deleted.
- The price matches the rule for every value, and the lowest price is the one in the bar.
- Escape and the close button both return focus to where it was.
- The bar can be put away and brought back.
- Nothing opens by itself.
- The headline of the page stays visible while the bar is closed.
