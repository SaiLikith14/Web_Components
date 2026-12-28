# Look Again

Build a hero for Many Sides, a fictional maker of silk scarves. The screen is a length of printed silk. Its pattern is made on the spot: a small piece of a flower photo is folded between mirrors into a wallpaper of stars. Every move of the mirrors gives a new cloth.

## Composition

Silk fills the whole screen. A plain ribbon runs across it from edge to edge, a little under the middle, and holds everything there is to read: the headline in one line or two, and below it the sentence, the button and three flowers to choose from. The ribbon grows upwards with the headline. Kept patterns collect in the top right corner.

## Art direction

All colour comes from the photos: violet and peach from irises, scarlet and yellow from tulips, cream and black from a dahlia. The ribbon takes one deep colour of each flower. The silk has slow folds and a soft sheen. Zen Antique for the headline, Niramit for the rest.

## Interaction

Dragging turns the mirrors sideways and slides the photo up and down, one to one, and runs on a little after a throw. Changing the flower lets the pattern open anew. The keep button puts a small square of the pattern on the ribbon; pressing the square brings it back.

## Accessibility and fallbacks

The headline is a real h1 on the plain ribbon. Flowers are radio buttons with names. A button turns the mirrors for people who do not drag. With reduced motion patterns change at once. Without WebGL or scripting the photo itself fills the screen.

## Content

Headline: "Look again. And again." Sentence: "Scarves printed from one flower and four mirrors." Button: "Print it on silk, $95". Flowers: Iris, Tulip, Dahlia. Small buttons: "Turn it" and "Keep this one". Name the photographers. Say that the price is a sample. To make it yours, type plain text in the h1 and swap the three photos: the large one makes the pattern, the small one is its button. Every photo works; data-look on it says which part is used (left, top, size, as parts of the photo).

## Dependencies

Plain HTML, CSS and JavaScript in one file. Zen Antique and Niramit come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `kal` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The pattern has no visible seam anywhere.
- The cloth has folds that also bend the pattern.
- A kept pattern comes back exactly.
- Any headline typed in the h1 stays on the plain ribbon, and the ribbon grows with it.
- The headline, the sentence and the button are visible at 1280 by 800.
