# Photo Booking

Build a call to action for Casa Sal, a fictional hotel above the sea. One large photograph does the persuading, and a single line along its foot does the arithmetic: when you arrive, how many nights, exactly what that costs, and where the answer should go.

## Composition

The photo covers the whole section. The headline runs across the empty sky at the top, alone. The booking line is a solid band across the full width at the bottom, split into five parts: arriving, nights, the total, an email field, and the button. The photo credit sits just above it on the right. On phones the band becomes a two-column panel under the photo, with the total, the email and the button full width.

## Art direction

The picture decides the palette: dusk turquoise, sand and pine. The headline is very dark teal on the sky. A pale haze, solid at the top and gone by the middle, lies on the photo under it, so the words stay readable on any other picture too. The band is warm sand with the same teal ink. Forum for the headline and the total, Kumbh Sans for the controls. No frosted glass, no rounded floating search box.

## Interaction

The date is a native date field that starts two weeks from today and cannot go into the past. The stepper runs from one to fourteen nights. Friday and Saturday nights cost more, and each night is priced by its real weekday. The total shows the sum, and a line beneath it shows when you leave. The button repeats the choice: "Ask for 3 nights". A missing or wrong email gets a plain message and takes focus. A good one is answered in the page.

## Accessibility and fallbacks

Every control has a visible label. The stepper buttons are named "One night fewer" and "One night more". The total is a polite live region that is read once after a change. Errors are linked to the email field and announced. The headline is checked for contrast against the lightest and darkest part of the picture behind it. Nothing moves. With scripting off, the date and the button still form a normal request.

## Content

Headline: "Swim before breakfast." Line: "Breakfast is included and the pool opens at seven." Sample prices: $160 a night, $195 on Friday and Saturday. Both prices are in the HTML, as `data-night` and `data-weekend` on the form. One real photo of a pool above a coastal town, credited. To make it yours, type over the headline (a longer one gets smaller, so it stays in the sky) and swap the `<img>`: a cabin, a campsite, a boat. For something booked by the day or the person, change the word "Nights".

## Dependencies

Plain HTML, CSS and JavaScript in one file. Forum and Kumbh Sans come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ph` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The total equals the sum of the real weekdays in the stay.
- The leaving day is right across the end of a month.
- Past dates cannot be chosen.
- The headline is readable on a light photo and on a dark one.
- Nobody can ask without a valid email address.
- The headline, the total and the button are visible at 1280 by 800.
