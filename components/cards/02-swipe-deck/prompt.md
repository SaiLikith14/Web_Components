# Swipe Deck

Build a trip picker for Farther, a fictional mountain travel company. Trips sit in a deck of large photo cards. Drag the top one right to keep it or left to skip it, and the kept trips line up as a shortlist beside the deck.

## Composition

Two equal columns capped at 1200px. On the left: a very large headline, one sentence, and the shortlist under its own small heading. As soon as one trip is kept, a lime button to send the shortlist appears under it. On the right: the deck, 400px wide at a 4 by 5 ratio, with three buttons below it: Skip, Undo and Keep. The next three cards show behind the top one, each a little smaller, higher and tilted another way. Below 900px the order is headline, deck, buttons, shortlist.

## Art direction

A flat sky-blue background, deep navy text, white buttons and one navy button for Keep. The button that sends the shortlist has the lime of the Keep stamp. The Keep stamp is lime and the Skip stamp is warm orange. Set everything in Gabarito, 800 for the headline and trip names. Cards have 28px corners and one soft navy shadow. Photos fill the whole card, with a dark fade at the bottom for the name, length and price.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#84d4f4` field (page background, fills)
- `#091f3b` ink (text, focus ring, hover)
- `#213d59` soft (text, fills)
- `#579cbc` line (lines)
- `#f9fcfe` white (fills, text, hover)
- `#d0eb3b` keep (fills, hover)
- `#fc7756` skip (fills)
- `#020a1b at 86%` shade (fills)
- `#000000 at 0%` clear (fills)
- `#091f3b at 32%` shadow (shadow)

**Type and sizes**

- Largest words ("Where next?") at 1440px wide: Gabarito, 112px, weight 800, line height 0.88, letter spacing -0.045em. At 390px wide: 58.5px.
- Body text: Gabarito, 20px, weight 400, line height 1.4, letter spacing 0, in `#213d59`.
- Main button "Skip": 56px tall, corners 999px, side padding 28px, 18px at weight 700, `#091f3b` on `#f9fcfe`.

## Interaction

The top card follows the pointer one to one and tilts as it moves. A stamp fades in to show what letting go will do. Past 110px, or on a quick flick, the card flies off that side and the next one springs forward. Short of that it returns. The three buttons do the same jobs, and left and right arrow keys work while a button has focus. Undo brings back the last card. When the deck is empty, a dashed frame says how many were kept and offers to start again. The send button says how many trips are picked, and leaves when nothing is kept.

## Accessibility and fallbacks

Buttons are the full alternative to dragging. A hidden status message names the card just sorted and the one that comes next. Cards behind the top one are inert. `touch-action: pan-y` keeps the page scrolling on phones. Reduced motion removes the flight. Without scripting, the deck is a row of cards that scrolls sideways, with one link to ask about a trip. A photo that fails to load is tried twice more.

## Content

Headline: "Where next?". It is plain text and wraps by itself. Six trips, each with a real place, a length and a sample price, typed once on their card; the shortlist reads the name and photo from there. Any upright photo works, so the deck can also hold pets, flats or outfits. Say that trips and prices are samples, and credit every photographer with links to their Unsplash profile and to Unsplash.

## Dependencies

Plain HTML, CSS and JavaScript in one file. The fonts come from Google Fonts and the photos are linked from `images.unsplash.com` at a sensible size. No carousel library is needed.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React, keep pointer tracking in refs, not state, and remove listeners and observers on unmount.

## Acceptance checks

- Dragging and the buttons always give the same result.
- Undo works all the way back to the first card, including from the empty state.
- The shortlist order matches the deck.
- The button to send the shortlist shows as soon as something is kept, and never before.
- Vertical page scrolling still works when a finger starts on a card.
- There is no sideways scroll while a card flies off.
