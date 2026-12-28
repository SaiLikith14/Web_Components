# Component spec

Every component in this library follows these rules. The viewer (`index.html`) reads `library.js` (names and summaries) and `library/<category>.js` (code and prompts), which `node build.mjs` generates from the folders. The front page shows `thumbs/<category>/<slug>.webp`, taken by `node tools/thumbs.mjs <category>`. The first and eighth sections in `featured.json` are shown double size and also get a taller `<slug>-big.webp`; after changing that list, run the command again for those two.

## Folder layout

```
components/<category>/<NN>-<slug>/
  index.html   the component, one self-contained file (this is what Copy code copies)
  prompt.md    the prompt an AI agent uses to rebuild or integrate it (Copy prompt copies it)
  meta.json    data for the viewer
```

`meta.json`:

```json
{
  "number": 1,
  "slug": "mast-wordmark",
  "title": "Mast Wordmark",
  "brand": "Halden",
  "style": "Editorial typography",
  "difficulty": "easy",
  "summary": "One sentence, 20 words at most, saying what the visitor sees and can do.",
  "interaction": "One sentence describing the interaction.",
  "dependencies": ["Google Fonts: Bricolage Grotesque"],
  "genre": "editorial"
}
```

`dependencies` lists only what the file loads (Google Fonts). Use `[]` when it loads nothing.

## index.html rules

- One complete HTML document with inline `<style>` and one inline `<script>` at the end of `<body>` (wrapped in an IIFE, no globals). The only external resources allowed are a Google Fonts stylesheet and free Unsplash photos (see the rules for cards). Use a real photo where a place, a product or a person at work is the subject. Never draw a scene in SVG to stand in for one.
- The sample page: a footer or navbar needs a page around it. That page is real content for the same brand, with photographs, on the same container as the component. It sits between `<!-- sample page: start ... -->` and `<!-- sample page: end -->`, and its CSS between the matching `/* sample page */` comments, so it can be deleted in one go. Never write "Demo page" or any other note about the demo on the page itself.
- Element resets use `:where()`: `.mw :where(h2, p, ul) { margin: 0 }`. A plain `.mw p` beats the spacing of single-class rules, which is how most of the library once lost its spacing.
- Footer root is `<footer class="<prefix>">`, where the prefix is a short unique class (for example `mw` for Mast Wordmark). Scope every selector under it so the CSS can be pasted into an existing site. The only global rules allowed are the token block, `html, body` basics and the demo page.
- Tokens: declare every colour and font in `:root` with the component prefix (`--mw-ink`, `--mw-font-display`). No literal colour or `font-family` outside the token block, including inside SVG `fill` and `stroke` attributes (use `currentColor` or CSS classes) and inside JS (read CSS variables or toggle classes).
- The first lines inside `<style>` are the stamp, then the critique line, then any waivers or dismissals:

```css
/* Hallmark · footer · custom · component scope · signature: <the one memorable thing> */
/* Hallmark · pre-emit critique: P4 H4 E5 S5 R4 V5 · weakest: <axis and the fix you took> */
```

- Works with scripting off: all content and links visible, the interaction is an enhancement. Never hide content behind JS-added classes that start hidden.
- Responsive from 320px to 1920px. Cap the container width and centre it (gutters grow at 1920, the measure does not). `overflow-x: clip` on `html` and `body`. Image or SVG-bearing grid tracks use `minmax(0, 1fr)`. Large display type has `overflow-wrap: break-word; min-width: 0`.
- Accessibility: one `<footer>` landmark; any link group inside a `<nav aria-label="...">`; every interactive element has a visible `:focus-visible` style that appears instantly; full keyboard support for the interaction, plus a plain button or link alternative to any drag, hover or gesture; touch targets at least 44px tall; text contrast 4.5:1 (3:1 for 24px and larger); live updates announced through `aria-live="polite"` where useful.
- Motion: animate only `transform` and `opacity` (plus `stroke-dashoffset` for path drawing and `clip-path` if needed). Never `transition: all`. Never animate `width`, `height`, `top`, `left`. Every animation and transition has a `@media (prefers-reduced-motion: reduce)` fallback that shows the end state immediately. Sound only after an explicit "Sound on" action, off by default.
- Copy and content: fictional demo brand, short copy, about 80 visible words or fewer per screen where the concept allows (a directory or index footer may hold more link labels). Never invent metrics, follower counts, testimonials, awards, client logos or case-study counts. Social links are plain text links ("Instagram"), never brand logos or emoji. Simulated data (show dates, changelog items, hours) is clearly labelled "Sample" somewhere visible. Forms post nowhere and say so after submit ("Demo: nothing was sent").
- Banned: eyebrows, any label in tracked capitals or small caps (labels, column heads, captions, tags and nav links are the body face, a step smaller, sentence case, no letter-spacing); middle-dot-joined meta strings; arrows glued to link text; decorative status dots; purple-to-blue gradients; a card inside a card; emoji as icons; one italic word inside a roman heading; aurora/mesh/glow blobs; `100vw`; hero-style `vh` units (use `dvh`/`svh`).
- Wordmarks may use the brand's own casing.
- Buttons and links never wrap their label: `white-space: nowrap` on buttons.
- Spacing on a 4px scale (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128).

## prompt.md

A detailed prompt that lets someone paste it into Claude, Codex or Cursor and get this component built or integrated into an existing codebase. 450 to 800 words, with these sections in this order:

1. `# <Title> footer` then one paragraph: what it is and the effect it should have.
2. `## Composition`: layout at desktop, tablet and mobile, with grid columns and the order of elements.
3. `## Art direction`: palette (token names and oklch values), typefaces and weights, sizes, borders, texture.
4. `## Interaction`: every state (idle, hover, focus, active, open or closed, success, error), timings and easing.
5. `## Accessibility and fallbacks`: keyboard, touch alternative, reduced motion, no-JS behaviour, contrast.
6. `## Content`: the copy used, and which parts are placeholders to replace.
7. `## Dependencies`: Google Fonts used, or none.
8. `## Exact values`: written by `node tools/values.mjs <category>`, never by hand. It measures the real colours, fonts and sizes. Run it again after every change to `index.html`.
9. `## Integrating into an existing codebase`: how to adapt it to React/Next.js, Vue or plain HTML, how to map the tokens onto the project's own design tokens, and what to keep scoped.
10. `## Acceptance checks`: a short checklist of 6 to 10 testable items.

## Lint

Run until 0 FAIL, then fix or waive every REFLEX, and fix or dismiss every WARN:

```
node <hallmark-skill>\scripts\sloplint.mjs <path-to-index.html> --scope component --genre <genre>
```

Waiver and dismissal lines go right under the critique line:

```css
/* Hallmark · waive 42 · <guard evidence> · <reason about this footer, 24+ characters, unique wording> */
/* Hallmark · dismissed 41 · <why the warning does not apply here> */
```

Also run `node tools/themes-check.mjs <category>` (add `--layout` before a release). Five shared themes in `themes.js` recolour every section by rewriting the `:root` tokens. They work only when every colour is an `oklch()` token there, and every font is a token with `font` in its name.

## A section someone can take

A section is here so that somebody else can put it on their site. Before it goes in the library, all of this is true:

1. **Their words fit.** Plain text typed over the heading is drawn, stays whole and stays readable, on a laptop and a phone. `node tools/words.mjs <category>/<slug> --keep --sheet out.jpg` types new headlines in and measures; look at the picture as well (`--heading h2` for sections that are not heroes). Headlines drawn on a canvas use `{{kit:headline}}`. Words live in the HTML, never only in the script, and no fact is stored twice.
2. **Their picture fits.** A photo that carries the section is a plain `<img>`, and another photo still looks right.
3. **It leads somewhere.** One clear main action (book, buy, order, call, read). Controls that only play with an effect look quieter.
4. **It explains itself.** The message, the price, the quote and the button show before anyone presses or drags.
5. **More than one trade can use it.** Say which ones in `uses.json`. A piece that fits only one rare brand gets `"experiment": true` and stands in the Experiments row.

Floor gates cannot be waived. Also syntax-check the script: copy the inline script into a temp file in the scratchpad and run `node --check` on it.

---

# Footers: the 20 concepts

Each footer has its own composition, interaction, palette and type. The fonts and palette hints keep the set distinct; refine them, but do not swap them for another concept's.

### 01 · Mast Wordmark (`mw`)
Brand: Halden, an architecture studio. Style: editorial typography. Genre: editorial.
A giant wordmark spans the full container width at the bottom, cropped by the footer's bottom edge at the baseline. Above it: one row of links (Work, Studio, Journal, Contact), the studio address and an email link.
Interaction: hovering or focusing a link shifts the wordmark's variable weight and width (a smooth axis change, `font-variation-settings` on a single element, transitioned), each link mapped to a different setting. Reduced motion: jump straight to the setting.
Type: Bricolage Grotesque (variable wght, wdth, opsz). Palette: graphite ink on a pale warm-grey paper, no accent colour.

### 02 · Back Index (`bi`)
Brand: Field & Margin, an independent book publisher. Style: publishing. Genre: editorial.
The footer reads like the index at the back of a book: an A to Z letter rail, entries grouped by letter with page-style references ("Authors, 12", "Catalogue, 4") that are links. Letters with no entries are visibly disabled.
Interaction: a filter input narrows entries as you type; the letter rail jumps to a group; arrow keys move along the rail. Empty state when nothing matches.
Type: Newsreader for everything (text and display optical sizes). Palette: navy ink on pale blue-grey paper, rules in a lighter navy.

### 03 · Brutal Grid (`bg`)
Brand: KILN, a print and risograph shop. Style: brutalism. Genre: playful.
A raw grid of thick-bordered cells fills the footer: each cell is one link (Shop, Services, Files guide, Visit, Instagram, Newsletter), one cell is the address, one cell shows the shop's local time ticking, one large cell is "Back to top".
Interaction: cells invert colours on hover and focus; Back to top scrolls smoothly (instantly with reduced motion); the clock updates every second.
Type: Archivo (variable width, use the expanded widths for the big cells). Palette: near-black ink on acid yellow-green, borders 3 to 4px.

### 04 · Terminal Sitemap (`ts`)
Brand: Patchwork, a developer CLI. Style: developer retro. Genre: modern-minimal.
The footer is a terminal pane: `ls ./site` output lists pages as links in columns, followed by a live prompt line with a blinking caret.
Interaction: type `help`, `docs`, `changelog`, `contact`, `top` or `clear` and press Enter; output prints in the pane, `top` scrolls to the top. Tab completes the command. Tappable command chips sit below for touch. Unknown commands print a friendly error. Reduced motion: no blinking caret.
Type: JetBrains Mono (mono is the material here). Palette: warm amber text on a near-black brown, dim amber for secondary output.

### 05 · Sealed Envelope (`se`)
Brand: Postscript, a weekly letter about small shops. Style: playful. Genre: playful.
A newsletter footer: a letter card with an email field sits beside an open envelope; site links and socials run along the bottom.
Interaction: on a valid email submit, the letter slides into the envelope, the flap folds shut, and a postmark stamps today's date (formatted with Intl). Invalid email shows an inline error. A "Write another" button resets. The success text says "Demo: nothing was sent". Reduced motion: show the sealed state immediately.
Type: Gabarito. Palette: tomato-red envelope and stamp on a sky-blue field, ink near-navy.

### 06 · Local Hours (`lh`)
Brand: Ostra, a seafood bar in Lisbon. Style: atmospheric. Genre: atmospheric.
The footer shows the address, a reservations link, and a weekly hours table with today highlighted. A line states whether Ostra is open right now in Lisbon time (Intl with `Europe/Lisbon`) and when it next opens or closes.
Interaction: a time scrubber (range input, 24 hours) previews any hour: the footer's sky shifts along a single-hue sea-teal ramp from day to night, and the open/closed line updates. A "Now" button snaps back. Hours are labelled "Sample hours".
Type: Instrument Serif for display, Instrument Sans for text. Palette: sea-teal ramp, foam-white ink at night, deep teal ink at day.

### 07 · Quiet Directory (`qd`)
Brand: Lumen, a maker of desk lamps and small hardware. Style: Apple-inspired minimalism. Genre: modern-minimal.
A fine-print directory: a breadcrumb at the top, five dense link columns (Shop, Support, Lumen and you, For business, About), a region selector, and a legal row. At mobile the columns become disclosure sections (`<details>`).
Interaction: the region selector (United States, United Kingdom, Germany, Japan) updates the legal line and the currency note; disclosure sections animate open on mobile.
Type: Hanken Grotesk, small sizes (12 to 13px for links is acceptable here only if contrast passes; body text 16px). Palette: very light grey paper, mid-grey text, darker grey on hover. Name the directory shape in the stamp with a 42 waiver, since a multi-column directory is this concept's whole point.

### 08 · Ticket Stub (`tk`)
Brand: Northside Hall, a music venue. Style: retro. Genre: playful.
The footer is a large perforated ticket: the main part lists three upcoming shows (labelled "Sample listings") with dates and a "Tickets" link each; the stub on the right holds box office hours and the address, separated by a dashed perforation with punched semicircles.
Interaction: drag the stub away from the perforation (pointer events) or press the "Tear stub" button to tear it off: it rotates and drops slightly, revealing "See you at the door" and a directions link beneath. "Reattach" resets. Reduced motion: no rotation, just swap.
Type: Anton for display, Courier Prime for ticket text. Palette: pale mint ticket stock, signal red print, near-black ink, on a charcoal footer field.

### 09 · Curtain Reveal (`cr`)
Brand: Vessel Films, a documentary production company. Style: cinematic. Genre: atmospheric.
The page content scrolls up to reveal a fixed footer beneath it, like a curtain lifting. The footer is dark, with a huge line "Tell us the story", an email link, studio cities and a short link row, framed by thin letterbox bars.
Interaction: the reveal is driven by scroll (content has a bottom margin equal to the footer height; footer is `position: sticky` or fixed underneath with a lower z-index). The demo page block above must be tall enough to scroll (mark it demo only). On small screens, or when the footer is taller than the viewport, fall back to a normal static footer. Reduced motion: unaffected (user-driven scroll), but no extra parallax.
Type: Big Shoulders Display for the big line, Manrope for text. Palette: near-black warm, warm white text, one muted brass for links on hover. A subtle CSS grain is allowed.

### 10 · Two Studios (`two`)
Brand: Okan & Reyes, a design agency with studios in Mexico City and Rotterdam. Style: creative agency. Genre: editorial.
A split footer: on one side an abstract SVG map panel (simple coastlines or a grid of streets, drawn with strokes, not an illustration of a real map) with a pin; on the other side studio tabs, the address, the studio's live local time and the studio email.
Interaction: switching tabs (roving tabindex, arrow keys) moves the pin across the panel, swaps the address and time zone (`America/Mexico_City`, `Europe/Amsterdam`) and updates the email. Live clock updates each minute.
Type: Familjen Grotesk. Palette: ultramarine ink and pin on a light cool-grey paper.

### 11 · Monogram (`mn`)
Brand: Maison Verrier, a fictional perfumer. Style: luxury. Genre: editorial.
A centred monogram SVG (two interlocking letters drawn with strokes) above a short line, a "Book an appointment" action, a list of three boutiques (Paris, Geneva, Kyoto, fictional addresses) and quiet legal text.
Interaction: selecting a boutique (buttons, arrow keys) reveals its address and sample opening hours in a panel below with a slow fade; the monogram's stroke draws in once on load (stroke-dashoffset), instant with reduced motion.
Type: Cormorant Garamond for display, Jost for text. Palette: deep bottle green field, brushed brass accents, ivory-tinted text. Do not use cream paper with a terracotta accent.

### 12 · Marquee Contact (`mq`)
Brand: Brightside, a small creative studio. Style: creative agency. Genre: playful.
A giant marquee band scrolls the studio email address across the footer; below it, a row of plain text social links, the city and a copyright line.
Interaction: clicking the marquee (it is a button) copies the email and shows "Copied" in an aria-live region. The marquee pauses on hover and focus and has a visible Pause/Play control (WCAG 2.2.2). Reduced motion: static, no scroll. Provide a plain mailto link too.
Type: Unbounded, set very large. Palette: electric orange band, charcoal footer field, off-white text.

### 13 · Shortcut Sheet (`ss`)
Brand: Relay, a project-tracking SaaS. Style: futuristic SaaS. Genre: modern-minimal.
A product footer: link groups (Product, Resources, Company), a theme switch (Light, Dark, System) that really changes the footer's theme, and a line "Press ? for keyboard shortcuts".
Interaction: the theme switch is a radio group; System follows `prefers-color-scheme`. Pressing `?` (or clicking the line) opens a `<dialog>` listing sample shortcuts with `<kbd>` keys; Esc closes it; focus returns to the trigger.
Type: IBM Plex Sans, IBM Plex Mono for `<kbd>` only. Palette: neutral greys with one teal accent, in light and dark.

### 14 · Floor Dial (`fd`)
Brand: The Atrium, a fictional art-deco hotel. Style: retro, art deco. Genre: editorial.
An elevator floor dial (semicircle with floor marks and a brass needle) heads the footer. Links are listed as floors: G Lobby, 1 Rooms, 2 Dining, 3 Spa, R Rooftop, plus the address and reservations.
Interaction: hovering or focusing a floor link swings the needle to that floor (rotate transform with easing). "Back to top" sends the needle to R and scrolls up. Reduced motion: needle jumps, scroll is instant.
Type: Marcellus for display, Josefin Sans for text. Palette: oxblood field, brass lines and needle, warm ivory text.

### 15 · Keyboard Keys (`kk`)
Brand: Ostinato, a community music school. Style: experimental. Genre: playful.
The links are piano keys: white keys are pages (Lessons, Teachers, Timetable, Fees, Visit, Contact), black keys are socials. The address and a "Book a trial lesson" action sit above the keyboard.
Interaction: hover or focus presses a key down (translate + shadow change). A "Sound on" toggle (off by default) enables a short Web Audio note per key. When sound is on, the A to J keys on the computer keyboard play and focus the matching key. Reduced motion: no press animation, just a colour change.
Type: Outfit. Palette: ivory keys and near-black keys on a deep plum field.

### 16 · Fold-Out Map (`fm`)
Brand: Trailhead Outfitters, an outdoor gear shop. Style: 3D paper. Genre: editorial.
A folded paper map panel sits in the footer with the label "Unfold the map". Unfolded, it shows three panels: site links, two store locations, and contact. Contour lines (SVG) cover the paper; a dashed orange trail runs across the panels.
Interaction: a button unfolds the panels in sequence (CSS 3D rotateY on each panel, perspective on the parent), and folds them back. Keyboard and screen readers get the same content via the button with `aria-expanded`. Reduced motion: opens instantly. No JS: shown unfolded.
Type: Zilla Slab for display, Work Sans for text. Palette: forest green ink, pale paper green, trail orange.

### 17 · Signature (`sg`)
Brand: Mara Ellison, a fictional independent product designer. Style: personal portfolio. Genre: editorial.
A personal sign-off: a large line "Let's make something useful", an email with a copy button, Mara's local time (Intl, `Europe/Dublin`), an availability line labelled as sample ("Sample: booking from March"), a short link row, and a handwritten-style signature drawn as one SVG path.
Interaction: the signature draws itself (stroke-dashoffset) when the footer scrolls into view (IntersectionObserver), once. Copy button confirms via aria-live. Reduced motion or no JS: signature shown fully drawn.
Type: Literata for display, Figtree for text. Palette: ink on pale sage paper, signature in deep ink blue.

### 18 · Colophon (`co`)
Brand: The Long Room, an independent print magazine. Style: editorial publishing. Genre: editorial.
A masthead-style colophon: editors (fictional names), typefaces used, paper stock, printer, and subscription and back-issue links, set in tidy columns with hairline rules.
Interaction: hovering, focusing or tapping a typeface name shows a large specimen ("Aa" plus a short pangram) of that face in a specimen panel; four faces loaded from Google Fonts (EB Garamond, Karla, DM Serif Display, Space Mono).
Type: EB Garamond for the colophon, Karla for small text. Palette: warm black on a cool off-white, hairlines in grey. Avoid terracotta accents.

### 19 · Departures Board (`db`)
Brand: Interline, a travel magazine. Style: retro split-flap. Genre: atmospheric.
The site links are rows on a departures board: columns Destination (the page), Gate (the section number), Status. The current page shows "Boarding", the others "On time"; one row reads "Subscribe" with status "Final call".
Interaction: hovering or focusing a row flips its characters through a short random sequence before settling (split-flap effect, per character with staggered timing). A clock in the corner shows local time. Reduced motion: no flipping.
Type: Chivo Mono for the board characters (mono is the material), Chivo for surrounding text. Palette: near-black board, warm yellow characters, dark grey flap seams.

### 20 · Bento Tiles (`bt`)
Brand: Fieldnote, a note-taking app. Style: modern SaaS. Genre: modern-minimal.
A bento grid of tiles of different sizes, one layer only (tiles are never nested in another card): a newsletter tile, a download tile ("Download for Mac", "Download for Windows" as text buttons, no store logos), a contact tile with a copy-email button, a sitemap tile, and a changelog tile linking to "What's new" (labelled sample).
Interaction: newsletter has inline validation and a success state ("Demo: nothing was sent"); copy email confirms; tiles have hover and focus states. At mobile the grid stacks in a sensible order.
Type: Plus Jakarta Sans. Palette: soft cool greys with a single lime accent used sparingly.

---

# Navbars: rules on top of the general spec

Folder: `components/navbars/<NN>-<slug>/`. Everything in the general spec applies, with these changes for navbars:

- **Sample page.** The navbar sits at the top of a real page for the same brand, with photographs, on the same container width and side padding as the bar. When the concept reacts to scroll, the page must be long enough to show it. The pages live in `source/navpages.cjs` and are written by `node source/build-navpages.cjs <numbers>`.
- **Structure.** Root is `<header class="<prefix>">` with the links inside `<nav aria-label="Main">`. Mark the current page with `aria-current="page"`. Include a skip link to `#main` as the first focusable element, visible on focus.
- **Mobile is required.** Every navbar has a real mobile pattern below its breakpoint, usually a menu button with `aria-expanded` and `aria-controls`. Esc closes any open menu, panel, popover or dialog. Focus returns to the control that opened it. Full-screen menus trap focus while open and lock page scroll. Tapping outside closes popovers.
- **Menus and popovers.** Use the disclosure pattern (a button that shows or hides a region). Don't use `role="menu"` unless you build the full menu keyboard model. Hover-opened panels also open on click and keyboard, and have a short close delay so the pointer can cross the gap.
- **Without scripting.** The links are reachable: the desktop links show, and on mobile the menu degrades to a visible list or a `<details>` disclosure.
- **The stamp** carries two fields, `nav:` and `footer:`, before the signature. For example: `/* Hallmark · navbar · custom · component scope · nav: masthead with section row · footer: none · signature: ... */`. If the shape is the common one (wordmark left, inline links, action right, hairline under), name it in `nav:` and record a `waive 42` with the reason. Better still, build a different shape.
- **Sticky or fixed navs** must not cover the skip-link target or in-page anchors: set `scroll-padding-top` on `html`.

# Navbars: the 20 concepts

### 01 · Masthead (`ms`)
Brand: The Northern Review, a weekly paper. Style: editorial. Genre: editorial.
A newspaper masthead: a thin top line (today's date via Intl, the issue number labelled sample, Subscribe and Sign in), the centred masthead name, and a row of section links underneath (World, Politics, Culture, Books, Science, Opinion, Letters). A single underline bar slides under the hovered or focused section and settles back under the current one.
Interaction: the underline slides (transform translateX and scaleX). When you scroll past the masthead, a slim sticky bar condenses to the small name plus sections. Mobile: the name plus a Sections button that opens a full-width list.
Type: Libre Caslon Text for the name and headings, Libre Franklin for the UI. Palette: newsprint cool grey paper, black ink, one red rule. Avoid cream paper.

### 02 · Command Palette (`cp`)
Brand: Tally, an analytics SaaS. Style: futuristic SaaS. Genre: modern-minimal.
A compact dark nav: wordmark, four links, and a wide search pill reading "Search or jump to" with a Ctrl K hint (show Cmd K on Mac).
Interaction: clicking the pill or pressing Ctrl/Cmd K or `/` opens a `<dialog>` command palette. It filters about 12 sample destinations and actions as you type (simple fuzzy matching with matched letters highlighted), Up and Down move the selection, Enter goes, Esc closes. It also has an empty state and grouped results (Pages, Actions). Mobile: the pill becomes a search icon button, and the links move into a menu sheet.
Type: Onest. Palette: graphite dark UI, mint accent, muted grey text.

### 03 · Island (`il`)
Brand: Orbit, a maker of headphones. Style: Apple-inspired minimalism. Genre: modern-minimal.
A floating black pill, centred near the top, holds the wordmark, four links and a bag button.
Interaction: hovering or focusing Products or Support morphs the pill into a larger rounded panel that shows that section's sub-links and a one-line note. The morph uses `clip-path: inset(... round ...)` or scale transforms, never width or height animation. Leaving collapses it after a short delay. Mobile: the pill holds the wordmark and a menu button, and expands into a panel with all the links.
Type: Albert Sans. Palette: near-black pill, white text, light grey page, a single cool blue focus colour.

### 04 · Mega Menu (`mm`)
Brand: Atelier Nord, a furniture maker. Style: luxury retail. Genre: editorial.
A two-tier header: a utility line (Find a showroom, Trade programme, Account), then the wordmark and departments (Living, Dining, Bedroom, Lighting, Outdoor, Journal), with search and bag on the right.
Interaction: each department opens a full-width mega panel with three link columns and a featured slot (a CSS-drawn chair silhouette or a colour block with a caption, no photos). It opens with a small hover-intent delay as well as on click. Arrow Left and Right move between departments while a panel is open. Mobile: drill-down navigation, where a department slides to its sub-list and a Back button returns.
Type: Gloock for display, Mulish for text. Palette: warm white, olive green ink, oak-brown details. Avoid terracotta.

### 05 · Brutal Blocks (`bb`)
Brand: RAW, an independent zine press. Style: brutalism. Genre: playful.
The nav is a row of big bordered cells: the wordmark cell, then one oversized cell per link (Zines, Shop, Open calls, Events, About), with the current page inverted.
Interaction: cells invert on hover and focus, with a hard 2px offset shadow that snaps (transform). Mobile: a full-screen menu of giant stacked links with thick borders, opened by a MENU cell (the brand's casing is allowed for the cell label only if it is the wordmark; otherwise use "Menu").
Type: Darker Grotesque at heavy weights. Palette: black and white with a hot pink current state.

### 06 · Reading Progress (`rp`)
Brand: Longform Weekly, an online magazine. Style: publishing. Genre: editorial.
An article page nav: the wordmark, the section, and a thin progress line along the bottom edge.
Interaction: the nav hides as you scroll down and reappears as you scroll up (translateY). The progress line fills with reading progress (transform scaleX). Once you pass the article title, the centre swaps to the current section heading, tracked with IntersectionObserver across three demo headings. Reduced motion: no hide or show animation; the bar stays visible. Mobile: the same, with a Share button and a menu.
Type: Source Serif 4 for the article and titles, Source Sans 3 for the UI. Palette: white paper, blue-black ink, a vermilion progress line.

### 07 · Side Spine (`sp`)
Brand: Fold Studio, a motion design studio. Style: creative agency. Genre: atmospheric.
A vertical spine fixed to the left edge, about 88px wide: the wordmark runs up it rotated 90 degrees, a menu button sits at the top, and a contact link at the bottom.
Interaction: the menu button slides a dark panel out from the spine (translateX) with large links, the studio's local time and an email. Below 768px the spine becomes a top bar. Focus is trapped while the panel is open.
Type: Syne. Palette: black field, off-white text, electric green for the current and hover state.

### 08 · Bottom Dock (`dk`)
Brand: Pace, a running app. Style: futuristic app. Genre: modern-minimal.
Mobile-first: a bottom tab bar with five tabs (Today, Runs, Plan, Clubs, Profile), each with an inline SVG icon and a label. On desktop it becomes a floating dock centred at the bottom of the viewport.
Interaction: the active indicator slides between tabs. On desktop, hovering magnifies the hovered icon and its neighbours (scale transforms, macOS dock style). Tabs switch a demo panel above (tabs pattern with arrow keys). Reduced motion: no magnification.
Type: Sora. Palette: deep navy UI, coral active state, slate text.

### 09 · Label Tape (`lt`)
Brand: Second Spin, a used record shop. Style: retro. Genre: playful.
Each nav link is a strip of embossed label-maker tape (raised white letters on coloured plastic tape with notched ends), stuck at slight angles on a corkboard-textured bar.
Interaction: hovering or focusing presses a strip flat (rotate to 0, a subtle shadow change). The current page's tape is red and the others black or blue. Mobile: a "Menu" tape opens a stack of tapes.
Type: Rubik at heavy weight for the embossed letters, with a text-shadow emboss. Palette: cork brown texture (CSS), black, red and blue tapes, white letters.

### 10 · Curtain Menu (`cm`)
Brand: Northbound, a branding agency. Style: creative agency. Genre: atmospheric.
A minimal bar with the wordmark on the left and a large Menu button on the right, at every width.
Interaction: Menu drops a full-screen curtain (clip-path or translateY) with five giant links that stagger in. Hovering a link shows its index number and a one-line description beside it. A Close button and Esc close it. Focus is trapped and scroll is locked while it's open. Reduced motion: the curtain appears instantly.
Type: Anybody (variable width, wide for the giant links). Palette: deep cobalt curtain, off-white text, a warm yellow hover marker. No purple.

### 11 · Polyglot (`pg`)
Brand: Kettle & Co, a tea merchant. Style: international retail. Genre: editorial.
A utility line with a language switcher (English, Español, Deutsch, 日本語) and a shipping note, above the main nav: wordmark, Teas, Teaware, Gifts, Our gardens, Journal, plus a bag button.
Interaction: picking a language re-labels every nav link, the shipping note and the buttons live from an inline dictionary, and sets `lang` on the header. The switcher is a disclosure listbox with arrow keys. Mobile: a menu sheet that holds the language switcher too.
Type: Noto Sans, plus Noto Sans JP for Japanese. Palette: tea-leaf green, paper white, a brass accent.

### 12 · Docs Header (`dh`)
Brand: Lattice, a UI library. Style: developer docs. Genre: modern-minimal.
A docs header with a product switcher (Lattice, Lattice Icons, Lattice Charts), a version selector (v3.2, v3.1, v2.9, sample), a search field, links (Docs, Components, Blog), and a light/dark theme toggle that really switches the demo. Breadcrumbs sit underneath.
Interaction: the switcher and version are disclosure dropdowns with keyboard support. Selecting a version updates the breadcrumb and shows a "You are viewing an older version" note for older ones. Mobile: a menu button opens a sheet with all of it.
Type: Atkinson Hyperlegible. Palette: neutral greys with an indigo accent, in light and dark. No purple-blue gradients.

### 13 · Folder Tabs (`ft`)
Brand: Ledgerly, a bookkeeping service. Style: stationery. Genre: playful.
The nav is a row of manila file-folder tabs along the top of the page body. The active tab joins the paper below it, and the others sit behind it, slightly darker.
Interaction: the tabs follow the tabs pattern (roving tabindex, arrow keys) and switch a demo panel. The tab moves forward with a small lift (translateY). Mobile: the tabs scroll horizontally with scroll snap, and the active tab scrolls into view.
Type: Lexend. Palette: kraft and manila tones, blue ballpoint ink, a red ledger rule.

### 14 · Radial Launcher (`rl`)
Brand: Kite, a children's science museum. Style: playful. Genre: playful.
A slim top bar with the wordmark and Tickets, plus a big round launcher button fixed at the bottom right.
Interaction: the launcher fans five link bubbles out in a quarter arc (Visit, Exhibits, Workshops, Schools, Shop), each rotated into place with a staggered spring easing. Esc or a tap outside collapses them. The bubbles stay reachable in tab order while open. Reduced motion: they appear in place. Without scripting, the links show as a list in the top bar.
Type: Baloo 2. Palette: sunshine yellow, teal, tomato red, navy ink.

### 15 · Cart Drawer (`cd`)
Brand: Grain, a neighbourhood bakery. Style: food retail. Genre: editorial.
A shop nav: wordmark, links (Breads, Pastries, Cakes, Visit), search and a bag button with a count. The demo page holds three sample products with Add buttons.
Interaction: Add bumps the bag count (a scale pop) and announces it. The bag opens a right-side drawer listing items with quantity steppers, a subtotal labelled sample, and Checkout (disabled in the demo, saying so). Esc closes. Focus is trapped in the drawer. Mobile: the drawer goes full width.
Type: Young Serif for display, Nunito Sans for text. Palette: flour white, crust brown, a berry accent.

### 16 · Scribble Underline (`su`)
Brand: Ivy Park, an illustrator (fictional). Style: portfolio. Genre: playful.
A loose, airy nav: the name on the left, and links (Work, Picture books, Shop, About, Contact) spaced generously.
Interaction: hovering or focusing a link draws a hand-drawn SVG scribble underneath it (stroke-dashoffset), a different scribble per link. The current page keeps a circled scribble around it. Mobile: a menu button opens a sheet where each link shows its scribble.
Type: DM Sans. Palette: pale pink paper, near-black ink, scribbles in a bright blue.

### 17 · App Chrome (`ac`)
Brand: Fieldwork, a CRM for small teams. Style: SaaS app. Genre: modern-minimal.
An app top bar with a workspace switcher (three sample workspaces), primary links (Inbox, Deals, Contacts, Reports), a search field, a notifications button with a sample unread count, and an account menu.
Interaction: the switcher, notifications popover (sample notifications with Mark all read) and account menu are disclosure popovers: one open at a time, Esc and outside click close them, and focus returns. Mobile: the links go into a menu sheet, and search becomes an icon.
Type: Public Sans. Palette: light neutral greys, a blue accent, a red badge only on the unread count.

### 18 · Shrink on Scroll (`sh`)
Brand: Casa Alba, a coastal hotel (fictional). Style: luxury. Genre: atmospheric.
A transparent nav sits over a demo hero block (a CSS sea-and-sand colour field, marked demo only): a centred wordmark, links split on either side, and a Book a stay button.
Interaction: after you scroll 80px, the nav shrinks (transform scale on an inner wrapper, no height animation), gains a solid ivory background, and the text switches to ink. Mobile: the wordmark plus a menu button, which opens a full-screen menu with the booking action.
Type: Bodoni Moda for the wordmark, Red Hat Text for the UI. Palette: deep sea blue, sand, ivory, ink. Avoid terracotta.

### 19 · Pixel Menu (`px`)
Brand: Lowpoly Games, an indie game studio. Style: retro gaming. Genre: playful.
An 8-bit menu bar: pixel wordmark, links as menu items (Games, Devlog, Press kit, Jobs, Contact), and a pixel cursor (a separate element, not glued to the text) that moves to the hovered or focused item.
Interaction: the cursor jumps between items with a stepped animation. Arrow keys move along the bar. An optional "Sound on" toggle (off by default) plays a short blip through Web Audio. Mobile: a "Menu" opens a pixel dialog box listing the items.
Type: Press Start 2P for the wordmark and items (it is the material), VT323 for small text. Palette: black, magenta, cyan, white. Solid colours, no gradients.

### 20 · Ribbon Bookmarks (`rb`)
Brand: Margin Notes, an independent bookshop. Style: stationery playful. Genre: editorial.
Links hang from the top edge of the page as fabric bookmark ribbons with notched tails, each in a different jewel tone. The wordmark sits to the left.
Interaction: hovering or focusing a ribbon drops it lower (translateY) to reveal a short note under the label (for example "New this week"). The current page's ribbon hangs longest. Mobile: a single ribbon labelled "Menu" drops open a list.
Type: Fraunces for the wordmark, Rethink Sans for the labels. Palette: paper white, jewel ribbons (emerald, garnet, sapphire, amber, plum), ink.

---

# Pricing sections: rules on top of the general spec

Folder: `components/pricing-sections/<NN>-<slug>/`. Everything in the general spec applies, with these changes for pricing:

- **Demo page.** `body` holds a `<main>` and, inside it, the section `<section class="<prefix>" aria-labelledby="<prefix>-title">` with an `h2`. No navbar or footer, and no note about the demo. The section sets its own vertical padding; at 1440x900 the heading and the plans should be visible together where the concept allows.
- **Every price is sample data.** Show a visible line such as "Sample prices in US dollars", and format money with `Intl.NumberFormat`. Do the arithmetic in the script from the sample numbers, so every derived figure is true to the sample data: totals, annual savings, cost per class, tax lines. Never hard-code a "Save 20%" that the numbers don't produce.
- **No dark patterns or invented proof.** No countdown timers. No "only 3 left". No struck-through fake original prices. No "Most popular" or "Trusted by 10,000 teams". To recommend a plan, say why in plain words ("Recommended for teams of 5 or more"). No testimonials, logos or customer counts.
- **Controls.**
  - Billing toggles are a radio group (`role="radiogroup"`, or native radios styled) with arrow keys.
  - Sliders are `<input type="range">` with a visible label and a visible value, plus `aria-valuetext` where the raw number is unclear.
  - Steppers have labelled minus and plus buttons and a number input, and respect min and max.
  - Every price change is announced through one `aria-live="polite"` region, not on every keystroke (debounce about 300ms).
- **Comparison tables** are real `<table>` elements with `<th scope="col">` and `<th scope="row">` and a `<caption>`. Show included and excluded with text (visually hidden where an icon carries it), never colour alone. Narrow screens get a usable alternative: a plan switcher that shows one column, or stacked plans.
- **Without scripting,** the default state (usually monthly prices and the default selection) is complete and readable. Controls that need the script are gated with `[data-js]`.
- **Composition.** Three identical cards in a row is the default pricing layout. Build the concept's own composition instead. If a concept genuinely needs side-by-side plans, make them differ in shape or emphasis. Never nest a card inside a card. A plan's feature list is a plain list, not boxed items.
- **Actions.** Each plan has one action. The section uses a single primary button style; secondary actions are text links or outline buttons. Actions point to `#` anchors and say what happens ("Start a 14-day trial", "Choose Pro").
- **The stamp** is the general one: `/* Hallmark · pricing · custom · component scope · signature: ... */`.

# Pricing sections: the 20 concepts

### 01 · Request Slider (`rs`)
Brand: Quanta, a geocoding API. Style: developer SaaS. Genre: modern-minimal.
Usage-based pricing. A large slider sets monthly requests on a logarithmic scale, from 10 thousand to 50 million. The live total is set huge, and a tier breakdown table shows how many requests fall in each band and what they cost (the first 100k free, then falling per-1k rates).
Interaction: the slider plus preset chips (100k, 1M, 10M). The breakdown rows highlight as they fill. Above 20M, a "Talk to us about volume" note appears.
Type: Schibsted Grotesk. Palette: white paper, ink, one cobalt accent.

### 02 · Seat Stepper (`ss`)
Brand: Huddle, a team chat tool. Style: SaaS. Genre: modern-minimal.
A team-size stepper (1 to 500) and a monthly/annual radio group sit above three plans laid out as horizontal rows, not cards. Each row shows the per-seat price and the computed team total, and the annual choice shows the real saving from the sample numbers.
Interaction: changing seats or billing recalculates every row. Plans that require a minimum seat count say so, and their action switches to "Needs 10 seats or more" when the count is too low.
Type: Urbanist. Palette: warm grey paper, ink, a tangerine accent.

### 03 · Comparison Matrix (`cx`)
Brand: Northstar, a CRM. Style: SaaS. Genre: modern-minimal.
A full comparison table: a plan header row (Starter, Growth, Scale) with prices and actions that sticks while you scroll through about 18 feature rows in four collapsible groups (Contacts, Pipeline, Automation, Admin).
Interaction: the groups expand and collapse (buttons with `aria-expanded`). A "Show only differences" switch hides rows that are the same across plans. On narrow screens a plan switcher shows one plan column beside the feature names.
Type: Red Hat Display for headings, Red Hat Text for body. Palette: slate greys, a teal accent, light row banding.

### 04 · Letterboard (`lb`)
Brand: Common Room, a coworking space. Style: café signage. Genre: playful.
A black grooved felt letterboard (CSS grooves) with white plastic letters lists the passes: Day pass, Ten-day pack, Fixed desk monthly, Private room monthly. A small brass frame surrounds it. Below the board are a "Book a tour" action and a note on what every pass includes.
Interaction: selecting a pass (radio group styled as board rows) pops its letters slightly and shows its details panel beside the board (hours, guests, lockers). The ten-day pack shows its computed per-day price.
Type: Barlow Condensed for the board letters, Barlow for UI. Palette: black felt, white letters, brass, a warm off-white wall.

### 05 · Swing Tags (`sw`)
Brand: Spoke & Chain, a bike repair shop. Style: retail tags. Genre: playful.
Three service tiers (Quick check, Full service, Overhaul) hang as kraft paper swing tags on strings from a pegboard rail. Each has a punched hole, the price in a slab face and a short list of what's done.
Interaction: hovering or focusing a tag swings it gently (rotate about the string point). Selecting one flips it (rotateY) to reveal the back, with turnaround time and a "Book this service" action. Reduced motion: no swing, and the flip is a crossfade.
Type: Bitter. Palette: kraft tan tags, workshop blue wall, black string, a red stamp mark.

### 06 · Receipt Builder (`rb`)
Brand: Lunchbox, an office lunch delivery plan. Style: build-your-own. Genre: playful.
On the left, choose meals per week (3, 4 or 5), team size, and add-ons (a drink, dessert, compostable kit) as toggles. On the right, a thermal receipt prints the line items, a subtotal, the sample tax and the weekly total.
Interaction: each change reprints the affected receipt lines with a short feed animation (translateY on the paper). A "Start this plan" action sits under the receipt. Reduced motion: lines update in place.
Type: Space Mono for the receipt (mono is the material), Bricolage Grotesque for the controls. Palette: receipt white, tomato red, leaf green, ink.

### 07 · Subscription Desk (`sd`)
Brand: The Sunday Ledger, a weekend newspaper. Style: editorial. Genre: editorial.
Subscriptions set like a newspaper's offers page, with column rules, an issue-date line and three offers (Digital, Print on Sunday, Print and Digital) in newspaper columns of different widths.
Interaction: a "Give as a gift" switch changes the offers to fixed terms (3, 6 or 12 months, with computed totals) and changes the action wording. A postcode check (any 4 or more characters) says whether print delivery reaches you, as a sample with no real lookup.
Type: Playfair Display for headlines, Source Sans 3 for body. Palette: cool newsprint grey, deep blue ink, black rules. Avoid cream paper.

### 08 · Brutal Numerals (`bn`)
Brand: Bunker, a server hosting company. Style: brutalism. Genre: playful.
Three plans as tall bordered slabs dominated by giant price numerals, each with its specs in a raw two-column list (vCPU, RAM, storage, transfer).
Interaction: hovering or focusing a slab inverts it. A region picker (Frankfurt, Virginia, Singapore) changes the prices by sample regional multipliers, and the numerals flip (translateY clip) to the new value.
Type: Bebas Neue for the numerals, Archivo for text. Palette: concrete grey, black, safety orange.

### 09 · Conference Tickets (`ct`)
Brand: Offline, a design conference. Style: event. Genre: playful.
Ticket types are laid out as a perforated strip of tickets: Conference only, Conference plus workshop, Online pass. Each shows sample price windows (Early, Standard, Late) as a dated timeline with the current window marked from today's date and the sample dates.
Interaction: a quantity stepper per ticket updates a running basket total, and a "Group of 5 or more" note applies a stated sample group discount. No sold counts and no urgency.
Type: Chakra Petch. Palette: coral pink, black, off-white ticket stock.

### 10 · Velvet Membership (`vm`)
Brand: The Hollis Club, a private members' club. Style: luxury. Genre: atmospheric.
Two membership cards (Resident, Overseas) rest on deep burgundy velvet (a CSS texture), engraved in gold foil (a gradient on text, with a single hue ramp). The yearly fee and joining fee sit below each card.
Interaction: hovering or focusing a card tilts it slightly in 3D toward the pointer (transform only, capped at 6 degrees). Selecting one reveals a short "Request an invitation" form (name and email, no submission, says so). Reduced motion: no tilt.
Type: Gilda Display for display, Lato for text. Palette: burgundy velvet, antique gold, ivory text.

### 11 · Currency Switcher (`cs`)
Brand: Paperwing, a design tool. Style: global SaaS. Genre: modern-minimal.
A currency selector (USD, EUR, GBP, INR, JPY) sits above two plans (Solo, Studio) and an Enterprise line. Prices are fixed sample regional prices per currency, not a live FX conversion, and the section says so. They are formatted with Intl for each locale.
Interaction: switching currency updates the amounts with a quick crossfade, and the tax note changes per region ("VAT included" for EUR and GBP, "GST added at checkout" for INR). A monthly/annual radio group is present too.
Type: Mona Sans. Palette: white, paper blue, a highlighter yellow behind the active price.

### 12 · Plan Finder (`pf`)
Brand: Shelfwise, an inventory tool for small shops. Style: guided choice. Genre: modern-minimal.
Three short questions as radio groups (How many locations? Do you sell online? Do you need purchase orders?) sit beside a plan column (Corner, Market, Chain). The recommended plan lights up with the reasons it fits.
Interaction: each answer updates the recommendation and a one-line "Why this plan" list. A "Show all plans" toggle reveals the full set. With no answers, all plans show equally.
Type: Inclusive Sans. Palette: mint, ink, white, a deep green action.

### 13 · Rate Card (`rc`)
Brand: Noor Haddad, a fictional independent brand designer. Style: personal rate card. Genre: editorial.
A printed rate card with three project packages (Starter identity, Full identity, Identity plus website), each with a fixed sample price, a timeline bar in weeks, and a "What's included" disclosure. A day rate and a deposit note sit underneath.
Interaction: the disclosures open with `<details>`. A "Compare timelines" toggle aligns the three timeline bars on a shared week scale. An "Enquire about this package" link prefills a mailto subject.
Type: Spectral for display, Work Sans for text. Palette: ink on cool off-white, pencil-grey rules, a single ink-blue accent.

### 14 · Class Packs (`cp`)
Brand: Still Point, a yoga studio. Style: soft wellness. Genre: playful.
Pass options are a row of round selectable chips: Drop-in, 5 classes, 10 classes, Unlimited monthly. The chosen pass shows a grid of dots for its classes, the computed cost per class, its validity window, and a short note on what to bring.
Interaction: choosing a pass animates the dot grid in (a staggered scale-in). Unlimited shows a sample break-even line ("worth it from 9 classes a month", computed from the sample prices). Reduced motion: no stagger.
Type: Nunito. Palette: sage, sand, deep plum ink. No terracotta.

### 15 · Sponsor Tiers (`sp`)
Brand: Tessera, a fictional open source charting library. Style: open source. Genre: modern-minimal.
Monthly sponsorship tiers ($5, $25, $100, $500, all sample amounts) form a vertical ladder, each rung with what the sponsor gets (a thank-you, a name in the README, priority issue triage, an office-hours call). Beside the ladder, a custom amount field and a bar shows how sample funds are split (maintainer time, CI, docs), labelled sample.
Interaction: selecting a tier or typing a custom amount (with validation, minimum $1) updates the split bar amounts. One-time or monthly as a radio group.
Type: Overpass, Overpass Mono for amounts. Palette: dark slate, off-white, one coral accent.

### 16 · Two Modes (`tm`)
Brand: Inkwell, a writing app. Style: split identity. Genre: playful.
A big two-position switch, Personal or Business, flips the whole section. Personal is warm yellow, with one plan and a playful tone. Business is deep navy, with two plans (Team, Company) and admin features.
Interaction: the switch is a radio group styled as a large pill. On change, the colour theme crossfades and the plan content swaps with a short slide (transform). The heading copy changes between "Write for yourself" and "Write as a team". Reduced motion: instant swap.
Type: Epilogue. Palette: Personal warm yellow and ink; Business deep navy and paper white.

### 17 · Give Monthly (`gm`)
Brand: River Commons Trust, a fictional river conservation charity. Style: nonprofit. Genre: editorial.
A donation picker: monthly or one-time as a radio group, four preset amounts and a custom amount. Each preset shows what it funds, labelled sample (for example "plants 12 metres of riverbank"). A summary line restates the gift, and a "Continue to payment" action is disabled in the demo and says so.
Interaction: choosing an amount updates the impact line and the summary. A custom amount computes the impact proportionally from the sample rates. A gift-aid style checkbox adds a stated sample 25% and is labelled as an example scheme.
Type: Lora for display, Hind for text. Palette: river blue-green, reed green, paper white, ink.

### 18 · Room Rates (`rr`)
Brand: The Larch Inn, a fictional country inn. Style: hospitality. Genre: editorial.
Room types (Cosy double, Garden room, Loft suite) appear as tabs. For the selected room, a week strip shows sample nightly rates for the next 7 nights from today (weekends higher). Choosing a check-in and a number of nights shows the stay total, with breakfast as an optional add-on.
Interaction: the tabs follow the tabs pattern. The nights stepper runs from 1 to 7. The selected nights highlight on the strip and the total updates. The rates are labelled as sample, not live availability.
Type: DM Serif Display for display, DM Sans for text. Palette: forest green, birch white, a brass accent.

### 19 · Token Machine (`tk`)
Brand: Coinop Club, a fictional retro game subscription. Style: arcade. Genre: playful.
An arcade token machine drawn in CSS has three buttons: 1 month, 6 months and 12 months. The coin tray shows tokens for the chosen plan. A small LED-style display shows the computed monthly equivalent.
Interaction: pressing a machine button drops tokens into the tray (a staggered translateY) and updates the display. An "Insert coin" action starts the sign-up. Sound is off by default with a toggle, and plays a short Web Audio clink. Reduced motion: tokens appear without falling.
Type: Silkscreen for the display and labels, Space Grotesk for body. Palette: arcade red cabinet, black, chrome grey, yellow tokens.

### 20 · Configurator (`cf`)
Brand: Fern, a fictional e-reader. Style: Apple-inspired product configurator. Genre: modern-minimal.
A product configurator. A CSS-drawn device preview sits on the left, and choices on the right: finish (three colours, which recolour the preview), storage (16, 32, 64 GB), and a protection plan. The total updates, plus a sample 12-month 0% instalment figure computed from it.
Interaction: the choices are radio groups styled as selectable tiles. The device preview crossfades colour. A sticky summary bar appears on mobile with the total and an "Add to bag" action.
Type: Manrope. Palette: white and soft grey, a fern green accent, and three finish colours (sage, charcoal, sand).

---

# Testimonials: rules on top of the general spec

Folder: `components/testimonials/<NN>-<slug>/`. Everything in the general spec applies, plus the following.

- **Demo page.** `<main>` holds `<section class="<prefix>" aria-labelledby="<prefix>-title">` with an `h2`. There is no navbar or footer. The sample label is one short line: "Sample quotes for a fictional brand." Keep quotes to about 20 words. Photos show places and things, never faces that could pass for the people quoted.
- **Every quote is a labelled sample, never presented as real proof.** This is a component template for a fictional brand.
  - Show a visible line in each section, for example "Sample quotes for a fictional brand. Replace them with real customers' words, used with permission."
  - People are fictional, with full names and roles at fictional companies. Never name or imply a real person or company.
  - Avatars are initials monograms, CSS shapes or simple SVG marks. Never stock photos, never photo placeholders of faces.
  - No aggregate proof: no "4.9 out of 5 from 2,000 reviews", no "Loved by 10,000 teams", no counts of customers or reviews, no logo walls.
  - Ratings on individual sample reviews are allowed. Any average must be computed from the visible samples and labelled ("average of the 8 sample reviews shown").
  - The prompt.md must tell the integrator to use only real, attributable, permissioned quotes, and to keep or adapt the label until then.
- **Markup.** Each testimonial is a `<figure>` with a `<blockquote>` and a `<figcaption>` (name, role, company). Use `<cite>` only for a source title, not for a person.
- **Carousels and rotators** use `aria-roledescription="carousel"` on the region and `aria-roledescription="slide"` with a "2 of 6" label on each slide. Give them previous and next buttons, plus dots or numbers as buttons with `aria-current`. Arrow keys work while the carousel has focus.
  - Nothing auto-advances unless the concept asks for it. If it does, it pauses on hover and focus, it has a visible Pause/Play button (WCAG 2.2.2), and it stays still under reduced motion.
  - Swiping is optional and always has a button alternative.
- **Quote length.** Keep sample quotes short and specific: 15 to 40 words, about a concrete result or moment, never generic praise ("Great product!"). Vary their length and voice so they don't read as one writer.
- **Without scripting,** every quote is readable, either stacked or in a scrollable row. Gate the script-only states with `[data-js]`.
- **The stamp** is the general one: `/* Hallmark · testimonials · custom · component scope · signature: ... */`. If the linter flags gate 46a on the sample quotes, fix it by making the sample label more explicit. Floor gates can't be waived, so if it still fires, report it to me rather than working around it.

# Testimonials: the 20 concepts

### 01 · Pull Quote (`pq`)
Brand: Fieldnote Press, a fictional book design studio. Style: editorial. Genre: editorial.
One quote at a time, set as a magazine pull quote: a giant opening quote mark used as a graphic, the quote set large, the name and role in small type with a hairline. A row of numbers (01 to 05) moves between quotes, and a thin progress hairline shows the position.
Interaction: previous, next and the numbers; the quote crossfades and the quote mark shifts slightly. No auto-advance.
Type: Libre Bodoni for the quote, Public Sans for the UI. Palette: cool white, black ink, one red quote mark.

### 02 · Voice Notes (`vn`)
Brand: Murmur, a fictional podcast hosting app. Style: app. Genre: modern-minimal.
Testimonials as voice-note bubbles, each with an SVG waveform, a duration and a "Read transcript" button. There's no audio file, and the section says so ("Transcripts only in this demo").
Interaction: the button expands the bubble to show the transcript, and a progress fill sweeps across the waveform while the transcript words highlight in sequence (simulated, labelled "Simulated playback"). One open at a time. Reduced motion: the full transcript appears at once.
Type: Figtree. Palette: pale lilac paper, plum ink, white bubbles. No gradients.

### 03 · Sticky Wall (`sw`)
Brand: Kanbo, a fictional planning tool. Style: playful. Genre: playful.
Sticky notes on a whiteboard, each with a short handwritten-style quote and a printed name strip, at slight rotations and in four note colours.
Interaction: drag notes around the board (pointer events), or select a note and move it with the arrow keys. A "Tidy up" button lays them out in a grid. Positions are kept only for the session. Reduced motion: no tilt animation.
Type: Patrick Hand for the notes, Nunito Sans for the UI. Palette: whiteboard grey, yellow, pink, mint and blue notes, a marker-black ink.

### 04 · Chat Thread (`ct`)
Brand: Pantry, a fictional grocery delivery app. Style: messaging. Genre: modern-minimal.
Testimonials as a chat thread: each customer's message in a bubble with an initials avatar, and short replies from the Pantry team in between.
Interaction: as the section scrolls into view, a typing indicator shows before each next message (IntersectionObserver, a short delay, once). A "Show all" button reveals everything at once. Reduced motion or no scripting: all messages are shown.
Type: Manrope. Palette: light grey, white bubbles for customers, deep green bubbles for the team.

### 05 · Polaroid Stack (`ps`)
Brand: Daytrip, a fictional travel planner. Style: tactile. Genre: playful.
A stack of instant-photo cards. Each "photo" is a flat CSS colour scene with initials, not an image, and carries a handwritten caption quote. The stack sits beside the name and role of the top card.
Interaction: flick the top card away by dragging it, or use next and previous. Cards cycle to the bottom of the stack with a rotate-and-slide. Arrow keys work on the stack. Reduced motion: crossfade.
Type: Permanent Marker for captions, Karla for the UI. Palette: dark slate desk, white card frames, sunlit scene colours.

### 06 · Marquee Rows (`mr`)
Brand: Gridline, a fictional design system tool. Style: modern SaaS. Genre: modern-minimal.
Two rows of quote cards scroll in opposite directions.
Interaction: the rows pause on hover or focus. A visible Pause button stops both. Reduced motion: both rows are static and scroll sideways with scroll-snap instead. Each card is focusable for reading. Duplicates for the loop are `aria-hidden` and removed from the tab order.
Type: Hanken Grotesk. Palette: black and off-white, cards outlined in thin grey.

### 07 · Case Study Tabs (`cs`)
Brand: Tidewater Ops, a fictional logistics software company. Style: B2B. Genre: modern-minimal.
Tabs by customer type (Warehouses, Fleets, Ports). Each tab panel holds a quote, the person, and a short "What changed" list of 3 qualitative points with no numbers, plus a "Read the full story" link.
Interaction: the tabs pattern with arrow keys. Panels crossfade.
Type: IBM Plex Serif for quotes, IBM Plex Sans for the UI. Palette: navy, sand, a signal orange.

### 08 · Review Ledger (`rl`)
Brand: Loam, a fictional garden tools shop. Style: product reviews. Genre: editorial.
A list of 8 sample product reviews, each with a star rating (accessible text "4 out of 5"), a title, the text, the reviewer and a "Verified purchase" mark. There's a rating breakdown computed from the 8 samples and labelled as such.
Interaction: filter by rating (chips) and by topic (Durability, Comfort, Value), and sort by newest or highest. The count line updates ("Showing 3 of 8 sample reviews"). Empty state when nothing matches.
Type: Source Sans 3. Palette: white, soil brown, leaf green, amber stars.

### 09 · Letters Page (`lp`)
Brand: The Parish Pump, a fictional local newsletter. Style: editorial. Genre: editorial.
Testimonials set as a newspaper letters page: a column heading, letters with headlines in multiple columns, each signed with the name and town, and one letter marked "Star letter".
Interaction: "Read more" on longer letters expands them in place (details/summary). A sort switch moves between Most recent and Star letter first.
Type: Old Standard TT for headings, Libre Franklin for body. Palette: newsprint grey, black, a deep red rule.

### 10 · Guestbook (`gb`)
Brand: The Larch Inn, a fictional country inn. Style: hospitality. Genre: editorial.
An open guestbook drawn in CSS: two pages with handwritten entries, dates and names, and a ribbon bookmark.
Interaction: turn the page forward and back (rotateY page turn, with buttons and arrow keys) across three spreads. A "Sign the guestbook" form adds your entry to the last page for the session only, says so, and posts nowhere. Reduced motion: pages swap with a fade.
Type: Homemade Apple for entries, EB Garamond for the UI. Palette: leather green cover, cream-free white paper (cool), sepia ink.

### 11 · Map Pins (`mp`)
Brand: Waypoint, a fictional field-team scheduling app. Style: cartographic. Genre: modern-minimal.
An abstract SVG map (coastlines and gridlines, not a real map) with six pins by city. The selected pin's quote shows in a panel beside the map, and there's a list of the same cities for keyboard and screen readers.
Interaction: click a pin or a list item to select it. The pin pulses once and the panel slides. Arrow keys cycle the pins.
Type: Rubik. Palette: sea blue, paper white, ink, a coral pin.

### 12 · Bento Quotes (`bq`)
Brand: Stacklet, a fictional developer platform. Style: bento. Genre: modern-minimal.
A bento grid of quotes in varied sizes: one feature quote large, the others small and medium. Tiles are one layer only, never nested cards.
Interaction: filter chips by role (Engineers, Designers, Founders) dim the non-matching tiles and reorder them with a FLIP animation (transform only). "All" resets. Reduced motion: no reorder animation.
Type: DM Sans. Palette: mint, ink, white tiles, one mint-deep accent tile.

### 13 · Before and After (`ba`)
Brand: Tidyhouse, a fictional home-organising service. Style: comparison. Genre: playful.
Each testimonial has two panels, Before (in the customer's words) and After (in the customer's words), split by a draggable divider, with the person's name below. Three testimonials are selectable as tabs.
Interaction: drag the divider (pointer) or move it with the arrow keys (it's a slider with `role="slider"` and an `aria-valuenow` percentage). Tabs switch the testimonial.
Type: Archivo. Palette: grey before, sunny yellow after, ink.

### 14 · Video Wall (`vw`)
Brand: Reel Kitchen, a fictional cooking class platform. Style: media. Genre: atmospheric.
A wall of video testimonial thumbnails (CSS colour frames with initials and a duration) in a varied grid.
Interaction: opening one opens a `<dialog>` with a video slot placeholder ("Your customer's video goes here") and the full transcript. Esc closes and focus returns. Previous and next move between videos inside the dialog. No fake playback.
Type: Outfit. Palette: dark cinema charcoal, warm orange, off-white.

### 15 · Coverflow (`cf`)
Brand: Northlight, a fictional photo editing app. Style: 3D carousel. Genre: atmospheric.
Quote cards arranged in a coverflow (rotateY with perspective). The centre card faces forward and is readable; the side cards angle away and dim.
Interaction: previous, next, clicking a side card, arrow keys and swipe. The centre card is the only one in the tab order. Reduced motion: a flat slider without rotation.
Type: Lexend Deca. Palette: deep teal, white cards, a soft gold accent.

### 16 · Postcard Rack (`pr`)
Brand: Sunday Market, a fictional makers' market. Style: retro souvenir. Genre: playful.
A spinning postcard rack seen from the front, with four faces each holding a postcard that has a quote on its back.
Interaction: rotate the rack (buttons, arrow keys, drag) to bring a face forward (rotateY on the rack). Click a postcard to flip it and read the quote and the sender's name. Reduced motion: no spin; the faces swap.
Type: Shrikhand for the postcard fronts, Work Sans for text. Palette: sunny yellow, sky blue, tomato, ink.

### 17 · Quote Cloud (`qc`)
Brand: Brightline, a fictional email tool for shops. Style: typographic. Genre: modern-minimal.
A cloud of key words drawn from the sample quotes ("faster", "calmer", "finally", "Friday"), sized by how many quotes use them, sits above a list of quotes.
Interaction: clicking a word filters the quotes to those containing it, with that word highlighted (a `<mark>`). Clicking it again clears the filter. The words are toggle buttons with `aria-pressed`.
Type: Instrument Sans. Palette: white, ink, a coral highlight.

### 18 · Timeline (`tm`)
Brand: Rootstock, a fictional farm management app. Style: narrative. Genre: editorial.
One customer's story told as a timeline of quotes: Week 1, Month 3, Year 1, Year 2, each with a short quote and a sample context line.
Interaction: the timeline line draws as you scroll (scaleY tied to scroll progress, using a scroll-driven animation where supported and a JS fallback). Each milestone fades in once. Reduced motion: all shown.
Type: Lora for quotes, Mulish for the UI. Palette: forest green, wheat, paper white.

### 19 · Brutal Quotes (`bt`)
Brand: Cutline, a fictional video editor. Style: brutalism. Genre: playful.
Giant raw quotes stacked in thick bordered rows, each numbered, with the name in a hard-edged label block.
Interaction: hovering or focusing a row inverts it. A "Shuffle" button reorders the rows (FLIP, transform only). Reduced motion: an instant reorder.
Type: Archivo Black for the quotes, Archivo for labels. Palette: white, black, a fire-engine red.

### 20 · Single Quote Luxury (`lx`)
Brand: Atelier Varenne, a fictional jeweller. Style: luxury. Genre: atmospheric.
A single elegant quote centred between fine champagne rules, with the client's name and city, one at a time across four quotes.
Interaction: slow auto-advance every 8 seconds, with a visible Pause button, pause on hover and focus, and no auto-advance under reduced motion. Previous and next as thin arrow buttons. A crossfade between quotes.
Type: Italiana for the quote, Jost for the UI. Palette: near-black, champagne, ivory text.


---

# Heroes: rules on top of the general spec

Folder: `components/hero-sections/<NN>-<slug>/`. The general spec applies, except where this section says otherwise.

## Direction

These are heroes a real company could ship on Monday. Type, layout, colour and a working piece of the product carry them. **No illustrated scenes, no big drawn objects, no props.** The owner already has 25 illustrated heroes made elsewhere; this set must not look like them.

- **The first screen sells one thing.** A headline of 7 words or fewer, one sentence of about 12 words, one main action marked `data-primary`.
- **Show the product working, not a picture of it.** Where there is interface in the hero it is real HTML that responds, with believable sample data. Numbers are computed.
- **Each hero has its own layout, palette and typeface.** No two share a composition. Commit to a colour: a full field, a hard split or a strict monochrome, rather than white with a tint.
- **Easy to adopt.** Plain semantic HTML, few tokens, content that swaps out in minutes. Aim for under 450 lines.
- **One interaction that proves the promise**, with keyboard support and a finished first frame.

## Layout

- `<main>` holds one `<section class="<prefix>" aria-labelledby="<prefix>-title">` that fills the viewport with `min-height: 100svh`. A slim top row holds the brand and at most two links. No demo note strip.
- At 1280x800 and 1440x900 the h1, the sentence and the main action are visible without scrolling, and the hero does not scroll. A product panel may be cropped by the fold on purpose.
- On phones the headline and the main action come first, and the product piece follows at a usable size. The page may scroll.
- Sample data and fictional people are labelled "Sample" somewhere visible but quiet.

## Checks

```
node tools/shot.mjs <index.html> <out.png> --w 1280 --h 800 [--do steps.mjs]
node tools/check.mjs components/hero-sections/<NN>-<slug> --hero
```

# Heroes: the 20 concepts

1. **Product Split** (`dbd`), Duebird, invoicing. Rebuilt as an advanced hero. White beside sky blue: a real invoice folds along its true creases into a paper plane, flies over the headline and comes back stamped as paid. A slider folds it by hand. WebGL2, Funnel Display.
2. **Loud Type** (`lt`), Bellow, a brand studio. Three words fill the screen edge to edge in a variable font. The letters widen under the pointer, and a volume range sets the weight.
3. **Search First** (`se`), Handy Street, local repairs. Choose a job and a day, and a timetable of free slots answers. Picking a slot fills the booking button.
4. **Three Views** (`swk`), Slatework, planning software. Rebuilt as an advanced hero. Nine jobs are one solid block on lilac. Straight from the front it is the chart of who, from the side the chart of when, from the top the whole week. Drag to turn it. CSS 3D, Unbounded.
5. **Sign-up Form** (`su`), Portico, a full trial form as the hero, with a live preview of the workspace being named.
6. **Code Hero** (`ch`), Pigeon, an API company: language tabs, a request you can edit and the response it gives.
7. **Ask Box** (`clz`), Clause, answers about a lease. Rebuilt as an advanced hero. A wall of 22 readable clauses under a glass ball that rolls to the answer, enlarges it and marks it. WebGL2, Young Serif and Source Serif 4.
8. **Price Estimator** (`pe`), Fresh Lane, a cleaning service: two ranges and an instant price as the headline itself.
9. **Bento Hero** (`bh`), Kestrel, a banking app: the headline is one tile of a grid of small working tiles.
10. **Before and After** (`ba`), Plainly, a writing tool: drag the divide between a messy draft and the clean version.
11. **Swap Word** (`sw`), Rosterly, a hiring platform: one word of the headline changes with the visitor's choice, and so does the page.
12. **Two Doors** (`td`), Bothways, a freelance marketplace: two halves, for hiring and for working; the chosen half opens.
13. **Shop Shelf** (`sh`), Ruled, a stationery shop: one product, colour and size choices, price and bag.
14. **Front Page** (`kb`), The Kerb, a newsletter. Rebuilt as an advanced hero. A newspaper press in the dark: salmon paper runs over steel rollers with seven front pages. Drag the paper, step through the issues, or run the press. WebGL2, Grenze Gotisch and Gelasio.
15. **Event Poster** (`ep`), Loose Ends, a small conference: date, city, schedule by day and a ticket button.
16. **Name Card** (`nc`), Noa Winter, a personal portfolio: a name, a line, and an index of work that previews on hover and focus.
17. **Phone First** (`pf`), Tend, a habit app: a working phone-sized app beside the download buttons.
18. **Command Bar** (`cb`), Flint, a developer tool: a command palette you can type into, in strict monochrome.
19. **Live Chart** (`lc`), Sightline, an analytics tool: scrub the chart and the headline number follows.
20. **Plain Letter** (`rvn`), The Reading Van, a charity. Rebuilt as an advanced hero. The headline is printed on three giant books. The slider drops up to ten small ones on top, five dollars each, and pressing a book reads its first line. CSS 3D, Caprasimo and Literata.

# Advanced heroes: rules and concepts 21 to 38

These sit at the level of the sites that win awards. Each has one idea nobody else on the page would have, built with one hard technique, by hand and without a library.

What the best ones share, from a look at Awwwards, Supahero and 21st.dev: one object or one word owns the screen; it reacts at once and has weight; the first screen has very few words; and the effect says what the company does. Many entries in component galleries are the same centred headline with a glow, so do not build that. Study the level and never copy a layout, code, picture or artwork.

- **One idea, one technique.** Real 3D, a shader, a simulation, or a scroll-driven scene. The technique must carry the message.
- **It must be fun to touch**, and there is a button that does the same for keyboards.
- **It must rest.** The drawing loop stops when nothing moves, when it is off screen and when the tab is hidden. Movement that never ends has a button that stops it.
- **It must fail well.** Without WebGL, scripting or motion, the headline, sentence and action still make a finished page.
- **The headline is a real h1**, even when the canvas draws it.
- **Text that must be read sits on a solid colour**, not on the effect.
- Upright tablets take the phone layout.
- Check with `node tools/check.mjs <folder> --hero`. Set `GPU=1` first, so WebGL is drawn by the graphics card.

21. **Poke the Jelly** (`jl`), Setting Point, jelly by post. A see-through jelly in real 3D stands in front of one giant word, bends its letters and wobbles on springs.
22. **Wipe the Window** (`rw`), Eleven Stools, a noodle bar. The headline is written in the steam on a window; wipe the glass to see in, and water runs down.
23. **Stir the Ink** (`ik`), Float and Comb, a marbling studio. Giant letters are trays of ink with a real fluid simulation, and the print can be saved.
24. **Wash Day** (`wd`), a linen house. The headline is printed on a sheet on a line: real cloth that takes wind and can be pulled.
25. **Iron Filings** (`fe`), a science lecture. Thousands of filings turn to face a magnet the visitor moves, and settle into the headline.
26. **Cut Glass** (`cg`), a glass maker. A photograph behind tall reeded panes that bend it; slide the panes apart to see it whole.
27. **Paper Mountain** (`pm`), a walking map maker. Contour layers of cut paper with real shadows; a time of day control moves the sun.
28. **Drop Notes** (`dn`), a toy workshop. Wooden balls fall on the letters of the headline and bounce, and each letter has its own note.
29. **Contact Ring** (`cr`), a photographer. A ring of prints in depth that spins with inertia; stop it on one and it comes forward.
30. **Long Exposure** (`le`), a night photography school. A shutter speed control turns moving lights into trails, and the headline is painted with them.
31. **Pool Floor** (`pf`), Lido Forty, a swimming pool. The headline is painted on the floor of a pool and bends under real ripples.
32. **Slightly Off** (`so`), Third Pull, a print shop. A photograph printed in three inks that can be pushed out of line, with a loupe to see the dots.
33. **Side B** (`sb`), Slow Motion Records. A record that can be scratched by hand, with sound made in the browser.
34. **One Push** (`op`), Smallstart. A line of dominoes that starts tiny and ends as tall as the screen.
35. **Raked Sand** (`rs`), Long Exhale. A sand garden to rake, with grains, ridges and evening light.
36. **Quarter Turn** (`qt`), Azenha Tileworks. A wall of tiles; each press turns some of them into a new pattern.
37. **Poured Silver** (`ps`), Argent and Daughters. Letters made of liquid metal that run together near the pointer.
38. **Endless Table** (`et`), Second Helpings. A table of food photos without an edge, dragged in every direction.

# Advanced heroes 39 to 58: the ground comes first

The first 38 lean on flat fields of one colour. These twenty are planned by their ground: no two share a palette or a kind of background, and none stands on a flat colour. The rules for advanced heroes stay. three.js may be used, loaded from jsDelivr with `import()` at a pinned version (`three: '<version>'` in the source, `{{three}}` in its script), and the page must be finished without it. Text that must be read still sits where its ground is calm enough for 4.5:1.

| No. | Name | Brand | The idea | Ground | Built with |
|---|---|---|---|---|---|
| 39 | **Let It Grow** (`mdw`) | Long Grass, meadow seed | "Put the mower away." A slider lets the lawn grow for twelve weeks; the grass parts for the pointer | Evening sky from aqua to peach behind backlit grass | three.js, 50,000 bending blades |
| 40 | **Big Letters** (`bbr`) | Big Breath, foil balloons | Type a word and it is blown up as foil balloons to push around | Studio sweep from hot pink to yellow light | three.js, letters inflated from any glyph |
| 41 | **Wild Side** (`sfm`) | Plain Bar, soap | A real soap film to blow on and pop | Colours of a thin film, black at the top | Fluid and light interference shader |
| 42 | **Slow Dawn** (`dwn`) | First Light, wake-up lamps | Drag the sun over the edge of the world | A sky computed from air and light | Atmosphere shader |
| 43 | **Above the Weather** (`uaw`) | Upper Air, a small airline | Fly through a sea of clouds | Lit clouds with real depth | Volume rendering |
| 44 | **Tilt the Blinds** (`blk`) | Half Open, window blinds | Turning the slats moves the sunlight over the headline | A plaster wall with soft moving light | Penumbra shader |
| 45 | **Somebody Is Up** (`ngt`) | Night Desk, late pharmacy | Windows light up where help is awake | A foggy city at night, teal to sodium | three.js, thousands of windows |
| 46 | **The Long Way** (`lwy`) | Slow Line, night trains | The land passes the window as fast as you like | Hills from noon to midnight | Ray marched land shader |
| 47 | **Green Sky** (`aur`) | Six Months Dark, northern trips | Pull the curtains of light | Aurora mirrored in a lake | Ray marched ribbons |
| 48 | **Touch the Velvet** (`vlv`) | Plush Row, cinema seats | Stroke the velvet and write in it | Velvet that shows every stroke | Brushed fibre shader |
| 49 | **Keep Summer** (`icy`) | Cold Berry, frozen fruit | Melt a block of ice to reach the fruit | A photo bent and frosted by ice | Refraction and melting |
| 50 | **Bend Some Light** (`neo`) | Left On, neon signs | Draw a tube and it lights the wall | Wet dark brick lit by your own neon | Distance field lighting |
| 51 | **Knit Your Name** (`knt`) | Cast On, jumpers | Type a name and it is knitted, row by row | A whole screen of wool | Stitch shader |
| 52 | **Good Things Pour Slowly** (`hny`) | Third Hive, honey | Tip the jar | Thick amber with the light behind it | Thickness field and light through amber |
| 53 | **Look Again** (`kal`) | Many Sides, silk scarves | Turn a kaleidoscope and keep the pattern | Folded flower photos | Mirror shader on photos |
| 54 | **Pick a Line** (`chk`) | Loose Chalk, a climbing gym | Press holds and see how hard the route is | A folded wall in raking coloured light | three.js |
| 55 | **Every Part Has a Job** (`tck`) | Tall Case, watch repairs | Pull a watch movement apart and back | Pale studio mist with soft shadows | three.js, meshing gears |
| 56 | **Share It. Or Don’t.** (`cho`) | Snap and Daughters, chocolate | Break off a piece | Cocoa dust falling through pink light | three.js, breaking pieces |
| 57 | **Eight Feet at Seven** (`srf`) | Dawn Patrol, surf forecast | Choose the hour and the sea changes | An ocean against a low sun | Ray marched water shader |
| 58 | **Same Seat, Four Seasons** (`bnc`) | One Bench, park friends | One turn takes the park through the year | Leaves, snow, blossom and heat | three.js, thousands of leaves |



---

# Cards and carousels: rules on top of the general spec

Folder: `components/cards/<NN>-<slug>/`. The general spec applies, except where this section says otherwise.

- **Real photographs lead.** Every card carries a strong photo, large, sharp and well cropped. No drawn pictures, no grey boxes, no 3D renders. Look at every photo before using it, and reject flat, cluttered or badly lit ones. A set must belong together in light and mood.
- **Where photos come from.** Free Unsplash photos, linked from `images.unsplash.com` with `w`, `q=80`, `auto=format` and `fit=crop`, so the component stays one file. A quiet line at the bottom of the section credits each photographer by name, linked to their profile, and links to Unsplash, all with `?utm_source=component_library&utm_medium=referral`. Never use Unsplash+ photos. This replaces the general "no images" rule.
- **Every photo has** useful `alt` text, `object-fit: cover`, an `object-position` chosen for its crop, and a background colour behind it for slow connections. Load the first visible ones eagerly and the rest with `loading="lazy"`.
- **Text over a photo** sits on a dark fade that is part of the picture, and reaches 4.5:1.
- `<main>` holds one `<section class="<prefix>" aria-labelledby="<prefix>-title">` with an `h2`. No demo note strip.
- **Movement is the point.** Dragging follows the finger one to one and lets go with momentum. Buttons and arrow keys do the same job. `touch-action: pan-y` keeps the page scrolling. Nothing plays by itself.
- Animate `transform`, `opacity` and `clip-path`. Reduced motion jumps to the end state. With scripting off, every card can still be seen and read.
- Prices, dates and names of products are samples and say so. Facts about real places and animals must be true and general.

# Cards and carousels: the 28 concepts

1. **Expanding Strip** (`xs`), Harrow Wildlife. Tall animal portraits stand side by side; the one you choose opens wide.
2. **Swipe Deck** (`sd`), Farther, mountain trips. Drag a card right to keep it, left to skip it. Kept trips collect in a shortlist.
3. **Ring Carousel** (`rc`), Fourlegs, chairs. Eight photos on a turning 3D ring, spun by dragging.
4. **Peek Carousel** (`pk`), Lowfield, homes. Wide cards on a native scroll-snap track, with the picture drifting inside its frame.
5. **Dish Queue** (`dq`), Nightjar Kitchen. A full-screen dish with the next ones waiting as small cards; the next card grows to fill the screen.
6. **Scroll Stack** (`ss`), Slowline: cards that pin and pile up as the page scrolls.
7. **Open to Detail** (`od`), Leafhold: a photo grid where a card grows into a full detail view and returns to its place.
8. **Hover Reveal Grid** (`hr`), Handmade Mondays: calm photo cards whose details slide up on hover and focus.
9. **Flip Cards** (`fc`), Eight Birds: photo in front, facts on the back.
10. **Tilt Card** (`tc`), Hum One: one product card that leans toward the pointer, with layers at different depths.
11. **Coverflow Albums** (`cf`), Low Tide Records: record sleeves with a reflection and a track list.
12. **Masonry Wall** (`mw`), Elsewhere Prints: mixed-height photos with filters that rearrange them.
13. **Drag Gallery** (`dg`), Fourteen Stems: a loose table of photos you can pan in every direction.
14. **Story Cards** (`st`), Crumb: tall phone-style stories with progress bars and tap zones.
15. **Compare Cards** (`cc`), Two Wheels Good: two products side by side with a swappable choice in each.
16. **Marquee Rows** (`mr`), Second Walk: two rows of photo cards moving in opposite directions, paused on hover.
17. **Vertical Wheel** (`vw`), Red Eye: a list of names on a wheel, with the matching photo beside it.
18. **Polaroid Fan** (`pn`), Long Weekend: a hand of prints that spreads open and brings one forward.
19. **Ticket Cards** (`tk`), Low Lights: event cards with a photo half and a tear-off stub.
20. **Split Slider** (`sl`), Marl & Co: text and photo halves that slide in opposite directions.

Numbers 21 to 28 follow the rules for advanced heroes as well: one idea, one hard technique, by hand. Each has its own colour, face and layout, and photos that were all looked at first.

21. **Peel the Pad** (`pt`), Slow Roads, a travel magazine. A pad of Morocco photos; the top page curls exactly where it is pulled.
22. **Turning Billboard** (`tb`), Chrome Sunday, classic cars. A roadside board of three-sided slats that turn in a wave.
23. **Melting Flavours** (`mf`), Drip Drop, an ice cream van. The next photo runs down the screen in thick, shiny drips.
24. **Rolling Swell** (`rw`), Cold Water Club, a surf school. An endless strip of photos that rolls like a wave when it is thrown.
25. **Walk After Rain** (`wr`), Last Train Tokyo. Neon photos stand along a dark street and shine on the wet ground.
26. **Never Spill** (`bw`), The Long Pour, a bar. A giant wheel of cocktails where every glass swings and stands level again.
27. **Window Seat** (`ws`), Coastline Air. Coasts seen through plane windows, with a shifting view and shades to pull.
28. **Tilt and They Dance** (`ln`), Studio Barefoot. Eight dancers in one ribbed card that changes as it tilts.

---

# CTA sections: rules on top of the general spec

Folder: `components/cta-sections/<NN>-<slug>/`. The general spec applies, except where this section says otherwise.

- **One ask.** A CTA section exists for one action. The `h2`, one short sentence and the main button, marked `data-primary`, are all visible at 1280x800 and 1440x900 without scrolling. There is at most one quiet second action.
- **The button says what happens.** "Hold 2 seats, $18", never "Get started" or "Submit". When the visitor changes something, the button text follows.
- **The section does something.** Each one has a working piece that brings the visitor closer to yes: a time to pick, a code to scan, a seat to choose. It is not a headline over two buttons.
- **No pressure tricks.** No fake countdowns, no "only 2 left", no crossed-out prices, no guilt in the "no" option. Where an answer is honestly "you do not need us", say so.
- **Every section has its own field of colour, typeface and composition.** Fill the width. No centred headline in a rounded gradient box.
- **Height** is `min(100svh, 860px)`. A section that needs to scroll, such as Zoom Through, says so in its notes.
- `<main>` holds one `<section class="<prefix>" aria-labelledby="<prefix>-title">` with an `h2`. No top row and no navigation; a CTA sits near the end of a page.
- Pressing the main button always answers in the page, in a `role="status"` line, and says that it is a demo.
- Phone numbers are fictional 555 numbers. Links and domains use `.example`.
- Photos follow the rules for cards. Words over a photo get a shade behind them, and the contrast is measured on the picture at phone, tablet and desktop sizes.
- Text that changes (a name, a count) is measured and scaled in code, never sized by its number of letters.
- Every button is 44px or more on phones. The one exception is a set of 40 or more buttons, such as a seat map, where each needs at least 24px.

```
node tools/check.mjs components/cta-sections/<NN>-<slug> --cta
```

# CTA sections: the 20 concepts

All 20 are built.

1. **Big Button** (`bu`), Loudroom, rehearsal rooms. The section is one giant button that sinks when pressed and stays down once the room is booked.
2. **Time Dial** (`ti`), Fernway, a garden designer. Drag the day under a needle and the headline becomes the time you want to be called.
3. **Slide to Start** (`go`), Pip, scooters. A slide-to-unlock control as wide as the page.
4. **QR Handoff** (`qr`), Pocket Choir, a singing app. A real QR code that redraws for your voice, and a button instead on phones.
5. **Free Samples** (`fs`), Second Coat, paint. A wall of colour chips; pick three and have them posted.
6. **Ten for Two** (`rf`), Larder, groceries. Type a friend's name and the offer and the invitation write themselves.
7. **Countdown** (`cw`), Low Sun, a festival. One giant number to the real date, in the unit you choose, and a real calendar file.
8. **RSVP Card** (`rv`), Room Nine, a gallery. Yes, no or maybe, each with its own honest next step.
9. **Photo Booking** (`ph`), Casa Sal, a seaside hotel. A full photo with a booking line that adds up the nights.
10. **Three Questions** (`tq`), Tallyho, accountants. Three yes or no answers decide whether you need them at all.
11. **No Excuses** (`nx`), Slow Miles, a running club. Strike out each excuse and read the reply.
12. **Which Are You** (`wa`), Cobble, a team wiki. Three giant rows, each opening to its own price and button.
13. **Call Now** (`cn`), Burst, plumbers. A phone number as wide as the page, and what to do until they arrive.
14. **Sign Here** (`sy`), Keep the Lido, a petition. Draw your signature on the line, or type it.
15. **Install Line** (`in`), Tarn, a developer tool. One huge command for your system, copied with a press.
16. **Zoom Through** (`zt`), Northbound, night trains. Scroll through the letters of a giant word into the photo behind it.
17. **Torch** (`tl`), Deepwell Caves. The pointer is a torch in a dark cave, and a switch turns on the lights.
18. **Scratch Card** (`sk`), Dough Club, pizza. Scratch off an offer that is the same for everyone, and says so.
19. **Seat Map** (`sm`), The Orpheum Small, a cinema. Choose seats and the button adds up the price.
20. **Bottom Bar** (`bo`), Spoke, bike insurance. A bar at the foot of the page that opens into a short form.

---

# Feature sections: rules on top of the general spec

Folder: `components/feature-sections/<NN>-<slug>/`. The general spec applies, except where this section says otherwise.

- **Show the feature working.** The visitor uses a small, true version of it, or sees it in a photo. No grid of icons with a title and two lines of text.
- **One idea per section.** Three to six features, or one feature shown properly. Everything on screen belongs to the same product and the same example.
- **What is shown is worked out, never faked.** A count, a time or a price comes from the data in the script, so it is right in every state.
- **Every section has its own field of colour, typeface and composition.** Fill the width. No nested cards and no centred heading over three boxes.
- **Height** is `min(100svh, 900px)` or taller. The `h2` is visible without scrolling at 1280x800. A section that needs a long scroll, such as Sticky Walkthrough, says so in its notes.
- `<main>` holds one `<section class="<prefix>" aria-labelledby="<prefix>-title">` with an `h2`; the features under it are `h3`. A main button is not required.
- Example content is marked as a sample somewhere on the section.
- Anything that can be dragged can also be done with buttons or arrow keys. Keyboard shortcuts work only while the focus is inside the section.
- No sound before the visitor asks for it, and it stops when the tab is hidden.
- Photos follow the rules for cards. Words over a photo get a shade behind them, and the contrast is measured on the picture at phone, tablet and desktop sizes.

```
node tools/check.mjs components/feature-sections/<NN>-<slug> --feature
```

# Feature sections: the 20 concepts

All 20 are built.

1. **Photo Accordion** (`pa`), Common Kiln, a pottery studio. Four features open one at a time, and the photo beside them changes to match.
2. **Feature Wall** (`fw`), Nib, a notes app. Every feature of a notes app in one giant run of words. Press any for its explanation.
3. **Working Tabs** (`wt`), Runsheet, wedding planning. Four features of a wedding planning app, and each tab holds a small tool that really works.
4. **Photo Hotspots** (`hs`), Oblong, a backpack. One photo of a backpack with four points on it. Press one and the camera moves in.
5. **Spec Sheet** (`sz`), Ledge, a tent. A tent on a canyon rim above five huge numbers that switch between metric and US units.
6. **Sticky Walkthrough** (`sw`), Wayside, camper vans. Scroll through a day in a camper van while each new photo slides over the last one.
7. **One Day Bento** (`ob`), Slowday, a calendar app. A calendar app in five tiles. Four of them change the same day, shown in the tall one.
8. **Feature Switches** (`fs`), Sieve, an email app. Four switches, one messy inbox. Turn each feature on and see how much mail is left.
9. **Live Captions** (`lc`), Subline, live captions. A full-screen workshop photo with captions you can play, translate, enlarge and move.
10. **Photo Controls** (`pc`), Silverside, a photo editor. Three features of a photo editor, each a slider that works on the same dull lake photo.
11. **Magnifier** (`mg`), Ninefold, knitwear. Pass a magnifier over three jumpers and read how the one under the glass was knitted.
12. **Day Slider** (`dy`), Thaw, a smart thermostat. Drag through a winter day and see what a smart thermostat does, and why, at every minute.
13. **Window Keys** (`wk`), Tack, a window manager. Four giant keys. Press one, or the same key on your keyboard, and three windows rearrange.
14. **Follow the Order** (`fo`), Proof, ordering for bakeries. Move one bread order from paid to collected and see what the baker and the customer each get.
15. **View As** (`va`), Cabinet, document sharing. Choose who is reading and the same quote blacks out the lines that person may not see.
16. **Layer Stack** (`ls`), Slab, a mattress. A mattress in four flat colours. Pull it apart with a slider and see what each layer does.
17. **Working Recipe** (`wr`), Ladle, a cooking app. A recipe page that scales itself, changes units and times the pan. That is the feature list.
18. **Sound Mixer** (`sm`), Nightdesk, a sound machine. Four columns as tall as the screen, each a sound. Drag them up and down and listen.
19. **Photo Paragraph** (`pp`), Fell House, a country inn. One large paragraph describes a country inn, with small photos among the words that open full size.
20. **Offline Switch** (`of`), Treebook, a tree survey app. Turn the signal off, keep adding trees, turn it on and watch every record send itself.
