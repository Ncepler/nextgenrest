import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { JsonLd } from "@/components/JsonLd";
import { PHONE_DISPLAY, PHONE_TEL, SITE_URL } from "@/lib/site-data";
import { ROOMS } from "@/lib/rooms";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to the most common questions about fire, water, flood, mold, and asbestos restoration, insurance claims, and our NYC tri-state service area.",
  path: "/faq",
});

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
  ],
};

// Drafted from CLAUDE.md §2 facts only. No exact average response time is
// on file yet — the "How fast" answer below is honest about that instead
// of inventing a figure, and points to a phone call for a real answer,
// never a bracketed placeholder in the rendered copy itself.
const faqs: AccordionItem[] = [
  {
    question: "Does insurance cover this kind of damage?",
    answer:
      "Coverage depends on your specific policy and the cause of the damage. What we can tell you is that we handle the insurance side directly — managing your claim and communicating with your adjuster — so you don't have to figure out coverage questions on your own while the damage is still active.",
  },
  {
    question: "How fast can someone get here?",
    answer:
      "We're on call 24 hours a day, 365 days a year, and we respond to every call as quickly as we can. Call 516.491.1601 and we'll tell you what to expect for your specific situation.",
  },
  {
    question: "Do you handle the insurance claim for me?",
    answer:
      "Yes. We manage direct insurance billing, claim management, and adjuster communication from start to finish, so you're not stuck handling paperwork on top of everything else.",
  },
  {
    question: "What's the difference between water damage and flood damage?",
    answer:
      "Water damage typically comes from something inside the property — a burst pipe, a leak, an appliance failure. Flood damage comes from an outside event affecting a wider area, often with contamination risk and a larger-scale response. The two are frequently treated differently by insurance policies, which is exactly why having us manage your claim and adjuster communication matters — we make sure your damage is assessed and classified accurately.",
  },
  {
    question: "Do you test for mold before and after remediation?",
    answer:
      "Yes. Our mold remediation process starts with inspection to find where mold is growing — including places you can't see — and ends with post-remediation verification to confirm it's been fully removed.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve the NYC boroughs (Manhattan, Brooklyn, Queens, the Bronx, and Staten Island), Long Island (Nassau and Suffolk County), Westchester County, New Jersey (including Bergen County), and Connecticut (including Fairfield County).",
  },
  {
    question: "Is this a 24/7 line?",
    answer:
      "Yes — we're available 24 hours a day, every day of the year, including holidays.",
  },
  {
    question: "Can you also help renovate the space after restoration?",
    answer:
      "Yes. Once the damage is handled, our design and planning team can help you rebuild — from small updates to full remodels — so restoration can also be an upgrade if you want it to be.",
  },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <PageIntro h1="Frequently Asked Questions">
        Answers to what homeowners usually want to know before they call.
      </PageIntro>
      <section className="mx-auto grid max-w-[1280px] gap-14 px-6 py-16 md:px-8 md:py-28 lg:grid-cols-[8fr_3fr] lg:gap-20">
        <Accordion items={faqs} />
        <aside data-call-redundant className="max-w-[320px]">
          <PhotoFrame photo={ROOMS["fire-damage-restoration"].detail} sizes="320px" className="aspect-[4/5] rounded-xl" />
          <a href={PHONE_TEL} className="mt-5 block font-display text-3xl font-bold tabular-nums underline-offset-8 hover:underline">
            {PHONE_DISPLAY}
          </a>
          <p className="mt-1 text-ink-soft">Available 24/7 · 365 days a year</p>
        </aside>
      </section>
    </>
  );
}
