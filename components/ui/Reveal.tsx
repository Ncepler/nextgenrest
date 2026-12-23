import { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Scroll reveal, CSS only (.reveal in globals.css): content is fully visible
 * with JavaScript off, under reduced motion, and in browsers without
 * scroll-driven animations.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string; delay?: number }) {
  return <div className={cn("reveal", className)}>{children}</div>;
}
