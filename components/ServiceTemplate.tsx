import Link from "next/link";
import "@/app/inner.css";
import type { Service } from "@/lib/site-data";
import { PHONE_DISPLAY, PHONE_TEL, SERVICES } from "@/lib/site-data";
import { Button } from "@/components/ui/Button";
import { CallBand } from "@/components/ui/CallBand";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { PageIntro } from "@/components/sections/PageIntro";
import { InsuranceValueStrip } from "@/components/sections/InsuranceValueStrip";
import { JOBS } from "@/lib/jobs";
import { ROOMS } from "@/lib/rooms";

/**
 * Shared template for the 5 /services/* pages (CLAUDE.md §8). Copy comes in as
 * data. A server component: nothing on it depends on JavaScript to be seen.
 */
export function ServiceTemplate({ service }: { service: Service }) {
  const jobPair = JOBS.find((j) => j.serviceSlug === service.slug);
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);
  const rooms = ROOMS[service.slug];

  return (
    <>
      <PageIntro
        h1={service.h1}
        photo={rooms.room}
        actions={
          <>
            <Button href={PHONE_TEL} variant="primary">
              Call Now: {PHONE_DISPLAY}
            </Button>
            <Button href="/contact" variant="outline">
              Get Emergency Help
            </Button>
          </>
        }
      >
        {service.intro}
      </PageIntro>

      {/* What's included: a close detail hung low on the left, the list as
          large ruled lines on the right. */}
      <section className="bg-paper py-20 md:py-32">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 md:px-8 lg:grid-cols-[4fr_7fr] lg:gap-20">
          <div className="order-2 self-end lg:order-1">
            <PhotoFrame
              photo={rooms.detail}
              sizes="(min-width: 1024px) 420px, 100vw"
              className="aspect-[4/3] max-w-[420px] rounded-xl lg:aspect-[4/5]"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="t-section">What&apos;s Included</h2>
            <ul className="mt-10 border-t border-ink/80">
              {service.included.map((item) => (
                <li key={item} className="flex items-center gap-5 border-b border-line py-5 md:py-6">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="wipe shrink-0">
                    <path d="M4 13l5 5L20 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="font-display text-[clamp(1.25rem,1.4vw+0.75rem,2rem)] font-semibold leading-[1.2] tracking-[-0.01em]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            {service.note && <p className="mt-6 max-w-[56ch] text-[15px] italic text-ink-soft">{service.note}</p>}
          </div>
        </div>
      </section>

      {/* Renders only when a real job pair exists (lib/jobs.ts). */}
      {jobPair && (
        <section className="bg-paper pb-20 md:pb-28">
          <div className="mx-auto max-w-[960px] px-6 md:px-8">
            <h2 className="t-section mb-8">See the Difference</h2>
            <BeforeAfterSlider before={jobPair.before} after={jobPair.after} />
          </div>
        </section>
      )}

      <section className="bg-paper pb-20 md:pb-28">
        <div className="reveal mx-auto max-w-[1280px] px-6 md:px-8">
          <InsuranceValueStrip />
        </div>
      </section>

      {/* The other four services as a stepped run of large links. */}
      <section className="bg-paper-deep py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">
          <h2 className="font-display text-xl font-bold">Other Services</h2>
          <nav aria-label="Other services" className="mt-6">
            {otherServices.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                style={{ "--step": `${i * 9}%` } as React.CSSProperties}
                className="group flex items-center gap-4 py-2 font-display text-[clamp(1.5rem,3.4vw,3.25rem)] font-bold leading-[1.15] tracking-[-0.02em] md:ml-[var(--step)]"
              >
                <span className="underline decoration-transparent decoration-2 underline-offset-8 group-hover:decoration-ink">
                  {s.name}
                </span>
                <span aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:translate-x-2">
                  →
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <CallBand>
        <h2 className="t-section max-w-[28ch]">Every Hour Matters With {service.name}</h2>
      </CallBand>
    </>
  );
}
