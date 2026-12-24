# Install Line

Build a call to action for Tarn, a fictional command-line backup tool. Developers do not want a button that leads to a page that shows a command. They want the command. So the command is the button: it fills the section and copies itself when pressed.

## Composition

The headline is at the top left with the choice of system at the top right. The command takes the middle, broken at its natural spaces into two or three giant lines, starting with a prompt sign. A bar along the bottom holds what the press will do on the left and what to run next on the right. On phones the systems sit under the headline and the command keeps the same breaks.

## Art direction

Very dark pine and one sharp lime. Reddit Mono everywhere, at 700 for the command, 500 for the headline and 400 for the rest. The whole command area turns lime with dark text when hovered or copied. No fake terminal window, no three coloured dots, no typing animation, no glow.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#032116` bg (page background, fills, text)
- `#c9f14c` ink (text, fills, hover)
- `#a9c999` soft (text)
- `#28523c` line (lines)
- `#c9f14c` focus (focus ring)

**Type and sizes**

- Largest words ("winget install") at 1440px wide: Reddit Mono, 184.4px, weight 700, line height 1, letter spacing -0.075em. At 390px wide: 94.3px.
- Body text: Reddit Mono, 17px, weight 400, line height 1.45, letter spacing -0.02em, in `#a9c999`.
- Main button "winget installtarn": 657px tall, corners 0px, side padding 36px, 184.4px at weight 700, `#c9f14c` on `#032116`.

## Interaction

The page guesses the visitor's system and picks Mac, Windows or Linux. Pressing a system swaps the command. Pressing the command copies it, turns the area lime, and changes the bar to "Copied. Paste it in your terminal." for as long as the pointer stays, then goes back after a few seconds. The font size follows the longest word, so nothing ever breaks in the middle.

## Accessibility and fallbacks

The command is a real button named "Copy: brew install tarn". The systems are radio buttons, so arrow keys work. The result is announced. If the clipboard is blocked, the text is selected instead. Both colour pairs are above 7:1. The colour change is instant under reduced motion. With scripting off, the Mac command shows as text that can be selected.

## Content

Headline: "Back up in one line." Line: "Free and open source. It keeps your backups in plain folders." Commands: `brew install tarn`, `winget install tarn`, `curl -fsSL tarn.example/install | sh`. Next step: `tarn keep ~/work`. The tool does not exist, so the commands are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Reddit Mono comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `in` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The copied text is exactly the command shown, on one line.
- The guess is right on Windows, Mac and Linux.
- No word of a command breaks at 320px.
- The copied state clears itself.
- The command is visible at 1280 by 800.
