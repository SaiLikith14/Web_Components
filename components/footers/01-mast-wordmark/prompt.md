# Mast Wordmark footer

Build a site footer for Halden, a fictional architecture studio, where the last thing on the page is the studio’s name, set as wide as the container and cropped by the footer’s bottom edge at its baseline. Above it sit one sentence, one button, the links, the address, an email and a phone number. Pointing at a link smoothly changes the weight and width of the giant name; each link owns its own cut. Calm and precise: graphite on pale warm grey, typography doing all the work.

## Composition

- Root `<footer class="mw">`, full-bleed paper. `.mw-inner` is capped at 1360px and centred. At 1920px the gutters grow, not the measure.
- Desktop (1024px and up): 12 columns. Row one: the sentence with the “Talk about a project” button under it in columns 1 to 5; the links in 7 to 12, bottom-aligned, spread with `space-between` and free to wrap. Row two, after a hairline: address, email, phone and copyright, three columns each.
- Tablet (640 to 1023px): sentence and button, then the links in one row, then the contact row in two columns.
- Mobile: everything stacks; the links form two columns of 48px targets.
- The mast (`.mw-mast`) is the footer’s last child with no bottom padding, clipped only at the bottom with `clip-path: inset(-100% 0 0 0)`.

## Art direction

- Graphite ink on warm grey paper, one hairline, no accent, no shadow, no texture. The button is solid graphite with a 2px radius.
- One family: Bricolage Grotesque, variable on optical size, width (75 to 100) and weight (200 to 800).
- The mast rests at weight 800, width 100, optical size 96, tracking -0.035em. Trim its box with `text-box: trim-both cap alphabetic` (line-height as the fallback) and push it down 0.035em so the baseline sits on the edge.

## Interaction

- Hover or `:focus-visible` on a link sets the mast through CSS `:has()`: Work 800/75, Studio 250/100, Journal 200/75, Contact 560/86, email 420/75 (weight/width). Only `font-variation-settings` changes; leaving returns to rest the same way. A link without a cut of its own leaves the mast at rest.
- The script measures the name at its resting cut and fits it to the container. For a name of several words it tries every way to break it into one, two or three lines and keeps the one that can be set largest. It runs again after `document.fonts.ready` and on resize.
- The button presses to 97%.

## Accessibility and fallbacks

- One `<footer>`, links in `<nav aria-label="Footer">`, the address in `<address>`. The mast is `aria-hidden`; the name is already in the copyright line.
- Instant 2px focus outline; every target at least 44px tall.
- Reduced motion: the mast jumps to each cut.
- Without JavaScript the cuts still work and the name is sized at 27% of the container.

## Content

- Your own words: type your name in `.mw-word`, and change the sentence, the button, the links, the address, the email and the phone number in the HTML. Nothing is repeated in the script. The footer has no photo.
- Every name, number and link target is a sample.

## Dependencies

- Google Fonts: Bricolage Grotesque (opsz, wdth, wght).

## Integrating into an existing codebase

- Plain HTML: paste the footer, the `.mw` CSS and the script; delete the sample page.
- React or Next.js: a `MastFooter` component; load the font with both `wdth` and `opsz`; run the fit in an effect with a `ResizeObserver` and disconnect it on unmount.
- Vue: the same, fitting in `onMounted`.
- Map the ink, paper and rule tokens onto yours; keep the axis numbers local.

## Acceptance checks

- At 390, 768 and 1440px the name fills the container with no sideways scroll.
- “Kaffeerösterei Crème Brûlée” breaks into two lines and is cropped only at the last one.
- Each link gives a visibly different cut, on hover and on Tab.
- One link more or less keeps the row tidy.
- With JavaScript off, everything is readable and the cuts still work.
