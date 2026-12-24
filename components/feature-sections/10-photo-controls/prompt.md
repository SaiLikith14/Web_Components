# Photo Controls

Build a feature section for Silverside, a fictional photo editor. A dull photo of a lake fills the section, and three wide sliders underneath, one for each feature, really edit it. The visitor improves the photo and understands the product by doing it.

## Composition

The photo fills the width and the height that is left. The headline sits on it at the top left, and a "Hold for the original" button at the top right. A solid band at the bottom has three equal columns, each with the name of the feature, its value, a slider and a short sentence. On phones the columns stack.

## Art direction

Neutral near-black band and white type, so the photo is the only colour. Hubot Sans, wide at 700 for the headline and the feature names, normal at 400 for the sentences. The slider is a plain 2px line with a tall white bar as its handle. No histogram, toolbar or drawn app window.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#0e1011` bg (page background, fills, hover)
- `#f7f8fa` ink (text, hover, fills)
- `#5b5e61` line (fills)
- `#fc9417` warm (hover)
- `#1a83db` cool
- `#f7f8fa` focus (focus ring)

**Type and sizes**

- Largest words ("Three sliders. That is the whole editor.") at 1440px wide: Hubot Sans, 67.2px, weight 700, width 112%, line height 0.98, letter spacing -0.045em. At 390px wide: 46.8px.
- Body text: Hubot Sans, 17px, weight 400, line height 1.45, letter spacing 0, in `#f7f8fa`.
- Main button "Hold for the original": 48px tall, corners 2px, side padding 20px, 16px at weight 500, `#f7f8fa` on `#0e1011`.

## Interaction

Light goes from minus 50 to plus 50 and changes brightness and contrast together. Warmth goes from minus 50 to plus 50 and lays a cool or warm tint over the photo. Level turns the photo up to 6 degrees either way and enlarges it just enough to hide the corners. Holding the button shows the original; letting go brings the edit back. "Reset" returns all three to zero.

## Accessibility and fallbacks

Sliders are native range inputs with visible labels and values, so arrow keys work. The hold button also works as a toggle with Enter or Space. The headline has a shade behind it that is not edited, so it stays readable at every setting. With scripting off, the photo and the three explanations are shown.

## Content

Headline: "Three sliders. That is the whole editor." Features: "Light", "Warmth", "Level", each with one sentence. The photo is a real one, credited on the page.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Hubot Sans comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pc` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- With all sliders at zero the photo is untouched.
- No empty corner shows at any level.
- The headline is readable at full light.
- The hold button works with mouse, touch and keyboard.
- Values are shown with their sign.
