import type { CSSProperties, ReactNode } from "react";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { Photo } from "@/lib/rooms";

/**
 * Top of every inner page. Headlines run wide (two lines at most at 1440).
 * With `photo`, the words sit beside a drifting frame that bleeds to the right
 * edge; without it, the headline spans the page and the lead sits below, set
 * to the right.
 */
export function PageIntro({
  h1,
  children,
  photo,
  actions,
}: {
  h1: string;
  children: ReactNode;
  photo?: Photo;
  actions?: ReactNode;
}) {
  const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;
  const lead = <p style={delay(80)} className="enter t-lead mt-6 max-w-[56ch] text-text-on-night-soft">{children}</p>;

  if (photo) {
    return (
      <section className="on-dark grid bg-night pt-20 text-text-on-night lg:min-h-[78svh] lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col justify-center px-6 py-14 md:px-8 lg:py-20 lg:pl-[max(2rem,calc((100vw-1280px)/2+2rem))] lg:pr-12">
          <h1 className="enter t-title">{h1}</h1>
          {lead}
          {actions && <div style={delay(160)} className="enter mt-8 flex flex-wrap gap-4">{actions}</div>}
        </div>
        <PhotoFrame photo={photo} priority sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] lg:aspect-auto" />
      </section>
    );
  }

  return (
    <section className="on-dark bg-night pb-16 pt-36 text-text-on-night md:pb-24 md:pt-44">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <h1 className="enter t-title">{h1}</h1>
        <div className="md:ml-[40%]">
          {lead}
          {actions && <div style={delay(160)} className="enter mt-8 flex flex-wrap gap-4">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
