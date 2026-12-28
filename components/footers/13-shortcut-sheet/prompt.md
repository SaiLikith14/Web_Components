# Shortcut Sheet footer

Build the footer of a fictional project-tracking product called Relay that behaves like the app it belongs to. Beside three tidy groups of links sit “Start a workspace”, a support address, a switch for the theme of the whole page (Light, Dark, System), and the line “Press ? for keyboard shortcuts”, which opens a sheet in a native `<dialog>`. Calm, neutral and precise, with one teal accent.

## Composition

- Container capped at 1200px and centred.
- Desktop (1024px and up): two columns, 5 to 7. Left: mark and name, one sentence, the button, email and street address, the theme switch, the shortcut line. Right: three groups of links. A base row spans both under a hairline: copyright left, legal links right.
- Tablet: one column, the groups three across. Mobile: the groups two across.

## Art direction

- Two sets of colour tokens, light and dark, on `:root`; one set of working tokens picks between them. A cool near-white and a cool near-black, never pure.
- IBM Plex Sans; IBM Plex Mono only inside `<kbd>`.
- Teal only on the mark, the button, the icon of the chosen theme, link underlines and focus rings.
- The switch is a 12px-radius track; the chosen part is a small raised pill. Each `<kbd>` is a small square key with a thicker bottom edge.

## Interaction

- Theme: three radio buttons. The working tokens are set on `html` with `:has()`, so everything on the page that uses them changes at once, also without JavaScript. The script remembers the choice and writes `data-theme="light"` or `"dark"` on `<html>` for pages that have their own dark rules. System follows the computer.
- Shortcuts: press `?` anywhere except in a text field, or press the line. The dialog fades in and rises 8px; Esc, Close or a click outside closes it and focus goes back to where it was.
- On a Mac, `Ctrl` keys read `Cmd`.

## Accessibility and fallbacks

- The switch is a `<fieldset>` with the legend “Page theme”; arrow keys move between options. The dialog is labelled by its heading and its rows are `<dl>` lists.
- Instant 2px teal focus outlines; targets at least 44px tall. Text passes 4.5:1 in both themes.
- Reduced motion: the dialog appears without movement.
- Without JavaScript the theme still changes and the shortcut line is hidden.

## Content

- Your own words: type them over the name, the sentence, the button, the links and the shortcuts. There is no photo; swap the small two-dot drawing for your logo.
- For the theme to reach your page, use `--ss-bg`, `--ss-surface`, `--ss-text`, `--ss-muted`, `--ss-rule` and `--ss-accent` in it, or write your dark rules under `[data-theme="dark"]`. If your page has no dark colours, delete the fieldset.
- Names and addresses are samples; the dialog says the shortcuts are samples.

## Dependencies

Google Fonts: IBM Plex Sans (400, 500, 600) and IBM Plex Mono (500). No libraries.

## Integrating into an existing codebase

- Plain HTML: paste the footer, the CSS and the script; delete the sample page.
- React or Next.js: drive your own theme provider from these radios; open the dialog through a ref; register the `?` listener once and remove it on unmount. Share the shortcut list with your real key handler.
- Vue: the same with `v-model` on the radios.
- Keep every selector under `.ss`, apart from the token rule on `html`.

## Acceptance checks

- Dark and Light change the footer and the sample page above it; System follows the computer.
- The choice survives a reload.
- `?` opens the sheet; typing `?` in a text field does not.
- Closing returns focus to where it was.
- One more link in a group, or one fewer group, still looks tidy.
- No sideways scroll from 320 to 1920px.
