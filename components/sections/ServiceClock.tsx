/* A 24-hour dial: they are on call around the clock. Decorative. */
const R = 100;
const point = (hour: number, r: number) => {
  const a = (hour / 24) * Math.PI * 2;
  return { x: +(R + Math.sin(a) * r).toFixed(2), y: +(R - Math.cos(a) * r).toFixed(2) };
};

export function ServiceClock() {
  return (
    <svg viewBox="0 0 200 200" className="svc-dial" aria-hidden="true">
      {Array.from({ length: 24 }, (_, h) => {
        const major = h % 6 === 0;
        const a = point(h, 98);
        const b = point(h, major ? 87 : 92);
        return <line key={h} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={major ? "is-major" : undefined} />;
      })}
      {[
        [0, "24"],
        [6, "06"],
        [12, "12"],
        [18, "18"],
      ].map(([h, label]) => {
        const c = point(Number(h), 77);
        return (
          <text key={label} x={c.x} y={c.y} textAnchor="middle" dominantBaseline="central">
            {label}
          </text>
        );
      })}
      <circle cx="100" cy="100" r="99" className="svc-arc" data-arc pathLength={1} />
      <line x1="100" y1="32" x2="100" y2="2" className="svc-hand" data-hand />
    </svg>
  );
}
