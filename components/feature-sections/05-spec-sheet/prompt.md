# Spec Sheet

Build a feature section for the Ledge One, a fictional one-person tent. The features are its measurements, so the section shows them as five enormous numbers under a photograph of the tent in the place it was made for. It should feel like a printed spec sheet with the confidence of a poster.

## Composition

Two bands. The top one is a photo that fills the width and the remaining height, with the headline in the sky at the left and the unit switch at the right. The bottom one is a solid band with five equal columns, each a label above a giant number. On phones the numbers become full-width rows with the label on the left and the number on the right.

## Art direction

The band is the deep red-brown of the ground in the photo, and the numbers are the yellow of the tent. Saira Extra Condensed at 800 for the numbers and the headline, Saira for the small text. Units sit beside the number at a third of its size. Thin vertical lines divide the columns.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#411811` bg (page background, fills, text)
- `#fac629` ink (text)
- `#7d4235` line (lines)
- `#faf8f5` white (text, lines, fills)
- `#001d48` shade (fills)
- `#fac629` focus (focus ring)

**Type and sizes**

- Largest words ("1.24kg") at 1440px wide: Saira Extra Condensed, 148.5px, weight 800, line height 0.98, letter spacing -0.025em. At 390px wide: 70.2px.
- Body text: Saira, 14px, weight 400, line height 1.45, letter spacing 0, in `#fac629`.

## Interaction

The switch has two choices, metric and US. On change, each number slides up and out while the converted one slides in from below, 60ms after the one before it. Conversions are worked out from one set of metric figures.

## Accessibility and fallbacks

The switch is a pair of radio buttons, so arrow keys work. Each number is real text in a definition list. The change is announced once as a short sentence. The headline sits on a shade that keeps it above 4.5:1. Reduced motion swaps the numbers at once. With scripting off, the metric figures are shown.

## Content

Headline: "Small enough to forget. Big enough to sit up in." Figures: weight, packed length, height inside, floor length, time to pitch. All are sample figures and are labelled so. Replace them with measured ones.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Saira Extra Condensed and Saira come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sz` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Every US figure is converted from the metric one, not typed.
- The tent is visible at every screen size.
- The numbers do not move sideways when the unit changes.
- The headline is readable over the sky.
- With scripting off, five finished figures show.
