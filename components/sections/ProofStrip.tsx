const ITEMS = [
  "24/7 Emergency Response",
  "Direct Insurance Billing",
  "NYC Tri-State Coverage",
  "Fire / Water / Mold / Asbestos",
];

function Row({ copy }: { copy?: boolean }) {
  return (
    <ul className={copy ? "proof-row proof-copy" : "proof-row"} aria-hidden={copy || undefined}>
      {ITEMS.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/**
 * One line of large type under the hero, sliding slowly sideways (CSS only,
 * home.css). Under reduced motion it wraps and holds still, all four readable.
 * The second row is the seamless loop's copy, hidden from screen readers.
 */
export function ProofStrip() {
  return (
    <div className="proof bg-night-2 text-text-on-night">
      <div className="proof-track">
        <Row />
        <Row copy />
      </div>
    </div>
  );
}
