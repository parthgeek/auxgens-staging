"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { EASE_OUT, Eyebrow, Lines } from "./ui";

const stages = [
  {
    k: "Assess",
    title: "Know what you are defending.",
    body: "We map crown-jewel assets, sensitive data and existing controls — then measure them against the frameworks that matter to your regulators and customers.",
    q: ["Where does our sensitive data actually live?", "Which controls exist only on paper?", "What would an attacker hit first?"],
    out: "Risk register · gap assessment · prioritised roadmap",
  },
  {
    k: "Architect",
    title: "Design controls that fit the business.",
    body: "Policies, identity, cloud and network architecture designed around real risk — mapped to ISO 27001, NIST CSF and SOC 2 so one control satisfies many obligations.",
    q: ["Which framework do we lead with?", "Who owns each control?", "What must change first?"],
    out: "Control framework · policy set · target architecture",
  },
  {
    k: "Operate",
    title: "Watch everything, always.",
    body: "A 24/7 SOC correlates signals across endpoint, identity, network and cloud — with automation filtering noise so analysts focus on what is real.",
    q: ["What is normal for our environment?", "Which alerts deserve a human?", "Where are we blind?"],
    out: "Monitoring coverage · runbooks · threat reporting",
  },
  {
    k: "Respond",
    title: "Contain fast. Recover faster.",
    body: "Rehearsed playbooks, automated containment and tested continuity plans — so an incident becomes an interruption, not a headline.",
    q: ["How fast can we isolate a host?", "Who decides, and when?", "How do we restore safely?"],
    out: "IR playbooks · BCP / DR plans · post-incident reviews",
  },
  {
    k: "Assure",
    title: "Prove it — to auditors, boards and buyers.",
    body: "Continuous compliance with audit-ready evidence, board-level reporting and third-party assessments that turn security into a commercial advantage.",
    q: ["Are our controls still effective?", "Can we pass the audit tomorrow?", "What does the board need to see?"],
    out: "Audit evidence · board reporting · certification readiness",
  },
];

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.1, delay: i * 0.08, ease: EASE_OUT },
  }),
};

function Visual({ i }: { i: number }) {
  if (i === 0)
    return (
      <svg viewBox="0 0 360 300">
        {Array.from({ length: 30 }).map((_, n) => {
          const x = 40 + (n % 6) * 50;
          const y = 40 + Math.floor(n / 6) * 48;
          const gap = [4, 11, 19, 26].includes(n);
          return (
            <motion.rect
              key={n}
              x={x}
              y={y}
              width="30"
              height="28"
              rx="6"
              className={gap ? "ax-v-gap" : "ax-v-cell"}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: n * 0.02, ease: EASE_OUT }}
            />
          );
        })}
        <motion.line
          x1="24"
          x2="336"
          className="ax-v-scan"
          initial={{ y1: 30, y2: 30 }}
          animate={{ y1: [30, 270, 30], y2: [30, 270, 30] }}
          transition={{ duration: 4, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
        />
      </svg>
    );
  if (i === 1)
    return (
      <svg viewBox="0 0 360 300">
        {[0, 1, 2, 3].map((n) => {
          const y = 220 - n * 52;
          return (
            <motion.path
              key={n}
              d={`M180 ${y - 34} L300 ${y} L180 ${y + 34} L60 ${y} Z`}
              className={n === 3 ? "ax-v-layer is-top" : "ax-v-layer"}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: n * 0.14, ease: EASE_OUT }}
            />
          );
        })}
        {["Data", "Application", "Identity", "Policy"].map((t, n) => (
          <motion.text
            key={t}
            x="316"
            y={224 - n * 52}
            className="ax-v-label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + n * 0.12 }}
          >
            {t}
          </motion.text>
        ))}
      </svg>
    );
  if (i === 2)
    return (
      <svg viewBox="0 0 360 300">
        {[60, 110, 160].map((r, n) => (
          <circle key={r} cx="180" cy="150" r={r * 0.8} className="ax-v-ring" style={{ opacity: 1 - n * 0.25 }} />
        ))}
        <motion.path
          d="M20 150 L90 150 L110 110 L130 190 L150 80 L170 210 L190 150 L340 150"
          className="ax-v-pulse"
          variants={draw}
          initial="hidden"
          animate="show"
          custom={0}
        />
        <motion.circle
          r="5"
          className="ax-v-dot"
          initial={{ cx: 20, cy: 150 }}
          animate={{ cx: [20, 340], cy: 150 }}
          transition={{ duration: 2.6, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
        />
      </svg>
    );
  if (i === 3)
    return (
      <svg viewBox="0 0 360 300">
        <motion.circle
          cx="180"
          cy="150"
          className="ax-v-contain"
          initial={{ r: 130, opacity: 0.2 }}
          animate={{ r: [130, 40, 130], opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
        />
        <circle cx="180" cy="150" r="10" className="ax-v-threat" />
        {Array.from({ length: 8 }).map((_, n) => {
          const a = (n / 8) * Math.PI * 2;
          return (
            <motion.line
              key={n}
              x1={Math.round(180 + Math.cos(a) * 150)}
              y1={Math.round(150 + Math.sin(a) * 150)}
              x2={Math.round(180 + Math.cos(a) * 60)}
              y2={Math.round(150 + Math.sin(a) * 60)}
              className="ax-v-ray"
              variants={draw}
              initial="hidden"
              animate="show"
              custom={n}
            />
          );
        })}
      </svg>
    );
  return (
    <svg viewBox="0 0 360 300">
      {[0, 1, 2, 3].map((n) => (
        <g key={n}>
          <motion.rect
            x="70"
            y={50 + n * 52}
            width="220"
            height="38"
            rx="10"
            className="ax-v-row"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: n * 0.15, ease: EASE_OUT }}
          />
          <motion.path
            d={`M88 ${69 + n * 52} l7 7 l14 -14`}
            className="ax-v-check"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.4 + n * 0.2, ease: EASE_OUT }}
          />
          <motion.rect
            x="124"
            y={65 + n * 52}
            height="8"
            rx="4"
            className="ax-v-bar"
            initial={{ width: 0 }}
            animate={{ width: 120 - n * 18 }}
            transition={{ duration: 0.9, delay: 0.5 + n * 0.2, ease: EASE_OUT }}
          />
        </g>
      ))}
    </svg>
  );
}

export default function Method() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(stages.length - 1, Math.max(0, Math.floor(v * stages.length))));
  });

  const s = stages[active];

  return (
    <section className="ax-method" id="method" ref={ref}>
      <div className="ax-method-sticky">
        <div className="ax-wrap">
          <div className="ax-method-head">
            <div>
              <div className="ax-section-meta">
                <span className="ax-index ax-index-dark">04</span>
                <Eyebrow tone="dark">The method</Eyebrow>
              </div>
              <h2 className="ax-h2 ax-h2-dark">
                <Lines
                  lines={[
                    <>Visibility first.</>,
                    <>
                      <em>Then</em> resilience.
                    </>,
                  ]}
                />
              </h2>
            </div>
            <a href="/contact-us" className="ax-pill-dark">
              Scope an engagement →
            </a>
          </div>

          <div className="ax-method-grid">
            <ol className="ax-stage-list">
              {stages.map((st, i) => (
                <li key={st.k} className={i === active ? "is-on" : i < active ? "is-done" : ""}>
                  <span className="ax-stage-n">0{i + 1}</span>
                  <span className="ax-stage-k">{st.k}</span>
                </li>
              ))}
              <motion.i className="ax-stage-bar" style={{ scaleY: bar }} aria-hidden="true" />
            </ol>

            <div className="ax-method-visual">
              <div className="ax-method-visual-head">
                <span>
                  0{active + 1} / 05
                </span>
                <span>{s.k.toUpperCase()}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  className="ax-method-svg"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                >
                  <Visual i={active} />
                </motion.div>
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="ax-method-copy"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
              >
                <p className="ax-mono ax-mono-dark">Stage 0{active + 1}</p>
                <h3>{s.title}</h3>
                <p className="ax-method-body">{s.body}</p>
                <ul>
                  {s.q.map((q) => (
                    <li key={q}>
                      <span aria-hidden="true">?</span>
                      {q}
                    </li>
                  ))}
                </ul>
                <p className="ax-method-out">
                  <span>Output</span>
                  {s.out}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* mobile: static stacked list */}
      <div className="ax-wrap ax-method-mobile">
        {stages.map((st, i) => (
          <article key={st.k}>
            <p className="ax-mono ax-mono-dark">
              0{i + 1} · {st.k}
            </p>
            <h3>{st.title}</h3>
            <p>{st.body}</p>
            <p className="ax-method-out">
              <span>Output</span>
              {st.out}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
