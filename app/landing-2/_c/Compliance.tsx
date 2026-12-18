"use client";

import { motion } from "framer-motion";
import { PiArrowUpRightLight, PiClockLight, PiListNumbersLight } from "react-icons/pi";
import { complianceStandards } from "../../data/complianceStandards";
import { frameworkSummaries } from "../../data/questionnaires";
import { EASE_OUT, Eyebrow, Lines, Reveal } from "./ui";

export default function Compliance() {
  return (
    <section className="ax-section ax-compliance" id="compliance">
      <div className="ax-wrap">
        <div className="ax-section-head">
          <div>
            <div className="ax-section-meta">
              <span className="ax-index">05</span>
              <Eyebrow>Compliance</Eyebrow>
            </div>
            <h2 className="ax-h2">
              <Lines
                lines={[
                  <>Audit-ready, across</>,
                  <>
                    <em>ten</em> frameworks.
                  </>,
                ]}
              />
            </h2>
          </div>
          <Reveal delay={0.15} className="ax-section-aside">
            <p className="ax-lead">
              One control set, mapped once, evidenced continuously. Every engagement runs under strict NDA
              and ISO 27001 data-handling controls.
            </p>
          </Reveal>
        </div>

        <div className="ax-fw-wall">
          {complianceStandards.map((c, i) => (
            <motion.div
              key={c.title}
              className="ax-fw"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 0.8, delay: (i % 5) * 0.06, ease: EASE_OUT }}
            >
              <span className="ax-fw-mark">
                {c.mark}
                {c.detail && <small>{c.detail}</small>}
              </span>
              <span className="ax-fw-sub">{c.sub}</span>
              <span className="ax-fw-title">{c.title}</span>
            </motion.div>
          ))}
        </div>

        <div className="ax-assess">
          <Reveal className="ax-assess-intro">
            <p className="ax-mono">Free self-assessments</p>
            <h3>
              Know where you stand <em>in fifteen minutes.</em>
            </h3>
            <p>
              Framework-specific questionnaires built by our practitioners. No sales call required to get a
              readiness picture.
            </p>
          </Reveal>
          <div className="ax-assess-grid">
            {frameworkSummaries.map((f, i) => (
              <motion.a
                key={f.slug}
                href={`/questionnaire/${f.slug}`}
                className="ax-bezel ax-assess-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: EASE_OUT }}
              >
                <div className="ax-bezel-core">
                  <div className="ax-assess-top">
                    <span className="ax-assess-tag">{f.difficulty}</span>
                    <span className="ax-bento-go" aria-hidden="true">
                      <PiArrowUpRightLight />
                    </span>
                  </div>
                  <h4>{f.shortName}</h4>
                  <p>{f.framework}</p>
                  <div className="ax-assess-meta">
                    <span>
                      <PiListNumbersLight aria-hidden="true" /> {f.questionCount} questions
                    </span>
                    <span>
                      <PiClockLight aria-hidden="true" /> {f.estimatedTime}
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
