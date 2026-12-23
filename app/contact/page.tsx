import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { JsonLd } from "@/components/JsonLd";
import { PHONE_DISPLAY, PHONE_TEL, SERVICE_AREAS, SITE_URL } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Get help now — call Next Generation Restoration, available 24 hours a day, 365 days a year across the NYC tri-state area.",
  path: "/contact",
});

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` },
  ],
};

/** Calls-only page: no email, no map, no form. The number is the page. */
export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <PageIntro h1="Get Help Now">
        Available 24 hours a day, 365 days a year. Call us directly and
        we&apos;ll walk you through what happens next.
      </PageIntro>

      {/* data-call-redundant: the page's own giant call block, so the sticky
          mobile call bar hides while it is in view. The number is sized from
          the box itself (cqw), so it cannot spill at any width. */}
      <section data-call-redundant className="mx-auto max-w-[1600px] px-3 py-3 md:px-8 md:py-8">
        <a
          href={PHONE_TEL}
          className="press-feedback @container block rounded-2xl bg-ember text-white shadow-soft hover:bg-ember-hover"
        >
          <span className="flex flex-col px-[5cqw] py-12 md:py-16">
            <span className="text-lg font-semibold">Call Now</span>
            <span
              data-phone
              className="my-4 self-start whitespace-nowrap font-display text-[14cqw] font-bold leading-[1] tracking-[-0.03em] tabular-nums"
            >
              {PHONE_DISPLAY}
            </span>
            <span className="self-end text-right text-[17px] font-medium">Available 24/7 · 365 days a year</span>
          </span>
        </a>
      </section>

      <section className="mx-auto grid max-w-[1280px] gap-8 px-6 py-20 md:grid-cols-2 md:px-8 md:py-28">
        <h2 className="t-section max-w-[16ch]">Serving the NYC Tri-State Area</h2>
        <ul className="reveal border-l border-ink/80 pl-6 md:pl-10">
          {SERVICE_AREAS.map((area) => (
            <li key={area.id} className="py-2 font-display text-[clamp(1.375rem,2.4vw,2.25rem)] font-semibold">
              {area.name}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
