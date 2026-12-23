import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { JsonLd } from "@/components/JsonLd";
import { SERVICE_AREAS, SITE_URL } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Service Areas",
  description:
    "Serving the NYC boroughs, Long Island, Westchester, New Jersey, and Connecticut — 24/7 fire, water, flood, mold, and asbestos restoration. Call 516.491.1601.",
  path: "/service-areas",
});

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Service Areas",
      item: `${SITE_URL}/service-areas`,
    },
  ],
};

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <PageIntro h1="Serving the NYC Tri-State Area">
        We&apos;re not an outside company passing through — we live and work
        across the same communities we serve. Our team responds throughout
        the NYC boroughs, Long Island, Westchester, New Jersey, and
        Connecticut, day or night.
      </PageIntro>

      {/* One oversized name per region, swinging from side to side. No map
          (deliberate). The anchor ids are what the footer and home link to. */}
      <section className="overflow-clip">
        {SERVICE_AREAS.map((area, i) => (
          <div
            key={area.id}
            id={area.id}
            className="scroll-mt-20 border-b border-line py-12 target:bg-paper-deep md:py-16"
          >
            <div className={`reveal mx-auto max-w-[1280px] px-6 md:px-8 ${i % 2 ? "text-right" : ""}`}>
              <h2 className="font-display text-[clamp(2.25rem,7vw,6.5rem)] font-bold leading-[1] tracking-[-0.035em]">
                {area.name}
              </h2>
              <p className="t-lead mt-4 text-ink-soft">{area.blurb}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
