# Sound Mixer

Build a feature section for Low Tide, a fictional group of cabins by the sea. What makes a night there is how it sounds, so the section lets visitors hear it. Four photographs are the four sounds, and each is lit up to the height of its volume. It should feel dark, calm and physical, and end in a booking.

## Composition

Four equal columns fill the section from edge to edge and top to bottom, each one photo. The headline lies over the top of them on the left, with the main button and the Listen button at the top right. Each column has its level, its name and one line at the bottom. On phones the headline and both buttons come first, and the four sounds are wide bars, one under another.

## Art direction

Near-black teal field, white type and one pale mint for the main button and the level lines. The part of a photo above its level is covered in the dark field colour, the part below it is clear. Readex Pro at 700 for the headline, 500 for the names and 300 for the large levels. The Listen button is an outline. No knobs, wave drawings or glow.

## Interaction

Nothing sounds until Listen is pressed; then the four sounds fade in over half a second. Dragging anywhere in a column sets its level at once, seen and heard. On phones a bar is dragged sideways, so swiping up and down always scrolls the page. Pressing the button again fades the sound out. The sound also stops when the tab is hidden.

## Accessibility and fallbacks

Each sound is a native range input with its name as the label, so arrow keys work. The section is complete without sound. The button says what it will do. Words lie on a shade that keeps them above 4.5:1 at every level. With scripting off, the photos, names and lines are shown with the main button.

## Content

Headline: "Listen before you book." Sounds: "Rain", "Waves", "Fire", "Wind", each with one line. Button: "Book a night". All four are made with Web Audio from noise, so there are no files to load. The cabins are fictional. To make it yours, type over the words in the HTML and give each column your own img. To play your own recording instead of a made one, put its address in data-file on the input. A hotel, a campsite, a spa, a radio station, a festival or a music school can use it.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Readex Pro comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sm` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- No sound plays before the visitor asks for it.
- Each column changes only its own sound.
- A level of zero is silent.
- The sound stops when the tab is hidden.
- On a phone, a finger that starts on a bar can still scroll the page.
- A column with data-file plays that recording.
- The booking button looks stronger than Listen.
