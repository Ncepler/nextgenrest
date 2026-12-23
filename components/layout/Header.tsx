"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { NAV_LINKS, PHONE_DISPLAY, PHONE_TEL, COMPANY_NAME } from "@/lib/site-data";
import { MobileMenuSheet } from "./MobileMenuSheet";

/**
 * Header, all pages (CLAUDE.md §7). Transparent over the Home hero, solid
 * night once the hero (id="hero") scrolls out, and solid everywhere else.
 * Full nav from 1120px up; below that the Menu button. The call pill shows
 * from 768px up; phones use MobileCallBar.
 */
export function Header() {
  const pathname = usePathname();
  // heroInView is set only from the IntersectionObserver's own (async)
  // callbacks, including its first automatic firing on observe() — never
  // synchronously in the effect body. Whether a hero is even relevant to
  // this page is a pure render-time derivation from pathname, so a route
  // change away from "/" corrects `overHero` for free on the next render,
  // with no corrective setState needed in the effect.
  const [heroInView, setHeroInView] = useState(true);
  const overHero = pathname === "/" && heroInView;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting || window.scrollY < 50),
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header
      className={cn(
        "on-dark border-b transition-[background-color,border-color] duration-200 ease-out",
        overHero ? "border-transparent bg-transparent" : "border-line-dark bg-night",
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-2 px-4 min-[400px]:px-6 md:gap-8 md:px-8">
        <Link
          href="/"
          className="min-w-0 truncate font-display text-[15px] min-[400px]:text-lg font-bold tracking-tight text-text-on-night"
        >
          {COMPANY_NAME}
        </Link>

        <nav className="hidden shrink-0 items-center gap-7 min-[1120px]:flex" aria-label="Site">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="whitespace-nowrap text-[15px] font-medium text-text-on-night-soft underline-offset-8 transition-colors hover:text-text-on-night aria-[current=page]:text-text-on-night aria-[current=page]:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={PHONE_TEL}
            aria-label={`Call now: ${PHONE_DISPLAY}`}
            className="press-feedback hidden h-11 items-center gap-2 whitespace-nowrap rounded-full bg-ember px-5 font-semibold tabular-nums text-white hover:bg-ember-hover md:inline-flex"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z" />
            </svg>
            {PHONE_DISPLAY}
          </a>

          <button
            ref={menuTriggerRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="press-feedback flex h-11 items-center gap-2 rounded-full px-3 text-text-on-night min-[1120px]:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="text-[15px] font-semibold">Menu</span>
          </button>
        </div>
      </div>

      {/* Without JavaScript the Menu button cannot open, so list the links. */}
      <noscript>
        <nav aria-label="Site links" className="flex flex-wrap gap-x-5 bg-night px-6 pb-3 text-[14px] min-[1120px]:hidden">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-text-on-night underline">
              {link.label}
            </a>
          ))}
        </nav>
      </noscript>

      <MobileMenuSheet open={menuOpen} onOpenChange={setMenuOpen} triggerRef={menuTriggerRef} />
    </header>
  );
}
