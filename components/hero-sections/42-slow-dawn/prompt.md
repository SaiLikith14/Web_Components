# Slow Dawn

Build a hero for First Light, a fictional lamp that wakes people with a slow sunrise. The picture is a real sky: for every pixel the script adds up the light that the air scatters on its way from the sun. Moving the sun by a hair changes every colour on the screen, as it does outside.

## Composition

The sky takes the upper two thirds and stays empty except for the brand. The land is a black band along the bottom, with two hazy ridges behind it. In the black stands the headline, in one line over the full width, and under it one row: the sentence and the button at the left, the time and its slider at the right.

## Art direction

No fixed palette. Before sunrise a deep blue with stars and a thin orange seam, then copper, rose and pale gold, then clear morning blue. High streaks of cloud catch the sun before the land does. Fahkwang, thin and wide open, in warm white on black.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#0b0604` bg (page background, fills, text)
- `#f7eddf` ink (text, fills)
- `#bfae9e` soft (text, fills)
- `#132e50` night (fills)
- `#c36953` rose (fills)
- `#f8bf6c` gold (fills, hover)
- `#f8bf6c` focus (focus ring)

**Type and sizes**

- Largest words ("Morning, at your own pace.") at 1440px wide: Fahkwang, 108.7px, weight 300, line height 1, letter spacing -0.045em. At 390px wide: 60.1px.
- Body text: Fahkwang, 17px, weight 400, line height 1.4, letter spacing 0, in `#f7eddf`.
- Main button "Order the lamp, $140": 52px tall, corners 26px, side padding 28px, 16px at weight 500, `#0b0604` on `#f7eddf`.

## Interaction

On load the sun comes up slowly to its first best moment. The slider or a sideways drag on the sky moves the morning by minutes. The sun follows with a soft delay, so it feels heavy. The time and a short line about the light follow along.

## Accessibility and fallbacks

The headline is a real h1 on solid dark land. The slider has a name and speaks the time and the light. With reduced motion the sky jumps to the chosen minute. Without WebGL or scripting a still dawn gradient takes its place. Nothing is drawn while the sun stands still.

## Content

Headline: "Morning, at your own pace." Sentence: "A lamp that takes forty minutes to get to the point." Button: "Order the lamp, $140". Times from 5:20 to 7:00. Say that times and price are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Fahkwang comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `dwn` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The colours come from scattering, not from a list of gradients.
- The headline stands on black at every minute.
- Stars fade out before the sun appears.
- Dragging the sky and moving the slider do the same thing.
- The headline, the sentence and the button are visible at 1280 by 800.
