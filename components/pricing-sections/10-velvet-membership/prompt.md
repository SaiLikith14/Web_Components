# Velvet Membership pricing section

Build the membership section for The Hollis Club, a private members' club. Two members' cards, Resident and Overseas, rest on burgundy velvet drawn in CSS: black lacquer engraved in gold foil, and solid gold engraved in garnet. The yearly fee, joining fee and first-year total sit under each card. A pointer tilts a card toward you; choosing one lifts it and shows a short "Request an invitation" form. Quiet, tactile, honest about money.

## Composition

- `<section class="vm" aria-labelledby="vm-title">` inside `<main>`, filling the page height, content capped at 1200px.
- 1100px and up: a `4fr 8fr` grid. The intro (`h2`, lede, "Sample fees in US dollars") is sticky on the left. The cards sit on the right with the request form below them.
- 768 to 1099px: the intro on top, then the cards in a `1.1fr 1fr` row. The Overseas card is 48px lower and smaller (380px against 420px), so the two read as placed by hand.
- Under 768px: everything stacks, and each card runs to the full width (up to 420px).
- Card: ID-1 proportions (`aspect-ratio: 1.586`), 16px radius. The club name and a monogram line the top, the membership name sits large at the bottom, then a hairline and a "Member since / No. 0000" foot. Resting angles are -2deg and 2deg.
- Fees: a `<dl>` of three ruled rows. The first-year row is set in the display face. A one-line eligibility note follows, with the monthly equivalent.

## Art direction

- Tokens: `--vm-velvet` oklch(29% 0.1 16), `--vm-velvet-deep` oklch(21% 0.08 16), translucent sheen, shade and fibre tones for the cloth, `--vm-ivory` oklch(95% 0.02 85), `--vm-ivory-soft` oklch(84% 0.03 70), gold `--vm-gold-1` oklch(88% 0.08 82), `--vm-gold-2` oklch(75% 0.11 82), `--vm-gold-3` oklch(63% 0.1 82), `--vm-lacquer` oklch(18% 0.045 16) and `--vm-garnet-ink` oklch(24% 0.08 16).
- Velvet: a 1px fibre over broad diagonal bands of sheen and shade. No radial glows.
- Foil: a two-token, single-hue ramp (`gold-1` to `gold-3`, hue 82), clipped to text on the lacquer card only. A faint linear glint slides across the card face as it tilts.
- Gilda Display for the h2 (40 to 72px), card names and form heading. Lato 400 and 700 for text.
- The gold "Request an invitation" button is the only primary button.

## Interaction

- Tilt: `pointermove` maps the pointer's offset from the centre to `rotateX` and `rotateY`, each capped at 6deg. It is written to custom properties, so the CSS transform composes rest angle, lift and tilt. It returns over 420ms on leave. Touch tilts while pressed and resets on release.
- Select: the cards are native radios with the card as the label. Click, tap, or arrow keys select. The chosen card lifts 8px and gains a 2px gold ring. Keyboard focus gives a fixed small tilt and a gold outline.
- On the first selection the form fades up 12px over 520ms. Its line states the plan's first-year total and yearly fee.
- Form: name required, and the email is checked with a simple pattern. Errors show inline under each field. A valid submit says "Demo: nothing was sent", names the plan and echoes the email.

## Accessibility and fallbacks

- Radios sit in a labelled `radiogroup`. Each one is named by hidden text ("Resident membership") and described by its fees and eligibility note. The card art is `aria-hidden`.
- The selection and its fees are announced once through a polite live region, debounced 300ms. Form results go to a status line.
- Focus is visible everywhere. Targets are at least 44px.
- Reduced motion: no tilt, glint, lift transition or form fade.
- Without JavaScript the fees show as written, and the form is visible from the start.

## Content

`PLANS` holds the sample fees ($2,400 + $1,200 Resident, $1,100 + $600 Overseas). The club name, rooms and the 50-mile rule are placeholders.

## Dependencies

Google Fonts: Gilda Display (400) and Lato (400, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: render the radios from `PLANS`, keep the chosen id in state, and attach the tilt handler with a ref that writes only the custom properties. Keep the honest success message until a real action exists.
- Vue: the same, with `v-model` on the radios. Plain HTML: paste as is.
- Map the `--vm-*` tokens onto your theme and keep the selectors under `.vm`.

## Acceptance checks

- [ ] The first-year totals read $3,600 and $1,700, and the monthly lines read $200 and $91.67.
- [ ] Tilt never exceeds 6 degrees on either axis.
- [ ] Arrow keys switch between the cards, and focus is visible.
- [ ] The form appears only after a choice (with scripting on) and names the plan.
- [ ] Empty fields show inline errors; a valid submit says nothing was sent.
- [ ] Reduced motion removes all tilt and fades.
- [ ] No horizontal scroll at 320px, and the cards keep their proportions.
- [ ] With scripting off, the fees and the form are visible.
