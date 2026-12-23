/* Copied from the kopp-design library (kopp-core.js), trimmed to what the
   circle selector uses. */
export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/* Frame-rate independent easing toward a target. */
export const damp = (cur: number, target: number, rate: number, dt: number) =>
  cur + (target - cur) * (1 - Math.exp(-rate * dt));

/* One rAF loop that sleeps while the element is off screen. */
export function loop(root: Element, fn: (dt: number) => void) {
  let raf = 0;
  let last = 0;
  let seen = true;
  const tick = (now: number) => {
    const dt = Math.min(0.064, last ? (now - last) / 1000 : 0.016);
    last = now;
    fn(dt);
    raf = seen ? requestAnimationFrame(tick) : 0;
  };
  const io = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    if (seen && !raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  });
  io.observe(root);
  raf = requestAnimationFrame(tick);
  return () => {
    io.disconnect();
    cancelAnimationFrame(raf);
  };
}
