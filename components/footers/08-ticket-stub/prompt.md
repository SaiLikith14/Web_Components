# Ticket Stub footer

Build a footer for Northside Hall, a fictional music venue, whose main block is a large perforated concert ticket on a charcoal field. The main part lists the next three nights with a solid Tickets button each, then the box office hours, address, phone and directions. The stub on the right only says “Admit one”: a souvenir you can tear off by dragging it or pressing a quiet button. Nothing a visitor needs is hidden behind the tear.

## Composition

- Root `<footer class="tk">` with `overflow: clip`, so the torn stub is cropped by the footer edge; the container is capped at 1280px and centred.
- Top row on the field: site links left, social links and copyright right. Stacked on phones.
- Desktop (900px and up): the ticket is two columns, the second at least 280px or 30%. Main part: the venue name in huge red capitals, one line with “The next three nights” and “Sample listings”, an ordered list of shows (date, act and details, Tickets) divided by dashed rules, the box office, then the tear button and its hint.
- The stub covers a layer that says “See you at the door”.
- Mobile: the ticket stacks, with the perforation above the stub.

## Art direction

- Charcoal field, mint ticket stock, one signal red for the name, the dates and the buttons.
- Anton in capitals for the name, dates and heads; Courier Prime for the text.
- A thin red frame inside the main part, 12px outer radius, dashed rules between shows, a heavier dashed perforation with two punched half circles in the field colour.

## Interaction

- Drag (pointer events with `setPointerCapture`): the stub follows to the right, sinks a little and turns up to 9 degrees. Let go past 72px and it tears; before that it springs back. `touch-action: pan-y` keeps the page scrolling.
- Torn: the stub turns and drops past the footer edge over 700ms and uncovers “See you at the door”. The button then reads “Put the stub back”.
- Long names shrink until their longest word fits on the paper.
- Links and buttons have hover and pressed states of 160ms.

## Accessibility and fallbacks

- One `<footer>` with two labelled `<nav>` elements. Each Tickets link names its act for screen readers.
- The button does the same as dragging. A polite live line says “See you at the door”.
- Instant 2px focus outlines; all targets 44px tall.
- Reduced motion: no turn, no drop; the stub simply disappears.
- Without JavaScript the tear button stays hidden; shows, hours, address and directions are all there.

## Content

- Your own words: type them over the name, the shows, the hours, the address and the stub. Copy one `<li class="tk-show">` for each extra date. It suits anything with dates: a cinema, a course, a market. The button’s second label is in its `data-again`. There is no photo.
- Shows and hours are marked as samples; link targets are placeholders.

## Dependencies

- Google Fonts: Anton, Courier Prime (400, 700).

## Integrating into an existing codebase

- Plain HTML: paste the footer, the `.tk` CSS and the script; delete the sample page.
- React or Next.js: keep `torn` in state, attach the pointer handlers to the stub with a ref for the distance, and set `inert` on the door from state. Map the shows from your events data.
- Vue: a `ref` for `torn` and the same handlers.
- Keep `overflow: clip` on the root and the `tk-` prefix.

## Acceptance checks

- At 390, 768 and 1440px the ticket fits and the punches sit on the perforation.
- Hours, address, phone and directions show before anything is pressed.
- A short drag springs back; a longer one tears the stub.
- The button tears and restores by keyboard, and the change is announced.
- Two, three and four shows all look finished.
