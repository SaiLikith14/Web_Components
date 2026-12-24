# Terminal Sitemap footer

Build a footer for Patchwork, a developer CLI, that is a working terminal pane. The sitemap is printed as the output of `ls ./site` and `ls ./elsewhere`, every name is a real link, and under it sits a live prompt with a blinking block caret that answers a handful of commands. Warm amber on dark brown; monospace is the material because the product is a command line.

## Composition

- Container capped at 1200px and centred.
- Desktop (1024px and up): padding 80px top, 64px bottom, 48px sides. Grid `minmax(0, 4fr) minmax(0, 8fr)`, 48px gap. Left: the lowercase wordmark `patchwork`, a one-line tagline, and the legal lines pinned to the column's bottom. Right: the pane, then a row of command chips.
- Tablet (768px to 1023px): one column (wordmark and tagline, pane, chips, legal), 64px top, 32px sides.
- Mobile: the same column with 16px sides; the `ls` listings drop from four columns to two below 560px.
- Inside the pane: `$ ls ./site`, eight directory links (`docs/`, `install/`, `guides/`, `changelog/`, `plugins/`, `community/`, `status/`, `contact/`), `$ ls ./elsewhere`, four file-style links (`github`, `discord`, `mastodon`, `rss.xml`), the output area, then the prompt.

## Art direction

- OKLCH tokens on `:root`:
  - `--ts-field` oklch(16.5% 0.016 55), footer background
  - `--ts-pane` oklch(19.5% 0.02 58), pane surface
  - `--ts-rule` oklch(36% 0.04 64), pane border and chip outlines
  - `--ts-amber` oklch(83% 0.14 75), text, links, caret
  - `--ts-amber-dim` oklch(70% 0.085 70), prompt symbol, secondary output, files
  - `--ts-amber-ink` oklch(18% 0.02 55), text on an amber fill
  - `--ts-error` oklch(77% 0.12 42), the error line
  - `--ts-page`, `--ts-page-ink`, the sample page only
- Type: JetBrains Mono 400, 500 (directories), 700 (wordmark). Base 15px at 1.6; the input is 16px so phones do not zoom. Wordmark `clamp(2.25rem, 1.6rem + 2.4vw, 3.5rem)`, tracking -0.02em.
- Pane: 1px border, 8px radius, 16 / 24 / 32px padding by breakpoint. No title bar, no traffic lights, no glow, no scanlines.
- Hover on links and chips is an instant inverse: amber fill, dark text.

## Interaction

- Commands: `help` lists commands; `docs` prints links to docs, install and guides; `changelog` prints three sample releases; `contact` prints a mailto link and where to file bugs; `top` scrolls the page up; `clear` empties the output. Each run first echoes `$ command`.
- Unknown input prints `patchwork: "xyz" is not a command here. Type help to see the list.` in the error colour.
- Tab completes a unique prefix and prints candidates for an ambiguous one; on an empty or complete input Tab moves focus as normal, so keyboard users are never trapped. Up and Down recall history.
- Output keeps the last three entries, so the footer never grows without bound.
- The caret is a 1ch block moved with `transform: translateX(calc(var(--ts-col) * 1ch))`, where `--ts-col` is the input's `selectionStart`; `mix-blend-mode: difference` inverts the character under it. It blinks (1.1s, `steps(1)`) only while focused, holds solid while typing, and rests at 45% opacity when unfocused.
- Chips run the same six commands with a tap, without opening the phone keyboard.

## Accessibility and fallbacks

- Both listings are labelled `<nav>` elements ("Site map", "Elsewhere"). The input has a visually hidden label; the output is `role="log"`, so new entries are announced politely.
- Links, chips and the input get an instant 2px amber focus outline and are at least 44px tall.
- Reduced motion: no blinking; `top` jumps instead of smooth scrolling.
- No JavaScript: every link is plain HTML; a `<noscript>` style hides the prompt and chips.
- Amber and dim amber are both well above 4.5:1 on the pane.

## Content

The wordmark, tagline, link targets, email address, legal lines and the changelog rows are placeholders. The changelog output is labelled "Sample changelog"; replace it with real releases or remove the command.

## Dependencies

Google Fonts: JetBrains Mono (400, 500, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: a client component. Keep the command table as an object of functions returning JSX, hold entries and history in state, and write `--ts-col` from a ref. Render the prompt only after mount instead of the `<noscript>` style.
- Vue: the same with `ref()` state and `@keydown` on the input.
- Plain HTML: paste the markup, CSS and script.
- Map `--ts-amber` to your accent and `--ts-field` / `--ts-pane` to dark surfaces. Keep every selector under `.ts`, route the links to real pages, and keep the command list short.

## Acceptance checks

- [ ] All six commands work by typing plus Enter and by chips.
- [ ] An unknown command prints a friendly error.
- [ ] Tab turns `ch` into `changelog`; Tab on an empty prompt moves focus onward.
- [ ] The caret follows the cursor when you use the arrow keys or click inside the text.
- [ ] Every link and control shows an instant focus outline and is at least 44px tall.
- [ ] With reduced motion, the caret is steady and `top` scrolls instantly.
- [ ] With JavaScript off, all links show and the prompt is hidden.
- [ ] No horizontal scroll from 320px to 1920px.
