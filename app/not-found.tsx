import { Button } from "@/components/ui/Button";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site-data";
import { ROOMS } from "@/lib/rooms";

/** A dark wall with one lamp still on. */
export default function NotFound() {
  return (
    <section className="on-dark bg-night pb-20 pt-32 text-text-on-night md:pb-28 md:pt-44">
      <div className="mx-auto grid max-w-[1280px] items-end gap-12 px-6 md:px-8 lg:grid-cols-[1fr_22rem]">
        <div className="lg:col-span-2">
          <p className="text-[15px] font-semibold tabular-nums text-text-on-night-soft">404</p>
          <h1 className="enter t-title mt-3">This Page Doesn&apos;t Exist.</h1>
        </div>
        <div>
          <p className="t-lead max-w-[52ch] text-text-on-night-soft">
            If you got here from a bookmark or a search result, the page may
            have moved. Whatever brought you here, the fastest way to get
            help is still one call away.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={PHONE_TEL} variant="primary">
              Call Now: {PHONE_DISPLAY}
            </Button>
            <Button href="/" variant="outline">
              Back to Home
            </Button>
          </div>
        </div>
        <PhotoFrame photo={ROOMS["fire-damage-restoration"].detail} sizes="352px" className="aspect-[5/4] max-w-[22rem]" />
      </div>
    </section>
  );
}
