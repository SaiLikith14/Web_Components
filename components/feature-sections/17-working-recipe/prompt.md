# Working Recipe

Build a feature section for Ladle, a fictional cooking app. It shows one recipe page, for eggs in tomato sauce, and the features are the parts of that page that work: it does the sums, converts the units and times the pan. No separate explanation is needed, because visitors just use it.

## Composition

Two columns. A tall photo of the pan fills the left five parts of twelve, from top to bottom. The right seven parts hold the headline and, under it, two columns: ingredients with the people and unit controls, and the four steps with the timer. On phones the photo comes after the headline and everything is one column.

## Art direction

White page, near-black text, and tomato red for everything that can be used. Alike, a calm serif, for the headline and column heads, and Cabin for the text. Amounts are bold and line up in their own column. Thin rules between lines. No cards, tags, stars or cooking icons.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fdfbfa` bg (page background, fills, hover)
- `#1f1613` ink (text)
- `#be2517` red (text, lines, hover)
- `#90120d` deep (hover)
- `#d8d3cf` line (fills, lines)
- `#be2517` focus (focus ring)

**Type and sizes**

- Largest words ("A recipe that does the sums.") at 1440px wide: Alike, 86.6px, weight 400, line height 1.06, letter spacing -0.035em. At 390px wide: 48.8px.
- Body text: Cabin, 13px, weight 400, line height 1.45, letter spacing 0, in `#1f1613`.
- Main button "Start timer": 44px tall, corners 22px, side padding 0px, 16px at weight 700, `#fdfbfa` on `#be2517`.

## Interaction

People go from 1 to 8 and every amount follows, rounded to something a kitchen can measure, with proper fractions. Units switch between metric and US cups and ounces. Steps can be ticked and are then crossed out. The timer counts down ten minutes, can be paused, and says when it is done.

## Accessibility and fallbacks

The amount of people is announced when it changes. Units are radio buttons and steps are checkboxes with the full step as the label. The timer is spoken only when it starts, pauses and ends, not every second. Buttons are 44px or larger. With scripting off, the recipe for two is complete.

## Content

Headline: "A recipe that does the sums." Six ingredients with an amount for two people and a unit, and four short steps. The recipe is real enough to cook. The app is fictional.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Alike and Cabin come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `wr` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Amounts for four people are exactly double those for two.
- No amount ever shows more than one fraction.
- Switching units and back gives the same amounts.
- The timer keeps the right time even if the tab was in the background.
- A ticked step can be read by a screen reader as done.
