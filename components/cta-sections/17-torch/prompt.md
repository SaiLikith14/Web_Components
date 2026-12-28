# Torch

Build a call to action for Deepwell Caves, a fictional show cave that offers a tour by torchlight. The section does what the tour does: the cave lies in dim light, and the visitor brings out its colour with a circle of light that follows the pointer.

## Composition

One photograph covers the section. A dimmed copy at about a third of its strength lies at the back, so the picture is clear before anyone moves, and a bright copy shows through a soft round window on top. The headline is large at the bottom left with one sentence under it. The button and the light switch share the row below. The text always sits above the light, on the darkest part. On phones the same layout is used and the light starts in the upper half.

## Art direction

Near-black with a warm brown in it, and pale limestone text. The photograph brings the gold. Faculty Glyphic for the headline, because its flared strokes look cut in stone, and Schibsted Grotesk for the rest. The edge of the light is soft. The button is the colour of the lit rock. No bats, no lantern picture, no added glow or dust.

## Interaction

The circle follows the pointer with a slight lag, as if it had weight, and is about two fifths of the width across. Before the visitor moves, it drifts slowly over the formations. On touch screens it follows the finger while the page can still scroll. "Turn on the lights" shows the whole photograph and becomes "Turn them off again". The light pauses when the section is off screen.

## Accessibility and fallbacks

The light switch gives everyone the full photograph without a pointer. It is a toggle button with a pressed state. The headline and buttons do not depend on the light. The photograph has a real description. Text keeps 4.5:1 contrast even when the light passes behind it, because a shade lies under the words. With reduced motion the light stands still until it is moved. With scripting off, the photograph is fully lit.

## Content

Headline: "Bring your own light." Line: "We hand you a torch and switch off the lights. It takes an hour." Button: "Join the torch tour". One real photograph of golden stalactites, credited. The caves are a sample. To make it yours, type over the words and swap the one `<img>`; the script copies it into the light. It suits anything worth revealing: a night menu, a room before it opens, a car under a cover, a museum piece, a spa by candlelight. If your photo is very dark, raise `--tl-dim`.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Faculty Glyphic and Schibsted Grotesk come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `tl` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The subject of the photograph is recognisable before the light touches it.
- The light follows the pointer to every edge of the section.
- Text stays readable with the light behind it and with all lights on.
- The switch works by keyboard and says what it will do.
- A finger can scroll the page from anywhere in the section.
- No animation runs while the section is off screen.
