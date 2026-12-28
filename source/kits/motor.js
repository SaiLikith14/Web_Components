// Draws only while something moves and can be seen. A slow device gets fewer pixels, not fewer frames.
function motor(canvas, { size, step, draw, sharp = 1.6 }) {
  let raf = 0, last = 0, seen = true, late = 0, W = 0, H = 0;
  const fit = () => { W = canvas.clientWidth; H = canvas.clientHeight; if (W && H) { size(W, H, Math.min(devicePixelRatio, sharp)); draw(); } };
  const frame = (t) => {
    raf = 0; const ms = t - last; last = t; late = Math.max(0, late + (ms > 22 ? 1 : -0.5)); if (late > 14 && sharp > 0.7) { late = 0; sharp = Math.min(sharp, devicePixelRatio) * 0.8; fit(); }
    const busy = step(Math.min(0.034, ms / 1000)); draw(); if (busy && seen) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!W) return; if (still.matches) { step(0); draw(); } else if (!raf && seen) { last = performance.now() - 16; raf = requestAnimationFrame(frame); } };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(canvas);
  new ResizeObserver(() => { if (canvas.clientWidth !== W || canvas.clientHeight !== H) { fit(); wake(); } }).observe(canvas);
  canvas.addEventListener('webglcontextlost', () => { delete root.dataset.live; });
  fit(); root.dataset.live = ''; wake(); return { wake, fit };
}
