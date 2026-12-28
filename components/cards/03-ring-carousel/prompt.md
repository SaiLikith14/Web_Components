# Ring Carousel

Build a 3D product carousel for Fourlegs, a fictional chair shop. Eight photo cards stand in a ring and the visitor looks at them from inside it, so the cards at the sides are closer and curve round. Spin the ring and it settles on one chair, whose name and price appear below.

## Composition

One full-height screen in four rows: a centred headline, the ring, a row with the chair name, price, description and an Add to bag button between two round arrow buttons, with room under it for a link to the bag, then the photo credits. The ring uses the full width of the section and is cut at its edges. The front card is about 21% of the width, at a 5 by 7 ratio. On phones the front card is 70% of the width and its neighbours show at both sides.

## Art direction

A deep teal background close in tone to the darker photos, near-white text and one orange for the button and focus. Set the headline and chair names in Unbounded and the rest in Figtree. Cards have 20px corners. Use one chair per photo against a plain coloured wall. Cards get only a little darker as they turn away from the front, so every chair can be seen.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#002828` field (page background, fills)
- `#001616` deep (fills)
- `#eff7f6` white (text, hover)
- `#a9c4c2` muted (text)
- `#527a7a` line (lines)
- `#fd8637` orange (focus ring, hover, fills)
- `#001616` ink (hover, text)

**Type and sizes**

- Largest words ("Take one for a spin") at 1440px wide: Unbounded, 52px, weight 700, line height 1.05, letter spacing -0.03em. At 390px wide: 28px.
- Body text: Figtree, 14px, weight 400, line height 1.45, letter spacing 0, in `#a9c4c2`.
- Main button "Add to bag": 48px tall, corners 999px, side padding 28px, 17px at weight 600, `#001616` on `#fd8637`.

## Interaction

Dragging turns the ring at the speed of the hand, so the front card stays under the pointer. Letting go keeps the momentum, and a damped spring settles the ring on the nearest chair. The arrow buttons and the left and right keys move one chair at a time. Place cards with `rotateY` and a negative `translateZ`, and set the perspective from the ring radius so the shape holds at every size. Fade out cards that pass beside or behind the viewer. The Add to bag button remembers which chairs were added, and takes them out again. While the bag holds something, a link under the button leads to it, with the number of chairs and the total.

## Accessibility and fallbacks

The name and price are real text in a polite live region. Only the front card is exposed to screen readers. Arrow buttons are 56px with clear labels. `touch-action: pan-y` keeps the page scrolling. Reduced motion jumps from chair to chair. Without scripting, the chairs are a row that scrolls sideways, each with its name, price and link. A photo that fails to load is tried twice more.

## Content

Headline: "Take one for a spin". It is plain text and wraps by itself. Eight chairs with short names, one descriptive phrase, a sample price and a link to their own page, all typed once in the list item of the photo; the row below the ring reads them from there. Any upright photo works, so the ring also suits shoes, lamps or bottles. Say that products and prices are samples, and credit every photographer with links to their Unsplash profile and to Unsplash.

## Dependencies

Plain HTML, CSS and JavaScript in one file. The fonts come from Google Fonts and the photos are linked from `images.unsplash.com` at a sensible size. No carousel library is needed.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React, keep pointer tracking in refs, not state, and remove listeners and observers on unmount.

## Acceptance checks

- The ring always stops with one chair facing forward.
- The front card tracks the pointer during a drag.
- Side cards never cover the headline or the buttons.
- The loop has no visible start or end.
- Whatever is added can be taken out, and the total is always right.
- The animation loop stops when the ring is at rest.
