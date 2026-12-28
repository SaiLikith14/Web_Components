# Sticky Walkthrough

Build a feature section for Wayside, a fictional camper van rental. Four things the van does are told as one day: drive, cook, brew, sleep. The words scroll past on the left while full-height photos pile up on the right, each sliding over the one before. It should feel like leafing through holiday slides.

## Composition

Two halves. The left half has four blocks of text, each as tall as the screen; the first one also holds the headline. The right half holds four photos, each as tall as the screen and pinned to the top as you scroll. One bar is pinned over the bottom of the photos: four links to the parts, and a solid booking button at its end. This section is taller than the screen on purpose. On phones each photo sits above its own text in a 5:4 frame, and the same bar is pinned to the bottom of the screen, edge to edge.

## Art direction

Deep forest green with buttery yellow text. Caprasimo, a soft and heavy serif from the age of the van, for the headline and the four words, and Asap for the sentences. Photos have no frames, corners or captions. The links are a solid yellow strip with green text, and the booking button beside them is brick red, a colour used nowhere else.

## Interaction

The pinning is plain CSS: every photo starts in its own row and reaches to the end of the grid, with position sticky. A small observer marks which part is on screen, so the matching link is filled in. Pressing a link scrolls to that part.

## Accessibility and fallbacks

The reading order is photo, then its text, for each part. The links are real anchors in a labelled nav, with aria-current on the active one. Smooth scrolling is only used when motion is welcome. With scripting off, the pinning and the links still work.

## Content

Headline: "One key. Four rooms." Parts: "Drive", "Cook", "Brew", "Sleep", each with two short sentences about the van. The company is fictional and the photos show different vans, so replace them with photos of the real one. Button: "Book a van". To make it yours, type over the heading, the four words and their sentences, name the links in the bar the same way, and give each img your own src and alt. A hotel, a tour, a venue or a course can tell its own day this way.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Caprasimo and Asap come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sw` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Each photo is fully covered by the next one, never half.
- The active link matches the text on screen.
- Pressing a link lands with its text in view.
- The section works with scripting off.
- On a phone every photo is next to its own text.
- The booking button is in view from the first screen to the last, on a laptop and on a phone.
