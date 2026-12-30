var e=`'use client';

import { useEffect, useRef } from 'react';

export interface RGBDisplacementProps {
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

export function RGBDisplacement({
  poster = false,
  text = "SIGNAL",
  color = "#ffffff",
  background = "#101017",
  speed = 1,
  intensity = 1,
  paused = false,
  font = "Arial, sans-serif",
}: RGBDisplacementProps) {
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
    const { sin, cos, abs, max, min } = Math;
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
    const base = stamp(text);
    setFont(ctx, size);
    let t = 0,
      my = Y,
      inside = false,
      dirty = true,
      visible = true,
      raf = 0,
      last = 0;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motion.matches;
    const red = stamp(text, "#ff174d"),
      cyan = stamp(text, "#00eaff");
    function pointer(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();

      my = clamp(
        ((e.clientY - r.top - r.height / 2) * H) /
          r.height /
          (poster ? 1.55 : 1) +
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
      const py = inside ? my : Y + cos(t * 1.73) * 80;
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
        ctx.fillText("Off Air", 52, 54);
        ctx.font = "21px Arial";
        ctx.textAlign = "right";
        ctx.fillText("Transmission 06", 1148, 54);
        ctx.textAlign = "left";
        ctx.fillText("Stereo", 52, 551);
        ctx.textAlign = "right";
        ctx.fillText("Experimental broadcast", 1148, 551);

        for (let i = 0; i < 7; i++) {
          ctx.fillStyle = [
            "white",
            "#fcff2e",
            "#09f6fd",
            "#59ff47",
            "#ec24df",
            "#fc304b",
            "#1938ff",
          ][i]!;
          ctx.fillRect(477 + i * 35, 40, 35, 18);
        }
        ctx.globalAlpha = 0.14;
        ctx.fillStyle = color;
        for (let j = 0; j < H; j += 5) ctx.fillRect(0, j, W, 1);

        ctx.restore();
        ctx.translate(X, Y);
        ctx.scale(1.06, 1.55);
        ctx.translate(-X, -Y);
      }

      const band = inside ? py : Y + sin(t * 2) * 120;
      for (let y = 0; y < H; y += 6) {
        const focus = clamp(1 - abs(y - band) / 130);
        const jump =
          (sin(~~(y / 24) * 18 + ~~(t * 12)) * 28 +
            sin(t * 6 + y * 0.12) * 11) *
          focus *
          strength;
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(base, 0, y, W, 6, jump, y, W, 6);
        if (focus > 0) {
          ctx.globalCompositeOperation = "screen";
          ctx.globalAlpha = focus;
          ctx.drawImage(red, 0, y, W, 6, jump - 20 * strength, y, W, 6);
          ctx.drawImage(cyan, 0, y, W, 6, jump + 20 * strength, y, W, 6);
          ctx.globalAlpha = 1;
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