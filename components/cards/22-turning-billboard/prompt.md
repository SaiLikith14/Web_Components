# Turning Billboard

Build a carousel for Chrome Sunday, a fictional place that rents out classic cars by the day. The photos are on a three-sided roadside billboard: tall slats that turn one after another and show the next car.

## Composition

The billboard is as wide as the screen and three quarters as high, inside a dark frame with two rows of rivets. Below it is one row: the name of the car in very large letters, a short fact, the price for a day and two arrows. On phones the board is square and the facts are stacked below.

## Art direction

Butter yellow like the wall in the first photo, near-black green type and frame. The photos are bright and full of chrome. Bungee, a face made for shop signs, for the names, and Rokkitt for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f1dc70` bg (page background, fills, text)
- `#0d251b` ink (text, fills, hover)
- `#0d251b` frame (fills)
- `#768c82` rivet (fills)
- `#0d251b` focus (focus ring)

**Type and sizes**

- Largest words ("Mint Beetle") at 1440px wide: Bungee, 74.9px, weight 400, line height 0.95, letter spacing -0.04em. At 390px wide: 40.6px.
- Body text: Rokkitt, 16px, weight 500, line height 1.45, letter spacing 0, in `#0d251b`.

## Interaction

Each slat is a real prism with three sides. Dragging moves the wave across the board, so half of the board can show one car and half the next. Letting go finishes the turn. The arrows send one wave from the side they point to. The sides get darker as they turn away.

## Accessibility and fallbacks

The arrows are buttons and the name of the car is announced. The slats are hidden from screen readers, and the current photo has a description. Reduced motion changes the photo at once. Without scripting the photos stand in a row that scrolls.

## Content

Headline: "Sunday drivers welcome." Seven cars, each with a name, one short remark and a price for one day. Say that cars and prices are samples and credit every photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Bungee and Rokkitt come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `tb` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The photo has no visible steps between the slats when it is at rest.
- Half a drag leaves the board half turned.
- It turns the same way for ever without a jump.
- The sides of a slat are darker while they turn.
- Name and price always belong to the photo.
