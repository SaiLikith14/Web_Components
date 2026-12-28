# Swing Tags pricing section

Build the service menu for Spoke & Chain, a bike repair shop. Three services (Quick check, Full service, Overhaul) hang as kraft paper swing tags on black strings from a pegboard rail on a workshop-blue wall. Each tag has a punched hole, a big slab-serif price, a short list of the work done and a "Book this service" button. Reach for a tag and it sways. "When is it ready?" turns it over to show the turnaround and what you pay now and at pick-up. The tags should feel like objects on a wall, not three cards. A garage, a florist, a tailor or a market stall can use them as they are.

## Composition

- `<section class="sw" aria-labelledby="sw-title">` inside `<main>`, 40px top and 64px bottom padding, content capped at 1200px.
- Header, `6fr 5fr`: on the left the h2 "Pick a tag, we fix the bike", one sentence and the sample note with the photo credit; on the right a wide photo of the workshop. Below 840px the photo follows the words at 5:2.
- 840px and up: `<ul class="sw-rack">` with three equal columns (24px gap) under a full-width 32px pegboard rail. Each tag hangs from its own peg with a different drop (24, 64, 40px) and resting tilt (-2.5, 1.5, -1deg). Tags are at most 300px wide.
- Below 840px: one column with a 48px gap, each tag with its own short rail segment and peg.
- Front: hole, name (h3), price, a dashed rule, a three-item list, the full-width "Book this service" button, and "When is it ready?" as an underlined text button. Full service also carries a red stamp: "Best if you ride most weeks". At 1280x800 all three booking buttons are visible.
- Back: the name, the turnaround in large type, the deposit line, "Book this service" again, and "Turn the tag back" (text button).

## Art direction

- Tokens with the `sw` prefix: wall oklch(42% 0.1 252), wall text oklch(97% 0.01 240), muted wall text oklch(87% 0.035 245), board oklch(60% 0.07 250), board hole oklch(30% 0.06 252), board edge oklch(34% 0.07 252), peg oklch(86% 0.01 250), string oklch(15% 0.01 250), kraft oklch(80% 0.062 72), deep kraft oklch(72% 0.07 68), kraft fibre oklch(76% 0.065 70), ink oklch(22% 0.02 60), soft ink oklch(33% 0.03 60), stamp oklch(40% 0.16 28), wall focus oklch(92% 0.14 95).
- Bitter throughout. 800 for the h2 (`clamp(2.25rem, 3.4vw + 1rem, 3.5rem)`) and the 56px tabular price, 700 for names, 400 to 500 for body.
- Kraft: a faint fibre `repeating-linear-gradient` at 97deg. Tags have 28px top corners and 6px bottom corners. The hole is wall-coloured with a 4px deep-kraft reinforcement ring, and the string runs from the peg into it.
- The pegboard is a `radial-gradient` hole pattern. The stamp is a rotated (-12deg) 88px circle with a double red border and 13px bold red text, which passes 4.5:1 on kraft.

## Interaction

- Sway: hover or focus inside a tag plays a 1300ms rotation about the peg (+4, -3, +1.5 degrees around its tilt). The string rotates with the tag.
- "When is it ready?": the card rotates 180deg on Y over 640ms. Both faces share one grid cell with `backface-visibility: hidden`. A turned tag straightens to 0deg, and only one tag is turned at a time.
- Focus moves to "Turn the tag back". That button or Esc turns the tag back and returns focus to "When is it ready?". The hidden face is `inert`.
- Deposit: `data-deposit` percent (20) of the price read from the tag, rounded to whole money. The balance is the price minus the deposit, so the two always add up.
- One `aria-live="polite"` region announces the service, turnaround and split, debounced by 300ms.

## Accessibility and fallbacks

- "When is it ready?" has `aria-expanded`, `aria-controls` and visually hidden context ("Quick check").
- Focus rings are 3px ink on kraft and appear instantly. Targets are at least 44px.
- Reduced motion: no sway and no 3D turn. The faces crossfade over 160ms instead.
- Without JavaScript: the turning buttons are hidden through `[data-js]` gating, and each tag shows its turnaround and deposit below the front.

## Content

Spoke & Chain, the services, prices ($35, $95, $210), work lists, turnaround times, the deposit rule and the stamp text are sample content. Keep the sample prices line and the parts note.

To make it yours: type over the heading and, on each tag, the name, price (any currency sign works), list, turnaround and stamp. Change the `src` and `alt` of the one photo. Set `data-deposit` to the percent you ask for when booking.

## Dependencies

Google Fonts: Bitter (400, 500, 700, 800). One photo linked from `images.unsplash.com`, credited on the page. No libraries.

## Integrating into an existing codebase

- React or Next.js: map your services to `<SwingTag>` components and lift the turned key to the parent. Move focus with refs, and set `inert` as an attribute.
- Vue: a `turned` ref, a tag component and `:inert` bindings.
- Plain HTML: paste as is and edit the words.
- Map `--sw-*` onto your palette. Keep kraft and string as material colours, and keep every selector under `.sw`.

## Acceptance checks

- [ ] Hover or Tab into a tag and it sways; with reduced motion it does not.
- [ ] "Book this service" is on the front of every tag.
- [ ] "When is it ready?" flips the tag, focus lands on "Turn the tag back", and Esc turns it back.
- [ ] Turning a second tag turns the first back.
- [ ] Deposits read $7 + $28, $19 + $76 and $42 + $168.
- [ ] The hidden face's controls cannot be reached by Tab.
- [ ] With scripting off, the turnaround shows under each front and there are no turning buttons.
- [ ] Below 840px the tags stack with their own rails, with no horizontal scroll at 320px.
