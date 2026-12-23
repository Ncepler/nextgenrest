import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site-data";
import { cn } from "@/lib/cn";

/**
 * Closing call block of an inner page: one large line on the left, the call
 * button set low on the right. data-call-redundant hides the sticky mobile
 * call bar while it is in view.
 */
export function CallBand({ children, tone = "night" }: { children: ReactNode; tone?: "night" | "paper" }) {
  return (
    <section
      data-call-redundant
      className={cn(
        "py-20 md:py-28",
        tone === "night" ? "on-dark bg-night text-text-on-night" : "bg-paper-deep text-ink",
      )}
    >
      <div className="reveal mx-auto grid max-w-[1280px] gap-10 px-6 md:px-8 lg:grid-cols-[1fr_auto] lg:items-end">
        {children}
        <Button href={PHONE_TEL} variant="primary" className="justify-self-start">
          Call Now: {PHONE_DISPLAY}
        </Button>
      </div>
    </section>
  );
}
