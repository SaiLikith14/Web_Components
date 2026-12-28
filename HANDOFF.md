# Handoff: Sections library ("ready for your AI agent")

Read this file first in a new chat. It covers everything the previous chat knew. Then read `COMPONENT_SPEC.md` before building anything.

## What this is

A free library of website sections for my portfolio. Every component has a live preview, Copy code, Copy prompt (a prompt an AI agent can follow to rebuild it), a fullscreen view and a device switcher (desktop, tablet, mobile). V1 has no login, no payment and no customisation editor.

The goal is 12 categories with 20 components each for now. Later the goal is 50 each.

## Status (28 December 2026)

| Category | Status |
|---|---|
| Footers | 20 done, browser-checked |
| Navbars | 20 done, each on a real sample page with photos |
| Pricing sections | 20 done, browser-checked |
| Testimonials | 20 done, shorter quotes, photos instead of drawings in 05, 13, 14, 15 and 16 |
| Hero sections | All 58 done. 21 to 58 are advanced heroes, each with its own technique, listed in `COMPONENT_SPEC.md`. 39 to 58 each have their own kind of ground (sky, water, fabric, light, 3D scenes). 01, 04, 07, 14 and 20 were rebuilt to the same level. 03, 08, 11, 12 and 17 were redone as calm, photo-led designs |
| Cards and carousels | 28 done, all with real photos. 21 to 28 are advanced carousels (page curl, turning slats, drips, waves) |
| CTA sections | 20 of 20 done, each with a working piece and its own look |
| Feature sections | 20 of 20 done, each a small working version of the feature |
| About, FAQ, Portfolio, Contact, Login/Signup | Not started |

With the 25 illustrated heroes from `chatgpt-heroes/` that makes 231. `node build.mjs` reports "231 components in 9 categories". It reads the illustrated ones straight from that folder, which stays as it is; copied code points to their art on the live site, and they have no theme menu.

## Folder layout

The project folder is `Componets_from _Claude` (with a space, and spelled "Componets"). It is a git repo, pushed to https://github.com/SaiLikith14/Web_Components. The repo is public: keep local paths, names and keys out of the files.

- `components/<category>/<NN>-<slug>/`. Each one holds exactly three files:
  - `index.html`: one self-contained page with an inline `<style>` and one IIFE `<script>`. Google Fonts and Unsplash photos are the only external resources.
  - `prompt.md`: about 750 to 800 words in the 9-section structure given in the spec.
  - `meta.json`: number, slug, title, brand, style, difficulty, summary, interaction, dependencies, genre.
- `COMPONENT_SPEC.md`: the binding spec. It has the general rules, the rules for each category, and the 20 concepts for each finished category. **Add the next category's rules and 20 concepts here before building.**
- `build.mjs` scans `components/` and writes `library.js` (names) and `library/<category>.js` (code and prompts). Its `CATEGORY_TITLES` sets the category order. It exits with code 1 if a folder is missing a file or a preview picture.
- `featured.json`: the 12 sections at the top of the front page, in order. The first one plays on the big screen, and "Show another" goes through the rest.
- `uses.json`: which businesses each section suits (`for` is the text on the page, `trades` are the ids behind "What is your website for?"), and which ones are experiments. Every section needs a line.
- `source/`: where features 01 to 20, CTAs 01 to 20, heroes 05 to 38 and cards 06 to 28 are written. Edit `source/src/<f|h|c|t><number>.txt`, never the generated component, then run `node source/mk.cjs source/src/h08.txt` and `node tools/values.mjs hero-sections/08-price-estimator`. The navbar pages are in `source/navpages.cjs`. Everything else is edited directly.
- `index.html`, `viewer.css` and `viewer.js` make up the viewer. Addresses: `#` is the front page (one live section on a big screen, then a row that scrolls sideways for each category, newest first; the order of the rows is `CATEGORY_TITLES` in `build.mjs`), `#testimonials` is one category, `#for/food` is everything for one kind of business, `#experiments` the show pieces, and `#testimonials/16-postcard-rack` is one section. A section opens as a player: the live section from edge to edge, the controls under it, then its name, the copy buttons, a row of more like it, and the prompt and code. Resting the mouse on a picture plays it. Keys: `[` and `]` step through the category, `F` toggles fullscreen, `/` goes to the search. `node local/viewer-shots.mjs` takes pictures of all this.
- `themes.js`: five shared themes (Ink, Forest, Clay, Harbour, Berry). The Theme menu puts one on every preview, and on the code and prompt that get copied. A theme keeps how bright each colour is, so contrast does not change.
- After adding sections, run `node tools/readme.mjs --cover` after the build. It fills in the counts, category pictures and section list in the README and retakes `docs/cover.jpg` (layout in `docs/cover.html`). A new category needs a line in its `FACES` list. `docs/demo.webp` was recorded once, by hand. The live library is https://sailikith14.github.io/Web_Components/ and follows the main branch.
- `tools/thumbs.mjs <category>` takes the preview pictures, `tools/values.mjs <category>` writes the Exact values section into prompts, and `tools/themes-check.mjs [--layout]` checks the themes.
- `serve.mjs` is a zero-dependency static server on http://127.0.0.1:5173.
- `npm run dev` builds the library, then serves it.
- `tools/shot.mjs` takes screenshots and runs test steps. `tools/check.mjs <folder...> [--hero | --cta | --feature]` checks components at 7 widths. With one of those flags it also reports buttons that something else covers. Pass 3 or 4 folders at a time. `tools/words.mjs` types new headlines into sections and measures them. Every tool waits for its turn in `tools/browser.mjs`, which lets two browsers run at once. All use the installed browser. For heroes that draw with WebGL, set `GPU=1` first so the graphics card does the work.
- `parked/illustrated-heroes/` holds an earlier hero attempt that copied the look of my ChatGPT heroes. Do not continue it.

## Design rules (the Hallmark skill)

Components are built with the Hallmark skill at `.claude/skills/hallmark` in the user folder. Lint every file:

```
node <hallmark-skill>\scripts\sloplint.mjs <path>\index.html --scope component --genre <editorial|modern-minimal|playful|atmospheric>
```

Fix the file until the linter reports 0 FAIL. Fix or waive every REFLEX, and fix or dismiss every WARN, using the stamp formats in the spec. The `--render` mode does not work here because puppeteer is missing.

Floor rules that come up the most:
- Every colour and every font goes through a token at `:root`, with a component prefix.
- Never use `transition: all`. Animate only `transform` and `opacity`.
- Use `overflow-x: clip`. Every control needs `:focus-visible`, and every animation needs a `prefers-reduced-motion` fallback.
- No invented metrics, testimonials, logos or customer counts.
- No eyebrows or tracked capitals. No purple-blue gradients. No card inside a card.
- Spacing follows a 4px scale.
- The first CSS lines are the stamp comment (`/* Hallmark · ... */`) and then the critique line.
- Content that stays hidden until JS runs must be gated on a `[data-js]` attribute that the script sets.
- Never use a real company or person, or a name close to one. Brands are fictional.
- Testimonials and quotes are always visibly labelled as samples for a fictional brand. Avatars are initials only.
- Prices are labelled as sample prices. Every derived number is computed in code, never typed in by hand.

## Bugs found in review (include these in every build brief)

1. **Element resets that beat class rules.** `.x a {}`, `.x fieldset {padding:0}` and `.x p, .x h2 {margin:0}` override single-class rules. Write every reset as `.x :where(a)` or `.x :where(h2, p, ul, fieldset)`.
2. **`hidden` that loses to a display rule.** An element with `display: grid/flex` ignores `hidden`. Add `[hidden] { display: none }` for it.
3. **A later rule that undoes a hide.** A `display: none` placed earlier gets overridden by a combined `display: inline-flex` rule placed later. Check the rule order.
4. **Uneven wrapping.** Parallel short texts that wrap to different line counts break the alignment. Keep them similar in length.
5. **Headings that break mid-word.** Large headings in narrow columns break in the middle of a word. Cap the size with `font-size: min(clamp(...), 16cqi)` and put `container-type: inline-size` on the column.
6. **Controls that wrap apart.** Previous and Next can end up separated when a row wraps. Give the number buttons their own row.

## How each category was built

1. Write the category rules and 20 concepts into `COMPONENT_SPEC.md`. Each concept needs a fictional brand, a style, a genre, the interaction, the type and the palette, and all 20 must be clearly distinct.
2. Start **4 subagents in parallel, 5 components each**. Each brief says to read the spec, lists the 6 bugs above, and asks for lint, `node --check` on the extracted script and a parse check of meta.json. Agents must not use the browser or touch other folders, and must report their risky spots.
3. Review in the built-in browser at 1280×800:
   - Screenshot each component and use its main interaction.
   - Spot-check any maths.
   - Look at a few components at 375px.
   - Run a sweep of every component at 1280 and 375 that loads each one in a hidden iframe and checks for script errors, sideways overflow and the `data-js` attribute.
   - Note: the browser pane has reduced motion turned on, so animations show their static fallbacks there. That is not a bug.
4. Fix what turns up, re-lint, run `node build.mjs`, and check the result in the viewer.

To edit files with a script, use node. PowerShell's `Get-Content` breaks UTF-8 characters such as `·`.

## Product ideas for later

- **Launch** is possible now: heroes, CTAs and features, the most in demand, are all done. Deploy free on Vercel, Netlify or Cloudflare Pages, alongside a public GitHub repo with an MIT licence.
- **Page builder.** Pick a navbar, hero, pricing section and footer, apply one shared theme, and get one combined page plus one combined prompt. This is the V2 idea.

## Heroes and photos

- The heroes must look nothing like my 25 illustrated ones in `chatgpt-heroes/` (read only, a copy of the original folder). They are clean, usable and led by type and working interface.
- Cards use real Unsplash photos, linked from `images.unsplash.com`, with a credit line for every photographer. Never use drawn pictures or Unsplash+ photos. The linter's WARN 76 about stock photos is dismissed: the Unsplash terms that were read do not ban this use, but they do ban compiling photos into a competing photo service. Check with Unsplash before a paid or commercial launch.

## Next step

1. FAQ sections. The 20 ideas are ready in the notes for the next chat.
2. The category after that: About, Portfolio, Contact, or Login and signup.
3. Before a paid or commercial launch, ask Unsplash whether this use of the photos is fine.
4. Scan the QR code in CTA 04 with a real phone. Its code was checked with a decoder written for the test, not with a camera.

For more advanced heroes: no two share a palette or a kind of ground. Shared script parts live in `source/kits` and are written into a page by a line such as `{{kit:motor}}` (a loop that sleeps and lowers the pixel count on slow devices), `{{kit:headline}}` (any plain headline is split into lines and sized to fit), `{{kit:sheet}}` (one shader over the whole canvas) and `{{kit:studio}}` (reflections for metal and gloss in three.js). `touch: 1` in the meta block adds press feedback and the selection colour. For three.js, set `three: '0.184.0'` in the source and call `import('{{three}}')` in its script. Newer versions load a much larger core file from jsDelivr, so check the size before changing it. The usual rules stay: a finished page without WebGL, reduced motion, phones, a loop that sleeps, and fewer pixels when a device is slow (see 39).

`tools/check.mjs` has now run on every category. Expected reports: 18 footers have no `[data-js]` flag (all links still show with scripting off), the moving text in footer 12 counts as clipped, navbar 02 shrinks its search button to an icon on phones, feature 02 has a bar that stays at the bottom of phones and covers words until you scroll, and the photos inside the sentence in feature 19 are lower than 44px (their press area is taller than they look). Hero 29 lists photos that are narrow or behind others while its ring turns; the arrow buttons do the same job. Hero 20 can report a book as clipped or covered: that is the side of a solid book, or a book that is still falling.
