# Photo Booking

Build a call to action for Casa Sal, a fictional hotel above the sea. One large photograph does the persuading, and a single line along its foot does the arithmetic: when you arrive, how many nights, and exactly what that costs.

## Composition

The photo covers the whole section. The headline runs across the empty sky at the top, alone. The booking line is a solid band across the full width at the bottom, split into four parts: arriving, nights, the total, and the button. The photo credit sits just above it on the right. On phones the band becomes a two-column panel under the photo, with the total and the button full width.

## Art direction

The picture decides the palette: dusk turquoise, sand and pine. The headline is very dark teal on the pale sky, so it needs no dark film over the photo. The band is warm sand with the same teal ink. Forum for the headline and the total, Kumbh Sans for the controls. No frosted glass, no rounded floating search box.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#ebdcc5` bg (page background, fills)
- `#00222a` ink (text, lines, fills)
- `#294e57` soft (text)
- `#004350` lift (hover)
- `#faf4eb` pale (fills, text)
- `#76bfcb` sky (fills, hover)
- `#bca78c` line (hover, lines)
- `#00222a` focus (focus ring)

**Type and sizes**

- Largest words ("Swim before breakfast.") at 1440px wide: Forum, 135.4px, weight 400, line height 0.92, letter spacing -0.035em. At 390px wide: 56.6px.
- Body text: Kumbh Sans, 14px, weight 400, line height 1.45, letter spacing 0, in `#00222a`.
- Main button "Ask for 3 nights": 64px tall, corners 4px, side padding 32px, 19px at weight 600, `#faf4eb` on `#00222a`. Full width on phones.

## Interaction

The date is a native date field that starts two weeks from today and cannot go into the past. The stepper runs from one to fourteen nights. Friday and Saturday nights cost more, and each night is priced by its real weekday. The total shows the sum, and a line beneath it shows when you leave. The button repeats the choice: "Ask for 3 nights". It answers in the page.

## Accessibility and fallbacks

Every control has a visible label. The stepper buttons are named "One night fewer" and "One night more". The total is a polite live region that is read once after a change. The headline is checked for contrast against the lightest and darkest part of the sky behind it. Nothing moves. With scripting off, the date and the button still form a normal request.

## Content

Headline: "Swim before breakfast." Line: "Breakfast is included and the pool opens at seven." Sample prices: $160 a night, $195 on Friday and Saturday. One real photo of a pool above a coastal town, credited.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Forum and Kumbh Sans come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ph` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The total equals the sum of the real weekdays in the stay.
- The leaving day is right across the end of a month.
- Past dates cannot be chosen.
- The headline stays on clear sky at every width.
- The band never covers the row of chairs on desktop.
