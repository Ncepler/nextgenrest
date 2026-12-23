import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Photo } from "@/lib/rooms";

/**
 * A photo that drifts gently inside its frame as the page scrolls. CSS only
 * (see .drift in globals.css): no JavaScript, still under reduced motion.
 * Give the frame its size with `className` (aspect ratio or height). Never put
 * `overflow-hidden` on an ancestor, use `overflow-clip`, or the drift stops.
 */
export function PhotoFrame({
  photo,
  sizes,
  className,
  priority,
  position,
}: {
  photo: Photo;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** CSS object-position, for steering the crop. */
  position?: string;
}) {
  return (
    <div className={cn("relative overflow-clip bg-night-2", className)}>
      <div className="drift absolute inset-x-0 -inset-y-[6%]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          preload={priority}
          className="object-cover"
          style={position ? { objectPosition: position } : undefined}
        />
      </div>
    </div>
  );
}
