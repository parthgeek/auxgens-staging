"use client";

import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import MethodVisual from "./MethodVisual";
import { EASE_OUT, Eyebrow, Lines } from "./ui";

/* Stage order checked against NIST CSF 2.0 (six functions) and ISO/IEC 27001 (plan, do, check, act). */
const stages = [
  {
    k: "Assess",
    std: "NIST CSF 2.0 · Identify",
    title: "Know what you are defending.",
    body: "We map your assets, sensitive data, suppliers and existing controls, then measure the gaps against the frameworks you answer to.",
    q: ["Where does our sensitive data live?", "What would an attacker hit first?"],
    out: "Asset inventory · risk register · gap assessment",
  },
  {
    k: "Architect",
    std: "NIST CSF 2.0 · Govern",
    title: "Design controls that fit the business.",
    body: "Strategy, policies and target architecture built around real risk, with a named owner for every control.",
    q: ["Which framework do we lead with?", "Who owns each control?"],
    out: "Control framework · policy set · prioritised roadmap",
  },
  {
    k: "Implement",
    std: "NIST CSF 2.0 · Protect",
    title: "Put the controls in place.",
    body: "Identity, endpoint, data and cloud safeguards rolled out in priority order, and your people trained to use them.",
    q: ["What must change first?", "Does each control work as designed?"],
    out: "Hardened systems · tested backups · trained teams",
  },
  {
    k: "Operate",
    std: "NIST CSF 2.0 · Detect",
    title: "Watch everything, always.",
    body: "A 24/7 SOC correlates signals across endpoint, identity, network and cloud. Automation filters noise so analysts see what is real.",
    q: ["What is normal in our environment?", "Which alerts deserve a human?"],
    out: "Monitoring coverage · runbooks · threat reporting",
  },
  {
    k: "Respond",
    std: "NIST CSF 2.0 · Respond + Recover",
    title: "Contain fast. Recover safely.",
    body: "Rehearsed playbooks isolate the threat, remove it and restore operations, so an incident stays an interruption.",
    q: ["Who decides, and when?", "How do we restore safely?"],
    out: "IR playbooks · BCP / DR plans · post-incident reviews",
  },
  {
    k: "Assure",
    std: "ISO 27001 · Evaluate + Improve",
    title: "Prove it, then improve it.",
    body: "Internal audits, live evidence and board reporting show what works. What we learn feeds the next assessment.",
    q: ["Are our controls still effective?", "What does the board need to see?"],
    out: "Audit evidence · board reporting · improvement plan",
  },
];

/** Mounts the animation only while its card is on screen. */
function MobileVisual({ i }: { i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { margin: "0px 0px -15% 0px" });
  return (
    <div className="ax-method-svg ax-method-svg-m" ref={ref}>
      {seen && <MethodVisual i={i} />}
    </div>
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
                  0{active + 1} / 0{stages.length}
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
                  <MethodVisual i={active} />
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
                <p className="ax-method-std">{s.std}</p>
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
            <MobileVisual i={i} />
            <p className="ax-method-std">{st.std}</p>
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
