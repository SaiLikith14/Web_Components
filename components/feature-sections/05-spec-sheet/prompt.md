# Spec Sheet

Build a feature section for the Ledge One, a fictional one-person tent. The features are its measurements, so the section shows them as five enormous numbers under a photograph of the tent in the place it was made for. It should feel like a printed spec sheet with the confidence of a poster.

## Composition

Two bands. The top one is a photo that fills the width and the remaining height, with the headline in the sky at the left, and one solid button and the smaller unit switch at the right. The bottom one is a solid band with five equal columns, each a label above a giant number. On phones the numbers become full-width rows with the label on the left and the number on the right.

## Art direction

The band is the deep red-brown of the ground in the photo, and the numbers are the yellow of the tent. Saira Extra Condensed at 800 for the numbers and the headline, Saira for the small text. Units sit beside the number at a third of its size. Thin vertical lines divide the columns. The button is solid yellow with red-brown text, the switch is only an outline, so the button wins.

## Interaction

The switch has two choices, metric and US. On change, each number slides up and out while the converted one slides in from below, 60ms after the one before it. The script reads the figures and units that are typed in the HTML and converts kg, g, cm, m and km. Anything else, such as minutes, stays as it is. When no figure can be converted the switch hides itself. Figures that need more room make the whole row smaller together.

## Accessibility and fallbacks

The switch is a pair of radio buttons, so arrow keys work. Each number is real text in a definition list. The change is announced once as a short sentence. The headline sits on a shade that keeps it above 4.5:1. Reduced motion swaps the numbers at once. With scripting off, the metric figures are shown.

## Content

Headline: "Small enough to forget. Big enough to sit up in." Figures: weight, packed length, height inside, floor length, time to pitch. All are sample figures and are labelled so. Button: "See the tent". To make it yours, change the img, the headline and the button, and type your own labels, figures and units in the list: four to six of them, for a bike, a car, a flat or a machine.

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
- The button is the brightest thing in the photo band.
- A list without weights or lengths shows no unit switch.
