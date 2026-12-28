# Front Page

Build a hero for The Kerb, a fictional weekly newsletter about one street. Broad webs of pink newsprint come out of the dark, run over a steel roller, fall straight down in front of the visitor and go away under a second roller. They are printed with seven real front pages, each with a street photograph.

## Composition

The press fills the right two thirds and runs out of the screen on that side. The words stand on plain black at the left: brand, a very large headline, one sentence and the sign-up form. Below them stand the title of the issue on the press and its controls. On phones the press takes the upper part of the screen.

## Art direction

Black, salmon newsprint and white steel. The photographs are printed in one black ink on the pink. Grenze Gotisch, a broken letter, for the nameplate and the headline, Gelasio for all else. Light falls from the front, so the paper fades into the dark behind.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#0b0605` black (fills)
- `#f4a991` pink (text, lines, fills)
- `#170c09` ink (text)
- `#cdd1d6` steel (hover)
- `#f4a991` focus (focus ring)

**Type and sizes**

- Largest words ("Big news") at 1440px wide: Grenze Gotisch, 131.3px, weight 800, line height 0.78, letter spacing -0.025em. At 390px wide: 78.7px.
- Body text: Gelasio, 24px, weight 500, line height 1.25, letter spacing 0, in `#f4a991`.
- Main button "Send me Friday": 56px tall, corners 0px, side padding 24px, 18px at weight 700, `#170c09` on `#f4a991`.

## Interaction

Drag up or down to pull the paper, with momentum; it always comes to rest with a whole front page in view. Two arrows step to an older or a newer issue. "Run the press" sends many pages past in a blur and stops on another issue. On arrival the press slows down to the newest one. On phones it stands still on the newest page from the start, so the first thing anyone sees can be read.

## Accessibility and fallbacks

The headline is a real h1 and the form has a labelled field and an error text. The title of the issue on the press is announced after it stops. The arrows and the run control are buttons. With reduced motion pages change at once. Without WebGL or scripting the newest photograph and its story stand in place of the press.

## Content

Headline: "Big news from one small street." Sentence: "One true story from the pavement, every Friday." Button: "Send me Friday". Seven issues, each with a headline, a photograph and two sentences that can be read. Say that the newsletter is a sample. To use your own, type over the heading and the brand, and change the seven stories in the HTML: a photo, a headline, two sentences and a last line. The first issue number and the strap line are `data-issue` and `data-strap`. Any photo is printed in one ink on the pink, so colour photos of all kinds fit. The pages can also be a menu, a match report or a school paper.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Grenze Gotisch and Gelasio come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `kb` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The text on the paper is upright on the falling part and never mirrored.
- Fast paper blurs along its own direction.
- The press always stops on a whole page, and a phone opens on one.
- Nothing is drawn while the paper stands still.
- The headline, sentence and form are visible at 1280 by 800.
