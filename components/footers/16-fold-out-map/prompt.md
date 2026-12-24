# Fold-Out Map footer

Build a footer for Trailhead Outfitters, a fictional outdoor gear shop, where the links live on a folded paper trail map lying on a forest-green field. Folded, it shows a cover with an orange band and the shop's name; "Unfold the map" opens it panel by panel in 3D into three panels: shop links, two stores, and contact. Contour lines cover the paper and one dashed orange trail runs across all three panels.

## Composition

- Root `<footer class="fm">` on the green field; inner container capped at 1280px and centred.
- Top row: the wordmark and a one-line description left, the toggle button right (stacked on mobile).
- Desktop (1000px and up): `.fm-desk` has `perspective: 2200px` and holds `.fm-sheet`. Panel one is a third of the sheet wide and 420px tall. Panel two is absolutely positioned at `left: 100%` inside panel one, panel three at `left: 100%` inside panel two, so each fold stays attached to the one before. Every panel has a front and a back face (`backface-visibility: hidden`); panel two's back is the cover. Folded, the sheet shifts right one panel width so the cover sits centred.
- Under 1000px the panels stack, each full width and 340px tall, nested at `top: 100%` and folding around their top edges with `rotateX`.
- Bottom row: a hairline, the copyright, Privacy and Returns.

## Art direction

- Tokens: `--fm-field` oklch(31% 0.055 155), `--fm-field-ink` oklch(95% 0.03 130), `--fm-paper` oklch(94.5% 0.035 128), `--fm-paper-back` oklch(90% 0.04 130), `--fm-ink` oklch(30% 0.06 155), `--fm-contour` oklch(80% 0.055 140), `--fm-trail` oklch(67% 0.17 50), `--fm-trail-ink` oklch(20% 0.05 155) for text on orange, plus secondary inks, crease and shadow tints.
- Type: Zilla Slab 600 and 700 for the wordmark (32 to 48px), panel heads (28px) and store names; Work Sans 400 to 600 for 16px text.
- Contours are one SVG path (iso-lines of a few hills on a 900 by 400 field) defined once and reused with `<use>`; each panel's SVG takes a `viewBox` slice (x 0, 300 or 600) with `preserveAspectRatio="none"` and `vector-effect: non-scaling-stroke`, so the 3px dashed orange trail lines up across panels.
- Creases: a 24px dark gradient at each hinge; soft offset shadows.

## Interaction

- Folded: panel three `translateZ(2px) rotateY(-180deg)` onto panel two, panel two `translateZ(4px) rotateY(-180deg)` onto panel one (`rotateX(180deg)` under 1000px). The button reads "Unfold the map" with `aria-expanded="false"`.
- Unfold: panel two rotates back over 800ms, panel three follows after 550ms; on desktop the sheet slides from centre over 1350ms. Easing `cubic-bezier(0.45, 0.05, 0.25, 1)`. The button reads "Fold the map".
- Fold: reverse order. Under 1000px the sheet keeps its three-panel height until the fold ends, then collapses.
- Keep the same transform function list in both states so rotations interpolate instead of matrix-blending.
- Clicking the cover also unfolds.

## Accessibility and fallbacks

- One `<footer>`; shop, social and legal links each in a labelled `<nav>`; each panel a `<section>` labelled by its heading.
- The toggle has `aria-controls` and `aria-expanded`; while folded every panel front is `inert`, so keyboard and screen readers meet only visible content.
- Instant 2px focus outlines; 44px targets on touch.
- Reduced motion: the map opens and closes instantly.
- Without JavaScript the toggle stays hidden and the map shows unfolded and flat.
- Contrast: all text above 5:1, most above 9:1.

## Content

- Shop: Packs and bags, Tents and shelters, Boots and repairs, Rentals, Gift cards, Route advice.
- Stores: Cedar Fork, 212 Mill Road; Lantern Pass, 8 Station Yard; each with Directions.
- Contact: hello@trailhead.example, +1 541 555 0142, Instagram, Strava club.
- Cover: "Trailhead Outfitters" and "Shop, stores and contact on one sheet". Targets are placeholders.

## Dependencies

- Google Fonts: Zilla Slab (500, 600, 700), Work Sans (400, 500, 600).

## Integrating into an existing codebase

- Plain HTML: paste the footer (with the hidden SVG `<defs>`), the `.fm` CSS and the script.
- React or Next.js: keep `open` in state, derive `is-folded` and `is-compact`, set `inert` on fronts from state, and collapse after folding with a timeout ref. Prefix SVG ids with `useId` if the footer can render twice.
- Vue: the same with a `ref`, `:class` and `:inert`.
- Map the tokens onto yours; keep the nesting and `fm-` prefix; never put `overflow: hidden` on the desk, sheet or panels (it flattens the 3D).

## Acceptance checks

- At 1440px the folded cover sits centred; unfolding plays panel two, then panel three.
- At 390 and 768px panels unfold downward after the space below opens.
- While folded, Tab skips every panel link; after unfolding all are reachable.
- The trail lines up across the panels on desktop.
- Reduced motion opens and folds without animation.
- With JavaScript off, three flat panels show and every link works.
