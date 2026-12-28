# Offline Switch

Build a feature section for Treebook, a fictional team of tree surgeons. It has one promise worth showing: people can book at any hour, even when nobody is there. Visitors turn the sign to closed themselves, send a few sample requests, open again, and see each one answered. The main button books a real visit.

## Composition

Two halves. The left one holds the headline, a giant switch, one sentence about what is happening and the main button. The right one is a photo of the team at work, edge to edge, with the list of requests on a solid panel over its lower part, and a small button to send a sample. On phones the order is headline, main button, switch, sentence, photo, list.

## Art direction

Open, the field is a fresh apple green and the photo is in full colour. Closed, the field is a flat pale grey and the photo is grey and darker. Type is near-black throughout. Signika, a sign-lettering face, at 700 for the headline. The switch is 240px wide with a black knob. Requests are plain lines with a rule between them. The main button is solid; the sample button is an outline. No cloud icons, spinners or badges.

## Interaction

Requests sent while open are booked at once. While closed they are kept and marked "We answer at eight". When the sign is turned back they are answered one after another, 450ms apart, and the sentence counts them. It can be closed again halfway, and the rest wait. The list shows the latest four.

## Accessibility and fallbacks

The switch is a native checkbox with the switch role and a visible label. The state of each request is written in words, never only a colour. The sentence is a polite live region and gives a total, not every request. Reduced motion changes the colour at once. With scripting off, the photo, the main button and the sample list are shown.

## Content

Headline: "Closed? You can still book." Eight sample requests with a tree and a wish. Button: "Book a visit". To make it yours, change the img and type over the words in the HTML. The words of the switch, the sentence for each moment and the two marks beside a request are attributes there, so nothing is left in the script. Every li with data-later is one more sample for the small button. It works for any promise with an on and an off: a shop, a clinic, a studio or a school that takes bookings at night, or an app that works without a signal.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Signika comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `of` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- No request is ever lost, whatever order the buttons are pressed in.
- Requests are answered in the order they came.
- The number waiting always equals the lines marked as waiting.
- Closing again while requests are being answered stops the answers.
- The state is clear in black and white.
- The main button is in view without scrolling at 1280 by 800.
