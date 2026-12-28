# Zoom Through

Build a call to action for Northbound, a fictional night train. A giant word is cut out of a pale page like a window onto a photograph. The headline, one sentence and the button sit in a band under it from the first moment. Scrolling flies the visitor through a letter until the photograph fills everything above the band.

## Composition

The section is 220 percent of the screen tall, with a stage inside that sticks to the screen. The stage has two parts. The upper part holds the photograph with the pale sheet and the word over it. The lower part is a pale band across the full width: headline and sentence on the left, button on the right. The band is there at the start, during the flight and at the end. On phones the button goes under the sentence, and the word stands on its side when that makes it much larger.

## Art direction

Pale ice for the sheet and the band, so they read as one page at the start, and the real colours of the photograph inside the word. Bowlby One for the word and the headline, because its thick stems make a good window. Golos Text for the sentence and the button. The button is night blue with ice text. No shade lies on the photograph, because no words lie on it.

## Interaction

The word is black text on a pale layer that uses `mix-blend-mode: screen`, so the black shows the photograph through it. The script fits any word or two to the space, draws it once on a hidden canvas and finds the thickest solid spot near its middle. Scroll progress scales the word around that spot until the spot is larger than the view, with an eased curve so the speed feels even. Then the sheet is hidden. Scrolling back reverses all of it.

## Accessibility and fallbacks

The headline and the button are always visible and never move, so nobody has to scroll to act. The giant word is decoration and hidden from screen readers. People who ask for less motion, and pages without scripting, get the word as a still window on a section one screen tall. Text lies on the plain band, so its contrast does not depend on the photograph.

## Content

Word: "NORTH". Headline: "Sleep. Wake up north." Line: "The night train to Tromso leaves every evening at 9.10." Button: "Find a berth". One real photo of northern lights over a fishing village, credited. The train is a sample. To use it for your own business, type one or two short words in `.zt-word`, change the headline, sentence and button in the HTML, and swap the `<img>`. Any large photo works: a dining room, a beach, a workshop.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Bowlby One and Golos Text come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `zt` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The headline, sentence and button are visible before any scrolling and stay in place to the end.
- Any word of 3 to 10 letters, or two words, fits the space and the flight passes through a letter.
- Another photograph works with no other change.
- Scrolling is never taken over or slowed.
- With reduced motion the section is one screen tall.
- Nothing flickers at the moment the pale layer leaves.
