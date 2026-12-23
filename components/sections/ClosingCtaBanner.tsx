import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site-data";

/**
 * Closing call band: the number as wide as the screen, on the call colour.
 * data-call-redundant hides the sticky mobile call bar here.
 */
export function ClosingCtaBanner() {
  return (
    <section data-call-redundant className="on-dark closing bg-ember text-white">
      <div className="closing-head">
        <h2 className="t-section">You&apos;re Not Doing This Alone.</h2>
        <p className="t-lead max-w-[36ch]">
          Call us any hour of any day and we&apos;ll walk you through exactly
          what happens next.
        </p>
      </div>
      <a href={PHONE_TEL} className="closing-call press-feedback">
        <span className="closing-label">Call Now:</span>{" "}
        <span className="closing-number">{PHONE_DISPLAY}</span>
      </a>
    </section>
  );
}
