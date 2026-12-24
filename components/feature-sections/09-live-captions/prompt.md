# Live Captions

Build a feature section for Subline, a fictional captioning tool for video makers. The section is one full-screen photograph from a woodwork lesson, with real captions running on it. Three features, languages, size and position, are controls that change those captions. It should feel like a player, but honest that the picture is a still.

## Composition

The photo fills the section. The headline sits at the top left over the dark part of the photo. The caption is centred near the bottom, or near the top when moved. One bar along the bottom edge holds play, languages, size and place. On phones the bar stacks into rows and the languages scroll sideways.

## Art direction

Warm dark photo, white type, black caption box, and one amber for the active control. Atkinson Hyperlegible Next, made for easy reading, for everything, and Noto Sans JP for Japanese. The bar is solid near-black. No play button drawn over the picture, no fake progress of a video.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#0d0806` bg (page background, fills, text)
- `#faf8f5` ink (text, hover)
- `#fcb442` amber (fills, text, shadow)
- `#534b45` line (lines)
- `#fcb442` focus (focus ring)

**Type and sizes**

- Largest words ("Said once. Read in five languages.") at 1440px wide: Atkinson Hyperlegible Next, 75.8px, weight 700, line height 0.96, letter spacing -0.045em. At 390px wide: 50.7px.
- Body text: Atkinson Hyperlegible Next, 25.9px, weight 600, line height 1.3, letter spacing 0, in `#faf8f5`.
- Main button "Play": 48px tall, corners 4px, side padding 0px, 17px at weight 700, `#0d0806` on `#fcb442`.

## Interaction

Play runs four caption lines, 2.8 seconds each, and stops at the end; pressing it again pauses or starts over. Four small steps show which line is on and can be pressed to jump. Changing the language swaps the current line at once and sets its language. Size goes from normal to largest in three steps. Place moves the caption to the top or bottom.

## Accessibility and fallbacks

Nothing plays until asked. Languages, size and place are radio groups. The caption has the right lang value, so a screen reader pronounces it. The caption is not a live region while it plays, to avoid talking over the page. The box behind the caption keeps it above 12:1 on any photo. Reduced motion needs no change, since lines swap without movement.

## Content

Headline: "Said once. Read in five languages." Four lines of a woodworking lesson in English, Spanish, French, German and Japanese. The lines are samples; have real translations checked by a speaker.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Atkinson Hyperlegible Next and Noto Sans JP come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `lc` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Every line exists in all five languages.
- The caption never covers the headline or the bar.
- Playing stops by itself after the last line.
- The largest size still fits on a 320px screen.
- Changing the language does not restart the lines.
