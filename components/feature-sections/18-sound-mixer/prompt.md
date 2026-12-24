# Sound Mixer

Build a feature section for Nightdesk, a fictional sound machine for sleeping. Its features are sounds, so the section is a mixer that visitors can really hear. Four full-height columns are the four sounds, and the height of each colour is its volume. It should feel dark, calm and physical.

## Composition

Four equal columns fill the section from edge to edge and top to bottom. The headline lies over the top of them on the left, with the Listen button at the top right. Each column has its name and its level at the bottom. On phones the headline and the button come first and the four columns stay side by side below.

## Art direction

Near-black teal, with four fills on one ramp from deep teal to pale mint. Readex Pro at 700 for the headline, 500 for the names and 300 for the large levels. No knobs, wave drawings, icons or glow. Columns are divided only by their fills.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#031516` bg (page background, fills, hover)
- `#edf8f5` ink (text, hover)
- `#003d46` 1
- `#004d51` 2
- `#005d59` 3
- `#15695b` 4
- `#163335` line (shadow)
- `#a3f5d8` mint (lines, text, fills)
- `#a3f5d8` focus (focus ring)

**Type and sizes**

- Largest words ("Turn the night down.") at 1440px wide: Readex Pro, 84.8px, weight 700, line height 0.94, letter spacing -0.065em. At 390px wide: 56.6px.
- Body text: Readex Pro, 16px, weight 400, line height 1.35, letter spacing 0, in `#edf8f5`.
- Main button "Storm": 56px tall, corners 28px, side padding 24px, 17px at weight 500, `#a3f5d8` on `#031516`.

## Interaction

Nothing sounds until Listen is pressed; then the four sounds fade in over half a second. Dragging anywhere in a column sets its level at once, seen and heard. Two presets, "Storm" and "Night train", move all four levels. Pressing the button again fades the sound out. The sound also stops when the tab is hidden.

## Accessibility and fallbacks

Each column is a native vertical range input with the name of the sound as its label, so arrow keys work. The section is complete without sound. The button says what it will do. Text stays above 4.5:1 on every fill and on the dark field. With scripting off, the names and the descriptions are shown.

## Content

Headline: "Turn the night down." Sounds: "Rain", "Waves", "Fan", "Hum". All four are made with Web Audio from noise and two low tones, so there are no files to load. The product is fictional.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Readex Pro comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sm` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- No sound plays before the visitor asks for it.
- Each column changes only its own sound.
- A level of zero is silent.
- The sound stops when the tab is hidden.
- The page can still be scrolled with a finger beside the columns.
