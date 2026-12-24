# Long Exposure

Build a hero for Third Shift, a fictional night photography school. Points of light run along the outline of the headline. A shutter dial decides how long the picture is open: short gives dots, long gives lines of light. It teaches the main idea of the class in one move.

## Composition

The headline fills the screen in two lines. Below it lies wet ground that mirrors the light. The bottom row has the sentence and the button on the left and the shutter dial on the right. On phones the headline has three lines.

## Art direction

A night that is deep green-black, never pure black. Lights are lamp orange, tail-light red and a few cold white ones. The letters themselves are only a shade lighter than the night. Righteous for the headline, because its even strokes look like roads. Be Vietnam Pro for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#041211` night (fills, text)
- `#132b2a` shape (text)
- `#f6ede0` text (text, fills)
- `#ff9c2e` lamp (text, lines, fills)
- `#f32533` tail
- `#caf0f7` cold
- `#ff9c2e` focus (focus ring)

**Type and sizes**

- Largest words ("Leave") at 1440px wide: Righteous, 333px, weight 400, line height 0.9, letter spacing 0.005em. At 390px wide: 126px.
- Body text: Be Vietnam Pro, 20px, weight 500, line height 1.35, letter spacing 0, in `#f6ede0`.
- Main button "Join a night walk": 56px tall, corners 28px, side padding 28px, 17px at weight 700, `#041211` on `#ff9c2e`. Full width on phones.

## Interaction

The dial has seven steps, from 1/15 of a second to 30 seconds. The trails grow or shrink at once. Moving or dragging the pointer over the picture paints a light trail that fades at the same rate. "Hold the lights" stops all movement and keeps the picture.

## Accessibility and fallbacks

The headline is a real h1. The dial is a normal slider that says its value in words. Movement can be stopped with a button, and stops off screen. With reduced motion the lights stand still with long trails, and the dial still works. Without WebGL the headline is lamp orange.

## Content

Headline: "Leave it open." Sentence: "Night photography classes for people who are awake anyway." Button: "Join a night walk". Shutter: 1/15, 1/2, 1, 2, 4, 8 and 30 seconds. Say that it is a sample school.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Righteous and Be Vietnam Pro come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `le` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- At 1/15 the lights are dots, and at 30 seconds every letter is a full line of light.
- The headline can be read at every setting.
- The ground mirrors the lights.
- A drawn trail fades at the shutter speed.
- The headline, sentence and button are visible at 1280 by 800.
