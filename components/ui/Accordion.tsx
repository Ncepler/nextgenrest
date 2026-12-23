import "@/app/inner.css";

export type AccordionItem = { question: string; answer: string };

/**
 * Single-open FAQ accordion (CLAUDE.md §7) built on native <details name>, so
 * every answer opens with JavaScript off. +/- icon rotates 45° on open.
 */
export function Accordion({ items }: { items: AccordionItem[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <details key={item.question} name="faq" open={i === 0} className="group rounded-xl bg-paper-deep">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-xl px-5 py-5 focus-visible:outline-offset-[-2px] md:px-8 md:py-7 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-[19px] font-bold leading-[1.25] md:text-[26px]">{item.question}</span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 transition-transform duration-200 ease-out group-open:rotate-45 motion-reduce:transition-none"
            >
              <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </summary>
          <p className="faq-answer t-lead max-w-[62ch] px-5 pb-6 text-ink-soft md:px-8 md:pb-8">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
