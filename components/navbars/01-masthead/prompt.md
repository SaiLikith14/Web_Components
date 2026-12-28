# Masthead navbar

Build the top of The Northern Review, a weekly paper, as a real newspaper masthead: a thin dateline, the name set large and centred, and a row of sections under a double rule. One red rule slides under the section you point at or tab to, then settles back under the one you are reading. Scroll past the name and the masthead condenses into a slim sticky strip with the sections and a small name. Printed, calm and confident, with no decoration beyond rules.

## Composition

- Container 1240px max, centred; gutters 16px, 24px from 768px, 40px from 1180px.
- Three bands in `<header class="ms">`:
  1. Dateline, 44px, hairline under: today's date and "Issue 2,417 (sample)" left; Subscribe and Sign in right.
  2. Mast: the name centred, an italic motto under it. On short screens, 860px high or less, the name and the air around it get smaller, so the first story shows on a laptop.
  3. Section strip: 4px double rule on top, 1px ink rule under, seven links centred in 48px cells. Their padding shrinks with the window, so longer names fit.
- 768px and up: the strip is a grid `minmax(0, 1fr) auto minmax(0, 1fr)`; links in the middle, the condensed name left and a Subscribe link right (both shown only when condensed). Below 1180px the condensed name reads "TNR", with the full name kept for screen readers.
- Under 768px: the dateline stacks; the strip holds a Sections button left and, when condensed, the small name right. The button opens a full-width list.

## Art direction

- `--ms-paper` oklch(94.6% 0.005 250), a cool newsprint grey, not cream; `--ms-paper-deep` oklch(90.5% 0.006 250); `--ms-ink` oklch(18% 0.01 262); `--ms-ink-soft` oklch(39% 0.01 262); `--ms-rule` oklch(80% 0.008 255); `--ms-red` oklch(51% 0.2 27); `--ms-shadow` oklch(18% 0.01 262 / 0.18).
- Libre Caslon Text 700 for the name (`clamp(1.875rem, 0.9rem + 4.4vw, 5.5rem)`, balanced), italic for the motto, roman 22px for the mobile list. Libre Franklin 500 and 600 for the interface: sections 15px (700 for the current one), dateline 13px.
- Red appears once: the 3px sliding rule (a 3px left rule on the current item in the mobile list).

## Interaction

- Sliding rule: one 100px span moved with `translateX(x) scaleX(w / 100)` from the left, 340ms `cubic-bezier(0.22, 0.9, 0.24, 1)`, sized to the link's text box. Pointer leave waits 160ms before settling on `aria-current="page"`; focus leaving settles at once. The first placement has no transition.
- Condensing: the script measures the strip's offset and sets `--ms-lift`; the header becomes `position: sticky; top: calc(var(--ms-lift) * -1)`, so only the strip stays. Once stuck, `data-condensed` fades the small name and Subscribe in with a 4px rise; they are `inert` while hidden. A ResizeObserver re-measures.
- Sections (mobile): `aria-expanded` and `aria-controls`; the icon becomes a cross; the list drops in over 220ms. Esc closes and returns focus; tapping outside or choosing a section closes it.

## Accessibility and fallbacks

- Skip link to `#main` first, visible on focus. Links in `<nav aria-label="Main">`.
- Focus: 2px ink outline, instant. Targets 44px or taller.
- `scroll-padding-top: 72px` on `html` so anchors clear the strip.
- Reduced motion: the rule jumps; nothing fades or drops.
- No JavaScript: a static header, a fallback dateline, a static red underline on the current section, and on mobile the sections as a wrapped row.
- Ink and soft ink pass 4.5:1 on the paper.

## Content

Name, motto, issue number (labelled sample), sections and link targets are placeholders. The date is real, from `Intl.DateTimeFormat('en-GB')`. To make it yours, type over the name, the short name ("TNR") and the sections, add or delete an `<li>`, and move `aria-current="page"`; the red rule finds it.

## Dependencies

Google Fonts: Libre Caslon Text (400, 400 italic, 700) and Libre Franklin (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep measuring, scroll checks and rule placement in one `useEffect` with cleanup. Derive `aria-current` from the active route and re-place the rule on navigation. Render the date on the client to avoid a hydration mismatch.
- Vue: the same in `onMounted` and `onBeforeUnmount`.
- Plain HTML: paste the header, styles and script.
- Map `--ms-*` onto your tokens, keep every selector under `.ms` (the link reset is `.ms :where(a)` so classed links keep their colours), and raise `scroll-padding-top` if you add other sticky elements.

## Acceptance checks

- [ ] The red rule slides to a hovered or focused section and returns to the current one.
- [ ] Scrolling past the name pins only the strip, with the small name and Subscribe faded in.
- [ ] The condensed name reads "TNR" from 768px to 1179px and in full from 1180px.
- [ ] Under 768px, Sections opens the list; Esc closes it and focus returns.
- [ ] The skip link appears on first Tab.
- [ ] With reduced motion nothing slides or fades.
- [ ] With scripting off every section is visible at every width.
- [ ] No horizontal scroll from 320px to 1920px.
