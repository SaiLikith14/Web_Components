# Marquee Contact footer

Build a contact footer for Brightside, a small creative studio, where the email address is the whole show. A thick electric-orange band, tilted two degrees, scrolls `hello@brightside.studio` across the footer at poster size. The band is one big button: click or tap it and the address is on your clipboard. Under it sit a pause switch, plain text social links, the city and a copyright line. Loud, friendly and confident, yet easy to read, stop and use.

## Composition

- A charcoal field across the page. Text rows sit in a container capped at 1280px and centred, with 16px sides on phones, 32px from 768px, 48px from 1280px.
- Order at every width:
  1. A heading, "Have a project in mind? Say hello.", and a hint line ending in a plain mailto link.
  2. The band, full bleed, in its own stage with 24px (40px from 1024px) of vertical room and `overflow: clip`. The band is `width: calc(100% + 64px)`, pulled 32px left, so its tilted ends always run off both edges.
  3. A controls row: the "Pause motion" switch and the live status line.
  4. A base row above a 1px rule: wordmark, social links, "Studio in Bristol, UK", copyright.
- From 768px the base row is a two-row grid `auto minmax(0, 1fr)`: wordmark and right-aligned socials, then city and right-aligned copyright. On phones it stacks.

## Art direction

- OKLCH tokens on `:root`:
  - `--mq-field` oklch(25% 0.008 50), charcoal
  - `--mq-band` oklch(70% 0.2 42), electric orange; `--mq-band-press` oklch(64% 0.2 40) while pressed
  - `--mq-band-ink` oklch(21% 0.01 50), type on the band and the confirmation pill
  - `--mq-text` oklch(95% 0.008 80), off-white; `--mq-text-dim` oklch(80% 0.01 70), secondary
  - `--mq-rule` oklch(42% 0.01 50), rules and the switch outline
- Type: Unbounded throughout. The address is 800 weight at `clamp(3rem, 1.6rem + 6.4vw, 8.5rem)`, tracking -0.02em; the heading 500 at `clamp(1.5rem, 1.1rem + 1.6vw, 2.5rem)`; text 15px at 1.55.
- The repeating separator is an eight-point star, an inline SVG in `currentColor` at half the type size. No logos, no emoji.
- The band is `rotate(-2deg)`; the "Copied" pill counter-rotates so it reads level.

## Interaction

- The track holds two identical groups (address plus star) and animates `translateX(-50%)` over 36s, linear, infinite, for a seamless loop.
- It pauses on the band's `:hover` and `:focus`, and whenever "Pause motion" is checked (`.mq:has(.mq-pause:checked)`), which works without JavaScript.
- Click or tap: `navigator.clipboard.writeText`, with a hidden-textarea `execCommand('copy')` fallback. A "Copied" pill fades and scales in over the band (180ms opacity, 320ms transform, `cubic-bezier(0.2, 0.8, 0.2, 1)`) and leaves after 1.8s; the status line says "Copied hello@brightside.studio to your clipboard."
- Error: if both paths fail, the pill reads "Use the link above" and the status points to the mailto link.
- Active: the band darkens. Links turn orange on hover.

## Accessibility and fallbacks

- The band is a real `<button>` with hidden text "Copy the email address hello@brightside.studio" and `aria-describedby` to the hint. The moving track is `aria-hidden`, so the address is never read twice.
- The status line is `role="status"`, cleared and refilled so repeat copies are announced.
- WCAG 2.2.2: motion pauses on hover and focus and has a visible pause control.
- Focus: an inset 3px charcoal outline on the band (never clipped by the tilt) and 2px off-white outlines elsewhere, all instant. Targets are at least 44px tall.
- Reduced motion: no scrolling; one centred copy of the address, sized in container query units so it fits; the star and pause switch are hidden.
- No JavaScript: a `<noscript>` style hides the "Click the orange band" sentence; the mailto link and the pause switch still work.

## Content

The heading, address, social links (Instagram, Are.na, LinkedIn, Vimeo), city and company name are placeholders. Keep socials as text links.

## Dependencies

Google Fonts: Unbounded (400, 500, 700, 800). No libraries.

## Integrating into an existing codebase

- React or Next.js: a client component with `copied` and `message` state and a timeout cleared on unmount. Render both track groups from one `address` prop. Keep the pause switch a real checkbox so the `:has()` rule works before hydration.
- Vue: the same with `ref()` and `onBeforeUnmount`.
- Plain HTML: paste as is.
- Map `--mq-band` to your loudest brand colour, keeping `--mq-band-ink` at 4.5:1 on it. Keep everything, keyframes included, prefixed and scoped under `.mq`.

## Acceptance checks

- [ ] The address scrolls with no jump at the loop point.
- [ ] Hover, focus or "Pause motion" stops the scroll.
- [ ] Clicking the band copies `hello@brightside.studio`.
- [ ] A screen reader announces each copy once.
- [ ] Reduced motion shows one static, fully visible address at 320px and 1920px.
- [ ] The mailto link works with JavaScript off.
- [ ] Focus outlines show on the tilted band and every link.
- [ ] No horizontal scroll from 320px to 1920px.
