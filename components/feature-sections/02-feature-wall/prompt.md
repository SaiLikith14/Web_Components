# Feature Wall

Build a feature section for Nib, a fictional notes app. Instead of a grid of icons it shows twelve features as one long sentence in very large type. The three that matter most come first and are larger. Any feature can be pressed for a plain explanation, and one button leads on. It should feel confident: this is all of it, nothing hidden.

## Composition

One full-width column. A slim row at the top holds the headline on the left and five choices on the right. The wall of words fills the middle, edge to edge, with the first three words about one and a half times the size of the rest. A band along the bottom holds the name and explanation of the chosen feature, and the main button at its right end. On phones the choices scroll sideways in one row, and the band with the button stays at the bottom of the screen while the wall is in view.

## Art direction

One flat tomato red field with near-black type. Words that do not match the chosen need turn a darker red. The bottom band is near-black with red type, and the button on it is solid red. Funnel Sans at 700 for the wall with tight tracking, 500 for the small text. The chosen word gets a solid block behind it. No icons, no cards.

## Interaction

Each word is a button. Pressing it fills it in and writes its explanation in the band. The choices are All of it, Writing, Finding, Sharing and Keeping. Choosing one dims the words outside it and picks the first word inside it. Arrow keys move along the words.

## Accessibility and fallbacks

The wall is a list, so its length is announced. Words are toggle buttons with aria-pressed. The band is a polite live region. Dimmed words stay above 3:1, which is enough at this size, and can still be pressed. No animation is needed for it to make sense. With scripting off, every explanation is printed under its word.

## Content

Headline: "Everything Nib does." Twelve features, each a name of one or two words and one sentence of plain explanation, sorted into four needs. Button: "Try Nib". The app is fictional. To make it yours, type over the words in the HTML: each list item holds one word and its sentence, and the script reads both from there. Put your three most important ones first. It works for anything that offers a list: the services of a garden firm, the treatments of a clinic, the subjects of a school. There is no photo to replace. If your list needs no sorting, delete the row of choices.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Funnel Sans comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `fw` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Every word can be reached and pressed with the keyboard.
- Each word has its own explanation, written once, beside the word.
- The first three words are clearly larger than the others.
- Choosing a need never hides a word.
- A long word wraps and never runs off a phone screen.
- The band never covers a word on a desktop screen.
- The section still works after the row of choices is deleted.
