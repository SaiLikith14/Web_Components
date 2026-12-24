# Feature Wall

Build a feature section for Nib, a fictional notes app. Instead of a grid of icons it shows every feature as one long sentence in very large type. Any feature can be pressed for a plain explanation. It should feel confident: this is all of it, nothing hidden.

## Composition

One full-width column. A slim row at the top holds the headline on the left and four choices on the right. The wall of words fills the middle, edge to edge. A band along the bottom holds the name and explanation of the chosen feature. On phones the choices scroll sideways in one row and the band stays at the bottom of the screen while the wall is in view.

## Art direction

One flat tomato red field with near-black type. Words that do not match the chosen need turn a darker red. The bottom band is near-black with red type. Funnel Sans at 700 for the wall with tight tracking, 500 for the small text. The chosen word gets a solid block behind it. No icons, no cards.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fb5c3d` bg (page background, fills, text)
- `#1b0a08` ink (text, fills)
- `#892b1e` dim (text)
- `#1b0a08` focus (focus ring)

**Type and sizes**

- Largest words ("Quick notes,") at 1440px wide: Funnel Sans, 80px, weight 700, line height 1, letter spacing -0.055em. At 390px wide: 40.6px.
- Body text: Funnel Sans, 22.5px, weight 500, line height 1.35, letter spacing 0, in `#fb5c3d`.
- Main button "Quick notes,": 86px tall, corners 0px, side padding 8px, 80px at weight 700, `#fb5c3d` on `#1b0a08`.

## Interaction

Each word is a button. Pressing it fills it in and writes its explanation in the band. The choices are All, Writing, Finding, Sharing and Keeping. Choosing one dims the words outside it and picks the first word inside it. Arrow keys move along the words.

## Accessibility and fallbacks

The wall is a list, so its length is announced. Words are toggle buttons with aria-pressed. The band is a polite live region. Dimmed words stay above 3:1, which is enough at this size, and can still be pressed. No animation is needed for it to make sense.

## Content

Headline: "Everything Nib does." Twenty features, each a name of one to three words and one sentence of plain explanation, sorted into four needs. The app is fictional. The number of features is counted from the list, never typed.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Funnel Sans comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `fw` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Every word can be reached and pressed with the keyboard.
- Each word has its own explanation.
- Choosing a need never hides a word.
- The words fill the width without a gap at any size.
- The band never covers a word on a desktop screen.
