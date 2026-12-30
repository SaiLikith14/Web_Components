var e=`'use client';

import { useEffect, useRef } from 'react';

export interface ParticleTextProps {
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

export function ParticleText({
  poster = false,
  text = "FISSION",
  color = "#d4ff52",
  background = "#101210",
  speed = 1,
  intensity = 1,
  paused = false,
  font = "Arial, sans-serif",
}: ParticleTextProps) {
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
    const { sin, cos, PI, max, min, hypot, pow } = Math;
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
      my = Y,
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
    const dots = sample(text, 5).map(({ x, y }, i) => ({
      x,
      y,
      ox: x,
      oy: y,
      seed: sin(i * 333.17) * 0.5 + 0.5,
    }));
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
      my = clamp(
        ((e.clientY - r.top - r.height / 2) * H) /
          r.height /
          (poster ? 1.66 : 1) +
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
      if (poster) {
        ctx.save();
        ctx.font = "bold 27px Arial";
        ctx.textAlign = "left";
        ctx.fillText("Phase Shift®", 52, 54);
        ctx.font = "21px Arial";
        ctx.textAlign = "right";
        ctx.fillText("Live A/V • Berlin", 1148, 54);
        ctx.textAlign = "left";
        ctx.fillText("22—24 Aug", 52, 551);
        ctx.textAlign = "right";
        ctx.fillText("Sound & light festival", 1148, 551);

        ctx.globalAlpha = 0.34;
        for (let j = 0; j < 240; j++) {
          const x = (j * 271) % 1200,
            y = (j * 187) % 600;
          ctx.fillRect(x, y, 1 + (j % 3), 1 + (j % 3));
        }
        ctx.globalAlpha = 1;
        for (let j = 0; j < 80; j++)
          ctx.fillRect(
            465 + j * 3.4,
            550,
            1.7,
            12 + 10 * Math.sin(j * 0.55 + t * 2),
          );

        ctx.restore();
        ctx.translate(X, Y);
        ctx.scale(1.04, 1.66);
        ctx.translate(-X, -Y);
      }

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