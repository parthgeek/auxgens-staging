"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import IsoPlatform from "./IsoPlatform";
import AttackPath from "./heroes/AttackPath";
import Layers from "./heroes/Layers";
import LiveConsole from "./heroes/LiveConsole";
import { Button, EASE_OUT, Eyebrow, Lines, Reveal } from "./ui";

/* Hero animation candidates. The switcher is a temporary preview control for choosing one. */
const variants = [
  { id: "a", name: "Isometric platform", C: IsoPlatform },
  { id: "b", name: "Security layers", C: Layers },
  { id: "c", name: "Attack path", C: AttackPath },
  { id: "d", name: "Live console", C: LiveConsole },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const visualY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 80]), { stiffness: 60, damping: 24 });
  const [v, setV] = useState("a");

  useEffect(() => {
    const m = window.location.hash.match(/hero-([a-d])/);
    if (m) setV(m[1]);
  }, []);
  const pick = (id: string) => {
    setV(id);
    window.history.replaceState(null, "", `#hero-${id}`);
  };
  const Visual = (variants.find((x) => x.id === v) ?? variants[0]).C;

  return (
    <section className="ax-hero ax-hero-merged" ref={ref} id="top">
      <div className="ax-hero-bg" aria-hidden="true">
        <div className="ax-hero-grid" />
      </div>

      <div className="ax-wrap ax-hero-split">
        <div className="ax-hero-copy">
          <Reveal mount delay={0.25} y={16}>
            <Eyebrow>Cybersecurity · GRC · AI Engineering</Eyebrow>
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
              24/7 security operations, compliance and AI engineering for regulated organisations.
            </p>
          </Reveal>

          <Reveal mount delay={0.85} y={20} className="ax-hero-ctas">
            <Button href="/contact-us" variant="ink">
              Talk to a security lead
            </Button>
            <Button href="/questionnaire" variant="ghost">
              Free self-assessment
            </Button>
          </Reveal>
        </div>

        <motion.div
          className="ax-hero-visual"
          style={reduce ? undefined : { y: visualY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.2, ease: EASE_OUT }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={v}
              className={`hx-slot hx-slot-${v}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Visual />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="hx-switch" role="tablist" aria-label="Preview hero animation">
        <span>Hero animation</span>
        {variants.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={v === x.id} className={v === x.id ? "is-on" : ""} onClick={() => pick(x.id)}>
            <b>{x.id.toUpperCase()}</b> {x.name}
          </button>
        ))}
      </div>
    </section>
  );
}
