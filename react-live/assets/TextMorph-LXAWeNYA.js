var e=`'use client';

import { useEffect, useRef } from 'react';

export interface TextMorphProps {
  /** The word. Short words work best. */
  text?: string;
  /** The word it turns into. */
  alternate?: string;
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

export function TextMorph({
  poster = false,
  text = "FORM",
  alternate = "FLOW",
  color = "#f5f3ea",
  background = "#161821",
  speed = 1,
  intensity = 1,
  paused = false,
  font = "Arial, sans-serif",
}: TextMorphProps) {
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
    const { sin, cos, PI, max, min } = Math;
    const clamp = (v: number, a = 0, b = 1) => min(b, max(a, v));
    const ease = (v: number) => v * v * (3 - 2 * v);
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
    function stamp(label: string, ink = color) {
      const layer = document.createElement("canvas");
      layer.width = W;
      layer.height = H;
      const g = layer.getContext("2d")!;
      setFont(g, sizeFor(label));
      g.fillStyle = ink;
      g.fillText(label, X, Y);
      return layer;
    }

    setFont(ctx, size);
    let t = 0,
      mx = X,
      inside = false,
      dirty = true,
      visible = true,
      raf = 0,
      last = 0;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motion.matches;
    function sample(label: string, step: number) {
      const g = stamp(label).getContext("2d")!;
      const pixels = g.getImageData(0, 0, W, H).data;
      const points: { x: number; y: number }[] = [];
      for (let x = 0; x < W; x += step)
        for (let y = 0; y < H; y += step)
          if (pixels[(y * W + x) * 4 + 3]! > 90) points.push({ x, y });
      return points;
    }
    const src = sample(text, 4),
      dest = sample(alternate, 4);
    const count = max(src.length, dest.length);
    function pointer(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();

      mx = clamp(
        ((e.clientX - r.left - r.width / 2) * W) /
          r.width /
          (poster ? 1.04 : 1) +
          X,
        0,
        W,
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
        ctx.fillText("Modular", 52, 54);
        ctx.font = "21px Arial";
        ctx.textAlign = "right";
        ctx.fillText("Motion practice", 1148, 54);
        ctx.textAlign = "left";
        ctx.fillText("Identity system", 52, 551);
        ctx.textAlign = "right";
        ctx.fillText("New York", 1148, 551);

        ctx.globalAlpha = 0.6;
        for (let i = 0; i < 11; i++) {
          ctx.beginPath();
          ctx.arc(
            480 + i * 24,
            540,
            4 + 4 * Math.sin(t * 2 + i * 0.5),
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }

        ctx.restore();
        ctx.translate(X, Y);
        ctx.scale(1.04, 1.18);
        ctx.translate(-X, -Y);
      }

      const f = ease(
        inside ? clamp(mx / W) : clamp(0.5 - 0.78 * cos(t * 1.45)),
      );
      const arc = sin(f * PI) * strength;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const a = src[~~((i / count) * src.length)] || { x: X, y: Y };
        const b = dest[~~((i / count) * dest.length)] || { x: X, y: Y };
        const x = a.x + (b.x - a.x) * f + sin(i * 17) * arc * 44;
        const y = a.y + (b.y - a.y) * f + cos(i * 11) * arc * 84;
        ctx.rect(x, y, 4.1, 4.1);
      }
      ctx.fill();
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
  }, [poster, text, alternate, font, color, background]);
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