"use client";

import { motion } from "framer-motion";
import { PiArrowUpRightLight, PiCheckBold } from "react-icons/pi";
import { complianceStandards } from "../../data/complianceStandards";
import { frameworkSummaries } from "../../data/questionnaires";
import { EASE_OUT, Lines, Reveal } from "./ui";

/* One wire from CISOPrime to each of the five columns below it. */
const wires = [0, 1, 2, 3, 4].map((i) => {
  const x = 112 + i * 224;
  return x === 560 ? "M560 0 V84" : `M560 0 V22 Q560 42 ${560 + Math.sign(x - 560) * 20} 42 H${x - Math.sign(x - 560) * 20} Q${x} 42 ${x} 62 V84`;
});

/** CISOPrime as the hub for every framework Auxgens delivers against. Sits above the film. */
export default function Frameworks() {
  return (
    <div className="ax-prime" id="compliance">
      <div className="ax-prime-hub">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/cisoprime-logo.png" alt="CISOPrime" width={640} height={179} />
      </div>
      <svg viewBox="0 0 1120 84" className="ax-prime-wires" aria-hidden="true">
        {wires.map((d, i) => (
          <g key={d}>
            <path d={d} />
            <circle r="3.5">
              <animateMotion dur="2.8s" begin={`${i * 0.35}s`} repeatCount="indefinite" path={d} />
            </circle>
          </g>
        ))}
      </svg>

      <ul className="ax-prime-grid">
        {complianceStandards.map((c, i) => (
          <motion.li
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{ duration: 0.6, delay: (i % 5) * 0.08, ease: EASE_OUT }}
          >
            <span className="ax-prime-tick" aria-hidden="true">
              <PiCheckBold />
            </span>
            <strong>{c.title}</strong>
            <small>{c.sub}</small>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/** What the hub means, plus the self-assessments. Sits below the film. */
export function FrameworksIntro() {
  return (
    <div className="ax-prime-foot">
      <div className="ax-prime-head">
        <h3>
          <Lines
            lines={[
              <span key="a">One platform for every audit.</span>,
              <em key="b">Ten frameworks, always ready.</em>,
            ]}
          />
        </h3>
        <Reveal delay={0.15}>
          <p>CISOPrime maps your controls once, keeps the evidence current, and has it ready when the auditor asks.</p>
        </Reveal>
      </div>
      <div className="ax-prime-checks">
        <span>Free self-assessments</span>
        {frameworkSummaries.map((f) => (
          <a key={f.slug} href={`/questionnaire/${f.slug}`}>
            {f.shortName} <PiArrowUpRightLight aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}
