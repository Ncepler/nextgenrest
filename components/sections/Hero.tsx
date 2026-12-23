"use client";

import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { getImageProps } from "next/image";
import { useReducedMotion } from "framer-motion";
import heroImage from "@/public/images/hero.png";
import heroPosterImage from "@/public/videos/nextgen-hero-poster.jpg";
import heroFirstImage from "@/public/videos/nextgen-hero-first.jpg";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { OnCallClock } from "@/components/layout/OnCallClock";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site-data";

const HEADLINE_LINES = ["Disaster Doesn't Wait.", "Neither Do We."];
// One alt that is true of both stills: the phone room and the desktop house.
const HERO_ALT = "A home at dusk with warm lights on";

type Variant = "still" | "video";

/**
 * Home hero (CLAUDE.md §7). The server render, phones, reduced motion and
 * no-JavaScript get a still picked by <picture> (the film's first
 * frame where it is about to run, otherwise a warm lit room). Wider screens with motion get the scroll-scrubbed film.
 *
 * `id="hero"` has to stay on the one `<section>` below for the life of
 * the component: Header's IntersectionObserver (components/layout/Header)
 * looks it up once by id on mount and never re-queries, so swapping which
 * top-level element carries that id when `variant` changes would silently
 * strand the observer on a removed node. Only the inner content switches.
 */
export function Hero() {
  const reduceMotion = useReducedMotion();
  const [variant, setVariant] = useState<Variant>("still");
  const wrapperRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const update = () => {
      setVariant(desktopQuery.matches && !reduceMotion ? "video" : "still");
    };
    update();
    desktopQuery.addEventListener("change", update);
    return () => desktopQuery.removeEventListener("change", update);
  }, [reduceMotion]);

  return (
    <section
      id="hero"
      ref={wrapperRef}
      className={cn(
        "relative bg-night",
        // overflow-hidden here breaks `position: sticky` on VideoStage's child (any
        // ancestor with overflow != visible becomes sticky's containing
        // block, and this one never scrolls on its own) — confirmed by
        // measuring the sticky element drift off-screen instead of pinning.
        // So only the still stage gets the clip.
        variant === "video" ? "h-[400svh]" : "flex min-h-[100svh] items-end overflow-hidden",
      )}
    >
      {variant === "video" ? (
        <VideoStage wrapperRef={wrapperRef} />
      ) : (
        <StillStage />
      )}
    </section>
  );
}

/* Dense behind the words, gone by the right of the frame. Phones get a
   bottom-up fade because the copy spans the whole width there. */
function Scrim() {
  return (
    <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(11,18,32,0.95)_0%,rgba(11,18,32,0.86)_55%,rgba(11,18,32,0.25)_100%)] md:bg-[linear-gradient(90deg,rgba(11,18,32,0.95)_0%,rgba(11,18,32,0.9)_38%,rgba(11,18,32,0.72)_52%,rgba(11,18,32,0.2)_66%,transparent_76%)]" />
  );
}

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as React.CSSProperties;

/** The copy block shared by both stages. Visible the whole time. */
function HeroCopy() {
  return (
    <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pb-16 md:px-8 md:pb-20">
      <div className="enter">
        <OnCallClock className="mb-6" />
      </div>

      <h1 className="font-display text-[clamp(2.75rem,5.6vw+1rem,6rem)] font-bold leading-[1] tracking-[-0.025em] text-text-on-night">
        {HEADLINE_LINES.map((line, i) => (
          <span key={line} className="enter block max-w-[7.6em] text-balance" style={delay(150 + i * 60)}>
            {line}
          </span>
        ))}
      </h1>

      <div className="enter" style={delay(300)}>
        <p className="t-lead mt-5 max-w-xl text-text-on-night-soft">
          Fire, water, flood, mold, and asbestos restoration for the NYC
          tri-state area — on call 24 hours a day, every day of the year.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href={PHONE_TEL} variant="primary" className="min-h-[56px] px-7 text-[17px]">
            Call Now: {PHONE_DISPLAY}
          </Button>
          <Button href="/contact" variant="outline" className="min-h-[56px] px-7 text-[17px]">
            Get Emergency Help
          </Button>
        </div>
      </div>
    </div>
  );
}

function StillStage() {
  const common = { alt: HERO_ALT, sizes: "100vw", fill: true } as const;
  const { props: wide } = getImageProps({ ...common, src: heroPosterImage });
  const { props: first } = getImageProps({ ...common, src: heroFirstImage });
  const { props: narrow } = getImageProps({ ...common, src: heroImage, loading: "eager", fetchPriority: "high" });
  return (
    <>
      <picture>
        {/* Where the film will run, start on its first frame so nothing jumps. */}
        <source media="(min-width: 768px) and (prefers-reduced-motion: no-preference)" srcSet={first.srcSet} sizes="100vw" />
        <source media="(min-width: 768px)" srcSet={wide.srcSet} sizes="100vw" />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img {...narrow} className="object-cover" />
      </picture>
      <Scrim />
      <HeroCopy />
    </>
  );
}

/**
 * Desktop, motion allowed: a sticky 100svh stage pinned inside the
 * section's 400svh height, playing the hero video back by scroll position
 * instead of time. video.currentTime is only ever set from the rAF loop
 * below (lerped toward the latest scroll-derived target each frame) —
 * never from the scroll event directly — so fast or jittery scrolling
 * scrubs smoothly instead of jump-cutting. Scroll 0–0.9 maps to the full
 * clip; 0.9–1 holds the last frame so the end of the scrub doesn't look
 * cut off.
 */
function VideoStage({ wrapperRef }: { wrapperRef: RefObject<HTMLElement | null> }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const currentRef = useRef(0);
  const targetRef = useRef(0);
  const durationRef = useRef(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video) return;

    const onLoadedMetadata = () => {
      durationRef.current = video.duration || 0;
      // iOS only decodes a frame, and allows later imperative seeks, after a play/pause.
      video.play().then(() => video.pause()).catch(() => {});
    };
    video.addEventListener("loadedmetadata", onLoadedMetadata);

    const computeTarget = () => {
      const rect = wrapper.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const raw = scrollable > 0 ? -rect.top / scrollable : 0;
      targetRef.current = Math.min(Math.max(raw, 0), 1);
    };
    computeTarget();
    window.addEventListener("scroll", computeTarget, { passive: true });
    window.addEventListener("resize", computeTarget);

    let rafId: number;
    const tick = () => {
      currentRef.current += (targetRef.current - currentRef.current) * 0.12;
      if (Math.abs(targetRef.current - currentRef.current) < 0.0005) {
        currentRef.current = targetRef.current;
      }
      const duration = durationRef.current;
      if (duration > 0) {
        const videoProgress = Math.min(currentRef.current / 0.9, 1);
        const time = videoProgress * duration;
        if (Math.abs(video.currentTime - time) > 0.01) {
          video.currentTime = time;
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      window.removeEventListener("scroll", computeTarget);
      window.removeEventListener("resize", computeTarget);
      cancelAnimationFrame(rafId);
    };
  }, [wrapperRef]);

  return (
    <div className="sticky top-0 flex h-[100svh] items-end overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        muted
        playsInline
        preload="auto"
        poster="/videos/nextgen-hero-first.jpg"
      >
        <source src="/videos/nextgen-hero.mp4" type="video/mp4" />
      </video>
      <Scrim />
      <HeroCopy />
    </div>
  );
}
