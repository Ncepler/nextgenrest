"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import heroImage from "@/public/images/hero.png";

type Beat = { heading: string; body: string; featured?: string };

const BEATS: Beat[] = [
  {
    heading: "What We Do",
    body: "Property damage doesn't schedule itself around your calendar, so we don't either. Next Generation Restoration responds around the clock to fire, smoke, water, flood, mold, and asbestos emergencies across the New York metro area, working to bring every home and business we touch back to the condition it was in before disaster struck — or better.",
  },
  {
    heading: "The Difference Is How We Handle the Whole Job",
    featured: "We deal with your insurance company so you don't have to.",
    body: "Restoration is only half the work. The other half is the insurance company, and that's where most homeowners get stuck. We take that burden off your plate — managing claims, handling adjuster communication, and pushing for every dollar of coverage you're owed — so you can focus on your family, not paperwork.",
  },
  {
    heading: "Recovery Can Also Be a Fresh Start",
    body: "Once the damage is handled, you're left with a choice: put everything back exactly as it was, or use the moment to make it better. Our design and renovation team can turn a restoration project into a real upgrade — refreshed layouts, updated finishes, a space that works better than it did before the damage ever happened.",
  },
];

/* Where each lamp sits in hero.png, and the slice of the entry it fades in over.
   The last layer is the whole room. */
const LAYERS: { mask?: string; from: number; to: number }[] = [
  { mask: "radial-gradient(17% 34% at 22.2% 45%, #000 25%, transparent 100%)", from: 0.3, to: 0.42 },
  { mask: "radial-gradient(12% 26% at 30.9% 46%, #000 25%, transparent 100%)", from: 0.46, to: 0.58 },
  { mask: "radial-gradient(24% 52% at 49.6% 21%, #000 20%, transparent 100%)", from: 0.62, to: 0.74 },
  { from: 0.78, to: 0.98 },
];
/* A step's marker lights with these progress values. */
const STEP_AT = [0.3, 0.62, 0.95];

/**
 * "The room comes back". Words on a dark column, the photo in a tall frame.
 * The lamps come on one at a time as the section scrolls into view and the
 * room is fully lit when it fills the screen. No pinning. Server render, no
 * JavaScript and reduced motion are all the fully lit room.
 */
export function RoomStory() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const layers = root.querySelectorAll<HTMLElement>("[data-lamp]");
    const steps = root.querySelectorAll<HTMLElement>("[data-step]");
    const frame = root.querySelector<HTMLElement>("[data-frame]")!;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const wide = window.matchMedia("(min-width: 1024px)");

    const update = () => {
      // Stacked layouts time the lamps to the photo itself; split ones to the
      // section, which is one screen tall.
      const target = wide.matches ? root : frame;
      const rect = target.getBoundingClientRect();
      const span = Math.min(window.innerHeight, rect.height);
      const p = motion.matches ? (window.innerHeight - rect.top) / span : 1;
      layers.forEach((el, i) => {
        const { from, to } = LAYERS[i];
        el.style.opacity = String(Math.min(1, Math.max(0, (p - from) / (to - from))));
      });
      steps.forEach((el, i) => el.toggleAttribute("data-lit", p >= STEP_AT[i]));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  const photo = <Image src={heroImage} alt="" fill sizes="(min-width: 1024px) 100vw, 180vw" />;

  return (
    <section ref={ref} className="room on-dark bg-night" aria-label="How we bring a property back">
      <ol className="room-words">
        {BEATS.map((beat) => (
          <li key={beat.heading} data-step data-lit="">
            <h2>{beat.heading}</h2>
            {beat.featured && <p className="room-featured">{beat.featured}</p>}
            <p className="room-body">{beat.body}</p>
          </li>
        ))}
      </ol>

      <div className="room-frame" data-frame role="img" aria-label="A living room at dusk with its lamps lit">
        <div className="room-canvas" aria-hidden="true">
          <div className="room-dark">{photo}</div>
          {LAYERS.map((layer) => (
            <div
              key={layer.from}
              data-lamp
              className="room-layer"
              style={layer.mask ? { maskImage: layer.mask, WebkitMaskImage: layer.mask } : undefined}
            >
              {photo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
