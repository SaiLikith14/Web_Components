# Command Bar

Build a hero for Flint, a fictional deploy tool for small teams. The hero is a command line set at headline size. Visitors type into it, the commands under it narrow down, and pressing Enter runs one and prints its output. The whole product is explained by using it.

## Composition

A slim top row, then the headline and the sentence side by side in a short row. The command line takes the full width below, as tall as two lines of text, between two thick black rules. Under it are two columns: the matching commands on the left and the output on the right. The main button sits at the end of the top row. On phones the button follows the sentence, and the output comes under the list.

## Art direction

Near-black on white, and white on near-black for the chosen command. No grey except for one shade used on descriptions. Set everything in Martian Mono, a variable monospace. Use its narrow width for the headline and the command line, and the normal width for the rest. No window frame, no coloured text, no rounded corners.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fbfdff` bg (page background, fills, text)
- `#08090b` ink (text, fills, lines)
- `#535558` soft (text)
- `#08090b` focus (focus ring)

**Type and sizes**

- Largest words ("Everything is a command.") at 1440px wide: Martian Mono, 77.3px, weight 700, width 75%, line height 1, letter spacing -0.085em. At 390px wide: 50.7px.
- Body text: Martian Mono, 16px, weight 400, width 87.5%, line height 1.55, letter spacing 0, in `#08090b`.
- Main button "Install Flint": 52px tall, corners 0px, side padding 24px, 15px at weight 600, `#fbfdff` on `#08090b`. Full width on phones.

## Interaction

Typing filters commands by name and description. The up and down keys move the choice, Enter runs it, Tab completes the name and Esc clears the line. Pointing at a command chooses it and a click runs it. Output appears line by line, 90 milliseconds apart. A new command stops the last one. A name that does not exist gets a helpful reply.

## Accessibility and fallbacks

The field is a combobox with a listbox, and the chosen command is given by `aria-activedescendant`. Output is a log region that is announced. The field never takes focus by itself on load. Reduced motion prints the output at once. With scripting off, all commands and one finished output are on the page.

## Content

Headline: "Everything is a command." Sentence: "Ship, roll back and read logs without touching a mouse." Button: "Install Flint". Seven commands with short descriptions and believable sample output. Say that the project is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Martian Mono comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cb` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Every command can be found by a word in its description.
- Up and down wrap around at both ends.
- Running two commands quickly never mixes their output.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
- The command line stays readable at 320px.
