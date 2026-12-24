# Scroll Stack

Build a stack of wide photo cards for Slowline, a fictional guide to scenic train journeys. As the page scrolls, each card pins near the top and the next one slides over it. Only the title strip of each covered card stays visible, so the finished pile reads as a list.

## Composition

A headline and one sentence at the top, then five full-width cards inside a container of 1360px. Each card has a title strip of 60px with the name on the left and the duration on the right. A landscape photo fills the rest, with one sentence and a link at its bottom left. Card number one pins at the top edge and each later card pins 60px lower. The card height is the screen height minus the strips, so the last card always fits.

## Art direction

A signal red field with white text, and white title strips with near-black text, like station signs. Set everything in Archivo: wide and bold for names, normal width for text. Photos are sharp and full of colour. Corners are square. Use no shadow: a thin red line between strips is enough.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#b31319` bg (page background, fills, shadow)
- `#fffaf9` ink (text, fills)
- `#180f0e` dark (text)
- `#60514f` soft (text)
- `#7c2621` wait (fills)
- `#090504 at 82%` shade (fills)
- `#000000 at 0%` clear (fills)
- `#fffaf9` focus (focus ring)

**Type and sizes**

- Largest words ("Five trains worth going slow for") at 1440px wide: Archivo, 85.1px, weight 700, width 110%, line height 0.96, letter spacing -0.045em. At 390px wide: 40px.
- Body text: Archivo, 19px, weight 400, line height 1.4, letter spacing 0, in `#fffaf9`.

## Interaction

Pinning uses `position: sticky`, with no scroll capture. While a card arrives, its photo settles from 114% to full size. The name in each strip is a button that scrolls to that journey, forward or back. The strip of the current card is marked.

## Accessibility and fallbacks

Cards are a list with a real heading in each strip. The current one carries `aria-current`. Focus is always visible on the strips. Reduced motion removes the photo zoom and the smooth scroll but keeps the stack. With scripting off, the stack still works and the names are plain headings.

## Content

Headline: "Five trains worth going slow for." Five invented journeys, each with a name, a duration, one sentence about the view and a link with its own name. Say that the journeys are samples and credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Archivo comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ss` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Every pinned strip shows its whole name and duration.
- The last card is fully visible when it pins, at 1280 by 800 and at 390 by 844.
- Pressing a name goes to the right card from both directions.
- Scrolling is never captured or slowed.
- Every photographer is credited.
