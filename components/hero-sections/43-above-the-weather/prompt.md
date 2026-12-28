# Above the Weather

Build a hero for Upper Air, a fictional small airline. The screen is the view from the nose of a plane. At the bottom of the altitude slider it is inside dull, dark cloud. Raising it lifts the view through the layer until the plane skims over a white sea of cloud under a deep blue sky.

## Composition

The headline runs in one thin line across the top of the sky. The clouds fill everything under the middle. Along the bottom runs a white strip like a boarding pass, cut in three fields: the sentence, the altitude with its slider, and the button.

## Art direction

High noon light. The sky goes from a dense cobalt at the top to pale haze at the horizon; the clouds are white where the sun meets them and soft blue grey in their folds. K2D, very thin and very large for the headline. The strip is white with cobalt ink.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f4f9fd` bg (page background, fills, text)
- `#003076` ink (text, fills, lines)
- `#004d9f` high (fills)
- `#9fcbe6` haze (fills)
- `#c1d4e4` line (lines)
- `#fdca3a` sun (fills, hover)
- `#003076` focus (focus ring)

**Type and sizes**

- Largest words ("Above the weather.") at 1440px wide: K2D, 168.5px, weight 200, line height 0.95, letter spacing -0.055em. At 390px wide: 80px.
- Body text: K2D, 18px, weight 400, line height 1.35, letter spacing 0, in `#003076`.
- Main button "Find a seat": 56px tall, corners 6px, side padding 32px, 17px at weight 600, `#f4f9fd` on `#003076`. Full width on phones.

## Interaction

On load the plane climbs out of the grey in about four seconds. The slider holds any height in between. Moving the pointer sideways banks the horizon by a few degrees and keeps the clouds rolling by; without input the flight glides to a stop.

## Accessibility and fallbacks

The headline is a real h1 in white on a sky and a murk that are both kept dark enough. The slider speaks feet and what is outside. With reduced motion the view changes at once and nothing drifts. Without WebGL or scripting a still sky over a white bank remains.

## Content

Headline: "Above the weather." Sentence: "Forty seats, two windows each, one very good coffee." Button: "Find a seat". Altitude from 4,000 to 38,000 feet. Say that the airline is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. K2D comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `uaw` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Clouds have depth: near ones cover far ones and shade themselves.
- Low down the picture is dull and dark; high up it is bright.
- The headline can be read at every altitude.
- The clouds come to rest a few seconds after the last touch.
- The headline, the sentence and the button are visible at 1280 by 800.
