# Turning Billboard

Build a carousel for Chrome Sunday, a fictional place that rents out classic cars by the day. The photos are on a three-sided roadside billboard: tall slats that turn one after another and show the next car.

## Composition

The billboard is as wide as the screen and two thirds as high, inside a dark frame with two rows of rivets. The headline is lettered on the top edge of the frame. Below the board is one row: the name of the car in very large letters, a short fact, the price for a day, one solid booking link and two outlined arrows. On phones the board is a little wider than high, so the whole car is seen, and the facts are stacked below.

## Art direction

Butter yellow like the wall in the first photo, near-black green type and frame. The photos are bright and full of chrome. Bungee, a face made for shop signs, for the names, and Rokkitt for the rest.

## Interaction

Each slat is a real prism with three sides. Dragging moves the wave across the board, so half of the board can show one car and half the next. Letting go finishes the turn. The arrows send one wave from the side they point to. The sides get darker as they turn away.

## Accessibility and fallbacks

The arrows are buttons and the name of the car is announced. The slats are hidden from screen readers, and the current photo has a description. Reduced motion changes the photo at once. Without scripting the cars stand in a row that scrolls, each with its price and booking link.

## Content

Headline: "Sunday drivers welcome." It is plain text and wraps by itself. Seven cars, each one a list item with a wide photo, a name, one short remark, a price for one day and a link; change those and the script reads the rest from there. Vans, boats, sofas or holiday homes work as well. Say that cars and prices are samples and credit every photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Bungee and Rokkitt come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `tb` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The photo has no visible steps between the slats when it is at rest.
- Half a drag leaves the board half turned.
- It turns the same way for ever without a jump.
- The sides of a slat are darker while they turn.
- Name, price and link always belong to the photo.
- On a phone the whole car is in the picture.
