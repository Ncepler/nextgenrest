import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Restoration Services",
  description:
    "Fire, water, flood, mold, and asbestos restoration services for the NYC tri-state area — plus insurance claim management and post-restoration renovation. Call 516.491.1601.",
  path: "/services",
});

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
  ],
};

export default function ServicesHub() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <PageIntro h1="Every Kind of Damage, One Team You Can Call">
        From a single burst pipe to a full structure fire, we handle the full
        range of property damage restoration — and everything that comes after
        it, including your insurance claim and, if you want it, a rebuild that
        leaves your space better than before.
      </PageIntro>
      <ServiceGrid />
    </>
  );
}
