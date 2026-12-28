# Somebody Is Up

Build a hero for Night Desk, a fictional pharmacy that never closes. The view goes from a high window down a long avenue at night. Fog lies in the streets and takes the colour of the lamps; higher up it turns into dark teal. A few windows are lit. Deep in the avenue hangs a green cross, the only green in the picture.

## Composition

The headline stands in the dark sky at the left, over two lines, with the sentence and the button under it. The avenue runs to a point right of the middle, where the cross hangs. The hour and its slider sit in a slim row at the bottom left.

## Art direction

Teal black above, sodium orange below, both only as fog and light on concrete. Windows are warm white, a few are blue from a television. Bodoni Moda SC in soft bone for the headline, Bai Jamjuree for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#021215` bg (page background, fills, text)
- `#f3ead9` ink (text, fills, hover)
- `#c5bda8` soft (text, fills)
- `#d67523` lamp (fills)
- `#27ef8e` cross (fills)
- `#27ef8e` focus (focus ring)

**Type and sizes**

- Largest words ("Somebody") at 1440px wide: Bodoni Moda SC, 149.8px, weight 500, line height 0.9, letter spacing -0.035em. At 390px wide: 67.9px.
- Body text: Bai Jamjuree, 19px, weight 500, line height 1.4, letter spacing 0, in `#f3ead9`.
- Main button "Ring the night desk": 54px tall, corners 4px, side padding 28px, 17px at weight 700, `#021215` on `#27ef8e`.

## Interaction

Windows wake one after another around the pointer and stay lit. The slider goes from ten in the evening to six in the morning: windows go out until four, then the first ones return and the sky pales. The view leans a little after the pointer.

## Accessibility and fallbacks

The headline is a real h1 on the darkest part of the sky. The slider speaks the hour and says who is up. With reduced motion the view stands still and windows change at once. Without WebGL or scripting a still dark teal and orange gradient remains.

## Content

Headline: "Somebody is up." Sentence: "Plasters, cough syrup and a chair to wait in, until the sun takes over." Button: "Ring the night desk". Hours from 10 pm to 6 am. Say that the shop is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Bodoni Moda SC and Bai Jamjuree come from Google Fonts. three.js 0.184.0 is imported from jsDelivr by the script; in a project with a bundler, install the `three` package and import it from there. If it cannot load, the page stays complete without the 3D scene. No other library and no build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ngt` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Fog is orange near the street and teal above the roofs.
- Windows under the pointer light up and stay lit.
- At four in the morning hardly any window is lit.
- The green cross can be seen at every hour.
- The headline, the sentence and the button are visible at 1280 by 800.
