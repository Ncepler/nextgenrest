import Link from "next/link";
import { SERVICE_AREAS } from "@/lib/site-data";

/** "Local, and genuinely local": the five areas as full-width rows. */
export function RegionAnchors() {
  return (
    <section className="bg-paper pt-20 md:pt-28">
      <div className="reveal grid gap-6 px-4 pb-12 md:px-8 lg:grid-cols-[5fr_7fr] lg:items-end">
        <h2 className="t-section">Local, and Genuinely Local</h2>
        <p className="t-lead max-w-[62ch] text-ink-soft lg:justify-self-end">
          We work across the NYC boroughs, Long Island, Westchester, New
          Jersey, and Connecticut — not as an outside contractor passing
          through, but as a team that lives in the same communities we
          serve. When disaster hits close to home, you want a company
          that treats it that way too.
        </p>
      </div>

      <ul className="border-t border-ink/25">
        {SERVICE_AREAS.map((area) => (
          <li key={area.id} className="border-b border-ink/25">
            <Link href={`/service-areas#${area.id}`} className="area-row">
              <span className="area-name">{area.name}</span>
              {area.blurb !== area.name && <span className="area-blurb">{area.blurb}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
