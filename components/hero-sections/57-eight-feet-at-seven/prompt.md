# Eight Feet at Seven

Build a hero for Dawn Patrol, a fictional surf forecast. The picture is what a surfer sees from the board: water close to the eye, long lines of swell coming in, a low pale sun behind haze. The height of the swell is the forecast for the chosen hour, so nobody has to read a chart.

## Composition

The sky is the upper two fifths and holds the headline in one wide line. The sea takes the rest. At the bottom a row of six hours with their heights runs from edge to edge on white, with the sentence at its left and the button at its right.

## Art direction

Pale lemon haze, silver water with bottle green light inside the crests, white foam. Ink is a very dark petrol. TikTok Sans in extra bold, tight, for headline and numbers. No blue sky and no palm tree.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f3ecca` bg (page background, fills, text)
- `#00282c` ink (text, fills, hover)
- `#235754` sea (fills)
- `#f6fbfa` foam (fills, text)
- `#f2d42d` sun (fills, hover)
- `#00282c` focus (focus ring)

**Type and sizes**

- Largest words ("Eight feet at seven.") at 1440px wide: TikTok Sans, 149.8px, weight 800, line height 0.95, letter spacing -0.065em. At 390px wide: 76.1px.
- Body text: TikTok Sans, 17px, weight 500, line height 1.35, letter spacing 0, in `#00282c`.
- Main button "Wake me at six": 56px tall, corners 28px, side padding 28px, 17px at weight 800, `#f6fbfa` on `#00282c`. Full width on phones.

## Interaction

Choosing an hour lets the sea rise or fall in about two seconds, and the sun climbs with the hours. Moving the pointer sideways turns the view a little. The water moves for some seconds after every touch and then freezes like a photograph.

## Accessibility and fallbacks

The headline is a real h1 on the calm sky. The hours are radio buttons that say time and height. With reduced motion the sea changes at once and stands still. Without WebGL or scripting a pale gradient over a dark sea remains.

## Content

Headline: "Eight feet at seven." Sentence: "Tomorrow, hour by hour, checked by people who get wet." Button: "Wake me at six". Hours: 5 am 2 ft, 6 am 5 ft, 7 am 8 ft, 8 am 6 ft, 9 am 4 ft, 10 am 1 ft. Say that the forecast is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. TikTok Sans comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `srf` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The sea at seven is clearly higher than the sea at ten.
- Light shines green through the thin tops of the waves.
- The headline never touches a wave.
- The water comes to rest and the drawing stops.
- The headline, the sentence and the button are visible at 1280 by 800.
