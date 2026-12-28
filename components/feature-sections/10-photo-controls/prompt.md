# Photo Controls

Build a feature section for Silverside, a fictional studio that finishes photos for shops, estate agents and families. A photo of a lake fills the section, already finished. Three wide sliders underneath, one for each thing the studio does, are set to what was done and can be moved. Holding a button shows the dull original, so the difference sells the service.

## Composition

The photo fills the width and the height that is left. The headline sits on it at the top left with the main button under it, and a "Hold for the original" button at the top right. A solid band at the bottom has three equal columns, each with the name of a service, its value, a slider and a short sentence. On phones the columns stack.

## Art direction

Neutral near-black band and white type, so the photo is the only colour. Hubot Sans, wide at 700 for the headline and the names, normal at 400 for the sentences. The slider is a plain 2px line with a tall white bar as its handle. The main button is solid white; the hold button is dark. No histogram, toolbar or drawn app window.

## Interaction

Light goes from minus 50 to plus 50 and changes brightness and contrast together. Warmth goes from minus 50 to plus 50 and lays a cool or warm tint over the photo. Level turns the photo up to 6 degrees either way and enlarges it just enough to hide the corners. The sliders start at the values written in the HTML. Holding the button shows the original; letting go brings the finished photo back. "Reset" returns the sliders to where they started.

## Accessibility and fallbacks

Sliders are native range inputs with visible labels and values, so arrow keys work. The hold button also works as a toggle with Enter or Space. The headline has a shade behind it that is not edited, so it stays readable at every setting. With scripting off, the photo, the three explanations and the main button are shown.

## Content

Headline: "Send us the grey one." Services: "Light", "Warmth", "Level", each with one sentence. Button: "Send a photo". The studio is fictional and the photo is a real one, credited on the page. To make it yours, type over the words and swap the img in the HTML: any photo works, best a slightly dull one. Set the value of each slider to the look you want to open with. Any slider can be deleted with its column. A photographer, a print shop, a lighting showroom, a painter or a holiday home can use it.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Hubot Sans comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pc` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The photo looks finished before anything is touched.
- Holding the button shows the untouched photo.
- No empty corner shows at any level.
- The headline is readable at full light.
- The hold button works with mouse, touch and keyboard.
- Values are shown with their sign.
- Deleting one of the three columns breaks nothing.
