# Expanding Strip

Build a section of six photo cards for Harrow Wildlife, a fictional nature site. The cards stand side by side like tall slivers. One is always open and wide, and choosing another makes it open while the rest slide aside. The faces do the work, so the layout stays quiet around them.

## Composition

A headline on the left and one sentence on the right share a row, capped at 1360px. Under them, six cards fill the width at 60% of the screen height. The open card takes all the space left after five closed cards of about 100px each, with 12px gaps. Closed cards show their name running upward at the bottom. The open card shows a large name, one fact and one light button that leads to the page of that animal, in its lower left corner. Below 768px the strip turns on its side: cards stack, closed ones are 64px bars with the name on the left, and the open one is a tall picture.

## Art direction

A warm near-black background, bone text, no accent colour. The button in the open card is solid bone with dark text. Set everything in Schibsted Grotesk: 700 for the headline and names, 400 for the rest. Cards have 20px corners. Use close portraits in warm light with dark surroundings, and crop every closed sliver so an eye is showing. Put a dark fade inside the picture behind any text.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#130f0a` night (page background, fills)
- `#2b251f` panel (fills)
- `#f3eee3` bone (text, focus ring, hover)
- `#b8b0a3` muted (text)
- `#090502 at 82%` shade (fills, hover)
- `#000000 at 0%` clear (fills)

**Type and sizes**

- Largest words ("Six faces to know") at 1440px wide: Schibsted Grotesk, 80px, weight 700, line height 0.98, letter spacing -0.04em. At 390px wide: 40px.
- Body text: Schibsted Grotesk, 18px, weight 400, line height 1.45, letter spacing 0, in `#b8b0a3`.

## Interaction

Clicking a card opens it. With a mouse, resting on a card for about 110ms opens it too, so a quick pass across the strip does not set everything moving. Left, right, up and down arrow keys step through the cards. Make every card as wide as an open one and position it with `transform`, then cut it to size with `clip-path`. Never animate width. The picture slides inside its frame so the closed crop stays on the face. The movement takes 640ms with a soft finish.

## Accessibility and fallbacks

Each card holds a real button with the animal name and `aria-expanded`. The link lies above that button and can only be reached while its card is open. Focus is a clear 3px outline inside the card. Every photo has a description. With reduced motion, cards change state at once. Without scripting, the section is a plain wrapping grid of six cards with every name and fact readable. A photo that fails to load is tried twice more, over a dark panel colour.

## Content

Headline: "Six faces to know". Animals: lion, tiger, deer, macaque, ibex, Highland cow, each with one true, general sentence and a link to its own page. The headline is plain text and wraps by itself. To make it yours, change the photo, name, sentence and link in each list item: closed cards read the name from there, and `data-focus` and `data-down` say where the face is in the photo, in percent. It also suits a team, rooms, tours or services. Credit every photographer in a small line with links to their Unsplash profile and to Unsplash.

## Dependencies

Plain HTML, CSS and JavaScript in one file. The fonts come from Google Fonts and the photos are linked from `images.unsplash.com` at a sensible size. No carousel library is needed.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React, keep pointer tracking in refs, not state, and remove listeners and observers on unmount.

## Acceptance checks

- One card is open at all times, and no gap appears while cards move.
- An eye or face shows in every closed sliver at 1280px and 390px.
- Nothing animates width, height, left or top.
- Names stay readable over the lightest photo.
- The open card always shows its own link, and a press on it never closes the card.
- There is no sideways scroll from 320px to 1920px.
