# Compare Cards

Build a comparison for Two Wheels Good, a fictional bike shop. Two bikes stand head to head in large photos that touch in the middle. Each side can be swapped for any of the six bikes. Below them the numbers are compared, with the difference said in words.

## Composition

A headline at the top. Under it the two photos fill the full width, half each, with no gap. Each photo carries one solid link to view that bike. Below each photo is a row of six small photos to choose from, with the name under each. Then come four rows in three columns: the value on the left, the difference in the middle and the value on the right. On phones the photos stay side by side, the link stands under its photo, and the choices are two rows of three.

## Art direction

An acid lime field with black text. The photos show bikes against coloured walls, so the pair always makes a strong contrast. Set the headline, names and values in Sofia Sans Condensed at 900, and the rest in Sofia Sans. Only black lines separate the rows. Corners are square.

## Interaction

Choosing a bike wipes its photo in from the outer edge. All numbers and differences are worked out from the list at once, and the better value of each row is underlined. Choosing the bike that already stands on the other side swaps the two.

## Accessibility and fallbacks

Each row of choices is a radio group named after its side, with the names of the bikes as labels. The comparison is a real table with row headers. A short summary is announced after every change. Reduced motion swaps photos at once. With scripting off, all six bikes are listed with their facts and links.

## Content

Headline: "Pick two. Keep one." It is plain text and wraps by itself. Six invented bikes, each one a list item with a photo, a name, sample weight, gears, price, best use and a link. The script reads everything from that list. Each row of the table says in the HTML which fact it compares, whether less or more is better, and how to put the difference into words, so it also compares cars, phones or plans. Credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Sofia Sans Condensed and Sofia Sans come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cc` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Every difference is right for all pairs, in both directions.
- The same bike never stands on both sides.
- The better value is marked by more than colour.
- Equal values are called equal.
- The table fits a 320px screen.
- Every choice shows its name, and both bikes have a link.
