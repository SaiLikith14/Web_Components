var e=`'use client';

import { useEffect, useRef } from 'react';

export interface GravityTextProps {
  /** The word. Short words work best. */
  text?: string;
  /** Colour of the letters. */
  color?: string;
  /** Colour behind them. */
  background?: string;
  /** Speed of the motion. 1 is normal. */
  speed?: number;
  /** Strength of the effect. 1 is normal. */
  intensity?: number;
  /** Stops the motion. */
  paused?: boolean;
  /** A CSS font family that is already loaded on the page. */
  font?: string;
  /** Fills the whole frame like the sample poster, with sample lettering around the word. */
  poster?: boolean;
}

export function GravityText({
  poster = false,
  text = "FALL",
  color = "#faf0db",
  background = "#bd3d1d",
  speed = 1,
  intensity = 1,
  paused = false,
  font = "Arial, sans-serif",
}: GravityTextProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const options = useRef({ paused, speed, intensity });
  useEffect(() => {
    options.current = { paused, speed, intensity };
  }, [paused, speed, intensity]);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const W = 1200,
      H = 600,
      X = W / 2,
      Y = H / 2;
    const chars = Array.from(text || " ");
    const { sin, abs, max, min, hypot } = Math;
    const clamp = (v: number, a = 0, b = 1) => min(b, max(a, v));
    function setFont(g: CanvasRenderingContext2D, size: number, weight = 900) {
      g.font = weight + " " + size + "px " + font;
      g.textAlign = "center";
      g.textBaseline = "middle";
    }
    function sizeFor(label: string) {
      setFont(ctx, 200);
      return min(296, (200 * 1060) / max(1, ctx.measureText(label).width));
    }
    const size = sizeFor(text);

    setFont(ctx, size);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    let cursor = X - widths.reduce((a, b) => a + b, 0) / 2;
    const letters = chars.map((ch, i) => {
      const w = widths[i]!,
        x = cursor + w / 2;
      cursor += w;
      return { ch, w, x, y: Y, home: x, vx: 0, vy: 0, angle: 0 };
    });
    let t = 0,
      mx = X,
      my = Y,
      inside = false,
      dirty = true,
      visible = true,
      raf = 0,
      last = 0;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motion.matches;
    const radius = min(100, size * 0.34);
    function drop() {
      letters.forEach((l, i) => {
        l.x = l.home;
        l.y = radius + (poster ? 88 : 24) + 45 * sin(i);
        l.vy = 0;
        l.vx = sin(8 * i) * 80;
        l.angle = 0;
      });
    }
    drop();
    function pointer(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();

      mx = clamp(
        ((e.clientX - r.left - r.width / 2) * W) / r.width / (poster ? 1 : 1) +
          X,
        0,
        W,
      );
      my = clamp(
        ((e.clientY - r.top - r.height / 2) * H) / r.height / (poster ? 1 : 1) +
          Y,
        0,
        H,
      );
      inside = true;
      if (e.type === "pointerdown") {
        drop();
      }
      invalidate();
    }
    function leave() {
      inside = false;

      invalidate();
    }
    function render(dt: number) {
      const strength = options.current.intensity;

      ctx.save();
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      setFont(ctx, size);
      if (poster) {
        ctx.save();
        ctx.font = "bold 27px Arial";
        ctx.textAlign = "left";
        ctx.fillText("Drop Works", 52, 54);
        ctx.font = "21px Arial";
        ctx.textAlign = "right";
        ctx.fillText("Playground", 1148, 54);
        ctx.textAlign = "left";
        ctx.fillText("Physics lab", 52, 551);
        ctx.textAlign = "right";
        ctx.fillText("Tap to restart", 1148, 551);

        ctx.globalAlpha = 0.3;
        for (let j = 0; j < 22; j++) ctx.fillRect(0, 90 + j * 20, 1200, 1);

        ctx.restore();
        ctx.translate(X, Y);
        ctx.scale(1, 1);
        ctx.translate(-X, -Y);
      }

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
              const a = letters[i]!,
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
    function frame(now: number) {
      raf = 0;
      if (!visible || document.hidden) return;
      const play = !options.current.paused && !reduced;
      const dt = play
        ? min(0.04, (now - (last || now)) / 1000) * options.current.speed
        : 0;
      const first = last === 0;
      last = now;
      t += dt;
      if (((play || dirty) && !options.current.paused) || first) {
        render(dt);
        dirty = false;
      }
      if (play) raf = requestAnimationFrame(frame);
    }
    function invalidate() {
      dirty = true;
      if (!raf && visible && !document.hidden)
        raf = requestAnimationFrame(frame);
    }
    function preference() {
      reduced = motion.matches;
      invalidate();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      invalidate();
    });
    observer.observe(canvas);
    canvas.addEventListener("pointerdown", pointer);
    canvas.addEventListener("pointermove", pointer);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
    motion.addEventListener("change", preference);
    document.addEventListener("visibilitychange", invalidate);
    canvas.addEventListener("update", invalidate);
    invalidate();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", pointer);
      canvas.removeEventListener("pointermove", pointer);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
      motion.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", invalidate);
      canvas.removeEventListener("update", invalidate);
    };
  }, [poster, text, font, color, background]);
  useEffect(() => {
    ref.current?.dispatchEvent(new Event("update"));
  }, [paused, speed, intensity]);
  return (
    <canvas
      ref={ref}
      width={1200}
      height={600}
      role="img"
      aria-label={text}
      style={{
        display: "block",
        width: "100%",
        height: "auto",
        touchAction: "pan-y",
        background,
      }}
    />
  );
}
`;export{e as default};