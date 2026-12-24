# Story Cards

Build a recipe for Crumb, a fictional home baking guide, in the form of a phone story. Five tall photos show how a loaf is made. The visitor taps through them, lets them play, or picks a step from the written list beside them.

## Composition

Three parts in a row on wide screens: the headline and play button on the left, the tall story card in the middle, and the list of steps on the right. The card is 9:16 and about 80% of the height of the screen. It has five progress bars at the top and one short instruction at the bottom. On phones the order is headline, card and list, and the card takes the full width.

## Art direction

A pale mint field with very dark green text, so the warm browns of the bread stand out. Set everything in Rubik, 800 for the headline with tight spacing. The card has 24px corners. White text on the photo sits on a dark fade at its lower edge. No phone frame, avatar or fake interface.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#b3e5ce` bg (page background, fills)
- `#002117` ink (text, fills, hover)
- `#204c3e` soft (text, hover)
- `#86b7a3` line (lines)
- `#fdfcf7` white (text, fills, focus ring)
- `#fdfdf8 at 42%` rail (fills)
- `#30271f` wait (fills)
- `#090602 at 90%` shade (fills)
- `#090502 at 55%` top (fills)
- `#000000 at 0%` clear (fills)
- `#002117` focus (focus ring)

**Type and sizes**

- Largest words ("A loaf in five steps") at 1440px wide: Rubik, 82.2px, weight 800, line height 0.92, letter spacing -0.055em. At 390px wide: 44px.
- Body text: Rubik, 19px, weight 400, line height 1.4, letter spacing 0, in `#204c3e`.
- Main button "Play the recipe": 56px tall, corners 28px, side padding 28px, 18px at weight 500, `#fdfcf7` on `#002117`.

## Interaction

The right two thirds of the card go forward and the left third goes back. Play gives every step five seconds while its bar fills. Holding a finger on the card pauses it, and letting go carries on. The last step stops and the button offers to play again. A new photo wipes in from the side you are moving to.

## Accessibility and fallbacks

Nothing plays until the visitor asks. The tap zones are real buttons with names, and the arrow keys work on the card. The list is made of buttons with `aria-current` on the open step. The instruction is announced when it changes by hand. Reduced motion changes photos at once. With scripting off, all five steps are printed in the list.

## Content

Headline: "A loaf in five steps." Five steps with a name, an honest time and one sentence: mix, shape, score, bake and cut. Quantities and temperatures must work in a real kitchen. Credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Rubik comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `st` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The bars, the photo and the list always agree.
- Holding pauses, and a hold is never taken for a tap.
- It stops at the last step.
- Text over every photo reaches 4.5 to 1.
- The recipe can be followed from the list alone.
