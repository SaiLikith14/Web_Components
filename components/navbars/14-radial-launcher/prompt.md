# Radial Launcher navbar

Build a playful navbar for Kite, a children's science museum. On laptops a slim sunshine-yellow bar shows everything: the kite wordmark, five links (Visit, Exhibits, Workshops, Schools, Shop) each with a coloured icon disc, and a Tickets button. On phones the links move into a big round launcher fixed to the bottom-right corner, within thumb reach. Pressing it fans the links out as coloured bubbles along a quarter arc, each swinging out on a springy curve, one after another, like balloons let go. Joyful and bouncy, but never a hidden page on a big screen.

## Composition

- `<header class="rl">`: a yellow bar with a 3px navy bottom border, capped at 1200px: wordmark left, Tickets right.
- From 900px the links stand in the bar between them. From 1100px each has a 36px icon disc. If the names are too long for one line the script sets `data-tight` and the discs give way first.
- Under 900px `<nav aria-label="Main">` holds the launcher and the list, fixed bottom right (respecting safe areas) and sized to the launcher.
- Bubbles are centred on the launcher and placed by transform on a quarter arc, from left round to straight up. The script works out the step, the radius `--rl-r` and the bubble size `--rl-b` from the number of links and the room on the screen, and keeps a 12px gap between neighbours. Any number from three to seven works.
- Each bubble stacks a stroke icon (pin, atom, flask, pencil, bag) over its label.

## Art direction

- Tokens: `--rl-sun: oklch(88% 0.165 92)`, `--rl-teal: oklch(74% 0.12 190)`, `--rl-tomato: oklch(69% 0.19 33)`, `--rl-navy: oklch(26% 0.075 262)`, `--rl-paper: oklch(98% 0.014 95)`, and `--rl-scrim` (navy at 30%).
- Bubbles cycle teal, yellow, tomato, each with a 3px navy border and a hard 4px navy drop, no blur. The current page is solid navy with paper letters, in the bar as a pill and on the arc as a disc with a paper ring.
- Launcher: a navy disc with a tomato drop, a chunky yellow plus and the word "Menu". Open, it turns tomato and the plus turns 135 degrees into an X.
- Baloo 2: wordmark 800 at 28px; Tickets and labels 700.
- Wordmark: an inline SVG kite (tomato sail, teal panel, navy spars, a curly tail with bows) tilted -12 degrees, which lifts and straightens on hover.

## Interaction

- Closed (scripted): bubbles sit at the launcher centre, `rotate(0) translateX(-16px) rotate(0) scale(0.3)`, transparent and hidden.
- Open: `rotate(var(--rl-a)) translateX(calc(var(--rl-r) * -1)) rotate(calc(var(--rl-a) * -1)) scale(1)`. Both states share one function list, so bubbles sweep along the arc rather than sliding straight. 620ms on a spring written as CSS `linear()` (`--rl-ease-spring`, about 12% overshoot), 50ms stagger. Browsers without `linear()` fall back to plain easing.
- Closing reverses the stagger (30ms, last first) over 240ms without the spring.
- A scrim fades in. Tapping it or anywhere outside, Esc (focus returns to the launcher), choosing a bubble or tabbing out of the nav closes the fan.
- Bubbles scale to 1.08 on hover and focus, 0.96 on press. Arrow keys also walk the arc.

## Accessibility and fallbacks

- Skip link to `#main` first. The launcher is a `<button>` with `aria-expanded` and `aria-controls`; the bubbles follow it in the DOM, so Tab reaches them while open. Exhibits has `aria-current="page"`.
- Focus-visible: 3 to 4px navy outlines, offset 4px, following the round shapes.
- Navy on yellow, teal and tomato, and paper on navy, clear 4.5:1. Bubbles stay large enough for a thumb.
- Reduced motion: no sweep, spring, fade or scale; bubbles appear in place.
- No JavaScript: no launcher; the links sit in the top bar, wrapping on phones. Hidden and fixed styles are scoped under `.rl[data-js]`.

## Content

"Kite", "Tickets", "Menu", "Close", the five labels, "Skip to content". All placeholders, icons included. To make it yours, type over the names, add or delete a whole `<li>`, and set `aria-current="page"` on the page you are on. The colours follow the order by themselves.

## Dependencies

Google Fonts: Baloo 2 (`family=Baloo+2:wght@500;600;700;800`). No libraries.

## Integrating into an existing codebase

- React or Next.js: `<RadialLauncher items={[{ label, href, icon }]} />`. Render the links in the bar on the server and set `data-js` in an effect so the fallback holds. Run the arc measuring in a layout effect and on resize; it only needs the number of items.
- Vue: `v-for` with `:style` for the per-item variables; listeners in `onMounted`.
- Plain HTML: paste the header, the CSS and the script.
- Map the four colours onto your tokens, and keep the launcher clear of other corner widgets (chat, cookie banners).
- Keep selectors under `.rl`; swap the spring token for a calmer curve if needed.

## Acceptance checks

- [ ] At 390px the bubbles fan out without leaving the screen or touching, with five links and with six.
- [ ] Bubbles sweep along the arc, overshoot slightly and settle, one after another.
- [ ] Tab from the launcher reaches every bubble; Esc closes and focuses the launcher.
- [ ] Tapping the scrim or the page closes the fan.
- [ ] At 1024px and 1440px every link is in the bar and the current page is a navy pill.
- [ ] With reduced motion, bubbles appear in place instantly.
- [ ] With JavaScript off, all links show in the top bar.
- [ ] No colour or font family appears outside the token block.
