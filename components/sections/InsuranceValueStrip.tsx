import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { ROOMS } from "@/lib/rooms";
import { cn } from "@/lib/cn";

/**
 * Insurance-trust callout (CLAUDE.md §7): a contained card, not full-bleed.
 * The sentence set large, with one lit lamp beside it. No accent colour:
 * ember means "call" and lamp means "restored", and this is neither.
 */
export function InsuranceValueStrip({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "on-dark grid overflow-clip rounded-xl bg-night-2 text-text-on-night md:grid-cols-[1fr_18rem] lg:grid-cols-[1fr_24rem]",
        className,
      )}
    >
      <p className="t-section self-center px-6 py-10 md:px-12 md:py-14">
        We deal with your insurance company so you don&apos;t have to.
      </p>
      <PhotoFrame
        photo={ROOMS["mold-remediation"].detail}
        sizes="(min-width: 1024px) 384px, (min-width: 768px) 288px, 100vw"
        className="aspect-[3/2] md:aspect-auto md:min-h-64"
      />
    </div>
  );
}
