# Day Slider

Build a feature section for Thaw, a fictional heating company. What it does happens while nobody is looking, so the section lets visitors drag through one winter day and see each thing at the moment it happens. The colour of the whole section is the temperature of the house. One button asks for a quote.

## Composition

One full field. The headline is at the top left. In the middle, a giant temperature on the left and, beside it, the time, one sentence that says what is happening, and the main button. Along the bottom, edge to edge, a solid curve of the day that is also the slider, with a wide handle that says "Drag the day", and five hours written under it, each at its own place. On phones the sentence and the button go under the temperature.

## Art direction

The field moves between a cold blue and a warm orange, both light enough for near-black type. Afacad Flux at 800 for the temperature, about a third of the height of the section, 600 for the headline and the time. The curve is a solid near-black shape with no grid, points or legend. The handle is a near-black bar with words in the colour of the field and a small arrow at each end; a thin upright line under it marks the exact time.

## Interaction

The slider runs from the first to the last minute of the day in steps of 10 minutes. The figure is read from the same list that draws the curve. The sentence changes at each entry of the list. Five buttons sit under the curve at their own hour and jump to it. The colour follows without any delay. The handle stops at the edges of the screen while its line goes on to the end.

## Accessibility and fallbacks

The control is a native range input over the curve, with the time and temperature as its spoken value, so arrow keys work. The buttons do the same job without dragging. The sentence is a polite live region. Text stays above 7:1 at every temperature. Nothing moves by itself. With scripting off, the whole day is printed as a list of times, temperatures and sentences.

## Content

Headline: "Warm when you are home. Quiet when you are not." Nine sample entries with a time, a temperature and a sentence. Button: "Get a quote". The company is fictional, so promise no savings. To make it yours, type over the headline and the list in the HTML: each li holds a time, a figure and a sentence, and the script reads all three from there. The figure can be anything with a number, such as "40%" or "12 boats". Leave the figures out and the time itself becomes the giant figure, over a curve of daylight. That suits a hotel, a nursery, a restaurant, a farm or a gym. There is no photo to replace.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Afacad Flux comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `dy` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The figure always matches the height of the curve.
- The colour is the coldest at the lowest point and the warmest at the highest.
- The words on the handle can be read at both ends of the day.
- Each button sits exactly under its own hour on the curve.
- A list without figures shows the time in giant type instead.
- The slider works with arrow keys, Home and End.
- The main button is in view without scrolling at 1280 by 800.
