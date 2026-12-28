# Photo Paragraph

Build a feature section for Fell House, a fictional country inn. The features of the inn are written as one long, large sentence, and four of its nouns are followed by a small photo set in the line like a word. Pressing a photo opens it to the full screen. It should read like a letter from someone who stayed there.

## Composition

One column that fills the section. A small headline is at the top left, the paragraph fills the middle at a very large size, and a line at the bottom has one solid button on the left and the credits on the right. The photos are about two and a half times as wide as the text is high. On phones the paragraph is smaller and taller, in the same order.

## Art direction

White paper and one deep pine ink. Ibarra Real Nova, a Spanish book face, at 400 for the paragraph and 500 for the headline. Photos in the text have rounded ends, like a pill, and each carries a small white disc with a plus at its right end, so it is clear that it opens. The button is solid pine with rounded ends, the shape of the photos. No captions, rules or boxes on the page.

## Interaction

A photo in the text grows a little on hover. Pressing it opens a full-screen view that spreads out from exactly where the small photo was, in 550ms. The open view has a sentence, a close button and arrows to the next photo. Escape, the button or a press on the photo closes it, and it shrinks back.

## Accessibility and fallbacks

Each photo is a button named after what it shows, and the paragraph still makes sense when it is read aloud. The full view is a native modal dialog, so focus stays inside and returns to the photo. Left and right arrow keys change the photo. Reduced motion opens it without the spread. With scripting off, the paragraph and its photos remain.

## Content

Headline: "What a night here is like." One paragraph of about fifty words with four photos: the doors, the lake, breakfast, dinner. Each photo has one more sentence in the full view. Button: "See which nights are free". The inn is fictional. To make it yours, type over the paragraph in the HTML and move the photo buttons to the nouns they belong to: each holds one img and its longer sentence in data-more. Use as many photos as you like. A restaurant, a venue, a trip or a wedding photographer can tell a day this way.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Ibarra Real Nova comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pp` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The photos never change the space between the lines.
- The view opens from the photo that was pressed, wherever it is on the screen.
- Focus returns to the same photo after closing.
- The paragraph reads well without the photos.
- Words in the full view are readable on every photo.
- Every photo shows its plus on touch screens too, not only on hover.
- The booking button is the only solid shape on the page.
