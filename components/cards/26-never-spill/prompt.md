# Never Spill

Build a cocktail menu as a carousel for The Long Pour, a fictional bar. Ten photos of drinks are the pieces of one giant wheel that rises from the bottom edge. The wheel turns and the glasses stay level, as on a good tray.

## Composition

The headline stands in the middle at the top. The wheel is much wider than the screen, so that five pieces are visible, the middle one upright. Its hub is a pale disc at the bottom with the name of the drink, what is in it, the price and two arrows. On phones one piece fills the width.

## Art direction

Dark petrol blue, so that orange, green and pink drinks glow. The hub is the colour of lemon peel. Limelight, a face from old bar signs, for the headline and the names, Heebo for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#003845` bg (page background, fills)
- `#f6edb7` ink (text)
- `#f5df74` hub (fills, text)
- `#00252f` dark (text, fills, hover)
- `#f6edb7` focus (focus ring)

**Type and sizes**

- Largest words ("Spin it. We never spill.") at 1440px wide: Limelight, 77.8px, weight 400, line height 1, letter spacing -0.02em. At 390px wide: 46.8px.
- Body text: Heebo, 14px, weight 500, line height 1.4, letter spacing 0, in `#00252f`.

## Interaction

Dragging turns the wheel with weight and it always stops at a drink. Inside each piece the photo turns the other way and hangs level. When the wheel starts or stops, the glasses swing a little. A press on a piece at the side brings it to the top.

## Accessibility and fallbacks

The arrows are buttons and the name of the drink is announced. Only the drink at the top is read out. Reduced motion turns at once and without swinging. Without scripting the drinks are a row that scrolls.

## Content

Headline: "Spin it. We never spill." Ten drinks, each with what is in it and a price. Say that the bar and the prices are samples and credit every photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Limelight and Heebo come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `bw` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The pieces have curved edges and the same gap everywhere.
- A glass is level when the wheel stands still.
- The photo always fills its piece, at any angle.
- The wheel has no first and no last drink.
- Nothing moves when nobody touches it.
