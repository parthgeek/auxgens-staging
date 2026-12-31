"use client";

import { motion, useReducedMotion } from "framer-motion";
import { makeIso } from "./iso";
import { EASE_OUT } from "./ui";

/** CTA illustration: a defence assembled block by block, then kept alive by a slow wave. */

const { P, box, line } = makeIso(320, 330);
const UNIT = 50;
const PITCH = 60;
const LIFT = 36;

/** Number of cubes on each cell of the 5 × 5 floor. */
const PLAN = [
  [0, 2, 1, 1, 0],
  [2, 3, 2, 3, 1],
  [1, 2, 4, 2, 1],
  [1, 3, 2, 1, 1],
  [0, 1, 1, 1, 0],
];

const columns = PLAN.flatMap((row, r) =>
  row.map((n, c) => {
    const x = (c - 2) * PITCH - UNIT / 2;
    const y = (r - 2) * PITCH - UNIT / 2;
    return { r, c, n, x, y, d: Math.hypot(r - 2, c - 2) };
  }),
)
  .filter((k) => k.n)
  .sort((a, b) => a.r + a.c - (b.r + b.c)); // back to front

const lanes = [-1.5, -0.5, 0.5, 1.5].flatMap((k) => [
  line(P(k * PITCH, -260), P(k * PITCH, 260)),
  line(P(-260, k * PITCH), P(260, k * PITCH)),
]);

const top = P(0, 0, 4 * LIFT);

export default function Blocks() {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="40 60 560 450"
      className="ax-blocks"
      role="img"
      aria-label="Security controls assembling block by block around the Auxgens shield"
      initial={reduce ? "show" : "hide"}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {lanes.map((d, i) => (
        <g key={i}>
          <path d={d} className="ax-blocks-lane" />
          {!reduce && (
            <circle r="3" className="ax-blocks-pkt">
              <animateMotion dur={`${5 + (i % 3)}s`} begin={`${i * 0.7}s`} repeatCount="indefinite" path={d} />
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur={`${5 + (i % 3)}s`} begin={`${i * 0.7}s`} repeatCount="indefinite" />
            </circle>
          )}
        </g>
      ))}

      {columns.map((k) => {
        const core = k.r === 2 && k.c === 2;
        return (
          <g key={`${k.r}${k.c}`} className="ax-blocks-col" style={{ animationDelay: `${(3 + k.d * 0.45).toFixed(2)}s` }}>
            {Array.from({ length: k.n }).map((_, z) => {
              const f = box(k.x, k.y, z * LIFT, UNIT, UNIT, LIFT - 3);
              return (
                <motion.g
                  key={z}
                  className={`ax-block ${core ? "is-core" : z === k.n - 1 && k.n > 1 ? "is-cap" : ""}`}
                  variants={{
                    hide: { opacity: 0, y: -170 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.75, delay: z * 0.38 + k.d * 0.12, ease: EASE_OUT } },
                  }}
                >
                  <polygon points={f.left} className="l" />
                  <polygon points={f.right} className="r" />
                  <polygon points={f.top} className="t" style={{ animationDelay: `${(3 + k.d * 0.45).toFixed(2)}s` }} />
                </motion.g>
              );
            })}
            {core && (
              <motion.image
                href="/auxgens-logo-transparent.png"
                x={top[0] - 66}
                y={top[1] - 104}
                width="132"
                height="132"
                variants={{ hide: { opacity: 0, y: -60 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, delay: 1.8, ease: EASE_OUT } } }}
              />
            )}
          </g>
        );
      })}
    </motion.svg>
  );
}
