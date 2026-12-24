# Swing Tags pricing section

Build the service menu for Spoke & Chain, a bike repair shop. Three services (Quick check, Full service, Overhaul) hang as kraft paper swing tags on black strings from a pegboard rail on a workshop-blue wall. Each tag has a punched hole, a big slab-serif price and a short list of the work done. Reach for a tag and it sways. Turn it over and the back shows the turnaround, what you pay to book and at pick-up, and a booking link. The tags should feel like objects on a wall, not three cards.

## Composition

- `<section class="sw" aria-labelledby="sw-title">` inside `<main>`, 64px top and 80px bottom padding, content capped at 1200px.
- Header (max 620px): the h2 "Pick a tag, we fix the bike", one intro sentence, and "Sample prices in US dollars. Parts are extra and quoted first."
- 840px and up: `<ul class="sw-rack">` with three equal columns (24px gap) under a full-width 32px pegboard rail. Each tag hangs from its own peg with a different drop (24, 64, 40px) and resting tilt (-2.5, 1.5, -1deg). Tags are at most 300px wide.
- Below 840px: one column with a 48px gap, each tag with its own short rail segment and peg.
- Front: hole, name (h3), price, a dashed rule, a three-item list, and "Turn over". Full service also carries a red stamp: "Best if you ride most weeks".
- Back: the name, the turnaround in large type, the deposit line, "Book this service" (primary), and "Turn the tag back" (text button).

## Art direction

- Tokens with the `sw` prefix: wall oklch(42% 0.1 252), wall text oklch(97% 0.01 240), muted wall text oklch(87% 0.035 245), board oklch(60% 0.07 250), board hole oklch(30% 0.06 252), board edge oklch(34% 0.07 252), peg oklch(86% 0.01 250), string oklch(15% 0.01 250), kraft oklch(80% 0.062 72), deep kraft oklch(72% 0.07 68), kraft fibre oklch(76% 0.065 70), ink oklch(22% 0.02 60), soft ink oklch(33% 0.03 60), stamp oklch(40% 0.16 28), wall focus oklch(92% 0.14 95).
- Bitter throughout. 800 for the h2 (`clamp(2.25rem, 3.4vw + 1rem, 3.5rem)`) and the 56px tabular price, 700 for names, 400 to 500 for body.
- Kraft: a faint fibre `repeating-linear-gradient` at 97deg. Tags have 28px top corners and 6px bottom corners. The hole is wall-coloured with a 4px deep-kraft reinforcement ring, and the string runs from the peg into it.
- The pegboard is a `radial-gradient` hole pattern. The stamp is a rotated (-12deg) 88px circle with a double red border and 12px bold red text, which passes 4.5:1 on kraft.

## Interaction

- Sway: hover or focus inside a tag plays a 1300ms rotation about the peg (+4, -3, +1.5 degrees around its tilt). The string rotates with the tag.
- Turn over: the card rotates 180deg on Y over 640ms. Both faces share one grid cell with `backface-visibility: hidden`. A turned tag straightens to 0deg, and only one tag is turned at a time.
- Focus moves to "Book this service". "Turn the tag back" or Esc turns it back and returns focus to "Turn over". The hidden face is `inert`.
- Deposit: 20% of the sample price, rounded to dollars. The balance is the price minus the deposit, so the two always add up.
- One `aria-live="polite"` region announces the service, turnaround and split, debounced by 300ms.

## Accessibility and fallbacks

- "Turn over" has `aria-expanded`, `aria-controls` and visually hidden context ("the Quick check tag").
- Focus rings are 3px ink on kraft and appear instantly. Targets are at least 44px.
- Reduced motion: no sway and no 3D turn. The faces crossfade over 160ms instead.
- Without JavaScript: the turning buttons are hidden through `[data-js]` gating, and each tag shows its back below the front.

## Content

Spoke & Chain, the services, prices ($35, $95, $210), work lists, turnaround times, the deposit rule and the stamp text are sample content. Keep the sample prices line and the parts note.

## Dependencies

Google Fonts: Bitter (400, 500, 700, 800). No libraries.

## Integrating into an existing codebase

- React or Next.js: map `SERVICES` to `<SwingTag>` components and lift the turned key to the parent. Move focus with refs, and set `inert` as an attribute.
- Vue: a `turned` ref, a tag component and `:inert` bindings.
- Plain HTML: paste as is and edit `SERVICES` and `DEPOSIT_RATE`.
- Map `--sw-*` onto your palette. Keep kraft and string as material colours, and keep every selector under `.sw`.

## Acceptance checks

- [ ] Hover or Tab into a tag and it sways; with reduced motion it does not.
- [ ] "Turn over" flips the tag, focus lands on "Book this service", and Esc turns it back.
- [ ] Turning a second tag turns the first back.
- [ ] Deposits read $7 + $28, $19 + $76 and $42 + $168.
- [ ] The hidden face's controls cannot be reached by Tab.
- [ ] With scripting off, both sides show stacked and there are no turning buttons.
- [ ] Below 840px the tags stack with their own rails, with no horizontal scroll at 320px.
