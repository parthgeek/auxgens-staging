/** Tiny isometric projection helpers for SVG illustrations. */

const C30 = Math.cos(Math.PI / 6);

export type Pt = [number, number];

const r1 = (n: number) => Math.round(n * 10) / 10;

export function makeIso(ox: number, oy: number) {
  const P = (x: number, y: number, z = 0): Pt => [r1(ox + (x - y) * C30), r1(oy + (x + y) * 0.5 - z)];

  const poly = (pts: Pt[]) => pts.map((p) => `${p[0]},${p[1]}`).join(" ");

  /** Axis-aligned box; x,y is the back corner. Returns the three visible faces. */
  const box = (x: number, y: number, z: number, w: number, d: number, h: number) => ({
    top: poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)]),
    left: poly([P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z)]),
    right: poly([P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z)]),
  });

  /** Isometric circle on the floor plane as an SVG path. */
  const ring = (radius: number, z = 0, steps = 72) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const [px, py] = P(Math.cos(a) * radius, Math.sin(a) * radius, z);
      d += `${i ? "L" : "M"}${px} ${py} `;
    }
    return `${d}Z`;
  };

  const line = (a: Pt, b: Pt) => `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`;

  return { P, poly, box, ring, line };
}
