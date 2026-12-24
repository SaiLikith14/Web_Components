# Side B

Build a hero for Slow Motion Records, a fictional record shop. A giant record fills the right side and hangs off the screen. It behaves like the real thing: it turns, catches the light in its grooves, and can be stopped and scratched by hand. The music is made by the page itself.

## Composition

The record is larger than the screen is tall and is cut off at the right and at the bottom. The headline stands on the left in three short lines and just touches it. The sentence, the button and the player controls are under the headline. On phones the record rises from the bottom edge, half hidden.

## Art direction

Warm apricot page, a black record with a tomato red label, and dark brown type. The only light effects are the long soft highlights that real grooves make. Sansita Black for the headline, Kanit for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f9b87f` page (fills)
- `#341a10` ink (text, lines, hover)
- `#15100f` vinyl (fills)
- `#db3a25` label (fills)
- `#fbedd5` cream (hover, text)
- `#341a10` focus (focus ring)

**Type and sizes**

- Largest words ("Play") at 1440px wide: Sansita, 181.6px, weight 900, line height 0.84, letter spacing -0.035em. At 390px wide: 84px.
- Body text: Kanit, 20px, weight 400, line height 1.35, letter spacing 0, in `#341a10`.
- Main button "Dig the crates": 60px tall, corners 30px, side padding 32px, 19px at weight 600, `#fbedd5` on `#341a10`. Full width on phones.

## Interaction

The record turns at 33 or 45. A press stops it under the hand; dragging turns it either way; letting go lets the motor pull it back to speed. With the sound on, a short original loop plays through the record, so slowing, stopping and scratching can all be heard. "Stop" lifts the power and the record runs out slowly.

## Accessibility and fallbacks

Sound is off until it is turned on. The record can be stopped with a button, and it stops off screen. All controls are buttons with a clear state. With reduced motion the record stands still until it is started. Without WebGL a plain black disc is shown.

## Content

Headline: "Play side B first." Sentence: "Second hand records, cleaned, tested and played at least once by us." Button: "Dig the crates". Controls: Stop, 33, 45, Sound. Label text: "Slow Motion, side B". Say that it is a sample shop.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Sansita and Kanit come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sb` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The highlights stay in place while the grooves and label turn.
- Dragging backwards plays the music backwards.
- After letting go the record returns to speed in under a second.
- No sound before the visitor asks for it.
- The headline, sentence and button are visible at 1280 by 800.
