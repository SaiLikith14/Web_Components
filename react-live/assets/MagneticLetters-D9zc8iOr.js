var e=`'use client';

import { useEffect, useRef } from 'react';

export interface MagneticLettersProps {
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

export function MagneticLetters({
  poster = false,
  text = "POLAR",
  color = "#262319",
  background = "#ffad7c",
  speed = 1,
  intensity = 1,
  paused = false,
  font = "Arial, sans-serif",
}: MagneticLettersProps) {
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
    const { sin, cos, max, min, hypot } = Math;
    const clamp = (v: number, a = 0, b = 1) => min(b, max(a, v));
    function setFont(g: CanvasRenderingContext2D, size: number, weight = 900) {
      g.font = weight + " " + size + "px " + font;
      g.textAlign = "center";
      g.textBaseline = "middle";
    }
    function sizeFor(label: string) {
      setFont(ctx, 200);
      return min(360, (200 * 1060) / max(1, ctx.measureText(label).width));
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

    function pointer(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();

      mx = clamp(
        ((e.clientX - r.left - r.width / 2) * W) /
          r.width /
          (poster ? 1.03 : 1) +
          X,
        0,
        W,
      );
      my = clamp(
        ((e.clientY - r.top - r.height / 2) * H) /
          r.height /
          (poster ? 1.35 : 1) +
          Y,
        0,
        H,
      );
      inside = true;

      invalidate();
    }
    function leave() {
      inside = false;

      invalidate();
    }
    function render() {
      const strength = options.current.intensity;
      const px = inside ? mx : X + sin(t * 1.24) * 304,
        py = inside ? my : Y + cos(t * 1.73) * 80;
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
        ctx.fillText("North Studio", 52, 54);
        ctx.font = "21px Arial";
        ctx.textAlign = "right";
        ctx.fillText("Design & identity", 1148, 54);
        ctx.textAlign = "left";
        ctx.fillText("Oslo", 52, 551);
        ctx.textAlign = "right";
        ctx.fillText("Independent practice", 1148, 551);

        ctx.globalAlpha = 0.27;
        for (let j = 0; j < 14; j++) {
          ctx.beginPath();
          ctx.ellipse(px, py, 50 + j * 30, 45 + j * 18, 0.3, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.restore();
        ctx.translate(X, Y);
        ctx.scale(1.03, 1.35);
        ctx.translate(-X, -Y);
      }

      for (const l of letters) {
        const dx = px - l.x,
          dy = py - l.y;
        const pull = clamp(1 - hypot(dx, dy) / 340) * strength;
        ctx.save();
        ctx.translate(l.x + dx * 0.64 * pull, l.y + dy * 0.94 * pull);
        ctx.rotate(dx * 0.001 * pull);
        ctx.fillText(l.ch, 0, 0);
        ctx.restore();
      }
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
        render();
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