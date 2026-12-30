# Particle Text

Build this in React and TypeScript with strict types, as one `.tsx` file, with no dependency except React. Export it as `ParticleText`. It must work with no props at all.

## What it is

One large word on a canvas. The letters are made of thousands of dots that fly apart around the pointer and find their way back.

## Look

The sample word is "FISSION" in #d4ff52 on #101210, in the heaviest weight, as wide as the frame. The canvas is 1200 by 600 units and scales with its parent.

## How

Keep the pointer in canvas units (`mx`, `my`, `inside`) and move a point `px`, `py` slowly by itself while nobody touches it. `t` is the time in seconds, `X` and `Y` the middle, `W` and `H` the size. The drawing step:

```ts
function render(dt: number) {
  const strength = options.current.intensity;
  const px = inside ? mx : X + sin(t * 1.24) * 304,
    py = inside ? my : Y + cos(t * 1.73) * 80;
  ctx.save();
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  setFont(ctx, size);

  ctx.beginPath();
  for (const p of dots) {
    const dx = p.ox - px,
      dy = p.oy - py,
      d = hypot(dx, dy);
    const push =
      pow(clamp(1 - d / 190), 2) * strength * (0.4 + p.seed) * 180;
    const a = Math.atan2(dy, dx) + 0.65 * sin(p.seed * 16 + t);
    const k = reduced ? 1 : 1 - Math.exp(-dt * 12);
    p.x += (p.ox + push * cos(a) - p.x) * k;
    p.y += (p.oy + push * sin(a) - p.y) * k;
    const r = 1.5 + p.seed * 1.15;
    ctx.moveTo(p.x + r, p.y);
    ctx.arc(p.x, p.y, r, 0, PI * 2);
  }
  ctx.fill();
  ctx.restore();
}
```

## Props

- `text` (string): The word. Short words work best.
- `color` (string): Colour of the letters.
- `background` (string): Colour behind them.
- `speed` (number): Speed of the motion. 1 is normal.
- `intensity` (number): Strength of the effect. 1 is normal.
- `paused` (boolean): Stops the motion.
- `font` (string): A CSS font family that is already loaded on the page.
- `poster` (boolean): Fills the whole frame like the sample poster, with sample lettering around the word.

## Care

- One `requestAnimationFrame` loop, asleep when it is out of view, paused or in a hidden tab. No React state per frame.
- Give the canvas `role="img"` and the word as its label. Let the page scroll normally under a finger.
- With `prefers-reduced-motion` draw it still, and answer only to the pointer.
- Remove every listener and observer on unmount.

## Done when

- It reads as the word at rest, from 320 to 1920 pixels wide.
- The one file works alone in an empty strict project.
