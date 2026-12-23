"use client";

import { ReactNode, useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import { SERVICES } from "@/lib/site-data";
import { ROOMS, type Photo } from "@/lib/rooms";
import { circleSelector } from "@/lib/kopp/circleSelector";
import { ServiceClock } from "./ServiceClock";

const PINNED = "(min-width: 768px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

const subscribe = (notify: () => void) => {
  const mq = window.matchMedia(PINNED);
  mq.addEventListener("change", notify);
  return () => mq.removeEventListener("change", notify);
};

function Picture({ photo, sizes }: { photo: Photo; sizes: string }) {
  const { props } = getImageProps({ src: photo.src, alt: photo.alt, fill: true, sizes });
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img {...props} />;
}

/**
 * The server render (and phones, reduced motion, no JavaScript) is the static
 * list passed as children. Larger screens with motion swap to the pinned
 * circle selector.
 */
export function ServiceStage({ children }: { children: ReactNode }) {
  const pinned = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PINNED).matches,
    () => false,
  );
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pinned || !ref.current) return;
    return circleSelector(ref.current);
  }, [pinned]);

  if (!pinned) return <>{children}</>;

  return (
    <div ref={ref} className="svc-pin">
      <div className="svc-stage" data-stage>
        {SERVICES.map((s, i) => (
          <div key={s.slug} className="svc-bg" data-bg style={{ visibility: i ? "hidden" : "visible" }}>
            <div>
              <Picture photo={ROOMS[s.slug].room} sizes="100vw" />
            </div>
          </div>
        ))}
        <div className="svc-scrim" />

        <div className="svc-grid svc-clock-layer">
          <div className="svc-clock">
            <div className="svc-lens">
              {SERVICES.map((s, i) => (
                <div key={s.slug} data-disc style={{ clipPath: i ? "circle(0%)" : undefined }}>
                  <div>
                    <Picture photo={ROOMS[s.slug].detail} sizes="30vw" />
                  </div>
                </div>
              ))}
            </div>
            <ServiceClock />
          </div>
        </div>

        {SERVICES.map((s, i) => (
          <div key={s.slug} className="svc-grid svc-panel" data-panel data-on={i ? undefined : ""}>
            <div className="svc-copy">
              <p className="t-lead text-text-on-night">{s.shortDescription}</p>
              <Link href={`/services/${s.slug}`} className="svc-link">
                Learn More<span className="sr-only"> about {s.name}</span> <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
            <div className="svc-list">
              <p className="font-semibold text-lamp">What&apos;s included</p>
              <ul>
                {s.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <h3 className="svc-name">{s.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
