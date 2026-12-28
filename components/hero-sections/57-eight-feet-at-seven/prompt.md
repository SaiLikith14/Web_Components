# Eight Feet at Seven

Build a hero for Dawn Patrol, a fictional surf forecast. The picture is what a surfer sees from the board: water close to the eye, long lines of swell coming in, a low pale sun behind haze. The height of the swell is the forecast for the chosen hour, so nobody has to read a chart.

## Composition

The sky is the upper two fifths and holds the headline in one wide line, or two when the words need it. The sea takes the rest. At the bottom a row of six hours with their heights runs from edge to edge on white, with the sentence at its left and the button at its right.

## Art direction

Pale lemon haze, silver water with bottle green light inside the crests, white foam. Ink is a very dark petrol. TikTok Sans in extra bold, tight, for headline and numbers. No blue sky and no palm tree.

## Interaction

Choosing an hour lets the sea rise or fall in about two seconds, the sun climbs with the hours, and the headline says the new height and hour. Moving the pointer sideways turns the view a little. The water moves for some seconds after every touch and then freezes like a photograph.

## Accessibility and fallbacks

The headline is a real h1 on the calm sky. The hours are radio buttons that say time and height. With reduced motion the sea changes at once and stands still. Without WebGL or scripting a pale gradient over a dark sea remains.

## Content

Headline: "Eight feet at seven." Sentence: "Tomorrow, hour by hour, checked by people who get wet." Button: "Wake me at six". Hours: 5 am 2 ft, 6 am 5 ft, 7 am 8 ft, 8 am 6 ft, 9 am 4 ft, 10 am 1 ft. Say that the forecast is a sample. To use your own words, type them in the h1 as plain text: they are split into lines and fitted. Keep the two spans, data-feet and data-hour, only if the headline should follow the chosen hour.

## Dependencies

Plain HTML, CSS and JavaScript in one file. TikTok Sans comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `srf` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The sea at seven is clearly higher than the sea at ten.
- Light shines green through the thin tops of the waves.
- The headline always tells the chosen hour, and a headline without the two spans stays as it was typed.
- The headline never touches a wave.
- The water comes to rest and the drawing stops.
- The headline, the sentence and the button are visible at 1280 by 800.
