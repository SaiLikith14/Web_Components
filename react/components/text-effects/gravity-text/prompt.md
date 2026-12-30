# Gravity Text

Build this in React and TypeScript with strict types, as one `.tsx` file, with no dependency except React. Export it as `GravityText`. It must work with no props at all.

## What it is

One large word on a canvas. The letters fall down and bounce off each other. Tap to drop them again, move to knock them apart.

## Look

The sample word is "FALL" in #faf0db on #bd3d1d, in the heaviest weight, as wide as the frame. The canvas is 1200 by 600 units and scales with its parent.

## How

Keep the pointer in canvas units (`mx`, `my`, `inside`) and move a point `px`, `py` slowly by itself while nobody touches it. `t` is the time in seconds, `X` and `Y` the middle, `W` and `H` the size. The drawing step:

```ts
function render(dt: number) {
  const strength = options.current.intensity;

  ctx.save();
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  setFont(ctx, size);

  if (!reduced) {
    for (let step = 0; step < 5; step++) {
      const h = dt / 5;
      for (const l of letters) {
        const dx = l.x - mx,
          dy = l.y - my,
          d = hypot(dx, dy) || 1;
        if (inside && d < 175) {
          l.vx += (dx / d) * h * 4400 * strength;
          l.vy -= h * 3900 * strength;
        }
        l.vy += h * 1080 * strength;
        l.x += l.vx * h;
        l.y += l.vy * h;
      }
      for (let i = 0; i < letters.length; i++)
        for (const b of letters.slice(i + 1)) {
          const a = letters[i],
            dx = b.x - a.x,
            dy = b.y - a.y,
            d = hypot(dx, dy) || 1;
          const gap = min(radius * 2, (a.w + b.w) * 0.48);
          if (d >= gap) continue;
          const nx = dx / d,
            ny = dy / d,
            k = (gap - d) * 0.5;
          a.x -= nx * k;
          a.y -= ny * k;
          b.x += nx * k;
          b.y += ny * k;
          const impulse =
            min(0, (b.vx - a.vx) * nx + (b.vy - a.vy) * ny) * 0.85;
          a.vx += nx * impulse;
          a.vy += ny * impulse;
          b.vx -= nx * impulse;
          b.vy -= ny * impulse;
        }
      for (const l of letters) {
        const edge = max(radius, l.w * 0.48);
        if (l.x < edge || l.x > W - edge) {
          l.vx *= -0.76;
          l.x = clamp(l.x, edge, W - edge);
        }
        if (l.y > H - radius - (poster ? 88 : 24)) {
          l.y = H - radius - (poster ? 88 : 24);
          l.vy *= -0.66;
          l.vx *= 0.95;
        }
        if (l.y < radius) {
          l.y = radius;
          l.vy = abs(l.vy) * 0.55;
        }
        l.angle = clamp(l.vx * 0.001, -0.4, 0.4);
      }
    }
  }
  letters.forEach((l) => {
    ctx.save();
    ctx.translate(l.x, reduced ? Y : l.y);
    ctx.rotate(l.angle);
    ctx.fillText(l.ch, 0, 0);
    ctx.restore();
  });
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
