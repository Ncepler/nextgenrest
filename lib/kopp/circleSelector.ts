/*
 * The kopp-design circle selector (kopp-sections.js), adapted to drive markup
 * React has already rendered, so links and images stay real Next.js ones.
 * The section is pinned with position: sticky and never takes over the wheel.
 *
 * root holds one sticky [data-stage]; inside it, per item, a [data-bg] with an
 * <img>, a [data-disc] with an <img> and a [data-panel] with its words; plus
 * one [data-hand] and one [data-arc] on the clock.
 */
import { clamp, damp, inOut, loop } from "./core";

export function circleSelector(root: HTMLElement) {
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
  const stage = root.querySelector<HTMLElement>("[data-stage]")!;
  const bgs = all("[data-bg]");
  const discs = all("[data-disc]");
  const panels = all("[data-panel]");
  const hand = root.querySelector<SVGElement>("[data-hand]")!;
  const arc = root.querySelector<SVGElement>("[data-arc]")!;
  const n = panels.length;

  const distance = () => Math.max(1, root.offsetHeight - stage.offsetHeight);
  const progress = () => clamp(-root.getBoundingClientRect().top / distance());

  /* Keyboard: focusing a link scrolls to its service, so it is on screen. */
  const onFocus = (e: FocusEvent) => {
    const i = panels.findIndex((p) => p.contains(e.target as Node));
    if (i < 0) return;
    const top = window.scrollY + root.getBoundingClientRect().top;
    window.scrollTo({ top: top + (i / (n - 1)) * distance(), behavior: "instant" });
  };
  root.addEventListener("focusin", onFocus);

  let p = -1;
  let cur = -1;
  const stop = loop(root, (dt) => {
    const goal = progress() * (n - 1);
    p = p < 0 ? goal : damp(p, goal, 8, dt);
    // Each service holds still for a moment before the next one wipes in.
    const i0 = Math.min(n - 1, Math.floor(p));
    const q = i0 + inOut(clamp((p - i0 - 0.14) / 0.72));
    for (let i = 0; i < n; i++) {
      const t = i === 0 ? 1 : clamp(q - i + 1);
      const out = clamp(q - i);
      bgs[i].style.clipPath = `inset(${(1 - t) * 100}% 0 0 0)`;
      bgs[i].style.visibility = t <= 0 || out >= 1 ? "hidden" : "visible";
      (bgs[i].firstElementChild as HTMLElement).style.transform = `translate3d(0,${(1 - t) * 7 - out * 7}%,0)`;
      // Same change in the lens, but it opens from the middle.
      discs[i].style.clipPath = `circle(${t * 72}% at 50% 50%)`;
      (discs[i].firstElementChild as HTMLElement).style.transform = `scale(${1.35 - 0.35 * t})`;
    }
    const sweep = (q + 1) / n;
    hand.style.transform = `rotate(${sweep * 360}deg)`;
    arc.style.strokeDasharray = `${sweep} 1`;
    // The words belong to whichever service is nearest, never two at once.
    const now = Math.round(q);
    if (now !== cur) {
      cur = now;
      panels.forEach((el, i) => el.toggleAttribute("data-on", i === now));
    }
  });

  return () => {
    stop();
    root.removeEventListener("focusin", onFocus);
  };
}
