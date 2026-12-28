# Feature Switches

Build a feature section for Handwork Hall, a fictional craft school. Four real switches stand beside a wall of twelve classes. Turning one on takes away what does not fit, the photos that are left grow to fill the wall, and one giant number shows how many remain. Visitors go from everything to the one for them in a few presses.

## Composition

Two columns. The left one, five parts of twelve, holds the headline, the giant count, four switch rows and the main button. The right one, seven parts, is a white wall of photos to the top, right and bottom edges: four columns for ten or more, three for five to nine, two for two to four, one for a single match. On phones the headline and the switches come first, the count stays pinned to the top of the screen, and the photos follow in two columns.

## Art direction

Bright sky blue field, ink type, white wall. Anek Latin, a variable font: extra wide at 800 for the number, normal width for everything else. Photos have square corners, with the name in bold and the time and price under them. The button is solid ink. No tags, icons or coloured labels.

## Interaction

Each switch keeps only the items that carry its tag, and several switches add up. Items slide and grow to their new places in 450ms; items that come back fade in. When nothing fits, one sentence says so. Every photo is a link to its own page.

## Accessibility and fallbacks

Every filter is a native checkbox with the switch role and its sentence in the label. The count is status text and is read as a full sentence. The wall is a list of links. Reduced motion shows the new wall at once. With scripting off, all twelve items are shown and the switches are left out.

## Content

Headline: "Find the class that fits." Twelve sample classes with a name, a day, a time and a price. Switches: "For beginners", "After work", "Under $40", "Bring a child". Button: "Book a class". To make it yours, type over the words in the HTML, give each item your own img, name and line, and write its tags in data-tags. A switch keeps the items whose tag matches its data-keep. Any number of items and switches works: jobs, homes to rent, dishes on a menu, rooms, treatments, products.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Anek Latin comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `fs` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- All sixteen combinations of switches give the right count.
- Turning a switch off brings every item back in its old place.
- Photos never overlap once they have settled.
- With no match, a sentence says what to do.
- The heading can be any plain text; the count is separate from it.
- The main button is in view without scrolling at 1280 by 800.
