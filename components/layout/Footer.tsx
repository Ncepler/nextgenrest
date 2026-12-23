import Link from "next/link";
import {
  COMPANY_NAME,
  FOOTER_AREA_LINKS,
  FOOTER_SERVICE_LINKS,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "@/lib/site-data";

/**
 * Footer (CLAUDE.md §7). `Site by vilas.studio` is required on every page,
 * small and unobtrusive, bottom-most line — do not remove or restyle it.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark border-t border-line-dark bg-night text-text-on-night">
      <div className="mx-auto max-w-[1280px] px-6 pb-28 pt-16 md:px-8 md:pb-8 md:pt-24">
        {/* The number across the full width, sized from its own box. */}
        <div data-call-redundant className="@container">
          <p className="font-display font-bold">Contact</p>
          <a
            href={PHONE_TEL}
            className="mt-3 inline-block whitespace-nowrap font-display text-[13cqw] font-bold leading-[1] tracking-[-0.03em] tabular-nums underline-offset-[0.12em] hover:underline"
          >
            {PHONE_DISPLAY}
          </a>
          <p className="mt-2 text-[15px] text-text-on-night-soft">Available 24/7 · 365 days a year</p>
        </div>

        <div className="mt-12 grid gap-12 border-t border-line-dark pt-10 lg:grid-cols-[5fr_6fr]">
          <div>
            <p className="font-display text-2xl font-bold">{COMPANY_NAME}</p>
            <p className="mt-3 max-w-[36ch] text-[15px] text-text-on-night-soft">
              Fire, water, flood, mold, and asbestos restoration for the NYC
              tri-state area — on call 24/7/365.
            </p>
          </div>

          <nav aria-label="Services">
            <p className="font-display font-bold">Services</p>
            <ul className="mt-3 gap-x-8 sm:columns-2">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <FooterLink key={link.href} {...link} />
              ))}
            </ul>
          </nav>
        </div>

        <nav aria-label="Service Areas" className="mt-10 border-t border-line-dark pt-6">
          <p className="font-display font-bold">Service Areas</p>
          <ul className="mt-3 flex flex-wrap gap-x-8">
            {FOOTER_AREA_LINKS.map((link) => (
              <FooterLink key={link.href} {...link} />
            ))}
          </ul>
        </nav>

        <div className="mt-12 flex flex-col items-start gap-2 border-t border-line-dark pt-6 text-[13px] text-text-on-night-soft">
          <p>
            {COMPANY_NAME} © {year}
          </p>
          <a
            href="https://vilas.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-2"
          >
            Site by vilas.studio
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li className="break-inside-avoid py-1 text-[15px]">
      <Link href={href} className="inline-flex items-center text-text-on-night-soft hover:text-text-on-night hover:underline">
        {label}
      </Link>
    </li>
  );
}
