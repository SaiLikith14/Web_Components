# Slightly Off

Build a hero for Third Pull, a fictional print studio that works with three bright inks. The whole hero is one poster, printed by the page itself: a photo is split into yellow, pink and blue plates, each turned into dots at its own angle and laid on top of the others.

## Composition

The parrot fills the right side from top to bottom. The headline is very large and stands on bare paper at the left, right up to the edge of the photo but never on it, in two to four lines. The sentence and button sit under it on bare paper. The ink controls are a row at the bottom left. On phones the photo is on top and the headline crosses its lower edge.

## Art direction

Bare off-white paper and three inks: sun yellow, fluorescent pink and medium blue. Every other colour comes from ink over ink. The headline is solid pink with the blue plate slightly out of place. Boldonse for the headline, Afacad for the rest.

## Interaction

The loupe follows the pointer and enlarges the dots five times. Three switches lift one ink off the paper. A slider moves the plates out of line, from perfect to badly wrong.

## Accessibility and fallbacks

The photo has a real description and the headline is a real h1. The inks are switches with names, and the slider says its value. The loupe is extra and nothing depends on it. The page draws only when something changes. Without WebGL the plain photo and a pink headline are shown.

## Content

To use your own words, type plain text over the heading in the HTML: the script splits it into even lines and shrinks it only when it has to, and hand-made lines can be kept by wrapping each one in a span. The photo is an ordinary img: any picture with strong colours works; keep crossorigin="anonymous" when it comes from another domain, and set its crop with object-position. Sample headline: "Slightly off." Sentence: "Posters pulled by hand in three bright inks, never quite the same twice." Button: "Print my poster". Inks: Yellow, Pink, Blue. Say that it is a sample studio.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Boldonse and Afacad come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `so` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Single dots of each ink can be seen in the loupe.
- The three dot screens have different angles.
- Overlapping inks make green, orange and violet.
- The headline stays on the paper beside the photo at any length.
- The headline, sentence and button are visible at 1280 by 800.
