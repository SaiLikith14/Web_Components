# Terminal Sitemap footer

Build a footer for Patchwork, a fictional developer tool, that is a working terminal pane. The site map is printed as the output of `ls ./site` and `ls ./elsewhere`, the address as `cat contact.txt`, and every name is a real link. Under it sits a live prompt with a blinking block caret: type the name of any page to open it. Warm amber on dark brown; monospace is right here because the product is a command line.

## Composition

- Container capped at 1200px and centred.
- Desktop (1024px and up): two columns, 4 to 8. Left: the lowercase wordmark, a one-line tagline and the solid “Install patchwork” button, with the legal lines at the bottom of the column. Right: the pane.
- Tablet and mobile: one column in the order wordmark, button, pane, legal; the listings drop from four columns to two.
- Inside the pane: eight directory links ending in a slash, four file links, the email and the postal address, the output area, then the prompt.

## Art direction

- Dark brown field, a slightly lighter pane, amber text and links, dim amber for the prompt sign and the files, a warm red-orange for the error line.
- JetBrains Mono at 400, 500 and 700. The input is 16px so phones do not zoom.
- The pane has a 1px border and an 8px radius. No title bar, no traffic lights, no glow, no scanlines.
- Hover on a link is an instant inverse: amber fill, dark text.

## Interaction

- Every link name is a command: `docs`, `cd guides/` and `github` open that page. `help` lists the extra commands, `changelog` prints three sample releases, `top` scrolls up, `clear` empties the output. Each run first repeats what was typed.
- Anything else prints “There is no page called “xyz”. Type help to see what works.”
- Tab completes a name, or lists the candidates; on an empty prompt Tab moves the focus on, so nobody is trapped. Up and Down recall earlier lines.
- The output keeps the last three entries, so the footer never grows without end.
- The caret is a 1ch block moved by `transform` to the cursor position. It blinks only while focused and holds still while typing.

## Accessibility and fallbacks

- Both listings are labelled `<nav>` elements. The input has a hidden label; the output is `role="log"`.
- Links, button and input show an instant 2px outline and are at least 44px tall.
- Reduced motion: no blinking, and `top` jumps.
- Without JavaScript every link, the address and the button work; the prompt is hidden.

## Content

- Your own words: change the links in the two lists and the script learns the new names by itself. The texts the prompt prints sit in `<template data-cmd="…" data-what="…">` elements in the HTML; copy one to add a command. The footer has no photo.
- The releases are marked “Sample changelog”. The address, email and link targets are samples.

## Dependencies

Google Fonts: JetBrains Mono (400, 500, 700). No libraries.

## Integrating into an existing codebase

- Plain HTML: paste the markup, the CSS and the script; delete the sample page.
- React or Next.js: a client component; build the command list from the same array that renders the links; keep entries and history in state.
- Vue: the same with `ref()` state.
- Map amber to your accent and the two browns to dark surfaces; keep every selector under `.ts`.

## Acceptance checks

- Typing `guides` and Enter opens the guides link; `help`, `changelog`, `top` and `clear` work.
- An unknown word prints the friendly error.
- Tab turns `plu` into `plugins`; Tab on an empty prompt moves on.
- A new link in the list can be typed at once.
- With JavaScript off, all links and the address show.
