# Live Captions

Build a feature section for Long Grain, a fictional woodworking school that teaches in five languages. The section is one full-screen photograph from a lesson with an invitation on it, set like a caption in a film. Choosing a language changes the caption and the button at once. Visitors see the promise kept instead of reading about it.

## Composition

The photo fills the section. The headline sits at the top left over the dark part of the photo. The caption is at the bottom left, with the main button under it. One bar along the bottom edge holds the five languages on the left and the photo credit on the right. On phones the languages scroll sideways in one row, with the credit under them.

## Art direction

Warm dark photo, white type, black behind each line of the caption like a subtitle, and one amber for the button and the chosen language. Atkinson Hyperlegible Next, made for easy reading, for everything, and Noto Sans JP for Japanese. The bar is solid near-black. No flags, no play button, no fake progress of a video.

## Interaction

Pressing a language swaps the caption and the button at once, without movement. If one of the languages is the language of the visitor's browser, the section starts in it. The row of languages is built from the captions, so adding or removing one needs a single change.

## Accessibility and fallbacks

The languages are a radio group, each written in its own language with the right lang value. Each caption has its lang value too, so a screen reader pronounces it, and the change is announced politely. The box behind the caption keeps it above 12:1 on any photo. With scripting off, all five captions are listed with their buttons.

## Content

Headline: "We speak your language." One invitation of two short sentences and a button, in English, Spanish, French, German and Japanese. They are samples; have real translations checked by a speaker. To make it yours, change the img and type over the headline and the captions in the HTML. Each caption block holds its language, its sentence, its button and its link. A clinic, a hotel, a museum, a tour or a language school can use it as it is. With one block only, the row of languages disappears and a photo with a caption and a button is left.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Atkinson Hyperlegible Next and Noto Sans JP come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `lc` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The caption, the button and its link change together.
- The caption never covers the headline or the bar.
- The layout does not jump when the language changes.
- The longest caption still fits on a 320px screen.
- Deleting a caption block also removes its language from the row.
