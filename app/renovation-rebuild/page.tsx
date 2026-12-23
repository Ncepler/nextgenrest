import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { CallBand } from "@/components/ui/CallBand";
import { JsonLd } from "@/components/JsonLd";
import { PHONE_DISPLAY, SITE_URL } from "@/lib/site-data";
import { ROOMS } from "@/lib/rooms";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Renovation & Rebuild",
  description:
    "Turn restoration into renovation — design & planning and full remodeling from the team that already knows your property's history. Call 516.491.1601.",
  path: "/renovation-rebuild",
});

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Renovation",
      item: `${SITE_URL}/renovation-rebuild`,
    },
  ],
};

const sections = [
  {
    h2: "Design & Planning",
    body: "We work with you from concept through completion, planning a renovation that fits both how you live and what the space allows.",
  },
  {
    h2: "Renovation & Remodeling",
    body: "From small updates to full remodels, our renovation team picks up right where restoration leaves off — no need to bring in a separate contractor who doesn't know the property's history.",
  },
];

export default function RenovationRebuildPage() {
  const [design, remodel] = sections;

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <PageIntro h1="Turn Restoration Into a Renovation">
        Every restoration project is also a chance to rebuild better than
        before. Once the damage is handled, our design and planning team can
        help you reimagine the space — new layouts, updated finishes,
        functional upgrades — guided by your vision and built by people who
        already know every inch of the property.
      </PageIntro>

      {/* A wide room with the first passage set on a sheet over its lower edge. */}
      <section className="pb-20 md:pb-28">
        <PhotoFrame
          photo={ROOMS["asbestos-abatement"].room}
          priority
          sizes="100vw"
          position="50% 60%"
          className="h-[52svh] md:h-[72svh]"
        />
        <div className="relative mx-auto -mt-16 max-w-[1280px] px-6 md:-mt-32 md:px-8">
          <div className="reveal max-w-[40rem] rounded-xl bg-paper p-6 shadow-soft md:p-12">
            <h2 className="t-section">{design.h2}</h2>
            <p className="t-lead mt-5 text-ink-soft">{design.body}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 pb-20 md:px-8 md:pb-32 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <PhotoFrame
          photo={ROOMS["water-damage-restoration"].detail}
          sizes="(min-width: 1024px) 540px, 100vw"
          className="order-2 aspect-[3/2] rounded-xl lg:order-1"
        />
        <div className="reveal order-1 lg:order-2">
          <h2 className="t-section">{remodel.h2}</h2>
          <p className="t-lead mt-5 max-w-[50ch] text-ink-soft">{remodel.body}</p>
        </div>
      </section>

      <CallBand tone="paper">
        <p className="t-section max-w-[34ch]">
          Talk to our team about turning your restoration into a renovation —
          Call {PHONE_DISPLAY}
        </p>
      </CallBand>
    </>
  );
}
