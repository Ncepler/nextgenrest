import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/site-data";
import { ROOMS } from "@/lib/rooms";
import { ServiceStage } from "./ServiceStage";

/**
 * The home page's services moment: a Kopp circle selector with a 24-hour
 * clock (ServiceStage). What is rendered here is the complete static version:
 * a swipe row on phones, full-width bands elsewhere.
 */
export function ServiceIndex() {
  return (
    <section className="on-dark bg-night text-text-on-night">
      <h2 className="t-section px-6 pb-10 pt-20 md:px-8 md:pt-28">Every Service, One Call Away</h2>
      <ServiceStage>
        <ul className="svc-static">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <div className="svc-static-photo">
                <Image
                  src={ROOMS[s.slug].room.src}
                  alt={ROOMS[s.slug].room.alt}
                  fill
                  sizes="(min-width: 768px) 60vw, 85vw"
                  className="object-cover"
                />
              </div>
              <div className="svc-static-words">
                <h3 className="t-section">{s.name}</h3>
                <p className="t-lead mt-4 text-text-on-night-soft">{s.shortDescription}</p>
                <p className="mt-6 font-semibold text-lamp">What&apos;s included</p>
                <ul className="mt-2 text-text-on-night">
                  {s.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className="svc-link">
                  Learn More<span className="sr-only"> about {s.name}</span> <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </ServiceStage>
    </section>
  );
}
