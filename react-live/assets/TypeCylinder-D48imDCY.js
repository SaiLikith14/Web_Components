var e=`'use client';

import { useEffect, useRef } from 'react';

export interface TypeCylinderProps {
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

export function TypeCylinder({
  poster = false,
  text = "ORBIT",
  color = "#ff6935",
  background = "#211614",
  speed = 1,
  intensity = 1,
  paused = false,
  font = "Arial, sans-serif",
}: TypeCylinderProps) {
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
    const { cos, PI, max, min } = Math;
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
    let t = 0,
      mx = X,
      inside = false,
      dirty = true,
      visible = true,
      raf = 0,
      last = 0;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motion.matches;
    const strip = document.createElement("canvas");
    strip.width = 1680;
    strip.height = 220;
    const g = strip.getContext("2d")!;
    setFont(g, 200);
    g.fillStyle = color;
    for (let i = 0; i < 2; i++)
      g.fillText(text + " •", 420 + 840 * i, 110, 804);
    function pointer(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();

      mx = clamp(
        ((e.clientX - r.left - r.width / 2) * W) / r.width / (poster ? 1 : 1) +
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
        ctx.fillText("Orbital", 52, 54);
        ctx.font = "21px Arial";
        ctx.textAlign = "right";
        ctx.fillText("Club programme", 1148, 54);
        ctx.textAlign = "left";
        ctx.fillText("23:00 → 06:00", 52, 551);
        ctx.textAlign = "right";
        ctx.fillText("Room 02", 1148, 551);

        ctx.globalAlpha = 0.35;
        for (let j = 0; j < 10; j++) {
          ctx.beginPath();
          ctx.ellipse(X, Y, 385 + j * 25, 70 + 8 * j, -0.45, 0, 2 * Math.PI);
          ctx.stroke();
        }
        ctx.restore();
        ctx.translate(X, Y);
        ctx.scale(1, 1);
        ctx.translate(-X, -Y);
      }

      ctx.translate(X, Y);
      ctx.rotate(-0.15 * strength);
      const shift = inside ? (mx / W) * 1680 : -420 + t * 140;
      for (let row = -1; row <= 1; row++) {
        for (let x = -514; x < 514; x += 2) {
          const a = Math.asin(x / 516);
          const sx = ((a / (2 * PI)) * 1680 + shift + row * 158 + 3360) % 1680;
          const light = cos(a);
          const scale = 0.72 + 0.34 * light;
          ctx.globalAlpha = 0.2 + 0.8 * light;
          ctx.drawImage(
            strip,
            sx,
            0,
            2.5 / light,
            220,
            x,
            (row * 146 - 78) * scale + 65 * (1 - light),
            2.5,
            156 * scale,
          );
        }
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