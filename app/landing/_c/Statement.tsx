"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { Eyebrow } from "./ui";

type Token = { w: string; em?: boolean };

const text: Token[] = [
  ..."Most breaches are not a".split(" ").map((w) => ({ w })),
  { w: "tooling", em: true },
  { w: "problem." },
  ..."They are a".split(" ").map((w) => ({ w })),
  { w: "visibility", em: true },
  { w: "problem." },
  ..."Alerts nobody correlates, controls that exist only on paper, and evidence assembled the night before the audit. We close that gap —".split(" ").map((w) => ({ w })),
  { w: "first,", em: true },
  ..."so every layer of your business has something solid to".split(" ").map((w) => ({ w })),
  { w: "stand", em: true },
  { w: "on." },
];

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
          {text.map((t, i) => (
            <Word key={i} t={t} i={i} n={text.length} p={scrollYProgress} />
          ))}
        </p>
      </div>
    </section>
  );
}
