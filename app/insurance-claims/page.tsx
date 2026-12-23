import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { InsuranceValueStrip } from "@/components/sections/InsuranceValueStrip";
import { CallBand } from "@/components/ui/CallBand";
import { JsonLd } from "@/components/JsonLd";
import { PHONE_DISPLAY, SITE_URL } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Insurance Claims Help",
  description:
    "Direct insurance billing, claim management, and adjustment services — we deal with your insurance company so you don't have to. Call 516.491.1601.",
  path: "/insurance-claims",
});

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Insurance Claims",
      item: `${SITE_URL}/insurance-claims`,
    },
  ],
};

const sections = [
  {
    h2: "Direct Insurance Billing",
    body: "We bill your insurance company directly, handling the paperwork so you don't have to front the cost or manage the process yourself.",
  },
  {
    h2: "Insurance Claim Management",
    body: "From filing to final payout, we manage your claim from end to end, working to make sure nothing gets missed or shortchanged.",
  },
  {
    h2: "Insurance Adjustment Services",
    body: "Our team works directly with adjusters to make sure the damage is assessed accurately — and that your claim reflects its true, full value.",
  },
];

export default function InsuranceClaimsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <PageIntro h1="We Handle Your Insurance Company So You Don't Have To">
        Dealing with an insurance claim on top of property damage is its own
        kind of stressful. We take that off your hands — managing the
        paperwork, the billing, and the back-and-forth with adjusters — so
        the process moves faster and you get the full coverage you&apos;re
        entitled to.
      </PageIntro>

      {/* Three steps that walk down and across the page. */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 md:px-8 md:py-32">
        {sections.map((s, i) => (
          <div
            key={s.h2}
            className={`reveal max-w-[46rem] border-t-2 border-ink py-8 md:py-12 ${["", "lg:ml-[18%]", "lg:ml-[36%]"][i]}`}
          >
            <h2 className="t-section">{s.h2}</h2>
            <p className="t-lead mt-5 max-w-[52ch] text-ink-soft">{s.body}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pb-20 md:px-8 md:pb-28">
        <div className="reveal">
          <InsuranceValueStrip />
        </div>
      </section>

      <CallBand>
        <p className="t-section max-w-[34ch]">
          Already dealing with an insurance headache? Call {PHONE_DISPLAY} and
          let us take it from here.
        </p>
      </CallBand>
    </>
  );
}
