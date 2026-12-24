# Phone First

Build a hero for Tend, a fictional app for small daily habits. The app itself stands in the middle of the screen at the size of a phone, and it works. The headline is split around it: two words on the left, two on the right.

## Composition

A photograph of a steaming mug by a window fills the screen. Over it, three columns under a slim top row. The app is a white sheet 380px wide in the middle, running off the bottom of the screen. "Small habits," stands to the left of it and "kept daily." to the right, both very large and both on the same line. The sentence sits at the bottom left, and the two download buttons at the bottom right. On phones the headline is one block, followed by the sentence and buttons, and the app takes the full width below.

## Art direction

A dark, still photograph with window light, washed with near-black so white words stand on it. The app is white, and ticked habits turn solid deep green, taken from the mug. Set everything in Lexend, 500 for the headline with tight spacing. Credit the photographer on the page. The sheet has 36px corners at the top. Do not draw a phone, a status bar, a shadow or a notch.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#141711` bg (page background, fills)
- `#fbfaf6` ink (text, lines, fills)
- `#1a1e17` dark (text, focus ring, fills)
- `#53574f` soft (text, hover)
- `#fefdfb` white (fills, text)
- `#d7d8d2` line (lines)
- `#f0f1eb` pale (fills)
- `#275639` green (fills)
- `#fbfaf6` focus (focus ring)

**Type and sizes**

- Largest words ("Small habits,") at 1440px wide: Lexend, 89.6px, weight 500, line height 0.98, letter spacing -0.06em. At 390px wide: 58.5px.
- Body text: Lexend, 19px, weight 400, line height 1.4, letter spacing 0, in `#fbfaf6`.
- Main button "Get it for iPhone": 56px tall, corners 28px, side padding 28px, 17px at weight 600, `#1a1e17` on `#fbfaf6`. Full width on phones.

## Interaction

Tapping a habit ticks it: the row fills with green from the left with `clip-path`, and the mark appears. The count and the bar for today change with it. A field at the end of the list adds a habit of your own, up to six. When everything is done, the count says so in words.

## Accessibility and fallbacks

Habits are native checkboxes with labels that fill the row. The week is a list with spoken values. The count is a status region. The split headline is one `h1` in the right order. The add form works with Enter. Reduced motion fills rows at once. With scripting off, the app shows its sample day.

## Content

Headline: "Small habits, kept daily." Sentence: "Tick it off in one tap. No streak shaming, no sad owl." Buttons: "Get it for iPhone" and "Get it for Android". Four believable habits and a sample week.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Lexend comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pf` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The count always matches the ticked rows.
- An added habit can be ticked at once.
- The seventh habit is refused with a message.
- The headline, sentence and first button are visible at 1280 by 800 without scrolling.
- White words keep 4.5:1 over the photo at every width.
- Headline and app never touch between 1000 and 1920px.
