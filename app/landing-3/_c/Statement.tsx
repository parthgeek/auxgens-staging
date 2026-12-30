"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { Eyebrow } from "./ui";

type Token = { w: string; em?: boolean };

const plain = (s: string): Token[] => s.split(" ").map((w) => ({ w }));

/* One entry per line. */
const lines: Token[][] = [
  [...plain("Most breaches are not a"), { w: "tooling", em: true }, { w: "problem." }],
  [...plain("They are a"), { w: "visibility", em: true }, { w: "problem." }],
  [...plain("We watch"), { w: "every layer,", em: true }, ...plain("day and night,")],
  [...plain("and keep your audit evidence"), { w: "ready.", em: true }],
];
const total = lines.flat().length;
const offsets = lines.map((_, l) => lines.slice(0, l).flat().length);

function Word({ t, i, n, p }: { t: Token; i: number; n: number; p: MotionValue<number> }) {
  const start = i / n;
  const end = start + 1 / n;
  const opacity = useTransform(p, [start, end], [0.14, 1]);
  return (
    <motion.span className={t.em ? "ax-word ax-word-em" : "ax-word"} style={{ opacity }}>
      {t.w}{" "}
    </motion.span>
  );
}

export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });

  return (
    <section className="ax-statement">
      <div className="ax-wrap ax-statement-grid">
        <div className="ax-statement-side">
          <span className="ax-index">01</span>
          <Eyebrow>The real problem</Eyebrow>
        </div>
        <p className="ax-statement-text" ref={ref}>
          {lines.map((line, l) => (
            <span className="ax-statement-line" key={l}>
              {line.map((t, i) => (
                <Word key={i} t={t} i={offsets[l] + i} n={total} p={scrollYProgress} />
              ))}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
