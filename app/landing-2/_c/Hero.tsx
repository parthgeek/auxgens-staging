"use client";

import { motion } from "framer-motion";
import IsoPlatform from "./IsoPlatform";
import { Button, EASE_OUT, Lines, Reveal } from "./ui";

const strip = [
  { t: "24/7 SOC", s: "Monitoring around the clock" },
  { t: "Compliance", s: "Audit-ready evidence" },
  { t: "VAPT", s: "Web · API · cloud · mobile" },
  { t: "Virtual CISO", s: "Leadership on demand" },
  { t: "Self-assessment", s: "Results in ~15 minutes" },
];

export default function Hero() {
  return (
    <section className="ax-hero" id="top">
      <div className="ax-hero-bg" aria-hidden="true">
        <span className="ax-beam ax-beam-1" />
        <span className="ax-beam ax-beam-2" />
        <span className="ax-beam ax-beam-3" />
        <span className="ax-beam ax-beam-4" />
      </div>

      <div className="ax-wrap ax-hero-center">
        <Reveal mount delay={0.2} y={14}>
          <span className="ax-pill-tag">
            <i aria-hidden="true" />
            Real security · ISO 27001, SOC 2, GDPR and more
          </span>
        </Reveal>

        <h1 className="ax-h1">
          <Lines
            mount
            delay={0.3}
            lines={[<>One partner.</>, <span className="ax-grad">Your entire security programme.</span>]}
          />
        </h1>

        <Reveal mount delay={0.6} y={20}>
          <p className="ax-hero-lead">
            Global cybersecurity, compliance and AI engineering for <em>regulated teams</em>. A 24/7 SOC,
            audit-ready GRC, VAPT and a virtual CISO — delivered as one programme across Asia, EMEA and the
            United States.
          </p>
        </Reveal>

        <Reveal mount delay={0.75} y={16} className="ax-hero-ctas">
          <Button href="/contact-us" variant="ink">
            Book a consultation
          </Button>
          <Button href="#platform" variant="ghost">
            Explore the platform
          </Button>
        </Reveal>

        <motion.div
          className="ax-strip"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95, ease: EASE_OUT }}
        >
          {strip.map((s) => (
            <div className="ax-strip-item" key={s.t}>
              <i aria-hidden="true" />
              <strong>{s.t}</strong>
              <span>{s.s}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <IsoPlatform />
    </section>
  );
}
