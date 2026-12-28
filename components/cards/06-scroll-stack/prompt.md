# Scroll Stack

Build a stack of wide photo cards for Slowline, a fictional guide to scenic train journeys. As the page scrolls, each card pins near the top and the next one slides over it. Only the title strip of each covered card stays visible, so the finished pile reads as a list.

## Composition

A headline and one sentence at the top, then four full-width cards inside a container of 1360px. Each card has a title strip of 60px with the name on the left and the duration on the right. A landscape photo fills the rest, with one sentence and a link at its bottom left. Card number one pins at the top edge and each later card pins 60px lower. The card height is the screen height minus the strips, so the last card always fits.

## Art direction

A signal red field with white text, and white title strips with near-black text, like station signs. Set everything in Archivo: wide and bold for names, normal width for text. Photos are sharp and full of colour. Corners are square. Use no shadow: a thin red line between strips is enough.

## Interaction

Pinning uses `position: sticky`, with no scroll capture. While a card arrives, its photo settles from 114% to full size. The name in each strip is a button that scrolls to that journey, forward or back. The strip of the current card is marked.

## Accessibility and fallbacks

Cards are a list with a real heading in each strip. The current one carries `aria-current`. Focus is always visible on the strips. Reduced motion removes the photo zoom and the smooth scroll but keeps the stack. With scripting off, the stack still works and the names are plain headings.

## Content

Headline: "Four trains worth going slow for." It is plain text and wraps by itself. Four invented journeys, each with a name, a duration, one sentence about the view and a link with its own name. Three or four cards are best, because each one costs a screen of scrolling; `--ss-count` holds the number. Any wide photo works, so the cards can also hold courses, projects or services. Say that the journeys are samples and credit the photographers.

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
