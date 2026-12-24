# Bento Tiles footer

Build a footer for Fieldnote, a note-taking app, as a bento grid of five tiles of different sizes, each doing one job: newsletter, downloads, contact with a copy button, a sample changelog and the site map. Tiles sit in one layer on a soft grey field, never nested, and lime is spent only on the Subscribe button and text selection. Tidy, friendly, useful.

## Composition

- Container capped at 1200px and centred; padding 64px top and 48px sides from 1100px, 48px and 32px on tablets, 32px and 16px on phones. Tile gap 16px (12px on phones).
- Desktop (1100px and up): four equal tracks, `repeat(4, minmax(0, 1fr))`, with areas
  `"news news down down" "news news contact log" "map map map map"`.
  The newsletter is the big 2 by 2 tile; the site map is a full-width strip of four groups.
- Tablet (768px to 1099px): two tracks, areas `"news down" "news contact" "log log" "map map"`.
- Mobile: one column in source order: newsletter, download, contact, changelog, site map.
- Under the grid, a base row: the Fieldnote mark and wordmark left, the copyright right.

## Art direction

- Palette, OKLCH tokens on `:root`:
  - `--bt-field` oklch(94.2% 0.006 250), the footer
  - `--bt-tile` oklch(98.8% 0.003 250), tiles and the input
  - `--bt-tile-edge` oklch(88.5% 0.008 250) and `--bt-tile-edge-hover` oklch(74% 0.01 250)
  - `--bt-text` oklch(24% 0.016 258), text, outlined buttons, focus rings
  - `--bt-muted` oklch(46% 0.012 255), secondary text
  - `--bt-input-edge` oklch(62% 0.01 255), the field edge at 3:1
  - `--bt-lime` oklch(89% 0.19 128) with `--bt-lime-ink` oklch(25% 0.05 130) on it
  - `--bt-error` oklch(50% 0.17 28)
- Type: Plus Jakarta Sans 400 to 700. Newsletter title `clamp(1.5rem, 1.2rem + 1.2vw, 2.125rem)` at 600; other tile titles 18px 600; body 16px at 1.55; small text 14px.
- Tiles: 1px edge, 16px radius, 24px padding (32 to 40px for the newsletter). No shadows.
- Buttons are 48px pills: outlined in `--bt-text` for downloads and Copy email, lime-filled for Subscribe only. The input is 48px tall with a 12px radius, matching the button.

## Interaction

- Newsletter, on submit:
  - Empty: "Enter your email address." in the error colour; the field gets `aria-invalid="true"` and a red edge (the border width never changes).
  - Malformed: "That address needs an @ and a domain, like you@example.com."
  - After a failed try, the message re-validates as you type and clears when the address is valid.
  - Valid: "Demo: nothing was sent. A live form would add you@… to the list." The field clears. The form has an empty `data-endpoint` to wire up.
- Copy email: copies `help@fieldnote.app` with the Clipboard API (textarea fallback) and says "Copied to your clipboard" for 2.4s, or points to the mailto link if copying is blocked.
- Tiles: hover darkens the edge; `:focus-within` turns it to `--bt-text`, so you can see which tile holds focus. Buttons press 1px down; outlined buttons fill with the field grey on hover.

## Accessibility and fallbacks

- Each tile is a `<section>` labelled by its heading; the site map tile is the `<nav aria-label="Site map">` itself.
- The input has a visible label and `aria-describedby` to the message line, which is `aria-live="polite"` and reserves one line so the tile does not jump.
- Focus: 2px `--bt-text` outline, 2px offset, instant. Targets are at least 44px tall.
- Reduced motion: no press movement.
- No JavaScript: every link works; a `<noscript>` style hides Copy email; the form falls back to a normal post to `#`.
- The changelog is labelled "Sample changelog" and uses `<time datetime>`.

## Content

Headlines, the email address, download targets, the three changelog rows and all link labels are placeholders. Store names stay as text; do not add store badges or logos.

## Dependencies

Google Fonts: Plus Jakarta Sans (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: a `BentoFooter` with small tile components. Keep the newsletter as a controlled form with `status` (`idle`, `error`, `demo`); replace the demo branch with a real request and show success only after the response. Clear the copy timeout on unmount.
- Vue: the same with `ref()` state.
- Plain HTML: paste as is and set `data-endpoint`.
- Map the tokens onto your neutrals and brand accent; if your accent is darker than lime, switch `--bt-lime-ink` to a light ink to keep 4.5:1. Keep selectors under `.bt` and keep the grid areas named so reordering is a one-line change.

## Acceptance checks

- [ ] At 1440px the newsletter tile spans two columns and two rows; the site map spans the full width.
- [ ] At 390px the tiles stack in the order newsletter, download, contact, changelog, site map.
- [ ] Submitting empty or malformed input shows the right inline error; a valid address shows the demo message.
- [ ] Copy email puts `help@fieldnote.app` on the clipboard and announces it.
- [ ] No tile is nested in another bordered box.
- [ ] Every control shows an instant focus ring and is at least 44px tall.
- [ ] No horizontal scroll from 320px to 1920px.
