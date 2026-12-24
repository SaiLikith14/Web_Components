# Zoom Through

Build a call to action for Northbound, a fictional night train. The section starts as a pale page with one giant word, and the word is cut out like a window onto a photograph. Scrolling flies the visitor through a letter until the photograph fills the screen and the offer appears.

## Composition

The section is 260 percent of the screen tall, with a stage inside that sticks to the screen. At the start the word crosses the full width with one quiet line under it. At the end the photograph covers the stage, with the headline at the top left in the sky, one sentence, and the button. There is nothing else at either end.

## Art direction

Pale ice for the opening page and the real colours of the photograph for the rest: green light, blue snow, small orange windows. Bowlby One for the word and the headline, because its thick stems make a good window. Golos Text for the sentence and the button. The button is ice with night ink. A soft night shade lies behind the words only. No train drawing.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#e1f2f3` bg (page background, fills, text)
- `#001927` ink (text, fills)
- `#f6fcfc` mist (fills)
- `#000102` key (text)
- `#abe2d2` lift (hover)
- `#00242f` night (fills)
- `#e1f2f3` focus (focus ring)

**Type and sizes**

- Largest words ("Sleep. Wake up north.") at 1440px wide: Bowlby One, 93.8px, weight 400, line height 0.98, letter spacing -0.03em. At 390px wide: 50.7px.
- Body text: Golos Text, 23.2px, weight 500, line height 1.35, letter spacing 0, in `#e1f2f3`.
- Main button "Find a berth": 64px tall, corners 32px, side padding 36px, 20px at weight 600, `#001927` on `#e1f2f3`.

## Interaction

The word is a black text on a pale layer that uses `mix-blend-mode: screen`, so the black shows the photograph through it. Scroll progress scales the word from 1 to about 60 around the middle of a thick stem, measured from the real font, with an eased curve so the speed feels even. In the last fifth the pale layer is gone and the offer rises in. Scrolling back reverses all of it.

## Accessibility and fallbacks

The headline and the button are in the page from the start and come first for a screen reader; the giant word is hidden from it. When the button takes keyboard focus, the page scrolls to the end so it can be seen. People who ask for less motion, and pages without scripting, get only the finished scene at one screen tall. The shade keeps the words above 4.5:1 where they cross the green light.

## Content

Word: "NORTH". Headline: "Sleep. Wake up north." Line: "The night train to Tromso leaves every evening at 9.10." Button: "Find a berth". One real photo of northern lights over a fishing village, credited. The train is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Bowlby One and Golos Text come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `zt` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The zoom passes through a letter and never through a gap.
- Scrolling is never taken over or slowed.
- The button can be reached by keyboard and is visible when it has focus.
- With reduced motion the section is one screen tall.
- Nothing flickers at the moment the pale layer leaves.
