# Radial Launcher navbar

Build a playful navbar for Kite, a children's science museum. The top of the page keeps only a slim sunshine-yellow bar with the kite wordmark, a tagline and a Tickets button. The navigation lives in a big round launcher fixed to the bottom-right corner, within thumb reach. Pressing it fans five coloured link bubbles (Visit, Exhibits, Workshops, Schools, Shop) along a quarter arc. Each one swings out on a springy curve, one after another, like balloons let go. Joyful and bouncy, but every link stays one keypress away.

## Composition

- `<header class="rl">`: a yellow bar with a 3px navy bottom border, capped at 1200px. Mobile: wordmark left, Tickets right. From 960px a `1fr auto 1fr` grid centres the tagline.
- `<nav aria-label="Main">` holds the launcher and the list. Scripted, it is fixed bottom right (16, 24 or 32px inset by width, respecting safe areas) and sized to the launcher: 76px, then 88px.
- Bubbles are centred on the launcher and placed by transform at 0, 22.5, 45, 67.5 and 90 degrees (pointing left round to straight up) on radius `--rl-r`:
  - Phones: radius 204px, bubbles 80px.
  - 768px and up, taller than 540px: 264px and 96px.
  - 1280px and up, taller than 700px: 284px and 104px.
  - 540px tall or less: 168px and 66px.
- Each bubble stacks a stroke icon (pin, atom, flask, pencil, bag) over its label.

## Art direction

- Tokens: `--rl-sun: oklch(88% 0.165 92)`, `--rl-teal: oklch(74% 0.12 190)`, `--rl-tomato: oklch(69% 0.19 33)`, `--rl-navy: oklch(26% 0.075 262)`, `--rl-paper: oklch(98% 0.014 95)`, and `--rl-scrim` (navy at 30%).
- Bubbles cycle teal, yellow, tomato, each with a 3px navy border and a hard 4px navy drop, no blur. The current page gets a double inset ring (paper, then navy).
- Launcher: a navy disc with a tomato drop, a chunky yellow plus and the word "Menu". Open, it turns tomato and the plus turns 135 degrees into an X.
- Baloo 2: wordmark 800 at 28px; Tickets and labels 700; tagline 600.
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
- Navy on yellow, teal and tomato clears 4.5:1. Bubbles are at least 66px across.
- Reduced motion: no sweep, spring, fade or scale; bubbles appear in place.
- No JavaScript: no launcher; the five links sit in the top bar as coloured pills. Hidden and fixed styles are scoped under `.rl[data-js]`.

## Content

"Kite", "Hands-on science for curious kids", "Tickets", "Menu", "Close", the five labels, "Skip to content". All placeholders, icons included.

## Dependencies

Google Fonts: Baloo 2 (`family=Baloo+2:wght@500;600;700;800`). No libraries.

## Integrating into an existing codebase

- React or Next.js: `<RadialLauncher items={[{ label, href, icon }]} />`. Render the pills on the server and set `data-js` in an effect so the fallback holds. Set `--rl-i` and `--rl-a` per item through `style`; for other counts use `i * 90 / (n - 1)` and keep the chord `2r * sin(step / 2)` larger than the bubble.
- Vue: `v-for` with `:style` for the per-item variables; listeners in `onMounted`.
- Plain HTML: paste the header, the CSS and the script.
- Map the four colours onto your tokens, and keep the launcher clear of other corner widgets (chat, cookie banners).
- Keep selectors under `.rl`; swap the spring token for a calmer curve if needed.

## Acceptance checks

- [ ] At 390px the five bubbles fan out without leaving the screen.
- [ ] Bubbles sweep along the arc, overshoot slightly and settle, one after another.
- [ ] Tab from the launcher reaches every bubble; Esc closes and focuses the launcher.
- [ ] Tapping the scrim or the page closes the fan.
- [ ] At 1440px the fan is larger and the tagline is centred.
- [ ] With reduced motion, bubbles appear in place instantly.
- [ ] With JavaScript off, all five links show in the top bar.
- [ ] No colour or font family appears outside the token block.
