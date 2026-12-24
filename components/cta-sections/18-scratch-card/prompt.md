# Scratch Card

Build a call to action for Dough Club, a fictional pizza place with a standing Tuesday offer. The offer is under a scratch-off foil, purely for fun. The section says openly that everyone gets the same offer, so the game is never a trick.

## Composition

Two halves. On the left are the headline, one sentence and the actions. On the right the scratch area fills the full height to the edge of the page. Under the foil is a photograph of a whole pizza with the offer set over it in giant type. On phones the scratch area comes second and is nearly square.

## Art direction

Fresh basil green, tomato red foil and cream text. The pizza photograph sits on its own pale ground. Paytone One for the headline and the offer, Golos Text for the rest. The foil is flat tomato with the words "Scratch here" repeated over it in a slightly darker red, like a printed card. No silver gradient, no coins, no confetti.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#1c5f2c` bg (page background, fills)
- `#faf5e3` ink (text, fills)
- `#072610` deep (text)
- `#ede2b5` lift (hover, fills)
- `#e5462c` foil
- `#ca2e1a` print
- `#faf5e3` focus (focus ring)

**Type and sizes**

- Largest words ("Something good is under here.") at 1440px wide: Paytone One, 90.9px, weight 400, line height 0.98, letter spacing -0.035em. At 390px wide: 50.7px.
- Body text: Golos Text, 22px, weight 500, line height 1.35, letter spacing 0, in `#faf5e3`.
- Main button "Just show me": 64px tall, corners 32px, side padding 32px, 20px at weight 600, `#072610` on `#faf5e3`. Full width on phones.

## Interaction

Dragging rubs out the foil with a wide, uneven brush, and quick movements leave no gaps. When about 45 percent is gone, the rest fades out by itself. "Just show me" clears it at once and suits a keyboard. After that the button changes to "Order for Tuesday" and the second action becomes "Put the foil back". On a phone the page does not scroll while the finger is on the foil.

## Accessibility and fallbacks

The offer is written in the page as text and is announced when it is revealed. A button does the same as scratching, so no fine movement is needed. The canvas is hidden from screen readers. Reduced motion removes the fade. With scripting off there is no foil and the offer is simply there. The text has at least 4.5:1 contrast on its own block.

## Content

Headline: "Something good is under here." Line: "Everyone gets the same one, so scratch for fun." Offer: "Two for one on Tuesday". Buttons: "Just show me", "Order for Tuesday". One real photograph of a pepperoni pizza, credited. The offer is a sample. Never fake chances or a timer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Paytone One and Golos Text come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sk` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Scratching follows the pointer without gaps.
- The rest clears by itself at about 45 percent.
- The button reveals the offer without any scratching.
- The foil redraws correctly when the window changes size.
- The page says that everyone gets the same offer.
