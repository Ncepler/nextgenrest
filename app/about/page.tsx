import type { Metadata } from "next";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-data";
import { ROOMS } from "@/lib/rooms";
import { TEAM } from "@/lib/team";
import { CREDENTIALS } from "@/lib/credentials";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Your steadfast partner through property damage — 24/7 fire, water, flood, mold, and asbestos restoration across the NYC tri-state area. Call 516.491.1601.",
  path: "/about",
});

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
  ],
};

/**
 * Everything hangs from one left edge: headline, one large photo, then three
 * passages that each sit differently on that edge.
 */
export default function AboutPage() {
  const column = "mx-auto max-w-[1280px] px-6 md:px-8";

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <section className="on-dark bg-night pt-36 text-text-on-night md:pt-44">
        <div className={column}>
          <h1 className="enter t-title">Your Steadfast Partner Through Property Damage</h1>
          <p className="enter t-lead mt-6 max-w-[62ch] pb-14 text-text-on-night-soft md:pb-20">
            Disasters don&apos;t check the calendar before they strike,
            which is why we&apos;re available 24 hours a day, 365 days a
            year. We specialize in restoring homes and businesses after
            fire, smoke, water, flood, mold, and asbestos damage — working
            to return every property to its pre-damage condition or better,
            as quickly and thoroughly as possible.
          </p>
        </div>
        <PhotoFrame
          photo={ROOMS["flood-damage-recovery"].room}
          priority
          sizes="100vw"
          className="aspect-[4/3] md:aspect-[2/1] lg:max-h-[80svh] lg:w-full"
        />
      </section>

      <section className="py-20 md:py-32">
        <div className={`reveal ${column}`}>
          <h2 className="t-section">A Client-First Approach</h2>
          <p className="mt-8 max-w-[34ch] font-display text-[clamp(1.375rem,1.6vw+0.75rem,2.25rem)] font-semibold leading-[1.35] tracking-[-0.01em]">
            What sets us apart is handling the entire job, not just the
            physical repair. We take on the complicated, often frustrating
            process of dealing with insurance companies directly, managing
            communication with insurers so the process moves faster and you
            get the coverage you actually deserve.
          </p>
        </div>
      </section>

      <section className="bg-paper-deep py-16 md:py-24">
        <div className={`reveal ${column} grid gap-8 lg:grid-cols-[5fr_6fr] lg:gap-20`}>
          <h2 className="t-section">More Than a Service Provider</h2>
          <p className="t-lead max-w-[56ch] border-t border-ink/80 pt-6 text-ink-soft">
            Serving the NYC boroughs, Long Island, New Jersey, Westchester,
            and Connecticut, we consider ourselves part of these
            communities, not an outside company that shows up after
            something goes wrong and disappears once the check clears.
          </p>
        </div>
      </section>

      <section className="on-dark bg-night py-24 text-text-on-night md:py-36">
        <div className={`reveal ${column}`}>
          <h2 className="t-huge max-w-[14ch] text-balance">Available Around the Clock</h2>
          <p className="t-lead mt-8 max-w-[56ch] text-text-on-night-soft">
            From the moment you call to the day your space is fully
            restored, we&apos;re with you at every step — working toward a
            fast, complete recovery that restores not just your property,
            but your peace of mind.
          </p>
        </div>
      </section>

      {/* TEAM and CREDENTIALS are currently empty arrays — both render
          nothing, per the no-placeholder rule. */}
      {TEAM.length > 0 && (
        <section className={`${column} py-20`}>
          <ul>
            {TEAM.map((member) => (
              <li key={member.name} className="flex flex-wrap justify-between gap-2 border-b border-line py-4">
                <span className="font-display text-xl font-semibold">{member.name}</span>
                <span className="text-ink-soft">{member.role}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {CREDENTIALS.length > 0 && (
        <section className={`${column} flex flex-wrap gap-x-8 gap-y-3 py-12`}>
          {CREDENTIALS.map((c) => (
            <p key={c.label} className="font-semibold text-ink-soft">
              {c.label}
              {c.issuer ? ` · ${c.issuer}` : ""}
            </p>
          ))}
        </section>
      )}
    </>
  );
}
