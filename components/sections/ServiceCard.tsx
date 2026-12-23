import Link from "next/link";
import type { Service } from "@/lib/site-data";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { ROOMS } from "@/lib/rooms";
import { cn } from "@/lib/cn";

/** Column widths per row, so no two neighbouring rows match. */
const COLUMNS = [
  "lg:grid-cols-[7fr_6fr] xl:grid-cols-[8fr_4fr]",
  "lg:grid-cols-[6fr_6fr]",
  "lg:grid-cols-[7fr_6fr] xl:grid-cols-[7fr_5fr]",
  "lg:grid-cols-[6fr_7fr] xl:grid-cols-[5fr_8fr]",
  "lg:grid-cols-[7fr_6fr] xl:grid-cols-[9fr_5fr]",
];

/** One full-width service row. Odd rows put the photo on the right. */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const flip = index % 2 === 1;

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn("group grid border-b border-line", COLUMNS[index])}
    >
      <PhotoFrame
        photo={ROOMS[service.slug].room}
        sizes="(min-width: 1024px) 65vw, 100vw"
        priority={index === 0}
        className={cn("aspect-[3/2] lg:aspect-auto lg:min-h-[26rem]", flip && "lg:order-2")}
      />
      <div className="reveal flex flex-col justify-center px-6 py-10 md:px-10 lg:py-16">
        <h2 className="t-section">{service.name}</h2>
        <p className="t-lead mt-4 max-w-[36ch] text-ink-soft">{service.shortDescription}</p>
        <span className="mt-8 inline-flex items-center gap-2 font-semibold underline-offset-4 group-hover:underline">
          Learn More
          <span aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
