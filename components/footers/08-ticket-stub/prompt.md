# Ticket Stub footer

Build a footer for Northside Hall, a fictional music venue, whose main block is a large perforated concert ticket on a charcoal field. The main part lists three upcoming shows (labelled "Sample listings") with a Tickets link each; the stub on the right holds box office hours and the address, behind a dashed perforation with two punched semicircles. Dragging the stub away, or pressing "Tear stub", tears it off: it rotates and drops past the footer edge, revealing "See you at the door" and a directions link.

## Composition

- Root `<footer class="tk">` with `overflow: clip` so the torn stub is cropped by the footer edge; inner container capped at 1280px and centred.
- Top row on the field: footer nav left; social text links and copyright right; stacked on mobile.
- Desktop (900px and up): the ticket is a grid of `minmax(0, 1fr)` and `minmax(280px, 30%)`. Main part: the venue name in huge red caps with "Admit one" and "Sample listings" beside it, then an ordered list of three shows (date in a 9.5rem column, act and meta line, Tickets on the right) divided by dashed rules, then the Tear button and a hint.
- Stub slot: the stub (box office, sample hours, address) sits over a "door" layer in the same grid cell holding "See you at the door" and "Get directions".
- Mobile: the ticket stacks, with the perforation above the stub.

## Art direction

- Tokens: `--tk-field` oklch(26% 0.008 250) charcoal, `--tk-field-ink` oklch(94% 0.025 165), `--tk-field-ink-2` oklch(80% 0.02 165), `--tk-stock` oklch(93% 0.045 165) mint ticket stock, `--tk-red` oklch(51% 0.2 27) signal red, `--tk-red-deep` oklch(42% 0.17 27), `--tk-ink` oklch(21% 0.012 165), `--tk-ink-2` oklch(35% 0.02 165), and a shadow colour.
- Display: Anton, uppercase, line-height 1.02; venue name 44 to 96px, dates 28 to 32px, stub heading 32 to 40px. Text: Courier Prime 400 and 700 at 16px.
- A 2px red frame inset inside the main part, 12px outer radius, 2px dashed rules between shows, a 3px dashed perforation, 32px punches in the field colour.

## Interaction

- Idle: stub attached; the door layer is `inert` and covered.
- Drag (pointer events with `setPointerCapture`): the stub follows rightward movement, translating down 0.12 times the distance and rotating up to 9 degrees. Release past 72px tears it, otherwise it springs back. `touch-action: pan-y` keeps vertical scrolling.
- Tear: `is-torn` moves the stub `translate(14%, 62%) rotate(9deg)` from its top-left corner (mobile `translate(6%, 68%) rotate(-6deg)`) over 700ms `cubic-bezier(0.55, 0, 0.35, 1)` with a soft shadow. The door loses `inert`; the button reads "Reattach".
- Reattach: the stub rises back with the same transition.
- Every link and button has hover and active states (160ms).

## Accessibility and fallbacks

- One `<footer>`; link rows in `<nav aria-label="Footer">` and `<nav aria-label="Social">`.
- The button is the keyboard and assistive-tech alternative to dragging; an `aria-live="polite"` line announces "Stub torn off. See you at the door." and "Stub reattached."
- Instant 2px focus outlines; all targets 44px tall.
- Reduced motion: no rotation or drop; the torn stub fades out instantly and the door shows.
- Without JavaScript the tear controls stay hidden and the door content flows below the stub, so directions stay visible.
- Contrast: red on mint above 5:1; ink and field text above 12:1.

## Content

- Nav: What’s on, Hire the hall, Access, Membership, Contact. Socials: Instagram, Bandcamp.
- Sample shows: The Lantern Choir (Fri 15 Jan), Mira Okafor Quartet (Sat 23 Jan), Low Tide Static (Thu 4 Feb), each with genre and doors time. Keep a "Sample" label until real listings load.
- Box office: Tue to Sat, 12:00 to 18:00, show nights until last entry (sample hours); 3 Foundry Lane, Leeds LS7 2QT.
- All `#` targets are placeholders.

## Dependencies

- Google Fonts: Anton, Courier Prime (400, 700).

## Integrating into an existing codebase

- Plain HTML: paste the footer, the `.tk` CSS and the script.
- React or Next.js: keep `torn` in state, toggle the class, attach pointer handlers to the stub with a ref for the drag distance, and set `inert` from state. Map listings from your events API.
- Vue: a `ref` for `torn`, the same handlers, `:inert="!torn"`.
- Map stock, red and ink onto your tokens; keep the `tk-` prefix and `overflow: clip` on the root.

## Acceptance checks

- At 390, 768 and 1440px the ticket fits with no horizontal scroll and the punches sit on the perforation.
- Dragging under 72px springs back; further tears the stub.
- "Tear stub" and "Reattach" work by keyboard and are announced.
- "Get directions" is reachable by Tab only after tearing.
- Reduced motion shows a straight swap.
- With JavaScript off, listings, hours, address and directions are visible.
