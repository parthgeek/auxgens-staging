/* Inline SVG flags: emoji flags do not render on Windows. */

const r2 = (n: number) => Math.round(n * 100) / 100;

function India() {
  return (
    <svg viewBox="0 0 90 60" role="img" aria-label="Flag of India">
      <rect width="90" height="60" fill="#fff" />
      <rect width="90" height="20" fill="#FF9933" />
      <rect y="40" width="90" height="20" fill="#138808" />
      <g stroke="#000080" fill="none">
        <circle cx="45" cy="30" r="8.4" strokeWidth="1.2" />
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return <line key={i} x1="45" y1="30" x2={r2(45 + Math.cos(a) * 8)} y2={r2(30 + Math.sin(a) * 8)} strokeWidth="0.45" />;
        })}
      </g>
      <circle cx="45" cy="30" r="1.7" fill="#000080" />
    </svg>
  );
}

const star = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 })
    .map((_, i) => {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const q = i % 2 ? r * 0.382 : r;
      return `${r2(cx + Math.cos(a) * q)},${r2(cy + Math.sin(a) * q)}`;
    })
    .join(" ");

function UnitedStates() {
  const s = 60 / 13;
  const cw = 38;
  const ch = s * 7;
  // 50 stars: nine rows alternating six and five
  const stars = Array.from({ length: 9 }).flatMap((_, row) =>
    Array.from({ length: row % 2 ? 5 : 6 }).map((_, c) => [((c * 2 + (row % 2 ? 2 : 1)) * cw) / 12, ((row + 1) * ch) / 10]),
  );
  return (
    <svg viewBox="0 0 90 60" role="img" aria-label="Flag of the United States">
      <rect width="90" height="60" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={r2(i * s)} width="90" height={r2(s)} fill="#B22234" />
      ))}
      <rect width={cw} height={r2(ch)} fill="#3C3B6E" />
      {stars.map(([x, y], i) => (
        <polygon key={i} points={star(x, y, 1.75)} fill="#fff" />
      ))}
    </svg>
  );
}

export default function Flag({ code }: { code: "in" | "us" }) {
  return <span className="ax-flag">{code === "in" ? <India /> : <UnitedStates />}</span>;
}
