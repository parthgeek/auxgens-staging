"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { PiArrowsClockwiseLight, PiPulseLight, PiShieldCheckLight } from "react-icons/pi";
import Console from "./Console";
import DefenseSphere from "./DefenseSphere";
import { Button, EASE_OUT, Eyebrow, Lines, Reveal, Stagger, rise } from "./ui";

const principles = [
  { icon: PiPulseLight, k: "01", t: "Monitor", d: "AI-assisted visibility & detection" },
  { icon: PiShieldCheckLight, k: "02", t: "Protect", d: "Adaptive defence & containment" },
  { icon: PiArrowsClockwiseLight, k: "03", t: "Recover", d: "Rapid response & resilience" },
];

const hud = [
  { label: "Monitor", cls: "ax-hud-a" },
  { label: "Protect", cls: "ax-hud-b" },
  { label: "Recover", cls: "ax-hud-c" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sphereY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 160]), { stiffness: 60, damping: 24 });
  const sphereScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.86]);

  return (
    <section className="ax-hero" ref={ref} id="top">
      <div className="ax-hero-bg" aria-hidden="true">
        <div className="ax-hero-aurora" />
        <div className="ax-hero-grid" />
      </div>

      <div className="ax-wrap ax-hero-split">
        <div className="ax-hero-copy">
          <Reveal mount delay={0.25} y={16}>
            <Eyebrow tone="dark">Cybersecurity · GRC · AI Engineering</Eyebrow>
          </Reveal>

          <h1 className="ax-h1">
            <Lines
              mount
              delay={0.35}
              lines={[
                <>Secure every layer.</>,
                <>
                  <em>Prove</em> every control.
                </>,
              ]}
            />
          </h1>

          <Reveal mount delay={0.7} y={24}>
            <p className="ax-hero-lead">
              Auxgens is a global cybersecurity partner — 24/7 security operations, governance &amp;
              compliance, and forward-deployed AI engineering for regulated organisations across Asia,
              EMEA and the United States.
            </p>
          </Reveal>

          <Reveal mount delay={0.85} y={20} className="ax-hero-ctas">
            <Button href="/contact-us">Talk to a security lead</Button>
            <Button href="/questionnaire" variant="ghost-dark">
              Free self-assessment
            </Button>
          </Reveal>

          <Stagger mount delay={1.05} gap={0.1} className="ax-hero-principles">
            {principles.map((p) => {
              const Icon = p.icon;
              return (
                <motion.div variants={rise} className="ax-principle" key={p.t}>
                  <span className="ax-principle-ico" aria-hidden="true">
                    <Icon />
                  </span>
                  <span>
                    <small>{p.k}</small>
                    <strong>{p.t}</strong>
                    <em>{p.d}</em>
                  </span>
                </motion.div>
              );
            })}
          </Stagger>
        </div>

        <motion.div
          className="ax-hero-visual"
          style={reduce ? undefined : { y: sphereY, scale: sphereScale }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, delay: 0.2, ease: EASE_OUT }}
        >
          <DefenseSphere />
          {hud.map((h, i) => (
            <motion.span
              key={h.label}
              className={`ax-hud ${h.cls}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.3 + i * 0.15, ease: EASE_OUT }}
            >
              <i aria-hidden="true" />
              {String(i + 1).padStart(2, "0")} · {h.label}
            </motion.span>
          ))}
          <span className="ax-hud-caption">Shield simulation · threats neutralised at the perimeter</span>
        </motion.div>
      </div>

      <Console />
    </section>
  );
}
