# Letterboard pricing section

Build the pricing section for Common Room, a coworking space. The passes are spelled out in white plastic letters on a black grooved felt letterboard in a small brass frame, like the board behind a café counter. Each row is one pass with its price. Picking a row lifts its letters off the felt, and a panel beside the board shows what the pass includes, what it works out at and one button. The price is on the board only. It should feel like reading a sign, not filling in a form. Cafés, salons, barbers and bars can hang the same board.

## Composition

- `<section class="lb" aria-labelledby="lb-title">` inside `<main>`, 64px top and 80px bottom padding, content capped at 1200px.
- Header (max 640px): the h2 "Passes on the board", one intro sentence, "Sample prices in US dollars".
- 900px and up: a grid of `minmax(0, 7fr) minmax(0, 5fr)` with a 48px gap. The board is on the left and the detail panel on the right, aligned to the top. Below 900px: one column, board first.
- Under the grid: the "Book a tour" outline button and the note "Every pass includes fast Wi-Fi, coffee and tea, the phone booths and 20 printed pages a day."
- Board: a brass frame (12px padding, 8px on phones) around a `<fieldset>`, with a decorative top line "Common Room passes" and four rows at least 56px tall (48px on phones).

## Art direction

- Tokens with the `lb` prefix: wall oklch(95.5% 0.012 85), deeper wall oklch(91% 0.016 82), ink oklch(24% 0.012 60), muted oklch(44% 0.014 60), rule oklch(82% 0.02 80), felt oklch(20% 0.004 60), groove oklch(14% 0.004 60), groove highlight oklch(25% 0.005 60), letter oklch(97% 0.004 90), letter shade oklch(62% 0.006 90), brass oklch(72% 0.11 80), light brass oklch(84% 0.09 88), deep brass oklch(50% 0.09 70), action oklch(24% 0.012 60), action text oklch(97% 0.008 85), action hover oklch(34% 0.03 70).
- Barlow Condensed 500 and 600 for the board letters, the h2, and the 40px pass name. Barlow 400 to 600 for the UI.
- Felt: a `repeating-linear-gradient` with a groove every 10px. Board letters are uppercase and untracked, with a 1px shade and a soft drop shadow so they read as plastic. A long name wraps between words. Their size follows the board width: `clamp(1.125rem, 6.2cqi, 2.125rem)`.
- The frame is a gradient across the three brass tones. A brass pointer peg (a clipped triangle) marks the chosen row.
- The panel is not a card. It sits on the wall under a 4px brass rule: the name, one sentence with the computed figure, Hours, Guests and Lockers in a hairline-ruled `<dl>`, and one primary button.

## Interaction

- Rows are native radios with the input visually hidden. Click, tap, or use the arrow keys.
- Selected row: the peg fades and slides in (160 to 200ms). Every letter lifts 3px with a 16ms stagger (`cubic-bezier(0.3, 1.6, 0.5, 1)`), and its shadow deepens. Hover brightens a row's letters.
- The panel swaps with a 260ms fade and a 6px rise. Each pass has its own block with its own button ("Buy a ten-day pack", "Reserve a fixed desk"); all blocks share one grid cell, so the height never jumps.
- Computed from the price on the board, shared by `data-by`: the ten-day pack a day (10), the fixed desk a day (21), the private room a person (4).
- One `aria-live="polite"` region announces the selection 300ms after the last change.

## Accessibility and fallbacks

- The fieldset has a visually hidden legend, "Choose a pass". The script names each radio from its row ("Ten-day pack, $200") and hides the split letters from screen readers.
- The focused row gets an instant 3px brass outline through `:has(.lb-radio:focus-visible)`.
- Reduced motion: no letter lift, peg slide or panel fade.
- Without JavaScript: the radios ship `disabled` and the script enables them. The board is complete and all four blocks are listed beside it.

## Content

Common Room, the passes, their prices ($25, $200, $340 a month, $890 a month), hours, guests, lockers and the includes note are sample content. Keep the sample prices line.

To make it yours: type over the heading, the names and prices on the board (any currency sign works) and the block beside it for each row, in the same order. Set `data-by`, or delete that part of the sentence. The small line at the top of the board is your name. The board is the picture, so there is no photo.

## Dependencies

Google Fonts: Barlow Condensed (500, 600) and Barlow (400, 500, 600). No libraries.

## Integrating into an existing codebase

- React or Next.js: pass the passes as props, keep the selected one in state, and split letters in a `<BoardText>` component.
- Vue: a `ref` for the selection and a `computed` for the panel.
- Plain HTML: paste as is and edit the words.
- Map `--lb-*` onto your tokens. Keep felt, groove and brass local as material colours, and keep every selector under `.lb`.

## Acceptance checks

- [ ] Arrow keys move through the rows, and each change updates the panel and is announced once.
- [ ] Ten-day pack: "Any ten days in three months. $20 a day." The price shows once, on the board.
- [ ] Fixed desk: "$16.19 a day if you come in 21 days a month."
- [ ] Private room: "$222.50 a person."
- [ ] The chosen row shows the peg as well as the lifted letters.
- [ ] With scripting off, the board and all four blocks read completely.
- [ ] No horizontal scroll from 320px to 1920px.
