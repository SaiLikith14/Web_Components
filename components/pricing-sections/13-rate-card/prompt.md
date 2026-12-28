# Rate Card pricing section

Build the pricing section for Noor Haddad, an independent brand designer. It is a printed rate card: one sheet of cool off-white paper on a slightly darker desk, with three fixed-price packages (Starter identity, Full identity, Identity plus website). Each package has a timeline bar counted out in weekly segments, its deposit split, a "What's included" disclosure and an "Enquire" button that opens an email with the subject filled in. A day rate and the deposit terms sit at the foot. The tone is calm and exact, so a client can see what they get, what it costs and how long it takes. Photographers, builders, consultants and coaches can use it as it is.

## Composition

- `<section class="rc" aria-labelledby="rc-title">` inside `<main>`. The sheet is capped at 1120px and centred, with a 1px pencil border and a soft drop shadow.
- Top: the name in italic Spectral and the role (left), the `h2` "Rate card for 2027" and the sample note (right). 1px ink rule under it.
- Tools row (scripted only): the "Compare timelines" switch and a note on the current scale.
- 1100px and up: column heads (Package, Timeline, Price) over rows in a `56px 1.25fr 1.35fr 0.9fr` grid: number, name and description, timeline, then price, deposit and action. The disclosure spans the last three columns below, and its list runs in three columns.
- 768 to 1099px: number, name and price on the first line, then the timeline across, then the disclosure.
- Under 768px: number beside a single column (name, timeline, price, action, disclosure).
- Foot: a `<dl>` of Day rate, Deposit and Availability (marked sample), three across from 768px. Prices and buttons end exactly on the right-hand rule.

## Art direction

- Tokens: `--rc-desk` oklch(93% 0.006 240), `--rc-paper` oklch(98.2% 0.004 240), `--rc-ink` oklch(23% 0.02 255), `--rc-ink-soft` oklch(43% 0.02 255), pencil rules `--rc-pencil` oklch(78% 0.008 250) and `--rc-pencil-2`, the single accent `--rc-blue` oklch(42% 0.13 258) with `--rc-blue-2` and `--rc-blue-wash`.
- Spectral 300 for the h2 (40 to 64px) and the blue package numbers, 500 for package names (26px) and prices (44px), italic 400 for the name. Work Sans 400 to 600 for everything else.
- Timeline: a 1px ink start line, then one 16px block per week with 2px gaps. The first week (the kickoff) is a darker blue.
- Only the recommended package (Full identity) gets the filled blue button. The others use outline buttons.

## Interaction

- Compare off: every bar fills its lane, so each shows its own weeks.
- Compare on: each bar scales to `weeks / longest` with `transform: scaleX` from the left over 520ms, so a week is the same width in every row. A tick row (0, 3, 6, 9, 12 wk) appears under each lane, and "of 12" appears beside each duration.
- Disclosures are native `<details>`, with a chevron that turns in 200ms.
- Each Enquire button is a static `mailto:` with an encoded subject such as `Enquiry: Full identity`, so it works without the script. Its hidden words name the package.
- Names, prices, weeks and the deposit percent ("40% to book a start date") are read from the page. The script works out the two parts of each price, the bars and the ticks.

## Accessibility and fallbacks

- The switch is a button with `role="switch"` and `aria-checked`. Its result is announced once through a polite live region (debounced 300ms), with every package's duration.
- The bars are `aria-hidden`; the duration text carries the meaning.
- Focus rings are 2px blue, instant. Targets are at least 44px tall.
- Reduced motion: bars, knob and chevron change instantly.
- Without JavaScript the sheet is complete: prices, deposits, bars at their own length, disclosures and mail links all work. Only the Compare tools are gated by `[data-js]`.

## Content

The designer's name, the package copy, the inclusions, the email address (`studio@noorhaddad.example`) and the availability line are placeholders. The prices ($4,800, $12,500, $21,000), weeks (3, 7, 12), the 40% deposit and the $750 day rate are sample data.

To make it yours: type over the name, heading, packages, prices (any currency sign works), weeks, lists and the percent at the foot; put your address in the three `mailto:` links. There is no photo: it is a printed card.

## Dependencies

Google Fonts: Spectral (300, 500, 600, italic 400) and Work Sans (400, 500, 600). No libraries.

## Integrating into an existing codebase

- React or Next.js: map over a packages array, set `--rc-weeks` and `--rc-scale` as inline custom properties, keep `compare` in state, and build each mailto with `encodeURIComponent`.
- Vue: the same, with a computed deposit. Plain HTML: paste and edit the words.
- Map the `--rc-*` tokens onto your own palette and keep every selector under `.rc`.

## Acceptance checks

- [ ] Deposits read $1,920 / $2,880, $5,000 / $7,500 and $8,400 / $12,600.
- [ ] Each bar has as many segments as its package has weeks.
- [ ] With Compare on, the 3-week bar is a quarter of the 12-week bar, and the week widths match across rows.
- [ ] Compare is announced once, and the switch reports its state.
- [ ] Each Enquire button opens an email with the right subject, and nothing sticks out past the rules.
- [ ] Disclosures open by mouse, keyboard and touch.
- [ ] The layout follows the three breakpoints, with no horizontal scroll at 320px.
- [ ] With scripting off, everything but the Compare switch is present.
