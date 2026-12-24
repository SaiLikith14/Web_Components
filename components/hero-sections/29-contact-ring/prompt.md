# Contact Ring

Build a hero for Second Look, a fictional picture agency. The headline sits in the middle of the screen, and twelve photos orbit around it on a tilted ring. The depth is real: photos at the back are hidden by the letters, and photos at the front pass before them.

## Composition

The headline is centred, a little above the middle. The ring around it is wider than the headline, higher at the back and lower at the front. The sentence and button sit bottom left, and the name of the front photo with two arrows bottom right. On phones the ring is narrower and the headline breaks in two.

## Art direction

Darkroom red, one flat colour from edge to edge, and very pale type. All other colour comes from the photos, so they must be bright and different: pink, sea blue, orange, green. Special Gothic Expanded One for the headline, Special Gothic for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#920a14` room (fills, text, hover)
- `#fbefe6` paper (text, focus ring, lines)
- `#fbefe6` focus (focus ring)

**Type and sizes**

- Largest words ("Look") at 1440px wide: Special Gothic Expanded One, 187.1px, weight 400, line height 0.92, letter spacing -0.055em. At 390px wide: 63px.
- Body text: Special Gothic, 20px, weight 500, line height 1.25, letter spacing 0, in `#fbefe6`.
- Main button "See the whole roll": 56px tall, corners 0px, side padding 28px, 17px at weight 700, `#920a14` on `#fbefe6`. Full width on phones.

## Interaction

Dragging turns the ring, and a flick keeps it turning until it slows down and stops at a photo. A click on any photo brings it round and lifts it up to the viewer. A second click, Escape or an arrow puts it back. The name and number of the front photo change as the ring turns.

## Accessibility and fallbacks

Every photo is a button with a real description. Left and right arrow keys turn the ring by one photo. The page only draws while the ring moves. With reduced motion the ring jumps to the next photo without turning. Without scripting the ring stands still.

## Content

Headline: "Look twice." Sentence: "A picture agency for ordinary days that turn out not to be." Button: "See the whole roll". Twelve photos with short names. Credit every photographer. Say that it is a sample agency.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Special Gothic Expanded One and Special Gothic come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cr` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Photos at the back are covered by the letters.
- Photos at the front cover nothing that must be read.
- A flick slows down naturally and stops with one photo in front.
- The chosen photo comes forward in full colour.
- Nothing runs once the ring stands still.
- The headline, sentence and button are visible at 1280 by 800.
